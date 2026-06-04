// frondex-film.jsx — the full assembled Frondex film.
// Scenes are 0-based components (call useTime()); the Sequencer shifts each
// scene's clock via a TimelineContext provider and cross-dissolves between them.
// Add/reorder a scene = edit the SCENES registry.

const FA='assets/frondex/'; const MTf=window.MT;
const Sg=window.MT.seg, EZf=window.MT.EZ, lerpf=window.MT.lerp;
function typedf(t, start, text, cps){ if(t<start) return '';
  const n=Math.floor((t-start)*cps); return text.slice(0,Math.max(0,Math.min(text.length,n))); }

// ── SCENE 1 — Brand open (chromatic wordmark resolve) ─────────────────────────
function SceneOpen(){
  const t=window.useTime(); const FX=window.FX;
  const out = 1-EZf.inCubic(Sg(t,3.2,3.9));
  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden', opacity:out }}>
      <MTf.KenBurns t={t} src={FA+'home-bg.jpg'} dur={6} zoomFrom={1.08} zoomTo={1.18} opacity={0.55}/>
      <MTf.CodeRain t={t} color={FX.text} opacity={0.04} cols={8} speed={48}/>
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column',
        alignItems:'center', justifyContent:'center' }}>
        <MTf.ChromaticImage t={t} start={0.3} dur={1.3} src={FA+'wordmark.png'} height={200} maxShift={26}/>
        <div style={{ height:54, position:'relative', marginTop:10 }}>
          <MTf.ChromaticText t={t} start={1.5} dur={0.9} text="The AI operating system for markets"
            size={40} weight={600} color={FX.text} font={FX.ui}
            style={{ position:'absolute', left:'50%', transform:'translateX(-50%)' }}/>
        </div>
      </div>
      <MTf.Bloom t={t} fires={[0.4]} color="#ff7a2a" x="50%" y="46%" maxR={1100} peak={0.34}/>
    </div>
  );
}

// ── SCENE 2 — The Ask (home → type → chat → response → execute) ───────────────
const FQ='What moved in private credit this week?';
const FR="Private credit had an active week. Three themes stood out: direct-lending spreads tightened ~15bps, two large funds reached final close, and refinancing volume rose across mid-market deals.";
function SceneAsk(){
  const t=window.useTime(); const FX=window.FX;
  const intro=EZf.outCubic(Sg(t,0.1,1.0));
  const qShown=typedf(t,2.2,FQ,13);
  const inputCaret=t>=2.0 && t<6.2;
  const sendActive=t>=5.4?EZf.outCubic(Sg(t,5.4,5.8)):0;
  const press=(t>=6.0&&t<6.25)?Math.sin(((t-6.0)/0.25)*Math.PI):0;
  const navP=EZf.inOutCubic(Sg(t,6.4,7.2));
  const homeOp=(1-navP)*intro, chatOp=navP;
  const userIn=EZf.outCubic(Sg(t,7.1,7.7));
  const rStart=8.0, rEnd=rStart+FR.length/38;
  const rShown=typedf(t,rStart,FR,38);
  const respCaret=t>=rStart && t<rEnd+0.5;
  const exec=EZf.outCubic(Sg(t,rEnd+0.3,rEnd+1.4));
  const actions=EZf.outCubic(Sg(t,rEnd+1.5,rEnd+2.1));
  const cInP=EZf.outCubic(Sg(t,1.0,1.4));
  const g1=EZf.inOutCubic(Sg(t,1.2,2.2)), g2=EZf.inOutCubic(Sg(t,5.5,6.0));
  const cx=lerpf(lerpf(1500,720,g1),1502,g2), cy=lerpf(lerpf(980,512,g1),600,g2);
  const cursorO=cInP*(t>6.45?Math.max(0,1-(t-6.45)/0.3):1);
  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg }}>
      <div style={{ position:'absolute', inset:0, opacity:homeOp }}>
        <HomeScreen intro={1} inputText={qShown} caret={inputCaret} sendActive={sendActive}/>
      </div>
      <div style={{ position:'absolute', inset:0, opacity:chatOp }}>
        <ChatScreen userIn={userIn} respText={rShown} caret={respCaret} exec={exec} actions={actions} userMsg={FQ}/>
      </div>
      {cursorO>0.01 && <PresCursor x={cx} y={cy} press={press} opacity={cursorO}/>}
    </div>
  );
}

