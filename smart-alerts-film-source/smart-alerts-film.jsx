// smart-alerts-film.jsx — the Frondex "Smart Alerts" feature film.
// Same engine as frondex-film.jsx: scenes are pure functions of time, added to
// the SCENES registry; a Sequencer shifts each scene's clock and cross-dissolves.
// Light/warm Frondex register. Scene 1 = intro (more scenes to come).

const SA = 'assets/frondex/'; const MTs = window.MT;
const Sgs = window.MT.seg, EZs = window.MT.EZ, lerps = window.MT.lerp;

// ── Glossy app-tile hero ──────────────────────────────────────────────────────
// The "f" logo presented as the Frondex product icon — a rounded glass tile.
// This is what lets us speak the native language of alerts (icon + badge + pings).
function AppTile({ size=248, radius=56 }){
  const FX = window.FX;
  return (
    <div style={{ position:'relative', width:size, height:size, borderRadius:radius,
      overflow:'hidden', background:'#efe7d6',
      boxShadow:`0 2px 2px rgba(0,0,0,0.04), 0 30px 60px -22px rgba(40,60,45,0.42), 0 8px 22px -10px rgba(0,0,0,0.22)` }}>
      <img src={SA+'f-logo.png'} alt="Frondex" draggable="false"
        style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
      {/* glassy top highlight + inset ring for a premium product-icon feel */}
      <div style={{ position:'absolute', inset:0, borderRadius:radius, pointerEvents:'none',
        boxShadow:'inset 0 1.5px 1px rgba(255,255,255,0.55), inset 0 -2px 30px rgba(20,40,25,0.16)',
        background:'linear-gradient(160deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 36%)' }}/>
      <div style={{ position:'absolute', inset:0, borderRadius:radius,
        border:'1px solid rgba(0,0,0,0.06)', pointerEvents:'none' }}/>
    </div>
  );
}

// ── Notification badge that pops onto the tile ────────────────────────────────
function AlertBadge({ p, t }){
  const FX = window.FX;
  if (p <= 0) return null;
  const s = EZs.outCubic(p);                       // pop scale-in (no bounce)
  const breathe = 1 + Math.sin(t*2.4)*0.05;        // gentle liveness
  const halo = (Math.sin(t*2.4)*0.5+0.5);          // breathing halo
  const D = 66;
  return (
    <div style={{ position:'absolute', top:-14, right:-14, width:D, height:D,
      transform:`scale(${s*breathe})`, transformOrigin:'center' }}>
      {/* breathing halo */}
      <span style={{ position:'absolute', inset:-10, borderRadius:'50%',
        border:`2px solid ${FX.green}`, opacity:0.14+halo*0.16,
        transform:`scale(${1+halo*0.28})` }}/>
      <div style={{ position:'absolute', inset:0, borderRadius:'50%', background:FX.green,
        border:'3px solid #faf8f3', display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow:`0 8px 20px -6px ${FX.green}cc` }}>
        {/* bell glyph */}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff"
          strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"
          style={{ transformOrigin:'12px 4px',
            transform:`rotate(${Math.sin(t*7)* (p>0.9? 5:0)}deg)` }}>
          <path d="M6 9a6 6 0 0 1 12 0c0 5 2.2 6.5 2.2 6.5H3.8S6 14 6 9z"/>
          <path d="M10 19a2 2 0 0 0 4 0"/>
        </svg>
      </div>
    </div>
  );
}

// ── Animated topographic background (the provided plate, brought to life) ──────
// A static image → living survey: ultra-slow drift/breath (Ken Burns), a breathing
// warm-corner glow, and faint signal rings emanating from the contour center —
// reads as active "monitoring / pinging", the heart of Smart Alerts. Reusable.
const SA_TOPO_C = { x: 806, y: 475 };   // visual center of the contour rings
function TopoBG({ t, glow=true, drift=true, pulse=true, dim=0.46, imgOpacity=0.34 }){
  const FX = window.FX;
  const sc  = 1.10 + (drift ? Math.sin(t*0.05)*0.022 : 0); // gentle breath
  const tx  = drift ? Math.sin(t*0.045)*16 : 0;            // slow horizontal flow
  const ty  = drift ? Math.cos(t*0.05)*9   : 0;
  const glowP = 0.5 + Math.sin(t*0.55)*0.5;                // breathing 0..1
  const period = 6.5;
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:'#f6efe0' }}>
      <img src={SA+'sa-bg-silk.png'} alt="" draggable="false"
        style={{ position:'absolute', left:'-8%', top:'-8%', width:'116%', height:'116%',
          objectFit:'cover', transformOrigin:'50% 50%', willChange:'transform', opacity:imgOpacity,
          transform:`translate(${tx}px,${ty}px) scale(${sc})` }}/>
      {/* cream veil — washes the plate back so it never dominates the foreground */}
      {dim>0 && <div style={{ position:'absolute', inset:0, background:`rgba(246,239,224,${dim})` }}/>}
      {/* faint signal rings emanating from the contour center */}
      {pulse && (
        <svg width="1920" height="1080" style={{ position:'absolute', inset:0 }}>
          {[0, period/2].map((off,i)=>{
            const a = ((t+off) % period) / period;            // 0..1
            const r = lerps(150, 980, a);
            const op = (1-a) * EZs.outCubic(Math.min(1, a*5)) * 0.26;
            return <circle key={i} cx={SA_TOPO_C.x} cy={SA_TOPO_C.y} r={r}
              fill="none" stroke={FX.green} strokeWidth="1.5" strokeOpacity={op}/>;
          })}
        </svg>
      )}
      {/* breathing warm-corner glow */}
      {glow && <div style={{ position:'absolute', inset:0, pointerEvents:'none', mixBlendMode:'screen',
        background:`radial-gradient(58% 54% at 82% 90%, rgba(243,150,40,${(0.10+glowP*0.14).toFixed(3)}) 0%, rgba(243,150,40,0) 60%)` }}/>}
    </div>
  );
}

// ── SCENE 1 — Intro ───────────────────────────────────────────────────────────
const SA_TILE_X = 960, SA_TILE_Y = 408;   // tile center (for rings/bloom)

