// scene-patterns.jsx — the STORY/SCENE catalogue (window.SCENE_PATTERNS).
// Parallel to motion-techniques.jsx's MT.CATALOG, but one level up: where MT
// catalogs *motion* (the verbs), this catalogs *scenes* (the sentences) — each
// entry binds STORY (the narrative job) ↔ SCENERY (staging + environment) ↔
// MOTION (which MT techniques) ↔ IMAGERY (asset brief) ↔ TIMING ↔ SOUND.
//
// Why a separate catalog: a film is composed at TWO levels. You pick a sequence of
// SCENE PATTERNS to tell the story (this file), then each pattern is realized with
// MT techniques (motion-techniques.jsx). Storyboard = a chosen ordered list of
// patterns + their imagery briefs. Query with pickByArc('Demonstrate') etc.
//
// arcSlot vocab (the demo arc): Hook · Establish · Demonstrate · Breadth · Payoff.
// Most entries are PROVEN in our films (origin = the scene that ships it).

const SCENE_PATTERNS = [
  // ── Hook / Establish ──────────────────────────────────────────────────────
  { id:'BrandOpen', arcSlot:'Hook', proven:true, origin:'Smart Alerts §1 (intro) · NC brand open',
    story:'Name the product + the one promise; earn attention in 2s',
    scenery:'Centered hero glyph on a calm brand-color stage; ambient monitoring mesh',
    motion:['PulseRings','ScrambleText','ChromaticText','Levitate','Bloom'],
    imagery:'App-tile / wordmark / brand glyph (hero); faint texture bed',
    timing:'slow focus-pull in, generous hold, premium = no bounce', sound:'riser → soft impact on logo settle',
    pairsNext:['SurfaceEstablish','TheAsk'] },
  { id:'SurfaceEstablish', arcSlot:'Establish', proven:true, origin:'Smart Alerts §2 (real home page 1:1)',
    story:'Show the real product surface so the demo is credible',
    scenery:'Actual screenshot as a floating product card on the brand stage (used 1:1, NOT reconstructed)',
    motion:['PresCursor','defocus','CrossDissolve'],
    imagery:'Real screen capture(s) of the product home/surface',
    timing:'card settles, cursor glides in slow', sound:'soft ambient',
    pairsNext:['ClickNavigate','ZoomIntoSurface'] },

  // ── Demonstrate (the core loop) ───────────────────────────────────────────
  { id:'ClickNavigate', arcSlot:'Demonstrate', proven:true, origin:'Smart Alerts §2 (click bell)',
    story:'The user takes ONE clear action; the product responds',
    scenery:'Persistent surface; presentation cursor travels to a target and clicks',
    motion:['PresCursor','ClickRipple','CrossDissolve'],
    imagery:'Surface screenshot or reconstruction with a clear hit target',
    timing:'easeInOutCubic glide → dip-click → acknowledge (ripple+glow on target)', sound:'send/click SFX on press',
    pairsNext:['ZoomIntoSurface','FormFill','ChatWizard'] },
  { id:'ZoomIntoSurface', arcSlot:'Demonstrate', proven:true, origin:'Smart Alerts §3 (zoom → reconstructed panel)',
    story:'Move from "the real screenshot" into a crisp reconstruction we can animate',
    scenery:'Push-zoom toward a region of the real screenshot, then dissolve the soft real one into a sharp reconstructed component (often AIRipple-edged)',
    motion:['AIRipple','defocus','CrossDissolve'],
    imagery:'Screenshot (soft) + reconstructed UI component (sharp) of the same element',
    timing:'inOutCubic zoom, then crossfade real→reconstructed, settle from 1.07→1.0', sound:'whoosh on zoom',
    pairsNext:['FormFill','OptionRail'] },
  { id:'FormFill', arcSlot:'Demonstrate', proven:true, origin:'Smart Alerts §4 (create-alert modal)',
    story:'Show the product being configured — typing + choosing, value made concrete',
    scenery:'Reconstructed modal/form over a dimmed prior surface; auto-scroll reveals sections',
    motion:['Typewriter','PresCursor','TaskList'],
    imagery:'Reconstructed form with real field labels + 3D section icons',
    timing:'natural typing (caret), gentle auto-scroll, cursor lands on CTA', sound:'key ticks; soft section pops',
    pairsNext:['ConfirmCreate'] },
  { id:'ConfirmCreate', arcSlot:'Demonstrate', proven:true, origin:'Smart Alerts §5 (alert created)',
    story:'Close the loop — the action succeeds and persists (the payoff of the task)',
    scenery:'Modal closes, prior surface un-dims, a NEW artifact pops into place with a highlight ring',
    motion:['PulseRings','spring','CrossDissolve'],
    imagery:'The created object (chip/card) styled in-brand',
    timing:'button press → modal scale-out → object pops (outBack) + ring', sound:'success chime',
    pairsNext:['ChatWizard','OptionRail','Breadth'] },
  { id:'ChatWizard', arcSlot:'Demonstrate', proven:true, origin:'Smart Alerts §6 (monitor in chat)',
    story:'Show a SECOND path to the same value (meet users where they are)',
    scenery:'Stable browser card; real screenshots crossfade on each click; query TYPED into the input (baked text covered with input bg, typed on top); cursor steps a multi-step wizard',
    motion:['Typewriter','PresCursor','ClickRipple','CrossDissolve'],
    imagery:'Screenshot pairs (unselected→selected) for every wizard step',
    timing:'type → click → crossfade per step; brisk but legible', sound:'send on submit; tick per select',
    pairsNext:['OptionRail','Breadth'] },

  // ── Breadth ───────────────────────────────────────────────────────────────
  { id:'OptionRail', arcSlot:'Breadth', proven:true, origin:'Smart Alerts §7 (cadence)',
    story:'Show the RANGE of one dimension (here: alert frequency) as a tidy set of choices',
    scenery:'Hero icon + emanating pulses; a horizontal rail of option pills with per-pill density cues',
    motion:['PulseRings','ScrambleText','stagger'],
    imagery:'A motif icon (clock) + named options',
    timing:'icon settles, pills stagger L→R, density dots pulse per cadence', sound:'soft tick bed',
    pairsNext:['Broadcast','GlyphPayoff'] },
  { id:'Broadcast', arcSlot:'Breadth', proven:true, origin:'Smart Alerts §8 (channels) · Yaveon 0:40',
    story:'Show reach — the one thing goes EVERYWHERE (channels / platforms / surfaces)',
    scenery:'A central hero card with logo strips conveyor-streaming past both edges + ember scatter; resolves to named chips',
    motion:['FilmstripPass','EmberScatter','stagger'],
    imagery:'Real channel/app logos (telegram, whatsapp, email, in-app…)',
    timing:'card settles while strips stream; chips pop after; ambient scroll loop', sound:'whoosh bed; soft chip pops',
    pairsNext:['GlyphPayoff'] },

  // ── Payoff ────────────────────────────────────────────────────────────────
  { id:'GlyphPayoff', arcSlot:'Payoff', proven:true, origin:'Smart Alerts §9 (outro) · Yaveon ring',
    story:'Resolve the through-line into the brand mark; tagline + CTA',
    scenery:'Brand-spectrum glyph (e.g. ArcRing) assembles around the logo in negative space; tagline + CTA fade up',
    motion:['ArcRing','PulseRings','KineticTitle'],
    imagery:'Brand logo/mark (bookend the open); spectrum that threaded the film',
    timing:'arcs rotate+draw in (~1.6s), logo scales in, copy fades; calm', sound:'final swell + resolve chime',
    pairsNext:[] },

  // ── Reference patterns (not yet used in our films — targets) ───────────────
  { id:'VignetteMontage', arcSlot:'Demonstrate', proven:false, origin:'ourmotiondd (IKEA)',
    story:'A day-in-the-life: many short beats, each a small story, unified by ONE motif',
    scenery:'Color-blocked rooms (color = chapter) staged as flat elevation dioramas; a recurring "presenting hand" threads them',
    motion:['ColorBlockRooms','PresentingHand','ElevationDiorama','TopdownInsert'],
    imagery:'Per-beat room dioramas + a clay hand + product props',
    timing:'brisk, music-driven; ~2–3s/beat; cuts on the beat', sound:'continuous music bed; cut on transients',
    pairsNext:['GlyphPayoff'] },
  { id:'InstrumentHero', arcSlot:'Establish', proven:false, origin:'amekara',
    story:'Make an abstract capability tangible as a single hero object/instrument',
    scenery:'A glossy 3D instrument (dial/compass/orb) on a lit stage; top-down or rack-focus camera',
    motion:['Topdown3DDial','OrbStarfield','FlameIgnite','PortalReveal'],
    imagery:'A 3D hero object (needs 3D layer) OR a 2D stylized stand-in',
    timing:'TimingSignature: hold → anticipation → snap → settle', sound:'seek/tick on settle',
    pairsNext:['VistaReveal'] },

  // ── Premium cinematic brand-film patterns (majoranax) — a full film grammar ──
  { id:'CinematicColdOpen', arcSlot:'Hook', proven:false, origin:'majoranax',
    story:'Earn reverence: open in near-darkness on the hero, withhold, let one word arrive',
    scenery:'Letterboxed 2.39:1, near-black, extreme shallow-DOF macro of the hero; bars slide open; a single CapsReveal word',
    motion:['CineFrame','SlowPan','RackFocus','CapsReveal','LensStreak'],
    imagery:'A treated hero product/object shot (dark, glossy); teal-gold grade',
    timing:'very slow push-in, long holds, cross-dissolve — legato', sound:'sub-bass swell; one soft impact on the word',
    pairsNext:['ProductHeroReveal'] },
  { id:'ProductHeroReveal', arcSlot:'Establish', proven:false, origin:'majoranax',
    story:'Present the product as a hero object + a few elegant spec claims',
    scenery:'Hero product slowly orbiting/floating in a teal void; rack-focus to macro detail; minimal letter-spaced spec callouts that fade in/out',
    motion:['HeroOrbit','RackFocus','SlowPan','CapsReveal','LensStreak','CineFrame'],
    imagery:'Glossy product (3D or treated photo) + macro detail plates',
    timing:'reverent, 4–6s/shot, dissolves; one claim per beat', sound:'shimmer on flares; pad bed',
    pairsNext:['ExpertTestimonial','AspirationBRoll'] },
  { id:'ExpertTestimonial', arcSlot:'Demonstrate', proven:false, origin:'majoranax',
    story:'A human authority vouches — credibility between abstract beats',
    scenery:'Interview footage in a rounded card on a soft graded bg; LowerThird name/title draws in',
    motion:['RoundedCard','LowerThird','CineFrame'],
    imagery:'Talking-head clip (user-provided) + name/title',
    timing:'calm, holds for the soundbite (~5s)', sound:'the interview audio itself',
    pairsNext:['AspirationBRoll','LogoResolve'] },
  { id:'AspirationBRoll', arcSlot:'Breadth', proven:false, origin:'majoranax',
    story:'Show the human future this unlocks — emotional reach beyond the product',
    scenery:'A cross-dissolved montage of cinematic live-action b-roll (nature, people, craft, science), all under one grade',
    motion:['SlowPan','RackFocus','CineFrame','CapsReveal'],
    imagery:'4–6 cinematic plates (treated to match grade)',
    timing:'each shot a slow move; dissolves on the music; building', sound:'swelling score',
    pairsNext:['LogoResolve'] },
  { id:'LogoResolve', arcSlot:'Payoff', proven:false, origin:'majoranax',
    story:'Resolve to the brand mark on a clean field — the quiet stamp',
    scenery:'Letterbox lifts to black or clean bg; wordmark/logo fades up centered; bars optionally close',
    motion:['CineFrame','CapsReveal','LensStreak'],
    imagery:'Brand logo on solid/graded field',
    timing:'slow fade up, long hold, gentle', sound:'final resolve chord',
    pairsNext:[] },
];

function pickByArc(slot){ return SCENE_PATTERNS.filter(p=>p.arcSlot===slot); }
function patternsFor(mtName){ return SCENE_PATTERNS.filter(p=>(p.motion||[]).includes(mtName)); }

Object.assign(window, { SCENE_PATTERNS, pickByArc, patternsFor,
  ARC_SLOTS:['Hook','Establish','Demonstrate','Breadth','Payoff'] });
