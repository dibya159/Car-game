// parts.json padhkar "Aur" menu mein customize buttons banata hai
const apply={
 paint:o=>paint.color.set(o.color),
 wheels:o=>buildRim(o.spokes,o.color1,o.color2),
 wing:o=>wing.forEach(m=>m.visible=o.show),
 neon:o=>cyan.emissive.set(o.color),
 headlight:o=>{hl.emissive.set(o.color);spots.forEach(l=>l.color.set(o.color))},
 model:o=>{if(custom){S.remove(custom);custom=null}car.visible=true;if(!o.glb)return;
  new T.GLTFLoader().load(o.glb,g=>{custom=g.scene;const b=new T.Box3().setFromObject(custom),z=b.getSize(new T.Vector3());custom.scale.setScalar(4.4/Math.max(z.x,z.z));
   b.setFromObject(custom);const c=b.getCenter(new T.Vector3());custom.position.set(-c.x,-b.min.y,-c.z);const h=new T.Group();h.add(custom);custom=h;S.add(h);car.visible=false},undefined,()=>$('st').textContent='Model load nahi hua: '+o.glb)}};
let custom=null;
fetch('parts.json',{cache:'no-store'}).then(r=>r.json()).then(parts=>{for(const key in parts){if(!apply[key])continue;let i=0;const list=parts[key],b=document.createElement('button');
 const show=()=>{b.textContent=list[i].name;apply[key](list[i])};b.onclick=()=>{i=(i+1)%list.length;show()};$('more').appendChild(b);show()}
 $('paint').remove()}).catch(e=>{buildRim(5,0xb8bec4,0x555c66);$('st').textContent='parts.json load nahi hua'});
buildRim(5,0xb8bec4,0x555c66);
