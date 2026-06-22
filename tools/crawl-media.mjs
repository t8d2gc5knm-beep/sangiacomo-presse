// Crawler media sito originale Sangiacomo Presse (WordPress).
// Estrae ogni URL immagine/video da tutte le pagine, dedup, scarica in media-dump/
// preservando il path wp-content, + manifest.json (pagina -> media).

import { writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const ORIGIN = 'https://www.sangiacomopresse.it';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const OUT = 'media-dump';
const EXT = /\.(jpe?g|png|webp|gif|svg|mp4|webm)(\?|#|$)/i;

const PAGES = [
  '/',
  '/presse-meccaniche-eccentriche/',
  '/qualita-presse-meccaniche/',
  '/presse/presse-collo-di-cigno-alla-volata-a-ritardo/',
  '/presse/presse-a-doppio-montante/',
  '/catalogo/',
  '/impianti-completi-stampaggio/',
  '/presse-collo-cigno-doppio-montante-magazzino/',
  '/fiere/',
  '/allnews/',
  '/glossario/',
  '/lavoro-sangiacomo-presse/',
  '/richiedi-informazioni-sangiacomo-presse/',
  '/puntare-sempre-piu-in-alto/',
  '/officine-s-giacomo-verso-nuovi-orizzonti-con-progressio-sgr-new-horizons-for-officine-s-giacomo-with-progressio-sgr/',
];

const fetchText = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
  return r.text();
};

// estrae tutti gli URL media (assoluti o relativi) da un blob HTML/CSS
function extractUrls(text) {
  const found = new Set();
  // qualsiasi occorrenza di wp-content/... con estensione media
  const re = /(https?:\/\/[^\s"'()]*?\/wp-content\/[^\s"'()]+?\.(?:jpe?g|png|webp|gif|svg|mp4|webm))/gi;
  let m;
  while ((m = re.exec(text))) found.add(m[1]);
  // path relativi /wp-content/...
  const reRel = /["'(](\/wp-content\/[^\s"'()]+?\.(?:jpe?g|png|webp|gif|svg|mp4|webm))/gi;
  while ((m = reRel.exec(text))) found.add(ORIGIN + m[1]);
  // og:image / link href senza estensione esplicita ma sotto wp-content già coperto sopra
  return [...found];
}

// data una thumb tipo ...-994x1200.jpg ritorna l'originale ...jpg
function originalOf(url) {
  const m = url.match(/^(.*)-\d+x\d+(\.(?:jpe?g|png|webp|gif))$/i);
  return m ? m[1] + m[2] : null;
}

const localPath = (url) => {
  const u = new URL(url);
  // preserva da wp-content in poi
  const idx = u.pathname.indexOf('/wp-content/');
  const rel = idx >= 0 ? u.pathname.slice(idx + 1) : u.pathname.replace(/^\//, '');
  return join(OUT, rel);
};

async function download(url) {
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) return { ok: false, status: r.status };
  const buf = Buffer.from(await r.arrayBuffer());
  const path = localPath(url);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, buf);
  return { ok: true, bytes: buf.length, path };
}

// ---- crawl ----
const manifest = {};      // page -> [urls]
const allUrls = new Set();
const cssUrls = new Set(); // stylesheet del tema da scandire per immagini hero

for (const page of PAGES) {
  const url = ORIGIN + page;
  try {
    const html = await fetchText(url);
    const urls = extractUrls(html);
    manifest[page] = urls;
    urls.forEach((u) => allUrls.add(u));
    // trova css del tema linkati (per back_azienda/back_fiere/img_home ecc.)
    const linkRe = /href="([^"]+sangiacomopresse2023[^"]+\.css[^"]*)"/gi;
    let lm;
    while ((lm = linkRe.exec(html))) cssUrls.add(lm[1].startsWith('http') ? lm[1] : ORIGIN + lm[1]);
    console.log(`PAGE ${page} -> ${urls.length} media`);
  } catch (e) {
    console.error(`FAIL page ${page}: ${e.message}`);
    manifest[page] = [];
  }
}

// scandisci i CSS del tema per immagini di sfondo
for (const css of cssUrls) {
  try {
    const text = await fetchText(css);
    const urls = extractUrls(text);
    urls.forEach((u) => allUrls.add(u));
    if (urls.length) console.log(`CSS ${css.split('/').pop()} -> ${urls.length} media`);
  } catch (e) {
    console.error(`FAIL css ${css}: ${e.message}`);
  }
}

// aggiungi gli originali de-suffissati come candidati
for (const u of [...allUrls]) {
  const orig = originalOf(u);
  if (orig) allUrls.add(orig);
}

console.log(`\nTOTAL unique candidate URLs: ${allUrls.size}`);

// ---- download con concorrenza limitata ----
const list = [...allUrls];
const results = [];
const CONC = 8;
let i = 0;
async function worker() {
  while (i < list.length) {
    const idx = i++;
    const url = list[idx];
    try {
      const r = await download(url);
      results.push({ url, ...r });
      if (r.ok) process.stdout.write('.');
    } catch (e) {
      results.push({ url, ok: false, error: e.message });
    }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

const okR = results.filter((r) => r.ok);
const failR = results.filter((r) => !r.ok);
const totalBytes = okR.reduce((a, r) => a + (r.bytes || 0), 0);

await mkdir(OUT, { recursive: true });
await writeFile(
  join(OUT, 'manifest.json'),
  JSON.stringify(
    {
      origin: ORIGIN,
      generatedFromPages: PAGES,
      counts: { downloaded: okR.length, failed: failR.length, totalBytes },
      byPage: manifest,
      failed: failR.map((r) => ({ url: r.url, status: r.status || r.error })),
    },
    null,
    2
  )
);

console.log(`\n\nDONE. downloaded=${okR.length} failed=${failR.length} totalMB=${(totalBytes / 1048576).toFixed(1)}`);
console.log('Manifest: media-dump/manifest.json');
