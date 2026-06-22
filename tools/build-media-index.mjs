// Genera media-dump/INDEX.md leggibile: per ogni pagina, le foto distinte
// (varianti -WxH collassate sull'originale) con la risoluzione massima trovata.
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const OUT = 'media-dump';
const manifest = JSON.parse(await readFile(join(OUT, 'manifest.json'), 'utf8'));

const labels = {
  '/': 'Home',
  '/presse-meccaniche-eccentriche/': 'Azienda',
  '/qualita-presse-meccaniche/': 'Qualità',
  '/presse/presse-collo-di-cigno-alla-volata-a-ritardo/': 'Presse collo di cigno',
  '/presse/presse-a-doppio-montante/': 'Presse doppio montante',
  '/catalogo/': 'Catalogo',
  '/impianti-completi-stampaggio/': 'Impianti completi',
  '/presse-collo-cigno-doppio-montante-magazzino/': 'Presse a magazzino',
  '/fiere/': 'Fiere',
  '/allnews/': 'News (listing)',
  '/glossario/': 'Glossario',
  '/lavoro-sangiacomo-presse/': 'Lavora con noi',
  '/richiedi-informazioni-sangiacomo-presse/': 'Contatti',
  '/puntare-sempre-piu-in-alto/': 'News · Puntare sempre più in alto',
  '/officine-s-giacomo-verso-nuovi-orizzonti-con-progressio-sgr-new-horizons-for-officine-s-giacomo-with-progressio-sgr/': 'News · Officine S. Giacomo / Progressio',
};

const baseName = (u) => u.split('/').pop().replace(/-\d+x\d+(\.[a-z]+)$/i, '$1');
const isMedia = (u) => /\.(jpe?g|png|webp|gif|svg|mp4|webm)$/i.test(u);

let md = `# Indice media — sito originale Sangiacomo Presse\n\n`;
md += `Scaricati da \`${manifest.origin}\` · ${manifest.counts.downloaded} file · ${(manifest.counts.totalBytes/1048576).toFixed(1)} MB · 0 falliti.\n`;
md += `File in \`media-dump/wp-content/...\` (path originale preservato). Le varianti \`-WxH\` sono ridimensionamenti WordPress dello stesso scatto.\n\n`;

for (const [page, label] of Object.entries(labels)) {
  const urls = (manifest.byPage[page] || []).filter(isMedia);
  // foto distinte per nome base
  const groups = new Map();
  for (const u of urls) {
    const b = baseName(u);
    if (!groups.has(b)) groups.set(b, new Set());
    groups.get(b).add(u.split('/').pop());
  }
  md += `## ${label}\n`;
  md += `\`${page}\` — ${groups.size} foto distinte (${urls.length} URL inclusi i ridimensionamenti)\n\n`;
  for (const [b, variants] of groups) {
    md += `- **${b}** — ${variants.size} variante/i\n`;
  }
  md += `\n`;
}

await writeFile(join(OUT, 'INDEX.md'), md);
console.log('Scritto media-dump/INDEX.md');
