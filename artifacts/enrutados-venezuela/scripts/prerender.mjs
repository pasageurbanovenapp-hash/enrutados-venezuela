import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const indexPath = path.join(root, 'dist', 'public', 'index.html');
const serverEntryPath = path.join(root, 'dist', 'server', 'entry-server.js');
const rootMarker = '<div id="root"></div>';

const { render } = await import(pathToFileURL(serverEntryPath).href);
const markup = render();
const index = await readFile(indexPath, 'utf8');

if (!index.includes(rootMarker)) {
  throw new Error(`No encontré ${rootMarker} en ${indexPath}; no se inyectó el prerender.`);
}
if (!markup.includes('id="hero-title"') || !markup.includes('id="contact-title"')) {
  throw new Error('El prerender no produjo el contenido esperado de la landing.');
}

const output = index.replace(rootMarker, `<div id="root">${markup}</div>`);
await writeFile(indexPath, output);

const text = output.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
console.log(`Prerender OK: ${markup.length} caracteres de HTML y ${text.length} de texto visible en el HTML.`);
