// Intérieurs : murs tapissés, vrais sols, lampes chaudes, soleil par les fenêtres et commerçants vivants.
const interieur110=(()=>{
 const T=THREE,teintes=['#dd9968','#83cbc0','#f4bd63','#c56548','#648a73','#679cc7','#a0619e','#bc6472','#8ecb94','#dfa25b','#69bbce'],modele=i=>i>=17?[2,3,7][i-17]:i
 const melange=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString()
 function dessin(w,h,f,rx=1,ry=1){let c=document.createElement('canvas');c.width=w;c.height=h;let x=c.getContext('2d');f(x,w,h);let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
 let g=71;const al=()=>(g=g*16807%2147483647)/2147483647
 // --- Sols
 const planches=(a,b,c)=>dessin(1024,1024,(x,w,h)=>{for(let r=0;r<8;r++){let y=r*128,u=-al()*500;while(u<w){let l=300+al()*320,k=al();x.fillStyle=melange(a,b,k);x.fillRect(u,y,l,128);for(let n=0;n<13;n++){x.strokeStyle=al()<.5?'#ffffff12':c+'20';x.lineWidth=1+al()*2.5;let v=y+6+al()*116;x.beginPath();x.moveTo(u,v);x.bezierCurveTo(u+l*.3,v+al()*12-6,u+l*.7,v+al()*12-6,u+l,v);x.stroke()}
  if(al()<.4){let nx=u+40+al()*(l-80),ny=y+30+al()*66;for(let q=4;q>0;q--){x.beginPath();x.ellipse(nx,ny,q*6,q*3.2,0,0,7);x.strokeStyle=c+'55';x.lineWidth=2;x.stroke()}}
  x.fillStyle=c+'cc';x.fillRect(u,y,3.5,128);x.fillStyle='#ffffff20';x.fillRect(u+3.5,y,3,128);for(let s of [16,112]){x.beginPath();x.arc(u+16,y+s,3.4,0,7);x.fillStyle=c;x.fill()}u+=l}x.fillStyle=c+'dd';x.fillRect(0,y,w,4);x.fillStyle='#ffffff22';x.fillRect(0,y+4,w,3)}},2.6,2)
 const carreaux=(a,b,j)=>dessin(512,512,(x,w)=>{x.fillStyle=j;x.fillRect(0,0,w,w);for(let u=0;u<4;u++)for(let v=0;v<4;v++){let k=(u+v)%2,q=x.createLinearGradient(u*128,v*128,u*128+128,v*128+128),m=melange(k?a:b,'#ffffff',al()*.12);q.addColorStop(0,melange(m,'#ffffff',.18));q.addColorStop(1,melange(m,'#4a3a30',.12));x.fillStyle=q;x.beginPath();x.roundRect(u*128+4,v*128+4,120,120,9);x.fill()}},4,3)
 const sols={0:null,1:()=>carreaux('#f3f6ec','#a9dccb','#7fa79a'),2:()=>planches('#d69a5c','#bd7f45','#6d4022'),3:()=>carreaux('#efd9b4','#c9735a','#8d5a45'),4:()=>planches('#a86f45','#8a5533','#432615'),5:()=>carreaux('#e2ebee','#b6cfdc','#7e98a6'),6:()=>planches('#c08a5e','#a26c48','#54311f'),7:()=>planches('#b97f4e','#9b623a','#4d2c19'),8:()=>carreaux('#d98d62','#c57a54','#8a5238'),9:()=>planches('#dfae68','#c7924e','#7a5026'),10:()=>planches('#c4a07a','#a98660','#5d4530')}
 // --- Papiers peints
 const motif={1(x){x.fillStyle='#ffffff55';x.fillRect(-3,-11,6,22);x.fillRect(-11,-3,22,6)},2(x){for(let a of [-.6,.6]){x.save();x.rotate(a);x.beginPath();x.ellipse(0,-10,6,14,0,0,7);x.fill();x.restore()}},3(x){x.beginPath();x.arc(0,0,11,0,7);x.lineWidth=4;x.stroke();x.beginPath();x.arc(13,0,6,-1.4,1.4);x.stroke()},4(x){x.fillRect(-12,-8,11,16);x.fillRect(1,-8,11,16)},5(x){x.beginPath();for(let k=0;k<3;k++){x.ellipse(0,0,15,5,k*1.047,0,7)}x.lineWidth=2.5;x.stroke()},6(x){x.beginPath();for(let n=0;n<10;n++){let t=n*.6283-1.571,r=n%2?6:15;x[n?'lineTo':'moveTo'](r*Math.cos(t),r*Math.sin(t))}x.fill()},7(x){x.beginPath();x.arc(0,0,13,0,7);x.arc(6,-4,11,0,7,true);x.fill('evenodd')},8(x){for(let k=0;k<5;k++){x.save();x.rotate(k*1.257);x.beginPath();x.ellipse(0,-9,4.5,8,0,0,7);x.fill();x.restore()}},9(x){for(let k=-1;k<2;k++){x.save();x.rotate(k*.5);x.fillRect(-1.5,-16,3,24);x.beginPath();x.ellipse(0,-16,4,8,0,0,7);x.fill();x.restore()}},10(x){x.beginPath();x.moveTo(-14,4);x.quadraticCurveTo(-7,-9,0,2);x.quadraticCurveTo(7,12,14,-2);x.lineWidth=4;x.stroke()}}
 const papier=(i,fond,trait,rx,ry)=>dessin(256,256,(x,w)=>{x.fillStyle=fond;x.fillRect(0,0,w,w);x.fillStyle=melange(fond,'#ffffff',.13);for(let u=0;u<4;u++)x.fillRect(u*64,0,26,w);x.fillStyle=x.strokeStyle=trait;for(let [u,v] of [[64,64],[192,64],[0,192],[128,192],[256,192]]){x.save();x.translate(u,v);motif[i]?.(x);x.restore()}},rx,ry)
 // --- Tapis rond, brodé et frangé
 const tapis=(a,b,c)=>dessin(1024,1024,(x,w)=>{let m=w/2;x.translate(m,m);let r=(d,k)=>{x.beginPath();x.arc(0,0,d,0,7);x.fillStyle=k;x.fill()};r(m,b);r(m*.95,a);r(m*.84,b);r(m*.81,c);r(m*.68,b);r(m*.655,a)
  for(let n=0;n<28;n++){x.save();x.rotate(n*Math.PI/14);x.translate(0,-m*.745);x.rotate(.785);x.fillStyle=n%2?a:b;x.fillRect(-19,-19,38,38);x.restore()}
  for(let n=0;n<12;n++){x.save();x.rotate(n*Math.PI/6);x.fillStyle=n%2?c:melange(a,'#ffffff',.35);x.beginPath();x.ellipse(0,-m*.4,m*.07,m*.2,0,0,7);x.fill();x.restore()}r(m*.17,b);r(m*.13,c)
  for(let n=0;n<9000;n++){let t=al()*7,d=Math.sqrt(al())*m;x.fillStyle=al()<.5?'#ffffff16':'#00000014';x.fillRect(Math.cos(t)*d,Math.sin(t)*d,2,7)}},1,1)
 // --- Enveloppe commune : plafond, poutres, façade amovible
 loft.clear();const facade=new T.Group(),coque=new T.Group();loft.add(coque,facade)
 const boisSombre='#7a4a2c',creme='#f3dfb9'
 for(let s of [-1,1]){B(coque,creme,s*5.98,2.52,0,.2,2.1,9.2);B(coque,boisSombre,s*5.84,3.4,0,.24,.24,9.2)}
 B(coque,'#f1ddb8',0,3.62,0,12.2,.16,9.4)
 for(let z of [-3.1,-1,1.1,3.2])B(coque,boisSombre,0,3.42,z,12,.24,.26)
 B(coque,'#8b5633',0,3.33,-.9,.3,.22,7);B(coque,'#5f3820',0,3.62,4.78,12.4,.2,.3);for(let s of [-1,1])B(coque,'#5f3820',s*6.12,1.7,4.78,.42,3.5,.3);B(coque,boisSombre,0,3.3,-4.33,12,.5,.42)
 {let f=facade;B(f,creme,-3.55,1.76,4.58,4.9,3.54,.18);B(f,creme,3.55,1.76,4.58,4.9,3.54,.18);B(f,creme,0,3.02,4.58,2.4,1.1,.18)
  B(f,'#8b5633',-3.55,.72,4.46,4.9,1.44,.1);B(f,'#8b5633',3.55,.72,4.46,4.9,1.44,.1);for(let s of [-1,1]){B(f,creme,s*3.55,1.48,4.42,4.9,.1,.16);for(let n=0;n<6;n++)B(f,boisSombre,s*(1.35+n*.9),.72,4.4,.07,1.42,.05)
   B(f,boisSombre,s*3.6,2.35,4.42,1.86,1.3,.12);B(f,'#bfe6ee',s*3.6,2.35,4.36,1.64,1.08,.08);B(f,creme,s*3.6,2.35,4.31,.08,1.1,.05);B(f,creme,s*3.6,2.35,4.31,1.66,.08,.05);for(let k of [-1,1])B(f,'#d86b58',s*3.6+k*.86,2.35,4.28,.32,1.42,.12);B(f,'#d86b58',s*3.6,3.03,4.27,2.1,.2,.16)}
  for(let s of [-1,1])B(f,boisSombre,s*.96,1.25,4.5,.2,2.5,.24);B(f,boisSombre,0,2.44,4.5,2.1,.16,.24)}
 // La porte tourne sur ses gonds, vers l'extérieur ; derrière elle, le jardin.
 const porte=new T.Group();porte.position.set(-.86,0,4.42)
 {let g=new T.Group();g.scale.set(1.574,1.252,1.35);g.position.y=.01;porte.add(g);details143.porte(g,'#4a9a84',true)}
 texturize(coque);texturize(facade);batch(coque);batch(facade);facade.add(porte);loft.traverse(o=>o.castShadow=false)
 // --- Halos
 const lueur=(()=>{let c=document.createElement('canvas');c.width=c.height=128;let x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'#fff');q.addColorStop(.16,'#8f8f8f');q.addColorStop(.36,'#444');q.addColorStop(.62,'#151515');q.addColorStop(.82,'#050505');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})()
 const faisceau=(()=>{let c=document.createElement('canvas');c.width=64;c.height=128;let x=c.getContext('2d'),d=x.createImageData(64,128);for(let v=0;v<128;v++)for(let u=0;u<64;u++){let k=Math.pow(1-v/128,1.5)*Math.min(1,Math.min(u,63-u)/14)*(.72+.28*Math.sin(u*.5));d.data.set([k*255,k*255,k*255,255],(v*64+u)*4)}x.putImageData(d,0,0);return new T.CanvasTexture(c)})()
 const additif=(map,c,o)=>new T.MeshBasicMaterial({map,color:c,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false})
 const mLampe=additif(lueur,'#ffb45c',.5),mSol=additif(lueur,'#ff9d45',.2),mJour=additif(faisceau,'#ffe6ae',.22),mTache=additif(lueur,'#ffe0a0',.25)
 const plan=new T.PlaneGeometry(1,1),nu=(p,m,x,y,z,w,h)=>{let o=mesh(p,plan,m,x,y,z,w,h,1);o.castShadow=o.receiveShadow=false;return o}
 const ampoule=new T.MeshStandardMaterial({color:'#fff2c0',emissive:'#ffb64a',emissiveIntensity:1.2,roughness:.4})
 const poussieres=(()=>{let n=70,p=new Float32Array(n*3);for(let k=0;k<n;k++){p[k*3]=al()*10-5;p[k*3+1]=al()*3;p[k*3+2]=al()*8-4}let q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(p,3));let o=new T.Points(q,new T.PointsMaterial({color:'#ffe9b8',map:lueur,size:.045,transparent:true,opacity:.7,depthWrite:false,blending:T.AdditiveBlending,fog:false}));o.frustumCulled=false;o.visible=false;o.userData.y=p.slice();scene.add(o);return o})()
 let paillon;const paillasson=()=>paillon??=dessin(512,230,(x,w,h)=>{x.fillStyle='#b98a4e';x.fillRect(0,0,w,h);for(let k=0;k<5200;k++){x.fillStyle=['#8f6532','#d8ab6b','#a57a42'][k%3];x.fillRect(al()*w,al()*h,2,7)}x.strokeStyle='#4f7a56';x.lineWidth=11;x.strokeRect(17,17,w-34,h-34);x.fillStyle='#4a3018';x.textAlign='center';x.textBaseline='middle';x.font='800 60px Georgia';x.fillText('Bienvenue',w/2,h/2+4)})
 const faits=new WeakMap()
 function habiller(i){
  let a=rooms[i],n=modele(i),t=teintes[n],info={lampes:[],clerc:null};faits.set(a,info)
  let deco=group(a),L0=n===0&&home33().large?1.45:1
  // Murs latéraux, frises et plinthes
  if(n){let tex=papier(n,melange(t,'#fff3d6',.66),melange(t,'#7a4a2c',.12)+'88',7,1.6),m=new T.MeshStandardMaterial({map:tex,roughness:.95})
   for(let s of [-1,1]){let p=mesh(deco,plan,m,s*5.86,2.44,0,9,1.86,1);p.rotation.y=-s*Math.PI/2;p.castShadow=false}
   let fond=a.children.find(o=>o.isMesh&&Math.abs(o.position.z+4.4)<.01&&o.scale.x===12);if(fond){fond.material=new T.MeshStandardMaterial({map:papier(n,melange(t,'#fff3d6',.3),melange(t,'#4a2c1c',.2)+'77',9,2.4),roughness:.95})}
   let q=sols[n]?.();if(q){let p=mesh(a,plan,new T.MeshStandardMaterial({map:q,roughness:n===1||n===5?.5:.8}),0,.009,0,12,9,1);p.rotation.x=-Math.PI/2;p.castShadow=false}}
  for(let s of [-1,1]){B(deco,boisSombre,s*5.8*L0,.11,0,.1,.22,9);for(let k=0;k<7;k++)B(deco,'#8b5633',s*5.8*L0,.75,-3.9+k*1.3,.05,1.4,.09)}
  // Tapis
  let c=a.children.find(o=>o.isMesh&&Math.abs(o.position.z-.52)<.01&&Math.abs(o.position.y-.024)<.002)
  if(c){let blanc=n===0;c.geometry=new T.CylinderGeometry(.5,.5,1,72);let m=c.material=c.material.clone();m.map=blanc?tapis('#ffffff','#d9cdbb','#a99a86'):tapis(t,'#fff0cd',melange(t,'#5b2e1e',.45));if(!blanc)m.color.set('#ffffff');m.needsUpdate=true
   let fr=new T.InstancedMesh(box,mats['#fff0cd']??=new T.MeshStandardMaterial({color:'#fff0cd',roughness:.92}),72),M=new T.Matrix4(),q=new T.Quaternion(),h=new T.Vector3(0,1,0);for(let k=0;k<72;k++){let u=k*Math.PI/36;q.setFromAxisAngle(h,-u);M.compose(new T.Vector3((c.scale.x/2+.05)*Math.cos(u),.018,.52+(c.scale.z/2+.05)*Math.sin(u)),q,new T.Vector3(.16,.015,.05));fr.setMatrixAt(k,M)}fr.receiveShadow=true;a.add(fr)}
  // Paillasson
  let pa=a.children.find(o=>o.isMesh&&Math.abs(o.position.z-4)<.01&&Math.abs(o.scale.z-.91)<.01);if(pa){pa.material=mats['#b98a4e']??=new T.MeshStandardMaterial({color:'#b98a4e',roughness:.95});let p=mesh(a,plan,new T.MeshStandardMaterial({map:paillasson(),roughness:1}),0,.113,4,1.96,.87,1);p.rotation.x=-Math.PI/2;p.castShadow=false}
  // Suspensions
  let suspend=(x,z,k)=>{let l=group(a,x,3.34,z),v=group(l,0,-.36,0);mobilier144.creer(l,'lustre'+k,()=>{let {rond,tore}=mobilier144.F,{EMAIL,METAL,TISSU}=mobilier144.G,{LAITON}=mobilier144.TEINTES;rond(LAITON,METAL,0,.06,0,[[.09,0],[.07,-.03],[.012,-.05]].reverse(),18);rond('#3b2a20',TISSU,0,-.33,0,[[.011,0],[.011,.38]],8);rond(LAITON,METAL,0,-.34,0,[[.05,0],[.055,.04],[.03,.09],[0,.1]],18);rond(k,EMAIL,0,-.52,0,[[.045,.19],[.085,.17],[.13,.12],[.25,.045],[.325,.012],[.335,0],[.322,0],[.245,.03],[.12,.1],[.04,.16]].reverse(),34);tore(LAITON,METAL,0,-.52,0,.33,.009,Math.PI/2,0,0,Math.PI*2,34)})
   let b=mesh(v,ball,ampoule,0,-.12,0,.17,.2,.17);b.castShadow=false;let h=new T.Sprite(new T.SpriteMaterial({map:lueur,color:'#ffb45c',transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,fog:false}));h.scale.set(1.7,1.7,1);h.position.y=-.2;v.add(h);l.traverse(o=>o.castShadow=false);let s=nu(a,mSol,x,.068,z,4.6,4.6);s.rotation.x=-Math.PI/2;info.lampes.push({l,h:h.material,p:al()*6})}
  let k=melange(t,'#7a2f20',.35);suspend(-3.1*L0,.9,k);suspend(3.1*L0,.9,k)
  // Fenêtres du fond : rayons et taches de soleil
  if(![2,4,5].includes(n))for(let s of [-1,1]){for(let j=0;j<3;j++){let r=nu(a,mJour,s*(3.46-.1*j)*L0,1.32,-2.9+j*.12,2,3.1);r.rotation.x=-.88}let o=nu(a,mTache,s*3.3*L0,.072,-1.15,2.7,2.4);o.rotation.x=-Math.PI/2}
  // Guirlande de fanions sous la poutre
  if([6,9].includes(n)){let l=[red,gold,leaf,blue,'#e58497',cream];for(let e=-1;e<2;e++)guirlande110(deco,[(e*3.6-1.8)*L0,3.28,1.13],[(e*3.6+1.8)*L0,3.28,1.13],.26,7,l,.85)}
  // Plantes suspendues, herbes et bougies
  mobilier144.creer(a,'suspendus'+n+(L0>1),()=>{let {place,plante,fil,feuille,boule,fleur}=mobilier144.F,{TISSU,FRUIT}=mobilier144.G,{VERT,VIF,LIN,TERRE}=mobilier144.TEINTES
   for(let s of [-1,1]){if(n>0&&[3,7,10,16].includes(themes[n]?.[s>0?1:0]))continue;let x=s*5.1*L0,z=3.1;place(x,2.34,z,s,1.15,()=>{plante('buisson',0,0,0,1,[TERRE,'#c9a06a','#8f9c86'][n%3]);for(let k=0;k<3;k++){let t=k*2.09;fil(LIN,TISSU,[[.2*Math.sin(t),.27,.2*Math.cos(t)],[.09*Math.sin(t),.6,.09*Math.cos(t)],[0,.86,0]],.008,8,5)}
    for(let k=0;k<9;k++){let t=k*2.4,p=[];for(let j=0;j<5;j++)p.push([(.17+.035*j)*Math.sin(t+j*.12),.32-.13*j*(.7+.1*(k%4)),(.17+.035*j)*Math.cos(t+j*.12)]);fil(VERT,FRUIT,p,.005,10,4);for(let j=1;j<5;j++)for(let q of [-1,1])feuille((k+j)%3?VERT:VIF,...p[j],t+q*1.1,.1,.055,.1,.7,2)}})}
   // Bouquets d’herbes et de fleurs mis à sécher sous la poutre.
   if([1,3,8,9,10].includes(n))for(let e=0;e<7;e++){let x=-1.5+e*.5,k=[['#7f9a58','#a9b06a'],['#8f7fb8','#7f9a58'],['#d9a545','#8f9a50'],['#c9706a','#7f8f50']][(e+n)%4];place(x,3.26,-3.1,e,1,()=>{fil(LIN,TISSU,[[0,.14,0],[.01,.05,0],[0,0,0]],.007,6,5);for(let j=0;j<13;j++){let t=j*2.4,r=.02+.0075*j;fil('#7d8a4e',FRUIT,[[0,0,0],[r*.35*Math.sin(t),-.14,r*.35*Math.cos(t)],[r*1.2*Math.sin(t),-.3-.02*(j%3),r*1.2*Math.cos(t)]],.004,5,4);if(e%2)for(let q=0;q<3;q++)boule(k[q%2],FRUIT,r*(1.2-.15*q)*Math.sin(t),-.34-.02*(j%3)+q*.035,r*(1.2-.15*q)*Math.cos(t),.034,.045,.034);else for(let q=0;q<3;q++)feuille(k[q%2],r*(.6+.2*q)*Math.sin(t),-.2-.05*q,r*(.6+.2*q)*Math.cos(t),t+(q-1),.09,.035,-.7,.5,2)}boule('#a87a48',TISSU,0,-.04,0,.05,.035,.05)})}
  })
  // Horloge et cadres
  {let x=0,z=-4.26,y=2.62;if([5,8,10].includes(n)){mobilier144.creer(a,'horloge',()=>{let {disque,tore,place}=mobilier144.F,{VERNI,UNI,METAL}=mobilier144.G,{NOYER,LAITON,BLANC}=mobilier144.TEINTES,{pave}=details143.outils;place(x,y,z,0,1,()=>{disque(NOYER,VERNI,0,0,.02,.36,.09,44,Math.PI/2);tore(NOYER,VERNI,0,0,.06,.33,.035,0,0,0,Math.PI*2,44);tore(LAITON,METAL,0,0,.07,.295,.008,0,0,0,Math.PI*2,44);disque(BLANC,UNI,0,0,.062,.295,.01,44,Math.PI/2);for(let k=0;k<12;k++){let t=k*Math.PI/6;pave('#3b2a20',UNI,.245*Math.sin(t),.245*Math.cos(t),.07,k%3?.012:.022,k%3?.035:.06,.004,0,0,-t,.001)}})});info.aiguilles=[[.05,.16,720],[.035,.23,60]].map(([w,l,d])=>{let q=group(a,x,y,z+.1);B(q,dark,0,l/2,0,w,l,.02);return [q,d]})}}
  batch(deco);texturize(a)
  if(a.userData.clerk31){let p=a.userData.clerk31;info.clerc=p;p.userData.y110=p.position.y}
 }
 // --- Vie des pièces
 let salle=-1,entre=0
 boucles99.push(dt=>{
  let ici=room>=0&&!hall21&&(room<11||room>=17)&&rooms[room]&&indoor===rooms[room];poussieres.visible=!!ici&&opts.fx!==false&&lumiere110.choisi()>0
  if(!ici){salle=-1;return}
  let a=rooms[room];if(!faits.has(a)){try{habiller(room)}catch(e){console.warn(e);faits.set(a,{lampes:[]})}}
  let v=faits.get(a),h=S.clock%1440/60,n=nuit()
  if(salle!==room){salle=room;entre=tick;if(tick-0>0&&Math.abs(pos.z-2.1)<.4){hero.rotation.y=Math.PI;let x=pos.x+1.05;if(free(x,pos.z+.1))buddy.position.set(x,.0,pos.z+.1);buddy.rotation.y=Math.PI}}
  mSol.opacity=.1+.3*n;ampoule.emissiveIntensity=.8+1.3*n;mJour.opacity=S.sky===2?.03:.2*(1-n);mTache.opacity=S.sky===2?.03:.24*(1-n)
  for(let l of v.lampes){l.l.rotation.z=.035*Math.sin(tick*1.1+l.p);l.l.rotation.x=.025*Math.sin(tick*.8+l.p*2);l.h.opacity=(.28+.5*n)*(1+.05*Math.sin(tick*9+l.p))}
  if(v.aiguilles)for(let [q,d] of v.aiguilles)q.rotation.z=-(S.clock%d)/d*Math.PI*2
  if(poussieres.visible){let p=poussieres.geometry.attributes.position,o=poussieres.userData.y;for(let k=0;k<p.count;k++){p.array[k*3]=o[k*3]+.4*Math.sin(tick*.2+k);p.array[k*3+1]=(o[k*3+1]+tick*.035*(1+k%3*.4))%3.1;p.array[k*3+2]=o[k*3+2]+.4*Math.cos(tick*.17+k*2)}p.needsUpdate=true}
  // Le commerçant te suit des yeux, te salue, puis s'affaire.
  let p=v.clerc;if(p&&p.visible){
   let q=p.userData,t=tick-entre,d=Math.hypot(pos.x-p.position.x,pos.z-p.position.z),salut=t>.5&&t<3.2,occupe=!salut&&Math.sin(tick*.31)>.35&&d>3.4
   turnTo(p,occupe?Math.sin(tick*.31)*.9:clamp(pos.x-p.position.x,-3,3),occupe?.7:3.2,dt*.35);stride(p,dt,0);p.position.y=q.y110+(salut?.05*Math.abs(Math.sin(tick*7)):0)
   for(let {s,arm} of q.limbs){if(salut&&s>0){arm.rotation.z=2+.33*Math.sin(tick*10);arm.rotation.x=-.2}else if(occupe){arm.rotation.x=-1.05+.32*Math.sin(tick*5+s);arm.rotation.z=s*-.12}}
   express35(q.a,tick,salut?1:0)
  }
 })
 const nuit=()=>{let h=S.clock%1440/60;return clamp(Math.max(6.7-h,h-17.6)/1.6,0,1)}
 const jourChaud=new T.Color('#ffe3b4'),nuitChaud=new T.Color('#ffa95e'),cielJour=new T.Color('#f3efff'),cielNuit=new T.Color('#8a78b8')
 const avant=eclairage110;eclairage110=dt=>{avant(dt);if(room>=0&&(room<11||room>=17)&&!hall21){let n=nuit(),g=S.sky===2?.25:0;sun.color.copy(jourChaud).lerp(nuitChaud,n);sun.intensity=2.05-.85*n-g;sky.color.copy(cielJour).lerp(cielNuit,n);sky.intensity=1.62-.5*n-g*.6;scene.background.set('#241a18')}}
 return {facade,porte,habiller,nuit}
})()
