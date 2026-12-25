/* ---------- screens: they only turn the state into HTML ---------- */
let screen = 'setup';

/* ----- the worm ----- */
const head = (i) => `<span class="head" data-k="h${i}">${face(G.players[i])}</span>`;

// In the worm, drop the bracketed part of a title so the rest can be large
const shortTitle = (t) => t.replace(/\(.*?\)/g, ' ').trim() || t;

function seg(id, c = '') {
  const s = SONGS[id];
  return `<div class="seg ${c}" data-k="s${id}" style="--c:${color(s.y)}">
      <b>${s.y}</b>
      <span class="t" lang="${s.p === 'de' ? 'de' : 'en'}">${esc(shortTitle(s.t))}</span>
      <span>${esc(s.a)}</span>
    </div>`;
}

const gap = (i, c = '') =>
  `<button class="gap ${c}" data-slot="${i}" aria-label="Place at position ${i + 1}">+</button>`;

const movable = () => G.phase === 'listen' && G.vp === null && !G.vetos.length;

function mystery() {
  const turned = (performance.now() % 2400) | 0; // keeps the record turning smoothly across renders
  return `<div class="seg q ${movable() ? 'grab' : ''}" data-k="q" ${tint(cur())}>
      <div class="disc" style="animation-delay:-${turned}ms"><b>?</b></div>
    </div>`;
}

const vetoSeg = (p, c = '') =>
  `<div class="seg v ${c}" ${tint(p)}><b>?</b><span class="t">${esc(p.n)}</span></div>`;

// What is waiting to be dragged into the worm
function tray() {
  if (G.vp !== null) return vetoSeg(G.players[G.vp], 'grab');
  return G.slot === null ? mystery() : '';
}

function worm(who = G.turn) {
  const p = G.players[who];
  const wrap = (inner) => `<div class="worm" ${tint(p)}>${inner}${head(who)}</div>`;
  if (G.phase === 'win') return wrap(p.cards.map((id) => seg(id)).join(''));
  if (G.phase === 'reveal' && !spin)
    return wrap(p.cards.map((id) => seg(id, id === G.song ? 'good' : '')).join(''));

  const cards = p.cards.filter((id) => !spin || id !== G.song); // the outcome stays hidden while the year spins
  let h = '';
  for (let i = 0; i <= cards.length; i++) {
    const veto = G.vetos.find((v) => v.slot === i);
    if (G.slot === i) h += (movable() ? gap(i, 'under') : '') + mystery();
    else if (veto) h += vetoSeg(G.players[veto.i]);
    else if (!spin && (G.vp !== null || !G.vetos.length)) h += gap(i);
    if (i < cards.length) h += seg(cards[i]);
  }
  return wrap(h);
}

/* ----- scoreboard and messages ----- */
function lane(p, i) {
  const n = p.cards.length;
  return `<div class="lane ${i === G.turn ? 'now' : ''}" ${tint(p)}>
      <b>${esc(p.n)}</b>
      <div class="track" aria-hidden="true">
        ${'<i></i>'.repeat(n)}<span data-k="l${i}">${face(p)}</span>${'<i class="o"></i>'.repeat(Math.max(0, G.goal - n))}🏁
      </div>
      <span>${n}/${G.goal} songs, ${p.w} worm${p.w === 1 ? '' : 's'}</span>
    </div>`;
}

function scores() {
  const players = spin ? JSON.parse(G.before) : G.players;
  return `<div class="score ${players.length > 6 ? 'many' : ''}">${players.map(lane).join('')}</div>`;
}

const msg = () => (err ? `<div class="msg" role="alert">${esc(err)}</div>` : '');

/* ----- setup ----- */
function options(key, list) {
  return list
    .map(([v, t]) => `<option value="${v}" ${String(cfg[key]) === String(v) ? 'selected' : ''}>${t}</option>`)
    .join('');
}

function picker() {
  const p = cfg.players[edit];
  if (!p) return cfg.players.length ? '<p class="dim">Tap a player to change color and face.</p>' : '';
  const colors = COLORS.map(
    ([c, name], i) =>
      `<button data-color="${i}" style="--p:${c}" aria-label="${name}" aria-pressed="${p.c === i}"></button>`,
  );
  const faces = FACES.map(
    ([name], i) =>
      `<button data-face="${i}" aria-label="${name}" aria-pressed="${p.f === i}">${face({ c: p.c, f: i })}</button>`,
  );
  return `<div class="pick">
      <b>${esc(p.n)}: color and face</b>
      <div class="row" style="margin:8px 0">${colors.join('')}</div>
      <div class="row">${faces.join('')}</div>
    </div>`;
}

const chip = (p, i) =>
  `<div class="chip" ${tint(p)}>
      <button data-edit="${i}" aria-expanded="${edit === i}" aria-label="${esc(p.n)}, change color and face">${face(p)}${esc(p.n)}</button>
      <button data-del="${i}" aria-label="Remove ${esc(p.n)}">×</button>
    </div>`;

