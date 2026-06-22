// Posizioni aperte (content-extraction §7) — ripulite da hashtag ed email LinkedIn.

export interface Job {
  slug: string;
  title: string;
  summary: string;
  activities: string[];
  requirements: string[];
}

export const jobs: Job[] = [
  {
    slug: 'controller-industriale',
    title: 'Controller industriale',
    summary: 'Analisi e controllo dei costi industriali a supporto della Direzione.',
    activities: [
      'Analisi dei costi industriali, standard e scostamenti',
      'Reportistica mensile per la Direzione e definizione dei KPI industriali',
      'Budgeting e forecasting',
      'Collaborazione con produzione, supply chain e acquisti',
      'Miglioramento dei processi e progetti ERP / BI',
    ],
    requirements: [
      'Laurea in Economia, AFC o Ingegneria Gestionale',
      'Almeno 5 anni di esperienza nel controllo industriale',
      'Contabilità industriale in aziende produttive strutturate',
      'Excel avanzato e strumenti di Business Intelligence',
      'Buona conoscenza della lingua inglese',
    ],
  },
  {
    slug: 'conduttore-tornitura-cnc',
    title: 'Conduttore di macchine di tornitura CNC',
    summary: 'Conduzione e programmazione di torni a controllo numerico.',
    activities: [
      'Conduzione di torni CNC',
      'Programmazione a bordo macchina con controllo Fanuc',
    ],
    requirements: [
      '2-5 anni di esperienza su torni a controllo numerico',
      'Conoscenza della programmazione Fanuc',
    ],
  },
  {
    slug: 'montatore-meccanico',
    title: 'Montatore meccanico',
    summary: 'Assemblaggio di macchine e presse, lavorazioni di banco.',
    activities: [
      'Assemblaggio di macchine e presse',
      'Lavorazioni con attrezzi da banco',
      'Lettura del disegno meccanico',
    ],
    requirements: [
      '3-5 anni di esperienza nel montaggio meccanico',
      'Conoscenze elettriche di base considerate un plus',
    ],
  },
  {
    slug: 'conduttore-fresatura-cnc',
    title: 'Conduttore di impianti di fresatura CNC',
    summary: 'Conduzione e programmazione di centri di fresatura a controllo numerico.',
    activities: [
      'Conduzione di impianti di fresatura CNC',
      'Programmazione a bordo macchina',
    ],
    requirements: [
      '2-5 anni di esperienza nella fresatura a controllo numerico',
      'Conoscenza della programmazione Fanuc o Heidenhain',
    ],
  },
];

// opzioni select del form candidatura
export const jobOptions = [
  'Candidatura libera',
  'Controller industriale',
  'Conduttore tornitura CNC',
  'Montatore meccanico',
  'Conduttore fresatura CNC',
];
