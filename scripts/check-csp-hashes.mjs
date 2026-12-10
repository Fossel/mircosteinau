// Prüft, ob jedes ausführbare Inline-Skript in den gebauten HTML-Seiten per Hash in der CSP von
// docker/nginx.conf erlaubt ist. Angular erzeugt beim Prerendering kleine Inline-Skripte (Laden
// des Stylesheets, Event-Dispatch für die Hydration). Ändert sich eines nach einem Angular-Update,
// würde der Browser es blockieren. Dieses Skript schlägt dann fehl und nennt den neuen Hash.
//
// Aufruf: node scripts/check-csp-hashes.mjs <dist/browser> <nginx.conf>
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const [distDir, nginxPath] = process.argv.slice(2);
if (!distDir || !nginxPath) {
  console.error('Aufruf: node scripts/check-csp-hashes.mjs <dist/browser> <nginx.conf>');
  process.exit(2);
}

/** @param {string} dir @returns {string[]} */
function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith('.html') ? [path] : [];
  });
}

const conf = readFileSync(nginxPath, 'utf8');
const sha = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;
const EXECUTABLE_TYPES = ['', 'text/javascript', 'module', 'application/javascript'];

const missing = new Map();
for (const file of htmlFiles(distDir)) {
  const html = readFileSync(file, 'utf8');
  if (/\son[a-z]+="/i.test(html)) {
    console.error(`Inline-Event-Handler in ${file} – bitte entfernen, die CSP erlaubt sie nicht.`);
    process.exit(1);
  }
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const type = (m[1].match(/\btype=["']?([^"'\s>]*)/i)?.[1] ?? '').toLowerCase();
    if (!EXECUTABLE_TYPES.includes(type)) continue;
    const hash = sha(m[2]);
    if (!conf.includes(hash)) missing.set(hash, file);
  }
}

if (missing.size > 0) {
  console.error('Diese Inline-Skripte fehlen in der Content-Security-Policy (docker/nginx.conf):');
  for (const [hash, file] of missing) console.error(`  ${hash}   (z. B. in ${file})`);
  process.exit(1);
}
console.log('CSP-Hashes passen zu allen Inline-Skripten.');
