// wheels
const wheels=[],fronts=[],rims=[];
function buildRim(n,c1,c2){const a1=M(c1,.3,.95),a2=M(c2,.3,.9);for(const [rim,s] of rims){rim.clear();for(let i=0;i<n;i++)for(const o of[-.11,.11]){const a=i*PI*2/n;beam([Math.cos(a)*.06,Math.sin(a)*.06,s*.12],[Math.cos(a+o*2.6)*.265,Math.sin(a+o*2.6)*.265,s*.1],o>0?a1:a2,.028,rim)}}}
const holes=tex(256,x=>{x.fillStyle='#777';x.fillRect(0,0,256,256);x.fillStyle='#000';for(let r of[60,85,108])for(let i=0;i<24;i++){x.beginPath();x.arc(128+Math.cos(i*PI/12+r)*r,128+Math.sin(i*PI/12+r)*r,5,0,7);x.fill()}});
for(const x of[1.4,-1.4])for(const s of[1,-1]){const h=grp(x,.4,s*.9),w=grp(0,0,0,h);wheels.push(w);if(x>0)fronts.push(h);
 ring(.31,.095,black,0,0,0,w);cy(.3,.14,line,0,0,-s*.04,'z',w).scale.set(.75,.4,.75);ring(.325,.006,cyan,0,0,s*.095,w);
 add(new T.CircleGeometry(.23,32),M(0xffffff,.5,.7,{map:holes,side:2}),0,0,s*.02,w);
 bx(.09,.24,.07,teal,-.18,0,s*.05,h);ring(.27,.022,alu,0,0,s*.1,w);
 const rim=grp(0,0,0,w);rims.push([rim,s]);
 cy(.065,.05,black,0,0,s*.12,'z',w);ring(.025,.006,gold,0,0,s*.15,w);for(let i=0;i<5;i++)cy(.012,.02,alu,Math.cos(i*PI*.4+.6)*.09,Math.sin(i*PI*.4+.6)*.09,s*.13,'z',w)}
