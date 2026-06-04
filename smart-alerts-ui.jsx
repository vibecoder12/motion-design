// smart-alerts-ui.jsx — reconstructed "Smart Alerts" dropdown panel (presentational).
// Faithful to the product screenshot; driven by a local time `t` for staggered
// reveal. Wrap it in MT.AIRipple for the shiny brand-spectrum edge.

const SAU_EZ = window.MT.EZ, SAU_seg = window.MT.seg;
const SAU_A = 'assets/frondex/';

function SAUIco({ d, size=18, color='#6f6a61', sw=1.9, fill='none' }){
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>{d}</svg>;
}
const SAU_ICN = {
  flash: <path d="M13 2 4 14h7l-1 8 9-12h-7z"/>,
  search:<><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
  news:  <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9h6M7 13h10M7 17h10"/></>,
  dollar:<><path d="M12 1.5v21"/><path d="M17 5.5H9.6a3.4 3.4 0 0 0 0 6.8h4.8a3.4 3.4 0 0 1 0 6.8H6.5"/></>,
  cal:   <><rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/></>,
  trash: <><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3.2 2"/></>,
  eye:   <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></>,
};

const SAU_TABS = [
  { label:'All',          count:'2015', active:true },
  { label:'News',         count:'161',  icon:SAU_ICN.news },
  { label:'Transactions', count:'16',   icon:SAU_ICN.dollar },
  { label:'Events',                     icon:SAU_ICN.cal },
];
const SAU_FEED = [
  { exploratory:true, title:'BlackRock Emphasizes AI as Core to Investment Strategy' },
  { title:'BlackRock and JPMorgan Focus on Internal AI Copilot Development' },
  { title:'JPMorgan Chase Adopts AI Copilots for Enhanced Software Development' },
];

