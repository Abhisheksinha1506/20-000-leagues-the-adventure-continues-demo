# 1. Overview

## Identity

| Field | Value | Evidence |
|---|---|---|
| Title | *20,000 Leagues: The Adventure Continues* (demo) | [stated] README.TXT, LAUNCH32.INI |
| Developer/Publisher | SouthPeak Interactive LLC, Cary, NC | [stated] README.TXT, LAUNCH32.INI (`Producer=SouthPeak`) |
| Copyright | (c) 1998 SouthPeak Interactive LLC, all rights reserved | [stated] README.TXT |
| Platform | Windows 95, DirectX 5, 640x480 High Color | [stated] README.TXT, LAUNCH32.INI |
| Requirements | Pentium 133 MHz, 16 MB RAM (32 recommended), quad-speed CD-ROM, 16-bit sound card, 2 MB VRAM, ~40 MB temp disk | [stated] README.TXT |
| Genre | Point-and-click adventure | [stated] generated docs; consistent with engine |
| Project type | Documentation archive — **not runnable**; no executables or game data survive | [stated] file inventory |

## What the demo is

A demo build of a nautical adventure game based on Jules Verne's *20,000
Leagues Under the Sea*. The player is aboard the submarine Nautilus, which
is in the custody of Captain Dakkar (Captain Nemo). The stated objective
is verbatim [stated, README.TXT]:

> "Your objective is to get the Nautilus operational and escape Dakkar by
> moving to another location."

The demo was distributed on CD (autorun → `20KDEMO\launch32.exe`) and used
SouthPeak's proprietary adventure engine: a launcher (`launch32.exe`)
loading runtime libraries (`svp*.dll`, `softmo32.dll`, `xvideoio.dll`,
`svprende.dll`, `svpole.dll`, `svpdrv.dll`, `spirtsym.dll`, `svprun.dll`,
`svpcursr.dll`, `svpcom.dll`) plus OCX controls (`svpboo3.ocx`,
`gametext.ocx`) and "hunk" data archives (`.AGG`, `.MPV`, `.MCO`, `.UC`).
[stated, LAUNCH32.INI]

## What this archive contains

- Generated documentation (`Documentation/*.docx`, 8 files) describing the
  demo — mostly inconclusive about gameplay.
- `documents/` — README.TXT, old-games.nfo scene tag, DirectX redistributable
  drivers/licenses.
- `source-code/` — engine config INIs (LAUNCH32.INI, CORE.INI, AUTORUN.INF)
  and the DirectX 5 redistributable tree.

**Missing:** `20KDEMO.EXE`, `launch32.exe`, all `.AGG` resource archives,
video (`*.MPV`/`*.MPI`), and any game logic or asset describing puzzles,
characters, or rooms. The original full release was ~324 MB / ~321 files;
this zip retains ~1.4 MB of configs and docs.

## Result

Nothing here can be launched. The archive's value is as evidence for a
**fan remake**: the documented premise (Nautilus, Dakkar, escape by
moving to another location, point-and-click adventure) is enough to build
an original playable game, which is what `game/` in this project is.
