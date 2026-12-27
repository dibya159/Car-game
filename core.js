const T=THREE,$=i=>document.getElementById(i),V=$('v'),PI=Math.PI;
const R=new T.WebGLRenderer({antialias:true});
R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.toneMapping=T.ACESFilmicToneMapping;R.outputEncoding=T.sRGBEncoding;R.toneMappingExposure=.55;V.appendChild(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x090d13);S.fog=new T.FogExp2(0x090d13,.035);
const cam=new T.PerspectiveCamera(50,1,.05,80);
// HDR studio environment
const env=new T.Scene();env.background=new T.Color(0x1a2430);
[[0,6,0,8,.2,3,7],[-7,2,2,.2,3,6,3],[7,3,-2,.2,2,7,4],[0,2,-8,9,1,.2,2],[0,1,8,5,2,.2,1.5]].forEach(a=>{const m=new T.Mesh(new T.BoxGeometry(a[3],a[4],a[5]),new T.MeshBasicMaterial());m.material.color.setScalar(a[6]);m.position.set(a[0],a[1],a[2]);env.add(m)});
S.environment=new T.PMREMGenerator(R).fromScene(env,.03).texture;
const M=(c,r=.5,m=0,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m},o));
const paint=new T.MeshPhysicalMaterial({color:0xb3121f,metalness:.6,roughness:.28,clearcoat:1,clearcoatRoughness:.05,side:2});
const black=M(0x0c0d0f,.7),chrome=M(0xdde3ea,.12,1),leather=M(0x5a3b28,.55),
glass=M(0x9fc4dd,.02,.3,{transparent:true,opacity:.22,side:2,depthWrite:false}),
hl=M(0xffffff,.2,0,{emissive:0xfff2d0,emissiveIntensity:0}),tl=M(0x550000,.3,0,{emissive:0xff1500,emissiveIntensity:.15}),
il=M(0x553300,.3,0,{emissive:0xff9500,emissiveIntensity:0}),ir=il.clone();
const car=new T.Group();S.add(car);
function add(g,m,x=0,y=0,z=0,p=car){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=m!==glass;o.receiveShadow=true;p.add(o);return o}
function grp(x,y,z,p=car){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g}
function shape(pts,d,b=.03){const s=new T.Shape();pts.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));const g=new T.ExtrudeGeometry(s,{depth:d,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:24});g.translate(0,0,-d/2);return g}
const box=(a,b,c)=>shape([[-a/2,-b/2],[a/2,-b/2],[a/2,b/2],[-a/2,b/2]],c);
const cyl=(r,h,n=32)=>new T.CylinderGeometry(r,r,h,n);
function beam(a,b,m,w=.07,p=car){a=new T.Vector3(...a);b=new T.Vector3(...b);const o=add(cyl(w/2,a.distanceTo(b),10),m,0,0,0,p);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return o}
function quad(a,b,c,d,m){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([a,b,c,a,c,d].flat(),3));g.computeVertexNormals();return add(g,m)}
