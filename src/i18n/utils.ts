import { ui, defaultLocale, locales, type Locale, type UIKey } from './ui';

/** Estrae il locale dall'URL; fallback al default ('it'). */
export function getLocaleFromUrl(url: URL): Locale {
  const [, maybeLocale] = url.pathname.split('/');
  if (locales.includes(maybeLocale as Locale)) return maybeLocale as Locale;
  return defaultLocale;
}

/** Ritorna una funzione t() per il locale dato (fallback su default). */
export function useTranslations(locale: Locale) {
  return function t(key: UIKey): string {
    const dict = ui[locale as keyof typeof ui] ?? ui[defaultLocale];
    return dict[key] ?? ui[defaultLocale][key];
  };
}
