/* Prototype: the new menu and turns without vetoes, skips, Spotify or saving. Nothing here touches the live game. */
{
  const PAINT = [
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
  const sheet = $('#sheet');
  const P = []; // players: name, color, eyes, extra, cards
  const set = { packs: ['world', 'de'], from: 1955, goal: 7, mode: 'preview' };
  let turn = 0,
    worm = null,
    song = null,
    ready = null,
    slot = null,
    job = 0;
  const music = new Audio();
  const wait = (ms) => new Promise((r) => setTimeout(r, Worms.still() ? Math.min(ms, 300) : ms));
  const paintColor = (p, c) => Object.assign(p, { c, color: PAINT[c][0] });

  /* ---------- menu ---------- */
  function menu() {
    job++;
    music.pause();
    document.body.className = 'menu';
    document.body.style.removeProperty('--p');
    app.innerHTML = `<div class="sun" aria-hidden="true"><i></i></div>
      <header><h1>Yearworm</h1><p>Hear a song. Put it in the right place in time. Grow the longest worm.</p></header>
      <form id="add"><label for="name">Who’s playing?</label><div><input id="name" maxlength="12" autocomplete="off" placeholder="Type a name" enterkeyhint="done"><button aria-label="Add player">+</button></div></form>
      <div class="crowd"></div>
      <section class="ground"><p class="plan"></p><button class="go">Start</button><p class="note" role="status"></p></section>`;
    P.forEach((p) => grow(p, false));
    plan();
    crowd();
    $('#add').onsubmit = (e) => {
      e.preventDefault();
      const n = $('#name').value.trim();
      if (!n || P.length > 9) return;
      const free = PAINT.findIndex((_, i) => !P.some((p) => p.c === i));
      const p = paintColor(
        { n, e: P.length % Worms.EYES.length, x: (P.length * 2 + 1) % Worms.EXTRAS.length },
        free,
      );
      P.push(p);
      $('#name').value = '';
      grow(p, true);
      crowd();
    };
    $('.go').onclick = () => (P.length < 2 ? note('Add at least two players.') : begin());
    $('#name').focus({ preventScroll: true });
  }
  const note = (t) => ($('.note').textContent = t);
  function grow(p, pop) {
    const b = document.createElement('button');
    b.className = 'popper';
    b.style.setProperty('--p', p.color);
    b.setAttribute('aria-label', `${p.n}, change look`);
    b.innerHTML = `<svg viewBox="0 0 200 350" aria-hidden="true"></svg><span>${esc(p.n)}</span>`;
    b.onclick = () => dress1(p);
    $('.crowd').append(b);
    new Worms.Popper(b.firstChild, p, pop);
  }
  function crowd() {
    const c = $('.crowd');
    c.style.setProperty('--n', Math.max(4, P.length));
    c.classList.toggle('empty', !P.length);
    $('#name').placeholder = P.length > 9 ? 'All 10 are in' : P.length ? 'Next name' : 'Type a name';
    $('#name').disabled = P.length > 9;
    $('.go').classList.toggle('dimmed', P.length < 2);
    note('');
  }
  const names = () => {
    const l = set.packs.map((k) => PACKS.find((p) => p[0] === k)[1]);
    if (!l.length) return 'no songs yet';
    if (l.length > 3) return `${l.length} song packs`;
    return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l.at(-1) : l[0];
  };
  function plan() {
    const b = (k, t) => `<button data-open="${k}">${esc(t)}</button>`;
    $('.plan').innerHTML =
      `Playing ${b('packs', names())} ${b('from', 'from ' + set.from + ' on')}, first to ${b('goal', set.goal + ' songs')}, with ${b('mode', set.mode === 'preview' ? '30-second previews' : 'full songs on Spotify')}.`;
    for (const e of $('.plan').querySelectorAll('button')) e.onclick = () => SHEETS[e.dataset.open]();
  }

  /* ---------- panels that slide up ---------- */
  function open(title, html, wire) {
    sheet.innerHTML = `<div class="in"><header><h2>${title}</h2><button class="done">Done</button></header>${html}</div>`;
    wire(sheet);
    sheet.querySelector('.done').onclick = () => sheet.close();
    if (!sheet.open) sheet.showModal();
  }
  sheet.onclick = (e) => e.target === sheet && sheet.close();
  const press = (l, f) => l.forEach((b) => b.setAttribute('aria-pressed', !!f(b)));
  const count = () => SONGS.filter((s) => s.y >= set.from && set.packs.includes(s.p)).length;
  const SHEETS = {
    packs() {
      open(
        'Pick your records',
        `<p class="sub"></p><div class="crate">${PACKS.map(([k, n, d]) => `<button class="record" data-k="${k}"><span class="vinyl"></span><span class="sleeve s-${k}"></span><b>${esc(n)}</b><small>${d}</small></button>`).join('')}</div>`,
        (s) => {
          const all = [...s.querySelectorAll('.record')];
          const show = () => {
            press(all, (b) => set.packs.includes(b.dataset.k));
            s.querySelector('.sub').textContent = count() + ' songs in the mix';
            plan();
          };
          all.forEach(
            (b) =>
              (b.onclick = () => {
                const k = b.dataset.k;
                set.packs = set.packs.includes(k) ? set.packs.filter((x) => x !== k) : [...set.packs, k];
                show();
              }),
          );
          show();
        },
      );
    },
    from() {
      const Y = [1955, 1970, 1980, 1990, 2000];
      open(
        'How far back?',
        `<output class="bigyear"></output><input type="range" min="0" max="4" step="1" value="${Y.indexOf(set.from)}" aria-label="Oldest year"><p class="sub"></p>`,
        (s) => {
          const r = s.querySelector('input');
          (r.oninput = () => {
            set.from = Y[r.value];
            s.querySelector('output').textContent = set.from;
            r.setAttribute('aria-valuetext', set.from);
            s.querySelector('.sub').textContent = count() + ' songs in the mix';
            plan();
          })();
        },
      );
    },
    goal() {
      const p = P[0] || paintColor({ e: 0, x: 0 }, 2);
      open(
        'How long is a winning worm?',
        `<div class="goals">${[
          [5, 'Quick'],
          [7, 'Classic'],
          [10, 'Long night'],
        ]
          .map(
            ([n, t]) =>
              `<button data-n="${n}" style="--p:${p.color}"><span class="mini">${'<i></i>'.repeat(n)}${Worms.portrait(p)}</span><b>${n} songs</b> ${t}</button>`,
          )
          .join('')}</div>`,
        (s) => {
          const all = [...s.querySelectorAll('[data-n]')];
          const show = () => (press(all, (b) => +b.dataset.n === set.goal), plan());
          all.forEach((b) => (b.onclick = () => ((set.goal = +b.dataset.n), show())));
          show();
        },
      );
    },
    mode() {
      open(
        'Where does the music come from?',
        `<div class="modes"><button data-m="preview"><b>30-second previews</b>No login. Works right away.</button><button data-m="spotify"><b>Full songs on Spotify</b>Needs Premium. This prototype still plays previews.</button></div>`,
        (s) => {
          const all = [...s.querySelectorAll('[data-m]')];
          const show = () => (press(all, (b) => b.dataset.m === set.mode), plan());
          all.forEach((b) => (b.onclick = () => ((set.mode = b.dataset.m), show())));
          show();
        },
      );
    },
  };
  function dress1(p) {
    const redo = () => {
      app.querySelector('.crowd').innerHTML = '';
      P.forEach((q) => grow(q, false));
      dress1(p);
    };
    const heads = (list, key) =>
      list
        .map(
          ([n], i) =>
            `<button data-${key}="${i}" aria-label="${n}" aria-pressed="${p[key] === i}">${Worms.portrait({ ...p, [key]: i })}</button>`,
        )
        .join('');
    open(
      esc(p.n),
      `<div class="look" style="--p:${p.color}"><div class="mirror">${Worms.portrait(p, 'open')}</div><div class="choices">
        <div class="blobs">${PAINT.map(([c, n], i) => `<button data-c="${i}" style="--p:${c}" aria-label="${n}" aria-pressed="${p.c === i}"></button>`).join('')}</div>
        <div class="heads">${heads(Worms.EYES, 'e')}</div><div class="heads">${heads(Worms.EXTRAS, 'x')}</div>
        <button class="bye">Remove ${esc(p.n)}</button></div></div>`,
      (s) => {
        s.querySelectorAll('[data-c]').forEach(
          (b) =>
            (b.onclick = () => {
              const other = P.find((q) => q.c === +b.dataset.c);
              if (other) paintColor(other, p.c); // a taken color is swapped
              paintColor(p, +b.dataset.c);
              redo();
            }),
        );
        for (const k of ['e', 'x'])
          s.querySelectorAll(`[data-${k}]`).forEach(
            (b) => (b.onclick = () => ((p[k] = +b.dataset[k]), redo())),
          );
        s.querySelector('.bye').onclick = () => {
          P.splice(P.indexOf(p), 1);
          sheet.close();
          $('.crowd').innerHTML = '';
          P.forEach((q) => grow(q, false));
          crowd();
        };
      },
    );
  }

  /* ---------- finding music ---------- */
  const held = new Set();
  const pickSong = () => {
    const all = SONGS.filter((s) => s.y >= set.from && set.packs.includes(s.p) && !held.has(s.id));
    const s = all[(Math.random() * all.length) | 0];
    if (s) held.add(s.id);
    return s;
  };
  async function nextSong() {
    for (let i = 0; i < 8; i++) {
      const s = pickSong();
      if (!s) break;
      const f = await findPreview(s);
      if (f) return { id: s.id, src: f.src };
    }
    throw Error('No song found. Add more records in the menu.');
  }

  /* ---------- a turn ---------- */
  function begin() {
    if (count() < P.length * set.goal + 10) return note('Too few songs. Add more records or a shorter worm.');
    held.clear();
    ready = null;
    turn = 0;
    for (const p of P)
      p.cards = Array.from({ length: 3 }, () => pickSong().id).sort((a, b) => SONGS[a].y - SONGS[b].y); // a head start, to show the worm
    flood(play);
  }
  // The next player's color washes over the screen
  function flood(then) {
    if (Worms.still()) return then();
    const d = document.createElement('div');
    d.className = 'flood';
    d.style.setProperty('--p', P[turn].color);
    document.body.append(d);
    d.animate([{ clipPath: 'circle(0 at 50% 100%)' }, { clipPath: 'circle(150% at 50% 100%)' }], {
      duration: 650,
      easing: 'cubic-bezier(.6,0,.3,1)',
      fill: 'forwards',
    }).onfinish = () => {
      then();
      d.animate([{ opacity: 1 }, { opacity: 0 }], 250).onfinish = () => d.remove();
    };
  }
  const patch = (id) => {
    const s = SONGS[id];
    return `<div><b>${s.y}</b><span class="t" lang="${s.p === 'de' ? 'de' : 'en'}">${esc(s.t.replace(/\(.*?\)/g, ' ').trim() || s.t)}</span><span class="a">${esc(s.a)}</span></div>`;
  };
  const race = () =>
    `<div class="race">${P.map((p, i) => `<div class="lane ${i === turn ? 'now' : ''}" style="--p:${p.color};--k:${p.cards.length / set.goal}"><b>${esc(p.n)}</b><span class="n">${p.cards.length} of ${set.goal}</span><div class="rail" aria-hidden="true"><i></i>${Worms.portrait(p)}</div></div>`).join('')}</div>`;
  async function play() {
    const my = ++job,
      p = P[turn];
    slot = null;
    song = null;
    document.body.className = 'turn';
    document.body.style.setProperty('--p', p.color);
    app.innerHTML = `${race()}<section class="deck"><div class="spot"><div class="disc" id="disc"><i></i><b>?</b></div></div>
      <div class="talk"><h2>${esc(p.n)}, when was this?</h2><p class="hint">Finding a song…</p><div class="acts"><button class="go" id="play" disabled>Play</button><button class="go" id="lock" hidden>Reveal the year</button><button class="quiet" id="quit">Menu</button></div></div></section><div class="stagew"></div>`;
    scrollTo(0, 0);
    worm = new Worms.Long($('.stagew'), p, p.cards, { patch, pick: place });
    $('#quit').onclick = menu;
    $('#play').onclick = toggle;
    $('#lock').onclick = reveal;
    drag($('#disc'));
    try {
      const s = await (ready || nextSong());
      if (my !== job) return;
      ready = null;
      song = s;
      music.src = s.src;
      $('#play').disabled = false;
      $('.hint').textContent = 'Drag the record onto your worm, or tap a +.';
      (ready = nextSong()).catch(() => (ready = null));
    } catch (e) {
      if (my === job) $('.hint').textContent = e.message;
    }
  }
  const beat = () => {
    const on = !music.paused && !music.ended;
    document.body.classList.toggle('playing', on);
    if ($('#play')) $('#play').textContent = on ? 'Pause' : 'Play';
    if (worm && ['smile', 'groove'].includes(worm.mood)) worm.setMood(on ? 'groove' : 'smile');
  };
  music.onplay = music.onpause = music.onended = beat;
  function toggle() {
    if ('mediaSession' in navigator)
      navigator.mediaSession.metadata = new MediaMetadata({ title: 'Mystery song', artist: 'Yearworm' });
    music.paused
      ? music.play().catch(() => ($('.hint').textContent = 'The browser could not play this song.'))
      : music.pause();
  }
  // The record rests in the opened gap
  function place(i) {
    slot = i;
    worm.open = i;
    const d = $('#disc');
    d.classList.remove('held');
    d.classList.add('placed');
    d.style.left = d.style.top = '';
    worm.els.get('g' + i).append(d);
    $('#lock').hidden = !song;
    $('.hint').textContent = 'Sure? You can still move it.';
    document.body.classList.add('chosen');
  }
  function drag(d) {
    d.onpointerdown = (e) => {
      if (e.button || !worm.choosing) return;
      e.preventDefault();
      const r = d.getBoundingClientRect(),
        gaps = worm.gaps();
      let moved = false,
        at = null;
      const move = (m) => {
        if (!moved && Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 7) return;
        if (!moved) {
          moved = true;
          d.classList.remove('placed');
          d.classList.add('held');
          app.append(d); // out of the worm, so it can follow the finger
        }
        d.style.left = m.clientX + 'px';
        d.style.top = m.clientY + 'px';
        Worms.look({ x: m.clientX, y: m.clientY });
        let best = null,
          near = r.width * 1.5;
        for (const g of gaps) {
          const q = Math.hypot(g.x - m.clientX - scrollX, (g.y - m.clientY - scrollY) * 1.4);
          if (q < near) ((near = q), (best = g.slot));
        }
        at = worm.open = best;
      };
      const up = () => {
        removeEventListener('pointermove', move);
        removeEventListener('pointerup', up);
        removeEventListener('pointercancel', up);
        if (!moved) return;
        if (at !== null) return place(at);
        d.classList.remove('held');
        d.style.left = d.style.top = '';
        $('.spot').append(d);
        slot = null;
        $('#lock').hidden = true;
        document.body.classList.remove('chosen');
      };
      addEventListener('pointermove', move);
      addEventListener('pointerup', up);
      addEventListener('pointercancel', up);
    };
  }
  async function reveal() {
    const my = ++job,
      p = P[turn],
      s = SONGS[song.id],
      id = song.id,
      i = slot,
      d = $('#disc');
    const L = p.cards[i - 1],
      R = p.cards[i],
      ok = (L === undefined || SONGS[L].y <= s.y) && (R === undefined || SONGS[R].y >= s.y);
    const gone = () => my !== job;
    worm.choosing = false;
    worm.setMood('worry');
    const years = [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020],
      roll = [...years, ...years, ...years, s.y];
    const deck = $('.deck');
    deck.className = 'deck year';
    deck.innerHTML = `<div class="reelbox"><div class="reel">${roll.map((y) => `<div>${y}</div>`).join('')}</div></div><div class="talk"></div>`;
    const reel = $('.reel'),
      end = `translateY(${100 / roll.length - 100}%)`;
    reel.style.transform = end;
    if (!Worms.still())
      await reel.animate([{ transform: 'none' }, { transform: end }], {
        duration: 2600,
        easing: 'cubic-bezier(.15,.6,.15,1)',
      }).finished;
    if (gone()) return;
    $('.talk').innerHTML =
      `<h2>${esc(s.t)}</h2><p class="by">${esc(s.a)}</p><p class="verdict">${ok ? 'Right! Delicious.' : 'Wrong spot. It drops off.'}</p><div class="acts"><button class="go" id="next">${P.length > 1 ? esc(P[(turn + 1) % P.length].n) + '’s turn' : 'Next'}</button><button class="quiet" id="quit">Menu</button></div>`;
    $('#next').onclick = () => ((turn = (turn + 1) % P.length), flood(play));
    $('#quit').onclick = menu;
    $('.stagew').scrollIntoView({ block: 'nearest' });
    // It is still in its place, now as a song
    const c = worm.slotRect(i),
      fly = document.createElement('div');
    fly.className = 'patch fly';
    fly.style.setProperty('--h', worm.H + 'px');
    fly.innerHTML = patch(id);
    fly.style.left = c.x + 'px';
    fly.style.top = c.y + 'px';
    d.remove();
    app.append(fly);
    const mid = 'translate(-50%,-50%) ';
    if (ok) {
      p.cards.splice(i, 0, id);
      worm.setMood('eat');
      const m = worm.mouth();
      if (!Worms.still())
        await fly.animate(
          [
            { transform: mid },
            { transform: mid + 'translateY(-46px) scale(1.12)', offset: 0.35 },
            { transform: `${mid}translate(${m.x - c.x}px,${m.y - c.y}px) scale(.1)` },
          ],
          { duration: 1000, easing: 'ease-in' },
        ).finished;
      fly.remove();
      if (gone()) return;
      worm.setMood('smile');
      await worm.swallow(i);
      if (gone()) return;
      worm.insert(i, id);
      worm.setMood('open');
    } else {
      worm.setMood('sad');
      if (!Worms.still())
        await fly.animate(
          [
            { transform: mid },
            { transform: mid + 'translateX(-14px)', offset: 0.08 },
            { transform: mid + 'translateX(14px)', offset: 0.16 },
            { transform: mid, offset: 0.28, easing: 'ease-in' },
            { transform: `${mid}translate(70px,${innerHeight}px) rotate(80deg)` },
          ],
          1500,
        ).finished;
      fly.remove();
      if (gone()) return;
      worm.open = null;
    }
    if ($('.race')) $('.race').outerHTML = race();
    await wait(2200);
    if (!gone() && ok) (worm.setMood('smile'), beat());
  }
  menu();
}
