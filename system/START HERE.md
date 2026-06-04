# START HERE — Motion Design System

**One-paragraph orientation.** This project builds **narrated, scored demo films**
for products — a live 1920×1080 DOM/WebGL animation, driven by a single master
clock, that gets *recorded* into an MP4. We are generalizing it into a reusable
**system**: a motion-technique library, a production playbook, and per-brand scene
files. **Natural Currency** was the first worked example; **Frondex** is the current
one. New session? Read this, then `system/Demo Film Playbook.md`.

---

## Where we are right now (status)

- ✅ **Engine** is solid: `animations.jsx` (Stage/clock/scrubber), the
  `motion-techniques.jsx` library (`window.MT`, ~29 built techniques), the NC
  sequencer/audio/recorder, and a clean **Sequencer pattern** (see Frondex film).
- ✅ **Motion library spans 6 registers** (see playbook §4b): dark-techno (CoStar),
  light-soft (Claude), high-energy (Base44), cinematic-3D (orb), light-minimal-3D
  and clean-keynote (3d2x / Zelios).
- ✅ **Frondex**: high-fidelity UI reconstruction + a full **assembled film**
  (`Frondex Film.html`, ~32s, 5 scenes, cross-dissolved).
- ⏳ **Not done yet:** audio (VO+music+SFX) on the Frondex film; intercutting the
  3D orb; the Reconstruction Kit is still hardening; engine de-branding; the
  template. See playbook §9 Roadmap.

## What to do for common asks
| If the user… | Do this |
|---|---|
| sends a **reference video** | Run the **Video Ingest Ritual** (playbook §4c) → analyze 7 axes → catalog → maybe build → demo |
| wants a **new scene** | Derive it (playbook §2b), build as a 0-based component, add to the film's `SCENES` registry |
| wants **audio** | Playbook §6 — write VO script, they generate, retime scenes to VO; music low bed; SFX one-shots |
| wants the **MP4** | Playbook §7 — record the self-contained `…Film.html` full-window |
| wants a **new brand** | Fresh intake (playbook §1), reconstruct tokens, reuse `window.MT`, build scenes |

---

## Decisions pending / in-flight (so future-you remembers)
- **Audio not yet on the Frondex film** — next big rock. VO script (we write, user
  generates), low music bed, SFX; then retime scenes to VO (playbook §6).
- **3D orb not intercut** — `frondex-orb3d.jsx` is a separate WebGL sub-engine;
  kept out of the first DOM assembly. Slot it in as a brand interstitial when ready.
- **Engine still brand-named** (`nc-*`, `frondex-*`) — de-branding into a generic
  kit is deferred until it's clearly worth it (Roadmap §9). Don't do it speculatively.
- **Reconstruction Kit still hardening** — the "Save Page → Complete" capture works
  (it nailed Frondex), but the intake isn't fully locked. Tighten on the next brand.
- **Template (`save_as_template`) not built** — gated on the input spec proving out
  on a 2nd brand + style packs. Frondex is that 2nd brand; getting close.
- **Frondex film query** is currently "What moved in private credit this week?" —
  swap freely; the `userMsg` + response live in `frondex-film.jsx` (SceneAsk).

## File map

**Docs (`system/`)**
- `START HERE.md` — this file.
- `Demo Film Playbook.md` — the canonical guide (input spec, process, engine
  contracts, the seven axes §4a, the ingest ritual §4c, audio, export, roadmap).

**Engine (reusable, brand-agnostic)**
- `animations.jsx` — Stage (master clock, scaler, scrubber), Sprite, `Easing`/`EZ`.
- `motion-techniques.jsx` — **the technique library** → `window.MT` (+ `MT.CATALOG`,
  `MT.pick`, `MT.EZ` incl. `spring`/`outBounce`). The compounding asset.
- `scene-patterns.jsx` — **the STORY/scene catalogue** → `window.SCENE_PATTERNS`
  (+ `pickByArc`, `patternsFor`). Binds story ↔ scenery ↔ motion ↔ imagery per beat;
  the storyboard grammar (see playbook §2c). Backbone = our 9-scene Smart Alerts film.
- `nc-app.jsx` (sequencer/Director/Bridge), `nc-captions.jsx`, `nc-cursor.jsx`
  (PresCursor), `nc-audio.jsx`, `nc-recorder.jsx`.

**Frondex (current worked example)**
- `frondex-ui.jsx` — brand tokens (`window.FX`) + reconstructed screens
  (HomeScreen, ChatScreen, Wordmark) + real assets in `assets/frondex/`.
