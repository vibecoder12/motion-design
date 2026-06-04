// nc-app.jsx
// Orchestration + sequencer.
//
// ARCHITECTURE
//  • Every section is a "scene": { id, name, short, duration, render() }.
//    Add a section  ->  add one entry to SCENES (below). Nothing else.
//  • A "sequence" is an ordered list of enabled scene ids. Scenes play
//    back-to-back with a short dissolve. Toggle / reorder in the Director
//    panel to combine or swap sections. Any scene can be "soloed" to preview
//    it alone.
//  • The animations.jsx <Stage> is the master clock/scrubber/scaler. A small
//    <Bridge> exposes the playhead + seek to the (out-of-Stage) Director.

const TRANS = 0.6; // dissolve length between scenes (s)
const smooth = (t)=> window.Easing.easeInOutCubic(window.clamp(t,0,1));

// analysis beat = screen + caption layer, driven by a direction's build()
function Scene({ build }) {
  const time = window.useTime();
  const { s, cues, cursor } = build(time);
  return (<><AnalysisScreen s={s} /><CaptionLayer cues={cues} time={time} cursor={cursor} /></>);
}

// ── scene registry ───────────────────────────────────────────────────────────
const SCENES = [
  { id:'intro', name:'Introducing',     short:'Intro',  duration:5.2, render:()=> <IntroScene /> },
  { id:'A',     name:'Analysis · Pulse', short:'Pulse',  duration:11.0, render:()=> <Scene build={DIR_A.build} /> },
  { id:'B',     name:'Analysis · Sweep', short:'Sweep',  duration:DIR_B.duration, render:()=> <Scene build={DIR_B.build} /> },
  { id:'C',     name:'Analysis · Editorial', short:'Editorial', duration:DIR_C.duration, render:()=> <Scene build={DIR_C.build} /> },
  { id:'click', name:'Click → Article', short:'Click-in', duration:9.5, render:()=> <ClickThroughScene /> },
  { id:'caps',  name:'Capabilities Summary', short:'Summary', duration:17.5, render:()=> <CapabilitiesScene /> },
];
const SCENE = Object.fromEntries(SCENES.map(s=>[s.id,s]));

function buildLayout(list){
  const starts=[]; let t=0;
  list.forEach((sc,i)=>{ starts.push(t); t += sc.duration - (i<list.length-1?TRANS:0); });
  return { starts, total: t, list };
}

// ── a single beat, time-shifted into its own local clock ──────────────────────
function Beat({ scene, localTime, duration, opacity, playing }) {
  const TC = window.TimelineContext;
  const value = React.useMemo(()=>({ time:localTime, duration, playing }), [localTime, duration, playing]);
  return (
    <div style={{ position:'absolute', inset:0, opacity, willChange:'opacity' }}>
      <TC.Provider value={value}>{scene.render()}</TC.Provider>
    </div>
  );
}

// ── plays an ordered list of scenes with dissolves ───────────────────────────
function Sequencer({ layout }) {
  const { time, playing } = window.useTimeline();
  const { starts, list } = layout;
  const active = [];
  list.forEach((sc,i)=>{
    const start = starts[i], end = start + sc.duration;
    if (time >= start - 0.001 && time <= end + 0.001) {
      const lt = time - start;
      const op = (i>0 && lt < TRANS) ? smooth(lt/TRANS) : 1;
      active.push({ sc, i, lt, op });
    }
  });
  if (active.length === 0 && list.length) { // before first / after last guard
    const sc = list[0]; active.push({ sc, i:0, lt:window.clamp(time,0,sc.duration), op:1 });
  }
  return (<>{active.map(a=>(
    <Beat key={a.sc.id} scene={a.sc} localTime={a.lt} duration={a.sc.duration} opacity={a.op} playing={playing} />
  ))}</>);
}

// solo: master clock == the scene's local clock
function Solo({ scene }) {
  const { playing } = window.useTimeline();
  const time = window.useTime();
  return <Beat scene={scene} localTime={time} duration={scene.duration} opacity={1} playing={playing} />;
}

// bridge: surfaces master time + transport controls to siblings outside Stage
function Bridge({ onTick, onReady }) {
  const { time, playing, setTime, setPlaying } = window.useTimeline();
  React.useEffect(()=>{ onReady({ setTime, setPlaying }); }, [setTime, setPlaying, onReady]);
  React.useEffect(()=>{ onTick(time, playing); }, [time, playing, onTick]);
  return null;
}

