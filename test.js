// Plays full games in Chrome, with the music services stubbed. Run:
//   npm i -g playwright && NODE_PATH=$(npm root -g) node test.js        (add --live for one game on the real preview service)
const { chromium } = require('playwright'),
  http = require('http'),
  fs = require('fs'),
  assert = require('assert');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const songs = fs
  .readFileSync(__dirname + '/js/songs.js', 'utf8')
  .match(/const RAW = `([^`]*)`/)[1]
  .split('\n')
  .filter((l) => l[0] !== '#')
  .map((l) => {
    const [y, a, t] = l.replace(/\\\\/g, '\\').split('|');
    return { y, a, t };
  });
const wav = Buffer.concat([
  Buffer.from(
    'RIFF$\x1f\0\0WAVEfmt \x10\0\0\0\x01\0\x01\0@\x1f\0\0@\x1f\0\0\x01\0\x08\0data\0\x1f\0\0',
    'latin1',
  ),
  Buffer.alloc(7936, 128),
]);
const SDK = `window.Spotify={Player:class{constructor(){this.l={}}addListener(k,f){this.l[k]=f}connect(){setTimeout(()=>this.l.ready({device_id:'d'}))}activateElement(){}async pause(){}async togglePlay(){}}};onSpotifyWebPlaybackSDKReady()`;
async function open(browser, port, mode, o = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...o.ctx }),
    p = await ctx.newPage(),
    used = { plays: 0, bad: 0 };
  p.used = used;
  p.on('pageerror', (e) => {
    used.bad++;
    console.log(o.name, 'PAGE ERROR', e.message);
  });
  if (!o.live) {
    await p.route('https://itunes.apple.com/**', (r) => {
      const u = new URL(r.request().url()),
        q = u.searchParams.get('term'),
        s = songs.find((s) => s.a + ' ' + s.t.replace(/[()]/g, '') === q);
      const x = (t, id) => ({
        trackId: id,
        trackName: t,
        artistName: s.a,
        collectionName: 'Album',
        releaseDate: s.y + '-06-01',
        previewUrl: 'https://audio.test/x.wav',
      });
      r.fulfill({
        contentType: 'text/javascript',
        body:
          u.searchParams.get('callback') +
          '(' +
          JSON.stringify({ results: s ? [x(s.t + ' (Live)', 1), x(s.t, songs.indexOf(s) + 10)] : [] }) +
          ')',
      });
    });
    await p.route('https://audio.test/**', (r) => r.fulfill({ contentType: 'audio/wav', body: wav }));
    await p.route('https://sdk.scdn.co/**', (r) => r.fulfill({ contentType: 'text/javascript', body: SDK }));
    await p.route('https://api.spotify.com/**', (r) => {
      const u = new URL(r.request().url());
      if (u.pathname.endsWith('/play')) {
        used.plays++;
        return r.fulfill({ status: 204, body: '' });
      }
      const q = u.searchParams.get('q'),
        s = songs.find((s) =>
          q.startsWith(
            `track:${s.t
              .replace(/[()":]/g, ' ')
              .replace(/ +/g, ' ')
              .trim()} artist:${s.a} year:`,
          ),
        );
      const x = (t, id) => ({
        uri: 'spotify:track:' + id,
        name: t,
        artists: [{ name: s.a }],
        album: { name: 'Album', release_date: s.y + '' },
      });
      r.fulfill({
        json: { tracks: { items: s ? [x(s.t + ' - Remix', 1), x(s.t, songs.indexOf(s) + 10)] : [] } },
      });
    });
  }
  await p.addInitScript((m) => {
    if (!localStorage.yw_cfg) {
      localStorage.yw_cfg = JSON.stringify({ mode: m, cid: 'c', goal: 5 });
      localStorage.yw_tok = JSON.stringify({ a: 't', r: 'r', x: Date.now() + 1e7, cid: 'c' });
    }
  }, mode);
  await p.goto(`http://127.0.0.1:${port}/`);
  return p;
}
const addAll = async (p, names) => {
  for (const n of names) {
    await p.fill('#name', n);
    await p.press('#name', 'Enter');
  }
};
// The worm never holds still, so real mouse clicks on its current position instead of waiting for it
const mid = async (p, s) => {
  const l = p.locator(s).first();
  await l.evaluate((e) => e.scrollIntoView({ block: 'center' }));
  const b = await l.boundingBox();
  return [b.x + b.width / 2, b.y + b.height / 2];
};
const tap = async (p, s) => p.mouse.click(...(await mid(p, s)));
async function drag(p, slot) {
  await p.waitForTimeout(300);
  const [x, y] = await mid(p, '.grab');
  await p.mouse.move(x, y);
  await p.mouse.down();
  await p.mouse.move(x + 20, y + 20);
  await p.waitForTimeout(300);
  const b = await p.locator(`.gap[data-slot="${slot}"]`).boundingBox();
  await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 6 });
  await p.waitForTimeout(50);
  await p.mouse.up();
}
const noLeak = (p) =>
  p.evaluate(() => {
    const s = SONGS[G.song],
      stage = document.querySelector('.stage').innerText;
    if (
      stage.includes(s.t) ||
      stage.includes(s.a) ||
      document.querySelector(`[data-song="${G.song}"]`) ||
      document.querySelector('main img') ||
      document.title !== 'Yearworm'
    )
      throw Error('leaked ' + s.t);
    if (playing && G.mode === 'preview' && navigator.mediaSession.metadata.title !== 'Mystery song')
      throw Error('leaked to the media controls');
  });