- `frondex-film.jsx` — **the assembled film** (SCENES registry + Sequencer). ← main.
- `smart-alerts-film.jsx` — **"Smart Alerts" feature film** (in progress). Own SCENES
  registry + Sequencer + app. Scene 1 = intro (glossy "f" app-tile hero + popped bell
  notification badge + green `PulseRings` + Scramble't INTRODUCING' → ChromaticText
  'Smart Alerts'). Scene 2 = the real home page used **1:1** (screenshot
  `assets/frondex/sa-home-page.png`, NOT reconstructed) as a floating card; PresCursor
  glides to the bell icon and clicks → on click the **real dropdown** appears
  (crossfade to screenshot `sa-home-dropdown.png`). Scene 3 = push-zoom into the
  real dropdown, then it **dissolves into the reconstructed panel**
  (`smart-alerts-ui.jsx` → `window.SmartAlertsPanel`) which settles as its own
  centered card wrapped in `MT.AIRipple` (shiny brand-spectrum edge). Assets:
  `sa-bell-3d.png`, `sa-news-3d.png`, `sa-home-page.png`, `sa-home-dropdown.png`.
  Next: steps inside the panel. Scene 4 = cursor clicks the "+" in My Alerts →
  **Create Alert modal** (`smart-alerts-ui.jsx` → `window.SmartAlertsModal`,
  scroll/type-driven) springs up over the dimmed panel; Alert Name + What to Track
  type in, then auto-scroll through Filters → Frequency/Max → Deliver Via, ending
  with the cursor on "Create Alert". Scene 5 = click "Create Alert" → modal closes,
  panel un-dims, and the new green **"BS — Biotech Series B…"** alert chip pops into
  My Alerts beside the +. Typed values: name "Biotech Series B Deals in Europe",
  track "Interesting approaches to biotech getting funded - biotech series B Europe".
  `SmartAlertsPanel` takes `createP` (0→1) to add the BS chip. Scene 6 = **"Monitor in
  Chat"** — 12 real screenshots (`sa-chat-01..12.png`) in a stable browser card,
  states crossfade on click; query is **typed** into the home input (baked text covered
  with input bg `#fafaf8`, typed on top with caret), then the cursor clicks through the
  4-step Configure Monitor wizard → setting up → monitor active. Scene 7 = **Cadence**
  (glossy clock app-icon + PulseRings + cadence pills Real-time→Weekly with frequency
  dots). Scene 8 = **Channels** — `MT.FilmstripPass` (the Yaveon 0:40 conveyor, NEW):
  spectrum-gradient alert card flanked by channel-logo strips streaking past + ember
  scatter + named chips (In-app/Email/Telegram/WhatsApp). Scene 9 = **Outro** —
  `MT.ArcRing` (NEW, built): two facing brand-spectrum C-arcs rotate+draw into a ring
  holding the glossy "f" `AppTile` in the center (bookends the intro), tagline "Never
  miss what moves your market" + CTA "Smart Alerts · live now in Frondex". Ref
  `mijiex.mp4` ingested (FilmstripPass + ArcRing built; TileScatter/SpectrumWash/
  EmberScatter identified). Film complete at ~76s, 9 scenes. Next: audio pass (VO/music/SFX).

  **Catalog system upgraded (amekara ingest, Jun 2026):** seven axes → **NINE** —
  added **Axis 8 Timing/easing** (the curve: hold·anticipation·overshoot·stagger·ramp)
  and **Axis 9 Finish/grade** (grain·aberration·glow·DOF·vignette), plus **cut-grammar**
  (`cutsTo`/`cutsFrom`). `MT.CATALOG` entries now carry structured `timing{}`/`finish`/
  `sound`/`cutsTo`. Ritual §4c upgraded to **montage contact-sheets + cut-bursts**
  (bursts are the only way to read axis-8 timing). amekara (true-3D green editorial)
  cataloged as 7 *identified* entries (PortalReveal/VistaReveal/Topdown3DDial/
  DominoRailDOF/OrbStarfield/FlameIgnite/TimingSignature); hero **PortalReveal** is
  buildable in 2D as an `IrisWipe` carrying its `TimingSignature`. Frames in `ref/amekara/`.

  **Collage register (collagex ingest, Jun 2026):** added a whole new medium — analog
  paper cut-out / riso-zine. NEW `built` primitives in `window.MT`: **`EZ.stepTime(t,fps)`**
  (stop-motion "on twos" quantizer — the subtle timing we kept missing), **`PaperJitter`**,
  **`TornCard`**, **`PaperGrain`**, **`RisoText`** (+ `TwoToneField`/`MarginaliaText` identified).
  Worked demo `Collage Showcase.html` (`collage.jsx`), frames `ref/collagex/`. **Building it
  exposed 4 real gaps (playbook §4b): (1) we fall back to flat-color scraps — need a
  *photographic scrap library* (highest-value missing asset); (2) torn edges too clean
  (need feTurbulence deckle); (3) scraps don't overlap/fasten like real collage; (4) cut
  grammar muddy (use match-cut/element-carried, not cross-fade). Lesson: build the
  buildable ones promptly — building is how the catalog's blind spots become visible.

  **Image pipeline (scenic ingest, Jun 2026):** NO native text-to-image tool exists
  (confirmed). Pipeline = external-generate plate → `uploads/` → agent treats+masks+
  animates. Built: **image-treatment toolkit** (canvas grade/duotone/halftone/torn/grain
  — `assets/scenic/*` treated outputs + `treatments-sheet.png`) and **Masking &
  Fragmentation** MT pack (`MaskWindow`/`PhotoSlice`/`TypeMask`, all built). Demo
  `Scenic Imagery Showcase.html` (`scenic.jsx`), plates in `assets/scenic/`. This closed
  collage gap #1 (treat real plates into scraps). Honest limit: can treat/mask/animate +
  synthesize procedural/abstract imagery, but cannot generate photographic content from a prompt.

  **Cinematic register (majoranax ingest, Jun 2026):** premium tech-brand film — the
  LEGATO opposite of collage. NEW `built` MT pack: **`CineFrame`** (2.39:1 letterbox +
  teal-gold grade + grain + vignette wrapper — biggest bang-for-buck), **`SlowPan`**
  (reverent ken-burns), **`RackFocus`** (depth-pull), **`CapsReveal`** (restrained
  letter-spaced caps), **`LowerThird`**, **`LensStreak`** (+ `HeroOrbit`/`RoundedCard`
  identified — need 3D/video). Plus 5 NEW scene-patterns in `scene-patterns.jsx`
  (CinematicColdOpen→ProductHeroReveal→ExpertTestimonial→AspirationBRoll→LogoResolve).
  Worked demo `Cinematic Brand Film.html` (`cinematic.jsx`) on the scenic plates.
  Tooling note: the motion-energy curve (§4c.2b) is unreliable for 90s+ clips in the
  backgrounded sandbox (playback throttles) — fall back to montage read; this is a
  legato film so rhythm is continuous not beat-driven anyway.

  **Perception upgrade + collage rebuild (Jun 2026):** added the **motion-energy curve**
  to the ingest ritual (playbook §4c.2b) — play the clip + sample frame-to-frame diff →
  a waveform that reveals rhythm/holds/climax (you can't "see" tempo in stills). Measured
  collagex: silent overture → staccato punch-and-hold beats on a pulse → legato drift
  underneath → breathing valley → a 45s **flash-to-black** climax → resolution. REBUILT
  `collage.jsx` (`Collage Showcase.html`) to embody that score: a single beat-driven
  timeline (BEAT=0.46s), scraps SLAM in on-beat (`punch()` = stepTime+outBack) and freeze
  while a `drift()` runs under them, then the flash-to-black on the downbeat, then resolve.
  Uses the treated scenic plates. This is the proof the perception upgrade changed the build.
  Entry: `Smart Alerts Film.html`. No audio yet.
- Scene/showcase sources: `frondex-app` (The Ask v1), `frondex-edge` (cutting-edge
  opener), `frondex-orb3d` (3D glass orb, three.js), `frondex-cards` (PhotoCardField),
  `frondex-keynote` (WordFlank/GradientBar/IrisWipe), `frondex-ai` (Scramble/AIRipple),
  `frondex-scenes` (intro/pillars/stack/outro).
- HTML to open: **`Frondex Film.html`** (the cut). Others are per-technique demos.

**Natural Currency (first worked example)**
- `nc-screen.jsx`, `nc-detail/intro/clickthrough/capabilities/directions.jsx`,
  `nc-*-data.js`, `Natural Currency Film.html`.

**Technique demos (reference, brand-agnostic)**
- `Motion Techniques Showcase.html` (dark), `Motion Techniques Light.html` (light).

---

## The non-negotiable conventions
(Full list in `CLAUDE.md`, which auto-loads.) The big ones:
- **Scenes are pure functions of time.** Never drive per-frame values through
  top-level React state that rebuilds layout (it hangs). Use the clock.
- **VO leads pacing. Premium = slow. Don't narrate twice.**
- **Add a technique to `window.MT` whenever a project invents one** — and add its
  `MT.CATALOG` entry. This is how the library compounds.
- **Catalog a reference across all SEVEN AXES**, not just named effects.
