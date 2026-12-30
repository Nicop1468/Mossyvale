// L'arrière et les côtés des maisons : fenêtres, colombages, lierre, bûches et outils.
const facades110=(()=>{
 const T=THREE,r=new T.Raycaster(),o=new T.Vector3(),d=new T.Vector3();r.camera=cam;let g=913;const al=()=>(g=g*16807%2147483647)/2147483647
 world.updateMatrixWorld(true)
 function mur(f,x,y,dirZ,dirX=0){o.set(dirX?dirX*7:x,y,dirX?x:dirZ*7).applyMatrix4(f.matrixWorld);d.set(-dirX,0,-dirZ).transformDirection(f.matrixWorld);r.set(o,d);r.far=8;let h=r.intersectObject(f,true).find(h=>h.object.visible&&!h.object.isSprite);if(!h)return null;let p=f.worldToLocal(h.point.clone());return dirX?p.x:p.z}
 const volets=['#d86b58','#3f8a76','#d99a34','#5b86b8','#8a63ab','#4d9a62'];let nb=0
 function habille(f,i){
  let s=f.scale.y||1,a=[-1.1,0,1.1].map(x=>mur(f,x,1.25/s,-1)),z=Math.min(...a.filter(v=>v!==null));if(!Number.isFinite(z)||a.some(v=>v===null||Math.abs(v-z)>.2))return
  let k=group(f),c=volets[i%6],fen=(x,y,w=.86,h=.95)=>{B(k,wood,x,y,z-.02,w+.22,h+.22,.12);B(k,i%3?'#ffe3a0':'#a9dbe6',x,y,z-.06,w,h,.09);ornements144.rideaux(k,x,y,z-.106,Math.PI,.86,.95,['#f6e7cb','#d9efe6','#f7d8c4'][i%3]);B(k,cream,x,y,z-.11,.06,h,.03);B(k,cream,x,y,z-.11,w,.06,.03);for(let q of [-1,1]){B(k,c,x+q*(w/2+.24),y,z-.07,.34,h+.14,.08);for(let e of [-.25,0,.25])B(k,wood,x+q*(w/2+.24),y+e*h,z-.12,.28,.04,.03)}
   B(k,wood,x,y-h/2-.2,z-.17,w+.3,.2,.28);for(let n=0;n<5;n++){L(k,leaf,x-.42+n*.21,y-h/2+.02,z-.19,.26,.28,.26);ornements144.fleur(k,[red,gold,white,'#e58497'][(n+i)%4],x-.42+n*.21,y-h/2+.13,z-.21,.14,.14,.14)}}
  if(i%2){fen(-.98,1.55);fen(.98,1.55)}else{fen(.95,1.55);B(k,wood,-.85,1.02,z-.02,1.02,1.96,.13);B(k,c,-.85,1,z-.07,.82,1.8,.09);for(let e of [.55,1.45])B(k,dark,-.85,e,z-.12,.8,.07,.03);O(k,gold,-.56,1,z-.15,.1,.1,.1);B(k,'#a99c92',-.85,.06,z-.28,1.1,.14,.5)}
  for(let q of [-1,1])B(k,wood,q*.02+q*2.02,1.2,z-.04,.14,2.4,.1);B(k,wood,0,2.36,z-.05,4.1,.15,.12);B(k,'#a0684a',0,.17,z-.045,4.1,.36,.12)
  // Lierre d'un côté, bûches ou outils de l'autre
  let q=i%4<2?1:-1;ornements144.lierre(k,q*1.82,.05,z-.1,Math.PI,[1,1.14,1]);ornements144.lierre(k,q*1.52,.02,z-.09,Math.PI,[-.8,.62,1])
  if(i%3===0)for(let y=0;y<3;y++)for(let n=0;n<4-y;n++){let b=C(k,n%2?'#a56b3c':'#8f5830',-q*1.55+(n-(3-y)/2)*.27,.17+y*.24,z-.3,.26,.5,.26);b.rotation.x=Math.PI/2}
  if(i%3===1){let b=group(k,-q*1.72,0,z-.3);C(b,'#a56b3c',0,.36,0,.52,.72,.52);for(let y of [.14,.56])C(b,dark,0,y,0,.55,.05,.55);C(b,'#5fb7d4',0,.7,0,.44,.03,.44)}
  if(i%3===2){for(let n=0;n<2;n++){let m=B(k,'#b98048',-q*(1.6+n*.24),.85,z-.16,.05,1.6,.05);m.rotation.x=-.07;B(k,n?'#9aa7ad':'#c9d3d6',-q*(1.6+n*.24),n?1.62:.14,z-.17,.24,.22,.05)}}
  texturize(k);batch(k);nb++
 }
 let l=[...fronts.slice(0,11),...world48.houses];l.forEach((f,i)=>{try{habille(f,i)}catch(e){console.warn(e)}})
 return {get nb(){return nb}}
})()
