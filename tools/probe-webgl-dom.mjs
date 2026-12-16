// inspect #webgl internals + hit targets on a URL
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const PORT = Number(process.argv[3] || 9406);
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
await send('Runtime.enable');
await send('Page.navigate', { url: URL });
await sleep(50000);
console.log('webgl children:', await ev(`JSON.stringify([...(document.querySelector('#webgl')?.children||[])].map(e=>({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,30),pe:getComputedStyle(e).pointerEvents,rect:e.getBoundingClientRect().width+'x'+e.getBoundingClientRect().height})))`));
console.log('app children:', await ev(`JSON.stringify([...(document.querySelector('#app')?.children||[])].map(e=>({tag:e.tagName,id:e.id,cls:String(e.className).slice(0,30),pe:getComputedStyle(e).pointerEvents})))`));
console.log('efp(711,693):', await ev(`(()=>{const e=document.elementFromPoint(711,693);const ch=[];let n=e;for(let i=0;i<5&&n;i++){ch.push(n.tagName+(n.id?'#'+n.id:'')+(n.className?'.'+String(n.className).slice(0,20):''));n=n.parentElement||n.host;}return ch.join('>');})()`));
console.log('efp(712,785):', await ev(`(()=>{const e=document.elementFromPoint(712,785);const ch=[];let n=e;for(let i=0;i<5&&n;i++){ch.push(n.tagName+(n.id?'#'+n.id:'')+(n.className?'.'+String(n.className).slice(0,20):''));n=n.parentElement||n.host;}return ch.join('>');})()`));
console.log('body html head:', await ev(`document.body.innerHTML.slice(0,400)`));
ws.close(); c.kill(); process.exit(0);