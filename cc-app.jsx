// cc-app.jsx — the comparison page: all three Channels concepts live + looping.
function CCApp(){
  const FX = window.FX;
  return (
    <div style={{ minHeight:'100vh', background:'#0f1115', padding:'46px 0 80px',
      fontFamily:FX.ui }}>
      <div style={{ textAlign:'center', color:'#fff', marginBottom:40, padding:'0 24px' }}>
        <div style={{ fontFamily:FX.mono, fontSize:14, letterSpacing:'0.34em', color:'#6fe0a0',
          textTransform:'uppercase', marginBottom:14 }}>Channels scene · concept explorations</div>
        <div style={{ fontSize:46, fontWeight:800, letterSpacing:'-0.02em' }}>One alert, every channel</div>
        <div style={{ fontSize:19, color:'#8c93a1', marginTop:12, maxWidth:760, marginLeft:'auto', marginRight:'auto' }}>
          Three radically different takes on the delivery-channels beat. All live &amp; looping — pick a direction.
        </div>
      </div>
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:54 }}>
        <window.CCPanel label="① Orbital Relay" blurb="channels orbit the alert; a pulse ignites each as it sweeps past — cosmic, sequenced">
          <window.CCOrbital/>
        </window.CCPanel>
        <window.CCPanel label="② Prism Dispersion" blurb="one beam refracts into the brand spectrum; each ray lands on a channel — metaphor, not montage">
          <window.CCPrism/>
        </window.CCPanel>
        <window.CCPanel label="③ Device Cascade" blurb="the same alert drops into your real surfaces — phone, inbox, chat, in-app — staggered, credible">
          <window.CCCascade/>
        </window.CCPanel>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<CCApp/>);
