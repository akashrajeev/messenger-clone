// capture a clipped screenshot + DOM facts from a URL
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2];
const OUT = process.argv[3];
const WAIT = Number(process.argv[4] || 30000);
const CLIP = process.argv[5] ? JSON.parse(process.argv[5]) : null; // {x,y,width,height,scale}
const PORT = 9355;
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
  if (m.method === 'Runtime.exceptionThrown') msgs.push('EXC: ' + (m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text || '').slice(0, 200));
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') msgs.push('CON-err: ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' ').slice(0, 200));
};
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pending.set(i, { res }); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(WAIT);
const facts = await send('Runtime.evaluate', { expression: `JSON.stringify({canvas: document.querySelectorAll('canvas').length, canvases: [...document.querySelectorAll('canvas')].map(c=>({w:c.width,h:c.height,parent:c.parentElement&&c.parentElement.id||c.parentElement&&c.parentElement.className||c.parentElement.tagName})), appChildren: [...(document.getElementById('app')?.children||[])].map(e=>e.tagName+'#'+e.id+'.'+e.className).slice(0,10)})`, returnByValue: true });
console.log('FACTS:', facts.result?.value);
console.log(msgs.join('\n') || '(no errors)');
const shot = await send('Page.captureScreenshot', CLIP ? { clip: { ...CLIP, scale: CLIP.scale || 1 } } : {});
writeFileSync(OUT, Buffer.from(shot.data, 'base64'));
console.log('saved', OUT);
ws.close(); chrome.kill(); process.exit(0);