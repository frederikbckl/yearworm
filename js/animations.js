/* ---------- animations: with reduced motion they are all skipped ---------- */
// The next player's color fills the screen, then opens onto their worm
function turnCard(p) {
  if (calm()) return;
  const d = document.createElement('div');
  d.className = 'card';
  d.setAttribute('aria-hidden', 'true');
  d.style.setProperty('--p', COLORS[p.c][0]);
  d.innerHTML = `${Worms.portrait(p, 'open')}<b>${esc(p.n)}</b>`;
  document.body.append(d);
  d.firstChild.animate(
    [
      { transform: 'translateY(60vh) rotate(-20deg)' },
      { transform: 'translateY(-3vh) rotate(4deg)', offset: 0.7 },
      { transform: 'none' },
    ],
    { duration: 480, easing: 'ease-out' },
  );
  d.animate([{ clipPath: 'inset(0 0 0 0 round 0)' }, { clipPath: 'inset(0 0 100% 0 round 0 0 50% 50%)' }], {
    duration: 420,
    delay: 850,
    easing: 'cubic-bezier(.6,0,.3,1)',
    fill: 'forwards',
  }).onfinish = () => d.remove();
}

// The year spins through the decades and lands, then the outcome plays
function showYear() {
  const jingle = () => sfx(G.ok ? 'right' : G.thief != null ? 'steal' : 'wrong');
  if (!spin) return jingle();
  const reel = $('.reel'),
    g = G;
  let last = 0;
  (function tick() {
    if (!spin || !reel.isConnected) return;
    const n = Math.round(-new DOMMatrix(getComputedStyle(reel).transform).f / reel.firstChild.offsetHeight);
    if (n !== last) {
      last = n;
      sfx('tick');
    }
    requestAnimationFrame(tick);
  })();
  reel.animate([{ transform: 'none' }, { transform: `translateY(${100 / reel.children.length - 100}%)` }], {
    duration: 2600,
    easing: 'cubic-bezier(.15,.6,.15,1)',
    fill: 'forwards',
  }).onfinish = () => {
    if (!spin || G !== g) return;
    spin = false;
    view.act = {}; // from here on, outcome() moves the worms
    render();
    jingle();
    outcome(view, view.act);
  };
}

// The worm swallows the song, the thief gets it, or it drops off
async function outcome(v, act) {
  const id = G.song,
    slot = G.slot,
    others = (p) => p.cards.filter((c) => c !== id),
    over = () => v.act !== act || view !== v || !v.worm.host.isConnected,
    { worm } = v;
  worm.show(others(cur()), [{ slot, html: disc() }]);
  let home = null;
  if (G.thief != null) {
    home = G.players[G.thief].cards.indexOf(id);
    thiefWorm().show(others(G.players[G.thief]));
    v.thief.hover = home;
  }
  (v.thief || worm).host.scrollIntoView({ block: 'nearest' });
  await new Promise((r) => setTimeout(r, v.thief ? 550 : 60)); // the worms settle into their new size
  if (over()) return;

  const from = worm.slotRect(slot),
    fly = document.createElement('div');
  fly.className = 'patch fly';
  fly.innerHTML = patch(id);
  fly.style.cssText = `--h:${worm.H}px;--p:${COLORS[cur().c][0]};left:${from.x}px;top:${from.y}px`;
  document.body.append(fly);
  worm.hover = slot; // keeps the gap open
  worm.show(worm.cards);
  const at = (x, y, rest = '') => ({ transform: `translate(-50%,-50%) translate(${x}px,${y}px) ${rest}` });
  const go = (frames, o) => fly.animate(frames, { fill: 'forwards', ...o }).finished;

  if (G.ok) {
    const m = worm.mouth();
    worm.setMood('eat');
    await go(
      [at(0, 0), { ...at(0, -46, 'scale(1.12)'), offset: 0.35 }, at(m.x - from.x, m.y - from.y, 'scale(.1)')],
      {
        duration: 1000,
        easing: 'ease-in',
      },
    );
    fly.remove();
    if (over()) return;
    worm.setMood('smile');
    await worm.swallow(slot);
    if (over()) return;
    worm.insert(slot, id);
  } else if (v.thief) {
    const to = v.thief.slotRect(home),
      x = to.x - from.x,
      y = to.y - from.y;
    worm.setMood('sad');
    worm.hover = null;
    await go([at(0, 0), at(x / 2, y / 2 - 90, 'scale(1.2) rotate(-12deg)'), at(x, y)], {
      duration: 1200,
      easing: 'ease-in-out',
    });
    fly.remove();
    if (over()) return;
    v.thief.insert(home, id);
  } else {
    worm.setMood('sad');
    await go(
      [
        at(0, 0),
        { ...at(-14, 0), offset: 0.08 },
        { ...at(14, 0), offset: 0.16 },
        { ...at(0, 0), offset: 0.28, easing: 'ease-in' },
        at(70, innerHeight, 'rotate(80deg)'),
      ],
      { duration: 1500 },
    );
    fly.remove();
    if (over()) return;
    worm.hover = null;
  }
  v.act = null;
  render();
  scrollTo({ top: 0, behavior: 'smooth' }); // on phones the worms are below the year and the title
}

const confetti = () =>
  `<div class="confetti" aria-hidden="true">${Array.from({ length: 90 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${COLORS[i % 10][0]};animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(3 + Math.random() * 2).toFixed(2)}s"></i>`).join('')}</div>`;
