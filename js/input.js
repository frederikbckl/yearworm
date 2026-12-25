/* ---------- taps, typing and dragging ---------- */
app.addEventListener('input', (e) => {
  const d = e.target.dataset;
  if (e.target.id === 'name') draft = e.target.value;
  if (d.cfg) cfg[d.cfg] = d.cfg === 'from' || d.cfg === 'goal' ? +e.target.value : e.target.value.trim();
  store.set('cfg', cfg);
  count();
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
  const r = t.getBoundingClientRect(),
    dx = e.clientX - r.left,
    dy = e.clientY - r.top;
  let gaps = null,
    open = null;
  t.setPointerCapture(e.pointerId);
  t.onpointermove = (m) => {
    if (!gaps) {
      if (Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 8) return;
      t.classList.add('lifted');
      $('.worm').classList.add('drag');
      // Page positions from before any gap opens, so the target does not jump while segments move
      gaps = [...app.querySelectorAll('.gap')].map((g) => {
        const b = g.getBoundingClientRect();
        return { g, x: b.left + b.width / 2 + scrollX, y: b.top + b.height / 2 + scrollY };
      });
    }
    t.style.left = m.clientX - dx + 'px';
    t.style.top = m.clientY - dy + 'px';
    if (m.clientY < 50) scrollBy(0, -14);
    else if (m.clientY > innerHeight - 50) scrollBy(0, 14);
    const x = m.clientX - dx + r.width / 2 + scrollX,
      y = m.clientY - dy + r.height / 2 + scrollY;
    let best = null,
      d = r.width * 1.1;
    for (const o of gaps) {
      const q = Math.hypot(o.x - x, (o.y - y) * 1.5);
      if (q < d) {
        d = q;
        best = o.g;
      }
    }
    if (best !== open) {
      open?.classList.remove('open');
      best?.classList.add('open');
      open = best;
    }
  };
  t.onpointerup = () => {
    if (open) place(+open.dataset.slot);
    else if (gaps) render();
  };
  t.onpointercancel = () => {
    if (gaps) render();
  };
});
app.addEventListener('submit', (e) => {
  e.preventDefault();
  addPlayer();
  render();
  $('#name')?.focus();
});
app.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.step) {
    if (ready(+d.step)) {
      step = +d.step;
      render();
      scrollTo(0, 0);
    }
    return;
  }
  if (d.mode) {
    cfg.mode = d.mode;
    err = '';
    store.set('cfg', cfg);
    return render();
  }
  if (d.edit) {
    edit = edit === +d.edit ? null : +d.edit;
    return render();
  }
  if (d.del) {
    cfg.players.splice(d.del, 1);
    edit = null;
    store.set('cfg', cfg);
    render();
    return $('#name').focus();
  }
  if (d.color) {
    const p = cfg.players[edit],
      o = cfg.players.find((q) => q.c === +d.color);
    if (o) o.c = p.c;
    p.c = +d.color;
    store.set('cfg', cfg);
    return render();
  } // a taken color is swapped
  if (d.face) {
    cfg.players[edit].f = +d.face;
    store.set('cfg', cfg);
    return render();
  }
  if (d.pack) {
    cfg.packs = cfg.packs.includes(d.pack) ? cfg.packs.filter((k) => k !== d.pack) : [...cfg.packs, d.pack];
    err = '';
    store.set('cfg', cfg);
    return render();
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
    start() {
      if (cfg.mode === 'spotify' && (!hosted() || !store.get('tok') || store.get('tok').cid !== cfg.cid)) {
        err = 'Log in to Spotify first, or choose previews.';
        return render();
      }
      err = '';
      start();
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
        return render();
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
    step = 2;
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
  }
  render();
})();
