// Caméra : elle suit le héros, règle sa distance toute seule, contourne les murs et ouvre une fenêtre dans ce qui le cache.
const camera110=(()=>{
 const T=THREE,{trou,trouB}=lumiere110,tete=new T.Vector3(),dir=new T.Vector3(),essai=new T.Vector3(),rayon=new T.Ray(),point=new T.Vector3(),axe=new T.Vector3(),vert=new T.Vector3(0,1,0)
 let serre=0,souris=-9,yaw0=0,pitch0=0,hausse=0,portee=4.4,cache=0,fenetre=0,calme=0,regard=new T.Vector2(),avant=performance.now(),dernier=0
 const auto=()=>opts.camAuto!==false
 const collines=[[...coords[12],3.1,2.5],[quarry47.x,quarry47.z,3.1,2.4]]
 // Obstacles entre la tête et l'objectif : les gros murs repoussent la caméra, le reste s'ouvre.
 function parcours(o,d,l,gros){
  let libre=l;rayon.set(o,d);let x=o.x+d.x*l,z=o.z+d.z*l
  for(let i=Math.floor(Math.min(o.x,x)/6);i<=Math.floor(Math.max(o.x,x)/6);i++)for(let j=Math.floor(Math.min(o.z,z)/6);j<=Math.floor(Math.max(o.z,z)/6);j++)for(let b of zones76.get(i*1024+j)||[]){
   if(gros&&!b.gros110||b.tree76?.scale||b.containsPoint(o))continue
   if(rayon.intersectBox(b,point)){let k=point.distanceTo(o);if(k<libre){libre=k;if(!gros)return k}}}
  for(let f of world48.houses){let u=f.position.x-o.x,v=f.position.z-o.z;if(Math.hypot(u,v)>l+4.4)continue
   for(let k=.3;k<libre;k+=.2){let y=o.y+d.y*k-f.position.y;if(Math.abs(u-d.x*k)<2.78&&Math.abs(v-d.z*k)<2.32&&y<4.3-Math.abs(u-d.x*k)*.55){libre=k;break}}}
  // Les deux collines rocheuses, l'entrée de la crypte et la carrière, sont pleines : l'objectif n'y entre pas.
  if(gros)for(let [u,v,r,q] of collines){let X=o.x-u,Z=o.z-v;if(Math.hypot(X,Z)>l+r||(X/r)**2+(Z/q)**2<1)continue;let bas=groundY(u,v)
   for(let k=.3;k<libre;k+=.15){let y=(o.y+d.y*k-bas)/3.9;if(((X+d.x*k)/r)**2+((Z+d.z*k)/q)**2+y*y<1){libre=k;break}}}
  return libre
 }
 function arbres(o,d,l){for(let t of world48.timber59){if(t.tree?.scale)continue;let u=t[0]-o.x,v=t[1]-o.z,q=d.x*d.x+d.z*d.z;if(q<.01)continue;let k=(u*d.x+v*d.z)/q;if(k<.5||k>l+.6)continue;let h=o.y+d.y*k,r=h>1.9?1.35:.5;if(h<5.6&&Math.hypot(u-d.x*k,v-d.z*k)<r)return true}return false}
 clearCam=()=>{
  let n=performance.now(),dt=Math.min(.1,(n-avant)/1000);avant=n;if(room>=0)return
  tete.set(pos.x,pos.y+1.3,pos.z);dir.copy(eye.position).sub(tete);let l=dir.length();dir.normalize();axe.crossVectors(dir,vert).normalize()
  // Si un mur bloque, la caméra prend de la hauteur plutôt que de se coller au héros.
  let mieux=Infinity,choix=0,place=l;for(let a of [0,.28,.55,.85,1.1]){essai.copy(dir).applyAxisAngle(axe,a);if(essai.y>.97)break;let f=parcours(tete,essai,l,true),c=(l-Math.max(0,f-.3))/l+a*.42;if(c<mieux-.02){mieux=c;choix=a;place=f}}
  hausse+=(choix-hausse)*(1-Math.exp(-dt*(choix>hausse?5:1.8)));dir.applyAxisAngle(axe,hausse)
  let f=parcours(tete,dir,l,true),but=f<l?Math.max(Math.min(l,2.9),f-.3):l;serre+=((f<2.6?1:0)-serre)*(1-Math.exp(-dt*5));portee+=(but-portee)*(1-Math.exp(-dt*(but<portee?15:2.4)));portee=Math.min(portee,l)
  eye.position.copy(tete).addScaledVector(dir,portee);eye.position.y=Math.max(eye.position.y,groundY(eye.position.x,eye.position.z)+.4);hero.visible=portee>.8
  cache=parcours(tete,dir,portee-.1,false)<portee-.2||arbres(tete,dir,portee)?1:0
 }
 // Fenêtre ronde dans le décor, seulement quand le héros est réellement caché.
 globalThis.ouvrir110=c=>{
  let w=trou.value;w[3]=0;if(room>=0||battle||intro||flight18||run17||(c!==eye&&c!==cam)||c===eye&&!tp)return
  if(c===cam){tete.set(pos.x,pos.y+.9,pos.z);cam.getWorldDirection(dir).negate();cache=parcours(tete,dir,13,false)<13||arbres(tete,dir,13)?1:0}
  let n=performance.now(),dt=Math.min(.1,(n-dernier)/1000);dernier=n;fenetre+=(cache-fenetre)*(1-Math.exp(-dt*7));if(fenetre<.02)return
  point.set(pos.x,pos.y+.95,pos.z).applyMatrix4(c.matrixWorldInverse);w[0]=point.x;w[1]=point.y;w[2]=point.z;w[3]=(c===cam?1.75:1.12+1.1*serre)*fenetre
  trouB.value[0]=c===cam?1:0;trouB.value[1]=pos.y+.5
 }
 boucles99.push(dt=>{
  if(intro||battle||room>=0||flight18||rowing48||run17||cast||!first||!tp){yaw0=yaw;pitch0=pitch;globalThis.zoom110=0;return}
  let bouge=yaw-yaw0-(globalThis.tourne110||0);globalThis.tourne110=0;if(Math.abs(Math.atan2(Math.sin(bouge),Math.cos(bouge)))>1e-5||Math.abs(pitch-pitch0)>1e-5||grab)souris=tick
  let marche=pas110>.6,t=tick-souris;calme=marche?0:calme+dt
  // Quand la souris guide le regard, c’est elle seule qui tourne la caméra.
  if(auto()&&marche&&t>.9&&!target&&!globalThis.regard120?.vise){
   let d=Math.atan2(Math.sin(hero.rotation.y),-Math.cos(hero.rotation.y))-yaw;d=Math.atan2(Math.sin(d),Math.cos(d))
   // Rien quand on recule vers l'objectif : la caméra ne tourne que si l'on part de côté.
   let k=clamp((t-.9)/1.1,0,1)*clamp(pas110/5,.35,1.25);yaw+=Math.sin(d)*(Math.abs(d)>2.5?.25:1)*k*1.25*dt
   let y=clamp((groundY(pos.x+Math.sin(yaw)*3,pos.z-Math.cos(yaw)*3)-pos.y)*.14,-.16,.12);pitch+=((-.03+y)-pitch)*(1-Math.exp(-dt*.7*k))
  }
  // Recul en courant ou à découvert, rapprochement pour une rencontre ou une pause.
  let z=0;if(auto()){let ouvert=!roofs(pos.x,pos.z,6.5),qui=walkers.some(w=>w.npc&&w.obj.visible&&dist(w.x,w.z,pos.x,pos.z)<2.4);z=(ride?1.15:0)+(pas110>5.2?.75:0)+(ouvert?.55:0)-(qui&&!marche?1.05:0)-(calme>9&&!qui?.75:0)}
  let v=globalThis.zoom110||0;globalThis.zoom110=v+(Math.max(z,2.2-tpDist)-v)*(1-Math.exp(-dt*1.1))
  yaw0=yaw;pitch0=pitch
 })
 // Les personnages ne sont jamais percés : ils gardent leurs propres matières, exclues de la fenêtre.
 const doubles=new Map(),proteger=racine=>racine?.traverse(o=>{let m=o.material;if(!m||Array.isArray(m)||!(m.isMeshStandardMaterial||m.isMeshBasicMaterial)||m.defines&&'LISSE110' in m.defines)return;let d=doubles.get(m);if(!d){d=m.clone();d.onBeforeCompile=m.onBeforeCompile;d.customProgramCacheKey=m.customProgramCacheKey;d.defines={...m.defines,LISSE110:''};doubles.set(m,d)}o.material=d})
 const persos=()=>{proteger(hero);proteger(buddy);proteger(bike);for(let w of walkers)proteger(w.obj);for(let m of animals)proteger(m.root)}
 let ronde=0;persos();boucles99.push(dt=>{if((ronde-=dt)<0){ronde=.4;persos()}})
 // Clic molette : replace la caméra derrière le héros.
 let retour=0;R.domElement.addEventListener('mousedown',e=>{if(e.button===1&&first&&tp&&!battle){e.preventDefault();retour=.45}})
 boucles99.push(dt=>{if(retour>0){retour-=dt;let d=Math.atan2(Math.sin(hero.rotation.y),-Math.cos(hero.rotation.y))-yaw;yaw+=Math.atan2(Math.sin(d),Math.cos(d))*(1-Math.exp(-dt*11));yaw0=yaw}})
 return {proteger,parcours,get fenetre(){return fenetre},get portee(){return portee},get hausse(){return hausse},get cache(){return cache}}
})()
