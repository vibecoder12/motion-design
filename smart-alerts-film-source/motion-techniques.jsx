// motion-techniques.jsx
// ─────────────────────────────────────────────────────────────────────────────
// Reusable, brand-agnostic MOTION TECHNIQUES library for the demo-film engine.
// Each technique is a pure function of time `t` (seconds) plus a `palette`, so
// it composes into any Stage timeline. Catalogued from real reference work
// (CoStar vision film) + our own builds (Natural Currency).
//
// Catalog (window.MT):
//   isoWireframe   — isometric wireframe structures that draw in edge-by-edge
//   topoLines      — animated topographic contour lines (drift + draw-on)
//   lineTrace      — glowing line that traces a stepped path between nodes,
//                    lighting each node as it arrives (the "journey" device)
//   kineticTitle   — bold condensed headline w/ ghost layer + clip/slide reveal
//   countUp        — number ticking up, formatted (stat callouts)
//   logoReveal     — geometric mark assembling + wordmark track-in
//   pulseRings     — rings emanating from a point (liveness/heartbeat)
//   helpers        — EZ (easings), seg (local progress), iso (projection)
// ─────────────────────────────────────────────────────────────────────────────

const EZ = {
  linear:    t => t,
  outCubic:  t => 1 - Math.pow(1 - t, 3),
  inCubic:   t => t * t * t,
  inOutCubic:t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2,
  outQuint:  t => 1 - Math.pow(1 - t, 5),
  outBack:   t => { const c1=1.70158,c3=c1+1; return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2); },
  inOutSine: t => -(Math.cos(Math.PI*t)-1)/2,
  // spring (deterministic, closed-form damped oscillator) — Motion-style settle
  // without a stateful solver, so it stays a pure function of t. damping 0..1.
  spring: (t, damping=0.5, freq=3.0) => {
    if (t<=0) return 0; if (t>=1) return 1;
    const z = Math.max(0.0001, Math.min(0.999, damping));
    const w = freq*Math.PI*2;
    const wd = w*Math.sqrt(1-z*z);
    return 1 - Math.exp(-z*w*t) * (Math.cos(wd*t) + (z*w/wd)*Math.sin(wd*t));
  },
  outBounce: t => {
    const n=7.5625, d=2.75;
    if (t<1/d) return n*t*t;
    if (t<2/d){ t-=1.5/d; return n*t*t+0.75; }
    if (t<2.5/d){ t-=2.25/d; return n*t*t+0.9375; }
    t-=2.625/d; return n*t*t+0.984375;
  },
  // stop-motion cadence: quantize seconds to a low fps so any animation reads as
  // hand-placed "on twos/threes". The defining timing primitive of collage/cut-out
  // animation (origin: collagex). Feed the result anywhere you'd use t.
  stepTime: (t, fps=8) => Math.floor(t*fps)/fps,
};
// deterministic per-element noise (stable hash → -1..1), for hand-placed jitter
const noise1 = (seed) => { const s = Math.sin(seed*127.1)*43758.5453; return 2*(s-Math.floor(s))-1; };
// local 0..1 progress between absolute seconds a..b
const seg = (t,a,b)=> Math.max(0, Math.min(1, (t-a)/(b-a)));
const lerp = (a,b,t)=> a+(b-a)*t;

// isometric projection: 3D (x,y up,z) -> screen [px,py]
function iso(x,y,z, ox,oy, s=1){
  const a = Math.PI/6; // 30°
  return [ ox + (x - z)*Math.cos(a)*s, oy + (x + z)*Math.sin(a)*s - y*s ];
}

// ── helper: a single SVG line that "draws in" with progress p (0..1) ──────────
function DrawLine({ x1,y1,x2,y2, p, color, w=2, glow=false }){
  const len = Math.hypot(x2-x1, y2-y1);
  const e = EZ.outCubic(Math.max(0,Math.min(1,p)));
  return (
    <line x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={color} strokeWidth={w} strokeLinecap="round"
      strokeDasharray={len} strokeDashoffset={len*(1-e)}
      style={ glow ? { filter:`drop-shadow(0 0 6px ${color})` } : undefined }/>
  );
}

// ── 1. ISO WIREFRAME ──────────────────────────────────────────────────────────
// boxes: [{x,z,w,d,h}] in iso units. They draw edge-by-edge, staggered.
function IsoWireframe({ t, start=0, dur=2.2, boxes, ox=960, oy=620, s=10,
                        color='#2a6fdb', glow=true }){
  const EDGES = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  return (
    <svg width="1920" height="1080" style={{ position:'absolute', inset:0, overflow:'visible' }}>
      {boxes.map((b,bi)=>{
        const c = [
          [b.x,0,b.z],[b.x+b.w,0,b.z],[b.x+b.w,0,b.z+b.d],[b.x,0,b.z+b.d],
          [b.x,b.h,b.z],[b.x+b.w,b.h,b.z],[b.x+b.w,b.h,b.z+b.d],[b.x,b.h,b.z+b.d],
        ].map(p=>iso(p[0],p[1],p[2], ox,oy,s));
        const bp = seg(t, start + bi*0.18, start + bi*0.18 + dur);
        return EDGES.map((e,ei)=>{
          const p = seg(bp, ei/EDGES.length*0.5, 1);
          return <DrawLine key={bi+'-'+ei} x1={c[e[0]][0]} y1={c[e[0]][1]}
            x2={c[e[1]][0]} y2={c[e[1]][1]} p={p} color={color} w={2} glow={glow}/>;
        });
      })}
    </svg>
  );
}

// ── 2. TOPO LINES ─────────────────────────────────────────────────────────────
function topoPath(cx,cy,r,seed){
  const pts=[], N=72;
  for(let i=0;i<=N;i++){
    const a = (i/N)*Math.PI*2;
    const rr = r * (1
      + 0.16*Math.sin(a*2 + seed)
      + 0.10*Math.sin(a*3 - seed*1.3)
      + 0.06*Math.sin(a*5 + seed*0.7));
    pts.push([cx+Math.cos(a)*rr, cy+Math.sin(a)*rr*0.72]);
  }
  return 'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'Z';
}
function TopoLines({ t, start=0, cx=960, cy=540, rings=9, gap=86, color='#2a6fdb',
                     baseOpacity=0.5, drift=true }){
  return (
    <svg width="1920" height="1080" style={{ position:'absolute', inset:0 }}>
      {Array.from({length:rings}).map((_,i)=>{
        const appear = seg(t, start + i*0.05, start + 0.8 + i*0.05);
        const dr = drift ? Math.sin(t*0.5 + i*0.6)*6 : 0;
        const r = 70 + i*gap + dr;
        const op = EZ.outCubic(appear) * baseOpacity * (1 - i/(rings*1.6));
        return <path key={i} d={topoPath(cx,cy,r,i*1.3)} fill="none"
          stroke={color} strokeWidth={i%3===0?2:1.3} opacity={op}/>;
      })}
    </svg>
  );
}

