// nc-cursor.jsx
// Presentation cursor matching the reference: a chunky rounded play-triangle,
// light fill + dark teal outline + soft shadow. Plus a click ripple.
// Driven entirely by props so the scene owns the timeline.

function PresCursor({ x, y, press = 0, opacity = 1 }) {
  // press: 0..1 quick dip on click
  const sc = 1 - press * 0.16;
  return (
    <div style={{ position:'absolute', left:x, top:y, opacity,
      transform:`translate(-6px,-4px) scale(${sc})`, transformOrigin:'8px 6px',
      pointerEvents:'none', willChange:'transform,opacity', zIndex:40,
      filter:'drop-shadow(0 6px 14px rgba(0,0,0,0.45))' }}>
      <svg width="58" height="58" viewBox="0 0 58 58" fill="none">
        {/* rounded play-triangle pointer */}
        <path d="M14 9.5
                 C14 6.4 17.4 4.6 20 6.2
                 L47 23.8
                 C49.6 25.5 49.3 29.4 46.4 30.6
                 L33.7 35.9
                 L28.2 49.2
                 C27 52.1 22.8 51.9 21.8 48.9
                 L14 12
                 Z"
              fill="#eef3f4" stroke="#0c3b40" strokeWidth="3.4" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

// expanding ring at the click location
function ClickRipple({ x, y, t }) {
  // t: 0..1 progress of the ripple
  if (t <= 0 || t >= 1) return null;
  const e = window.Easing.easeOutCubic(t);
  const r = 6 + e * 46;
  return (
    <div style={{ position:'absolute', left:x, top:y, width:r*2, height:r*2,
      marginLeft:-r, marginTop:-r, borderRadius:'50%',
      border:`2.5px solid ${NC.cyan}`, opacity:(1-t)*0.9,
      pointerEvents:'none', zIndex:39 }}/>
  );
}

Object.assign(window, { PresCursor, ClickRipple });