// ── FlowImage — animate a still image to FLOW LIKE A RIVER (WebGL domain warp). ─
// Samples the texture through a time-evolving displacement field so the silk
// advects/morphs continuously. Washed back over a cream base + grain so it never
// dominates. (origin: waveds — "flow like a river" ref.)
function FlowImage({ src, base='#efe7d6', veil=0.46, imgOpacity=0.42, intensity=0.06, speed=0.34 }){
  const ref = React.useRef(null);
  React.useEffect(()=>{
    const cv=ref.current; if(!cv) return;
    const gl = cv.getContext('webgl') || cv.getContext('experimental-webgl');
    if(!gl){ return; }
    const compile=(type,src)=>{ const s=gl.createShader(type); gl.shaderSource(s,src); gl.compileShader(s); return s; };
    const vs=compile(gl.VERTEX_SHADER, 'attribute vec2 p; varying vec2 uv; void main(){ uv=vec2((p.x+1.0)*0.5,(1.0-p.y)*0.5); gl_Position=vec4(p,0.0,1.0); }');
    const fs=compile(gl.FRAGMENT_SHADER, [
      'precision highp float; varying vec2 uv; uniform sampler2D tex; uniform float t; uniform float k;',
      'void main(){',
      '  vec2 p = uv*0.92 + 0.04;',                 // slight zoom so clamp edges never show
      '  float a = t;',
      '  vec2 q = vec2( sin(p.y*4.0 + a) + sin(p.x*3.0 - a*0.6),',
      '                 cos(p.x*3.5 - a*0.8) + sin(p.y*2.5 + a*0.7) );',
      '  vec2 r = vec2( sin((p.y + q.y*0.12)*5.5 + a*0.9),',
      '                 cos((p.x + q.x*0.12)*4.7 - a*0.7) );',
      '  vec2 disp = (q*0.6 + r*0.4) * k;',
      '  disp += vec2(0.5, 0.32) * k * 0.6;',        // bias the drift diagonally (river direction)
      '  gl_FragColor = texture2D(tex, p + disp);',
      '}'
    ].join('\n'));
    const prog=gl.createProgram(); gl.attachShader(prog,vs); gl.attachShader(prog,fs); gl.linkProgram(prog); gl.useProgram(prog);
    const buf=gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER,buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const loc=gl.getAttribLocation(prog,'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
    const uT=gl.getUniformLocation(prog,'t'), uK=gl.getUniformLocation(prog,'k');
    const tex=gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D,tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([239,231,214,255]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    const img=new Image(); img.crossOrigin='anonymous'; img.src=src;
    img.onload=()=>{ gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img); };
    let raf; const t0=performance.now();
    const draw=(now)=>{ const tt=((now-t0)/1000)*speed;
      gl.uniform1f(uT,tt); gl.uniform1f(uK,intensity);
      gl.drawArrays(gl.TRIANGLES,0,6); raf=requestAnimationFrame(draw); };
    raf=requestAnimationFrame(draw);
    return ()=>{ cancelAnimationFrame(raf); };
  },[src]);
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', background:base }}>
      <canvas ref={ref} width={1280} height={720}
        style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:imgOpacity }}/>
      <div style={{ position:'absolute', inset:0, background:`rgba(246,239,224,${veil})` }}/>
      <MTs.PaperGrain opacity={0.1} halftone={false} blend="multiply" color="#3a3128"/>
    </div>
  );
}

// gradient-filled spectrum title with a rise+fade reveal (background-clip text)
function SpectrumTitle({ p, text, size=124 }){
  return (
    <div style={{ fontFamily:window.FX.ui, fontWeight:800, fontSize:size, letterSpacing:'-0.035em',
      lineHeight:1.06, whiteSpace:'nowrap', display:'inline-block',
      background:'linear-gradient(100deg,#1c8a45 0%,#16a98f 26%,#2f6fd0 48%,#7b3fa0 70%,#c2502a 100%)',
      WebkitBackgroundClip:'text', backgroundClip:'text', color:'transparent', WebkitTextFillColor:'transparent',
      opacity:p, transform:`translateY(${(1-p)*40}px)`,
      filter:'drop-shadow(0 8px 22px rgba(40,60,45,0.16))' }}>{text}</div>
  );
}

