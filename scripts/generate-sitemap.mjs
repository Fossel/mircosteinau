// Erzeugt sitemap.xml und robots.txt aus den vorgerenderten Seiten im Build-Ordner.
// Aufruf: node scripts/generate-sitemap.mjs <dist/browser>
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE_URL = 'https://www.mircosteinau.de';
const distDir = process.argv[2];
if (!distDir) {
  console.error('Aufruf: node scripts/generate-sitemap.mjs <dist/browser>');
  process.exit(2);
}

/** @param {string} dir @returns {string[]} */
function pages(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return pages(path);
    return name === 'index.html' ? [path] : [];
  });
}

const urls = pages(distDir)
  .map((file) => {
    const dir = relative(distDir, file).split(sep).slice(0, -1).join('/');
    return dir ? `${SITE_URL}/${dir}` : SITE_URL;
  })
  .sort();

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(distDir, 'sitemap.xml'), xml);
writeFileSync(join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
console.log(`sitemap.xml mit ${urls.length} Adressen geschrieben.`);
