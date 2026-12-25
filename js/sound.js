/* ---------- sound ---------- */
const audio = new Audio();
audio.onended = () => {
  playing = false;
  paintPlay();
};
let started = false;
function mask() {
  if ('mediaSession' in navigator && window.MediaMetadata)
    navigator.mediaSession.metadata = new MediaMetadata({ title: 'Mystery song', artist: 'Yearworm' });
}
function stop() {
  audio.pause();
  if (player) player.pause().catch(() => {});
  playing = false;
  started = false;
}
async function toggle(restart) {
  err = '';
  try {
    if (G.mode === 'preview') {
      if (playing && !restart) {
        audio.pause();
        playing = false;
      } else {
        if (restart || !started) audio.currentTime = 0;
        await audio.play();
        playing = true;
        mask();
      }
    } else {
      player.activateElement();
      if (!started || restart) {
        await api('PUT', '/me/player/play?device_id=' + device, { uris: [track.uri], position_ms: 0 });
        playing = true;
      } else {
        await player.togglePlay();
        playing = !playing;
      }
    }
    started = true;
  } catch (e) {
    err = e.message;
    render();
  }
  paintPlay();
}
function paintPlay() {
  app.classList.toggle('playing', playing);
  const b = $('#play');
  if (b) b.textContent = playing ? 'Pause' : started ? 'Keep playing' : 'Play the song';
  moods();
}

/* ---------- sound effects ---------- */
let mute = !!store.get('mute'),
  ac = null;
function tone(f, at = 0, d = 0.15, to = f, type = 'triangle', v = 0.16) {
  const t = ac.currentTime + at,
    o = ac.createOscillator(),
    g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(to, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + d);
}
const SFX = {
  pop() {
    tone(320, 0, 0.1, 640);
  },
  tick() {
    tone(1100, 0, 0.03, 900, 'square', 0.04);
  },
  right() {
    [523, 659, 784].forEach((f, i) => tone(f, i * 0.09, 0.3));
    if (!calm()) tone(420, 1.15, 0.3, 90, 'sine', 0.4);
  }, // chord, then the gulp
  wrong() {
    tone(300, 0, 0.25, 260, 'sawtooth', 0.09);
    tone(240, 0.25, 0.9, 60, 'sawtooth', 0.09);
  },
  steal() {
    tone(250, 0.3, 1.2, 1300, 'sine', 0.2);
    tone(880, 1.6, 0.2);
  },
  win() {
    [523, 523, 523, 698, 880, 784, 880, 1047].forEach((f, i) =>
      tone(f, [0, 0.13, 0.26, 0.4, 0.62, 0.84, 0.97, 1.1][i], i > 6 ? 0.9 : 0.22),
    );
  },
};
function sfx(k) {
  if (mute) return;
  ac ??= new AudioContext();
  ac.resume();
  SFX[k]();
}
const muteBtn = $('#mute');
function paintMute() {
  muteBtn.textContent = mute ? '🔇' : '🔊';
  muteBtn.setAttribute('aria-pressed', mute);
}
muteBtn.onclick = () => {
  mute = !mute;
  store.set('mute', mute);
  paintMute();
  sfx('pop');
};
paintMute();
