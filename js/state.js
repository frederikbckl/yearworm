/* ---------- helpers, saved data and player looks ---------- */
const $ = (s) => document.querySelector(s),
  app = $('#app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const store = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem('yw_' + k));
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('yw_' + k, JSON.stringify(v));
    } catch (e) {}
  },
};
const color = (y) =>
  ({
    195: '#e8b9a0',
    196: '#f4a261',
    197: '#e9c46a',
    198: '#f28ab2',
    199: '#7fd1c7',
    200: '#8ecae6',
    201: '#b9e07a',
    202: '#c9b1ff',
  })[Math.floor(y / 10)] || '#ddd';
let cfg = { packs: ['world', 'de'], from: 1955, goal: 7, mode: 'preview', cid: '', ...store.get('cfg') };
const COLORS = [
  ['#ff7a59', 'Coral'],
  ['#ffc94d', 'Yellow'],
  ['#8fe08a', 'Green'],
  ['#6ec6ff', 'Sky'],
  ['#b794ff', 'Purple'],
  ['#ff8fc7', 'Pink'],
  ['#f6efdc', 'Cream'],
  ['#3fd6c0', 'Turquoise'],
  ['#d19a6a', 'Brown'],
  ['#6f93ff', 'Blue'],
];
const dress = (l) => l.map((p, i) => ({ c: i, f: i % FACES.length, ...p }));
const eye = (x) => `<circle cx="${x}" cy="37" r="5"/>`,
  line = (d) => `<path d="${d}" stroke="#12302f" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const FACES = [
  ['Happy', eye(30) + eye(51), line('M29 52q12 10 23 0')],
  ['Cool', '<path d="M15 31h51v5q0 11-11 11t-13-10h-3q-2 10-13 10T15 36z"/>', line('M33 56q10 3 17-4')],
  ['Wink', eye(30) + line('M45 38q6-6 12 0'), line('M29 51q12 12 23 0')],
  [
    'One eye',
    '<circle cx="40" cy="35" r="13" fill="#fff"/><circle cx="42" cy="36" r="6"/>',
    line('M31 58q9 6 18 0'),
  ],
  [
    'Toothy',
    eye(29) + eye(52),
    '<path d="M25 48h31q-2 17-15.500 17T25 48z"/><path d="M33 48h7v6h-7zM42 48h7v6h-7z" fill="#fff"/>',
  ],
  ['Sleepy', line('M23 37q6 6 12 0') + line('M46 37q6 6 12 0'), '<circle cx="41" cy="55" r="5"/>'],
];
const face = (p) =>
  `<svg viewBox="0 0 80 80" aria-hidden="true" fill="#12302f"><path d="M28 14Q24 2 14 4M50 14Q56 2 66 5" stroke="${COLORS[p.c][0]}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="40" cy="43" r="33" fill="${COLORS[p.c][0]}"/>${FACES[p.f][1]}<g class="mouth">${FACES[p.f][2]}</g><ellipse class="gulp" cx="41" cy="56" rx="14" ry="15"/></svg>`;
const tint = (p) => `style="--p:${COLORS[p.c][0]}"`;
cfg.players = dress(
  cfg.players ||
    (cfg.names || [])
      .filter((n) => n.trim())
      .slice(0, 10)
      .map((n) => ({ n: n.trim() })),
);
delete cfg.names;
let draft = '',
  edit = null,
  spin = false,
  step = 0;
let G = store.get('game3'),
  err = '',
  busy = '',
  track = null,
  playing = false,
  job = 0,
  ahead = null;
if (G) {
  G.players = dress(G.players);
  if (G.before) G.before = JSON.stringify(dress(JSON.parse(G.before)));
}
