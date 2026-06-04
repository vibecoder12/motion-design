// nc-capabilities.jsx
// "Summary shot": a vertical filmstrip of product screens scrolls through a
// focus band on the LEFT while the RIGHT rail names the active capability and
// describes it. Self-narrating (no caption layer needed).

const NC_S = (typeof window !== 'undefined' && window.NC_SCREENS) || {};
const CAPS = [
  { idx:'01', n:'AI Assistant', img:NC_S.ai || 'assets/screens/ai.jpg',
    d:'Instant, sourced answers on commodities, sustainability, and markets.' },
  { idx:'02', n:'Analysis', img:NC_S.analysis || 'assets/screens/analysis.jpg',
    d:'Deep, original reporting across the natural-resource economy.' },
  { idx:'03', n:'Key Deals', img:NC_S.deals || 'assets/screens/deals.jpg',
    d:'Every transaction tracked — value, status, sector, and players.' },
  { idx:'04', n:'Snapshot', img:NC_S.snapshot || 'assets/screens/snapshot.jpg',
    d:'A live read on market activity and the signals moving each sector.' },
  { idx:'05', n:'Events', img:NC_S.events || 'assets/screens/events.jpg',
    d:'The conferences, summits, and expos where the industry meets.' },
];

// canvas geometry
const CAP = {
  SCREEN_W: 1000,
  get SCREEN_H(){ return Math.round(this.SCREEN_W * 868 / 1896); }, // 458
  GAP: 48,
  get PITCH(){ return this.SCREEN_H + this.GAP; },                  // 506
  LEFT_X: 92,
  FOCUS_CY: 540,
  RAIL_X: 1190,
  introT: 1.0,
  // local times (scene starts ~23.9s abs) when each capability is NAMED by the
  // voiceover — the filmstrip centers that screen as the VO says it.
  centers: [3.1, 5.6, 7.7, 9.6, 11.6],
};

