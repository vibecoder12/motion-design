# Motion Design — Project Instructions

This project builds **narrated, scored demo films** in HTML (a live 1920×1080
DOM animation that gets *recorded* into an MP4). We are generalizing the approach
into a reusable system across multiple brand projects.

## Read this first
**`system/START HERE.md`** — the front door: current status, file map, and what to
do for common asks. Read it at the start of every session.
Then **`system/Demo Film Playbook.md`** — the canonical guide (input spec, process,
engine contracts, the seven axes §4a, the **Video Ingest Ritual §4c**, audio, export,
roadmap). Both are **living documents** — update them when something was unclear or
a pattern recurred. Natural Currency was the first worked example; **Frondex** is
the current one (`Frondex Film.html` = the assembled cut).

## Core conventions (don't relearn these each time)
- **VO leads the pace.** Generate voiceover first; retime visuals to its phrase
  boundaries. Never force the VO to fit pre-baked durations.
- **Premium = slow.** `easeInOutCubic`/`easeOutCubic`, generous holds, no bounce.
- **Don't narrate twice.** Remove on-screen captions that the VO speaks.
- **Scenes are pure functions of time** → `{ s, cues, cursor }`; screens render a
  per-frame **state object `s`**. Add a scene = one entry in the `SCENES` registry
  in `nc-app.jsx` (`{ id, name, short, duration, render }`).
- **Cataloging a reference video → analyze all SEVEN AXES** (playbook §4a), not just
  "techniques": medium/render · camera · composition · material · object-behavior ·
  environment/lighting · pacing-structure. A flat list of named effects misses whole
  dimensions (e.g. a 3D film's power is material + camera + environment).
- **Motion techniques** live in `motion-techniques.jsx` (`window.MT`) — composable,
  brand-agnostic, functions of time + palette. ~29 built across 6 registers, with a
  machine-readable `MT.CATALOG` (+ `MT.pick`, and `MT.EZ` incl. `spring`/`outBounce`).
  **Add a technique + its catalog entry whenever a project invents one** (the ritual).
- **Reference videos:** run the **Video Ingest Ritual** (playbook §4c) — extract
  frames via `run_script`, analyze the 7 axes, catalog, build, demo, update playbook.
- **Sequencing a film:** a `SCENES` registry + a Sequencer that shifts each scene's
  clock via a time-shifted `TimelineContext` provider and cross-dissolves (see
  `frondex-film.jsx`). Add/reorder a scene = one registry line.
- **Audio:** visuals are the master clock; VO locks tight, **music plays free** as
  a low bed (~0.15), SFX are one-shots in `SFX_CUES`.
- **Self-containment:** dynamically-referenced audio/images are NOT auto-inlined
  by the bundler — keep `nc-audio-data.js` / `nc-screens-data.js` (base64) in sync
  and prefer `window.NC_*` over `assets/` paths.
- **Never** drive a per-frame value through top-level React state that rebuilds
  layout each frame (it can hang). Use the Bridge tick / local rAF.

## Export
Record the self-contained `…Film.html` full-window (download or signed URL) →
**Record video → "This Tab"**. The page can't mint signed URLs — the agent does
that with `get_public_file_url`. Ensure free disk space before a final capture.

## Engine vs project files
- **Engine (reusable):** `animations.jsx`, `motion-techniques.jsx` (`window.MT`),
  `nc-app.jsx`, `nc-captions.jsx`, `nc-cursor.jsx`, `nc-audio.jsx`, `nc-recorder.jsx`.
- **Per-brand:** Frondex → `frondex-ui.jsx` (tokens `window.FX` + screens) +
  `frondex-film.jsx` (the cut) + per-scene/showcase sources. Natural Currency →
  `nc-screen.jsx`, `nc-detail/intro/clickthrough/capabilities/directions.jsx`, data files.
- Full inventory + per-file notes live in `system/START HERE.md`.
