#!/usr/bin/env node
/**
 * Verifica la integridad de las skills de Better Interface vendoreadas en
 * .agents/skills. No ejecuta nada de su contenido ni usa dependencias.
 *
 * Uso:
 *   node tools/verificar-skills-better-interface.mjs
 *
 * Comprueba:
 *   - que estén las ocho skills seleccionadas y ningún symlink;
 *   - que solo haya .md, .yaml y LICENSE, sin bits de ejecución;
 *   - que el frontmatter declare el nombre de la carpeta;
 *   - que todo enlace Markdown relativo resuelva dentro de su skill;
 *   - que el árbol instalado coincida con docs/better-interface-skills.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = process.argv[2] ? path.resolve(process.argv[2]) : repoRoot;
const skillsRoot = path.join(root, '.agents', 'skills');
const manifestPath = path.join(root, 'docs', 'better-interface-skills.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const errors = [];
const files = [];
let linksChecked = 0;

const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const relPosix = (full) => path.relative(skillsRoot, full).split(path.sep).join('/');

const walk = (dir, skill) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const stat = fs.lstatSync(full);
    if (stat.isSymbolicLink()) {
      errors.push(`symlink no permitido: ${relPosix(full)}`);
      continue;
    }
    if (stat.isDirectory()) {
      walk(full, skill);
      continue;
    }
    if (!stat.isFile()) {
      errors.push(`entrada no regular: ${relPosix(full)}`);
      continue;
    }
    if (process.platform !== 'win32' && (stat.mode & 0o111) !== 0) {
      errors.push(`bit de ejecución no permitido: ${relPosix(full)}`);
    }
    const base = path.basename(full);
    const ext = path.extname(full);
    if (!(base === 'LICENSE' || ext === '.md' || ext === '.yaml')) {
      errors.push(`tipo de archivo no permitido: ${relPosix(full)}`);
    }
    files.push({ full, skill, rel: relPosix(full) });
  }
};

for (const skill of manifest.selected) {
  const dir = path.join(skillsRoot, skill);
  if (!fs.existsSync(dir)) {
    errors.push(`falta la skill: ${skill}`);
    continue;
  }
  if (fs.lstatSync(dir).isSymbolicLink()) {
    errors.push(`la skill es un symlink: ${skill}`);
    continue;
  }
  walk(dir, skill);
}

// Frontmatter, enlaces locales y hashes de SKILL.md.
for (const file of files) {
  if (!file.full.endsWith('.md')) continue;
  const text = fs.readFileSync(file.full, 'utf8');
  const skillDir = path.join(skillsRoot, file.skill);

  for (const match of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const raw = match[1].trim().split(/\s+/)[0].replace(/^<|>$/g, '');
    if (!raw || raw.startsWith(('#', 'http://', 'https://', 'mailto:'))) continue;
    let target = raw.split('#')[0];
    if (!target) continue;
    try {
      target = decodeURIComponent(target);
    } catch {
      errors.push(`enlace con codificación inválida en ${file.rel}: ${raw}`);
      continue;
    }
    const resolved = path.resolve(path.dirname(file.full), target);
    const inside = resolved === skillDir || resolved.startsWith(`${skillDir}${path.sep}`);
    if (!inside) {
      errors.push(`enlace sales de su skill en ${file.rel}: ${raw}`);
    } else if (!fs.existsSync(resolved)) {
      errors.push(`enlace roto en ${file.rel}: ${raw}`);
    }
    linksChecked += 1;
  }

  if (path.basename(file.full) !== 'SKILL.md') continue;
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!frontmatter) {
    errors.push(`SKILL.md sin frontmatter: ${file.rel}`);
    continue;
  }
  const name = /^name:\s*(.+)$/m.exec(frontmatter[1])?.[1]?.trim();
  const description = /^description:\s*(.+)$/m.exec(frontmatter[1])?.[1]?.trim();
  if (name !== file.skill) {
    errors.push(`frontmatter.name (${name ?? 'ausente'}) no coincide con ${file.skill}`);
  }
  if (!description) {
    errors.push(`frontmatter.description ausente en ${file.rel}`);
  }
  const expected = manifest.skillSha256?.[file.skill];
  const actual = sha256(fs.readFileSync(file.full));
  if (expected !== actual) {
    errors.push(`hash de SKILL.md cambiado en ${file.skill}`);
  }
}

// Hash agregado del árbol instalado.
// Orden ASCII simple para que el hash sea reproducible en Python y Node.
files.sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
const lines = files.map((file) => `${file.rel}\0${sha256(fs.readFileSync(file.full))}\n`);
const treeSha = sha256(lines.join(''));
if (files.length !== manifest.fileCount) {
  errors.push(`número de archivos: ${files.length}, esperado ${manifest.fileCount}`);
}
if (treeSha !== manifest.treeSha256) {
  errors.push('el hash del árbol instalado no coincide con el manifiesto');
}

// Aviso de skills del mismo repo que quedaron fuera de esta verificación.
const extras = manifest.notInstalled.filter((name) =>
  fs.existsSync(path.join(skillsRoot, name)),
);

if (errors.length > 0) {
  console.error(`FALLÓ la verificación (${errors.length}):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `OK · ${manifest.selected.length} skills, ${files.length} archivos, ` +
    `${linksChecked} enlaces locales, sin scripts ni binarios.`,
);
console.log(`Origen: ${manifest.source} @ ${manifest.commit}`);
console.log(`Árbol SHA-256: ${treeSha}`);
if (extras.length > 0) {
  console.warn(`Aviso: también están instaladas ${extras.join(', ')}, fuera de este manifiesto.`);
}
