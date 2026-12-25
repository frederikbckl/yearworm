/* ---------- taps, typing and dragging ---------- */
document.addEventListener('input', (e) => {
  const { id, value } = e.target;
  if (id === 'name') draft = value;
  if (id === 'cid') cfg.cid = value.trim();
  if (id === 'from') {
    cfg.from = YEARS[value];
    e.target.setAttribute('aria-valuetext', cfg.from);
    paintPanel();
  }
  store.set('cfg', cfg);
});
// Drag the mystery song, or a veto, into the worm
function place(slot) {
  if (G.vp !== null) {
    G.vetos.push({ i: G.vp, slot });
    G.vp = null;
  } else G.slot = slot;
  sfx('pop');
  save();
  render();
}
app.addEventListener('pointerdown', (e) => {
  const t = e.target.closest('.grab');
  if (!t || e.button || !e.isPrimary) return;
  e.preventDefault();
  const { worm } = view,
    source = t.closest('.token'), // set when it already rests in the worm
    r = t.getBoundingClientRect();
  let copy = null,
    gaps = [];
  const move = (m) => {
    if (m.pointerId !== e.pointerId) return;
    if (!copy) {
      if (Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 8) return;
      copy = t.cloneNode(true); // the original stays put, so touch keeps sending its moves
      copy.classList.add('held');
      copy.style.setProperty('--h', worm.H + 'px');
      document.body.append(copy);
      t.style.opacity = 0;
      if (source) worm.held = +source.dataset.at;
      gaps = worm.gaps(); // measured before any gap opens, so the target does not jump
    }
    copy.style.left = m.clientX + 'px';
    copy.style.top = m.clientY + 'px';
    if (m.clientY < 50) scrollBy(0, -14);
    else if (m.clientY > innerHeight - 50) scrollBy(0, 14);
    Worms.look({ x: m.clientX, y: m.clientY });
    let near = Math.max(140, r.width * 1.3);
    worm.hover = null;
    for (const g of gaps) {
      const d = Math.hypot(g.x - m.clientX - scrollX, (g.y - m.clientY - scrollY) * 1.5);
      if (d < near) {
        near = d;
        worm.hover = g.slot;
      }
    }
  };
  const end = (u) => {
    if (u.pointerId !== e.pointerId) return;
    removeEventListener('pointermove', move);
    removeEventListener('pointerup', end);
    removeEventListener('pointercancel', end);
    if (!copy) return;
    const slot = u.type === 'pointerup' ? worm.hover : null;
    copy.remove();
    t.style.opacity = '';
    worm.hover = worm.held = null;
    if (slot !== null && view?.worm === worm && G.phase === 'listen') place(slot);
  };
  addEventListener('pointermove', move);
  addEventListener('pointerup', end);
  addEventListener('pointercancel', end);
});
app.addEventListener('submit', (e) => {
  e.preventDefault();
  addPlayer();
  render();
  $('#name')?.focus();
});
document.addEventListener('click', (e) => {
  if (e.target === sheet) return sheet.close(); // a tap beside the panel
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  const keep = () => store.set('cfg', cfg);
  if (d.panel) return openPanel(d.panel);
  if (d.look) {
    edit = +d.look;
    return openPanel('look');
  }
  if (d.pack) {
    cfg.packs = cfg.packs.includes(d.pack) ? cfg.packs.filter((k) => k !== d.pack) : [...cfg.packs, d.pack];
    keep();
    return paintPanel();
  }
  if (d.goal) {
    cfg.goal = +d.goal;
    keep();
    return paintPanel();
  }
  if (d.mode) {
    cfg.mode = d.mode;
    err = '';
    keep();
    return openPanel('mode');
  }
  if (d.color || d.eyes || d.xtra) {
    const p = cfg.players[edit];
    if (d.color) {
      const o = cfg.players.find((q) => q.c === +d.color);
      if (o) o.c = p.c; // a taken color is swapped
      p.c = +d.color;
    }
    if (d.eyes) p.e = +d.eyes;
    if (d.xtra) p.x = +d.xtra;
    keep();
    render();
    return openPanel('look');
  }
  if (d.del) {
    cfg.players.splice(d.del, 1);
    keep();
    return sheet.close();
  }
  if (d.slot) return place(+d.slot);
  if (d.veto) {
    const i = +d.veto;
    if (G.vetos.some((v) => v.i === i)) G.vetos = G.vetos.filter((v) => v.i !== i);
    else G.vp = G.vp === i ? null : i;
    save();
    return render();
  }
  ({
    start,
    done() {
      sheet.close();
    },
    resume() {
      screen = 'game';
      ahead = null;
      G.phase === 'listen' ? loadSong() : render();
    },
    redo() {
      if (track) note('blocked', track.key);
      G.players = JSON.parse(G.before);
      newTurn();
    },
    setup() {
      job++;
      spin = false;
      stop();
      busy = '';
      err = '';
      screen = 'setup';
      render();
    },
    login() {
      if (!cfg.cid) {
        err = 'Paste the Client ID first.';
        return openPanel('mode');
      }
      login();
    },
    play() {
      toggle();
    },
    restart() {
      toggle(true);
    },
    retry() {
      loadSong();
    },
    skip() {
      cur().w--;
      newTurn();
    },
    hint() {
      cur().w -= 2;
      G.hint = true;
      save();
      render();
    },
    reveal,
    next,
    named() {
      G.named = !G.named;
      cur().w = Math.max(0, Math.min(5, cur().w + (G.named ? 1 : -1)));
      save();
      render();
    },
  })[d.act]?.();
});
// Coming back from the Spotify login, then the first render
(async () => {
  const q = new URLSearchParams(location.search);
  if (q.get('code') || q.get('error')) {
    const k = store.get('pkce');
    history.replaceState(null, '', location.pathname);
    try {
      if (q.get('error')) throw Error('Spotify login was cancelled.');
      if (!k || k.st !== q.get('state')) throw Error('Login did not match. Please try again.');
      await tokenReq({
        grant_type: 'authorization_code',
        code: q.get('code'),
        redirect_uri: redirect(),
        code_verifier: k.v,
      });
    } catch (e) {
      err = e.message;
    }
    render();
    return openPanel('mode');
  }
  render();
})();
