// deep-dive the button raycast on the clone
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'http://127.0.0.1:5173/';
const PORT = 9403;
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
await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(35000);
console.log(await ev(`(()=>{
  const s=window.__ctrl.currentScene; const i=s.button.interaction; const mesh=i._meshes[0]; const cam=i._camera;
  mesh.updateWorldMatrix(true,true); cam.updateWorldMatrix(true,false);
  const rc=i._raycaster.clone? i._raycaster : i._raycaster;
  rc.setFromCamera({x:0,y:-0.724},cam);
  const hits=rc.intersectObject(mesh,true);
  const g=mesh.geometry;
  const p=g&&g.attributes&&g.attributes.position;
  const out={meshType:mesh.type,children:mesh.children.length,hasRaycast:typeof mesh.raycast,geoType:g&&g.type,posCount:p?p.count:0,indexed:!!(g&&g.index),bs:g&&g.boundingSphere?[g.boundingSphere.center.toArray().map(n=>+n.toFixed(2)),+g.boundingSphere.radius.toFixed(2)]:null,
  hits:hits.length, firstHit:hits[0]?{d:+hits[0].distance.toFixed(2),obj:hits[0].object.name||hits[0].object.type}:null,
  mw:mesh.matrixWorld.elements.map(n=>+n.toFixed(2)), scale:mesh.getWorldScale(mesh.position.clone()).toArray(),
  camType:cam.type, camNear:cam.near, camFar:cam.far, rcNear:rc.near, rcFar:rc.far,
  layersMesh:mesh.layers.mask, layersRc:rc.layers.mask,
  sceneHits: rc.intersectObject(s,true).slice(0,3).map(h=>(h.object.name||h.object.type)+'@'+h.distance.toFixed(1))
  };
  return JSON.stringify(out);
})()`));
ws.close(); c.kill(); process.exit(0);