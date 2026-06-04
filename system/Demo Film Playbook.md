# Demo Film Production Playbook

> The reusable system for turning a product (brand + screens) into a narrated,
> scored **demo film** rendered in HTML. Generic by design. **Natural Currency**
> is the running worked example.
>
> This is a **living document**. Every new project should leave it sharper:
> when something was unclear, add it; when a part of the engine got reused,
> promote it; when a pattern recurred, make it a contract. The goal is that the
> moving parts become clear enough to harden into a template + style packs.

---

## 0. Philosophy

- **The film is a live DOM animation, not a video file.** A fixed 1920×1080
  canvas, a master clock, scenes that are pure functions of time, and audio
  locked to that clock. The MP4 is produced by *recording* the live film.
- **The voiceover sets the pace.** Generate VO first; time the visuals to it.
  Never force the VO to fit pre-baked durations.
- **Premium = slow.** Confident `easeInOutCubic`/`easeOutCubic`, generous holds,
  no bounce. Restraint over flash.
- **Don't narrate twice.** If the VO says it, the on-screen captions shouldn't
  repeat it. Captions are for beats with no VO, or for structural labels.
- **Everything composes.** A film is an ordered list of toggleable scenes. Add a
  scene = add one registry entry. Swap a style = swap a preset.

---

## 1. Input Spec — the intake checklist

Collect these **before** building. Quality bars matter; weak inputs = weak film.

### 1.1 Brand & identity
- [ ] **Screenshots or live URL** of the product (the more screens, the better).
- [ ] **Fonts** — exact family names (display + UI). *Derive from a screenshot
      only as a fallback.*
- [ ] **Colors** — hex values for bg, text, and 1–2 accents. *(NC: near-black
      `#06080a`, cyan `#1fc3dd`, amber `#f4a91f`.)*
- [ ] **Logo / wordmark** — as SVG or transparent PNG if possible.

### 1.2 Screens (for montages / multi-screen beats)
- [ ] **Real product screenshots**, **≥1600px wide**, untrimmed, one per feature.
- [ ] Consistent capture (same zoom, same chrome state) so they sit together.

