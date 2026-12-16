// CPU profile (self-time hot functions) on a URL
import { spawn } from 'node:child_process';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'http://127.0.0.1:5173/';
const PORT = 9399;
const c = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--remote-allow-origins=*', '--no-first-run', '--window-size=1440,900', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 30 && !wsUrl; i++) { try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json(); wsUrl = l.find((t) => t.type === 'page')?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await sleep(500); }
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const events = [];
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m.result); pend.delete(m.id); } else events.push(m); };
const send = (method, params = {}) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Runtime.enable'); await send('Page.enable');
await send('Page.navigate', { url: URL });
await sleep(18000);
await send('Profiler.enable');
await send('Profiler.setSamplingInterval', { interval: 2000 });
await send('Profiler.start');
await sleep(4000);
const { profile } = await send('Profiler.stop');
// aggregate self time per function
const self = new Map();
const byId = new Map(profile.nodes.map((n) => [n.id, n]));
for (const n of profile.nodes) {
  const cf = n.callFrame;
  const key = (cf.functionName || '(anon)') + ' @ ' + (cf.url || '').split('/').slice(-1)[0] + ':' + cf.lineNumber;
  self.set(key, (self.get(key) || 0) + (n.hitCount || 0));
}
const total = [...self.values()].reduce((a, b) => a + b, 0);
const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 18);
console.log('total samples:', total);
for (const [k, v] of top) console.log(String(v).padStart(6), (100 * v / total).toFixed(1) + '%', k);
ws.close(); c.kill(); process.exit(0);