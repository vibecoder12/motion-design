// frondex-audio.jsx — audio layer for the Frondex film.
// Visuals are the master clock; VO locks tight (drift-correct >0.28s → seek),
// music plays free as a low bed, SFX are scheduled one-shots. Works with or
// without files: a missing track simply no-ops.
//
// Sources resolve from window.FX_AUDIO (base64; SFX inlined in frondex-audio-data.js)
// → fallback to assets/audio/*. Drop in for VO + music (NOT inlined):
//   assets/audio/vo.mp3      one continuous voiceover for the whole film (see VO Script)
//   assets/audio/music.mp3   calm instrumental bed (~33s+)
// SFX (synthesized, already inlined): whoosh · send · resolve · riser.

// scene boundaries of the current cut (abs s) — keep in sync with frondex-film.jsx
const FX_SEQ_MARKS = { ask:3.2, cards:17.5, caps:22.8, outro:28.1, total:32.3 };

// scheduled one-shot SFX (absolute seconds, tuned to the cut)
const FX_SFX_CUES = [
  { t:3.2,  k:'whoosh' },   // open → ask dissolve
  { t:9.2,  k:'send'   },   // query submitted
  { t:17.5, k:'whoosh' },   // ask → cards dissolve
  { t:22.8, k:'whoosh' },   // cards → caps dissolve
  { t:23.6, k:'riser'  },   // build into coverage
  { t:24.8, k:'resolve'},   // coverage score lands
  { t:28.1, k:'whoosh' },   // caps → outro dissolve
];

// subtle by design (light register)
const FX_VOL = { vo:1.0, music:0.15, whoosh:0.32, send:0.4, resolve:0.34, riser:0.26 };

function FXAudioEngine({ time, playing, started, muted }) {
  const voRef    = React.useRef(null);
  const musicRef = React.useRef(null);
  const sfxRefs  = { whoosh:React.useRef(null), send:React.useRef(null),
                     resolve:React.useRef(null), riser:React.useRef(null) };
  const prevRef  = React.useRef(0);
  const startedOnce = React.useRef(false);

  // begin playback on first start (user gesture)
  React.useEffect(()=>{
    if (!started || startedOnce.current) return;
    startedOnce.current = true;
    [voRef.current, musicRef.current].forEach(a=>{
      if (!a) return;
      try { a.currentTime = Math.max(0, time); a.play().catch(()=>{}); } catch {}
    });
  }, [started]);

  // VO locks tight to the visual master clock; music plays free as a bed.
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

  // one-shot SFX scheduling (fire on time-crossing; reset on loop wrap)
  React.useEffect(()=>{
    if (!started || !playing) { prevRef.current = time; return; }
    const prev = prevRef.current;
    const wrapped = time < prev - 1; // looped or replayed
    if (wrapped) {
      const m = musicRef.current; const vo = voRef.current;
      if (m) { try { m.currentTime = 0; } catch {} }
      if (vo) { try { vo.currentTime = 0; } catch {} }
    } else {
      FX_SFX_CUES.forEach(c=>{
        if (prev < c.t && time >= c.t) {
          const a = sfxRefs[c.k] && sfxRefs[c.k].current;
          if (a) { try { a.currentTime = 0; a.play().catch(()=>{}); } catch {} }
        }
      });
    }
    prevRef.current = time;
  }, [time, playing, started]);

  React.useEffect(()=>{
    [voRef, musicRef, ...Object.values(sfxRefs)].forEach(r=>{ if (r.current) r.current.muted = muted; });
  }, [muted]);

  const set = (r, key, loop=false)=> (el)=>{
    r.current = el;
    if (el){ el.volume = FX_VOL[key]; el.loop = loop; el.muted = muted; }
  };

  const A = (window.FX_AUDIO || {});
  return (
    <div style={{ position:'absolute', width:0, height:0, overflow:'hidden' }} aria-hidden="true">
      <audio ref={set(voRef,'vo',false)}        src={A.vo      || "assets/audio/vo.mp3"}     preload="auto"></audio>
      <audio ref={set(musicRef,'music',true)}   src={A.music   || "assets/audio/music.mp3"}  preload="auto"></audio>
      <audio ref={set(sfxRefs.whoosh,'whoosh')}  src={A.whoosh  || "assets/audio/whoosh.wav"}  preload="auto"></audio>
      <audio ref={set(sfxRefs.send,'send')}      src={A.send    || "assets/audio/send.wav"}    preload="auto"></audio>
      <audio ref={set(sfxRefs.resolve,'resolve')}src={A.resolve || "assets/audio/resolve.wav"} preload="auto"></audio>
      <audio ref={set(sfxRefs.riser,'riser')}    src={A.riser   || "assets/audio/riser.wav"}   preload="auto"></audio>
    </div>
  );
}

// branded click-to-start overlay (light register)
function FXPlayOverlay({ onPlay }) {
  const FX = window.FX;
  return (
    <div onClick={onPlay} style={{
      position:'absolute', inset:0, zIndex:80, cursor:'pointer',
      background:'radial-gradient(120% 90% at 50% 42%, #fbf8f1, #efe9dd 78%)',
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      fontFamily:FX.ui }}>
      <div style={{ marginBottom:42 }}><window.Wordmark size={120}/></div>
      <div style={{ position:'relative', width:104, height:104, display:'flex',
        alignItems:'center', justifyContent:'center' }}>
        <span style={{ position:'absolute', inset:0, borderRadius:'50%',
          border:`1.5px solid ${FX.green}66`, animation:'fxpulse 2.4s ease-out infinite' }}/>
        <div style={{ width:84, height:84, borderRadius:'50%', background:FX.green,
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:`0 18px 50px -10px ${FX.green}aa` }}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff"
            style={{ marginLeft:5 }}><path d="M7 4.5v15l13-7.5z"/></svg>
        </div>
      </div>
      <div style={{ fontFamily:FX.mono, fontSize:14, letterSpacing:'0.34em', textTransform:'uppercase',
        color:FX.dim, marginTop:34 }}>Play with sound</div>
      <style>{`@keyframes fxpulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(2.1);opacity:0}}`}</style>
    </div>
  );
}

// small persistent control (replay + mute), bottom-right
function FXAudioControls({ muted, onMute, onReplay }) {
  const FX = window.FX;
  const btn = { width:42, height:42, borderRadius:999, cursor:'pointer',
    display:'flex', alignItems:'center', justifyContent:'center',
    background:'rgba(255,255,255,0.82)', backdropFilter:'blur(14px)',
    border:`1px solid ${FX.border}`, color:FX.text, boxShadow:'0 4px 16px -6px rgba(0,0,0,0.25)' };
  return (
    <div style={{ position:'absolute', right:26, bottom:26, zIndex:70, display:'flex', gap:10 }}>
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

Object.assign(window, { FXAudioEngine, FXPlayOverlay, FXAudioControls, FX_SFX_CUES, FX_SEQ_MARKS });