// ── 3. LINE TRACE "JOURNEY" ───────────────────────────────────────────────────
// nodes: [{x,y,label,icon}]. A stepped path connects them; a glowing stroke
// reveals along it; each node lights as the trace arrives.
function steppedPath(nodes){
  let d = `M ${nodes[0].x} ${nodes[0].y}`;
  const segs=[]; let prev=nodes[0];
  for(let i=1;i<nodes.length;i++){
    const n=nodes[i], mx=(prev.x+n.x)/2;
    d += ` L ${mx} ${prev.y} L ${mx} ${n.y} L ${n.x} ${n.y}`;
    const len = Math.abs(mx-prev.x)+Math.abs(n.y-prev.y)+Math.abs(n.x-mx);
    segs.push(len); prev=n;
  }
  return { d, segs, total: segs.reduce((a,b)=>a+b,0) };
}
function NodeIcon({ name, color, on }){
  const st={ stroke:color, strokeWidth:2, fill:'none', strokeLinecap:'round', strokeLinejoin:'round' };
  const ic={
    seed:   <><path d="M12 21V11" {...st}/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z" {...st}/><path d="M12 13C12 9 9 7 5 7c0 4 3 6 7 6z" {...st}/></>,
    harvest:<><path d="M4 13h16l-2 7H6z" {...st}/><path d="M8 13c0-4 2-7 4-9 2 2 4 5 4 9" {...st}/></>,
    roast:  <><path d="M12 3c3 4 4 6 4 9a4 4 0 1 1-8 0c0-3 1-5 4-9z" {...st}/></>,
    cup:    <><path d="M6 9h11v5a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" {...st}/><path d="M17 10h2a2 2 0 0 1 0 4h-2" {...st}/><path d="M9 5c0 1-1 1-1 2M12 4c0 1-1 1-1 2" {...st}/></>,
    pin:    <><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z" {...st}/><circle cx="12" cy="10" r="2.5" {...st}/></>,
    flag:   <><path d="M6 21V4M6 4h10l-2 4 2 4H6" {...st}/></>,
  };
  return <g style={{ filter: on?`drop-shadow(0 0 10px ${color})`:'none', transition:'none' }}>{ic[name]||ic.pin}</g>;
}
function LineTrace({ t, start=0, dur=4.2, nodes, color='#1fc3dd', faint='#1d3a6e',
                    text='#f5f6f7', dim='#8b95a0', mono="'JetBrains Mono',monospace" }){
  const { d, segs, total } = steppedPath(nodes);
  const p = EZ.inOutCubic(seg(t, start, start+dur));
  const cum=[]; let acc=0; segs.forEach(s=>{ acc+=s; cum.push(acc/total); });
  return (
    <svg width="1920" height="1080" style={{ position:'absolute', inset:0, overflow:'visible' }}>
      <path d={d} fill="none" stroke={faint} strokeWidth={2}/>
      <path d={d} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round"
        strokeDasharray={total} strokeDashoffset={total*(1-p)}
        style={{ filter:`drop-shadow(0 0 7px ${color})` }}/>
      {nodes.map((n,i)=>{
        const arrive = i===0 ? 0 : cum[i-1];
        const on = p >= arrive - 0.001;
        const pop = on ? EZ.outBack(seg(p, arrive, Math.min(1, arrive+0.12))) : 0;
        return (
          <g key={i} transform={`translate(${n.x},${n.y})`}>
            {on && <circle r={26*pop} fill="none" stroke={color} strokeWidth={2}
              opacity={Math.max(0,1-pop)}/>}
            <circle r={on?7:4} fill={on?color:faint}
              style={{ filter:on?`drop-shadow(0 0 8px ${color})`:'none' }}/>
            <g transform={`translate(${-19},${-72}) scale(${on?1.7:1.5})`} opacity={on?1:0.4}>
              <NodeIcon name={n.icon} color={on?color:dim} on={on}/>
            </g>
            <text x={n.tx||0} y={n.ty||44} textAnchor="middle" fill={on?text:dim}
              fontFamily={mono} fontSize="17" letterSpacing="3"
              style={{ textTransform:'uppercase', fontWeight:600 }}>{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 4. KINETIC TITLE ──────────────────────────────────────────────────────────
// variant 'kinetic' (bold, clip+ghost, uppercase) | 'soft' (fade+rise, any case)
function KineticTitle({ t, start=0, kicker, lines, color='#f5f6f7', accent='#1fc3dd',
                        ghost='rgba(255,255,255,0.06)', x='50%', y='50%', align='center',
                        display="'Archivo',sans-serif", mono="'JetBrains Mono',monospace",
                        size=120, soft=false, uppercase=true, weight=800 }){
  const kP = seg(t, start, start+0.6);
  return (
    <div style={{ position:'absolute', left:x, top:y, transform:'translate(-50%,-50%)',
      textAlign:align, width:'100%', pointerEvents:'none' }}>
      {kicker && <div style={{ fontFamily:mono, fontSize:size*0.16, letterSpacing:'0.4em',
        textTransform:'uppercase', color:accent, marginBottom:size*0.16,
        opacity:kP, transform:`translateY(${(1-kP)*14}px)`, paddingLeft:'0.4em' }}>{kicker}</div>}
      {lines.map((ln,i)=>{
        const lp = EZ.outQuint(seg(t, start+0.2+i*0.14, start+1.0+i*0.14));
        if (soft) {
          return (
            <div key={i} style={{ fontFamily:display, fontWeight:weight, fontSize:size,
              letterSpacing:'-0.012em', lineHeight:1.08, color,
              textTransform:uppercase?'uppercase':'none',
              opacity:lp, transform:`translateY(${(1-lp)*28}px)` }}>{ln}</div>
          );
        }
        return (
          <div key={i} style={{ position:'relative', overflow:'hidden', lineHeight:1.0 }}>
            <div style={{ position:'absolute', inset:0, fontFamily:display, fontWeight:weight,
              fontSize:size, letterSpacing:'-0.02em', color:ghost,
              transform:`translate(${(1-lp)*-20}px, 6px)` }}>{ln}</div>
            <div style={{ fontFamily:display, fontWeight:weight, fontSize:size,
              letterSpacing:'-0.02em', color, textTransform:uppercase?'uppercase':'none',
              transform:`translateY(${(1-lp)*size*0.9}px)` }}>{ln}</div>
          </div>
        );
      })}
    </div>
  );
}

// ── 5. COUNT UP ───────────────────────────────────────────────────────────────
function CountUp({ t, start=0, dur=1.6, from=0, to=100, prefix='', suffix='',
                  decimals=0, group=true }){
  const v = lerp(from, to, EZ.outQuint(seg(t, start, start+dur)));
  let s = decimals>0 ? v.toFixed(decimals) : Math.round(v).toString();
  if (group) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return <>{prefix}{s}{suffix}</>;
}

// ── 6. LOGO REVEAL ────────────────────────────────────────────────────────────
// mark = array of SVG polygon point-strings (assemble in); word track-ins.
function LogoReveal({ t, start=0, mark, word, color='#2a6fdb', text='#f5f6f7',
                     display="'Archivo',sans-serif", cx=960, cy=470, scale=1 }){
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
      <svg width="220" height="220" viewBox="0 0 100 100"
        style={{ transform:`scale(${scale})`, marginBottom:10 }}>
        {mark.map((pts,i)=>{
          const p = EZ.outBack(seg(t, start+i*0.07, start+0.6+i*0.07));
          return <polygon key={i} points={pts} fill={color}
            opacity={Math.max(0,Math.min(1,p))}
            transform={`translate(50 50) scale(${0.6+0.4*Math.max(0,Math.min(1,p))}) rotate(${(1-Math.max(0,Math.min(1,p)))*40}) translate(-50 -50)`}/>;
        })}
      </svg>
      <div style={{ fontFamily:display, fontWeight:800, fontSize:46, letterSpacing:'0.18em',
        textTransform:'uppercase', color:text,
        opacity:EZ.outCubic(seg(t,start+0.5,start+1.3)),
        transform:`translateY(${(1-EZ.outCubic(seg(t,start+0.5,start+1.3)))*12}px)` }}>{word}</div>
    </div>
  );
}

// ── 7. PULSE RINGS ────────────────────────────────────────────────────────────
function PulseRings({ t, fires=[], x=960, y=540, color='#1fc3dd', maxR=420, life=1.8 }){
  return (
    <svg width="1920" height="1080" style={{ position:'absolute', inset:0 }}>
      {fires.map((t0,i)=>{
        const lt=t-t0; if(lt<0||lt>life) return null;
        const p=lt/life;
        return <circle key={i} cx={x} cy={y} r={EZ.outCubic(p)*maxR} fill="none"
          stroke={color} strokeWidth={2} opacity={(1-p)*0.6}/>;
      })}
    </svg>
  );
}

// ── 8. TYPEWRITER ─────────────────────────────────────────────────────────────
// streaming text reveal at `cps` chars/sec, optional blinking caret.
function Typewriter({ t, start=0, text='', cps=32, caret=true, color, style }){
  if (t < start) return <span style={{ color, ...style }} />;
  const n = Math.floor((t-start)*cps);
  const shown = text.slice(0, Math.min(text.length, Math.max(0,n)));
  const done = n >= text.length;
  const blink = caret && (!done || Math.floor(t*1.6)%2===0);
  return <span style={{ color, ...style }}>{shown}{blink && <span style={{ opacity:0.55 }}>▏</span>}</span>;
}

// ── 9. TASK LIST (streaming agent log / staggered list) ───────────────────────
// items: [{text, tag?, icon?}]. Rows fade+slide in, staggered.
function TaskList({ t, start=0, stagger=0.5, items=[], color='#1c1a17', dim='#9a948a',
                   font="'Plus Jakarta Sans',sans-serif", mono="'JetBrains Mono',monospace",
                   size=22, width=760, gap=16 }){
  return (
    <div style={{ width, display:'flex', flexDirection:'column', gap }}>
      {items.map((it,i)=>{
        const p = EZ.outCubic(seg(t, start+i*stagger, start+i*stagger+0.5));
        return (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:14,
            opacity:p, transform:`translateY(${(1-p)*12}px)` }}>
            <span style={{ width:9, height:9, borderRadius:3, background:it.color||dim,
              flexShrink:0 }}/>
            <span style={{ fontFamily:font, fontSize:size, color }}>{it.text}</span>
            {it.tag && <span style={{ fontFamily:mono, fontSize:size*0.6, color:dim,
              border:`1px solid ${dim}55`, borderRadius:6, padding:'3px 9px', marginLeft:4,
              whiteSpace:'nowrap' }}>{it.tag}</span>}
          </div>
        );
      })}
    </div>
  );
}

// ── 10. ICON FIELD / CONSTELLATION ────────────────────────────────────────────
// scattered chips that pop+float around a centered headline.
// items: [{label, x, y, color?, bg?, size?}] in canvas px.
function IconField({ t, start=0, items=[], headline, sub, color='#1c1a17', accent='#9a948a',
                    display="'Source Serif 4',serif", cx=960, cy=540, drift=true }){
  const hP = EZ.outCubic(seg(t, start+0.3, start+1.2));
  return (
    <div style={{ position:'absolute', inset:0 }}>
      {items.map((it,i)=>{
        const p = EZ.outBack(seg(t, start+i*0.05, start+0.6+i*0.05));
        const fl = drift ? Math.sin(t*0.8 + i*1.3)*8 : 0;
        const pc = Math.max(0,Math.min(1,p));
        return (
          <div key={i} style={{ position:'absolute', left:it.x, top:it.y+fl,
            transform:`translate(-50%,-50%) scale(${pc})`, opacity:pc,
            width:it.size||60, height:it.size||60, borderRadius:16,
            background:it.bg||'#fff', boxShadow:'0 12px 30px -12px rgba(0,0,0,0.20)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontFamily:display, fontWeight:700, fontSize:(it.size||60)*0.4, color:it.color||accent }}>
            {it.label}
          </div>
        );
      })}
      <div style={{ position:'absolute', left:cx, top:cy, transform:'translate(-50%,-50%)',
        textAlign:'center', opacity:hP, width:'70%' }}>
        <div style={{ fontFamily:display, fontSize:86, color, lineHeight:1.06, fontWeight:400,
          letterSpacing:'-0.01em', textWrap:'balance' }}>{headline}</div>
        {sub && <div style={{ marginTop:16, fontFamily:display, fontSize:26, color:accent }}>{sub}</div>}
      </div>
    </div>
  );
}

// ── 11. CHROMATIC TEXT (RGB-split glitch that resolves) ───────────────────────
function ChromaticText({ t, start=0, dur=1.0, text, size=120, weight=800,
                        color='#1c1b18', cool='#16b7c4', warm='#ff5a2a', maxShift=20,
                        font="'IBM Plex Sans',sans-serif", style }){
  if (t < start) return <span style={{ ...style, opacity:0 }} aria-hidden="true">.</span>;
  const p = EZ.outCubic(seg(t, start, start+dur));
  const jit = p<1 ? Math.sin(t*55)*(1-p)*3 : 0;
  const shift = (1-p)*maxShift + jit;
  const layer = { position:'absolute', left:0, top:0, fontFamily:font, fontWeight:weight,
    fontSize:size, letterSpacing:'-0.02em', whiteSpace:'nowrap' };
  return (
    <span style={{ position:'relative', display:'inline-block', fontFamily:font, fontWeight:weight,
      fontSize:size, letterSpacing:'-0.02em', color:'transparent', whiteSpace:'nowrap', ...style }}>
      {text}
      <span aria-hidden="true" style={{ ...layer, color:cool, transform:`translateX(${-shift}px)`,
        opacity:0.85, mixBlendMode:'multiply' }}>{text}</span>
      <span aria-hidden="true" style={{ ...layer, color:warm, transform:`translateX(${shift}px)`,
        opacity:0.85, mixBlendMode:'multiply' }}>{text}</span>
      <span aria-hidden="true" style={{ ...layer, color }}>{text}</span>
    </span>
  );
}

// ── 12. CHROMATIC IMAGE (RGB-split shimmer on a logo/image that resolves) ──────
function ChromaticImage({ t, start=0, dur=1.1, src, height=170, maxShift=18, blur=true }){
  const p = EZ.outCubic(seg(t, start, start+dur));
  const shift = (1-p)*maxShift + (p<1?Math.sin(t*50)*(1-p)*2.5:0);
  const g = { position:'absolute', left:0, top:0, height, width:'auto', opacity:(1-p)*0.7 };
  return (
    <span style={{ position:'relative', display:'inline-block', height }}>
      <img src={src} alt="" style={{ height, width:'auto', display:'block',
        filter: blur? `blur(${(1-p)*5}px)`:'none' }}/>
      {p<1 && <img src={src} aria-hidden="true" style={{ ...g, transform:`translateX(${-shift}px)`,
        filter:'hue-rotate(150deg) saturate(2.2)', mixBlendMode:'multiply' }}/>}
      {p<1 && <img src={src} aria-hidden="true" style={{ ...g, transform:`translateX(${shift}px)`,
        filter:'hue-rotate(-40deg) saturate(2.2)', mixBlendMode:'multiply' }}/>}
    </span>
  );
}

// ── 13. CODE RAIN (translucent scrolling code texture) ────────────────────────
const CODE_LINES = ['const app = express();','app.get("/markets", () => {','await frondex.research(q);',
  'return res.json(data);','if (signal.alert) notify();','// monitor · match · execute',
  'const deals = await match(thesis);','portfolio.rebalance();','await connect("calendar");',
  'export default workspace;','const orb = useAgent();','stream.on("token", render);'];
function CodeRain({ t, color='#1c1b18', opacity=0.05, cols=8, size=19, speed=46,
                   font="'IBM Plex Mono',monospace" }){
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none', opacity }}>
      {Array.from({length:cols}).map((_,c)=>{
        const sp = speed + (c%3)*20;
        const off = ((t*sp) % 640);
        const x = (c+0.5)*(1920/cols);
        return (
          <div key={c} style={{ position:'absolute', left:x, top:-160, transform:`translateY(${off}px)`,
            display:'flex', flexDirection:'column', gap:13, fontFamily:font, fontSize:size, color,
            whiteSpace:'nowrap' }}>
            {Array.from({length:22}).map((_,i)=>(<span key={i}>{CODE_LINES[(c*5+i)%CODE_LINES.length]}</span>))}
          </div>
        );
      })}
    </div>
  );
}

// ── 14. BLOOM (soft radial light flares — fire on transitions/reveals) ─────────
function Bloom({ t, fires=[], x='50%', y='44%', color='#ff7a2a', maxR=1000, life=1.3, peak=0.5 }){
  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
      {fires.map((t0,i)=>{
        const lt=t-t0; if(lt<0||lt>life) return null;
        const p=lt/life; const a=Math.sin(p*Math.PI)*peak; const r=(0.4+p*0.9)*maxR;
        return <div key={i} style={{ position:'absolute', left:x, top:y, width:r, height:r,
          marginLeft:-r/2, marginTop:-r/2, borderRadius:'50%', opacity:a,
          background:`radial-gradient(closest-side, ${color}, transparent 70%)`, filter:'blur(46px)' }}/>;
      })}
    </div>
  );
}
// defocus helper: blur amount that clears over [start,start+dur] (use as CSS filter)
function defocus(t, start, dur, maxBlur=14){ return (1-EZ.outCubic(seg(t,start,start+dur)))*maxBlur; }

// ── 15. DEVICE FLOAT (3D perspective tilt + parallax drift) ───────────────────
function DeviceFloat({ t, tiltX=7, tiltY=-13, drift=1.3, persp=1700, enter=0, enterDur=1.1,
                      shadow=true, children }){
  const e = EZ.outCubic(seg(t, enter, enter+enterDur));
  const rx = lerp(tiltX*1.5, tiltX, e) + Math.cos(t*0.42)*drift;
  const ry = lerp(tiltY*1.5, tiltY, e) + Math.sin(t*0.5)*drift;
  return (
    <div style={{ perspective:persp, opacity:e }}>
      <div style={{ transform:`rotateX(${rx}deg) rotateY(${ry}deg) scale(${lerp(0.92,1,e)})`,
        transformStyle:'preserve-3d',
        filter: shadow?'drop-shadow(0 70px 90px rgba(0,0,0,0.30))':'none', willChange:'transform' }}>
        {children}
      </div>
    </div>
  );
}

// ── 16. VELOCITY BLUR (directional motion-blur on an asset as it settles) ──────
function VelocityBlur({ t, start=0, dur=0.9, fromX=0, fromY=0, x=0, y=0, maxBlur=22, children }){
  const rid = React.useId().replace(/[:]/g,'');
  const p = EZ.outCubic(seg(t, start, start+dur));
  const cx = lerp(fromX,x,p), cy = lerp(fromY,y,p);
  const vel = 1-p;
  const horiz = Math.abs(x-fromX) >= Math.abs(y-fromY);
  const bx = (horiz?maxBlur:1.5)*vel, by = (horiz?1.5:maxBlur)*vel;
  return (
    <div style={{ transform:`translate(${cx}px,${cy}px)`, opacity:Math.min(1,0.2+p*1.2),
      filter: vel>0.02?`url(#vb${rid})`:'none', willChange:'transform,filter' }}>
      <svg width="0" height="0" style={{ position:'absolute' }} aria-hidden="true">
        <filter id={`vb${rid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation={`${bx.toFixed(2)} ${by.toFixed(2)}`}/>
        </filter>
      </svg>
      {children}
    </div>
  );
}

// ── 17. KEN BURNS (slow scale/pan on a photo) ─────────────────────────────────
function KenBurns({ t, src, dur=12, zoomFrom=1.06, zoomTo=1.22, panFrom=[0,0], panTo=[-28,-18],
                   opacity=1, blur=0, style }){
  const p = EZ.inOutSine(Math.max(0,Math.min(1,t/dur)));
  const z=lerp(zoomFrom,zoomTo,p), px=lerp(panFrom[0],panTo[0],p), py=lerp(panFrom[1],panTo[1],p);
  return <img src={src} alt="" style={{ position:'absolute', inset:0, width:'100%', height:'100%',
    objectFit:'cover', opacity, transform:`scale(${z}) translate(${px}px,${py}px)`,
    filter:blur?`blur(${blur}px)`:'none', willChange:'transform', ...style }}/>;
}

// ── 18. NODE MESH (animated dot-grid + connections — "AI analyzing" overlay) ───
function NodeMesh({ t, x=0, y=0, w=1920, h=1080, cols=11, rows=7, color='#1c1b18',
                   opacity=0.5, drift=10, scan=true }){
  const pts=[];
  for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){
    const px = x + (c/(cols-1))*w + Math.sin(t*0.8 + c*0.6 + r)*drift;
    const py = y + (r/(rows-1))*h + Math.cos(t*0.7 + r*0.7 + c)*drift;
    pts.push([px,py,c,r]);
  }
  const idx=(c,r)=>r*cols+c;
  const lines=[];
  for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){
    if(c<cols-1) lines.push([pts[idx(c,r)],pts[idx(c+1,r)]]);
    if(r<rows-1) lines.push([pts[idx(c,r)],pts[idx(c,r+1)]]);
  }
  const scanX = scan ? x + ((t*0.35)%1)*w : -1;
  return (
    <svg width="1920" height="1080" style={{ position:'absolute', inset:0, opacity, pointerEvents:'none' }}>
      {lines.map((l,i)=>(<line key={i} x1={l[0][0]} y1={l[0][1]} x2={l[1][0]} y2={l[1][1]}
        stroke={color} strokeWidth={0.7} opacity={0.4}/>))}
      {pts.map((p,i)=>{
        const near = scan ? Math.max(0, 1-Math.abs(p[0]-scanX)/140) : 0;
        return <circle key={i} cx={p[0]} cy={p[1]} r={1.8+near*2.6} fill={color}
          opacity={0.5+near*0.5}/>;
      })}
    </svg>
  );
}

// ── 19. BLEACH DISSOLVE (overexposure light-leak bridge between scenes) ────────
function BleachDissolve({ t, fires=[], dur=0.75, color='#fdfbf6', peak=0.96 }){
  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
      {fires.map((t0,i)=>{ const lt=t-t0; if(lt<0||lt>dur) return null;
        const a=Math.sin((lt/dur)*Math.PI)*peak;
        return <div key={i} style={{ position:'absolute', inset:0, background:color, opacity:a }}/>;
      })}
    </div>
  );
}

// ── 20. SCRAMBLE TEXT (decode/scramble reveal) ───────────────────────────────
const SCRAMBLE_GLYPHS = '▘▝▌▖01<>/{}[]#%&$@ABCDEFGHJKLMNPQRSTUVWXYZ';
function ScrambleText({ t, start=0, text='', cps=26, scrambleAhead=5, color, style,
                       seed=7, font, weight, size }){
  const baseStyle = { color, fontFamily:font, fontWeight:weight, fontSize:size, ...style };
  if (t < start) return <span style={{ ...baseStyle, opacity:0 }} aria-hidden="true">{text}</span>;
  const resolved = Math.floor((t-start)*cps);
  const out = [];
  for (let i=0;i<text.length;i++){
    if (text[i]===' '){ out.push(' '); continue; }
    if (i < resolved) out.push(text[i]);
    else if (i < resolved + scrambleAhead){
      const k = Math.floor((Math.abs(Math.sin((t*37)+(i*seed)))*SCRAMBLE_GLYPHS.length));
      out.push(SCRAMBLE_GLYPHS[k % SCRAMBLE_GLYPHS.length]);
    } else out.push('');
  }
  return <span style={baseStyle}>{out.join('')}</span>;
}

// ── 21. SPLIT TEXT (per-character stagger reveal) ─────────────────────────────
// mode: 'rise' | 'wavy' | 'scatter'
function SplitText({ t, start=0, text='', mode='rise', stagger=0.03, dur=0.6,
                    color, style, font, weight, size, seed=3 }){
  const chars = text.split('');
  const rnd = i => { const x=Math.sin((i+1)*seed*12.9898)*43758.5453; return x-Math.floor(x); };
  return (
    <span style={{ display:'inline-block', color, fontFamily:font, fontWeight:weight, fontSize:size, ...style }}>
      {chars.map((c,i)=>{
        const p = EZ.outCubic(seg(t, start+i*stagger, start+i*stagger+dur));
        let tx=0,ty=0,rot=0;
        if (mode==='rise')    ty=(1-p)*size*0.7||(1-p)*40;
        if (mode==='wavy')    ty=(1-p)*40 + Math.sin(t*3+i*0.5)*(p>0.99?4:0);
        if (mode==='scatter'){ tx=(1-p)*(rnd(i)-0.5)*260; ty=(1-p)*(rnd(i+9)-0.5)*220; rot=(1-p)*(rnd(i+3)-0.5)*120; }
        return <span key={i} style={{ display:'inline-block', opacity:p, whiteSpace:'pre',
          transform:`translate(${tx}px,${ty}px) rotate(${rot}deg)`, willChange:'transform,opacity' }}>{c}</span>;
      })}
    </span>
  );
}

// ── 22. AI RIPPLE (Apple-Intelligence conic shimmer around a box) ─────────────
function AIRipple({ t, radius=20, thickness=3, speed=0.4, hueShift=true,
                   colors=['#1fc36a','#16b7c4','#b69bff','#f4a91f','#1fc36a'], glow=18, children }){
  const rid = React.useId().replace(/[:]/g,'');
  const ang = (t*speed*360)%360;
  const pulse = 0.7 + Math.sin(t*2.2)*0.3;
  const stops = colors.join(',');
  return (
    <div style={{ position:'relative', display:'inline-block' }}>
      {/* shimmer ring */}
      <div aria-hidden="true" style={{ position:'absolute', inset:-thickness, borderRadius:radius+thickness,
        background:`conic-gradient(from ${ang}deg, ${stops})`,
        filter:`blur(${glow*0.4}px)`, opacity:0.55*pulse,
        WebkitMask:`linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
        WebkitMaskComposite:'xor', maskComposite:'exclude', padding:thickness,
      }}/>
      <div aria-hidden="true" style={{ position:'absolute', inset:-thickness, borderRadius:radius+thickness,
        background:`conic-gradient(from ${ang}deg, ${stops})`, padding:thickness,
        WebkitMask:`linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)`,
        WebkitMaskComposite:'xor', maskComposite:'exclude', opacity:pulse,
      }}/>
      <div style={{ position:'relative', borderRadius:radius, overflow:'hidden' }}>{children}</div>
    </div>
  );
}

// ── 23. IRIS WIPE (circular reveal/cover transition) ──────────────────────────
// mode: 'reveal' (start covered → hole grows → scene shown; transparent after)
//       'cover'  (start open → disc grows → fully covered at end)
// Inactive (fully transparent) before `start` so it never blanks earlier beats.
function IrisWipe({ t, start=0, dur=0.9, mode='reveal', color='#ffffff', x='50%', y='50%' }){
  if (t < start) return null;
  const p = EZ.inOutCubic(seg(t, start, start+dur));
  const cover = 80; // vmax radius that fully covers
  // reveal: hole radius grows 0→cover (covered → revealed)
  // cover:  hole radius shrinks cover→0 (revealed → covered)
  const r = mode==='cover' ? lerp(cover,0,p) : lerp(0,cover,p);
  return <div style={{ position:'absolute', inset:0, background:color, pointerEvents:'none',
    WebkitMaskImage:`radial-gradient(circle at ${x} ${y}, transparent ${r}vmax, #000 ${r}vmax)`,
    maskImage:`radial-gradient(circle at ${x} ${y}, transparent ${r}vmax, #000 ${r}vmax)` }}/>;
}

// ── 24. WORD FLANK (centered keyword + words sliding in from L/R, two-tone) ────
// parts: [{text, color, from:'left'|'right'|'center'}]
function WordFlank({ t, start=0, stagger=0.18, dur=0.7, parts=[], gap=18, size=72,
                   weight=700, font, style }){
  return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center',
      fontFamily:font, fontWeight:weight, fontSize:size, letterSpacing:'-0.02em', ...style }}>
      {parts.map((p,i)=>{
        const prog = EZ.outCubic(seg(t, start+i*stagger, start+i*stagger+dur));
        const dir = p.from==='left'?-1:p.from==='right'?1:0;
        const tx = dir*(1-prog)*120;
        const sc = p.from==='center'?lerp(0.8,1,prog):1;
        return <span key={i} style={{ display:'inline-block', color:p.color, opacity:prog,
          marginLeft: i? gap : 0,
          transform:`translateX(${tx}px) scale(${sc})`, whiteSpace:'nowrap', willChange:'transform,opacity' }}>{p.text}</span>;
      })}
    </div>
  );
}