async function game(browser, port, mode, o) {
  const p = await open(browser, port, mode, o),
    seen = {};
  await addAll(p, o.players);
  if (!o.calm) {
    // the animations take their time, so play these to 5 songs
    await p.click('[data-panel=goal]');
    await p.click('[data-goal="5"]');
    await p.click('[data-act=done]');
  }
  await p.click('[data-act=start]');
  for (let turn = 0; turn < 40; turn++) {
    await p.waitForSelector('#play', { timeout: 30000 });
    await p.click('#play');
    await p.waitForFunction(() => playing);
    await noLeak(p);
    assert.equal(
      await p.evaluate(() => {
        const a = document.querySelector('.disc i').getAnimations();
        return a.length ? a[0].playState : 'none';
      }),
      o.calm ? 'none' : 'running',
      'record',
    );
    if (turn === 2) {
      await p.reload();
      await p.click('[data-act=resume]');
      await p.waitForSelector('#play', { timeout: 30000 });
      seen.resume = 1;
    }
    if (turn === 3) {
      await p.click('[data-act=skip]');
      await p.waitForFunction(() => track && !busy, null, { timeout: 30000 });
      seen.skip = 1;
    }
    const plan = await p.evaluate(() => {
      const y = SONGS[G.song].y,
        n = cur().cards.length,
        all = [...Array(n + 1).keys()];
      return {
        right: all.find((i) => fits(i, y)),
        wrong: all.find((i) => !fits(i, y)),
        me: G.turn,
        other: G.players.findIndex((q, i) => i !== G.turn && q.w > 0),
        before: G.players.map((q) => q.cards.length),
      };
    });
    const want =
        plan.wrong === undefined
          ? 'right'
          : !seen.steal && plan.other >= 0
            ? 'steal'
            : !seen.wrong
              ? 'wrong'
              : 'right',
      slot = want === 'right' ? plan.right : plan.wrong;
    if (turn % 2 || o.tap) await tap(p, `.gap[data-slot="${slot}"]`);
    else await drag(p, slot);
    assert.equal(await p.evaluate(() => G.slot), slot, 'placed');
    await noLeak(p);
    if (want === 'steal') {
      await p.click(`[data-veto="${plan.other}"]`);
      if (o.tap) await tap(p, `.gap[data-slot="${plan.right}"]`);
      else await drag(p, plan.right);
      assert.equal(await p.evaluate(() => G.vetos.length), 1, 'veto placed');
    }
    await p.click('[data-act=reveal]');
    if (!o.calm) {
      await noLeak(p);
      assert(await p.$('.reel'));
      seen.spin = 1;
    } else assert(!(await p.$('.reel')), 'no spin with reduced motion');
    await p.waitForSelector('[data-act=next]');
    assert((await p.innerText('.stage')).includes(await p.evaluate(() => SONGS[G.song].t)));
    if (o.calm) assert(!(await p.$('.fly')), 'nothing flies with reduced motion');
    const now = await p.evaluate(() => G.players.map((q) => q.cards.length)),
      exp = [...plan.before];
    if (want === 'right') exp[plan.me]++;
    if (want === 'steal') exp[plan.other]++;
    assert.deepEqual(now, exp, want);
    assert(
      await p.evaluate(() =>
        G.players.every((q) => q.cards.every((c, i) => !i || SONGS[q.cards[i - 1]].y <= SONGS[c].y)),
      ),
      'worms stay in order',
    );
    seen[want] = 1;
    if (!o.calm)
      await p.waitForFunction(() => !view.act && !document.querySelector('.fly'), null, { timeout: 9000 });
    const shown = await p.evaluate(() => [
      [...document.querySelectorAll('.long-worm')].map((w) =>
        [...w.querySelectorAll('.patch')].map((e) => +e.dataset.song).sort(),
      ),
      [cur(), G.players[G.thief]].filter(Boolean).map((q) => [...q.cards].sort()),
    ]);
    assert.deepEqual(shown[0], shown[1], 'the worms show the right songs');
    if (turn === 1) await p.click('[data-act=named]');
    const end = await p.evaluate(() => winner() >= 0);
    await p.click('[data-act=next]');
    if (end) {
      assert(/wins!/.test(await p.innerText('h1')));
      assert.equal(await p.isVisible('.parade'), !o.calm);
      assert.equal(await p.isVisible('.confetti'), !o.calm);
      assert.equal(p.used.bad, 0);
      if (mode === 'spotify') assert(p.used.plays > turn);
      console.log('ok', o.name, turn + 1, 'turns', Object.keys(seen).join(' '));
      return;
    }
  }
  throw Error('no winner');
}
async function setup(browser, port) {
  const p = await open(browser, port, 'preview', { name: 'setup' });
  await p.click('[data-act=start]');
  assert(/at least two/.test(await p.innerText('.ground .msg')));
  await addAll(p, ['<b>A', '  ', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']);
  assert.equal(await p.locator('.popper').count(), 10);
  assert(await p.isDisabled('#name'));
  await tap(p, '[data-look="9"]');
  await p.click('[data-del="9"]');
  assert.equal(await p.locator('.popper').count(), 9);
  assert(await p.isEnabled('#name'));
  await tap(p, '[data-look="0"]');
  await p.click('[data-color="1"]');
  await p.click('[data-eyes="3"]');
  await p.click('[data-xtra="4"]');
  await p.click('[data-act=done]');
  assert.deepEqual(
    await p.evaluate(() => {
      const [a, b] = cfg.players;
      return [a.c, a.e, a.x, b.c, new Set(cfg.players.map((q) => q.c)).size];
    }),
    [1, 3, 4, 0, 9],
  );
  const packs = async (l) => {
    await p.click('[data-panel=packs]');
    for (const k of l) await p.click(`[data-pack="${k}"]`);
    await p.click('[data-act=done]');
  };
  const on = await p.evaluate(() => [...cfg.packs]);
  await packs(on);
  assert(/no songs yet/.test(await p.innerText('.plan')));
  await p.click('[data-act=start]');
  assert(/need at least/.test(await p.innerText('.ground .msg')));
  await packs(on);
  await p.click('[data-panel=from]');
  await p.press('#from', 'ArrowRight');
  assert.equal(await p.innerText('.bigyear'), '1970');
  await p.keyboard.press('Escape');
  await p.click('[data-panel=goal]');
  await p.click('[data-goal="10"]');
  await p.click('[data-act=done]');
  assert(/from 1970 on, first to 10 songs/.test(await p.innerText('.plan')));
  await p.click('[data-panel=mode]');
  await p.click('[data-mode=spotify]');
  await p.fill('#cid', 'other');
  await p.click('[data-act=done]');
  await p.click('[data-act=start]');
  assert(/Log in to Spotify/.test(await p.innerText('.ground .msg')));
  await p.click('[data-panel=mode]');
  await p.click('[data-mode=preview]');
  await p.click('[data-act=done]');
  const sounds = () =>
    p.evaluate(() => {
      let n = 0;
      const f = SFX.pop;
      SFX.pop = () => {
        n++;
        f();
      };
      sfx('pop');
      SFX.pop = f;
      return n;
    });
  assert.equal(await sounds(), 1);
  await p.click('#mute');
  assert.equal(await sounds(), 0);
  await p.evaluate(() => {
    mute = false;
    for (const k in SFX) sfx(k);
    mute = true;
  });
  await p.reload();
  assert.equal(await sounds(), 0, 'mute is remembered');
  assert.equal(await p.locator('.popper').count(), 9);
  await p.evaluate(() => {
    localStorage.yw_cfg = JSON.stringify({
      names: ['Old', '', 'Two'],
      packs: ['world'],
      from: 1955,
      goal: 7,
      mode: 'preview',
      cid: '',
    });
  });
  await p.reload();
  assert.equal(await p.locator('.popper').count(), 2, 'old saved names');
  await p.evaluate(() => (localStorage.yw_cfg = JSON.stringify({ players: [{ n: 'A', c: 2, f: 3 }] })));
  await p.reload();
  assert.deepEqual(await p.evaluate(() => cfg.players[0]), { c: 2, e: 2, x: 1, n: 'A' }, 'old saved faces');
  const found = await p.evaluate(() => {
    const s = { a: 'Queen', t: 'Radio Ga Ga', y: 1984 },
      x = (title, date = '1984', album = 'The Works') =>
        !!pick([{ key: 'k' + title + date, title, artists: ['Queen'], album, date }], s);
    return [
      x('Radio Ga Ga'),
      x('Radio Ga Ga (Remastered 2011)', '2011'),
      x('Radio Ga Ga (Live)'),
      x('Radio Ga Ga - Remix'),
      x('Radio Ga Ga', '1999'),
      x('Radio Ga Ga', '1984', 'Live at Wembley'),
    ];
  });
  assert.deepEqual(found, [true, true, false, false, false, false]);
  assert.equal(p.used.bad, 0);
  console.log('ok setup');
}
(async () => {
  const srv = http
    .createServer((q, r) => {
      const f = q.url.split('?')[0].replace(/\/$/, '/index.html');
      fs.readFile(__dirname + f, (e, d) => {
        r.writeHead(e ? 404 : 200, { 'content-type': TYPES[f.slice(f.lastIndexOf('.'))] || 'text/plain' });
        r.end(d);
      });
    })
    .listen(0, '127.0.0.1');
  await new Promise((r) => srv.on('listening', r));
  const port = srv.address().port,
    browser = await chromium.launch({ channel: 'chrome' });
  const calm = { reducedMotion: 'reduce' },
    phone = { viewport: { width: 390, height: 844 } };
  // Run only some of them by name: node test.js "spotify"
  const play = (mode, opt) => [opt.name, () => game(browser, port, mode, opt)];
  const all = [
    ['setup', () => setup(browser, port)],
    play('preview', { name: 'preview', players: ['Anna', 'Ben'] }),
    play('spotify', { name: 'spotify', players: ['Anna', 'Ben'] }),
    play('preview', {
      name: 'preview, reduced motion, phone',
      calm: true,
      tap: true,
      ctx: { ...calm, ...phone },
      players: ['Anna', 'Ben', 'Cem'],
    }),
    play('spotify', {
      name: 'spotify, reduced motion',
      calm: true,
      ctx: calm,
      players: ['Anna', 'Ben', 'Cem'],
    }),
    play('preview', { name: 'live previews', live: true, calm: true, ctx: calm, players: ['Anna', 'Ben'] }),
  ];
  const only = process.argv.slice(2).filter((a) => a !== '--live');
  const jobs = all
    .filter(([name]) =>
      only.length ? only.includes(name) : name !== 'live previews' || process.argv.includes('--live'),
    )
    .map(([, run]) => run());
  assert(jobs.length, 'no test has that name');
  const bad = (await Promise.allSettled(jobs)).filter((x) => x.status === 'rejected');
  bad.forEach((x) => console.log('FAIL', x.reason.stack.slice(0, 900)));
  await browser.close();
  srv.close();
  process.exit(bad.length ? 1 : 0); // open connections would keep it alive
})();
