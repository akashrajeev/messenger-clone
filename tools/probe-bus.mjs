// subscribe to the original's (or clone's) event bus via direct module import, click, report counts
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const MODURL = process.argv[3]; // module URL to import for the bus
const CLICK = (process.argv[4] || '712,785').split(',').map(Number);
const PORT = Number(process.argv[5] || 9407);
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const msgs = [];
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') msgs.push('EXC: ' + (m.params.exceptionDetails?.exception?.description || '').slice(0, 200)); };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? 'EXC ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result?.value; };
await send('Runtime.enable');
await send('Page.navigate', { url: URL });
await sleep(60000);
console.log('bus keys:', await ev(`(async()=>{try{const m=await import(${JSON.stringify(MODURL)});window.__m=m;const ks=Object.keys(m);return 'n='+ks.length+' :: '+ks.slice(0,60).map(k=>k+':'+(typeof m[k])).join(',');}catch(e){return 'IMPORT-EXC '+String(e).slice(0,120);}})()`));
console.log('subscribe:', await ev(`(()=>{const m=window.__m;let bus=null;for(const k of Object.keys(m)){const v=m[k];if(v&&(typeof v==='object'||typeof v==='function')&&typeof v.on==='function'&&(typeof v.emit==='function'||typeof v.fire==='function')){bus=v;window.__busKey=k;break;}}if(!bus)return 'no bus';window.__ts=0;window.__tc=0;bus.on('touch_start',()=>window.__ts++);bus.on('touch_click',()=>window.__tc++);bus.on('touch_end',()=>window.__tc++);return 'bus='+window.__busKey;})()`));
for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
  await send('Input.dispatchMouseEvent', { type, x: CLICK[0], y: CLICK[1], button: 'left', clickCount: type === 'mousePressed' ? 1 : 0, buttons: type === 'mouseMoved' ? 0 : 1 });
  await sleep(150);
}
await sleep(15000);
console.log('counts:', await ev('JSON.stringify({start:window.__ts,click:window.__tc})'));
console.log(msgs.join('\n') || '(no exc)');
ws.close(); c.kill(); process.exit(0);