// ── 25. ANIMATE NUMBER (rolling count with format) ────────────────────────────
function AnimateNumber({ t, start=0, dur=1.4, from=0, to=100, decimals=0, prefix='', suffix='',
                        ease='outCubic', color, style }){
  const p = (EZ[ease]||EZ.outCubic)(seg(t, start, start+dur));
  const v = lerp(from, to, p);
  const txt = prefix + v.toFixed(decimals) + suffix;
  return <span style={{ color, fontVariantNumeric:'tabular-nums', ...style }}>{txt}</span>;
}

// ── 26. GRADIENT BAR (progress bar with gradient fill) ────────────────────────
function GradientBar({ t, start=0, dur=1.6, to=0.95, height=44, radius=999,
                      colors=['#5b3a9c','#1c8a45'], track='rgba(0,0,0,0.06)', width=680, ease='outCubic' }){
  const p = (EZ[ease]||EZ.outCubic)(seg(t, start, start+dur));
  return (
    <div style={{ width, height, borderRadius:radius, background:track, overflow:'hidden' }}>
      <div style={{ height:'100%', width:`${to*p*100}%`, borderRadius:radius,
        background:`linear-gradient(90deg, ${colors.join(',')})`,
        boxShadow:`0 6px 22px -6px ${colors[colors.length-1]}88` }}/>
    </div>
  );
}

// ── 27. LEVITATE (slow float/bob wrapper) ─────────────────────────────────────
function Levitate({ t, amp=14, speed=0.6, phase=0, rot=0, children }){
  const y = Math.sin(t*speed + phase)*amp;
  const r = rot ? Math.sin(t*speed*0.7 + phase)*rot : 0;
  return <div style={{ transform:`translateY(${y}px) rotate(${r}deg)`, willChange:'transform' }}>{children}</div>;
}

// ── 28. PHOTO CARD FIELD (tilted media cards float + parallax around center) ──
// cards: [{src?, label?, sub?, x, y, w?, h?, rot?, tint?}] in canvas px (center-anchored).
function PhotoCardField({ t, start=0, stagger=0.12, cards=[], headline, sub,
                         color='#1c1b18', accent='#6f6a61', font, hSize=66, drift=true }){
  const hP = EZ.outCubic(seg(t, start+0.4, start+1.3));
  return (
    <div style={{ position:'absolute', inset:0 }}>
      {cards.map((c,i)=>{
        const p = EZ.outCubic(seg(t, start+i*stagger, start+0.7+i*stagger));
        const pc = Math.max(0,Math.min(1,p));
        const w=c.w||300, h=c.h||190, rot=c.rot||0;
        const fy = drift ? Math.sin(t*0.7 + i*1.3)*10 : 0;
        const fx = drift ? Math.cos(t*0.55 + i*0.9)*6 : 0;
        const slideY = (1-pc)*40;
        return (
          <div key={i} style={{ position:'absolute', left:c.x, top:c.y+fy+slideY,
            transform:`translate(-50%,-50%) translateX(${fx}px) rotate(${rot}deg) scale(${lerp(0.9,1,pc)})`,
            width:w, height:h, opacity:pc, borderRadius:18, overflow:'hidden',
            background:'#fff', border:'1px solid rgba(0,0,0,0.06)',
            boxShadow:'0 30px 60px -26px rgba(0,0,0,0.32)', willChange:'transform,opacity' }}>
            {c.src
              ? <img src={c.src} alt="" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
              : <div style={{ position:'absolute', inset:0, background:
                  `repeating-linear-gradient(135deg, ${c.tint||'#e9eef0'} 0 14px, ${c.tint?c.tint+'cc':'#e1e7ea'} 14px 28px)` }}/>}
            {(c.label||c.sub) && (
              <div style={{ position:'absolute', left:0, right:0, bottom:0, padding:'12px 14px',
                background:'linear-gradient(transparent, rgba(0,0,0,0.55))', color:'#fff', textAlign:'left' }}>
                {c.label && <div style={{ fontFamily:font, fontWeight:700, fontSize:16 }}>{c.label}</div>}
                {c.sub && <div style={{ fontFamily:font, fontSize:12, opacity:0.85 }}>{c.sub}</div>}
              </div>
            )}
          </div>
        );
      })}
      {(headline||sub) && (
        <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
          textAlign:'center', width:'62%', opacity:hP }}>
          {headline && <div style={{ fontFamily:font, fontWeight:800, fontSize:hSize, color,
            letterSpacing:'-0.025em', lineHeight:1.08, textWrap:'balance' }}>{headline}</div>}
          {sub && <div style={{ fontFamily:font, fontSize:24, color:accent, marginTop:16 }}>{sub}</div>}
        </div>
      )}
    </div>
  );
}

