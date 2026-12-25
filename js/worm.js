/* The worm: one soft body drawn every frame, so it can stretch, bob, gulp and look around. */
const calm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const Worms = (() => {
  const live = new Set();
  let gaze = null; // where all eyes look, in page pixels

  /* ---------- the head, drawn around 0,0 with a radius of 100 ---------- */
  const eye = (x, y, r, extra = '') =>
    `<g class="eye" style="transform-origin:${x}px ${y}px"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="#fff"/><g class="pupil" data-r="${r * 0.42}"><circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="#1d1433"/><circle cx="${x + r * 0.18}" cy="${y - r * 0.2}" r="${r * 0.17}" fill="#fff"/></g>${extra}</g>`;
  const lid = (x, y, r) =>
    `<path class="lid" d="M${x - r - 2} ${y}a${r + 2} ${r * 1.15 + 2} 0 0 1 ${2 * r + 4} 0z"/>`;
  const lash = (x, y, r) =>
    `<path class="ln" d="M${x - r * 0.9} ${y - r * 0.8}l-9-11M${x} ${y - r * 1.2}v-14M${x + r * 0.9} ${y - r * 0.8}l9-11"/>`;
  const EYES = [
    ['Wide awake', eye(-18, -20, 31) + eye(50, -20, 31)],
    ['Sleepy', eye(-18, -18, 31, lid(-18, -18, 31)) + eye(50, -18, 31, lid(50, -18, 31))],
    ['One eye', eye(18, -22, 46)],
    ['Goofy', eye(-20, -24, 38) + eye(52, -14, 23)],
    ['Lashes', eye(-18, -18, 30, lash(-18, -18, 30)) + eye(50, -18, 30, lash(50, -18, 30))],
  ];
  const EXTRAS = [
    ['Nothing', ''],
    [
      'Headphones',
      '<path d="M-95-6a95 98 0 0 1 190 0" fill="none" stroke="#1d1433" stroke-width="17"/><rect x="-117" y="-34" width="38" height="70" rx="18" fill="#1d1433"/><rect x="79" y="-34" width="38" height="70" rx="18" fill="#1d1433"/><rect x="-109" y="-18" width="10" height="38" rx="5" fill="#fff"/><rect x="99" y="-18" width="10" height="38" rx="5" fill="#fff"/>',
    ],
    [
      'Cap',
      '<path d="M-84-52Q-78-134 8-132 88-130 90-56 0-86-84-52z" fill="#fff"/><path d="M34-72q104-16 118 18 3 11-12 9-54-12-106-1z" fill="#1d1433"/><circle cx="6" cy="-132" r="9" fill="#1d1433"/>',
    ],
    [
      'Bow tie',
      '<path d="M22 92L-34 66q-12-4-12 8v40q0 12 12 8zM22 92l56-26q12-4 12 8v40q0 12-12 8z" fill="#1d1433"/><circle cx="22" cy="94" r="15" fill="#fff"/>',
    ],
    [
      'Party hat',
      '<g transform="rotate(-12)"><path d="M-46-80Q0-104 46-80L6-186q-6-10-12 0z" fill="#fff"/><g fill="#1d1433"><circle cx="-14" cy="-108" r="8"/><circle cx="16" cy="-122" r="8"/><circle cx="-4" cy="-146" r="7"/></g><circle cx="0" cy="-190" r="16" fill="#ffc421"/></g>',
    ],
    [
      'Flower',
      '<g transform="translate(-52 -84)"><g fill="#fff"><circle r="19" cy="-25"/><circle r="19" cx="24" cy="-8"/><circle r="19" cx="15" cy="20"/><circle r="19" cx="-15" cy="20"/><circle r="19" cx="-24" cy="-8"/></g><circle r="15" fill="#ffc421"/></g>',
    ],
  ];
  const CROWN =
    '<path d="M-62-66L-76-152-34-118 4-168 42-118 84-152 70-66Q4-90-62-66z" fill="#ffc421" stroke="#1d1433" stroke-width="8" stroke-linejoin="round"/><circle cx="4" cy="-104" r="11" fill="#ff3d6e"/>';
  const MOUTHS = `<g class="mouths"><path class="ln m-smile" d="M-8 36Q18 64 46 36"/>
    <g class="m-open"><path d="M-16 28h70q0 50-35 50t-35-50z" fill="#1d1433"/><path d="M-1 66q20-18 40 0-8 12-20 12T-1 66z" fill="#ff6f91"/></g>
    <path class="ln m-worry" d="M-14 46q8-13 16 0t16 0 16 0 16 0"/><path class="ln m-sad" d="M-6 56Q18 30 44 56"/>
    <ellipse class="m-eat" cx="24" cy="44" rx="38" ry="42" fill="#1d1433"/></g>`;
  const head = (p, mood = 'smile') =>
    `<g class="hd ${mood}"><circle class="shade" r="100"/><circle class="skin" cx="-3" cy="-7" r="92"/><path class="gleam" d="M-66-34Q-52-70-18-80"/><g class="face"><ellipse class="cheek" cx="-38" cy="24" rx="17" ry="11"/><ellipse class="cheek" cx="74" cy="24" rx="15" ry="11"/>${EYES[p.e][1]}${MOUTHS}</g>${p.x === 'crown' ? CROWN : EXTRAS[p.x][1]}</g>`;
  const portrait = (p, mood) =>
    `<svg class="portrait" viewBox="-125 -135 260 260" aria-hidden="true" style="--p:${COLORS[p.c][0]}">${head(p, mood)}</svg>`;

  function lookAround(root, t) {
    const hd = root.querySelector('.hd');
    if (!hd) return;
    const r = hd.getBoundingClientRect();
    let dx = Math.sin(t * 0.7) * 0.6,
      dy = 0;
    if (gaze) {
      const x = gaze.x - (r.left + r.width / 2),
        y = gaze.y - (r.top + r.height / 2),
        d = Math.hypot(x, y) || 1,
        k = Math.min(1, d / 90);
      dx = (x / d) * k;
      dy = (y / d) * k;
    }
    for (const e of hd.querySelectorAll('.pupil'))
      e.setAttribute('transform', `translate(${dx * e.dataset.r} ${dy * e.dataset.r})`);
  }
  function blink(o, root, t) {
    if (t < (o.nextBlink ??= t + 1 + Math.random() * 3)) return;
    o.nextBlink = t + 2 + Math.random() * 4;
    for (const e of root.querySelectorAll('.eye'))
      e.animate([{ transform: 'none' }, { transform: 'scaleY(.06)' }, { transform: 'none' }], 170);
  }

  /* ---------- a worm that pops out of the ground (menu) ---------- */
  class Popper {
    constructor(svg, p, pop) {
      Object.assign(this, { svg, up: pop && !calm() ? 0 : 1, v: 0, phase: p.c * 1.7 });
      const id = 'clip' + Math.random().toString(36).slice(2);
      svg.innerHTML = `<clipPath id="${id}"><path d="M-120-200H320V322H182A82 20 0 0 1 18 322H-120z"/></clipPath>
        <ellipse cx="100" cy="322" rx="90" ry="25" fill="#0f0a1f"/><g clip-path="url(#${id})"><path class="shade tube"/><path class="skin tube in"/><path class="ln stripes"/><g class="top">${head(p)}</g></g>`;
      live.add(this);
    }
    frame(t, dt) {
      if (!this.svg.isConnected) return live.delete(this);
      this.v += ((1 - this.up) * 130 - this.v * 11) * dt;
      this.up += this.v * dt;
      const w = calm() ? 0 : t,
        sway = Math.sin(w * 1.5 + this.phase) * 13,
        y = 350 - this.up * 225 + Math.sin(w * 3 + this.phase) * 4,
        x = 100 + sway,
        at = (k) => [100 + sway * k * k, 350 + (y - 350) * k];
      const d = `M100 390Q100 ${(y + 350) / 2} ${x} ${y}`;
      const q = (s) => this.svg.querySelector(s);
      q('.shade.tube').setAttribute('d', d);
      q('.skin.tube').setAttribute('d', d);
      q('.stripes').setAttribute(
        'd',
        [0.18, 0.38]
          .map((k) => at(k))
          .map(([a, b]) => `M${a - 50} ${b}q50 20 100 0`)
          .join(''),
      );
      q('.top').setAttribute('transform', `translate(${x} ${y}) rotate(${sway * 0.5}) scale(.74)`);
      lookAround(this.svg, w + this.phase);
      if (!calm()) blink(this, this.svg, t);
    }
  }

  /* ---------- the long worm with the songs on it ---------- */
  class Long {
    // opt.patch(id) gives the inside of a song patch. opt.share is the part of the screen height it may fill.
    constructor(host, p, opt) {
      Object.assign(this, {
        share: 0.5,
        ...opt,
        host,
        p,
        cards: [],
        tokens: [],
        mood: 'smile',
        choosing: false,
      });
      this.hover = this.held = this.lump = this.good = null; // slots: opened by a drag, being dragged away
      this.pos = new Map();
      this.els = new Map();
      host.innerHTML = `<svg class="long" aria-hidden="true"><g class="bodies"></g><g class="top">${head(p)}</g></svg>`;
      this.svg = host.firstChild;
      live.add(this);
    }
    // cards: song ids. tokens: [{ slot, html }] resting in a gap. choosing: show the + buttons
    show(cards, tokens = [], choosing = false) {
      this.cards = [...cards];
      this.tokens = tokens;
      this.choosing = choosing;
      this.sync();
    }
    // The largest body that keeps the whole worm, plus one more song, inside its share of the screen
    size() {
      const key = [this.host.clientWidth, innerWidth, innerHeight, this.cards.length, this.share].join();
      if (key === this.sizeKey) return this.fit;
      this.sizeKey = key;
      const min = 108;
      let h = Math.max(min, Math.min(215, innerWidth / 6.9, innerHeight / 4.2));
      const rows = (k) => this.layout(k, new Set([0]), true).rows,
        tall = (k) => this.rowY(rows(k) - 1, k) + k * 0.86;
      if (!this.line) {
        while (h > min && tall(h) > innerHeight * this.share) h -= 5;
        // a slightly smaller worm is better than an extra row
        for (let k = h; k > Math.max(min, h * 0.82); k -= 3) if (rows(k) < rows(h)) h = k;
      }
      return (this.fit = h);
    }
    get H() {
      return (this.h ??= this.size());
    }
    openSlots() {
      const s = new Set(this.tokens.map((k) => k.slot).filter((i) => i !== this.held));
      if (this.hover !== null) s.add(this.hover);
      return s;
    }
    layout(H = this.H, open = this.openSlots(), choosing = this.choosing) {
      const W = this.line ? Infinity : this.host.clientWidth,
        pw = H * 1.02,
        g = choosing ? Math.max(50, H * 0.33) : H * 0.13,
        wide = pw + H * 0.26,
        out = [];
      let x = H * 0.42,
        row = 0;
      const put = (key, w) => {
        if (x + w > W - 6 && x > H * 0.5) {
          row++;
          x = H * 0.12;
        }
        out.push({ key, x: x + w / 2, row, w });
        x += w;
      };
      this.cards.forEach((id, i) => {
        put('g' + i, open.has(i) ? wide : g);
        put('c' + id, pw);
      });
      put('g' + this.cards.length, open.has(this.cards.length) ? wide : g);
      put('head', H * 1.6);
      return { list: out, rows: row + 1, H, width: x };
    }
    rowY(row, H) {
      return H * 0.86 + row * H * 1.34;
    }
    // Page positions of the free gaps, as if none was opened by the drag
    gaps() {
      const r = this.host.getBoundingClientRect(),
        taken = new Set(this.tokens.map((k) => k.slot).filter((i) => i !== this.held)),
        L = this.layout(this.H, taken);
      return L.list
        .filter((o) => o.key[0] === 'g' && !taken.has(+o.key.slice(1)))
        .map((o) => ({
          slot: +o.key.slice(1),
          x: r.left + o.x + scrollX,
          y: r.top + this.rowY(o.row, L.H) + scrollY,
        }));
    }
    sync() {
      const want = new Set();
      const make = (key, tag, cls, html, data = {}) => {
        want.add(key);
        let e = this.els.get(key);
        if (!e) {
          e = document.createElement(tag);
          e.className = cls;
          this.host.append(e);
          this.els.set(key, e);
        }
        if (e.source !== html) e.innerHTML = e.source = html;
        Object.assign(e.dataset, data);
        return e;
      };
      for (const id of this.cards) make('c' + id, 'div', 'patch', this.patch(id), { song: id });
      for (let i = 0; i <= this.cards.length; i++)
        make('g' + i, 'button', 'gap', '+', { slot: i }).setAttribute(
          'aria-label',
          `Place here, position ${i + 1}`,
        );
      for (const k of this.tokens) make('t' + k.slot, 'div', 'token', k.html, { at: k.slot });
      for (const [k, e] of this.els)
        if (!want.has(k)) {
          e.remove();
          this.els.delete(k);
          this.pos.delete(k);
        }
    }
    setMood(m) {
      this.mood = m;
      this.svg.querySelector('.hd').setAttribute('class', 'hd ' + m);
    }
    insert(slot, id) {
      // the gap was already song-sized, so the neighbors keep their places
      const at = this.pos.get('g' + slot);
      this.cards.splice(slot, 0, id);
      this.hover = null;
      this.tokens = [];
      this.pos.set('c' + id, { ...at });
      this.sync();
      this.els
        .get('c' + id)
        .firstElementChild.animate(
          calm()
            ? []
            : [{ transform: 'scale(0)' }, { transform: 'scale(1.2)', offset: 0.6 }, { transform: 'none' }],
          450,
        );
    }
    slotRect(slot) {
      const o = this.pos.get('g' + slot),
        r = this.host.getBoundingClientRect();
      return { x: r.left + o.x, y: r.top + this.rowY(o.row, this.H) };
    }
    mouth() {
      const o = this.pos.get('head'),
        r = this.host.getBoundingClientRect();
      return { x: r.left + o.x + this.H * 0.1, y: r.top + this.rowY(o.row, this.H) + this.H * 0.2 };
    }
    // A lump travels from the head back to the slot
    swallow(slot) {
      if (calm()) return Promise.resolve();
      const h = this.pos.get('head');
      return new Promise((done) => (this.lump = { x: h.x - this.H * 0.4, row: h.row, slot, done }));
    }
    frame(t, dt) {
      if (!this.host.isConnected) return live.delete(this);
      const quiet = calm(),
        m = this.mood;
      this.h = quiet ? this.size() : this.H + (this.size() - this.H) * (1 - Math.exp(-dt * 9));
      const L = this.layout(),
        { H } = L,
        R = H * 0.62;
      if (this.line) this.host.style.width = L.width + 'px';
      const W = this.host.clientWidth;
      this.host.style.height = this.rowY(L.rows - 1, H) + H * 0.86 + 'px';
      this.host.style.setProperty('--h', H + 'px');
      const ease = quiet ? 1 : 1 - Math.exp(-dt * 13);
      for (const o of L.list) {
        const q = this.pos.get(o.key);
        if (!q) this.pos.set(o.key, { x: o.x, row: o.row, w: o.w });
        else {
          if (q.row !== o.row) q.x = o.row > q.row ? -o.w : W + o.w; // leaves on one side, returns on the other
          q.row = o.row;
          q.x += (o.x - q.x) * ease;
          q.w += (o.w - q.w) * ease;
        }
      }
      const amp = quiet
          ? 0
          : { smile: 0.03, groove: 0.055, worry: 0.012, open: 0.055, sad: 0.012, eat: 0.03 }[m] * H,
        speed = { groove: 4.6, open: 8 }[m] || 1.8,
        shake = m === 'worry' && !quiet ? Math.sin(t * 47) * H * 0.012 : 0,
        bob = m === 'groove' && !quiet ? -Math.abs(Math.sin(t * 5.2)) * H * 0.04 : 0;
      this.phase = (this.phase || 0) + dt * speed;
      const wave = (x) => Math.sin(x / (H * 1.35) - this.phase) * amp + bob + shake;
      const hp = this.pos.get('head');
      if (this.lump) {
        const l = this.lump,
          goal = this.pos.get('g' + l.slot);
        l.x -= dt * H * 9;
        if (l.x < -R && l.row > goal.row) {
          l.row--;
          l.x = W + R;
        }
        if (l.row === goal.row && l.x <= goal.x) {
          this.lump = null;
          l.done();
        }
      }
      const open = this.openSlots();
      let svg = '';
      for (let r = 0; r < L.rows; r++) {
        const last = r === hp.row,
          y0 = this.rowY(r, H),
          a = r ? -R * 2 : H * 0.06,
          b = last ? hp.x : W + R * 2,
          top = [],
          low = [],
          belly = [],
          shine = [];
        for (let x = a; ; x = Math.min(b, x + (x - a < R * 0.4 && !r ? 2 : 12))) {
          const d = x - a;
          let rad = r || d > R * 1.25 ? R : R * Math.sqrt(1 - (1 - d / (R * 1.25)) ** 2); // round tail
          if (this.lump && this.lump.row === r)
            rad += R * 0.26 * Math.exp(-(((x - this.lump.x) / (H * 0.42)) ** 2));
          const y = y0 + wave(x);
          top.push(`${x.toFixed(1)} ${(y - rad).toFixed(1)}`);
          low.unshift(`${x.toFixed(1)} ${(y + rad).toFixed(1)}`);
          belly.unshift(`${x.toFixed(1)} ${(y + rad * 0.84).toFixed(1)}`);
          if ((r || d > R * 0.9) && x < b - R * 0.8)
            shine.push(`${x.toFixed(1)} ${(y - rad * 0.84).toFixed(1)}`);
          if (x >= b) break;
        }
        svg += `<path class="shade" d="M${top.join('L')}L${low.join('L')}z"/><path class="skin" d="M${top.join('L')}L${belly.join('L')}z"/>`;
        if (shine.length > 1)
          svg += `<path class="gleam" stroke-width="${H * 0.045}" stroke-dasharray="${H * 0.5} ${H * 0.2} ${H * 0.12} ${H * 0.4}" d="M${shine.join('L')}"/>`;
        for (const [k, o] of this.pos)
          if (k[0] === 'g' && o.row === r && k !== 'g0' && !open.has(+k.slice(1))) {
            const y = y0 + wave(o.x);
            svg += `<path class="stripe" stroke-width="${H * 0.05}" d="M${o.x} ${y - R * 0.93}q${H * 0.12} ${R * 0.93} 0 ${R * 1.86}"/>`;
          }
      }
      this.svg.firstChild.innerHTML = svg;
      const droop = m === 'sad' ? H * 0.16 : 0,
        hy = this.rowY(hp.row, H) + wave(hp.x) * 1.5 + droop;
      this.svg.lastChild.setAttribute(
        'transform',
        `translate(${hp.x} ${hy}) rotate(${m === 'sad' ? 12 : quiet ? 0 : Math.sin(this.phase) * 3}) scale(${(R * 1.14) / 100})`,
      );
      for (const [k, e] of this.els) {
        const slot = k[0] === 'c' ? null : +k.slice(1),
          o = this.pos.get(k[0] === 't' ? 'g' + slot : k),
          y = this.rowY(o.row, H) + wave(o.x),
          turn = quiet ? 0 : wave(o.x + 20) - wave(o.x - 20);
        e.style.transform = `translate(${o.x}px,${y}px) translate(-50%,-50%) rotate(${turn}deg)`;
        if (k[0] === 'c') e.classList.toggle('good', +k.slice(1) === this.good);
        if (k[0] === 'g') {
          const full = this.tokens.some((q) => q.slot === slot && slot !== this.held);
          e.classList.toggle('open', slot === this.hover);
          e.hidden = full || (slot !== this.hover && !this.choosing);
          e.disabled = !this.choosing;
        }
      }
      lookAround(this.svg, t);
      if (!quiet) blink(this, this.svg, t);
    }
  }

  let before = performance.now();
  (function loop(now) {
    const dt = Math.min(0.04, Math.max(0, now - before) / 1000);
    before = now;
    for (const w of [...live]) w.frame(now / 1000, dt);
    requestAnimationFrame(loop);
  })(before);
  addEventListener('pointermove', (e) => (gaze = { x: e.clientX, y: e.clientY }));
  return { EYES, EXTRAS, CROWN: 'crown', Popper, Long, portrait, look: (p) => (gaze = p) };
})();
