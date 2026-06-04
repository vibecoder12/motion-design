// scenic.jsx — showcase animating the user's REAL cinematic plates through the
// Masking & Fragmentation pack + image-treatment assets. Continuous-clock loop.

const SC = window.MT;
const scClock = ()=>{ const [t,setT]=React.useState(0); React.useEffect(()=>{ let r,s=performance.now();
  const l=n=>{ setT((n-s)/1000); r=requestAnimationFrame(l); }; r=requestAnimationFrame(l); return ()=>cancelAnimationFrame(r); },[]); return t; };
const IMG = { sauna:'assets/scenic/sauna.png', sphere:'assets/scenic/sphere.png', mosque:'assets/scenic/mosque.png',
  saunaG:'assets/scenic/sauna-grade.png', sphereD:'assets/scenic/sphere-duotone.png', mosqueH:'assets/scenic/mosque-halftone.png' };
const INK='#1a1714';

function scKicker(t, txt, color){ const FX=window.FX;
  return <div style={{ fontFamily:FX.mono, fontSize:18, fontWeight:600, letterSpacing:'0.32em',
    textTransform:'uppercase', color, opacity:SC.EZ.outCubic(SC.seg(t,0.2,0.9)) }}>{txt}</div>; }

// Spread 1 — MaskWindow arch reveal (the "weird cut" + kinetic mask)
function ScArch({ t }){ const FX=window.FX;
  return (
    <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 100% at 30% 30%,#11131a,#05060a)' }}>
      <div style={{ position:'absolute', left:150, top:150, width:620 }}>
        {scKicker(t,'Masked reveal · arch','#7fd8c4')}
        <div style={{ fontFamily:FX.ui, fontSize:74, fontWeight:800, color:'#fff', letterSpacing:'-0.03em',
          lineHeight:1.05, marginTop:24, opacity:SC.EZ.outCubic(SC.seg(t,0.5,1.4)),
          transform:`translateY(${(1-SC.EZ.outCubic(SC.seg(t,0.5,1.4)))*20}px)` }}>
          A window<br/>onto the scene</div>
        <div style={{ fontFamily:FX.ui, fontSize:24, color:'#9aa6b2', marginTop:22, maxWidth:520, lineHeight:1.45,
          opacity:SC.EZ.outCubic(SC.seg(t,1.0,1.8)) }}>The photo holds still — the cut moves. A shape opens to let the image through.</div>
      </div>
      <div style={{ position:'absolute', right:230, top:'50%', transform:'translateY(-50%)' }}>
        <SC.Levitate t={t} amp={9} speed={0.4}>
          <div style={{ filter:'drop-shadow(0 40px 80px rgba(0,0,0,0.6))' }}>
            <SC.MaskWindow t={t} start={0.3} dur={1.4} src={IMG.sauna} w={600} h={820} mode="arch" kenburns/>
          </div>
        </SC.Levitate>
      </div>
    </div>
  );
}
// Spread 2 — PhotoSlice fragmentation
function ScSlice({ t }){ const FX=window.FX;
  return (
    <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 100% at 70% 30%,#14110e,#070605)' }}>
      <div style={{ position:'absolute', right:150, top:170, width:600, textAlign:'right' }}>
        {scKicker(t,'Fragmented · sliced','#e8a25c')}
        <div style={{ fontFamily:FX.ui, fontSize:74, fontWeight:800, color:'#fff', letterSpacing:'-0.03em',
          lineHeight:1.05, marginTop:24, opacity:SC.EZ.outCubic(SC.seg(t,0.5,1.4)) }}>
          Reassembled<br/>in motion</div>
        <div style={{ fontFamily:FX.ui, fontSize:24, color:'#b2a89a', marginTop:22, marginLeft:'auto', maxWidth:500, lineHeight:1.45,
          opacity:SC.EZ.outCubic(SC.seg(t,1.0,1.8)) }}>One image, split into strips that fly into registration.</div>
      </div>
      <div style={{ position:'absolute', left:170, top:'50%', transform:'translateY(-50%)',
        filter:'drop-shadow(0 36px 70px rgba(0,0,0,0.6))' }}>
        <SC.PhotoSlice t={t} start={0.3} dur={1.0} src={IMG.mosque} w={620} h={826} slices={8} dir="v" stagger={0.07} gap={4} from={150}/>
      </div>
    </div>
  );
}
// Spread 3 — TypeMask through the sphere
function ScType({ t }){ const FX=window.FX;
  return (
    <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 100% at 50% 40%,#15171c,#070809)' }}>
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        {scKicker(t,'Image through type','#cdb4f0')}
        <div style={{ marginTop:26 }}>
          <SC.TypeMask t={t} start={0.3} dur={1.1} src={IMG.sphere} text="FRONDEX" size={250} weight={800}/>
        </div>
        <div style={{ fontFamily:FX.ui, fontSize:26, color:'#9aa6b2', marginTop:30, opacity:SC.EZ.outCubic(SC.seg(t,1.3,2.1)) }}>
          The wordmark becomes a window onto the world.</div>
      </div>
    </div>
  );
}
// Spread 4 — collage of treated scraps (treatment toolkit payoff)
function ScCollage({ t }){ const FX=window.FX;
  const scrap=(src,x,y,w,h,seed,rot,delay)=>{ const p=SC.EZ.outCubic(SC.seg(SC.EZ.stepTime(t,8),delay,delay+0.5));
    return <div style={{ position:'absolute', left:x, top:y, opacity:p, transform:`translateY(${(1-p)*40}px)` }}>
      <SC.PaperJitter t={t} fps={8} amp={2} rot={1} seed={seed}>
        <SC.TornCard w={w} h={h} src={src} seed={seed} rot={rot} ragged={13}/>
      </SC.PaperJitter></div>; };
  return (
    <div style={{ position:'absolute', inset:0, background:'linear-gradient(180deg,#efe7d6 55%,#e6d8c0 55%)' }}>
      {scrap(IMG.saunaG, 150, 300, 460, 360, 3, -4, 0.1)}
      {scrap(IMG.mosqueH, 640, 200, 360, 300, 9, 3, 0.35)}
      {scrap(IMG.sphereD, 980, 460, 380, 420, 15, -3, 0.6)}
      <div style={{ position:'absolute', left:150, top:160, width:760 }}>
        <SC.RisoText t={t} start={0.4} text="cut · graded · alive" cps={11} size={62} weight={800}
          color={INK} ghost="#d8472e" font="'IBM Plex Sans',sans-serif" offset={4}/>
      </div>
      <div style={{ position:'absolute', left:152, bottom:120, fontFamily:FX.ui, fontSize:24, color:'#5c5346', maxWidth:520,
        opacity:SC.EZ.outCubic(SC.seg(t,1.2,2.0)) }}>Raw plates → treated scraps (grade · duotone · halftone) → torn, pinned, and animated.</div>
      <SC.PaperGrain opacity={0.42} halftone={true} dot={5} blend="multiply" color="#3a3128"/>
    </div>
  );
}

