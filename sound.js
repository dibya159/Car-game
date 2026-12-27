// sound engine: everything is synthesised live from the car's state
let AC,A;
function audio(){if(AC){AC.resume();return}AC=new(window.AudioContext||window.webkitAudioContext)();
 const out=AC.createDynamicsCompressor();out.connect(AC.destination);
 const cabin=AC.createBiquadFilter();cabin.type='lowpass';cabin.frequency.value=9000;cabin.connect(out);
 const gn=(v,to)=>{const g=AC.createGain();g.gain.value=v;g.connect(to);return g},fl=(t,f,Q,to)=>{const n=AC.createBiquadFilter();n.type=t;n.frequency.value=f;n.Q.value=Q;n.connect(to);return n};
 const buf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const loop=to=>{const n=AC.createBufferSource();n.buffer=buf;n.loop=true;n.connect(to);n.start(0,Math.random());return n};
 const osc=(t,f,to)=>{const o=AC.createOscillator();o.type=t;o.frequency.value=f;o.connect(to);o.start();return o};
 const eg=gn(0,cabin),lp=fl('lowpass',400,3,eg),sh=AC.createWaveShaper();sh.curve=Float32Array.from({length:257},(_,i)=>Math.tanh((i/128-1)*2.5));sh.connect(lp);
 const pre=gn(.5,sh),lump=gn(.25,pre.gain);
 const har=[[.5,'sawtooth',.35],[1,'sawtooth',.6],[2,'square',.2],[1.01,'triangle',.5]].map(([m,t,v])=>[m,osc(t,30,gn(v,pre))]);
 const am=osc('sine',15,lump),intake=gn(0,cabin),ib=fl('bandpass',500,1,intake);loop(ib);
 const bed=(t,f,Q)=>{const g=gn(0,cabin),n=fl(t,f,Q,g);loop(n);return[g,n]};
 const wind=bed('lowpass',500,.5),squeal=bed('bandpass',2600,25),tyre=bed('bandpass',950,9),blow=bed('lowpass',900,.7);
 const hg=gn(0,out),hf=fl('lowpass',2200,1,hg);osc('sawtooth',405,hf);osc('sawtooth',508,hf);
 const env=(g,v,t,dur)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur)};
 const hit=(f,dur,v,type='bandpass',Q=2,delay=0)=>{const t=AC.currentTime+delay,g=gn(0,out),n=AC.createBufferSource();n.buffer=buf;n.connect(fl(type,f,Q,g));env(g,v,t,dur);n.start(t,Math.random());n.stop(t+dur)};
 const tone=(f,f2,dur,v,type='sine',delay=0)=>{const t=AC.currentTime+delay,g=gn(0,out),o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);o.connect(g);env(g,v,t,dur);o.start(t);o.stop(t+dur)};
 A={har,am,lp,eg,intake,ib,wind,squeal,tyre,blow,hg,cabin,hit,tone}}
const set=(p,v,t=.05)=>p.setTargetAtTime(v,AC.currentTime,t);
const fx={click(){A.hit(3200,.025,.5)},tick(on){A.hit(on?2400:1700,.03,.6,'bandpass',8)},
 open(){A.hit(1800,.05,.7);A.hit(600,.08,.5,'bandpass',3,.07)},shut(){A.tone(110,45,.22,.9);A.hit(350,.14,.8,'lowpass');A.hit(2500,.03,.4,'bandpass',4,.02)},
 gas(){A.hit(3000,.7,.12,'highpass',.7)},ac(on){A.hit(1500,.05,.6);if(on)A.tone(60,120,.6,.15,'triangle',.1)},
 shift(){A.hit(4000,.22,.18,'highpass');A.hit(300,.06,.4,'lowpass')},wipe(){A.hit(700,.45,.12,'bandpass',1.5);A.hit(160,.08,.25,'lowpass')},
 start(){for(let i=0;i<7;i++){A.hit(500,.09,.6,'bandpass',1,i*.13);A.tone(95,70,.11,.35,'square',i*.13)}A.tone(600,900,.9,.05,'sawtooth')},
 stop(){A.tone(70,30,.5,.5);A.hit(200,.3,.5,'lowpass',1,.1)}};
function sound(run,load,brake,str){if(!A)return;const r=Math.max(q.rpm,60),f=r/30,sp=Math.abs(q.spd);
 A.har.forEach(([m,o])=>set(o.frequency,f*m,.03));set(A.am.frequency,f/2);
 set(A.lp.frequency,250+r*.18+load*1400);set(A.eg.gain,q.rpm>200?.16+load*.14+r/60000:0,.08);
 set(A.ib.frequency,300+r*.25);set(A.intake.gain,run?load*.12:0,.1);
 set(A.wind[0].gain,Math.min(sp/120,1)*.3,.2);set(A.wind[1].frequency,300+sp*12);
 set(A.squeal[0].gain,brake&&sp>15?.5:0);set(A.tyre[0].gain,sp>35&&Math.abs(str)>.7?.7:0);
 set(A.blow[0].gain,st.ac?q.fan*.035:0,.3);set(A.blow[1].frequency,500+q.fan*350);
 const open=st.dr||st.pa;set(A.cabin.frequency,q.inside&&!open?1100:9000,.15)}
