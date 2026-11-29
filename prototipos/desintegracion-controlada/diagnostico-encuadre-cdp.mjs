/* Diagnóstico del encuadre: caja real del bus, cobertura, centrado y recorte.
   Uso: node diagnostico-encuadre-cdp.mjs [puerto] */
import fs from 'node:fs';

const puerto = Number(process.argv[2] || 9223);
const base = 'http://127.0.0.1:5199/prototipos/desintegracion-controlada/scroll.html';
const sub = process.argv[3] || 'medicion';

const lista = await (await fetch(`http://127.0.0.1:${puerto}/json/list`)).json();
const objetivo = lista.find((t) => t.type === 'page' && t.url.includes('desintegracion'));
if (!objetivo) { console.error('sin pagina'); process.exit(1); }
const ws = new WebSocket(objetivo.webSocketDebuggerUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let id = 0; const pend = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const enviar = (method, params) => new Promise((res) => { const i = ++id; pend.set(i, res); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluar = async (expresion) => {
  const r = await enviar('Runtime.evaluate', { expression: expresion, returnByValue: true, awaitPromise: true });
  return r.result?.result?.value;
};
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

await enviar('Runtime.enable');
await enviar('Page.enable');
await enviar('Network.enable');
await enviar('Network.setCacheDisabled', { cacheDisabled: true });
await enviar('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });

const medir = () => evaluar(`(() => {
  const c = document.getElementById('bus');
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;
  const d = ctx.getImageData(0, 0, w, h).data;
  const bg = [8, 27, 38];
  let minx = w, maxx = -1, miny = h, maxy = -1, n = 0;
  let borde = { arriba: 0, abajo: 0, izquierda: 0, derecha: 0 };
  const paso = 2;
  for (let y = 0; y < h; y += paso) {
    for (let x = 0; x < w; x += paso) {
      const i = (y * w + x) * 4;
      const dif = Math.abs(d[i] - bg[0]) + Math.abs(d[i + 1] - bg[1]) + Math.abs(d[i + 2] - bg[2]);
      if (dif > 12) {
        n += 1;
        if (x < minx) minx = x;
        if (x > maxx) maxx = x;
        if (y < miny) miny = y;
        if (y > maxy) maxy = y;
        if (y <= paso) borde.arriba += 1;
        if (y >= h - paso - 1) borde.abajo += 1;
        if (x <= paso) borde.izquierda += 1;
        if (x >= w - paso - 1) borde.derecha += 1;
      }
    }
  }
  const cajaCss = c.getBoundingClientRect();
  return {
    lienzo: { cssAncho: cajaCss.width, cssAlto: cajaCss.height, realAncho: w, realAlto: h, dpr: window.devicePixelRatio },
    nivel: document.getElementById('detalle-activo').textContent,
    caja: maxx < 0 ? null : {
      anchoRel: (maxx - minx) / w, altoRel: (maxy - miny) / h,
      centroX: ((minx + maxx) / 2) / w, centroY: ((miny + maxy) / 2) / h,
      cobertura: (n * paso * paso) / (w * h),
      altoCss: (maxy - miny) / (w / cajaCss.width),
    },
    borde,
  };
})()`);

async function irA(p) {
  await evaluar(`(() => {
    const s = document.getElementById('recorrido');
    const caja = s.getBoundingClientRect();
    const inicio = window.scrollY + caja.top;
    const rec = Math.max(1, s.offsetHeight - window.innerHeight);
    window.scrollTo(0, Math.round(inicio + ${p} * rec));
  })()`);
  await esperar(180);
}

async function recorrido(nombre) {
  const salida = { viewport: nombre, estados: {} };
  for (const p of [0, 0.25, 0.5, 0.75, 1]) {
    await irA(p);
    salida.estados[p] = await medir();
    const shot = await enviar('Page.captureScreenshot', { format: 'png' });
    fs.mkdirSync(`capturas/encuadre/${sub}`, { recursive: true });
    fs.writeFileSync(`capturas/encuadre/${sub}/${nombre}-p${p.toFixed(2)}.png`, Buffer.from(shot.result.data, 'base64'));
  }
  return salida;
}

await enviar('Page.navigate', { url: `${base}?v=diag` });
await esperar(2500);
const escritorio = await recorrido('escritorio');

await enviar('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await esperar(600);
const movil = await recorrido('movil');

console.log(JSON.stringify({ escritorio, movil }, null, 1));
ws.close();