function SmartAlertsPanel({ t=99, createP=0 }){
  const FX = window.FX;
  const rev = (start, dur=0.5)=> SAU_EZ.outCubic(SAU_seg(t, start, start+dur));
  const W = 600;

  const tabRow = (tab, i)=>{
    const p = rev(0.16 + i*0.07, 0.4);
    const base = { display:'flex', alignItems:'center', gap:8, padding:'11px 17px',
      borderRadius:999, fontFamily:FX.ui, fontSize:16, fontWeight:600, whiteSpace:'nowrap',
      opacity:p, transform:`translateY(${(1-p)*10}px)` };
    if (tab.active) return (
      <span key={i} style={{ ...base, background:'#1d1c19', color:'#fff' }}>
        {tab.label}
        <span style={{ background:'rgba(255,255,255,0.16)', color:'#fff', fontFamily:FX.mono,
          fontSize:12, fontWeight:600, padding:'2px 8px', borderRadius:999 }}>{tab.count}</span>
      </span>
    );
    return (
      <span key={i} style={{ ...base, border:`1px solid ${FX.border}`, color:FX.dim, background:'#fdfbf6' }}>
        {tab.icon && <SAUIco d={tab.icon} size={16} color={FX.dim}/>}
        {tab.label}
        {tab.count && <span style={{ color:FX.faint, fontWeight:600 }}>{tab.count}</span>}
      </span>
    );
  };

  const card = (item, i)=>{
    const p = rev(0.58 + i*0.15, 0.55);
    return (
      <div key={i} style={{ display:'flex', gap:16, alignItems:'flex-start',
        background:'#fff', border:`1px solid ${FX.border}`, borderRadius:18, padding:'18px 20px',
        boxShadow:'0 10px 26px -18px rgba(40,50,40,0.35)',
        opacity:p, transform:`translateY(${(1-p)*16}px) scale(${0.985+p*0.015})` }}>
        <img src={SAU_A+'sa-news-3d.png'} alt="" draggable="false"
          style={{ width:46, height:46, objectFit:'contain', flexShrink:0, marginTop:1 }}/>
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontFamily:FX.ui, fontSize:18, fontWeight:600, color:FX.text, lineHeight:1.32 }}>
            {item.exploratory && (
              <span style={{ display:'inline-flex', alignItems:'center', gap:6, marginRight:4,
                color:'#c6822a', fontWeight:600 }}>
                <SAUIco d={SAU_ICN.clock} size={17} color="#c6822a"/>Exploratory&nbsp;·</span>
            )}
            {item.title}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:12, marginTop:13 }}>
            <span style={{ width:7, height:7, borderRadius:999, background:FX.faint }}/>
            <span style={{ fontFamily:FX.mono, fontSize:12, fontWeight:600, letterSpacing:'0.12em',
              color:FX.dim, background:'#f1ede4', padding:'4px 10px', borderRadius:7 }}>NEWS</span>
            <span style={{ fontFamily:FX.ui, fontSize:15, color:FX.faint }}>0m</span>
          </div>
        </div>
      </div>
    );
  };

  const headP = rev(0.0, 0.45);
  const actP  = rev(0.46, 0.45);
  const myP   = rev(1.05, 0.5);

  return (
    <div style={{ width:W, background:'#f6f1e7', fontFamily:FX.ui,
      display:'flex', flexDirection:'column' }}>
      {/* HEADER */}
      <div style={{ position:'relative', padding:'24px 26px 22px',
        background:'radial-gradient(130% 120% at 100% 0%, #f7e7d4 0%, #f6f0e6 58%)',
        opacity:headP }}>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <img src={SAU_A+'sa-bell-3d.png'} alt="" draggable="false"
            style={{ width:50, height:50, objectFit:'contain',
              filter:'drop-shadow(0 6px 10px rgba(20,80,40,0.28))' }}/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:25, fontWeight:700, color:FX.text, letterSpacing:'-0.01em' }}>Smart Alerts</div>
            <div style={{ fontSize:15, color:FX.dim, marginTop:2 }}>AI-powered monitoring</div>
          </div>
          <span style={{ width:46, height:46, borderRadius:999, border:`1px solid ${FX.border}`,
            background:'#fdfbf6', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <SAUIco d={SAU_ICN.flash} size={20} color={FX.dim}/></span>
          <span style={{ display:'flex', alignItems:'center', gap:9, padding:'12px 20px',
            borderRadius:999, border:`1px solid ${FX.border}`, background:'#fdfbf6', color:FX.text,
            fontSize:16, fontWeight:600 }}>
            <SAUIco d={SAU_ICN.search} size={18} color={FX.dim}/>Discover</span>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display:'flex', gap:11, padding:'4px 26px 22px', flexWrap:'nowrap' }}>
        {SAU_TABS.map(tabRow)}
      </div>

      {/* ACTIVITY */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'0 26px 14px', opacity:actP }}>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <span style={{ fontSize:14, fontWeight:700, letterSpacing:'0.14em', color:FX.text }}>ACTIVITY</span>
          <span style={{ fontFamily:FX.ui, fontSize:14, fontWeight:600, color:'#c6822a',
            background:'#f8e8cf', padding:'3px 11px', borderRadius:999 }}>177 new</span>
        </div>
        <span style={{ display:'flex', alignItems:'center', gap:7, color:FX.faint, fontSize:15, whiteSpace:'nowrap' }}>
          <SAUIco d={SAU_ICN.trash} size={16} color={FX.faint}/>Clear all</span>
      </div>

      {/* FEED */}
      <div style={{ display:'flex', flexDirection:'column', gap:14, padding:'0 22px 6px' }}>
        {SAU_FEED.map(card)}
      </div>

      {/* MY ALERTS */}
      <div style={{ padding:'22px 26px 26px', opacity:myP,
        transform:`translateY(${(1-myP)*12}px)` }}>
        <div style={{ fontSize:14, fontWeight:700, letterSpacing:'0.14em', color:FX.text, marginBottom:18 }}>MY ALERTS</div>
        <div style={{ display:'flex', gap:26, alignItems:'flex-start' }}>
          <div style={{ width:66, height:66, borderRadius:16, border:`2px dashed #d8c6a3`,
            display:'flex', alignItems:'center', justifyContent:'center', background:'#faf6ec', flexShrink:0 }}>
            <SAUIco d={<path d="M12 5v14M5 12h14"/>} size={26} color="#cf8f3c" sw={2.2}/>
          </div>
          {createP>0.001 && (()=>{ const cp=SAU_EZ.outBack ? SAU_EZ.outBack(Math.min(1,createP)) : SAU_EZ.outCubic(Math.min(1,createP));
            const ringHi = createP<1 ? (1-createP) : 0;
            return (
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', width:96,
              opacity:Math.min(1,createP*1.4), transform:`scale(${0.6+cp*0.4})`, transformOrigin:'top center' }}>
              <div style={{ position:'relative', width:66, height:66 }}>
                <span style={{ position:'absolute', inset:-6, borderRadius:999,
                  border:`2px solid ${window.FX.green}`, opacity:ringHi*0.8, transform:`scale(${1+ringHi*0.4})` }}/>
                <div style={{ width:66, height:66, borderRadius:999,
                  background:'linear-gradient(150deg,#1f8f4d,#0c6b39)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily:window.FX.ui, fontWeight:700, fontSize:18, color:'#fff',
                  boxShadow:`0 10px 24px -10px ${window.FX.green}cc` }}>BS</div>
              </div>
              <div style={{ fontSize:13, color:window.FX.dim, marginTop:9, textAlign:'center', lineHeight:1.3 }}>Biotech Series B…</div>
              <div style={{ display:'flex', alignItems:'center', gap:5, marginTop:6, color:window.FX.faint, fontSize:12 }}>
                <SAUIco d={SAU_ICN.eye} size={14} color={window.FX.faint}/>0</div>
            </div>
          ); })()}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { SmartAlertsPanel });

