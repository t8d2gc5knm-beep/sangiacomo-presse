// Copia le immagini selezionate da media-dump → src/assets/, con nomi puliti.
// Sceglie sempre il file base (originale full-size, senza suffisso -WxH).
import { mkdir, copyFile, readdir } from 'node:fs/promises';
import { join, basename } from 'node:path';

const DUMP = 'media-dump/wp-content';
const ASSETS = 'src/assets';

async function ensure(dir) { await mkdir(dir, { recursive: true }); }

// copia un singolo file
async function cp(srcRel, destRel) {
  await ensure(join(ASSETS, destRel, '..').replace(/[/\\][^/\\]+$/, (m) => m)); // no-op safety
  await ensure(join(ASSETS, destRel.split('/').slice(0, -1).join('/')));
  await copyFile(join(DUMP, srcRel), join(ASSETS, destRel));
}

const jobs = [];

// --- collo di cigno: prodotto (7) ---
for (let i = 1; i <= 7; i++) {
  const n = String(i).padStart(2, '0');
  jobs.push([`uploads/2014/03/sangiacomo-presse-collo-cigno-${n}.jpg`, `collo-cigno/product/collo-cigno-${n}.jpg`]);
}
// immagine principale
jobs.push([`uploads/2014/03/sangiacomo-presse-collo-cigno-volata-ritardo.jpg`, `collo-cigno/main.jpg`]);

// --- applicazioni: a ritardo (01..14) ---
for (let i = 1; i <= 14; i++) {
  const n = String(i).padStart(2, '0');
  jobs.push([`uploads/2014/01/presse-a-collo-di-cigno-a-ritardo-san-giacomo-${n}.jpg`, `collo-cigno/applicazioni/ritardo-${n}.jpg`]);
}
// --- applicazioni: alla volata (01,03..17 — manca 02) ---
for (const i of [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]) {
  const n = String(i).padStart(2, '0');
  jobs.push([`uploads/2014/01/presse-a-collo-di-cigno-alla-volata-san-giacomo-${n}.jpg`, `collo-cigno/applicazioni/volata-${n}.jpg`]);
}
// flywheel
jobs.push([`uploads/2016/04/SAN-GIACOMO-FLYWHEEL-PRESS-T10-CE.jpg`, `collo-cigno/applicazioni/flywheel-t10-ce.jpg`]);
jobs.push([`uploads/2016/04/SAN-GIACOMO-FLYWHEEL-PRESST-T30-CE.jpg`, `collo-cigno/applicazioni/flywheel-t30-ce.jpg`]);

// --- impianti (6) ---
jobs.push([`uploads/2023/02/sangiacomo-presse-impianti-completi-2020.jpg`, `impianti/impianti-01.jpg`]);
jobs.push([`uploads/2014/03/impianti-sangiacomo-presse-1.jpg`, `impianti/impianti-02.jpg`]);
jobs.push([`uploads/2014/03/impianti-sangiacomo-presse-2.jpg`, `impianti/impianti-03.jpg`]);
jobs.push([`uploads/2014/03/impianti-sangiacomo-presse-3.jpg`, `impianti/impianti-04.jpg`]);
jobs.push([`uploads/2014/03/impianti-sangiacomo-presse-4.jpg`, `impianti/impianti-05.jpg`]);
jobs.push([`uploads/2014/03/FOTO-PER-OFFERTE.jpg`, `impianti/impianti-06.jpg`]);

// --- doppio montante ---
jobs.push([`themes/sangiacomopresse2023/video/doppiomontante2025.jpg`, `doppio-montante/dm-01.jpg`]);
jobs.push([`uploads/2014/01/sangiacomo-presse-doppio-montante-singola-doppia-biella.jpg`, `doppio-montante/dm-02.jpg`]);

// --- magazzino (foto reale T75 DM) ---
jobs.push([`uploads/2025/08/20250326_1629023-scaled.jpg`, `magazzino/t75-dm.jpg`]);

// --- news ---
jobs.push([`uploads/2024/12/TECHLAMIERA.png`, `news/puntare-sempre-piu-in-alto.png`]);
jobs.push([`uploads/2024/06/san-giacomo-presse-articolo.jpg`, `news/progressio.jpg`]);

let ok = 0, fail = 0;
for (const [src, dest] of jobs) {
  try { await cp(src, dest); ok++; }
  catch (e) { fail++; console.error(`FAIL ${src}: ${e.message}`); }
}
console.log(`Copiate ${ok} immagini in src/assets/ (${fail} fallite)`);
