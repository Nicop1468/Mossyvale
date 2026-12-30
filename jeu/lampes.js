// Trois vraies lampes suffisent : elles se placent sur les flammes les plus proches.
// Leur nombre ne change jamais, donc la carte graphique n'a rien à repréparer quand la nuit tombe.
const lampes110=(()=>{
 const T=THREE,vues=new Set(),vraies=[0,1,2].map(()=>{let l=new T.PointLight('#ffb35c',0,4);scene.add(l);l.userData.a=null;return l})
 const recense=r=>r?.traverse(o=>{if(o.isPointLight&&!vraies.includes(o)&&!vues.has(o)){o.isLight=false;vues.add(o)}})
 recense(scene);let salle=null;const p=new T.Vector3(),allumee=o=>{if(!(o.intensity>0))return false;for(let q=o;q;q=q.parent)if(!q.visible)return false;return true}
 // Une pièce créée plus tard est recensée avant son premier affichage.
 function maj(dt){
  if(indoor!==salle){salle=indoor;recense(indoor)}
  let l=[];for(let o of vues){if(!allumee(o))continue;o.getWorldPosition(p);let d=dist(p.x,p.z,pos.x,pos.z);if(d<24)l.push([vraies.some(v=>v.userData.a===o)?d*.8-.4:d,o,p.clone()])}
  l.sort((a,b)=>a[0]-b[0]);l.length=Math.min(3,l.length)
  for(let v of vraies){let e=l.find(e=>e[1]===v.userData.a);if(!e&&v.userData.a){v.intensity-=v.intensity*Math.min(1,dt*4);if(v.intensity<.05){v.intensity=0;v.userData.a=null}}}
  for(let e of l){let v=vraies.find(v=>v.userData.a===e[1]);if(!v){v=vraies.find(v=>!v.userData.a);if(!v)continue;v.userData.a=e[1];v.userData.neuve=1.2;v.intensity=0}v.position.copy(e[2]);v.color.copy(e[1].color);v.distance=e[1].distance;v.decay=e[1].decay;v.intensity+=(e[1].intensity-v.intensity)*Math.min(1,dt*(v.userData.neuve>0?3:9));v.userData.neuve-=dt}
 }
 const oublie=r=>r?.traverse(o=>vues.delete(o))
 boucles99.push(maj)
 return {recense,oublie,maj,vraies}
})()
