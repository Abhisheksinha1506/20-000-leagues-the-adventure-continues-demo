# TODO — 20,000 Leagues: The Adventure Continues (Demo)

## Engine
- [x] Room/hotspot renderer with SVG scenes — wiki/05
- [x] Inventory + item-use resolution — wiki/05
- [x] Message log, hover labels — wiki/05
- [x] Title/pause/settings/game-over flow — wiki/05
- [x] Web Audio synth SFX + mute — wiki/05
- [x] localStorage save/resume — wiki/05

## Mechanics
- [x] Puzzle chain (pick→crowbar→fuse→wrench→fuel→power→code→escape) — wiki/05
- [x] Security sweep timer + alarm lose condition — wiki/05
- [x] Win/lose endings with debrief — wiki/05

## Content
- [x] 5 rooms, ~30 hotspots, 9 items — wiki/05
- [ ] Additional optional rooms (mess hall, lab) — depends on engine stability
- [ ] More inventory items / red-herring puzzles — depends on core loop

## QA
- [x] Node smoke test (boot → win path → lose path) — docs/PLAYTEST.md
- [x] Manual playtest checklist — docs/PLAYTEST.md
- [ ] Balance pass on sweep timer difficulty

## Packaging
- [x] Self-contained static build, file:// runnable
- [x] README/DESCRIPTION/TOPICS/LICENSE finalized

## Open design decisions
- Sweep timer duration and alarm weights are tuned by feel; revisit after playtesting.
- Whether to add a second difficulty (relaxed sweep) — undecided.
