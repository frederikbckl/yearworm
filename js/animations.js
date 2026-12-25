/* ---------- animations ---------- */
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// Every element with a data-k key glides from its old place to its new one
function render() {
  const old = {};
  if (!calm()) for (const e of app.querySelectorAll('[data-k]')) old[e.dataset.k] = e.getBoundingClientRect();
  paint();
  for (const e of app.querySelectorAll('[data-k]')) {
    const a = old[e.dataset.k];
    if (!a) continue;
    const b = e.getBoundingClientRect(),
      x = a.left - b.left,
      y = a.top - b.top;
    if (x || y)
      e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: 'none' }], {
        duration: 320,
        easing: 'ease-out',
      });
  }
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
    const from = $('.seg.q').getBoundingClientRect();
    spin = false;
    render();
    jingle();
    outcome(from);
  };
}
// After the year lands: the worm eats the song, the thief gets it, or it drops off
function outcome(from) {
  const at = (e) => ({ left: e.offsetLeft - scrollX, top: e.offsetTop - scrollY, width: e.offsetWidth }); // offsets ignore running animations
  const box = document.createElement('div');
  box.innerHTML = seg(G.song);
  const fly = box.firstChild,
    home = app.querySelector('.seg.good'),
    top = scrollY;
  fly.removeAttribute('data-k');
  fly.classList.add('fly');
  fly.style.setProperty('--p', COLORS[cur().c][0]);
  (home || $('.worm')).scrollIntoView({ block: 'nearest' });
  const x0 = from.left,
    y0 = from.top + top - scrollY;
  fly.style.left = x0 + 'px';
  fly.style.top = y0 + 'px';
  app.append(fly);
  const go = (frames, o) => {
    fly.animate(frames, { fill: 'forwards', ...o }).onfinish = () => fly.remove();
  };
  const pop = (delay) =>
    home.animate(
      [{ transform: 'scale(0)' }, { transform: 'scale(1.18)', offset: 0.6 }, { transform: 'none' }],
      { duration: 450, delay, fill: 'backwards', easing: 'ease-out' },
    );
  if (!home)
    return go(
      [
        { transform: 'none' },
        { transform: 'translateX(-14px)', offset: 0.08 },
        { transform: 'translateX(14px)', offset: 0.16 },
        { transform: 'translateX(-10px)', offset: 0.24 },
        { transform: 'none', offset: 0.32, easing: 'ease-in' },
        { transform: `translate(60px,${innerHeight}px) rotate(70deg)` },
      ],
      { duration: 1700 },
    );
  if (!G.ok) {
    const b = at(home),
      x = b.left - x0,
      y = b.top - y0;
    go(
      [
        { transform: 'none' },
        { transform: `translate(${x / 2}px,${y / 2 - 90}px) scale(1.2) rotate(-12deg)` },
        { transform: `translate(${x}px,${y}px)` },
      ],
      { duration: 1300, delay: 300, easing: 'ease-in-out' },
    );
    return (home.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1600 }).onfinish = () => pop(0));
  }
  const mouth = home.parentElement.querySelector('.head'),
    m = at(mouth),
    body = [...home.parentElement.querySelectorAll('.seg')],
    behind = body.slice(body.indexOf(home) + 1).reverse();
  mouth.classList.add('eat');
  setTimeout(() => mouth.classList.remove('eat'), 1250);
  go(
    [
      { transform: 'none' },
      { transform: 'translateY(-30px) scale(1.1)', offset: 0.3 },
      {
        transform: `translate(${m.left + m.width / 2 - x0 - from.width / 2}px,${m.top + m.width * 0.7 - y0 - from.height / 2}px) scale(.08)`,
      },
    ],
    { duration: 1200, easing: 'ease-in' },
  );
  // The lump travels from the head to where the song belongs
  behind.forEach((e, i) =>
    e.animate([{ transform: 'none' }, { transform: 'scale(1.15)' }, { transform: 'none' }], {
      duration: 320,
      delay: 1200 + i * 130,
    }),
  );
  pop(1250 + behind.length * 130);
}
const finale = () =>
  `<div class="confetti" aria-hidden="true">${Array.from({ length: 90 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${COLORS[i % 10][0]};animation-delay:${(Math.random() * 4).toFixed(2)}s;animation-duration:${(3 + Math.random() * 2).toFixed(2)}s"></i>`).join('')}</div>`;