// ── FILMSTRIP PASS (Yaveon 0:40 — center hero card flanked by streaking strips) ─
// A bold center hero card with vertical thumbnail strips conveyor-scrolling past
// BOTH edges (opposite directions), plus an optional ember bloom-scatter at the
// leading edge. Brand-agnostic: pass a palette + strip thumbnails (img src or tint).
// `prog` 0→1 drives the conveyor distance; `enter` 0→1 settles the hero card.
function FilmstripPass({ t, prog=null, enter=1, x='50%', y='50%', cardW=720, cardH=440,
            strips=[], stripW=120, gap=18, speed=70, colors=['#c2502a','#5b3a9c','#16b7c4'],
            embers=true, emberColor='#e08a3c', children }){
  const p = prog==null ? (t*speed) : prog*speed*6;   // px scrolled
  const grad = `linear-gradient(135deg, ${colors.join(', ')})`;
  const E = (window.MT&&window.MT.EZ) || EZ;
  const ent = E.outCubic(Math.max(0,Math.min(1,enter)));
  // Horizontal conveyor of vertical strip-cards on each side
  const side = (which)=>{
    const items = strips.length?strips:[{},{},{},{},{},{}];
    const unit = stripW + gap;
    const n = items.length;
    const total = n*unit;
    const dir = which==='L' ? 1 : -1;
    const base = ((dir*p) % total + total) % total;
    const cells = [];
    for (let i=-1;i<n+1;i++){
      const it = items[((i%n)+n)%n];
      const xpos = i*unit - base;
      cells.push(
        <div key={i} style={{ position:'absolute', top:'50%', left:xpos, width:stripW, height:cardH*0.94,
          marginTop:-(cardH*0.47), borderRadius:14, overflow:'hidden',
          background: it.logo?(it.tint||'#ffffff'):(it.src?'#0000':(it.tint||'#e9eef0')),
          display:it.logo?'flex':'block', alignItems:'center', justifyContent:'center',
          boxShadow:'0 18px 40px -22px rgba(20,30,25,0.5)' }}>
          {it.logo
            ? <img src={it.logo} alt="" draggable="false" style={{ width:'62%', height:'62%', objectFit:'contain' }}/>
            : it.src
            ? <img src={it.src} alt="" draggable="false" style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
            : <div style={{ position:'absolute', inset:0, background:
                `repeating-linear-gradient(135deg, ${it.tint||'#dfe6e8'} 0 12px, ${(it.tint||'#cfd8db')} 12px 24px)` }}/>}
        </div>
      );
    }
    return cells;
  };
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      {/* left + right conveyor lanes (clipped by the side regions) */}
      <div style={{ position:'absolute', top:0, bottom:0, left:0, width:`calc(${typeof x==='string'?x:x+'px'} - ${cardW/2}px)`,
        overflow:'hidden', opacity:0.92 }}>{side('L')}</div>
      <div style={{ position:'absolute', top:0, bottom:0, right:0, width:`calc(100% - ${typeof x==='string'?x:x+'px'} - ${cardW/2}px)`,
        overflow:'hidden', opacity:0.92 }}>
        <div style={{ position:'absolute', inset:0 }}>{side('R')}</div>
      </div>

      {/* ember bloom-scatter at the leading (left) edge of the card */}
      {embers && Array.from({length:26}).map((_,i)=>{
        const ph = (t*0.6 + i*0.31) % 1;
        const ex = -10 + Math.sin(i*12.9)*16 - ph*70;
        const ey = (i/26-0.5)*cardH*0.9 + Math.sin(t*1.4+i)*10;
        const op = (1-ph)*0.6*Math.min(1,t*0.5);
        const sz = 2 + (i%3);
        return <div key={'e'+i} style={{ position:'absolute', left:`calc(${typeof x==='string'?x:x+'px'} - ${cardW/2}px)`, top:'50%',
          width:sz, height:sz, borderRadius:'50%', background:emberColor,
          transform:`translate(${ex}px, ${ey}px)`, opacity:op, filter:'blur(0.4px)' }}/>;
      })}

      {/* center hero card */}
      <div style={{ position:'absolute', left:x, top:y, width:cardW, height:cardH,
        transform:`translate(-50%,-50%) scale(${lerp(0.92,1,ent)})`, opacity:ent,
        borderRadius:20, overflow:'hidden', background:grad,
        boxShadow:'0 40px 90px -34px rgba(20,30,25,0.55), 0 12px 30px -16px rgba(0,0,0,0.3)' }}>
        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

// ── ARC RING (Yaveon brand-glyph payoff — two facing C-arcs form a ring) ───────
// Two facing arcs (left "C" + right "C", gaps at top & bottom) stroked with the
// brand spectrum; they rotate+draw in and hold content in the negative-space
// center. Brand-agnostic: pass colors + children (a logo/wordmark).
function ArcRing({ t, start=0, dur=1.6, D=520, thickness=30, colors=['#1c8a45','#16b7c4','#5b3a9c','#c2502a'],
            spin=2.0, glow=true, children }){
  const E = (window.MT&&window.MT.EZ) || EZ;
  const p = E.outCubic((window.MT&&window.MT.seg||seg)(t, start, start+dur));
  const cx=D/2, cy=D/2, r=(D-thickness)/2;
  const pol=(a)=>[cx+r*Math.cos(a*Math.PI/180), cy+r*Math.sin(a*Math.PI/180)];
  const arc=(a0,a1)=>{ const [x0,y0]=pol(a0),[x1,y1]=pol(a1);
    const large=Math.abs(a1-a0)>180?1:0; return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
  const driftR = (1-p)*16, driftL = -(1-p)*16;        // arcs swing into place
  const spinNow = Math.sin(t*0.4)*spin;               // gentle perpetual life
  const gid = 'arcg';
  const dash = { pathLength:1, strokeDasharray:1, strokeDashoffset:(1-p) };
  return (
    <div style={{ position:'relative', width:D, height:D, display:'flex', alignItems:'center', justifyContent:'center' }}>
      {glow && <div style={{ position:'absolute', inset:-D*0.12, borderRadius:'50%',
        background:`radial-gradient(circle, ${colors[1]}33 0%, ${colors[1]}00 64%)`, opacity:p*0.9 }}/>}
      <svg width={D} height={D} viewBox={`0 0 ${D} ${D}`} style={{ position:'absolute', inset:0,
        transform:`rotate(${spinNow}deg)`, overflow:'visible' }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            {colors.map((c,i)=><stop key={i} offset={`${(i/(colors.length-1))*100}%`} stopColor={c}/>)}
          </linearGradient>
        </defs>
        <g style={{ transformOrigin:`${cx}px ${cy}px`, transform:`rotate(${driftR}deg)`, opacity:p }}>
          <path d={arc(-70,70)} fill="none" stroke={`url(#${gid})`} strokeWidth={thickness}
            strokeLinecap="round" {...dash}/>
        </g>
        <g style={{ transformOrigin:`${cx}px ${cy}px`, transform:`rotate(${driftL}deg)`, opacity:p }}>
          <path d={arc(110,250)} fill="none" stroke={`url(#${gid})`} strokeWidth={thickness}
            strokeLinecap="round" {...dash}/>
        </g>
      </svg>
      <div style={{ position:'relative', transform:`scale(${lerp(0.6,1,E.outCubic((window.MT&&window.MT.seg||seg)(t,start+dur*0.4,start+dur*1.05)))})`,
        opacity:E.outCubic((window.MT&&window.MT.seg||seg)(t,start+dur*0.45,start+dur)) }}>
        {children}
      </div>
    </div>
  );
}

// ── COLLAGE PACK (collagex — analog paper cut-out / riso-zine register) ───────
// Tactile, hand-placed mixed-media. The signature is NOT smoothness — it's the
// stop-motion cadence + torn-paper material + photocopy grain. All functions of t.

// PaperGrain — drop-in overlay: photocopy grain + optional halftone dot screen.
function PaperGrain({ opacity=0.5, halftone=false, dot=4, blend='multiply', color='#000' }){
  const rid = React.useId().replace(/[:]/g,'');
  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none', mixBlendMode:blend, opacity }}>
      <svg width="100%" height="100%" style={{ position:'absolute', inset:0 }}>
        <filter id={'gr'+rid}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/></filter>
        <rect width="100%" height="100%" filter={`url(#gr${rid})`} opacity="0.5"/>
      </svg>
      {halftone && <div style={{ position:'absolute', inset:0,
        backgroundImage:`radial-gradient(${color} 22%, transparent 23%)`,
        backgroundSize:`${dot}px ${dot}px` }}/>}
    </div>
  );
}

// PaperJitter — wraps children with per-"frame" position/rotation noise quantized
// to fps → the hand-placed stop-motion wobble. seed varies each element.
function PaperJitter({ t, fps=8, amp=2.2, rot=1.2, seed=0, children, style }){
  const f = Math.floor(EZ.stepTime(t,fps)*fps);
  const dx = noise1(f*1.7 + seed*13.1)*amp;
  const dy = noise1(f*2.3 + seed*7.7)*amp;
  const dr = noise1(f*3.1 + seed*3.3)*rot;
  return (
    <div style={{ ...style, transform:`translate(${dx}px,${dy}px) rotate(${dr}deg)`, willChange:'transform' }}>
      {children}
    </div>
  );
}

// TornCard — a torn-paper-edged scrap holding a photo (src), color, or children.
// Ragged edge via a per-instance random clip-path polygon; soft drop + paper edge.
function TornCard({ w=260, h=180, src, color='#efe7d6', rot=0, seed=1, tint, grain=true,
                   ragged=14, children, style }){
  const pts = React.useMemo(()=>{
    const r = (i)=> 50*noise1(seed*9.1 + i*4.7); // jagged offsets in %
    const e = ragged;
    return `polygon(${[
      `${1+Math.abs(r(0))*0.1}% ${2+Math.abs(r(1))*0.1}%`,
      `${30+r(2)*0.04}% ${1+Math.abs(r(3))*0.06}%`, `${70+r(4)*0.04}% ${2+Math.abs(r(5))*0.05}%`,
      `99% ${3+Math.abs(r(6))*0.08}%`, `${98-Math.abs(r(7))*0.05}% ${40+r(8)*0.05}%`,
      `99% ${98-Math.abs(r(9))*0.06}%`, `${65+r(10)*0.05}% ${99-Math.abs(r(11))*0.05}%`,
      `${30+r(12)*0.05}% 98%`, `2% ${97-Math.abs(r(13))*0.06}%`, `${1+Math.abs(r(14))*0.06}% ${55+r(0)*0.05}%`,
    ].join(', ')})`;
  }, [seed, ragged]);
  return (
    <div style={{ position:'relative', width:w, height:h, transform:`rotate(${rot}deg)`,
      filter:'drop-shadow(2px 5px 6px rgba(30,25,20,0.28))', ...style }}>
      <div style={{ position:'absolute', inset:0, clipPath:pts, background:color, overflow:'hidden' }}>
        {src && <img src={src} alt="" draggable="false"
          style={{ width:'100%', height:'100%', objectFit:'cover',
            filter:'grayscale(0.35) contrast(1.08)' }}/>}
        {tint && <div style={{ position:'absolute', inset:0, background:tint, mixBlendMode:'multiply' }}/>}
        {children}
        {grain && <PaperGrain opacity={0.35} halftone={false} blend="multiply"/>}
      </div>
    </div>
  );
}

// RisoText — typewriter reveal + riso registration offset (a ghost color layer
// slightly misaligned), the print-misregister look.
function RisoText({ t, start=0, text='', cps=18, size=40, weight=700, color='#1c1a17',
                   ghost='#e0533a', font="'IBM Plex Mono',monospace", offset=2.5, style }){
  const n = Math.max(0, Math.floor((EZ.stepTime(t,12)-start)*cps));
  const shown = text.slice(0, Math.min(text.length, n));
  const base = { fontFamily:font, fontWeight:weight, fontSize:size, letterSpacing:'-0.01em', whiteSpace:'pre' };
  return (
    <span style={{ position:'relative', display:'inline-block', ...style }}>
      <span style={{ ...base, position:'absolute', left:offset, top:offset*0.6, color:ghost, opacity:0.55 }} aria-hidden="true">{shown}</span>
      <span style={{ ...base, position:'relative', color }}>{shown}{shown.length<text.length && t>=start ? '▍' : ''}</span>
    </span>
  );
}

// ── MASKING & FRAGMENTATION PACK (collagex "weird cuts" + kinetic movement) ───
// Photos revealed through animated/irregular masks, sliced into fragments, or seen
// through type. All functions of t; the SHAPE or the SLICES move — the photo is the
// still plate. Pair with the collage pack (a torn mask that MOVES = the collagex feel).

// MaskWindow — a still photo revealed through a shape window that animates in.
// modes: 'circle' (iris), 'arch' (doorway), 'barn' (vertical bars open), 'blob'.
function MaskWindow({ t, start=0, dur=1.2, src, w=600, h=800, mode='arch', ease='inOutCubic',
                     kenburns=true, radius=0, style }){
  const p = EZ[ease] ? EZ[ease](seg(t,start,start+dur)) : EZ.inOutCubic(seg(t,start,start+dur));
  const z = kenburns ? lerp(1.12, 1.0, EZ.outCubic(seg(t,start,start+dur+2))) : 1;
  const pan = kenburns ? (1-p)*-14 : 0;
  let clip;
  if (mode==='circle') clip = `circle(${lerp(0,75,p)}% at 50% 50%)`;
  else if (mode==='barn') clip = `inset(0 ${lerp(50,0,p)}% 0 ${lerp(50,0,p)}%)`;
  else if (mode==='slitV') clip = `inset(${lerp(50,0,p)}% 0 ${lerp(50,0,p)}% 0)`;
  else if (mode==='arch'){ const o=lerp(50,0,p); clip = `inset(${o}% ${o*0.6}% 0% ${o*0.6}% round ${w*0.5}px ${w*0.5}px 0 0)`; }
  else clip = `inset(${lerp(40,0,p)}% round ${lerp(45,radius,p)}% )`;
  return (
    <div style={{ position:'relative', width:w, height:h, overflow:'hidden',
      clipPath:clip, WebkitClipPath:clip, ...style }}>
      <img src={src} alt="" draggable="false" style={{ position:'absolute', inset:0,
        width:'100%', height:'100%', objectFit:'cover',
        transform:`scale(${z}) translateY(${pan}px)`, transformOrigin:'center' }}/>
      <div style={{ position:'absolute', inset:0, boxShadow:'inset 0 0 80px rgba(0,0,0,0.4)' }}/>
    </div>
  );
}

// PhotoSlice — one image fragmented into strips that fly/stagger into registration.
function PhotoSlice({ t, start=0, dur=1.1, src, w=900, h=620, slices=7, dir='v',
                     stagger=0.06, gap=3, from=120, ease='outCubic' }){
  const arr = Array.from({length:slices});
  return (
    <div style={{ position:'relative', width:w, height:h }}>
      {arr.map((_,i)=>{
        const p = (EZ[ease]||EZ.outCubic)(seg(t, start+i*stagger, start+dur+i*stagger));
        const alt = i%2?-1:1;
        const sw = dir==='v' ? (w - gap*(slices-1))/slices : w;
        const sh = dir==='v' ? h : (h - gap*(slices-1))/slices;
        const left = dir==='v' ? i*(sw+gap) : 0;
        const top  = dir==='v' ? 0 : i*(sh+gap);
        const off = (1-p)*from*alt;
        return (
          <div key={i} style={{ position:'absolute', left, top, width:sw, height:sh, overflow:'hidden',
            opacity:p, transform: dir==='v'?`translateY(${off}px)`:`translateX(${off}px)`,
            boxShadow:'0 10px 24px -16px rgba(0,0,0,0.5)' }}>
            <img src={src} alt="" draggable="false" style={{ position:'absolute',
              left: dir==='v' ? -i*(sw+gap) : 0, top: dir==='v' ? 0 : -i*(sh+gap),
              width:w, height:h, objectFit:'cover' }}/>
          </div>
        );
      })}
    </div>
  );
}

// TypeMask — a photo/scene plays inside big letterforms (image-through-text).
function TypeMask({ t, start=0, dur=1.0, src, text='FRONDEX', size=240, weight=800,
                   font="'IBM Plex Sans',sans-serif", w='100%', h='100%', kenburns=true, style }){
  const p = EZ.outCubic(seg(t,start,start+dur));
  const z = kenburns ? lerp(1.0,1.18,EZ.inOutSine(Math.min(1,(t-start)/8))) : 1;
  return (
    <div style={{ position:'relative', width:w, height:h, display:'flex', alignItems:'center',
      justifyContent:'center', ...style }}>
      <div style={{ position:'relative', fontFamily:font, fontWeight:weight, fontSize:size,
        letterSpacing:'-0.03em', lineHeight:0.92, textAlign:'center',
        backgroundImage:`url(${src})`, backgroundSize:`${z*120}% auto`, backgroundPosition:'center',
        WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent',
        opacity:p, transform:`scale(${lerp(1.06,1,p)})`,
        filter:'drop-shadow(0 12px 30px rgba(0,0,0,0.3))' }}>{text}</div>
    </div>
  );
}

// ── CINEMATIC PACK (majoranax — premium tech-brand film, teal-gold legato) ────
// The opposite register from the collage: slow, reverent, shallow-DOF, graded,
// letterboxed. The subtleties that read as "expensive". All functions of t.

// CineFrame — the FINISH layer (axis 9): 2.39:1 letterbox bars + teal-orange grade
// + vignette + film grain. Wrap any scene. This single wrapper is what makes flat
// content read as cinematic. bars animate open on intro.
function CineFrame({ t, intro=0, ratio=2.39, grade=true, grain=true, vignette=true,
                    barColor='#000', children }){
  const barFrac = (1 - 1/ratio*16/9)/2;             // fraction of height per bar @16:9 canvas
  const introP = EZ.outCubic(seg(t, 0, Math.max(0.001,intro)));
  const bh = intro>0 ? lerp(0.5, barFrac, introP) : barFrac;   // bars slide open
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0,
        filter: grade ? 'saturate(1.05) contrast(1.06) brightness(1.02)' : 'none' }}>
        {children}
        {grade && <>
          <div style={{ position:'absolute', inset:0, pointerEvents:'none', mixBlendMode:'soft-light',
            background:'linear-gradient(120deg, #0a3a4a 0%, rgba(10,58,74,0) 42%, rgba(201,138,47,0) 60%, rgba(201,138,47,0.33) 100%)' }}/>
          <div style={{ position:'absolute', inset:0, pointerEvents:'none', mixBlendMode:'multiply', opacity:0.32,
            background:'radial-gradient(130% 120% at 50% 45%, #ffffff00 40%, #06222b 100%)' }}/>
        </>}
        {vignette && <div style={{ position:'absolute', inset:0, pointerEvents:'none',
          boxShadow:'inset 0 0 200px 10px rgba(0,8,12,0.5)' }}/>}
        {grain && <PaperGrain opacity={0.10} blend="overlay"/>}
      </div>
      {/* letterbox bars */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:`${bh*100}%`, background:barColor, zIndex:30 }}/>
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:`${bh*100}%`, background:barColor, zIndex:30 }}/>
    </div>
  );
}