function hexLerp(a, b, t){
  const pa = [parseInt(a.slice(1,3),16), parseInt(a.slice(3,5),16), parseInt(a.slice(5,7),16)];
  const pb = [parseInt(b.slice(1,3),16), parseInt(b.slice(3,5),16), parseInt(b.slice(5,7),16)];
  const c = pa.map((v,i)=> Math.round(v + (pb[i]-v)*t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

function CapabilitiesScene() {
  const time = window.useTime();
  const E = window.Easing, cl = window.clamp;
  const lerp = (a,b,t)=>a+(b-a)*t;
  const smooth = (t)=> E.easeInOutCubic(cl(t,0,1));
  const N = CAPS.length;

  // ── scroll / focus position (synced to the VO naming each capability) ──
  const C = CAP.centers;
  let scrollIdx = 0;
  if (time <= C[0]) {
    scrollIdx = 0;
  } else if (time >= C[N-1]) {
    scrollIdx = N - 1;
  } else {
    for (let i=0;i<N-1;i++){
      if (time < C[i+1]){
        const transStart = C[i+1] - 0.7;        // hold, then ease to next
        scrollIdx = time < transStart ? i : i + smooth((time - transStart)/0.7);
        break;
      }
    }
  }
  const railPos = scrollIdx;

  // ── intro ──
  const introP = smooth(time / CAP.introT);
  const stripX = (1 - introP) * 70;

  const stripTop = CAP.FOCUS_CY - CAP.SCREEN_H / 2 - scrollIdx * CAP.PITCH;

  return (
    <div style={{ position:'absolute', inset:0, background:NC.bg, overflow:'hidden',
      fontFamily:NC.ui }}>
      {/* ambient grid + glow (continuity) */}
      <div style={{ position:'absolute', inset:0,
        backgroundImage:`linear-gradient(${NC.hairline} 1px, transparent 1px),
          linear-gradient(90deg, ${NC.hairline} 1px, transparent 1px)`,
        backgroundSize:'68px 68px', opacity:0.22,
        maskImage:'radial-gradient(120% 90% at 30% 50%, #000 20%, transparent 72%)',
        WebkitMaskImage:'radial-gradient(120% 90% at 30% 50%, #000 20%, transparent 72%)' }}/>
      <div style={{ position:'absolute', top:140, left:-160, width:1100, height:900,
        borderRadius:'50%', background:`radial-gradient(closest-side, ${NC.cyan}12, transparent 70%)`,
        filter:'blur(30px)' }}/>

      {/* ── LEFT: scrolling filmstrip ── */}
      <div style={{ position:'absolute', left:0, top:0, width:1150, height:1080,
        overflow:'hidden',
        maskImage:'linear-gradient(180deg, transparent 0, #000 13%, #000 87%, transparent 100%)',
        WebkitMaskImage:'linear-gradient(180deg, transparent 0, #000 13%, #000 87%, transparent 100%)' }}>
        {CAPS.map((c, i) => {
          const d = Math.abs(i - scrollIdx);
          const focus = cl(1 - d, 0, 1);
          const top = stripTop + i * CAP.PITCH;
          const scale = lerp(0.9, 1, focus);
          const xoff = (1 - focus) * 26;
          return (
            <div key={c.n} style={{
              position:'absolute', left:CAP.LEFT_X + stripX + xoff, top,
              width:CAP.SCREEN_W, height:CAP.SCREEN_H,
              transform:`scale(${scale})`, transformOrigin:'left center',
              opacity:introP * lerp(0.26, 1, focus),
              borderRadius:18, overflow:'hidden',
              border:`1px solid ${focus>0.5 ? `rgba(31,195,221,${0.15+focus*0.4})` : NC.cardBorder}`,
              boxShadow: focus>0.4
                ? `0 50px 90px -40px rgba(0,0,0,0.9), 0 0 ${focus*70}px -20px ${NC.cyan}44`
                : '0 30px 60px -34px rgba(0,0,0,0.8)',
              willChange:'transform, opacity, top',
            }}>
              <img src={c.img} alt={c.n} draggable="false" style={{
                width:'100%', height:'100%', objectFit:'cover', objectPosition:'top center',
                display:'block', filter: focus>0.4 ? 'none' : 'saturate(0.85) brightness(0.82)' }}/>
              {/* dim veil on off-focus screens */}
              <div style={{ position:'absolute', inset:0, background:'#06080a',
                opacity:(1-focus)*0.4, pointerEvents:'none' }}/>
            </div>
          );
        })}
      </div>

      {/* ── RIGHT: capability rail ── */}
      <div style={{ position:'absolute', left:CAP.RAIL_X, top:0, width:1920-CAP.RAIL_X-80,
        height:1080 }}>
        {/* header */}
        <div style={{ position:'absolute', top:118, left:0, right:0, opacity:introP,
          transform:`translateY(${(1-introP)*14}px)` }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:18 }}>
            <span style={{ width:9, height:9, borderRadius:999, background:NC.cyan,
              boxShadow:`0 0 12px ${NC.cyan}` }}/>
            <span style={{ fontFamily:NC.mono, fontSize:15, letterSpacing:'0.32em',
              textTransform:'uppercase', color:NC.textDim, fontWeight:600 }}>The platform</span>
          </div>
          <div style={{ fontFamily:NC.display, fontWeight:700, fontSize:46, lineHeight:1.08,
            letterSpacing:'-0.02em', color:NC.text }}>
            Everything in <span style={{ color:NC.cyan }}>one place</span>
          </div>
        </div>

        {/* list */}
        {CAPS.map((c, i) => {
          const a = cl(1 - Math.abs(i - railPos), 0, 1);   // active amount
          const desc = cl((a - 0.45) / 0.55, 0, 1);
          const rowH = 142, startY = 300;
          const top = startY + i * rowH;
          const nameColor = hexLerp('#59636a', '#1fc3dd', a);
          return (
            <div key={c.n} style={{ position:'absolute', top, left:0, right:0, height:rowH,
              display:'flex', flexDirection:'column', justifyContent:'center',
              opacity:introP * lerp(0.55, 1, a),
              transform:`translateX(${(1-introP)*20 + (1-a)*0}px)` }}>
              {/* accent bar */}
              <div style={{ position:'absolute', left:-26, top:'50%',
                width:3, height:lerp(18, 92, a), marginTop:lerp(-9,-46,a),
                background:NC.cyan, opacity:a, borderRadius:2,
                boxShadow:a>0.5?`0 0 14px ${NC.cyan}88`:'none' }}/>
              <div style={{ display:'flex', alignItems:'baseline', gap:18 }}>
                <span style={{ fontFamily:NC.mono, fontSize:lerp(14,17,a),
                  color: a>0.5?NC.cyan:NC.textFaint, opacity:lerp(0.5,0.9,a),
                  fontWeight:600, letterSpacing:'0.1em' }}>{c.idx}</span>
                <span style={{ fontFamily:NC.display, fontWeight:lerp(500,700,a),
                  fontSize:lerp(30,50,a), lineHeight:1, color:nameColor,
                  letterSpacing:'-0.02em', willChange:'font-size,color' }}>{c.n}</span>
              </div>
              <div style={{ overflow:'hidden', height:desc*92, opacity:desc,
                transform:`translateY(${(1-desc)*-6}px)` }}>
                <p style={{ fontFamily:NC.ui, fontSize:22, lineHeight:1.42, color:NC.textDim,
                  margin:'14px 0 0', maxWidth:540, paddingLeft:36, textWrap:'pretty' }}>{c.d}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* overall progress bar */}
      <div style={{ position:'absolute', left:CAP.RAIL_X, bottom:84, width:1920-CAP.RAIL_X-80,
        height:3, background:'rgba(255,255,255,0.08)', borderRadius:2, opacity:introP }}>
        <div style={{ height:'100%', borderRadius:2, background:NC.cyan,
          width:`${cl(railPos/(N-1),0,1)*100}%`, boxShadow:`0 0 10px ${NC.cyan}` }}/>
      </div>
    </div>
  );
}

Object.assign(window, { CapabilitiesScene, CAPS });
