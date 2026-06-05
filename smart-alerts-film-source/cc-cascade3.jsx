// cc-cascade3.jsx — Channels scene v2 (from channels.mp4, the 0:09–0:11 collage + per-channel phone).
// Flow:  A) channel COLLAGE preview (scrolling icon+label marquee + centered headline)
//        B) PHONE-PER-CHANNEL — one phone, the whole screen swaps per channel, synced to
//           kinetic bold-word description on the right
//        C) full-bleed green cadence PUNCH (Real-time/Hourly/Daily/Weekly)
// On-brand Frondex (cream/green/spectrum).

const C3 = window.MT, FX3 = window.FX, A3 = 'assets/frondex/';
const c3Clock = ()=>{ const [t,setT]=React.useState(0); React.useEffect(()=>{ let r,s=performance.now();
  const l=n=>{ setT((n-s)/1000); r=requestAnimationFrame(l); }; r=requestAnimationFrame(l); return ()=>cancelAnimationFrame(r); },[]); return t; };
const SP3 = (x)=> (C3.EZ.spring? C3.EZ.spring(Math.min(1,Math.max(0,x)),0.6,2.0) : C3.EZ.outCubic(Math.min(1,Math.max(0,x))));
const seg3=C3.seg, lerp3=C3.lerp, EZ3=C3.EZ;

function Bell3({ size=26, color='#fff' }){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"
    strokeLinecap="round" strokeLinejoin="round"><path d="M6 9a6 6 0 0 1 12 0c0 5 2.2 6.5 2.2 6.5H3.8S6 14 6 9z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>;
}

// ── PHASE A — channel collage (scrolling icon+label marquee) ──────────────────
const C3_CHIPS = [
  { logo:A3+'app-whatsapp.png', label:'whatsapp' }, { logo:A3+'app-telegram.png', label:'telegram' },
  { logo:A3+'app-gmail.png', label:'email' }, { logo:A3+'app-icon.png', label:'in-app' },
  { logo:A3+'app-outlook.png', label:'outlook' }, { logo:A3+'app-gcal.png', label:'calendar' },
];
function Chip3({ logo, label }){
  return (
    <div style={{ display:'flex', alignItems:'center', gap:16, marginRight:64, flexShrink:0 }}>
      <img src={logo} alt="" draggable="false" style={{ width:64, height:64, objectFit:'contain' }}/>
      <span style={{ fontFamily:FX3.ui, fontSize:42, fontWeight:600, color:'rgba(20,30,25,0.32)', whiteSpace:'nowrap' }}>{label}</span>
    </div>
  );
}
function CollageRow({ t, y, dir, speed, phase }){
  const items = [...C3_CHIPS, ...C3_CHIPS, ...C3_CHIPS];
  const base = ((t*speed*dir) % 33) ; // percent-ish drift; wraps via large duplicate strip
  return (
    <div style={{ position:'absolute', left:0, right:0, top:y, display:'flex', alignItems:'center',
      transform:`translateX(${dir>0 ? -base : base - 33}%)`, willChange:'transform' }}>
      {items.map((c,i)=><Chip3 key={i} {...c}/>) }
    </div>
  );
}
function CollagePreview({ t, vis }){
  return (
    <div style={{ position:'absolute', inset:0, opacity:vis, overflow:'hidden' }}>
      <CollageRow t={t} y={210} dir={1} speed={2.4}/>
      <CollageRow t={t} y={430} dir={-1} speed={2.0}/>
      <CollageRow t={t} y={760} dir={1} speed={2.6}/>
      {/* centered headline band over the marquee */}
      <div style={{ position:'absolute', left:0, right:0, top:540, textAlign:'center' }}>
        <div style={{ display:'inline-block', background:'rgba(248,243,233,0.86)', backdropFilter:'blur(3px)', padding:'10px 40px' }}>
          <span style={{ fontFamily:FX3.ui, fontSize:64, fontWeight:500, color:FX3.dim }}>Alerts across </span>
          <span style={{ fontFamily:FX3.ui, fontSize:64, fontWeight:800, color:FX3.text }}>every channel</span>
        </div>
      </div>
    </div>
  );
}

