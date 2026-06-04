// nc-screen.jsx
// Natural Currency — Analysis feed, reconstructed as a presentational React
// component driven by a per-frame state object `s` (see nc-directions.jsx).
// Brand tokens derived from the provided screenshot.

const NC = {
  // surfaces
  bg:        '#06080a',
  bgPanel:   '#0b1014',
  black:     '#000000',
  cardBg:    '#0d1318',
  cardBorder:'rgba(255,255,255,0.07)',
  hairline:  'rgba(255,255,255,0.08)',
  // text
  text:      '#f3f6f7',
  textDim:   '#8b959c',
  textFaint: '#5c656c',
  // accents
  cyan:      '#1fc3dd',
  cyanDim:   'rgba(31,195,221,0.14)',
  amber:     '#f4a91f',
  amberDim:  'rgba(244,169,31,0.14)',
  red:       '#ff7d7d',
  redDim:    'rgba(255,110,110,0.14)',
  green:     '#3ddc97',
  purple:    '#b69bff',
  // type
  display:   "'Sora', system-ui, sans-serif",
  ui:        "'Plus Jakarta Sans', system-ui, sans-serif",
  mono:      "'JetBrains Mono', ui-monospace, monospace",
};

// ── tiny stroke-icon set ─────────────────────────────────────────────────────
function Icon({ name, size = 26, color = 'currentColor', sw = 1.7 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
    stroke: color, strokeWidth: sw, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const P = {
    doc:    <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 16h4"/></>,
    target: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.4"/></>,
    news:   <><rect x="4" y="5" width="16" height="14" rx="1.6"/><path d="M8 9h5M8 12h8M8 15h8"/></>,
    people: <><circle cx="9" cy="8.5" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M16 6.2a3 3 0 0 1 0 5.6M16.5 13c2.6.5 4 2.4 4 6"/></>,
    bank:   <><path d="M4 10h16M5 10v8M19 10v8M9 10v8M15 10v8M3.5 18h17"/><path d="M12 4l8 4H4z"/></>,
    trend:  <><path d="M3 16l5-5 4 3 7-8"/><path d="M16 6h4v4"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></>,
    signin: <><path d="M14 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"/><path d="M10 8l4 4-4 4M4 12h10"/></>,
    clock:  <><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></>,
  };
  return <svg {...common}>{P[name] || null}</svg>;
}

// ── striped, dark image placeholder ──────────────────────────────────────────
function Placeholder({ label, tint = NC.cyan }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: `repeating-linear-gradient(135deg, #11181d 0 16px, #0c1216 16px 32px)`,
      display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start',
    }}>
      <div style={{ position:'absolute', inset:0, background:
        `radial-gradient(120% 90% at 70% 10%, ${tint}22, transparent 60%)` }}/>
      <span style={{
        fontFamily: NC.mono, fontSize: 15, letterSpacing: '0.14em',
        textTransform: 'uppercase', color: NC.textFaint,
        padding: '14px 16px', position:'relative',
      }}>{label}</span>
    </div>
  );
}

// ── category badge ────────────────────────────────────────────────────────────
const CAT_STYLE = {
  NEWS:        { c: NC.red,    bg: NC.redDim },
  TRANSACTION: { c: NC.cyan,   bg: NC.cyanDim },
  PROFILE:     { c: NC.amber,  bg: NC.amberDim },
  STRATEGY:    { c: NC.purple, bg: 'rgba(182,155,255,0.14)' },
  MARKET:      { c: NC.green,  bg: 'rgba(61,220,151,0.14)' },
};
function Badge({ cat }) {
  const st = CAT_STYLE[cat] || CAT_STYLE.NEWS;
  return (
    <span style={{
      fontFamily: NC.ui, fontWeight: 700, fontSize: 14, letterSpacing: '0.12em',
      color: st.c, background: st.bg, border: `1px solid ${st.c}33`,
      padding: '6px 12px', borderRadius: 999, backdropFilter: 'blur(6px)',
    }}>{cat}</span>
  );
}

