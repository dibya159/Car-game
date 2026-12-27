const C=new T.Clock();let time=0,frame=0;
R.setAnimationLoop(()=>{const dt=Math.min(C.getDelta(),.05),k=1-Math.exp(-6*dt);time+=dt;
 for(const d in doors){const o=doors[d];o.g.rotation.z+=(-st[d]*1.15-o.g.rotation.z)*k;o.g.rotation.y=-o.s*o.g.rotation.z*.14}
 hood.rotation.z+=(st.hood*.85-hood.rotation.z)*k;boot.rotation.z+=(-st.boot*1.1-boot.rotation.z)*k;
 const run=st.engine,fwd=run&&(inp.gas||joy.y<-.3),back=run&&!fwd&&(inp.rev||joy.y>.3),rev=fwd||back;
 const sp=Math.abs(q.spd),g=Math.min(5,(sp/26|0)+1);if(g!=q.gear){if(g>q.gear&&fwd&&A){fx.shift();q.rpm-=1500}q.gear=g}
 const want=run?(rev?1800+Math.min(1,(sp-(g-1)*26)/26)*4200:850+(sp?(sp-(g-1)*26)*60+sp*5:0)):0;q.rpm+=(want-q.rpm)*(1-Math.exp(-(run?5:3)*dt));q.spd+=((inp.brake?0:fwd?120:back?-30:0)-q.spd)*dt*(inp.brake?3:rev?.5:.8);
 wheels.forEach(w=>w.rotation.z-=q.spd*dt*.3);
 const str=joy.x,v=q.spd/9;head-=str*v*dt*.3;car.rotation.y=head;
 car.position.x=T.MathUtils.clamp(car.position.x+Math.cos(head)*v*dt,-90,90);car.position.z=T.MathUtils.clamp(car.position.z-Math.sin(head)*v*dt,-90,90);
 const {x:X,z:Z}=car.position;for(const o of[mirror,floor]){o.position.x=X;o.position.z=Z}grid.position.set(Math.round(X/2)*2,.005,Math.round(Z/2)*2);sun.position.set(X+3,6,Z+4);sun.target.position.set(X,0,Z);sun.target.updateMatrixWorld();
 if(rev&&!P.size){const d=Math.atan2(Math.sin(-PI/2-th),Math.cos(-PI/2-th));th+=d*dt*2}fronts.forEach(f=>f.rotation.y=-str*.5);swr.rotation.z=-str*2.5;
 car.position.y=run?Math.sin(time*45)*.0015*(1+q.rpm/3000):0;
 q.load=(q.load||0)+((rev&&!inp.brake?1:0)-(q.load||0))*k;sound(run,q.load,inp.brake&&run,joy.x);efan.rotation.x+=q.rpm*dt*.012;
 const blink=q.ind&&time%.8<.4;if(A&&q.ind&&blink!==q.bl)fx.tick(blink);q.bl=blink;
 const sweep=st.wipe?Math.floor(time*4/PI):0;if(A&&st.wipe&&sweep!==q.sw)fx.wipe();q.sw=sweep;
 for(const d in doors){const open=Math.abs(doors[d].g.rotation.z)>.06;if(A&&!open&&doors[d].was&&!st[d])fx.shut();doors[d].was=open}
 hl.emissiveIntensity=q.head*2;spots.forEach(l=>{l.intensity=q.head*1.5;l.distance=q.head*9});beamsG.visible=q.head>0;
 const bl=time%.8<.4?3:0;il.emissiveIntensity=q.ind&1?bl:0;ir.emissiveIntensity=q.ind&2?bl:0;
 tl.emissiveIntensity=q.head?1.2:.15;cab.intensity=st.cabin*1.4;
 wip.forEach(w=>w.rotation.x=st.wipe?-(1-Math.cos(time*4))*.55:0);
 smoke.forEach(p=>{p.visible=!!run;p.t=(p.t+dt*(rev?1.4:.5))%1;p.position.set(-2.35-p.t*1.2,.54+p.t*p.t*.5,.2+Math.sin(p.t*9+p.id)*.1*p.t);p.scale.setScalar(.08+p.t*.4);p.material.opacity=.3*(1-p.t)});
 air.forEach((p,i)=>{p.visible=!!st.ac;p.t=(p.t+dt*q.fan*.35)%1;p.position.set(.56-p.t*.9,.9+p.t*.2+Math.sin(i)*.08*p.t,[-.65,-.35,.7][i%3]+Math.cos(i*3)*.15*p.t);p.material.color.set(q.temp<24?0xaee4ff:0xffb27a);p.material.opacity=.8*(1-p.t)});
 dust.forEach(p=>p.position.y=(p.position.y+dt*.08)%3);
 mist.forEach((p,i)=>p.position.x=Math.cos(i+time*.05)*4.5);
 car.updateMatrixWorld();
 if(q.inside){cam.position.copy(car.localToWorld(new T.Vector3(-.36,1.07,.42)));cam.lookAt(car.localToWorld(new T.Vector3(-.36+Math.cos(pit)*Math.cos(yaw),1.07+Math.sin(pit),.42+Math.cos(pit)*Math.sin(yaw))));cam.fov=fov}
 else{const d=dist*Math.max(1,.85/cam.aspect),a=th+head;cam.position.set(X+d*Math.sin(ph)*Math.sin(a),.7+d*Math.cos(ph),Z+d*Math.sin(ph)*Math.cos(a));cam.lookAt(X,.7,Z);cam.fov=45}
 cam.updateProjectionMatrix();
 const s=Math.abs(Math.round(q.spd));$('spd').textContent=s;
 if(frame++%6==0){cx.fillStyle='#07111d';cx.fillRect(0,0,512,192);cx.strokeStyle='#24566b';cx.lineWidth=3;for(let i=0;i<9;i++){cx.beginPath();cx.moveTo(i*70,0);cx.lineTo(i*70-90,192);cx.moveTo(0,i*30);cx.lineTo(512,i*30-40);cx.stroke()}cx.fillStyle=run?'#ffb23e':'#456';cx.font='700 70px sans-serif';cx.fillText(s+' km/h',20,85);cx.font='34px sans-serif';cx.fillText(Math.round(q.rpm)+' rpm',20,150);cx.fillStyle='#aee4ff';cx.fillText(st.ac?'AC '+q.temp+'°C':'AC off',320,75);cx.fillText(st.ac?'Fan '+q.fan:'',320,130);tx.needsUpdate=true}
 if(frame%3==0)gauges();R.render(S,cam)});
