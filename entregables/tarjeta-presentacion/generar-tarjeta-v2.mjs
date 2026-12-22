/**
 * Tarjeta Enrutados Venezuela — versión 2 (horizontal 90 × 54 mm).
 *
 * Reconstrucción vectorial de la propuesta del archivo Presentación1-actualizada.pptx,
 * con formato exacto de imprenta:
 *   - Corte final: 90 × 54 mm (horizontal, tamaño estándar)
 *   - Sangrado: 3 mm por lado -> páginas PDF de 96 × 60 mm
 *   - Zona segura: 4 mm dentro del corte (todo el contenido medido dentro de ella)
 *   - Icono de marca recoloreado: fondo #0E1648 (mismo azul que la tarjeta)
 *   - QR vectorial (corrección H) hacia la landing; badges de contacto en vector puro
 *
 * Salidas (mismo nombre que la versión anterior, sobrescribe):
 *   tarjeta-enrutados-imprenta.pdf (96 × 60 mm) · tarjeta-enrutados-marcas-corte.pdf (110 × 70)
 *   frente-300dpi.png / reverso-300dpi.png / vista-previa-tarjeta.png
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(aqui, '../..');
const landing = path.join(repo, 'artifacts/enrutados-venezuela');
const require = createRequire(import.meta.url);
const QR = require('/tmp/qr-tools/node_modules/qrcode');
const { chromium } = createRequire(path.join(repo, 'tools/package.json'))('playwright');

const LANDING_URL = 'https://pasageurbanovenapp-hash.github.io/enrutados-venezuela/';

const AZUL_TARJETA = '#0E1648';
const AZUL_SUAVE = '#B9C3E8';
const ACENTO = '#70C4DF';
const NARANJA = '#FF9D00';
const BLANCO = '#FFFFFF';

const iconoSvg = fs.readFileSync(path.join(aqui, 'enrutados-icono-recoloreado.svg'), 'utf8');
const fotoPng = fs.readFileSync(path.join(aqui, 'medios/image1.png')).toString('base64');
const waPath = fs.readFileSync(path.join(aqui, 'iconos/whatsapp.svg'), 'utf8').match(/<path d="([^"]+)"/)[1];
const gmailPath = fs.readFileSync(path.join(aqui, 'iconos/gmail.svg'), 'utf8').match(/<path d="([^"]+)"/)[1];
const fuentes = {};
for (const [k, f] of Object.entries({ 400: 'Montserrat-Regular.ttf', 500: 'Montserrat-Medium.ttf', 600: 'Montserrat-SemiBold.ttf', 700: 'Montserrat-Bold.ttf' })) {
  fuentes[k] = fs.readFileSync(path.join(aqui, 'fuentes', f)).toString('base64');
}

const qrSvg = await QR.toString(LANDING_URL, {
  type: 'svg',
  errorCorrectionLevel: 'H',
  margin: 4,
  color: { dark: '#0E1648ff', light: '#ffffffff' },
});
fs.writeFileSync(path.join(aqui, 'qr-landing.svg'), qrSvg);

const css = `
  @font-face { font-family: 'Montserrat'; font-weight: 400; src: url(data:font/ttf;base64,${fuentes[400]}) format('truetype'); }
  @font-face { font-family: 'Montserrat'; font-weight: 500; src: url(data:font/ttf;base64,${fuentes[500]}) format('truetype'); }
  @font-face { font-family: 'Montserrat'; font-weight: 600; src: url(data:font/ttf;base64,${fuentes[600]}) format('truetype'); }
  @font-face { font-family: 'Montserrat'; font-weight: 700; src: url(data:font/ttf;base64,${fuentes[700]}) format('truetype'); }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .tarjeta {
    position: relative;
    width: 96mm;
    height: 60mm;
    overflow: hidden;
    background: ${AZUL_TARJETA};
    color: ${BLANCO};
    font-family: 'Montserrat', sans-serif;
    page-break-after: always;
    break-after: page;
  }
  .tarjeta:last-child { page-break-after: auto; break-after: auto; }

  .bloque-marca {
    position: absolute;
    top: 7mm;
    left: 7mm;
    display: flex;
    align-items: center;
    gap: 2.4mm;
  }
  .bloque-marca__icono { width: 12mm; height: 12mm; }
  .bloque-marca__icono--chico { width: 9.5mm; height: 9.5mm; }
  .bloque-marca__icono svg { width: 100%; height: 100%; display: block; }
  .bloque-marca__nombre {
    font-size: 14.5pt;
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1;
    color: ${BLANCO};
  }
  .bloque-marca__pais {
    margin-top: 0.8mm;
    font-size: 5.2pt;
    font-weight: 600;
    letter-spacing: 0.34em;
    line-height: 1;
    color: ${AZUL_SUAVE};
  }

  /* ── FRENTE ─────────────────────────────────────────────────────────── */
  .frente__foto {
    position: absolute;
    left: -1mm;
    bottom: -1mm;
    width: 58.6mm;
    height: 33mm;
    object-fit: cover;
    object-position: center bottom;
  }
  .frente__columna-qr {
    position: absolute;
    top: 19mm;
    left: 61.5mm;
    width: 24.5mm;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.1mm;
  }
  .frente__qr-ayuda {
    font-size: 6.2pt;
    font-weight: 500;
    color: ${AZUL_SUAVE};
    white-space: nowrap;
  }
  .qr-marco {
    width: 22mm;
    height: 22mm;
    border-radius: 1.8mm;
    background: ${BLANCO};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .qr-marco svg { width: 21mm; height: 21mm; display: block; }
  .frente__eslogan {
    position: absolute;
    top: 44.4mm;
    left: 61.5mm;
    width: 24.5mm;
    text-align: center;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: ${BLANCO};
  }
  .frente__eslogan span {
    display: block;
    font-size: 7.8pt;
    line-height: 1.4;
  }

  /* ── REVERSO ────────────────────────────────────────────────────────── */
  .reverso__lema {
    position: absolute;
    top: 9.5mm;
    right: 7mm;
    font-size: 6pt;
    font-weight: 600;
    color: ${ACENTO};
    white-space: nowrap;
  }
  .reverso__preguntas {
    position: absolute;
    top: 17.4mm;
    left: 7mm;
    width: 42mm;
    display: flex;
    flex-direction: column;
    gap: 2.6mm;
  }
  .pregunta__rol {
    font-size: 5.6pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: ${ACENTO};
    margin-bottom: 0.7mm;
  }
  .pregunta__texto {
    font-size: 6.5pt;
    font-weight: 500;
    line-height: 1.3;
    color: ${ACENTO};
  }
  .reverso__columna-contacto {
    position: absolute;
    top: 17mm;
    left: 52mm;
    width: 34mm;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
  .reverso__eslogan {
    font-weight: 700;
    letter-spacing: -0.015em;
    text-align: right;
    color: ${BLANCO};
  }
  .reverso__eslogan span {
    display: block;
    font-size: 9.5pt;
    line-height: 4mm;
    height: 4mm;
  }
  .reverso__badges {
    display: flex;
    gap: 2.5mm;
    margin-top: 3.4mm;
  }
  .badge {
    width: 9mm;
    height: 9mm;
    border-radius: 2mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .badge svg { width: 5.6mm; height: 5.6mm; display: block; }
  .badge--wa { background: #25d366; }
  .badge--wa svg { fill: #ffffff; }
  .badge--gmail { background: #ffffff; }
  .badge--tel { background: #94a3b8; }
  .badge--tel svg { stroke: #ffffff; }
  .reverso__contacto-etiqueta {
    margin-top: 3mm;
    font-size: 5.8pt;
    font-weight: 600;
    letter-spacing: 0.14em;
    color: ${AZUL_SUAVE};
  }
  .reverso__telefono {
    margin-top: 0.8mm;
    font-size: 10.5pt;
    font-weight: 700;
    letter-spacing: 0.01em;
    color: ${NARANJA};
    white-space: nowrap;
  }
  .reverso__correo {
    margin-top: 0.9mm;
    font-size: 5.7pt;
    font-weight: 500;
    color: ${AZUL_SUAVE};
    white-space: nowrap;
  }
`;

const lockup = (chico = false) => `
  <div class="bloque-marca">
    <div class="bloque-marca__icono ${chico ? 'bloque-marca__icono--chico' : ''}">${iconoSvg}</div>
    <div>
      <div class="bloque-marca__nombre">enrutados</div>
      <div class="bloque-marca__pais">VENEZUELA</div>
    </div>
  </div>`;

const paginaFrente = `
  <section class="tarjeta" id="frente">
    ${lockup(false)}
    <img class="frente__foto" src="data:image/png;base64,${fotoPng}" alt="" />
    <div class="frente__columna-qr">
      <div class="frente__qr-ayuda">Escanea para conocer mas</div>
      <div class="qr-marco">${qrSvg}</div>
    </div>
    <div class="frente__eslogan"><span>¡Tu nueva forma</span><span>de viajar!</span></div>
  </section>`;

const paginaReverso = `
  <section class="tarjeta" id="reverso">
    ${lockup(true)}
    <div class="reverso__lema">¡Movilidad urbana hecha aquí!</div>
    <div class="reverso__preguntas">
      <div>
        <div class="pregunta__rol">PASAJERO</div>
        <div class="pregunta__texto">¿Imaginas viajar sin preocuparte por efectivo?</div>
      </div>
      <div>
        <div class="pregunta__rol">CONDUCTOR</div>
        <div class="pregunta__texto">¿Tienes claridad sobre tus viajes y registros?</div>
      </div>
      <div>
        <div class="pregunta__rol">ASOCIACIÓN</div>
        <div class="pregunta__texto">¿Puedes consultar y verificar la operación de tus unidades?</div>
      </div>
    </div>
    <div class="reverso__columna-contacto">
      <div class="reverso__eslogan"><span>¡Que moverse sea</span><span>más claro!</span></div>
      <div class="reverso__badges">
        <div class="badge badge--wa"><svg viewBox="0 0 24 24"><path d="${waPath}"/></svg></div>
        <div class="badge badge--gmail">
          <svg viewBox="0 0 24 24">
            <defs><linearGradient id="gm" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stop-color="#4285F4"/><stop offset="0.32" stop-color="#EA4335"/>
              <stop offset="0.58" stop-color="#FBBC04"/><stop offset="0.85" stop-color="#34A853"/>
            </linearGradient></defs>
            <path fill="url(#gm)" d="${gmailPath}"/>
          </svg>
        </div>
        <div class="badge badge--tel">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </div>
      </div>
      <div class="reverso__contacto-etiqueta">CONTACTO</div>
      <div class="reverso__telefono">0414 471 98 04</div>
      <div class="reverso__correo">urbanpassage.mvp2025@gmail.com</div>
    </div>
  </section>`;

const marcasSvg = `
  <svg width="110mm" height="70mm" viewBox="0 0 110 70" style="position:absolute;inset:0;pointer-events:none" fill="none" stroke="#000" stroke-width="0.18">
    <path d="M10 7 H20 M7 10 V20 M100 7 H90 M103 10 V20 M10 63 H20 M7 60 V50 M100 63 H90 M103 60 V50"/>
  </svg>`;

const html = (paginas, conMarcas = false) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Tarjeta Enrutados Venezuela — 90 × 54 mm</title>
<style>
  ${css}
  @page { size: ${conMarcas ? '110mm 70mm' : '96mm 60mm'}; margin: 0; }
  ${conMarcas ? '.hoja-marcas { position: relative; width: 110mm; height: 70mm; overflow: hidden; page-break-after: always; break-after: page; } .hoja-marcas:last-child { page-break-after: auto; break-after: auto; } .hoja-marcas .tarjeta { position: absolute; top: 7mm; left: 7mm; page-break-after: auto; break-after: auto; }' : ''}
</style>
</head>
<body>
  ${conMarcas ? `<div class="hoja-marcas">${paginas[0]}${marcasSvg}</div><div class="hoja-marcas">${paginas[1]}${marcasSvg}</div>` : paginas.join('')}
</body>
</html>`;

fs.writeFileSync(path.join(aqui, 'tarjeta-imprenta.html'), html([paginaFrente, paginaReverso], false));
fs.writeFileSync(path.join(aqui, 'tarjeta-marcas.html'), html([paginaFrente, paginaReverso], true));

const browser = await chromium.launch();

const page = await browser.newPage();
await page.goto('file://' + path.join(aqui, 'tarjeta-imprenta.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const medicion = await page.evaluate(() => {
  const pxAMm = 25.4 / 96;
  const mm = (v) => +(v * pxAMm).toFixed(2);
  const out = {};
  for (const cara of ['frente', 'reverso']) {
    const root = document.getElementById(cara).getBoundingClientRect();
    out[cara] = [...document.getElementById(cara).querySelectorAll('.bloque-marca, .frente__qr-ayuda, .qr-marco, .frente__eslogan, .reverso__lema, .reverso__preguntas, .pregunta__rol, .pregunta__texto, .reverso__columna-contacto, .reverso__eslogan, .reverso__badges, .reverso__contacto-etiqueta, .reverso__telefono, .reverso__correo')].map((el) => {
      const r = el.getBoundingClientRect();
      return {
        sel: el.className.split(' ')[0],
        xMm: mm(r.left - root.left),
        yMm: mm(r.top - root.top),
        wMm: mm(r.width),
        hMm: mm(r.height),
        segura: r.left - root.left >= 7 * 3.779527559 - 1 && r.right - root.left <= 89 * 3.779527559 + 1 && r.top - root.top >= 7 * 3.779527559 - 1 && r.bottom - root.top <= 53 * 3.779527559 + 1,
      };
    });
  }
  return out;
});
const mal = [...medicion.frente, ...medicion.reverso].filter((m) => !m.segura);
console.log(medicion.frente.length + medicion.reverso.length, 'elementos medidos;', mal.length, 'fuera de zona segura');
if (mal.length) console.log('FUERA:', JSON.stringify(mal));

await page.pdf({
  path: path.join(aqui, 'tarjeta-enrutados-imprenta.pdf'),
  width: '96mm', height: '60mm',
  printBackground: true, preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

await page.goto('file://' + path.join(aqui, 'tarjeta-marcas.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: path.join(aqui, 'tarjeta-enrutados-marcas-corte.pdf'),
  width: '110mm', height: '70mm',
  printBackground: true, preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

for (const cara of ['frente', 'reverso']) {
  const p = await browser.newPage({ viewport: { width: 363, height: 227 }, deviceScaleFactor: 300 / 96 });
  await p.setContent(html([cara === 'frente' ? paginaFrente : paginaReverso], false), { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '@page { size: 96mm 60mm; } .tarjeta { page-break-after: auto !important; }' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({
    path: path.join(aqui, `${cara}-300dpi.png`),
    clip: { x: 0, y: 0, width: 96 / 25.4 * 96, height: 60 / 25.4 * 96 },
  });
  await p.close();
}

const previa = await browser.newPage({ viewport: { width: 1520, height: 760 }, deviceScaleFactor: 1 });
await previa.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
  ${css}
  * { box-sizing: border-box; }
  body { margin: 0; background: #e8ebf2; font-family: system-ui, sans-serif; color: #1e293b; }
  h2 { text-align: center; margin: 0; font-size: 22px; padding-top: 34px; }
  .detalle { text-align: center; margin: 4px 0 0; font-size: 13px; color: #64748b; }
  .laminas { display: flex; justify-content: center; gap: 44px; padding: 34px 30px 30px; }
  .lamina { display: flex; flex-direction: column; align-items: center; gap: 12px; }
  .marco { width: 768px; height: 480px; box-shadow: 0 12px 32px rgba(15,23,42,0.18); overflow: hidden; }
  .marco .tarjeta { width: 96mm; height: 60mm; transform: scale(2.1169); transform-origin: top left; page-break-after: auto; break-after: auto; }
  .etiqueta { font-size: 15px; font-weight: 600; }
  .sub { font-size: 12px; color: #64748b; }
</style></head><body>
  <h2>Tarjeta Enrutados Venezuela · 90 × 54 mm horizontal (sangrado 3 mm)</h2>
  <p class="detalle">Propuesta actualizada · PDF vectorial listo para imprenta · icono recoloreado al azul de la tarjeta</p>
  <div class="laminas">
    <div class="lamina"><div class="marco">${paginaFrente}</div><div class="etiqueta">Frente</div><div class="sub">Foto · QR vectorial · eslogan</div></div>
    <div class="lamina"><div class="marco">${paginaReverso}</div><div class="etiqueta">Reverso</div><div class="sub">Preguntas por rol · contacto</div></div>
  </div>
</body></html>`, { waitUntil: 'networkidle' });
await previa.evaluate(() => document.fonts.ready);
await previa.screenshot({ path: path.join(aqui, 'vista-previa-tarjeta.png') });

await browser.close();
console.log('v2 generada.');