// RackFocus — two stacked layers (near/far); focus (sharpness) crosses from one to
// the other over [start,end], the cinematic depth-pull. maxBlur in px.
function RackFocus({ t, start=0, end=1.6, near, far, maxBlur=16, toFar=true }){
  const p = EZ.inOutCubic(seg(t, start, end));
  const nearBlur = toFar ? lerp(0, maxBlur, p) : lerp(maxBlur, 0, p);
  const farBlur  = toFar ? lerp(maxBlur, 0, p) : lerp(0, maxBlur, p);
  return (
    <div style={{ position:'absolute', inset:0 }}>
      <div style={{ position:'absolute', inset:0, filter:`blur(${farBlur}px)`, transform:'scale(1.02)' }}>{far}</div>
      <div style={{ position:'absolute', inset:0, filter:`blur(${nearBlur}px)` }}>{near}</div>
    </div>
  );
}

// SlowPan — reverent ken-burns: very slow scale + drift on an image, with an
// optional shallow-DOF vignette-blur ring. The default product/​b-roll motion.
function SlowPan({ t, src, dur=6, fromScale=1.08, toScale=1.18, panX=[0,-3], panY=[0,2],
                  dof=false, style }){
  const p = EZ.inOutCubic(Math.min(1, t/dur));
  const sc = lerp(fromScale, toScale, p);
  const tx = lerp(panX[0], panX[1], p), ty = lerp(panY[0], panY[1], p);
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', ...style }}>
      <img src={src} alt="" draggable="false" style={{ position:'absolute', inset:0, width:'100%', height:'100%',
        objectFit:'cover', transform:`scale(${sc}) translate(${tx}%, ${ty}%)`, willChange:'transform' }}/>
      {dof && <div style={{ position:'absolute', inset:0, boxShadow:'inset 0 0 200px 60px rgba(0,0,0,0.55)', pointerEvents:'none' }}/>}
    </div>
  );
}

// LowerThird — interview name/title: a thin rule draws, name + title slide up & fade.
function LowerThird({ t, start=0, name='', title='', x=140, y=820, color='#fff', accent='#37c0a8', font="'IBM Plex Sans',sans-serif" }){
  const ruleP = EZ.outCubic(seg(t, start, start+0.5));
  const nameP = EZ.outCubic(seg(t, start+0.2, start+0.9));
  const titleP = EZ.outCubic(seg(t, start+0.4, start+1.1));
  const out = 1 - EZ.inCubic(seg(t, start+4.0, start+4.6));
  const o = Math.min(1, out);
  return (
    <div style={{ position:'absolute', left:x, top:y, opacity:o }}>
      <div style={{ width:lerp(0, 64, ruleP), height:3, background:accent, marginBottom:16 }}/>
      <div style={{ overflow:'hidden' }}><div style={{ fontFamily:font, fontSize:46, fontWeight:700, color,
        letterSpacing:'0.18em', textTransform:'uppercase', transform:`translateY(${(1-nameP)*52}px)` }}>{name}</div></div>
      <div style={{ fontFamily:font, fontSize:24, fontWeight:500, color, opacity:0.7*titleP, marginTop:8,
        transform:`translateY(${(1-titleP)*14}px)` }}>{title}</div>
    </div>
  );
}

// CapsReveal — letter-spaced caps that fade in (and optionally widen tracking),
// the restrained title style. Pairs with CineFrame.
function CapsReveal({ t, start=0, dur=1.2, text='', size=64, weight=300, color='#fff',
                     track=0.3, font="'IBM Plex Sans',sans-serif", hold=99, style }){
  const p = EZ.outCubic(seg(t, start, start+dur));
  const out = 1 - EZ.inCubic(seg(t, start+hold, start+hold+0.8));
  return (
    <div style={{ fontFamily:font, fontSize:size, fontWeight:weight, color,
      letterSpacing:`${lerp(track*0.5, track, p)}em`, textTransform:'uppercase',
      opacity:Math.min(p, Math.max(0,out)), transform:`translateY(${(1-p)*8}px)`, ...style }}>{text}</div>
  );
}

// LensStreak — anamorphic horizontal light streak + bloom dot (the lens flare accent).
function LensStreak({ t, x='50%', y='40%', w=520, color='#bfe3ff', fires=[], life=1.4 }){
  let a=0; fires.forEach(f=>{ if(t>=f) a=Math.max(a, EZ.outCubic(Math.min(1,(t-f)/0.25))*(1-seg(t,f+0.3,f+life))); });
  if(a<0.02) return null;
  return (
    <div style={{ position:'absolute', left:x, top:y, transform:'translate(-50%,-50%)', pointerEvents:'none', opacity:a }}>
      <div style={{ position:'absolute', left:-w/2, top:-1.5, width:w, height:3, borderRadius:3,
        background:`linear-gradient(90deg, ${color}00, ${color}, ${color}00)`, filter:'blur(1px)' }}/>
      <div style={{ position:'absolute', left:-16, top:-16, width:32, height:32, borderRadius:'50%',
        background:`radial-gradient(circle, ${color}, ${color}00 70%)`, filter:'blur(2px)' }}/>
    </div>
  );
}

