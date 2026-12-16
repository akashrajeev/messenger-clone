// wait, project the BEGIN button mesh to screen coords, click it, screenshot result
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'http://127.0.0.1:5173/';
const OUT = process.argv[3] || 'capture-clone\\after-begin4.png';
const WAIT = Number(process.argv[4] || 40000);
const POST = Number(process.argv[5] || 20000);
const PORT = Number(process.argv[6] || 9402);
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const msgs = [];
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') msgs.push('EXC: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || '').slice(0, 200)); else if (m.method === 'Runtime.consoleAPICalled') msgs.push('CON[' + m.params.type + ']: ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 250)); };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? 'EXC ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result?.value; };
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
const netFails = [];
ws.addEventListener('message', (ev) => { const m = JSON.parse(ev.data); if (m.method === 'Network.loadingFailed') netFails.push('FAIL ' + (m.params.errorText || '')); if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) netFails.push(m.params.response.status + ' ' + m.params.response.url); });
await send('Network.enable');
await send('Page.navigate', { url: URL });
await sleep(WAIT);
console.log('enabled:', await ev('window.__ctrl ? window.__ctrl.currentScene.button.interaction._enabled : "noctrl"'));
await ev('import("/src/lib/chunks/app-core.js").then(m=>{window.__tc=0;window.__ts=0;m.events$1.on("touch_click",()=>{window.__tc++});m.events$1.on("touch_start",()=>{window.__ts++});return 1})');
await ev('Promise.all([import("/src/lib/chunks/vendor-ktx2-gltf.js"),import("/src/lib/chunks/app-world.js")]).then(([k,w])=>{const gl=k.geometryLoader;const ol=gl.load;gl.load=function(u,f){return ol.call(this,u,f).then(r=>{console.log("GEOLOAD",u,r&&r.type);return r;});};const K=w.characterBatchedSkinnedMesh;const proto=K.prototype;const om=proto._loadModels;proto._loadModels=function(i){const s=i.userData;return om.call(this,i).then(r=>{console.log("LOADMODES",JSON.stringify({m:s&&s.modelFiles,b:s&&s.bonesFile,r:r===false?"false":(r&&!!r.skin)}));return r;});};return 1;})');
console.log('listeners:', await ev('(()=>{window.__pts=[];window.__pd=0;window.addEventListener("pointerdown",e=>{window.__pts.push("win:"+(e.target.tagName||"?")+"."+((e.target.className&&e.target.className.baseVal!==undefined)?e.target.className.baseVal:e.target.className||"")+" id:"+(e.target.id||""))},true);const cv=window.__ctrl.sceneComposers[window.__ctrl.state].renderer.domElement;cv.addEventListener("pointerdown",()=>{window.__pd=1});cv.addEventListener("pointerup",()=>{window.__pu=1});return "ok";})()'));
const pos = await ev(`(()=>{try{const comp=window.__ctrl.sceneComposers[window.__ctrl.state];const cv=comp.renderer.domElement;const b=cv.getBoundingClientRect();const s=window.__ctrl.currentScene;const mesh=s.button.interaction._meshes[0];const cam=s.camera;const v=mesh.getWorldPosition(mesh.position.clone());v.project(cam);return JSON.stringify({rect:[b.x,b.y,b.width,b.height],ndc:[v.x,v.y],sx:b.x+(v.x+1)/2*b.width,sy:b.y+(1-v.y)/2*b.height});}catch(e){return null;}})()`);
console.log('button screen pos:', pos);
const override = process.argv[7]; // "x,y" explicit click point
const p = override ? { sx: Number(override.split(',')[0]), sy: Number(override.split(',')[1]) } : pos ? JSON.parse(pos) : { sx: 711, sy: 693 };
console.log('elementFromPoint:', await ev(`(()=>{const e=document.elementFromPoint(${p.sx},${p.sy});if(!e)return 'null';const chain=[];let n=e;for(let i=0;i<4&&n;i++){chain.push(n.tagName+(n.id?'#'+n.id:'')+(n.className?'.'+String(n.className).slice(0,20):'')+':'+getComputedStyle(n).pointerEvents);n=n.parentElement;}return chain.join(' > ');})()`));
await ev(`import('/src/lib/chunks/app-core.js').then(m=>{const e=m.events$1;const orig=e.emit.bind(e);window.__evlog=[];e.emit=function(...a){window.__evlog.push(String(a[0]));return orig(...a);};const on0=e.on.bind(e);return 1;})`);
for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
  await send('Input.dispatchMouseEvent', { type, x: p.sx, y: p.sy, button: 'left', clickCount: type === 'mousePressed' ? 1 : 0, buttons: type === 'mouseMoved' ? 0 : 1 });
  await sleep(150);
}
await sleep(POST);
console.log('touch events:', await ev('JSON.stringify({start:window.__ts,click:window.__tc,pd:window.__pd,pu:window.__pu,pts:window.__pts})'));
console.log('state:', await ev('window.__ctrl ? window.__ctrl.state : "?"'));
console.log('evlog:', await ev('JSON.stringify((window.__evlog || []).slice(-40))'));
console.log('netFails:', await ev('JSON.stringify(window.__nf || [])'));
console.log(msgs.join('\n') || '(no exceptions)');
console.log('NET:', netFails.slice(0, 20).join('\n') || 'none');
const shot = await send('Page.captureScreenshot', {});
writeFileSync(OUT, Buffer.from(shot.data, 'base64'));
console.log('saved', OUT);
ws.close(); c.kill(); process.exit(0);