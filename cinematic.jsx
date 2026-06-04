// cinematic.jsx — a premium cinematic brand-film teaser in the majoranax register.
// Proves the cinematic pack: CineFrame (letterbox+grade+grain+vignette) · SlowPan
// (reverent ken-burns) · RackFocus · CapsReveal · LensStreak. Legato pacing, cross-
// dissolves, treated scenic plates. ~22s loop.

const CN = window.MT;
const cnClock = ()=>{ const [t,setT]=React.useState(0); React.useEffect(()=>{ let r,s=performance.now();
  const l=n=>{ setT((n-s)/1000); r=requestAnimationFrame(l); }; r=requestAnimationFrame(l); return ()=>cancelAnimationFrame(r); },[]); return t; };
const P='assets/scenic/';
const SERIF="'IBM Plex Sans',sans-serif";

// ── Scenes (each a fn of LOCAL time) ─────────────────────────────────────────
// 1 — COLD OPEN: near-black push on the sphere structure; FRONDEX arrives.
function ScOpen({ t }){
  return (
    <div style={{ position:'absolute', inset:0, background:'#04060a' }}>
      <div style={{ position:'absolute', inset:0, opacity:CN.EZ.outCubic(CN.seg(t,0.3,2.2)) }}>
        <CN.SlowPan src={P+'sphere.png'} dur={9} fromScale={1.5} toScale={1.72} panX={[0,-2]} panY={[6,3]} dof/>
        <div style={{ position:'absolute', inset:0, background:'#04060a', opacity:CN.lerp(0.45,0.12,CN.EZ.outCubic(CN.seg(t,0.3,3))) }}/>
      </div>
      <div style={{ position:'absolute', left:0, right:0, top:'50%', transform:'translateY(-50%)', textAlign:'center' }}>
        <CN.CapsReveal t={t} start={2.0} dur={1.6} text="FRONDEX" size={92} weight={600} track={0.52}
          color="#f2f4f6" hold={2.4} style={{ display:'inline-block' }}/>
      </div>
      <CN.LensStreak t={t} x="62%" y="40%" w={460} color="#cfe6ff" fires={[1.4]} life={2.2}/>
    </div>
  );
}
// 2 — STATEMENT: rack-focus from blurred grass to the sphere; one line of copy.
function ScStatement({ t }){
  return (
    <div style={{ position:'absolute', inset:0, background:'#06121a' }}>
      <CN.RackFocus t={t} start={0.3} end={2.2} maxBlur={22}
        far={<CN.SlowPan src={P+'sphere.png'} dur={8} fromScale={1.32} toScale={1.46} panX={[-1,2]} panY={[2,0]}/>}
        near={<div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 80% at 50% 120%, #1d2a1e, #06121a 60%)' }}/>}
      />
      <div style={{ position:'absolute', left:140, bottom:'18%' }}>
        <CN.CapsReveal t={t} start={1.4} dur={1.3} text="Intelligence," size={56} weight={300} track={0.16} color="#eaf0f2" hold={2.6}/>
        <CN.CapsReveal t={t} start={2.0} dur={1.3} text="by design" size={56} weight={600} track={0.16} color="#7fd8c4" hold={2.0}/>
      </div>
    </div>
  );
}
// 3/4 — B-ROLL: a slow-panned plate + one claim, lower-left.
function ScBroll({ t, src, fromS, line, accent, y }){
  return (
    <div style={{ position:'absolute', inset:0, background:'#04060a' }}>
      <CN.SlowPan src={src} dur={7} fromScale={fromS} toScale={fromS+0.12} panX={[2,-2]} panY={[y[0],y[1]]} dof/>
      <div style={{ position:'absolute', left:140, bottom:'20%' }}>
        <CN.CapsReveal t={t} start={0.7} dur={1.4} text={line} size={64} weight={400} track={0.14} color="#f2f4f6" hold={2.6}/>
        <div style={{ width:CN.lerp(0,88,CN.EZ.outCubic(CN.seg(t,1.2,2.0))), height:3, background:accent, marginTop:22 }}/>
      </div>
    </div>
  );
}
// 5 — RESOLVE: clean dark field, wordmark + tagline.
function ScResolve({ t }){
  const p = CN.EZ.outCubic(CN.seg(t,0.4,1.6));
  return (
    <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 100% at 50% 45%, #0c1e26, #04070a 70%)' }}>
      <div style={{ position:'absolute', inset:0, opacity:0.18 }}>
        <CN.SlowPan src={P+'mosque.png'} dur={8} fromScale={1.5} toScale={1.6} panX={[0,0]} panY={[0,-2]}/>
      </div>
      <div style={{ position:'absolute', left:0, right:0, top:'46%', transform:'translateY(-50%)', textAlign:'center' }}>
        <CN.CapsReveal t={t} start={0.6} dur={1.5} text="FRONDEX" size={104} weight={600} track={0.5} color="#f4f6f8" hold={99}
          style={{ display:'inline-block' }}/>
        <div style={{ fontFamily:SERIF, fontSize:26, fontWeight:400, letterSpacing:'0.36em', textTransform:'uppercase',
          color:'#7fd8c4', marginTop:26, opacity:CN.EZ.outCubic(CN.seg(t,1.6,2.6)) }}>Every market · one signal</div>
      </div>
      <CN.LensStreak t={t} x="50%" y="46%" w={620} color="#bfe3ff" fires={[1.5]} life={2.6}/>
    </div>
  );
}

// ── Sequencer ────────────────────────────────────────────────────────────────
const CN_SCENES = [
  { Comp:ScOpen,      dur:5.0 },
  { Comp:ScStatement, dur:4.6 },
  { Comp:(p)=><ScBroll {...p} src={P+'sauna.png'}  fromS={1.18} line="Every signal." accent="#37c0a8" y={[0,3]}/>, dur:4.4 },
  { Comp:(p)=><ScBroll {...p} src={P+'mosque.png'} fromS={1.22} line="Every market." accent="#c98a2f" y={[3,0]}/>, dur:4.4 },
  { Comp:ScResolve,   dur:5.0 },
];
const CN_TR = 0.9;
const CN_STARTS=[]; let cnAcc=0;
CN_SCENES.forEach((s,i)=>{ CN_STARTS[i]=cnAcc; cnAcc += s.dur - (i<CN_SCENES.length-1?CN_TR:0); });
const CN_LOOP = CN_STARTS[CN_SCENES.length-1] + CN_SCENES[CN_SCENES.length-1].dur;

function CinematicShow({ tExt }){
  const live = cnClock();
  const t = (typeof tExt==='number' ? tExt : (typeof window.__cnT==='number'?window.__cnT:live)) % CN_LOOP;
  const introBars = CN.EZ.outCubic(Math.min(1, t/1.4));
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:'#000' }}>
      <CN.CineFrame t={t} intro={0} ratio={2.39}>
        {CN_SCENES.map((s,i)=>{
          const start=CN_STARTS[i], end=start+s.dur, localT=t-start;
          if(t<start-0.05 || t>end+0.05) return null;
          let op=1;
          if(i>0) op=Math.min(op, CN.EZ.inOutCubic(CN.seg(t,start,start+CN_TR)));
          if(i<CN_SCENES.length-1) op=Math.min(op, 1-CN.EZ.inOutCubic(CN.seg(t,end-CN_TR,end)));
          const Comp=s.Comp;
          return <div key={i} style={{ position:'absolute', inset:0, opacity:op }}><Comp t={localT}/></div>;
        })}
      </CN.CineFrame>
      {/* intro bars slide open over the whole frame */}
      <div style={{ position:'absolute', top:0, left:0, right:0, background:'#000', zIndex:40,
        height:`${CN.lerp(50,12.8,introBars)}%` }}/>
      <div style={{ position:'absolute', bottom:0, left:0, right:0, background:'#000', zIndex:40,
        height:`${CN.lerp(50,12.8,introBars)}%` }}/>
    </div>
  );
}

