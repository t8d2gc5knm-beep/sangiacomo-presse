// Mappa stem-file → ImageMetadata per le copertine news in src/assets/news/.
const mods = import.meta.glob('../assets/news/*.{jpg,png}', { eager: true, import: 'default' });

export const newsImages: Record<string, ImageMetadata> = {};
for (const [path, src] of Object.entries(mods)) {
  const stem = path.split('/').pop()!.replace(/\.[^.]+$/, '');
  newsImages[stem] = src as ImageMetadata;
}
