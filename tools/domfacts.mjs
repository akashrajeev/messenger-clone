// dump DOM structure facts from a URL
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const WAIT = Number(process.argv[3] || 20000);
const PORT = 9377;
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(WAIT);
const expr = `JSON.stringify({
  webglChildren: [...document.getElementById('webgl').children].map(e => e.tagName + '#' + e.id),
  shadow: !!document.getElementById('webgl').shadowRoot,
  shadowKids: document.getElementById('webgl').shadowRoot ? [...document.getElementById('webgl').shadowRoot.children].map(e => e.tagName) : [],
  bodyKids: [...document.body.children].map(e => e.tagName + '#' + e.id),
  allCanvas: document.querySelectorAll('canvas').length,
  iframe: document.querySelectorAll('iframe').length,
  appHTML: (document.getElementById('app')||{}).outerHTML?.slice(0, 300)
})`;
const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true });
console.log(r.result?.value);
ws.close(); c.kill(); process.exit(0);