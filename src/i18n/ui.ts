// Dizionario UI i18n-ready. Per ora popoliamo solo l'italiano (default).
// Le altre 11 lingue erediteranno questa struttura.

export const defaultLocale = 'it' as const;

export const locales = ['it', 'en', 'es', 'de', 'fr', 'nl', 'pt-br', 'ru', 'cs', 'pl', 'ro', 'hu'] as const;
export type Locale = (typeof locales)[number];

export const ui = {
  it: {
    'nav.requestInfo': 'Richiedi informazioni',
    'nav.downloadCatalog': 'Scarica il catalogo',
    'a11y.mainNav': 'Navigazione principale',
    'a11y.skipToContent': 'Vai al contenuto',
    'a11y.openMenu': 'Apri il menu',
    'footer.products': 'Prodotti',
    'footer.company': 'Azienda',
    'footer.contacts': 'Contatti',
    'footer.rights': 'Tutti i diritti riservati',
  },
} as const;

export type UIKey = keyof (typeof ui)['it'];
