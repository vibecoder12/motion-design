// nc-audio.jsx
// Audio layer for the film. Visuals are the master clock; audio locks to the
// master time with rare drift-correction (so VO never stutters). Works with or
// without files present — if an mp3 is missing, that track simply no-ops.
//
// Expected files (drop in, no code change needed):
//   assets/audio/vo.mp3      one continuous voiceover for the whole film
//   assets/audio/music.mp3   instrumental bed (~45s)
//   assets/audio/whoosh.mp3  soft transition between scenes
//   assets/audio/click.mp3   UI tick on the Click → Article beat
//   assets/audio/riser.mp3   gentle riser into the Capabilities montage

// scene-boundary timings (must match the sequence layout in nc-app.jsx)
const SEQ_MARKS = { pulse:4.6, click:15.0, caps:23.9, total:41.4 };

// scheduled one-shot SFX cues (absolute seconds)
const SFX_CUES = [
  { t:4.6,  k:'whoosh' },
  { t:15.0, k:'whoosh' },
  { t:18.5, k:'click' },
  { t:23.0, k:'riser' },
  { t:23.9, k:'whoosh' },
];

const VOL = { vo:1.0, music:0.147, whoosh:0.4, click:0.5, riser:0.35 };

function AudioEngine({ time, playing, started, muted, onAvail }) {
  const voRef    = React.useRef(null);
  const musicRef = React.useRef(null);
  const sfxRefs  = { whoosh:React.useRef(null), click:React.useRef(null), riser:React.useRef(null) };
  const prevRef  = React.useRef(0);
  const startedOnce = React.useRef(false);

  // begin playback on first start
  React.useEffect(()=>{
    if (!started || startedOnce.current) return;
    startedOnce.current = true;
    [voRef.current, musicRef.current].forEach(a=>{
      if (!a) return;
      try { a.currentTime = Math.max(0, time); a.play().catch(()=>{}); } catch {}
    });
  }, [started]);

  // lock VO tightly to the visual master clock; music plays freely as a bed
  // (ambient — never seek-corrected, which also avoids stalls on streams whose
  // duration is unknown). Music just follows play/pause.
  React.useEffect(()=>{
    if (!started) return;
    const vo = voRef.current;
    if (vo && vo.readyState >= 1) {
      if (Math.abs(vo.currentTime - time) > 0.28) { try { vo.currentTime = time; } catch {} }
      if (playing && vo.paused) vo.play().catch(()=>{});
      if (!playing && !vo.paused) vo.pause();
    }
    const m = musicRef.current;
    if (m) {
      if (playing && m.paused) m.play().catch(()=>{});
      if (!playing && !m.paused) m.pause();
    }
  }, [time, playing, started]);

  // one-shot SFX scheduling
  React.useEffect(()=>{
    if (!started || !playing) { prevRef.current = time; return; }
    const prev = prevRef.current;
    const wrapped = time < prev - 1; // looped or replayed
    if (wrapped) {
      const m = musicRef.current;
      if (m) { try { m.currentTime = 0; } catch {} }
    } else {
      SFX_CUES.forEach(c=>{
        if (prev < c.t && time >= c.t) {
          const a = sfxRefs[c.k].current;
          if (a) { try { a.currentTime = 0; a.play().catch(()=>{}); } catch {} }
        }
      });
    }
    prevRef.current = time;
  }, [time, playing, started]);

  // mute
  React.useEffect(()=>{
    [voRef, musicRef, ...Object.values(sfxRefs)].forEach(r=>{ if (r.current) r.current.muted = muted; });
  }, [muted]);

  const set = (r, key, loop=false)=> (el)=>{
    r.current = el;
    if (el){ el.volume = VOL[key]; el.loop = loop; el.muted = muted;
      el.addEventListener('canplay', ()=> onAvail && onAvail(true), { once:true }); }
  };

  const A = (window.NC_AUDIO || {});
  return (
    <div style={{ position:'absolute', width:0, height:0, overflow:'hidden' }} aria-hidden="true">
      <audio ref={set(voRef,'vo',false)}       src={A.vo     || "assets/audio/vo.mp3"}     preload="auto"></audio>
      <audio ref={set(musicRef,'music',true)} src={A.music  || "assets/audio/music.mp3"}  preload="auto"></audio>
      <audio ref={set(sfxRefs.whoosh,'whoosh')} src={A.whoosh || "assets/audio/whoosh.wav"} preload="auto"></audio>
      <audio ref={set(sfxRefs.click,'click')}   src={A.click  || "assets/audio/click.wav"}  preload="auto"></audio>
      <audio ref={set(sfxRefs.riser,'riser')}   src={A.riser  || "assets/audio/riser.wav"}  preload="auto"></audio>
    </div>
  );
}

// branded click-to-start overlay
function PlayOverlay({ onPlay }) {
  return (
    <div onClick={onPlay} style={{
      position:'absolute', inset:0, zIndex:80, cursor:'pointer',
      background:'radial-gradient(120% 90% at 50% 45%, rgba(8,11,14,0.88), rgba(3,5,7,0.97))',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      fontFamily:NC.ui }}>
      <div style={{ fontFamily:NC.display, fontWeight:800, fontSize:54, letterSpacing:'0.01em',
        display:'flex', gap:16, marginBottom:40 }}>
        <span style={{ color:NC.cyan }}>NATURAL</span><span style={{ color:NC.amber }}>CURRENCY</span>
      </div>
      <div style={{ position:'relative', width:104, height:104, display:'flex',
        alignItems:'center', justifyContent:'center' }}>
        <span style={{ position:'absolute', inset:0, borderRadius:'50%',
          border:`1px solid ${NC.cyan}55`, animation:'ncpulse 2.4s ease-out infinite' }}/>
        <div style={{ width:84, height:84, borderRadius:'50%',
          background:NC.cyan, display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:`0 0 50px -6px ${NC.cyan}aa` }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#04161a"
            style={{ marginLeft:5 }}><path d="M7 4.5v15l13-7.5z"/></svg>
        </div>
      </div>
      <div style={{ fontFamily:NC.mono, fontSize:15, letterSpacing:'0.34em', textTransform:'uppercase',
        color:NC.textDim, marginTop:34 }}>Play with sound</div>
      <style>{`@keyframes ncpulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(2.1);opacity:0}}`}</style>
    </div>
  );
}

// small persistent audio control (replay + mute) bottom-right
function AudioControls({ muted, onMute, onReplay }) {
  const btn = { width:42, height:42, borderRadius:999, cursor:'pointer',
    display:'flex', alignItems:'center', justifyContent:'center',
    background:'rgba(12,16,19,0.82)', backdropFilter:'blur(14px)',
    border:`1px solid ${NC.hairline}`, color:NC.text };
  return (
    <div style={{ position:'absolute', right:26, bottom:96, zIndex:70, display:'flex', gap:10 }}>
      <button onClick={onReplay} title="Replay" style={btn}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
      </button>
      <button onClick={onMute} title={muted?'Unmute':'Mute'} style={btn}>
        {muted ? (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H2v6h4l5 4z"/><path d="m23 9-6 6M17 9l6 6"/></svg>
        ) : (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14"/></svg>
        )}
      </button>
    </div>
  );
}

Object.assign(window, { AudioEngine, PlayOverlay, AudioControls, SFX_CUES, SEQ_MARKS });
