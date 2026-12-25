/* ---------- game ---------- */
const save = () => store.set('game3', G);
const sid = (s) => flat(s.a) + flat(s.t);
function deck() {
  const held = new Set((G ? G.players : []).flatMap((p) => p.cards)),
    seen = new Set(store.get('seen') || []),
    dead = new Set(store.get('dead_' + cfg.mode) || []),
    all = pool().filter((s) => !held.has(s.id) && !dead.has(sid(s))),
    ids = (f) => shuffle(all.filter(f).map((s) => s.id));
  return [...ids((s) => seen.has(sid(s))), ...ids((s) => !seen.has(sid(s)))];
}
function draw() {
  if (!G.deck.length) {
    store.set('seen', []);
    G.deck = deck();
  }
  if (!G.deck.length) throw Error('No songs left. Add a pack in the setup.');
  return G.deck.pop();
}
const note = (k, v) => store.set(k, [...new Set([...(store.get(k) || []), v])]);
function shuffle(a) {
  for (let i = a.length; i-- > 1;) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const pool = () => SONGS.filter((s) => s.y >= cfg.from && cfg.packs.includes(s.p));
const find = (s) => (G.mode === 'spotify' ? findSpotify : findPreview)(s);
async function findNext() {
  const g = G;
  for (let i = 0; i < 10; i++) {
    const id = draw(),
      f = await find(SONGS[id]);
    if (G !== g) throw Error('stopped');
    if (f) return { id, f };
    note('dead_' + g.mode, sid(SONGS[id]));
  }
  throw Error('No original recording found for ten songs in a row.');
}
function preload() {
  const g = G,
    a = findNext();
  a.catch(() => {
    if (ahead === a) ahead = null;
  });
  ahead = a;
}
async function loadSong() {
  const my = ++job;
  stop();
  track = null;
  err = '';
  busy = 'Finding a song…';
  render();
  try {
    if (G.mode === 'spotify') await connect();
    let f = G.song === null ? null : await find(SONGS[G.song]);
    if (my !== job) return;
    if (!f) {
      const a = ahead || findNext();
      ahead = null;
      const n = await a;
      if (my !== job) return;
      G.song = n.id;
      f = n.f;
    }
    track = f;
    note('seen', sid(SONGS[G.song]));
    if (f.src) {
      audio.src = f.src;
      audio.load();
    }
  } catch (e) {
    if (my !== job) return;
    err = e.message;
  }
  busy = '';
  save();
  render();
  if (track && !ahead) preload();
}
function newTurn() {
  G.song = null;
  G.phase = 'listen';
  G.slot = null;
  G.vetos = [];
  G.vp = null;
  G.thief = null;
  G.hint = false;
  G.named = false;
  save();
  loadSong();
}
const need = (n) => n * (cfg.goal - 1) + 10;
function addPlayer() {
  const n = draft.trim(),
    P = cfg.players;
  if (!n || P.length > 9) return;
  const free = (l, k) => l.findIndex((_, i) => !P.some((p) => p[k] === i));
  P.push({ n, c: free(COLORS, 'c'), f: Math.max(0, free(FACES, 'f')) });
  draft = '';
  edit = P.length - 1;
  err = '';
  store.set('cfg', cfg);
  sfx('pop');
}
// Says what is missing before setup step n can open, and shows the step that fixes it
function ready(n) {
  addPlayer();
  const k = cfg.players.length,
    bad = (s, t) => {
      step = s;
      err = t;
      render();
      return false;
    };
  err = '';
  if (n > 0 && k < 2) return bad(0, 'Add at least two players.');
  if (n > 1 && pool().length < need(k))
    return bad(
      1,
      `${k} players need at least ${need(k)} songs, and you have ${pool().length}. Add a pack or lower the songs to win.`,
    );
  return true;
}
function start() {
  if (!ready(3)) return;
  screen = 'game';
  ahead = null;
  G = null;
  const d = deck();
  G = {
    mode: cfg.mode,
    goal: +cfg.goal,
    turn: 0,
    players: cfg.players.map((p) => ({ ...p, w: 2, cards: [d.shift()] })),
    deck: d,
  };
  newTurn();
}
const cur = () => G.players[G.turn];
const fits = (slot, y) => {
  const c = cur().cards,
    L = c[slot - 1],
    R = c[slot];
  return (L === undefined || SONGS[L].y <= y) && (R === undefined || SONGS[R].y >= y);
};
function reveal() {
  G.before = JSON.stringify(G.players);
  const p = cur(),
    y = SONGS[G.song].y;
  G.ok = fits(G.slot, y);
  G.vp = null;
  G.vetos.forEach((v) => G.players[v.i].w--);
  if (G.ok) p.cards.splice(G.slot, 0, G.song);
  else {
    const v = G.vetos.find((v) => fits(v.slot, y));
    if (v) {
      G.thief = v.i;
      const c = G.players[v.i].cards;
      let k = c.findIndex((i) => SONGS[i].y > y);
      c.splice(k < 0 ? c.length : k, 0, G.song);
    }
  }
  G.phase = 'reveal';
  spin = !calm();
  save();
  render();
  showYear();
}
const winner = () => G.players.findIndex((p) => p.cards.length >= G.goal);
function next() {
  if (winner() >= 0) {
    G.turn = winner();
    G.phase = 'win';
    stop();
    save();
    sfx('win');
    return render();
  }
  G.turn = (G.turn + 1) % G.players.length;
  newTurn();
}
