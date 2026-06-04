// nc-clickthrough.jsx
// Scene: navigate from the feed into an article. Cursor glides to the first
// card, hovers (card lifts), clicks (ripple + press), and the body crosses
// into the article detail — the Header/Ticker stay put (SPA feel).
//
// Timeline (s):
//   0.0–0.4  feed settled, cursor off-screen
//   0.4–1.7  cursor glides to the target card
//   1.7–2.3  hover lift
//   2.3–2.55 click (press + ripple)
//   2.55–3.4 cross-navigate: feed body out, detail in
//   3.4–end  detail reads with a gentle auto-scroll

const CLICK = { x: 330, y: 690 };   // click point (first card hero), canvas px

function ClickThroughScene() {
  const time = window.useTime();
  const A = window.animate, E = window.Easing, cl = window.clamp;
  const lerp = (a,b,t)=>a+(b-a)*t;

  // ── ticker (shared by both layers so it doesn't jump on cross-fade) ──
  const tickerX = -(((time)*52) % 2700);

  // ── settled feed state ──
  const hover = cl((time-2.8)/0.6,0,1) * (time<3.65 ? 1 : cl(1-(time-3.65)/0.3,0,1));
  const feedCards = window.ART.All.map((c,i)=>({
    ...c, anim: i===0 ? { o:1,y:0,scale:1, hover:E.easeOutCubic(hover) } : { o:1,y:0,scale:1 },
  }));
  const feedState = {
    cam:{ scale: lerp(1,1.05, cl((time-3.65)/0.85,0,1)), x:0,
          y: lerp(0,-12, cl((time-3.65)/0.85,0,1)) },
    chrome:{ opacity:1, y:0 }, ticker:{ x:tickerX, dot:0 },
    hero:{ mOpacity:1, aOpacity:1, clip:1, subOpacity:1 },
    chips:{ opacity:1, active:0, items:window.CHIPS.map(()=>({o:1,y:0})) },
    search:{ opacity:1 }, cards:feedCards, pulse:[],
  };

  // ── cross-navigation opacities ──
  const navP = cl((time-3.65)/0.85, 0, 1);
  const feedOpacity = 1 - E.easeInOutCubic(navP);
  const detailEnter = E.easeOutCubic(cl((time-3.8)/0.9,0,1));
  const showDetail = time > 3.65;

  // ── detail auto-scroll ──
  const scroll = A({from:0,to:380,start:5.4,end:9.3,ease:E.easeInOutSine})(time);

  // ── cursor path ──
  const cInP = cl((time-0.5)/0.4,0,1);
  const glide = E.easeInOutCubic(cl((time-0.6)/2.2,0,1));
  const cx = lerp(1480, CLICK.x, glide);
  const cy = lerp(940,  CLICK.y, glide);
  const press = time>=3.4 && time<3.65 ? Math.sin(((time-3.4)/0.25)*Math.PI) : 0;
  const cursorO = cInP * (time>3.8 ? cl(1-(time-3.8)/0.4,0,1) : 1);
  const rippleT = time>=3.45 ? cl((time-3.45)/0.75,0,1) : 0;

  // ── captions: none — the voiceover now narrates this beat ──
  const cues = [];

  return (
    <div style={{ position:'absolute', inset:0, background:NC.bg, overflow:'hidden' }}>
      {/* FEED layer */}
      <div style={{ position:'absolute', inset:0, opacity:feedOpacity,
        willChange:'opacity', pointerEvents:'none' }}>
        <AnalysisScreen s={feedState} />
      </div>

      {/* DETAIL layer (shares identical Header/Ticker, so chrome appears persistent) */}
      {showDetail && (
        <div style={{ position:'absolute', inset:0, opacity:E.easeInOutCubic(navP),
          willChange:'opacity' }}>
          <div style={{ position:'absolute', inset:0, background:NC.bg }}/>
          <div style={{ position:'absolute', top:0, left:0, right:0 }}>
            <Ticker x={tickerX} dot={0} />
            <Header />
          </div>
          <ArticleDetail scroll={scroll} enter={detailEnter} />
        </div>
      )}

      {/* cursor overlays (captions removed — VO narrates) */}
      <CaptionLayer cues={cues} time={time} />
      <ClickRipple x={CLICK.x} y={CLICK.y} t={rippleT} />
      <PresCursor x={cx} y={cy} press={press} opacity={cursorO} />
    </div>
  );
}

Object.assign(window, { ClickThroughScene, CLICK });
