/* Validación del adaptador de scroll por el protocolo de depuración.
   Uso: node validar-scroll-cdp.mjs [puerto] */
import fs from 'node:fs';

const puerto = Number(process.argv[2] || 9223);
const base = 'http://127.0.0.1:5199/prototipos/desintegracion-controlada/scroll.html';

const lista = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
const objetivo = lista.find((t) => t.type === 'page' && t.url.includes('desintegracion'));
if (!objetivo) { console.error('sin pagina'); process.exit(1); }

const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0;
const pend = new Map();
const errores = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') {
    errores.push(m.params.exceptionDetails?.exception?.description || m.params.exceptionDetails?.text);
  }
  if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) {
    errores.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
  }
};
const enviar = (method, params) => new Promise((res) => {
  const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
});
const evaluar = async (expresion) => {
  const r = await enviar('Runtime.evaluate', { expression: expresion, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.text);
  return r.result?.result?.value;
};
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

await enviar('Runtime.enable');
await enviar('Page.enable');
await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

async function listo() {
  for (let i = 0; i < 120; i++) {
    const texto = await evaluar("document.getElementById('estado-carga')?.textContent || ''");
    if (texto.includes('Malla lista') || texto.includes('Movimiento reducido')) return texto;
    await esperar(250);
  }
  throw new Error('la pagina no termino de cargar');
}

async function irA(p) {
  await evaluar(`(() => {
    const s = document.getElementById('recorrido');
    const caja = s.getBoundingClientRect();
    const inicio = window.scrollY + caja.top;
    const recorrido = Math.max(1, s.offsetHeight - window.innerHeight);
    window.scrollTo(0, Math.round(inicio + ${p} * recorrido));
  })()`);
  await esperar(140);
  return evaluar('({ p: window.__scroll.estado().p, huella: window.__scroll.huella(), visible: window.__scroll.estado().visible })');
}

async function metricas() {
  return evaluar('({...window.__scroll.metricas, dibujos: window.__scroll.estado().dibujos})');
}

const informe = { estados: {}, recorrido: {}, rafagas: {}, salida: {}, resize: {}, reducido: {}, errores };

await enviar('Page.navigate', { url: `${base}?v=val1` });
informe.carga = await listo();

fs.mkdirSync('capturas/scroll', { recursive: true });
for (const p of [0, 0.25, 0.5, 0.75, 1]) {
  const estado = await irA(p);
  informe.estados[p] = { p: Number(estado.p.toFixed(4)), huella: estado.huella, visible: estado.visible };
  const shot = await enviar('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`capturas/scroll/p-${p.toFixed(2)}.png`, Buffer.from(shot.result.data, 'base64'));
}

informe.recorrido = {
  ida: [],
  vuelta: [],
};
for (const p of [0, 0.25, 0.5, 0.75, 1]) {
  const e = await irA(p);
  informe.recorrido.ida.push({ p, real: Number(e.p.toFixed(4)), huella: e.huella });
}
for (const p of [1, 0.75, 0.5, 0.25, 0]) {
  const e = await irA(p);
  informe.recorrido.vuelta.push({ p, real: Number(e.p.toFixed(4)), huella: e.huella });
}

// detencion: sin cambios mientras no se mueva el scroll
await irA(0.5);
const antesDetencion = await metricas();
await esperar(700);
const despuesDetencion = await metricas();
informe.detencion = { antes: antesDetencion, despues: despuesDetencion };

// rafaga de eventos sinteticos
const antesRafaga = await metricas();
await evaluar("for (let i = 0; i < 500; i++) window.dispatchEvent(new Event('scroll'))");
await esperar(200);
const despuesRafaga = await metricas();
informe.rafagas = { antes: antesRafaga, despues: despuesRafaga };

// cambios rapidos de direccion
await evaluar(`(() => {
  const s = document.getElementById('recorrido');
  const caja = s.getBoundingClientRect();
  const inicio = window.scrollY + caja.top;
  const recorrido = Math.max(1, s.offsetHeight - window.innerHeight);
  const ir = (v) => window.scrollTo(0, Math.round(inicio + v * recorrido));
  for (let i = 0; i < 6; i++) { ir(i % 2 ? 0.25 : 0.75); }
  ir(0.6);
})()`);
await esperar(250);
const trasDirecciones = await irA(0.6);
informe.direcciones = { p: Number(trasDirecciones.p.toFixed(4)), huella: trasDirecciones.huella };

// salida de la seccion
await evaluar('window.scrollTo(0, document.body.scrollHeight)');
await esperar(250);
const antesSalida = await metricas();
const visibleFuera = await evaluar('window.__scroll.estado().visible');
await evaluar("for (let i = 0; i < 200; i++) window.dispatchEvent(new Event('scroll'))");
await esperar(250);
const despuesSalida = await metricas();
informe.salida = { visible: visibleFuera, antes: antesSalida, despues: despuesSalida };

// resize a movil 390 DPR 2
await enviar('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await esperar(400);
const movil = await irA(0.5);
const shotMovil = await enviar('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync('capturas/scroll/movil-390-p0.50.png', Buffer.from(shotMovil.result.data, 'base64'));
informe.resize = { p: Number(movil.p.toFixed(4)), huella: movil.huella, lienzo: await evaluar('({ancho: document.getElementById("bus").width, alto: document.getElementById("bus").height})') };
await enviar('Emulation.clearDeviceMetricsOverride');

// movimiento reducido
await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await enviar('Page.reload', { ignoreCache: true });
informe.reducido.carga = await listo();
await irA(0.5);
await esperar(300);
informe.reducido.estado = await evaluar(`({
  p: window.__scroll.estado().p,
  reducir: window.__scroll.estado().reducir,
  controlDeshabilitado: document.getElementById('progreso').disabled,
  estadoTexto: document.getElementById('estado-carga').textContent,
})`);

informe.metricasFinales = await metricas();
informe.errores = errores;
console.log(JSON.stringify(informe, null, 1));
ws.close();
