# 5. Original Game Design

This page specifies the playable fan remake in `game/`. **Every element
below is an original design decision** — the source material documents
only the premise (Nautilus, Dakkar, escape, point-and-click adventure).
Nothing here claims to reproduce the lost demo.

## Premise

You are a castaway crewman aboard the Nautilus. Captain Dakkar has sealed
the vessel and is running it on emergency power. Restore the ship's
systems in order, then reach the escape trunk before Dakkar's security
sweep completes.

## Structure

Five compartments, explored point-and-click (click a hotspot to examine;
select an inventory item, then click a hotspot to use it):

```mermaid
graph LR
    A["Airlock / Entry"] --> B["Crew Quarters"]
    A --> C["Engine Room"]
    B --> D["Control Room"]
    C --> D
    D --> E["Escape Trunk"]
```

## Puzzle chain (dependency order)

1. **Crowbar** (Quarters locker, needs `lock pick` found in Airlock desk)
   → opens locker → **fuse**
2. **Wrench** (Engine Room, on the workbench)
   → used on the **fuel line valve** → fuel flows
3. **Fuse ×3** placed in Control Room breaker panel → **aux power**
4. With aux power: **sonar console** reveals Dakkar's patrol timer;
   **comms log** gives the trunk override code (found as a note in
   Quarters)
5. **Escape Trunk**: enter override code → win (escape pod launches)

## Lose condition

Dakkar's **security sweep** is a timer shown on the HUD. Certain actions
(brute-forcing the trunk, breaking the viewport without a glove) raise
**alarm**; if alarm reaches 100% the sweep catches you → game over →
retry from last save. The sweep timer also ticks down slowly during
exploration, so dawdling is risky.

## Presentation

- 640×480-feel retro layout, dark steel palette, monospace/terminal text.
- SVG/CSS-drawn room scenes (no external assets).
- Inventory bar, hotspot hover labels, message log.
- Title screen → briefing → game → win/lose screens; pause menu;
  settings (volume, scanlines toggle); localStorage save/resume.
- Web Audio bleeps/hums, all synthesized; mute control.

## Content scope

Every puzzle above is required content (playability gate item e). No
optional filler puzzles ship in v1.