function SceneIntro(){
  const t = window.useTime(); const FX = window.FX;

  // entrance: focus-pull + scale settle of the app tile
  const inP   = EZs.outCubic(Sgs(t, 0.35, 1.4));
  const tileScale = lerps(0.82, 1, inP);
  const tileY     = (1-inP)*34;
  const tileBlur  = (1-inP)*9;

  // alert badge pop
  const badgeP = Sgs(t, 1.55, 2.0);

  // pulse rings — start with the badge, then keep pinging (always monitoring)
  const fires = [1.7, 2.7, 3.7, 4.7, 5.7, 6.7];

  // text reveals
  const subP = EZs.outCubic(Sgs(t, 4.15, 5.0));

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>


      {/* entrance bloom + a soft green flare on the alert ping */}
      <MTs.Bloom t={t} fires={[0.4]} color="#7bb89a" x="50%" y="37.8%" maxR={980} peak={0.34} life={1.6}/>
      <MTs.Bloom t={t} fires={[1.7]} color={FX.green} x="50%" y="37.8%" maxR={680} peak={0.16} life={1.7}/>

      {/* signal pulse rings emanating from the mark */}
      <MTs.PulseRings t={t} fires={fires} x={SA_TILE_X} y={SA_TILE_Y} color={FX.green}
        maxR={600} life={2.6}/>

      {/* hero — full frondex wordmark, RGB-split chromatic resolve (catalog: ChromaticImage) */}
      <div style={{ position:'absolute', left:'50%', top:SA_TILE_Y, transform:'translate(-50%,-50%)',
        opacity:inP }}>
        <MTs.Levitate t={t} amp={9} speed={0.45} rot={0.4}>
          <div style={{ transform:`translateY(${tileY}px) scale(${tileScale})`, willChange:'transform',
            filter:'drop-shadow(0 14px 30px rgba(40,60,45,0.18))' }}>
            <MTs.ChromaticImage t={t} start={0.4} dur={1.3} src={SA+'frondex-wordmark.png'}
              height={540} maxShift={20}/>
          </div>
        </MTs.Levitate>
      </div>

      {/* text lockup */}
      <div style={{ position:'absolute', left:'50%', top:686, transform:'translateX(-50%)',
        width:1500, textAlign:'center' }}>
        {/* eyebrow — flanked rules + decode reveal */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:22, marginBottom:26,
          opacity:EZs.outCubic(Sgs(t,2.2,2.9)) }}>
          <span style={{ width:lerps(0,72,EZs.outCubic(Sgs(t,2.4,3.1))), height:1.5,
            background:`linear-gradient(90deg, transparent, ${FX.green})` }}/>
          <MTs.ScrambleText t={t} start={2.3} text="INTRODUCING" cps={20}
            color={FX.green} font={FX.mono} weight={600} size={26}
            style={{ letterSpacing:'0.5em', paddingLeft:'0.5em' }}/>
          <span style={{ width:lerps(0,72,EZs.outCubic(Sgs(t,2.4,3.1))), height:1.5,
            background:`linear-gradient(90deg, ${FX.green}, transparent)` }}/>
        </div>
        {/* title — spectrum gradient fill, wipe-in */}
        <div style={{ display:'flex', justifyContent:'center' }}>
          <SpectrumTitle p={EZs.outCubic(Sgs(t,3.0,4.1))} text="Smart Alerts" size={134}/>
        </div>
        {/* sub */}
        <div style={{ fontFamily:FX.ui, fontSize:30, fontWeight:500, color:FX.dim, marginTop:24,
          opacity:subP, transform:`translateY(${(1-subP)*12}px)`, lineHeight:1.4 }}>
          Frondex watches every market — and pings you<br/>the moment something moves.
        </div>
      </div>
    </div>
  );
}

// ── SCENE 2 — Click the bell ──────────────────────────────────────────────────
// The real home page, used 1:1 (a screenshot, NOT reconstructed), presented as a
// floating product card. A presentation cursor glides to the bell icon and clicks.
// Source img 1898×877 → fit to a centered card of width SA_PAGE_W.
const SA_PAGE_W = 1764;
const SA_PAGE_SCALE = SA_PAGE_W / 1898;
const SA_PAGE_H = 877 * SA_PAGE_SCALE;
const SA_PAGE_X = (1920 - SA_PAGE_W) / 2;
const SA_PAGE_Y = (1080 - SA_PAGE_H) / 2;
// bell icon center in source px → canvas px
const SA_BELL = { x: SA_PAGE_X + 1632 * SA_PAGE_SCALE, y: SA_PAGE_Y + 46 * SA_PAGE_SCALE };

function SceneClick(){
  const t = window.useTime(); const FX = window.FX;

  // card entrance (subtle settle on top of the cross-dissolve)
  const cardP = EZs.outCubic(Sgs(t, 0.0, 0.9));
  const cardScale = lerps(0.985, 1, cardP);

  // cursor: appear → glide to bell → click
  const T_GLIDE0 = 0.7, T_GLIDE1 = 2.7, T_CLICK = 3.05;
  const startX = 992, startY = 648;
  const g = EZs.inOutCubic(Sgs(t, T_GLIDE0, T_GLIDE1));
  const curX = lerps(startX, SA_BELL.x - 8, g);
  const curY = lerps(startY, SA_BELL.y - 5, g);
  const curOp = EZs.outCubic(Sgs(t, 0.35, 0.75)) * (1 - EZs.inCubic(Sgs(t, 3.55, 4.05)));
  const press = (t>=T_CLICK && t<T_CLICK+0.24) ? Math.sin(((t-T_CLICK)/0.24)*Math.PI) : 0;

  // click feedback (the page is a static image; we acknowledge on top)
  const rip = Sgs(t, T_CLICK+0.02, T_CLICK+0.78);          // ripple progress 0..1
  const ripR = 5 + EZs.outCubic(rip)*52;
  const glow = EZs.outCubic(Sgs(t,T_CLICK,T_CLICK+0.22)) * (1 - EZs.inCubic(Sgs(t,T_CLICK+0.32,T_CLICK+1.05)));

  // on click, the REAL dropdown opens (crossfade to the actual screenshot)
  const dropP = EZs.outCubic(Sgs(t, T_CLICK, T_CLICK+0.5));

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      {/* the page, 1:1, as a floating product card */}
      <div style={{ position:'absolute', left:SA_PAGE_X, top:SA_PAGE_Y,
        width:SA_PAGE_W, height:SA_PAGE_H, borderRadius:18, overflow:'hidden',
        transform:`scale(${cardScale})`, transformOrigin:'50% 42%', opacity:cardP,
        boxShadow:'0 2px 4px rgba(0,0,0,0.05), 0 40px 90px -34px rgba(40,55,45,0.42), 0 12px 30px -16px rgba(0,0,0,0.2)',
        border:'1px solid rgba(0,0,0,0.05)' }}>
        <img src={SA+'sa-home-page.png'} alt="Frondex home" draggable="false"
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
        <img src={SA+'sa-home-dropdown.png'} alt="" draggable="false"
          style={{ position:'absolute', inset:0, width:'100%', height:'100%', objectFit:'cover', display:'block', opacity:dropP }}/>
      </div>

      {/* click acknowledgement on the bell */}
      {glow>0.01 && (
        <div style={{ position:'absolute', left:SA_BELL.x, top:SA_BELL.y, width:120, height:120,
          marginLeft:-60, marginTop:-60, borderRadius:'50%', pointerEvents:'none',
          background:`radial-gradient(circle, ${FX.green}40 0%, ${FX.green}00 70%)`, opacity:glow }}/>
      )}
      {rip>0 && rip<1 && (
        <div style={{ position:'absolute', left:SA_BELL.x, top:SA_BELL.y, width:ripR*2, height:ripR*2,
          marginLeft:-ripR, marginTop:-ripR, borderRadius:'50%',
          border:`2.5px solid ${FX.green}`, opacity:(1-rip)*0.9, pointerEvents:'none' }}/>
      )}

      {curOp>0.01 && <PresCursor x={curX} y={curY} press={press} opacity={curOp}/>}
    </div>
  );
}

