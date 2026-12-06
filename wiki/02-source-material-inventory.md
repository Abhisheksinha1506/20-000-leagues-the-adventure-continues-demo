# 2. Source Material Inventory

Everything extracted from `inbox/20000-leagues-demo.zip` (after expanding
the two nested archives) and what each item proves.

## Top level

| Path | Type | What it is |
|---|---|---|
| `20000-leagues-demo-original-documents.zip` | archive | Nested zip → `documents/` |
| `20000-leagues-demo-original-source-code.zip` | archive | Nested zip → `source-code/` |
| `Documentation/*.docx` (8 files) | generated docs | Machine-generated analysis of the demo; mostly "Unknown" on gameplay |

## `documents/`

| Path | Evidence |
|---|---|
| `README.TXT` | [stated] Demo readme: objective, requirements, install, troubleshooting, SouthPeak contacts |
| `old-games.nfo` | [stated] Scene-release NFO tagged `old-games.ru`; artwork only, no game facts |
| `20KDEMO/SETUP/REDIST/DIRECTX/**` | [stated] Microsoft DirectX 5 redistributable: INF driver databases, VxDs, DLLs, `DDHELP.EXE`, `LICENSE.TXT` files |

## `source-code/`

| Path | Evidence |
|---|---|
| `AUTORUN.INF` | [stated] `open=20KDemo\launch32.exe` — CD autorun launches the demo |
| `20KDEMO/LAUNCH32.INI` | [stated] Engine manifest: production name/version, resolution, runtime DLLs, hunk archive map, OCX controls |
| `20KDEMO/CORE/CORE.INI` | [stated] MFC/MSVCRT dependency versions, OCX path |
| `20KDEMO/SETUP/REDIST/DIRECTX/**` | [stated] Second copy of the DirectX 5 redistributable tree |

## File-type summary of the full supplied set

Per the generated docs (which counted 321 files / 324.1 MB in the original
release folder): `.dll` ×100, `.drv` ×56, `.inf` ×54, `.vxd` ×49,
`.ini` ×13, `.exe` ×10, `.agg` ×7 (~206 MB), `.acv`/`.csp` cursor files,
`.ocx` ×2, `.uc` ×2, `.mco` ×1 (21.5 MB), `.dat`/`.log`/`.bmp` singles.

What survives *in this zip* is only the config/doc subset; all `.agg`,
`.mco`, `.uc`, `.acv/.csp`, executables and media are absent.

## The generated `.docx` documents

Eight files prepared 2026-11-29 from the supplied material:

- `game-overview` — identifies the game, lists surviving material.
- `how-to-play` — generic steps; controls, rounds, scoring all Unknown.
- `levels-and-progression` — no named levels found; only filename hints.
- `characters-items-and-enemies` — no named characters/items identified.
- `ai-and-behavior` — no AI evidence; states no code/design notes survive.
- `technical-reference` — SouthPeak engine, .AGG archives, DirectX 5.
- `recovery-and-playability` — file inventory by type; not verified playable.

These docs are treated as secondary evidence: they describe the demo but
add little beyond the primary files above.
