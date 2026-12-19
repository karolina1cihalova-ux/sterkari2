/**
 * "Vaše stěrky – realizace svépomocí": customers' own walls.
 * The first entry is the large featured story, the rest are the smaller cards.
 * `stena` = id of a structure in src/content/inspirace/ (its photo is used until the customer's photo exists).
 * `sample: true` = example story, shown with an "Ukázka" label. Replace with real stories (with the customer's consent).
 */
export type Realizace = {
  name: string;
  city: string;
  stena: string;
  room: string;
  area: string;
  time: string;
  quote: string;
  sample?: boolean;
};

export const REALIZACE: Realizace[] = [
  {
    name: 'Jana',
    city: 'Brno',
    stena: 'metamorfica',
    room: 'Obývací pokoj',
    area: '18 m²',
    time: '2 víkendy',
    quote: 'Bála jsem se, že to nezvládnu. Po workshopu jsem stěnu v obýváku udělala za dva víkendy a teď chci pokračovat v ložnici.',
    sample: true,
  },
  {
    name: 'Petr',
    city: 'Olomouc',
    stena: 'rozpraskana-stena',
    room: 'Chodba',
    area: '9 m²',
    time: '1 víkend',
    quote: 'Nejvíc mi pomohlo, že jsem si všechno vyzkoušel na vzorku. Doma už to šlo skoro samo.',
    sample: true,
  },
  {
    name: 'Lucie',
    city: 'Praha',
    stena: 'oxidace',
    room: 'Kavárna',
    area: '24 m²',
    time: '4 dny',
    quote: 'Stěnu v naší kavárně jsme udělali sami a hosté se na ni pořád ptají.',
    sample: true,
  },
  {
    name: 'Tomáš',
    city: 'Zlín',
    stena: 'metalicka-skala',
    room: 'Ložnice',
    area: '12 m²',
    time: '1 víkend',
    quote: 'Telefonická podpora byla k nezaplacení, když jsem si u druhé vrstvy nevěděl rady.',
    sample: true,
  },
];
