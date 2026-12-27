// Race track. Shape badalni ho toh PTS ke [x, z] points badlo.
{
const PTS=[[0,0],[30,0],[52,-14],[46,-40],[18,-46],[0,-30],[-26,-48],[-54,-32],[-52,-6],[-26,0]];
const W=9; // road ki chaudai
const curve=new T.CatmullRomCurve3(PTS.map(([x,z])=>new T.Vector3(x,0,z)),true);
const N=400,P0=curve.getSpacedPoints(N).slice(0,N),side=i=>{const t=curve.getTangentAt(i/N%1);return new T.Vector3(-t.z,0,t.x)};
const track=new T.Group();S.add(track);track.visible=false;
function strip(a,b,y,color){const v=[],c=[],ix=[];for(let i=0;i<=N;i++){const p=P0[i%N],n=side(i),col=new T.Color(color(i));
 for(const o of[a,b]){v.push(p.x+n.x*o,y,p.z+n.z*o);c.push(col.r,col.g,col.b)}if(i<N){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:2}));m.receiveShadow=true;track.add(m)}
strip(-W/2,W/2,.012,i=>0x25282e);
for(const s of[-1,1])strip(s*W/2,s*(W/2+.6),.016,i=>(i>>2)%2?0xd62828:0xeeeeee);
strip(-.08,.08,.018,i=>(i>>2)%3?0x25282e:0xf5c542);
const grass=new T.Mesh(new T.PlaneGeometry(400,400),new T.MeshStandardMaterial({color:0x1f3d24,roughness:1}));grass.rotation.x=-PI/2;grass.position.y=-.01;grass.receiveShadow=true;track.add(grass);
const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.6}));m.position.set(x,y,z);m.castShadow=true;track.add(m)};
for(let i=0;i<9;i++)for(let j=0;j<2;j++)box(.5,.01,1,(i+j)%2?0x111111:0xffffff,6+j*.5,.025,i-4);
for(const z of[-5.4,5.4])box(.25,4,.25,0xcccccc,6,2,z);box(.4,.7,11,0xc41c1c,6,4,0);
for(let i=0;i<N;i+=14)for(const s of[-1,1]){const p=P0[i],n=side(i),x=p.x+n.x*s*8,z=p.z+n.z*s*8;
 if(P0.every(q=>Math.hypot(q.x-x,q.z-z)>7)){box(.3,1.2,.3,0x5b3a1e,x,.6,z);const t=new T.Mesh(new T.ConeGeometry(1.1,2.6,8),new T.MeshStandardMaterial({color:0x2f6b35,roughness:1}));t.position.set(x,2.4,z);track.add(t)}}
// studio aur track ke beech switch
const studio=S.children.filter(o=>(o.geometry&&/Torus|Cylinder/.test(o.geometry.type))||(o.isGroup&&o.position.y==3.4));
const info=document.createElement('div');info.style.cssText='position:fixed;left:50%;top:40%;transform:translateX(-50%);pointer-events:none;text-align:center;text-shadow:0 1px 4px #000;font-size:15px;display:none';document.body.appendChild(info);
const btn=document.createElement('button');btn.textContent='Track';document.getElementById('top').appendChild(btn);
let on_=false,start=0,half=false,best=0;
btn.onclick=()=>{on_=!on_;btn.classList.toggle('on',on_);track.visible=on_;studio.forEach(o=>o.visible=!on_);mirror.visible=floor.visible=!on_;grid.visible=!on_;
 S.fog.density=on_?.008:.035;cam.far=on_?250:80;info.style.display=on_?'block':'none';info.style.top='22%';
 car.position.set(0,0,0);head=0;q.spd=0;start=0;half=false};
(function tick(){requestAnimationFrame(tick);if(!on_)return;
 let k=0,d=1e9;P0.forEach((p,i)=>{const e=Math.hypot(p.x-car.position.x,p.z-car.position.z);if(e<d){d=e;k=i}});
 const now=performance.now(),f=k/N;if(!start&&Math.abs(q.spd)>2)start=now;
 if(f>.4&&f<.6)half=true;
 if(half&&f<.1&&car.position.x>6){const t=(now-start)/1000;if(!best||t<best)best=t;start=now;half=false}
 info.textContent=(start?'Lap '+((now-start)/1000).toFixed(1)+'s':'Race dabao')+(best?' | Best '+best.toFixed(1)+'s':'')+(d>W/2+.6?' | Road se bahar!':'')})();
}