// ── SCENE 3 — Zoom the real dropdown, then it becomes the reconstructed panel ──
// Opens on the actual dropdown screenshot (continuity from scene 2), push-zooms
// into the dropdown, then dissolves the real (soft) dropdown into the crisp
// reconstructed panel, which settles centered with the shiny AIRipple edge.
// Dropdown center in the screenshot → canvas, and the zoom that centers it:
const SA_DROP_C = { x: SA_PAGE_X + 1405*(SA_PAGE_W/1894), y: SA_PAGE_Y + 421*(SA_PAGE_W/1894) - 5 };
const SA_ZOOM_S = 1.18;
const SA_ZOOM_TX = 960 - SA_DROP_C.x*SA_ZOOM_S;
const SA_ZOOM_TY = 540 - SA_DROP_C.y*SA_ZOOM_S;

function SceneZoom(){
  const t = window.useTime(); const FX = window.FX;

  const z = EZs.inOutCubic(Sgs(t, 0.3, 2.0));
  const s = lerps(1, SA_ZOOM_S, z);
  const tx = lerps(0, SA_ZOOM_TX, z);
  const ty = lerps(0, SA_ZOOM_TY, z);

  const realOp  = 1 - EZs.inOutCubic(Sgs(t, 1.6, 2.3));    // real dropdown dissolves out
  const panelP  = EZs.outCubic(Sgs(t, 1.65, 2.4));         // reconstructed dissolves in
  const settle  = lerps(1.07, 1.0, EZs.outCubic(Sgs(t, 1.65, 2.8)));

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      {/* the actual dropdown screenshot, push-zooming toward the dropdown */}
      <div style={{ position:'absolute', inset:0, transformOrigin:'0px 0px',
        transform:`translate(${tx}px,${ty}px) scale(${s})`, opacity:realOp }}>
        <div style={{ position:'absolute', left:SA_PAGE_X, top:SA_PAGE_Y,
          width:SA_PAGE_W, height:SA_PAGE_H, borderRadius:18, overflow:'hidden',
          boxShadow:'0 40px 90px -34px rgba(40,55,45,0.42)', border:'1px solid rgba(0,0,0,0.05)' }}>
          <img src={SA+'sa-home-dropdown.png'} alt="" draggable="false"
            style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
        </div>
      </div>

      {/* the reconstructed dropdown — its own centered card with the shiny edge */}
      {panelP>0.01 && (
        <div style={{ position:'absolute', left:'50%', top:'50%',
          transform:`translate(-50%,-50%) scale(${settle})`, opacity:panelP,
          filter:'drop-shadow(0 38px 74px rgba(30,45,35,0.42))' }}>
          <MTs.AIRipple t={t} radius={24} thickness={4} speed={0.3} glow={24}
            colors={['#1c8a45','#16b7c4','#5b3a9c','#c2502a','#1c8a45']}>
            <window.SmartAlertsPanel/>
          </MTs.AIRipple>
        </div>
      )}
    </div>
  );
}

// ── SCENE 4 — Click "+" → Create Alert modal ──────────────────────────────────
const SA_PLUS = { x: 722, y: 846 };   // the dashed "+" in the centered panel's My Alerts
const SA_CREATE_BTN = { x: 1248, y: 920 };
function typeReveal(full, t, start, end){
  const p = Sgs(t, start, end);
  return full.slice(0, Math.round(p*full.length));
}
function SceneCreate(){
  const t = window.useTime(); const FX = window.FX;
  const NAME = 'Biotech Series B Deals in Europe';
  const TRACK = 'Interesting approaches to biotech getting funded - biotech series B Europe';

  // cursor glides to the +, clicks
  const T_CLICK = 1.15;
  const g = EZs.inOutCubic(Sgs(t, 0.25, 1.0));
  const cx = lerps(960, SA_PLUS.x, g), cy = lerps(560, SA_PLUS.y, g);
  const press = (t>=T_CLICK && t<T_CLICK+0.24) ? Math.sin(((t-T_CLICK)/0.24)*Math.PI) : 0;
  const rip = Sgs(t, T_CLICK+0.02, T_CLICK+0.7); const ripR = 5 + EZs.outCubic(rip)*46;

  // panel behind dims/blurs as modal opens
  const open = EZs.outCubic(Sgs(t, T_CLICK+0.05, T_CLICK+0.75));
  const modalScale = lerps(0.9, 1, open);
  const panelDim = open;

  // typing + scroll choreography
  const nameTyping  = t>=2.0 && t<3.0;
  const trackTyping = t>=3.2 && t<4.9;
  const nameVal  = typeReveal(NAME, t, 2.0, 2.95);
  const trackVal = typeReveal(TRACK, t, 3.2, 4.85);
  const scrollY  = lerps(0, 520, EZs.inOutCubic(Sgs(t, 5.2, 8.6)));

  // cursor: fade after click, reappear to hover Create Alert at the end
  const curEarly = (1 - EZs.inCubic(Sgs(t, T_CLICK+0.1, T_CLICK+0.5)));
  const curLate  = EZs.outCubic(Sgs(t, 8.5, 9.2));
  const lateX = lerps(1120, SA_CREATE_BTN.x, EZs.inOutCubic(Sgs(t,8.5,9.4)));
  const lateY = lerps(720,  SA_CREATE_BTN.y, EZs.inOutCubic(Sgs(t,8.5,9.4)));

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      {/* centered panel (continuity from scene 3), dims behind the modal */}
      <div style={{ position:'absolute', left:'50%', top:'50%',
        transform:'translate(-50%,-50%)', filter:`blur(${panelDim*5}px)`,
        opacity:1 - panelDim*0.4 }}>
        <MTs.AIRipple t={t} radius={24} thickness={4} speed={0.3} glow={20}
          colors={['#1c8a45','#16b7c4','#5b3a9c','#c2502a','#1c8a45']}>
          <window.SmartAlertsPanel/>
        </MTs.AIRipple>
      </div>
      {/* scrim */}
      <div style={{ position:'absolute', inset:0, background:'rgba(34,38,30,0.4)', opacity:panelDim }}/>

      {/* click ripple on the + */}
      {rip>0 && rip<1 && (
        <div style={{ position:'absolute', left:SA_PLUS.x, top:SA_PLUS.y, width:ripR*2, height:ripR*2,
          marginLeft:-ripR, marginTop:-ripR, borderRadius:'50%',
          border:`2.5px solid ${FX.green}`, opacity:(1-rip)*0.9 }}/>
      )}

      {/* modal */}
      {open>0.01 && (
        <div style={{ position:'absolute', left:'50%', top:'50%',
          transform:`translate(-50%,-50%) scale(${modalScale})`, opacity:open,
          filter:'drop-shadow(0 40px 80px rgba(30,45,35,0.5))' }}>
          <window.SmartAlertsModal scrollY={scrollY} nameText={nameVal} trackText={trackVal}
            nameCaret={nameTyping} trackCaret={trackTyping}/>
        </div>
      )}

      {curEarly>0.01 && <PresCursor x={cx} y={cy} press={press} opacity={curEarly}/>}
      {curLate>0.01 && <PresCursor x={lateX} y={lateY} press={0} opacity={curLate}/>}
    </div>
  );
}

