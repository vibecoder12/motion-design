// frondex-ui.jsx — Frondex product UI reconstructed as presentational
// components (light register). Driven by explicit props from the scene.

const FX = {
  bg:     '#f4efe5',
  chatBg: '#faf8f3',
  card:   '#ffffff',
  text:   '#1c1b18',
  dim:    '#6f6a61',
  faint:  '#b8b2a6',
  border: '#ece7da',
  line:   '#efeadf',
  dark:   '#2b2a26',
  green:  '#059669',
  ui:     "'IBM Plex Sans', sans-serif",
  round:  "'IBM Plex Sans', sans-serif",
  mono:   "'IBM Plex Mono', monospace",
};
const FXA = 'assets/frondex/';
const FXGRAD = 'linear-gradient(95deg,#1c8a45 0%,#1a7d6b 26%,#5b3a9c 54%,#a13bp 0%,#a8389f 70%,#c2502a 100%)';
const FX_WORDMARK = 'linear-gradient(95deg,#1c8a45 0%,#1a7d6b 24%,#4a3f9e 52%,#a8389f 74%,#c2502a 100%)';

function FLogo({ size=40, radius=11 }){
  return <img src="assets/frondex/f-logo.png" alt="f" draggable="false"
    style={{ width:size, height:size, borderRadius:radius, objectFit:'cover',
      boxShadow:'0 2px 8px -2px rgba(0,0,0,0.25)' }}/>;
}
function Wordmark({ size=92 }){
  return <img src={FXA+'wordmark.png'} alt="frondex" draggable="false"
    style={{ height:size, width:'auto', display:'inline-block' }}/>;
}

// real connected-app icons
function AppDots(){
  const c = ['app-whatsapp','app-telegram','app-gmail','app-outlook','app-gcal'];
  return (
    <div style={{ display:'flex', alignItems:'center' }}>
      {c.map((x,i)=>(<img key={i} src={FXA+x+'.png'} alt="" draggable="false"
        style={{ width:26, height:26, borderRadius:6, marginLeft:i?-6:0, objectFit:'contain',
          background:'#fff', boxShadow:'0 1px 4px rgba(0,0,0,0.16)' }}/>))}
      <span style={{ marginLeft:9, color:FX.dim, fontFamily:FX.ui, fontSize:20 }}>+</span>
    </div>
  );
}

function Icon({ d, size=22, color=FX.dim, sw=1.8, fill='none' }){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
}
const ICN = {
  mic:   <><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></>,
  video: <><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></>,
  clip:  <path d="M21 12.5 12.5 21a5 5 0 0 1-7-7l8-8a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.6 1.6 0 0 1-2.3-2.3l7.5-7.5"/>,
  up:    <><path d="M12 19V5M6 11l6-6 6 6"/></>,
  back:  <><path d="M19 12H5M11 6l-6 6 6 6"/></>,
  plus:  <><path d="M12 5v14M5 12h14"/></>,
  book:  <><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v16H5.5A2.5 2.5 0 0 0 3 21.5z"/><path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v16h6.5a2.5 2.5 0 0 1 2.5 2.5z"/></>,
  eye:   <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></>,
  list:  <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></>,
  copy:  <><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></>,
  up2:   <><path d="M12 19V5M6 11l6-6 6 6"/></>,
};

