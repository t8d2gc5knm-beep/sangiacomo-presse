// Dati tecnici reali presse a collo di cigno (content-extraction §3.1)
// + presse a magazzino (§3.5, specs tradotte in IT).

export interface PressSpec {
  model: string;
  powerKN: number;
  nominalSpeed: number;      // colpi/min
  variableSpeed: string;     // colpi/min con inverter
  strokeMM: string;          // corsa
  plateRamMM: number;        // distanza piano-mazza
  workTableMM: string;       // piano di lavoro
  ramTableMM: string;        // piano mazza
}

// Presse a collo di cigno ALLA VOLATA (6 modelli)
export const collodicignoVolata: PressSpec[] = [
  { model: 'T10 CE', powerKN: 100, nominalSpeed: 190, variableSpeed: '92-230', strokeMM: '6-40', plateRamMM: 210, workTableMM: '240x360', ramTableMM: '90x150' },
  { model: 'T20 CE', powerKN: 200, nominalSpeed: 155, variableSpeed: '84-210', strokeMM: '6-60', plateRamMM: 300, workTableMM: '300x450', ramTableMM: '190x278' },
  { model: 'T30 CE', powerKN: 300, nominalSpeed: 145, variableSpeed: '80-200', strokeMM: '8-76', plateRamMM: 350, workTableMM: '360x580', ramTableMM: '250x350' },
  { model: 'T40 CE', powerKN: 400, nominalSpeed: 145, variableSpeed: '76-190', strokeMM: '8-78', plateRamMM: 375, workTableMM: '380x650', ramTableMM: '250x350' },
  { model: 'T50 CE', powerKN: 500, nominalSpeed: 140, variableSpeed: '72-180', strokeMM: '12-110', plateRamMM: 400, workTableMM: '440x750', ramTableMM: '300x450' },
  { model: 'T75 CE', powerKN: 750, nominalSpeed: 120, variableSpeed: '60-130', strokeMM: '14-140', plateRamMM: 450, workTableMM: '500x800', ramTableMM: '380x560' },
];

// Presse a collo di cigno A RITARDO (10 modelli)
export const collodicignoRitardo: PressSpec[] = [
  { model: 'T50 RCE', powerKN: 500, nominalSpeed: 80, variableSpeed: '40-100', strokeMM: '12-110', plateRamMM: 400, workTableMM: '440x750', ramTableMM: '300x450' },
  { model: 'T63 RCE', powerKN: 630, nominalSpeed: 70, variableSpeed: '36-90', strokeMM: '12-140', plateRamMM: 450, workTableMM: '500x800', ramTableMM: '380x560' },
  { model: 'T80 RCE', powerKN: 800, nominalSpeed: 65, variableSpeed: '34-85', strokeMM: '14-150', plateRamMM: 480, workTableMM: '580x900', ramTableMM: '380x560' },
  { model: 'T100 RCE', powerKN: 1000, nominalSpeed: 60, variableSpeed: '30-75', strokeMM: '17-180', plateRamMM: 520, workTableMM: '650x1100', ramTableMM: '500x680' },
  { model: 'T130 RCE', powerKN: 1300, nominalSpeed: 55, variableSpeed: '28-70', strokeMM: '16-200', plateRamMM: 560, workTableMM: '700x1200', ramTableMM: '540x740' },
  { model: 'T160 RCE', powerKN: 1600, nominalSpeed: 50, variableSpeed: '24-60', strokeMM: '15-220', plateRamMM: 660, workTableMM: '760x1300', ramTableMM: '660x850' },
  { model: 'T200 RCE', powerKN: 2000, nominalSpeed: 45, variableSpeed: '22-56', strokeMM: '19-230', plateRamMM: 750, workTableMM: '850x1450', ramTableMM: '680x900' },
  { model: 'T250 RCE', powerKN: 2500, nominalSpeed: 42, variableSpeed: '20-50', strokeMM: '15-220', plateRamMM: 780, workTableMM: '900x1600', ramTableMM: '750x1100' },
  { model: 'T350 RCE', powerKN: 3500, nominalSpeed: 34, variableSpeed: '20-50', strokeMM: '20-250', plateRamMM: 800, workTableMM: '1000x1800', ramTableMM: '880x1250' },
  { model: 'T450 RCE', powerKN: 4500, nominalSpeed: 34, variableSpeed: '20-50', strokeMM: '20-250', plateRamMM: 850, workTableMM: '1000x1800', ramTableMM: '900x1400' },
];

// Presse disponibili a MAGAZZINO (specs tradotte in IT)
export interface StockPress {
  model: string;
  family: 'collo-cigno' | 'doppio-montante';
  specs: string[];
}
export const stockPresses: StockPress[] = [
  { model: 'T20 CE', family: 'collo-cigno', specs: ['155 o 84-210 colpi/min (con inverter)', 'corsa 6-60 mm', 'piano 450x300 mm'] },
  { model: 'T40 CE', family: 'collo-cigno', specs: ['145 o 76-190 colpi/min', 'corsa 8-78 mm', 'piano 650x380 mm'] },
  { model: 'T50 CE', family: 'collo-cigno', specs: ['140 o 72-180 colpi/min', 'corsa 12-110 mm', 'piano 750x440 mm'] },
  { model: 'T50 RCE', family: 'collo-cigno', specs: ['80 o 40-100 colpi/min', 'corsa 12-110 mm', 'piano 750x440 mm'] },
  { model: 'T63 RCE', family: 'collo-cigno', specs: ['70 o 36-90 colpi/min', 'corsa 12-140 mm', 'piano 800x500 mm'] },
  { model: 'T100 RCE', family: 'collo-cigno', specs: ['60 o 30-75 colpi/min', 'corsa 17-180 mm', 'piano 1100x650 mm'] },
  { model: 'T130 RCE', family: 'collo-cigno', specs: ['55 o 28-70 colpi/min', 'corsa 16-200 mm', 'piano 1200x700 mm'] },
  { model: 'T200 RCE', family: 'collo-cigno', specs: ['45 o 22-56 colpi/min', 'corsa 19-230 mm', 'piano 1450x850 mm'] },
  { model: 'T75 DM-SBV (V)', family: 'doppio-montante', specs: ['80-200 colpi/min', 'corsa 8-80 mm', 'piano 900x650 mm'] },
];
