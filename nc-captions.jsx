// nc-captions.jsx
// The narrating annotation layer — premium "demo video" caption cards that
// glide in/out over the UI. Driven by a schedule of cues per direction.

function easeIO(t){ return t<0.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2; }
function easeOut(t){ return 1-Math.pow(1-t,3); }

// A single caption card. Premium glass pill: accent dot + kicker + line,
// with a thin progress bar tying it to "what's about to happen".
function Caption({ cue, time }) {
  const { start, end, kicker, text, x, y, align = 'left', accent } = cue;
  const inDur = 0.55, outDur = 0.5;
  const t = time - start;
  const dur = end - start;
  if (t < -0.05 || t > dur + 0.05) return null;

  let o = 1, ty = 0, blur = 0;
  if (t < inDur) { const p = easeOut(clamp(t/inDur,0,1)); o = p; ty = (1-p)*22; blur = (1-p)*8; }
  else if (t > dur - outDur) { const p = easeIO(clamp((t-(dur-outDur))/outDur,0,1)); o = 1-p; ty = -p*14; }

  const prog = clamp(t/dur, 0, 1);
  const ac = accent || NC.cyan;
  const tx = align === 'center' ? '-50%' : align === 'right' ? '-100%' : '0';

  return (
    <div style={{
      position:'absolute', left:x, top:y,
      transform:`translate(${tx}, ${ty}px)`, opacity:o,
      filter: blur ? `blur(${blur}px)` : 'none',
      willChange:'transform,opacity', maxWidth:560,
    }}>
      <div style={{
        background: cue.solid ? 'rgba(8,11,13,0.94)' : 'rgba(10,14,17,0.72)', backdropFilter:'blur(16px)',
        border:`1px solid ${NC.hairline}`, borderRadius:18,
        padding:'18px 24px 16px', boxShadow:'0 26px 60px -24px rgba(0,0,0,0.85)',
      }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom: kicker?10:0 }}>
          <span style={{ width:9, height:9, borderRadius:999, background:ac,
            boxShadow:`0 0 12px ${ac}`, flexShrink:0 }}/>
          {kicker && <span style={{ fontFamily:NC.mono, fontSize:13, letterSpacing:'0.22em',
            textTransform:'uppercase', color:NC.textDim, fontWeight:600 }}>{kicker}</span>}
        </div>
        <div style={{ fontFamily:NC.display, fontWeight:600, fontSize:34, lineHeight:1.18,
          color:NC.text, letterSpacing:'-0.015em', textWrap:'pretty' }}>{text}</div>
        <div style={{ marginTop:16, height:3, borderRadius:2, background:'rgba(255,255,255,0.08)',
          overflow:'hidden' }}>
          <div style={{ height:'100%', width:`${prog*100}%`, background:ac, borderRadius:2 }}/>
        </div>
      </div>
    </div>
  );
}

// Optional soft cursor that glides between targets (used by Breadth Sweep).
function Cursor({ pos }) {
  if (!pos || pos.o <= 0) return null;
  return (
    <div style={{ position:'absolute', left:pos.x, top:pos.y, opacity:pos.o,
      transform:'translate(-4px,-2px)', pointerEvents:'none', willChange:'transform,opacity',
      filter:'drop-shadow(0 4px 10px rgba(0,0,0,0.6))' }}>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#f3f6f7" stroke="#0a0e11" strokeWidth="1.4">
        <path d="M4 2l6 16 2.5-6.2L18.5 9 4 2z"/>
      </svg>
      {pos.tap > 0 && <span style={{ position:'absolute', left:-2, top:-2, width:26, height:26,
        borderRadius:999, border:`2px solid ${NC.cyan}`,
        transform:`scale(${1+pos.tap*1.8})`, opacity:1-pos.tap }}/>}
    </div>
  );
}

// Renders the whole caption layer from a cue list + current time.
function CaptionLayer({ cues = [], time, cursor }) {
  return (
    <div style={{ position:'absolute', inset:0, pointerEvents:'none' }}>
      {cues.map((c,i)=>(<Caption key={i} cue={c} time={time} />))}
      <Cursor pos={cursor} />
    </div>
  );
}

Object.assign(window, { Caption, Cursor, CaptionLayer, easeIO, easeOut });
