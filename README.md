# Yearworm

A music timeline party game. Hear a song, place it in your worm by year, and be the first to grow a full worm.

**Play: https://frederikbckl.github.io/yearworm/**

## How it works

- 2 to 10 players share one screen. Everyone starts with one song and 2 worm tokens.
- On your turn a mystery song plays. Put it where it belongs in your worm.
- Right: the worm grows. Wrong: the song is gone.
- Name title and artist to earn a token. Pay 1 to skip a song, or 2 to see its decade.
- Veto: before the reveal, tap your worm's face and put your marker in another spot. It costs 1 token. If the active player is wrong and the veto is right, the song is stolen.

## Sound

- **30-second previews**: no login needed.
- **Spotify, full songs**: needs Premium. Create an app at https://developer.spotify.com/dashboard, add the redirect URI shown in the setup, and paste its Client ID.

The game plays the original recording and leaves out remixes, live and new versions.

## Run it locally

There is no build step: open `index.html`, or run a local server, which the Spotify login needs.

```
python3 -m http.server 8888 --bind 127.0.0.1
```

Then open http://127.0.0.1:8888/

## Where things are

| File | What it does |
| --- | --- |
| `index.html`, `style.css` | Page skeleton and all styling |
| `js/songs.js` | The songs and packs. Add songs here |
| `js/worm.js` | Draws the cartoon worms: eyes, extras, moods, movement |
| `js/state.js` | Shared helpers, saved data, player colors |
| `js/recordings.js` | Finds the original recording |
| `js/spotify.js` | Spotify login and player |
| `js/sound.js` | Music playback, sound effects, mute |
| `js/game.js` | The rules: turns, vetoes, steals, winning |
| `js/menu.js` | The menu and its panels |
| `js/turn.js` | A turn, the scoreboard, and the winner screen |
| `js/animations.js` | Year spin, swallow, steal, drop, confetti |
| `fonts/` | Bagel Fat One and Rubik, both under the SIL Open Font License |
| `js/input.js` | Taps, typing, dragging, and starting the game |

The scripts are plain files that share one scope, so their order in `index.html` matters.

## Test

Plays full games in both sound modes in Chrome, with the music services stubbed. It takes about a minute and a half. Add `--live` for one more game on the real preview service, or a test's name to run only that one, like `node test.js setup`.

```
npm i -g playwright
NODE_PATH=$(npm root -g) node test.js
```
