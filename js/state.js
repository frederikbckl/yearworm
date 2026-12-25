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
let cfg = { packs: ['world', 'de'], from: 1955, goal: 7, mode: 'preview', cid: '', ...store.get('cfg') };
const COLORS = [
  ['#ff6b4a', 'Coral'],
  ['#ffc421', 'Yellow'],
  ['#3ccb6c', 'Green'],
  ['#36b3ff', 'Sky'],
  ['#9b6bff', 'Purple'],
  ['#ff6fb5', 'Pink'],
  ['#a6db2c', 'Lime'],
  ['#1fc8b4', 'Turquoise'],
  ['#c08045', 'Brown'],
  ['#4a6cff', 'Blue'],
];
// A player is { n: name, c: color, e: eyes, x: extra }. Saves from before the worms had one face number, f.
const looks = (i) => ({ e: i % Worms.EYES.length, x: (i * 2 + 1) % Worms.EXTRAS.length });
const dress = (l) =>
  l.map(({ f, ...p }, i) => ({
    c: i,
    ...looks(i),
    ...(f === undefined ? {} : { e: [0, 0, 0, 2, 3, 1][f] }),
    ...p,
  }));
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
  spin = false;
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
