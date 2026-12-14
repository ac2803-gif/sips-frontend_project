import { type Cocktail, allCocktails } from './data';
import { recipeGarnish } from './mix-utils';

export function cardNumber(drink: Cocktail) {
  return String(allCocktails.findIndex((c) => c.id === drink.id) + 1).padStart(3, '0');
}

// [rim height, bowl depth, rim radius, base thickness, radius at each row]
type Profile = [number, number, number, number, (depth: number) => number];
const profiles: Record<string, Profile> = {
  rocks: [24, 32, 18, 5, (d) => 18 - 2 * d],
  highball: [15, 41, 12, 4, (d) => 12 - d],
  coupe: [19, 18, 22, 2, (d) => 22 * Math.sqrt(1 - d * d)],
  martini: [16, 23, 23, 2, (d) => 23 - 21 * d],
  flute: [11, 33, 9, 2, (d) => 9 - 6 * d ** 4],
  wine: [15, 27, 14, 2, (d) => 14 + 3 * Math.sin(d * Math.PI) - 11 * d ** 5],
  hurricane: [16, 33, 14, 2, (d) => 12 + 2 * Math.cos(3 * Math.PI * d) - 6 * d ** 9],
  mug: [18, 37, 14, 4, (d) => 14 + 2 * Math.sin(Math.PI * d)],
};

const glass: Record<string, string> = {
  'dry-martini': 'martini',
  'espresso-martini': 'martini',
  'lemon-drop-martini': 'martini',
  'french-martini': 'martini',
  'porn-star-martini': 'martini',
  vesper: 'martini',
  cosmopolitan: 'martini',
  manhattan: 'martini',
  margarita: 'martini',
  'white-lady': 'martini',
  'french-75': 'flute',
  mimosa: 'flute',
  bellini: 'flute',
  'champagne-cocktail': 'flute',
  'spritz-veneziano': 'wine',
  kir: 'wine',
  'brandy-crusta': 'wine',
  'porto-flip': 'wine',
  'pina-colada': 'hurricane',
  'singapore-sling': 'hurricane',
  'iba-tiki': 'hurricane',
  'sex-on-the-beach': 'hurricane',
  zombie: 'hurricane',
  'tequila-sunrise': 'hurricane',
  'moscow-mule': 'mug',
  'irish-coffee': 'mug',
  'bloody-mary': 'highball',
};

