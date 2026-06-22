// Glossario tecnico (content-extraction §6) — 132 termini.
// NB: le definizioni non erano nel dump di estrazione → da popolare con glossary.json
// (vedi brief). Per ora solo i termini, con nav A-Z funzionante.

export interface GlossaryTerm {
  term: string;
  definition?: string;
}

export const glossary: GlossaryTerm[] = [
  'Albero eccentrico', 'Alimentatore', 'Alimentatore a pinze', 'Alimentatore a rulli',
  'Alimentatore con raddrizzatrice incorporata', 'Alimentatore zig-zag', 'Altezza stampo',
  'Anisotropia', 'Ansa', 'Antivibranti', 'Antivibranti a molla', 'Apertura idraulica',
  'Apertura manuale', 'Aspo motorizzato', 'Aspo svolgitore', 'Avanzamento', 'Barra estrattrice',
  'Barriere fotoelettriche', 'Barriere fotoelettriche programmabili', 'Basamento pressa', 'Bava',
  'Biella', 'Blanking', 'Bloccaggi idraulici', 'Braccio pressore', 'Bretelle',
  'Cabina di insonorizzazione', 'Calibratura', 'Camma meccanica', 'Camme elettroniche', 'Cave a T',
  'Celle di carico', 'Centrale idraulica', 'Cesoia', 'Cilindri equilibratori', 'Coil', 'Coniatura',
  'Consolle elettrica', 'Controllo ansa', 'Corsa', 'Corsa di lavoro', 'Crimpatura', 'Culla di carico',
  'Cuscino premilamiera', 'Deformazione a caldo della lamiera', 'Deformazione a freddo della lamiera',
  'Destacker', 'Diametro esterno coil', 'Diametro interno coil', 'Eccentrico portabiella', 'Encoder',
  'Estensimetri', 'Estrazione sfridi', 'Filettatrice', 'Forza di estrazione',
  'Frizione idraulica o idropneumatica', 'Frizione pneumatica', 'Frizione pressa', 'Guide a sfera',
  'Imbutibilità', 'Imbutitura', 'Incavo', 'Inox', 'Inverter', 'Lamiera', 'Laminato',
  'Linea di stampaggio', 'Lubrificazione', 'Matrice', 'Mazza motorizzata', 'Mensole', 'Motore elettrico',
  'Nastri lamiera', 'Nastro trasportatore', 'Ottimizzazione del materiale', 'PLC', 'Piano riportato',
  'Piedistallo per pulsantiera', 'Piegatura', 'Piloti o Perni pilota', 'Potenza pressa', 'Premirotolo',
  'Pressa a ritardo', 'Pressa alla volata', 'Pressa con transfer', 'Pressa idraulica',
  'Pressa inclinabile', 'Produttività', 'Pulpito', 'Pulsantiera', 'Punto morto inferiore (PMI)',
  'Punto morto superiore', 'Punzonatura', 'Punzone', 'Quadro elettrico di comando', 'Raddrizzatrice',
  'Razze di contenimento', 'Regolazione slitta/mazza', 'Ruota di misura/encoder', 'Sciabolatura coil',
  'Sfrido', 'Slitta', 'Stampaggio', 'Stampo', 'Stampo a impronta unica', 'Stampo progressivo',
  'Tappetini antivibranti', 'Tavola rotante', 'Tele assistenza', 'Tele service', 'Tempo ciclo',
  'Tiranti', 'Tolleranza', 'Tranciatura', 'Transfer', 'Utensile', 'Velocità nominale', 'Volano',
].map((term) => ({ term }));

// lettere presenti, per la nav A-Z
export const glossaryLetters = [...new Set(
  glossary.map((g) => g.term[0].toUpperCase())
)].sort((a, b) => a.localeCompare(b, 'it'));