// ── SCENE 5 — Click "Create Alert" → alert created in My Alerts ────────────────
function SceneCreated(){
  const t = window.useTime(); const FX = window.FX;
  const NAME = 'Biotech Series B Deals in Europe';
  const TRACK = 'Interesting approaches to biotech getting funded - biotech series B Europe';

  // cursor on Create Alert button, clicks
  const T_CLICK = 0.55;
  const press = (t>=T_CLICK && t<T_CLICK+0.24) ? Math.sin(((t-T_CLICK)/0.24)*Math.PI) : 0;
  const rip = Sgs(t, T_CLICK+0.02, T_CLICK+0.7); const ripR = 6 + EZs.outCubic(rip)*60;

  // modal closes after the click
  const close = EZs.inOutCubic(Sgs(t, T_CLICK+0.15, T_CLICK+1.0)); // 0→1 = open→closed
  const modalScale = lerps(1, 0.93, close);
  const modalOp = 1 - close;

  // panel un-dims as the modal leaves; the new BS alert pops in
  const panelDim = 1 - EZs.outCubic(Sgs(t, T_CLICK+0.25, T_CLICK+1.1));
  const createP = EZs.outCubic(Sgs(t, T_CLICK+1.1, T_CLICK+2.1));

  // cursor fades during the close
  const curOp = 1 - EZs.inCubic(Sgs(t, T_CLICK+0.2, T_CLICK+0.7));

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      {/* panel (continuity), un-dims and gains the new alert */}
      <div style={{ position:'absolute', left:'50%', top:'50%',
        transform:'translate(-50%,-50%)', filter:`blur(${panelDim*5}px)`,
        opacity:1 - panelDim*0.4 }}>
        <MTs.AIRipple t={t} radius={24} thickness={4} speed={0.3} glow={20}
          colors={['#1c8a45','#16b7c4','#5b3a9c','#c2502a','#1c8a45']}>
          <window.SmartAlertsPanel createP={createP}/>
        </MTs.AIRipple>
      </div>
      {/* scrim fades with the modal */}
      <div style={{ position:'absolute', inset:0, background:'rgba(34,38,30,0.4)', opacity:panelDim }}/>

      {/* modal closing */}
      {modalOp>0.01 && (
        <div style={{ position:'absolute', left:'50%', top:'50%',
          transform:`translate(-50%,-50%) scale(${modalScale})`, opacity:modalOp,
          filter:'drop-shadow(0 40px 80px rgba(30,45,35,0.5))' }}>
          <window.SmartAlertsModal scrollY={520} nameText={NAME} trackText={TRACK}
            createPressed={press>0.05}/>
        </div>
      )}

      {/* click ripple on the Create Alert button */}
      {rip>0 && rip<1 && (
        <div style={{ position:'absolute', left:SA_CREATE_BTN.x, top:SA_CREATE_BTN.y,
          width:ripR*2, height:ripR*2, marginLeft:-ripR, marginTop:-ripR, borderRadius:'50%',
          border:'2.5px solid #fff', opacity:(1-rip)*0.8 }}/>
      )}

      {curOp>0.01 && <PresCursor x={SA_CREATE_BTN.x} y={SA_CREATE_BTN.y} press={press} opacity={curOp}/>}
    </div>
  );
}

