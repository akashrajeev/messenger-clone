// quick debug: navigate, capture exceptions + console + eval state
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'http://127.0.0.1:5173/';
const PORT = 9344;
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--no-default-browser-check', '--window-size=1440,900', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find(t => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pending = new Map(); const out = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { res } = pending.get(m.id); pending.delete(m.id); res(m.result); return; }
  if (m.method === 'Runtime.exceptionThrown') out.push('EXC: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || JSON.stringify(m.params).slice(0, 300)));
  if (m.method === 'Runtime.consoleAPICalled') out.push('CON[' + m.params.type + ']: ' + m.params.args.map(a => a.value ?? a.description ?? '').join(' ').slice(0, 300));
  if (m.method === 'Log.entryAdded') out.push('LOG: ' + m.params.entry.text.slice(0, 300));
};
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, { res }); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(Number(process.argv[3] || 15000));
const info = await send('Runtime.evaluate', { expression: `JSON.stringify({webgl: !!window.__webgl, app: !!document.getElementById('app'), bodyLen: document.body.innerHTML.length, canvas: document.querySelectorAll('canvas').length})`, returnByValue: true });
console.log(out.join('\n') || '(no messages)');
console.log('INFO:', info.result?.value);
ws.close(); chrome.kill(); process.exit(0);