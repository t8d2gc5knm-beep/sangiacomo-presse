// Dati aziendali reali — fonte unica (content-extraction §0).
// Naming brand ufficiale: "Sangiacomo Presse S.p.A." ovunque.

export const company = {
  name: 'Sangiacomo Presse',
  legalName: 'Sangiacomo Presse S.p.A.',
  legalNameUpper: 'SANGIACOMO PRESSE S.p.A.',
  vat: 'IT00334360260',
  address: {
    street: 'Via A. Meucci, 14/18 z.i.',
    city: '31029 Vittorio Veneto (TV)',
    country: 'Italy',
    mapsUrl: 'https://maps.google.com/?q=Sangiacomo+Presse+Via+Meucci+Vittorio+Veneto',
  },
  email: {
    info: 'info@sangiacomopresse.it',
    export: 'export@sangiacomopresse.it',
    service: 'service@sangiacomopresse.it',
    pec: 'sangiacomopresse@pec.it',
  },
  phone: {
    main: '+39 0438 500019',
    secondary: '+39 0438 912245',
    service: '+39 0438 502080',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/sangiacomo-presse/',
    instagram: 'https://www.instagram.com/sangiacomopresse/',
    facebook: 'https://it-it.facebook.com/sangiacomopresse/',
    youtube: 'http://www.youtube.com/user/SangiacomoPresse',
  },
} as const;

// Voci di navigazione (slug IT legacy preservati 1:1).
export const nav = {
  primary: [
    { label: 'Azienda', href: '/presse-meccaniche-eccentriche' },
    { label: 'Presse', href: '/presse' },
    { label: 'Qualità', href: '/qualita-presse-meccaniche' },
    { label: 'Fiere', href: '/fiere' },
    { label: 'Contatti', href: '#contatti' },
  ],
  products: [
    { label: 'Presse a collo di cigno', href: '/presse/presse-collo-di-cigno-alla-volata-a-ritardo' },
    { label: 'Presse a doppio montante', href: '/presse/presse-a-doppio-montante' },
    { label: 'Impianti completi', href: '/impianti-completi-stampaggio' },
    { label: 'Presse a magazzino', href: '/presse-collo-cigno-doppio-montante-magazzino' },
    { label: 'Catalogo', href: '/catalogo' },
  ],
  company: [
    { label: 'Azienda', href: '/presse-meccaniche-eccentriche' },
    { label: 'Qualità', href: '/qualita-presse-meccaniche' },
    { label: 'Fiere', href: '/fiere' },
    { label: 'News', href: '/allnews' },
    { label: 'Glossario', href: '/glossario' },
    { label: 'Lavora con noi', href: '/lavoro-sangiacomo-presse' },
  ],
} as const;

// Prossime fiere (content-extraction §4) — copy come da landing canonica.
export const fairs = [
  { date: '14 SET – 2 OTT', name: 'Open House', place: 'Veneto, Italia', stand: 'Presso i nostri stabilimenti', url: '' },
  { date: '24 SET – 2 OTT 2026', name: 'Micronora', place: 'Besançon, Francia', stand: 'micronora.com', url: 'https://www.micronora.com/en/' },
  { date: '6 – 9 OTT 2026', name: 'MSV 2026', place: 'Brno, Repubblica Ceca', stand: 'bvv.cz/en/msv', url: 'https://www.bvv.cz/en/msv/' },
  { date: '20 – 23 OTT 2026', name: 'EUROBLECH', place: 'Hannover, Germania', stand: 'Hall 27 · Stand 27-E135', url: 'https://www.euroblech.com/' },
] as const;