// ── card ──────────────────────────────────────────────────────────────────────
function ArticleCard({ data, anim }) {
  const a = anim || {};
  const st = CAT_STYLE[data.cat] || CAT_STYLE.NEWS;
  const hov = a.hover ?? 0;
  return (
    <div style={{
      width: 529, flexShrink: 0,
      opacity: a.o ?? 1,
      transform: `translateY(${(a.y ?? 0) - hov*12}px) scale(${(a.scale ?? 1) + hov*0.02})`,
      filter: a.blur ? `blur(${a.blur}px)` : 'none',
      transformOrigin: 'center top',
      borderRadius: 20,
      background: NC.cardBg,
      border: `1px solid ${hov>0.02 ? `rgba(31,195,221,${0.18+hov*0.5})` : NC.cardBorder}`,
      boxShadow: hov>0.02
        ? `0 40px 80px -30px rgba(0,0,0,0.9), 0 0 0 1px rgba(31,195,221,${hov*0.25}), 0 0 ${hov*60}px -10px ${NC.cyan}55`
        : '0 30px 60px -30px rgba(0,0,0,0.8)',
      overflow: 'hidden',
      willChange: 'transform, opacity',
    }}>
      <div style={{ position:'relative', height: 318, overflow:'hidden' }}>
        <Placeholder label={data.label} tint={st.c} />
        <div style={{ position:'absolute', left:18, bottom:16 }}><Badge cat={data.cat} /></div>
      </div>
      <div style={{ padding: '22px 24px 26px' }}>
        <div style={{
          fontFamily: NC.display, fontWeight: 600, fontSize: 27, lineHeight: 1.22,
          color: NC.text, letterSpacing: '-0.01em', textWrap: 'pretty',
          display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden',
          minHeight: 66,
        }}>{data.title}</div>
        <div style={{ display:'flex', alignItems:'center', gap:18, marginTop:18,
          color: NC.textDim, fontFamily: NC.ui, fontSize: 17 }}>
          <span style={{ display:'flex', alignItems:'center', gap:8 }}>
            <Icon name="clock" size={18} color={NC.textDim} sw={1.6} />{data.read} min
          </span>
          <span style={{ width:1, height:16, background:NC.hairline }}/>
          <span style={{ fontFamily: NC.mono, fontSize: 15, color: NC.textFaint }}>{data.date}</span>
        </div>
      </div>
    </div>
  );
}

// ── filter chips ───────────────────────────────────────────────────────────────
const CHIPS = [
  { key:'All',         label:'All Articles', icon:'doc' },
  { key:'TRANSACTION', label:'Transaction',  icon:'target' },
  { key:'NEWS',        label:'News',         icon:'news' },
  { key:'PROFILE',     label:'Profile',      icon:'people' },
  { key:'STRATEGY',    label:'Strategy',     icon:'bank' },
  { key:'MARKET',      label:'Market',       icon:'trend' },
];
function Chips({ active = 0, items = [] }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:14 }}>
      {CHIPS.map((c, i) => {
        const on = i === active;
        const av = items[i] || { o: 1, y: 0 };
        return (
          <div key={c.key} style={{
            display:'flex', alignItems:'center', gap:10,
            padding: on ? '14px 24px' : '14px 18px',
            borderRadius: 999,
            background: on ? '#eef3f4' : 'transparent',
            color: on ? '#0a0f12' : NC.textDim,
            fontFamily: NC.ui, fontWeight: on ? 700 : 600, fontSize: 19,
            border: on ? '1px solid transparent' : `1px solid transparent`,
            opacity: av.o, transform: `translateY(${av.y}px)`,
            boxShadow: on ? '0 8px 24px -8px rgba(0,0,0,0.6)' : 'none',
            transition: 'none', whiteSpace:'nowrap', willChange:'transform,opacity',
          }}>
            <Icon name={c.icon} size={20} color={on ? '#0a0f12' : NC.textDim} sw={1.7} />
            {c.label}
          </div>
        );
      })}
    </div>
  );
}

