// Chaque arbre garde sa place : un nouvel arbre qui en toucherait un autre se décale, rapetisse un peu,
// ou n'est pas planté. Les rayons sont ceux du feuillage, en mètres.
const plantation142=(()=>{
 const places=[],JEU=.96
 const rayon={village:h=>2.02*h,pin:h=>.33*h,chene:()=>2.12,feuillu:()=>1.65,lampe:()=>.45}
 const touche=(x,z,r,sauf)=>places.some(p=>p!==sauf&&Math.hypot(p.x-x,p.z-z)<(p.r+r)*JEU)
 // Un arbre ne se décale que vers un sol libre : ni chemin, ni toit, ni eau, ni objet déjà posé.
 const sol=(x,z,r,blocs)=>!roofs(x,z,r*.8)&&!wet(x,z,.9)&&clearLane30(x,z,.35,.35,.18)&&verge49(x,z,.75)&&!blocs.some(([a,b,w,d])=>Math.abs(a-x)<w+.55&&Math.abs(b-z)<d+.55)
 function chercher(x,z,r,{ecart=1.4,tailles=[1,.88,.76],libre=()=>true,sauf,blocs=blocks}={}){
  for(let k of tailles){
   if(!touche(x,z,r*k,sauf))return {x,z,k}
   for(let d=.2;d<=ecart+.01;d+=.2)for(let j=0;j<14;j++){let a=j*.4488+d*3,u=x+d*Math.cos(a),v=z+d*Math.sin(a);if(!touche(u,v,r*k,sauf)&&libre(u,v)&&sol(u,v,r*k,blocs))return {x:u,z:v,k}}
  }
  return null
 }
 // Réserve une place et la rend : position et taille à appliquer, ou rien s'il n'y a plus de place.
 function placer(genre,x,z,h,options){let r=rayon[genre](h),q=chercher(x,z,r,options);if(q)places.push({x:q.x,z:q.z,r:r*q.k});return q}
 // Le village est tiré au sort en une fois : on l'éclaircit après coup, sans changer le tirage du reste.
 function village(){
  for(let a of arbors.slice()){
   let [x,z,h]=a,b=blocks.find(q=>q[0]===x&&q[1]===z),g=fixed.children.find(o=>o.isGroup&&o.position.x===x&&o.position.z===z&&o.scale.x===h)
   let q=placer('village',x,z,h,{blocs:blocks.filter(o=>o!==b)})
   if(!q){fixed.remove(g);blocks.splice(blocks.indexOf(b),1);arbors.splice(arbors.indexOf(a),1);continue}
   a[0]=b[0]=q.x;a[1]=b[1]=q.z;a[2]=h*q.k;g.position.set(q.x,0,q.z);g.scale.setScalar(h*q.k)
  }
 }
 // Construit un arbre à la bonne taille autour de son pied : f reçoit le groupe et y plante l'arbre en (x,z).
 function pousser(p,x,z,k,f){if(k===1)return f(p);let g=group(p,x*(1-k),0,z*(1-k));g.scale.setScalar(k);f(g)}
 return {placer,village,pousser,places}
})()