// ── CATALOG ───────────────────────────────────────────────────────────────────
// Machine-readable manifest so techniques can be selected by ROLE. Add an entry
// whenever a technique is added. status: 'built' | 'identified' (seen, to build).
const GROUPS = ['Establishers','Transitions','Reveals','Interaction','Data','Journey','Ambient','Outro'];
const CATALOG = [
  { name:'IsoWireframe', group:'Establishers', status:'built',
    intent:'Introduce a structure/place — wireframe forms draw in edge-by-edge',
    inputs:'boxes[], origin, scale, color', tempo:'slow 2–3s', pairsWith:['KineticTitle','TopoLines'], origin:'CoStar' },
  { name:'KineticTitle', group:'Reveals', status:'built',
    intent:'Headline reveal — kinetic (bold/clip/ghost) or soft (serif/fade)',
    inputs:'kicker, lines[], soft, uppercase, weight, display', tempo:'1–1.5s', pairsWith:['IsoWireframe','IconField'], origin:'CoStar / Claude' },
  { name:'LogoReveal', group:'Outro', status:'built',
    intent:'Closing mark assembles + wordmark track-in',
    inputs:'mark[], word, color', tempo:'1.3s', pairsWith:[], origin:'CoStar' },
  { name:'TopoLines', group:'Ambient', status:'built',
    intent:'Background depth/territory — drifting contour lines',
    inputs:'rings, gap, color, baseOpacity, drift', tempo:'ambient', pairsWith:['IsoWireframe','LineTrace'], origin:'CoStar' },
  { name:'PulseRings', group:'Ambient', status:'built',
    intent:'Liveness — rings emanate from a point (heartbeat)',
    inputs:'fires[], x, y, color', tempo:'1.8s/ring', pairsWith:[], origin:'Natural Currency' },
  { name:'LineTrace', group:'Journey', status:'built',
    intent:'Process/connection — glowing line traces a stepped path, lighting nodes',
    inputs:'nodes[], color, faint', tempo:'slow 4–5s', pairsWith:['TopoLines'], origin:'CoStar' },
  { name:'CountUp', group:'Data', status:'built',
    intent:'Quantify — number ticks up, formatted',
    inputs:'from, to, prefix, suffix, decimals', tempo:'1.5s', pairsWith:['KineticTitle'], origin:'—' },
  { name:'Typewriter', group:'Reveals', status:'built',
    intent:'Streaming text — reveal char-by-char with caret (prompts, agent output)',
    inputs:'text, cps, caret', tempo:'reads at cps', pairsWith:['TaskList','PresCursor'], origin:'Claude' },
  { name:'TaskList', group:'Data', status:'built',
    intent:'Agent log / steps — rows fade+slide in, staggered, with tags',
    inputs:'items[], stagger', tempo:'0.5s/row', pairsWith:['Typewriter'], origin:'Claude' },
  { name:'IconField', group:'Establishers', status:'built',
    intent:'Breadth — chips pop+float around a centered headline ("connect to everything")',
    inputs:'items[], headline, sub', tempo:'1–2s', pairsWith:['KineticTitle'], origin:'Claude' },
  { name:'PresCursor', group:'Interaction', status:'built',
    intent:'Wayfinding — presentation cursor glides/hovers/clicks (in nc-cursor.jsx)',
    inputs:'x, y, press', tempo:'glide 1–1.5s', pairsWith:['ClickRipple','Typewriter'], origin:'Natural Currency' },
  { name:'CrossDissolve', group:'Transitions', status:'built',
    intent:'Scene-to-scene — opacity dissolve (handled by the Sequencer, TRANS=0.6s)',
    inputs:'—', tempo:'0.6s', pairsWith:[], origin:'Natural Currency' },
  // ── cutting-edge / energy pack (from the "TrailRide" build reference) ──
  { name:'ChromaticText', group:'Reveals', status:'built',
    intent:'High-energy text reveal — RGB-split glitch that converges to sharp',
    inputs:'text, maxShift, cool, warm', tempo:'~1s', pairsWith:['Bloom','CodeRain'], origin:'b44' },
  { name:'ChromaticImage', group:'Reveals', status:'built',
    intent:'Logo/image RGB-split shimmer that resolves (blur+offset → sharp)',
    inputs:'src, height, maxShift', tempo:'~1.1s', pairsWith:['Bloom'], origin:'b44' },
  { name:'CodeRain', group:'Ambient', status:'built',
    intent:'Translucent scrolling code as a techy ambient texture',
    inputs:'cols, opacity, speed, color', tempo:'ambient', pairsWith:['Bloom','ChromaticText'], origin:'b44' },
  { name:'Bloom', group:'Transitions', status:'built',
    intent:'Soft radial light flares — fire on reveals / whip cuts (defocus pairs)',
    inputs:'fires[], color, maxR, peak', tempo:'~1.3s/flare', pairsWith:['defocus'], origin:'b44' },
  { name:'defocus', group:'Transitions', status:'built',
    intent:'Blur amount that clears over a window — focus-pull / DOF transition',
    inputs:'t,start,dur,maxBlur', tempo:'set by dur', pairsWith:['Bloom'], origin:'b44' },
  { name:'DeviceFloat', group:'Establishers', status:'built',
    intent:'UI mock floated at a 3D perspective tilt + parallax drift (makes a flat screenshot feel alive)',
    inputs:'tiltX, tiltY, drift, enter', tempo:'ambient', pairsWith:['NodeMesh','KenBurns'], origin:'Base44' },
  { name:'VelocityBlur', group:'Transitions', status:'built',
    intent:'Directional motion-blur on an asset as it whooshes in and decelerates',
    inputs:'fromX/Y, x/y, maxBlur', tempo:'~0.9s', pairsWith:['BleachDissolve'], origin:'Base44' },
  { name:'KenBurns', group:'Ambient', status:'built',
    intent:'Slow scale/pan on a photo (parallax bed under UI)',
    inputs:'src, zoomFrom/To, panFrom/To, dur', tempo:'slow', pairsWith:['DeviceFloat'], origin:'Base44' },
  { name:'NodeMesh', group:'Ambient', status:'built',
    intent:'Animated dot-grid + connections w/ scan — "AI analyzing" overlay',
    inputs:'cols, rows, area, color, scan', tempo:'ambient', pairsWith:['DeviceFloat'], origin:'Base44' },
  { name:'BleachDissolve', group:'Transitions', status:'built',
    intent:'Light-leak/overexposure bridge — blow to white between scenes',
    inputs:'fires[], color, peak', tempo:'~0.75s', pairsWith:['VelocityBlur'], origin:'Base44' },
  // ── identified in reference, not yet built ──
  { name:'RouteDraw', group:'Journey', status:'identified',
    intent:'Organic path draws along a map between pulsing waypoints + moving position dot', origin:'Base44' },
  { name:'GlyphField', group:'Ambient', status:'identified',
    intent:'Chromatic code-punctuation (< > /) swarming/converging around a centered phrase', origin:'Base44' },
  { name:'RackFocus', group:'Transitions', status:'identified',
    intent:'Macro UI insert with shallow depth-of-field + focus pull between layers', origin:'Base44' },
  // ── 3D / abstract brand-motif register (from 3dmotion ref) — needs a 3D engine layer ──
  { name:'Motif3D', group:'Establishers', status:'identified',
    intent:'Brand glyph (Frondex ring+orb) as real 3D geometry — the recurring hero object', origin:'3dmotion' },
  { name:'MaterialSet', group:'Ambient', status:'identified',
    intent:'PBR material language: glossy / glass / metal / checkerboard / clay — shifts per vignette', origin:'3dmotion' },
  { name:'OrbitCamera', group:'Transitions', status:'identified',
    intent:'Camera orbits/dollies a 3D scene with rack-focus DOF (camera is the actor)', origin:'3dmotion' },
  { name:'RadialBloom', group:'Establishers', status:'identified',
    intent:'Kaleidoscopic radial array of objects scattering/converging from center', origin:'3dmotion' },
  { name:'AssembleGrid', group:'Establishers', status:'identified',
    intent:'Objects fly together into an assembled cube/grid composition', origin:'3dmotion' },
  { name:'LitStage', group:'Ambient', status:'identified',
    intent:'Background as a lit, color-shifting environment (not a flat fill)', origin:'3dmotion' },
  { name:'MosaicDissolve', group:'Transitions', status:'identified',
    intent:'Pixelated/blocky dissolve between two shots', origin:'Claude' },
  // ── light/airy registers (from 3d2x · fxnx refs) ──
  { name:'IrisWipe', group:'Transitions', status:'built',
    intent:'Circular reveal/cover — disc grows to cover, or hole grows to reveal scene beneath',
    inputs:'mode(open/reveal), color, x, y, dur', tempo:'~0.9s', pairsWith:['KineticTitle'], origin:'3d2x' },
  { name:'WordFlank', group:'Reveals', status:'built',
    intent:'Centered keyword + words sliding in from L/R, two-tone (Apple-keynote headline)',
    inputs:'parts[{text,color,from}], stagger, size', tempo:'~0.7s+stagger', pairsWith:['Levitate'], origin:'fxnx' },
  { name:'GradientBar', group:'Data', status:'built',
    intent:'Progress bar with gradient fill (pairs with AnimateNumber for a score reveal)',
    inputs:'to, colors, width, height', tempo:'~1.6s', pairsWith:['AnimateNumber'], origin:'fxnx' },
  { name:'Levitate', group:'Ambient', status:'built',
    intent:'Slow float/bob wrapper — levitating objects/cards (function of t)',
    inputs:'amp, speed, phase, rot', tempo:'ambient', pairsWith:['DeviceFloat'], origin:'3d2x' },
  // ── heavier light-register targets, not yet built ──
  { name:'PhotoCardField', group:'Establishers', status:'built',
    intent:'Tilted media/photo cards float + parallax around centered text (sector/breadth montage)',
    inputs:'cards[{src,label,x,y,rot}], headline, sub', tempo:'~0.7s+stagger', pairsWith:['WordFlank'], origin:'fxnx' },
  { name:'WireGlobe', group:'Ambient', status:'identified',
    intent:'Latitude/longitude dome of thin lines slowly rotating (high-key 3D ambient)', origin:'3d2x' },
  { name:'FrostedGlass', group:'Ambient', status:'identified',
    intent:'Matte/milky translucent material variant for 3D (vs glossy glass) — high-key register', origin:'3d2x' },
  // ── from the motion.dev examples gallery (372 refs) — film-relevant targets ──
  { name:'ScrambleText', group:'Reveals', status:'built',
    intent:'Decode/scramble text — glyphs randomize then resolve to the word (techy reveal)',
    inputs:'text, cps, scrambleAhead', tempo:'reads at cps', pairsWith:['AIRipple'], origin:'motion.dev' },
  { name:'SplitText', group:'Reveals', status:'built',
    intent:'Per-character stagger reveal; modes: rise / wavy / scatter',
    inputs:'text, mode, stagger, dur', tempo:'~0.6s+stagger', pairsWith:['SplitText'], origin:'motion.dev' },
  { name:'NaturalTypewriter', group:'Reveals', status:'identified',
    intent:'Humanized typing — variable per-char speed + pauses (upgrade to our Typewriter)', origin:'motion.dev' },
  { name:'TextSwap', group:'Reveals', status:'identified',
    intent:'Swap one phrase for another in place (roll/blur/clip out→in) — cycling value words', origin:'motion.dev' },
  { name:'FillText', group:'Reveals', status:'identified',
    intent:'Text fills with color/gradient along a progress (loading-as-headline)', origin:'motion.dev' },
  { name:'AnimateNumber', group:'Data', status:'built',
    intent:'Rolling-digit number with formatting (currency, %, prefix/suffix) — upgrade to CountUp',
    inputs:'from, to, decimals, prefix, suffix', tempo:'~1.4s', pairsWith:['GradientBar'], origin:'motion.dev' },
  { name:'Loaders', group:'Data', status:'identified',
    intent:'Family: circle spinner, pulse/jumping dots, progress bar, infinite path-draw — "AI working"', origin:'motion.dev' },
  { name:'PageWipe', group:'Transitions', status:'identified',
    intent:'Directional wipe/curtain between scenes (clip-path)', origin:'motion.dev' },
  { name:'ShapeMorph', group:'Transitions', status:'identified',
    intent:'SVG path morph — one shape/icon fluidly becomes another', origin:'motion.dev' },
  { name:'ClipReveal', group:'Reveals', status:'identified',
    intent:'Image/panel revealed by an animated clip-path or slider edge', origin:'motion.dev' },
  { name:'AIRipple', group:'Ambient', status:'built',
    intent:'Apple-Intelligence-style glowing conic shimmer around a border/element (AI signal)',
    inputs:'radius, thickness, colors, speed', tempo:'ambient loop', pairsWith:['ScrambleText'], origin:'motion.dev' },
  { name:'MagneticField', group:'Ambient', status:'identified',
    intent:'Particle "filings" align/scatter to a field or pointer — alive ambient texture', origin:'motion.dev' },
  { name:'MotionPath', group:'Journey', status:'identified',
    intent:'Move an element along a bezier/SVG path (objects travel, not just fade)', origin:'motion.dev' },
  { name:'Confetti', group:'Ambient', status:'identified',
    intent:'One-shot celebratory particle burst (payoff moments)', origin:'motion.dev' },
  { name:'ColorInterp', group:'Ambient', status:'identified',
    intent:'Primitive: animate/interpolate between colors over t (lit-stage shifts)', origin:'motion.dev' },
  { name:'PortraitVideo', group:'Establishers', status:'identified',
    intent:'Vertical phone/video container holding live footage', origin:'Claude' },
  { name:'PromptCard', group:'Interaction', status:'identified',
    intent:'Generic assistant input card entering, with typed text + send', origin:'Claude' },
  { name:'ScreenShowcase', group:'Establishers', status:'identified',
    intent:'Product screenshots slide through focus (light variant of NC Capabilities)', origin:'Claude' },
  // ── Yaveon (mijiex) high-energy dark-spectrum pack ──
  { name:'FilmstripPass', group:'Transitions', status:'built',
    intent:'Center hero card flanked by vertical thumbnail strips conveyor-scrolling past both edges (opposite dirs) + ember bloom-scatter at the leading edge — "breadth streaming past" (the Yaveon 0:40 beat)',
    inputs:'prog|t, enter, cardW/H, strips[{src|tint}], stripW, gap, speed, colors[], embers, emberColor, children', tempo:'~2s settle + ambient scroll', pairsWith:['SpectrumWash','EmberScatter'], origin:'mijiex (Yaveon)' },
  { name:'ArcRing', group:'Outro', status:'built',
    intent:'Brand-glyph payoff — two facing C-arcs (gaps top & bottom) stroked with the brand spectrum rotate+draw into a ring, holding a logo/wordmark in the negative-space center',
    inputs:'t, start, dur, D, thickness, colors[], spin, glow, children', tempo:'~1.6s assemble + ambient spin', pairsWith:['FilmstripPass','PulseRings'], origin:'mijiex (Yaveon)' },
  { name:'TileScatter', group:'Establishers', status:'identified',
    intent:'Small photo/color tiles fly in & scatter around a centered hero/phrase on a black stage (assembled-grid montage)', origin:'mijiex (Yaveon)' },
  { name:'SpectrumWash', group:'Ambient', status:'identified',
    intent:'Vivid red→blue→teal gradient fill that drifts/rotates — the lit "card is the light source" environment on a black stage', origin:'mijiex (Yaveon)' },
  { name:'EmberScatter', group:'Ambient', status:'identified',
    intent:'Particle embers bloom and drift off a leading edge (warm sparks) — energy accent on transitions', origin:'mijiex (Yaveon)' },
  // ── amekara (true-3D editorial, green lit-stage register) — UPGRADED SCHEMA (axes 8/9) ──
  // Mostly axis-1/2/4 (3D medium/camera/material) → not pure-t functions; we catalog
  // their TIMING + FINISH richly so the *feel* is reusable even without a 3D layer.
  { name:'PortalReveal', group:'Transitions', status:'identified',
    intent:'A glowing doorway/portal opens in a dark starfield, beam widening, then snaps into a framed (letterbox-slice) window onto the next world — the hero scene transition',
    inputs:'beamColor, openDir, innerScene, frameInset', origin:'amekara',
    timing:{ ease:'inOutCubic→outCubic', anticipation:'0.4s light-column swell', overshoot:'none', hold:'~0.8s dead hold on the closed door first', ramp:'fast snap-open ~0.2s then slow settle ~0.6s' },
    finish:'DOF blur on revealed scene + soft bloom on light edge', sound:'open snaps on a riser/impact transient',
    cutsTo:'iris/letterbox-slice into the vista', cutsFrom:'hard cut from prior 3D beat',
    tempo:'~1.8s (hold→snap→settle)', pairsWith:['IrisWipe','VistaReveal','Bloom'],
    note:'BUILDABLE in 2D as an IrisWipe variant carrying THIS timing signature — the bridge from a 3D ref to our engine.' },
  { name:'VistaReveal', group:'Establishers', status:'identified',
    intent:'Stylized parallax landscape (sunrise over layered mountains + winding road) revealed inside a letterboxed window; sun eases up as layers settle',
    inputs:'layers[], sunRise, parallax', origin:'amekara',
    timing:{ ease:'outCubic', anticipation:'none', overshoot:'none', hold:'long calm hold', stagger:'parallax layers settle back-to-front ~0.12s apart', ramp:'slow' },
    finish:'atmospheric haze gradient + subtle grain', sound:'pad swell, no transient',
    cutsTo:'fade to light end-card', cutsFrom:'PortalReveal', tempo:'~2s settle + hold', pairsWith:['PortalReveal','KenBurns'] },
  { name:'Topdown3DDial', group:'Establishers', status:'identified',
    intent:'Camera looks straight down on a glossy metal compass/instrument dial that rotates; confetti flecks; long hard shadow',
    inputs:'—', origin:'amekara',
    timing:{ ease:'inOutSine spin', anticipation:'slight back-wind before spin', overshoot:'needle overshoots target then settles', hold:'beat on final bearing', ramp:'ease-in→overshoot→settle' },
    finish:'glossy-metal spec highlights + contact shadow + DOF', sound:'tick/seek SFX on settle',
    cutsTo:'cut to domino rail', cutsFrom:'flame ignite', tempo:'~2s', pairsWith:['DominoRailDOF'], why:'axis-2 top-down camera + axis-4 metal — needs 3D layer' },
  { name:'DominoRailDOF', group:'Journey', status:'identified',
    intent:'Long horizontal rail of repeated 3D teeth/dominoes receding to a shallow-focus vanishing point; rack-focus travels the line',
    inputs:'count, spacing, focusT', origin:'amekara',
    timing:{ ease:'linear dolly + outCubic focus', stagger:'per-unit topple ~0.06s apart', ramp:'steady dolly', hold:'—' },
    finish:'strong depth-of-field (fg+bg blur), soft contact shadows', sound:'rhythmic tick per unit (beat-synced)',
    cutsTo:'match-cut to orb', cutsFrom:'Topdown3DDial', tempo:'~2.5s', pairsWith:['RackFocus'], why:'axis-2 rack-focus + axis-1 3D repetition' },
  { name:'OrbStarfield', group:'Ambient', status:'identified',
    intent:'A single glossy glowing orb suspended in a dark starfield with anamorphic lens-flare streaks — quiet hero/"seed" moment',
    inputs:'orbColor, flare, stars', origin:'amekara',
    timing:{ ease:'outSine float', overshoot:'gentle bob', hold:'long', ramp:'very slow' },
    finish:'lens flare + bloom + star grain + slight chromatic aberration', sound:'sub-bass drone',
    cutsTo:'push toward orb → portal', cutsFrom:'DominoRailDOF', tempo:'ambient', pairsWith:['Bloom','PortalReveal'], why:'axis-6 lit-dark env + axis-9 flare/bloom finish' },
  { name:'FlameIgnite', group:'Establishers', status:'identified',
    intent:'A glossy 3D candle/torch flame ignites from a wick, radial glow blooming outward on a dark stage — brand "spark" opener',
    inputs:'flameColor, glow', origin:'amekara',
    timing:{ ease:'outBack pop', anticipation:'wick dips before flame', overshoot:'flame scales past then settles', hold:'flicker loop', ramp:'fast ignite → idle flicker' },
    finish:'radial bloom + soft volumetric glow', sound:'whoosh + ignite transient',
    cutsTo:'cut to top-down dial', cutsFrom:'black', tempo:'~1.2s ignite', pairsWith:['Bloom','PulseRings'], why:'axis-4 glossy material + axis-9 bloom' },
  { name:'TimingSignature', group:'Transitions', status:'identified',
    intent:'PRIMITIVE / axis-8 note (not a visual): the premium reveal curve = HOLD → ANTICIPATION → SNAP-OPEN → SLOW SETTLE. Reusable as the timing envelope for any reveal/transition regardless of medium.',
    inputs:'hold, antic, snap, settle (seconds)', origin:'amekara',
    timing:{ ease:'compose: seg-hold → outBack antic → fast snap → outCubic settle', anticipation:'yes', hold:'leading dead-hold IS the signature', ramp:'asymmetric slow-fast-slow' },
    finish:'n/a', sound:'snap lands on the beat', cutsTo:'any', cutsFrom:'any', tempo:'parametric', pairsWith:['PortalReveal','IrisWipe','ArcRing'],
    note:'Headline takeaway of the upgraded schema — capture the CURVE, not the duration.' },
  // ── Masking & Fragmentation (collagex "weird cuts" + kinetic movement) — built ──
  { name:'MaskWindow', group:'Reveals', status:'built',
    intent:'Reveal a still photo through an animated shape window (iris circle / arch doorway / barn-door bars / blob) with a slow ken-burns push behind — the mask moves, the photo is the plate',
    inputs:'t, start, dur, src, w, h, mode(circle|arch|barn|slitV|blob), ease, kenburns', origin:'collagex',
    timing:{ ease:'inOutCubic mask + outCubic ken-burns', hold:'settles open', ramp:'smooth' }, finish:'inner shadow vignette', sound:'soft swell on open', cutsTo:'match-cut shape→shape', cutsFrom:'any', tempo:'~1.2s', pairsWith:['TornCard','PhotoSlice','KenBurns'] },
  { name:'PhotoSlice', group:'Transitions', status:'built',
    intent:'Fragment one image into strips (V or H) that fly/stagger into registration — the shutter/venetian assemble; reads as a photo "reconstructing"',
    inputs:'t, start, dur, src, w, h, slices, dir, stagger, gap, from, ease', origin:'collagex',
    timing:{ ease:'outCubic', stagger:'~0.06s/strip alternating dir', ramp:'fast in, settle' }, finish:'per-strip drop shadow', sound:'riffle/whoosh', cutsTo:'forms full image', cutsFrom:'any', tempo:'~1.1s+stagger', pairsWith:['MaskWindow','VelocityBlur'] },
  { name:'TypeMask', group:'Reveals', status:'built',
    intent:'A photo/scene plays INSIDE big letterforms (image-through-text, background-clip) with a slow internal pan — wordmark as a window onto imagery',
    inputs:'t, start, dur, src, text, size, weight, font, kenburns', origin:'collagex',
    timing:{ ease:'outCubic in + inOutSine internal pan', hold:'long', ramp:'slow drift' }, finish:'drop shadow on glyphs', sound:'—', cutsTo:'fill→solid wordmark', cutsFrom:'any', tempo:'~1s in',
    pairsWith:['CineFrame','SlowPan'] },
  // ── majoranax (premium tech-brand film — teal-gold legato cinematic register) ──
  // The OPPOSITE of collage: slow · reverent · shallow-DOF · graded · letterboxed.
  // Subtleties that read as "expensive". Buildable ones all `built`.
  { name:'CineFrame', group:'Ambient', status:'built',
    intent:'THE FINISH LAYER (axis 9): wrap any scene in 2.39:1 letterbox bars + teal-orange grade + vignette + film grain. The single wrapper that makes flat DOM read as cinematic; bars slide open on intro.',
    inputs:'t, intro, ratio, grade, grain, vignette, barColor, children', origin:'majoranax',
    timing:{ ease:'outCubic bar-open', hold:'static', ramp:'slow' }, finish:'IS the grade/grain/vignette/letterbox (axis 9)', sound:'—', cutsTo:'—', cutsFrom:'—', tempo:'wrapper', pairsWith:['SlowPan','RackFocus','CapsReveal'],
    note:'Biggest bang-for-buck of the whole pack — wrap an existing scene and it instantly looks premium.' },
  { name:'RackFocus', group:'Establishers', status:'built',
    intent:'Two stacked layers (near/far); sharpness CROSSES from one to the other — the cinematic depth-pull that guides the eye and screams shallow-DOF/expensive glass',
    inputs:'t, start, end, near, far, maxBlur, toFar', origin:'majoranax',
    timing:{ ease:'inOutCubic', anticipation:'—', hold:'rest on the in-focus subject', ramp:'slow, smooth' }, finish:'gaussian blur on the out-of-focus plane', sound:'—', cutsTo:'motivates a cut to the focused subject', cutsFrom:'—', tempo:'~1.6s pull', pairsWith:['CineFrame','SlowPan'] },
  { name:'SlowPan', group:'Establishers', status:'built',
    intent:'Reverent ken-burns: VERY slow scale + drift on a photo (+ optional DOF vignette) — the default product/b-roll motion of premium film. Premium = slow; never let an image sit dead still.',
    inputs:'t, src, dur, fromScale, toScale, panX, panY, dof', origin:'majoranax',
    timing:{ ease:'inOutCubic', hold:'the whole shot IS a slow move', ramp:'imperceptibly slow' }, finish:'optional DOF vignette', sound:'ambient pad', cutsTo:'cross-dissolve', cutsFrom:'—', tempo:'4–8s/shot', pairsWith:['CineFrame','RackFocus','CapsReveal'] },
  { name:'LowerThird', group:'Reveals', status:'built',
    intent:'Interview name/title: an accent rule draws, NAME slides up + TITLE fades — the testimonial credibility device, holds ~4s then exits',
    inputs:'t, start, name, title, x, y, color, accent, font', origin:'majoranax',
    timing:{ ease:'outCubic stagger (rule→name→title)', hold:'~4s', ramp:'measured' }, finish:'—', sound:'—', cutsTo:'—', cutsFrom:'—', tempo:'~1s in, 0.6s out', pairsWith:['CineFrame','RoundedCard'] },
  { name:'CapsReveal', group:'Reveals', status:'built',
    intent:'Letter-spaced caps that fade in while tracking widens, then fade out — the restrained premium title (one or two words, lots of air). Don\'t narrate twice: pairs with VO.',
    inputs:'t, start, dur, text, size, weight, color, track, hold', origin:'majoranax',
    timing:{ ease:'outCubic + tracking-widen', hold:'configurable', ramp:'slow' }, finish:'—', sound:'lands on a soft swell', cutsTo:'—', cutsFrom:'—', tempo:'~1.2s in', pairsWith:['CineFrame','SlowPan'] },
  { name:'LensStreak', group:'Ambient', status:'built',
    intent:'Anamorphic horizontal light streak + bloom dot — the lens-flare accent that sells "real camera / glossy hero product"',
    inputs:'t, x, y, w, color, fires[], life', origin:'majoranax',
    timing:{ ease:'fast bloom, slow decay', hold:'—', ramp:'flare' }, finish:'additive bloom', sound:'shimmer', cutsTo:'—', cutsFrom:'—', tempo:'one-shot', pairsWith:['HeroOrbit','CineFrame'] },
  { name:'HeroOrbit', group:'Establishers', status:'identified',
    intent:'A glossy hero PRODUCT slowly rotating/floating in a dark teal void with realistic reflections + caustics + rack-focus — the product-reveal centerpiece',
    inputs:'product3D, env, spin, flare', origin:'majoranax',
    timing:{ ease:'inOutSine continuous spin', hold:'long reverent', overshoot:'none', ramp:'very slow' }, finish:'reflections + caustics + DOF + bloom', sound:'sub drone + shimmer on flare', cutsTo:'macro detail', cutsFrom:'cold open', tempo:'~6s', pairsWith:['LensStreak','RackFocus'], why:'axis-1/4 true-3D material — needs a 3D layer; 2D stand-in = SlowPan on a treated product photo' },
  { name:'RoundedCard', group:'Establishers', status:'identified',
    intent:'Live-action interview footage held in a rounded-rect card floating on a soft graded bg (picture-in-picture testimonial), with a LowerThird — meets the viewer as a human beat between abstract shots',
    inputs:'videoSrc, radius, lowerThird', origin:'majoranax',
    timing:{ ease:'gentle scale-in', hold:'duration of the soundbite', ramp:'calm' }, finish:'soft outer shadow + grade match', sound:'the VO/interview itself', cutsTo:'b-roll', cutsFrom:'product', tempo:'~5s', pairsWith:['LowerThird','CineFrame'] },
  // ── collagex (analog paper cut-out / riso-zine register) — a whole new medium ──
  { name:'StepTime', group:'Transitions', status:'built',
    intent:'PRIMITIVE (EZ.stepTime): quantize seconds to a low fps so ANY animation reads as hand-placed stop-motion "on twos/threes". The defining timing of cut-out/collage animation — the subtle thing smooth 60fps motion always misses.',
    inputs:'EZ.stepTime(t, fps=8) → feed result anywhere you use t', origin:'collagex',
    timing:{ ease:'quantized (sample-and-hold)', anticipation:'—', overshoot:'—', hold:'every frame is a micro-hold', stagger:'—', ramp:'choppy by design' },
    finish:'n/a (timing primitive)', sound:'often paired with a per-frame paper rustle', cutsTo:'any', cutsFrom:'any', tempo:'fps-parametric', pairsWith:['PaperJitter','RisoText','TornCard'] },
  { name:'PaperJitter', group:'Ambient', status:'built',
    intent:'Wrap any element in per-frame position/rotation noise quantized to fps → the hand-placed wobble that makes a cut-out feel physically pinned, not digitally tweened',
    inputs:'t, fps, amp, rot, seed, children', origin:'collagex',
    timing:{ ease:'stepTime noise', hold:'sample-and-hold per frame', ramp:'choppy' }, finish:'—', sound:'paper rustle', cutsTo:'—', cutsFrom:'—', tempo:'ambient', pairsWith:['StepTime','TornCard'] },
  { name:'TornCard', group:'Establishers', status:'built',
    intent:'A torn-paper-edged scrap (random ragged clip-path) holding a photo/color/children, with photocopy grain + drop shadow — the core collage material unit',
    inputs:'w,h, src, color, tint, rot, seed, ragged, grain, children', origin:'collagex',
    timing:{ ease:'usually drifts in slow / pops on a step', hold:'long', ramp:'slow float' }, finish:'torn edge + photocopy grain + grayscale-contrast photo + soft drop shadow', sound:'paper place', cutsTo:'—', cutsFrom:'—', tempo:'—', pairsWith:['PaperGrain','PaperJitter','RisoText'] },
  { name:'PaperGrain', group:'Ambient', status:'built',
    intent:'Drop-in overlay: fractal photocopy grain + optional halftone dot-screen (multiply blend) — the riso/xerox finish that unifies disparate scraps into one zine',
    inputs:'opacity, halftone, dot, blend, color', origin:'collagex',
    timing:{ ease:'static or animate baseFrequency for boil' }, finish:'IS the finish layer (axis 9)', sound:'—', cutsTo:'—', cutsFrom:'—', tempo:'static', pairsWith:['TornCard','RisoText'] },
  { name:'RisoText', group:'Reveals', status:'built',
    intent:'Typewriter text reveal with a riso registration-offset ghost layer (a misaligned colored duplicate) — analog print-misprint type',
    inputs:'t, start, text, cps, size, color, ghost, offset, font', origin:'collagex',
    timing:{ ease:'stepTime(12)+typewriter', anticipation:'—', hold:'caret blink', ramp:'mechanical per-char' }, finish:'2-color misregister', sound:'typewriter clack', cutsTo:'—', cutsFrom:'—', tempo:'~cps chars/s', pairsWith:['TornCard','PaperGrain'] },
  { name:'TwoToneField', group:'Establishers', status:'identified',
    intent:'Background split into two flat paper color-fields (e.g. peach over tan) acting as a horizon/chapter stage; scraps sit on the seam',
    inputs:'topColor, bottomColor, seam', origin:'collagex',
    timing:{ ease:'fields slide/swap on cuts', hold:'long' }, finish:'flat matte paper + grain', sound:'—', cutsTo:'color swap', cutsFrom:'—', tempo:'per chapter', pairsWith:['TornCard','MarginaliaText'] },
  { name:'MarginaliaText', group:'Ambient', status:'identified',
    intent:'Tiny rotated annotation text pinned to frame edges (vertical sidebar labels, handwritten scrawl) — the zine "notes in the margin" texture that fills negative space without competing',
    inputs:'edge, text, rot, scrawl', origin:'collagex',
    timing:{ ease:'fade/typewriter in', hold:'persistent' }, finish:'handwriting/typewriter, low contrast', sound:'—', cutsTo:'—', cutsFrom:'—', tempo:'ambient', pairsWith:['RisoText','TwoToneField'] },
  // ── ourmotiondd (IKEA — warm 2.5D illustrated vignette-montage register) ──
  { name:'ColorBlockRooms', group:'Establishers', status:'identified',
    intent:'Each story beat is a flat, boldly color-saturated room (yellow→orange→red→purple→blue→green); the COLOR is the chapter marker — cut between rooms = cut between beats',
    inputs:'roomColor, props[], elevationStaging', origin:'ourmotiondd (IKEA)',
    timing:{ ease:'snappy outCubic per room', hold:'beat to read the room', ramp:'quick cuts' },
    finish:'matte-flat fills + soft ambient contact shadow, warm key light per room', sound:'soft whoosh per room-cut',
    cutsTo:'hard cut / color-swap to next room', cutsFrom:'presenting-hand gesture', tempo:'~3s/room', pairsWith:['PresentingHand','ElevationDiorama'] },
  { name:'PresentingHand', group:'Interaction', status:'identified',
    intent:'A clay-shaded 3D hand enters frame to point at / pick up / place an object — the connective motif that threads the whole montage (the brand "presents" each item)',
    inputs:'handPose, target, enterDir', origin:'ourmotiondd (IKEA)',
    timing:{ ease:'outBack reach', anticipation:'hand winds back before the place', overshoot:'slight on placement', hold:'beat holding the object', ramp:'characterful' },
    finish:'soft-shaded clay material + contact shadow', sound:'soft tap/click on placement',
    cutsTo:'reveals the object → room beat', cutsFrom:'any', tempo:'~1s gesture', pairsWith:['ColorBlockRooms','TopdownInsert'],
    note:'The "narrator as a hand" device — a cheap, warm way to give a montage a through-line. Buildable in 2D as a clay-hand PNG on a MotionPath with outBack timing.' },
  { name:'VignetteMontage', group:'Journey', status:'identified',
    intent:'STRUCTURE: a day-in-the-life chain of short room/character vignettes, each a different beat, unified by ONE motif (here: the hand + color-blocking) and bookended by the wordmark — the whole-film grammar, not a single effect',
    inputs:'beats[{room, story, motif}]', origin:'ourmotiondd (IKEA)',
    timing:{ ease:'per-beat', hold:'~2–3s/beat', ramp:'brisk, music-driven' }, finish:'consistent flat look across beats', sound:'continuous music bed; each cut on a beat',
    cutsTo:'wordmark payoff', cutsFrom:'logo build', tempo:'whole film', pairsWith:['ColorBlockRooms','PresentingHand'],
    note:'This is a SCENE-PATTERN, not a technique — see scene-patterns.jsx / §2c.' },
  { name:'FramedWindowInset', group:'Establishers', status:'identified',
    intent:'A room/scene shown inside a framed window or screen that characters reach into or stand beside — a picture-in-picture diorama that nests one space in another',
    inputs:'frameRect, innerScene, actors[]', origin:'ourmotiondd (IKEA)',
    timing:{ ease:'outCubic frame-in', hold:'long', ramp:'calm' }, finish:'inner-scene soft vignette + frame shadow', sound:'—',
    cutsTo:'character steps to the frame', cutsFrom:'room beat', tempo:'~3s', pairsWith:['ElevationDiorama'] },
  { name:'TopdownInsert', group:'Establishers', status:'identified',
    intent:'Overhead product "hero insert" (e.g. a coffee mug, steam rising) that punctuates the montage with an intimate detail shot — a change of camera axis for rhythm',
    inputs:'product, steam/particles', origin:'ourmotiondd (IKEA)',
    timing:{ ease:'slow push-in', hold:'savor beat', ramp:'slow' }, finish:'soft steam particles + warm bounce light', sound:'gentle ambient',
    cutsTo:'back to a room beat', cutsFrom:'character beat', tempo:'~2s', pairsWith:['PresentingHand'], why:'axis-2 camera-axis change for montage rhythm' },
  { name:'ElevationDiorama', group:'Establishers', status:'identified',
    intent:'A room staged as a flat side-on ELEVATION (like a dollhouse cross-section) — furniture lined up on a ground line; the default "room" stage for the montage',
    inputs:'roomColor, furniture[] on a baseline', origin:'ourmotiondd (IKEA)',
    timing:{ ease:'props pop/stagger in', stagger:'~0.1s per prop', hold:'read', ramp:'snappy' }, finish:'flat fills + long soft floor shadow', sound:'pops on prop-in',
    cutsTo:'hand interacts', cutsFrom:'color-swap', tempo:'~2s assemble', pairsWith:['ColorBlockRooms','PresentingHand'],
    note:'BUILDABLE in 2D today — flat room elevation + staggered prop pop-in is squarely in our engine.' },
];
function pick(group){ return CATALOG.filter(c=>c.group===group); }

