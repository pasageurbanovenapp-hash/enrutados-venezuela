/**
 * Capturas antes/después del hero híbrido.
 *
 * Uso:
 *   node tools/capturar-hero-hibrido.mjs
 *
 * Requiere el build de la landing en artifacts/enrutados-venezuela/dist/public
 * y el prototipo en prototipos/hero-hibrido. Sirve los dos directorios, toma
 * capturas con movimiento reducido (estado final, reproducible) en móvil
 * (390x844) y escritorio (1440x900), y compone las comparativas con ImageMagick.
 */
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const landingDir = path.resolve('artifacts/enrutados-venezuela/dist/public');
const prototypeDir = path.resolve('prototipos/hero-hibrido');
const outDir = path.join(prototypeDir, 'capturas');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.bin': 'application/octet-stream',
};

fs.mkdirSync(outDir, { recursive: true });
if (!fs.existsSync(path.join(landingDir, 'index.html'))) {
  console.error('Falta el build de la landing. Corre: pnpm --filter @workspace/enrutados-venezuela build');
  process.exit(1);
}

function serve(dir, port) {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent((req.url ?? '/').split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const file = path.join(dir, p.replace(/^\/+/, ''));
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      res.writeHead(404);
      res.end('404');
      return;
    }
    res.writeHead(200, { 'content-type': MIME[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => server.listen(port, () => resolve(server)));
}

const VIEWPORTS = [
  { name: 'movil', width: 390, height: 844 },
  { name: 'escritorio', width: 1440, height: 900 },
];

const measure = (page) =>
  page.evaluate(() => {
    const box = (sel) => {
      const el = document.querySelector(sel);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        top: Math.round(r.top),
        left: Math.round(r.left),
        width: Math.round(r.width),
        height: Math.round(r.height),
        bottom: Math.round(r.bottom),
      };
    };
    const actions = box('.hero-actions');
    const proofBand = box('.proof-band');
    return {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      hero: box('.hero'),
      visual: box('.hero-visual'),
      copy: box('.hero-copy'),
      h1: box('#hero-title'),
      lede: box('.hero-lede'),
      actions,
      proofBand,
      actionsVisible: Boolean(actions && actions.bottom <= window.innerHeight),
      proofBandBottom: proofBand ? Math.round(proofBand.bottom + window.scrollY) : null,
      overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      documentHeight: document.documentElement.scrollHeight,
    };
  });

const waitStable = async (page) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Solo las imágenes que el navegador ya está dispuesto a cargar: las
    // lazy fuera del viewport nunca emitirían `load` y colgarían la espera.
    const pending = Array.from(document.images).filter(
      (img) => !img.complete && img.loading !== 'lazy',
    );
    await Promise.race([
      Promise.all(
        pending.map(
          (img) =>
            new Promise((resolve) => {
              img.addEventListener('load', resolve, { once: true });
              img.addEventListener('error', resolve, { once: true });
            }),
        ),
      ),
      new Promise((resolve) => setTimeout(resolve, 5000)),
    ]);
  });
  await page.waitForTimeout(250);
};

const landingPort = 4422;
const prototypePort = 4423;
const landingServer = await serve(landingDir, landingPort);
const prototypeServer = await serve(prototypeDir, prototypePort);
const browser = await chromium.launch();
const medidas = { antes: {}, despues: {}, auditoriaAnchos: [] };

