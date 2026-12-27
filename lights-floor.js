// lights, floor, fog
S.add(new T.HemisphereLight(0x9ab8d8,0x101418,.35));
const sun=new T.DirectionalLight(0xffffff,1.6);sun.position.set(3,6,4);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=5;sun.shadow.bias=-.0005;
Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4});S.add(sun);
const mirror=new T.Reflector(new T.CircleGeometry(14,48),{textureWidth:768,textureHeight:768,color:0x303438});mirror.rotation.x=-PI/2;mirror.position.y=-.005;S.add(mirror);
add(new T.CircleGeometry(14,48),M(0x0d141d,.8,0,{transparent:true,opacity:.8,envMapIntensity:.15}),0,0,0,S).rotation.x=-PI/2;
const beamsG=grp(0,0,0,car),spots=[];
for(const z of[.66,-.66]){const l=new T.SpotLight(0xfff0cc,0,14,.45,.6);l.position.set(2.25,.6,z);l.target.position.set(7,0,z);car.add(l,l.target);spots.push(l);
 const g=new T.ConeGeometry(.8,4,32,1,true);g.translate(0,-2,0);g.rotateZ(PI/2);
 const c=add(g,new T.MeshBasicMaterial({color:0xffe9b8,transparent:true,opacity:.07,blending:2,depthWrite:false,side:2}),2.25,.6,z,beamsG);c.castShadow=false;c.rotation.z=-.08}
const dc=document.createElement('canvas');dc.width=dc.height=64;{const x=dc.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64)}
const dot=new T.CanvasTexture(dc);
const puff=(n,c,size,o)=>Array.from({length:n},()=>{const p=new T.Sprite(new T.SpriteMaterial({map:dot,color:c,transparent:true,opacity:o,depthWrite:false}));p.scale.setScalar(size);p.t=Math.random();car.add(p);return p});
const smoke=puff(30,0x9aa4b0,.2,.2),air=puff(36,0xaee4ff,.035,.7),mist=puff(14,0x6f8fb5,2.8,.05),dust=puff(60,0xffffff,.025,.35);
mist.forEach((p,i)=>p.position.set(Math.cos(i)*4.5,.2,Math.sin(i)*4.5));
dust.forEach(p=>p.position.set(Math.random()*10-5,Math.random()*3,Math.random()*10-5));
// state and sound
const st={engine:0,ac:0,dr:0,pa:0,hood:0,boot:0,cabin:0,wipe:0},q={head:0,ind:0,fan:2,gear:1,temp:22,inside:0,gas:0,rpm:0,spd:0,grade:0,hd:1};
