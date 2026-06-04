// frondex-edge.jsx — a CUTTING-EDGE Frondex opener using the energy pack:
// CodeRain + Bloom + ChromaticImage (wordmark) + ChromaticText + defocus whips.
// On-brand (cream / IBM Plex / emerald) but with real motion energy.

const A = 'assets/frondex/';
const S = window.MT.seg, EZ = window.MT.EZ, lerp = window.MT.lerp;
const MT = window.MT;

function EdgeScene(){
  const t = window.useTime();
  const FX = window.FX;

  // beats: A intro(0-4.4) · B device-float(4.4-9.4) · C connected(9.4-13.2) · D outro(13.2-16.8)
  const B = { a:[0,4.4], b:[4.4,9.4], c:[9.4,13.2], d:[13.2,16.8] };

  const fade=(a,b)=>Math.min(EZ.outCubic(S(t,a,a+0.45)),1-EZ.inCubic(S(t,b-0.5,b)));

  // connected app chips (beat C)
  const APPS=[['app-gcal',960,250],['app-whatsapp',600,316],['app-outlook',1320,316],
    ['app-gmail',548,790],['app-telegram',1372,790]];

  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden', fontFamily:FX.ui }}>
      {/* Ken Burns warm bed */}
      <MT.KenBurns t={t} src={A+'home-bg.jpg'} dur={17} zoomFrom={1.08} zoomTo={1.24}
        panFrom={[0,0]} panTo={[-34,-22]} opacity={0.7}/>

      {/* ambient code rain */}
      <MT.CodeRain t={t} color={FX.text} opacity={0.04} cols={8} speed={50}/>

      {/* ── BEAT A — chromatic wordmark resolve ── */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.a),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ marginBottom:8 }}>
          <MT.ChromaticImage t={t} start={0.4} dur={1.3} src={A+'wordmark.png'} height={200} maxShift={26}/>
        </div>
        <div style={{ height:54, position:'relative', marginTop:6 }}>
          <MT.ChromaticText t={t} start={1.6} dur={0.9} text="The AI operating system for markets"
            size={40} weight={600} color={FX.text} font={FX.ui}
            style={{ position:'absolute', left:'50%', transform:'translateX(-50%)' }}/>
        </div>
      </div>

      {/* ── BEAT B — the reconstructed HOME, floated in 3D + mesh scan ── */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.b),
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        <MT.VelocityBlur t={t} start={B.b[0]+0.1} dur={0.8} fromX={420} x={0} maxBlur={26}>
          <MT.DeviceFloat t={t} enter={B.b[0]+0.1} enterDur={1.0} tiltX={6} tiltY={-12} drift={1.1}>
            <div style={{ position:'relative', width:1280, height:720, borderRadius:20, overflow:'hidden',
              border:`1px solid ${FX.border}`, background:'#fff' }}>
              <div style={{ position:'absolute', inset:0, transform:'scale(0.6667)', transformOrigin:'top left',
                width:1920, height:1080 }}>
                <HomeScreen intro={1} inputText="Find me 15 AI companies in the Austin area" caret={true} sendActive={1}/>
              </div>
              {/* mesh scan over the device */}
              <MT.NodeMesh t={t} x={0} y={0} w={1280} h={720} cols={12} rows={7}
                color={FX.green} opacity={0.42} drift={8}/>
            </div>
          </MT.DeviceFloat>
        </MT.VelocityBlur>
        <div style={{ position:'absolute', bottom:90, left:0, right:0, textAlign:'center',
          opacity:EZ.outCubic(S(t,B.b[0]+1.0,B.b[0]+1.8)) }}>
          <div style={{ fontFamily:FX.ui, fontWeight:800, fontSize:56, color:FX.text,
            letterSpacing:'-0.025em' }}>Your whole market, one workspace</div>
        </div>
      </div>

      {/* ── BEAT C — connected stack, chips velocity-blur in ── */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.c) }}>
        {APPS.map(([f,x,y],i)=>{
          const p=EZ.outBack(S(t,B.c[0]+0.4+i*0.1,B.c[0]+1.2+i*0.1));
          const fl=Math.sin(t*1.1+i*1.3)*10; const pc=Math.max(0,Math.min(1,p));
          return <div key={i} style={{ position:'absolute', left:x, top:y+fl,
            transform:`translate(-50%,-50%) scale(${pc})`, opacity:pc, width:98, height:98,
            borderRadius:24, background:'#fff', boxShadow:'0 22px 46px -18px rgba(0,0,0,0.3)',
            display:'flex', alignItems:'center', justifyContent:'center',
            filter:`blur(${(1-pc)*6}px)` }}>
            <img src={A+f+'.png'} alt="" style={{ width:58, height:58, objectFit:'contain' }}/></div>;
        })}
        <div style={{ position:'absolute', left:'50%', top:'50%', transform:'translate(-50%,-50%)',
          textAlign:'center', width:860, opacity:EZ.outCubic(S(t,B.c[0]+0.4,B.c[0]+1.1)) }}>
          <div style={{ fontFamily:FX.ui, fontWeight:800, fontSize:64, color:FX.text,
            letterSpacing:'-0.025em', lineHeight:1.08 }}>Plugged into your<br/>entire stack</div>
        </div>
      </div>

      {/* ── BEAT D — outro ── */}
      <div style={{ position:'absolute', inset:0, opacity:EZ.outCubic(S(t,B.d[0],B.d[0]+0.6)),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ opacity:EZ.outCubic(S(t,B.d[0]+0.1,B.d[0]+0.9)) }}>
          <window.Wordmark size={168}/>
        </div>
        <div style={{ marginTop:34, opacity:EZ.outCubic(S(t,B.d[0]+0.7,B.d[0]+1.5)),
          transform:`translateY(${(1-EZ.outCubic(S(t,B.d[0]+0.7,B.d[0]+1.5)))*12}px)` }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:12, padding:'16px 34px',
            borderRadius:999, background:FX.green, color:'#fff', fontFamily:FX.ui, fontWeight:700,
            fontSize:24, whiteSpace:'nowrap', boxShadow:`0 16px 40px -14px ${FX.green}aa` }}>
            Start at frondex.co
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4"
              strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        </div>
      </div>

      {/* bloom flares + bleach-dissolve bridges between beats */}
      <MT.Bloom t={t} fires={[0.5, B.d[0]+0.2]} color="#ff7a2a" x="50%" y="46%" maxR={1100} peak={0.38}/>
      <MT.BleachDissolve t={t} fires={[B.b[0]-0.1, B.c[0]-0.1, B.d[0]-0.1]} dur={0.7} peak={0.92}/>
    </div>
  );
}

function EdgeApp(){
  return (
    <Stage width={1920} height={1080} duration={16.8} background={window.FX.bg}
      persistKey="frondex:edge" loop={true} autoplay={true}>
      <EdgeScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<EdgeApp/>);
