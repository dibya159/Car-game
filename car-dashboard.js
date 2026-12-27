bx(.34,.14,1.66,leather,.74,.7,0);bx(.3,.22,1.6,carbon,.8,.54,0);bx(.02,.09,1.6,suede,.565,.66,0);tube([[.56,.76,-.82],[.55,.77,0],[.56,.76,.82]],.007,cyan);
for(const z of[.72,.02,-.2,-.72]){bx(.03,.07,.16,line,.56,.7,z);ring(.06,.007,teal,.54,.7,z).rotation.y=PI/2;const o=car.children[car.children.length-1];o.scale.set(1.5,.7,1);bx(.012,.012,.13,alu,.54,.7,z)}
bx(.85,.2,.2,carbon,.16,.4,0);bx(.3,.07,.2,suede,-.3,.52,0);
const cv=document.createElement('canvas');cv.width=512;cv.height=192;const cx=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;
const scr=add(new T.PlaneGeometry(.34,.2),new T.MeshBasicMaterial({map:tx,toneMapped:false}),.46,.61,0);scr.rotation.order='YXZ';scr.rotation.set(-.55,-PI/2,0);
for(let i=0;i<5;i++){cy(.013,.05,alu,.31,.525,-.08+i*.04,'x').rotation.z=1;bx(.02,.008,.02,i==1?tl:gun,.29,.535,-.08+i*.04)}
cy(.035,.02,gun,.18,.51,0);ring(.035,.005,cyan,.18,.522,0).rotation.x=PI/2;
for(const z of[.55,.42,.3])bx(.025,z==.42?.1:.14,.07,alu,.7,.38,z).rotation.z=-.4;
const gc=document.createElement('canvas');gc.width=512;gc.height=192;const gx=gc.getContext('2d'),gt=new T.CanvasTexture(gc);gt.encoding=T.sRGBEncoding;
add(new T.PlaneGeometry(.42,.158),new T.MeshBasicMaterial({map:gt,toneMapped:false}),.54,.83,.42).rotation.y=-PI/2;bx(.05,.03,.48,carbon,.56,.925,.42);
function gauges(){gx.fillStyle='#04101a';gx.fillRect(0,0,512,192);gx.textAlign='center';gx.lineWidth=8;const a=PI*.75,f=Math.min(q.rpm/9000,1)*PI*1.5;
 gx.strokeStyle='#1b3b4a';gx.beginPath();gx.arc(256,100,80,a,a+PI*1.5);gx.stroke();gx.strokeStyle=q.rpm>6500?'#f43':'#4de3ff';gx.beginPath();gx.arc(256,100,80,a,a+f+.01);gx.stroke();
 gx.fillStyle='#fff';gx.font='700 64px sans-serif';gx.fillText(Math.abs(Math.round(q.spd)),256,112);gx.font='22px sans-serif';gx.fillText('km/h',256,142);gx.fillStyle='#4de3ff';gx.fillText(st.engine?'D'+q.gear:'P',256,58);
 gx.fillText(Math.round(q.rpm)+' rpm',80,100);gx.fillText(st.ac?q.temp+'°C':'AC off',430,100);gt.needsUpdate=true}
const sw=grp(.34,.76,.42);sw.rotation.y=PI/2;const swr=grp(0,0,0,sw);
tube([[-.17,.02,0],[-.12,.13,0],[0,.155,0],[.12,.13,0],[.17,.02,0],[.13,-.11,0],[0,-.12,0],[-.13,-.11,0],[-.17,.02,0]],.022,leather,swr);
tube([[-.1,.14,0],[0,.157,0],[.1,.14,0]],.025,carbon,swr);bx(.02,.02,.055,teal,0,.156,0,swr);
for(const x of[-.1,.1]){bx(.11,.05,.02,gun,x,0,0,swr);bx(.02,.09,.015,alu,x*1.25,.07,.03,swr);cy(.017,.02,x>0?tl:teal,x*.8,-.06,-.02,'z',swr)}
beam([0,0,0],[0,-.12,0],alu,.03,swr);cy(.062,.04,leather,0,0,0,'z',swr);ring(.022,.005,gold,0,0,-.025,swr);
tube([[.5,1.1,0],[.44,1.12,0]],.012,black);bx(.03,.07,.22,black,.42,1.11,0);bx(.008,.05,.19,alu,.402,1.11,0);
const wip=[-.45,.15].map(z=>{const g=grp(1.02,.83,z);g.rotation.z=.53;beam([0,0,0],[0,.02,.55],black,.022,g);return g});
const cab=new T.PointLight(0x9fdcff,0,2.5);cab.position.set(-.2,1.12,0);car.add(cab);
