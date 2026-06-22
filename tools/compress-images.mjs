// Comprime in place tutte le immagini raster di src/assets + public/video/poster.jpg.
// Stesso formato e percorso (astro:assets continua a importarle). Sovrascrive solo se più piccola.
import sharp from 'sharp';
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const TARGETS = ['src/assets', 'public/video'];
const MAX = 1600; // lato massimo

async function walk(dir) {
  const out = [];
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return out; }
  for (const e of entries) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (/\.(jpe?g|png)$/i.test(e.name)) out.push(p);
  }
  return out;
}

const files = [];
for (const t of TARGETS) files.push(...await walk(t));

let before = 0, after = 0, changed = 0;
for (const f of files) {
  const orig = await readFile(f);
  before += orig.length;
  const ext = extname(f).toLowerCase();
  let pipe = sharp(orig).rotate().resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true });
  if (ext === '.png') pipe = pipe.png({ compressionLevel: 9, effort: 10, palette: false });
  else pipe = pipe.jpeg({ quality: 80, mozjpeg: true, progressive: true });
  const out = await pipe.toBuffer();
  if (out.length < orig.length) {
    await writeFile(f, out);
    after += out.length;
    changed++;
  } else {
    after += orig.length; // tieni l'originale
  }
}

const mb = (n) => (n / 1048576).toFixed(2);
console.log(`Immagini processate: ${files.length} · ricompresse: ${changed}`);
console.log(`Totale: ${mb(before)} MB → ${mb(after)} MB  (risparmio ${mb(before - after)} MB, -${((1 - after / before) * 100).toFixed(0)}%)`);
