# MELTLINE CURLING — 10 ends, 16 stones, 1 brush that bends the ice

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/1asaaa/meltline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/1asaaa/meltline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**One-sentence mechanic: sweeping doesn't just speed your stone up — it melts a glowing
MELTLINE into the sheet, and every later stone that rides that line bends along it and
glides farther, so the route you brush early can be exploited — or hijacked — all end long.**

A complete, offline, single-file curling match: 10 ends, 8 stones per team per end
(16 stones), hammer rules, a named AI skip at 3 difficulties, 2-player same-keyboard
mode, and a quick 4-end mode. No network, no CDN, no fonts, no images — open one HTML
file and play.

![Title and full sheet](screenshots/1-title-sheet.jpg)
![A stone rides the glowing meltline while sweepers brush](screenshots/2-meltline-bend.jpg)
![House battle with both teams' stones and the scoreboard](screenshots/3-house-battle.jpg)
![AI aiming with predicted curl over the meltline](screenshots/4-ai-aim.jpg)

## How to play

- **Aim** with the mouse — the dotted line predicts the curl, including meltline bends.
- **Q / W / E** choose curl left / straight / right. Arrow keys fine-tune aim and power.
- **Hold mouse** to charge power (the meter sweeps up and down), **release** to throw.
  Rough guide: ~40% guard, ~50–55% draw to the button, 85%+ takeout.
- **Sweep** while your stone slides: hold **SPACE** or drag the mouse fast. Sweeping
  cuts friction *and* lays a permanent glowing meltline ahead of the stone.
- **P** pause, **R** restart, **S** sound on/off (WebAudio-synthesized, no audio files).
- Buttons switch AI difficulty (Rookie Rue / Club Cara / Skip Solveig), 2P mode,
  quick 4-end mode, restart, pause and sound.

## The meltline

Brushed ice stays brushed. A meltline segment glows amber with direction arrows for the
rest of the end. Any stone crossing it has its velocity rotated toward the line's
direction and its friction roughly halved — it visibly bends and runs long. Draw a
curved highway into the house on stone 2, then ride it on stone 14. But your opponent
can ride it too, and a takeout stone that catches your line may bend away from its
target. The AI sweeps and lays meltlines of its own.

## Rules implemented

- 10 ends (or 4 in quick mode), 8 stones per team per end, alternating throws.
- **Hammer**: the team that scores loses hammer next end; a blank end keeps hammer.
- **Scoring**: only the team with the stone closest to the button scores — one point
  per stone closer than the opponent's best, stones in the house only.
- **Hog line**: a thrown stone that stops short of the far hog line without hitting
  anything is removed. Stones past the back line or off the sides are out.
- **Free guard zone (simplified)**: during the first four stones of an end, an opponent
  guard removed by a takeout is restored to its spot and the offending stone is removed.
- Physics: friction, curl that grows as the stone slows, elastic stone–stone collisions,
  guards, draws and takeouts all emerge from the simulation. The last throw's trail
  stays on the ice as a replay trace.

## Modes

- **Vs AI** — Rookie Rue, Club Cara or Skip Solveig; the AI calls draws and takeouts,
  sweeps, and lays meltlines.
- **2 players, same keyboard/mouse** — Red vs Yellow, hot-seat.
- **Quick 4** — a 4-end match.

## Run it

Open `game/index.html` in any desktop browser. That's it — fully offline, single file,
inline CSS/JS, zero external requests. Screenshot/demo states: append `#demo1` …
`#demo4` to the URL.

## Self-check

`node tools/test.mjs` verifies the game file exists, contains no external URLs, and
that the key systems (meltline, hammer, scoring, AI, demo states) and all four
screenshots are present.

## License

MIT — see `LICENSE`.
