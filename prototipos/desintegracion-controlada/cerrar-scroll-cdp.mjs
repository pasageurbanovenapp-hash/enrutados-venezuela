/* Comprobaciones de cierre de la iteración 04.
   1) umbral de progreso con pasos pequeños y lentos
   2) movimiento reducido completo
   Uso: node cerrar-scroll-cdp.mjs [puerto] */
const puerto = Number(process.argv[2] || 9223);
const base = 'http://127.0.0.1:5199/prototipos/desintegracion-controlada/scroll.html';

const lista = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
const objetivo = lista.find((t) => t.type === 'page' && t.url.includes('desintegracion'));
if (!objetivo) { console.error('sin pagina'); process.exit(1); }
const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pend = new Map(); const errores = [];
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); return; }
  if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails?.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errores.push('console.error');
};
const enviar = (method, params) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluar = async (expresion) => {
  const r = await enviar('Runtime.evaluate', { expression: expresion, returnByValue: true, awaitPromise: true });
  return r.result?.result?.value;
};
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const metricas = () => evaluar('({...window.__scroll.metricas, dibujos: window.__scroll.estado().dibujos})');
const estado = () => evaluar('window.__scroll.estado()');
const pMotor = () => evaluar('window.__scroll.estado().p');
const pObjetivo = () => evaluar('window.__scroll.calcularProgreso()');

await enviar('Runtime.enable');
await enviar('Page.enable');

async function listo() {
  for (let i = 0; i < 120; i++) {
    const t = await evaluar("document.getElementById('estado-carga')?.textContent || ''");
    if (t.includes('Malla lista') || t.includes('Movimiento reducido')) return t;
    await esperar(250);
  }
  throw new Error('no carga');
}

await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
await enviar('Page.navigate', { url: `${base}?v=cierre1` });
const carga = await listo();
const { inicio, recorrido } = await evaluar('window.__scroll.medirLimites()');

// ---- 1) pasos de 1 px alrededor de p=0.5 ----
const y0 = Math.round(inicio + 0.48 * recorrido);
const y1 = Math.round(inicio + 0.52 * recorrido);
const antes = await metricas();
let peorRetraso = 0;
let mayorSalto = 0;
const cambios = [];
// Colocarse primero en el inicio de la muestra: si no, el primer cambio
// medido es el salto desde la posicion inicial de la pagina, no del barrido.
await evaluar(`window.scrollTo(0, ${y0})`);
await esperar(160);
let anterior = await pMotor();
for (let y = y0 + 1; y <= y1; y += 1) {
  await evaluar(`window.scrollTo(0, ${y})`);
  await esperar(22);
  const motor = await pMotor();
  const objetivoP = await pObjetivo();
  const retraso = Math.abs(objetivoP - motor);
  if (retraso > peorRetraso) peorRetraso = retraso;
  if (motor !== anterior) {
    const salto = Math.abs(motor - anterior);
    if (salto > mayorSalto) mayorSalto = salto;
    cambios.push(motor);
    anterior = motor;
  }
}
const despues = await metricas();
const pasos = y1 - y0;

// ---- aproximacion lenta a estados intermedios ----
const aproximaciones = {};
for (const objetivoP of [0.25, 0.5, 0.75]) {
  const destino = Math.round(inicio + objetivoP * recorrido);
  for (let y = destino - 10; y <= destino; y += 1) {
    await evaluar(`window.scrollTo(0, ${y})`);
    await esperar(22);
  }
  await esperar(120);
  const motor = await pMotor();
  const real = await pObjetivo();
  aproximaciones[objetivoP] = {
    motor: Number(motor.toFixed(5)),
    objetivo: Number(real.toFixed(5)),
    diferencia: Number(Math.abs(motor - real).toFixed(5)),
  };
}

// ---- 2) movimiento reducido ----
await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await enviar('Page.reload', { ignoreCache: true });
const cargaReducido = await listo();
const antesReducido = await metricas();
const estadoInicial = await estado();
await evaluar(`window.scrollTo(0, ${Math.round(inicio + 0.5 * recorrido)})`);
await esperar(400);
const trasDesplazar = await estado();
const metricasTrasDesplazar = await metricas();
await esperar(900);
const trasEspera = await estado();
const metricasTrasEspera = await metricas();

console.log(JSON.stringify({
  carga,
  pasos,
  umbral: {
    muestra: { desde: y0, hasta: y1 },
    peorRetraso: Number(peorRetraso.toFixed(6)),
    mayorSaltoEntreRenderizados: Number(mayorSalto.toFixed(6)),
    renderizados: despues.renderizados - antes.renderizados,
    solicitudes: despues.solicitudes - antes.solicitudes,
    calculos: despues.calculos - antes.calculos,
  },
  aproximaciones,
  reducido: {
    carga: cargaReducido,
    inicial: estadoInicial,
    trasDesplazar,
    metricasAntes: antesReducido,
    metricasTrasDesplazar,
    trasEspera,
    metricasTrasEspera,
  },
  errores,
}, null, 1));
ws.close();
