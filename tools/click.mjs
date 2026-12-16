// navigate, wait, click a selector (or coords), wait, screenshot + dump DOM facts
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const OUT = process.argv[3];
const WAIT_BEFORE = Number(process.argv[4] || 20000);
const SELECTOR = process.argv[5] || null; // css selector; if null click center-ish coords from argv[6],argv[7]
const WAIT_AFTER = Number(process.argv[8] || 15000);
const PORT = 9366;
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--no-default-browser-check', '--window-size=1440,900', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pending = new Map(); const msgs = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const { res } = pending.get(m.id); pending.delete(m.id); res(m.result); return; }
  if (m.method === 'Runtime.exceptionThrown') msgs.push('EXC: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || '').slice(0, 250));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') msgs.push('CON-err: ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 250));
};
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, { res }); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable'); await send('Input.enable').catch(() => {});
await send('Page.navigate', { url: URL });
await sleep(WAIT_BEFORE);
let pt = null;
if (SELECTOR) {
  const r = await send('Runtime.evaluate', { expression: `(() => { const e = document.querySelector(${JSON.stringify(SELECTOR)}); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, w: b.width, h: b.height, cls: e.className, txt: (e.textContent||'').slice(0,30) }; })()`, returnByValue: true });
  pt = r.result?.value;
  console.log('CLICK TARGET:', JSON.stringify(pt));
} else {
  pt = { x: Number(process.argv[6]), y: Number(process.argv[7]) };
}
if (pt) {
  for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
    await send('Input.dispatchMouseEvent', { type, x: pt.x, y: pt.y, button: 'left', clickCount: type === 'mousePressed' ? 1 : 0, buttons: type === 'mouseMoved' ? 0 : 1 });
    await sleep(120);
  }
}
await sleep(WAIT_AFTER);
const facts = await send('Runtime.evaluate', { expression: `JSON.stringify({ bodyLen: document.body.innerHTML.length, ui: [...document.querySelectorAll('#global-ui *')].map(e => e.tagName + '.' + e.className).slice(0, 25), allDivs: document.querySelectorAll('div').length })`, returnByValue: true });
console.log('FACTS:', facts.result?.value);
console.log(msgs.join('\n') || '(no errors)');
const shot = await send('Page.captureScreenshot', {});
writeFileSync(OUT, Buffer.from(shot.data, 'base64'));
console.log('saved', OUT);
ws.close(); chrome.kill(); process.exit(0);