/**
 * Czech typography: single-letter words (a, i, k, o, s, u, v, z) must never end a line.
 * cz() glues them to the next word with a non-breaking space.
 */
export function cz(text: string): string {
  return text.replace(/(?<=^|[\s (])([aikosuvzAIKOSUVZ]) /g, '$1 ');
}

export type Structure = {
  id: string;
  name: string;
  look: string;
  rooms: string;
  level: 1 | 2 | 3;
  desc: string;
};

export type Shade = { id: string; name: string; hex: string };

// Descriptions are a draft: adjust to the techniques actually taught at the workshop.
export const STRUCTURES: Structure[] = [
  {
    id: 'benatsky',
    name: 'Benátský štuk',
    look: 'lesklý, hloubka mramoru',
    rooms: 'obývák, ložnice, chodba',
    level: 3,
    desc: cz('Hladký, lesklý povrch s hloubkou mramoru. Nanáší se v tenkých vrstvách a na závěr se hladítkem vyleští.'),
  },
  {
    id: 'beton',
    name: 'Betonová stěrka',
    look: 'matný, jemné póry',
    rooms: 'obývák, kuchyň, chodba',
    level: 2,
    desc: cz('Industriální vzhled pohledového betonu s jemnými póry a mapováním. Působí syrově, ale na dotek je příjemná.'),
  },
  {
    id: 'mikrocement',
    name: 'Mikrocement',
    look: 'saténový, souvislý',
    rooms: 'koupelna, kuchyň, obývák',
    level: 2,
    desc: cz('Velmi tenká souvislá vrstva bez spár. Klidný, čistý povrch, který s ochranným lakem vydrží i v koupelně.'),
  },
  {
    id: 'vapenna',
    name: 'Vápenná stěrka',
    look: 'matný, měkké mramorování',
    rooms: 'ložnice, obývák, dětský pokoj',
    level: 1,
    desc: cz('Matný, prodyšný povrch s měkkým mramorováním. Pomáhá regulovat vlhkost a dobře stárne.'),
  },
  {
    id: 'tadelakt',
    name: 'Tadelakt',
    look: 'hedvábný lesk',
    rooms: 'koupelna, sprchový kout',
    level: 3,
    desc: cz('Tradiční marocká vápenná technika. Povrch se zhutní kamenem a ošetří mýdlem, takže odolává vodě.'),
  },
  {
    id: 'hlinena',
    name: 'Hliněná omítka',
    look: 'zrnitý mat',
    rooms: 'ložnice, obývák',
    level: 1,
    desc: cz('Teplá zrnitá textura z přírodní hlíny a písku. Nejvíc ruční ze všech, každá stěna je trochu jiná.'),
  },
];

export const SHADES: Shade[] = [
  { id: 'piskova', name: 'Písková', hex: '#D4C4A8' },
  { id: 'mlha', name: 'Šedá mlha', hex: '#B8BCC4' },
  { id: 'oliva', name: 'Olivová hlína', hex: '#8A8F6E' },
  { id: 'krida', name: 'Bílá křída', hex: '#EEEBE5' },
  { id: 'terakota', name: 'Teplá terakota', hex: '#C4785A' },
  { id: 'antracit', name: 'Antracit', hex: '#454545' },
];

export const LEVEL_LABEL = ['', 'snadná', 'střední', 'náročnější'] as const;

// Room of an example entry (tag on its card). Structures themselves live in src/content/inspirace/.
export const ROOMS = {
  obyvak: 'Obývák',
  koupelna: 'Koupelna',
  chodba: 'Chodba',
} as const;
export type RoomId = keyof typeof ROOMS;

export const structureById = (id: string) => STRUCTURES.find((s) => s.id === id)!;
export const shadeById = (id: string) => SHADES.find((s) => s.id === id)!;

// Links start with "/" so they also work from subpages (e.g. an installation detail).
export const NAV = [
  { href: '/#struktury', label: 'Struktury' },
  { href: '/#workshop', label: 'Workshop' },
  { href: '/#jak-to-funguje', label: 'Jak to funguje' },
  { href: '/#mistnosti', label: 'Místnosti' },
  { href: '/#o-nas', label: 'O nás' },
];

// Rooms for the Místnosti section, in two groups (order = order of the tabs).
// Floor keys start with "p-" because some names repeat (Koupelna, Schodiště).
export const WALL_ROOMS = {
  koupelna: 'Koupelna',
  'sprchovy-kout': 'Sprchový kout',
  obyvak: 'Obývací pokoj',
  loznice: 'Ložnice',
  'detsky-pokoj': 'Dětský pokoj',
  kuchyn: 'Kuchyně',
  schodiste: 'Schodiště',
  krb: 'Krb',
  chodba: 'Chodba',
  komercni: 'Komerční prostor',
} as const;
export const FLOOR_ROOMS = {
  'p-koupelna': 'Koupelna',
  'p-schody': 'Schody',
  'p-schodiste': 'Schodiště',
  'p-podlahy': 'Podlahy v domě',
  'p-bazen': 'Bazén',
} as const;
export const STERKY_ROOMS = { ...WALL_ROOMS, ...FLOOR_ROOMS } as const;
export type SterkyRoomId = keyof typeof STERKY_ROOMS;
export const ROOM_IDS = Object.keys(STERKY_ROOMS) as [SterkyRoomId, ...SterkyRoomId[]];

export const ROOM_GROUPS = [
  { id: 'steny', title: 'Stěny', subtitle: 'Dekorativní stěrky', rooms: Object.keys(WALL_ROOMS) as SterkyRoomId[] },
  { id: 'podlahy', title: 'Podlahy', subtitle: 'Mikrocement', rooms: Object.keys(FLOOR_ROOMS) as SterkyRoomId[] },
] as const;

/** "Obývací pokoj, chodba, komerční prostor" */
export const fitsLabel = (fits: readonly SterkyRoomId[]) =>
  fits.map((f, i) => (i === 0 ? STERKY_ROOMS[f] : STERKY_ROOMS[f].toLowerCase())).join(', ');
