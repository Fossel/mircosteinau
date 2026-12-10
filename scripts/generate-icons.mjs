// Erzeugt aus public/favicon.svg alle Icon-Größen und das Vorschaubild für Teilen (og-image.png).
// Nur nötig, wenn sich das Favicon oder Name/Rolle ändern. Nutzt das Chromium von Playwright
// (einmalig: npx playwright install chromium).
// Aufruf: node scripts/generate-icons.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
const out = 'public';
const svg = readFileSync('public/favicon.svg', 'utf8');
// Vollflächige Variante (ohne Rundung) für Apple und maskable Icons: das System rundet selbst.
const square = svg.replace(' rx="14"', '').replace(/@media[\s\S]*?\}\s*\}/, '');
const lightSvg = svg.replace(/@media[\s\S]*?\}\s*\}/, '');
const b = await chromium.launch();
const p = await b.newPage({ colorScheme: 'light' });
async function png(src, size) {
  await p.setViewportSize({ width: size, height: size });
  await p.setContent(
    `<style>html,body{margin:0;background:transparent}</style><img width="${size}" height="${size}" src="data:image/svg+xml;base64,${Buffer.from(src).toString('base64')}">`,
  );
  return p.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
}
writeFileSync(`${out}/apple-touch-icon.png`, await png(square, 180));
writeFileSync(`${out}/icon-192.png`, await png(square, 192));
writeFileSync(`${out}/icon-512.png`, await png(square, 512));
// ICO mit eingebetteten PNGs (16, 32, 48).
const sizes = [16, 32, 48];
const pngs = [];
for (const s of sizes) pngs.push(await png(lightSvg, s));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const dir = [];
sizes.forEach((s, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(s, 0);
  e.writeUInt8(s, 1);
  e.writeUInt8(0, 2);
  e.writeUInt8(0, 3);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(pngs[i].length, 8);
  e.writeUInt32LE(offset, 12);
  offset += pngs[i].length;
  dir.push(e);
});
writeFileSync(`${out}/favicon.ico`, Buffer.concat([header, ...dir, ...pngs]));
// Vorschaubild für Teilen (Open Graph), 1200 × 630.
const mark = `data:image/svg+xml;base64,${Buffer.from(lightSvg).toString('base64')}`;
await p.setViewportSize({ width: 1200, height: 630 });
await p.setContent(`<!doctype html><html lang="de"><style>
  html,body{margin:0}
  body{width:1200px;height:630px;box-sizing:border-box;padding:80px 96px;background:linear-gradient(135deg,#f7f9f7 0%,#e2e9e4 100%);
    font-family:-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#14201b;display:flex;flex-direction:column;justify-content:space-between;border-bottom:16px solid #174f3b}
  .top{display:flex;align-items:center;gap:28px}
  img{width:112px;height:112px}
  h1{font-size:76px;line-height:1;margin:0;font-weight:800;letter-spacing:-1.5px}
  .role{font-size:38px;color:#174f3b;font-weight:700;margin-top:12px}
  p{font-size:32px;line-height:1.35;color:#33433c;margin:0;max-width:960px}
  .url{font-size:28px;font-weight:700;color:#174f3b}
</style><div class="top"><img src="${mark}" alt=""><div><h1>Mirco Steinau</h1><div class="role">Frontend-Entwickler</div></div></div>
<p>Angular, schnelle und barrierefreie Webseiten, Portale und Webshops. Aus Hude bei Oldenburg.</p>
<div class="url">www.mircosteinau.de</div></html>`);
await p.waitForTimeout(200);
writeFileSync(
  `${out}/og-image.png`,
  await p.screenshot({ clip: { x: 0, y: 0, width: 1200, height: 630 } }),
);
await b.close();
console.log('Icons und og-image.png in public/ geschrieben.');
