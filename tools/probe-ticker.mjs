// probe ticker + tween engine liveness
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'http://127.0.0.1:5173/';
const PORT = 9395;
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) return 'EXC: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result?.value; };
await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(18000);
console.log('frame1:', await ev('import("/src/lib/chunks/app-core.js").then(m => m.renderInfo.frame)'));
await sleep(1500);
console.log('frame2:', await ev('import("/src/lib/chunks/app-core.js").then(m => m.renderInfo.frame)'));
console.log('tweenTest:', await ev('import("/src/lib/chunks/app-core.js").then(m => { window.__tw = { done: 0 }; const t = m.createTween({ v: 0 }, { to: { v: 1 }, duration: 1, onComplete: () => { window.__tw.done = 1; } }); return "created"; })'));
await sleep(2500);
console.log('tweenDone:', await ev('window.__tw.done'));
console.log('tickerKeys:', await ev('import("/src/lib/chunks/vendor-tween.js").then(m => Object.keys(m).join(","))'));
ws.close(); c.kill(); process.exit(0);