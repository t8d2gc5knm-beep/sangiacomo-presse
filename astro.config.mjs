// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

// 12 locale, default 'it'. Per ora costruiamo solo IT; la struttura è i18n-ready.
// prefixDefaultLocale:false → gli slug IT legacy restano a root (/, /catalogo, ...).
export default defineConfig({
  site: 'https://www.sangiacomopresse.it',
  i18n: {
    defaultLocale: 'it',
    locales: ['it', 'en', 'es', 'de', 'fr', 'nl', 'pt-br', 'ru', 'cs', 'pl', 'ro', 'hu'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwind()],
  },
});
