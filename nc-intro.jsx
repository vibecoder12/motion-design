// nc-intro.jsx
// "Introducing Natural Currency" opening beat.
// Adapts the reference template's motion (staggered title→subtitle→CTA entrance,
// slow background glow, glassy bottom pill) to the Natural Currency brand.

function IntroScene() {
  const time = window.useTime();
  const A = window.animate, E = window.Easing, cl = window.clamp;
  const lerp = (a,b,t)=>a+(b-a)*t;

  // staggered entrances (seconds)
  const kick  = A({from:0,to:1,start:0.15,end:0.7,ease:E.easeOutCubic})(time);
  const kickY = lerp(14,0, cl((time-0.15)/0.55,0,1));
  const w1    = A({from:0,to:1,start:0.45,end:1.2,ease:E.easeOutCubic})(time);
  const w1Y   = lerp(40,0, E.easeOutCubic(cl((time-0.45)/0.75,0,1)));
  const w2    = A({from:0,to:1,start:0.65,end:1.4,ease:E.easeOutCubic})(time);
  const w2Y   = lerp(40,0, E.easeOutCubic(cl((time-0.65)/0.75,0,1)));
  const sub   = A({from:0,to:1,start:1.15,end:1.85,ease:E.easeOutCubic})(time);
  const subY  = lerp(26,0, E.easeOutCubic(cl((time-1.15)/0.7,0,1)));
  const secO  = A({from:0,to:1,start:1.6,end:2.3,ease:E.easeOutCubic})(time);
  const pill  = A({from:0,to:1,start:2.1,end:2.9,ease:E.easeOutCubic})(time);
  const pillY = lerp(20,0, E.easeOutCubic(cl((time-2.1)/0.8,0,1)));

  // slow background glow + gentle breathing
  const glow = lerp(0.82, 1.16, cl(time/5,0,1)) + Math.sin(time*0.9)*0.012;
  // subtle title letter-spacing settle (premium)
  const ls = lerp(-0.01, -0.035, cl((time-0.45)/1.3,0,1));
  // live dot pulse
  const dotPh = (time % 2.4)/2.4; const dot = dotPh < 0.33 ? Math.sin((dotPh/0.33)*Math.PI) : 0;

  const sectors = ['Agriculture','Energy','Forestry','Minerals','Water'];

  return (
    <div style={{ position:'absolute', inset:0, background:NC.bg, overflow:'hidden',
      fontFamily:NC.ui, display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center' }}>

      {/* ambient grid (continuity with Analysis screen) */}
      <div style={{ position:'absolute', inset:0,
        backgroundImage:`linear-gradient(${NC.hairline} 1px, transparent 1px),
          linear-gradient(90deg, ${NC.hairline} 1px, transparent 1px)`,
        backgroundSize:'68px 68px', opacity:0.3,
        maskImage:'radial-gradient(110% 90% at 50% 50%, #000 20%, transparent 72%)',
        WebkitMaskImage:'radial-gradient(110% 90% at 50% 50%, #000 20%, transparent 72%)' }}/>

      {/* dual brand glow, slow scale */}
      <div style={{ position:'absolute', top:'50%', left:'50%', width:1100, height:1100,
        marginTop:-550, marginLeft:-550, borderRadius:'50%',
        transform:`scale(${glow})`, filter:'blur(40px)',
        background:`radial-gradient(closest-side, ${NC.cyan}1f, transparent 70%)` }}/>
      <div style={{ position:'absolute', top:'46%', left:'58%', width:760, height:760,
        marginTop:-380, marginLeft:-380, borderRadius:'50%',
        transform:`scale(${glow})`, filter:'blur(50px)',
        background:`radial-gradient(closest-side, ${NC.amber}14, transparent 70%)` }}/>

      {/* content */}
      <div style={{ position:'relative', zIndex:1, textAlign:'center',
        display:'flex', flexDirection:'column', alignItems:'center' }}>

        {/* kicker */}
        <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:34,
          opacity:kick, transform:`translateY(${kickY}px)` }}>
          <span style={{ position:'relative', width:9, height:9 }}>
            <span style={{ position:'absolute', inset:0, borderRadius:999, background:NC.cyan,
              boxShadow:`0 0 ${8+dot*16}px ${dot*3}px ${NC.cyan}` }}/>
          </span>
          <span style={{ fontFamily:NC.mono, fontSize:20, letterSpacing:'0.42em',
            textTransform:'uppercase', color:NC.textDim, fontWeight:600, paddingLeft:'0.42em' }}>
            Introducing
          </span>
        </div>

        {/* wordmark */}
        <div style={{ fontFamily:NC.display, fontWeight:800, fontSize:172, lineHeight:0.98,
          letterSpacing:`${ls}em`, display:'flex', gap:38, willChange:'transform,opacity' }}>
          <span style={{ color:NC.cyan, opacity:w1, transform:`translateY(${w1Y}px)`,
            display:'inline-block' }}>Natural</span>
          <span style={{ color:NC.amber, opacity:w2, transform:`translateY(${w2Y}px)`,
            display:'inline-block' }}>Currency</span>
        </div>

        {/* subtitle */}
        <div style={{ fontFamily:NC.ui, fontWeight:500, fontSize:40, color:NC.textDim,
          maxWidth:1180, lineHeight:1.3, marginTop:38, letterSpacing:'0.005em',
          opacity:sub, transform:`translateY(${subY}px)`, textWrap:'balance' }}>
          Intelligence on the deals, projects, and capital shaping
          global natural-resource flows.
        </div>

        {/* sector row */}
        <div style={{ display:'flex', alignItems:'center', gap:0, marginTop:40, opacity:secO }}>
          {sectors.map((s,i)=>(
            <React.Fragment key={s}>
              {i>0 && <span style={{ width:5, height:5, borderRadius:999,
                background:NC.textFaint, margin:'0 22px' }}/>}
              <span style={{ fontFamily:NC.mono, fontSize:21, letterSpacing:'0.16em',
                textTransform:'uppercase', color:NC.textFaint, fontWeight:500 }}>{s}</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* bottom CTA pill — leads into the Analysis demo */}
      <div style={{ position:'absolute', bottom:96, opacity:pill,
        transform:`translateY(${pillY}px)` }}>
        <div style={{ display:'flex', alignItems:'center', gap:16,
          fontFamily:NC.ui, fontSize:25, fontWeight:600, color:NC.text,
          background:'rgba(13,19,24,0.7)', backdropFilter:'blur(20px)',
          padding:'18px 34px', borderRadius:999,
          border:`1px solid ${NC.cyan}33`,
          boxShadow:`0 24px 50px -20px rgba(0,0,0,0.8), 0 0 40px -16px ${NC.cyan}55` }}>
          <Icon name="trend" size={24} color={NC.cyan} sw={2} />
          Explore Market Analysis
          <span style={{ display:'flex' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={NC.cyan}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6"/>
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { IntroScene });
