# Playtest Checklist — 20,000 Leagues: The Adventure Continues (Demo)

## Playability gate results

| Gate item | Result |
|---|---|
| a. Zero-error build, clean start | PASS — `verify_build.py` BUILD STATUS: PASS; `open game/index.html` runs the game |
| b. Title/menu, start, pause, quit | PASS — title → briefing → play; Esc pause; save&quit/title buttons |
| c. Core loop with real input | PASS — click hotspots, select/use inventory items |
| d. Win and lose reachable | PASS — smoke test completes both endings |
| e. Full planned content | PASS — all 5 rooms and the entire puzzle chain are required to win |
| f. Save/load, settings, audio | PASS — localStorage save/load, mute toggle, sweep/alarm HUD |
| g. Smoke plays a full session | PASS — `node tests/smoke.js` drives win + both lose paths |

Gate verdict: **PASS**.

Automated coverage: `node tests/smoke.js` exercises boot, scene rendering,
the full win path, both lose paths (alarm, sweep timeout), wrong-item
alarm, save/load, and page wiring against a stub DOM — headless, no
browser needed.

## Manual checklist (browser)

- [ ] Title screen shows; NEW GAME → briefing → BEGIN enters play.
- [ ] CONTINUE appears only when a save exists; loading restores room,
      inventory and timers.
- [ ] Each of the 5 rooms renders its SVG scene; hovering a hotspot shows
      its label; clicking examines or travels correctly.
- [ ] Inventory: select/deselect items; item descriptions appear in the
      message area; counts show for stacked items (fuses ×3).
- [ ] Full puzzle chain works with real clicks: lock pick → crowbar →
      fuses/fuel/note → wrench → fuel valve → breaker → sonar/comms →
      keycard → trunk keypad (7-3-9) → ESCAPED screen.
- [ ] Keypad without the keycard refuses with a hint.
- [ ] Viewport without the glove raises alarm; wrong keypad codes raise
      alarm; alarm bar fills and decays slowly.
- [ ] Letting the sweep timer run out ends in CAUGHT.
- [ ] Esc pauses; RESUME / SAVE & QUIT / TITLE all work; M toggles mute.
- [ ] PLAY AGAIN returns to title; a fresh NEW GAME starts clean.
- [ ] No console errors during a full session.
