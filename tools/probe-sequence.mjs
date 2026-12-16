// sequence probe: navigate, wait, run a list of clicks [(x,y,waitAfterMs)...], screenshot at end
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const OUT = process.argv[3];
const CLICKS = JSON.parse(process.argv[4]); // [[x,y,waitAfterMs],...]
const PORT = Number(process.argv[5] || 9405);
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--hide-scrollbars', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const msgs = [];
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') msgs.push('EXC: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || '').slice(0, 200)); else if (m.method === 'Runtime.consoleAPICalled') msgs.push('CON[' + m.params.type + ']: ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200)); };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true }); return r.exceptionDetails ? 'EXC ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) : r.result?.value; };
await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
for (let i = 0; i < CLICKS.length; i++) {
  const [x, y, waitAfter] = CLICKS[i];
  await sleep(waitAfter);
  // gate the click on real runtime state instead of fixed sleeps;
  // click[0] (BEGIN) retries with fresh projection if the flaky SwiftShader transition misses
  const ndc = CLICKS[i][3];
  const retries = CLICKS[i][4] || 0;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const gate = i === 0
      ? '!!(window.__ctrl && window.__ctrl.currentScene && window.__ctrl.currentScene.button && window.__ctrl.currentScene.button.interaction._enabled === true)'
      : '!!(window.__ctrl && window.__ctrl.state !== "intro")';
    for (let g = 0; g < 48; g++) {
      if (await ev(gate)) break;
      await sleep(5000);
    }
    // 4th slot = ndc [nx,ny] mapped through the live canvas rect; BEGIN uses its fixed design NDC
    const nn = i === 0 ? [0, -0.7242640687119283] : ndc;
    const rect = await ev(`(()=>{try{const r=window.__ctrl.sceneComposers[window.__ctrl.state].renderer.domElement.getBoundingClientRect();return [r.x,r.y,r.width,r.height];}catch(e){return null;}})()`);
    let cx = x, cy = y;
    if (rect) {
      if (nn) { cx = rect[0] + (nn[0] + 1) / 2 * rect[2]; cy = rect[1] + (1 - nn[1]) / 2 * rect[3]; }
      else { cx = rect[0] + (x / 1440) * rect[2]; cy = rect[1] + (y / 900) * rect[3]; }
    }
    console.log('clicking at', Math.round(cx), Math.round(cy), 'attempt', attempt);
    for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
      await send('Input.dispatchMouseEvent', { type, x: cx, y: cy, button: 'left', clickCount: type === 'mousePressed' ? 1 : 0, buttons: type === 'mouseMoved' ? 0 : 1 });
      await sleep(150);
    }
    // wait for the transition to register before deciding to retry
    let st = 'intro';
    for (let w = 0; w < 48; w++) {
      st = await ev('window.__ctrl ? window.__ctrl.state : "?"');
      if (st !== 'intro') break;
      await sleep(5000);
    }
    console.log('after click', Math.round(cx), Math.round(cy), 'state:', st);
    if (i !== 0 || st !== 'intro') break;
    await sleep(15000);
  }
}
await sleep(5000);
console.log('final state:', await ev('window.__ctrl ? window.__ctrl.state : "?"'));
console.log(msgs.slice(-15).join('\n') || '(no messages)');
const shot = await send('Page.captureScreenshot', {});
writeFileSync(OUT, Buffer.from(shot.data, 'base64'));
console.log('saved', OUT);
ws.close(); c.kill(); process.exit(0);