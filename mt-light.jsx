// mt-light.jsx — light-register showcase proving the new techniques
// (Typewriter, TaskList, IconField, soft serif KineticTitle) in a cream
// aesthetic. Fictional product "ORBIT" — original, neutral styling.

const LP = {
  bg:    '#f6f4ef',
  card:  '#ffffff',
  text:  '#1c1a17',
  dim:   '#8a8378',
  faint: '#cfc8bb',
  accent:'#b0552f',
  serif: "'Source Serif 4', Georgia, serif",
  ui:    "'Plus Jakarta Sans', sans-serif",
  mono:  "'JetBrains Mono', monospace",
};
const S = window.MT.seg, EZ = window.MT.EZ;
function fade(t,a,b,fi=0.5,fo=0.6){ return Math.min(EZ.outCubic(S(t,a,a+fi)), 1-EZ.inCubic(S(t,b-fo,b))); }

function PromptCard({ t, start, typed }){
  const enter = EZ.outCubic(S(t, start, start+0.6));
  // cursor glides to send (~start+typed.dur) and presses
  const sx = 660, sy = 250;
  const gP = EZ.inOutCubic(S(t, start+2.4, start+3.4));
  const cx = window.MT.lerp(940, sx, gP), cy = window.MT.lerp(430, sy, gP);
  const press = (t>=start+3.4 && t<start+3.65) ? Math.sin(((t-(start+3.4))/0.25)*Math.PI) : 0;
  return (
    <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div style={{ width:720, background:LP.card, borderRadius:24, padding:'30px 34px',
        boxShadow:'0 30px 70px -30px rgba(0,0,0,0.22)', opacity:enter,
        transform:`translateY(${(1-enter)*22}px)`, position:'relative' }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20,
          opacity:EZ.outCubic(S(t,start+0.3,start+0.9)) }}>
          <div style={{ width:36, height:36, borderRadius:9, background:'#f0ece4',
            display:'flex', alignItems:'center', justifyContent:'center', fontSize:18 }}>📄</div>
          <div style={{ display:'flex', flexDirection:'column' }}>
            <span style={{ fontFamily:LP.ui, fontSize:15, color:LP.text, fontWeight:600 }}>Q3_Forecast.xlsx</span>
            <span style={{ fontFamily:LP.mono, fontSize:12, color:LP.dim }}>48.2 KB</span>
          </div>
        </div>
        <div style={{ fontFamily:LP.ui, fontSize:24, lineHeight:1.45, color:LP.text, minHeight:74 }}>
          <window.MT.Typewriter t={t} start={start+0.7} cps={34}
            text="Update the model with the latest figures and chart revenue by region." color={LP.text}/>
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:24 }}>
          <div style={{ display:'flex', gap:12 }}>
            <span style={{ width:42, height:42, borderRadius:999, border:`1px solid ${LP.faint}`,
              display:'flex', alignItems:'center', justifyContent:'center', color:LP.dim, fontSize:22 }}>+</span>
            <span style={{ display:'flex', alignItems:'center', gap:8, padding:'10px 18px',
              borderRadius:999, border:`1px solid ${LP.faint}`, fontFamily:LP.ui, fontSize:16, color:LP.text }}>
              ◷ Tools</span>
          </div>
          <span style={{ width:46, height:46, borderRadius:999,
            background: press>0.1?'#000':LP.text, display:'flex', alignItems:'center',
            justifyContent:'center', color:'#fff', fontSize:22,
            boxShadow: gP>0.5?`0 0 0 4px rgba(0,0,0,0.08)`:'none',
            transform:`scale(${1-press*0.12})` }}>↑</span>
        </div>
      </div>
      {gP>0.01 && <PresCursor x={cx} y={cy} press={press} opacity={1}/>}
    </div>
  );
}

function MTLightScene(){
  const t = window.useTime();
  const { KineticTitle, TaskList, IconField } = window.MT;

  const B = { intro:[0,3.6], prompt:[3.6,8.2], tasks:[8.2,13.0], apps:[13.0,18.5] };

  const tasks = [
    { text:'Connecting to the data warehouse', tag:'live', color:'#3a7' },
    { text:'Pulling the latest regional figures', tag:'12 sources', color:'#b0552f' },
    { text:'Rebuilding the revenue model', color:'#37a' },
    { text:'Charting revenue by region', color:'#a3a' },
    { text:'Verifying totals against source', color:'#888' },
  ];
  // app constellation positions (canvas px)
  const apps = [
    {label:'A',x:360,y:230,color:'#e0683a'},{label:'B',x:620,y:170,color:'#3a7bd0'},
    {label:'C',x:1320,y:210,color:'#2aa37a'},{label:'D',x:1560,y:300,color:'#d04a8a'},
    {label:'E',x:300,y:520,color:'#7a5cd0'},{label:'F',x:250,y:800,color:'#d0a03a'},
    {label:'G',x:560,y:880,color:'#3aa0c0'},{label:'H',x:1380,y:860,color:'#5aa03a'},
    {label:'I',x:1620,y:640,color:'#c0503a'},{label:'J',x:1080,y:900,color:'#3a6ad0'},
    {label:'K',x:760,y:300,color:'#444'},{label:'L',x:1200,y:300,color:'#d07a3a'},
  ];

  return (
    <div style={{ position:'absolute', inset:0, background:LP.bg, overflow:'hidden' }}>
      {/* BEAT 1 — soft serif headline */}
      <div style={{ position:'absolute', inset:0, opacity:fade(t,...B.intro,0.6,0.7) }}>
        <KineticTitle t={t} start={0.3} kicker="Meet Orbit" lines={['Your workspace,','in motion.']}
          soft={true} uppercase={false} weight={400} size={104}
          color={LP.text} accent={LP.accent} display={LP.serif} mono={LP.mono} y="46%"/>
      </div>

      {/* BEAT 2 — prompt card + typewriter + cursor */}
      <div style={{ position:'absolute', inset:0, opacity:fade(t,...B.prompt,0.6,0.7) }}>
        <PromptCard t={t} start={B.prompt[0]+0.2} typed={true}/>
      </div>

      {/* BEAT 3 — streaming task list */}
      <div style={{ position:'absolute', inset:0, opacity:fade(t,...B.tasks,0.6,0.7),
        display:'flex', flexDirection:'column', alignItems:'flex-start',
        justifyContent:'center', paddingLeft:360 }}>
        <div style={{ fontFamily:LP.mono, fontSize:16, letterSpacing:'0.3em', color:LP.accent,
          textTransform:'uppercase', marginBottom:34 }}>Orbit is working</div>
        <TaskList t={t} start={B.tasks[0]+0.3} stagger={0.62} items={tasks}
          color={LP.text} dim={LP.dim} font={LP.ui} mono={LP.mono} size={26} gap={22}/>
      </div>

      {/* BEAT 4 — icon constellation */}
      <div style={{ position:'absolute', inset:0, opacity:EZ.outCubic(S(t,B.apps[0],B.apps[0]+0.7)) }}>
        <IconField t={t} start={B.apps[0]+0.2} items={apps}
          headline={'Connect to thousands of apps'} color={LP.text} accent={LP.dim} display={LP.serif}/>
      </div>
    </div>
  );
}

function MTLightApp(){
  return (
    <Stage width={1920} height={1080} duration={18.5} background={LP.bg}
      persistKey="mt:light" loop={true} autoplay={true}>
      <MTLightScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<MTLightApp/>);
