// nc-directions.jsx
// Three motion directions for the Analysis feed. Each exports:
//   build(time) -> { s, cues, cursor }
// where `s` is the screen state (see nc-screen.jsx), `cues` the caption list,
// `cursor` an optional pointer. All premium/calm: slow, confident eases.

const E = window.Easing;
const A = window.animate;
const lerp = (a,b,t)=>a+(b-a)*t;
const cl = window.clamp;

// ── article pool, grouped by content type ──────────────────────────────────
const ART = {
  All: [
    { id:'p1', cat:'PROFILE',     label:'APIARY · FIELD',   read:10, date:'May 19, 2026', title:'The apiarists turning pollination data into a tradable asset' },
    { id:'t1', cat:'TRANSACTION', label:'SAFFRON HARVEST',  read:11, date:'May 19, 2026', title:'Inside the saffron cooperatives reshaping Kashmir’s export economy' },
    { id:'n1', cat:'NEWS',        label:'AQUACULTURE',      read:10, date:'May 19, 2026', title:'Hydropower revival: $4B in upgrades across aging Western dams' },
  ],
  TRANSACTION: [
    { id:'t2', cat:'TRANSACTION', label:'LITHIUM · NV',     read:12, date:'May 18, 2026', title:'Lithium Americas finalizes Thacker Pass offtake with three automakers' },
    { id:'t3', cat:'TRANSACTION', label:'RARE EARTH',       read:9,  date:'May 18, 2026', title:'MP Materials leads rare-earth supply diversification outside China' },
    { id:'t4', cat:'TRANSACTION', label:'TIMBER FUND',      read:8,  date:'May 17, 2026', title:'Brookfield closes $1.2B sustainable-timber fund across North America' },
  ],
  NEWS: [
    { id:'n2', cat:'NEWS',        label:'DOE · POLICY',     read:7,  date:'May 19, 2026', title:'U.S. DOE commits $355M to expand domestic critical-mineral production' },
    { id:'n3', cat:'NEWS',        label:'GRID DEMAND',      read:6,  date:'May 19, 2026', title:'Copper holds above $10,000/t as grid-electrification demand tightens' },
    { id:'n4', cat:'NEWS',        label:'HYDRO DAM',        read:8,  date:'May 18, 2026', title:'Adds copper, silver and uranium to the 2026 Critical Minerals List' },
  ],
  PROFILE: [
    { id:'p2', cat:'PROFILE',     label:'OPERATOR',         read:13, date:'May 17, 2026', title:'The family operators quietly consolidating Midwest water rights' },
    { id:'p3', cat:'PROFILE',     label:'FORESTRY',         read:10, date:'May 16, 2026', title:'How one forestry fund turned carbon credits into recurring yield' },
    { id:'p4', cat:'PROFILE',     label:'APIARY · FIELD',   read:10, date:'May 16, 2026', title:'The apiarists turning pollination data into a tradable asset' },
  ],
  STRATEGY: [
    { id:'s1', cat:'STRATEGY',    label:'AQUACULTURE',      read:9,  date:'May 15, 2026', title:'Why aquaculture is the quiet frontier of food-security capital' },
    { id:'s2', cat:'STRATEGY',    label:'PORTFOLIO',        read:11, date:'May 15, 2026', title:'Building a resource portfolio that survives a commodity cycle' },
    { id:'s3', cat:'STRATEGY',    label:'WATER RIGHTS',     read:12, date:'May 14, 2026', title:'The strategic case for treating water as core infrastructure' },
  ],
  MARKET: [
    { id:'m1', cat:'MARKET',      label:'COPPER · LME',     read:6,  date:'May 19, 2026', title:'Copper holds above $10,000/t as grid-electrification demand tightens' },
    { id:'m2', cat:'MARKET',      label:'URANIUM',          read:7,  date:'May 18, 2026', title:'Uranium spot extends its run as utilities lock in long-term supply' },
    { id:'m3', cat:'MARKET',      label:'AG FUTURES',       read:8,  date:'May 18, 2026', title:'Soft-commodity futures firm as drought maps redraw supply forecasts' },
  ],
};
const CHIP_ORDER = ['All','TRANSACTION','NEWS','PROFILE','STRATEGY','MARKET'];

// chrome that just holds (ticker streaming + nav present)
function streamingTicker(time, speed = 64, dotPeriod = null) {
  // single block width ~ 2700px; loop within it
  const span = 2700;
  const x = -((time * speed) % span);
  let dot = 0;
  if (dotPeriod) { const ph = (time % dotPeriod) / dotPeriod; dot = ph < 0.32 ? Math.sin((ph/0.32)*Math.PI) : 0; }
  return { x, dot };
}
function cardsWith(list, anim) { return list.map((d)=>({ ...d, anim })); }