// ── Transport bar (play/pause + scrubber) — lives OUTSIDE the scaled canvas ────
function fmt(s){ s=Math.max(0,s); return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'); }
function TransportBar({ playing, onToggle, onSeek, t, dur }){
  const pct = (t/dur)*100;
  return (
    <div style={{ position:'fixed', left:'50%', bottom:24, transform:'translateX(-50%)', zIndex:100,
      display:'flex', alignItems:'center', gap:16, padding:'12px 20px', borderRadius:999,
      background:'rgba(12,16,20,0.82)', backdropFilter:'blur(16px)', border:'1px solid rgba(255,255,255,0.12)',
      boxShadow:'0 12px 40px -12px rgba(0,0,0,0.6)', fontFamily:"'IBM Plex Mono',monospace", color:'#e6eaef' }}>
      <button onClick={onToggle} title={playing?'Pause':'Play'} style={{ width:40, height:40, borderRadius:999,
        border:'none', cursor:'pointer', background:'#37c0a8', color:'#04181a', display:'flex',
        alignItems:'center', justifyContent:'center' }}>
        {playing
          ? <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>
          : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>}
      </button>
      <span style={{ fontSize:13, width:38, textAlign:'right', opacity:0.85 }}>{fmt(t)}</span>
      <input type="range" min="0" max={dur} step="0.05" value={t} onChange={e=>onSeek(parseFloat(e.target.value))}
        style={{ width:260, accentColor:'#37c0a8', cursor:'pointer' }}/>
      <span style={{ fontSize:13, width:38, opacity:0.55 }}>{fmt(dur)}</span>
    </div>
  );
}

function CinematicApp(){
  const [s,setS]=React.useState(1);
  const [playing,setPlaying]=React.useState(true);
  const [t,setT]=React.useState(0);
  const tRef=React.useRef(0), playRef=React.useRef(true);
  React.useEffect(()=>{ playRef.current=playing; },[playing]);
  React.useEffect(()=>{ const f=()=>setS(Math.min(innerWidth/1920,innerHeight/1080)); f(); addEventListener('resize',f); return ()=>removeEventListener('resize',f); },[]);
  React.useEffect(()=>{
    let raf, last=performance.now();
    const loop=(now)=>{ const dt=Math.min(0.1,(now-last)/1000); last=now;
      if(playRef.current){ tRef.current=(tRef.current+dt)%CN_LOOP; setT(tRef.current); }
      raf=requestAnimationFrame(loop); };
    raf=requestAnimationFrame(loop); return ()=>cancelAnimationFrame(raf);
  },[]);
  React.useEffect(()=>{ const k=e=>{ if(e.code==='Space'){ e.preventDefault(); setPlaying(p=>!p); } };
    addEventListener('keydown',k); return ()=>removeEventListener('keydown',k); },[]);
  const seek=(v)=>{ tRef.current=v; setT(v); };
  return (
    <div style={{ position:'fixed', inset:0, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
      <div style={{ width:1920, height:1080, position:'relative', transform:`scale(${s})`, flexShrink:0 }}>
        <CinematicShow tExt={t}/>
      </div>
      <TransportBar playing={playing} onToggle={()=>setPlaying(p=>!p)} onSeek={seek} t={t} dur={CN_LOOP}/>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<CinematicApp/>);
