/**
 * Genera las páginas públicas de Política de Privacidad y Términos para la landing.
 *
 * Fuente única (canónica, NO se commitea al repo público de la landing):
 *   ../../../docs/legal/01-documentos/{POLITICA-DE-PRIVACIDAD,TERMINOS-Y-CONDICIONES}.md
 *
 * Salida que SÍ se commitea y despliega con la landing:
 *   public/legal/privacidad.html
 *   public/legal/terminos.html
 *   src/data/legal-status.ts  (bandera LEGAL_ES_BORRADOR para el footer)
 *
 * Garantías de transparencia:
 * - Solo se publica lo que está después de la primera línea `---` (cláusulas íntegras),
 *   más la línea de versión y fecha. Nunca pasa a producción el preámbulo con enlaces
 *   a `03-interno/`, `02-expediente/`, comentarios de pendientes ni rutas del repo privado.
 * - Si el documento canónico contiene la palabra BORRADOR, las páginas llevan aviso
 *   visible de revisión jurídica pendiente, `noindex` y los enlaces del footer se
 *   etiquetan como borrador. Al quitar BORRADOR del canónico y reejecutar este script
 *   (`pnpm legales`), todo cambia a versión definitiva de forma automática.
 *
 * No forma parte del `pnpm build`: el build de CI solo consume el HTML ya generado.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const aqui = path.dirname(fileURLToPath(import.meta.url));
const raizArtifact = path.resolve(aqui, '..');
const raizRepo = path.resolve(raizArtifact, '../..');

function cargarMarkdownIt() {
  const pnpmDir = path.join(raizRepo, 'node_modules/.pnpm');
  const entrada = fs.readdirSync(pnpmDir).find((n) => n.startsWith('markdown-it@'));
  if (!entrada) throw new Error('markdown-it no está instalado en el workspace.');
  const indexPath = path.join(pnpmDir, entrada, 'node_modules/markdown-it/index.mjs');
  return import(pathToFileURL(indexPath).href).then((m) => m.default);
}

const MarkdownIt = await cargarMarkdownIt();
const md = new MarkdownIt({ html: false, linkify: false, typographer: false });

function leerToken(nombre) {
  const css = fs.readFileSync(path.join(raizArtifact, 'src/styles/tokens.css'), 'utf8');
  const m = new RegExp(`${nombre}:\\s*([^;]+);`).exec(css);
  if (!m) throw new Error(`Token ausente: ${nombre}`);
  return m[1].trim();
}

const tokens = {
  bg: leerToken('--bg'),
  bgSoft: leerToken('--bg-soft'),
  surface: leerToken('--surface'),
  ink: leerToken('--ink'),
  inkSoft: leerToken('--ink-soft'),
  cyan: leerToken('--cyan'),
  orange: leerToken('--orange'),
  line: leerToken('--line'),
};

const DOCS = [
  {
    archivo: 'POLITICA-DE-PRIVACIDAD.md',
    salida: 'privacidad.html',
    inicioRuta: '../',
  },
  {
    archivo: 'TERMINOS-Y-CONDICIONES.md',
    salida: 'terminos.html',
    inicioRuta: '../',
  },
];

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function plantilla({ titulo, htmlCuerpo, versionLinea, esBorrador }) {
  const aviso = esBorrador
    ? `<aside class="estado-borrador" role="status">
        <p class="estado-borrador__titulo">Borrador en revisión jurídica · No es la versión definitiva</p>
        <p class="estado-borrador__texto">Este texto está pendiente de revisión del abogado. Lo publicamos de forma transparente para que conozcas su estado de avance; todavía no constituye el documento contractual vigente de Enrutados.</p>
      </aside>`
    : '';

  return `<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(titulo)} — Enrutados</title>
  <meta name="theme-color" content="${tokens.bg}" />
  ${esBorrador ? '<meta name="robots" content="noindex" />\n  ' : ''}<meta name="description" content="${escapeHtml(titulo)} de Enrutados, capa de registro para el transporte público en Venezuela." />
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    html, body { margin: 0; background: ${tokens.bg}; }
    body {
      color: ${tokens.ink};
      font-family: 'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
      line-height: 1.68;
      -webkit-font-smoothing: antialiased;
    }
    a { color: ${tokens.cyan}; text-underline-offset: 3px; }
    a:focus-visible { outline: 2px solid ${tokens.orange}; outline-offset: 3px; }
    .barra {
      border-bottom: 1px solid ${tokens.line};
      background: ${tokens.bgSoft};
    }
    .barra-interna, main {
      width: min(820px, calc(100% - 40px));
      margin-inline: auto;
    }
    .barra-interna {
      padding: 18px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
    }
    .marca { font-weight: 700; font-size: 0.95rem; color: ${tokens.ink}; text-decoration: none; }
    .marca span { color: ${tokens.cyan}; }
    .volver { font-size: 0.875rem; font-weight: 600; }
    main { padding: 44px 0 88px; }
    h1 {
      font-size: clamp(1.75rem, 4vw, 2.4rem);
      line-height: 1.12;
      letter-spacing: -0.03em;
      margin: 0 0 16px;
    }
    .meta {
      font: 500 0.82rem/1.5 ui-monospace, 'Space Mono', monospace;
      color: ${tokens.inkSoft};
      padding-bottom: 22px;
      border-bottom: 1px solid ${tokens.line};
      margin-bottom: 24px;
    }
    .estado-borrador {
      margin: 0 0 28px;
      padding: 18px 20px;
      border: 1px solid ${tokens.orange};
      border-left-width: 5px;
      border-radius: 12px;
      background: color-mix(in srgb, ${tokens.orange} 12%, ${tokens.surface});
    }
    .estado-borrador__titulo {
      margin: 0 0 6px;
      color: ${tokens.orange};
      font-weight: 700;
      font-size: 0.95rem;
    }
    .estado-borrador__texto { margin: 0; color: ${tokens.ink}; font-size: 0.9rem; }
    h2 {
      font-size: 1.28rem;
      line-height: 1.3;
      margin: 38px 0 12px;
      letter-spacing: -0.015em;
    }
    h3 { font-size: 1.05rem; margin: 26px 0 10px; color: ${tokens.cyan}; }
    p, li { color: ${tokens.ink}; font-size: 0.98rem; }
    ul, ol { padding-left: 22px; margin: 10px 0 16px; }
    li { margin-bottom: 6px; }
    strong { font-weight: 700; }
    hr { border: 0; border-top: 1px solid ${tokens.line}; margin: 28px 0; }
    blockquote {
      margin: 18px 0;
      padding: 12px 18px;
      border-left: 3px solid ${tokens.cyan};
      background: ${tokens.surface};
      border-radius: 0 10px 10px 0;
    }
    blockquote p { margin: 4px 0; }
    .tabla-envoltura { overflow-x: auto; margin: 16px 0 22px; }
    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
    th, td {
      text-align: left;
      padding: 10px 12px;
      border: 1px solid ${tokens.line};
      vertical-align: top;
    }
    th { background: ${tokens.bgSoft}; color: ${tokens.cyan}; font-weight: 700; }
    td { background: ${tokens.surface}; }
    footer {
      border-top: 1px solid ${tokens.line};
      padding: 24px 0 36px;
      color: ${tokens.inkSoft};
      font-size: 0.82rem;
      text-align: center;
    }
    @media (max-width: 640px) {
      main { padding-top: 30px; }
      .barra-interna, main { width: min(100% - 30px, 820px); }
      h2 { font-size: 1.15rem; }
    }
    @media print {
      body { background: #ffffff; color: #111111; }
      p, li, strong, h1, h2, h3 { color: #111111; }
      .barra, footer { background: #ffffff; border-color: #cccccc; color: #333333; }
      .marca { color: #111111; }
      .volver { display: none; }
      td, th { background: #ffffff; color: #111111; border-color: #bbbbbb; }
      .estado-borrador { background: #fff7e8; border-color: #b45309; }
      .estado-borrador__titulo, .estado-borrador__texto { color: #92400e; }
    }
  </style>
</head>
<body>
  <header class="barra">
    <div class="barra-interna">
      <a class="marca" href="../">Enrutados <span>Venezuela</span></a>
      <a class="volver" href="../">← Volver a la landing</a>
    </div>
  </header>
  <main>
    <h1>${escapeHtml(titulo)}</h1>
    ${aviso}
    <p class="meta">${escapeHtml(versionLinea)}</p>
    ${htmlCuerpo}
  </main>
  <footer>
    Enrutados Venezuela · Documento canónico v2.0 · Responsable según identificación del documento
  </footer>
</body>
</html>
`;
}

const dirSalida = path.join(raizArtifact, 'public/legal');
fs.mkdirSync(dirSalida, { recursive: true });

let globalBorrador = false;
const resumen = [];

for (const doc of DOCS) {
  const rutaMd = path.join(raizRepo, 'docs/legal/01-documentos', doc.archivo);
  const crudo = fs.readFileSync(rutaMd, 'utf8');
  const esBorrador = /\bBORRADOR\b/i.test(crudo);
  if (esBorrador) globalBorrador = true;

  const titulo = (/^#\s+(.+)$/m.exec(crudo) ?? [null, 'Documento legal'])[1].trim();
  const versionLineaCruda = (/^\*\*Versión[^\n]+$/m.exec(crudo) ?? [''])[0];
  const versionLimpia = versionLineaCruda.replace(/\*\*/g, '').replace(/V-165025330/g, 'V-16502533-0');
  const partes = crudo.split(/\n---\n/);
  if (partes.length < 2) throw new Error(`No se encontró el separador del preámbulo en ${doc.archivo}`);
  const cuerpoMd = partes.slice(1).join('\n---\n');

  const h2Esperados = (cuerpoMd.match(/^## /gm) ?? []).length;
  // Tablas envueltas para que en móvil hagan scroll horizontal en vez de desbordar la página
  const htmlCuerpo = md
    .render(cuerpoMd)
    .replace(/<table>[\s\S]*?<\/table>/g, (m) => `<div class="tabla-envoltura">${m}</div>`)
    .replace(/V-165025330/g, 'V-16502533-0');
  const h2Obtenidos = (htmlCuerpo.match(/<h2>/g) ?? []).length;
  if (h2Esperados !== h2Obtenidos) {
    throw new Error(`Secciones perdidas en ${doc.archivo}: esperados ${h2Esperados}, obtenidos ${h2Obtenidos}`);
  }

  const html = plantilla({ titulo, htmlCuerpo, versionLinea: versionLimpia, esBorrador });
  for (const prohibido of ['03-interno', '02-expediente', 'AUDITORIA-', 'PENDIENTES ANTES DE PUBLICAR', 'erikayakelin26092000-rgb']) {
    if (html.includes(prohibido)) throw new Error(`Filtración interna (${prohibido}) en ${doc.salida}`);
  }

  fs.writeFileSync(path.join(dirSalida, doc.salida), html);
  resumen.push(`${doc.salida} (${h2Obtenidos} secciones, borrador=${esBorrador})`);
}

fs.writeFileSync(
  path.join(raizArtifact, 'src/data/legal-status.ts'),
  `// Generado por scripts/generar-legales.mjs. No editar a mano.\nexport const LEGAL_ES_BORRADOR = ${globalBorrador};\n`,
);

console.log('Legales generados:', resumen.join(' · '));