function playersStep() {
  const field = `<div class="add">
      <input id="name" value="${esc(draft)}" placeholder="Type a name, press Enter" maxlength="16" autocomplete="off" enterkeyhint="done">
      <button>Add</button>
    </div>`;
  return `<form id="add">
      <label for="name">Players</label>
      ${cfg.players.length < 10 ? field : '<p class="dim">All 10 places are taken.</p>'}
    </form>
    <div class="chips">${cfg.players.map(chip).join('')}</div>
    ${picker()}`;
}

function pack([key, name, note]) {
  const on = cfg.packs.includes(key);
  const n = SONGS.filter((s) => s.p === key).length;
  return `<button data-pack="${key}" aria-pressed="${on}" class="${on ? 'on' : ''}">
      ${esc(name)}<small>${n} songs, ${note}</small>
    </button>`;
}

function songsStep() {
  const years = [1955, 1970, 1980, 1990, 2000].map((y) => [y, y]);
  const goals = [
    [5, '5 (quick)'],
    [7, '7'],
    [10, '10 (long)'],
  ];
  return `<label>Song packs: <span id="count"></span></label>
    <div class="packs">${PACKS.map(pack).join('')}</div>
    <p class="dim" style="margin-top:14px">The year is always when this artist first released the song. The game plays that original recording and leaves out remixes, live and new versions.</p>
    <div class="cols">
      <div><label for="from">Oldest year</label><select id="from" data-cfg="from">${options('from', years)}</select></div>
      <div><label for="goal">Songs to win</label><select id="goal" data-cfg="goal">${options('goal', goals)}</select></div>
    </div>`;
}

function spotifySetup() {
  if (!hosted())
    return `<p>Spotify login only works when this page runs on a local address. In Terminal, in the folder with this file, run:</p>
      <p><code>python3 -m http.server 8888 --bind 127.0.0.1</code></p>
      <p>Then open <code>http://127.0.0.1:8888/</code></p>`;
  const tok = store.get('tok');
  const loggedIn = tok && tok.cid === cfg.cid;
  return `<p class="dim">Needs Premium. Redirect URI for your Spotify app:<br><code>${esc(redirect())}</code></p>
    <label for="cid">Client ID</label>
    <input id="cid" data-cfg="cid" value="${esc(cfg.cid)}" autocomplete="off">
    <p></p>
    <button data-act="login">${loggedIn ? 'Log in again' : 'Log in to Spotify'}</button>
    ${loggedIn ? '<b style="color:var(--ok)">Logged in</b>' : ''}`;
}

function soundStep() {
  const mode = (key, name) =>
    `<button data-mode="${key}" class="${cfg.mode === key ? 'on' : ''}">${name}</button>`;
  return `<div class="cols">
      <div>
        <label style="margin-top:14px">Sound</label>
        <div class="row">${mode('preview', '30-second previews')}${mode('spotify', 'Spotify, full songs')}</div>
        ${cfg.mode === 'preview' ? '<p class="dim">No login needed.</p>' : spotifySetup()}
      </div>
      <div>
        <label>Worms</label>
        <p class="dim">Everyone starts with 2. Name title and artist to earn one. Pay 1 to skip a song, or 2 to see its decade. Or pay 1 to veto: pick another spot in the active player's worm. If they are wrong and you are right, you steal the song. One veto per spot.</p>
      </div>
    </div>`;
}

const STEPS = [
  ['Players', playersStep],
  ['Songs', songsStep],
  ['Sound', soundStep],
];

function setup() {
  const last = STEPS.length - 1;
  const tabs = STEPS.map(([name], i) => {
    const on = i === step;
    return `<button data-step="${i}" class="${on ? 'on' : ''}" ${on ? 'aria-current="step"' : ''}>${i + 1}. ${name}</button>`;
  });
  return `<h1>Yearworm</h1>
    <p>Hear a song, then place it in your timeline. The first player to grow a worm of ${cfg.goal} songs wins.</p>
    <div class="row steps">${tabs.join('')}</div>
    ${msg()}
    <div class="page">${STEPS[step][1]()}</div>
    <div class="row">
      ${step ? `<button data-step="${step - 1}">Back</button>` : ''}
      ${step < last ? `<button class="main play" data-step="${step + 1}">Next</button>` : '<button class="main play" data-act="start">Start game</button>'}
      ${G && G.phase !== 'win' ? '<button data-act="resume">Resume last game</button>' : ''}
    </div>`;
}

function count() {
  const e = $('#count');
  if (e) e.textContent = pool().length + ' selected';
}

