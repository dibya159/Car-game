function toggle(k){st[k]^=1;const b=document.querySelector(`[data-k=${k}]`);b.classList.toggle('on',!!st[k]);audio();if(k=='dr'||k=='pa'){if(st[k])fx.open()}else if(k=='hood'||k=='boot'){fx.open();fx.gas()}else if(k=='ac')fx.ac(st.ac);else fx.click()}
document.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>toggle(b.dataset.k));
const on=(i,f)=>$(i).onclick=()=>f($(i));
let crank=0;on('go',b=>{audio();if(crank)return;const set_=v=>{st.engine=v;b.textContent=v?'Stop':'Start';b.classList.toggle('on',!!v);$('st').textContent=v?'Engine chalu':'Engine band'};
 if(st.engine){set_(0);fx.stop()}else{crank=1;fx.start();$('st').textContent='Starting...';setTimeout(()=>{crank=0;set_(1);q.rpm=2600},950)}});
on('head',b=>{q.head=(q.head+1)%3;b.textContent='Light '+['off','low','high'][q.head];b.classList.toggle('on',q.head>0)});
on('ind',b=>{q.ind=(q.ind+1)%4;b.textContent='Indi '+['off','L','R','haz'][q.ind];b.classList.toggle('on',q.ind>0)});
const H=$('horn');H.onpointerdown=e=>{audio();H.setPointerCapture(e.pointerId);set(A.hg.gain,.25,.01)};H.onpointerup=H.onpointercancel=()=>set(A.hg.gain,0,.03);
on('cold',()=>q.temp=Math.max(16,q.temp-1));on('warm',()=>q.temp=Math.min(30,q.temp+1));
on('fan',b=>{q.fan=q.fan%4+1;b.textContent='Fan '+q.fan});
on('paint',()=>{const c=[0x0b55a8,0xb3121f,0xe9edf0,0x15171a,0xd99a12];q.c=((q.c||0)+1)%5;paint.color.set(c[q.c])});
on('grade',b=>{q.grade=(q.grade+1)%3;b.textContent='Look '+['studio','cinema','neon'][q.grade];R.domElement.style.filter=['none','sepia(.25) contrast(1.15) saturate(1.2)','hue-rotate(25deg) saturate(1.6) contrast(1.1)'][q.grade]});
on('hd',b=>{q.hd^=1;b.textContent=q.hd?'HD':'Smooth';R.setPixelRatio(q.hd?Math.min(devicePixelRatio,2):1);R.shadowMap.enabled=!!q.hd;mirror.visible=!!q.hd;S.traverse(o=>o.material&&(o.material.needsUpdate=true));size()});
const inp={gas:0,brake:0,rev:0},joy={x:0,y:0};let head=0;
for(const k in inp){const b=$(k);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);inp[k]=1;if(!st.engine)$('st').textContent='Pehle Start dabao'};b.onpointerup=b.onpointercancel=()=>inp[k]=0}
const J=$('joy');let jid=null;
const jm=e=>{if(e.pointerId!==jid)return;const r=J.getBoundingClientRect();let x=(e.clientX-r.left-65)/50,y=(e.clientY-r.top-65)/50;const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;$('knob').style.transform=`translate(${joy.x*40}px,${joy.y*40}px)`};
const je=e=>{if(e.pointerId!==jid)return;jid=null;joy.x=joy.y=0;$('knob').style.transform=''};
J.onpointerdown=e=>{jid=e.pointerId;J.setPointerCapture(jid);jm(e)};J.onpointermove=jm;J.onpointerup=J.onpointercancel=je;
on('menu',()=>$('more').classList.toggle('show'));
document.oncontextmenu=e=>e.preventDefault();
const grid=new T.GridHelper(200,100,0x5b7a99,0x3a5570);grid.position.y=.005;S.add(grid);
for(let i=0;i<0;i++){const x=(Math.random()-.5)*160,z=(Math.random()-.5)*160;if(Math.hypot(x,z)>9){const h=1+Math.random()*3;add(new T.BoxGeometry(.8,h,.8),M([0x2b6cb0,0xb7791f,0x718096][i%3],.4,.3),x,h/2,z,S)}}
const floor=S.children.find(o=>o.isMesh&&o.material.opacity==.8);