const details: Record<string, string> = {
  negroni: 'orange',
  margarita: 'lime salt',
  mojito: 'straw mint lime leaves',
  'whiskey-sour': 'foam cherry orange',
  daiquiri: 'lime',
  'espresso-martini': 'foam beans',
  'dry-martini': 'olive',
  'old-fashioned': 'cherry orange',
  manhattan: 'cherry',
  'tommy-s-margarita': 'lime',
  caipirinha: 'lime leaves',
  sazerac: 'peel',
  'singapore-sling': 'pineapple cherry straw',
  vesper: 'peel',
  'long-island-iced-tea': 'lemon straw',
  'clover-club': 'foam berry',
  'angel-face': 'peel',
  'gin-fizz': 'foam lemon',
  'pina-colada': 'straw pineapple cherry',
  aviation: 'cherry',
  grasshopper: 'mint',
  'tequila-sunrise': 'orange cherry',
  bramble: 'berry lemon',
  alexander: 'foam spice',
  'french-martini': 'berry',
  sidecar: 'orange salt',
  'moscow-mule': 'lime mint',
  'john-collins': 'lemon cherry',
  'mary-pickford': 'cherry',
  'hemingway-special': 'lime',
  'white-lady': 'foam peel',
  'bloody-mary': 'celery lemon',
  'brandy-crusta': 'orange salt',
  casino: 'peel cherry',
  'champagne-cocktail': 'orange cherry',
  'don-s-special-daiquiri': 'passion',
  'gin-basil-smash': 'mint',
  'horses-neck': 'peel',
  'irish-coffee': 'foam',
  'jungle-bird': 'pineapple',
  'last-word': 'cherry',
  'mai-tai': 'mint pineapple straw',
  'mint-julep': 'mint straw leaves',
  'missionary-s-downfall': 'mint pineapple',
  'new-york-sour': 'cherry peel',
  'paper-plane': 'orange',
  'pisco-sour': 'foam spice',
  'porn-star-martini': 'passion',
  'porto-flip': 'foam spice',
  'russian-spring-punch': 'berry lemon',
  'sherry-cobbler': 'berry orange straw',
  'spicy-fifty': 'chili',
  'suffering-bastard': 'mint orange',
  'iba-tiki': 'pineapple straw',
  've-n-to': 'grapes peel',
  penicillin: 'ginger',
  illegal: 'foam lime',
  'pisco-punch': 'pineapple',
  'monkey-gland': 'orange',
  'naked-and-famous': 'lime',
  paradise: 'orange',
  'trinidad-sour': 'peel',
  'between-the-sheets': 'lemon',
  'ramos-fizz': 'foam',
  kir: 'berry',
  'three-dots-and-a-dash': 'pineapple trio',
  tuxedo: 'cherry peel',
  'vieux-carre': 'orange cherry',
};
const colors: Record<string, string> = {
  negroni: '#e74b24',
  margarita: '#c9df62',
  mojito: '#9cda79',
  'whiskey-sour': '#ffb638',
  'monkey-gland': '#eb7734',
  'pisco-punch': '#f3c749',
  'naked-and-famous': '#f2a345',
  'between-the-sheets': '#e9bd69',
  'trinidad-sour': '#942e26',
  stinger: '#cfbb92',
  paradise: '#f4b642',
  'espresso-martini': '#783a26',
  'clover-club': '#f27b99',
  aviation: '#b39ae5',
  cosmopolitan: '#f05682',
  'spritz-veneziano': '#ff7721',
  'gin-basil-smash': '#7eb846',
  'moscow-mule': '#df8343',
  grasshopper: '#74cca5',
  'singapore-sling': '#f05239',
  'pina-colada': '#ffdb78',
  bellini: '#ffac69',
};
const layered: Record<string, string> = {
  'tequila-sunrise': '#e52e35',
  'sex-on-the-beach': '#e9504d',
  bramble: '#87205b',
  'new-york-sour': '#f5ae42',
  'dark-n-stormy': '#e2a94e',
};

function blend(hex: string, other: string, amount: number) {
  return (
    '#' +
    [1, 3, 5]
      .map((i) => {
        const channel = (s: string) => parseInt(s.slice(i, i + 2), 16);
        return Math.round(channel(hex) * (1 - amount) + channel(other) * amount)
          .toString(16)
          .padStart(2, '0');
      })
      .join('')
  );
}

