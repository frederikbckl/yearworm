/* ---------- a turn and the winner screen ---------- */
let view = null; // the worms on screen, kept across renders so they never jump: { g, turn, worm, thief, act }

const coin =
  '<svg class="coin" viewBox="0 0 30 20" aria-hidden="true"><path d="M4 13q5.500-10 11 0t11-3"/></svg>';
const patch = (id) => {
  const s = SONGS[id];
  // Drop the bracketed part of a title so the rest can be large
  const title = s.t.replace(/\(.*?\)/g, ' ').trim() || s.t;
  return `<div><b>${s.y}</b><span class="t" lang="${s.p === 'de' ? 'de' : 'en'}">${esc(title)}</span><span class="a">${esc(s.a)}</span></div>`;
};
const movable = () => G.phase === 'listen' && G.vp === null && !G.vetos.length;
const disc = (grab) => `<div class="disc ${grab ? 'grab' : ''}"><i></i><b>?</b></div>`;
const marker = (i, grab) =>
  `<div class="marker ${grab ? 'grab' : ''}" ${tint(G.players[i])}>${Worms.portrait(G.players[i])}</div>`;

/* ----- the race at the top ----- */
function lane(p, i) {
  const n = p.cards.length;
  return `<div class="lane ${i === G.turn ? 'now' : ''}" style="--p:${COLORS[p.c][0]};--k:${Math.min(1, n / G.goal)}">
      <b>${esc(p.n)}</b>
      <span class="score">${n} of ${G.goal} <span class="coins" role="img" aria-label="${p.w} worm token${p.w === 1 ? '' : 's'}">${coin.repeat(p.w)}</span></span>
      <div class="rail" aria-hidden="true"><i></i>${Worms.portrait(p)}</div>
    </div>`;
}
function race() {
  const players = spin ? JSON.parse(G.before) : G.players; // no spoiler while the year spins
  return `<div class="race ${players.length > 4 ? 'many' : ''}">${players.map(lane).join('')}</div>`;
}

/* ----- the stage in the middle ----- */
function advice() {
  if (busy) return busy;
  if (err) return '';
  if (G.vp !== null) return 'Drag your marker to the right spot, or tap a +.';
  if (G.slot === null)
    return 'Say title and artist if you know them. Then drag the record onto your worm, or tap a +.';
  if (G.vetos.length) return 'Anyone else? Each spot can be taken once.';
  return 'Changed your mind? Drag the record or tap another +.';
}
function rival(q, i) {
  if (i === G.turn) return '';
  const placed = G.vetos.some((v) => v.i === i),
    full = G.vetos.length >= cur().cards.length, // every other spot is taken
    off = q.w < 1 || (full && !placed);
  return `<button data-veto="${i}" ${tint(q)} aria-pressed="${G.vp === i || placed}" ${off ? 'disabled' : ''}>
      ${Worms.portrait(q)}<span>${esc(q.n)}</span>
    </button>`;
}
const rivals = () =>
  `<div class="rivals">
      <p><b>Is ${esc(cur().n)} wrong?</b> Tap your worm to veto and steal the song. Costs 1 ${coin}</p>
      <div>${G.players.map(rival).join('')}</div>
    </div>`;

function listenStage() {
  const p = cur(),
    message = err ? `<p class="msg" role="alert">${esc(err)}</p>` : `<p class="hint">${advice()}</p>`,
    play = track ? '<button class="go" id="play" data-act="play"></button>' : '';
  if (G.vp !== null)
    return `<div class="tray">${marker(G.vp, true)}</div>
      <div class="talk">
        <h2>${esc(G.players[G.vp].n)}, where does it belong?</h2>
        ${message}
        <div class="acts">${play}<button class="quiet" data-veto="${G.vp}">Never mind, no veto</button></div>
      </div>`;
  const placed = G.slot !== null,
    off = (cost) => (p.w < cost || busy ? 'disabled' : '');
  return `${placed ? '' : `<div class="tray">${disc(!busy)}</div>`}
    <div class="talk">
      <h2>${esc(p.n)}, when was this?</h2>
      ${message}
      <div class="acts">
        ${placed ? '<button class="go hot" data-act="reveal">Reveal the year</button>' : ''}
        ${play}
        ${track ? '<button class="quiet" data-act="restart">From the start</button>' : ''}
        ${err ? '<button class="go" data-act="retry">Try again</button>' : ''}
        <button class="quiet" data-act="skip" ${off(1)}>Skip song ${coin}</button>
        <button class="quiet" data-act="hint" ${G.hint ? 'disabled' : off(2)}>${G.hint ? `It is from the ${Math.floor(SONGS[G.song].y / 10) * 10}s` : `Show decade ${coin}${coin}`}</button>
        <button class="quiet" data-act="setup">Menu</button>
      </div>
    </div>
    ${placed ? rivals() : ''}`;
}

const DECADES = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020];
const spinStage = () =>
  `<div class="reelbox" aria-hidden="true"><div class="reel">${[...DECADES, ...DECADES, ...DECADES, SONGS[G.song].y].map((y) => `<div>${y}</div>`).join('')}</div></div>
   <div class="talk"><h2>And the year is…</h2></div>`;

