// cc-prism.jsx — Concept ② Prism Dispersion.
// One white beam (the alert) enters a glass prism and refracts into the brand
// spectrum; each colored ray bends out to a channel, which lights as its ray lands.
// "One signal in, every channel out." (New technique: PrismSplit.)

function CCPrism(){
  const t = useClock(); const FX = window.FX;
  const px=860, py=540;                                  // prism apex (split point)
  const inX0=-20, inY=540;                               // beam entry (left)
  // fire every 2.8s: a bright packet travels the beam, then rays surge
  const period=2.8, age=t%period, f=t-age;
  const travel = CC_EZ.inOutCubic(CC_seg(t, f, f+0.6));  // 0..1 beam packet to prism
  const burst = CC_EZ.outCubic(CC_seg(t, f+0.55, f+1.25)); // rays draw out
  const settle = 1 - CC_seg(t, f+1.9, f+2.6);            // channels stay lit then dim

  const rays = CC_CHANNELS.map((ch,i)=>{
    const ty = 150 + i*195;                              // channel y (right column)
    const tx = 1560;
    return { ch, color:CC_SPECTRUM[i], tx, ty, i };
  });

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden',
      background:'radial-gradient(130% 110% at 30% 50%, #f7f1e6 0%, #ece4d4 70%, #e0d7c4 100%)' }}>

      <svg width="1920" height="1080" style={{ position:'absolute', inset:0 }}>
        <defs>
          {rays.map((r,i)=>(
            <linearGradient key={i} id={`pray${i}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={r.color} stopOpacity="0.95"/>
              <stop offset="100%" stopColor={r.color} stopOpacity="0.5"/>
            </linearGradient>
          ))}
          <filter id="pglow"><feGaussianBlur stdDeviation="6"/></filter>
        </defs>

        {/* incoming white beam */}
        <line x1={inX0} y1={inY} x2={CC_lerp(inX0,px,Math.max(travel,0.04))} y2={inY}
          stroke="#fff" strokeWidth={CC_lerp(10,22,travel)} strokeLinecap="round"
          filter="url(#pglow)" opacity="0.95"/>
        <line x1={inX0} y1={inY} x2={CC_lerp(inX0,px,Math.max(travel,0.04))} y2={inY}
          stroke={FX.text} strokeWidth="3" strokeLinecap="round" opacity="0.5"/>

        {/* refracted rays */}
        {rays.map((r,i)=>{
          const prog = CC_EZ.outCubic(Math.max(0, Math.min(1, (burst*1.15) - i*0.04)));
          const extend = Math.max(prog, 0.72);            // rays stay drawn between fires
          const ex = CC_lerp(px, r.tx, extend), ey = CC_lerp(py, r.ty, extend);
          const midx = (px+r.tx)/2;
          const d = `M ${px} ${py} Q ${midx} ${py + (r.ty-py)*0.15} ${ex} ${ey}`;
          return (
            <path key={i} d={d} fill="none" stroke={`url(#pray${i})`}
              strokeWidth={CC_lerp(5,12,Math.max(prog,0.5))} strokeLinecap="round" filter="url(#pglow)"
              opacity={Math.max(prog*0.95, settle*0.85, 0.42)}/>
          );
        })}
      </svg>

      {/* the prism */}
      <div style={{ position:'absolute', left:px-10, top:py, transform:'translate(-50%,-50%)' }}>
        <div style={{ position:'absolute', inset:-30, borderRadius:'50%',
          background:`radial-gradient(circle, #ffffffaa, #ffffff00 70%)`, opacity:0.5+travel*0.5 }}/>
        <svg width="210" height="240" viewBox="0 0 210 240" style={{ transform:`rotate(${Math.sin(t*0.5)*4}deg)` }}>
          <defs>
            <linearGradient id="glassP" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
              <stop offset="55%" stopColor="#dfeaf0" stopOpacity="0.55"/>
              <stop offset="100%" stopColor="#bcd2dc" stopOpacity="0.7"/>
            </linearGradient>
          </defs>
          <polygon points="105,18 196,222 14,222" fill="url(#glassP)"
            stroke="#ffffff" strokeOpacity="0.9" strokeWidth="2"/>
          <polygon points="105,18 196,222 14,222" fill="none"
            stroke={FX.text} strokeOpacity="0.12" strokeWidth="1"/>
          {/* inner spectrum sheen */}
          <polygon points="105,60 150,200 60,200" fill="none" stroke="#16b7c4" strokeOpacity={0.25+burst*0.4} strokeWidth="2"/>
        </svg>
      </div>

      {/* channel targets */}
      {rays.map((r,i)=>{
        const prog = CC_EZ.outCubic(Math.max(0, Math.min(1, (burst*1.15) - i*0.04)));
        const lit = Math.max(prog, settle, 0.55);
        return (
          <div key={i} style={{ position:'absolute', left:r.tx, top:r.ty, transform:'translate(-50%,-50%)' }}>
            {lit>0.2 && <div style={{ position:'absolute', inset:-22, borderRadius:'50%',
              background:`radial-gradient(circle, ${r.color}77, ${r.color}00 70%)`, opacity:lit }}/>}
            <div style={{ display:'flex', alignItems:'center', gap:18, transform:`translateX(${(1-lit)*-30}px)` }}>
              <div style={{ width:104, height:104, borderRadius:26, background:'#fff',
                border:`1px solid ${FX.border}`, display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:`0 16px 38px -18px rgba(30,40,30,0.5)`, transform:`scale(${CC_lerp(0.8,1,lit)})` }}>
                <img src={r.ch.logo} alt="" draggable="false" style={{ width:'62%', height:'62%', objectFit:'contain' }}/>
              </div>
              <span style={{ fontFamily:FX.ui, fontSize:26, fontWeight:700, color:FX.text, opacity:lit }}>{r.ch.name}</span>
            </div>
          </div>
        );
      })}

      <div style={{ position:'absolute', left:60, top:120, fontFamily:FX.ui }}>
        <div style={{ fontSize:40, fontWeight:800, color:FX.text, letterSpacing:'-0.02em', lineHeight:1.1 }}>
          One signal.<br/>Every channel.
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CCPrism });
