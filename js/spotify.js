/* ---------- Spotify (PKCE login + in-page player) ---------- */
const redirect = () => location.origin + location.pathname;
const hosted = () => location.protocol === 'https:' || location.hostname === '127.0.0.1';
let player = null,
  device = null;
const b64 = (b) =>
  btoa(String.fromCharCode(...new Uint8Array(b)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
async function login() {
  const v = b64(crypto.getRandomValues(new Uint8Array(48))),
    st = b64(crypto.getRandomValues(new Uint8Array(12)));
  store.set('pkce', { v, st });
  const ch = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)));
  location.href =
    'https://accounts.spotify.com/authorize?' +
    new URLSearchParams({
      client_id: cfg.cid,
      response_type: 'code',
      redirect_uri: redirect(),
      scope:
        'streaming user-read-email user-read-private user-modify-playback-state user-read-playback-state',
      code_challenge_method: 'S256',
      code_challenge: ch,
      state: st,
    });
}
async function tokenReq(p) {
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    body: new URLSearchParams({ client_id: cfg.cid, ...p }),
  });
  const d = await r.json();
  if (!r.ok) throw Error('Spotify login failed: ' + (d.error_description || d.error) + '. Log in again.');
  const o = store.get('tok') || {};
  store.set('tok', {
    a: d.access_token,
    r: d.refresh_token || o.r,
    x: Date.now() + (d.expires_in - 90) * 1000,
    cid: cfg.cid,
  });
}
async function token() {
  let t = store.get('tok');
  if (!t || t.cid !== cfg.cid) throw Error('Log in to Spotify first.');
  if (Date.now() > t.x) {
    await tokenReq({ grant_type: 'refresh_token', refresh_token: t.r });
    t = store.get('tok');
  }
  return t.a;
}
async function api(m, path, body) {
  const r = await fetch('https://api.spotify.com/v1' + path, {
    method: m,
    headers: { Authorization: 'Bearer ' + (await token()), 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (!r.ok) {
    let d = '';
    try {
      d = (await r.json()).error.message;
    } catch (e) {}
    throw Error(
      'Spotify says: ' +
        (d || r.status) +
        (r.status === 403 ? ' (needs Premium, and the account must be allowed in your Spotify app)' : ''),
    );
  }
  const x = await r.text();
  try {
    return JSON.parse(x);
  } catch (e) {
    return null;
  }
}
let connecting = null;
function connect() {
  if (device) return Promise.resolve();
  if (connecting) return connecting;
  connecting = new Promise((res, rej) => {
    const t = setTimeout(
      () => rej(Error('The Spotify player did not start. Use Chrome, or switch to previews.')),
      15000,
    );
    const fail = (e) => {
      clearTimeout(t);
      rej(Error('Spotify player: ' + e.message));
    };
    const make = () => {
      player = new Spotify.Player({
        name: 'Yearworm',
        volume: 0.8,
        getOAuthToken: (cb) => token().then(cb).catch(fail),
      });
      player.addListener('ready', (e) => {
        device = e.device_id;
        clearTimeout(t);
        res();
      });
      player.addListener('not_ready', () => {
        device = null;
        connecting = null;
      });
      for (const k of ['initialization_error', 'authentication_error', 'account_error'])
        player.addListener(k, fail);
      player.addListener('player_state_changed', (s) => {
        if (s && playing === s.paused) {
          playing = !s.paused;
          paintPlay();
        }
      });
      player.connect();
    };
    if (window.Spotify) make();
    else {
      window.onSpotifyWebPlaybackSDKReady = make;
      const e = document.createElement('script');
      e.src = 'https://sdk.scdn.co/spotify-player.js';
      e.onerror = () => fail(Error('could not load'));
      document.head.append(e);
    }
  });
  connecting.catch(() => {
    connecting = null;
  });
  return connecting;
}
async function findSpotify(s) {
  const go = async (q) =>
    pick(
      (await api('GET', '/search?type=track&limit=10&q=' + encodeURIComponent(q))).tracks.items
        .filter(Boolean)
        .map((x) => ({
          key: x.uri,
          title: x.name,
          artists: x.artists.map((a) => a.name),
          album: x.album && x.album.name,
          date: x.album && x.album.release_date,
          uri: x.uri,
        })),
      s,
    );
  const t = s.t
    .replace(/[()":]/g, ' ')
    .replace(/ +/g, ' ')
    .trim();
  return (
    (await go(`track:${t} artist:${s.a} year:${s.y - 1}-${s.y + 1}`)) ||
    (await go(`${s.a} ${t} year:${s.y - 1}-${s.y + 1}`)) ||
    (await go(s.a + ' ' + t))
  );
}
