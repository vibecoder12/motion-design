// frondex-ai.jsx — showcase of ScrambleText, SplitText, AIRipple on-brand.
// Beat A: scramble headline · Beat B: AI-ripple prompt input typing · Beat C: split-text payoff.

const A2 = 'assets/frondex/';
const S2 = window.MT.seg, EZ2 = window.MT.EZ, lerp2 = window.MT.lerp;
const MT2 = window.MT;

function FrondexAIScene(){
  const t = window.useTime();
  const FX = window.FX;
  const B = { a:[0,3.4], b:[3.4,7.6], c:[7.6,11.0] };
  const fade=(a,b)=>Math.min(EZ2.outCubic(S2(t,a,a+0.45)),1-EZ2.inCubic(S2(t,b-0.5,b)));

  const query = 'What moved in private credit this week?';
  const qShown = (()=>{ const st=B.b[0]+1.0,cps=15; if(t<st) return '';
    return query.slice(0,Math.max(0,Math.min(query.length,Math.floor((t-st)*cps)))); })();
  const caret = t>=B.b[0]+1.0 && t<B.b[0]+3.6;

  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden', fontFamily:FX.ui }}>
      <img src={A2+'home-bg.jpg'} alt="" style={{ position:'absolute', inset:0, width:'100%',
        height:'100%', objectFit:'cover', opacity:0.55,
        transform:`scale(${lerp2(1.06,1.13,S2(t,0,B.c[1]))})` }}/>
      <div style={{ position:'absolute', inset:0, background:
        'radial-gradient(120% 80% at 50% 45%, rgba(244,239,229,0.55), transparent 60%)' }}/>

      {/* BEAT A — scramble headline */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.a),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ fontFamily:FX.mono, fontSize:18, letterSpacing:'0.36em', color:FX.green,
          textTransform:'uppercase', marginBottom:26,
          opacity:EZ2.outCubic(S2(t,0.2,0.9)) }}>Frondex Intelligence</div>
        <MT2.ScrambleText t={t} start={0.6} cps={22} text="Intelligence for private markets"
          color={FX.text} font={FX.ui} weight={800} size={76}
          style={{ letterSpacing:'-0.02em', textAlign:'center' }}/>
      </div>

      {/* BEAT B — AI-ripple prompt input, typing */}
      <div style={{ position:'absolute', inset:0, opacity:fade(...B.b),
        display:'flex', alignItems:'center', justifyContent:'center' }}>
        <div style={{ width:980 }}>
          <div style={{ textAlign:'center', marginBottom:34, fontFamily:FX.ui, fontWeight:700,
            fontSize:40, color:FX.text, opacity:EZ2.outCubic(S2(t,B.b[0]+0.2,B.b[0]+1.0)) }}>Just ask.</div>
          <MT2.AIRipple t={t} radius={26} thickness={3} speed={0.32}
            colors={['#1c8a45','#16b7c4','#5b3a9c','#c2502a','#1c8a45']}>
            <div style={{ background:'#fff', padding:'30px 34px', minWidth:980 }}>
              <div style={{ fontFamily:FX.ui, fontSize:28, color: qShown?FX.text:FX.faint, minHeight:38 }}>
                {qShown || 'Ask anything'}{caret && <span style={{ color:FX.dim, opacity:0.6 }}>▏</span>}
              </div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:24 }}>
                <span style={{ fontFamily:FX.mono, fontSize:15, color:FX.dim, letterSpacing:'0.1em' }}>✦ FRONDEX AI</span>
                <span style={{ width:44, height:44, borderRadius:999, background:FX.green,
                  display:'flex', alignItems:'center', justifyContent:'center', color:'#fff', fontSize:22 }}>↑</span>
              </div>
            </div>
          </MT2.AIRipple>
        </div>
      </div>

      {/* BEAT C — split-text payoff */}
      <div style={{ position:'absolute', inset:0, opacity:EZ2.outCubic(S2(t,B.c[0],B.c[0]+0.5)),
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <div style={{ marginBottom:30 }}>
          <MT2.SplitText t={t} start={B.c[0]+0.3} mode="rise" stagger={0.04}
            text="Monitor. Research. Match. Execute." color={FX.text} font={FX.ui} weight={800} size={66}
            style={{ letterSpacing:'-0.02em' }}/>
        </div>
        <div style={{ opacity:EZ2.outCubic(S2(t,B.c[0]+1.6,B.c[0]+2.4)) }}>
          <window.Wordmark size={86}/>
        </div>
      </div>
    </div>
  );
}

function FrondexAIApp(){
  return (
    <Stage width={1920} height={1080} duration={11} background={window.FX.bg}
      persistKey="frondex:ai" loop={true} autoplay={true}>
      <FrondexAIScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<FrondexAIApp/>);
