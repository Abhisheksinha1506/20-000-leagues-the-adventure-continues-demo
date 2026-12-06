# 3. Engine & Technology

## SouthPeak adventure engine [stated]

`LAUNCH32.INI` identifies the runtime as SouthPeak's adventure engine:
`Producer=SouthPeak`, `CompanyName=SouthPeak Interactive LLC, Cary, NC,
USA`, `ProductionName=20KDemo`, `ProductionVersion=0.0`,
`ScreenResolutionWidth=640`, `ScreenResolutionHeight=480`,
`MegsRequired=40`, `ChangeResolution=Ask`.

```mermaid
graph TD
    CD["CD autorun<br/>AUTORUN.INF"] --> L["launch32.exe<br/>(launcher)"]
    L --> R["Runtime libraries<br/>svp*.dll, softmo32.dll,<br/>xvideoio.dll, svprende.dll,<br/>svpole.dll, svpdrv.dll,<br/>spirtsym.dll, svprun.dll,<br/>svpcursr.dll, svpcom.dll"]
    L --> O["OCX controls<br/>svpboo3.ocx, gametext.ocx"]
    R --> H["Hunks (data archives)"]
    H --> D["20KDemo.dat<br/>DataHunk"]
    H --> G["20KDemo.log<br/>LogicHunk"]
    H --> V["spatial.mpv<br/>ClipHunk (video)"]
    H --> M["rende.mco<br/>MCOHunk (21.5 MB)"]
    H --> C["cursor.agg<br/>CursorHunk"]
    H --> W["wav.agg / 20KDemhd.agg<br/>WAVHunk / HDWAVHunk"]
    H --> I["midi.agg<br/>MidiHunk"]
    H --> F["font.agg<br/>FontHunk"]
    H --> X["other.agg<br/>GenericHunk"]
    H --> DR["drama.agg ×2<br/>DramaticHunk"]
```

Notes on the hunk map (all [stated] from LAUNCH32.INI):

- `.AGG` = SouthPeak packed resource archives (per generated tech doc).
- `DataHunk`/`LogicHunk` are `.dat`/`.log` files — the demo's game data and
  script/logic payload, i.e. where puzzles and room flow would have lived.
- `ClipHunk` is `spatial.mpv` — full-motion video.
- `MCOHunk` `rende.mco` (21.5 MB) is likely pre-rendered media. [inferred]
- `Dramatic` entries both point to `drama.agg` (possibly a config quirk).
  [inferred]

## Platform requirements [stated, README.TXT]

- Windows 95; Pentium 133 MHz; 16 MB RAM (32 recommended)
- Quad-speed CD-ROM; 16-bit Windows-compatible sound card
- 2 MB VRAM; Microsoft-compatible mouse; ~40 MB temporary disk space
- DirectX 5 required — the demo auto-upgrades older versions; the
  redistributable tree in this archive is that DirectX 5 payload.
- Runs 640x480 in High Color; offers windowed mode only when color depth
  is High Color and resolution exceeds 640x480.
- Audio uses the Microsoft IMA ADPCM codec.

## What the engine implies for the remake [inferred]

- Point-and-click adventure: static 640x480 scenes, hotspot interaction,
  inventory, scripted logic (`LogicHunk`), video cutscenes (`ClipHunk`),
  MIDI+WAV audio, custom cursors.
- The remake targets the browser instead: DOM/CSS scenes, click hotspots,
  Web Audio for sound, localStorage for saves — same genre conventions,
  zero dependencies.
