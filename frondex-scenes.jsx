// frondex-scenes.jsx — the non-interactive beats that wrap the demo:
// Intro (brand open) → Value Pillars → Connected Stack → Outro.
// Reuses window.FX tokens, window.Wordmark (real PNG), window.MT, real app icons.

const A = 'assets/frondex/';
const S = window.MT.seg, EZ = window.MT.EZ, lerp = window.MT.lerp;
function fade(t,a,b,fi=0.6,fo=0.7){ return Math.min(EZ.outCubic(S(t,a,a+fi)), 1-EZ.inCubic(S(t,b-fo,b))); }

// tiny stroke icons for the pillars
function PIcon({ name, color }){
  const st={ stroke:color, strokeWidth:1.7, fill:'none', strokeLinecap:'round', strokeLinejoin:'round' };
  const P={
    monitor:<><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z" {...st}/><circle cx="12" cy="12" r="3" {...st}/></>,
    research:<><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H13v18H5.5A1.5 1.5 0 0 0 4 22.5z" {...st}/><path d="M20 4.5A1.5 1.5 0 0 0 18.5 3H13v18h5.5a1.5 1.5 0 0 1 1.5 1.5z" {...st}/></>,
    match:<><circle cx="7" cy="8" r="3" {...st}/><circle cx="17" cy="16" r="3" {...st}/><path d="M9.5 9.5l5 5" {...st}/></>,
    execute:<><path d="M5 12h12M12 6l6 6-6 6" {...st}/><path d="M3 5v14" {...st}/></>,
  };
  return <svg width="40" height="40" viewBox="0 0 24 24">{P[name]}</svg>;
}

const PILLARS = [
  { ic:'monitor', t:'Monitor', d:'Track markets, deals, and signals in real time.' },
  { ic:'research',t:'Research', d:'Deep, sourced analysis on demand.' },
  { ic:'match',   t:'Match', d:'Surface the right deals and counterparties.' },
  { ic:'execute', t:'Execute', d:'Act — all from one intelligent workspace.' },
];
const APPS = [
  { f:'app-gcal',     x:960,  y:250 },
  { f:'app-whatsapp', x:600,  y:316 },
  { f:'app-outlook',  x:1320, y:316 },
  { f:'app-gmail',    x:548,  y:790 },
  { f:'app-telegram', x:1372, y:790 },
];

