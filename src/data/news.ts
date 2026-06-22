// News (content-extraction §5). 2 articoli migrati.

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  imageStem?: string; // nome file in src/assets/news/ (senza estensione)
  imageAlt?: string;
}

export const news: Article[] = [
  {
    slug: 'puntare-sempre-piu-in-alto',
    title: 'Puntare sempre più in alto',
    excerpt:
      'La ricerca di innovazione continua è lo spirito che da oltre 65 anni guida lo sviluppo tecnologico e la crescita di Sangiacomo Presse, azienda veneta specializzata nella produzione di presse meccaniche eccentriche che oggi guarda al futuro con obiettivi ambiziosi.',
    body: [
      'La ricerca di innovazione continua è lo spirito che da oltre 65 anni guida lo sviluppo tecnologico e la crescita di Sangiacomo Presse, azienda veneta specializzata nella produzione di presse meccaniche eccentriche che oggi guarda al futuro con obiettivi ambiziosi.',
      'Investimenti in tecnologia, produzione interna e servizio rappresentano le leve con cui l’azienda intende consolidare la propria presenza sui mercati internazionali.',
    ],
    imageStem: 'puntare-sempre-piu-in-alto',
    imageAlt: 'Sangiacomo Presse — copertina articolo "Puntare sempre più in alto"',
  },
  {
    slug: 'officine-s-giacomo-verso-nuovi-orizzonti-con-progressio-sgr-new-horizons-for-officine-s-giacomo-with-progressio-sgr',
    title: 'Officine S. Giacomo verso nuovi orizzonti con Progressio Sgr',
    excerpt:
      'L’acquisizione di Officine S. Giacomo S.r.l. da parte di Progressio Sgr, attraverso il fondo Progressio Investimenti IV, rappresenta un passo significativo per il futuro dell’azienda.',
    body: [
      'L’acquisizione di Officine S. Giacomo S.r.l. da parte di Progressio Sgr, attraverso il fondo Progressio Investimenti IV, rappresenta un passo significativo per il futuro dell’azienda.',
      'Con oltre 65 anni di esperienza nella produzione di presse meccaniche, Officine S. Giacomo si prepara ad affrontare una nuova fase di crescita, forte di un partner industriale solido e di una visione di lungo periodo.',
    ],
    imageStem: 'progressio',
    imageAlt: 'Sangiacomo Presse — copertina articolo acquisizione Progressio Sgr',
  },
];
