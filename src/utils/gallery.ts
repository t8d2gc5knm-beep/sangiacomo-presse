import type { GalleryImage } from '../components/product/Gallery.astro';

/**
 * Trasforma il risultato di import.meta.glob (eager, import:'default')
 * in una lista ordinata di immagini per la Gallery, con alt numerato.
 * NB: import.meta.glob va chiamato con literal nel file chiamante.
 */
export function toGallery(
  globResult: Record<string, unknown>,
  altPrefix: string
): GalleryImage[] {
  return Object.entries(globResult)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src], i) => ({ src: src as ImageMetadata, alt: `${altPrefix} ${i + 1}` }));
}
