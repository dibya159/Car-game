// showroom: turntable rings, softboxes, wall grid
const flat=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o});
for(const [r,t] of[[3.5,.04],[3.85,.025]]){const o=add(new T.TorusGeometry(r,t,8,128),flat(0xbfefff),0,.02,0,S);o.rotation.x=PI/2;o.castShadow=false}
for(let i=0;i<8;i++){const a=i*PI/4+.3,g=grp(Math.cos(a)*7,3.4,Math.sin(a)*7,S);g.lookAt(0,.5,0);add(new T.BoxGeometry(1,.7,.15),black,0,0,0,g);add(new T.PlaneGeometry(.9,.6),flat(0xffffff),0,0,.09,g).castShadow=false}
const wall=add(new T.CylinderGeometry(13,13,5,48,6,true),new T.MeshBasicMaterial({color:0x2b6f86,wireframe:true,transparent:true,opacity:.18}),0,2.5,0,S);wall.castShadow=false;
