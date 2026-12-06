# 6. Open Questions & Licensing

## Open questions (genuinely unknown)

- Demo length, which puzzles/rooms it contained, and whether it differed
  from the retail release. [unknown]
- Names of characters, enemies/NPCs, items, and locations. [unknown]
- Control scheme and verb set (standard SCUMM-style vs. custom). [unknown]
- Whether the retail game exists in playable form anywhere; this archive
  cannot answer that. [unknown]
- Exact engine internals of `LogicHunk`/`DataHunk` (`.log`/`.dat`
  formats). [unknown]

## Provenance

`old-games.nfo` is tagged `old-games.ru` — a scene-release tag. The
archive is an unlicensed rip of a commercial demo. The DirectX
redistributables are Microsoft files under their own licenses; the
README/NFO are SouthPeak/scene material. None of it ships in `game/` or
`complete-games/` output — `clean_work.py` removes `src/` after the audit.

## Licensing of this project

- The wiki text is original analysis; claims are paraphrased, and
  verbatim quotes are limited to short factual lines (objective,
  requirements).
- The game in `game/` is wholly original: code, text, art (SVG/CSS), and
  audio (synthesized). No ripped assets.
- `LICENSE` in the game repo is MIT (per batch-config), covering only
  the original code and assets written for this project. It does not —
  and cannot — cover the underlying 1998 game, which remains
  SouthPeak Interactive property.

## Legal note

This is a private fan project. Do not redistribute the source archive or
present the remake as affiliated with SouthPeak Interactive or the Jules
Verne estate.