const SC_SPREADS=[ScArch, ScSlice, ScType, ScCollage];
const SC_DUR=4.4, SC_TR=0.7;
function ScenicShow(){
  const t=scClock(); const N=SC_SPREADS.length;
  const idx=Math.max(0,Math.floor(t/SC_DUR)), localT=t-idx*SC_DUR;
  const cur=idx%N, prev=(idx-1+N)%N;
  const fade=localT<SC_TR?SC.EZ.inOutCubic(localT/SC_TR):1;
  const Cur=SC_SPREADS[cur], Prev=SC_SPREADS[prev];
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:'#05060a' }}>
      {localT<SC_TR && <div style={{ position:'absolute', inset:0, opacity:1-fade }}><Prev t={SC_DUR}/></div>}
      <div style={{ position:'absolute', inset:0, opacity:fade }}><Cur t={localT}/></div>
      <div style={{ position:'absolute', right:34, bottom:28, fontFamily:"'IBM Plex Mono',monospace", fontSize:18,
        color:'#fff', opacity:0.5 }}>0{(cur+1)} / 0{N}</div>
    </div>
  );
}
function ScenicApp(){
  const [s,setS]=React.useState(1);
  React.useEffect(()=>{ const f=()=>setS(Math.min(innerWidth/1920,innerHeight/1080)); f(); addEventListener('resize',f); return ()=>removeEventListener('resize',f); },[]);
  return <div style={{ position:'fixed', inset:0, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
    <div style={{ width:1920, height:1080, position:'relative', transform:`scale(${s})`, flexShrink:0 }}><ScenicShow/></div></div>;
}
ReactDOM.createRoot(document.getElementById('root')).render(<ScenicApp/>);
