# MELTLINE CURLING — 10 ends, 16 stones, 12 challenges, 1 brush that bends the ice

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/1asaaa/meltline-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/1asaaa/meltline-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**One-sentence mechanic: sweeping doesn't just speed your stone up — it melts a glowing
MELTLINE into the sheet, and every later stone that rides that line bends along it and
glides farther, so the route you brush early can be exploited — or hijacked — all end long.**

A complete, offline, single-file curling game: a 10-end match (8 stones per team per
end, 16 stones) with hammer rules, a named AI skip at 3 difficulties, 2-player
same-keyboard mode, a quick 4-end mode — plus a **12-challenge puzzle mode** of preset
shots (around the guard, double takeout, ride the line, hijack the line, the freeze…)
with tries, throws-left and a 12-box progress grid. Every meltline ride is counted live
as a **BEND**, and riding a line the other team brushed is a **⚡ HIJACK** — both shown
in the side panel and as popups on the ice. No network, no CDN, no fonts, no images —
open one HTML file and play.

![Title and full sheet](screenshots/1-title-sheet.jpg)
![A stone rides the glowing meltline, BEND +1 popup, sweepers brushing](screenshots/2-meltline-bend.jpg)
![Challenge mode: #7 Hijack the Line, 6/12 done, progress grid and goal panel](screenshots/3-challenge-mode.jpg)
![AI aiming with predicted curl over the meltline, tied 7-7 in end 9](screenshots/4-ai-aim.jpg)

## How to play

- **Aim** with the mouse — the dotted line predicts the curl, including meltline bends.
- **Q / W / E** choose curl left / straight / right. Arrow keys fine-tune aim and power.
- **Hold mouse** to charge power (the meter sweeps up and down), **release** to throw.
  Rough guide: ~40% guard, ~50–55% draw to the button, 85%+ takeout.
- **Sweep** while your stone slides: hold **SPACE** or drag the mouse fast. Sweeping
  cuts friction *and* lays a permanent glowing meltline ahead of the stone.
- **P** pause, **R** restart, **S** sound on/off (WebAudio-synthesized, no audio files).
- **C** (or the ★ CHALLENGES 12 button) enters/leaves Challenge mode; **N** / NEXT ▶
  skips to the next challenge, RETRY restarts the current one.
- Buttons switch AI difficulty (Rookie Rue / Club Cara / Skip Solveig), 2P mode,
  quick 4-end mode, restart, pause and sound.

## The meltline

Brushed ice stays brushed. A meltline segment glows amber with direction arrows for the
rest of the end. Any stone crossing it has its velocity rotated toward the line's
direction and its friction roughly halved — it visibly bends and runs long. Draw a
curved highway into the house on stone 2, then ride it on stone 14. But your opponent
can ride it too, and a takeout stone that catches your line may bend away from its
target. The AI sweeps and lays meltlines of its own.

The bend is scored, not just shown: each time a stone enters a meltline it counts one
**BEND** for that team (popup on the ice, running total in the side panel:
`BENDS RED n · YEL n`). Entering a line brushed by the *other* team is a **⚡ HIJACK**
— popup, sound, and its own counter — so stealing the opponent's highway is a visible,
countable play, in matches and in challenges alike.

## Challenge mode — 12 preset shots

Press **★ CHALLENGES 12** (or **C**). You are always RED; each challenge presets the
stones (and sometimes a meltline) and gives you 1–2 throws:

1. **First Draw** — stop inside the target ring around the button.
2. **Beat the Counter** — finish closer than yellow's stone.
3. **Around the Guard** — curl past a centre guard, finish closest.
4. **Takeout and Stay** — remove yellow, stay in the house.
5. **Double Takeout** — one stone clears both yellows.
6. **Ride the Line** — use the pre-brushed meltline (1+ BEND), stop in the house.
7. **Hijack the Line** — ride *yellow's* line (a real HIJACK) and finish closest.
8. **The Freeze** — stop touching-close to the yellow stone.
9. **Two in the House** — two throws, two reds counting.
10. **Split the Guards** — thread the port between two guards, finish closest.
11. **Clear the House** — two throws, no yellow left in the house.
12. **The Button, Exactly** — guard, counters and a meltline; stop on the button.

The HUD shows challenge number, try count, throws left, a 12-box progress grid and the
goal in the side panel (button/freeze targets get a dashed green ring). Success marks
the box ✓ and auto-advances to the next unfinished challenge; running out of throws
retries the same challenge with the try counter incremented. NEXT ▶ skips, RETRY
restarts, ★ CHALLENGES 12 / **C** returns to the match. Challenge progress lives for
the session (single file, no storage).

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
- **★ Challenges 12** — the preset-shot puzzle mode above.

## Run it

Open `game/index.html` in any desktop browser. That's it — fully offline, single file,
inline CSS/JS, zero external requests. Screenshot/demo states: append `#demo1` …
`#demo4` to the URL — `#demo1` title sheet, `#demo2` meltline bend with BEND popup,
`#demo3` Challenge mode (#7 Hijack the Line, 6/12 done), `#demo4` AI aim in a tied
end 9. Demo states are frozen scenes for screenshots; remove the hash to play.

## Self-check

`node tools/test.mjs` verifies the game file exists, contains no external URLs, and
that the key systems (meltline, hammer, scoring, AI, demo states) and all four
screenshots are present — and it also *runs* the game logic headlessly: all 12
challenges load, success/failure judgement, auto-advance, retry/try counting,
two-throw flow, BEND and HIJACK counting, and that the original match still advances.

## License

MIT — see `LICENSE`.