### 1.3 Narrative
- [ ] **Purpose** — launch hero / investor demo / social teaser / onboarding.
- [ ] **Audience** and **length** (15s social vs 60s explainer are different builds).
- [ ] **Hero moment** — the one thing the viewer must remember. *This drives the
      motion.* *(NC: "depth across the whole resource world, never a missed
      heartbeat.")*
- [ ] **Which screens / flow** the film should cover.

### 1.4 Style direction
- [ ] **Motion tone** — premium-calm / slick-energetic / editorial-cinematic.
- [ ] **Aspect ratio** — 16:9 / 1:1 / 9:16.
- [ ] **Annotation level** — how present the narrating captions should be.

### 1.5 Audio (see §6)
- [ ] **VO script** — *we* write it, timed to the cut; client generates the read.
- [ ] **Voice** — gender + tone; client picks the exact voice (e.g. ElevenLabs).
- [ ] **Music** — client provides a track, or we brief one. Mixed as a low bed.
- [ ] **SFX** — we synthesize subtle whoosh / click / riser.

### 1.7 Imagery Kit  *(richness comes from imagery — treat it like audio: we brief, you source, we animate)*
The best films are full of generated/sourced imagery (hero photos, product renders,
macro details, textured backgrounds), not just UI. Agent limit: I **cannot generate
or fetch images** in-sandbox (no image model; `web_*` is text-only). So the workflow is:
- [ ] **We write image briefs** — one per needed asset: *subject, style, palette,
      mood, aspect ratio, transparent-vs-full-bleed, resolution (≥1600px)*. (Same
      idea as a VO script.)
- [ ] **You generate/source** — Midjourney/DALL·E/Firefly, stock, or real product
      assets (real assets always win). Drop them in `assets/<brand>/`.
- [ ] **We animate** — Ken Burns, parallax, 3D float, velocity blur, node-mesh,
      bleach dissolves (see §4b energy + asset-motion techniques).
- [ ] **Placeholders meanwhile** — use the `image_slot.js` starter so a scene reads
      correctly before the real asset lands; the user can drag images in.
- **Per-scene imagery needs** are derived in §2b (each scene declares what art it wants).

### 1.6 Reconstruction Kit  *(for reconstructing a real product UI — WIP, still hardening)*
Pixel-fidelity is what separates "great" from "meh." The gold-standard capture is
**Save Page → "Web Page, Complete"**, which produces the HTML **plus a `_files`
folder** — attach the **whole thing (zipped)**, not just the `.html`. That folder
holds the real CSS (fonts, colors, gradients) and the actual image assets.
- [ ] **Save-Complete of each app screen** (logged in) — home, chat, any surface in scope.
- [ ] **The `_files` folder** — mine it for: real **fonts** (`@font-face` / Google
      `css2` request URL), **color tokens** (`:root` / Tailwind hsl vars), **wordmark
      + icon PNG/SVGs**, **background images**, **thumbnails**.
- [ ] **A logged-in screen-recording** of the flow — for real layout, states & timing
      (we extract frames from video).
- [ ] **Note rotating/empty/loading states** — e.g. suggestion prompts rotate; capture a couple.
- Agent limits: I **can't** log in, drive a browser, or download assets myself
  (`web_fetch` is text-only; sandbox blocks cross-origin). So this capture is on
  the client — but each step is ~30s. I **can** read video → frames and reconstruct
  from the DOM/CSS you provide.
- Worked example: Frondex went from "good likeness" → faithful once the Save-Complete
  bundle arrived (real IBM Plex fonts, wordmark PNG, warm-modernism bg, app/header
  icons, assistant orb, suggestion thumbnails).

---

## 2. The Question Set

Use `questions_v2` at kickoff. Always cover: starting point/context, hero moment,
purpose, motion tone, aspect ratio, duration, annotation level, content realism,
brand assets, and **how many style variations** to explore. Confirm context with
a *question*, never an assumption. (See the Hi-fi design skill for the general
approach; this is the film-specific overlay.)

---

## 2b. Scene Selection — what drives the scenes

Don't pick scenes by vibe. Derive them. A scene earns its place when it sits at the
intersection of **four drivers**:

1. **Jobs-to-be-done (the value prop).** What is the product *for*? Each core job is
   a scene candidate. *(Frondex = "AI operating system for markets" → monitor,
   research, match, execute — straight from the product's own EXECUTE row.)*
2. **The demo arc.** Every film follows: **Hook → Establish → Demonstrate the core
   loop → Show breadth → Payoff/CTA.** Each scene fills an arc slot; if a slot is
   empty or doubled, fix the lineup.
3. **The product surfaces.** The real screens/states the product has (home, chat,
   deep-research, monitor, deals…). Each surface you can reconstruct = a candidate.
4. **The hero moment.** The one capability the viewer must remember — it gets the
   most screen time and the strongest motion.

**The rule:** a scene must advance the *arc* **and** showcase a real *surface* or
*job*. Cut anything that's only decorative. Order by arc, pace by VO.

**Worked example — Frondex scene menu (derived, not invented):**
| Arc slot | Scene | Driver | Technique | Imagery needs (→ §1.7 brief) |
|---|---|---|---|---|
| Hook/Establish | **Brand open** — wordmark reveal + "AI OS for markets" | value prop | KineticTitle | warm-modernism hero bed (have); optional 3D orb motif |
| Demonstrate | **The Ask** — home → type query → response (v1) | core loop | Typewriter, PresCursor | reconstructed UI (have) |
| Demonstrate | **Deep Research** — click → agent steps stream → report | hero moment | TaskList, Typewriter | macro "deal doc" photo, shallow DOF |
| Demonstrate | **Monitor / Alerts** — set an alert → alert cards populate | job: monitor | TaskList, stagger | small sector vignettes (energy/ag/RE) |
| Demonstrate | **Execute / Deals** — matched opportunities surface | job: execute | stagger, cards | operator/portrait photo, warm tone |
| Breadth | **Connected stack** — app icons orbit "works with everything" | breadth | IconField (real app icons!) | app icons (have) |
| Summary | **Capability rail** — Research·Monitor·Match·Execute + screens | jobs overview | filmstrip + rail (NC pattern) | screen stills (reconstruct) |
| Payoff | **Outro** — wordmark + tagline + CTA | close | LogoReveal / KineticTitle | faint topo/route texture |

Pick a subset that fits the length/purpose; sequence them; let the VO set pace.
**Every scene declares its imagery in the last column** — that column *is* the
§1.7 brief list. No scene ships with a bare flat background if imagery would lift it.

### 2c. The Scene-Pattern catalogue — story ↔ scenery ↔ motion (`scene-patterns.jsx`)
A film is composed at **two levels**, so we keep **two catalogs**:
- `motion-techniques.jsx` → `MT.CATALOG` — the **verbs** (motion: how one element moves).
- `scene-patterns.jsx` → `window.SCENE_PATTERNS` — the **sentences** (scenes: a
  narrative beat realized as scenery + a set of MT verbs).

Each pattern **binds the things that should never be designed separately**:
`{ arcSlot, story (the narrative job), scenery (staging + environment), motion[] (MT
techniques), imagery (asset brief), timing, sound, pairsNext[] }`. This is the
**storyboard grammar**: a storyboard = an ordered list of patterns + their imagery
briefs; pick by arc with `pickByArc('Demonstrate')`, or find which scenes use a
technique with `patternsFor('FilmstripPass')`. Our shipping 9-scene Smart Alerts
film *is* the proven backbone (BrandOpen → SurfaceEstablish → ClickNavigate →
ZoomIntoSurface → FormFill → ConfirmCreate → ChatWizard → OptionRail → Broadcast →
GlyphPayoff). Reference-only patterns (VignetteMontage from IKEA, InstrumentHero
from amekara) sit in the same file as `proven:false` targets. **Add a pattern
whenever a film invents a new way to tell a beat** — same discipline as MT.

**Why connect them:** motion divorced from scenery is the #1 way a demo film goes
generic. A pattern forces the question "what is this beat FOR, what space is it
staged in, and which verbs serve it" *together* — and names the imagery so no beat
ships on a bare background.

---

1. **Reconstruct the brand as tokens.** One object of colors + fonts + spacing
   (NC: the `NC` token object in `nc-screen.jsx`). Everything reads from it.
2. **Build each screen as a parameterized component** driven by a per-frame
   **state object `s`** — not hard-coded animation. The screen renders whatever
   `s` says (positions, opacities, hover, camera). *(NC: `AnalysisScreen s={s}`.)*
3. **Author each scene as a function of time** → `{ s, cues, cursor }`. Keep all
   timing in seconds, local to the scene. *(NC: `nc-directions.jsx`,
   `nc-clickthrough.jsx`, `nc-capabilities.jsx`.)*
4. **Annotation layer** — glassy caption cards that glide in/out (`nc-captions`).
   Remove any caption that the VO will speak, once VO is in.
5. **Interaction beats** — use the presentation cursor (`nc-cursor.jsx`): glide →
   hover (element responds) → click (ripple + press) → navigate. For navigation,
   keep the top chrome persistent and cross-fade the body (SPA feel).
6. **Sequence** the scenes (§4). Dissolve between them.
7. **Audio** (§6) — wire VO + music + SFX; then **retime scenes to the VO's
   phrase boundaries** (analyze the waveform for silence gaps).
8. **Export** (§7).

---

## 4. Engine Architecture — contracts

### File map
**Reusable engine** (de-brand these into a generic kit over time):
- `animations.jsx` — Stage (master clock, scaler, scrubber), Sprite, Easing.
  `chrome={false}` hides the scrubber/shadow for clean output.
- `motion-techniques.jsx` — **the motion techniques library** (`window.MT`).
  Brand-agnostic, composable techniques (functions of time + palette). See §4b.
- `nc-app.jsx` — **Sequencer**, **Director** panel, **PresentMode**, time **Bridge**.
- `nc-captions.jsx` — caption cards + cursor layer renderer.
- `nc-cursor.jsx` — presentation cursor + click ripple.
- `nc-audio.jsx` — AudioEngine (sync), PlayOverlay, AudioControls.
- `nc-recorder.jsx` — in-page screen+audio recorder → MP4/WebM.

**Project-specific** (rebuilt per brand):
- `nc-screen.jsx` (tokens + screens), `nc-detail.jsx`, `nc-intro.jsx`,
  `nc-clickthrough.jsx`, `nc-capabilities.jsx`, `nc-directions.jsx`.
- `nc-audio-data.js`, `nc-screens-data.js` — base64 assets for self-containment.

### Scene registry (the core contract)
```js
// in nc-app.jsx SCENES = [...]
{ id:'caps', name:'Capabilities Summary', short:'Summary',
  duration:17.5, render:()=> <CapabilitiesScene /> }
```
- A **scene** is `{ id, name, short, duration, render }`.
- A **sequence** is an ordered list of enabled scene ids; `buildLayout()` lays
  them end-to-end with a `TRANS` (0.6s) dissolve.
- Add a section → add one entry. It's instantly toggle/reorder/solo-able.

### Clock & transport
- `Stage` is the **master clock**. `Bridge` surfaces `time/playing/setTime/
  setPlaying` to siblings outside the Stage (Director, audio).
- **Never** drive a per-frame value through top-level React state that recreates
  layout each frame — it trips React's update-depth guard / can hang. Keep the
  playhead read local (rAF in the consumer) or via the Bridge tick only.

### Audio engine
- `VOL` map sets levels. **Music is a low bed** (~0.15); **VO on top** (1.0).
- **Visuals are master; audio locks to them.** VO gets tight drift-correction
  (>0.28s → seek). **Music plays free** (never seek-corrected — avoids stalls on
  unknown-duration streams).
- **SFX** are scheduled one-shots in `SFX_CUES = [{t, k}]`, fired on time-crossing.
- Assets resolve from `window.NC_AUDIO` (inlined data) → fallback to `assets/`.

### Present + record
- `window.NC_PRESENT = true` (in the Player HTML) → clean mode, no editor chrome.
- The editor's Director has a **Present / Record** button → same clean gate.
- Recorder: `getDisplayMedia` (video) + a **WebAudio graph** routing the `<audio>`
  elements into a `MediaStreamDestination` (so audio is always captured & synced),
  muxed by `MediaRecorder`. **Codec: `avc3`** (tolerates mid-capture resolution
  shifts; `avc1` errors). Outputs MP4 where supported, else WebM.

### 4a. How to catalog a reference video — the SEVEN AXES
*(Read this before ingesting any reference. A "technique" is only ONE axis. Early
catalogs were a flat list of effects and kept missing whole dimensions — e.g. a 3D
brand film whose power was in **material + camera + environment**, none of which a
"technique" name captures. Analyze EVERY axis, every time.)*

When a reference video comes in, extract dense frames and describe it across all nine:

| # | Axis | The question | Examples seen so far |
|---|---|---|---|
| 1 | **Medium / render model** | Is it flat DOM, CSS-2.5D, or true 3D/WebGL? | 2D DOM (most); CSS-tilt (DeviceFloat); **real 3D** (3dmotion, amekara) |
| 2 | **Camera** | Does the *camera* move (orbit/dolly/rack-focus), or just the scene? | static (NC); push-in (CoStar); **orbit + rack-focus** (3dmotion); **top-down + DOF** (amekara) |
| 3 | **Composition / staging** | What's the arrangement archetype? | centered hero; linear repeat; **radial/kaleidoscope**; diagonal zigzag; assembled grid; **framed-window/letterbox reveal** (amekara) |
| 4 | **Material / surface** | What are things *made of*? | flat fill (most); **glossy / glass / metal / checkerboard / clay** (3dmotion, amekara) |
| 5 | **Object behavior** | How do elements move/transform? | fade+rise; velocity-streak; stagger; **morph / assemble / bloom-scatter** |
| 6 | **Environment / lighting** | Is the background a flat fill or a lit, shifting stage? | flat cream; grid+glow; **color-shifting lit stage**; **lit green stage → starfield → sunrise vista** (amekara) |
| 7 | **Pacing / structure** | What's the beat architecture + unifying motif? | arc of UI beats; **loop of abstract vignettes around one brand glyph** (3dmotion) |
| 8 | **Timing / easing** ⭐ | *The curve, not the duration.* Anticipation? Overshoot/settle? Hold beats? Stagger interval? Speed-ramp? | premium = ease-in-out + hold (NC); spring/overshoot (b44); **hold → anticipation → snap-open → slow settle** (amekara portal 13.2–15.0s) |
| 9 | **Finish / grade** | The post layer on top of everything. | clean (most); bloom/defocus (b44); **grain · chromatic aberration · vignette · lens-flare · DOF blur** (amekara) |

**Why this matters:** scenes are *composed* by choosing on each axis. Axes 1–7 name
*what's on screen*; **8 (timing) and 9 (finish) name what makes it feel premium vs
amateur** — and they're the ones single sparse stills can't show, which is exactly
why the ritual now samples densely (montage + cut-bursts). Naming the axis I'm weak
on tells me what to build next. (Current gap: axes 1/2/4/6 need a 3D engine layer;
8/9 are now first-class catalog fields — see below.)

**Cut grammar (a sub-axis of 2+5+8):** how shots *join* is itself craft — catalog it,
don't just log `CrossDissolve`. Vocab: hard cut · match-cut · whip-pan · mask-transfer
· light-leak bridge · motion-carried continuity · iris/portal · letterbox-slice. Record
which on every transition technique (`cutsTo`/`cutsFrom`).

### 4c. The Video Ingest Ritual — exact steps (repeatable cold)
When the user hands you a reference video ("analyze and catalog this"), run this
every time. It is the loop that compounds the library.

1. **Clean the filename if needed.** Spaces/parens are rejected by tools —
   `copy_files` the upload to e.g. `uploads/ref.mp4` first.
2. **Extract frames with `run_script`** (the agent can't "watch" video; it reads
   frames). Load the blob into a `<video>`, `await loadedmetadata`, then seek +
2. **Extract DENSE frames as contact-sheet montages** with `run_script` (the agent
   can't "watch" video; it reads frames). Load the blob into a `<video>` **appended
   to the DOM** (detached metadata often never fires) → `v.load()` → poll
   `readyState>=2 && videoWidth`, then seek + draw. **The efficient way: pack ~10
   frames into one labeled grid canvas** (5×2, ~384px cells, timestamp burned into
   each cell) and `saveFile` one montage per ~10s of video. One `view_image` then
   shows the whole arc *and* motion across frames — far more signal per call than
   single stills. **Keep ≤10 seeks/run** (30s timeout; nothing saves if it times out
   — seeks to far timestamps in long videos are slow, drop to 2–3/run there).
   Then **burst-sample every cut** (≈0.15–0.25s steps across the transition) into its
   own montage — this is the ONLY way to read axis-8 timing (hold/anticipation/snap/
   settle). Save to a per-video dir (e.g. `ref/<name>/montA.png`, `burst*.png`).

   **2b. PERCEIVE THE WHOLE AS MUSIC — the motion-energy curve (don't skip this).**
   Frames show *what's on screen*; they DON'T show the film as a continuous, scored
   piece — its rhythm, dynamics, holds, swells, and where the climax lands. A pile of
   pretty stills makes you miss that a film is a *symphony*, not a collage. To hear it:
   **play the video and sample a downscaled frame on a fixed interval, computing the
   mean per-pixel difference from the previous frame** → a motion-energy signal over
   time. Recipe that fits the 30s budget: `<video>` appended + `v.load()`, wait
   `readyState>=1`, `v.playbackRate=8`, `v.play()`, then `setInterval(~70ms)` →
   drawImage to an 80×45 canvas, sum abs RGB delta vs previous, push `{t:v.currentTime,
   e}`; hard-stop at ~11.5s wall-clock (covers ~55s media at 8×); save JSON. Then render
   it as a graph (area + line, mark spikes where `e>0.1 && e>1.8×prev` as hard cuts).
   READ THE GRAPH: flat-zero = a HOLD/silence (often black); low sustained = a slow
   drift passage; evenly-spaced spikes = elements hitting ON A BEAT (the film is *edited
   to music*); a lone giant spike = the climax. (collagex worked example: silent black
   overture 0–5s → staccato punch-and-hold beats 8–25s → breathing valleys → a single
   45.25s peak that is a full-frame **flash to black** — the loudest "note" is an
   absence. None of that is visible in stills.) Optionally bucket mean-energy per 5s for
   the dynamics profile, and capture per-quadrant energy to see WHERE motion happens.
   **Next instrument to add (not yet built): decode the AUDIO track (WebAudio
   `decodeAudioData` → RMS/onset envelope) and overlay it on the motion curve to PROVE
   music-sync** instead of inferring the beat from visuals alone.
3. **View the montages** (`view_image`) in order, then the cut-bursts. Look hard —
   camera move, DOF, material, parallax, and the *easing curve* live between frames.
4. **Describe across all NINE AXES** (§4a) out loud — medium · camera · composition ·
   material · object-behavior · environment · pacing · **timing** · **finish** — plus
   the cut grammar. Name the register (dark-techno / light-soft / high-energy / 3D / …).
5. **Catalog** with the **upgraded schema**: each `MT.CATALOG` entry is
   `{name, group, status, intent, inputs, origin}` **plus**
   `timing:{ease, anticipation, overshoot, hold, stagger, ramp}` (axis 8 — the curve,
   not a vague "~1s"), `finish` (axis 9 — grain/aberration/glow/DOF/vignette/none),
   `sound` (beat-synced? what lands on the transient?), and `cutsTo`/`cutsFrom` (the
   cut grammar). Legacy `tempo` stays as a one-line gloss. Use `status:'built'` only
   if built now; else `'identified'`. Set `origin` to the video's name.
6. **Build the high-value, on-brand ones** as functions of `t` in
   `motion-techniques.jsx`; add to the `window.MT` exports (both the `MT:{}` map
   and the top-level spread). Promote the catalog entry to `built`. (3D-medium
   techniques — axes 1/2/4 — usually can't be pure `t` functions; catalog their
   **timing + finish** richly so the *feel* is reusable even when the medium isn't.)
7. **Demo it** on-brand in a small Stage HTML; screenshot the beats to verify.
   (WebGL canvases don't capture via html-to-image — use the real pixel
   screenshot path + `eval_js` pixel sampling instead.)
8. **Update the playbook**: add the register to §4b "Registers proven," and log
   any heavier targets in the Roadmap. Snip the frame-extraction tool noise.

Worked examples of this ritual: CoStar (dark-techno pack), Base44 (energy pack:
Chromatic/CodeRain/Bloom/DeviceFloat/VelocityBlur/NodeMesh/BleachDissolve),
3dmotion (the 3D orb), 3d2x + Zelios (IrisWipe/WordFlank/GradientBar/Levitate/
PhotoCardField), plus motion.dev's gallery (ScrambleText/SplitText/AIRipple + more),
mijiex/Yaveon (FilmstripPass/ArcRing built; dark-spectrum pack), and **amekara**
(true-3D editorial green-stage — drove the **9-axis schema upgrade**: PortalReveal/
VistaReveal/Topdown3DDial/DominoRailDOF/OrbStarfield/FlameIgnite/TimingSignature,
all cataloged with structured `timing{}`/`finish`/`sound`/`cutsTo`).

### 4b. Motion techniques library (`motion-techniques.jsx` → `window.MT`)
Brand-agnostic, composable. Each technique is a function of time `t` + a palette,
so it drops into any Stage scene. A machine-readable manifest lives in code as
`MT.CATALOG` (query by role with `MT.pick(group)`). **Add an entry whenever a
project invents a technique** — this is how the library compounds. Techniques mostly
live on axes 3/5/7; the deeper axes (medium/camera/material/environment) need an
engine layer, not just a function (see Roadmap).

**Selection heuristic — pick by the job to be done:**
| Need to… | Group | Reach for |
|---|---|---|
| open / set a stage or theme | **Establishers** | IsoWireframe, IconField, KineticTitle, *PortraitVideo·*, *ScreenShowcase·* |
| move between beats | **Transitions** | CrossDissolve, *MosaicDissolve·* |
| bring one element in with weight | **Reveals** | KineticTitle (kinetic/soft), Typewriter |
| show the user navigating | **Interaction** | PresCursor, *PromptCard·* |
| express a number / steps | **Data** | CountUp, TaskList |
| show process / connection across space | **Journey** | LineTrace |
| add background life & depth | **Ambient** | TopoLines, PulseRings, glow/grid |
| close on a mark | **Outro** | LogoReveal |

`·` = *identified in reference, not yet built* (targets).

**Two tiers:** primitives/modifiers (the verbs — `EZ` easings, `seg`, `iso`,
`DrawLine`, stagger, parallax) compose into **techniques** (the nouns — the named
effects above). Keep them distinct.

**Registers proven so far:** dark-techno (CoStar — IsoWireframe/TopoLines/LineTrace,
worked demo `Motion Techniques Showcase.html`) and light-soft product (Claude —
Typewriter/TaskList/IconField/soft-serif, worked demo `Motion Techniques Light.html`),
plus **high-energy dark-spectrum** (mijiex/Yaveon — black stage · vivid red→blue→teal
gradient cards as the light source · kinetic typography · photo-tile scatter · the
**FilmstripPass** conveyor (built) · dual-arc ring brand glyph; identified targets
TileScatter/ArcRing/SpectrumWash/EmberScatter). Borrowed into the Frondex film's
warm-light register for the Channels close (FilmstripPass with brand-spectrum card).
Plus **true-3D editorial green-stage** (amekara — glossy candle ignite · top-down metal
dial · domino rail with rack-focus DOF · orb-in-starfield · **PortalReveal** door→
letterbox-slice onto a sunrise vista; axes 1/2/4/9-heavy so all entries are *identified*
pending a 3D layer, but their **timing + finish** are cataloged richly — see the
upgraded 9-axis schema in §4a). This is the ingest that drove the schema upgrade:
the hero **PortalReveal** is buildable in 2D today as an `IrisWipe` variant carrying
its `TimingSignature` (hold→anticipation→snap→settle) — the bridge from a 3D ref to
our engine.
Plus **analog paper cut-out / riso-zine** (collagex — torn-paper scraps · halftone/
photocopy grain · riso registration-offset type · stop-motion cadence · marginalia ·
two-tone paper fields). This one added genuinely NEW primitives, all `built`:
**`EZ.stepTime(t,fps)`** (quantize time → stop-motion "on twos" — the subtle thing
smooth 60fps always misses), **`PaperJitter`** (hand-placed wobble), **`TornCard`**
(ragged-clip scrap + grain), **`PaperGrain`** (photocopy/halftone overlay), **`RisoText`**
(typewriter + misregister ghost); `TwoToneField`/`MarginaliaText` identified. Worked
demo `Collage Showcase.html`.

**Gaps this ingest exposed (be honest — these are what the agent still under-builds):**
1. **Photographic scraps, not flat color.** The power of real collage is *found imagery*
   (currency, anatomy, halftone photos, hands) torn and recombined. `TornCard` supports
   `src`, but with no scrap library we fall back to color fills → far less rich. **Action:
   a scrap-image library is the highest-value missing asset.** Ask the user for cut-outs,
   or generate/treat photos into halftone scraps.
2. **Torn edges are too clean.** A clipped polygon ≠ torn paper — real edges have fibrous
   white deckle + slight inner shadow. Needs a roughen filter (feTurbulence displacement)
   + a light deckle stroke, not just `clip-path`.
3. **Overlap & fasten.** Real collage heavily overlaps and *pins* scraps (tape, staple,
   glue-shadow). Our scraps sit spaced apart and politely. Compose tighter; add fasteners.
4. **Cut grammar.** Reference uses hard cuts + element-carried continuity (a shape persists
   across scenes); our cross-fade reads muddy. Match-cut a scrap across the cut instead.
**Image pipeline (scenic ingest, Jun 2026 — "AI cinematic images" answer):** the agent
has NO native text-to-image tool (confirmed via tool search). The working pipeline is
**user/external-generate the raw plate → drop in `uploads/` → agent treats + masks +
animates**. Two halves now built & proven on the user's 3 plates (sauna/sphere/mosque,
`assets/scenic/`):
- **Image-treatment toolkit** (`run_script` canvas, see `scraps/`/ad-hoc — fns: grade·
  grain·vignette·duotone·tritone·halftone·torn): turns a flat plate into a cinematic
  on-register scrap. Worked outputs `assets/scenic/*-grade/-duotone/-halftone.png` +
  `treatments-sheet.png`. This is the answer to gap #1 from the collage ingest (no scrap
  library → treat real plates into scraps).
- **Masking & Fragmentation pack** in `window.MT`, all `built`: **`MaskWindow`** (iris/
  arch/barn/blob kinetic shape reveal + ken-burns), **`PhotoSlice`** (strip/tile
  fragment-assemble), **`TypeMask`** (image-through-letterforms). Worked demo
  `Scenic Imagery Showcase.html` (`scenic.jsx`).
The honest capability note: **I can grade/treat/mask/animate any image, and synthesize
procedural/abstract imagery in-canvas, but I cannot generate photographic content from a
prompt.** Write prompt-recipes for the user's external model; treatment + motion is where
our craft lives.

**Easing set (`MT.EZ`):** linear, in/out/inOutCubic, outQuint, outBack, inOutSine,
plus **`spring(t, damping, freq)`** and **`outBounce(t)`** — deterministic
closed-form springs (Motion-style settle) that stay pure functions of `t`, so they
don't break scrub/record. Use `spring` for orb settles, card pops, chromatic converge.

**Reference / inspiration sources (catalog targets, not dependencies):**
- **motion.dev examples** (372-strong gallery) — mined for film-relevant targets:
  ScrambleText, SplitText (wavy/scatter), NaturalTypewriter, TextSwap, FillText,
  AnimateNumber, Loaders, PageWipe, ShapeMorph, ClipReveal, **AIRipple**
  (Apple-Intelligence shimmer — great for AI products), MagneticField, MotionPath,
  Confetti, ColorInterp. Logged in `MT.CATALOG` as `identified` (origin `motion.dev`).
  *The library itself is an architectural mismatch for our deterministic films
  (its springs/WAAPI run on their own clock) — use it for **interactive prototypes**,
  mine it for **ideas** here.* Their Three.js example validates our orb 3D path.

### Self-contained bundling
- `super_inline_html` inlines static refs, but **dynamically-referenced assets
  (audio elements, JS-set image src) are NOT auto-inlined.** Generate base64 data
  modules (`nc-audio-data.js`, `nc-screens-data.js`), load them before the app,
  and have components prefer `window.NC_*` over the `assets/` path.

---

## 5. Style Packs (the styling layer)

A **style pack** parameterizes the same scenes into a different feel:
- **Motion tone** — easing set + hold lengths (calm vs energetic vs cinematic).
- **Caption treatment** — glass / plain / kinetic-keyword / none.
- **Palette mapping** — which brand accents map to active/live/highlight.
- **Default scene order** + which scenes are on.

Today this lives implicitly (e.g. the Pulse / Sweep / Editorial directions).
**Roadmap:** lift it into a named `STYLE` preset the template can pick up front.

---

## 6. Audio — the VO-led workflow

1. **Write the VO script timed to the cut** (give the client a per-scene table).
2. Client generates the read (male/female, calm/authoritative, etc.).
3. Drop in `vo.mp3`; **measure its true duration** and **phrase boundaries**
   (waveform RMS → silence gaps ≥ ~0.22s).
4. **Retime each scene** so cuts land in the VO's gaps; sync hero moments to
   specific words (NC: click lands on "…single click"; each capability screen
   centers as the VO names it).
5. **Music**: low bed; **SFX**: synth whoosh/click/riser at `SFX_CUES`.
6. Balance levels last (NC settled at music ≈ 0.147, VO 1.0).

---

## 7. Export & Delivery — getting the MP4

- **Cleanest:** open the **self-contained `…Film.html`** full-window (downloaded
  file, or a **signed public URL**), maximize, click **Record video → "This Tab"
  → allow**. Plays once, auto-downloads the MP4.
- **In-editor button** records the preview pane only (quick checks).
- **Caveats:**
  - The page **cannot mint signed URLs** — only the agent can (`get_public_file_url`).
    A preview token doesn't authorize a new top-level tab.
  - `MediaRecorder` buffers to disk → **ensure free disk space** (a full disk
    throws `FILE_ERROR_NO_SPACE` and truncates).
- **Pro route (frame-exact, future):** deterministic offline render via
  `timecut`/`puppeteer` + `ffmpeg` mux. Needs local Node+ffmpeg; broadcast-grade.

---

## 8. Worked example — Natural Currency

- **Brand:** near-black + cyan/amber, Sora (display) / Plus Jakarta (UI).
- **Scenes:** Intro → Analysis·Pulse → Click→Article → Capabilities Summary
  (~41s). Alt analysis directions: Sweep, Editorial.
- **Hero moment:** breadth + liveness ("never a missed heartbeat").
- **Audio:** male calm VO, low music bed, synth SFX; scenes retimed to VO.

---

## 9. Roadmap to a solid system

- [ ] **The 3D / abstract-motif medium (axis 1).** Refs like `3dmotion` are real
      3D (glossy/glass materials, orbiting camera, lit color-shift stages, a brand
      glyph rendered as geometry). DOM/CSS can't do photoreal raytraced glass.
      Decision needed (see questions): (a) bring in **three.js / R3F** as a 3D engine
      layer, (b) **CSS-3D approximation** (convincing for rings/spheres/extrudes, not
      glass), or (c) treat these as **rendered assets** sourced via the Imagery Kit
      (Spline/Blender/AI-3D) and animate in 2.5D. Until then, axes 1/2/4/6 stay thin.
- [ ] **De-brand the engine** — rename `nc-*` engine files to a generic prefix;
      separate "engine kit" from "project files" cleanly.
- [ ] **Formalize style packs** (§5) as named presets.
- [ ] **Run the input spec on a 2nd brand** (next project) and fix what's unclear.
- [ ] **Scene library** — catalog reusable scene types (intro, feed-establish,
      click-through, capabilities montage, outro) with their input needs.
- [ ] **Template** (`save_as_template`) — engine + intake questions baked into the
      composer intro, so a user goes inputs → film.
- [ ] **Frame-exact export** path documented + scripted.
```
```
