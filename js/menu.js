/* ---------- the menu: one scene with the players, and panels that slide up ---------- */
let screen = 'setup';
let panel = null; // which panel is open
const sheet = $('#sheet');

// Replaces the inside of an element and keeps the keyboard focus on the same button
function swap(el, html) {
  const a = el.contains(document.activeElement) && document.activeElement;
  const d = a && Object.entries(a.dataset)[0];
  el.innerHTML = html;
  if (d) el.querySelector(`[data-${d[0]}="${d[1]}"]`)?.focus({ preventScroll: true });
}
function scene(name) {
  for (const s of ['menu', 'turn', 'win']) document.body.classList.toggle(s, s === name);
}

function renderMenu() {
  if (!$('.crowd')) {
    scene('menu');
    document.body.style.removeProperty('--p');
    app.innerHTML = `<div class="sun" aria-hidden="true"><i></i></div>
      <header>
        <h1>Yearworm</h1>
        <p>Hear a song. Put it in the right place in time. Grow the longest worm.</p>
      </header>
      <form id="add">
        <label for="name">Who’s playing?</label>
        <div>
          <input id="name" maxlength="16" autocomplete="off" enterkeyhint="done">
          <button aria-label="Add player">+</button>
        </div>
      </form>
      <div class="crowd"></div>
      <section class="ground">
        <p class="plan"></p>
        <div class="start"></div>
        <p class="msg" role="alert"></p>
      </section>`;
    if (matchMedia('(hover:hover)').matches) $('#name').focus({ preventScroll: true });
  }
  paintCrowd();
  paintPlan();
  swap(
    $('.start'),
    `<button class="go hot" data-act="start">Start</button>
     ${G && G.phase !== 'win' ? '<button class="quiet" data-act="resume">Resume last game</button>' : ''}
     <button class="quiet" data-panel="rules">How to play</button>`,
  );
  $('.ground .msg').textContent = err;
}

// Keeps worms that did not change, so only new ones pop out of the ground
function paintCrowd() {
  const P = cfg.players,
    crowd = $('.crowd'),
    old = crowd.children.length,
    field = $('#name');
  P.forEach((p, i) => {
    const sig = JSON.stringify([p.n, p.c, p.e, p.x]),
      now = crowd.children[i];
    if (now?.sig === sig) return;
    const b = document.createElement('button');
    b.className = 'popper';
    b.sig = sig;
    b.dataset.look = i;
    b.style.setProperty('--p', COLORS[p.c][0]);
    b.setAttribute('aria-label', `${p.n}, change look`);
    b.innerHTML = `<svg viewBox="0 0 200 350" aria-hidden="true"></svg><span>${esc(p.n)}</span>`;
    now ? now.replaceWith(b) : crowd.append(b);
    new Worms.Popper(b.firstChild, p, i >= old);
  });
  while (crowd.children.length > P.length) crowd.lastChild.remove();
  crowd.style.setProperty('--n', Math.max(4, P.length));
  crowd.classList.toggle('empty', !P.length);
  field.value = draft;
  field.disabled = P.length > 9;
  field.placeholder = P.length > 9 ? 'All 10 are in' : P.length ? 'Next name' : 'Type a name';
}

function packNames() {
  const l = PACKS.filter((p) => cfg.packs.includes(p[0])).map((p) => p[1]);
  if (!l.length) return 'no songs yet';
  if (l.length > 3) return `${l.length} song packs`;
  return l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0];
}
function paintPlan() {
  const b = (key, text) => `<button data-panel="${key}">${esc(text)}</button>`;
  swap(
    $('.plan'),
    `Playing ${b('packs', packNames())} ${b('from', `from ${cfg.from} on`)}, first to ${b('goal', cfg.goal + ' songs')}, with ${b('mode', cfg.mode === 'preview' ? '30-second previews' : 'full songs on Spotify')}.`,
  );
}

