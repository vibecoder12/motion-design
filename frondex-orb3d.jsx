// frondex-orb3d.jsx — THREE.js proof: the Frondex "orb" (emerald glass ring +
// sphere) as REAL 3D geometry. Drives a glass material, studio env, orbiting
// camera, and a linear-repeat beat — all as a pure function of the Stage clock.
// Demonstrates axes 1/2/4/6 (medium · camera · material · environment).

const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const seg=(t,a,b)=>clamp((t-a)/(b-a),0,1);
const lerp=(a,b,p)=>a+(b-a)*p;
const easeOut=x=>1-Math.pow(1-x,3);
const easeInOut=x=>x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;

function buildOrb(THREE, envMap){
  const g = new THREE.Group();
  const glass = new THREE.MeshPhysicalMaterial({
    transmission: 1.0, thickness: 1.7, roughness: 0.04, ior: 1.5,
    attenuationColor: new THREE.Color('#16b35e'), attenuationDistance: 0.7,
    clearcoat: 1.0, clearcoatRoughness: 0.06, envMap, envMapIntensity: 1.35,
    transparent: true,
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.4, 64, 160), glass);
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.6, 64, 64),
    new THREE.MeshPhysicalMaterial({ color:'#0e8a48', roughness:0.18, metalness:0.0,
      clearcoat:1.0, clearcoatRoughness:0.12, envMap, envMapIntensity:1.0 }));
  g.add(ring); g.add(core);
  g.userData.ring = ring; g.userData.core = core;
  return g;
}

function Orb3DScene(){
  const t = window.useTime();
  const FX = window.FX;
  const hostRef = React.useRef(null);
  const objRef = React.useRef(null);

  // ── mount THREE once ──
  React.useEffect(()=>{
    const THREE = window.THREE;
    if(!THREE || !hostRef.current) return;
    const W=1920,H=1080;
    const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:false });
    renderer.setSize(W,H); renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    hostRef.current.appendChild(renderer.domElement);
    renderer.domElement.style.width='1920px'; renderer.domElement.style.height='1080px';

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f1ece1');

    // env gradient (cream → white → soft green) for reflections + transmission
    const c = document.createElement('canvas'); c.width=1024; c.height=512;
    const cx = c.getContext('2d');
    const grad = cx.createLinearGradient(0,0,0,512);
    grad.addColorStop(0,'#ffffff'); grad.addColorStop(0.45,'#f3efe6');
    grad.addColorStop(0.7,'#e7f3ea'); grad.addColorStop(1,'#cfe6d6');
    cx.fillStyle=grad; cx.fillRect(0,0,1024,512);
    // soft light blobs for specular interest
    cx.globalAlpha=0.5;
    cx.fillStyle='#ffffff'; cx.beginPath(); cx.ellipse(300,150,160,90,0,0,7); cx.fill();
    cx.fillStyle='#bfe8cc'; cx.beginPath(); cx.ellipse(760,360,180,120,0,0,7); cx.fill();
    cx.globalAlpha=1;
    const equ = new THREE.Texture(c); equ.mapping=THREE.EquirectangularReflectionMapping;
    equ.colorSpace=THREE.SRGBColorSpace; equ.needsUpdate=true;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envMap = pmrem.fromEquirectangular(equ).texture;
    scene.environment = envMap;

    const camera = new THREE.PerspectiveCamera(34, W/H, 0.1, 100);
    camera.position.set(0,0,6.4);

    // lights (env does most; add a key + rim for crisp highlights)
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4,6,5); scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fe6bb, 1.4); rim.position.set(-5,-2,-4); scene.add(rim);
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    // hero orb + 4 satellites (linear repeat)
    const hero = buildOrb(THREE, envMap); scene.add(hero);
    const sats = [];
    for(let i=0;i<4;i++){ const s=buildOrb(THREE, envMap); s.scale.setScalar(0); scene.add(s); sats.push(s); }

    objRef.current = { THREE, renderer, scene, camera, hero, sats, pmrem, equ, envMap };
    return ()=>{ try{ renderer.dispose(); pmrem.dispose(); hostRef.current&&hostRef.current.removeChild(renderer.domElement);}catch(e){} };
  },[]);

  // ── per-frame update (pure function of t) ──
  React.useEffect(()=>{
    const o = objRef.current; if(!o) return;
    const { renderer, scene, camera, hero, sats } = o;

    // beats: A form(0-3.4) · B repeat(3.4-7.2) · C settle+brand(7.2-11)
    const form = easeOut(seg(t,0.2,2.4));
    hero.scale.setScalar(lerp(0.0,1.0,form));
    hero.rotation.y = t*0.5;
    hero.rotation.x = Math.sin(t*0.4)*0.18;
    hero.userData.core.rotation.y = -t*0.7;

    // satellites slide out in a row during beat B, retract a touch in C
    const out = easeInOut(seg(t,3.4,6.0));
    const back = easeInOut(seg(t,7.2,8.6));
    const spread = lerp(0, 2.7, out) * lerp(1, 0.92, back);
    sats.forEach((s,i)=>{
      const side = i<2 ? -1 : 1; const rank = (i%2)+1;
      const appear = easeOut(seg(t, 3.4+ (i*0.18), 4.4+(i*0.18)));
      s.scale.setScalar(lerp(0,0.62,appear));
      s.position.x = side*spread*rank;
      s.position.y = Math.sin(t*0.7 + i)*0.12;
      s.rotation.y = t*0.5 + i;
      s.rotation.x = Math.sin(t*0.4+i)*0.16;
    });

    // camera: slow orbit + gentle dolly
    const orb = Math.sin(t*0.18)*0.5;
    const dolly = lerp(6.4, 7.6, easeInOut(seg(t,3.0,6.5)));
    camera.position.x = Math.sin(orb)*dolly;
    camera.position.z = Math.cos(orb)*dolly;
    camera.position.y = lerp(0.1, 0.5, easeInOut(seg(t,0,5))) + Math.sin(t*0.25)*0.1;
    camera.lookAt(0,0,0);

    renderer.render(scene, camera);
  },[t]);

  // brand overlay near the end
  const brand = easeOut(seg(t, 8.2, 9.6));
  return (
    <div style={{ position:'absolute', inset:0, background:FX.bg, overflow:'hidden' }}>
      <div ref={hostRef} style={{ position:'absolute', inset:0 }}/>
      <div style={{ position:'absolute', left:0, right:0, bottom:96, textAlign:'center',
        opacity:brand, transform:`translateY(${(1-brand)*16}px)`, pointerEvents:'none' }}>
        <window.Wordmark size={120}/>
        <div style={{ fontFamily:FX.ui, fontSize:30, color:FX.dim, marginTop:14 }}>
          The AI operating system for markets</div>
      </div>
    </div>
  );
}

function Orb3DApp(){
  return (
    <Stage width={1920} height={1080} duration={11} background={window.FX.bg}
      persistKey="frondex:orb3d" loop={true} autoplay={true}>
      <Orb3DScene/>
    </Stage>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Orb3DApp/>);