Object.assign(window, {
  MT: { IsoWireframe, TopoLines, LineTrace, KineticTitle, CountUp, LogoReveal, PulseRings,
        Typewriter, TaskList, IconField, ChromaticText, ChromaticImage, CodeRain, Bloom, defocus,
        DeviceFloat, VelocityBlur, KenBurns, NodeMesh, BleachDissolve,
        ScrambleText, SplitText, AIRipple,
        IrisWipe, WordFlank, AnimateNumber, GradientBar, Levitate, PhotoCardField, FilmstripPass, ArcRing,
        PaperGrain, PaperJitter, TornCard, RisoText, noise1,
        MaskWindow, PhotoSlice, TypeMask,
        CineFrame, RackFocus, SlowPan, LowerThird, CapsReveal, LensStreak,
        EZ, seg, lerp, iso, steppedPath, topoPath,
        GROUPS, CATALOG, pick },
  IsoWireframe, TopoLines, LineTrace, KineticTitle, CountUp, LogoReveal, PulseRings,
  Typewriter, TaskList, IconField, ChromaticText, ChromaticImage, CodeRain, Bloom,
  DeviceFloat, VelocityBlur, KenBurns, NodeMesh, BleachDissolve,
  ScrambleText, SplitText, AIRipple,
  IrisWipe, WordFlank, AnimateNumber, GradientBar, Levitate, PhotoCardField, FilmstripPass, ArcRing,
  PaperGrain, PaperJitter, TornCard, RisoText,
  MaskWindow, PhotoSlice, TypeMask,
  CineFrame, RackFocus, SlowPan, LowerThird, CapsReveal, LensStreak,
});
