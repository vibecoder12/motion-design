// capture-ui.js — paste this into the browser DevTools CONSOLE on the REAL page
// you want reconstructed, then hand me the downloaded JSON. It is the single most
// useful artifact for a pixel-faithful rebuild: it records every visible element's
// exact geometry + computed styles + fonts + colors + asset URLs — so I copy, not guess.
//
// USAGE
//   1. Open the real product page. Arrange it to the exact state you want (e.g. the
//      dropdown open, the modal showing).
//   2. Open DevTools → Console. Paste this whole file. Press Enter.
//   3. (Optional) To capture just one component instead of the whole page, first
//      right-click the element → "Store as global variable" (gives you `temp1`), then
//      run:  captureUI(temp1)
//      Otherwise it captures document.body.
//   4. A `ui-capture.json` file downloads. Send me that (plus any logo/icon files and
//      the screenshot for visual reference).
//
// It also copies a compact summary to your clipboard. Nothing leaves your machine
// except the file you choose to share.

(function () {
  const STYLE_KEYS = [
    // box / layout
    'display','position','top','right','bottom','left','zIndex','boxSizing',
    'width','height','minWidth','minHeight','maxWidth','maxHeight',
    'marginTop','marginRight','marginBottom','marginLeft',
    'paddingTop','paddingRight','paddingBottom','paddingLeft',
    // fl/grid
    'flexDirection','flexWrap','justifyContent','alignItems','alignSelf','flexGrow','flexShrink','flexBasis','gap',
    'gridTemplateColumns','gridTemplateRows','gridAutoFlow',
    // type
    'fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing',
    'textAlign','textTransform','textDecorationLine','whiteSpace','color',
    // paint
    'backgroundColor','backgroundImage','backgroundSize','backgroundPosition','backgroundRepeat',
    'opacity','mixBlendMode','backdropFilter','filter',
    // border / shape
    'borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth',
    'borderTopColor','borderStyle','borderTopLeftRadius','borderTopRightRadius',
    'borderBottomRightRadius','borderBottomLeftRadius','boxShadow','outline',
    // misc
    'transform','transformOrigin','overflow','cursor','transitionProperty',
  ];
  // styles whose default we drop to keep the JSON small
  const DEFAULTS = {
    display:'block', position:'static', zIndex:'auto', opacity:'1',
    marginTop:'0px',marginRight:'0px',marginBottom:'0px',marginLeft:'0px',
    paddingTop:'0px',paddingRight:'0px',paddingBottom:'0px',paddingLeft:'0px',
    borderTopWidth:'0px',borderRightWidth:'0px',borderBottomWidth:'0px',borderLeftWidth:'0px',
    borderTopLeftRadius:'0px',borderTopRightRadius:'0px',borderBottomRightRadius:'0px',borderBottomLeftRadius:'0px',
    boxShadow:'none', backgroundImage:'none', backgroundColor:'rgba(0, 0, 0, 0)',
    transform:'none', filter:'none', backdropFilter:'none', mixBlendMode:'normal',
    letterSpacing:'normal', textTransform:'none', whiteSpace:'normal', overflow:'visible',
    fontStyle:'normal', textDecorationLine:'none', flexGrow:'0', flexShrink:'1', gap:'normal',
    minWidth:'0px', minHeight:'0px', maxWidth:'none', maxHeight:'none', outline:'rgb(0,0,0) none 0px',
    cursor:'auto', transitionProperty:'all', borderStyle:'none',
  };

  const fonts = new Set(), colors = {}, assets = new Set();
  const bump = (c) => { if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'rgb(0, 0, 0)') colors[c] = (colors[c]||0)+1; };

  function snap(el, rootRect, depth) {
    if (!(el instanceof Element)) return null;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return null;
    const r = el.getBoundingClientRect();
    if (r.width < 1 && r.height < 1 && el.children.length === 0) return null;

    const styles = {};
    for (const k of STYLE_KEYS) {
      const v = cs[k];
      if (v == null || v === '') continue;
      if (DEFAULTS[k] !== undefined && v === DEFAULTS[k]) continue;
      styles[k] = v;
    }
    fonts.add(cs.fontFamily);
    bump(cs.color); bump(cs.backgroundColor); bump(cs.borderTopColor);
    if (cs.backgroundImage && cs.backgroundImage !== 'none') {
      styles.backgroundImage = cs.backgroundImage;
      const m = cs.backgroundImage.match(/url\(["']?([^"')]+)/); if (m) assets.add(m[1]);
    }

    // own text (not descendants)
    let ownText = '';
    el.childNodes.forEach(n => { if (n.nodeType === 3) ownText += n.textContent; });
    ownText = ownText.replace(/\s+/g, ' ').trim();

    const node = {
      tag: el.tagName.toLowerCase(),
      ...(el.id ? { id: el.id } : {}),
      ...(el.className && typeof el.className === 'string' ? { class: el.className } : {}),
      rect: { x: Math.round(r.left - rootRect.left), y: Math.round(r.top - rootRect.top), w: Math.round(r.width), h: Math.round(r.height) },
      styles,
    };
    if (ownText) node.text = ownText;
    if (el.tagName === 'IMG') { node.src = el.currentSrc || el.src; assets.add(node.src); }
    if (el.tagName === 'svg') { node.svg = el.outerHTML.slice(0, 4000); }

    if (el.tagName !== 'svg' && depth < 22) {
      const kids = [];
      for (const c of el.children) { const k = snap(c, rootRect, depth + 1); if (k) kids.push(k); }
      if (kids.length) node.children = kids;
    }
    return node;
  }

  window.captureUI = function (root) {
    root = root || document.body;
    const rootRect = root.getBoundingClientRect();
    const tree = snap(root, rootRect, 0);
    const out = {
      url: location.href,
      capturedAt: new Date().toISOString(),
      viewport: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio },
      rootSize: { w: Math.round(rootRect.width), h: Math.round(rootRect.height) },
      fonts: [...fonts],
      colors: Object.entries(colors).sort((a,b)=>b[1]-a[1]).map(([c,n])=>({ color:c, count:n })),
      assets: [...assets],
      tree,
    };
    const json = JSON.stringify(out, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'ui-capture.json'; a.click();
    try { navigator.clipboard.writeText(`captured ${out.colors.length} colors, ${out.fonts.length} font stacks, ${out.assets.length} assets from ${out.url}`); } catch (e) {}
    console.log('%cui-capture.json downloaded.', 'color:#1f8f4d;font-weight:bold', out);
    return out;
  };

  // auto-run on whole page; for one component run captureUI(temp1) after storing it.
  window.captureUI();
})();
