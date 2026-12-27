// touch camera: drag, pinch, tap on door
let th=2.35,ph=1.25,dist=7.5,yaw=0,pit=-.26,fov=75,moved=0,pd=0;const P=new Map(),E=R.domElement,ray=new T.Raycaster();
on('view',b=>{q.inside^=1;b.textContent=q.inside?'Bahar':'Andar';yaw=0;pit=-.26});
E.onpointerdown=e=>{E.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size==1)moved=0;pd=0};
E.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];P.set(e.pointerId,[e.clientX,e.clientY]);moved+=Math.abs(dx)+Math.abs(dy);
 if(P.size>1){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd){dist=T.MathUtils.clamp(dist*pd/d,2.4,12);fov=T.MathUtils.clamp(fov*pd/d,35,90)}pd=d}
 else if(q.inside){yaw+=dx*.005;pit=T.MathUtils.clamp(pit+dy*.005,-1,.8)}else{th-=dx*.008;ph=T.MathUtils.clamp(ph-dy*.006,.3,1.5)}};
E.onpointerup=E.onpointercancel=e=>{P.delete(e.pointerId);pd=0;if(moved<8&&e.type=='pointerup'){const r=E.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam);const h=ray.intersectObjects(car.children,true).find(h=>h.object.isMesh);if(h&&h.object.userData.k)toggle(h.object.userData.k)}};
function size(){const w=V.clientWidth,h=V.clientHeight;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
new ResizeObserver(size).observe(V);
