// frondex-cards.jsx — PhotoCardField showcase: sector cards orbit a breadth headline.
const A4='assets/frondex/'; const S4=window.MT.seg, EZ4=window.MT.EZ, lerp4=window.MT.lerp; const M4=window.MT;

function FrondexCardsScene(){
  const t = window.useTime();
  const FX = window.FX;
  const cards = [
    { src:A4+'sug-austin.jpg', label:'Venture',    sub:'AI · Austin',        x:430,  y:330, w:300, h:196, rot:-7 },
    { src:A4+'sug-fof.jpg',    label:'Private Equity', sub:'Fund of funds',   x:1500, y:300, w:300, h:196, rot:6 },
    { src:A4+'sug-solana.jpg', label:'Digital Assets', sub:'On-chain',        x:360,  y:760, w:300, h:196, rot:7 },
    { src:A4+'sug-guar.jpg',   label:'Commodities', sub:'Guar · India',       x:1540, y:780, w:300, h:196, rot:-6 },
    { src:A4+'home-bg.jpg',    label:'Real Assets', sub:'Infra · land',       x:980,  y:880, w:300, h:196, rot:2 },
  ];
  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden', fontFamily:FX.ui }}>
      <div style={{ position:'absolute', inset:0, background:
        'radial-gradient(120% 80% at 50% 45%, #fbf8f1, #efe9dd 75%)' }}/>
      <M4.PhotoCardField t={t} start={0.4} stagger={0.14} cards={cards} font={FX.ui}
        color={FX.text} accent={FX.dim} hSize={74}
        headline={'Every asset class.'}
        sub={'Venture · private equity · digital assets · commodities · real assets'}/>
      <M4.IrisWipe t={t} start={0.0} dur={1.0} mode="reveal" color={FX.bg}/>
    </div>
  );
}
function FrondexCardsApp(){
  return (
    <Stage width={1920} height={1080} duration={8} background={window.FX.bg}
      persistKey="frondex:cards" loop={true} autoplay={true}>
      <FrondexCardsScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<FrondexCardsApp/>);