// ── Create Alert modal (reconstructed) ────────────────────────────────────────
const SAU_MICN = {
  coins: <><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></>,
  cal:   <><rect x="3" y="4.5" width="18" height="17" rx="2.5"/><path d="M16 2.5v4M8 2.5v4M3 10h18"/></>,
  bank:  <><path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 18h18M12 3 3 8h18z"/></>,
  spark: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/></>,
  tag:   <><path d="M20.6 13.4 13 21l-8-8V5h8z"/><circle cx="8.5" cy="8.5" r="1.4"/></>,
  hash:  <><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></>,
  chev:  <path d="m6 9 6 6 6-6"/>,
  x:     <path d="M6 6l12 12M18 6 6 18"/>,
  bell:  <><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 14 6 9z"/><path d="M10 19a2 2 0 0 0 4 0"/></>,
  mail:  <><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3 7 9 6 9-6"/></>,
  phone: <path d="M5 4h4l2 5-3 2a13 13 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>,
  plane: <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>,
  chat:  <path d="M21 11.5a8.4 8.4 0 0 1-12 7.6L3 21l1.9-6A8.4 8.4 0 1 1 21 11.5z"/>,
  check: <path d="m20 6-11 11-5-5"/>,
};
const SAU_TYPES = [
  { key:'news',  label:'News',          sub:'Industry news & trends',        img:true },
  { key:'tx',    label:'Transactions',  sub:'Deals & funding rounds',        icon:SAU_MICN.coins },
  { key:'events',label:'Events',        sub:'People & conferences',          icon:SAU_MICN.cal },
  { key:'gov',   label:'Gov Contracts', sub:'Federal opportunities via SAM.gov', icon:SAU_MICN.bank },
];
const SAU_DELIVER = [
  { label:'In-App',   icon:SAU_MICN.bell,  active:true },
  { label:'Email',    icon:SAU_MICN.mail },
  { label:'SMS',      icon:SAU_MICN.phone },
  { label:'Telegram', icon:SAU_MICN.plane },
  { label:'WhatsApp', icon:SAU_MICN.chat },
];
const SAU_AMBER = '#b85c1e', SAU_AMBER_BG = '#fbf2e7', SAU_AMBER_BD = '#e3b98c';

// field placeholder vs typed value
function SAUField({ label, value, placeholder, caret, multiline }){
  const FX = window.FX;
  const empty = !value;
  return (
    <div>
      {label && <div style={{ fontFamily:FX.ui, fontSize:15, fontWeight:700, letterSpacing:'0.12em',
        color:FX.dim, textTransform:'uppercase', marginBottom:11 }}>{label}</div>}
      <div style={{ background:'#fcfaf6', border:`1px solid ${FX.border}`, borderRadius:13,
        padding: multiline ? '16px 18px' : '15px 18px', minHeight: multiline ? 78 : 'auto',
        fontFamily:FX.ui, fontSize:18, color: empty ? '#9a9488' : FX.text, lineHeight:1.45 }}>
        {empty ? placeholder : value}
        {caret && <span style={{ display:'inline-block', width:2, height:20, background:SAU_AMBER,
          marginLeft:1, marginBottom:-3, opacity:0.9 }}/>}
      </div>
    </div>
  );
}