// ── PHASE B — phone, one channel per screen ───────────────────────────────────
const C3_CHANNELS = [
  { key:'whatsapp', name:'WhatsApp', accent:'#25d366', logo:A3+'app-whatsapp.png', pre:'Delivered to',    em:'WhatsApp', body:'Biotech Series B · Europe — new match' },
  { key:'telegram', name:'Telegram', accent:'#2aabee', logo:A3+'app-telegram.png', pre:'Pinged on',        em:'Telegram', body:'JPMorgan adopts AI copilots overnight' },
  { key:'email',    name:'Email',    accent:'#ea4335', logo:A3+'app-gmail.png',     pre:'Straight to your', em:'Inbox',    body:'3 catalysts detected — review & act' },
  { key:'inapp',    name:'In-app',   accent:'#0c6b39', logo:A3+'app-icon.png',      pre:'Live in the',      em:'app',      body:'BlackRock emphasizes AI strategy' },
];
const C3_PER = 1.2;   // seconds per channel

function ChannelScreen({ c, p }){
  // themed full-screen notification per channel; p = drop progress
  const drop = SP3(p);
  const y=(1-drop)*-60, op=Math.min(1,p*1.8);
  if (c.key==='whatsapp' || c.key==='telegram'){
    const head = c.key==='whatsapp' ? '#1f8f4d' : '#2aabee';
    return (
      <div style={{ position:'absolute', inset:0, background:'#0b141a' }}>
        <div style={{ display:'flex', alignItems:'center', gap:11, padding:'52px 18px 14px', background:head }}>
          <div style={{ width:40, height:40, borderRadius:'50%', background:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <img src={c.logo} alt="" style={{ width:28, height:28 }}/></div>
          <div style={{ flex:1 }}><div style={{ fontFamily:FX3.ui, fontSize:18, fontWeight:700, color:'#fff' }}>Frondex Alerts</div>
            <div style={{ fontFamily:FX3.ui, fontSize:13, color:'rgba(255,255,255,0.8)' }}>online</div></div>
        </div>
        <div style={{ position:'relative', padding:'24px 16px', height:'100%' }}>
          <div style={{ position:'absolute', inset:0, opacity:0.05, backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'20px 20px' }}/>
          <div style={{ position:'relative', transform:`translateY(${y}px)`, opacity:op, maxWidth:'88%',
            background:'#1f2c33', borderRadius:'4px 16px 16px 16px', padding:'14px 16px', boxShadow:'0 6px 16px -8px rgba(0,0,0,0.5)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:7 }}>
              <div style={{ width:30, height:30, borderRadius:8, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center' }}><Bell3 size={16}/></div>
              <span style={{ fontFamily:FX3.ui, fontSize:15, fontWeight:700, color:'#7fe0a6' }}>Frondex · Smart Alert</span></div>
            <div style={{ fontFamily:FX3.ui, fontSize:16, color:'#e9edef', lineHeight:1.4 }}>{c.body}</div>
          </div>
        </div>
      </div>
    );
  }
  if (c.key==='email'){
    return (
      <div style={{ position:'absolute', inset:0, background:'#fff' }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'52px 20px 14px' }}>
          <img src={c.logo} alt="" style={{ width:26, height:26 }}/><span style={{ fontFamily:FX3.ui, fontSize:22, fontWeight:800, color:FX3.text }}>Inbox</span></div>
        <div style={{ transform:`translateY(${y}px)`, opacity:op, display:'flex', gap:13, padding:'16px 18px',
          background:'linear-gradient(90deg,#eff8f1,#fff)', borderLeft:`4px solid ${FX3.green}`, borderBottom:'1px solid #eee' }}>
          <div style={{ width:42, height:42, borderRadius:11, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><Bell3 size={22}/></div>
          <div style={{ flex:1, minWidth:0 }}><div style={{ fontFamily:FX3.ui, fontSize:16, fontWeight:800, color:FX3.text }}>Frondex Alerts</div>
            <div style={{ fontFamily:FX3.ui, fontSize:14, color:FX3.dim, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>{c.body}</div></div>
        </div>
        {[0,1,2].map(k=><div key={k} style={{ display:'flex', gap:12, padding:'15px 18px', opacity:0.4, borderBottom:'1px solid #f0f0f0' }}>
          <div style={{ width:38, height:38, borderRadius:'50%', background:'#e7e1d4' }}/><div style={{ flex:1 }}>
          <div style={{ height:10, width:'45%', background:'#e1dccf', borderRadius:5, marginBottom:8 }}/><div style={{ height:9, width:'78%', background:'#ece8dd', borderRadius:5 }}/></div></div>)}
      </div>
    );
  }
  // in-app
  return (
    <div style={{ position:'absolute', inset:0, background:'#f6f1e7' }}>
      <div style={{ display:'flex', alignItems:'center', gap:12, padding:'52px 20px 16px' }}>
        <img src={c.logo} alt="" style={{ width:40, height:40 }}/><div><div style={{ fontFamily:FX3.ui, fontSize:21, fontWeight:800, color:FX3.text }}>Smart Alerts</div>
        <div style={{ fontFamily:FX3.ui, fontSize:13, color:FX3.dim }}>AI-powered monitoring</div></div></div>
      <div style={{ transform:`translateY(${y}px)`, opacity:op, margin:'0 16px', display:'flex', gap:13, alignItems:'flex-start', padding:'16px',
        background:'#fff', borderRadius:16, border:`1.5px solid ${FX3.green}`, boxShadow:`0 12px 26px -14px rgba(30,45,35,0.4)` }}>
        <div style={{ width:44, height:44, borderRadius:11, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}><Bell3 size={23}/></div>
        <div style={{ flex:1 }}><div style={{ fontFamily:FX3.ui, fontSize:17, fontWeight:800, color:FX3.text }}>New match</div>
          <div style={{ fontFamily:FX3.ui, fontSize:15, color:FX3.dim, marginTop:2 }}>{c.body}</div></div>
      </div>
    </div>
  );
}

function Phone3({ phaseT }){
  const idx = Math.min(C3_CHANNELS.length-1, Math.floor(phaseT/C3_PER));
  const local = phaseT - idx*C3_PER;
  const c = C3_CHANNELS[idx], prev = C3_CHANNELS[Math.max(0,idx-1)];
  const TR=0.45, fade = local<TR ? EZ3.inOutCubic(local/TR) : 1;
  const drop = Math.min(1, Math.max(0,(local-0.35)/0.7));
  return (
    <div style={{ position:'relative', width:380, height:784 }}>
      <div style={{ position:'absolute', inset:0, borderRadius:56, padding:13,
        background:'linear-gradient(135deg,#d8dadc,#9aa0a3 14%,#6f7679 30%,#c9cdcf 50%,#74797c 70%,#aeb3b5 86%,#cfd3d5)',
        boxShadow:'0 70px 120px -44px rgba(0,0,0,0.6)' }}>
        <div style={{ position:'relative', width:'100%', height:'100%', borderRadius:44, background:'#000', padding:7 }}>
          <div style={{ position:'relative', width:'100%', height:'100%', borderRadius:38, overflow:'hidden', background:'#000' }}>
            {idx>0 && local<TR && <div style={{ position:'absolute', inset:0, opacity:1-fade }}><ChannelScreen c={prev} p={1}/></div>}
            <div style={{ position:'absolute', inset:0, opacity:fade, transform:`translateY(${(1-fade)*40}px)` }}><ChannelScreen c={c} p={drop}/></div>
            <div style={{ position:'absolute', top:13, left:'50%', transform:'translateX(-50%)', width:112, height:31, borderRadius:18, background:'#000', zIndex:20 }}/>
            <div style={{ position:'absolute', bottom:10, left:'50%', transform:'translateX(-50%)', width:130, height:5, borderRadius:3, background:'rgba(255,255,255,0.5)', zIndex:21 }}/>
          </div>
        </div>
      </div>
    </div>
  );
}

function Kinetic3({ phaseT }){
  const idx = Math.floor(phaseT/C3_PER);
  if (idx >= C3_CHANNELS.length) return null;
  const local = phaseT - idx*C3_PER;
  const L = C3_CHANNELS[idx];
  const p = EZ3.outCubic(Math.min(1, local/0.45));
  const out = idx<C3_CHANNELS.length-1 ? seg3(local,C3_PER-0.25,C3_PER) : 0;
  const vis = Math.min(p, 1-out);
  return (
    <div>
      <div style={{ fontFamily:FX3.ui, fontSize:34, fontWeight:600, color:FX3.dim, marginBottom:8, opacity:vis, transform:`translateY(${(1-vis)*14}px)` }}>{L.pre}</div>
      <div style={{ fontFamily:FX3.ui, fontSize:118, fontWeight:800, letterSpacing:'-0.03em', lineHeight:1.0, color:L.accent, opacity:vis, transform:`translateY(${(1-vis)*40}px)` }}>{L.em}.</div>
    </div>
  );
}

// ── PHASE C — cadence reveal (full-screen, options appear ONE BY ONE) ─────────
// Inspired by catalog IconField (staggered pop around a headline). Each cadence
// rises in with a spring + a live frequency-dot meter (faster cadence = more dots).
const C3_CADENCE = [
  { label:'Real-time',     dots:6, rate:3.4 },
  { label:'Hourly',        dots:4, rate:2.4 },
  { label:'Every 6 hours', dots:3, rate:1.7 },
  { label:'Daily',         dots:2, rate:1.1, hi:true },
  { label:'Weekly',        dots:1, rate:0.6 },
];
function FreqDots({ n, rate, t, on }){
  return (
    <div style={{ display:'flex', gap:9, alignItems:'center' }}>
      {Array.from({length:n}).map((_,k)=>{
        const pulse = 0.45 + 0.55*Math.sin(t*rate - k*0.5);
        return <span key={k} style={{ width:11, height:11, borderRadius:999,
          background: on?FX3.green:FX3.faint, opacity: on? (0.35+pulse*0.65) : 0.4 }}/>;
      })}
    </div>
  );
}
function CadenceReveal({ cadT, t }){
  const headP = EZ3.outCubic(seg3(cadT,0.1,0.7));
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center' }}>
      {/* headline */}
      <div style={{ textAlign:'center', marginBottom:54, opacity:headP, transform:`translateY(${(1-headP)*24}px)` }}>
        <div style={{ fontFamily:FX3.ui, fontSize:40, fontWeight:600, color:FX3.dim, marginBottom:6 }}>On your</div>
        <div style={{ fontFamily:FX3.ui, fontSize:128, fontWeight:800, letterSpacing:'-0.03em', color:FX3.green, lineHeight:1.0 }}>schedule.</div>
      </div>
      {/* options — appear one by one */}
      <div style={{ display:'flex', flexDirection:'column', gap:18, width:880 }}>
        {C3_CADENCE.map((c,i)=>{
          const at = 0.85 + i*0.42;
          const p = SP3((cadT-at)/0.6);
          if (p<=0.001) return null;
          const op = Math.min(1,p*1.6);
          return (
            <div key={i} style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
              padding:'20px 34px', borderRadius:999,
              background: c.hi?FX3.green:'#fff', border:`1.5px solid ${c.hi?FX3.green:'rgba(20,30,25,0.10)'}`,
              boxShadow: c.hi?`0 18px 40px -14px ${FX3.green}aa`:'0 10px 26px -16px rgba(20,40,25,0.35)',
              opacity:op, transform:`translateX(${(1-p)*-60}px) scale(${lerp3(0.94,1,Math.min(1,p))})` }}>
              <span style={{ fontFamily:FX3.ui, fontSize:42, fontWeight:700, color: c.hi?'#fff':FX3.text, whiteSpace:'nowrap' }}>{c.label}</span>
              <FreqDots n={c.dots} rate={c.rate} t={t} on={c.hi}/>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── timeline ──────────────────────────────────────────────────────────────────
const A_END=3.2, B_END=A_END + C3_CHANNELS.length*C3_PER, C_END=B_END+3.6, LOOP=C_END+0.5;
function ChannelsScene3({ time }){
  const t = (typeof time==='number') ? time : c3Clock(); const lt = t % LOOP;
  const inA = lt < A_END, inB = lt>=A_END && lt<B_END, inC = lt>=B_END;
  const aVis = (EZ3.outCubic(seg3(lt,0.1,0.6))) * (1-EZ3.inCubic(seg3(lt,A_END-0.5,A_END)));
  const phaseT = lt - A_END;
  const cadT = lt - B_END;
  const flash = seg3(lt,B_END-0.05,B_END+0.12) * (1-seg3(lt,B_END+0.12,B_END+0.5));
  const stepIdx = inA?-1 : inC?4 : Math.floor(phaseT/C3_PER);
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <C3.PaperGrain opacity={0.05} halftone={false} blend="multiply" color="#3a3128"/>
      <div style={{ position:'absolute', left:150, top:80, fontFamily:FX3.mono, fontSize:18, fontWeight:600, letterSpacing:'0.32em', textTransform:'uppercase', color:FX3.green }}>Delivered wherever you are</div>

      {/* A: collage */}
      {lt < A_END+0.05 && <CollagePreview t={t} vis={aVis}/>}

      {/* B: phone-per-channel + kinetic */}
      {inB && <>
        <div style={{ position:'absolute', left:310, top:'52%', transform:'translate(-50%,-50%)' }}>
          <C3.Levitate t={t} amp={7} speed={0.4}><Phone3 phaseT={phaseT}/></C3.Levitate>
        </div>
        <div style={{ position:'absolute', left:720, right:120, top:'50%', transform:'translateY(-50%)', height:300 }}>
          <Kinetic3 phaseT={phaseT}/>
        </div>
      </>}

      {/* C: cadence reveal (full-screen, no phone) */}
      {inC && <CadenceReveal cadT={cadT} t={t}/>}

      <div style={{ position:'absolute', inset:0, background:FX3.green, opacity:flash*0.85, pointerEvents:'none' }}/>

      {/* progress dots */}
      <div style={{ position:'absolute', left:720, bottom:90, display:'flex', gap:10 }}>
        {[0,1,2,3,4].map(i=>{ const on=stepIdx===i; return <span key={i} style={{ height:7, width:on?30:7, borderRadius:999, background:on?FX3.green:FX3.faint, opacity:on?1:0.5 }}/>; })}
      </div>
    </div>
  );
}

function C3App(){
  const [s,setS]=React.useState(1);
  React.useEffect(()=>{ const f=()=>{ const w=window.innerWidth||1920,h=window.innerHeight||1080; setS(Math.min(w/1920,h/1080)||1); };
    f(); requestAnimationFrame(f); addEventListener('resize',f); return ()=>removeEventListener('resize',f); },[]);
  return <div style={{ position:'fixed', inset:0, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
    <div style={{ width:1920, height:1080, position:'relative', transform:`scale(${s})`, flexShrink:0,
      background:'radial-gradient(120% 100% at 30% 30%, #f8f3e9, #ece4d3)' }}><ChannelsScene3/></div></div>;
}
Object.assign(window, { ChannelsScene3 });
if (window.__MOUNT_CC) ReactDOM.createRoot(document.getElementById('root')).render(<C3App/>);
