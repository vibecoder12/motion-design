// cc-show-app.jsx — full-bleed mount of the refined Device Cascade slideshow.
// The slideshow runs on its own continuous clock (useClock), so we don't use the
// Stage scrubber — just a 1920×1080 canvas scaled to fit the viewport (letterboxed).
function useFitScale(w, h){
  const [s, setS] = React.useState(1);
  React.useEffect(()=>{
    const fit = ()=> setS(Math.min(window.innerWidth/w, window.innerHeight/h));
    fit(); window.addEventListener('resize', fit);
    return ()=> window.removeEventListener('resize', fit);
  }, [w,h]);
  return s;
}
function CCShowApp(){
  const s = useFitScale(1920,1080);
  return (
    <div style={{ position:'fixed', inset:0, background:'#000', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden' }}>
      <div style={{ width:1920, height:1080, position:'relative', transform:`scale(${s})`, flexShrink:0 }}>
        <window.CCCascadeShow/>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<CCShowApp/>);
