// nc-detail.jsx
// Article detail (reading) view body — sits under the persistent Header/Ticker.
// `scroll` shifts the body up to imply a gentle auto-scroll; `enter` (0..1)
// drives the navigation entrance.

const DETAIL = {
  cat:'PROFILE',
  kicker:'Profile · Agriculture',
  title:'The apiarists turning pollination data into a tradable asset',
  standfirst:'A new class of operator is treating managed honeybee colonies like infrastructure — and the yield data they generate is becoming a market of its own.',
  author:'Marin Okafor', role:'Agriculture & Land Use',
  read:10, date:'May 19, 2026', label:'APIARY · FIELD',
  body:[
    'For most of the last century, commercial beekeeping was a logistics business measured in trucks and almond bloom windows. The colonies moved; the money followed the route. What has changed, over the past three seasons, is that the colonies now generate something the route never did: a continuous, verifiable record of pollination delivered per acre.',
    'That record is what a small group of operators has begun to package and sell. Hive-mounted sensors log foraging activity, brood temperature and forage weight; the resulting dataset is reconciled against a grower’s yield and sold forward as a pollination guarantee — a contract that pays out on performance rather than presence.',
  ],
  pull:'“We stopped selling hives by the truck. We started selling outcomes by the acre.”',
  stats:[
    { k:'Contracts written', v:'1,240' },
    { k:'Avg. yield uplift',  v:'+18%' },
    { k:'Acres under data',   v:'310k' },
  ],
};

function Avatar({ size=44 }) {
  return (
    <div style={{ width:size, height:size, borderRadius:999, flexShrink:0,
      background:`linear-gradient(135deg, ${NC.cyan}, ${NC.amber})`,
      display:'flex', alignItems:'center', justifyContent:'center',
      fontFamily:NC.display, fontWeight:700, fontSize:size*0.4, color:'#04161a' }}>MO</div>
  );
}

function ArticleDetail({ scroll = 0, enter = 1, data = DETAIL }) {
  const st = CAT_STYLE[data.cat] || CAT_STYLE.PROFILE;
  const e = window.Easing.easeOutCubic(window.clamp(enter,0,1));
  return (
    <div style={{ position:'absolute', top:160, left:0, right:0, bottom:0,
      overflow:'hidden' }}>
      <div style={{ transform:`translateY(${-scroll + (1-e)*46}px)`, opacity:e,
        willChange:'transform,opacity', padding:'0 60px' }}>

        {/* back + breadcrumb */}
        <div style={{ display:'flex', alignItems:'center', gap:14, paddingTop:30 }}>
          <span style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 18px',
            border:`1px solid ${NC.hairline}`, borderRadius:999, color:NC.textDim,
            fontFamily:NC.ui, fontSize:17, fontWeight:600 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={NC.textDim}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
            Analysis
          </span>
          <span style={{ fontFamily:NC.mono, fontSize:14, letterSpacing:'0.14em',
            textTransform:'uppercase', color:NC.textFaint }}>{data.kicker}</span>
        </div>

        {/* headline block */}
        <div style={{ maxWidth:1280, marginTop:30 }}>
          <Badge cat={data.cat} />
          <h1 style={{ fontFamily:NC.display, fontWeight:700, fontSize:72, lineHeight:1.06,
            letterSpacing:'-0.025em', color:NC.text, margin:'22px 0 0', textWrap:'balance' }}>
            {data.title}
          </h1>
          <p style={{ fontFamily:NC.ui, fontWeight:500, fontSize:29, lineHeight:1.4,
            color:NC.textDim, margin:'26px 0 0', maxWidth:1080, textWrap:'pretty' }}>
            {data.standfirst}
          </p>
          <div style={{ display:'flex', alignItems:'center', gap:18, marginTop:30 }}>
            <Avatar />
            <div style={{ display:'flex', flexDirection:'column' }}>
              <span style={{ fontFamily:NC.ui, fontWeight:700, fontSize:18, color:NC.text }}>{data.author}</span>
              <span style={{ fontFamily:NC.ui, fontSize:16, color:NC.textDim }}>{data.role}</span>
            </div>
            <span style={{ width:1, height:34, background:NC.hairline, margin:'0 6px' }}/>
            <span style={{ display:'flex', alignItems:'center', gap:8, color:NC.textDim,
              fontFamily:NC.ui, fontSize:17 }}>
              <Icon name="clock" size={18} color={NC.textDim} sw={1.6} />{data.read} min read
            </span>
            <span style={{ fontFamily:NC.mono, fontSize:15, color:NC.textFaint }}>{data.date}</span>
          </div>
        </div>

        {/* hero image */}
        <div style={{ position:'relative', height:470, marginTop:38, borderRadius:24,
          overflow:'hidden', border:`1px solid ${NC.cardBorder}` }}>
          <Placeholder label={data.label} tint={st.c} />
          <div style={{ position:'absolute', inset:0,
            background:`linear-gradient(180deg, transparent 50%, rgba(6,8,10,0.55))` }}/>
        </div>

        {/* body + sidebar */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 360px', gap:70, marginTop:48,
          maxWidth:1480 }}>
          <div>
            <p style={{ fontFamily:NC.ui, fontSize:25, lineHeight:1.7, color:'#cdd5da',
              margin:0, textWrap:'pretty' }}>
              <span style={{ float:'left', fontFamily:NC.display, fontWeight:700, fontSize:86,
                lineHeight:0.82, color:NC.text, margin:'6px 18px 0 0' }}>F</span>
              {data.body[0].slice(1)}
            </p>
            <p style={{ fontFamily:NC.ui, fontSize:25, lineHeight:1.7, color:'#cdd5da',
              margin:'26px 0 0', textWrap:'pretty' }}>{data.body[1]}</p>
            <blockquote style={{ margin:'40px 0 0', paddingLeft:30,
              borderLeft:`3px solid ${NC.cyan}` }}>
              <p style={{ fontFamily:NC.display, fontWeight:500, fontSize:38, lineHeight:1.3,
                letterSpacing:'-0.02em', color:NC.text, margin:0, textWrap:'balance' }}>{data.pull}</p>
            </blockquote>
          </div>

          <aside>
            <div style={{ fontFamily:NC.mono, fontSize:13, letterSpacing:'0.2em',
              textTransform:'uppercase', color:NC.textFaint, marginBottom:20 }}>By the numbers</div>
            <div style={{ display:'flex', flexDirection:'column', gap:18 }}>
              {data.stats.map((s)=>(
                <div key={s.k} style={{ padding:'22px 24px', borderRadius:18,
                  background:NC.cardBg, border:`1px solid ${NC.cardBorder}` }}>
                  <div style={{ fontFamily:NC.display, fontWeight:700, fontSize:42,
                    color:NC.cyan, lineHeight:1 }}>{s.v}</div>
                  <div style={{ fontFamily:NC.ui, fontSize:17, color:NC.textDim, marginTop:8 }}>{s.k}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
        <div style={{ height:120 }}/>
      </div>
    </div>
  );
}

Object.assign(window, { ArticleDetail, DETAIL });
