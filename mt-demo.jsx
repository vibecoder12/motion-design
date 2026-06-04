// mt-demo.jsx — showcase piece exercising the motion-techniques library.
// Original fictional brand "MERIDIAN" (coffee, seed→cup) in a warm palette,
// deliberately NOT CoStar's blue — proves the techniques are brand-agnostic.

const PAL = {
  bg:     '#17120f',
  line:   '#c8853a',
  accent: '#f0b860',
  accent2:'#e6743a',
  text:   '#f6efe4',
  dim:    '#a8978440',
  dimText:'#a89784',
  display:"'Archivo', sans-serif",
  mono:   "'JetBrains Mono', monospace",
};

function fade(t,a,b,fadeIn=0.5,hold,fadeOut=0.6){
  // returns opacity for a beat occupying [a,b]
  const inP = window.MT.seg(t,a,a+fadeIn);
  const outP = window.MT.seg(t,b-fadeOut,b);
  return Math.min(window.MT.EZ.outCubic(inP), 1-window.MT.EZ.inCubic(outP));
}

function MTDemoScene(){
  const t = window.useTime();
  const { IsoWireframe, TopoLines, LineTrace, KineticTitle, CountUp, LogoReveal } = window.MT;

  // ── beat windows (s) ──
  const B = {
    title:[0.0, 4.4],
    stat: [4.4, 8.2],
    trace:[8.2, 14.6],
    logo: [14.6, 18.5],
  };

  // skyline of coffee silos/warehouse for the title beat
  const boxes = [
    { x:-9, z:0, w:5, d:5, h:7 },
    { x:-3, z:-2, w:6, d:6, h:12 },
    { x:4,  z:1, w:5, d:5, h:9 },
    { x:-1, z:6, w:4, d:4, h:5 },
  ];

  // journey nodes (centered band)
  const nodes = [
    { x:300,  y:560, label:'Seed',    icon:'seed' },
    { x:720,  y:430, label:'Harvest', icon:'harvest' },
    { x:1160, y:600, label:'Roast',   icon:'roast' },
    { x:1600, y:470, label:'Cup',     icon:'cup' },
  ];

  // a simple 5-shard mark for the logo
  const mark = [
    '50,12 64,30 50,40 36,30',
    '66,32 72,54 54,52 58,38',
    '52,54 44,74 34,58 46,52',
    '42,52 26,60 30,40 44,46',
    '46,30 30,36 38,18 50,26',
  ];

  const oTitle = fade(t, ...B.title, 0.6, 0, 0.7);
  const oStat  = fade(t, ...B.stat, 0.6, 0, 0.6);
  const oTrace = fade(t, ...B.trace, 0.6, 0, 0.7);
  const oLogo  = window.MT.EZ.outCubic(window.MT.seg(t, B.logo[0], B.logo[0]+0.8));

  return (
    <div style={{ position:'absolute', inset:0, background:PAL.bg, overflow:'hidden' }}>
      {/* persistent faint topo bed for depth/continuity */}
      <div style={{ position:'absolute', inset:0, opacity:0.5 }}>
        <TopoLines t={t} start={0.1} cx={960} cy={560} rings={10} gap={92}
          color={PAL.line} baseOpacity={0.16} />
      </div>
      {/* vignette */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none',
        background:'radial-gradient(120% 90% at 50% 45%, transparent 45%, rgba(0,0,0,0.55))' }}/>

      {/* BEAT 1 — kinetic title over iso wireframe */}
      <div style={{ position:'absolute', inset:0, opacity:oTitle }}>
        <IsoWireframe t={t} start={0.2} dur={2.0} boxes={boxes} ox={1080} oy={760} s={26}
          color={PAL.line} glow={true}/>
        <KineticTitle t={t} start={0.7} kicker="Meridian · Origin" lines={['Seed','to Cup']}
          color={PAL.text} accent={PAL.accent} ghost="rgba(240,184,96,0.10)"
          y="44%" size={132} display={PAL.display} mono={PAL.mono}/>
      </div>

      {/* BEAT 2 — stat callout (count-up) */}
      <div style={{ position:'absolute', inset:0, opacity:oStat,
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ fontFamily:PAL.mono, fontSize:21, letterSpacing:'0.4em', color:PAL.accent,
          textTransform:'uppercase', marginBottom:26 }}>Farmers in our network</div>
        <div style={{ fontFamily:PAL.display, fontWeight:800, fontSize:188, lineHeight:0.9,
          color:PAL.text, letterSpacing:'-0.03em' }}>
          <CountUp t={t} start={B.stat[0]+0.4} dur={1.7} from={0} to={12480}/>
        </div>
        <div style={{ fontFamily:PAL.display, fontWeight:700, fontSize:34, color:PAL.accent2,
          letterSpacing:'0.04em', marginTop:18 }}>across 14 highland regions</div>
      </div>

      {/* BEAT 3 — journey line-trace */}
      <div style={{ position:'absolute', inset:0, opacity:oTrace }}>
        <div style={{ position:'absolute', top:150, left:0, right:0, textAlign:'center',
          fontFamily:PAL.mono, fontSize:19, letterSpacing:'0.4em', color:PAL.accent,
          textTransform:'uppercase' }}>The journey of every bean</div>
        <LineTrace t={t} start={B.trace[0]+0.5} dur={4.4} nodes={nodes}
          color={PAL.accent} faint="#4a3320" text={PAL.text} dim={PAL.dimText} mono={PAL.mono}/>
      </div>

      {/* BEAT 4 — logo reveal */}
      <div style={{ position:'absolute', inset:0, opacity:oLogo }}>
        <LogoReveal t={t} start={B.logo[0]+0.1} mark={mark} word="Meridian"
          color={PAL.accent} text={PAL.text} display={PAL.display}/>
        <div style={{ position:'absolute', left:0, right:0, top:'66%', textAlign:'center',
          fontFamily:PAL.mono, fontSize:16, letterSpacing:'0.34em', color:PAL.dimText,
          textTransform:'uppercase',
          opacity:window.MT.EZ.outCubic(window.MT.seg(t, B.logo[0]+1.0, B.logo[0]+1.8)) }}>
          Coffee, traced to the source
        </div>
      </div>
    </div>
  );
}

function MTApp(){
  return (
    <Stage width={1920} height={1080} duration={18.5} background={PAL.bg}
      persistKey="mt:demo" loop={true} autoplay={true}>
      <MTDemoScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<MTApp/>);