// ════════════════════════════════════════════════════════════════════════════
// DIRECTION A — "The Pulse"  (always-on)   ~11s
// ════════════════════════════════════════════════════════════════════════════
const DIR_A = {
  id:'A', name:'The Pulse', duration:11,
  build(time){
    const chromeO = A({from:0,to:1,start:0.2,end:1.1,ease:E.easeOutCubic})(time);
    const chromeY = lerp(-18,0, cl((time-0.2)/0.9,0,1));
    const tk = streamingTicker(time, 60, time > 5 ? 2.6 : null);

    // hero word reveal
    const mO = A({from:0,to:1,start:0.9,end:1.6,ease:E.easeOutCubic})(time);
    const aO = A({from:0,to:1,start:1.25,end:1.95,ease:E.easeOutCubic})(time);
    const subO = A({from:0,to:1,start:1.7,end:2.4,ease:E.easeOutCubic})(time);
    const hero = {
      mOpacity:mO, mY:lerp(28,0,cl((time-0.9)/0.7,0,1)),
      aOpacity:aO, aY:lerp(28,0,cl((time-1.25)/0.7,0,1)),
      subOpacity:subO, subY:lerp(16,0,cl((time-1.7)/0.7,0,1)),
    };

    // chips stagger
    const chipsO = A({from:0,to:1,start:2.3,end:3.0,ease:E.easeOutCubic})(time);
    const items = window.CHIPS.map((_,i)=>{
      const st = 2.4 + i*0.09;
      const p = cl((time-st)/0.5,0,1);
      return { o:E.easeOutCubic(p), y:lerp(14,0,E.easeOutCubic(p)) };
    });
    const searchO = A({from:0,to:1,start:2.9,end:3.5,ease:E.easeOutCubic})(time);

    // cards rise stagger
    const cards = cardsWith(ART.All).map((c,i)=>{
      const st = 3.1 + i*0.22;
      const p = cl((time-st)/0.85,0,1); const e = E.easeOutCubic(p);
      return { ...c, anim:{ o:e, y:lerp(60,0,e), scale:lerp(0.97,1,e) } };
    });

    // pulse rings — emanate from the LIVE dot; a double-beat lands on the
    // "never a missed heartbeat" VO line (~local 9.1–9.5)
    const pulse = [];
    const origin = { x:64, y:28 };
    [5.5, 9.05, 9.5].forEach((t0)=>{
      const lt = time - t0;
      if (lt>=0 && lt<2.0){ const p = lt/2.0;
        pulse.push({ x:origin.x, y:origin.y, r:lerp(20,520,E.easeOutCubic(p)), o:(1-p)*0.5 }); }
    });

    // captions: none — the voiceover narrates this beat
    const cues = [];
    return {
      s:{ cam:{scale:1,x:0,y:0}, chrome:{opacity:chromeO,y:chromeY},
        ticker:tk, hero, chips:{opacity:chipsO, active:0, items}, search:{opacity:searchO},
        cards, pulse },
      cues,
    };
  }
};

