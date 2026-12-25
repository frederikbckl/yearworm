/* ---------- finding the right recording ---------- */
const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/ß/g, 'ss')
    .replace(/['’ʻ`´]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const flat = (s) =>
  norm(s)
    .replace(/\bpart\b/g, 'pt')
    .replace(/\bii\b/g, '2')
    .replace(/\bi$/, '1')
    .replace(/ /g, '');
function near(a, b) {
  if (a === b) return true;
  if (a.replace(/\D/g, '') !== b.replace(/\D/g, '')) return false;
  const n = Math.floor(Math.max(a.length, b.length) / 8);
  if (!n || Math.abs(a.length - b.length) > n) return false;
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++)
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = c;
  }
  return p[b.length] <= n;
}
const parts = (t) =>
  t
    .replace(/\s(feat\.?|ft\.?|featuring)\s/gi, '|feat ')
    .replace(/[()\[\]]|\s[-–—\/]\s/g, '|')
    .split('|')
    .map((x) => x.trim())
    .filter((x) => flat(x));
// Words that mark another performance than the original one
const OTHER =
  /\b(remix\w*|rmx|re ?mixed|mixed|mashup|live|unplugged|sessions?|acoustic|akustik|cover\w*|tribute|karaoke|instrumental|demo|re ?record\w*|re ?imagined|rework\w*|sped|slowed|nightcore|dub|bootleg|orchestral|symphonic|extended|club|vip)\b/;
const FINE = new Set(
  'remaster remastered digital digitally single album radio edit original version mono stereo mix explicit bonus track lp ep full length short video main us uk 7 inch theme the a and'.split(
    ' ',
  ),
);
// True if the title is the song itself, with nothing that points to a remix, live or new version
function sameSong(title, s) {
  const E = parts(s.t),
    C = parts(title);
  if (!C.length) return false;
  if (near(flat(title), flat(s.t))) return true;
  const main = parts(s.t.replace(/\(.*?\)/g, ' '))[0] || E[0],
    own = (x) => E.some((e) => near(flat(x), flat(e))) || near(flat(x), flat(s.t));
  if (!C.some((x) => near(flat(x), flat(main)) || near(flat(x), flat(s.t)))) return false;
  const want = new Set(norm(s.t).split(' '));
  return C.every((x) => {
    if (own(x)) return true;
    const n = norm(x),
      w = n.split(' ');
    if (OTHER.test(n)) return false;
    if (
      /^(feat|ft|featuring|with|from|mit|con|and)\b/.test(n) ||
      /\b(soundtrack|motion picture|theme from)\b/.test(n)
    )
      return true;
    if (w.length > 2 && w.filter((k) => want.has(k)).length / w.length >= 0.6) return true;
    const re = /\bremaster/.test(n);
    return w.every((k) => FINE.has(k) || (re && /^\d{4}$/.test(k)));
  });
}
// Only accept a recording that is dated like the original release, or is a remaster of it
function pick(list, s) {
  const A = flat(s.a.replace(/^The /, '')),
    blocked = store.get('blocked') || [];
  let best = null,
    score = 9;
  for (const x of list) {
    if (blocked.includes(x.key) || !sameSong(x.title, s)) continue;
    const al = norm(x.album || '');
    if (OTHER.test(al) && !OTHER.test(norm(s.t))) continue;
    const who = x.artists.map((a) => flat(a.replace(/^The /, ''))),
      is = (a) => a === A || a.startsWith(A) || (a.length > 3 && A.startsWith(a)),
      first = is(who[0]);
    if (!first && !who.some(is)) continue;
    const y = parseInt(x.date),
      d = y - s.y;
    let q;
    if (Math.abs(d) <= 1) q = Math.abs(d) + (first ? 0 : 0.5);
    else if (first && (!y || (d > 1 && /remaster/i.test(x.title)))) q = 3;
    else continue;
    if (q < score) {
      score = q;
      best = x;
    }
  }
  return best;
}
function jsonp(url) {
  return new Promise((res, rej) => {
    const n = 'cb' + Math.random().toString(36).slice(2),
      e = document.createElement('script');
    const end = () => {
      clearTimeout(t);
      e.remove();
      window[n] = () => {};
    };
    const t = setTimeout(() => {
      end();
      rej(Error('The preview service did not answer.'));
    }, 8000);
    window[n] = (d) => {
      end();
      delete window[n];
      res(d);
    };
    e.onerror = () => {
      end();
      rej(Error('Could not reach the preview service. Check the internet connection.'));
    };
    e.src = url + '&callback=' + n;
    document.head.append(e);
  });
}
async function findPreview(s) {
  const d = await jsonp(
    'https://itunes.apple.com/search?media=music&entity=song&limit=60&country=DE&term=' +
      encodeURIComponent(s.a + ' ' + s.t.replace(/[()]/g, '')),
  );
  return pick(
    d.results
      .filter((r) => r.previewUrl)
      .map((r) => ({
        key: 'i' + r.trackId,
        title: r.trackName,
        artists: [r.artistName],
        album: r.collectionName,
        date: r.releaseDate,
        src: r.previewUrl,
      })),
    s,
  );
}
