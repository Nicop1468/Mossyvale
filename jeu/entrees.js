// Entrer dans les maisons et les bâtiments : il suffit d'avancer dans la porte. Elle s'ouvre sur un vrai vestibule éclairé,
// le héros est légèrement guidé jusqu'au seuil, puis on le retrouve à l'intérieur. La touche E et le clic mènent au même trajet.
// Pour ressortir, c'est pareil : on revient vers la porte, on la franchit, et l'on se retrouve sur le seuil, dehors.
const entrees147=(()=>{
 const T=THREE,PI=Math.PI,P=portails130,F=foyer140,{M,atelier,boite,boule,fut}=P.outils,doux=k=>{k=clamp(k,0,1);return k*k*(3-2*k)}
 const teintes=['#dd9968','#83cbc0','#f4bd63','#c56548','#648a73','#679cc7','#a0619e','#bc6472','#8ecb94','#dfa25b','#69bbce']
 const liste=[],ici=new T.Vector3()
 // Un point de la façade (u de côté, d devant) vers la vallée.
 const sol=(p,u,d)=>{p.g.updateWorldMatrix(true,false);ici.set(u,0,d).applyMatrix4(p.g.matrixWorld);return [ici.x,ici.z]}
 const face=p=>{let e=p.g.matrixWorld.elements;return Math.atan2(e[8],e[10])}
 // Jusqu'où le mur laisse avancer le héros.
 function mur(p){let d=p.v-.1;while(d<p.v+1.2&&!free(...sol(p,0,d)))d+=.04;return d}

 // ---------- Le vestibule qu'on aperçoit dans l'embrasure
 const fond=new T.MeshBasicMaterial({vertexColors:true}),clair=new T.Color()
 function vestibule(k){
  let A=atelier(),t='#'+new T.Color(teintes[k]).lerp(new T.Color('#fff1d2'),.45).getHexString(),ombre='#'+new T.Color(teintes[k]).lerp(new T.Color('#4a2c1c'),.45).getHexString()
  for(let j=0;j<7;j++)A.pose(boite,[['#6b4527','#a8703f'],['#7a502e','#b97d48']][j%2],M(0,.05,-.14-j*.28,0,0,0,2.3,.06,.27))
  A.pose(boite,[ombre,t],M(0,1.15,-1.98,0,0,0,2.4,2.3,.06));for(let s of [-1,1]){A.pose(boite,[ombre,t],M(s*1.16,1.15,-1,0,0,0,.06,2.3,2));A.pose(boite,'#7a4a2c',M(s*1.12,.42,-1,0,0,0,.05,.72,2))}
  A.pose(boite,'#7a4a2c',M(0,.42,-1.94,0,0,0,2.3,.72,.05));A.pose(boite,'#d9a869',M(0,.8,-1.93,0,0,0,2.3,.05,.08));A.pose(boite,'#c69864',M(0,2.24,-1,0,0,0,2.4,.08,2))
  A.pose(boite,teintes[k],M(0,.088,-.95,0,0,0,.86,.012,1.5));A.pose(boite,'#ffe9bd',M(0,.09,-.95,0,0,0,.7,.012,1.34));A.pose(boite,teintes[k],M(0,.093,-.95,0,0,0,.58,.012,1.22))
  // Un petit meuble, un bouquet, un cadre et la lampe allumée.
  A.pose(boite,'#8f5b34',M(.62,.42,-1.72,0,0,0,.72,.7,.36));A.pose(boite,'#c98d50',M(.62,.79,-1.72,0,0,0,.8,.05,.42));A.pose(boule,'#f2ead8',M(.68,.92,-1.72,0,0,0,.2,.24,.2))
  for(let j=0;j<6;j++)A.pose(boule,['#f3909a','#fff4c8','#ffbf65'][j%3],M(.68+.13*Math.cos(j*1.05),1.13+.05*(j%2),-1.72+.1*Math.sin(j*1.05),0,0,0,.12))
  A.pose(boite,'#e0b25c',M(-.42,1.42,-1.93,0,0,0,.6,.48,.03));A.pose(boite,['#7fb27a','#bfe3ee'],M(-.42,1.42,-1.91,0,0,0,.5,.38,.03))
  A.pose(fut,'#5f3820',M(0,2.12,-1.05,0,0,0,.02,.24,.02));A.pose(boule,'#fffbe0',M(0,1.94,-1.05,0,0,0,.24))
  // La lampe éclaire les murs : la lumière est peinte dans les couleurs.
  let g=A.fin(),q=g.attributes.position,c=g.attributes.color
  for(let j=0;j<q.count;j++){let d=Math.hypot(q.getX(j),q.getY(j)-1.94,q.getZ(j)+1.05),f=d<.16?1.6:.42+.75/(1+d*d*.9);clair.fromBufferAttribute(c,j);c.setXYZ(j,clair.r*f*1.04,clair.g*f*.95,clair.b*f*.78)}
  return g
 }
 const formes=new Map(),cadre=new T.PlaneGeometry(1.07,1.86).translate(0,.95,0)
 function percer(p){
  if(!formes.has(p.k))formes.set(p.k,vestibule(p.k))
  let a=p.trou=new T.Group();a.position.set(0,0,p.v);a.scale.x=p.port?.93:1;p.g.add(a)
  for(let [g,m,o] of [[cadre,voyages136.marque,49],[cadre,voyages136.trou,50],[formes.get(p.k),fond,51]]){let q=new T.Mesh(g,m);q.renderOrder=o;a.add(q)}
  p.gond.traverse(o=>{if(o.isMesh)o.renderOrder=52})
 }

 // ---------- Toutes les portes
 function ajouter(p){
  p.nom=p.item.label;p.k%=11;let [x,z]=[p.item.x,p.item.z],f=p.item.fn
  p.item.fn=()=>entrer(p,f);liste.push(p)
  let q={k:p.cle,r:{g:p.g},x,z,mur:0,fond:0,recul:1.3,loin:false,entrer:()=>p.item.fn()};seuils142.portes.push(q);p.seuil=q;return p
 }
 for(let i=0;i<11;i++)ajouter({cle:'m'+i,g:fronts[i],v:2.096,k:i,auvent:i===0,item:items[i],gond:fronts[i].userData.porte83,ferme:()=>closed31(i)})
 // Le hameau de la forêt : mêmes portes, qui s'ouvrent maintenant elles aussi.
 cottages48.forEach(([x,z,n,i],j)=>{let q=items.find(q=>q.label==='Chez '+n&&q.obj),g=q?.obj,gond=g?.children.find(o=>!o.isMesh&&Math.abs(o.position.x+.54)<.01&&Math.abs(o.position.z-2.14)<.01);if(gond)ajouter({cle:'h'+j,g,v:2.096,k:i,item:q,gond,seul:true})})
 // Port Corail : la porte peinte reçoit un vrai battant.
 ;['Étal du port','Taverne','Relais marin'].forEach((n,j)=>{
  let q=items.find(q=>q.building&&q.label===n);if(!q)return
  let g=group(world,q.x,0,q.z-2.64),gond=group(g,-.5,.02,1.775);gond.scale.set(.926,.99,.8);details143.porte(gond,['#2f8f97','#e9b44c','#c9563f'][j],false);gond.traverse(o=>{o.userData.dyn=true})
  ajouter({cle:'p'+j,g,v:1.738,k:[2,3,7][j],item:q,gond,seul:true,port:true})
 })
 // La tour de l'horizon : avancer dans la porte ouvre son hall. Rien tant que la première journée n'est pas finie.
 if(P.parPorte.tour)seuils142.portes.push({k:'tour',r:P.parPorte.tour,fond:.95,loin:false,non:()=>!!S.guide,entrer:()=>tour106.entree.fn()})

 // ---------- Le trajet : on avance vers la porte, elle s'ouvre, on la franchit.
 let actif=null
 function entrer(p,f){
  if(room>=0||battle||flight18||F.occupe||P.actif||P.calme()||p.ferme?.()||!$('veil').hidden)return f()
  if(!p.trou)percer(p)
  stand();ride=bike.visible=false;mobile57.reset();let direct=first
  p.g.updateWorldMatrix(true,false);let tour=face(p),[ox,oz]=sol(p,0,p.v),y0=high(...sol(p,0,p.v+.9)),marche=p.g.getWorldPosition(new T.Vector3()).y+(p.port?.125:.16)
  let dx=pos.x-ox,dz=pos.z-oz,c=Math.cos(tour),s=Math.sin(tour),u0=dx*c-dz*s,d0=Math.max(.2,dx*s+dz*c),d1=.3+.4*d0
  // Une courbe douce : on rejoint l'axe de la porte avant de passer le seuil.
  let point=k=>[u0*(1-k)*(1-k),d0*(1-k)*(1-k)+2*d1*k*(1-k)-1.05*k*k],long=0;for(let k=1,a=point(0);k<=16;k++){let b=point(k/16);long+=Math.hypot(b[0]-a[0],b[1]-a[1]);a=b}
  // La caméra reste du côté où elle était, un peu plus près, sans mur ni arbre devant elle.
  let but=new T.Vector3(ox,marche+1.05,oz),b0=Math.atan2(eye.position.x-ox,eye.position.z-oz)-tour;b0=Math.atan2(Math.sin(b0),Math.cos(b0));let cote=b0<0?-1:1,ideal=direct?cote*clamp(Math.abs(b0),.36,.75):.4,mieux=null,dir=new T.Vector3(),depart=new T.Vector3(ox+.5*s,marche+1.3,oz+.5*c)
  for(let b of [ideal,cote*.4,cote*.15,-cote*.3,-cote*.6]){let r=4.3+clamp(1.2-innerWidth/innerHeight,0,.7)*1.5;dir.set(Math.sin(tour+b),p.auvent?.03:.2,Math.cos(tour+b)).normalize();let l=Math.min(r,camera110.parcours(depart,dir,r,false)-.25),n=l-Math.abs(b-ideal)*.8;if(!mieux||n>mieux.n+.05)mieux={n,b,l:Math.max(1.9,l),d:dir.clone()}}
  let v=mieux.d.multiplyScalar(mieux.l).add(depart),vue={coupe:!direct,p:[v.x,Math.max(v.y,groundY(v.x,v.z)+.5),v.z],v:[but.x,but.y,but.z],fov:55,vif:3.1}
  let ami=mieux.b<0?-1:1,fini=()=>{actif=null;p.g.userData.entre146=false;voyages136.ranger(false);p.seuil.loin=false}
  actif=p;p.g.userData.entre146=true;voyages136.ranger(true);bruits123.geste('porte',.8)
  if(!F.scenes.jouer([{d:Math.max(.75,long/2.35),vue:()=>vue,image(k,dt){
    let q=k*(.55+.45*k),[u,d]=point(q),[u1,e1]=point(Math.min(1,q+.03)),bas=high(ox+u*c+d*s,oz-u*s+d*c)
    if(q>.97){let [a,b]=point(.96);u1=u+(u-a);e1=d+(d-b)}
    pos.set(ox+u*c+d*s,Math.max(d<.75?y0:bas,bas+(marche-bas)*doux((.95-d)/.4)),oz-u*s+d*c);if(d<.1)pos.y=marche-.05*doux((.1-d)/.3)
    let mx=(u1-u)*c+(e1-d)*s,mz=-(u1-u)*s+(e1-d)*c;dt?turnTo(hero,mx,mz,dt):hero.rotation.y=Math.atan2(mx,mz);stride(hero,dt,2.6)
    // Le compagnon trotte à côté, sans passer devant l'objectif.
    let b=buddy.position,l=Math.hypot(mx,mz)||1,fx=mx/l,fz=mz/l,q1=Math.max(d+.1,.62),X=ox-ami*.95*c+q1*s,Z=oz+ami*.95*s+q1*c,e=dist(X,Z,b.x,b.z),w=1-Math.exp(-dt*5);b.x+=(X-b.x)*w;b.z+=(Z-b.z)*w;b.y=high(b.x,b.z)+(e>.12?Math.abs(Math.sin(tick*10))*.14:0);turnTo(buddy,fx,fz,dt)
   },fin(){
    // En ressortant, on se retrouve devant la porte, jamais dans le mur.
    // La dernière image se garde avant de le déplacer.
    P.photo();P.lever(4,true);let {x,z}=p.item;pos.set(x,high(x,z),z);f();fini();if(room>=0)F.arriver(p)
   }}],{fin:fini}))return fini(),f()
 }

 // ---------- Ressortir
 // La porte par laquelle on est entré : celle devant laquelle la partie est restée.
 const ici147=()=>{let m=null;for(let p of liste){let d=dist(p.item.x,p.item.z,S.x,S.z);if(d<3.5&&(!m||d<m.d))m={p,d}}return m?.p||null}
 // Dehors : la porte est ouverte sur le vestibule, le héros en sort et fait quelques pas sur le chemin.
 let arrivee=null
 function dehors(p){
  arrivee=null;if(!p)return []
  if(!p.trou)percer(p)
  p.g.updateWorldMatrix(true,false);if(!p.seuil.mur)p.seuil.mur=mur(p)
  let tour=face(p),[ox,oz]=sol(p,0,p.v),c=Math.cos(tour),s=Math.sin(tour),marche=p.g.getWorldPosition(new T.Vector3()).y+(p.port?.125:.16)
  let monde=(u,d)=>[ox+u*c+d*s,oz-u*s+d*c],haut=(u,d)=>{let b=high(...monde(u,Math.max(d,.3)));return b+(marche-b)*doux((.95-d)/.4)}
  // On s'arrête à l'endroit d'où l'on était entré, ou un peu plus loin si le chemin est libre.
  let dx=pos.x-ox,dz=pos.z-oz,u1=dx*c-dz*s,d1=dx*s+dz*c;for(let k=0;k<6&&d1<2.5&&free(...monde(u1,d1+.25));k++)d1+=.25
  arrivee={x:monde(u1,d1)[0],z:monde(u1,d1)[1],tour}
  let but=new T.Vector3(...[monde(u1*.4,.7)].flatMap(([x,z])=>[x,marche+.95,z])),dir=new T.Vector3(),mieux=null,r=5.2+clamp(1.2-innerWidth/innerHeight,0,.7)*1.5
  for(let b of [.36,-.36,.12,-.6,.6]){dir.set(Math.sin(tour+b),p.auvent?.06:.2,Math.cos(tour+b)).normalize();let l=Math.min(r,camera110.parcours(but,dir,r,false)-.25),n=l-Math.abs(b)*.4;if(!mieux||n>mieux.n+.05)mieux={n,b,l:Math.max(2.4,l),d:dir.clone()}}
  let v=mieux.d.multiplyScalar(mieux.l).add(but),vue={coupe:true,p:[v.x,Math.max(v.y,groundY(v.x,v.z)+.5),v.z],v:but.toArray(),fov:52},cote=mieux.b<0?-1:1
  let point=k=>[u1*doux((k-.3)/.7),-1.05+(d1+1.05)*k],placer=(k,dt)=>{
   let [u,d]=point(k),[u2,d2]=point(Math.min(1,k+.04)),[x,z]=monde(u,d);pos.set(x,haut(u,d),z)
   let mx=(u2-u)*c+(d2-d)*s,mz=-(u2-u)*s+(d2-d)*c;if(k<1&&dt)turnTo(hero,mx,mz,dt);else if(k>=1&&!dt)hero.rotation.y=tour
   // Le compagnon sort juste derrière, du côté opposé à l'objectif.
   let e=Math.min(d-.85,d1-.2),w=-cote*.8*doux((e+.2)/.9),[X,Z]=monde(u+w,e),b=buddy.position;b.set(X,haut(u+w,e)+(k<1?Math.abs(Math.sin(tick*10))*.12:0),Z);buddy.rotation.y=tour
  }
  actif=p;p.g.userData.entre146=true;p.o=1;voyages136.ranger(true);hero.rotation.y=tour;placer(0,0);F.scenes.couper()
  return [{d:.3,vue:()=>vue,image(k,dt){placer(0,0);hero.rotation.y=tour;stride(hero,dt,0)}},
   {d:(d1+1.05)/2.2,image(k,dt){placer(k,dt);stride(hero,dt,2.3)}},
   {d:.2,debut(){bruits123.geste('porte',.5)},image(k,dt){placer(1,dt);stride(hero,dt,0)}}]
 }
 function dehorsFini(p){
  if(actif===p&&p){actif=null;p.g.userData.entre146=false;p.seuil.loin=false;voyages136.ranger(false)}
  if(arrivee){let {x,z,tour}=arrivee;arrivee=null;pos.set(x,high(x,z),z);yaw=-tour;pitch=-.05;hero.rotation.y=tour}
  lacher();follow()
 }
 // En passant la porte, la caméra se retourne : une touche restée enfoncée ramènerait le héros en arrière.
 let tenues=false
 function lacher(){tenues=true;keys={};target=null;mobile57.reset()}
 window.addEventListener('keydown',e=>{if(!tenues)return;if(e.repeat){e.stopImmediatePropagation();e.preventDefault()}else tenues=false},true)
 window.addEventListener('keyup',()=>{tenues=false},true)

 // Revenir vers la porte suffit : maison, bâtiments, grottes et salles des sanctuaires.
 let pret=false
 const libre=()=>S.name&&!intro&&room>=0&&!battle&&!locked&&!cast&&!placing&&!sitting&&!jy&&!haut76&&!tools59.busy&&!P.actif&&!F.occupe&&$('veil').hidden
 boucles99.push(()=>{
  if(!libre()){pret=false;return}
  if(pos.z<3.2){pret=true;return}
  let bord=hall21?3.95:3.72
  if(!pret||pos.z<bord||Math.abs(pos.x)>.95||Math.cos(hero.rotation.y)<.6||target?.q||target?.friend28)return
  if(!target&&!mobile57.axis.power&&!['z','q','s','d','w','a','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys[k]))return
  pret=false;target=null
  if(hall21){let q=hall21.points.find(q=>q.z>4);lacher();q?.fn()}
  else{F.sortir();if(room<0&&!F.scene)lacher()}
 })

 // En ressortant, la caméra se place face à la façade : dans l'autre sens, elle finirait dans la maison.
 const sortir0=leave;leave=function(){
  let r=room;sortir0();if(r<0||room>=0)return;let p=liste.find(q=>dist(q.item.x,q.item.z,pos.x,pos.z)<1.8);if(!p)return
  p.g.updateWorldMatrix(true,false);let a=face(p);yaw=-a;hero.rotation.y=a;follow()
 }

 // Pendant le trajet, la vue est dégagée : pas de fenêtre ronde dans la façade.
 {let o=globalThis.ouvrir110;globalThis.ouvrir110=c=>{if(actif){lumiere110.trou.value[3]=0;return}o?.(c)}}
 boucles99.push(dt=>{
  if(room>=0||battle||intro)return
  for(let p of liste){
   if(dist(p.item.x,p.item.z,pos.x,pos.z)>30){if(p.trou)p.trou.visible=false;continue}
   if(!p.seuil.mur){// La maison n'est pas à la même échelle que les autres : la place où l'on ressort doit rester dans la zone du seuil.
    p.seuil.mur=mur(p);p.seuil.fond=.3;p.g.updateWorldMatrix(true,false);p.seuil.recul=Math.max(1.3,p.g.worldToLocal(ici.set(p.item.x,0,p.item.z)).z-p.seuil.mur+.1)}
   let ouv
   if(p.seul){let but=!flight18&&(actif===p||dist(p.item.x,p.item.z,pos.x,pos.z)<1.38)?1:0;p.o=(p.o||0)+(but-(p.o||0))*(1-Math.exp(-dt*9));if(Math.abs(p.o-but)<.001)p.o=but;ouv=p.o;p.gond.rotation.y=-1.24*ease(ouv)}
   else ouv=-p.gond.rotation.y/1.24
   if(ouv>.01&&!p.trou)percer(p);if(p.trou)p.trou.visible=ouv>.01
  }
 })
 return {liste,entrer,ici:ici147,dehors,dehorsFini,get actif(){return actif}}
})()
