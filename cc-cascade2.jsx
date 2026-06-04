// cc-cascade2.jsx — Device Cascade, refined: ONE phone whose SCREEN transitions
// between channels (push · email · WhatsApp · in-app · …and more), with switching
// headline text + a clean channel-icon rail to the right. Beautiful, premium.

const SP = (window.MT.EZ.spring) ? window.MT.EZ.spring : (x)=>CC_EZ.outCubic(x);

function SBIcons({ color='#fff' }){
  return (
    <div style={{ display:'flex', alignItems:'center', gap:6 }}>
      <svg width="20" height="13" viewBox="0 0 22 14" fill={color}><rect x="0" y="9" width="3" height="5" rx="1"/><rect x="5" y="6" width="3" height="8" rx="1"/><rect x="10" y="3" width="3" height="11" rx="1"/><rect x="15" y="0" width="3" height="14" rx="1" opacity="0.4"/></svg>
      <svg width="16" height="13" viewBox="0 0 18 14" fill="none"><path d="M9 12.5 4.5 8a6.5 6.5 0 0 1 9 0L9 12.5z" fill={color}/><path d="M9 12.5 1 5a11 11 0 0 1 16 0" stroke={color} strokeWidth="1.4" opacity="0.45"/></svg>
      <svg width="24" height="13" viewBox="0 0 26 14" fill="none"><rect x="0.6" y="0.6" width="22" height="12.8" rx="3.2" stroke={color} strokeOpacity="0.5" strokeWidth="1.2"/><rect x="2.4" y="2.4" width="15" height="9.2" rx="1.6" fill={color}/><rect x="24" y="4.5" width="1.6" height="5" rx="0.8" fill={color} opacity="0.5"/></svg>
    </div>
  );
}
const ALERT_BODY = 'Biotech Series B · Europe — new match';

// ── iOS-accurate building blocks ──────────────────────────────────────────────
// On-brand abstract lock-screen wallpaper (original soft-blob gradient, deep teal/
// green with a warm amber accent — the iOS-15 "blob" spirit, not a copy).
function PhoneWall(){
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:'#0a1512' }}>
      <div style={{ position:'absolute', inset:'-20%',
        background:'radial-gradient(38% 32% at 22% 16%, #e7a23e 0%, #e7a23e00 60%), radial-gradient(46% 40% at 74% 30%, #1f6f6b 0%, #1f6f6b00 62%), radial-gradient(60% 48% at 44% 70%, #25506e 0%, #25506e00 64%), radial-gradient(40% 36% at 80% 86%, #7a2730 0%, #7a273000 60%), linear-gradient(160deg,#0c1c1a,#06100e)',
        filter:'blur(20px) saturate(1.1)' }}/>
      <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 90% at 50% 30%, #0000 50%, #04100d 100%)' }}/>
    </div>
  );
}

// iOS status bar — carrier + battery %, matching the reference. compact for in-app.
function IOSStatus({ color='#fff', carrier='FRONDEX', battery=68, dark=false }){
  const fc = color;
  return (
    <div style={{ position:'absolute', top:0, left:0, right:0, height:54, paddingTop:19,
      display:'flex', alignItems:'center', justifyContent:'space-between', zIndex:8 }}>
      <div style={{ display:'flex', alignItems:'center', gap:6, paddingLeft:20 }}>
        {/* signal dots */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill={fc}><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0.5" width="3" height="11.5" rx="1" opacity="0.4"/></svg>
        <span style={{ fontFamily:"-apple-system,'IBM Plex Sans',sans-serif", fontSize:14, fontWeight:600, color:fc, letterSpacing:'0.01em' }}>{carrier}</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:7, paddingRight:20 }}>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 18 13" fill="none"><path d="M9 11.5 5 7a6 6 0 0 1 8 0L9 11.5z" fill={fc}/><path d="M9 11.5 1.5 4.5a12 12 0 0 1 15 0" stroke={fc} strokeWidth="1.6" opacity="0.95"/></svg>
        <span style={{ fontFamily:"-apple-system,'IBM Plex Sans',sans-serif", fontSize:15, fontWeight:600, color:fc }}>{battery}%</span>
        {/* battery */}
        <svg width="27" height="14" viewBox="0 0 27 14" fill="none">
          <rect x="0.7" y="0.7" width="22.5" height="12.6" rx="3.4" stroke={fc} strokeOpacity="0.5" strokeWidth="1.1"/>
          <rect x="2.3" y="2.3" width={Math.max(2,19.3*battery/100)} height="9.4" rx="1.8" fill={battery<=20?'#f5c518':fc}/>
          <rect x="24.6" y="4.6" width="1.7" height="4.8" rx="0.85" fill={fc} opacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}