function SmartAlertsModal({ scrollY=0, nameText='', trackText='', nameCaret=false, trackCaret=false, createPressed=false }){
  const FX = window.FX;
  const W = 820, BODY_H = 612;
  return (
    <div style={{ width:W, borderRadius:22, overflow:'hidden', background:'#fff',
      fontFamily:FX.ui, boxShadow:'0 2px 6px rgba(0,0,0,0.05)' }}>
      {/* HEADER */}
      <div style={{ position:'relative', padding:'26px 30px 24px',
        background:'radial-gradient(135% 130% at 100% 0%, #f6e7d3 0%, #f4ede1 60%)',
        borderBottom:`1px solid ${FX.border}` }}>
        <div style={{ display:'flex', alignItems:'center', gap:18 }}>
          <div style={{ width:64, height:64, borderRadius:15, background:'#fff',
            border:`1px solid ${FX.border}`, display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 6px 16px -8px rgba(40,50,40,0.3)' }}>
            <img src={SAU_A+'sa-news-3d.png'} alt="" draggable="false"
              style={{ width:40, height:40, objectFit:'contain' }}/>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:30, fontWeight:800, color:FX.text, letterSpacing:'-0.01em' }}>Create Alert</div>
            <div style={{ fontSize:17, color:FX.dim, marginTop:3 }}>AI-powered monitoring for private markets</div>
          </div>
          <span style={{ alignSelf:'flex-start', color:FX.dim }}><SAUIco d={SAU_MICN.x} size={22} color={FX.dim} sw={2}/></span>
        </div>
      </div>

      {/* SCROLLABLE BODY */}
      <div style={{ position:'relative', height:BODY_H, overflow:'hidden', background:'#fff' }}>
        <div style={{ position:'absolute', left:0, right:0, top:0, padding:'28px 30px 30px',
          transform:`translateY(${-scrollY}px)` }}>

          {/* ALERT TYPE */}
          <div style={{ fontFamily:FX.ui, fontSize:15, fontWeight:700, letterSpacing:'0.12em',
            color:FX.dim, textTransform:'uppercase', marginBottom:14 }}>Alert Type</div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:14, marginBottom:30 }}>
            {SAU_TYPES.map((tp,i)=>{
              const on = tp.key==='news';
              return (
                <div key={i} style={{ position:'relative', borderRadius:15, padding:'20px 14px 18px',
                  textAlign:'center', background: on?SAU_AMBER_BG:'#fcfaf6',
                  border:`1.5px solid ${on?SAU_AMBER_BD:FX.border}` }}>
                  {on && <span style={{ position:'absolute', top:-9, right:-9, width:26, height:26,
                    borderRadius:999, background:'#c2502a', border:'2px solid #fff', display:'flex',
                    alignItems:'center', justifyContent:'center' }}>
                    <SAUIco d={SAU_MICN.check} size={14} color="#fff" sw={2.6}/></span>}
                  <div style={{ height:34, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:8 }}>
                    {tp.img ? <img src={SAU_A+'sa-news-3d.png'} alt="" draggable="false"
                      style={{ width:30, height:30, objectFit:'contain' }}/>
                      : <SAUIco d={tp.icon} size={26} color={FX.faint} sw={1.7}/>}
                  </div>
                  <div style={{ fontSize:18, fontWeight:700, color:on?'#7a3c14':FX.text, marginBottom:5 }}>{tp.label}</div>
                  <div style={{ fontSize:14, color:on?'#a06a3e':FX.dim, lineHeight:1.3 }}>{tp.sub}</div>
                </div>
              );
            })}
          </div>

          {/* ALERT NAME */}
          <div style={{ marginBottom:26 }}>
            <SAUField label="Alert Name" value={nameText} caret={nameCaret}
              placeholder="e.g., Biotech Series B Deals in Europe"/>
          </div>

          {/* WHAT TO TRACK */}
          <div style={{ marginBottom:12 }}>
            <SAUField label="What to Track" value={trackText} caret={trackCaret} multiline
              placeholder="Describe in natural language what you want to monitor..."/>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:30 }}>
            <SAUIco d={SAU_MICN.spark} size={16} color="#c2502a" sw={1.8}/>
            <span style={{ fontSize:15, color:FX.dim }}>AI optimizes your query automatically</span>
          </div>

          {/* FILTERS */}
          <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:14 }}>
            <SAUIco d={SAU_MICN.tag} size={16} color={FX.dim} sw={1.8}/>
            <span style={{ fontSize:15, fontWeight:700, letterSpacing:'0.12em', color:FX.dim, whiteSpace:'nowrap' }}>FILTERS (OPTIONAL)</span>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12, marginBottom:30 }}>
            {['Keywords: e.g., AI, biotech, ESG (comma separated)',
              'Entities: e.g., BlackRock, Sequoia, SEC (comma separated)',
              'Regions: e.g., North America, Europe, APAC (comma separated)'].map((ph,i)=>(
              <div key={i} style={{ background:'#fcfaf6', border:`1px solid ${FX.border}`, borderRadius:13,
                padding:'15px 18px', fontFamily:FX.ui, fontSize:17, color:'#8f99a8' }}>{ph}</div>
            ))}
          </div>

          {/* FREQUENCY / MAX */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:30 }}>
            {[['FREQUENCY',SAU_MICN.clock,'1 day'],['MAX RESULTS',SAU_MICN.hash,'5']].map(([lab,ic,val],i)=>(
              <div key={i}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:11 }}>
                  <SAUIco d={ic} size={16} color={FX.dim} sw={1.8}/>
                  <span style={{ fontSize:15, fontWeight:700, letterSpacing:'0.12em', color:FX.dim, whiteSpace:'nowrap' }}>{lab}</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
                  background:'#fcfaf6', border:`1px solid ${FX.border}`, borderRadius:13, padding:'15px 18px',
                  fontFamily:FX.ui, fontSize:18, color:FX.text }}>
                  {val}<SAUIco d={SAU_MICN.chev} size={18} color={FX.faint} sw={2}/>
                </div>
              </div>
            ))}
          </div>

          {/* DELIVER VIA */}
          <div style={{ fontSize:15, fontWeight:700, letterSpacing:'0.12em', color:FX.dim, marginBottom:14 }}>DELIVER VIA</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
            {SAU_DELIVER.map((d,i)=>(
              <span key={i} style={{ display:'flex', alignItems:'center', gap:9, padding:'13px 22px',
                borderRadius:999, fontFamily:FX.ui, fontSize:17, fontWeight:600, whiteSpace:'nowrap',
                background: d.active?'#c2502a':'#fff', color: d.active?'#fff':FX.text,
                border:`1px solid ${d.active?'#c2502a':FX.border}` }}>
                <SAUIco d={d.icon} size={18} color={d.active?'#fff':FX.dim} sw={1.9}/>
                {d.label}{d.active && <SAUIco d={SAU_MICN.check} size={15} color="#fff" sw={2.4}/>}
              </span>
            ))}
          </div>
        </div>

        {/* scrollbar track */}
        <div style={{ position:'absolute', top:10, right:8, bottom:10, width:6, borderRadius:999,
          background:'#f0ece3' }}>
          <div style={{ position:'absolute', left:0, width:6, borderRadius:999, background:'#cfc8ba',
            height:'34%', top:`${(scrollY/640)*66}%` }}/>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between',
        padding:'18px 30px', background:'#f3ebde', borderTop:`1px solid ${FX.border}` }}>
        <span style={{ fontSize:19, color:FX.dim, fontWeight:500 }}>Cancel</span>
        <span style={{ display:'flex', alignItems:'center', gap:10, padding:'15px 30px', borderRadius:13,
          background:'#d9a273', color:'#fff', fontSize:19, fontWeight:700,
          transform:`scale(${createPressed?0.96:1})`, boxShadow: createPressed?'none':'0 6px 16px -8px rgba(120,70,30,0.5)' }}>
          <SAUIco d={SAU_MICN.bell} size={19} color="#fff" sw={2}/>Create Alert</span>
      </div>
    </div>
  );
}

Object.assign(window, { SmartAlertsModal });