function revealStage() {
  const s = SONGS[G.song],
    p = cur(),
    played = track
      ? `<small>Played: ${esc(track.title)}${track.album ? `, from ${esc(track.album)}` : ''}</small>`
      : '';
  let verdict = 'Wrong spot. The song drops off.';
  if (G.ok) verdict = 'Right! The worm grows.';
  else if (G.thief != null) verdict = `${esc(G.players[G.thief].n)} steals the song!`;
  const then =
    winner() >= 0 ? 'And the winner is…' : `${esc(G.players[(G.turn + 1) % G.players.length].n)}’s turn`;
  return `<div class="reelbox">${s.y}</div>
    <div class="talk">
      <h2>${esc(s.t)}</h2>
      <p class="by">${esc(s.a)}${played}</p>
      <p class="verdict">${verdict}</p>
      <div class="acts">
        <button class="go hot" data-act="next">${then}</button>
        ${track ? '<button class="go" id="play" data-act="play"></button>' : ''}
        <button class="quiet check" data-act="named" aria-pressed="${G.named}">${esc(p.n)} named title and artist (+1 ${coin})</button>
        <button class="quiet" data-act="redo">Wrong version played? Undo this turn</button>
        <button class="quiet" data-act="setup">Menu</button>
      </div>
    </div>`;
}

/* ----- the worms below ----- */
function moods() {
  if (!view || !G || view.act) return;
  if (G.phase === 'listen') view.worm.setMood(playing ? 'groove' : 'smile');
  else if (G.phase === 'reveal') view.worm.setMood(spin ? 'worry' : G.ok ? 'open' : 'sad');
}
function paintWorms() {
  if (view.act) return; // an animation is moving them
  const p = cur(),
    { worm } = view,
    placing = G.phase === 'listen' || spin;
  const tokens = G.vetos.map((v) => ({ slot: v.slot, html: marker(v.i) }));
  if (G.slot !== null) tokens.push({ slot: G.slot, html: disc(movable()) });
  const cards = p.cards.filter((id) => !spin || id !== G.song); // the outcome stays hidden while the year spins
  worm.show(cards, placing ? tokens : [], G.phase === 'listen' && (G.vp !== null || !G.vetos.length));
  worm.good = placing ? null : G.song;
  if (!placing && G.thief != null) thiefWorm().show(G.players[G.thief].cards);
  else if (view.thief) dropThief();
  if (view.thief) view.thief.good = G.song;
  moods();
}
function thiefWorm() {
  if (view.thief) return view.thief;
  const host = document.createElement('div');
  host.className = 'long-worm';
  host.style.setProperty('--p', COLORS[G.players[G.thief].c][0]);
  $('#worms').append(host);
  view.worm.share = 0.27;
  view.thief = new Worms.Long(host, G.players[G.thief], { patch, share: 0.27 });
  view.thief.setMood('open');
  return view.thief;
}
function dropThief() {
  view.thief.host.remove();
  view.thief = null;
  view.worm.share = 0.5;
}

function renderTurn() {
  const p = cur(),
    fresh = !view || view.g !== G || view.turn !== G.turn || !view.worm.host.isConnected;
  if (fresh) {
    const from = view?.g === G ? view.turn : null;
    scene('turn');
    document.body.style.setProperty('--p', COLORS[p.c][0]);
    app.innerHTML =
      '<div id="race"></div><section class="stage"></section><div id="worms"><div class="long-worm"></div></div>';
    view = {
      g: G,
      turn: G.turn,
      thief: null,
      act: null,
      worm: new Worms.Long($('.long-worm'), p, { patch }),
    };
    scrollTo(0, 0);
    if (from !== G.turn) turnCard(p);
  }
  if (G.phase !== 'reveal') view.act = null;
  swap($('#race'), race());
  const stage = $('.stage');
  stage.classList.toggle('year', G.phase === 'reveal');
  if (!spin || !$('.reel'))
    swap(stage, G.phase === 'listen' ? listenStage() : spin ? spinStage() : revealStage());
  paintWorms();
  paintPlay();
}

/* ----- the end ----- */
function renderWin() {
  const p = { ...cur(), x: Worms.CROWN },
    year = (i) => SONGS[p.cards.at(i)].y;
  scene('win');
  document.body.style.setProperty('--p', COLORS[p.c][0]);
  view = null;
  app.innerHTML = `${confetti()}
    <header>
      <h1>${esc(p.n)} wins!</h1>
      <p>${p.cards.length} songs, ${year(0)} to ${year(-1)}.</p>
      <button class="go hot" data-act="setup">Play again</button>
    </header>
    <div class="parade" aria-hidden="true"><div class="crawl"><div class="long-worm"></div></div></div>
    <div class="long-worm still"></div>`;
  scrollTo(0, 0);
  const worm = (host, opt) => {
    const w = new Worms.Long(host, p, { patch, ...opt });
    w.show(p.cards);
    w.setMood('open');
  };
  if (!calm()) worm($('.crawl .long-worm'), { line: true });
  worm($('.still'), { share: 0.4 });
}

function render() {
  if (screen === 'setup' || !G) renderMenu();
  else if (G.phase === 'win') renderWin();
  else renderTurn();
}