// Draw at native resolution. Catalog thumbnails and exported cards share the same sprite.
export function paintDrink(ctx: CanvasRenderingContext2D, drink: Cocktail) {
  const { id } = drink;
  const kind = glass[id] ?? drink.glass;
  const [top, depth, radius, base, width] = profiles[kind];
  const tags = (details[id] ?? recipeGarnish(drink)).split(' ');
  const has = (tag: string) => tags.includes(tag);
  const juice = colors[id] ?? drink.color;
  const ink = '#273f35',
    white = '#fffef1',
    edge = '#8fbbb1';
  const rect = (x: number, y: number, w: number, h: number, c: string) => {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const dot = (x: number, y: number, c: string) => rect(x, y, 1, 1, c);
  function disk(x: number, y: number, r: number, c: string) {
    for (let j = -r; j <= r; j++) {
      const span = Math.round(Math.sqrt(r * r - j * j));
      rect(x - span, y + j, span * 2 + 1, 1, c);
    }
  }
  const end = top + depth;
  const stem = end < 54;
  const iced = !stem || kind === 'hurricane' || kind === 'wine';
  const rim = 32 + radius - 5;
  const seed = [...id].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) % 65521, 0);
  const band = (r: number, y: number, h: number, c: string) => rect(32 - r, y, r * 2 + 1, h, c);
  band(18, 58, 2, '#244d3826');
  band(14, 60, 1, '#244d3817');
  if (stem) {
    band(2, end - 1, 57 - end, ink);
    band(1, end, 56 - end, edge);
    rect(31, end, 1, 56 - end, white);
    for (const [r, y] of [
      [5, 54],
      [10, 55],
      [12, 56],
    ]) {
      band(r, y, 3, ink);
      band(r - 1, y + 1, 1, white);
    }
    band(10, 57, 1, edge);
    rect(24, 57, 6, 1, white);
  }
  if (kind === 'mug') {
    for (const [x, y, w, h] of [
      [45, 25, 12, 4],
      [45, 42, 12, 4],
      [53, 28, 4, 15],
    ]) {
      rect(x, y, w, h, ink);
      rect(x + 1, y + 1, w - 2, h - 2, white);
    }
  }
  if (has('straw') || has('celery')) {
    for (let i = 0; i < Math.min(22, top + 5); i++) {
      const x = 23 - Math.floor(i / 3);
      rect(x, top + 6 - i, 4, 1, ink);
      rect(x + 1, top + 6 - i, 2, 1, has('celery') ? '#aaca43' : i % 6 < 3 ? '#e54c37' : white);
    }
  }
  // Trace each scan line first, leaving a continuous two-pixel contour around the bowl.
  for (let y = 0; y <= depth; y++) band(Math.round(width(y / depth)) + 1, top + y - 1, 4, ink);
  for (let y = 0; y <= depth; y++) {
    const w = Math.round(width(y / depth));
    band(w, top + y, 1, edge);
    band(w - 1, top + y, 1, white);
    if (y < 3 || y > depth - base) {
      if (y > depth - base) band(w - 3, top + y, 1, y === depth ? '#689b91' : '#c3ded3');
      continue;
    }
    const level = y / depth;
    const baseColor = layered[id] ? blend(juice, layered[id], Math.min(1, level ** 2 * 1.3)) : juice;
    const tone = has('foam') && y <= 7 ? '#ffedc7' : baseColor;
    const shade = blend(tone, '#6b191e', 0.36);
    band(w - 1, top + y, 1, shade);
    band(w - 2, top + y, 1, level > 0.76 ? blend(tone, '#82252d', 0.18) : tone);
    rect(32 - w + 2, top + y, Math.max(1, Math.floor(w * 0.45)), 1, blend(tone, white, 0.35));
    rect(32 + w - 4, top + y, 3, 1, shade);
    if (y === 3 || y === 4) band(w - 2, top + y, 1, blend(tone, white, 0.55));
    if (y < depth - base - 1 && y !== 11 && y !== 12) {
      rect(33 - w, top + y, 1, 1, white);
      dot(31 + w, top + y, edge);
      if (y < 10 || (y > 15 && y < 20)) rect(35 - w, top + y, 2, 1, white);
    }
  }
  band(radius, top, 1, white);
  band(radius - 1, top + 1, 1, edge);
  if (iced && id !== 'irish-coffee' && id !== 'moscow-mule') {
    for (let i = 0; i < 3; i++) {
      const x = 32 + (i % 2 ? 1 : -1) * (4 + (seed % 3)),
        y = top + 7 + i * 8;
      if (y >= end - base - 2) break;
      for (let j = 0; j < 8; j++) {
        const left = x - 4 + Math.floor(j / 3);
        rect(left, y + j, 7, 1, '#ffffef5c');
        dot(left, y + j, '#ffffffab');
        if (j === 0) rect(left, y + j, 7, 1, white);
      }
    }
  }
  if (has('leaves'))
    for (let i = 0; i < 5; i++) disk(26 + i * 3, top + 13 + ((i * 7) % 14), 2, i % 2 ? '#477533' : '#a3bf38');
  for (let i = 0; i < 16; i++) {
    const y = 6 + ((seed + i * 7) % (depth - base - 6)),
      w = Math.round(width(y / depth)) - 5;
    if (w > 0) dot(32 - w + ((seed + i * 13) % (2 * w)), top + y, white);
  }
  if (has('salt'))
    for (let i = -radius; i <= radius; i += 2) rect(32 + i, top - (i % 3 === 0 ? 2 : 1), 2, 2, white);
  if (has('spice') || has('beans'))
    for (const x of [26, 32, 38]) {
      const y = top + (x === 32 ? 3 : 5);
      disk(x, y, has('beans') ? 2 : 1, '#56251e');
      dot(x - 1, y, '#bc8661');
    }
  function leaf(x: number, y: number, dir: number) {
    for (let i = 0; i < 12; i++) {
      const w = i < 3 || i > 9 ? 1 : 3,
        mid = x + Math.round(i * dir * 0.7);
      rect(mid - w, y - i, 2 * w + 1, 1, ink);
      rect(mid - w + 1, y - i, 2 * w - 1, 1, dir > 0 ? '#45903d' : '#71b540');
      if (i > 1 && i < 10) dot(mid, y - i, '#b2dc58');
    }
  }
  if (has('mint')) {
    const x = has('straw') ? 30 : 24;
    leaf(x, top + 2, -1);
    leaf(x, top + 1, 1);
    leaf(x, top - 2, 0);
  }
  const citrus = ['lime', 'lemon', 'orange'].find(has);
  if (citrus) {
    const [skin, flesh] =
      citrus === 'lime'
        ? ['#498329', '#bcde4a']
        : citrus === 'lemon'
          ? ['#dd9825', '#ffe15a']
          : ['#db5022', '#ff992b'];
    const y = top - 1;
    disk(rim, y, 10, ink);
    disk(rim, y, 9, skin);
    disk(rim, y, 8, '#fff5b6');
    disk(rim, y, 7, flesh);
    for (let i = -7; i <= 7; i++) {
      dot(rim + i, y, white);
      dot(rim, y + i, white);
      if (Math.abs(i) <= 5) {
        dot(rim + i, y + i, white);
        dot(rim - i, y + i, white);
      }
    }
    disk(rim, y, 1, white);
    rect(rim + 2, y - 8, 3, 1, '#fff6b7');
  }
  if (has('peel'))
    for (let i = 0; i < 19; i++) {
      const x = rim - 5 + Math.round(5 * Math.sin(i * 0.45));
      rect(x, top - 7 + i, 6, 1, '#97461a');
      rect(x + 1, top - 7 + i, 4, 1, i % 7 < 3 ? '#ffaf20' : '#ffda44');
    }
  if (has('pineapple')) {
    leaf(rim, top + 1, 1);
    for (let i = 0; i < 14; i++) {
      rect(rim - 8 + i, top - 6 + i, 16 - i, 1, '#99581a');
      rect(rim - 7 + i, top - 6 + i, 13 - i, 1, '#ffcd38');
      if (i < 11) dot(rim + 6, top - 6 + i, '#fff091');
    }
  }
  if (has('trio') || has('grapes') || has('ginger')) {
    const color = has('trio') ? '#e63342' : has('grapes') ? '#a8cf50' : '#ecac37';
    for (let i = 0; i < 3; i++) {
      const x = 19 + i * 6,
        y = top - 2 + (i % 2) * 3;
      disk(x, y, 4, ink);
      disk(x, y, 3, color);
      rect(x - 2, y - 2, 2, 1, white);
    }
  }
  if (has('passion')) {
    disk(rim, top, 8, '#65223e');
    disk(rim, top, 6, white);
    disk(rim, top, 5, '#ffb628');
    for (const i of [-3, 0, 3]) for (const j of [-2, 1]) dot(rim + i, top + j, ink);
  }
  if (has('cherry') || has('olive') || has('berry')) {
    const x = citrus || has('peel') || has('pineapple') ? 22 : rim - 3,
      y = top + 1;
    for (let i = 0; i < 13; i++) rect(x + Math.round((i * i) / 21), y - i, 2, 1, '#58311f');
    disk(x, y, 6, ink);
    disk(x, y, 5, has('olive') ? '#8fac36' : has('berry') ? '#75284d' : '#a61934');
    disk(x - 1, y - 1, 4, has('olive') ? '#bed44d' : has('berry') ? '#c35a83' : '#f43844');
    rect(x - 3, y - 3, 3, 2, white);
    if (has('olive')) disk(x + 2, y, 2, '#d44422');
  }
  if (has('chili'))
    for (let i = 0; i < 18; i++)
      rect(
        rim - 8 + i,
        top - 6 + Math.floor((i * i) / 36),
        2,
        6 - Math.floor(i / 4),
        i < 4 ? '#42782f' : '#e5432f',
      );
}

const sprites = new Map<string, string>();
export function sprite(drink: Cocktail) {
  const cached = sprites.get(drink.id);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  paintDrink(canvas.getContext('2d')!, drink);
  const url = canvas.toDataURL();
  sprites.set(drink.id, url);
  return url;
}
