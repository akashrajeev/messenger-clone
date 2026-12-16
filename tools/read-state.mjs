// one-off: read __ctrl state from a CDP port
const port = Number(process.argv[2] || 9405);
const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(l.find((t) => t.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
const send = (m, p = {}) => new Promise((res) => { const i = Math.random(); const h = (ev) => { const x = JSON.parse(ev.data); if (x.id === i) { res(x.result); ws.removeEventListener('message', h); } }; ws.addEventListener('message', h); ws.send(JSON.stringify({ id: i, method: m, params: p })); });
await send('Runtime.enable');
const r = await send('Runtime.evaluate', { expression: 'JSON.stringify({state: window.__ctrl ? window.__ctrl.state : "?", enabled: (window.__ctrl && window.__ctrl.currentScene && window.__ctrl.currentScene.button) ? window.__ctrl.currentScene.button.interaction._enabled : null})', returnByValue: true });
console.log(r.result && r.result.value);
ws.close();
process.exit(0);