/* ----- a turn ----- */
function advice() {
  if (busy) return busy;
  if (err) return '';
  if (G.slot === null)
    return 'Say title and artist if you know them, then drag the record into the worm or tap a +.';
  if (G.vp !== null)
    return `<b style="color:var(--sun)">${esc(G.players[G.vp].n)}, drag your ? or tap the + where it really belongs.</b>`;
  return G.vetos.length
    ? 'Anyone else? Each spot can be taken once.'
    : 'Others can veto now. Drag the record or tap another + to move it.';
}

function vetoButton(q, i) {
  if (i === G.turn) return '';
  const placed = G.vetos.some((v) => v.i === i);
  const full = G.vetos.length >= cur().cards.length; // every other spot is taken
  return `<button data-veto="${i}" class="${G.vp === i || placed ? 'on' : ''}" ${q.w < 1 || (full && !placed) ? 'disabled' : ''}>${esc(q.n)}</button>`;
}

const vetoRow = () =>
  `<div class="row" style="margin-top:12px">
      <button class="main play" data-act="reveal" ${G.vp !== null ? 'disabled' : ''}>Reveal</button>
      <span class="dim">Who vetoes? (1 worm)</span>
      ${G.players.map(vetoButton).join('')}
    </div>`;

function listenScreen() {
  const p = cur();
  const decade = G.hint
    ? `It is from the ${Math.floor(SONGS[G.song].y / 10) * 10}s`
    : 'Show decade (2 worms)';
  const playButtons = `<button class="main play" id="play" data-act="play"></button>
    <button data-act="restart">From the start</button>`;
  // No spaces inside .tray: it is hidden with :empty
  return `<div class="stage">
      <div class="tray">${tray()}</div>
      <div>
        <h2>${esc(p.n)}, where does it go?</h2>
        <p class="dim">${advice()}</p>
        <div class="row">
          ${track ? playButtons : ''}
          ${err ? '<button data-act="retry">Try again</button>' : ''}
          <button data-act="skip" ${p.w < 1 || busy ? 'disabled' : ''}>Skip song (1 worm)</button>
          <button data-act="hint" ${G.hint || p.w < 2 || busy ? 'disabled' : ''}>${decade}</button>
        </div>
        ${G.slot !== null ? vetoRow() : ''}
      </div>
    </div>
    ${worm()}`;
}

const DECADES = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];

function spinScreen() {
  const reel = [...DECADES, ...DECADES, ...DECADES, SONGS[G.song].y].map((y) => `<div>${y}</div>`);
  return `<div class="stage">
      <div class="reveal" aria-hidden="true"><div class="reel">${reel.join('')}</div></div>
      <h2>And the year is…</h2>
    </div>
    ${worm()}`;
}

function verdict() {
  if (G.ok) return 'Right! The worm grows.';
  return G.thief != null ? `${esc(G.players[G.thief].n)} steals the song!` : 'Wrong spot. The song is gone.';
}

function revealScreen() {
  const s = SONGS[G.song];
  const album = track?.album ? `, from ${esc(track.album)}` : '';
  const played = track ? `<br><small class="dim">Played: ${esc(track.title)}${album}</small>` : '';
  return `<div class="stage">
      <div class="reveal">${s.y}</div>
      <div>
        <h2>${esc(s.t)}</h2>
        <p>${esc(s.a)}${played}</p>
        <h2 style="color:var(--${G.ok ? 'ok' : 'hot'})">${verdict()}</h2>
      </div>
    </div>
    <div class="row" style="margin-top:14px">
      <button data-act="named" class="${G.named ? 'on' : ''}">${esc(cur().n)} named title and artist (+1 worm)</button>
      ${track ? '<button id="play" data-act="play"></button>' : ''}
      <button class="main play" data-act="next">${winner() >= 0 ? 'Finish' : 'Next player'}</button>
    </div>
    ${worm()}
    ${G.thief != null ? worm(G.thief) : ''}
    <button data-act="redo"><small>Wrong version played? Undo and replay this turn</small></button>`;
}

/* ----- the end ----- */
function winScreen() {
  const p = cur();
  const year = (i) => SONGS[p.cards.at(i)].y;
  const crawler = worm().replace(/ data-k="\w*"/g, ''); // a copy, so it must not share the glide keys
  return `${finale()}
    <h1>${esc(p.n)} wins!</h1>
    <p>${p.cards.length} songs, ${year(0)} to ${year(-1)}.</p>
    <button class="main play" data-act="setup">Play again</button>
    <div class="parade" aria-hidden="true"><div class="crawl">${crawler}</div></div>
    ${worm()}`;
}

function turnScreen() {
  if (G.phase === 'listen') return listenScreen();
  return spin ? spinScreen() : revealScreen();
}

function paint() {
  if (screen === 'setup' || !G) {
    app.innerHTML = setup();
    count();
    return;
  }
  const back =
    '<p style="margin-top:40px"><button data-act="setup"><small>Back to setup</small></button></p>';
  app.innerHTML = G.phase === 'win' ? winScreen() : scores() + msg() + turnScreen() + back;
  paintPlay();
}