/* ----- panels ----- */
const YEARS = [1955, 1970, 1980, 1990, 2000];
const GOALS = [
  [5, 'Quick'],
  [7, 'Classic'],
  [10, 'Long night'],
];
const PANELS = {
  packs: () => [
    'Pick your records',
    `<p class="count"></p>
     <div class="crate">${PACKS.map(
       ([k, name, years]) => `<button class="record" data-pack="${k}">
         <span class="vinyl"></span><span class="sleeve s-${k}"></span>
         <b>${esc(name)}</b><small>${SONGS.filter((s) => s.p === k).length} songs, ${years}</small>
       </button>`,
     ).join('')}</div>
     <p class="fine">The year is always when this artist first released the song. The game plays that original recording and leaves out remixes, live and new versions.</p>`,
  ],
  from: () => [
    'How far back?',
    `<output class="bigyear"></output>
     <input id="from" type="range" min="0" max="${YEARS.length - 1}" value="${YEARS.indexOf(cfg.from)}" aria-label="Oldest year">
     <p class="count"></p>`,
  ],
  goal: () => {
    const p = cfg.players[0] || { c: 2, e: 0, x: 0 };
    return [
      'How long is a winning worm?',
      `<div class="goals">${GOALS.map(
        ([n, name]) => `<button data-goal="${n}" ${tint(p)}>
          <span class="mini">${'<i></i>'.repeat(n)}${Worms.portrait(p)}</span><b>${n} songs</b> ${name}
        </button>`,
      ).join('')}</div>`,
    ];
  },
  mode: () => [
    'Where does the music come from?',
    `<p class="msg" role="alert">${esc(err)}</p>
     <div class="modes">
       <button data-mode="preview"><b>30-second previews</b>No login. Works right away.</button>
       <button data-mode="spotify"><b>Full songs on Spotify</b>Needs Premium and a one-time setup.</button>
     </div>
     ${cfg.mode === 'spotify' ? spotifySetup() : ''}`,
  ],
  rules: () => [
    'How to play',
    `<ol class="rules">
       <li><b>Listen.</b> A mystery song plays. Drag the record to where its year belongs in your worm.</li>
       <li><b>Reveal.</b> Right: your worm swallows the song and grows. Wrong: the song drops off.</li>
       <li><b>Veto.</b> You think the player got it wrong? Before the reveal, tap your worm’s face and put your marker in the right spot. It costs 1 worm token. If they are wrong and you are right, you steal the song.</li>
       <li><b>Worm tokens.</b> Everyone starts with 2 and can hold 5. Name title and artist to earn one. Pay 1 to skip a song or to veto, 2 to see the decade.</li>
     </ol>
     <p>The first worm with ${cfg.goal} songs wins.</p>`,
  ],
  look: () => {
    const p = cfg.players[edit],
      heads = (list, key) =>
        list
          .map(
            ([name], i) =>
              `<button data-${key}="${i}" aria-label="${name}" aria-pressed="${p[key[0]] === i}">${Worms.portrait({ ...p, [key[0]]: i })}</button>`,
          )
          .join('');
    return [
      esc(p.n),
      `<div class="look" ${tint(p)}>
         <div class="mirror">${Worms.portrait(p, 'open')}</div>
         <div>
           <div class="blobs">${COLORS.map(([c, name], i) => `<button data-color="${i}" style="--p:${c}" aria-label="${name}" aria-pressed="${p.c === i}"></button>`).join('')}</div>
           <div class="heads">${heads(Worms.EYES, 'eyes')}</div>
           <div class="heads">${heads(Worms.EXTRAS, 'xtra')}</div>
           <button class="quiet" data-del="${edit}">Remove ${esc(p.n)}</button>
         </div>
       </div>`,
    ];
  },
};

function spotifySetup() {
  if (!hosted())
    return `<p>Spotify login only works when this page runs on a local address. In Terminal, in the folder with this file, run:</p>
      <p><code>python3 -m http.server 8888 --bind 127.0.0.1</code></p>
      <p>Then open <code>http://127.0.0.1:8888/</code></p>`;
  const loggedIn = store.get('tok')?.cid === cfg.cid;
  return `<div class="spotify">
      <p>1. Create an app at <b>developer.spotify.com/dashboard</b> and add this redirect URI:<br><code>${esc(redirect())}</code></p>
      <label for="cid">2. Paste its Client ID</label>
      <input id="cid" value="${esc(cfg.cid)}" autocomplete="off">
      <p><button class="go" data-act="login">${loggedIn ? 'Log in again' : 'Log in to Spotify'}</button> ${loggedIn ? '<b>Logged in</b>' : ''}</p>
    </div>`;
}

function openPanel(key) {
  panel = key;
  const [title, html] = PANELS[key]();
  const top = sheet.scrollTop;
  swap(
    sheet,
    `<div class="in"><header><h2>${title}</h2><button class="go" data-act="done">Done</button></header>${html}</div>`,
  );
  paintPanel();
  if (sheet.open) sheet.scrollTop = top;
  else sheet.showModal();
}
// Shows the current choices without rebuilding the panel, so its animations can run
function paintPanel() {
  const on = (key, f) =>
    sheet.querySelectorAll(`[data-${key}]`).forEach((b) => b.setAttribute('aria-pressed', f(b.dataset[key])));
  on('pack', (k) => cfg.packs.includes(k));
  on('goal', (n) => +n === cfg.goal);
  on('mode', (m) => m === cfg.mode);
  const n = sheet.querySelector('.count'),
    y = sheet.querySelector('.bigyear');
  if (n) n.textContent = `${pool().length} songs in the mix`;
  if (y) y.textContent = cfg.from;
}
sheet.addEventListener('close', () => {
  panel = null;
  err = '';
  render();
});
