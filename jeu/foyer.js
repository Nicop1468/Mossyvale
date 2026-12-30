// La maison vécue de l’intérieur : caméra qui reste dans la pièce, déco posée au doigt et à l’œil (sol, murs, dessus des meubles),
// et gestes du quotidien : cuisiner, manger à table, boire un café, se coucher, entrer et sortir par la porte.
globalThis.foyer140=(()=>{
 const T=THREE,PI=Math.PI,DEDANS=()=>room===0,grande=()=>home33().large?1.45:1
 const lim=()=>room>0?{x:5.77,n:-4.27,s:4.36,sol:5.72}:haut76?{x:7.95,n:-4.06,s:4.36,sol:7.55}:{x:5.77*grande(),n:-4.27,s:4.36,sol:5.72*grande()}
 const doux=k=>{k=clamp(k,0,1);return k*k*(3-2*k)},rond=v=>Math.round(v*1000)/1000
 const el=(t,id,h='')=>{let e=document.createElement(t);e.id=id;e.innerHTML=h;document.body.append(e);return e}

 // ---------- Ce qui est posé
 const mural=v=>!!v[6],auSol=v=>!v[5]&&!mural(v)&&genre140(v[0])!=='tapis',dur=v=>auSol(v)&&v[0]!==4&&(genre140(v[0])==='sol'||sizes[v[0]][0]>.55)
 const angleMur=m=>[0,0,-PI/2,PI,PI/2][m],angle=v=>mural(v)?angleMur(v[6]):(v[3]||0)*PI/2
 // Rectangle occupé au sol. Une déco murale avance d’une demi-profondeur dans la pièce.
 function boite(v){let [w,d]=sizes[v[0]],t=angle(v),e=mural(v)?d/2:0;return {x:v[1]+e*Math.sin(t),z:v[2]+e*Math.cos(t),w:w/2,d:d/2,c:Math.cos(t),s:Math.sin(t),t}}
 const local=(b,x,z)=>{let u=x-b.x,v=z-b.z;return [u*b.c-v*b.s,u*b.s+v*b.c]},monde=(b,u,v)=>[b.x+u*b.c+v*b.s,b.z-u*b.s+v*b.c]
 const dans=(b,x,z,m=0)=>{let [u,v]=local(b,x,z);return Math.abs(u)<b.w+m&&Math.abs(v)<b.d+m}
 const ecart=(b,x,z)=>{let [u,v]=local(b,x,z);return Math.hypot(Math.max(0,Math.abs(u)-b.w),Math.max(0,Math.abs(v)-b.d))}
 function touche(a,b,m){
  for(let [q,r] of [[a,b],[b,a]])for(let [ax,az,e] of [[q.c,-q.s,q.w],[q.s,q.c,q.d]]){
   let D=Math.abs((r.x-q.x)*ax+(r.z-q.z)*az),R=Math.abs(r.c*ax-r.s*az)*r.w+Math.abs(r.s*ax+r.c*az)*r.d;if(D>=e+R-m)return false}
  return true
 }
 const etendue=b=>[Math.abs(b.c)*b.w+Math.abs(b.s)*b.d,Math.abs(b.s)*b.w+Math.abs(b.c)*b.d]
 // Les objets posés sur un meuble ou une étagère le suivent.
 const dessus=(v,liste)=>genre140(v[0])==='tapis'||genre140(v[0])==='objet'?[]:liste.filter(q=>q!==v&&q[5]&&!mural(q)&&dans(boite(v),q[1],q[2],.03)&&(!mural(v)||Math.abs(q[5]-v[5])<.6))
 // Une déco venue d’ailleurs (visite) est vérifiée avant d’être montrée.
 function sain(v){let n=(x,a,b)=>Number.isFinite(x)?clamp(x,a,b):0,q=[v[0],v[1],v[2],((n(v[3],-1e3,1e3)%4)+4)%4,(v[4]>>>0)%7];if(v[5]>0)q[5]=n(v[5],0,3.2);if(genre140(v[0])==='mur')q[6]=[1,2,3,4].includes(v[6])?v[6]:1;return q}
 // Première ouverture : les anciens meubles fixes deviennent de vrais meubles. Tout ce que le joueur avait posé reste à sa place.
 function garnir(){
  let h=home33(),l=h.decor;if(l.some(v=>v[0]===CUISINE140))return
  let k=grande(),X=5.77*k,vide=!l.length
  l.unshift([CUISINE140,0,-3.77,0,1],[LIT140,-4*k,.35,0,0],[BUFFET140,4*k,0,0,0],[LAMPE140,rond(4*k-.55),0,0,2,1.08],[PLANTE140,-5.1*k,-3.75,0,0],[PLANTE140,5.1*k,-3.75,0,0],[TABLEAU140,-X,.4,0,0,2.25,4],[PENDULE140,0,-4.27,0,0,2.72,1],[FANIONS140,X,.2,0,0,2.7,2],...vide?[[9,3.4,2.45,0,1],[8,3.4,1.5,0,1],[8,3.4,3.42,2,1]]:[])
 }
 // La pièce s’agrandit : les meubles s’écartent, les objets restent sur leur meuble.
 function agrandir(l){let av=l.map(v=>v.slice()),sup=l.map((v,i)=>v[5]&&!mural(v)?av.findIndex((q,j)=>j!==i&&dessus(q,av).includes(av[i])):-1);l.forEach((v,i)=>{let s=sup[i];v[1]=rond(s<0?v[1]*1.45:av[s][1]*1.45+v[1]-av[s][1])})}

 // ---------- Meubles en volume, lampes et flammes
 const LUEURS={3:[0,1.5,0],10:[0,.62,.55],[start33-1]:[0,1.34,0],[start33+2]:[0,.92,0],[LAMPE140]:[0,.45,0],[N140+11]:[0,.4,0],[APPLIQUE140]:[0,.02,.35],[LUMIERES140]:[0,-.1,.3]}
 const mAllume=new T.MeshStandardMaterial({color:'#ffe9ae',emissive:'#ffb347',emissiveIntensity:1.5,roughness:.4}),mEteint=new T.MeshStandardMaterial({color:'#f4e3bd',roughness:.5})
 let meuble=null,lampes=[],aiguilles=[],hautes=[],eteintes=new Map(),cles=new Set()
 function batir(v,parent){
  let a=group(parent,v[1],v[5]||0,v[2]),special=false;a.rotation.y=angle(v);piece(a,v[0],tints[(v[4]||0)%7])
  a.traverse(o=>{if(o.material===mats['#ffdb83']){o.material=mEteint;o.userData.ampoule=true;special=true}if(o.userData.fish||o.userData.flame||o.userData.flamme||o.userData.aiguille||o.userData.literie)special=true})
  if(!special)batch(a);return a
 }
 furniture=function(){
  if(!rooms[0])return;if(!haut76)garnir();meuble=decor76()
  if(!furnishings)furnishings=group(haut76?grenier76:rooms[0]);lampes110.oublie(furnishings);furnishings.clear();lampes=[];aiguilles=[];hautes=[]
  for(let v of decor76()){
   let a=batir(v,furnishings),b=boite(v),p=LUEURS[v[0]]
   if(p){let l=new T.PointLight('#ffb765',0,v[0]===LUMIERES140?5:6.5);l.position.set(...p);a.add(l);let feux=[];a.traverse(o=>{if(o.userData.ampoule||o.userData.flame||o.userData.flamme)feux.push(o)});lampes.push({v,l,feux,k:-1})}
   a.traverse(o=>{if(o.userData.aiguille)aiguilles.push(o)})
   if(auSol(v)){let y=new T.Box3().setFromObject(a).max.y;if(y>1.55)hautes.push([b,y])}
  }
  texturize(furnishings);lampes110.recense(furnishings);gridCache.clear();links.clear()
 }
 const cleLampe=v=>[+haut76,v[0],v[1],v[2],v[5]||0].join(),allumee=v=>eteintes.get(cleLampe(v))??(v[0]===10||interieur110.nuit()>.3)
 function basculer(v){eteintes.set(cleLampe(v),!allumee(v));bruits123.menu('clic')}
 function eclairer(){
  for(let q of lampes){let on=allumee(q.v),f=q.v[0]===10||q.v[0]===N140+11;q.l.intensity=on?(f?5.4+.7*Math.sin(tick*9+q.v[1])+.4*Math.sin(tick*17):q.v[0]===LUMIERES140?4:6):0
   if(q.k!==on){q.k=on;for(let o of q.feux)if(o.userData.ampoule)o.material=on?mAllume:mEteint;else o.visible=on}
   if(on&&q.v[0]===N140+11)for(let o of q.feux)o.scale.y=.11*(1+.2*Math.sin(tick*11+o.position.x*30))}
  for(let o of aiguilles)o.rotation.z=-(S.clock%o.userData.aiguille)/o.userData.aiguille*PI*2
 }

 // ---------- Se déplacer chez soi
 const durs=()=>decor76().filter(dur)
 function libre(x,z){
  let l=lim();if(Math.abs(x)>l.sol-.3||z<l.n+.42||z>4.12)return false
  if(haut76&&z>3.05&&Math.abs(Math.abs(x)-.85)<.27)return false
  for(let v of decor76()){if(!dur(v))continue;let b=boite(v);if(dans(b,x,z,.2)&&!dans(b,pos.x,pos.z,.2))return false}
  return true
 }
 const free0=free;free=function(x,z){return room===0?libre(x,z):free0(x,z)}
 // Place libre la plus proche d’un point.
 function pres(x,z){if(libreSeul(x,z))return [x,z];for(let r=.25;r<3;r+=.25)for(let j=0;j<14;j++){let a=j*PI/7,u=x+r*Math.sin(a),v=z+r*Math.cos(a);if(libreSeul(u,v))return [u,v]}return [0,2.6]}
 function libreSeul(x,z){let l=lim();return Math.abs(x)<l.sol-.3&&z>l.n+.42&&z<4.12&&!durs().some(v=>dans(boite(v),x,z,.22))}
 function pousser(){if(!libreSeul(pos.x,pos.z)){[pos.x,pos.z]=pres(pos.x,pos.z)}if(!libreSeul(buddy.position.x,buddy.position.z)){let [x,z]=pres(pos.x+.9,pos.z);buddy.position.set(x,0,z)}}

 // ---------- Caméra : toujours à l’intérieur des murs
 const pivot=new T.Vector3(),oeil=new T.Vector3(),vers=new T.Vector3(),visee=new T.Vector3()
 let recul=3,montee=.3,derniere=0
 function course(px,py,pz,a,e,max,obstacles){
  let l=lim(),ce=Math.cos(e),dx=-Math.sin(a)*ce,dy=Math.sin(e),dz=Math.cos(a)*ce,d=max,b=(p,v,mi,ma)=>{if(v>1e-4)d=Math.min(d,(ma-p)/v);else if(v<-1e-4)d=Math.min(d,(mi-p)/v)}
  b(px,dx,-l.x+.28,l.x-.28);b(py,dy,.35,3.12);b(pz,dz,l.n+.3,l.s-.22)
  if(obstacles)for(let [q,h] of hautes)if(!dans(q,px,pz,.05))for(let s=.3;s<d;s+=.12)if(py+dy*s<h&&dans(q,px+dx*s,pz+dz*s,.12)){d=s-.1;break}
  return [Math.max(.35,d),dx,dy,dz]
 }
 function camMaison(){
  let n=performance.now(),dt=Math.min(.1,(n-derniere)/1000);derniere=n
  if(deco.ouvert){
   let e=clamp(.42-pitch*.95,.1,1.3),[d,x,y,z]=course(deco.x,1.05,deco.z,yaw,e,tpDist+1.1);recul+=(d-recul)*(1-Math.exp(-dt*12));recul=Math.min(recul,d)
   eye.position.set(deco.x+x*recul,1.05+y*recul,deco.z+z*recul);eye.lookAt(deco.x,1.05,deco.z);eye.rotateX(-.13);eye.fov=70;hero.visible=eye.position.distanceTo(pos)>1.6;return
  }
  let py=pos.y+1.15,base=clamp(.3-pitch*.9,-.05,1.15),max=clamp(tpDist,2.4,5.6),mieux=-9,choix=base
  // Dos au mur, la caméra prend de la hauteur au lieu de se coller au héros.
  for(let k of [0,.2,.4,.6]){let e=Math.min(1.2,base+k),d=course(pos.x,py,pos.z,yaw,e,max,true)[0],v=Math.min(d,2.7)-k*.8;if(v>mieux+.05){mieux=v;choix=e}}
  montee+=(choix-montee)*(1-Math.exp(-dt*6));let [d,x,y,z]=course(pos.x,py,pos.z,yaw,montee,max,true)
  recul+=(d-recul)*(1-Math.exp(-dt*(d<recul?14:3.5)));recul=Math.min(recul,d+.02)
  eye.position.set(pos.x+x*recul,py+y*recul,pos.z+z*recul)
  let av=.9*clamp((recul-1)/2,0,1);eye.lookAt(pos.x+Math.sin(yaw)*av,py-.05+Math.max(0,pitch)*2.2,pos.z-Math.cos(yaw)*av);eye.fov=68;hero.visible=recul>.95
 }
 const cam0=globalThis.camFilm110
 globalThis.camFilm110=()=>{
  cam0?.();if(film110.actif)return
  if(DEDANS()){interieur110.facade.visible=true;if(tp||deco.ouvert)camMaison()}else if(PIECE()&&(scene||rendu>0))interieur110.facade.visible=true
  // Une scène prend la main sur la caméra, puis la rend en douceur.
  if(scene?.vue||rendu>0){
   let n=performance.now(),dt=Math.min(.1,(n-camN)/1000);camN=n
   if(scene?.vue){let v=scene.vue;if(neuve){neuve=false;if(!v.coupe){eye.getWorldDirection(vers);oeil.copy(eye.position);visee.copy(eye.position).addScaledVector(vers,3)}else{oeil.set(...v.p);visee.set(...v.v)}champ=v.coupe?v.fov||50:eye.fov}
    let k=1-Math.exp(-dt*(v.vif||2.6));oeil.lerp(vers.set(...v.p),k);visee.lerp(vers.set(...v.v),k);champ+=((v.fov||50)-champ)*k;hero.visible=true;rendu=1
    eye.position.copy(oeil);eye.lookAt(visee);eye.fov=champ
   }else{rendu=Math.max(0,rendu-dt/.9);let k=doux(rendu);eye.getWorldDirection(vers);vers.multiplyScalar(3).add(eye.position);pivot.copy(eye.position).lerp(oeil,k);vers.lerp(visee,k);eye.fov+=(champ-eye.fov)*k;eye.position.copy(pivot);eye.lookAt(vers);hero.visible=true}
   lumiere110.trou.value[3]=0
  }
 }
 const rayVue=new T.Raycaster()
 // Un point de vue de trois quarts sur (x, z), le plus dégagé possible.
 function regarder(x,z,face,o={}){
  let {d=2.9,h=1.75,y=.95,fov=48,angle:ideal=.55}=o,l=lim(),mieux=null
  for(let a of [.55,-.55,.3,-.3,.85,-.85,1.15,-1.15,1.5,-1.5]){let p=course(x,y,z,-(face+a),Math.atan2(h-y,d),d,true),q=[x+p[1]*p[0],Math.min(3,y+p[2]*p[0]),z+p[3]*p[0]],n=p[0]-Math.abs(Math.abs(a)-ideal)*.7
   // Ni sur le chemin du héros ou de son compagnon, ni derrière une lampe ou un bouquet.
   for(let [u,w] of o.evite||[])n-=1.5*Math.max(0,1.5-dist(u,w,q[0],q[2]));n-=.8*Math.max(0,1.2-dist(buddy.position.x,buddy.position.z,q[0],q[2]))
   if(DEDANS())for(let v of decor76())if(!mural(v)&&genre140(v[0])!=='tapis'&&ecart(boite(v),q[0],q[2])<.45&&q[1]<(v[5]||0)+1.3)n-=.8
   if(furnishings&&DEDANS()){rayVue.set(but.set(x,y,z),new T.Vector3(q[0]-x,q[1]-y,q[2]-z).normalize());rayVue.near=.35;rayVue.far=p[0];if(rayVue.intersectObject(furnishings,true)[0])n-=1.1}
   if(!mieux||n>mieux.n)mieux={n,p:q}}
  return {p:mieux.p,v:[x,y,z],fov,...o.plus}
 }

 // Le compagnon ne reste pas entre l’objectif et le héros.
 function ecarter(dt){let v=scene?.vue;if(!v||!dt)return;let a=Math.atan2(v.p[0]-pos.x,v.p[2]-pos.z),b=buddy.position,m=null;for(let s of [1.75,-1.75,2.4,-2.4]){let x=pos.x+1.05*Math.sin(a+s),z=pos.z+1.05*Math.cos(a+s);if(libreSeul(x,z)){let d=dist(x,z,b.x,b.z);if(!m||d<m[2]-.3)m=[x,z,d]}}if(m){let k=Math.min(1,dt*3.5);b.x+=(m[0]-b.x)*k;b.z+=(m[1]-b.z)*k}}

 // ---------- Scènes : une suite d’étapes que l’on peut toujours passer d’un geste
 let scene=null,rendu=0,champ=60,camN=0,neuve=false,avale=false,vueAvant=null
 const voile=el('div','scene140','<i></i><b></b><small>Clique pour passer</small>');voile.hidden=true
 const nuitV=voile.querySelector('i'),heureV=voile.querySelector('b')
 function jouer(etapes,o={}){
  if(scene)return false
  if(sitting)stand();target=null;near=null;keys={};grab=null;$('prompt').hidden=true
  vueAvant=[first,tp];first=tp=true;scene={etapes:etapes.filter(Boolean),i:-1,t:0,vue:null,o};neuve=true;voile.hidden=false;document.body.classList.add('scene140')
  suivante();if(opts.fx===false)passer();return true
 }
 function suivante(){
  let s=scene;s.e?.fin?.();s.i++;s.t=0;s.e=s.etapes[s.i];if(!s.e)return finir()
  s.e.avant?.();s.e.debut?.(s.e);if(s.e.vue===false){s.vue=null;neuve=true}else if(s.e.vue){s.vue=typeof s.e.vue==='function'?s.e.vue():s.e.vue
   // Si le nouvel angle oblige la caméra à traverser le héros, on coupe net.
   if(!neuve&&s.vue){let [x,,z]=s.vue.p,ux=x-oeil.x,uz=z-oeil.z,q=clamp(((pos.x-oeil.x)*ux+(pos.z-oeil.z)*uz)/(ux*ux+uz*uz||1),0,1);if(dist(oeil.x+ux*q,oeil.z+uz*q,pos.x,pos.z)<1.15){s.vue.coupe=neuve=true}}}
  if(!s.e.d)suivante()
 }
 function finir(){let o=scene.o;scene=null;voile.hidden=true;nuitV.style.opacity=0;heureV.textContent='';document.body.classList.remove('scene140');[first,tp]=vueAvant;keys={};relacher();if(room>=0&&!sitting)pos.y=0;o.fin?.()}
 function passer(){let s=scene;if(!s||s.passe)return;s.passe=true;let n=0;while(scene===s&&n++<40){s.e?.image?.(1,0);suivante()}rendu=0}
 // Première visite : on attend que la pièce soit prête à l’écran avant de faire entrer le héros.
 function avancer(dt){let s=scene;if(!s)return;if(room>=0&&portails130.tenue&&(s.attente=(s.attente||0)+dt)<6)return;s.t+=dt;let k=Math.min(1,s.t/s.e.d);s.e.image?.(k,dt,s.t);if(k>=1&&scene===s)suivante()}
 for(let e of ['pointerdown','pointerup','click','keydown','wheel'])window.addEventListener(e,v=>{
  if(avale&&(e==='click'||e==='pointerup')){if(e==='click')avale=false;v.stopImmediatePropagation();v.preventDefault();return}
  if(!scene||/^F\d+$/.test(v.key||''))return
  v.stopImmediatePropagation();if(v.cancelable)v.preventDefault()
  if(scene.t<.25&&!scene.i)return
  if(e==='pointerdown'){avale=true;setTimeout(()=>avale=false,600);passer()}else if(e==='keydown'&&!v.repeat&&['Enter',' ','Escape','e','E'].includes(v.key))passer()
 },{capture:true,passive:false})

 // Étapes communes
 function suivre(dt){let b=buddy.position,d=dist(b.x,b.z,pos.x,pos.z),h=room<0?high(b.x,b.z):0;if(d>1.05){turnTo(buddy,pos.x-b.x,pos.z-b.z,dt);let k=Math.min(1,dt*4.5)*(d-1)/d;b.x+=(pos.x-b.x)*k;b.z+=(pos.z-b.z)*k;b.y=h+Math.abs(Math.sin(tick*10))*.14}else b.y=h}
 function aller(x,z,o={}){
  let pts,l,face=o.face
  return {vue:o.vue,debut(e){
   let r=o.droit?[[x,z]]:pathTo(x,z,.2,pos.x,pos.z).reverse();if(!o.droit)r.push([x,z]);pts=[[pos.x,pos.z],...r];l=[0];for(let i=1;i<pts.length;i++)l.push(l[i-1]+dist(...pts[i],...pts[i-1]));e.d=Math.max(.05,l.at(-1)/(o.v||2.7))+(face==null?0:.25);e.m=l.at(-1)/(o.v||2.7);o.debut?.()
  },image(k,dt,t=99){
   let s=Math.min(l.at(-1),t*(o.v||2.7)),i=1;while(i<l.length-1&&l[i]<s)i++;let q=l[i]-l[i-1]?(s-l[i-1])/(l[i]-l[i-1]):1,a=pts[i-1],b=pts[i],fini=s>=l.at(-1)
   pos.x=a[0]+(b[0]-a[0])*q;pos.z=a[1]+(b[1]-a[1])*q;pos.y=room<0?high(pos.x,pos.z):0
   if(!fini&&dt)turnTo(hero,b[0]-a[0],b[1]-a[1],dt);else if(face!=null)dt?turnTo(hero,Math.sin(face),Math.cos(face),dt):hero.rotation.y=face
   stride(hero,dt,fini?0:o.v||2.7);if(!o.seul)suivre(dt);o.image?.(k,dt,t)
  }}
 }
 const membres=()=>hero.userData.limbs,corps=()=>hero.userData.a
 function jambes(a){for(let {leg} of membres()){leg.rotation.x=a;leg.position.y=.35}}
 function bras(g,d,ez=0){let [a,b]=membres();a.arm.rotation.x=g;b.arm.rotation.x=d;a.arm.rotation.z=-ez;b.arm.rotation.z=ez}
 // Pose une main sur un point du héros : (x, y, z) dans son repère, la manche s’étire un peu si besoin.
 const BAS1=new T.Vector3(0,-1,0),but=new T.Vector3(),EPAULE=[-.311,.311]
 function main(j,x,y,z,k=1){let a=membres()[j].arm;but.set(x-EPAULE[j],y-.735,z);let l=but.length()||1,q=new T.Quaternion().setFromUnitVectors(BAS1,but.divideScalar(l));a.quaternion.slerp(q,k);a.scale.y=1+(clamp(l/.27,.9,1.75)-1)*k}
 function relacher(){for(let {arm} of membres()){arm.scale.y=1;arm.rotation.set(0,0,0)}}
 // La bouche suit la tête quand elle se penche.
 const bouche=()=>{let a=corps().rotation.x,c=Math.cos(a),s=Math.sin(a);return [0,.875*c-.4*s,.875*s+.4*c]}
 // Un point du repère du héros vers la pièce.
 function monter(o,x,y,z,rx=0,ry=0){hero.updateMatrixWorld();but.set(x,y,z);hero.localToWorld(but);o.position.copy(but);o.rotation.set(rx,hero.rotation.y+ry,0,'YXZ')}
 // Vapeur, notes et petits cœurs
 const petits=[],signe=(()=>{let garde={};return (t,c)=>garde[t]??=(()=>{let q=document.createElement('canvas');q.width=q.height=96;let x=q.getContext('2d');x.font='800 70px Georgia';x.textAlign='center';x.textBaseline='middle';x.lineWidth=9;x.strokeStyle='#fff8e4';x.strokeText(t,48,50);x.fillStyle=c;x.fillText(t,48,50);let m=new T.CanvasTexture(q);m.colorSpace=T.SRGBColorSpace;return m})()})()
 function bouffee(x,y,z,o={}){
  if(opts.fx===false)return;let s=petits.find(p=>p.t>=p.d);if(!s){if(petits.length>=26)return;s={o:new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false}))};scene_.add(s.o);petits.push(s)}
  let m=s.o.material;m.map=o.t?signe(o.t,o.c||'#5a4a8c'):glowTex;m.color.set(o.t?'#ffffff':'#fff6ea');m.needsUpdate=true;Object.assign(s,{t:0,d:o.d||1.5,x,y,z,g:o.g||.45,v:o.v||.5,a:o.a||(o.t?1:.38),p:Math.random()*7})
 }
 const scene_=globalThis.scene140=group(actors.parent.parent||actors.parent)
 function volutes(dt){for(let s of petits){s.t+=dt;let k=s.t/s.d;s.o.visible=k<1;if(k>=1)continue;s.o.position.set(s.x+.09*Math.sin(s.p+s.t*2.4),s.y+s.v*s.t,s.z);let g=s.g*(.55+.6*k);s.o.scale.set(g,g,1);s.o.material.opacity=s.a*Math.sin(Math.min(1,k*1.05)*PI)}}
 // Assiette, couverts, tasse, casse-croûte et couverture
 const plat=group(scene_),repasG=group(plat),tasse=group(scene_),four=group(scene_),croc=group(scene_),couette=group(scene_),objets=[plat,tasse,four,croc,couette]
 const cacher=()=>{for(let o of objets)o.visible=false};cacher()
 let prets=false
 function preparer(){
  if(prets)return;prets=true;let {F,G,TEINTES:c}=mobilier144,cr=mobilier144.creer
  cr(plat,'plat144',()=>F.assiette(0,-.012,0,.21,c.BLANC,'#e0b34a'));cr(tasse,'tasse144',()=>F.tasse(0,-.075,0,1.45,'#c65a46',c.BLANC,false))
  cr(four,'fourchette144',()=>{F.fil(c.ACIER,G.METAL,[[0,0,-.13],[0,.004,0],[0,0,.07]],.0085,8,6);for(let i=-1;i<=1;i++)F.fil(c.ACIER,G.METAL,[[0,0,.06],[i*.018,.002,.085],[i*.018,.006,.14]],.0055,6,5)})
 }
 const crus={}
 // Un morceau de chaque aliment, cuisiné.
 function morceau(p,k,j){return mobilier144.creer(p,'morceau'+k+j%3,()=>{let {F,G,TEINTES:c}=mobilier144
  if(k==='Carotte')for(let i=0;i<3;i++)F.disque('#ec8534',G.FRUIT,(i-1)*.036,.022+.012*(i%2),.012*(i%2),.034,.02,14,.25*(i-1),0,.2)
  else if(k==='Baies')for(let i=0;i<5;i++)F.boule(['#c93f58','#a92f45','#7a3a78'][(i+j)%3],G.FRUIT,.036*Math.sin(i*2.4),.026+.02*(i===4),.036*Math.cos(i*2.4),.046)
  else if(k==='Poisson'||k==='Brochette'){F.boule('#d99a5b',G.FRUIT,0,.035,0,.13,.055,.08);for(let i=-1;i<=1;i++)F.boule('#8a5426',G.UNI,i*.034,.061,0,.012,.008,.066)}
  else if(k==='Morille'){F.boule('#a9713f',G.PIERRE,0,.05,0,.085,.06,.085);F.disque('#f0e0c0',G.UNI,0,.02,0,.02,.04,10)}
  else F.boule('#e0b25c',G.PIERRE,0,.032,0,.1,.06,.08)
  F.feuille(j%2?c.VIF:c.VERT,.03,.012,.03,j*2,.07,.035,.5,.6,3)})}
 function garnirPlat(k){preparer();repasG.clear();repasG.scale.setScalar(1);for(let j=0;j<6;j++){let g=group(repasG,j?.105*Math.sin(j*1.257):0,.012,j?.105*Math.cos(j*1.257):0);g.rotation.y=j*1.3;morceau(g,k[j%k.length],j)}}
 // Tenu devant soi, dans la direction où regarde le héros.
 function tenir(o,av,y,cote=0){let a=hero.rotation.y;o.position.set(pos.x+av*Math.sin(a)+cote*Math.cos(a),pos.y+y,pos.z+av*Math.cos(a)-cote*Math.sin(a));o.rotation.y=a}

 // ---------- S’asseoir
 const SIEGES={0:.36,5:.36,8:.3,[start33]:.48}
 function placeSiege(v,x=pos.x,z=pos.z){let b=boite(v),u=v[0]===5||v[0]===start33?(local(b,x,z)[0]>0?.48:-.48):0,[sx,sz]=monde(b,u,.1),[ax,az]=monde(b,u,b.d+.42);return {x:sx,z:sz,ax,az,face:b.t,y:SIEGES[v[0]]}}
 function assis(p){pos.set(p.x,p.y,p.z);hero.rotation.y=p.face;stride(hero,0,0);jambes(-1.42)}
 function asseoir(v){let p=placeSiege(v),o=pres(p.ax,p.az);jouer([aller(...o,{face:p.face}),installer(p)],{fin(){sitting={origin:new T.Vector3(o[0],0,o[1])};assis(p)}})}
 function installer(p,o={}){let a;return {d:.45,vue:o.vue,debut(){a=pos.clone();o.debut?.()},image(k,dt){let q=doux(k);pos.set(a.x+(p.x-a.x)*q,p.y*q+.16*Math.sin(q*PI),a.z+(p.z-a.z)*q);hero.rotation.y+=Math.atan2(Math.sin(p.face-hero.rotation.y),Math.cos(p.face-hero.rotation.y))*Math.min(1,k);stride(hero,0,0);jambes(-1.42*q);o.image?.()}}}
 const rayBas=new T.Raycaster(),BAS=new T.Vector3(0,-1,0)
 function hauteur(x,z){rayBas.set(new T.Vector3(x,1.25,z),BAS);let h=furnishings?rayBas.intersectObject(furnishings,true)[0]:null;return h?h.point.y:0}
 // Le meilleur endroit pour manger : une chaise devant une table, sinon un siège, sinon debout.
 function couvert(cafe){
  let l=decor76().filter(v=>v[0] in SIEGES).map(v=>{let p=placeSiege(v),tx=p.x+.54*Math.sin(p.face),tz=p.z+.54*Math.cos(p.face),h=hauteur(tx,tz),table=h>.45&&h<1.1;return {p,tx,tz,h,table,n:dist(p.x,p.z,pos.x,pos.z)-(cafe?(v[0]===8?0:3):table?8:0)}}).sort((a,b)=>a.n-b.n);return l[0]
 }

 // ---------- Cuisiner, manger, boire un café
 const front=(b,u=0,m=.42)=>monde(b,u,b.d+m)
 function cuisine(){return haut76?null:decor76().find(v=>v[0]===CUISINE140)}
 function repas(nom,ingr,pv){
  let v=cuisine();if(!v||scene)return false
  let b=boite(v),[x,z]=pres(...front(b,1.2)),dos=b.t+PI,[fx,fz]=monde(b,1.12,.0),[tx,tz]=monde(b,.4,.05),jetes=[],son=0,s
  garnirPlat(ingr)
  const cuire={d:4.4,debut(){preparer();for(let j=0;j<5;j++){let o=group(scene_,tx,1.05,tz);morceau(o,ingr[j%ingr.length],j);jetes.push(o)}bruits123.geste('cuit')},image(k,dt,t=99){
   stride(hero,0,0);turnTo(hero,fx-pos.x,fz-pos.z,dt||1);let tour=t*5.2;corps().rotation.x=.12+.03*Math.sin(tour);bras(-.75-.1*Math.sin(tour*.5),-1.28+.2*Math.sin(tour),.12+.2*Math.cos(tour))
   jetes.forEach((o,j)=>{let q=clamp((t-.35-j*.32)/.55,0,1);o.visible=q<1;o.position.set(tx+(fx-tx)*q,1.05+.65*Math.sin(q*PI)+.1*q,tz+(fz-tz)*q);o.rotation.set(t*7,t*5,0);if(q>=1&&!o.userData.tombe){o.userData.tombe=true;if(dt)bruits123.geste('plouf',.35)}})
   if(dt&&(son+=dt)>.22){son=0;bouffee(fx+(Math.random()-.5)*.2,1.2,fz,{g:.5,v:.55})}
   turnTo(buddy,pos.x-buddy.position.x,pos.z-buddy.position.z,dt);buddy.position.y=Math.abs(Math.sin(t*4))*.13;ecarter(dt)},fin(){for(let o of jetes)scene_.remove(o);jetes=[];corps().rotation.x=0}}
  const servir={d:1.1,debut(){preparer();plat.visible=true;note(784,.14,.05);note(1175,.22,.05)},image(k,dt){turnTo(hero,-Math.sin(dos),-Math.cos(dos),dt||1);stride(hero,0,0);monter(plat,0,.6+.08*Math.sin(k*PI),.45);main(0,-.2,.58,.42);main(1,.2,.58,.42);if(dt&&Math.random()<dt*7)bouffee(plat.position.x,plat.position.y+.12,plat.position.z,{g:.3,v:.4})}}
  attabler([aller(x,z,{face:dos,vue:()=>regarder((x+fx)/2,(z+fz)/2,b.t,{d:3.1,h:1.95,y:.95,angle:1.15})}),cuire,servir],plat,()=>msg(nom+' · Bon appétit !'),pv)
  return true
 }
 // Une gorgée : on souffle, on porte la tasse aux lèvres à deux mains, la tête part en arrière, puis on repose.
 const pas=(a,b,t)=>doux((t-a)/(b-a))
 let coup=-1
 function boire(o,t,dt,repos){
  let P=2.1,n=Math.floor(t/P),q=t-n*P,up=pas(.25,.75,q)*(1-pas(1.45,1.9,q)),inc=pas(.7,.98,q)*(1-pas(1.2,1.5,q))
  corps().rotation.x=.05*pas(.1,.4,q)*(1-pas(.55,.8,q))-.2*inc;let [,by,bz]=bouche(),x=0,y=repos[1]+(by-.015-repos[1])*up,z=repos[2]+(bz+.075-repos[2])*up
  o.visible=true;monter(o,x,y,z,-.12*up-.72*inc,Math.PI/2*0);main(0,-.085,y-.015,z);main(1,.085,y-.015,z)
  express35(corps(),tick,inc>.2?2:q>1.4?1:0);if(dt&&inc>.4&&coup!==n){coup=n;bruits123.geste('gorgee',.8)}if(!inc&&q<.2)coup=-1
 }
 // Une bouchée : la fourchette pique dans l’assiette, monte à la bouche, et le morceau disparaît vraiment.
 function mangerPlat(t,dt,s){
  let P=1.1,n=Math.min(5,Math.floor(t/P)),q=Math.min(1,t/P-n),up=pas(.24,.5,q)*(1-pas(.66,.95,q)),lean=.1*pas(.2,.5,q)*(1-pas(.6,.9,q)),L=repasG.children,ordre=[1,4,2,5,3,0],m=L[ordre[n]]
  let table=s?.table,ay=table?s.h-s.p.y+.03:.5,az=table?.52:.42;corps().rotation.x=lean
  if(table){plat.position.set(s.tx,s.h+.022,s.tz);plat.rotation.set(0,s.p.face,0)}else monter(plat,0,ay,az)
  for(let i=0;i<6;i++)L[ordre[i]].visible=i>n||i===n&&q<.27
  let [,by,bz]=bouche(),px=m.position.x,pz=az+m.position.z,x=px*(1-up),y=ay+.05+(by-.02-ay-.05)*up,z=pz+(bz+.03-pz)*up
  // Les dents de la fourchette sont le point visé ; la main tient le bout du manche.
  let tilt=.75*(1-up)+.12*up,Z=z+(up>0?0:0),hx=x+.13,hy=y+.05+.1*(1-up),hz=Z+.12*up-.05*(1-up)
  four.visible=true;hero.updateMatrixWorld();let A=hero.localToWorld(new T.Vector3(hx,hy,hz)),B=hero.localToWorld(new T.Vector3(x,y,z));four.position.copy(A);four.lookAt(B)
  main(1,hx,hy-.02,hz);table?main(0,-.27,ay-.02,.4):main(0,-.16,ay-.03,az-.02)
  croc.visible=q>.27&&q<.56;if(croc.visible){if(croc.userData.n!==n){croc.clear();croc.userData.n=n;let c=m.clone();c.visible=true;c.position.set(0,-.02,0);c.scale.setScalar(.7);croc.add(c)}croc.position.copy(B);croc.rotation.y=hero.rotation.y}
  // On mâche : les joues bougent, les yeux se plissent.
  let mache=q>.58||q<.15&&n?1:0;express35(corps(),tick,mache?1:0);corps().position.y+=mache*.008*Math.sin(t*22)
  if(dt&&q>.55&&coup!==n){coup=n;bruits123.geste('croque',.8)}if(q<.2&&n===0)coup=-1
 }
 // Croquer un fruit ou une carotte, debout ou assis, où que l’on soit. k va de 0 à 1.
 function croquer(k,t,dt,quoi){
  let P=.72,n=Math.floor(t/P),q=t/P-n,up=.35+.65*pas(0,.3,q)*(1-pas(.6,1,q)*.8),fin=pas(.93,1,k);corps().rotation.x=.05*up;let [,by,bz]=bouche(),y=.62+(by-.03-.62)*up,z=.42+(bz+.07-.42)*up
  if(quoi==='Tisane')return boire(tasse,t,dt,[0,.56,.37])
  let c=croc.userData;if(c.n!==quoi){croc.clear();c.n=quoi;c.t=group(croc);mobilier144.creer(c.t,'cru'+quoi,()=>{let {F,G,TEINTES:e}=mobilier144;quoi==='Carotte'?F.carotte(0,0,.0,.3,PI,PI/2-.12):quoi==='Brochette'?(F.barre?.(),F.fil('#c99a63',G.BOIS,[[-.2,0,0],[.2,0,0]],.008,4,5),[-.11,-.03,.05,.13].forEach((x,i)=>F.boule(i%2?'#a9713f':'#d99a5b',G.FRUIT,x,0,0,.085,.08,.08))):[0,1,2].forEach(i=>{F.boule('#c93f58',G.FRUIT,(i-1)*.05,i===1?.03:0,0,.075);F.feuille(e.VERT,(i-1)*.05,.04+(i===1?.03:0),0,i*2,.05,.025,.4,.5,2)})})}
  croc.visible=fin<1;c.t.scale.setScalar(Math.max(.02,1-.75*Math.min(1,(n+pas(.3,.4,q))*P/2.9)));monter(croc,0,y,z);main(0,-.07,y-.03,z-.01);main(1,.07,y-.03,z-.01);express35(corps(),tick,q>.4?1:0)
  if(dt&&q>.32&&coup!==n){coup=n;bruits123.geste('croque',.6)}if(q<.2&&!n)coup=-1
 }
 // On rejoint sa chaise par le côté, sans faire le tour de la table.
 function abord(s){let c=Math.cos(s.p.face),n=Math.sin(s.p.face),l=s.table?[[.78,0],[-.78,0],[.6,-.7],[-.6,-.7],[0,-.95]].map(([u,w])=>[s.p.x+u*c+w*n,s.p.z-u*n+w*c]).filter(p=>libreSeul(...p)).sort((a,b)=>dist(...a,pos.x,pos.z)-dist(...b,pos.x,pos.z)):[];return l[0]||pres(s.p.ax,s.p.az)}
 // La fin commune : porter son plat ou sa tasse jusqu’à une place, puis déguster.
 function attabler(debut,objet,fin,pv,cafe=false){
  let s=couvert(cafe),q=s&&abord(s),porte=()=>{let y=cafe?.6:.58,z=cafe?.38:.44,x=cafe?.085:.2;monter(objet,0,y,z);main(0,-x,y-.02,z);main(1,x,y-.02,z)}
  const V=()=>s?regarder(s.p.x+.2*Math.sin(s.p.face),s.p.z+.2*Math.cos(s.p.face),s.p.face,{d:2.6,h:1.6,y:1.12,fov:44,angle:s.table?1.15:.7}):regarder(pos.x,pos.z,hero.rotation.y,{d:2.4,h:1.6,y:.95,fov:44})
  const manger={d:cafe?6.3:6.6,vue:V,debut(){hero.updateMatrixWorld()},image(k,dt,t=99){
   if(s)assis(s.p);else stride(hero,0,0)
   if(cafe)boire(objet,t,dt,s?.table?[0,s.h-s.p.y+.075,.5]:[0,.56,.37])
   else mangerPlat(t,dt,s)
   if(dt&&Math.random()<dt*4)bouffee(objet.position.x,objet.position.y+.12,objet.position.z,{g:.24,v:.35,a:.28})
   turnTo(buddy,pos.x-buddy.position.x,pos.z-buddy.position.z,dt);buddy.position.y=Math.abs(Math.sin(t*3))*.06;ecarter(dt)
  },fin(){corps().rotation.x=0;four.visible=croc.visible=false;if(!s?.table)objet.visible=false;objet.rotation.set(0,0,0);relacher()}}
  const joie={d:.9,debut(){for(let j=0;j<4;j++)bouffee(pos.x+(j-1.5)*.24,pos.y+1.35+.1*(j%2),pos.z,{t:'♥',c:'#df5f78',g:.3,v:.45,d:1.6});note(660,.12,.05);note(990,.2,.05);if(pv)pop('+'+pv+' PV',50,'#8cff9b',38)},image(k,dt,t=0){relacher();if(s)assis(s.p);else stride(hero,0,0);main(0,-.16,.62,.36);main(1,.16,.62,.36);express35(corps(),tick,1)}}
  return jouer([...debut,s&&aller(...q,{v:2.2,face:s.p.face,image:porte,vue:false}),s&&installer(s.p,{image:porte}),manger,joie],{fin(){cacher();stride(hero,0,0);if(s){sitting={origin:new T.Vector3(q[0],0,q[1])};assis(s.p)}fin()}})
 }
 function cafe(v){
  if(scene)return;let b=boite(v),gd=v[0]===CUISINE140,[x,z]=pres(...front(b,gd?.55:-.2)),[mx,mz]=monde(b,gd?.35:-.22,.16),dos=b.t+PI,son=0
  // Un café par demi-journée redonne des forces ; les suivants, c’est pour le plaisir.
  let utile=!(S.cool.cafe140>S.clock);if(utile){S.cool.cafe140=S.clock+720;S.food=Math.min(100,S.food+10);for(let a of S.team)a.hp=Math.min(max(a),a.hp+10);save();barUpdate()}
  attabler([aller(x,z,{face:dos,vue:()=>regarder((x+mx)/2,(z+mz)/2,b.t,{d:2.7,h:1.8,y:.95,angle:1.15})}),{d:2.4,debut(){preparer();tasse.visible=true;tasse.position.set(mx,(gd?1.1:1.06),mz);bruits123.geste('verse')},image(k,dt,t=99){stride(hero,0,0);turnTo(hero,mx-pos.x,mz-pos.z,dt||1);corps().rotation.x=.1;main(1,.12,.8+.03*Math.sin(t*3),.42);main(0,-.12,.62,.4);if(dt&&(son+=dt)>.2){son=0;bouffee(mx,1.25,mz,{g:.34,v:.5})}ecarter(dt)},fin(){corps().rotation.x=0}}],tasse,()=>msg(utile?'Un bon café · +10 PV pour toute l’équipe':'Un bon café, juste pour le plaisir'),utile?10:0,true)
 }
 function grignoter(k){
  if(!use(k))return;let v=cuisine();S.food=Math.min(100,S.food+30);let a=S.team[0];a.hp=Math.min(max(a),a.hp+12);save();barUpdate();closeUI();preparer();let b=boite(v),[x,z]=pres(...front(b,-1.1))
  jouer([aller(x,z,{face:b.t+PI,vue:()=>regarder(b.x,b.z,b.t,{d:3.2})}),
   {d:.7,debut(){bruits123.geste('drap',.5)},image(q,dt){stride(hero,0,0);let u=Math.sin(q*PI);main(0,-.12,.735+.15*u,.3+.2*u);main(1,.12,.735+.15*u,.3+.2*u)}},
   {d:.45,vue:()=>regarder(x,z,b.t,{d:2.3,h:1.5,y:.95,fov:44}),image(q,dt){relacher();stride(hero,0,0);turnTo(hero,Math.sin(b.t),Math.cos(b.t),dt||1)}},
   {d:3.1,image(q,dt,t=99){stride(hero,0,0);turnTo(hero,Math.sin(b.t),Math.cos(b.t),dt||1);croquer(q,t,dt,k);ecarter(dt)}},
   {d:.7,debut(){croc.visible=false;relacher();pop('+12 PV',50,'#8cff9b',38);bouffee(pos.x,1.5,pos.z,{t:'♥',c:'#df5f78',g:.3,v:.45})},image(){stride(hero,0,0);express35(corps(),tick,1)}}
  ],{fin(){cacher();stride(hero,0,0);msg('Miam ! +12 PV')}})
 }
 function menuCuisine(){
  let bon=k=>k==='Baies'?'une baie':'une carotte',c=n=>!count27(n)
  lieu94('Ma cuisine','CHEZ MOI','Un vrai repas, un petit creux ou juste un café ? Installe une chaise devant une table pour manger assis.',[
   ['Brochette','Cuisiner un repas','Rassasie complètement et soigne toute l’équipe',cook,'fort94'],
   ['Baie Tise','Grignoter une baie','Un petit creux · +12 PV pour '+title(S.team[0]),()=>grignoter('Baies'),'',c('Baies')?'Il te faut une baie':''],
   ['Carotte','Croquer une carotte','Un petit creux · +12 PV pour '+title(S.team[0]),()=>grignoter('Carotte'),'',c('Carotte')?'Il te faut une carotte':''],
   ['Tisane','Se faire un café','Une pause au chaud · +10 PV pour l’équipe, deux fois par jour',()=>{closeUI();cafe(cuisine())}]
  ],'','#a5522f')
 }

 // ---------- Dormir
 const LITS={6:[.68,1.02],[LIT140]:[.78,1.6]}
 let cachees=[]
 // La couverture : une vraie étoffe, repliée au pied puis remontée, qui épouse le corps et retombe sur les côtés.
 const NX=44,NZ=44,etoffeM=mobilier144.mat.clone();etoffeM.onBeforeCompile=mobilier144.mat.onBeforeCompile;etoffeM.customProgramCacheKey=()=>'etoffe144';etoffeM.side=T.DoubleSide
 function tisser(L){
  couette.clear();let g=new T.PlaneGeometry(1,1,NX,NZ),n=g.attributes.position.count,c=new Float32Array(n*3),e=new Float32Array(n).fill(mobilier144.G.TISSU),a=new T.Color(L.k),b=new T.Color(L.bande||'#fff6e2'),q=new T.Color()
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){let o=j*(NX+1)+i;q.copy(j<5?b:a);if(j>=5)q.multiplyScalar(i%6===4||j%6===4?.8:1);c.set([q.r,q.g,q.b],o*3)}
  g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('genre143',new T.BufferAttribute(e,1));let m=new T.Mesh(g,etoffeM);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;couette.add(m)
  couette.position.set(L.x,0,L.z);couette.rotation.y=L.t;couette.visible=true
 }
 // tire : 0 repliée au pied, 1 remontée jusqu’au menton. corps_ : épaisseur du dormeur dessous.
 function draper(L,tire,corps_=0,souffle=0){
  let m=couette.children[0];if(!m)return;let p=m.geometry.attributes.position,zp=L.d-.07,z0=(L.lg-.08)+(L.haut-(L.lg-.08))*tire,mi=L.w-.02,CH=.27
  for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){
   let v=j/NZ,s=(i/NX*2-1)*(mi+CH),a=Math.abs(s),X=a<mi?s:Math.sign(s)*(mi+.09*Math.min(1,(a-mi)*10)+.008*Math.sin(j*1.1)),bas=Math.max(0,a-mi),Z=z0+(zp-z0)*v
   let h=.035+.014*Math.sin(i*1.3+j*.4)*Math.sin(j*.9)-bas,u=(X-L.bx)/.5,f=clamp((L.lg+.24-Z)/.3,0,1),tete=clamp((Z-(L.lg-.86))/.12,0,1)
   h+=corps_*(.62+.022*souffle*clamp((L.lg-.3-Z)*3,0,1))*Math.exp(-u*u*u*u)*doux(f)*tete*(bas?Math.max(0,1-bas*4):1)
   // Repliée, l’étoffe fait un gros bourrelet ; remontée, juste un ourlet.
   h+=(1-tire)*(.17*Math.sin(Math.min(1,v*1.7)*PI)+.035*Math.sin(v*16+i*.2))*(bas?.4:1)+.03*Math.max(0,1-Math.abs(v-.05)/.06);if(!bas)h=Math.max(h,.034+.006*Math.sin(i*1.3))
   p.setXYZ(j*(NX+1)+i,X,L.y+h,Z)
  }
  p.needsUpdate=true;m.geometry.computeVertexNormals()
 }
 // Au lit, le chapeau et le sac restent sur la chaise.
 function decoiffer(oui){
  if(!oui){for(let [m,j,M] of cachees){m.setMatrixAt(j,M);m.instanceMatrix.needsUpdate=true}cachees=[];if(hero.userData.ribbon35)hero.userData.ribbon35.visible=true;return}
  let zero=new T.Matrix4().makeScale(0,0,0);for(let m of corps().children)if(m.isInstancedMesh)for(let j=0;j<m.count;j++){let M=new T.Matrix4();m.getMatrixAt(j,M);let e=M.elements;if(e[13]>1.33||e[14]<-.2&&e[13]<.95){cachees.push([m,j,M]);m.setMatrixAt(j,zero);m.instanceMatrix.needsUpdate=true}}
  if(hero.userData.ribbon35)hero.userData.ribbon35.visible=false
 }
 // Une posture au lit, réglée par les hanches : lacet, inclinaison (0 assis, 1 allongé) et jambes.
 function posture(L,x,h,z,lacet,k,jambe){
  let [X,Z]=[L.x+x*Math.cos(L.t)+z*Math.sin(L.t),L.z-x*Math.sin(L.t)+z*Math.cos(L.t)],r=-PI/2*k;hero.rotation.set(r,lacet,0,'YXZ');pos.set(X-.35*Math.sin(r)*Math.sin(lacet),h-.35*Math.cos(r),Z-.35*Math.sin(r)*Math.cos(lacet));stride(hero,0,0);jambes(jambe)
 }
 function dormir(v){
  if(scene||visit33)return
  v??=decor76().filter(q=>LITS[q[0]]).sort((a,b)=>dist(a[1],a[2],pos.x,pos.z)-dist(b[1],b[2],pos.x,pos.z))[0]
  if(!v){msg('Il te faut un lit. Tu peux en installer un depuis Aménager.');return}
  let b=boite(v),h=S.clock%1440,panier=decor76().find(q=>q[0]===15),k=tints[(v[4]||0)%7],linge=furnishings?.children[decor76().indexOf(v)]?.children.find(o=>o.userData.literie)
  nuit({x:b.x,z:b.z,t:b.t,w:v[0]===LIT140?.93:.62,d:v[0]===LIT140?1.6:.99,y:LITS[v[0]][0]+(v[0]===LIT140?-.05:-.07),bord:b.w,k,bande:vers140(k),linge,coin:panier?[panier[1],panier[2],.42]:null},h>=1080?1860-h:h<300?420-h:480,()=>{rest(0,0);barUpdate();msg('Bien dormi ! Toute l’équipe est en forme.')})
 }
 const vers140=k=>details143.outils.vers(k,'#ffffff',.6)
 // Une nuit au lit, de la couverture qu’on ouvre jusqu’à l’étirement du matin.
 function nuit(L,duree,fin){
  if(scene)return
  let versM=(x,z)=>[L.x+x*Math.cos(L.t)+z*Math.sin(L.t),L.z-x*Math.sin(L.t)+z*Math.cos(L.t)],large=L.w>.8;L.bord??=L.w+.07;L.bx=large?-.42:0;L.lg=1.58-L.d;L.haut=L.lg-.6
  let c0,c1,zz=0,son=false,cotes=[1,-1].map(s=>[s,versM(s*(L.bord+.42),L.lg-.35)]).sort((p,q)=>(room?0:+libreSeul(...q[1])-+libreSeul(...p[1]))||dist(...p[1],pos.x,pos.z)-dist(...q[1],pos.x,pos.z)),[S_,place]=cotes[0],[x,z]=room?place:pres(...place)
  let hs=L.y+.11,hz=L.lg-.35,bord=S_*(L.bord-.04),dehors_=L.t+S_*PI/2,debout=[(x-L.x)*Math.cos(L.t)-(z-L.z)*Math.sin(L.t),(x-L.x)*Math.sin(L.t)+(z-L.z)*Math.cos(L.t)]
  const vue=()=>regarder(L.x,L.z,L.t,{d:3.7,h:2.3,y:.98,fov:46,angle:.55,evite:[[x,z]]})
  const ami=dt=>{let p=buddy.position;if(L.coin){p.x+=(L.coin[0]-p.x)*Math.min(1,dt*3);p.z+=(L.coin[1]-p.z)*Math.min(1,dt*3);p.y=L.coin[2]*clamp(1-dist(p.x,p.z,L.coin[0],L.coin[1]),0,1)}else{turnTo(buddy,L.x-p.x,L.z-p.z,dt);p.y=0}}
  const dodo=dt=>{ami(dt);express35(buddy,tick,2);buddy.scale.y=buddy.scale.x*(.9+.03*Math.sin(tick*2))}
  // Lever du sol jusqu’au bord du lit (q de 0 à 1), et l’inverse au matin.
  const bordLit=q=>{let e=doux(q);posture(L,debout[0]+(bord-debout[0])*e,.35+(hs-.35)*e+.1*Math.sin(e*PI),debout[1]+(hz-debout[1])*e,dehors_,0,-1.25*e)}
  const pivoter=q=>{let e=doux(q),d=Math.atan2(Math.sin(L.t-dehors_),Math.cos(L.t-dehors_));posture(L,bord+(L.bx-bord)*e,hs+.05*Math.sin(e*PI),hz,dehors_+d*e,0,-1.25-.17*e);bras(.55,.55,.35)}
  const allonger=q=>posture(L,L.bx,hs+(L.y+.3-hs)*q,hz,L.t,q,-1.42*(1-q))
  const mains=q=>{let y=L.lg+.62-(L.lg+.0);main(0,-.2,.7*q+.25*(1-q),.4);main(1,.2,.7*q+.25*(1-q),.4)}
  const couche=()=>{allonger(1);main(0,-.2,.665,.39);main(1,.2,.665,.39);express35(corps(),tick,2);draper(L,1,1,Math.sin(tick*1.7))}
  return jouer([
   aller(x,z,{face:L.t-S_*PI/2,vue}),
   // On ouvre le lit.
   {d:.8,debut(){tisser(L);draper(L,1);if(L.linge)L.linge.visible=false;bruits123.geste('drap')},image(k,dt){let e=doux(k);pos.set(x,0,z);stride(hero,0,0);hero.rotation.set(0,L.t-S_*PI/2,0,'YXZ');corps().rotation.x=.2*Math.sin(k*PI);let u=Math.sin(Math.min(1,k*1.3)*PI/2);main(0,-.14-S_*.12*e,.7,.3+.25*u);main(1,.14-S_*.12*e,.7,.3+.25*u);draper(L,1-e);ami(dt)}},
   // On s’assoit au bord, on pose son chapeau, on bâille.
   {d:.75,debut(){relacher()},image(k,dt){let e=doux(k*2.4);pos.set(x,0,z);if(k<.42){stride(hero,0,0);hero.rotation.set(0,L.t-S_*PI/2+PI*e,0,'YXZ')}else{bordLit((k-.42)/.58);bras(.4,.4,.2)}draper(L,0);ami(dt)}},
   {d:1.3,debut(){decoiffer(true)},image(k,dt,t=9){bordLit(1);let e=Math.sin(clamp(k*1.1,0,1)*PI);for(let {s,leg} of membres())leg.rotation.x=-1.2+.12*Math.sin(t*5+s);corps().rotation.x=-.12*e;let [,by,bz]=bouche();main(1,.05,.6+(by-.05-.6)*e,.3+(bz+.05-.3)*e);main(0,-.2,.5,.26);express35(corps(),tick,e>.35?2:0);ami(dt)}},
   // Les jambes d’abord, puis le dos.
   {d:.75,debut(){relacher();bruits123.geste('drap',.5)},image(k,dt){pivoter(k);ami(dt)}},
   {d:.8,image(k,dt){relacher();allonger(doux(k));draper(L,.0,.0);ami(dt)}},
   {d:1,debut(){bruits123.geste('drap',.8)},image(k,dt){let e=doux(k);allonger(1);mains(e);draper(L,e,1);express35(corps(),tick,k>.6?2:0);dodo(dt);nuitV.style.opacity=.22*k}},
   {d:4.6,debut(){c0=S.clock;c1=c0+duree;note(330,.9,.04,262)},image(k,dt,t=99){
    couche();dodo(dt);S.clock=c0+(c1-c0)*doux(k);nuitV.style.opacity=.22+.42*Math.sin(clamp(k*1.1,0,1)*PI);let m=Math.floor(S.clock%1440);heureV.textContent=String(Math.floor(m/60)).padStart(2,'0')+' h '+String(m%60-m%10).padStart(2,'0')
    if(dt&&(zz-=dt)<0){zz=.75;let [u,w]=versM(L.bx+.1,L.lg-1);bouffee(u,L.y+.75,w,{t:'z',g:.34,v:.42,d:2.2});bouffee(buddy.position.x,buddy.position.y+.85,buddy.position.z,{t:'z',g:.22,v:.35,d:1.8})}
   },fin(){S.clock=c1;heureV.textContent='';nuitV.style.opacity=0}},
   // Au matin : on repousse la couverture, on s’assoit, on s’étire, et on se lève.
   {d:1.1,debut(){bruits123.geste('drap',.8);note(523,.18,.05);note(784,.3,.05)},image(k,dt){let e=doux(k),r=doux(k*1.5);relacher();allonger(1-doux((k-.3)/.7));if(k<.45)mains(1-r);draper(L,1-r*.999,1-r);express35(corps(),tick,k<.5?2:0);ami(dt)}},
   {d:1.2,image(k,dt){allonger(0);let e=Math.sin(clamp(k*1.15,0,1)*PI);bras(-2.9*e,-2.9*e,.25*e);corps().rotation.x=-.12*e;express35(corps(),tick,e>.3?2:1);draper(L,0);ami(dt)}},
   {d:.65,image(k,dt){relacher();pivoter(1-k);draper(L,0);ami(dt)}},
   {d:.55,debut(){relacher()},image(k,dt){bordLit(1-k);bras(.4*(1-k),.4*(1-k),.15);draper(L,0);ami(dt)},fin(){decoiffer(false)}},
   // Le lit est refait d’un geste.
   {d:.9,debut(){bruits123.geste('drap',.6)},image(k,dt){let a=clamp(k*3,0,1);pos.set(x,0,z);stride(hero,0,0);hero.rotation.set(0,dehors_+PI*doux(a),0,'YXZ');let e=doux((k-.3)/.7),u=Math.sin(e*PI);main(0,-.14+S_*.12*e,.72,.3+.25*u);main(1,.14+S_*.12*e,.72,.3+.25*u);draper(L,e);ami(dt)},fin(){couette.visible=false;if(L.linge)L.linge.visible=true;relacher();hero.rotation.set(0,L.t-S_*PI/2,0,'XYZ');pos.set(x,0,z);buddy.scale.y=buddy.scale.x;if(!room)pousser()}}
  ],{fin(){decoiffer(false);cacher();if(L.linge)L.linge.visible=true;hero.rotation.order='XYZ';fin()}})
 }

 // ---------- Dehors et chez les autres : ce que l’on mange ou boit se voit, sans arrêter la partie
 let faim=null
 const goute=k=>{faim={k:k==='Carotte'||k==='Brochette'||k==='Tisane'?k:'Baies',t:0,d:k==='Tisane'?4.1:3}}
 function deguster(dt){
  if(!faim)return;if(!$('veil').hidden)return
  if(scene||battle||ride||target||hero.userData.pace49>.2||Object.values(keys).some(Boolean)||!hero.visible&&!tp){if(faim.t)finGoute();if(battle||scene)faim=null;return}
  if(!faim.t){preparer();if(opts.fx===false){faim=null;return}}
  faim.t+=dt;let k=faim.t/faim.d;if(k>=1)return finGoute();turnTo(hero,eye.position.x-pos.x+.6*Math.cos(yaw),eye.position.z-pos.z+.6*Math.sin(yaw),dt*.6);croquer(k,faim.t,dt,faim.k)
 }
 function finGoute(){faim=null;croc.visible=tasse.visible=false;relacher();corps().rotation.x=0}
 // L’auberge : une vraie nuit dans le lit de la chambre.
 function auberge(fin,duree){let g=rooms[room],linge=null;g?.traverse(o=>{if(o.userData.k)linge=o});if(!linge)return false;return nuit({x:-4,z:.35,t:0,w:.93,d:1.68,y:.745,k:linge.userData.k,bande:linge.userData.bande,linge},duree,fin)!==false}

 // ---------- La porte : on entre et on sort vraiment
 // Derrière la porte, la vraie vallée : le jardin est photographié à l’ouverture, depuis la place exacte de la caméra,
 // avec son heure, sa saison et sa météo, puis projeté sur le sol et l’horizon qu’on aperçoit dans l’embrasure.
 const dehors=(()=>{
  const SEUIL=4.6,AXE=new T.Vector3(0,1,0),tourD=new T.Quaternion(),oeilD=new T.PerspectiveCamera(),plan=new T.Plane(),coupe=new T.Vector4(),q=new T.Vector4(),proj=new T.Matrix4(),ici=new T.Vector3()
  let rt=null
  const m=new T.ShaderMaterial({toneMapped:false,fog:false,side:T.DoubleSide,uniforms:{img:{value:null},vp:{value:new T.Matrix4()}},
   vertexShader:'uniform mat4 vp;varying vec4 c;void main(){vec4 w=modelMatrix*vec4(position,1.);c=vp*w;gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:'uniform sampler2D img;varying vec4 c;void main(){gl_FragColor=vec4(texture2D(img,clamp(c.xy/c.w*.5+.5,.001,.999)).rgb,1.);}'})
  // Le sol dehors, puis un grand écran courbe au loin.
  const g=group(interieur110.facade),sol=new T.Mesh(new T.PlaneGeometry(26,7.4,1,1).rotateX(-PI/2),m),loin=new T.Mesh(new T.PlaneGeometry(40,24),m)
  sol.position.set(0,-.005,SEUIL+3.7);loin.position.set(0,6,SEUIL+7.4);g.add(sol,loin);g.visible=false
  // Chaque bâtiment donne sur sa propre rue : p.g est la façade, p.v la distance de son seuil.
  function photographier(vue,p={g:fronts[0],v:2.55}){
   let caches=[],montrer=(o,v)=>{if(o&&o.visible!==v){caches.push([o,!v]);o.visible=v}},salle=room,c=scene_.parent,f0=c.fog,b0=c.background,d0=haze.density,r0=reflectionOn.value,cible=R.getRenderTarget(),auto=R.shadowMap.autoUpdate
   // Le pas de la porte, à l’intérieur, correspond à celui de la vraie maison.
   p.g.updateWorldMatrix(true,false);let v=p.g.localToWorld(new T.Vector3(0,0,p.v)),e0=p.g.matrixWorld.elements,tour=Math.atan2(e0[8],e0[10]),nx=Math.sin(tour),nz=Math.cos(tour);ici.set(v.x,high(v.x+nx*.4,v.z+nz*.4),v.z)
   try{
    room=-1;montrer(world,true);montrer(indoor,false);montrer(loft,false);montrer(hero,false);montrer(buddy,false);montrer(scene_,false);if(!p.port)montrer(p.g,false);montrer(actors,true);montrer(dome,true);montrer(clouds,true)
    eclairage110(0);c.fog=haze;air143(clamp((sun.intensity-.28)/1.86,0,1),ici);reflectionOn.value=0
    sun.position.set(ici.x-12,23,ici.z+13);sun.target.position.set(ici.x,0,ici.z+4);sun.target.updateMatrixWorld()
    let a=innerWidth/innerHeight,k=Math.min(1,1280/innerWidth)*Math.min(2,R.getPixelRatio()),w=Math.round(innerWidth*k),h=Math.round(innerHeight*k)
    if(!rt||rt.width!==w||rt.height!==h){rt?.dispose();rt=new T.WebGLRenderTarget(w,h,{samples:4,type:T.HalfFloatType});rt.isXRRenderTarget=true;rt.texture.colorSpace=T.SRGBColorSpace;m.uniforms.img.value=rt.texture}
    // Même point de vue que dans la pièce, un peu plus large pour suivre les petits mouvements de caméra.
    oeilD.fov=Math.min(84,vue.fov*1.18);oeilD.aspect=a;oeilD.near=.1;oeilD.far=130;oeilD.updateProjectionMatrix()
    oeilD.position.set(...vue.p);oeilD.lookAt(...vue.v);oeilD.updateMatrixWorld();m.uniforms.vp.value.multiplyMatrices(oeilD.projectionMatrix,oeilD.matrixWorldInverse)
    oeilD.position.z-=SEUIL;tourD.setFromAxisAngle(AXE,tour);oeilD.position.applyQuaternion(tourD).add(ici);oeilD.quaternion.premultiply(tourD);oeilD.updateMatrixWorld()
    // Rien de ce qui se trouve avant la porte ne doit entrer dans l’image.
    plan.setComponents(nx,0,nz,-ici.x*nx-ici.z*nz).applyMatrix4(oeilD.matrixWorldInverse);coupe.set(plan.normal.x,plan.normal.y,plan.normal.z,plan.constant);proj.copy(oeilD.projectionMatrix)
    let e=proj.elements;q.set((Math.sign(coupe.x)+e[8])/e[0],(Math.sign(coupe.y)+e[9])/e[5],-1,(1+e[10])/e[14]);coupe.multiplyScalar(2/coupe.dot(q));e[2]=coupe.x;e[6]=coupe.y;e[10]=coupe.z+1;e[14]=coupe.w;oeilD.projectionMatrix.copy(proj);oeilD.projectionMatrixInverse.copy(proj).invert()
    R.shadowMap.autoUpdate=true;R.setRenderTarget(rt);R.render(c,oeilD)
   }catch(e){console.warn(e)}finally{
    room=salle;for(let [o,v] of caches)o.visible=v;c.fog=f0;c.background=b0;haze.density=d0;reflectionOn.value=r0;R.setRenderTarget(cible);R.shadowMap.autoUpdate=auto;eclairage110(0)
   }
  }
  return {g,photographier}
 })()
 const jour=new T.MeshBasicMaterial({color:'#fff1c9',transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending,fog:false,map:glowTex}),flaque=new T.Mesh(new T.PlaneGeometry(4.4,5.2),jour);flaque.rotation.x=-PI/2;flaque.position.set(0,.13,3.1);interieur110.facade.add(flaque)
 let ouvert=0,butPorte=0
 const PIECE=()=>room>=0&&(room<11||room>16)&&!hall21
 function battant(dt){
  if(!PIECE()||!DEDANS()&&!scene&&!ouvert){ouvert=butPorte=0;interieur110.porte.rotation.y=0;dehors.g.visible=false;jour.opacity=0;return}
  if(!scene)butPorte=0
  ouvert+=(butPorte-ouvert)*(1-Math.exp(-dt*5.5));if(ouvert<.002)ouvert=0;interieur110.porte.rotation.y=-1.75*doux(ouvert)
  dehors.g.visible=ouvert>0;let n=interieur110.nuit();jour.opacity=ouvert*(.3-.26*n)
 }
 const seuil=()=>{let v=fronts[0].localToWorld(new T.Vector3(0,0,2.35));return [v.x,v.z]}
 function sortir(){
  if(scene||!DEDANS())return
  if(visit33||haut76){return haut76?changer76(false):leave()}
  jouer([
   aller(0,3.45,{face:0,seul:true,image:(k,dt)=>k>.35?ecarter(dt):suivre(dt),vue:()=>({p:[1.75*Math.min(1.2,grande()),1.85,.7],v:[0,1.15,4.4],fov:52})}),
   {d:.75,debut(){dehors.photographier(scene.vue);butPorte=1;bruits123.geste('porte')},image(k,dt){stride(hero,0,0);bras(.05,-1.3*Math.sin(clamp(k*1.5,0,1)*PI),0);ecarter(dt)}},
   aller(0,6.1,{droit:true,v:2.5,image(k){nuitV.style.background='#fff4d6';nuitV.style.opacity=doux((k-.7)/.3)}}),
   {d:.02,fin(){let q=scene;leaveVrai();if(scene===q)dehorsScene()}}
  ],{fin(){nuitV.style.background='';nuitV.style.opacity=0}})
 }
 // Dehors : la porte du village est ouverte, le héros en sort et rejoint le chemin.
 function dehorsScene(){
  if(dist(S.x,S.z,items[0].x,items[0].z)>3.5){S.x=items[0].x;S.z=items[0].z}
  let [x,z]=seuil(),fx=S.x,fz=S.z,q=scene;for(let s=.4;s<=2.4&&free(S.x,S.z+s);s+=.4)fz=S.z+s;pos.set(x,high(x,z),z);buddy.position.set(x-.3,pos.y,z-.2);hero.rotation.y=Math.atan2(fx-x,fz-z);let y=high(fx,fz)
  q.etapes.push({d:.05,debut(){neuve=true},vue:()=>({coupe:true,p:[fx+.25,y+2,fz+3.3],v:[x,y+1,z],fov:50})},
   aller(fx,fz,{droit:true,v:2.1,image(k){nuitV.style.opacity=1-doux(k/.45)}}),
   {d:.5,image(k,dt){stride(hero,dt,0);suivre(dt)},fin(){pos.set(fx,high(fx,fz),fz);yaw=PI;pitch=-.05;follow()}})
 }
 const leave0=leave,enter0=enter
 let premiere=null
 function leaveVrai(){leave0();if(premiere!=null&&room<0){let f=premiere;premiere=null;if(scene)vueAvant[0]=f;else first=f}}
 leave=function(){if(deco.ouvert)fermer();let s=scene;if(s){s.passe=true;scene=null;voile.hidden=true;document.body.classList.remove('scene140');plat.visible=tasse.visible=couette.visible=false;decoiffer(false);hero.rotation.set(0,hero.rotation.y,0,'XYZ')}leaveVrai()}
 enter=function(i){
  enter0(i);if(room!==0||i)return
  // Une partie reprise ailleurs apporte ses propres meubles.
  if(meuble!==decor76())furniture()
  if(scene){premiere=vueAvant[0];vueAvant[0]=true}else premiere=first;first=true;recul=2;yaw=0;pitch=-.09;let [x,z]=pres(0,1.5);pos.set(x,0,z);{let [u,v]=pres(x+1,z);buddy.position.set(u,0,v)}hero.rotation.y=PI
 }
 // Le héros franchit la porte, elle se referme derrière lui. p : le bâtiment d’où l’on vient ; sans lui, c’est la maison.
 function arriver(p){
  if(!PIECE()||scene&&!p)return;let [x,z]=DEDANS()?pres(0,1.5):[0,2.1];pos.set(0,0,4.9);buddy.position.set(.3,0,5.5);ouvert=butPorte=1
  const debout=innerWidth<innerHeight,vue=debout?{coupe:true,p:[1.35,1.9,-1.9],v:[0,1.05,2.9],fov:56}:{coupe:true,p:[1.9,1.8,-.3],v:[0,1,3.9],fov:52};if(!scene?.passe)dehors.photographier(vue,p)
  let etapes=[aller(0,3.5,{droit:true,v:2.3,vue:()=>vue,image(){nuitV.style.background='#fff4d6';nuitV.style.opacity=0}}),aller(x,z,{v:2.5,debut(){butPorte=0;bruits123.geste('porte',.7)}}),{d:.45,image(k,dt){stride(hero,dt,0);suivre(dt)}}],fin=()=>{nuitV.style.background='';nuitV.style.opacity=0;if(scene?.passe)ouvert=0;butPorte=0;hero.rotation.y=PI;if(DEDANS())pousser()}
  if(!scene)return jouer(etapes,{fin})
  etapes[0].avant=()=>{neuve=true};let f=scene.o.fin;scene.o.fin=()=>{f?.();fin()};scene.etapes.push(...etapes)
 }
 {let q=items[0],f=q.fn;q.fn=()=>{let d=room<0;f();if(d&&DEDANS())arriver()}}

 // ---------- Ce qu’on peut faire, et où
 function usage(v){
  let id=v[0];if(id in SIEGES)return ['S’asseoir',()=>asseoir(v)]
  if(id in LUEURS)return [allumee(v)?'Éteindre':'Allumer',()=>basculer(v)]
  if(visit33)return null
  if(id===CUISINE140)return ['Cuisiner ou grignoter',menuCuisine]
  if(id===CAFE140)return ['Se faire un café',()=>cafe(v)]
  if(LITS[id])return ['Se coucher',()=>dormir(v)]
  if(id===14)return ['Ouvrir le coffre',coffre76]
  if(id===RADIO140)return ['Mettre un air',()=>radio(v)]
  return null
 }
 function radio(v){[392,494,587,784,659,587,494,587].forEach((f,i)=>setTimeout(()=>{if(!DEDANS())return;note(f,.26,.05);let b=boite(v);bouffee(b.x+(i%3-1)*.15,(v[5]||0)+.5,b.z,{t:i%2?'♪':'♫',c:'#a5522f',g:.3,v:.5})},i*230))}
 const porteIci=()=>itemIn(0,3.8,haut76?'Redescendre':visit33?'Sortir':'Sortir de la maison',sortir,1.25)
 const nearby0=nearby;nearby=function(){
  if(!DEDANS()||sitting&&!scene)return nearby0()
  near=null;if(scene||deco.ouvert){$('prompt').hidden=true;return}
  let d=.8,x=Math.sin(hero.rotation.y),z=Math.cos(hero.rotation.y)
  if(dist(0,3.8,pos.x,pos.z)<1.25)near=porteIci()
  else for(let v of decor76()){let u=usage(v);if(!u)continue;let b=boite(v),e=ecart(b,pos.x,pos.z),q=dist(b.x,b.z,pos.x,pos.z)||1;e+=.22*(1-((b.x-pos.x)*x+(b.z-pos.z)*z)/q);if(v[5])e-=.12;if(e<d){d=e;near={label:u[0],fn:u[1],x:v[1],z:v[2],r:1}}}
  let p=$('prompt');p.hidden=!near;if(near)invite93(near.label)
 }
 const rayon=new T.Raycaster(),souris=new T.Vector2(),origineI=o=>{while(o&&o.parent!==furnishings)o=o.parent;return o?furnishings.children.indexOf(o):-1}
 function viser(e){rayon.setFromCamera(!deco.ouvert&&globalThis.regard120?.vise?new T.Vector2():souris.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),eye);return rayon}
 // Sort du rayon par le sol ou par un mur.
 function impact(r){let o=r.ray.origin,d=r.ray.direction,l=lim(),k=1e9,m=0;for(let [q,n] of [[d.x>0?(l.x-o.x)/d.x:(-l.x-o.x)/d.x,d.x>0?2:4],[d.z>0?(l.s-o.z)/d.z:(l.n-o.z)/d.z,d.z>0?3:1]])if(q>0&&q<k){k=q;m=n}let s=d.y<0?-o.y/d.y:1e9,sol=s<k;return {k:sol?s:k,sol,m,p:new T.Vector3().copy(d).multiplyScalar(sol?s:k).add(o),mur:new T.Vector3().copy(d).multiplyScalar(k).add(o)}}
 window.addEventListener('click',e=>{
  if(e.target!==canvas||!DEDANS()||scene||battle||intro||!$('veil').hidden)return
  e.stopImmediatePropagation();if(dragged)return
  if(deco.ouvert)return cliquer(e)
  let r=viser(e);if(buddy.visible&&r.intersectObject(buddy,true).length)return care()
  let i=impact(r),h=r.intersectObject(furnishings,true)[0],v=h&&h.distance<i.k+.1&&decor76()[origineI(h.object)],u=v&&usage(v)
  if(u){let b=boite(v);if(ecart(b,pos.x,pos.z)<.85)return u[1]();let [x,z]=pres(...front(b,0,.45));return go(x,z,itemIn(x,z,u[0],u[1],.5))}
  if(i.m===3&&!i.sol&&Math.abs(i.p.x)<1.3&&i.p.y<2.6||i.p.z>3.5&&Math.abs(i.p.x)<1.1)return dist(0,3.8,pos.x,pos.z)<1.25?sortir():go(0,3.5,itemIn(0,3.5,'Sortir',sortir,.6))
  if(i.sol){let [x,z]=pres(i.p.x,i.p.z);go(x,z)}
 },true)

 // ---------- Aménager : la pièce reste devant les yeux
 const deco={ouvert:false,x:0,z:0,onglet:0,tenu:null,survol:-1,achat:-1,pointe:null}
 const barre=el('div','deco140');barre.hidden=true
 const fantome=group(scene_),empreinte=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}));scene_.add(empreinte);empreinte.visible=false;empreinte.renderOrder=3
 let histoire=[],avantDeco=null
 const ONGLETS=['Meubles','Tapis et objets','Au mur','Murs et sols'],CATS=[['sol'],['tapis','objet'],['mur'],[]]
 function ouvrir(o=deco.onglet){
  if(!DEDANS()||visit33||scene)return
  if(!deco.ouvert){closeUI();stand();target=null;keys={};avantDeco=[first,tp,pitch];first=tp=true;pitch=0;deco.ouvert=true;deco.x=clamp(pos.x,-3,3);deco.z=clamp(pos.z-.6,-2,1.6);histoire=[];placing=true;document.body.classList.add('deco140');barre.hidden=false}
  deco.onglet=o;dessiner()
 }
 function fermer(){if(!deco.ouvert)return;lacher();deco.ouvert=false;placing=null;[first,tp,pitch]=avantDeco;keys={};barre.hidden=true;empreinte.visible=false;canvas.title='';document.body.classList.remove('deco140');pousser();save()}
 function vignettes(){
  let l=designs.map((n,i)=>i).filter(i=>CATS[deco.onglet].includes(genre140(i))&&(i<base23||i>=start33||owned33(i))&&(i!==CUISINE140||!haut76));return [...l.filter(owned33),...l.filter(i=>!owned33(i))]
 }
 let tirage=0
 function dessiner(){
  let t=deco.tenu,n=++tirage,glisse=barre.querySelector('.liste140')?.scrollLeft||0,meme=+barre.dataset.o===deco.onglet;barre.dataset.o=deco.onglet
  let aide=t?'<b>'+designs[t.id]+'</b><span id="info140"></span><button data-a="tourne"'+(genre140(t.id)==='mur'?' hidden':'')+'><kbd>R</kbd> Tourner</button><button data-a="teinte"><kbd>C</kbd> Teinte</button>'+(t.index>=0&&t.id!==CUISINE140?'<button data-a="range"><kbd>Suppr</kbd> Ranger</button>':'')+'<button data-a="annule"><kbd>Échap</kbd> Annuler</button>'
   :'<span>Clique sur un meuble pour le déplacer. Glisse pour tourner la vue, <kbd>ZQSD</kbd> pour avancer.</span>'
  let corps=deco.onglet===3?'<div class="styles140">'+[['paint','Murs',paints],['paper','Motif',papers],['floor','Sol',floors],['rug','Tapis',paints]].map(([k,nom,set])=>'<div><b>'+nom+'</b>'+set.map((s,i)=>'<button data-s="'+k+'" data-i="'+i+'" class="'+((S[k]||0)===i?'on':'')+'"'+(s[0]==='#'?' aria-label="'+nom+' '+(i+1)+'"><i style="background:'+set[(i+(k==='rug'?1:0))%8]+'"></i>':'>'+s)+'</button>').join('')+'</div>').join('')+'</div>'
   :'<div class="liste140">'+vignettes().map(i=>{let ok=owned33(i),p=stock33[i-start33]?.[1],u=unique(i);return '<button data-m="'+i+'" class="'+(ok?'':'prix')+(t?.id===i?' on':'')+(deco.achat===i?' oui':'')+'"><img alt=""><b>'+designs[i]+'</b>'+(ok?u>=0?'<small>Déplacer</small>':'':'<small>'+(deco.achat===i?'Acheter · ':'')+p+' pièces</small>')+'</button>'}).join('')+'</div>'
  barre.innerHTML='<div class="aide140">'+aide+'</div><div class="boite140"><nav>'+ONGLETS.map((o,i)=>'<button data-o="'+i+'" class="'+(i===deco.onglet?'on':'')+'"'+(i===3&&haut76?' hidden':'')+'>'+o+'</button>').join('')+'<em>● '+S.money+' pièces</em><button data-a="defait"'+(histoire.length?'':' disabled')+'>↶ Défaire</button><button data-a="fabrique">Fabriquer</button><button data-a="etage">'+(haut76?'Descendre':S.etage76?'Monter':'Construire un étage')+'</button><button data-a="fini" class="fini">Terminer</button></nav>'+corps+'</div>'
  if(meme&&barre.querySelector('.liste140'))barre.querySelector('.liste140').scrollLeft=glisse
  // Les images se dessinent une à une, sans bloquer la pièce.
  let imgs=[...barre.querySelectorAll('[data-m]')];(function suite(){if(n!==tirage||!imgs.length)return;let fin=performance.now()+9;do{let b=imgs.shift();b.querySelector('img').src=render33(+b.dataset.m,2)}while(imgs.length&&performance.now()<fin);if(imgs.length)requestAnimationFrame(suite)})()
  dire()
 }
 const unique=i=>i===CUISINE140||i>=base23&&i<start33?decor76().findIndex(v=>v[0]===i):-1
 barre.addEventListener('click',e=>{
  let b=e.target.closest('button');if(!b||scene)return;let d=b.dataset;b.blur()
  if(d.o){lacher();deco.achat=-1;deco.onglet=+d.o;dessiner()}
  else if(d.s){S[d.s]=+d.i;decorate();save();dessiner()}
  else if(d.m)choisir(+d.m)
  else ({tourne:()=>tourner(1),teinte,range:ranger,annule:()=>{lacher();dessiner()},defait:defaire,fini:fermer,fabrique:()=>{fermer();atelier76()},etage:()=>{fermer();chantier76()}})[d.a]?.()
 })
 barre.addEventListener('wheel',e=>{let l=barre.querySelector('.liste140');if(l&&!e.deltaX){l.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false})
 function choisir(i){
  if(!owned33(i)){let p=stock33[i-start33][1];if(S.money<p)return msg('Il te manque '+(p-S.money)+' pièces.');if(deco.achat!==i){deco.achat=i;return dessiner()}S.money-=p;(S.shop33??=[]).push(i);save();bruits123.menu('paye')}
  deco.achat=-1;prendre(i,unique(i))
 }
 function prendre(id,index){
  lacher();let l=decor76(),v=l[index],suite=v?dessus(v,l):[],b=v&&boite(v),t0=v?angle(v):0
  deco.tenu={id,index,r:v?.[3]||0,c:v?.[4]||0,x:v?.[1]??deco.x,z:v?.[2]??deco.z,y:v?.[5]||0,m:v?.[6]||(genre140(id)==='mur'?1:0),bouge:!v,
   suite:suite.map(q=>{let [u,w]=local({...b,x:v[1],z:v[2]},q[1],q[2]);return {q,u,w,y:q[5]-(v[5]||0),a:(q[3]||0)*PI/2-t0}})}
  if(v){furnishings.children[index].visible=false;for(let q of suite)furnishings.children[l.indexOf(q)].visible=false}
  if(v){let g=genre140(id);deco.onglet=g==='sol'?0:g==='mur'?2:1}
  modeler();dessiner();bruits123.menu('clic')
 }
 const entree=(t=deco.tenu)=>{let v=[t.id,rond(t.x),rond(t.z),rond(t.r),t.c];if(t.y||t.m)v[5]=rond(t.y);if(t.m)v[6]=t.m;return v}
 function suivants(t=deco.tenu){let v=entree(t),a=angle(v),c=Math.cos(a),s=Math.sin(a);return t.suite.map(o=>{let q=o.q.slice();q[1]=rond(v[1]+o.u*c+o.w*s);q[2]=rond(v[2]-o.u*s+o.w*c);q[5]=rond((v[5]||0)+o.y);q[3]=rond((((o.a+a)/(PI/2))%4+4)%4);return q})}
 function modeler(){let t=deco.tenu;fantome.clear();if(!t)return;t.g=group(fantome);piece(t.g,t.id,tints[t.c]);for(let o of t.suite){let a=group(t.g,o.u,o.y,o.w);a.rotation.y=o.a;piece(a,o.q[0],tints[o.q[4]||0])}texturize(fantome);fantome.visible=true;montrer()}
 function lacher(){let t=deco.tenu;if(!t)return;deco.tenu=null;fantome.clear();empreinte.visible=false;if(furnishings)for(let o of furnishings.children)o.visible=true}
 // Ouvertures qu’on ne recouvre pas : [mur, milieu, hauteur, largeur, hauteur totale]
 const ouvertures=()=>{let k=grande(),l=[[3,0,1.25,2.2*k,2.5]];for(let s of [-1,1])l.push([3,s*3.6*k,2.36,2.05*k,1.4]);if(haut76)for(let x of [-6,-2,2,6])l.push([1,x,1.95,2.5,2.2]);else for(let s of [-1,1])l.push([1,s*3.46*k,1.88,2.6*k,2.2]);return l}
 function refus(t=deco.tenu){
  let v=entree(t),g=genre140(t.id),l=decor76(),autres=l.filter((q,i)=>i!==t.index&&!t.suite.some(o=>o.q===q))
  if(g==='mur'){
   let w=sizes[t.id][0]/2,h=haut140(t.id)/2,u=t.m%2?t.x:t.z
   if(t.id<LUMIERES140||t.id>FANIONS140)for(let [m,c,y,W,H] of ouvertures())if(m===t.m&&Math.abs(u-c)<w+W/2-.06&&Math.abs(t.y-y)<h+H/2-.06)return m===3&&!c?'La porte doit rester libre':'Il y a une fenêtre ici'
   for(let q of autres)if(q[6]===t.m&&Math.abs(u-(t.m%2?q[1]:q[2]))<w+sizes[q[0]][0]/2-.04&&Math.abs(t.y-q[5])<h+haut140(q[0])/2-.04)return 'Il y a déjà une déco ici'
   return ''
  }
  if(g==='tapis'||t.y)return ''
  let b=boite(v);if(g==='sol'||dur(v)){
   if(touche(b,{x:0,z:3.75,w:haut76?1.15:.95,d:.75,c:1,s:0},0))return 'La porte doit rester libre'
   for(let q of autres)if(dur(q)&&touche(b,boite(q),.05))return 'Pas assez de place ici'
  }
  return ''
 }
 // Suit la souris : sur le sol, le long des murs ou sur le dessus d’un meuble.
 const nm=new T.Matrix3(),im=new T.Matrix4(),nv=new T.Vector3()
 function suivreSouris(){
  let t=deco.tenu,p=deco.pointe;if(!t||!p)return;t.bouge=true
  rayon.setFromCamera(p,eye);let i=impact(rayon),g=genre140(t.id),l=lim(),pas=v=>Math.round(v*50)/50
  if(g==='mur'){let w=sizes[t.id][0]/2+.04,h=haut140(t.id)/2;t.m=i.m;t.y=pas(clamp(i.mur.y,h+.1,3.2-h));if(i.m%2){t.z=i.m===1?l.n:l.s;t.x=pas(clamp(i.mur.x,-l.x+w,l.x-w))}else{t.x=i.m===2?l.x:-l.x;t.z=pas(clamp(i.mur.z,l.n+w,l.s-w))}}
  else{
   t.y=0;let q=i.p
   if(g==='objet')for(let h of rayon.intersectObject(furnishings,true)){
    if(h.distance>i.k)break;let n=origineI(h.object),o=furnishings.children[n],v=decor76()[n];if(!o?.visible||!v)continue
    im.copy(h.object.matrixWorld);if(h.instanceId!=null){let M=new T.Matrix4();h.object.getMatrixAt(h.instanceId,M);im.multiply(M)}nm.getNormalMatrix(im);nv.copy(h.face.normal).applyMatrix3(nm).normalize()
    if(genre140(v[0])==='tapis')continue;if(genre140(v[0])==='objet')continue
    if(nv.y>.75&&h.point.y>.2&&h.point.y<2.6){t.y=rond(h.point.y);q=h.point}break}
   let v=entree(t);v[1]=v[2]=0;let [ex,ez]=etendue(boite(v));t.x=pas(clamp(q.x,-l.sol+ex,l.sol-ex));t.z=pas(clamp(q.z,l.n+.02+ez,4.3-ez))
  }
 }
 function montrer(){
  let t=deco.tenu;if(!t)return;let v=entree(t),[w,d]=sizes[t.id];t.g.position.set(t.x,t.y,t.z);t.g.rotation.y=angle(v);t.non=refus()
  empreinte.visible=true;empreinte.material.color.set(t.non?'#ff533c':'#56eb93')
  if(t.m){let a=angle(v);empreinte.position.set(t.x+.012*Math.sin(a),t.y,t.z+.012*Math.cos(a));empreinte.rotation.set(0,a,0,'YXZ');empreinte.scale.set(w+.12,haut140(t.id)+.12,1)}
  else{empreinte.position.set(t.x,t.y+.07,t.z);empreinte.rotation.set(-PI/2,angle(v),0,'YXZ');empreinte.scale.set(w+.08,d+.08,1)}
  dire()
 }
 function dire(){let e=$('info140'),t=deco.tenu;if(!e||!t)return;let s=t.non||'Clique pour poser';if(e.textContent!==s)e.textContent=s;e.classList.toggle('non',!!t.non)}
 const memoriser=()=>{histoire.push(JSON.stringify(decor76()));if(histoire.length>30)histoire.shift()}
 function defaire(){if(!histoire.length)return;lacher();let l=decor76();l.splice(0,l.length,...JSON.parse(histoire.pop()));furniture();save();dessiner()}
 function poser(){
  let t=deco.tenu;if(t.non){bruits123.menu('refus');return msg(t.non)}
  memoriser();let l=decor76(),s=suivants();t.suite.forEach((o,i)=>{l[l.indexOf(o.q)]=s[i]});if(t.index<0)l.push(entree());else l[t.index]=entree()
  lacher();furniture();save();bruits123.menu('valide');let g=furnishings.children[t.index<0?l.length-1:t.index];rebond={g,t:0};dessiner()
 }
 let rebond=null
 function ranger(){let t=deco.tenu;if(!t||t.index<0)return;if(t.id===CUISINE140)return msg('La cuisine se déplace, mais ne se range pas.');memoriser();let l=decor76(),v=l[t.index],q=[v,...t.suite.map(o=>o.q)];lacher();l.splice(0,l.length,...l.filter(a=>!q.includes(a)));furniture();save();bruits123.menu('retour');dessiner()}
 function tourner(s,fin=false){let t=deco.tenu;if(!t||t.m)return;t.r=rond(((t.r+s*(fin?1/18:1/6))%4+4)%4);if(t.bouge)suivreSouris();montrer();bruits123.menu('survol')}
 function teinte(){let t=deco.tenu;if(!t)return;t.c=(t.c+1)%7;modeler()}
 function pointer(e){deco.pointe=(deco.pointe||new T.Vector2()).set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)}
 canvas.addEventListener('pointermove',e=>{if(deco.ouvert&&!(grab&&dragged))pointer(e);else if(deco.ouvert)deco.pointe=null})
 canvas.addEventListener('pointerleave',()=>deco.pointe=null)
 function survoler(){if(!deco.pointe)return -1;rayon.setFromCamera(deco.pointe,eye);let h=rayon.intersectObject(furnishings,true)[0];return h?origineI(h.object):-1}
 function cliquer(e){pointer(e);if(deco.tenu){suivreSouris();montrer();return poser()}let n=survoler();if(n>=0){let id=decor76()[n][0];if(!owned33(id))return;prendre(id,n)}}
 window.addEventListener('keydown',e=>{
  if(!deco.ouvert||scene||!$('veil').hidden||e.ctrlKey&&e.key.toLowerCase()!=='z'||e.altKey||e.metaKey||/^F\d+$/.test(e.key))return
  let k=e.key.toLowerCase();e.stopImmediatePropagation();if(e.key!=='Tab')e.preventDefault()
  if(e.ctrlKey){if(!e.repeat)defaire();return}
  if(k==='r')tourner(e.shiftKey?-1:1);else if(e.repeat)return
  else if(k==='c')teinte();else if(k==='delete'||k==='backspace')ranger()
  else if(k==='escape'){if(deco.tenu){lacher();dessiner()}else fermer()}
  else keys[zqsd110(k)]=true
 },true)
 function promener(dt){
  let x=(keys.d?1:0)-(keys.q||keys.a?1:0),z=(keys.s||keys.arrowdown?1:0)-(keys.z||keys.w||keys.arrowup?1:0),v=(keys.shift?6:3.6)*dt,l=lim();yaw+=dt*1.96*((keys.arrowright?1:0)-(keys.arrowleft?1:0))
  if(x||z){let n=Math.hypot(x,z);x/=n;z/=n;deco.x=clamp(deco.x+(x*Math.cos(yaw)-z*Math.sin(yaw))*v,-l.x+.5,l.x-.5);deco.z=clamp(deco.z+(x*Math.sin(yaw)+z*Math.cos(yaw))*v,l.n+.4,l.s-.4)}
  if(deco.tenu){if(deco.pointe){suivreSouris();montrer()}canvas.style.cursor='grabbing';return}
  let n=survoler(),v0=decor76()[n];if(!v0){empreinte.visible=false;canvas.style.cursor='grab';if(canvas.title)canvas.title='';return}
  canvas.style.cursor='pointer';let nom=designs[v0[0]];if(canvas.title!==nom)canvas.title=nom;let b=boite(v0),[w,d]=sizes[v0[0]];empreinte.visible=true;empreinte.material.color.set('#ffd76a')
  if(mural(v0)){let a=angle(v0);empreinte.position.set(v0[1]+.012*Math.sin(a),v0[5],v0[2]+.012*Math.cos(a));empreinte.rotation.set(0,a,0,'YXZ');empreinte.scale.set(w+.14,haut140(v0[0])+.14,1)}else{empreinte.position.set(v0[1],(v0[5]||0)+.07,v0[2]);empreinte.rotation.set(-PI/2,b.t,0,'YXZ');empreinte.scale.set(w+.12,d+.12,1)}
 }

 // ---------- À chaque image
 const maison=document.createElement('button'),rangee=document.createElement('div');rangee.id='barre140';maison.id='maison140';maison.textContent='Ma maison';maison.onclick=()=>service();$('hud').append(rangee);rangee.append(homeBtn33,maison)
 homeBtn33.onclick=()=>visit33?leave():ouvrir()
 function image(dt){
  let actif=DEDANS()&&$('veil').hidden&&!deco.ouvert&&!scene&&!battle;homeBtn33.hidden=!actif;maison.hidden=!actif||!!visit33
  if(actif){let n=visit33?'Quitter · Chez '+visit33.name:'✦  Aménager';if(homeBtn33.textContent!==n)homeBtn33.textContent=n}
  document.body.classList.toggle('assis140',!!sitting&&DEDANS());battant(dt);volutes(dt);if(scene)avancer(dt);deguster(dt)
  if(!DEDANS()||!furnishings)return
  eclairer();if(deco.ouvert)promener(dt)
  if(rebond){rebond.t+=dt;let k=rebond.t/.32;rebond.g.scale.setScalar(1);if(k<1)rebond.g.scale.set(1+.06*Math.sin(k*PI),1-.1*Math.sin(k*PI),1+.06*Math.sin(k*PI));else rebond=null}
 }
 layout=()=>ouvrir(0)
 globalThis.catalog33=(o=0)=>{if(room===0&&!visit33)ouvrir(o===3&&!haut76?3:0)}
 globalThis.startPlace33=(id,index)=>{if(!owned33(id)||room!==0||visit33)return;let g=genre140(id);ouvrir(g==='sol'?0:g==='mur'?2:1);prendre(id,index)}
 return {scenes:{jouer,suivre,nuitV,ajouter(...e){scene?.etapes.push(...e)}},image,goute,auberge,sain,auSol,agrandir,dormir,repas,cafe,sortir,arriver,asseoir,ouvrir,fermer,prendre,poser,tourner,ranger,defaire,refus,passer,boite,deco,libre,camMaison,annuler(){if(deco.ouvert)fermer()},get scene(){return scene},get occupe(){return !!scene||deco.ouvert}}
})()
