/**
 * Genera el arte de imprenta de la tarjeta Enrutados Venezuela (50 x 90 mm vertical).
 *
 * Entradas (rutas relativas a la raíz del monorepo):
 *  - Logo vectorial D14: artifacts/enrutados-venezuela/src/assets/brand/enrutados-symbol.svg
 *  - Tipografías: DM Sans variable (fuentes/DMSans-Variable.ttf) y Space Mono local del proyecto
 *
 * Salidas en entregables/tarjeta-presentacion/:
 *  - tarjeta-enrutados-imprenta.pdf     (2 páginas de 56 x 96 mm: corte 50 x 90 mm + 3 mm de sangrado)
 *  - tarjeta-enrutados-marcas-corte.pdf (2 páginas de 70 x 110 mm con marcas de corte fuera del corte)
 *  - qr-landing.svg                     (QR vectorial H, azul cobalto sobre blanco)
 *  - frente-300dpi.png / reverso-300dpi.png / vista-previa-tarjeta.png
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(aqui, '../..');
const landing = path.join(repo, 'artifacts/enrutados-venezuela');
const require = createRequire(import.meta.url);
const { chromium } = createRequire(path.join(repo, 'tools/package.json'))('playwright');

const LANDING_URL = 'https://pasageurbanovenapp-hash.github.io/enrutados-venezuela/';
const CORREO = 'urbanpassage.mvp2025@gmail.com';
const WHATSAPP = '0414-4719804';

const symbolSvg = fs.readFileSync(path.join(landing, 'src/assets/brand/enrutados-symbol.svg'), 'utf8');
const fontDmSans400 = fs.readFileSync(path.join(aqui, 'fuentes/DMSans-400.ttf')).toString('base64');
const fontDmSans500 = fs.readFileSync(path.join(aqui, 'fuentes/DMSans-500.ttf')).toString('base64');
const fontDmSans600 = fs.readFileSync(path.join(aqui, 'fuentes/DMSans-600.ttf')).toString('base64');
const fontDmSans700 = fs.readFileSync(path.join(aqui, 'fuentes/DMSans-700.ttf')).toString('base64');
const fontSpaceMono700 = fs.readFileSync(path.join(landing, 'src/assets/fonts/space-mono-700-latin.woff2')).toString('base64');
const fontSpaceMono400 = fs.readFileSync(path.join(landing, 'src/assets/fonts/space-mono-400-latin.woff2')).toString('base64');

// Reutiliza el QR vectorial ya validado; para regenerarlo desde cero basta instalar
// `qrcode` en cualquier carpeta temporal y pasar su ruta en QR_MODULE.
const qrPath = path.join(aqui, 'qr-landing.svg');
let qrSvg;
if (process.env.QR_MODULE) {
  const QR = require(process.env.QR_MODULE);
  qrSvg = await QR.toString(LANDING_URL, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 4,
    color: { dark: '#0a1138ff', light: '#ffffffff' },
  });
  fs.writeFileSync(qrPath, qrSvg);
} else {
  qrSvg = fs.readFileSync(qrPath, 'utf8');
}

const lockup = (oscuro = true) => `
  <div class="lockup">
    <div class="lockup__mark">${symbolSvg}</div>
    <div class="lockup__texto">
      <div class="lockup__nombre ${oscuro ? '' : 'lockup__nombre--navy'}">enrutados</div>
      <div class="lockup__pais ${oscuro ? '' : 'lockup__pais--navy'}">VENEZUELA</div>
    </div>
  </div>`;

const iconoMensaje = `<svg class="icono-contacto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>`;
const iconoCorreo = `<svg class="icono-contacto" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>`;

const cssBase = `
  @font-face {
    font-family: 'DM Sans';
    font-weight: 400;
    src: url(data:font/ttf;base64,${fontDmSans400}) format('truetype');
  }
  @font-face {
    font-family: 'DM Sans';
    font-weight: 500;
    src: url(data:font/ttf;base64,${fontDmSans500}) format('truetype');
  }
  @font-face {
    font-family: 'DM Sans';
    font-weight: 600;
    src: url(data:font/ttf;base64,${fontDmSans600}) format('truetype');
  }
  @font-face {
    font-family: 'DM Sans';
    font-weight: 700;
    src: url(data:font/ttf;base64,${fontDmSans700}) format('truetype');
  }
  @font-face {
    font-family: 'Space Mono';
    font-weight: 400;
    src: url(data:font/woff2;base64,${fontSpaceMono400}) format('woff2');
  }
  @font-face {
    font-family: 'Space Mono';
    font-weight: 700;
    src: url(data:font/woff2;base64,${fontSpaceMono700}) format('woff2');
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .tarjeta {
    position: relative;
    width: 56mm;
    height: 96mm;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .tarjeta:last-child { page-break-after: auto; break-after: auto; }

  /* ── FRENTE: azul marino cobalto (#0a1138) ─────────────────────────── */
  .frente {
    background:
      radial-gradient(ellipse 42mm 36mm at 12% 92%, rgba(56, 226, 255, 0.09), transparent 72%),
      linear-gradient(160deg, #101a52 0%, #0a1138 46%, #081032 100%);
    color: #f4f7ff;
    font-family: 'DM Sans', sans-serif;
  }
  .trama-ruta {
    position: absolute;
    left: -4mm;
    bottom: 8mm;
    width: 46mm;
    height: 34mm;
    opacity: 0.16;
    pointer-events: none;
  }
  .frente__cabecera {
    position: absolute;
    top: 9mm;
    right: 7mm;
    display: flex;
    justify-content: flex-end;
  }
  .lockup {
    display: flex;
    align-items: center;
    gap: 1.8mm;
  }
  .lockup__mark { width: 7.2mm; height: 5.64mm; display: flex; }
  .lockup__mark svg { width: 100%; height: 100%; display: block; }
  .lockup__nombre {
    font-size: 13.5pt;
    font-weight: 700;
    letter-spacing: -0.035em;
    line-height: 1;
    color: #f4f7ff;
  }
  .lockup__nombre--navy { color: #0a1138; }
  .lockup__pais {
    margin-top: 0.65mm;
    font-size: 5.4pt;
    font-weight: 700;
    letter-spacing: 0.36em;
    line-height: 1;
    color: #dbe4ff;
  }
  .lockup__pais--navy { color: #3b4a6b; }

  .riel {
    position: absolute;
    top: 22.6mm;
    right: 7mm;
    width: 40mm;
    height: 0.35mm;
    background: linear-gradient(90deg, #38e2ff 0%, #38e2ff 62%, #ffa24a 100%);
  }
  .riel::before,
  .riel::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 1.35mm;
    height: 1.35mm;
    border-radius: 50%;
    background: #0a1138;
    box-shadow: inset 0 0 0 0.4mm #38e2ff;
    transform: translateY(-50%);
  }
  .riel::before { left: 0; }
  .riel::after { right: 0; background: #ffa24a; box-shadow: inset 0 0 0 0.4mm #ffa24a; }
  .frente__riel-caption {
    position: absolute;
    top: 24.3mm;
    right: 7mm;
    font-family: 'Space Mono', monospace;
    font-size: 4.8pt;
    font-weight: 400;
    letter-spacing: 0.12em;
    color: #a9b6e0;
  }

  .qr-bloque {
    position: absolute;
    top: 28.6mm;
    left: 7mm;
    width: 42mm;
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .qr-marco {
    width: 36.6mm;
    height: 36.6mm;
    border-radius: 2.2mm;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .qr-marco svg {
    width: 35.4mm;
    height: 35.4mm;
    display: block;
  }
  .qr-ayuda {
    margin-top: 3.1mm;
    white-space: nowrap;
    font-size: 6.6pt;
    font-weight: 500;
    letter-spacing: 0.03em;
    color: #dbe4ff;
    text-align: center;
  }
  .frente__cierre {
    position: absolute;
    bottom: 9mm;
    right: 7mm;
    display: flex;
    align-items: center;
    gap: 1.8mm;
    font-size: 8.6pt;
    font-weight: 700;
    letter-spacing: -0.015em;

    color: #f4f7ff;
  }
  .frente__cierre i {
    width: 2mm;
    height: 2mm;
    border-radius: 50%;
    background: #ffa24a;
    flex: none;
  }

  /* ── REVERSO: blanco, todo alineado a la derecha ───────────────────── */
  .reverso {
    background: #ffffff;
    color: #0a1138;
    font-family: 'DM Sans', sans-serif;
    text-align: right;
  }
  .reverso__cabecera {
    position: absolute;
    top: 9mm;
    right: 7mm;
    display: flex;
    justify-content: flex-end;
  }
  .reverso__riel {
    position: absolute;
    top: 22mm;
    right: 7mm;
    width: 18mm;
    height: 0.4mm;
    background: linear-gradient(90deg, #38e2ff 0%, #ffa24a 100%);
  }
  .reverso__identidad {
    position: absolute;
    top: 27.5mm;
    right: 7mm;
  }
  .reverso__nombre {
    font-size: 12.2pt;
    font-weight: 700;
    letter-spacing: -0.025em;
    line-height: 1.15;
    color: #0a1138;
  }
  .reverso__rol {
    margin-top: 1.4mm;
    font-size: 8.1pt;
    font-weight: 500;
    color: #3b4a6b;
  }
  .reverso__contacto {
    position: absolute;
    top: 43mm;
    right: 7mm;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 3mm;
  }
  .fila-contacto {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.7mm;
    white-space: nowrap;
  }
  .fila-contacto__etiqueta {
    display: inline-flex;
    align-items: center;
    gap: 1.2mm;
    font-family: 'Space Mono', monospace;
    font-size: 5.4pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: #028cdd;
  }
  .fila-contacto__etiqueta svg { width: 2.6mm; height: 2.6mm; }
  .fila-contacto--tel .fila-contacto__valor {
    font-size: 9.6pt;
    font-weight: 700;
    color: #0a1138;

  }
  .fila-contacto--mail .fila-contacto__valor {
    font-size: 6.6pt;
    font-weight: 600;
    color: #1c2b52;

  }
  .reverso__cierre {
    position: absolute;
    bottom: 9mm;
    right: 7mm;
    padding-top: 2mm;
    border-top: 0.5mm solid #03c6cd;
    font-size: 10pt;
    font-weight: 700;
    line-height: 1.22;
    letter-spacing: -0.02em;

    color: #0e7490;
  }
`;

const paginaFrente = `
  <section class="tarjeta frente" id="frente">
    <svg class="trama-ruta" viewBox="0 0 120 90" fill="none" stroke="#38e2ff" stroke-width="0.6">
      <path d="M0 70 H34 L50 54 H92 L110 36 H120"/>
      <path d="M0 84 H44 L60 68 H120" opacity="0.6"/>
      <circle cx="34" cy="70" r="2.2" fill="#0a1138" stroke="#38e2ff"/>
      <circle cx="50" cy="54" r="2.2" fill="#0a1138" stroke="#38e2ff"/>
      <circle cx="92" cy="54" r="2.2" fill="#0a1138" stroke="#38e2ff"/>
    </svg>
    <div class="frente__cabecera">${lockup(true)}</div>
    <div class="riel"></div>
    <div class="frente__riel-caption">MOVILIDAD HECHA AQUÍ</div>
    <div class="qr-bloque">
      <div class="qr-marco">${qrSvg}</div>
      <div class="qr-ayuda">Escanea para conocer Enrutados</div>
    </div>
    <div class="frente__cierre"><i></i>Tu nueva forma de viajar</div>
  </section>`;

const paginaReverso = `
  <section class="tarjeta reverso" id="reverso">
    <div class="reverso__cabecera">${lockup(false)}</div>
    <div class="reverso__riel"></div>
    <div class="reverso__identidad">
      <div class="reverso__nombre">Lcdo. Elvis Polanco</div>
      <div class="reverso__rol">Desarrollador independiente</div>
    </div>
    <div class="reverso__contacto">
      <div class="fila-contacto fila-contacto--tel">
        <span class="fila-contacto__etiqueta">WHATSAPP ${iconoMensaje}</span>
        <span class="fila-contacto__valor">${WHATSAPP}</span>
      </div>
      <div class="fila-contacto fila-contacto--mail">
        <span class="fila-contacto__etiqueta">CORREO ${iconoCorreo}</span>
        <span class="fila-contacto__valor">${CORREO}</span>
      </div>
    </div>
    <div class="reverso__cierre">¡Que moverse sea<br />más claro!</div>
  </section>`;

const marcasSvg = `
  <svg width="70mm" height="110mm" viewBox="0 0 70 110" style="position:absolute;inset:0;pointer-events:none" fill="none" stroke="#000" stroke-width="0.18">
    <!-- Caja de corte 50 x 90 mm desplazada +10 mm (deja 7 mm fuera de la sangria de 3 mm) -->
    <path d="M7 10 H17 M10 7 V17 M53 10 H63 M60 7 V17 M7 100 H17 M10 93 V103 M53 100 H63 M60 93 V103"/>
  </svg>`;

const html = (paginas, conMarcas = false) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<title>Tarjeta Enrutados Venezuela</title>
<style>
  ${cssBase}
  @page { size: ${conMarcas ? '70mm 110mm' : '56mm 96mm'}; margin: 0; }
  ${conMarcas ? '.hoja-marcas { position: relative; width: 70mm; height: 110mm; overflow: hidden; page-break-after: always; break-after: page; } .hoja-marcas:last-child { page-break-after: auto; break-after: auto; } .hoja-marcas .tarjeta { position: absolute; top: 10mm; left: 10mm; page-break-after: auto; break-after: auto; }' : ''}
</style>
</head>
<body>
  ${conMarcas ? `<div class="hoja-marcas">${paginas[0]}${marcasSvg}</div><div class="hoja-marcas">${paginas[1]}${marcasSvg}</div>` : paginas.join('')}
</body>
</html>`;

fs.writeFileSync(path.join(aqui, 'tarjeta-imprenta.html'), html([paginaFrente, paginaReverso], false));
fs.writeFileSync(path.join(aqui, 'tarjeta-marcas.html'), html([paginaFrente, paginaReverso], true));

const browser = await chromium.launch();

// 1. PDF de imprenta (56 x 96 mm) + medición de zona segura
const page = await browser.newPage();
await page.goto('file://' + path.join(aqui, 'tarjeta-imprenta.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);

const medicion = await page.evaluate(() => {
  const pxAMm = 25.4 / 96;
  const mm = (v) => +(v * pxAMm).toFixed(2);
  const revision = {};
  for (const cara of ['frente', 'reverso']) {
    const root = document.getElementById(cara).getBoundingClientRect();
    const selectores = ['.frente__cabecera', '.riel', '.frente__riel-caption', '.qr-marco', '.qr-ayuda', '.frente__cierre', '.reverso__cabecera', '.reverso__identidad', '.reverso__contacto', '.fila-contacto--mail', '.reverso__cierre'];
    revision[cara] = selectores.map((s) => {
      const el = document.getElementById(cara).querySelector(s);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        sel: s,
        xMm: mm(r.left - root.left),
        yMm: mm(r.top - root.top),
        anchoMm: mm(r.width),
        altoMm: mm(r.height),
        dentroSeguraX: r.left - root.left >= 7 * 3.779527559 - 1 && r.right - root.left <= 49 * 3.779527559 + 1,
        dentroSeguraY: r.top - root.top >= 7 * 3.779527559 - 1 && r.bottom - root.top <= 89 * 3.779527559 + 1,
      };
    }).filter(Boolean);
  }
  return revision;
});
console.log('Medición de elementos (mm desde corte con sangrado 0,0):', JSON.stringify(medicion, null, 1));

await page.pdf({
  path: path.join(aqui, 'tarjeta-enrutados-imprenta.pdf'),
  width: '56mm',
  height: '96mm',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

// 2. PDF con marcas de corte (70 x 110 mm)
await page.goto('file://' + path.join(aqui, 'tarjeta-marcas.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: path.join(aqui, 'tarjeta-enrutados-marcas-corte.pdf'),
  width: '70mm',
  height: '110mm',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
});

// 3. PNGs a 300 DPI de cada cara (56mm = 661.42px, 96mm = 1133.86px a 300dpi)
for (const cara of ['frente', 'reverso']) {
  const p = await browser.newPage({ viewport: { width: 212, height: 363 }, deviceScaleFactor: 300 / 96 });
  const docHtml = html([cara === 'frente' ? paginaFrente : paginaReverso], false);
  await p.setContent(docHtml, { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '@page { size: 56mm 96mm; } .tarjeta { page-break-after: auto !important; }' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({
    path: path.join(aqui, `${cara}-300dpi.png`),
    clip: { x: 0, y: 0, width: 56 / 25.4 * 96, height: 96 / 25.4 * 96 },
  });
  await p.close();
}

// 4. Vista previa limpia de ambas caras lado a lado (fondo neutro)
const previa = await browser.newPage({ viewport: { width: 1480, height: 1180 }, deviceScaleFactor: 1 });
await previa.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
  ${cssBase}
  * { box-sizing: border-box; }
  body { margin: 0; background: #e8ebf2; font-family: system-ui, sans-serif; color: #1e293b; }
  .laminas { display: flex; justify-content: center; gap: 48px; padding: 56px 40px 36px; }
  .lamina { display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .marco { width: 560px; height: 960px; box-shadow: 0 12px 32px rgba(15,23,42,0.18); overflow: hidden; background: #fff; }
  .marco .tarjeta { width: 56mm; height: 96mm; transform: scale(2.64585); transform-origin: top left; page-break-after: auto; break-after: auto; }
  .etiqueta { font-size: 15px; font-weight: 600; letter-spacing: 0.02em; }
  .sub { font-size: 12px; color: #64748b; }
  h2 { text-align: center; margin: 0 0 6px; font-size: 22px; padding-top: 36px; }
  .detalle { text-align: center; margin: 0; font-size: 13px; color: #64748b; }
</style></head><body>
  <h2>Tarjeta Enrutados Venezuela · 50 × 90 mm (sangrado 3 mm)</h2>
  <p class="detalle">Aprobación visual · PDF vectorial listo para imprenta</p>
  <div class="laminas">
    <div class="lamina"><div class="marco">${paginaFrente}</div><div class="etiqueta">Frente</div><div class="sub">Azul marino · QR vectorial 30 mm (H 30%)</div></div>
    <div class="lamina"><div class="marco">${paginaReverso}</div><div class="etiqueta">Reverso</div><div class="sub">Blanco · alineación a la derecha</div></div>
  </div>
</body></html>`, { waitUntil: 'networkidle' });
await previa.evaluate(() => document.fonts.ready);
await previa.screenshot({ path: path.join(aqui, 'vista-previa-tarjeta.png') });

await browser.close();
console.log('Generados PDF, PNGs y vista previa.');
