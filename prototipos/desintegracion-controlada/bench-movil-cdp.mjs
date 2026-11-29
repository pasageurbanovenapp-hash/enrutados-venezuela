const puerto = Number(process.argv[2] || 9222);
const base = 'http://127.0.0.1:5199/prototipos/desintegracion-controlada/';
const r = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
const objetivo = r.find((t) => t.type === 'page' && t.url.includes('desintegracion'));
const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const enviar = (method, params) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });

await enviar('Page.enable');
await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
await enviar('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await enviar('Page.navigate', { url: base + '?bench=1&v=b390' });

for (let i = 0; i < 160; i++) {
  const r2 = await enviar('Runtime.evaluate', { expression: 'window.__bench || null', returnByValue: true });
  const valor = r2.result?.result?.value;
  if (valor) { console.log(JSON.stringify(valor)); ws.close(); process.exit(0); }
  await new Promise((res) => setTimeout(res, 500));
}
console.error('sin resultado'); process.exit(1);
