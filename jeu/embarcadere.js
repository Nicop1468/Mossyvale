// L'embarcadère de Port Corail : la baie ouverte vers l'horizon, le ponton, le voilier amarré,
// et le départ en mer, joué pendant que l'archipel se construit.
const embarcadere144=(()=>{
 const T=THREE,PI=Math.PI,lisse=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k
 // Le quai : z = 1,42, de la plage (x = 43) jusqu'à x = 53,6. Le voilier attend le long, côté nord.
 const QZ=1.42,AMARRE=[50.1,-.86],BORD=[49.15,1.05]

 // ---------- La baie : la même eau qu'à la plage, sur un fond de sable qui descend et se perd dans la brume.
 const loin=170,nappe=(y,couleur)=>{
  let xs=[couleur?44.75:43.6,couleur?45:44.6,46,48,50.5,53.2,57,62,69,78,90,105,120,140,loin],n=16,P=[],C=[],I=[],k=new T.Color()
  xs.forEach((x,i)=>{for(let j=0;j<=n;j++){P.push(x,y,(j/n*2-1)*large17(x));if(couleur){couleur(k,x);C.push(k.r,k.g,k.b,1-lisse((x-105)/55))}if(i&&j){let b=i*(n+1)+j,a=b-n-1;I.push(a-1,b-1,b,a-1,b,a)}}})
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));if(couleur)g.setAttribute('color',new T.Float32BufferAttribute(C,4))
  // Vu du dessus : l'ordre des sommets doit tourner vers le haut.
  for(let i=0;i<I.length;i+=3)[I[i+1],I[i+2]]=[I[i+2],I[i+1]]
  g.setIndex(I);return g}
 {
  let c1=new T.Color('#4dced6'),c2=new T.Color('#2a93b8'),fond=new T.Mesh(nappe(.052,(k,x)=>k.copy(c1).lerp(c2,lisse((x-49)/28))),new T.MeshStandardMaterial({vertexColors:true,transparent:true,roughness:.9,side:T.DoubleSide}));fond.receiveShadow=true;fond.renderOrder=-1;world.add(fond)
  mer110g.geometry.dispose();mer110g.geometry=nappe(.102);mer110g.position.set(0,0,0)
  // Les deux bords tombent dans le vide en cascade, comme l'ancienne côte.
  let P=[],C=[],tons=['#4cbbd6','#81e0e2','#5cc6dc'].map(c=>new T.Color(c)),blanc=new T.Color('#e4ffff'),q=(a,b,c,d,k,l)=>{for(let [p,t] of [[a,k],[b,k],[c,l],[a,k],[c,l],[d,l]]){P.push(...p);C.push(t.r,t.g,t.b)}}
  for(let s of [-1,1])for(let j=0;j<70;j++){let x=53.2+j*.9,u=x+.9,z=s*large17(x),w=s*large17(u),h=7+2.5*Math.sin(j*7.3),k=tons[j%3];q([x,.13,z],[u,.13,w],[u,-.35,w+s*.16],[x,-.35,z+s*.16],blanc,k);q([x,-.35,z+s*.16],[u,-.35,w+s*.16],[u,-h,w+s*.3],[x,-h,z+s*.3],k,k)}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeVertexNormals();world.add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:T.DoubleSide})))
 }

 // ---------- Le ponton
 const quai=group(world),bois=['#c08a55','#b57d49','#c99763','#ad7543']
 for(let j=0;j<27;j++){let x=43.2+j*.4;B(quai,bois[(j*7)%4],x,.13,QZ,.375,.13,2.2+.05*Math.sin(j*5));for(let s of [-1,1])O(quai,'#6b4a33',x,.2,QZ+s*.86,.05,.02,.05)}
 for(let s of [-1,1])B(quai,'#8a5a36',48.4,.02,QZ+s*.8,10.5,.14,.16)
 const poteau=(x,z,h=.62)=>{C(quai,wood,x,h/2-.5,z,.21,h+1,.21);C(quai,'#fff1cf',x,h+.02,z,.25,.1,.25)}
 for(let x of [45.2,47.2,49.2,51.2,53.4])poteau(x,QZ+1.16)
 for(let x of [45.2,47.2,52.4])poteau(x,QZ-1.16)
 // Une corde relie les poteaux du côté du large, là où l'on n'embarque pas.
 const corde=(a,b,y,mou=.17)=>{let p=[];for(let i=0;i<=8;i++){let k=i/8;p.push(new T.Vector3(mix(a[0],b[0],k),y-4*mou*k*(1-k),mix(a[1],b[1],k)))}let m=mesh(quai,new T.TubeGeometry(new T.CatmullRomCurve3(p),14,.03,6),'#e8cf9c',0,0,0,1,1,1);return m}
 {let l=[45.2,47.2,49.2,51.2,53.4];for(let i=0;i<4;i++)corde([l[i],QZ+1.16],[l[i+1],QZ+1.16],.5);corde([45.2,QZ-1.16],[47.2,QZ-1.16],.5)}
 // Le portique d'entrée : une voile, une ancre et un fanion.
 {let g=group(quai,44.1,0,QZ);for(let s of [-1,1]){C(g,wood,0,1.95,s*1.2,.2,4.1,.2);C(g,'#fff1cf',0,.35,s*1.2,.27,.14,.27);O(g,gold,0,4.08,s*1.2,.26,.26,.26)}
  B(g,'#b57d49',0,3.72,0,.16,.16,2.7);B(g,'#237f7c',-.02,3.3,0,.12,.56,1.7);for(let s of [-1,1])B(g,'#fff1cf',-.02+s*.07,3.3,0,.02,.42,1.55)
  for(let s of [-1,1])C(g,'#e8cf9c',0,3.62,s*.62,.04,.2,.04)
  // Un petit voilier peint sur l'enseigne.
  B(g,'#d8402f',-.11,3.2,0,.02,.09,.5);let t=new T.Shape();t.moveTo(0,0);t.lineTo(.26,0);t.lineTo(0,.27);for(let s of [-1,1]){let m=mesh(g,new T.ShapeGeometry(t),new T.MeshStandardMaterial({color:s>0?'#237f7c':'#e58f3c',side:T.DoubleSide,roughness:.9}),-.112,3.26,s*.02,s<0?1:.8,s<0?1:.8,1);m.rotation.y=s*PI/2}
 }
 // La vie du quai : caisses, tonneau, cordage, casiers et une bouée.
 {let c=(x,z,s,r)=>{let g=group(quai,x,.2,z);g.rotation.y=r;B(g,'#d9a566',0,s/2,0,s*.94,s*.94,s*.94);for(let y of [.06,.94])for(let u of [-1,1]){B(g,'#a8703f',0,s*y,u*s*.47,s,.07,.05);B(g,'#a8703f',u*s*.47,s*y,0,.05,.07,s)}for(let u of [-1,1])for(let w of [-1,1])B(g,'#a8703f',u*s*.47,s/2,w*s*.47,.07,s,.07)};c(52.95,2.02,.52,.2);c(52.42,2.15,.36,-.3)
  let t=group(quai,52.98,.2,1.2);for(let j=0;j<5;j++)C(t,'#a5673a',0,.08+j*.13,0,.4+.09*Math.sin((j+.5)/5*PI),.14,.4+.09*Math.sin((j+.5)/5*PI));for(let y of [.13,.52])C(t,'#5c6a70',0,y,0,.5,.05,.5)
  for(let j=0;j<4;j++){let m=mesh(quai,new T.TorusGeometry(.2-j*.012,.036,7,18),'#e8cf9c',48,.24+j*.06,2.16,1,1,1);m.rotation.x=PI/2}
  let b=group(quai,49.2,.52,QZ+1.02);for(let j=0;j<8;j++){let m=mesh(b,new T.TorusGeometry(.2,.065,8,6,PI/4),j%2?'#e4573f':'#fff6e4',0,0,0,1,1,1);m.rotation.z=j*PI/4}}
 // Les bittes d'amarrage et la passerelle.
 for(let x of [47.95,52.25]){C(quai,'#4b5b62',x,.33,QZ-.92,.17,.28,.17);C(quai,'#4b5b62',x,.48,QZ-.92,.28,.07,.28)}
 {let g=group(quai,48.35,2.05,QZ+1.16);C(g,wood,0,-1,0,.13,2.4,.13);B(g,wood,.18,.18,0,.46,.07,.07);B(g,'#33474d',.36,.08,0,.2,.05,.2);O(g,'#ffdf8a',.36,-.07,0,.17,.24,.17);K(g,'#33474d',.36,.16,0,.28,.14,.28)}
 batch(quai)
 const lueur=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffdf9a',transparent:true,opacity:0,depthWrite:false}));lueur.position.set(48.71,1.98,QZ+1.16);lueur.scale.set(2.2,2.2,1);world.add(lueur)
 const planche=group(world,49.15,.42,.27);for(let j=0;j<5;j++)B(planche,bois[j%4],0,0,-.42+j*.21,.6,.06,.19);planche.rotation.x=.24
 const bouts=[corde([47.95,QZ-.92],[48.35,-.35],.62,.06),corde([52.25,QZ-.92],[52.3,-.35],.62,.06)];for(let m of bouts)world.add(m)

 // ---------- Le voilier amarré
 const bateau=large143.voilier(world),u=bateau.userData;bateau.scale.setScalar(.8)
 const voiles=k=>{for(let v of [u.grande,u.petite]){v.scale.y=mix(.07,1,k);v.scale.x=mix(.25,.85+.05*Math.sin(tick*3.1),k)}u.bome.rotation.y=mix(0,.3,k)}
 const flotter=(x,z,cap,gite)=>{bateau.position.set(x,.06+.035*Math.sin(tick*1.7),z);bateau.rotation.set(0,cap,0);u.corps.rotation.set(.022*Math.sin(tick*1.9),0,.03*Math.sin(tick*1.4)+gite);u.fanion.rotation.y=.4*Math.sin(tick*2.6)}
 function ranger(){voiles(0);flotter(...AMARRE,PI/2,0);planche.visible=bouts[0].visible=bouts[1].visible=true;mer110g.material.uniforms.boat50.value.w=0}
 ranger()
 const entree=item(BORD[0]+.6,BORD[1],'Embarquer · Le grand large',()=>ocean78.open(),bateau,1.5);entree.site48=true;entree.at48=[49.6,QZ]
 boucles99.push(()=>{
  let pres=room<0&&dist(pos.x,pos.z,50,0)<80;bateau.visible=pres;if(!pres||voyages136.etat?.genre==='mer')return
  flotter(...AMARRE,PI/2,0);lueur.material.opacity=.75*clamp(1.25-sun.intensity,0,1)})

 // ---------- Le départ : quelques pas, on saute à bord, on hisse les voiles, et la côte s'éloigne.
 const A=new T.Vector3(),B_=new T.Vector3(),C_=new T.Vector3(),regard=new T.Matrix4(),but=new T.Quaternion(),haut=new T.Vector3(0,1,0)
 // Parti d'ailleurs (montgolfière, histoire) : on commence sur le quai.
 function approcher(){if(dist(pos.x,pos.z,...BORD)<5&&pos.x>44)return;pos.set(46.6,.2,QZ);hero.rotation.y=PI/2;buddy?.position.set(45.7,.2,QZ+.3)}
 function image(q,dt){
  q.n=(q.n??0)+dt*q.rythme;let t=q.n,loin_=dist(q.depart.x,q.depart.z,...BORD),marche=q.marche??=clamp(loin_/3,.35,1.5),saut=marche+.75,cap=saut+1.05
  // L'archipel se construit par petits morceaux ; tant qu'il n'est pas prêt, on continue d'avancer.
  if(t>marche*.4)q.pret||=ocean78.preparer(q.rythme>1?9:6)
  let vogue=Math.max(0,t-cap+.35),vit=Math.min(5.5,vogue*2.1)*(1-.93*lisse(((q.av??0)-6)/4));q.av=(q.av??0)+vit*dt
  planche.visible=t<saut+.1;bouts[0].visible=bouts[1].visible=t<saut+.35
  voiles(lisse((t-saut-.1)/1.1));flotter(AMARRE[0]+q.av,AMARRE[1]-.5*lisse(q.av/6),PI/2,.05*lisse(vogue/2));u.barre.rotation.y=.16*Math.sin(tick*1.3);u.roue.rotation.z=.7*Math.sin(tick*1.3)
  let sillage=mer110g.material.uniforms.boat50.value;sillage.set(bateau.position.x-1.6,bateau.position.z,PI/2,vit)
  bateau.updateMatrixWorld(true);if(!q.son&&t>saut){q.son=1;bruits123.pas('bois')}if(q.son===1&&t>saut+.3){q.son=2;portails130.sonner(2,'entre')}
  // Le héros
  A.set(-.1,.42,-1.55).applyMatrix4(u.corps.matrixWorld)
  hero.visible=true
  if(t<marche){let k=t/marche;hero.position.set(mix(q.depart.x,BORD[0],k),.2,mix(q.depart.z,BORD[1],k));hero.rotation.y=k<.8?Math.atan2(BORD[0]-q.depart.x,BORD[1]-q.depart.z+1e-4):mix(hero.rotation.y,PI,(k-.8)*5);stride(hero,dt,loin_/marche*q.rythme)}
  else if(t<saut){let k=lisse((t-marche)/.75);hero.position.set(mix(BORD[0],A.x,k),mix(.2,A.y,k)+.5*Math.sin(PI*k),mix(BORD[1],A.z,k));hero.rotation.y=mix(PI,PI/2,lisse(k*1.6-.6));stride(hero,dt,2)}
  else{hero.position.copy(A);hero.rotation.y=PI/2;stride(hero,dt,0)}
  // Le compagnon suit d'un bond, jusqu'à la proue.
  if(buddy&&q.ami){buddy.visible=!!S.team?.length;C_.set(0,.45,1.95).applyMatrix4(u.corps.matrixWorld);let k=lisse((t-marche-.35)/1);if(dist(q.ami.x,q.ami.z,...BORD)>7)q.ami.set(47,.2,QZ);let w=lisse(t/marche),x=mix(q.ami.x,BORD[0]-.7,w),z=mix(q.ami.z,BORD[1]+.2,w);buddy.position.set(mix(x,C_.x,k),mix(.2,C_.y,k)+(k>0&&k<1?1.1*Math.sin(PI*k):.08*Math.abs(Math.sin(tick*8))*(k?0:1)),mix(z,C_.z,k));buddy.rotation.y=PI/2}
  // La caméra : le quai d'abord, puis la poupe, avec le cadre que l'on garde ensuite au large.
  let etroit=innerWidth<innerHeight,k2=lisse((t-saut+.1)/2.1),D=etroit?9.6:8.9
  B_.set(mix(etroit?45.2:46.1,Math.max(44.9,bateau.position.x-D),k2),mix(2.5,3.9,k2),mix(etroit?4.4:4.2,bateau.position.z,k2)-(1-k2)*0)
  C_.set(mix(50.2,bateau.position.x+1.2,k2),mix(1.05,1.62,k2),mix(-.2,bateau.position.z,k2))
  regard.lookAt(B_,C_,haut);but.setFromRotationMatrix(regard);let k1=q.direct?lisse(t/Math.max(.7,marche*.9)):1
  eye.position.copy(q.oeil).lerp(B_,k1);eye.quaternion.copy(q.quat).slerp(but,k1);eye.fov=mix(mix(66,58,k1),etroit?68:54,k2)
  return t>cap+1.9&&q.pret
 }
 // Retour dans la vallée : on descend sur le quai, là où le voilier attend.
 function debarquer(){ranger();target=null;pos.set(BORD[0]-.3,.2,QZ-.1);hero.rotation.y=-PI/2;yaw=-PI/2;pitch=0;buddy?.position.set(BORD[0]+.6,.2,QZ+.35)}
 return {image,approcher,ranger,debarquer,bateau,entree}
})()