// ── ticker bar ───────────────────────────────────────────────────────────────
const TICKER = [
  { icon:'trend',  c:NC.green, t:'Adds copper, silver, uranium to 2025 Critical Minerals List' },
  { icon:'bank',   c:NC.cyan,  t:'U.S. DOE commits $355M to expand domestic critical-mineral production' },
  { icon:'target', c:NC.amber, t:'MP Materials leads rare-earth supply diversification outside China' },
  { icon:'trend',  c:NC.green, t:'Brookfield closes $1.2B sustainable-timber fund across North America' },
  { icon:'bank',   c:NC.cyan,  t:'Copper holds above $10,000/t as grid-electrification demand tightens' },
];
function Ticker({ x = 0, dot = 0 }) {
  const row = [...TICKER, ...TICKER];
  return (
    <div style={{ height:56, background:NC.black, display:'flex', alignItems:'center',
      overflow:'hidden', borderBottom:`1px solid ${NC.hairline}`, position:'relative' }}>
      <div style={{ display:'flex', alignItems:'center', gap:8, padding:'0 22px 0 28px',
        height:'100%', background:NC.black, position:'relative', zIndex:2, flexShrink:0,
        borderRight:`1px solid ${NC.hairline}` }}>
        <span style={{ position:'relative', width:9, height:9 }}>
          <span style={{ position:'absolute', inset:0, borderRadius:999, background:NC.red,
            boxShadow:`0 0 ${6+dot*14}px ${dot*3}px ${NC.red}` }}/>
          <span style={{ position:'absolute', top:'50%', left:'50%',
            width:9, height:9, marginLeft:-4.5, marginTop:-4.5, borderRadius:999,
            border:`1.5px solid ${NC.red}`, transform:`scale(${1 + dot*2.4})`, opacity:1-dot }}/>
        </span>
        <span style={{ fontFamily:NC.mono, fontSize:13, letterSpacing:'0.18em',
          color:NC.red, fontWeight:600 }}>LIVE</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:46, whiteSpace:'nowrap',
        transform:`translateX(${x}px)`, willChange:'transform' }}>
        {row.map((it,i)=>(
          <span key={i} style={{ display:'flex', alignItems:'center', gap:12, paddingLeft:24 }}>
            <Icon name={it.icon} size={18} color={it.c} sw={1.8} />
            <span style={{ fontFamily:NC.ui, fontSize:18, color:NC.text, fontWeight:500 }}>{it.t}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ── header ───────────────────────────────────────────────────────────────────
function Header() {
  const nav = ['Home','Analysis','Key Deals','Snapshot','Events'];
  return (
    <div style={{ height:104, background:NC.black, display:'flex', alignItems:'center',
      padding:'0 60px', gap:40 }}>
      <div style={{ fontFamily:NC.display, fontWeight:800, fontSize:30, letterSpacing:'0.01em',
        display:'flex', gap:12, flexShrink:0 }}>
        <span style={{ color:NC.cyan }}>NATURAL</span>
        <span style={{ color:NC.amber }}>CURRENCY</span>
      </div>
      <div style={{ flex:1, display:'flex', justifyContent:'center', alignItems:'center', gap:10 }}>
        {nav.map(n=>{
          const on = n==='Analysis';
          return <span key={n} style={{
            fontFamily:NC.ui, fontWeight:on?700:600, fontSize:20,
            color: on ? '#04161a' : NC.text,
            background: on ? NC.cyan : 'transparent',
            padding: on ? '12px 26px' : '12px 16px', borderRadius:999,
          }}>{n}</span>;
        })}
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:22, flexShrink:0 }}>
        <Icon name="search" size={24} color={NC.text} />
        <span style={{ display:'flex', alignItems:'center', gap:10, padding:'13px 26px',
          border:`1px solid ${NC.hairline}`, borderRadius:999, color:NC.text,
          fontFamily:NC.ui, fontWeight:600, fontSize:19, background:'rgba(255,255,255,0.03)' }}>
          <Icon name="signin" size={20} color={NC.text} />Sign In
        </span>
      </div>
    </div>
  );
}

// ── hero ───────────────────────────────────────────────────────────────────────
function Hero({ h = {} }) {
  const clip = h.clip ?? 1;
  return (
    <div style={{ textAlign:'center', position:'relative' }}>
      <div style={{
        fontFamily:NC.display, fontWeight:800, fontSize:128, lineHeight:1.0,
        letterSpacing:'-0.03em', WebkitTextStroke:'0',
        clipPath: `inset(0 0 ${(1-clip)*108}% 0)`,
      }}>
        <span style={{ display:'inline-block', color:NC.text,
          opacity:h.mOpacity ?? 1, transform:`translateY(${h.mY ?? 0}px)`, willChange:'transform,opacity' }}>Market</span>
        <span style={{ display:'inline-block', width:34 }}/>
        <span style={{ display:'inline-block', color:NC.cyan,
          opacity:h.aOpacity ?? 1, transform:`translateY(${h.aY ?? 0}px)`, willChange:'transform,opacity' }}>Analysis</span>
      </div>
      <div style={{ fontFamily:NC.ui, fontSize:30, color:NC.textDim, marginTop:26,
        fontWeight:500, letterSpacing:'0.01em',
        opacity:h.subOpacity ?? 1, transform:`translateY(${h.subY ?? 0}px)` }}>
        Strategic insights and deep analysis for informed decision making
      </div>
    </div>
  );
}

// ── full screen ─────────────────────────────────────────────────────────────────
function AnalysisScreen({ s }) {
  const cam = s.cam || { scale:1, x:0, y:0 };
  const chrome = s.chrome || { opacity:1, y:0 };
  const cards = s.cards || [];
  return (
    <div style={{ position:'absolute', inset:0, background:NC.bg, overflow:'hidden',
      fontFamily:NC.ui }}>
      {/* ambient grid + glow */}
      <div style={{ position:'absolute', inset:0,
        backgroundImage:`linear-gradient(${NC.hairline} 1px, transparent 1px),
          linear-gradient(90deg, ${NC.hairline} 1px, transparent 1px)`,
        backgroundSize:'68px 68px', opacity:0.35,
        maskImage:'radial-gradient(120% 80% at 50% 18%, #000 25%, transparent 70%)',
        WebkitMaskImage:'radial-gradient(120% 80% at 50% 18%, #000 25%, transparent 70%)' }}/>
      <div style={{ position:'absolute', top:-260, left:'50%', width:1500, height:760,
        transform:'translateX(-50%)', borderRadius:'50%',
        background:`radial-gradient(closest-side, ${NC.cyan}14, transparent)`, filter:'blur(20px)' }}/>

      {/* camera-transformed content */}
      <div style={{ position:'absolute', inset:0,
        transform:`translate(${cam.x}px, ${cam.y}px) scale(${cam.scale})`,
        transformOrigin:'50% 30%', willChange:'transform' }}>
        <div style={{ opacity:chrome.opacity, transform:`translateY(${chrome.y}px)` }}>
          <Ticker x={s.ticker?.x || 0} dot={s.ticker?.dot || 0} />
          <Header />
        </div>

        <div style={{ marginTop:64 }}><Hero h={s.hero || {}} /></div>

        <div style={{ marginTop:74, padding:'0 60px', display:'flex',
          alignItems:'center', justifyContent:'space-between',
          opacity:(s.chips?.opacity ?? 1) }}>
          <Chips active={s.chips?.active ?? 0} items={s.chips?.items || []} />
          <div style={{ display:'flex', alignItems:'center', gap:12, width:360,
            padding:'15px 22px', borderRadius:999, border:`1px solid ${NC.hairline}`,
            background:NC.bgPanel, color:NC.textFaint, fontFamily:NC.ui, fontSize:19,
            opacity:(s.search?.opacity ?? 1) }}>
            <Icon name="search" size={20} color={NC.textFaint} />Search…
          </div>
        </div>

        <div style={{ marginTop:46, padding:'0 60px', display:'flex', gap:36 }}>
          {cards.map((c,i)=>(<ArticleCard key={c.id ?? i} data={c} anim={c.anim} />))}
        </div>
      </div>

      {/* pulse rings overlay (screen space, above content) */}
      {(s.pulse || []).map((p,i)=>(
        <div key={i} style={{ position:'absolute', left:p.x, top:p.y,
          width:p.r*2, height:p.r*2, marginLeft:-p.r, marginTop:-p.r,
          borderRadius:'50%', border:`2px solid ${NC.cyan}`, opacity:p.o,
          pointerEvents:'none' }}/>
      ))}
    </div>
  );
}

Object.assign(window, { NC, Icon, Placeholder, Badge, ArticleCard, Chips, CHIPS,
  Ticker, TICKER, Header, Hero, AnalysisScreen, CAT_STYLE });