// ── SCENE 3 — Every asset class (photo card field) ────────────────────────────
function SceneCards(){
  const t=window.useTime(); const FX=window.FX;
  const cards=[
    {src:FA+'sug-austin.jpg',label:'Venture',sub:'AI · Austin',x:430,y:330,w:300,h:196,rot:-7},
    {src:FA+'sug-fof.jpg',label:'Private Equity',sub:'Fund of funds',x:1500,y:300,w:300,h:196,rot:6},
    {src:FA+'sug-solana.jpg',label:'Digital Assets',sub:'On-chain',x:360,y:760,w:300,h:196,rot:7},
    {src:FA+'sug-guar.jpg',label:'Commodities',sub:'Guar · India',x:1540,y:780,w:300,h:196,rot:-6},
    {src:FA+'home-bg.jpg',label:'Real Assets',sub:'Infra · land',x:980,y:880,w:300,h:196,rot:2},
  ];
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden',
      background:'radial-gradient(120% 80% at 50% 45%, #fbf8f1, #efe9dd 75%)' }}>
      <MTf.PhotoCardField t={t} start={0.3} stagger={0.13} cards={cards} font={FX.ui}
        color={FX.text} accent={FX.dim} hSize={74} headline={'Every asset class.'}
        sub={'Venture · private equity · digital assets · commodities · real assets'}/>
    </div>
  );
}

// ── SCENE 4 — Capabilities (coverage score → word-flank) ──────────────────────
function SceneCaps(){
  const t=window.useTime(); const FX=window.FX;
  const showBar = t<3.0;
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden',
      background:'radial-gradient(120% 80% at 50% 45%, #faf7f0, #efe9dd 80%)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
      {showBar ? (
        <div style={{ opacity:1-EZf.inCubic(Sg(t,2.4,3.0)), display:'flex', flexDirection:'column', alignItems:'center' }}>
          <div style={{ fontFamily:FX.ui, fontWeight:700, fontSize:34, color:FX.text, marginBottom:18 }}>
            Coverage&nbsp;<MTf.AnimateNumber t={t} start={0.3} dur={1.6} from={0} to={98} suffix="/100"
              color={FX.green} style={{ fontWeight:800 }}/></div>
          <MTf.GradientBar t={t} start={0.4} dur={1.8} to={0.98} width={720} height={40}
            colors={['#1c8a45','#16b7c4','#5b3a9c']}/>
        </div>
      ) : (
        <MTf.WordFlank t={t} start={3.0} size={66} weight={800} font={FX.ui} gap={40}
          parts={[{text:'Monitor.',color:FX.text,from:'left'},
                  {text:'Research.',color:FX.green,from:'left'},
                  {text:'Execute.',color:FX.text,from:'right'}]}/>
      )}
    </div>
  );
}

// ── SCENE 5 — Outro (wordmark + CTA) ──────────────────────────────────────────
function SceneOutro(){
  const t=window.useTime(); const FX=window.FX;
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:FX.bg,
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
      <MTf.KenBurns t={t} src={FA+'home-bg.jpg'} dur={4} zoomFrom={1.1} zoomTo={1.18} opacity={0.4}/>
      <div style={{ position:'relative', display:'flex', flexDirection:'column', alignItems:'center' }}>
        <div style={{ opacity:EZf.outCubic(Sg(t,0.1,0.9)),
          transform:`translateY(${(1-EZf.outCubic(Sg(t,0.1,0.9)))*14}px)` }}>
          <window.Wordmark size={150}/>
        </div>
        <div style={{ marginTop:30, opacity:EZf.outCubic(Sg(t,0.7,1.5)),
          transform:`translateY(${(1-EZf.outCubic(Sg(t,0.7,1.5)))*12}px)` }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:12, padding:'16px 34px',
            borderRadius:999, background:FX.green, color:'#fff', fontFamily:FX.ui, fontWeight:700,
            fontSize:24, whiteSpace:'nowrap', boxShadow:`0 16px 40px -14px ${FX.green}aa` }}>
            Start at frondex.co
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"
              strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </div>
      </div>
    </div>
  );
}

