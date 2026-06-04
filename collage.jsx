// collage.jsx — REBUILT as a scored piece (symphonic structure, not a slideshow).
// Embodies the motion-energy curve measured from collagex:
//   • silent overture (held breath)         0.0–1.8s
//   • staccato exposition — scraps SLAM in ON A BEAT then FREEZE (punch-and-hold)
//   • a legato DRIFT runs underneath the hits (two rhythmic voices at once)
//   • a breathing VALLEY (no new hits, everything just drifts)              13.3–16.2s
//   • CLIMAX — three rapid hits, then a FLASH TO BLACK on the downbeat       16.2–18.0s
//   • RESOLUTION — the piece reassembles, calm                              18.0–21.0s
// Then loops. Beat = 0.46s. Scraps use the treated scenic plates (real imagery).

const CG = window.MT;
const cgClock = ()=>{ const [t,setT]=React.useState(0); React.useEffect(()=>{ let r,s=performance.now();
  const l=n=>{ setT((n-s)/1000); r=requestAnimationFrame(l); }; r=requestAnimationFrame(l); return ()=>cancelAnimationFrame(r); },[]); return t; };

const LOOP=21.0, BEAT=0.46, INK='#1a1714', RED='#d8472e', BLUE='#2f4a8c';
const A='assets/scenic/';
const IMGS={ sauna:A+'sauna-grade.png', mosque:A+'mosque-halftone.png', sphere:A+'sphere-duotone.png' };

// PUNCH-AND-HOLD entrance: snap in over ~2 frames (quantized → stop-motion), slight
// overshoot, then DEAD HOLD. Returns {p, scale} or null before the hit.
function punch(t, hitT){
  if(t<hitT) return null;
  const e=CG.EZ.stepTime(t-hitT, 12);           // quantized local time → stop-motion snap
  const p=Math.min(1, e/0.12);
  const scale=CG.EZ.outBack(p);                 // 0.x → overshoot → 1 (then frozen)
  return { p, scale:0.55+scale*0.45 };
}
// LEGATO drift under everything (continuous, low-amplitude) + a tiny rotational sway
function drift(t, seed){ return { dx:Math.sin(t*0.5+seed)*5, dy:Math.cos(t*0.42+seed*1.3)*5, dr:Math.sin(t*0.33+seed)*0.7 }; }

// the scrap score: each entry SLAMS in at hit (beats from build start = 1.8s)
const T0=1.8;
const B=(n)=>+(T0+n*BEAT).toFixed(2);
const SCORE=[
  // exposition — accumulate, accelerating density
  { kind:'img', src:IMGS.sauna,  x:150, y:300, w:430, h:330, rot:-4, seed:3,  hit:B(0) },
  { kind:'txt', text:'FIELD NOTES', x:150, y:150, size:96, color:INK, ghost:RED, hit:B(1) },
  { kind:'img', src:IMGS.mosque, x:640, y:200, w:320, h:270, rot:3,  seed:9,  hit:B(3) },
  { kind:'col', color:BLUE, x:980, y:120, w:230, h:160, rot:-3, seed:13, hit:B(4) },
  { kind:'img', src:IMGS.sphere, x:1020,y:430, w:360, h:400, rot:-2, seed:15, hit:B(6) },
  { kind:'col', color:RED,  x:560, y:560, w:300, h:200, rot:4,  seed:21, hit:B(7) },
  { kind:'txt', text:'one signal', x:150, y:760, size:60, color:RED, ghost:INK, hit:B(9) },
  { kind:'col', color:'#2f6b46', x:430, y:760, w:180, h:230, rot:-5, seed:25, hit:B(11) },
  { kind:'img', src:IMGS.mosque, x:1300,y:680, w:240, h:300, rot:6,  seed:31, hit:B(13) },
  { kind:'sun', color:'#f2c14e', x:90,  y:60,  d:150, hit:B(15) },
  // (valley 13.3–16.2: no hits — everything drifts/holds, breathing)
  // climax accents — three rapid hits right before the blackout
  { kind:'col', color:INK,  x:760, y:430, w:150, h:150, rot:8,  seed:41, hit:16.2 },
  { kind:'col', color:RED,  x:300, y:480, w:130, h:130, rot:-7, seed:43, hit:16.5 },
  { kind:'sun', color:RED,  x:1180,y:300, d:120, hit:16.8 },
];

