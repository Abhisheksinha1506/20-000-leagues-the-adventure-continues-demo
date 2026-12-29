# 20,000 Leagues: The Adventure Continues (Demo)

> A point-and-click submarine escape adventure — restore the Nautilus and get out before Dakkar's sweep finds you.

A browser-based point-and-click adventure fan game inspired by the 1998
SouthPeak Interactive demo *20,000 Leagues: The Adventure Continues*.
You play a castaway crewman aboard Captain Dakkar's submarine: search the
ship, solve item-based puzzles, power the Nautilus back up, and reach the
escape trunk before the security sweep closes in. It is an original game
built on the documented concept of the demo — the source archive contains
only documentation and engine configuration, so every room, item, puzzle
and character is an original design.

![20-000-leagues-the-adventure-continues-demo Architecture](docs/architecture.svg)

<details>
<summary>Technical Architecture &amp; Audit Flowchart (Mermaid)</summary>

```mermaid
flowchart TB
    subgraph Entry["1. Entry & Interface (JavaScript/HTML)"]
        UI["game.js, scenes.js"]
    end
    subgraph Core["2. Audited Code Modules"]
        Logic["tone, msg, give, take"]
    end
    subgraph Data["3. State, Assets & Integrations"]
        Store["Three.js"]
        Audit["[AUDIT] No CI/CD workflow (.github/workflows)"]
    end
    UI -->|"Invokes / Events"| Logic
    Logic -->|"Reads / Writes"| Store
    Logic -.->|"Audit Finding"| Audit
```

</details>

## Overview

The original demo's only surviving gameplay statement is its objective:
get the Nautilus operational and escape Dakkar by moving to another
location. This remake turns that premise into a complete, playable loop:
explore five compartments of the submarine, combine inventory items to
restore engineering and command systems, and escape through the trunk.
The lose condition — a rising security sweep — keeps every session
tense. All art is drawn with inline SVG/CSS, all audio is synthesized
with the Web Audio API, and the whole game runs offline from a single
folder with no dependencies.

## Features

- Five explorable compartments: Airlock, Crew Quarters, Engine Room,
  Control Room, Escape Trunk.
- Point-and-click hotspot interaction with hover labels and a message log.
- Inventory system with item-on-item and item-on-hotspot combinations.
- Five-step puzzle chain: lock pick → crowbar → fuse → wrench → fuel →
  breaker panel → sonar/comms → trunk override code.
- Security sweep timer and alarm meter: wrong actions raise the alarm;
  let it max out and Dakkar's crew catches you.
- Win and lose endings with a debrief screen and replay.
- Title, briefing, pause, settings (volume, scanline filter) and game-over
  screens.
- localStorage save/resume of room, inventory, flags and timers.
- Fully self-contained: no build step, no external assets, works via
  `file://`.

## How to Play

**Objective:** restore the Nautilus and escape through the Escape Trunk
before the security sweep reaches 100%. Lose by letting the alarm fill —
Dakkar's patrol catches you and the run ends.

A session starts on the title screen; pick New Game (or Continue if a
save exists). Click hotspots to examine them; click an inventory item to
select it, then click a target to use it. Some hotspots need the right
item — the message log tells you when you're on the wrong track. Restore
aux power in the Control Room, read the sonar and comms, then enter the
override code at the Escape Trunk to win.

### Controls

| Action | Input |
|--------|-------|
| Examine / interact | Left click on a hotspot |
| Select inventory item | Left click the item in the bar |
| Use selected item | Left click a hotspot while item selected |
| Close message / modal | Click the message box or press Space |
| Pause / resume | Esc or Pause button |
| Save | Automatic on room change; also Save button |
| Mute audio | Speaker button or M key |

## Getting Started

### Requirements

Any modern browser (Chrome, Firefox, Safari, Edge). No install, no
server required.

### Run

```
open game/index.html
```

Or serve the folder:

```
cd game && python3 -m http.server 8000
# → http://localhost:8000
```

### Build from source

None — the game is plain HTML/CSS/JavaScript.

### Tests

```
node game/tests/smoke.js
```

See `docs/PLAYTEST.md` for the manual checklist.

## Game Content

Five rooms with a combined ~30 hotspots; 9 inventory items; 5 puzzles
that must be solved in dependency order; 2 endings (escape / caught).
All content is original design built on the documented premise — the
source material names no rooms, items, or puzzles. See
`wiki/05-original-game-design.md` for the design spec.

## Design Reference

`wiki/` is a knowledge base built from the surviving archive files
(readme, engine INIs, generated docs). Open `wiki/index.html` in a
browser for the rendered version. `docs/BUILD_PLAN.md` records scope,
architecture and milestones; `docs/KNOWN_ISSUES.md` lists honest
limitations.

## Project Structure

```
├── game/            playable game (index.html, css/, js/, tests/)
├── wiki/            design-reference knowledge base (markdown + index.html)
├── docs/            BUILD_PLAN.md, PLAYTEST.md, KNOWN_ISSUES.md
├── prototype/       (reserved for early prototypes)
├── README.md        this file
├── TODO.md          task tracker
├── DESCRIPTION.txt  one-line repo description
├── TOPICS.txt       GitHub topics
└── LICENSE          MIT (original code/assets only)
```

## Development

Edit `game/js/` directly — `data.js` holds rooms/items/puzzles as plain
objects, `game.js` holds the engine. Run `node game/tests/smoke.js` to
verify the game boots, plays a scripted session through a win, and loses
correctly. Tasks are tracked in `TODO.md`.

## Roadmap and Known Issues

Roadmap items live in `TODO.md` (more rooms, additional puzzle chains,
voice-free audio themes). Known issues are in `docs/KNOWN_ISSUES.md` —
currently: single difficulty, no gamepad support, sweep timer tuned for
short sessions.

## Background

*20,000 Leagues: The Adventure Continues* was a 1998 point-and-click
adventure demo published by SouthPeak Interactive for Windows 95, built
on SouthPeak's in-house engine (DirectX 5, .AGG resource archives,
640×480). A surviving archive of the demo contains its readme, engine
configuration files and generated documentation — but no game code or
assets. This project rebuilds the documented premise as an original
browser game.

## Credits and Acknowledgements

Inspired by the documented design of *20,000 Leagues: The Adventure
Continues* (SouthPeak Interactive, 1998) and the world of Jules Verne's
*20,000 Leagues Under the Sea*. No code, art, audio or text from the
original release is used. All visuals are original SVG/CSS; all audio is
synthesized at runtime.

## Disclaimer

This is an unofficial, non-commercial fan project. It is not affiliated
with, endorsed by, or connected to SouthPeak Interactive, Jules Verne's
estates, or any rights holder of the original game. All original
trademarks and names belong to their respective owners. This repository
contains no assets or code from the original release.

## License

MIT — see `LICENSE`. The license covers only the original code and
assets in this repository and grants no rights to the original game's
name, characters or other intellectual property.
