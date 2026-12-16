// CDP capture script: records network, console, DOM, screenshots of the live site
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const URL = process.argv[2] || 'https://messenger.abeto.co/';
const OUT = process.argv[3] || 'C:\\Users\\Akash\\messenger-clone\\capture';
const WAIT_MS = Number(process.argv[4] || 25000);
const PORT = 9333;

mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new',
  `--remote-debugging-port=${PORT}`,
  '--remote-allow-origins=*',
  '--no-first-run', '--no-default-browser-check',
  '--disable-popup-blocking',
  '--window-size=1440,900',
  '--hide-scrollbars',
  '--use-angle=swiftshader',
  '--enable-unsafe-swiftshader',
  'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await res.json();
      const page = list.find(t => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(500);
  }
  throw new Error('chrome devtools not reachable');
}

const wsUrl = await getWsUrl();
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

let msgId = 0;
const pending = new Map();
const events = [];
const requests = new Map(); // url -> info
const consoleMsgs = [];

ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { res, rej } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? rej(new Error(JSON.stringify(msg.error))) : res(msg.result);
    return;
  }
  if (msg.method) {
    events.push(msg);
    if (msg.method === 'Network.requestWillBeSent') {
      const r = msg.params;
      requests.set(r.requestId, { url: r.request.url, method: r.request.method, type: r.type, ts: Date.now(), status: null, mime: null, size: 0, failed: false });
    }
    if (msg.method === 'Network.responseReceived') {
      const r = msg.params;
      const rec = requests.get(r.requestId);
      if (rec) { rec.status = r.response.status; rec.mime = r.response.mimeType; rec.size = Number(r.response.headers['content-length'] || r.response.headers['Content-Length'] || 0) || null; rec.fromDiskCache = !!r.response.fromDiskCache; rec.protocol = r.response.protocol; }
    }
    if (msg.method === 'Network.loadingFinished') {
      const rec = requests.get(msg.params.requestId);
      if (rec) rec.loaded = true;
    }
    if (msg.method === 'Network.loadingFailed') {
      const rec = requests.get(msg.params.requestId);
      if (rec) { rec.failed = true; rec.errorText = msg.params.errorText; }
    }
    if (msg.method === 'Runtime.consoleAPICalled') {
      consoleMsgs.push(msg.params.args.map(a => a.value ?? a.description ?? JSON.stringify(a)).join(' '));
    }
  }
};

const send = (method, params = {}) => new Promise((res, rej) => {
  const id = ++msgId;
  pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params }));
});

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable', { maxTotalSize: 100_000_000, maxResourceBufferSize: 20_000_000, maxPostDataSize: 8192 });
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

await send('Page.navigate', { url: URL });
await sleep(WAIT_MS);

// capture runtime info
const info = await send('Runtime.evaluate', {
  expression: `JSON.stringify({
    title: document.title,
    bodyHTMLLen: document.body.innerHTML.length,
    canvases: [...document.querySelectorAll('canvas')].map(c => ({w:c.width,h:c.height,id:c.id,cls:c.className})),
    topElements: [...document.body.children].map(e => ({tag:e.tagName, id:e.id, cls:String(e.className).slice(0,80)})),
    localStorage: Object.fromEntries(Object.keys(localStorage).map(k=>[k, String(localStorage.getItem(k)).slice(0,200)])),
    webgl: !!window.__webgl,
    dpr: window.devicePixelRatio,
    readyState: document.readyState,
  })`,
  returnByValue: true,
});

const dom = await send('Runtime.evaluate', {
  expression: `document.documentElement.outerHTML`,
  returnByValue: true,
});

const shot1 = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(`${OUT}\\screenshot-initial.png`, Buffer.from(shot1.data, 'base64'));

// wait more for intro/scene to finish loading, screenshot again
await sleep(20000);
const shot2 = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(`${OUT}\\screenshot-late.png`, Buffer.from(shot2.data, 'base64'));

const info2 = await send('Runtime.evaluate', {
  expression: `JSON.stringify({ title: document.title, bodyHTMLLen: document.body.innerHTML.length, topElements: [...document.body.children].map(e => ({tag:e.tagName, id:e.id, cls:String(e.className).slice(0,80)})) })`,
  returnByValue: true,
});

writeFileSync(`${OUT}\\dom.html`, dom.result.value || '');
writeFileSync(`${OUT}\\info.json`, (info.result?.value || '{}'));
writeFileSync(`${OUT}\\info-late.json`, (info2.result?.value || '{}'));
writeFileSync(`${OUT}\\console.json`, JSON.stringify(consoleMsgs, null, 2));

const reqList = [...requests.values()].filter(r => r.url.startsWith('http'));
writeFileSync(`${OUT}\\requests.json`, JSON.stringify(reqList, null, 2));

// also fetch body HTML of any failed
console.log('URLs captured:', reqList.length);
console.log('Failed:', reqList.filter(r => r.failed).map(r => r.url + ' :: ' + r.errorText).join('\n'));
console.log('Info:', info.result?.value);
console.log('Info-late:', info2.result?.value);

ws.close();
chrome.kill();
process.exit(0);