// ── SCENE 6 — Monitor in chat (real screenshots, typed query + wizard clicks) ──
// 12 screenshots presented in a stable browser card; states crossfade on click.
// Query is typed into the home input (cover the baked text with the input bg
// #fafaf8, type on top); the cursor clicks through the 4-step Configure Monitor
// wizard → setting up → monitor active.
const SA_Q = 'can you monitor significant specific catalyst events in the idaho residential market';
const SA_CARD = { L:60, T:122, W:1800 };
const SA_S = SA_CARD.W / 1900;                 // screenshots ≈1900 wide
const SA_CARD_H = SA_CARD.W * 882 / 1900;
const sax = (x)=> SA_CARD.L + x*SA_S;   // stage/scene-root space (cursor)
const say = (y)=> SA_CARD.T + y*SA_S;
const cax = (x)=> x*SA_S;               // card-relative space (children of the card)
const cay = (y)=> y*SA_S;
const SA_SHOT_IN = [-2, 4.7, 6.2, 7.5, 8.5, 9.8, 10.9, 12.1, 13.2, 14.4, 15.6, 17.4];
const SA_CLICKS = [
  { t:4.4,  x:1462, y:591, dark:true },   // submit ↑
  { t:7.1,  x:1150, y:445 },              // Project & Land Transactions
  { t:9.4,  x:1150, y:429 },              // Daily Digest
  { t:10.6, x:1604, y:617, dark:true },   // Next (2/4)
  { t:11.7, x:1610, y:249 },              // Select all
  { t:12.9, x:1607, y:655, dark:true },   // Next (3/4)
  { t:14.0, x:1150, y:516 },              // Statewide Coverage
  { t:15.2, x:1588, y:646, dark:true },   // Submit
];
function SceneChat(){
  const t = window.useTime(); const FX = window.FX;
  const XF = 0.55;
  const fin = (t0)=> t0 < -1 ? 1 : EZs.outCubic(Sgs(t, t0, t0+XF));
  const cardIn = EZs.outCubic(Sgs(t, 0, 0.6));

  // typing
  const typed = SA_Q.slice(0, Math.round(Sgs(t, 0.7, 4.2) * SA_Q.length));
  const caretOn = Math.sin(t*7) > -0.2;

  // active click (cursor visible in a window around it)
  let active = null, cur = null;
  for (const c of SA_CLICKS){
    if (t >= c.t-0.7 && t <= c.t+0.5){ active = c; break; }
  }
  if (active){
    const ap = EZs.outCubic(Sgs(t, active.t-0.7, active.t-0.1));
    cur = { x: sax(active.x + (1-ap)*46), y: say(active.y + (1-ap)*54),
      press: (t>=active.t && t<active.t+0.24) ? Math.sin(((t-active.t)/0.24)*Math.PI) : 0,
      op: EZs.outCubic(Sgs(t, active.t-0.7, active.t-0.45)) * (1-EZs.inCubic(Sgs(t, active.t+0.18, active.t+0.5))) };
  }
  // click ripples (one per click, on the card)
  const ripples = SA_CLICKS.map(c=>{
    const p = Sgs(t, c.t+0.02, c.t+0.62);
    if (p<=0 || p>=1) return null;
    const r = 6 + EZs.outCubic(p)*46;
    return { x:cax(c.x), y:cay(c.y), r, op:(1-p)*0.85, color: c.dark ? '#ffffff' : FX.green };
  });

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <div style={{ position:'absolute', left:SA_CARD.L, top:SA_CARD.T,
        width:SA_CARD.W, height:SA_CARD_H, borderRadius:16, overflow:'hidden',
        transform:`scale(${lerps(0.99,1,cardIn)})`, transformOrigin:'50% 45%', opacity:cardIn,
        boxShadow:'0 2px 5px rgba(0,0,0,0.05), 0 44px 96px -38px rgba(40,55,45,0.46), 0 14px 34px -18px rgba(0,0,0,0.22)',
        border:'1px solid rgba(0,0,0,0.05)', background:'#faf8f3' }}>
        {SA_SHOT_IN.map((tin, i)=>{
          const a = fin(tin) * (i<11 ? (1-fin(SA_SHOT_IN[i+1])) : 1);
          if (a < 0.005) return null;
          const n = String(i+1).padStart(2,'0');
          return <img key={i} src={SA+'sa-chat-'+n+'.png'} alt="" draggable="false"
            style={{ position:'absolute', inset:0, width:'100%', height:'100%',
              objectFit:'cover', objectPosition:'top center', opacity:a }}/>;
        })}

        {/* typing overlay on the home input (shot 1) */}
        {fin(SA_SHOT_IN[0]) * (1-fin(SA_SHOT_IN[1])) > 0.01 && (
          <div style={{ position:'absolute', opacity: 1-fin(SA_SHOT_IN[1]) }}>
            <div style={{ position:'absolute', left:cax(414), top:cay(467),
              width:(1196-414)*SA_S, height:(550-467)*SA_S, background:'#fafaf8' }}/>
            <div style={{ position:'absolute', left:cax(420), top:cay(476),
              width:(1110-420)*SA_S, fontFamily:FX.ui, fontSize:27*SA_S, lineHeight:(34*SA_S)+'px',
              color:'#232220', fontWeight:400 }}>
              {typed}<span style={{ display:'inline-block', width:Math.max(1,2*SA_S), height:24*SA_S,
                background:'#c2502a', marginLeft:1, marginBottom:-(4*SA_S), opacity:caretOn?0.9:0 }}/>
            </div>
          </div>
        )}

        {/* click ripples */}
        {ripples.map((rp,i)=> rp && (
          <div key={i} style={{ position:'absolute', left:rp.x, top:rp.y, width:rp.r*2, height:rp.r*2,
            marginLeft:-rp.r, marginTop:-rp.r, borderRadius:'50%',
            border:`2.5px solid ${rp.color}`, opacity:rp.op }}/>
        ))}
      </div>

      {cur && cur.op>0.01 && <PresCursor x={cur.x} y={cur.y} press={cur.press} opacity={cur.op}/>}
    </div>
  );
}