async function capture(name, viewport, { url, prefix, isLanding }) {
  const page = await browser.newPage({
    viewport: { width: viewport.width, height: viewport.height },
    reducedMotion: 'reduce',
  });
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  if (isLanding) {
    await page.waitForSelector('.hero-copy.is-visible', { timeout: 15000 });
    await page.waitForSelector('[data-hero-state="ready"]', { timeout: 15000 });
  }
  await waitStable(page);

  const base = await measure(page);
  const viewportPath = path.join(outDir, `${prefix}-${viewport.name}.png`);
  await page.screenshot({ path: viewportPath });

  const completePath = path.join(outDir, `${prefix}-${viewport.name}-completo.png`);
  if (isLanding) {
    // En la landing el hero y la banda no dependen de la altura del viewport:
    // agrandarlo un momento permite capturar el bloque completo sin tocar el
    // layout. (La landing usa px/min-height, no vh, en esta zona.)
    await page.setViewportSize({ width: viewport.width, height: Math.ceil(base.proofBandBottom) });
    await page.waitForTimeout(200);
    await page.screenshot({ path: completePath });
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
  } else {
    // El prototipo móvil usa svh en el tope de la foto; fullPage no cambia el
    // viewport, así que la captura completa conserva la misma proporción.
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hero-hibrido-'));
    const fullPath = path.join(tmpDir, 'full.png');
    await page.screenshot({ path: fullPath, fullPage: true });
    const cropHeight = Math.ceil(base.proofBandBottom);
    execFileSync('magick', [
      fullPath,
      '-crop',
      `${viewport.width}x${cropHeight}+0+0`,
      '+repage',
      completePath,
    ]);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
  await page.close();
  return base;
}

for (const vp of VIEWPORTS) {
  console.log(`Capturando antes/${vp.name}...`);
  medidas.antes[vp.name] = await capture(vp.name, vp, {
    url: `http://127.0.0.1:${landingPort}/`,
    prefix: 'antes',
    isLanding: true,
  });
  console.log(`Capturando despues/${vp.name}...`);
  medidas.despues[vp.name] = await capture(vp.name, vp, {
    url: `http://127.0.0.1:${prototypePort}/`,
    prefix: 'despues',
    isLanding: false,
  });
}

// Auditoría de anchos del prototipo: desborde horizontal y CTA visible.
for (const [width, height] of [[320, 568], [360, 640], [375, 667], [390, 844], [680, 800], [681, 900], [768, 1024], [1024, 768], [1440, 900]]) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
  });
  await page.goto(`http://127.0.0.1:${prototypePort}/`, { waitUntil: 'networkidle' });
  await waitStable(page);
  const m = await measure(page);
  medidas.auditoriaAnchos.push({
    width,
    height,
    overflowX: m.overflowX,
    actionsVisible: m.actionsVisible,
    heroHeight: m.hero?.height,
    proofBandTop: m.proofBand?.top,
  });
  await page.close();
}

await browser.close();
landingServer.close();
prototypeServer.close();

fs.writeFileSync(
  path.join(outDir, 'medidas.json'),
  `${JSON.stringify(medidas, null, 2)}\n`,
  'utf8',
);

// Comparativas lado a lado con etiquetas (ImageMagick).
const font = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf';
const label = (src, dst, text) => {
  execFileSync('magick', [
    src,
    '-background',
    '#0a1628',
    '-gravity',
    'north',
    '-splice',
    '0x48',
    '-font',
    font,
    '-pointsize',
    '20',
    '-fill',
    '#ffffff',
    '-annotate',
    '+0+14',
    text,
    dst,
  ]);
};

for (const vp of VIEWPORTS) {
  for (const suffix of ['', '-completo']) {
    const before = path.join(outDir, `antes-${vp.name}${suffix}.png`);
    const after = path.join(outDir, `despues-${vp.name}${suffix}.png`);
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hero-labels-'));
    const beforeLabeled = path.join(tmpDir, 'antes.png');
    const afterLabeled = path.join(tmpDir, 'despues.png');
    label(before, beforeLabeled, 'Antes');
    label(after, afterLabeled, 'Híbrido');
    const board = path.join(outDir, `comparativa-${vp.name}${suffix}.png`);
    execFileSync('magick', [
      beforeLabeled,
      afterLabeled,
      '+append',
      '-bordercolor',
      '#0a1628',
      '-border',
      '16',
      board,
    ]);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

console.log(JSON.stringify(medidas, null, 2));
console.log(`\nCapturas en ${outDir}`);