function Scrap({ s, t }){
  const pn=punch(t, s.hit); if(!pn) return null;
  const d=drift(t, s.seed||(s.x*0.01));
  const inner=()=>{
    if(s.kind==='img') return <CG.TornCard w={s.w} h={s.h} src={s.src} seed={s.seed} rot={s.rot} ragged={13}/>;
    if(s.kind==='col') return <CG.TornCard w={s.w} h={s.h} color={s.color} seed={s.seed} rot={s.rot} ragged={14}/>;
    if(s.kind==='sun') return (<div style={{ width:s.d, height:s.d, borderRadius:'50%', background:s.color,
      filter:'drop-shadow(2px 4px 5px rgba(30,25,20,0.25))', overflow:'hidden' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'radial-gradient(#0000 30%, rgba(0,0,0,0.16) 31%)', backgroundSize:'7px 7px' }}/></div>);
    if(s.kind==='txt') return <CG.RisoText t={t} start={s.hit} text={s.text} cps={40} size={s.size}
      weight={800} color={s.color} ghost={s.ghost} font="'IBM Plex Sans',sans-serif" offset={4}/>;
  };
  return (
    <div style={{ position:'absolute', left:s.x, top:s.y, opacity:Math.min(1,pn.p*1.5),
      transform:`translate(${d.dx}px,${d.dy}px) scale(${pn.scale}) rotate(${d.dr}deg)`, transformOrigin:'center' }}>
      <CG.PaperJitter t={t} fps={8} amp={2} rot={1} seed={s.seed||3}>{inner()}</CG.PaperJitter>
    </div>
  );
}

function Resolution({ t }){ const FX=window.FX;
  const p=CG.EZ.outCubic(CG.seg(t,18.1,19.2));
  return (
    <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,#efe7d6 55%,#e6d8c0 55%)',
      opacity:p }}>
      <div style={{ position:'absolute', left:'50%', top:'42%', transform:'translate(-50%,-50%)', opacity:p,
        transform:`translate(-50%,-50%) scale(${CG.lerp(0.92,1,p)})` }}>
        <CG.PaperJitter t={t} fps={6} amp={1.5} rot={0.6} seed={2}>
          <CG.TornCard w={560} h={420} src={IMGS.sauna} seed={5} rot={-2} ragged={12}/>
        </CG.PaperJitter>
      </div>
      <div style={{ position:'absolute', left:0, right:0, top:'73%', textAlign:'center' }}>
        <CG.RisoText t={t} start={18.7} text="…and more" cps={11} size={92} weight={800}
          color={INK} ghost={RED} font="'IBM Plex Sans',sans-serif" offset={5}/>
      </div>
    </div>
  );
}

function CollageShow(){
  const tt=cgClock()%LOOP;
  // blackout climax: snap to black on the downbeat (17.15), hold, lift to reveal resolution
  const black = tt<17.15 ? 0
    : tt<17.3 ? CG.EZ.stepTime((tt-17.15)/0.15,12)   // hard snap to black (stop-motion)
    : tt<18.0 ? 1
    : Math.max(0, 1-(tt-18.0)/0.7);                  // lift
  // subtle per-beat "stamp" pulse during exposition (the visual downbeat)
  const beatPhase=(tt%BEAT)/BEAT; const stamp = (tt>T0 && tt<13.3) ? Math.max(0,1-beatPhase*3)*0.06 : 0;
  const showBuild = tt<18.1, showRes = tt>=17.1;
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:'#e9dcc4' }}>
      {/* overture: faint paper + a held title ghost before the first hit */}
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,#efe7d6 56%,#e6d8c0 56%)' }}/>
      {tt<T0 && <div style={{ position:'absolute', left:150, top:150, fontFamily:"'IBM Plex Sans',sans-serif",
        fontSize:96, fontWeight:800, color:INK, opacity:0.06*CG.EZ.outCubic(CG.seg(tt,0.2,1.6)) }}>FIELD NOTES</div>}

      {showBuild && <div style={{ position:'absolute', inset:0 }}>
        {SCORE.map((s,i)=><Scrap key={i} s={s} t={tt}/>) }
      </div>}
      {showRes && <Resolution t={tt}/>}

      {/* beat stamp — a faint vignette pulse on each downbeat (the visual metronome) */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', boxShadow:`inset 0 0 240px rgba(40,30,20,${stamp})` }}/>
      {/* global riso grain + halftone */}
      <CG.PaperGrain opacity={0.46} halftone={true} dot={5} blend="multiply" color="#3a3128"/>
      {/* CLIMAX flash to black */}
      <div style={{ position:'absolute', inset:0, background:'#000', opacity:black, pointerEvents:'none' }}/>
      {/* page number */}
      <div style={{ position:'absolute', right:34, bottom:28, fontFamily:"'IBM Plex Mono',monospace",
        fontSize:18, color: black>0.5?'#fff':INK, opacity:0.55 }}>FRONDEX · FIELD NOTES</div>
    </div>
  );
}

function CollageApp(){
  const [s,setS]=React.useState(1);
  React.useEffect(()=>{ const f=()=>setS(Math.min(innerWidth/1920,innerHeight/1080)); f(); addEventListener('resize',f); return ()=>removeEventListener('resize',f); },[]);
  return <div style={{ position:'fixed', inset:0, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
    <div style={{ width:1920, height:1080, position:'relative', transform:`scale(${s})`, flexShrink:0 }}><CollageShow/></div></div>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<CollageApp/>);
