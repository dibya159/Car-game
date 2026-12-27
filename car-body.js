// body
function tex(n,draw,r=1){const c=document.createElement('canvas');c.width=c.height=n;draw(c.getContext('2d'),n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(r,r);t.anisotropy=8;return t}
const grain=tex(128,(x,n)=>{for(let i=0;i<n;i+=2)for(let j=0;j<n;j+=2){const g=80+Math.random()*170|0;x.fillStyle=`rgb(${g},${g},${g})`;x.fillRect(i,j,2,2)}},6);
const weave=tex(64,x=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#999':'#333';x.fillRect(i*8,j*8,7,7)}},14);
const carbon=M(0x3a4048,.28,.7,{map:weave,side:2}),alu=M(0xb8bec4,.3,.95),gun=M(0x555c66,.3,.9),gold=M(0xc79a2e,.3,1),ti=M(0x8a7458,.25,1),bluem=M(0x1c4f9c,.3,.8),orange=M(0xf06a12,.5),line=M(0x030405,.9),
cyan=M(0x053038,.3,0,{emissive:0x52e5ff,emissiveIntensity:2}),teal=M(0x10a5c8,.35,.4),suede=M(0x10275a,1,0,{bumpMap:grain,bumpScale:.01});
paint.color.set(0x0b55a8);paint.metalness=.75;paint.roughness=.3;paint.roughnessMap=grain;
for(const m of[leather,black]){m.bumpMap=grain;m.bumpScale=.005}leather.color.set(0x16191f);
const bx=(a,b,c,m,x,y,z,pa=car)=>add(new T.BoxGeometry(a,b,c),m,x,y,z,pa);
const cy=(r,h,m,x,y,z,ax='y',pa=car)=>{const o=add(cyl(r,h,24),m,x,y,z,pa);if(ax=='x')o.rotation.z=PI/2;if(ax=='z')o.rotation.x=PI/2;return o};
const ring=(r,t,m,x,y,z,pa=car)=>add(new T.TorusGeometry(r,t,8,32),m,x,y,z,pa);
const V3=v=>new T.Vector3(...v);
const tube=(pts,r,m,pa=car)=>add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(V3),false,'catmullrom',.15),48,r,10),m,0,0,0,pa);
// smooth skin through cross sections [x,[[y,z],...]]
function loft(sec,m,pa=car,mir=1){const c=sec.map(([x,p])=>new T.CatmullRomCurve3(p.map(([y,z])=>V3([x,y,z*mir]))).getPoints(14));
 const along=[...Array(15)].map((_,j)=>new T.CatmullRomCurve3(c.map(s=>s[j])).getPoints(36));
 const v=[],uv=[],ix=[];along.forEach((r,j)=>r.forEach((p,i)=>{v.push(p.x,p.y,p.z);uv.push(i/36,j/14)}));
 for(let j=0;j<14;j++)for(let i=0;i<36;i++){const a=j*37+i,b=a+37;ix.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return add(g,m,0,0,0,pa)}
paint.side=2;const wing=[];
bx(3.5,.08,1.6,carbon,-.05,.22,0);
for(const s of[1,-1]){
 // fenders follow the wheel arches
 for(const [cx0,xs,top,w] of[[1.4,[2.28,2.05,1.82,1.62,1.4,1.18,.98,.88],[.52,.68,.8,.89,.91,.88,.82,.8],.98],[-1.4,[-.8,-.98,-1.18,-1.4,-1.62,-1.85,-2.05,-2.18],[.72,.9,1.0,1.03,1.01,.96,.9,.84],1.06]]){
  const sec=xs.map((x,i)=>{const d=x-cx0,b=Math.abs(d)<.48?.4+Math.sqrt(.2304-d*d):.27,t=top[i],z=x>2?w-(x-2)*.7:w;return[x,[[b,z-.02],[(b+t)/2,z+.02],[t-.05,z-.05],[t,z-.2],[t-.07,.6]]]});
  loft(sec,paint,car,s);tube(sec.filter(q=>Math.abs(q[0]-cx0)<.5).map(([x,p])=>[x,p[0][0],s*(w+.01)]),.02,line)}
 loft([[.9,[[.2,.94],[.34,.96]]],[0,[[.2,.86],[.36,.84]]],[-.85,[[.2,1.0],[.46,1.03]]]],carbon,car,s);
 tube([[.95,.2,s*.97],[0,.19,s*.89],[-.9,.2,s*1.04]],.012,cyan);
 loft([[-.82,[[.45,.72],[.7,.8],[.96,.72]]],[-1.05,[[.45,.9],[.7,.98],[.98,.8]]]],line,car,s);
 tube([[1,.8,s*.82],[.62,1.03,s*.72],[.3,1.21,s*.6],[-.3,1.25,s*.6],[-.85,1.13,s*.64],[-1.5,.93,s*.68]],.035,carbon);
 loft([[-.8,[[.8,.82],[1.14,.64]]],[-1.2,[[.86,.86],[1.04,.66]]],[-1.75,[[.92,.82],[.93,.66]]]],paint,car,s);
 // headlamp blades, tail lamps
 tube([[2.3,.5,s*.76],[2.05,.66,s*.84],[1.68,.85,s*.84]],.018,cyan);
 for(let i=0;i<2;i++)add(new T.SphereGeometry(.035,12,8),hl,2.14-i*.14,.64+i*.09,s*.74);
 tube([[-2.21,.86,s*.16],[-2.22,.86,s*.7],[-2.2,.82,s*.96],[-2.23,.68,s*.78],[-2.23,.7,s*.48]],.022,tl);
 add(new T.SphereGeometry(.035,8,8),s>0?ir:il,2.22,.55,s*.88);add(new T.SphereGeometry(.035,8,8),s>0?ir:il,-2.2,.74,s*1.02);
 // wing, quad exhaust
 const n0=car.children.length;
 beam([-1.85,.9,s*.5],[-2.08,1.24,s*.5],carbon,.07);bx(.42,.24,.035,carbon,-2.12,1.27,s*1.03);bx(.42,.012,.045,teal,-2.12,1.39,s*1.03);
 car.children.slice(n0).forEach(o=>wing.push(o));
 for(const z of[.1,.3]){ring(.085,.022,bluem,-2.27,.54,s*z).rotation.y=PI/2;cy(.072,.18,line,-2.18,.54,s*z,'x')}
}
wing.push(loft([[-1.98,[[1.26,-1.02],[1.3,0],[1.26,1.02]]],[-2.14,[[1.3,-1.02],[1.34,0],[1.3,1.02]]],[-2.3,[[1.3,-1.02],[1.31,0],[1.3,1.02]]]],carbon));
// nose
loft([[2.34,[[.45,-.72],[.48,0],[.45,.72]]],[2.2,[[.56,-.7],[.6,0],[.56,.7]]]],paint);
bx(.1,.24,1.3,line,2.22,.34,0);for(let y=0;y<4;y++)for(let i=-9;i<10;i++)ring(.032,.005,gun,2.28,.28+y*.05,i*.065+(y%2)*.032).rotation.y=PI/2;
tube([[2.22,.54,-.86],[2.31,.27,-.66],[2.34,.43,-.42],[2.34,.43,.42],[2.31,.27,.66],[2.22,.54,.86]],.017,cyan);
loft([[2.46,[[.17,-.8],[.17,0],[.17,.8]]],[2.2,[[.22,-.98],[.22,0],[.22,.98]]]],carbon);
// rear, diffuser
bx(.08,.34,1.9,carbon,-2.14,.64,0);for(let i=-4;i<=4;i++)bx(.34,.22,.022,carbon,-2.12,.3,i*.19);bx(.36,.04,1.75,carbon,-2.05,.42,0);
// glass and roof
loft([[1.02,[[.8,-.82],[.84,0],[.8,.82]]],[.3,[[1.2,-.6],[1.25,0],[1.2,.6]]]],glass);
loft([[.3,[[1.2,-.6],[1.26,0],[1.2,.6]]],[-.3,[[1.25,-.6],[1.31,0],[1.25,.6]]],[-.78,[[1.14,-.64],[1.2,0],[1.14,.64]]]],carbon);
bx(.04,.55,1.4,carbon,-.82,.62,0);
