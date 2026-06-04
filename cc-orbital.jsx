// cc-orbital.jsx — Concept ① Orbital Relay.
// The alert sits center; channels ride 3D-tilted elliptical orbits. The bell fires
// → a pulse ring expands and, as it sweeps past each orbiting channel, that channel
// ignites (bloom + toast). One signal rippling to every orbit. (New technique: OrbitField.)

function CCOrbital(){
  const t = useClock(); const FX = window.FX;
  const cx=960, cy=540;
  // each channel on an orbit: {r, speed, phase}
  const orbits = [
    { ch:CC_CHANNELS[0], r:330, speed:0.30, phase:0.0 },
    { ch:CC_CHANNELS[1], r:330, speed:0.30, phase:Math.PI },
    { ch:CC_CHANNELS[2], r:540, speed:-0.22, phase:0.6 },
    { ch:CC_CHANNELS[4], r:540, speed:-0.22, phase:0.6+Math.PI },
    { ch:CC_CHANNELS[3], r:740, speed:0.16, phase:1.2 },
  ];
  const ryF = 0.42;                                   // orbit flatten (3D tilt)
  // relay fire every 3.2s
  const period = 3.2, age = t % period, f = t - age;
  const pulseR = CC_EZ.outCubic(Math.min(1, age/1.7)) * 1180;
  const pulseOp = (1 - CC_seg(t, f+1.5, f+2.1)) * 0.9;

  const nodes = orbits.map((o,i)=>{
    const a = t*o.speed + o.phase;
    const x = cx + o.r*Math.cos(a);
    const y = cy + o.r*ryF*Math.sin(a);
    const depth = Math.sin(a);                          // -1 back .. 1 front
    const fwd = (depth+1)/2;
    const sc = CC_lerp(0.62, 1.12, fwd);
    const op = CC_lerp(0.4, 1, fwd);
    const z = Math.round(100 + depth*100);
    const dist = Math.hypot(x-cx, y-cy);
    const lit = Math.max(0, 1 - Math.abs(pulseR - dist)/130) * (age<1.9?1:0);
    return { ...o, x, y, sc, op, z, lit };
  });

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden',
      background:'radial-gradient(120% 100% at 50% 46%, #f8f3e9 0%, #efe7d6 60%, #e4dcc9 100%)' }}>
      <window.MT.NodeMesh t={t} cols={14} rows={8} color={FX.text} opacity={0.04} drift={6} scan={false}/>

      {/* orbit rings (tilted ellipses) */}
      <svg width="1920" height="1080" style={{ position:'absolute', inset:0 }}>
        {[330,540,740].map((r,i)=>(
          <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r*ryF} fill="none"
            stroke={FX.text} strokeOpacity="0.12" strokeWidth="1.5" strokeDasharray="2 7"/>
        ))}
      </svg>

      {/* relay pulse ring (also tilted) */}
      {pulseOp>0.02 && (
        <svg width="1920" height="1080" style={{ position:'absolute', inset:0 }}>
          <ellipse cx={cx} cy={cy} rx={pulseR} ry={pulseR*ryF} fill="none"
            stroke={FX.green} strokeOpacity={pulseOp} strokeWidth="3"/>
          <ellipse cx={cx} cy={cy} rx={pulseR*0.7} ry={pulseR*0.7*ryF} fill="none"
            stroke={FX.green} strokeOpacity={pulseOp*0.4} strokeWidth="2"/>
        </svg>
      )}

      {/* back-half nodes (z<150) */}
      {nodes.filter(n=>n.z<150).map((n,i)=><CCOrbNode key={'b'+i} n={n}/>) }

      {/* center alert seed */}
      <div style={{ position:'absolute', left:cx, top:cy, transform:'translate(-50%,-50%)', zIndex:150 }}>
        <div style={{ position:'absolute', inset:-60, borderRadius:'50%',
          background:`radial-gradient(circle, ${FX.green}33, ${FX.green}00 70%)`,
          transform:`scale(${1+0.12*Math.sin(t*2.2)})` }}/>
        <div style={{ width:172, height:172, borderRadius:'50%',
          background:'linear-gradient(150deg,#1f8f4d,#0b5f33)',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:`0 24px 60px -16px ${FX.green}cc, inset 0 2px 2px rgba(255,255,255,0.3)` }}>
          <CCBell size={96} wobble={age<0.5?Math.sin(t*26)*7:0}/>
        </div>
      </div>

      {/* front-half nodes */}
      {nodes.filter(n=>n.z>=150).map((n,i)=><CCOrbNode key={'f'+i} n={n}/>) }

      <div style={{ position:'absolute', left:0, right:0, bottom:64, textAlign:'center',
        fontFamily:FX.ui, fontSize:40, fontWeight:800, color:FX.text, letterSpacing:'-0.02em' }}>
        One alert. Every channel.
      </div>
    </div>
  );
}

function CCOrbNode({ n }){
  const FX = window.FX;
  const D = 108;
  return (
    <div style={{ position:'absolute', left:n.x, top:n.y, zIndex:n.z,
      transform:`translate(-50%,-50%) scale(${n.sc})`, opacity:n.op }}>
      {n.lit>0.15 && <div style={{ position:'absolute', inset:-26, borderRadius:'50%',
        background:`radial-gradient(circle, ${n.ch.accent}88, ${n.ch.accent}00 70%)`,
        opacity:n.lit, transform:`scale(${1+n.lit*0.6})` }}/>}
      <div style={{ width:D, height:D, borderRadius:28, background:'#fff',
        border:`1px solid ${FX.border}`, display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow:`0 18px 40px -18px rgba(30,40,30,0.5)`,
        transform:`translateY(${-n.lit*8}px)` }}>
        <img src={n.ch.logo} alt="" draggable="false" style={{ width:'62%', height:'62%', objectFit:'contain' }}/>
      </div>
      {/* ignition toast */}
      {n.lit>0.4 && (
        <div style={{ position:'absolute', left:'50%', top:-42, transform:'translateX(-50%)',
          whiteSpace:'nowrap', background:'#fff', border:`1px solid ${FX.border}`,
          borderRadius:999, padding:'5px 13px', fontFamily:FX.ui, fontSize:15, fontWeight:600,
          color:FX.text, opacity:(n.lit-0.4)/0.6, boxShadow:'0 6px 16px -8px rgba(0,0,0,0.3)',
          display:'flex', alignItems:'center', gap:7 }}>
          <span style={{ width:7, height:7, borderRadius:999, background:n.ch.accent }}/>New alert
        </div>
      )}
    </div>
  );
}

Object.assign(window, { CCOrbital });
