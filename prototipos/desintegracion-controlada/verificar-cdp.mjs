const puerto = Number(process.argv[2] || 9222);
const base = 'http://127.0.0.1:5199/prototipos/desintegracion-controlada/';
const r = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
const objetivo = r.find((t) => t.type === 'page' && t.url.includes('desintegracion'));
if (!objetivo) { console.error('sin pagina'); process.exit(1); }
const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const enviar = (method, params) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluar = async (expresion) => {
  const r = await enviar('Runtime.evaluate', { expression: expresion, returnByValue: true });
  return r.result?.result?.value;
};
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

await enviar('Page.enable');
const estadoNormal = async () => ({
  bench: await evaluar('typeof window.__bench'),
  estado: await evaluar("document.getElementById('estado-carga').textContent"),
  progreso: await evaluar("document.getElementById('valor-progreso').value"),
  controlDeshabilitado: await evaluar("document.getElementById('progreso').disabled"),
});

await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
await enviar('Page.navigate', { url: base + '?p=0.5&v=normal' });
await esperar(2500);
const normal = await estadoNormal();

await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await enviar('Page.reload', { ignoreCache: true });
await esperar(2500);
const reducido = await estadoNormal();
const captura = await enviar('Page.captureScreenshot', { format: 'png' });
if (captura.result?.data) {
  const fs = await import('node:fs');
  fs.mkdirSync('capturas/validacion', { recursive: true });
  fs.writeFileSync('capturas/validacion/reducido-iter03.png', Buffer.from(captura.result.data, 'base64'));
}

console.log(JSON.stringify({ normal, reducido }, null, 1));
ws.close();
