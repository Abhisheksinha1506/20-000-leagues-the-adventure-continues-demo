# BUILD_PLAN — 20,000 Leagues: The Adventure Continues (Demo)

## Scope

Original browser game on the documented premise (point-and-click
adventure; get the Nautilus operational and escape Dakkar). Full
playability-gate scope: title → briefing → 5 rooms → puzzle chain →
win/lose endings → debrief. No demo/placeholder content.

## Platform & stack

- Static site: `game/index.html` + `game/css/style.css` + `game/js/*.js`
- Vanilla JS (ES2020), inline SVG scenes, Canvas-free DOM rendering
- Web Audio API for synthesized SFX/ambience
- localStorage for saves
- Node 18 for the smoke test only (`game/tests/smoke.js`, DOM-stubbed)

## Architecture

- `js/data.js` — declarative content: rooms, hotspots, items, puzzle rules,
  texts. Pure data, no DOM.
- `js/game.js` — engine: state machine (title/briefing/play/pause/
  gameover/win), inventory, hotspot hit-testing via SVG `<g>` elements,
  alarm/sweep timers, save/load, audio.
- `js/scenes.js` — per-room SVG scene builders returning DOM nodes.
- `index.html` — shell: HUD (sweep/alarm/inventory/message log), screens.

## Milestones

1. **M1 — Shell + navigation**: title/briefing/pause screens, room
   switching, HUD. Acceptance: click through rooms, pause/resume works.
2. **M2 — Interaction**: hotspots, examine text, inventory select/use,
   item flags. Acceptance: every hotspot responds; items combine.
3. **M3 — Puzzle chain + endings**: full dependency chain, sweep/alarm,
   win/lose, debrief. Acceptance: both endings reachable; smoke test
   plays a full win and a forced loss.
4. **M4 — Polish + QA**: audio, settings, save/resume, PLAYTEST.md,
   KNOWN_ISSUES.md, verify_build PASS.

## Test approach

- `game/tests/smoke.js`: stubs `document`/`window`/`localStorage`, loads
  data.js + game.js + scenes.js, simulates a full winning session and a
  losing session; fails on exceptions, soft-locks, or missing endings.
- Manual checklist in `docs/PLAYTEST.md`.

## Original-asset plan

All visuals are hand-authored inline SVG/CSS (no external images).
Audio is synthesized (oscillator/noise-based bleeps, hum, alarm). Text is
original. No ripped or copyrighted material.

## Labeled original decisions

Room names, item names, puzzle sequence, codes, timers, and all writing
are original (see wiki/05). The only borrowed facts: title, premise,
objective sentence (paraphrased in README/wiki).