// ── SCENES registry + Sequencer ───────────────────────────────────────────────
const TRANS = 0.7;
const SCENES = [
  { id:'open',    name:'Brand Open',        dur:3.9,  Comp:SceneOpen },
  { id:'ask',     name:'The Ask',           dur:15.0, Comp:SceneAsk },
  { id:'cards',   name:'Every Asset Class', dur:6.0,  Comp:SceneCards },
  { id:'caps',    name:'Capabilities',      dur:6.0,  Comp:SceneCaps },
  { id:'outro',   name:'Outro',             dur:4.2,  Comp:SceneOutro },
];
// cumulative starts, overlapping by TRANS for cross-dissolve
const STARTS=[]; let acc=0;
SCENES.forEach((s,i)=>{ STARTS[i]=acc; acc += s.dur - (i<SCENES.length-1?TRANS:0); });
const FILM_DUR = STARTS[SCENES.length-1] + SCENES[SCENES.length-1].dur;

function Sequencer(){
  const tl = window.useTimeline();
  const t = tl.time;
  return (
    <div style={{ position:'absolute', inset:0, background:window.FX.bg }}>
      {SCENES.map((s,i)=>{
        const start=STARTS[i], end=start+s.dur, localT=t-start;
        if (t < start-0.02 || t > end+0.02) return null;
        let op=1;
        if (i>0) op=Math.min(op, EZf.outCubic(Sg(t,start,start+TRANS)));
        if (i<SCENES.length-1) op=Math.min(op, 1-EZf.inCubic(Sg(t,end-TRANS,end)));
        const Comp=s.Comp;
        return (
          <div key={s.id} style={{ position:'absolute', inset:0, opacity:op }}>
            <window.TimelineContext.Provider value={{ ...tl, time:localT }}>
              <Comp/>
            </window.TimelineContext.Provider>
          </div>
        );
      })}
    </div>
  );
}

// surfaces master time + transport to siblings outside the Stage (audio engine)
function Bridge({ onTick, onReady }){
  const { time, playing, setTime, setPlaying } = window.useTimeline();
  React.useEffect(()=>{ onReady({ setTime, setPlaying }); }, [setTime, setPlaying, onReady]);
  React.useEffect(()=>{ onTick(time, playing); }, [time, playing, onTick]);
  return null;
}

function FrondexFilmApp(){
  const [started, setStarted]   = React.useState(false);
  const [muted, setMuted]       = React.useState(false);
  const [mTime, setMTime]       = React.useState(0);
  const [mPlaying, setMPlaying] = React.useState(false);
  const ctrl = React.useRef({ setTime:()=>{}, setPlaying:()=>{} });

  const onTick  = React.useCallback((t,p)=>{ setMTime(t); setMPlaying(p); }, []);
  const onReady = React.useCallback((c)=>{ ctrl.current = c; }, []);
  const startFilm = ()=>{ ctrl.current.setTime(0); ctrl.current.setPlaying(true); setStarted(true); };
  const replay    = ()=>{ ctrl.current.setTime(0); ctrl.current.setPlaying(true); };

  return (
    <div style={{ position:'absolute', inset:0 }}>
      <Stage width={1920} height={1080} duration={FILM_DUR} background={window.FX.bg}
        persistKey="frondex:film" loop={true} autoplay={started}>
        <Bridge onTick={onTick} onReady={onReady}/>
        <Sequencer/>
      </Stage>
      <window.FXAudioEngine time={mTime} playing={mPlaying} started={started} muted={muted}/>
      {started && <window.FXAudioControls muted={muted} onMute={()=>setMuted(m=>!m)} onReplay={replay}/>}
      {!started && <window.FXPlayOverlay onPlay={startFilm}/>}
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<FrondexFilmApp/>);
