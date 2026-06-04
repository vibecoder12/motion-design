// frondex-keynote.jsx — light/airy "keynote" register showcase:
// WordFlank two-tone headlines, GradientBar + AnimateNumber score, Levitate, IrisWipe.

const A3='assets/frondex/'; const S3=window.MT.seg, EZ3=window.MT.EZ, lerp3=window.MT.lerp; const M=window.MT;

function FrondexKeynoteScene(){
  const t = window.useTime();
  const FX = window.FX;
  const B = { a:[0,3.6], b:[3.6,7.8], c:[7.8,12.0] };
  const fade=(a,b)=>Math.min(EZ3.outCubic(S3(t,a,a+0.45)),1-EZ3.inCubic(S3(t,b-0.5,b)));

  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden', fontFamily:FX.ui }}>
      <img src={A3+'home-bg.jpg'} alt="" style={{ position:'absolute', inset:0, width:'100%',
        height:'100%', objectFit:'cover', opacity:0.4, transform:`scale(${lerp3(1.05,1.12,S3(t,0,B.c[1]))})` }}/>
      <div style={{ position:'absolute', inset:0, background:
        'radial-gradient(120% 80% at 50% 45%, rgba(248,245,238,0.7), transparent 65%)' }}/>

      {/* BEAT A — word-flank headline */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.a),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ fontFamily:FX.mono, fontSize:17, letterSpacing:'0.36em', color:FX.green,
          textTransform:'uppercase', marginBottom:30, opacity:EZ3.outCubic(S3(t,0.3,1.0)) }}>Frondex</div>
        <M.WordFlank t={t} start={0.6} size={74} weight={800} font={FX.ui} gap={56}
          parts={[{text:'Every market.',color:FX.text,from:'left'},
                  {text:'One answer.',color:FX.green,from:'right'}]}/>
      </div>

      {/* BEAT B — gradient bar + animate number, levitating orb */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.b),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ marginBottom:40 }}>
          <M.Levitate t={t} amp={12} speed={0.9}>
            <img src={A3+'assistant-orb.png'} alt="" style={{ width:96, height:96, objectFit:'contain' }}/>
          </M.Levitate>
        </div>
        <div style={{ fontFamily:FX.ui, fontWeight:700, fontSize:34, color:FX.text, marginBottom:18,
          opacity:EZ3.outCubic(S3(t,B.b[0]+0.2,B.b[0]+1.0)) }}>
          Coverage&nbsp;
          <M.AnimateNumber t={t} start={B.b[0]+0.4} dur={1.6} from={0} to={98} suffix="/100"
            color={FX.green} style={{ fontWeight:800 }}/>
        </div>
        <M.GradientBar t={t} start={B.b[0]+0.5} dur={1.8} to={0.98} width={720} height={40}
          colors={['#1c8a45','#16b7c4','#5b3a9c']}/>
        <div style={{ fontFamily:FX.ui, fontSize:21, color:FX.dim, marginTop:22,
          opacity:EZ3.outCubic(S3(t,B.b[0]+1.6,B.b[0]+2.4)) }}>
          Deals · operators · capital · across every asset class</div>
      </div>

      {/* BEAT C — payoff word-flank + wordmark */}
      <div style={{ position:'absolute', inset:0, opacity:EZ3.outCubic(S3(t,B.c[0],B.c[0]+0.5)),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <M.WordFlank t={t} start={B.c[0]+0.3} size={64} weight={800} font={FX.ui} gap={40}
          parts={[{text:'Monitor.',color:FX.text,from:'left'},
                  {text:'Research.',color:FX.green,from:'left'},
                  {text:'Execute.',color:FX.text,from:'right'}]}/>
        <div style={{ marginTop:32, opacity:EZ3.outCubic(S3(t,B.c[0]+1.4,B.c[0]+2.2)) }}>
          <window.Wordmark size={84}/>
        </div>
      </div>

      {/* IrisWipe reveals the opening */}
      <M.IrisWipe t={t} start={0.0} dur={1.0} mode="reveal" color={FX.bg}/>
    </div>
  );
}

function FrondexKeynoteApp(){
  return (
    <Stage width={1920} height={1080} duration={12} background={window.FX.bg}
      persistKey="frondex:keynote" loop={true} autoplay={true}>
      <FrondexKeynoteScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<FrondexKeynoteApp/>);