// ── INPUT BAR (shared) ────────────────────────────────────────────────────────
function InputBar({ placeholder='Ask anything', text='', caret=false, sendActive=0, big=true }){
  return (
    <div style={{ background:FX.card, border:`1px solid ${FX.border}`, borderRadius:26,
      boxShadow:'0 18px 40px -24px rgba(0,0,0,0.18)', overflow:'hidden' }}>
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between',
        padding:'26px 30px 14px' }}>
        <div style={{ fontFamily:FX.ui, fontSize:26, color: text? FX.text : FX.faint, flex:1, lineHeight:1.3 }}>
          {text || placeholder}{caret && <span style={{ color:FX.dim, opacity:0.6 }}>▏</span>}
        </div>
        <div style={{ display:'flex', gap:12, flexShrink:0, marginLeft:20 }}>
          <span style={{ display:'flex', alignItems:'center', gap:9, padding:'11px 18px',
            border:`1px solid ${FX.border}`, borderRadius:999, color:FX.dim,
            fontFamily:FX.ui, fontSize:16, fontWeight:600, letterSpacing:'0.04em' }}>
            <Icon d={ICN.mic} size={18}/>DICTATE</span>
          <span style={{ display:'flex', alignItems:'center', gap:9, padding:'11px 18px',
            border:`1px solid ${FX.border}`, borderRadius:999, color:FX.dim,
            fontFamily:FX.ui, fontSize:16, fontWeight:600, letterSpacing:'0.04em' }}>
            <Icon d={ICN.video} size={18}/>VIDEO CHAT</span>
        </div>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'12px 26px 20px' }}>
        <Icon d={ICN.clip} size={24} color={FX.faint}/>
        <div style={{ display:'flex', alignItems:'center', gap:18 }}>
          <AppDots/>
          <span style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 20px',
            border:`1px solid ${FX.border}`, borderRadius:999, color:FX.dim,
            fontFamily:FX.ui, fontSize:18, fontWeight:600 }}>
            <Icon d={ICN.plus} size={16}/>Project</span>
          <span style={{ width:44, height:44, borderRadius:999,
            background: sendActive>0.1 ? FX.green : FX.faint,
            display:'flex', alignItems:'center', justifyContent:'center',
            transition:'none', boxShadow: sendActive>0.5?`0 0 0 5px rgba(47,125,79,0.14)`:'none' }}>
            <Icon d={ICN.up} size={22} color="#fff"/></span>
        </div>
      </div>
    </div>
  );
}