// ── SCENE 7 — Cadence (on your rhythm: real-time → weekly) ────────────────────
const SA_CADENCE = [
  { label:'Real-time', dots:6 },
  { label:'Hourly',    dots:4 },
  { label:'Every 6 hours', dots:3 },
  { label:'Daily',     dots:2, hi:true },
  { label:'Weekly',    dots:1 },
];
function SceneCadence(){
  const t = window.useTime(); const FX = window.FX;
  const fires = [0.5,1.0,1.5,2.0,2.5,3.0,3.5,4.0,4.5,5.0,5.5];
  const iconP = EZs.outCubic(Sgs(t, 0.2, 1.1));
  const headP = EZs.outCubic(Sgs(t, 0.9, 1.7));
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <MTs.PulseRings t={t} fires={fires} x={960} y={372} color={FX.green} maxR={520} life={2.4}/>

      {/* clock app-icon motif */}
      <div style={{ position:'absolute', left:'50%', top:372, transform:'translate(-50%,-50%)',
        opacity:iconP }}>
        <MTs.Levitate t={t} amp={8} speed={0.5}>
          <img src={SA+'app-icon.png'} alt="" draggable="false"
            style={{ width:152, height:152, transform:`scale(${lerps(0.8,1,iconP)})`,
              filter:'drop-shadow(0 22px 44px rgba(20,80,40,0.32))' }}/>
        </MTs.Levitate>
      </div>

      {/* headline */}
      <div style={{ position:'absolute', left:'50%', top:524, transform:'translateX(-50%)',
        textAlign:'center', width:1500 }}>
        <div style={{ height:26, marginBottom:18 }}>
          <MTs.ScrambleText t={t} start={0.7} text="ON YOUR RHYTHM" cps={22}
            color={FX.green} font={FX.mono} weight={600} size={20}
            style={{ letterSpacing:'0.44em', paddingLeft:'0.44em' }}/>
        </div>
        <div style={{ fontFamily:FX.ui, fontSize:62, fontWeight:800, color:FX.text,
          letterSpacing:'-0.02em', opacity:headP, transform:`translateY(${(1-headP)*12}px)` }}>
          Choose how often it pings you
        </div>
      </div>

      {/* cadence pills */}
      <div style={{ position:'absolute', left:'50%', top:744, transform:'translateX(-50%)',
        display:'flex', gap:20 }}>
        {SA_CADENCE.map((c,i)=>{
          const p = EZs.outCubic(Sgs(t, 1.9 + i*0.18, 2.5 + i*0.18));
          return (
            <div key={i} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:16,
              opacity:p, transform:`translateY(${(1-p)*22}px)` }}>
              <div style={{ padding:'18px 30px', borderRadius:999, fontFamily:FX.ui, fontSize:26,
                fontWeight:700, whiteSpace:'nowrap',
                background: c.hi ? FX.green : '#fdfbf6', color: c.hi ? '#fff' : FX.text,
                border:`1.5px solid ${c.hi ? FX.green : FX.border}`,
                boxShadow: c.hi ? `0 16px 36px -14px ${FX.green}aa` : '0 8px 22px -16px rgba(40,50,40,0.4)' }}>
                {c.label}
              </div>
              {/* frequency dots */}
              <div style={{ display:'flex', gap:7, height:10, alignItems:'center' }}>
                {Array.from({length:c.dots}).map((_,k)=>{
                  const pulse = 0.5 + 0.5*Math.sin(t*3.4 - i*0.5 - k*0.4);
                  return <span key={k} style={{ width:8, height:8, borderRadius:999,
                    background: c.hi ? FX.green : FX.faint, opacity: 0.4 + pulse*0.6 }}/>;
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── SCENE 8 — Channels (FilmstripPass — the Yaveon 0:40 motion) ────────────────
const SA_CH_STRIPS = [
  { logo:SA+'app-telegram.png', tint:'#eaf6fd' },
  { logo:SA+'app-whatsapp.png', tint:'#eafaef' },
  { logo:SA+'app-gmail.png',    tint:'#fdeeec' },
  { logo:SA+'app-icon.png',     tint:'#e7f2ea' },
  { logo:SA+'app-outlook.png',  tint:'#e9f1fb' },
  { logo:SA+'app-gcal.png',     tint:'#eef2fb' },
];
function SceneChannels(){
  const t = window.useTime();
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <window.ChannelsScene3 time={t}/>
    </div>
  );
}

// ── SCENE 9 — Outro (ArcRing brand-glyph payoff around the "f" tile) ──────────
function SceneOutro(){
  const t = window.useTime(); const FX = window.FX;
  const fires = [0.8, 2.0, 3.2, 4.4];
  const tagP = EZs.outCubic(Sgs(t, 2.0, 2.9));
  const ctaP = EZs.outCubic(Sgs(t, 2.7, 3.6));
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden' }}>
      <MTs.PulseRings t={t} fires={fires} x={960} y={452} color={FX.green} maxR={560} life={2.6}/>

      {/* arc-ring glyph around the "f" tile (complements the intro) */}
      <div style={{ position:'absolute', left:'50%', top:452, transform:'translate(-50%,-50%)' }}>
        <MTs.ArcRing t={t} start={0.25} dur={1.7} D={540} thickness={30}
          colors={['#1c8a45','#16b7c4','#5b3a9c','#c2502a']}>
          <AppTile size={232} radius={52}/>
        </MTs.ArcRing>
      </div>

      {/* tagline + CTA */}
      <div style={{ position:'absolute', left:'50%', top:800, transform:'translateX(-50%)',
        textAlign:'center', width:1500 }}>
        <div style={{ fontFamily:FX.ui, fontSize:60, fontWeight:800, color:FX.text,
          letterSpacing:'-0.02em', opacity:tagP, transform:`translateY(${(1-tagP)*14}px)` }}>
          Never miss what moves your market
        </div>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:14, marginTop:24,
          opacity:ctaP, transform:`translateY(${(1-ctaP)*10}px)` }}>
          <span style={{ width:9, height:9, borderRadius:999, background:FX.green,
            boxShadow:`0 0 0 5px ${FX.green}22` }}/>
          <span style={{ fontFamily:FX.mono, fontSize:22, fontWeight:600, letterSpacing:'0.16em',
            textTransform:'uppercase', color:FX.dim }}>Smart Alerts · live now in Frondex</span>
        </div>
      </div>
    </div>
  );
}

// ── SCENES registry + Sequencer ───────────────────────────────────────────────
const TRANS = 0.7;
const SA_SCENES = [
  { id:'intro',   name:'Intro',         dur:8.0,  Comp:SceneIntro },
  { id:'click',   name:'Click Bell',    dur:6.0,  Comp:SceneClick },
  { id:'zoom',    name:'Zoom → Panel',  dur:6.5,  Comp:SceneZoom },
  { id:'create',  name:'Create Alert',  dur:10.0, Comp:SceneCreate },
  { id:'created', name:'Alert Created', dur:7.0,  Comp:SceneCreated },
  { id:'chat',    name:'Monitor in Chat', dur:21.0, Comp:SceneChat },
  { id:'channels',name:'Channels',     dur:12.0, Comp:SceneChannels },
  { id:'outro',   name:'Outro',        dur:6.5,  Comp:SceneOutro },
];
const SA_STARTS=[]; let saAcc=0;
SA_SCENES.forEach((s,i)=>{ SA_STARTS[i]=saAcc; saAcc += s.dur - (i<SA_SCENES.length-1?TRANS:0); });
const SA_FILM_DUR = SA_STARTS[SA_SCENES.length-1] + SA_SCENES[SA_SCENES.length-1].dur;

// persistent brand bug — the glossy f-tile parked top-right from scene 2 onward
function SACornerLogo({ t }){
  const FX = window.FX;
  const inP = EZs.outCubic(Sgs(t, SA_STARTS[1]-0.4, SA_STARTS[1]+0.5));   // fade in as intro hands off
  const outP = 1 - EZs.inCubic(Sgs(t, SA_FILM_DUR-0.7, SA_FILM_DUR));     // fade before the loop wraps
  const vis = Math.min(inP, outP);
  if (vis <= 0.001) return null;
  const breath = 1 + Math.sin(t*1.8)*0.015;
  const S = 76;
  return (
    <div style={{ position:'absolute', top:42, right:46, width:S, height:S, zIndex:60,
      opacity:vis, transform:`scale(${lerps(0.8,1,inP)*breath})`, transformOrigin:'center' }}>
      <div style={{ position:'relative', width:'100%', height:'100%', borderRadius:20, overflow:'hidden',
        boxShadow:'0 10px 26px -10px rgba(40,60,45,0.42), 0 2px 4px rgba(0,0,0,0.08)' }}>
        <img src={SA+'f-logo.png'} alt="Frondex" draggable="false"
          style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}/>
        <div style={{ position:'absolute', inset:0, borderRadius:20,
          boxShadow:'inset 0 1.5px 1px rgba(255,255,255,0.5)',
          background:'linear-gradient(160deg, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 38%)' }}/>
      </div>
    </div>
  );
}

function SASequencer(){
  const tl = window.useTimeline();
  const t = tl.time;
  return (
    <div style={{ position:'absolute', inset:0, background:window.FX.bg }}>
      {/* one persistent flowing silk behind the whole film */}
      <FlowImage src={SA+'sa-bg-silk.png'} veil={0.5} imgOpacity={0.4}/>
      {SA_SCENES.map((s,i)=>{
        const start=SA_STARTS[i], end=start+s.dur, localT=t-start;
        if (t < start-0.02 || t > end+0.02) return null;
        let op=1;
        if (i>0) op=Math.min(op, EZs.outCubic(Sgs(t,start,start+TRANS)));
        if (i<SA_SCENES.length-1) op=Math.min(op, 1-EZs.inCubic(Sgs(t,end-TRANS,end)));
        const Comp=s.Comp;
        return (
          <div key={s.id} style={{ position:'absolute', inset:0, opacity:op }}>
            <window.TimelineContext.Provider value={{ ...tl, time:localT }}>
              <Comp/>
            </window.TimelineContext.Provider>
          </div>
        );
      })}
      {/* brand bug, above all scenes */}
      <SACornerLogo t={t}/>
    </div>
  );
}

// small replay control (no audio yet)
function SAReplay({ onReplay }){
  const FX = window.FX;
  return (
    <button onClick={onReplay} title="Replay" style={{ position:'absolute', right:26, bottom:26,
      zIndex:70, width:42, height:42, borderRadius:999, cursor:'pointer', display:'flex',
      alignItems:'center', justifyContent:'center', background:'rgba(255,255,255,0.82)',
      backdropFilter:'blur(14px)', border:`1px solid ${FX.border}`, color:FX.text,
      boxShadow:'0 4px 16px -6px rgba(0,0,0,0.25)' }}>
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
    </button>
  );
}

function SmartAlertsApp(){
  const ctrl = React.useRef({ setTime:()=>{}, setPlaying:()=>{} });
  const wrapRef = React.useRef(null);
  const [rec, setRec] = React.useState(false);
  function Bridge(){
    const { setTime, setPlaying } = window.useTimeline();
    React.useEffect(()=>{ ctrl.current = { setTime, setPlaying }; }, [setTime, setPlaying]);
    return null;
  }
  const replay = ()=>{ ctrl.current.setTime(0); ctrl.current.setPlaying(true); };
  const startRecord = ()=>{
    setRec(true);
    const el = wrapRef.current || document.documentElement;
    if (el.requestFullscreen) el.requestFullscreen().catch(()=>{});
    setTimeout(()=>{ ctrl.current.setTime(0); ctrl.current.setPlaying(true); }, 150);
  };
  React.useEffect(()=>{
    const onFs = ()=>{ if(!document.fullscreenElement) setRec(false); };
    document.addEventListener('fullscreenchange', onFs);
    return ()=>document.removeEventListener('fullscreenchange', onFs);
  }, []);
  return (
    <div ref={wrapRef} style={{ position:'absolute', inset:0, background:'#000' }}>
      <Stage key={rec?'rec':'edit'} width={1920} height={1080} duration={SA_FILM_DUR} background={window.FX.bg}
        persistKey="smartalerts:film" loop={true} autoplay={true} chrome={!rec}>
        <Bridge/>
        <SASequencer/>
      </Stage>
      {!rec && <SAReplay onReplay={replay}/>}
      {!rec && <SARecord onRecord={startRecord}/>}
    </div>
  );
}

// Record button → clean fullscreen playback (hide chrome) so the tab can be screen-recorded.
function SARecord({ onRecord }){
  const FX = window.FX;
  return (
    <button onClick={onRecord} title="Play full-screen & clean — then screen-record this tab to save an MP4"
      style={{ position:'absolute', left:26, bottom:26, zIndex:70, display:'flex', alignItems:'center', gap:10,
        padding:'11px 20px 11px 16px', borderRadius:999, cursor:'pointer',
        background:FX.green, color:'#fff', border:'none', fontFamily:FX.ui, fontSize:16, fontWeight:700,
        boxShadow:`0 8px 24px -8px ${FX.green}aa` }}>
      <span style={{ width:11, height:11, borderRadius:999, background:'#fff',
        boxShadow:'0 0 0 4px rgba(255,255,255,0.28)' }}/>
      Record
    </button>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<SmartAlertsApp/>);
