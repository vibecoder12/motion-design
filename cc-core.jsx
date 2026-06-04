// cc-core.jsx — shared bits for the Channels concept explorations.
// A free-running clock (continuous seconds, no loop reset → no visible jump),
// the channel set, and a scaled comparison Panel.

const CC = { SA:'assets/frondex/' };
const CC_EZ = window.MT.EZ, CC_seg = window.MT.seg, CC_lerp = window.MT.lerp;

const CC_CHANNELS = [
  { logo:CC.SA+'app-gmail.png',    name:'Email',    tint:'#fdeeec', accent:'#ea4335' },
  { logo:CC.SA+'app-whatsapp.png', name:'WhatsApp', tint:'#eafaef', accent:'#25d366' },
  { logo:CC.SA+'app-telegram.png', name:'Telegram', tint:'#eaf6fd', accent:'#2aabee' },
  { logo:CC.SA+'app-icon.png',     name:'In-app',   tint:'#e7f2ea', accent:'#0c6b39' },
  { logo:CC.SA+'app-outlook.png',  name:'Outlook',  tint:'#e9f1fb', accent:'#0a6cb4' },
];
const CC_SPECTRUM = ['#1c8a45','#16b7c4','#2a6fdb','#5b3a9c','#c2502a'];

// continuous clock
function useClock(){
  const [t, setT] = React.useState(0);
  React.useEffect(()=>{
    let raf, start = performance.now();
    const loop = (now)=>{ setT((now-start)/1000); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return ()=>cancelAnimationFrame(raf);
  }, []);
  return t;
}

// Bell glyph (the alert)
function CCBell({ size=92, color='#fff', wobble=0 }){
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      style={{ transformOrigin:'12px 4px', transform:`rotate(${wobble}deg)` }}>
      <path d="M6 9a6 6 0 0 1 12 0c0 5 2.2 6.5 2.2 6.5H3.8S6 14 6 9z"/>
      <path d="M10 19a2 2 0 0 0 4 0"/>
    </svg>
  );
}

// A 1920×1080 concept scaled into a review panel with a label bar.
function CCPanel({ label, blurb, scale=0.6, children }){
  const FX = window.FX;
  const W = 1920*scale, H = 1080*scale;
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:0, borderRadius:16, overflow:'hidden',
      boxShadow:'0 30px 70px -30px rgba(0,0,0,0.6)', border:'1px solid rgba(255,255,255,0.08)' }}>
      <div style={{ display:'flex', alignItems:'baseline', gap:14, padding:'14px 20px',
        background:'#15171c', color:'#fff', fontFamily:FX.ui }}>
        <span style={{ fontSize:19, fontWeight:800, letterSpacing:'-0.01em' }}>{label}</span>
        <span style={{ fontSize:14, color:'#8c93a1' }}>{blurb}</span>
      </div>
      <div style={{ width:W, height:H, overflow:'hidden', position:'relative', background:FX.bg }}>
        <div style={{ position:'absolute', top:0, left:0, width:1920, height:1080,
          transform:`scale(${scale})`, transformOrigin:'top left' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CC, CC_CHANNELS, CC_SPECTRUM, CC_EZ, CC_seg, CC_lerp, useClock, CCBell, CCPanel });
