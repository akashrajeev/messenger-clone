// does the original react to BEGIN? click (mouse, then touch), poll for the LOADING overlay
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const OUT = process.argv[3];
const PORT = Number(process.argv[4] || 9408);
const PT = (process.argv[5] || '712,785').split(',').map(Number);
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? 'EXC ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result?.value; };
const loaderShown = () => ev(`/LOADING/i.test(document.body.innerText || '') || !!document.querySelector('#app svg')`);
await send('Runtime.enable');
await send('Page.navigate', { url: URL });
await sleep(120000);
console.log('loader before click:', await loaderShown());
const mouseClick = async () => {
  for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
    await send('Input.dispatchMouseEvent', { type, x: PT[0], y: PT[1], button: 'left', clickCount: type === 'mousePressed' ? 1 : 0, buttons: type === 'mouseMoved' ? 0 : 1 });
    await sleep(150);
  }
};
const touchClick = async () => {
  await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: PT[0], y: PT[1] }] });
  await sleep(150);
  await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
};
await mouseClick();
for (let i = 0; i < 18; i++) { await sleep(5000); if (await loaderShown()) { console.log('mouse click -> loader at +' + (i + 1) * 5 + 's'); break; } }
console.log('loader after mouse:', await loaderShown());
if (!(await loaderShown())) {
  await touchClick();
  for (let i = 0; i < 18; i++) { await sleep(5000); if (await loaderShown()) { console.log('touch click -> loader at +' + (i + 1) * 5 + 's'); break; } }
  console.log('loader after touch:', await loaderShown());
}
const shot = await send('Page.captureScreenshot', {});
writeFileSync(OUT, Buffer.from(shot.data, 'base64'));
console.log('saved', OUT);
ws.close(); c.kill(); process.exit(0);