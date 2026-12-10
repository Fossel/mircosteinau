// Prüft alle vorgerenderten Seiten mit axe-core auf WCAG 2.2 AAA, in Hell und Dunkel,
// auf Desktop (1280 px) und Handy (390 px). Bricht mit Exit-Code 1 ab, sobald es einen
// Verstoß oder einen Fehler in der Browser-Konsole gibt (z. B. eine CSP-Verletzung).
//
// Aufruf nach dem Build: npm run a11y
// Einmalig vorher: npx playwright install chromium
import { createReadStream, existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, relative, sep } from 'node:path';
import { chromium } from 'playwright';

const root = process.argv[2] ?? 'dist/mircosteinau/browser';
const nginxConf = process.argv[3] ?? 'docker/nginx.conf';
const port = 4399;
const tags = [
  'wcag2a',
  'wcag2aa',
  'wcag2aaa',
  'wcag21a',
  'wcag21aa',
  'wcag21aaa',
  'wcag22aa',
  'wcag22aaa',
  'best-practice',
];
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');

if (!existsSync(join(root, 'index.html'))) {
  console.error(`Kein Build in ${root}. Zuerst "npm run build" ausführen.`);
  process.exit(1);
}

// Dieselbe CSP wie in Produktion, damit auch CSP-Fehler auffallen.
const cspMatch = readFileSync(nginxConf, 'utf8').match(/Content-Security-Policy\s+"([^"]+)"/);
const csp = cspMatch ? cspMatch[1] : '';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
};

const server = createServer((req, res) => {
  const path = decodeURIComponent((req.url ?? '/').split('?')[0]);
  for (const candidate of [path, join(path, 'index.html')]) {
    const file = join(root, candidate);
    if (file.startsWith(root) && existsSync(file) && statSync(file).isFile()) {
      res.writeHead(200, {
        'content-type': types[extname(file)] ?? 'application/octet-stream',
        'content-security-policy': csp,
      });
      createReadStream(file).pipe(res);
      return;
    }
  }
  res.writeHead(404, { 'content-type': types['.html'], 'content-security-policy': csp });
  createReadStream(join(root, 'index.csr.html')).pipe(res);
});

/** Alle vorgerenderten Seiten als URL-Pfade, dazu eine unbekannte Adresse für die 404-Seite. */
function pages(dir) {
  const result = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) result.push(...pages(full));
    else if (entry.name === 'index.html') {
      const rel = relative(root, dir).split(sep).join('/');
      result.push(rel ? `/${rel}` : '/');
    }
  }
  return result;
}

const urls = [...pages(root).sort(), '/gibt-es-nicht'];
await new Promise((resolve) => server.listen(port, resolve));
const browser = await chromium.launch();
let failures = 0;

for (const scheme of ['light', 'dark']) {
  for (const [width, device] of [
    [1280, 'Desktop'],
    [390, 'Handy'],
  ]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
    for (const url of urls) {
      const page = await context.newPage();
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error' && !message.text().includes('404')) errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(String(error)));
      await page.goto(`http://localhost:${port}${url}`, { waitUntil: 'networkidle' });
      const isDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
      if (isDark !== (scheme === 'dark')) errors.push(`Design ist ${isDark ? 'dunkel' : 'hell'} statt ${scheme}`);
      await page.evaluate(axeSource);
      const result = await page.evaluate(
        (values) => window.axe.run(document, { runOnly: { type: 'tag', values } }),
        tags,
      );
      const label = `[${scheme === 'dark' ? 'Dunkel' : 'Hell'}, ${device}] ${url}`;
      if (result.violations.length || errors.length) {
        failures++;
        console.log(`✗ ${label}`);
        for (const v of result.violations) {
          console.log(`    ${v.id} (${v.impact}): ${v.help}`);
          for (const node of v.nodes.slice(0, 3)) console.log(`      → ${node.target.join(' ')}`);
        }
        for (const e of errors) console.log(`    Konsole: ${e}`);
      } else {
        console.log(`✓ ${label}`);
      }
      await page.close();
    }
    await context.close();
  }
}

await browser.close();
server.close();
console.log(failures ? `\n${failures} Prüfungen mit Fehlern.` : '\nBarrierefreiheit: 0 Verstöße.');
process.exit(failures ? 1 : 0);