// ════════════════════════════════════════════════════════════════════════════
// DIRECTION B — "Breadth Sweep"  (depth across every angle)   ~12.5s
// ════════════════════════════════════════════════════════════════════════════
const DIR_B = {
  id:'B', name:'Breadth Sweep', duration:12.5,
  build(time){
    const chromeO = A({from:0,to:1,start:0.15,end:0.9,ease:E.easeOutCubic})(time);
    const tk = streamingTicker(time, 58);
    const mO = A({from:0,to:1,start:0.5,end:1.2,ease:E.easeOutCubic})(time);
    const hero = {
      mOpacity:mO, mY:lerp(22,0,cl((time-0.5)/0.7,0,1)),
      aOpacity:mO, aY:lerp(22,0,cl((time-0.5)/0.7,0,1)),
      subOpacity:A({from:0,to:1,start:0.9,end:1.5})(time), subY:lerp(14,0,cl((time-0.9)/0.6,0,1)),
    };
    const chipsO = A({from:0,to:1,start:1.2,end:1.7})(time);

    // sweep timeline: dwell on each chip
    const startSweep = 2.0, dwell = 1.7;
    const idxF = cl((time - startSweep)/dwell, 0, CHIP_ORDER.length - 1);
    const active = Math.min(CHIP_ORDER.length-1, Math.round(idxF));
    // transition progress within the current dwell (for card cross-fade)
    const seg = (time - startSweep)/dwell;
    const segFrac = seg - Math.floor(seg);
    const switching = seg >= 0 && active === Math.round(seg) ;

    // card set for active chip, cross-fading on switch
    const key = CHIP_ORDER[active];
    const fadeIn = cl(segFrac/0.42, 0, 1); // first 42% of dwell = entering
    const cards = cardsWith(ART[key] || ART.All).map((c,i)=>{
      const local = cl((segFrac - i*0.05)/0.45, 0, 1); const e = E.easeOutCubic(local);
      const o = time < startSweep ? E.easeOutCubic(cl((time-1.6-i*0.12)/0.6,0,1)) : lerp(0.0,1,e);
      const y = time < startSweep ? lerp(46,0,cl((time-1.6-i*0.12)/0.6,0,1)) : lerp(26,0,e);
      return { ...c, anim:{ o, y, scale:lerp(0.985,1,e) } };
    });

    const items = window.CHIPS.map((_,i)=>({ o:1, y:0 }));

    // cursor glides to the active chip (approx chip centers along the row)
    const chipX = [165, 360, 510, 645, 790, 935];
    const targetX = chipX[active];
    const cursor = time > 1.9 ? {
      x: targetX, y: 520, o: A({from:0,to:1,start:1.9,end:2.3})(time)*(time>11.6?A({from:1,to:0,start:11.6,end:12.2})(time):1),
      tap: (segFrac < 0.18 && time>startSweep) ? segFrac/0.18 : 0,
    } : null;

    const sectorLine = {
      All:'Every angle, in one feed.', TRANSACTION:'Deals — tracked end to end.',
      NEWS:'News across every sector.', PROFILE:'The operators behind the capital.',
      STRATEGY:'Strategy with real depth.', MARKET:'Markets, moving in real time.',
    };
    const cues = [
      { start:1.5, end:2.1, kicker:'Filter', text:'One feed. Every angle.', x:120, y:806, accent:NC.cyan },
      { start:2.2, end:12.2, kicker:CHIP_ORDER[active]==='All'?'All articles':window.CHIPS[active].label,
        text: sectorLine[key], x:120, y:806, accent:(window.CAT_STYLE[key]?.c)||NC.cyan },
    ];
    return { s:{ cam:{scale:1,x:0,y:0}, chrome:{opacity:chromeO,y:0}, ticker:tk, hero,
      chips:{opacity:chipsO, active, items}, search:{opacity:1}, cards, pulse:[] }, cues, cursor };
  }
};

// ════════════════════════════════════════════════════════════════════════════
// DIRECTION C — "Editorial Push-in"  (premium depth)   ~11.5s
// ════════════════════════════════════════════════════════════════════════════
const DIR_C = {
  id:'C', name:'Editorial Push-in', duration:11.5,
  build(time){
    // slow camera push + drift downward to reveal cards (like a slow scroll)
    const push = A({from:1.09,to:1.0,start:0,end:4.5,ease:E.easeInOutCubic})(time);
    const driftY = A({from:0,to:-150,start:3.2,end:10.5,ease:E.easeInOutSine})(time);
    const cam = { scale:push, x:0, y:driftY };

    const chromeO = A({from:0,to:1,start:0.3,end:1.4,ease:E.easeOutCubic})(time);
    const tk = streamingTicker(time, 42);

    // refined clip-wipe reveal of the whole title
    const clip = A({from:0,to:1,start:0.6,end:2.0,ease:E.easeInOutCubic})(time);
    const hero = { clip, mOpacity:1, aOpacity:1,
      subOpacity:A({from:0,to:1,start:1.8,end:2.6})(time),
      subY:lerp(18,0,cl((time-1.8)/0.8,0,1)) };

    const chipsO = A({from:0,to:1,start:2.4,end:3.2})(time);
    const items = window.CHIPS.map((_,i)=>{
      const p = cl((time-2.5-i*0.07)/0.5,0,1); return { o:E.easeOutCubic(p), y:0 };
    });

    // cards assemble with parallax depth + blur clearing
    const cards = cardsWith(ART.All).map((c,i)=>{
      const st = 3.0 + i*0.28;
      const p = cl((time-st)/1.1,0,1); const e = E.easeOutCubic(p);
      return { ...c, anim:{ o:e, y:lerp(80 + i*22,0,e), scale:lerp(1.04,1,e), blur:lerp(10,0,e) } };
    });

    const cues = [
      { start:1.4, end:5.2, kicker:'Natural Currency', text:'Deep analysis, across the natural-resource economy.', x:120, y:806, align:'left', accent:NC.cyan },
      { start:6.5, end:11.2, kicker:'Agriculture · Energy · Forestry · Minerals · Water', text:'The intelligence behind every flow.', x:120, y:806, accent:NC.amber },
    ];
    return { s:{ cam, chrome:{opacity:chromeO,y:0}, ticker:tk, hero,
      chips:{opacity:chipsO, active:0, items}, search:{opacity:A({from:0,to:1,start:3.0,end:3.6})(time)},
      cards, pulse:[] }, cues };
  }
};

const INTRO = { id:'I', name:'Introducing', duration:5, intro:true };
const DIRECTIONS = [INTRO, DIR_A, DIR_B, DIR_C];
Object.assign(window, { DIRECTIONS, INTRO, DIR_A, DIR_B, DIR_C, ART, CHIP_ORDER });
