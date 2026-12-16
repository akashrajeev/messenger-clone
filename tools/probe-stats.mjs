// probe three.js renderer stats delta on the clone
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'http://127.0.0.1:5173/';
const PORT = 9398;
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? 'EXC ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result?.value; };
await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(20000);
const STATS = '(()=>{const comp=window.__ctrl.sceneComposers[window.__ctrl.state];const r=comp.renderer;const info=r&&r.info;return JSON.stringify({renderer:!!r,calls:info&&info.render.calls,tris:info&&info.render.triangles,programs:info&&info.programs&&info.programs.length,textures:info&&info.memory.textures,geometries:info&&info.memory.geometries,frame:info&&info.render.frame,size:[r&&r.domElement? [r.domElement.width,r.domElement.height]:null, comp._width, comp._height, comp._pixelRatio]});})()';
console.log('stats1:', await ev(STATS));
await sleep(6000);
console.log('stats2:', await ev(STATS));
console.log('dpr:', await ev('window.devicePixelRatio'));
console.log('canvasAttrs:', await ev('(()=>{const comp=window.__ctrl.sceneComposers[window.__ctrl.state];const r=comp.renderer;const cv=r.domElement;return JSON.stringify({w:cv.width,h:cv.height,styleW:cv.style.width,styleH:cv.style.height,ctxAttrs:r.getContext().getContextAttributes()});})()'));
ws.close(); c.kill(); process.exit(0);