function FrondexScenesScene(){
  const t = window.useTime();
  const FX = window.FX;
  const B = { intro:[0,4.4], pillars:[4.4,9.6], stack:[9.6,14.6], outro:[14.6,19.5] };

  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden', fontFamily:FX.ui }}>
      {/* warm bg, gently drifting */}
      <img src={A+'home-bg.jpg'} alt="" style={{ position:'absolute', inset:0, width:'100%',
        height:'100%', objectFit:'cover', opacity:0.85,
        transform:`scale(${lerp(1.06,1.12, S(t,0,B.outro[1]))})` }}/>
      <div style={{ position:'absolute', inset:0, background:
        'radial-gradient(120% 80% at 50% 45%, rgba(250,248,243,0.5), rgba(250,248,243,0.0) 60%)' }}/>

      {/* ── INTRO ── */}
      <div style={{ position:'absolute', inset:0, opacity:fade(t,...B.intro,0.7,0.7),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ fontFamily:FX.mono, fontSize:19, letterSpacing:'0.42em', color:FX.dim,
          textTransform:'uppercase', marginBottom:34, paddingLeft:'0.42em',
          opacity:EZ.outCubic(S(t,0.2,1.0)), transform:`translateY(${(1-EZ.outCubic(S(t,0.2,1.0)))*12}px)` }}>Introducing</div>
        <div style={{ opacity:EZ.outCubic(S(t,0.5,1.5)),
          transform:`scale(${lerp(0.94,1,EZ.outCubic(S(t,0.5,1.6)))})` }}>
          <window.Wordmark size={210}/>
        </div>
        <div style={{ fontFamily:FX.ui, fontWeight:600, fontSize:38, color:FX.text, marginTop:14,
          letterSpacing:'-0.01em', textAlign:'center', opacity:EZ.outCubic(S(t,1.3,2.2)),
          transform:`translateY(${(1-EZ.outCubic(S(t,1.3,2.2)))*16}px)` }}>The AI operating system for markets</div>
      </div>

      {/* ── VALUE PILLARS ── */}
      <div style={{ position:'absolute', inset:0, opacity:fade(t,...B.pillars,0.7,0.7),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ fontFamily:FX.ui, fontWeight:800, fontSize:74, color:FX.text,
          letterSpacing:'-0.025em', marginBottom:60, whiteSpace:'nowrap',
          opacity:EZ.outCubic(S(t,B.pillars[0]+0.2,B.pillars[0]+1.0)),
          transform:`translateY(${(1-EZ.outCubic(S(t,B.pillars[0]+0.2,B.pillars[0]+1.0)))*20}px)` }}>
          One workspace. Every move.</div>
        <div style={{ display:'flex', gap:30 }}>
          {PILLARS.map((p,i)=>{
            const lp = EZ.outCubic(S(t, B.pillars[0]+0.7+i*0.22, B.pillars[0]+1.5+i*0.22));
            return (
              <div key={i} style={{ width:340, padding:'36px 32px', borderRadius:22,
                background:'rgba(255,255,255,0.78)', border:`1px solid ${FX.border}`,
                boxShadow:'0 26px 50px -34px rgba(0,0,0,0.25)', backdropFilter:'blur(4px)',
                opacity:lp, transform:`translateY(${(1-lp)*30}px)` }}>
                <div style={{ width:64, height:64, borderRadius:16, background:FX.green+'18',
                  display:'flex', alignItems:'center', justifyContent:'center', marginBottom:24 }}>
                  <PIcon name={p.ic} color={FX.green}/>
                </div>
                <div style={{ fontFamily:FX.ui, fontWeight:700, fontSize:30, color:FX.text }}>{p.t}</div>
                <div style={{ fontFamily:FX.ui, fontSize:20, color:FX.dim, marginTop:12, lineHeight:1.45 }}>{p.d}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── CONNECTED STACK ── */}
      <div style={{ position:'absolute', inset:0, opacity:fade(t,...B.stack,0.7,0.7) }}>
        {APPS.map((a,i)=>{
          const p = EZ.outBack(S(t, B.stack[0]+0.5+i*0.12, B.stack[0]+1.3+i*0.12));
          const fl = Math.sin(t*0.9 + i*1.4)*9;
          const pc = Math.max(0,Math.min(1,p));
          return (
            <div key={i} style={{ position:'absolute', left:a.x, top:a.y+fl,
              transform:`translate(-50%,-50%) scale(${pc})`, opacity:pc,
              width:96, height:96, borderRadius:24, background:'#fff',
              boxShadow:'0 20px 44px -18px rgba(0,0,0,0.28)',
              display:'flex', alignItems:'center', justifyContent:'center' }}>
              <img src={A+a.f+'.png'} alt="" style={{ width:58, height:58, objectFit:'contain' }}/>
            </div>
          );
        })}
        <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
          textAlign:'center', width:840,
          opacity:EZ.outCubic(S(t,B.stack[0]+0.4,B.stack[0]+1.2)) }}>
          <div style={{ fontFamily:FX.ui, fontWeight:800, fontSize:66, color:FX.text,
            letterSpacing:'-0.025em', lineHeight:1.08 }}>Works with the tools<br/>you already use</div>
          <div style={{ fontFamily:FX.ui, fontSize:24, color:FX.dim, marginTop:18 }}>
            WhatsApp, Gmail, Outlook, Telegram, Calendar — and more.</div>
        </div>
      </div>

      {/* ── OUTRO ── */}
      <div style={{ position:'absolute', inset:0, opacity:EZ.outCubic(S(t,B.outro[0],B.outro[0]+0.8)),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ opacity:EZ.outCubic(S(t,B.outro[0]+0.1,B.outro[0]+1.0)),
          transform:`translateY(${(1-EZ.outCubic(S(t,B.outro[0]+0.1,B.outro[0]+1.0)))*14}px)` }}>
          <window.Wordmark size={172}/>
        </div>
        <div style={{ fontFamily:FX.ui, fontSize:30, color:FX.dim, marginTop:22, maxWidth:1000,
          textAlign:'center', lineHeight:1.4,
          opacity:EZ.outCubic(S(t,B.outro[0]+0.7,B.outro[0]+1.6)) }}>
          Your investment copilot for <b style={{color:FX.text}}>smarter insights</b>, <b style={{color:FX.text}}>sharper strategy</b>, and <b style={{color:FX.text}}>seamless execution</b>.</div>
        <div style={{ marginTop:40, opacity:EZ.outCubic(S(t,B.outro[0]+1.4,B.outro[0]+2.2)),
          transform:`translateY(${(1-EZ.outCubic(S(t,B.outro[0]+1.4,B.outro[0]+2.2)))*12}px)` }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:12, padding:'16px 34px',
            borderRadius:999, background:FX.green, color:'#fff', fontFamily:FX.ui, fontWeight:700,
            fontSize:24, whiteSpace:'nowrap', boxShadow:`0 16px 40px -14px ${FX.green}88` }}>
            Start at frondex.co
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"
              strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function FrondexScenesApp(){
  return (
    <Stage width={1920} height={1080} duration={19.5} background={window.FX.bg}
      persistKey="frondex:scenes" loop={true} autoplay={true}>
      <FrondexScenesScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<FrondexScenesApp/>);