// ── Director panel (review tool — combine / reorder / swap / solo) ────────────
function Director({ all, order, enabled, solo, masterTime, total, layout,
                    onToggle, onReorder, onSolo, onSeek, onPresent, collapsed, setCollapsed }) {
  const [editing, setEditing] = React.useState(false);
  const [drag, setDrag] = React.useState(null);
  const seq = order.map(id=>SCENE[id]).filter(s=>enabled[s.id]);

  // active chapter (for highlight)
  let activeIdx = 0;
  for (let i=0;i<layout.list.length;i++){ if (masterTime >= layout.starts[i]-0.001) activeIdx = i; }

  if (collapsed) {
    return (
      <button onClick={()=>setCollapsed(false)} style={ctrlTab}>
        <span style={{ fontFamily:NC.mono, fontSize:12, letterSpacing:'0.2em' }}>DIRECTOR</span>
        <Chevron dir="down" />
      </button>
    );
  }

  return (
    <div style={dirWrap}>
      <div style={dirBar}>
        <div style={{ display:'flex', alignItems:'center', gap:10, flexShrink:0 }}>
          <span style={{ width:9, height:9, borderRadius:2, background:NC.cyan }}/>
          <span style={{ fontFamily:NC.mono, fontSize:12, letterSpacing:'0.18em', color:NC.text }}>
            {solo ? 'SOLO' : 'SEQUENCE'}
          </span>
        </div>

        {solo ? (
          <div style={{ flex:1, display:'flex', alignItems:'center', gap:14 }}>
            <span style={{ fontFamily:NC.ui, fontSize:15, fontWeight:600, color:NC.text }}>{SCENE[solo].name}</span>
            <button onClick={()=>onSolo(null)} style={miniBtn}>Exit solo</button>
          </div>
        ) : (
          <div style={{ flex:1, position:'relative', display:'flex', gap:4, height:46 }}>
            {seq.length===0 && <span style={{ color:NC.textDim, fontFamily:NC.ui, fontSize:14, alignSelf:'center' }}>No sections enabled — add one in Edit.</span>}
            {seq.map((sc)=>{
              const li = layout.list.indexOf(sc);
              const on = li===activeIdx;
              return (
                <button key={sc.id} onClick={()=>onSeek(Math.max(0, layout.starts[li]+0.02))}
                  style={{ ...chapSeg, flexGrow:sc.duration, flexBasis:0,
                    background:on?NC.cyan:'rgba(255,255,255,0.05)',
                    color:on?'#04161a':NC.text, borderColor:on?'transparent':NC.hairline }}>
                  <span style={{ fontFamily:NC.ui, fontWeight:700, fontSize:13, whiteSpace:'nowrap',
                    overflow:'hidden', textOverflow:'ellipsis' }}>{sc.short}</span>
                  <span style={{ fontFamily:NC.mono, fontSize:11, opacity:0.7 }}>{sc.duration}s</span>
                </button>
              );
            })}
            {seq.length>0 && <div id="nc-playhead" style={{ position:'absolute', top:-3, bottom:-3,
              left:`${(masterTime/Math.max(total,0.001))*100}%`, width:2, background:'#fff',
              boxShadow:'0 0 8px rgba(255,255,255,0.7)', borderRadius:2, pointerEvents:'none' }}/>}
          </div>
        )}

        <div style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <button onClick={onPresent} style={{ ...miniBtn, display:'flex', alignItems:'center', gap:8,
            background:'#ff5a5a', color:'#fff', border:'1px solid #ff6b6b55' }}>
            <span style={{ width:9, height:9, borderRadius:999, background:'#fff' }}/>
            Present / Record
          </button>
          <button onClick={()=>setEditing(e=>!e)} style={{ ...miniBtn, background: editing?NC.cyan:'rgba(255,255,255,0.06)', color: editing?'#04161a':NC.text }}>Edit</button>
          <button onClick={()=>setCollapsed(true)} style={iconBtnS}><Chevron dir="up" /></button>
        </div>
      </div>

      {editing && (
        <div style={editTray}>
          <div style={{ fontFamily:NC.mono, fontSize:11, letterSpacing:'0.16em', color:NC.textDim, marginBottom:10 }}>
            DRAG TO REORDER · TOGGLE TO INCLUDE · SOLO TO PREVIEW ALONE
          </div>
          {order.map((id, idx)=>{
            const sc = SCENE[id]; const inc = enabled[id];
            return (
              <div key={id} draggable
                onDragStart={()=>setDrag(idx)}
                onDragOver={(e)=>e.preventDefault()}
                onDrop={()=>{ if(drag!=null && drag!==idx) onReorder(drag, idx); setDrag(null); }}
                style={{ ...editRow, opacity: drag===idx?0.4:1 }}>
                <span style={{ cursor:'grab', color:NC.textFaint, fontSize:16, letterSpacing:'-2px' }}>⠿</span>
                <button onClick={()=>onToggle(id)} title={inc?'Included':'Excluded'} style={{
                  width:34, height:20, borderRadius:999, border:'none', cursor:'pointer', position:'relative',
                  background: inc?NC.cyan:'rgba(255,255,255,0.12)', flexShrink:0 }}>
                  <span style={{ position:'absolute', top:2, left: inc?16:2, width:16, height:16,
                    borderRadius:999, background:'#fff', transition:'left 140ms' }}/>
                </button>
                <span style={{ flex:1, fontFamily:NC.ui, fontSize:14, fontWeight:600,
                  color: inc?NC.text:NC.textFaint }}>{sc.name}</span>
                <span style={{ fontFamily:NC.mono, fontSize:12, color:NC.textDim }}>{sc.duration}s</span>
                <button onClick={()=>onSolo(solo===id?null:id)} style={{ ...miniBtn, padding:'5px 12px',
                  background: solo===id?NC.amber:'rgba(255,255,255,0.06)', color: solo===id?'#1a1205':NC.text }}>
                  {solo===id?'Soloing':'Solo'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
function Chevron({ dir }){ const r = dir==='up'?'180deg':'0deg';
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"
    strokeLinecap="round" strokeLinejoin="round" style={{ transform:`rotate(${r})` }}><path d="M6 9l6 6 6-6"/></svg>; }

// ── App ───────────────────────────────────────────────────────────────────────
const LS = {
  get(k,d){ try{ const v=localStorage.getItem(k); return v==null?d:JSON.parse(v); }catch{ return d; } },
  set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch{} },
};

// Present / record shell: clean film, with a Play (watch) and Record (capture) gate.
function PresentMode({ layout, duration, onTick, onReady, masterTime, masterPlaying,
                       started, muted, startFilm, ctrlRef, setStarted, canExit, onExit, recordHref }) {
  const [status, setStatus] = React.useState('idle'); // idle | recording | done
  const [note, setNote] = React.useState('');

  const resetAndPlay = ()=>{ ctrlRef.current.setTime(0); ctrlRef.current.setPlaying(true); setStarted(true); };

  const startRecord = async ()=>{
    setNote('');
    const res = await window.recordFilm({
      durationMs: duration*1000,
      resetAndPlay,
      onState: (s)=> setStatus(s),
    });
    if (res.ok) { setStatus('done'); setNote('Saved as .' + res.ext); }
    else { setStatus('idle'); setNote(res.error || 'Recording failed.'); }
  };

  const showGate = !started && status==='idle';

  // Build the recorder-tab URL from the CURRENT location so the preview's
  // auth token (?t=…) carries over — a bare relative link loses it and the
  // new tab errors with "preview token required".
  const recHref = React.useMemo(()=>{
    if (!recordHref) return null;
    try { return new URL(recordHref + window.location.search, window.location.href).href; }
    catch { return recordHref; }
  }, [recordHref]);

  return (
    <div style={{ position:'absolute', inset:0, background:'#000' }}>
      <Stage key={'present'} width={1920} height={1080} duration={duration}
        background={NC.bg} persistKey={'nc:present'} loop={false} autoplay={started} chrome={false}>
        <Bridge onTick={onTick} onReady={onReady} />
        <Sequencer layout={layout} />
      </Stage>
      <AudioEngine time={masterTime} playing={masterPlaying} started={started} muted={muted} />

      {showGate && (
        <div style={{ position:'absolute', inset:0, zIndex:80,
          background:'radial-gradient(120% 90% at 50% 45%, rgba(8,11,14,0.9), rgba(3,5,7,0.98))',
          display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
          fontFamily:NC.ui, cursor:'default' }}>
          <div style={{ fontFamily:NC.display, fontWeight:800, fontSize:50, letterSpacing:'0.01em',
            display:'flex', gap:15, marginBottom:46 }}>
            <span style={{ color:NC.cyan }}>NATURAL</span><span style={{ color:NC.amber }}>CURRENCY</span>
          </div>
          <div style={{ display:'flex', gap:22 }}>
            <button onClick={startFilm} style={gateBtn(false)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>
              Play
            </button>
            {recHref ? (
              <a href={recHref} target="_blank" rel="noopener" style={{ ...gateBtn(true), textDecoration:'none' }}>
                <span style={{ width:13, height:13, borderRadius:999, background:'#fff' }}/>
                Record video
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft:2 }}>
                  <path d="M7 17 17 7M8 7h9v9"/></svg>
              </a>
            ) : (
              <button onClick={startRecord} style={gateBtn(true)}>
                <span style={{ width:13, height:13, borderRadius:999, background:'#fff' }}/>
                Record video
              </button>
            )}
          </div>
          <div style={{ fontFamily:NC.mono, fontSize:14, letterSpacing:'0.06em', color:NC.textDim,
            marginTop:30, maxWidth:600, textAlign:'center', lineHeight:1.6 }}>
            {recHref
              ? <>Record opens a <b style={{color:NC.text}}>clean full-page recorder</b> in a new tab — best quality. Play previews here.</>
              : <>Record → choose <b style={{color:NC.text}}>“This Tab”</b> and allow. The film plays once and downloads automatically with sound.</>}
          </div>
          {note && <div style={{ color:NC.amber, fontFamily:NC.ui, fontSize:15, marginTop:18 }}>{note}</div>}
          {canExit && <button onClick={onExit} style={{ ...gateBtn(false), marginTop:34,
            padding:'10px 22px', fontSize:15, border:`1px solid ${NC.hairline}`, color:NC.textDim }}>
            ← Back to editor (Esc)
          </button>}
        </div>
      )}

      {status==='recording' && !started && (
        <div style={{ position:'absolute', inset:0, zIndex:90, background:'#000',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:NC.mono, fontSize:15, letterSpacing:'0.2em', color:NC.textDim }}>
          STARTING…
        </div>
      )}
    </div>
  );
}
function gateBtn(primary){
  return { display:'flex', alignItems:'center', gap:12, cursor:'pointer',
    padding:'18px 34px', borderRadius:999, fontFamily:NC.ui, fontWeight:700, fontSize:22,
    border: primary ? '1px solid #ff6b6b55' : `1px solid ${NC.cyan}`,
    background: primary ? '#ff5a5a' : 'transparent',
    color: primary ? '#fff' : NC.cyan,
    boxShadow: primary ? '0 0 40px -10px #ff5a5aaa' : 'none' };
}

function App() {
  const [order, setOrder]     = React.useState(()=> LS.get('nc:order', SCENES.map(s=>s.id)));
  const [enabled, setEnabled] = React.useState(()=> {
    const e = LS.get('nc:enabled', { intro:true, A:true, B:false, C:false, click:true, caps:true });
    if (e.caps === undefined) e.caps = true;   // migrate older stored values
    return e;
  });
  const [solo, setSolo]       = React.useState(()=> LS.get('nc:solo', null));
  const [collapsed, setCollapsed] = React.useState(false);
  const [masterTime, setMasterTime] = React.useState(0);
  const [masterPlaying, setMasterPlaying] = React.useState(false);
  const [started, setStarted] = React.useState(false);
  const [muted, setMuted]     = React.useState(false);
  const [present, setPresent] = React.useState(()=> !!window.NC_PRESENT);
  const ctrlRef = React.useRef({ setTime:()=>{}, setPlaying:()=>{} });

  React.useEffect(()=>LS.set('nc:order',order),[order]);
  React.useEffect(()=>LS.set('nc:enabled',enabled),[enabled]);
  React.useEffect(()=>LS.set('nc:solo',solo),[solo]);

  // Esc exits present mode back to the editor (not in the dedicated Player)
  React.useEffect(()=>{
    if (!present || window.NC_PRESENT) return;
    const h = (e)=>{ if (e.key==='Escape'){ setPresent(false); setStarted(false); ctrlRef.current.setPlaying(false); } };
    window.addEventListener('keydown', h);
    return ()=> window.removeEventListener('keydown', h);
  }, [present]);

  const seqList = order.map(id=>SCENE[id]).filter(s=>enabled[s.id]);
  const layout = buildLayout(seqList.length?seqList:[SCENE.intro]);
  const inSolo = solo && SCENE[solo];
  const duration = inSolo ? SCENE[solo].duration : Math.max(0.5, layout.total);
  const sig = inSolo ? 'solo:'+solo : 'seq:'+seqList.map(s=>s.id).join('-');

  const onTick = React.useCallback((t, p)=>{ setMasterTime(t); setMasterPlaying(p); }, []);
  const onReady = React.useCallback((ctrl)=>{ ctrlRef.current = ctrl; }, []);
  const seek = (t)=> ctrlRef.current.setTime(t);

  const toggle = (id)=> setEnabled(e=>({ ...e, [id]:!e[id] }));
  const reorder = (from,to)=> setOrder(o=>{ const n=[...o]; const [m]=n.splice(from,1); n.splice(to,0,m); return n; });

  const startFilm = ()=>{ ctrlRef.current.setTime(0); ctrlRef.current.setPlaying(true); setStarted(true); };
  const replay = ()=>{ ctrlRef.current.setTime(0); ctrlRef.current.setPlaying(true); };

  const showOverlay = !inSolo && !started;

  if (present) {
    const presentLayout = buildLayout(SCENES.filter(s=>['intro','A','click','caps'].includes(s.id)));
    const presentDur = Math.max(0.5, presentLayout.total);
    return (
      <PresentMode
        layout={presentLayout} duration={presentDur}
        onTick={onTick} onReady={onReady}
        masterTime={masterTime} masterPlaying={masterPlaying}
        started={started} muted={muted}
        startFilm={startFilm}
        ctrlRef={ctrlRef} setStarted={setStarted}
        canExit={!window.NC_PRESENT} onExit={()=>{ setPresent(false); setStarted(false); ctrlRef.current.setPlaying(false); }}
        recordHref={null} />
    );
  }

  return (
    <div style={{ position:'absolute', inset:0 }}>
      <Stage key={sig} width={1920} height={1080} duration={duration}
        background={NC.bg} persistKey={'nc:t:'+sig} loop={true} autoplay={inSolo ? true : started}>
        <Bridge onTick={onTick} onReady={onReady} />
        {inSolo ? <Solo scene={SCENE[solo]} /> : <Sequencer layout={layout} />}
      </Stage>
      {!inSolo && <AudioEngine time={masterTime} playing={masterPlaying} started={started} muted={muted} />}
      <Director all={SCENES} order={order} enabled={enabled} solo={solo}
        masterTime={masterTime} total={layout.total} layout={layout}
        onToggle={toggle} onReorder={reorder} onSolo={setSolo} onSeek={seek}
        onPresent={()=>{ setStarted(false); setPresent(true); }}
        collapsed={collapsed} setCollapsed={setCollapsed} />
      {!inSolo && started && <AudioControls muted={muted} onMute={()=>setMuted(m=>!m)} onReplay={replay} />}
      {showOverlay && <PlayOverlay onPlay={startFilm} />}
    </div>
  );
}

// ── control styles ─────────────────────────────────────────────────────────────
const dirWrap = { position:'absolute', top:0, left:0, right:0, zIndex:60,
  display:'flex', flexDirection:'column' };
const dirBar = { display:'flex', alignItems:'center', gap:16, padding:'12px 18px',
  background:'rgba(8,11,14,0.86)', backdropFilter:'blur(16px)',
  borderBottom:`1px solid ${NC.hairline}` };
const chapSeg = { display:'flex', flexDirection:'column', alignItems:'stretch', justifyContent:'center',
  gap:2, padding:'6px 14px', borderRadius:10, border:'1px solid', cursor:'pointer',
  minWidth:0, overflow:'hidden', transition:'background 140ms,color 140ms' };
const editTray = { padding:'14px 18px 18px', background:'rgba(8,11,14,0.92)', backdropFilter:'blur(16px)',
  borderBottom:`1px solid ${NC.hairline}`, display:'flex', flexDirection:'column', gap:8 };
const editRow = { display:'flex', alignItems:'center', gap:14, padding:'10px 14px',
  borderRadius:12, background:'rgba(255,255,255,0.03)', border:`1px solid ${NC.hairline}` };
const miniBtn = { fontFamily:NC.ui, fontSize:13, fontWeight:600, color:NC.text, cursor:'pointer',
  background:'rgba(255,255,255,0.06)', border:`1px solid ${NC.hairline}`, borderRadius:999, padding:'7px 14px' };
const iconBtnS = { display:'flex', alignItems:'center', justifyContent:'center', width:30, height:30,
  borderRadius:8, background:'rgba(255,255,255,0.06)', border:`1px solid ${NC.hairline}`, color:NC.text, cursor:'pointer' };
const ctrlTab = { position:'absolute', top:0, left:'50%', transform:'translateX(-50%)', zIndex:60,
  display:'flex', alignItems:'center', gap:10, padding:'8px 16px', color:NC.text, cursor:'pointer',
  background:'rgba(8,11,14,0.86)', backdropFilter:'blur(16px)',
  border:`1px solid ${NC.hairline}`, borderTop:'none', borderRadius:'0 0 12px 12px' };

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