// ── HOME SCREEN ───────────────────────────────────────────────────────────────
const SUGGEST = [
  { img:'sug-email',   t:'"Write an intro email to the CEO of Frondex"' },
  { img:'sug-deck',    t:'"Create a 10-slide pitch deck for my SaaS startup"' },
  { img:'sug-govt',    t:'"Set up alerts for government contracts over $1M in cybersecurity"' },
  { img:'sug-monitor', t:'"Monitor mid-cap equities for value dislocations under $5B market cap"' },
];
function HomeScreen({ intro=1, inputText='', caret=false, sendActive=0 }){
  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden',
      fontFamily:FX.ui }}>
      {/* real warm-modernism bg */}
      <img src={FXA+'home-bg.jpg'} alt="" draggable="false" style={{ position:'absolute',
        inset:0, width:'100%', height:'100%', objectFit:'cover', opacity:0.9 }}/>
      {/* top bar */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:90,
        display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 36px' }}>
        <img src={FXA+'app-icon.png'} alt="" draggable="false"
          style={{ width:44, height:44, borderRadius:11, objectFit:'cover' }}/>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <img src={FXA+'header-message.png'} alt="" style={{ width:34, height:34, objectFit:'contain' }}/>
          <span style={{ position:'relative', display:'inline-flex' }}>
            <img src={FXA+'header-match.png'} alt="" style={{ width:34, height:34, objectFit:'contain' }}/>
            <span style={{ position:'absolute', top:-4, right:-8, background:FX.green, color:'#fff',
              fontFamily:FX.ui, fontWeight:700, fontSize:11, borderRadius:999, padding:'1px 6px',
              border:'1.5px solid #fff' }}>57</span>
          </span>
          <span style={{ position:'relative', display:'inline-flex' }}>
            <img src={FXA+'header-bell.png'} alt="" style={{ width:34, height:34, objectFit:'contain' }}/>
            <span style={{ position:'absolute', top:-4, right:-10, background:FX.green, color:'#fff',
              fontFamily:FX.ui, fontWeight:700, fontSize:11, borderRadius:999, padding:'1px 6px',
              border:'1.5px solid #fff' }}>99+</span>
          </span>
          <span style={{ display:'flex', alignItems:'center', gap:12, padding:'9px 16px 9px 9px',
            background:FX.green, borderRadius:999, color:'#fff' }}>
            <span style={{ width:34, height:34, borderRadius:999, background:'#ffffff33',
              display:'flex', alignItems:'center', justifyContent:'center', fontFamily:FX.ui,
              fontWeight:700, fontSize:16 }}>R</span>
            <span style={{ display:'flex', flexDirection:'column', lineHeight:1.1 }}>
              <span style={{ fontFamily:FX.ui, fontWeight:700, fontSize:16 }}>rollingloud8877</span>
              <span style={{ fontFamily:FX.mono, fontSize:12, opacity:0.85 }}>990039</span>
            </span>
          </span>
        </div>
      </div>

      {/* center */}
      <div style={{ position:'absolute', top:96, left:'50%', transform:'translateX(-50%)',
        width:1180, textAlign:'center', opacity:intro,
        transition:'none' }}>
        <Wordmark size={150}/>
        <div style={{ fontFamily:FX.ui, fontWeight:800, fontSize:86, color:FX.text,
          letterSpacing:'-0.02em', margin:'2px 0 0' }}>What can I help with?</div>
        <div style={{ fontFamily:FX.ui, fontSize:27, color:FX.dim, marginTop:18 }}>
          Your investment copilot for <b style={{ color:FX.text }}>smarter insights</b>, <b style={{ color:FX.text }}>sharper strategy</b>, and <b style={{ color:FX.text }}>seamless execution</b>.
        </div>
        <div style={{ marginTop:40, textAlign:'left' }}>
          <InputBar text={inputText} caret={caret} sendActive={sendActive}/>
        </div>
        <div style={{ marginTop:26, display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
          {SUGGEST.map((s,i)=>(
            <div key={i} style={{ display:'flex', alignItems:'center', gap:18, padding:'18px 20px',
              background:FX.card, border:`1px solid ${FX.border}`, borderRadius:18, textAlign:'left' }}>
              <img src={FXA+s.img+'.jpg'} alt="" draggable="false" style={{ width:64, height:64,
                borderRadius:12, objectFit:'cover', flexShrink:0 }}/>
              <span style={{ fontFamily:FX.ui, fontSize:19, color:FX.text, fontWeight:500, lineHeight:1.3 }}>{s.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── CHAT SCREEN ───────────────────────────────────────────────────────────────
const HISTORY = [
  ['can you tell me more ab…','7h'],['generate a 30s voiceover…','15h'],
  ['can you generate a 30s v…','16h'],['man plans and god laughs','1d'],
  ['what are some of the co…','3d'],['hi can we do the socratic…','4d'],
  ['is there a movie that cap…','4d'],['i saw terra firma invests i…','5d'],
];
function ChatScreen({ userIn=0, respText='', caret=false, exec=0, actions=0, userMsg='hi, what is your name' }){
  return (
    <div style={{ position:'absolute', inset:0, background:FX.chatBg, overflow:'hidden',
      fontFamily:FX.ui, display:'flex' }}>
      {/* sidebar */}
      <div style={{ width:300, height:'100%', borderRight:`1px solid ${FX.line}`,
        padding:'22px 18px', display:'flex', flexDirection:'column', flexShrink:0 }}>
        <div style={{ background:FX.dark, color:'#fff', borderRadius:16, padding:'18px 20px',
          display:'flex', alignItems:'center', gap:12, fontFamily:FX.ui, fontWeight:700, fontSize:18 }}>
          <img src={FXA+'side-newtask.png'} alt="" style={{ width:22, height:22, objectFit:'contain' }}/> New Task</div>
        <div style={{ fontFamily:FX.mono, fontSize:13, letterSpacing:'0.18em', color:FX.faint,
          margin:'24px 8px 14px' }}>HISTORY</div>
        <div style={{ display:'flex', flexDirection:'column', gap:18, overflow:'hidden' }}>
          {HISTORY.map((h,i)=>(
            <div key={i} style={{ display:'flex', flexDirection:'column', paddingLeft:18,
              borderLeft:`2px solid ${FX.line}` }}>
              <span style={{ fontFamily:FX.ui, fontSize:16, color:FX.text, fontWeight:600,
                whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{h[0]}</span>
              <span style={{ fontFamily:FX.ui, fontSize:13, color:FX.faint, marginTop:2 }}>{h[1]}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop:'auto', display:'flex', alignItems:'center', gap:10,
          color:FX.dim, fontFamily:FX.ui, fontSize:16, paddingTop:16 }}>
          <img src={FXA+'side-settings.png'} alt="" style={{ width:20, height:20, objectFit:'contain' }}/> Settings</div>
      </div>

      {/* main column */}
      <div style={{ flex:1, position:'relative', display:'flex', flexDirection:'column' }}>
        {/* top bar */}
        <div style={{ height:88, display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'0 40px', flexShrink:0 }}>
          <Icon d={ICN.back} size={24} color={FX.dim}/>
          <span style={{ display:'flex', alignItems:'center', gap:12, padding:'9px 16px 9px 9px',
            background:FX.green, borderRadius:999, color:'#fff' }}>
            <span style={{ width:32, height:32, borderRadius:999, background:'#ffffff33',
              display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:15 }}>R</span>
            <span style={{ display:'flex', flexDirection:'column', lineHeight:1.1 }}>
              <span style={{ fontWeight:700, fontSize:15 }}>rollingloud8877</span>
              <span style={{ fontFamily:FX.mono, fontSize:11, opacity:0.85 }}>990039</span></span>
          </span>
        </div>

        {/* messages */}
        <div style={{ flex:1, padding:'10px 60px', overflow:'hidden' }}>
          {/* user bubble */}
          <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:40,
            opacity:userIn, transform:`translateY(${(1-userIn)*-10}px)` }}>
            <div style={{ background:FX.dark, color:'#f4f1ea', borderRadius:'18px 18px 6px 18px',
              padding:'18px 26px', fontFamily:FX.ui, fontSize:23, fontWeight:500 }}>{userMsg}</div>
          </div>
          {/* assistant card */}
          {respText!=='' && (
          <div style={{ position:'relative' }}>
          <img src={FXA+'assistant-orb.png'} alt="" style={{ position:'absolute', left:-30, bottom:-18,
            width:54, height:54, objectFit:'contain' }}/>
          <div style={{ background:FX.card, border:`1px solid ${FX.border}`, borderRadius:20,
            padding:'34px 38px', boxShadow:'0 24px 50px -34px rgba(0,0,0,0.2)', maxWidth:1240 }}>
            <div style={{ fontFamily:FX.ui, fontSize:27, lineHeight:1.5, color:FX.text }}>
              {respText}{caret && <span style={{ color:FX.dim, opacity:0.6 }}>▏</span>}
            </div>
            {exec>0 && (
              <div style={{ marginTop:30, border:`1px solid ${FX.line}`, borderRadius:16,
                padding:'22px 24px', opacity:exec }}>
                <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
                  <span style={{ color:'#e0902a', fontSize:18 }}>✦</span>
                  <span style={{ fontFamily:FX.mono, fontSize:15, letterSpacing:'0.18em', color:FX.dim }}>EXECUTE</span>
                </div>
                <div style={{ display:'flex', gap:16 }}>
                  {[['book','Deep Research'],['eye','Monitor'],['list','List It']].map((b,i)=>{
                    const p = Math.max(0, Math.min(1, (exec-0.2-i*0.18)/0.5));
                    return (
                      <span key={i} style={{ display:'flex', alignItems:'center', gap:10,
                        padding:'13px 22px', border:`1px solid ${FX.border}`, borderRadius:12,
                        fontFamily:FX.ui, fontSize:18, fontWeight:600, color:FX.text, whiteSpace:'nowrap',
                        opacity:p, transform:`translateY(${(1-p)*8}px)` }}>
                        <Icon d={ICN[b[0]]} size={20} color={FX.text}/>{b[1]}</span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          </div>)}
          {/* action row */}
          {actions>0 && (
            <div style={{ display:'flex', gap:22, marginTop:20, paddingLeft:6, opacity:actions }}>
              {[ICN.copy, <path d="M7 10v12M2 13l3-3h8l-1 9H5z"/>, <path d="M17 14V2M22 11l-3 3H11l1-9h7z"/>, <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>].map((d,i)=>(
                <Icon key={i} d={d} size={20} color={FX.faint}/>
              ))}
            </div>
          )}
        </div>

        {/* bottom input */}
        <div style={{ padding:'0 60px 40px', flexShrink:0 }}>
          <InputBar/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { FX, FLogo, Wordmark, HomeScreen, ChatScreen, InputBar, FX_WORDMARK });
