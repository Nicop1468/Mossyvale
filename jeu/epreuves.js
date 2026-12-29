// Les épreuves qui ouvrent les donjons : une mission différente par lieu, jouée sur place, devant le portail.
// Étapes gardées dans S.epreuves134 = {0..3 : [étapes réussies], d : [racines vaincues]}. Un sanctuaire déjà ouvert le reste (unlocked17).
const epreuves134=(()=>{
 const T=THREE,PI=Math.PI,N=3
 const titres=['Les lueurs égarées','Le feu sous la neige','Les perles de la marée','Les pas du soleil']
 const gravures=[
  'Quand les lampes se sont éteintes, mes trois lueurs ont fui dans le bois. Depuis, Mycélou n’ouvre plus à personne.',
  'Flocoton a scellé la mine le soir où le dernier feu est mort. Rapporte-lui trois flammes : il saura que quelqu’un veille encore.',
  'Trois crabes ont emporté les perles de la porte. Ils croyaient que c’étaient des lunes tombées à l’eau. Ne les gronde pas.',
  'Ambroux n’ouvre qu’à ceux qui marchent dans les pas du soleil. Regarde bien où il se pose, et prends ton temps.'
 ]
 const regles=[
  ['Trouve une lueur dans le bois','Suis-la jusqu’à sa lanterne sans la perdre','Marche ! Si tu cours, elle prend peur'],
  ['Prends du feu au brasier','Porte-le jusqu’aux trois vasques gelées','Quand le vent souffle, arrête-toi pour abriter la flamme'],
  ['Repère un crabe à sa perle brillante','Cours-lui après, il finit par s’essouffler','Coince-le contre un mur pour aller plus vite'],
  ['Regarde le soleil sauter de dalle en dalle','Refais son chemin sans te tromper','Trois chemins, de plus en plus longs']
 ]
 const vide=[]
 const fini=i=>!!unlocked17(i),faits=i=>S.epreuves134?.[i]||vide,commencee=i=>!fini(i)&&!!S.epreuves134?.[i],nb=i=>fini(i)?N:faits(i).length
 const fait=(i,n)=>fini(i)||faits(i).includes(n),reste=i=>[0,1,2].filter(n=>!fait(i,n))
 const portail=i=>shrines[i]
 // L'épreuve en cours est celle de la région où l'on se trouve.
 function active(){if(!S.name||S.guide||room>=0)return -1;for(let i=0;i<4;i++)if(commencee(i)&&dist(pos.x,pos.z,portail(i).x,portail(i).z)<27&&region(pos.x,pos.z)===i)return i;return -1}
 const libre=()=>room<0&&!battle&&!run17&&!flight18&&!cast&&!placing&&!sitting&&!rowing48&&$('veil').hidden

 // ---------- Panneau du portail : la phrase gravée, la règle du jeu, et la signature d'une petite lanterne.
 const signature='<svg viewBox="0 0 40 52" aria-hidden="true"><path d="M20 3v7M12 14h16l3 6H9ZM12 20h16v20H12ZM9 40h22v5H9Z" fill="none" stroke="#8a5a2c" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round"/><path d="M20 25q6 6 0 11-6-5 0-11Z" fill="#f2a93a"/></svg>'
 function panneau(i){
  let n=nb(i),ton=['#6b4a92','#3f7fa8','#1f7f8a','#b06a24'][i]
  show('','<div class="tete90 tete94" style="--fond:'+ton+'"><div><small>'+sanctuaries[i]+'</small><h2>'+titres[i]+'</h2></div><strong class="pas134" aria-label="'+n+' / 3">'+[0,1,2].map(k=>'<i class="'+(k<n?'ok134':'')+'"></i>').join('')+'</strong></div><div class="grave134"><p>« <span>'+gravures[i]+'</span> »</p>'+signature+'</div><ol class="regles134">'+regles[i].map(r=>'<li>'+r+'</li>').join('')+'</ol><div class="bas94">'+btn(commencee(i)?'Continuer l’épreuve':'Commencer l’épreuve',()=>{closeUI();commencer(i)},'green')+btn('Plus tard',closeUI)+'</div><p class="prix134">Récompense : 30 pièces, 2 cocons et un passage ouvert pour toujours</p>','boutique90 lieu94')
 }
 function commencer(i){
  if(fini(i))return
  let neuf=!commencee(i);(S.epreuves134??={})[i]??=[];save()
  if(neuf){sons99.air('histoire');fete92('Nouvelle épreuve',titres[i],'<em>'+regles[i][0]+'</em>',2600)}
  jeux[i].debut?.()
 }
 function reussir(i,n,texte){
  if(fait(i,n))return
  let l=(S.epreuves134??={})[i]??=[];l.push(n);sons99.air('trouve')
  if(l.length<N){save();msg(texte+' · '+l.length+' / 3');return}
  S.cool['sky17_'+i]=1;S.money+=30;S.bag.Cocon+=2;save();barUpdate()
  setTimeout(()=>{note([440,784,523,659][i],1.4,.07,[880,1568,1046,1318][i]);fete92('Le portail s’ouvre',sanctuaries[i],'<div class="butin92">'+icones91.piece+'<b>+30</b>'+supply('Cocon')+'<b>× 2</b></div>',4200)},650)
 }

 // ---------- Décor : tout est posé une fois, sur un sol libre, sans rien boucher.
 const racine=group(world);racine.name='epreuves134'
 const poses=[]
 function place(x,z,r=.7){
  for(let d=0;d<7;d+=.35)for(let k=0;k<(d?14:1);k++){let u=x+d*Math.cos(k*.449),v=z+d*Math.sin(k*.449);if([[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]].every(([a,b])=>free(u+a,v+b))&&!items.some(q=>dist(q.x,q.z,u,v)<1.7)&&!poses.some(p=>dist(p[0],p[1],u,v)<2)){poses.push([u,v]);return [u,v]}}
  return [x,z]
 }
 const eclat=(k,op=1)=>new T.MeshBasicMaterial(op<1?{color:k,transparent:true,opacity:op,depthWrite:false}:{color:k})
 const sansOmbre=o=>{o.traverse(m=>{m.castShadow=m.receiveShadow=false});return o}
 function halo(p,k,t,x=0,y=0,z=0,op=.55){let s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:k,transparent:true,opacity:op,depthWrite:false,blending:T.AdditiveBlending}));s.position.set(x,y,z);s.scale.setScalar(t);p.add(s);return s}
 function lampe(p,k,f,d,y){let l=new T.PointLight(k,f,d);l.position.y=y;p.add(l);return l}
 const mFeu=new T.MeshStandardMaterial({color:'#ff8a2a',emissive:'#ff7a1c',emissiveIntensity:1.5,roughness:.4}),mCoeur=new T.MeshStandardMaterial({color:'#ffe27a',emissive:'#ffd45a',emissiveIntensity:1.6,roughness:.4})
 function flamme(p,y,t){let g=group(p,0,y,0);K(g,mFeu,0,.24,0,.42,.72,.42);K(g,mFeu,.12,.14,.05,.24,.42,.24).rotation.z=-.3;K(g,mFeu,-.12,.13,-.03,.24,.4,.24).rotation.z=.3;K(g,mCoeur,0,.14,.04,.24,.42,.24);halo(g,'#ffab4a',1.9,0,.25,0,.5);sansOmbre(g);g.scale.setScalar(t);g.userData.t=t;return g}
 const danse=(g,p,k=1)=>{let t=opts.fx===false?0:tick,s=g.userData.t*k;g.scale.set(s*(1+.08*Math.sin(t*11+p)),s*(1+.17*Math.sin(t*8.3+p)),s*(1+.08*Math.sin(t*10+p)));g.rotation.z=.08*Math.sin(t*5+p)}
 const inactif=1e12

 // ---------- 1. Bois des lanternes : trois lueurs craintives à raccompagner.
 const bois=(()=>{
  const [X,Z]=bases[0]
  // Départ, points de passage, lanterne d'arrivée.
  const trajets=[[[X+5,Z+10],[[X-2.5,Z+8.6],[X-3.4,Z+1.4]],[X+3.6,Z-2.2]],[[X-9,Z-2],[[X-10.4,Z+6],[X-2,Z+9.8],[X-1,Z+1.5]],[X-4.9,Z-2.4]],[[X+11,Z+.6],[[X+8.6,Z+1.5],[X+4.4,Z+9.6],[X-3,Z+9.6],[X-6.6,Z+1.2]],[X+1.3,Z+.6]]]
  const vitesses=[3.2,3.5,3.75]
  const lanternes=trajets.map(([, ,[x,z]],n)=>{
   [x,z]=place(x,z,.5);let g=group(racine,x,groundY(x,z),z),s=x<X?1:-1,b=group(g)
   C(b,'#6b4630',0,.9,0,.17,1.8,.17);L(b,'#7d5236',0,.1,0,.62,.3,.6);B(b,'#6b4630',s*.24,1.76,0,.66,.11,.11);C(b,gold,s*.48,1.64,0,.03,.2,.03)
   C(b,'#4b3a58',s*.48,1.5,0,.4,.09,.4);K(b,'#4b3a58',s*.48,1.64,0,.46,.26,.46);C(b,'#4b3a58',s*.48,1.04,0,.36,.08,.36)
   for(let k=0;k<4;k++)C(b,'#4b3a58',s*.48+.15*Math.cos(k*1.571+.785),1.27,.15*Math.sin(k*1.571+.785),.03,.42,.03)
   for(let k=0;k<3;k++)mushroom(b,.42*Math.cos(k*2.3+n),.38*Math.sin(k*2.3+n),.26+.07*k,k%2?'#dc81bd':'#ab86d0')
   batch(b);block(x,z,.36,.36)
   let feu=group(g,s*.48,1.27,0),verre=mesh(feu,new T.SphereGeometry(.5,14,10),eclat('#ffe08a'),0,0,0,.27,.36,.27);halo(feu,'#ffcf6a',1.7);sansOmbre(feu)
   let lum=lampe(g,'#ffc56a',7,8,1.3);return {x,z,g,feu,lum}
  })
  // La lueur : une petite boule de lumière avec deux ailes et deux yeux.
  const g=group(racine),corps=group(g),ailes=[]
  mesh(corps,new T.SphereGeometry(.5,16,12),eclat('#fff0a8'),0,0,0,.32,.3,.3);for(let s of [-1,1]){O(corps,'#4a3a2c',s*.065,.02,.135,.045,.07,.03);O(corps,'#ffb0a0',s*.11,-.045,.115,.05,.03,.03);let a=group(corps,s*.12,.08,-.04);mesh(a,new T.SphereGeometry(.5,10,8),eclat('#e8fbff',.6),s*.13,.05,0,.26,.13,.05);ailes.push([a,s]);C(corps,'#c99a4a',s*.05,.19,.03,.014,.13,.014).rotation.z=-s*.4;O(corps,'#ffd86b',s*.08,.26,.03,.045,.045,.045)}
  const aura=halo(g,'#ffe08a',1.7,0,0,0,.75);sansOmbre(g);const lum=lampe(g,'#ffdc80',5,6,0)
  const traine=[...Array(9)].map(()=>{let s=halo(racine,'#ffe9a0',.2,0,0,0,.7);s.userData.v=0;return s});let semis=0,graine=0
  let n=-1,etat='repos',route=null,calcul=null,k=0,cp=0,peur=0,perdue=0,pause=0,retour=null
  const depart=trajets.map(([d])=>place(...d,.4)),routes=[]
  function* tracer(n){let l=[],[x,z]=depart[n],a=lanternes[n],pts=[...trajets[n][1],[a.x,a.z+(a.z<pos.z?.8:.8)]];for(let [u,v] of pts){let r=yield* trajet76(u,v,.6,x,z);r=[...r].reverse();for(let p of r){l.push(p);[x,z]=p}yield}
   // Un point tous les 40 cm, pour un vol régulier.
   let s=[depart[n]],[px,pz]=depart[n];for(let [u,v] of l){let d=dist(px,pz,u,v),m=Math.max(1,Math.round(d/.4));for(let j=1;j<=m;j++)s.push([px+(u-px)*j/m,pz+(v-pz)*j/m]);px=u;pz=v}return s}
  function installer(){n=reste(0)[0]??-1;etat='repos';k=cp=0;peur=perdue=0;route=routes[n]||null;calcul=null;if(n>=0)g.position.set(depart[n][0],groundY(...depart[n])+1.1,depart[n][1])}
  function effrayer(t){etat='retour';peur=0;perdue=0;retour=cp;note(990,.25,.05,520);msg(t)}
  return {
   debut:installer,quitter(){if(etat!=='repos')installer()},
   maj(dt,joue,actif){
    lanternes.forEach((l,j)=>{let on=fait(0,j);l.feu.visible=on;l.lum.intensity=on?7:0;if(on)l.feu.scale.setScalar(1+.05*Math.sin(tick*2.3+j))})
    g.visible=actif;for(let s of traine){s.userData.v-=dt*1.1;s.visible=actif&&s.userData.v>0;s.material.opacity=Math.max(0,s.userData.v)*.7;s.position.y-=dt*.16}
    if(!actif)return
    if(n<0||fait(0,n)){installer();if(n<0)return}
    if(!route){calcul??=tracer(n);if(joue){let r=calcul.next();if(r.done){route=routes[n]=r.value}}}
    let p=g.position,d=dist(p.x,p.z,pos.x,pos.z),sx=p.x,sz=p.z
    if(joue){
     if(etat==='repos'){peur=Math.max(0,peur-dt*.4);if(d<3.4&&route){etat='guide';note(1175,.2,.04,1568);msg('Elle t’a vu ! Suis-la sans courir.')}}
     else if(etat==='guide'){
      peur+=dt*(allure>4.9&&d<5?1.05:d<.75?.7:-.32);peur=Math.max(0,peur);pause-=dt
      if(peur>=1)effrayer('La lueur a pris peur ! Approche-toi en marchant.')
      else if(d>6.6){perdue+=dt;if(perdue>5)effrayer('La lueur s’est perdue. Elle t’attend un peu plus haut.')}
      else{
       perdue=0;if(pause<-4.5)pause=n?.9:0
       let v=pause>0?0:vitesses[n]*(d>4.4?.5:d<1.8?1.18:1)*dt
       while(v>0&&k<route.length-1){let [u,w]=route[k+1],q=dist(p.x,p.z,u,w);if(q<=v){p.x=u;p.z=w;v-=q;k++}else{p.x+=(u-p.x)*v/q;p.z+=(w-p.z)*v/q;v=0}}
       if(k>cp+Math.floor(route.length/3))cp=k
       if(k>=route.length-1){let l=lanternes[n];etat='arrive';l.feu.visible=true;reussir(0,n,'La lanterne se rallume');for(let s of traine)s.userData.v=0;return}
      }
     }else if(etat==='retour'){let [u,w]=route[cp],q=dist(p.x,p.z,u,w),v=9*dt;if(q<=v){p.x=u;p.z=w;k=cp;etat='repos'}else{p.x+=(u-p.x)*v/q;p.z+=(w-p.z)*v/q}}
    }
    let y=groundY(p.x,p.z)+1.12+.13*Math.sin(tick*2.6);p.y+=(y-p.y)*Math.min(1,dt*6)
    corps.position.set(.13*Math.sin(tick*1.7),0,.13*Math.cos(tick*2.1));if(etat==='guide'&&peur>.35)corps.position.x+=.05*Math.sin(tick*40)
    let bouge=dist(p.x,p.z,sx,sz)>.001,cap=bouge&&etat==='retour'?Math.atan2(p.x-sx,p.z-sz):Math.atan2(pos.x-p.x,pos.z-p.z);corps.rotation.y=cap
    for(let [a,s] of ailes)a.rotation.z=s*(.3+.55*Math.sin(tick*34))
    let force=d>6.6?.45:1-.45*peur;aura.material.opacity=.75*force;aura.scale.setScalar(1.7+.2*Math.sin(tick*3.1));lum.intensity=5*force
    if(bouge&&(semis-=dt)<0){semis=.13;let s=traine[graine++%traine.length];s.userData.v=1;s.position.set(p.x+.2*(Math.random()-.5),p.y-.05,p.z+.2*(Math.random()-.5))}
   },
   texte:()=>etat==='guide'?'Suis la lueur jusqu’à sa lanterne. Marche, ne cours pas.':'Une lueur se cache dans le bois. Approche-la doucement.',
   cible:()=>etat==='guide'||etat==='arrive'?null:{x:g.position.x,z:g.position.z},
   aller(){if(etat!=='guide')go(g.position.x,g.position.z,{x:g.position.x,z:g.position.z,r:3,label:'',fn(){}})},
   jauge:()=>etat==='guide'?[d6()?'Tu la perds de vue !':'Confiance de la lueur',1-peur,d6()||peur>.5?'mal134':'']:null,
   get vue(){return {etat,n,x:g.position.x,z:g.position.z,peur,k,route}},lanternes
  }
  function d6(){return dist(g.position.x,g.position.z,pos.x,pos.z)>6}
 })()

 // ---------- 2. Pics de givre : une flamme à porter malgré le vent.
 const givre=(()=>{
  const [X,Z]=bases[1],mGlace=new T.MeshStandardMaterial({color:'#bff0ff',emissive:'#4aa8d8',emissiveIntensity:.25,roughness:.12,transparent:true,opacity:.72})
  function vasque(x,z,grand){
   [x,z]=place(x,z,.9);let g=group(racine,x,groundY(x,z),z),b=group(g)
   if(grand){for(let k=0;k<9;k++)L(b,k%2?'#7c8c98':'#96a7b2',.62*Math.cos(k*.698),.13,.62*Math.sin(k*.698),.42,.36,.4);for(let k=0;k<4;k++){let q=C(b,'#7a4c30',.16*Math.cos(k*1.571),.24,.16*Math.sin(k*1.571),.14,.8,.14);q.rotation.set(Math.sin(k*1.571)*.95,0,-Math.cos(k*1.571)*.95)}C(b,'#4a3a38',0,.05,0,1.05,.08,1.05)}
   else{C(b,'#7e93a3',0,.1,0,.95,.2,.95);C(b,'#93a9b8',0,.42,0,.36,.6,.36);C(b,'#7e93a3',0,.76,0,.86,.17,.86);C(b,'#a9bfcc',0,.86,0,1,.09,1);C(b,'#4a3a38',0,.9,0,.74,.05,.74);for(let k=0;k<6;k++)O(b,'#f2fbff',.46*Math.cos(k*1.047),.92,.46*Math.sin(k*1.047),.24,.1,.2);for(let k=0;k<5;k++)L(b,'#eaf7fd',.55*Math.cos(k*1.3),.06,.55*Math.sin(k*1.3),.42,.2,.38)}
   batch(b);block(x,z,grand?1.15:.7,grand?1.15:.7)
   let f=flamme(g,grand?.28:.92,grand?1.45:1.05),glace=null
   if(!grand){glace=group(g,0,.78,0);for(let k=0;k<7;k++){let a=k*.898,r=k?.3:0,t=k?.55+.2*Math.sin(k*3):.95,m=mesh(glace,gem90,mGlace,r*Math.cos(a),t*.4,r*Math.sin(a),.34,t,.34);m.rotation.set(k?Math.sin(a)*.4:0,a,k?-Math.cos(a)*.4:0)}sansOmbre(glace)}
   return {x,z,g,f,glace,fonte:0,lum:lampe(g,'#ff9a42',grand?9:7,9,1.5),q:null}
  }
  const brasier=vasque(X+3.6,Z+9.4,true),vasques=[[X-10.6,Z+7],[X+10.4,Z-1.4],[X-10,Z-10]].map(([x,z])=>vasque(x,z))
  const feux=()=>[brasier,...vasques.filter((v,j)=>fait(1,j))]
  // La torche, tenue à côté du héros pour rester visible de dos.
  const torche=group(scene);C(torche,'#7a4c30',0,.1,0,.075,.62,.075);C(torche,'#c9a06a',0,.36,0,.12,.14,.12);const petite=flamme(torche,.4,.5);sansOmbre(torche);const eclaire=lampe(torche,'#ff9a42',6,6,.6);torche.visible=false
  // Le vent : des filets de neige qui filent autour du héros.
  const filets=new T.InstancedMesh(new T.BoxGeometry(1.5,.014,.014),eclat('#f4fcff',.65),46);filets.frustumCulled=false;filets.userData.dyn=true;filets.castShadow=filets.receiveShadow=false;racine.add(filets);const grains=[...Array(46)].map(()=>[Math.random()*18,Math.random()*2.8+.15,Math.random()*14-7,10+Math.random()*7]),o=new T.Object3D()
  for(let j=0;j<46;j++){o.position.set(0,-9,0);o.updateMatrix();filets.setMatrixAt(j,o.matrix)}
  let flam=0,vent=6,phase='calme',force=0
  function prendre(){flam=1;vent=Math.max(vent,3.5);phase='calme';tools59.equip(0);note(210,.4,.07,420);bruits123.geste('cueille');msg('Tu portes une flamme. Attention au vent !')}
  function allumer(j){if(!flam)return msg('Il te faut une flamme. Prends-en une au brasier.');flam=1;note(330,.6,.08,660);bruits123.geste('grotte',.35);reussir(1,j,'La glace fond');vent=Math.max(vent,3.5);phase='calme'}
  brasier.q=item(brasier.x,brasier.z,'Prendre du feu',()=>commencee(1)?flam>.98?msg('Tu portes déjà une belle flamme.'):prendre():fini(1)?msg('Il fait bon ici.'):msg('Une phrase est gravée sur le portail de la mine. Va la lire.'),null,1.9)
  vasques.forEach((v,j)=>v.q=item(v.x,v.z,'Allumer la vasque',()=>fait(1,j)?prendre():allumer(j),null,1.8))
  const eteindre=t=>{flam=0;torche.visible=false;if(t){note(300,.5,.06,90);msg(t)}}
  return {
   quitter(){eteindre();vent=6;phase='calme'},debut(){vent=6},
   maj(dt,joue,actif){
    danse(brasier.f,0);brasier.q.until=actif||!fini(1)&&!commencee(1)?0:inactif
    vasques.forEach((v,j)=>{let on=fait(1,j);v.fonte+=((on?1:0)-v.fonte)*Math.min(1,dt*1.8);v.f.visible=v.fonte>.05;if(v.f.visible)danse(v.f,j+2,v.fonte);v.glace.visible=v.fonte<.95;v.glace.scale.setScalar(1-v.fonte);v.lum.intensity=7*v.fonte;v.q.until=actif?0:inactif;v.q.label=on?'Reprendre du feu':'Allumer la vasque'})
    if(!actif){filets.visible=false;if(flam)eteindre();return}
    if(joue){
     vent-=dt
     if(phase==='calme'&&vent<1.5){phase='leve';note(150,1.3,.05,330)}
     if(phase==='leve'&&vent<0){phase='souffle';vent=2.2;note(420,2,.05,210)}
     if(phase==='souffle'&&vent<0){phase='calme';vent=5.5+Math.random()*3}
     if(flam){flam-=dt*(phase==='souffle'?(allure>.6?.62:0):.062+(allure>4.9?.045:0));if(flam<=0)eteindre(phase==='souffle'?'Le vent a soufflé la flamme ! Arrête-toi quand il se lève.':'La flamme s’est éteinte. Reprends du feu à une vasque ou au brasier.')}
    }
    force+=((phase==='souffle'?1:phase==='leve'?.3:0)-force)*Math.min(1,dt*4);filets.visible=force>.04&&opts.fx!==false
    if(filets.visible){let h=groundY(pos.x,pos.z);grains.forEach((a,j)=>{let u=(a[0]+tick*a[3])%18-9;o.position.set(pos.x+u,h+a[1]+.12*Math.sin(u+j),pos.z+a[2]);o.rotation.set(0,0,.05*Math.sin(j));o.scale.setScalar(j<46*force?1:.0001);o.updateMatrix();filets.setMatrixAt(j,o.matrix)});filets.instanceMatrix.needsUpdate=true}
    torche.visible=flam>0
    if(flam){
     if(first&&!tp){if(torche.parent!==scene)scene.add(torche);torche.position.set(.26,-.3,-.55).applyQuaternion(eye.quaternion).add(eye.position);torche.quaternion.copy(eye.quaternion);torche.scale.setScalar(.45)}
     else{if(torche.parent!==hero)hero.add(torche);torche.position.set(.5,.74,.12);torche.scale.setScalar(1.15);torche.rotation.set(.12,0,-.16)}
     eclaire.intensity=3+4*flam;danse(petite,5,(.55+.65*flam)*(phase==='souffle'&&allure>.6?.55:1));petite.rotation.z-=force*.7
    }
   },
   texte:()=>!flam?'Prends une flamme au brasier ou à une vasque déjà allumée.':phase==='calme'?'Porte la flamme jusqu’à une vasque gelée.':'Le vent se lève : arrête-toi pour abriter la flamme !',
   cible(){let l=flam?vasques.filter((v,j)=>!fait(1,j)):feux();return l.sort((a,b)=>dist(a.x,a.z,pos.x,pos.z)-dist(b.x,b.z,pos.x,pos.z))[0]?.q},
   aller(){if(!flam){let q=this.cible();q&&go(q.x,q.z,q)}},
   jauge:()=>flam?[phase==='souffle'?(allure>.6?'Arrête-toi !':'Flamme à l’abri'):phase==='leve'?'Le vent se lève…':'Flamme',flam,phase!=='calme'||flam<.3?'mal134':'']:null,
   get vue(){return {flam,phase,vent}},vasques,brasier,torche
  }
 })()

 // ---------- 3. Port Corail : trois crabes à rattraper.
 const maree=(()=>{
  const [X,Z]=bases[2],nid=[[X-7,Z+9.4],[X+4.4,Z+9.6],[X+5.6,Z-9]],allures=[4.7,5.1,5.35],teintes=['#e8603c','#f08a3a','#d8506a']
  const crabes=nid.map(([x,z],n)=>{
   [x,z]=place(x,z,.5);let g=group(racine,x,0,z),c=group(g),k=teintes[n];g.scale.setScalar(1.25);let pattes=[]
   O(c,k,0,.27,0,.78,.36,.56);O(c,'#fff0d8',0,.2,.05,.66,.22,.5);for(let j=0;j<5;j++)O(c,'#ffd9b8',.22*Math.cos(j*1.9),.42,.13*Math.sin(j*1.9),.08,.04,.07)
   for(let s of [-1,1]){C(c,k,s*.13,.48,.19,.04,.17,.04);O(c,'#fff',s*.13,.59,.2,.14,.15,.13);O(c,'#33232a',s*.13,.59,.26,.07,.09,.04);let p=group(c,s*.42,.27,.24);O(p,k,s*.07,0,.06,.16,.13,.2);O(p,k,s*.12,.03,.22,.2,.17,.24);K(p,'#fff0d8',s*.07,.06,.38,.09,.18,.09).rotation.x=1.5;K(p,'#fff0d8',s*.17,.06,.37,.09,.18,.09).rotation.x=1.5
    for(let j=0;j<3;j++){let q=group(c,s*.33,.22,.12-j*.17);C(q,k,s*.12,-.02,0,.05,.27,.05).rotation.z=s*1.1;C(q,k,s*.26,-.13,0,.04,.2,.04).rotation.z=s*.25;pattes.push([q,s,j])}}
   let perle=group(c,0,.6,-.04);mesh(perle,new T.SphereGeometry(.5,18,14),new T.MeshStandardMaterial({color:'#fdf6ff',emissive:'#a8dcff',emissiveIntensity:.55,roughness:.12}),0,0,0,.34,.34,.34);let h=halo(perle,'#c8f0ff',1.25,0,0,0,.6);sansOmbre(perle)
   return {n,x,z,x0:x,z0:z,g,c,pattes,perle,h,cap:0,vx:0,vz:0,souffle:1,las:0,terre:0,flane:n,cache:n===2?2:0,cx:x,cz:z}
  })
  const dedans=(x,z)=>x>X-11.4&&x<X+7.6&&z>Z-10.8&&z<Z+10.8&&free(x,z)&&free(x+.3,z)&&free(x-.3,z)&&free(x,z+.3)&&free(x,z-.3)
  // Choisit la direction qui l'éloigne le plus, sans s'enfermer ni faire demi-tour à chaque pas.
  function fuite(c){let m=-1e9,b=null;for(let j=0;j<20;j++){let a=j*PI/10,u=Math.cos(a),v=Math.sin(a),l=0;while(l<3.2&&dedans(c.x+u*(l+.4),c.z+v*(l+.4)))l+=.4;if(!l)continue;let s=dist(c.x+u*l,c.z+v*l,pos.x,pos.z)*1.1+l*.9+(u*c.vx+v*c.vz)*.32+(c.n===1?1.2*Math.sin(tick*2.2+j):0);let q=dist(c.x+u*.8,c.z+v*.8,pos.x,pos.z);if(q<1.3)s-=6;if(s>m){m=s;b=[u,v]}}return b}
  function bouger(c,u,v,vit,dt){c.vx+=(u*vit-c.vx)*Math.min(1,dt*9);c.vz+=(v*vit-c.vz)*Math.min(1,dt*9);let x=c.x+c.vx*dt,z=c.z+c.vz*dt;if(dedans(x,z)){c.x=x;c.z=z}else if(dedans(x,c.z)){c.x=x;c.vz=0}else if(dedans(c.x,z)){c.z=z;c.vx=0}else c.vx=c.vz=0}
  let rappel=0
  return {
   quitter(){for(let c of crabes){c.souffle=1;c.las=0;c.terre=0}},
   maj(dt,joue,actif,pres){
    for(let c of crabes){
     let pris=fait(2,c.n),d=dist(c.x,c.z,pos.x,pos.z);c.perle.visible=!pris;c.g.visible=pres;if(!pres)continue
     if(joue){
      let chasse=actif&&!pris
      if(c.terre>0){c.terre-=dt;if(c.terre<=0){let l=[];for(let j=0;j<40;j++){let a=Math.random()*7,r=4+Math.random()*3,u=c.x+r*Math.cos(a),v=c.z+r*Math.sin(a);if(dedans(u,v)&&dist(u,v,pos.x,pos.z)>3.5)l.push([u,v])}if(l[0])[c.x,c.z]=l[0];note(240,.18,.06,520);bruits123.geste('outil2',.5)}}
      else if(chasse&&d<1.12&&!jy){c.vx=c.vz=0;bruits123.geste('touche');reussir(2,c.n,['Perle retrouvée','Encore une perle','Le dernier crabe te rend sa perle'][nb(2)]||'Perle retrouvée');c.las=0;continue}
      else if(c.las>0){c.las-=dt;c.souffle=Math.min(1,c.souffle+dt*.3);if(d<4&&chasse){let f=fuite(c);f&&bouger(c,...f,1.7,dt)}else bouger(c,0,0,0,dt);if(c.las<=0)c.souffle=Math.max(c.souffle,.75)}
      else if(d<(chasse?4.6:2.2)){let f=fuite(c);if(f)bouger(c,...f,chasse?allures[c.n]:2.6,dt);if(chasse){c.souffle-=dt/(5+c.n*.8);if(c.cache&&c.souffle<.55&&d<2.6){c.cache--;c.terre=1.3;c.souffle=.8;note(320,.2,.06,130);bruits123.geste('outil2',.6);msg('Il s’enfouit dans le sable !')}else if(c.souffle<=0){c.las=3.2;msg('Le crabe est essoufflé. Attrape-le !')}}}
      else{c.souffle=Math.min(1,c.souffle+dt*.12);c.flane-=dt;if(c.flane<0){c.flane=1.5+Math.random()*3;let a=Math.random()*7,r=Math.random()*2.4;c.cx=c.x0+r*Math.cos(a);c.cz=c.z0+r*Math.sin(a);if(dist(c.x,c.z,c.x0,c.z0)>3){c.x0=c.x;c.z0=c.z}}let q=dist(c.x,c.z,c.cx,c.cz);q>.2?bouger(c,(c.cx-c.x)/q,(c.cz-c.z)/q,.9,dt):bouger(c,0,0,0,dt)}
     }
     let v=Math.hypot(c.vx,c.vz);if(joue&&v>.3){let a=Math.atan2(c.vx,c.vz)+PI/2,e=Math.atan2(Math.sin(a-c.cap),Math.cos(a-c.cap));if(Math.abs(e)>PI/2)e=Math.atan2(Math.sin(e+PI),Math.cos(e+PI));c.cap+=e*Math.min(1,dt*8)}
     c.g.position.set(c.x,groundY(c.x,c.z),c.z);c.c.rotation.y=c.cap;let cible=c.terre>0?-.95:0;c.c.position.y+=(cible+(v>.3?.05*Math.abs(Math.sin(tick*16)):0)-c.c.position.y)*Math.min(1,dt*12);c.c.rotation.z=c.las>0?.06*Math.sin(tick*14):.05*Math.sin(tick*15)*Math.min(1,v)
     for(let [q,s,j] of c.pattes)q.rotation.z=s*.32*Math.sin(tick*(v>.3?26:3)+j*2.1)*Math.min(1,.2+v);c.h.scale.setScalar(1.25+.2*Math.sin(tick*3+c.n))
    }
   },
   proche(){return crabes.filter(c=>!fait(2,c.n)).sort((a,b)=>dist(a.x,a.z,pos.x,pos.z)-dist(b.x,b.z,pos.x,pos.z))[0]},
   texte(){let c=this.proche();return c?.las>0?'Il est essoufflé : touche-le !':'Rattrape les crabes voleurs. Cours avec <kbd>Maj</kbd> et touche-les.'},
   cible(){let c=this.proche();return c&&c.terre<=0?{x:c.x,z:c.z}:null},
   aller(){let c=this.proche();c&&go(c.x,c.z,{x:c.x,z:c.z,r:4.2,label:'',fn(){}})},
   jauge(){let c=this.proche();return c&&dist(c.x,c.z,pos.x,pos.z)<9&&(c.souffle<1||c.las>0)?[c.las>0?'Essoufflé, attrape-le !':c.terre>0?'Où est-il passé ?':'Souffle du crabe',c.las>0?0:Math.max(0,c.souffle),c.las>0?'bien134':'']:null},
   crabes
  }
 })()

 // ---------- 4. Ruines du soleil : retenir le chemin du soleil.
 const dalles=(()=>{
  const P=1.4,COL=5,RANG=5,X0=bases[3][0]-2*P,Z0=bases[3][1]-7.7,cx=j=>X0+(j%COL)*P,cz=j=>Z0+Math.floor(j/COL)*P
  const sol=new T.InstancedMesh(new T.BoxGeometry(1.26,.09,1.26),new T.MeshStandardMaterial({color:'#fff',roughness:.8}),25),lueurs=new T.InstancedMesh(new T.BoxGeometry(1.08,.02,1.08),eclat('#ffffff',.92),25),signes=new T.InstancedMesh(new T.CylinderGeometry(.24,.24,.02,20),new T.MeshStandardMaterial({color:'#f3c878',roughness:.6}),25)
  const o=new T.Object3D(),c=new T.Color(),v=new Float32Array(25),but=new Float32Array(25),ton=Array(25).fill('or')
  for(let m of [sol,lueurs,signes]){m.userData.dyn=true;m.castShadow=false;m.receiveShadow=true;m.frustumCulled=false;racine.add(m)}
  for(let j=0;j<25;j++){o.position.set(cx(j),.035,cz(j));o.scale.setScalar(1);o.updateMatrix();sol.setMatrixAt(j,o.matrix);sol.setColorAt(j,c.set((j+Math.floor(j/5))%2?'#d9a266':'#e6b97e'));o.position.y=.08;o.updateMatrix();signes.setMatrixAt(j,o.matrix);lueurs.setMatrixAt(j,o.matrix);lueurs.setColorAt(j,c.set('#ffd24a'))}
  // Quatre petites bornes et le soleil qui saute.
  {let b=group(racine);for(let [x,z] of [[X0-1.2,Z0-1],[X0+4*P+1.2,Z0-1],[X0-1.2,Z0+4*P+1],[X0+4*P+1.2,Z0+4*P+1]]){B(b,'#b57b54',x,.14,z,.44,.28,.44);C(b,'#e2af7b',x,.5,z,.28,.5,.28);O(b,gold,x,.86,z,.26,.26,.26)}batch(b)}
  const soleil=group(racine),boule=mesh(soleil,new T.SphereGeometry(.5,18,14),eclat('#ffdf6a'),0,0,0,.42,.42,.42),rayons=group(soleil);for(let k=0;k<10;k++)K(rayons,eclat('#ffb93a'),-.33*Math.sin(k*PI/5),.33*Math.cos(k*PI/5),0,.12,.2,.07).rotation.z=k*PI/5;halo(soleil,'#ffd05a',2.2,0,0,0,.7);sansOmbre(soleil)
  let phase='attente',chemin=[],manche=-1,k=0,t=0,erreurs=0,dalle=-1
  // Un chemin sans demi-tour, plus sinueux à chaque manche.
  function tracer(m){let l=[],col=Math.floor(Math.random()*COL),cotes=[2,4,6][m];for(let r=0;r<RANG;r++){l.push(r*COL+col);let restants=RANG-r,d=r===RANG-1?cotes:Math.min(3,Math.round(cotes/restants+Math.random()*.9));d=Math.min(d,cotes,4);let s=col<2?1:col>2?-1:Math.random()<.5?1:-1;for(let q=0;q<d&&col+s>=0&&col+s<COL;q++){col+=s;cotes--;l.push(r*COL+col)}}return m===1?l.reverse():l}
  // Manche 2 : on repart du portail vers le village.
  const bordZ=()=>manche===1?Z0+4*P+1.15:Z0-1.15
  const auBord=()=>Math.abs(pos.x-(X0+2*P))<4.6&&(manche===1?pos.z>Z0+4*P+.62&&pos.z<Z0+4*P+2.4:pos.z<Z0-.62&&pos.z>Z0-2.6)
  const sous=()=>{for(let j=0;j<25;j++)if(Math.abs(pos.x-cx(j))<.5&&Math.abs(pos.z-cz(j))<.5)return j;return -1}
  function preparer(){manche=reste(3)[0]??-1;if(manche<0)return;chemin=tracer(manche);phase='attente';k=t=erreurs=0;but.fill(0);ton.fill('or')}
  return {
   debut:preparer,quitter(){phase='attente';t=0;but.fill(0)},
   maj(dt,joue,actif){
    let gagne=fini(3);for(let j=0;j<25;j++){let b=gagne?(j%2?0:.3+.12*Math.sin(tick*1.2+j)):actif?but[j]:0;v[j]+=(b-v[j])*Math.min(1,dt*(b>v[j]?14:4));o.position.set(cx(j),.082+.012*v[j],cz(j));o.scale.setScalar(Math.max(.001,Math.min(1,v[j]*1.15)));o.updateMatrix();lueurs.setMatrixAt(j,o.matrix);lueurs.setColorAt(j,c.set(ton[j]==='mal'?'#e8553a':gagne?'#ffc95a':'#ffd24a'))}lueurs.instanceMatrix.needsUpdate=lueurs.instanceColor.needsUpdate=true
    soleil.visible=actif&&phase!=='jeu'&&phase!=='rate';if(!actif)return
    if(manche<0||fait(3,manche)){preparer();if(manche<0)return}
    let a=chemin[0],repos=[cx(a),1.25,cz(a)],p=soleil.position
    if(joue){
     t+=dt
     if(phase==='attente'){for(let j=0;j<25;j++)but[j]=0;ton.fill('or');if(auBord()){
       // La vue se tourne doucement vers les dalles, pour ne rien manquer.
       let cap=manche===1?0:PI,e=Math.atan2(Math.sin(cap-yaw),Math.cos(cap-yaw));if(first&&t>0){yaw+=e*Math.min(1,dt*4);pitch+=((tp?-.3:-.55)-pitch)*Math.min(1,dt*4)}
       if(t>1){phase='montre';t=0;k=-1}}else t=0}
     else if(phase==='montre'){
      let pas=[.62,.54,.48][manche]*(erreurs>1?1.25:1),n=Math.floor(t/pas)
      if(sous()>=0){phase='attente';t=0;msg('Attends que le soleil ait fini son chemin.')}
      else if(n>=chemin.length+1){phase='jeu';k=0;dalle=-1;for(let j=0;j<25;j++)but[j]=erreurs>2&&chemin.includes(j)?.34:0;note(660,.25,.05,880);msg('À toi ! Marche dans les pas du soleil.')}
      else if(n!==k&&n<chemin.length){k=n;but[chemin[n]]=1;note(392*Math.pow(1.1225,n%12),.28,.06)}
      if(phase==='montre'){for(let j=0;j<chemin.length;j++)if(j<k-3)but[chemin[j]]=.25;let u=clamp((t/pas-Math.max(0,k))/.8,0,1),d=chemin[Math.max(0,Math.min(k,chemin.length-1))],e=chemin[Math.min(Math.max(0,k)+1,chemin.length-1)];p.set(cx(d)+(cx(e)-cx(d))*u,.6+.7*Math.sin(u*PI),cz(d)+(cz(e)-cz(d))*u)}
     }else if(phase==='jeu'){
      let j=jy>.05?-1:sous()
      if(j>=0&&j!==dalle&&!chemin.slice(0,k).includes(j)){
       dalle=j
       if(j===chemin[k]){ton[j]='or';but[j]=1;note(392*Math.pow(1.1225,k%12),.28,.06);k++;if(k===chemin.length){let m=manche;phase='attente';t=-1.2;reussir(3,m,'Le soleil te suit')}}
       else{phase='rate';t=0;erreurs++;ton[j]='mal';but[j]=1;note(180,.5,.08,95);msg(erreurs>2?'Presque ! Cette fois, le chemin restera un peu éclairé.':'Ce n’est pas son chemin. Reviens au bord pour le revoir.')}
      }else if(j>=0)dalle=j
     }else if(phase==='rate'&&t>.7){for(let j=0;j<25;j++)if(ton[j]!=='mal')but[j]=0;if(t>1.6)but.fill(0);if(auBord()){phase='attente';t=0}}
    }
    if(phase==='attente'){p.x+=(repos[0]-p.x)*Math.min(1,dt*3);p.y+=(repos[1]+.12*Math.sin(tick*2)-p.y)*Math.min(1,dt*3);p.z+=(repos[2]-p.z)*Math.min(1,dt*3)}
    rayons.rotation.z=tick*.7;soleil.rotation.y=Math.atan2(eye.position.x-p.x,eye.position.z-p.z)
   },
   texte:()=>phase==='montre'?'Observe bien les dalles où le soleil se pose.':phase==='jeu'?'Refais le chemin du soleil, dalle après dalle.':phase==='rate'?'Reviens au bord des dalles pour revoir le chemin.':manche===1?'Place-toi au bord des dalles, côté temple.':'Place-toi au bord des dalles, côté village.',
   cible:()=>phase==='attente'||phase==='rate'?{x:X0+2*P,z:bordZ()}:null,
   aller(){if(phase==='attente'||phase==='rate')go(X0+2*P,bordZ())},
   jauge:()=>phase==='montre'?['Regarde bien…',(k+1)/chemin.length,'']:phase==='jeu'?['À toi !',k/chemin.length,'bien134']:null,
   get vue(){return {phase,chemin,manche,k,erreurs}},cx,cz,bordZ,milieu:X0+2*P
  }
 })()

 // ---------- 5. Donjon des racines : trois racines, trois éléments.
 const racines=(()=>{
  // 0 feuille, 1 feu, 2 eau. Chaque racine craint l'élément qui suit le sien.
  const noms=['Prendre une pousse','Prendre une braise','Prendre une goutte'],tons=['#8fdc5a','#ff8a35','#5cc8f5'],noeuds=[[-1.55,1],[0,2],[1.55,0]],craint=[1,2,0]
  let g=null,porte=-1,points=[],trefle=null,secoue=[0,0,0],orbe=null,l=[]
  const faites=()=>S.epreuves134?.d||vide,vaincue=n=>(S.depth||0)>1||faites().includes(n)
  function batir(salle){
   g=group(salle);l=[];points=[]
   for(let [x,z,e] of [[-2.55,1.9,1],[2.55,1.9,0],[-2.55,-.1,2]]){let b=group(g,x,0,z);C(b,'#7c604f',0,.09,0,.86,.18,.86);C(b,'#967a62',0,.4,0,.42,.6,.42);C(b,'#7c604f',0,.72,0,.8,.14,.8);C(b,gold,0,.8,0,.72,.04,.72);batch(b);let q=group(g,x,1.12,z);signe(q,e,1);points.push({x,z,label:noms[e],r:1.25,e,fn:()=>prendre(e)})}
   {let b=group(g,2.55,0,-.1);B(b,'#7c604f',0,.12,0,.8,.24,.5);B(b,'#967a62',0,.8,0,.66,1.2,.2);B(b,gold,0,1.42,0,.72,.08,.24);batch(b);[2,1,0].forEach((e,j)=>{let q=group(g,2.42,1.16-j*.32,.14);signe(q,e,.42)});points.push({x:2.55,z:-.1,label:'Lire l’inscription',r:1.2,fn:dungeon})}
   noeuds.forEach(([x,e],n)=>{
    let r=group(g,x,0,-2.05),b=group(r)
    for(let j=0;j<5;j++){let a=j*1.257+n,pts=[];for(let k=0;k<6;k++)pts.push(new T.Vector3((.42-.05*k)*Math.cos(a+k*.75),k*.42-.1,(.32-.03*k)*Math.sin(a+k*.75)));let m=mesh(b,new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,.13-.012*j,7,false),['#7d5236','#8f6040','#6b442f'][j%3],0,0,0,1,1,1);m.castShadow=true}
    for(let j=0;j<4;j++)K(b,'#5a3826',.4*Math.cos(j*1.7),.5+j*.35,.35*Math.sin(j*1.7)+.1,.1,.32,.1).rotation.set(1.1,0,-Math.cos(j*1.7))
    let s=group(r,0,1.15,.5);signe(s,e,1.25);l.push({r,s,b:0});points.push({x,z:-1.75,label:'Donner l’élément',r:1.15,noeud:n,fn:()=>donner(n)})
   })
   trefle=pet(g,6);trefle.position.set(0,.17,-1.15);orbe=group(g);for(let e=0;e<3;e++)signe(group(orbe),e,.8)
   fusion110pret?.(trefle);lampes110.recense(g)
  }
  function signe(p,e,t){let q=group(p);q.scale.setScalar(t);if(e===1){K(q,mFeu,0,.05,0,.3,.46,.3);K(q,mCoeur,0,0,.05,.17,.27,.17)}if(e===2){let m=new T.MeshStandardMaterial({color:'#5cc8f5',emissive:'#2a9ae0',emissiveIntensity:.8,roughness:.15});O(q,m,0,-.05,0,.32,.32,.32);K(q,m,0,.14,0,.26,.3,.26)}if(e===0){let m=new T.MeshStandardMaterial({color:'#8fdc5a',emissive:'#4fae2a',emissiveIntensity:.55,roughness:.5});for(let s of [-1,1]){let f=O(q,m,s*.1,.04,0,.17,.36,.07);f.rotation.z=-s*.6}C(q,m,0,-.13,0,.05,.22,.05)}halo(q,tons[e],.95,0,0,0,.5);sansOmbre(q);return q}
  function prendre(e){porte=e;note([523,330,784][e],.25,.06,[784,494,523][e]);msg(['Une pousse frémit dans ta main.','Une braise crépite dans ta main.','Une goutte brille dans ta main.'][e])}
  function donner(n){
   if(porte<0)return msg('Il faut lui donner un élément. Prends-en un sur les socles.')
   let bon=craint[noeuds[n][1]]===porte;porte=-1
   if(!bon){secoue[n]=.8;note(140,.5,.08,90);return msg('La racine grossit ! Cherche l’élément qu’elle craint.')}
   let e=S.epreuves134??={};(e.d??=[]).push(n);note(440,.6,.07,880);bruits123.geste('grotte',.5)
   if(e.d.length<3){save();return msg('La racine se retire · '+e.d.length+' / 3')}
   S.depth=2;delete e.d;actions[12]='Approcher Soléo';S.bag.Cristal+=2;save();fete92('Les racines s’écartent','Soléo te regarde','<div class="butin92">'+supply('Cristal')+'<b>× 2</b></div>')
  }
  return {
   points:()=>room===12&&S.depth===1&&g?points.filter(p=>p.noeud==null?true:!vaincue(p.noeud)):vide,
   maj(dt){
    if(room!==12){porte=-1;return}
    if(!g||g.parent!==indoor)batir(indoor)
    let n=S.depth||0;actions[12]=n>1?'Approcher Soléo':n?'Lire l’inscription':'Affronter Trèflin'
    let h=indoor.userData.hote134;if(h)h.position.z=-2.75
    trefle.visible=!n;if(!n)trefle.position.y=.17+.03*Math.sin(tick*2.4)
    l.forEach((q,j)=>{let bas=vaincue(j)?1:0;q.b+=(bas-q.b)*Math.min(1,dt*1.6);q.r.position.y=-2.6*q.b;q.r.visible=q.b<.98;secoue[j]=Math.max(0,secoue[j]-dt);q.r.rotation.z=.05*Math.sin(tick*38)*secoue[j];q.r.scale.setScalar(1+.18*secoue[j]);q.s.visible=n===1;q.s.position.y=1.15+.06*Math.sin(tick*2+j)})
    orbe.visible=porte>=0;if(porte>=0){orbe.position.set(pos.x,pos.y+2.05+.06*Math.sin(tick*4),pos.z);orbe.children.forEach((c,e)=>c.visible=e===porte)}
   },
   but(){
    if(room!==12||(S.depth||0)>1||S.guide)return null
    return S.depth?{petit:'DONJON DES RACINES',titre:'Les trois racines',texte:porte<0?'Donne à chaque racine l’élément qu’elle craint. Prends-les sur les socles.':'Porte cet élément à la racine qui le craint.',v:faites().length,t:3,bouton:'',action(){}}:{petit:'DONJON DES RACINES',titre:'Le gardien des racines',texte:'Trèflin barre le passage. Bats-le ou capture-le pour avancer.',v:0,t:0,bouton:'',action(){}}
   },
   get vue(){return {porte,points}},prendre,donner
  }
 })()

 const jeux=[bois,givre,maree,dalles]

 // ---------- Trois petites pierres s'allument autour du sceau de chaque portail.
 const temoins=[0,1,2,3].map(i=>{let g=group(portails130.parPorte[i].g,0,1.9,.42);return {g,l:[0,1,2].map(k=>{let a=-PI/2+(k-1)*.62,q=group(g,1.12*Math.cos(a),1.12*Math.sin(a),0),m=new T.MeshStandardMaterial({color:'#6f7480',roughness:.7}),o=mesh(q,new T.OctahedronGeometry(.5),m,0,0,0,.24,.32,.24),h=halo(q,inks[i],.95,0,0,0,.7);sansOmbre(q);return {q,m,o,h}}),v:1}})
 function pierres(dt){temoins.forEach((t,i)=>{let ferme=!fini(i);t.v+=((ferme?1:0)-t.v)*Math.min(1,dt*(ferme?6:1.1));t.g.visible=t.v>.03;if(!t.g.visible)return;t.g.scale.setScalar(1+(1-t.v)*.5);t.l.forEach((p,k)=>{let on=k<nb(i);p.h.visible=on;p.m.color.set(on?inks[i]:'#6f7480');p.m.emissive.set(on?inks[i]:'#000');p.m.emissiveIntensity=.9;p.o.rotation.y=tick*(on?1.6:.3)+k;p.q.scale.setScalar(t.v*(on?1.12:1))})})}

 // ---------- Jauge en haut de l'écran
 const barre=document.createElement('div');barre.id='jauge134';barre.hidden=true;barre.setAttribute('role','status');barre.innerHTML='<b></b><i><u></u></i>';document.body.append(barre);const [nomJ,fondJ]=barre.children
 {let c=document.createElement('style');c.textContent='#jauge134{position:fixed;top:132px;left:50%;transform:translateX(-50%);z-index:4;min-width:230px;padding:8px 16px 11px;border-radius:18px;background:#133e36ee;border:1px solid #ffefc350;color:#fff9e7;box-shadow:0 8px 22px #10251f55;text-align:center;pointer-events:none;font:700 15px/1.4 "Segoe UI",system-ui}#jauge134[hidden]{display:none}#jauge134 b{display:block}#jauge134 i{display:block;height:9px;margin-top:5px;border-radius:9px;background:#ffffff2b;overflow:hidden}#jauge134 u{display:block;height:100%;width:100%;border-radius:9px;background:#ffcf77;transform-origin:0 50%}#jauge134.mal134{border-color:#ff9a72}#jauge134.mal134 u{background:#ff7f5a}#jauge134.bien134 u{background:#8edc7a}#jauge134.bien134{border-color:#a8e88f}.grave134{display:flex;align-items:center;gap:20px;margin:16px 26px 8px;padding:15px 20px;border-radius:16px;background:#f3e2b8;box-shadow:inset 0 2px 9px #8a5a2c40;color:#5a3d1e}.grave134 p{margin:0!important;max-width:none!important;flex:1;text-align:left;font:italic 700 18px/1.5 Georgia,serif}.grave134 svg{width:42px;height:54px;flex:none}.regles134{list-style:none;counter-reset:e;margin:14px 26px 12px;padding:0;display:grid;gap:8px;text-align:left}.regles134 li{counter-increment:e;display:flex;align-items:center;gap:12px;font-size:16px;color:#4f341f}.regles134 li:before{content:counter(e);flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#1f5a49;color:#fff6dc;font:800 14px system-ui}.tete90 .pas134{display:flex;gap:8px;padding:10px 14px}.pas134 i{width:14px;height:14px;transform:rotate(45deg);border-radius:3px;background:#d8c49a}.pas134 .ok134{background:#f2a93a;box-shadow:0 0 8px #f2a93a}.prix134{margin:6px 26px 4px!important;max-width:none!important;text-align:center;font-size:14px;color:#6b5230}';document.head.append(c)}
 let vueJ=''
 function jauge(j){let v=!j||$('hud').hidden?'':j[0]+'|'+j[2];if(v!==vueJ){vueJ=v;barre.hidden=!v;if(v){nomJ.textContent=j[0];barre.className=j[2]}}if(v)fondJ.firstChild.style.transform='scaleX('+clamp(j[1],0,1).toFixed(3)+')'}

 // ---------- Boucle
 let allure=0,ax=pos.x,az=pos.z,avant=-1
 boucles99.push(dt=>{
  if(!S.name||intro)return
  racines.maj(dt);if(room>=0||battle){if(avant>=0&&room>=0){jeux[avant].quitter();avant=-1}ax=pos.x;az=pos.z;return jauge(null)}
  if(dt>0){let v=dist(pos.x,pos.z,ax,az)/dt;allure+=((v>14?0:v)-allure)*Math.min(1,dt*9);ax=pos.x;az=pos.z}
  let a=active(),joue=libre();if(a!==avant){if(avant>=0)jeux[avant].quitter();avant=a;if(a>=0)jeux[a].debut?.()}
  for(let i=0;i<4;i++){let pres=dist(pos.x,pos.z,portail(i).x,portail(i).z)<48;if(pres)jeux[i].maj(dt,joue,a===i,pres)}
  pierres(dt);jauge(a>=0&&joue?jeux[a].jauge():null)
 })
 gridCache.clear();links.clear();lampes110.recense(racine);lampes110.recense(givre.torche)

 // ---------- Fiche d'objectif
 function but(){
  let r=racines.but();if(r)return r
  let i=active();if(i<0)return null
  let j=jeux[i],c=j.cible(),q=commencee(i)&&!(i===0&&bois.vue.etat==='guide')&&!(i===1&&givre.vue.flam)&&c&&dist(c.x,c.z,pos.x,pos.z)>(i===2?5.5:2.4)
  return {petit:'ÉPREUVE · '+(nb(i)+1)+' / 3',titre:titres[i],texte:j.texte(),v:nb(i),t:N,bouton:q?'M’y emmener':'',action:()=>j.aller()}
 }
 return {panneau,commencer,active,but,cible:()=>jeux[active()]?.cible()||null,commencee,nb,titres,jeux,racines,get allure(){return allure}}
})()
