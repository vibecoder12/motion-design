// cc-cascade.jsx — Concept ③ Live Device Cascade.
// A row of the real surfaces you'd get pinged on; the SAME alert notification banner
// drops into each, staggered, with a spring. Shows the alert arriving in context.
// (New technique: NotifCascade.)

function CCToast({ p, accent, FX, dark }){
  // p: 0 (hidden) → 1 (settled). spring drop-in.
  if (p<=0) return null;
  const s = (window.MT.EZ.spring ? window.MT.EZ.spring(Math.min(1,p),0.62,2.0) : CC_EZ.outCubic(Math.min(1,p)));
  const y = (1-s)*-60;
  return (
    <div style={{ transform:`translateY(${y}px)`, opacity:Math.min(1,p*1.6),
      background: dark?'rgba(30,32,38,0.92)':'#fff', backdropFilter:'blur(8px)',
      borderRadius:16, padding:'12px 14px', display:'flex', alignItems:'center', gap:12,
      border:`1px solid ${dark?'rgba(255,255,255,0.12)':FX.border}`,
      boxShadow:'0 14px 30px -14px rgba(0,0,0,0.5)' }}>
      <div style={{ width:40, height:40, borderRadius:10, background:'linear-gradient(150deg,#1f8f4d,#0b5f33)',
        display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <CCBell size={24}/>
      </div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontFamily:FX.ui, fontSize:16, fontWeight:700,
          color: dark?'#fff':FX.text }}>Frondex · Smart Alert</div>
        <div style={{ fontFamily:FX.ui, fontSize:14, color: dark?'#b8bdc8':FX.dim,
          whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>Biotech Series B · Europe — new match</div>
      </div>
    </div>
  );
}

function CCCascade(){
  const t = useClock(); const FX = window.FX;
  const cycle = 4.2, ph = t % cycle;                      // re-cascade every 4.2s
  const appear = (i)=> CC_seg(t % cycle, 0.5 + i*0.26, cycle-0.4) > 0
      ? Math.min(1, (ph - (0.5+i*0.26)) / 0.6) : 0;
  const surf = [0,1,2,3].map(i=>({ p: Math.max(0, appear(i)) }));

  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden',
      background:'radial-gradient(120% 100% at 50% 30%, #f7f2e8 0%, #ece4d3 100%)' }}>
      <div style={{ position:'absolute', left:0, right:0, top:70, textAlign:'center',
        fontFamily:FX.ui, fontSize:40, fontWeight:800, color:FX.text, letterSpacing:'-0.02em' }}>
        It shows up right where you live
      </div>

      <div style={{ position:'absolute', left:0, right:0, top:180, bottom:60,
        display:'flex', alignItems:'center', justifyContent:'center', gap:46 }}>

        {/* ① Phone lock screen */}
        <div style={{ width:300, height:600, borderRadius:46, background:'linear-gradient(170deg,#1b2b22,#0e1a14)',
          border:'10px solid #0a0d0b', boxShadow:'0 40px 80px -30px rgba(0,0,0,0.6)', position:'relative', overflow:'hidden' }}>
          <div style={{ position:'absolute', top:24, left:0, right:0, textAlign:'center', color:'#eef3ef', fontFamily:FX.ui }}>
            <div style={{ fontSize:74, fontWeight:300, letterSpacing:'-0.02em' }}>9:41</div>
            <div style={{ fontSize:17, opacity:0.7, marginTop:-2 }}>Tuesday, June 2</div>
          </div>
          <div style={{ position:'absolute', left:16, right:16, top:230 }}>
            <CCToast p={surf[0].p} accent={FX.green} FX={FX} dark/>
          </div>
        </div>

        {/* ② Email inbox */}
        <div style={{ width:430, height:480, borderRadius:22, background:'#fff', border:`1px solid ${FX.border}`,
          boxShadow:'0 30px 64px -28px rgba(30,40,30,0.45)', overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, padding:'18px 22px', borderBottom:`1px solid ${FX.border}` }}>
            <img src={CC.SA+'app-gmail.png'} alt="" style={{ width:26, height:26 }}/>
            <span style={{ fontFamily:FX.ui, fontSize:19, fontWeight:700, color:FX.text }}>Inbox</span>
          </div>
          <div style={{ padding:'12px 16px' }}>
            <div style={{ marginBottom:10 }}><CCToast p={surf[1].p} accent="#ea4335" FX={FX}/></div>
            {[0,1].map(k=>(
              <div key={k} style={{ display:'flex', gap:12, padding:'14px 8px', opacity:0.5 }}>
                <div style={{ width:38, height:38, borderRadius:'50%', background:'#e7e1d4' }}/>
                <div style={{ flex:1 }}>
                  <div style={{ height:11, width:'55%', background:'#e1dccf', borderRadius:4, marginBottom:8 }}/>
                  <div style={{ height:9, width:'82%', background:'#ece8dd', borderRadius:4 }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ③ WhatsApp chat */}
        <div style={{ width:360, height:500, borderRadius:22, background:'#e7ddd2', border:`1px solid ${FX.border}`,
          boxShadow:'0 30px 64px -28px rgba(30,40,30,0.45)', overflow:'hidden', position:'relative' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, padding:'16px 18px', background:'#1f8f4d', color:'#fff' }}>
            <img src={CC.SA+'app-whatsapp.png'} alt="" style={{ width:30, height:30 }}/>
            <span style={{ fontFamily:FX.ui, fontSize:18, fontWeight:700 }}>Frondex Alerts</span>
          </div>
          <div style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gap:12 }}>
            <div style={{ alignSelf:'flex-start', maxWidth:'82%' }}><CCToast p={surf[2].p} accent="#25d366" FX={FX}/></div>
          </div>
        </div>

        {/* ④ In-app bell card */}
        <div style={{ width:330, height:440, borderRadius:22, background:'#f6f1e7', border:`1px solid ${FX.border}`,
          boxShadow:'0 30px 64px -28px rgba(30,40,30,0.45)', overflow:'hidden' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12, padding:'18px 20px',
            background:'radial-gradient(130% 120% at 100% 0%, #f6e7d3, #f4ede1)' }}>
            <img src={CC.SA+'app-icon.png'} alt="" style={{ width:34, height:34 }}/>
            <span style={{ fontFamily:FX.ui, fontSize:19, fontWeight:800, color:FX.text }}>Smart Alerts</span>
          </div>
          <div style={{ padding:'16px' }}>
            <CCToast p={surf[3].p} accent={FX.green} FX={FX}/>
          </div>
        </div>

      </div>
    </div>
  );
}

Object.assign(window, { CCCascade });