// iOS notification banner — the dark translucent capsule from the reference.
// icon: a rounded-square app tile (node). badge: optional small app glyph bottom-right.
function IOSNotif({ icon, title, body, time='now', badge, w }){
  const F = "-apple-system,'IBM Plex Sans',sans-serif";
  return (
    <div style={{ width:w||'100%', display:'flex', gap:12, alignItems:'flex-start', padding:'13px 15px',
      borderRadius:24, background:'rgba(28,28,34,0.42)', backdropFilter:'blur(40px) saturate(1.4)',
      WebkitBackdropFilter:'blur(40px) saturate(1.4)', border:'0.5px solid rgba(255,255,255,0.14)',
      boxShadow:'0 14px 34px -14px rgba(0,0,0,0.5)' }}>
      <div style={{ position:'relative', flexShrink:0 }}>
        {icon}
        {badge && <div style={{ position:'absolute', right:-4, bottom:-4, width:22, height:22, borderRadius:'50%',
          background:'#fff', display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 1px 3px rgba(0,0,0,0.4)', overflow:'hidden' }}>{badge}</div>}
      </div>
      <div style={{ flex:1, minWidth:0, paddingTop:1 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', gap:8 }}>
          <span style={{ fontFamily:F, fontSize:17, fontWeight:600, color:'#fff', flex:1, minWidth:0, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{title}</span>
          <span style={{ fontFamily:F, fontSize:14, fontWeight:400, color:'rgba(235,235,245,0.55)', flexShrink:0 }}>{time}</span>
        </div>
        <div style={{ fontFamily:F, fontSize:15.5, fontWeight:400, color:'rgba(245,245,250,0.92)', marginTop:2, lineHeight:1.32 }}>{body}</div>
      </div>
    </div>
  );
}
// the Frondex app tile used as a notification icon
function FrondexTile({ size=44, radius=11 }){
  return (
    <div style={{ width:size, height:size, borderRadius:radius, background:'linear-gradient(155deg,#23a05a,#0a5e34)',
      display:'flex', alignItems:'center', justifyContent:'center',
      boxShadow:'inset 0 1px 1px rgba(255,255,255,0.28), 0 2px 5px rgba(0,0,0,0.3)' }}><CCBell size={size*0.56}/></div>
  );
}

// ── Mobile screens (fill the phone's inner screen) ────────────────────────────
function MScreenLock({ drop }){
  const s=SP(Math.min(1,drop),0.6,2.1), y=(1-s)*-50, op=Math.min(1,drop*1.8);
  const F = "-apple-system,'IBM Plex Sans',sans-serif";
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <PhoneWall/>
      <IOSStatus carrier="FRONDEX" battery={68}/>
      {/* date + time (iOS lock) */}
      <div style={{ position:'absolute', top:96, left:0, right:0, textAlign:'center', color:'#fff', fontFamily:F }}>
        <div style={{ fontSize:22, fontWeight:600, opacity:0.92, letterSpacing:'0.01em' }}>Wednesday, June 3</div>
        <div style={{ fontSize:104, fontWeight:300, letterSpacing:'-0.03em', lineHeight:1.0, marginTop:2,
          textShadow:'0 2px 30px rgba(0,0,0,0.25)' }}>12:06</div>
      </div>
      {/* notification */}
      <div style={{ position:'absolute', left:14, right:14, top:330, transform:`translateY(${y}px)`, opacity:op }}>
        <IOSNotif icon={<FrondexTile size={44}/>} title="Frondex" body={ALERT_BODY} time="now"/>
      </div>
      {/* swipe hint */}
      <div style={{ position:'absolute', bottom:30, left:'50%', transform:'translateX(-50%)', color:'rgba(255,255,255,0.7)', fontFamily:F, fontSize:14 }}>swipe up to open</div>
    </div>
  );
}
function MAppHeader({ FX, dark }){
  return (
    <div style={{ position:'relative', height:54, marginBottom:4 }}>
      <IOSStatus carrier="FRONDEX" battery={68} color={dark?'#fff':FX.text}/>
    </div>
  );
}
function MScreenEmail({ drop }){
  const FX = window.FX; const s=SP(Math.min(1,drop),0.62,2.0), y=(1-s)*-40, op=Math.min(1,drop*1.8);
  const dim=(k)=>(<div key={k} style={{ display:'flex', gap:13, alignItems:'center', padding:'15px 20px', opacity:0.4, borderBottom:`1px solid ${FX.border}` }}><div style={{ width:40, height:40, borderRadius:'50%', background:'#e7e1d4' }}/><div style={{ flex:1 }}><div style={{ height:10, width:'45%', background:'#e1dccf', borderRadius:5, marginBottom:8 }}/><div style={{ height:9, width:'78%', background:'#ece8dd', borderRadius:5 }}/></div></div>);
  return (
    <div style={{ position:'absolute', inset:0, background:'#fff' }}>
      <MAppHeader FX={FX}/>
      <div style={{ display:'flex', alignItems:'center', gap:11, padding:'8px 20px 14px' }}>
        <img src={CC.SA+'app-gmail.png'} alt="" style={{ width:26, height:26 }}/>
        <span style={{ fontFamily:FX.ui, fontSize:24, fontWeight:800, color:FX.text }}>Inbox</span>
      </div>
      <div style={{ transform:`translateY(${y}px)`, opacity:op, display:'flex', gap:13, alignItems:'center', padding:'16px 20px',
        background:'linear-gradient(90deg,#eff8f1,#fff)', borderLeft:`4px solid ${FX.green}`, borderBottom:`1px solid ${FX.border}` }}>
        <div style={{ width:44, height:44, borderRadius:12, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><CCBell size={24}/></div>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}><span style={{ fontFamily:FX.ui, fontSize:17, fontWeight:800, color:FX.text, whiteSpace:'nowrap' }}>Frondex Alerts</span><span style={{ fontFamily:FX.ui, fontSize:13, fontWeight:600, color:FX.green, flexShrink:0 }}>now</span></div>
          <div style={{ fontFamily:FX.ui, fontSize:15, fontWeight:700, color:FX.text, marginTop:2, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>New match · Biotech Series B</div>
          <div style={{ fontFamily:FX.ui, fontSize:14, color:FX.dim, marginTop:1, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>3 catalysts detected overnight — review &amp; act.</div>
        </div>
      </div>
      {[0,1,2,3].map(dim)}
    </div>
  );
}
function MScreenChat({ drop }){
  const FX = window.FX; const s=SP(Math.min(1,drop),0.6,2.1), sc=CC_lerp(0.86,1,s), op=Math.min(1,drop*1.8);
  return (
    <div style={{ position:'absolute', inset:0, background:'#0b141a' }}>
      <MAppHeader FX={FX} dark/>
      <div style={{ display:'flex', alignItems:'center', gap:12, padding:'4px 18px 14px', background:'#202c33' }}>
        <div style={{ width:42, height:42, borderRadius:'50%', background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><CCBell size={22}/></div>
        <div style={{ flex:1 }}><div style={{ fontFamily:FX.ui, fontSize:18, fontWeight:700, color:'#fff' }}>Frondex Alerts</div><div style={{ fontFamily:FX.ui, fontSize:13, color:'#8aa0ac' }}>online</div></div>
        <img src={CC.SA+'app-whatsapp.png'} alt="" style={{ width:26, height:26 }}/>
      </div>
      <div style={{ position:'relative', height:'100%', padding:'22px 16px' }}>
        <div style={{ position:'absolute', inset:0, opacity:0.05, backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'20px 20px' }}/>
        <div style={{ position:'relative', transform:`scale(${sc})`, opacity:op, transformOrigin:'left top', maxWidth:'90%',
          background:'#1f2c33', borderRadius:'4px 14px 14px 14px', padding:'13px 15px', boxShadow:'0 6px 16px -8px rgba(0,0,0,0.5)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:7 }}>
            <div style={{ width:30, height:30, borderRadius:8, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center' }}><CCBell size={16}/></div>
            <span style={{ fontFamily:FX.ui, fontSize:15, fontWeight:700, color:'#7fe0a6', whiteSpace:'nowrap' }}>Frondex · Smart Alert</span>
          </div>
          <div style={{ fontFamily:FX.ui, fontSize:16, color:'#e9edef', lineHeight:1.4 }}><b>New match</b> — Biotech Series B · Europe. 3 catalysts overnight.</div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'flex-end', gap:5, marginTop:5 }}><span style={{ fontFamily:FX.ui, fontSize:12, color:'#8aa0ac' }}>now</span><svg width="16" height="11" viewBox="0 0 18 12" fill="none"><path d="M1 6.5 4 9.5 10 2.5M7 9.5 8.2 10.7 14.5 3.8" stroke="#53bdeb" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
        </div>
      </div>
    </div>
  );
}
function MScreenInApp({ drop }){
  const FX = window.FX; const s=SP(Math.min(1,drop),0.62,2.0), y=(1-s)*-40, op=Math.min(1,drop*1.8);
  const glow=Math.max(0,1-Math.abs(drop-1)*1.4);
  const dim=(k)=>(<div key={k} style={{ display:'flex', gap:12, alignItems:'center', padding:'14px 16px', opacity:0.4, background:'#fff', borderRadius:14, border:`1px solid ${FX.border}`, marginTop:11 }}><div style={{ width:38, height:38, borderRadius:10, background:'#eef1ea' }}/><div style={{ flex:1 }}><div style={{ height:10, width:'56%', background:'#e6e2d8', borderRadius:5, marginBottom:7 }}/><div style={{ height:8, width:'80%', background:'#eee9df', borderRadius:5 }}/></div></div>);
  return (
    <div style={{ position:'absolute', inset:0, background:'#f6f1e7' }}>
      <MAppHeader FX={FX}/>
      <div style={{ display:'flex', alignItems:'center', gap:13, padding:'8px 22px 16px' }}>
        <img src={CC.SA+'app-icon.png'} alt="" style={{ width:42, height:42 }}/>
        <div style={{ flex:1 }}><div style={{ fontFamily:FX.ui, fontSize:22, fontWeight:800, color:FX.text }}>Smart Alerts</div><div style={{ fontFamily:FX.ui, fontSize:14, color:FX.dim }}>AI-powered monitoring</div></div>
      </div>
      <div style={{ padding:'0 16px' }}>
        <div style={{ transform:`translateY(${y}px)`, opacity:op, display:'flex', gap:14, alignItems:'flex-start', padding:'16px 17px',
          background:'#fff', borderRadius:16, border:`1.5px solid ${FX.green}`, boxShadow:`0 0 0 ${4*glow}px ${FX.green}22, 0 12px 26px -14px rgba(30,45,35,0.4)` }}>
          <div style={{ width:46, height:46, borderRadius:12, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><CCBell size={25}/></div>
          <div style={{ flex:1 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}><span style={{ fontFamily:FX.ui, fontSize:18, fontWeight:800, color:FX.text }}>New match</span><span style={{ fontFamily:FX.mono, fontSize:12, fontWeight:600, color:FX.green, background:'#e9f6ef', borderRadius:6, padding:'3px 8px' }}>NOW</span></div>
            <div style={{ fontFamily:FX.ui, fontSize:16, color:FX.text, marginTop:3 }}>Biotech Series B · Europe</div>
          </div>
        </div>
        {dim(0)}{dim(1)}
      </div>
    </div>
  );
}
function MScreenMore({ drop }){
  const FX = window.FX;
  const apps=[CC.SA+'app-gmail.png',CC.SA+'app-whatsapp.png',CC.SA+'app-telegram.png',CC.SA+'app-outlook.png',CC.SA+'app-gcal.png',CC.SA+'app-icon.png'];
  return (
    <div style={{ position:'absolute', inset:0, background:'radial-gradient(120% 90% at 50% 30%, #14241b, #0a120d)' }}>
      <MAppHeader FX={FX} dark/>
      <div style={{ position:'absolute', top:120, left:0, right:0, textAlign:'center', color:'#eef3ef', fontFamily:FX.ui }}>
        <div style={{ fontSize:26, fontWeight:800 }}>Your channels</div>
        <div style={{ fontSize:15, opacity:0.7, marginTop:4 }}>Connected &amp; ready</div>
      </div>
      <div style={{ position:'absolute', top:200, left:36, right:36, display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:20 }}>
        {apps.map((a,i)=>{ const pop=CC_EZ.outBack?CC_EZ.outBack(Math.min(1,(drop*1.6)-i*0.12)):Math.min(1,drop); return (
          <div key={i} style={{ aspectRatio:'1', borderRadius:20, background:'rgba(255,255,255,0.94)', display:'flex', alignItems:'center', justifyContent:'center',
            transform:`scale(${Math.max(0,pop)})`, boxShadow:'0 10px 24px -10px rgba(0,0,0,0.5)' }}>
            <img src={a} alt="" style={{ width:'58%', height:'58%', objectFit:'contain' }}/>
          </div>); })}
        <div style={{ aspectRatio:'1', borderRadius:20, background:'rgba(255,255,255,0.12)', border:'1.5px dashed rgba(255,255,255,0.4)', display:'flex', alignItems:'center', justifyContent:'center',
          transform:`scale(${Math.max(0,CC_EZ.outBack?CC_EZ.outBack(Math.min(1,(drop*1.6)-0.72)):drop)})`, color:'#fff', fontFamily:FX.ui, fontSize:22, fontWeight:700 }}>+5</div>
      </div>
    </div>
  );
}

// ── Phone frame (persistent) with swapping screens ────────────────────────────
function CCPhone({ Cur, Prev, fade, localT, dur }){
  const curTy=(1-fade)*60, curOp=fade, prevTy=-(fade)*60, prevOp=1-fade;
  const drop = Math.min(1, Math.max(0,(localT-0.5)/0.9));
  const W=394, H=812, RAIL=14, BEZEL=8;
  const btn={ position:'absolute', background:'linear-gradient(180deg,#3a3f3c,#1b201d)', borderRadius:3, zIndex:1 };
  return (
    <div style={{ position:'relative', width:W, height:H }}>
      {/* side buttons (behind the rail edge) */}
      <div style={{ ...btn, left:-3, top:150, width:4, height:34 }}/>        {/* silent */}
      <div style={{ ...btn, left:-3, top:208, width:4, height:62 }}/>        {/* vol up */}
      <div style={{ ...btn, left:-3, top:284, width:4, height:62 }}/>        {/* vol down */}
      <div style={{ ...btn, right:-3, top:236, width:4, height:84 }}/>       {/* power */}
      {/* titanium rail */}
      <div style={{ position:'absolute', inset:0, borderRadius:58, padding:RAIL,
        background:'linear-gradient(135deg,#d8dadc 0%,#9aa0a3 14%,#6f7679 30%,#c9cdcf 50%,#74797c 70%,#aeb3b5 86%,#cfd3d5 100%)',
        boxShadow:'0 80px 140px -48px rgba(0,0,0,0.75), 0 10px 30px -10px rgba(0,0,0,0.5)' }}>
        {/* black bezel */}
        <div style={{ position:'relative', width:'100%', height:'100%', borderRadius:46, background:'#000',
          padding:BEZEL, boxShadow:'inset 0 0 2px 1px rgba(0,0,0,0.9)' }}>
          {/* screen */}
          <div style={{ position:'relative', width:'100%', height:'100%', borderRadius:40, overflow:'hidden', background:'#000' }}>
            {Prev && <div style={{ position:'absolute', inset:0, transform:`translateY(${prevTy}px) scale(${CC_lerp(1,0.97,fade)})`, opacity:prevOp }}><Prev drop={1}/></div>}
            <div style={{ position:'absolute', inset:0, transform:`translateY(${curTy}px) scale(${CC_lerp(0.97,1,fade)})`, opacity:curOp }}><Cur drop={drop}/></div>
            {/* dynamic island */}
            <div style={{ position:'absolute', top:13, left:'50%', transform:'translateX(-50%)', width:118, height:33, borderRadius:20, background:'#000', zIndex:20,
              boxShadow:'0 0 0 0.5px rgba(255,255,255,0.04)' }}>
              <div style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', width:9, height:9, borderRadius:'50%',
                background:'radial-gradient(circle at 35% 35%, #1c2a33, #050708)' }}/>
            </div>
            {/* home indicator */}
            <div style={{ position:'absolute', bottom:9, left:'50%', transform:'translateX(-50%)', width:132, height:5, borderRadius:3, background:'rgba(255,255,255,0.6)', zIndex:21 }}/>
            {/* screen glass sheen */}
            <div style={{ position:'absolute', inset:0, pointerEvents:'none', borderRadius:40,
              background:'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 22%)' }}/>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Slideshow ─────────────────────────────────────────────────────────────────
const CC_SLIDES = [
  { id:'phone', head:'On your lock screen', sub:'The instant a match fires — before you even open the app.', name:'Push',     tile:'bell',  Screen:MScreenLock },
  { id:'email', head:'In your inbox',       sub:'A clean digest, ready to review and act on.',                 name:'Email',    tile:CC.SA+'app-gmail.png', Screen:MScreenEmail },
  { id:'chat',  head:'On WhatsApp',         sub:'Or pinged straight to the chat apps you live in.',            name:'WhatsApp', tile:CC.SA+'app-whatsapp.png', Screen:MScreenChat },
  { id:'inapp', head:'Right inside Frondex',sub:'And always waiting in your Smart Alerts feed.',               name:'In-app',   tile:CC.SA+'app-icon.png', Screen:MScreenInApp },
  { id:'more',  head:'…and more',           sub:'Telegram, Outlook, calendar — new channels added all the time.', name:'More',   tile:'plus',  Screen:MScreenMore },
];
const CC_SLIDE_DUR = 3.7, CC_TR = 0.75;

function CCIconRail({ cur, localT }){
  const FX = window.FX;
  const tileInner = (t)=> t==='bell' ? <CCBell size={30} color="#fff"/> : t==='plus'
    ? <span style={{ fontFamily:FX.ui, fontSize:30, fontWeight:700, color:FX.green }}>+</span>
    : <img src={t} alt="" style={{ width:'60%', height:'60%', objectFit:'contain' }}/>;
  return (
    <div style={{ display:'flex', gap:16, marginBottom:40 }}>
      {CC_SLIDES.map((s,i)=>{
        const on = i===cur;
        const pop = on ? CC_EZ.outBack(Math.min(1,localT/0.6)) : 1;
        return (
          <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:9 }}>
            <div style={{ width:64, height:64, borderRadius:18,
              background: s.tile==='bell' ? 'linear-gradient(150deg,#1f8f4d,#0b5f33)' : '#fff',
              border: on?`2px solid ${FX.green}`:`1px solid ${FX.border}`,
              display:'flex', alignItems:'center', justifyContent:'center',
              transform:`scale(${on?CC_lerp(1,1.12,pop):0.92})`, opacity:on?1:0.42,
              boxShadow: on?`0 12px 28px -10px ${FX.green}88`:'0 6px 16px -10px rgba(0,0,0,0.3)' }}>
              {tileInner(s.tile)}
            </div>
            <span style={{ width:on?28:6, height:6, borderRadius:999, background:on?FX.green:FX.faint, opacity:on?1:0.5 }}/>
          </div>
        );
      })}
    </div>
  );
}

function CCTextBlock({ slide, vis, localT }){
  const FX = window.FX;
  const p = CC_EZ.outCubic(CC_seg(localT,0.12,0.8));
  return (
    <div style={{ position:'absolute', left:0, right:0, opacity:vis }}>
      <div style={{ overflow:'hidden' }}>
        <div style={{ fontFamily:FX.ui, fontSize:82, fontWeight:800, color:FX.text, letterSpacing:'-0.03em', lineHeight:1.04,
          transform:`translateY(${(1-p)*86}px)`, textWrap:'balance' }}>{slide.head}</div>
      </div>
      <div style={{ fontFamily:FX.ui, fontSize:28, fontWeight:500, color:FX.dim, marginTop:22, lineHeight:1.42, maxWidth:560,
        opacity:CC_EZ.outCubic(CC_seg(localT,0.32,1.0)), transform:`translateY(${(1-CC_EZ.outCubic(CC_seg(localT,0.32,1.0)))*14}px)` }}>{slide.sub}</div>
    </div>
  );
}

function CCCascadeShow(){
  const live = useClock() || 0; const FX = window.FX;
  const t = (typeof window.__ccT==='number' ? window.__ccT : live);
  const N = CC_SLIDES.length;
  const dur = CC_SLIDE_DUR || 3.7, tr = CC_TR || 0.75;
  const idx = Math.max(0, Math.floor(t/dur)), localT = t-idx*dur;
  const cur = idx%N, prev = (idx-1+N)%N;
  const fade = localT<tr ? CC_EZ.inOutCubic(localT/tr) : 1;
  const sCur = CC_SLIDES[cur] || CC_SLIDES[0], sPrev = CC_SLIDES[prev] || CC_SLIDES[0];
  const Cur = sCur.Screen, Prev = localT<tr ? sPrev.Screen : null;
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden',
      background:'radial-gradient(120% 100% at 28% 28%, #f8f3e9 0%, #efe7d6 60%, #e6ddca 100%)' }}>
      <window.MT.NodeMesh t={t} cols={14} rows={8} color={FX.text} opacity={0.035} drift={6} scan={false}/>
      <div style={{ position:'absolute', left:150, top:88, fontFamily:FX.mono, fontSize:18, fontWeight:600, letterSpacing:'0.32em', textTransform:'uppercase', color:FX.green }}>Delivered wherever you are</div>

      {/* phone (persistent, left) */}
      <div style={{ position:'absolute', left:300, top:'50%', transform:'translate(-50%,-50%)' }}>
        <window.MT.Levitate t={t} amp={7} speed={0.4}>
          <CCPhone Cur={Cur} Prev={Prev} fade={fade} localT={localT} dur={CC_SLIDE_DUR}/>
        </window.MT.Levitate>
      </div>

      {/* right: icon rail + switching text */}
      <div style={{ position:'absolute', left:720, right:120, top:'50%', transform:'translateY(-50%)' }}>
        <CCIconRail cur={cur} localT={localT}/>
        <div style={{ position:'relative', height:300 }}>
          {localT<tr && <CCTextBlock slide={sPrev} vis={1-fade} localT={dur}/>}
          <CCTextBlock slide={sCur} vis={fade} localT={localT}/>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CCCascadeShow });
