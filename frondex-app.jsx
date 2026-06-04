// frondex-app.jsx — first-version demo timeline.
// Home → cursor types the query → send → navigate to chat → response types in
// → EXECUTE row reveals. Light register; reuses MT + PresCursor.

function typed(t, start, text, cps){
  if (t < start) return '';
  const n = Math.floor((t-start)*cps);
  return text.slice(0, Math.max(0, Math.min(text.length, n)));
}

const Q = 'hi, what is your name';
const R = "Hello there! I'm Frondex, your AI assistant for private markets. I can help you with venture capital, private equity, hedge funds, real estate, and alternative investments.";

function FrondexScene(){
  const t = window.useTime();
  const S = window.MT.seg, EZ = window.MT.EZ, lerp = window.MT.lerp;

  const intro = EZ.outCubic(S(t, 0.1, 1.0));

  // ── input typing ──
  const qShown = typed(t, 2.2, Q, 9);
  const inputCaret = t>=2.0 && t<5.6;
  const sendActive = t>=4.9 ? EZ.outCubic(S(t,4.9,5.3)) : 0;
  const press = (t>=5.5 && t<5.75) ? Math.sin(((t-5.5)/0.25)*Math.PI) : 0;

  // ── nav transition ──
  const navP = EZ.inOutCubic(S(t, 5.9, 6.7));
  const homeOp = (1-navP)*intro;
  const chatOp = navP;

  // ── chat content ──
  const userIn = EZ.outCubic(S(t, 6.6, 7.2));
  const rStart = 7.5, rEnd = rStart + R.length/40;
  const rShown = typed(t, rStart, R, 40);
  const respCaret = t>=rStart && t < rEnd + 0.5;
  const exec    = EZ.outCubic(S(t, rEnd+0.3, rEnd+1.4));
  const actions = EZ.outCubic(S(t, rEnd+1.5, rEnd+2.1));

  // ── cursor: start → input → send ──
  const cInP = EZ.outCubic(S(t, 1.0, 1.4));
  const g1 = EZ.inOutCubic(S(t, 1.2, 2.2));
  const g2 = EZ.inOutCubic(S(t, 5.0, 5.5));
  const startX=1500,startY=980, inX=720,inY=512, sndX=1502,sndY=600;
  const cx = lerp(lerp(startX,inX,g1), sndX, g2);
  const cy = lerp(lerp(startY,inY,g1), sndY, g2);
  const cursorO = cInP * (t>5.95 ? Math.max(0, 1-(t-5.95)/0.3) : 1);

  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg }}>
      <div style={{ position:'absolute', inset:0, opacity:homeOp }}>
        <HomeScreen intro={1} inputText={qShown} caret={inputCaret} sendActive={sendActive}/>
      </div>
      <div style={{ position:'absolute', inset:0, opacity:chatOp }}>
        <ChatScreen userIn={userIn} respText={rShown} caret={respCaret} exec={exec} actions={actions}/>
      </div>
      {cursorO>0.01 && <PresCursor x={cx} y={cy} press={press} opacity={cursorO}/>}
    </div>
  );
}

function FrondexApp(){
  return (
    <Stage width={1920} height={1080} duration={15} background={FX.bg}
      persistKey="frondex:demo" loop={true} autoplay={true}>
      <FrondexScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<FrondexApp/>);
