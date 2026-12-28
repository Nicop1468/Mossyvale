// Œufs en volume : coquille peinte par élément, fissures, éclosion animée.
const coquille105=(()=>{
 const H=512,L=1024,tons=[['#e9f6c4','#8cc454','#4b8d38'],['#ffe9c2','#ff9550','#d5452b'],['#dcf6ff','#66c2ea','#2f78b8'],['#f6fdff','#a9def5','#5b9ad2'],['#fff8cf','#ffd84a','#d9901c'],['#f3e3cc','#c39466','#80553a'],['#eadcff','#9b78d0','#523a86'],['#fffbe2','#ffdc83','#eda43a']]
 const rnd=n=>{let g=n*7919+17;return (a=1,b)=>{g=g*48271%2147483647;let v=g/2147483647;return b===undefined?v*a:a+v*(b-a)}}
 // Motif peint, répété autour de l'œuf (plus large près du haut pour compenser la courbure).
 function motif(x,t,u,v,r,c,a){
  x.save();x.translate(u,v);x.rotate(a);x.fillStyle=c;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.lineWidth=r*.2;x.beginPath()
  if(t===0){x.moveTo(0,-r);x.quadraticCurveTo(r,-r*.2,0,r);x.quadraticCurveTo(-r,-r*.2,0,-r);x.fill();x.globalAlpha*=.6;x.strokeStyle='#f4ffd8';x.lineWidth=r*.1;x.beginPath();x.moveTo(0,-r*.7);x.lineTo(0,r*.8);for(let k of [-.3,.1,.5]){x.moveTo(-r*.35,k*r-r*.2);x.lineTo(0,k*r);x.lineTo(r*.35,k*r-r*.2)}x.stroke()}
  if(t===1){x.moveTo(0,-r*1.15);x.bezierCurveTo(r*.2,-r*.5,r*.9,-r*.1,r*.6,r*.6);x.bezierCurveTo(r*.4,r,-r*.4,r,-r*.6,r*.6);x.bezierCurveTo(-r*.8,r*.1,-r*.35,-r*.1,-r*.38,-r*.55);x.quadraticCurveTo(0,-r*.4,0,-r*1.15);x.fill();x.fillStyle='#ffe27a';x.globalAlpha*=.85;x.beginPath();x.moveTo(0,-r*.2);x.quadraticCurveTo(r*.5,r*.4,0,r*.8);x.quadraticCurveTo(-r*.5,r*.4,0,-r*.2);x.fill()}
  if(t===2){x.moveTo(0,-r*1.1);x.quadraticCurveTo(r*.95,r*.2,r*.55,r*.65);x.quadraticCurveTo(0,r*1.15,-r*.55,r*.65);x.quadraticCurveTo(-r*.95,r*.2,0,-r*1.1);x.fill();x.fillStyle='#fff';x.globalAlpha*=.75;x.beginPath();x.ellipse(-r*.22,r*.3,r*.13,r*.26,.3,0,7);x.fill()}
  if(t===3){for(let k=0;k<6;k++){x.rotate(Math.PI/3);x.moveTo(0,0);x.lineTo(0,-r);x.moveTo(-r*.28,-r*.85);x.lineTo(0,-r*.55);x.lineTo(r*.28,-r*.85)}x.stroke()}
  if(t===4){x.moveTo(r*.25,-r*1.1);x.lineTo(-r*.6,r*.15);x.lineTo(-r*.05,r*.15);x.lineTo(-r*.3,r*1.1);x.lineTo(r*.65,-r*.25);x.lineTo(r*.1,-r*.25);x.closePath();x.fill()}
  if(t===5){for(let k=0;k<6;k++)x[k?'lineTo':'moveTo'](r*Math.cos(k*1.047+.2),r*.86*Math.sin(k*1.047+.2));x.closePath();x.fill();x.fillStyle='#fff3dc';x.globalAlpha*=.45;x.beginPath();x.moveTo(r*.98,r*.17);x.lineTo(0,-r*.1);x.lineTo(-r*.42,-r*.8);x.lineTo(r*.6,-r*.72);x.fill()}
  if(t===6){x.arc(0,0,r*.95,.6,5.2);x.arc(r*.42,-r*.12,r*.72,4.75,1.05,true);x.fill();x.beginPath();x.arc(r*.55,-r*.1,r*.14,0,7);x.fill()}
  if(t===7){x.arc(0,0,r*.5,0,7);x.fill();x.lineWidth=r*.18;for(let k=0;k<8;k++){x.moveTo(r*.72*Math.cos(k*.785),r*.72*Math.sin(k*.785));x.lineTo(r*1.08*Math.cos(k*.785),r*1.08*Math.sin(k*.785))}x.stroke()}
  x.restore()
 }
 const bandeaux=new Map()
 function dentelure(){let r=rnd(5),p=[];for(let i=0;i<22;i++)p.push((i%2?1:-1)*r(.028,.075));return a=>{let u=((a/(Math.PI*2))%1+1)%1*22,i=Math.floor(u);return p[i]+(p[(i+1)%22]-p[i])*(u-i)}}
 const dent=dentelure(),COUPE=.53
 function peinture(t,rare,fente){
  let k=t+'-'+rare+'-'+fente;if(bandeaux.has(k))return bandeaux.get(k)
  let c=document.createElement('canvas');c.width=L;c.height=H;let x=c.getContext('2d'),[cl,mo,fo]=tons[t],r=rnd(t+3)
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,cl);g.addColorStop(.42,cl);g.addColorStop(.8,mo);g.addColorStop(1,fo);x.fillStyle=g;x.fillRect(0,0,L,H)
  for(let i=0;i<260;i++){let u=r(L),v=r(H),q=r(12,60),d=x.createRadialGradient(u,v,0,u,v,q);d.addColorStop(0,i%2?'#ffffff33':mo+'26');d.addColorStop(1,'#ffffff00');x.fillStyle=d;x.fillRect(u-q,v-q,q*2,q*2)}
  for(let i=0;i<900;i++){x.fillStyle=i%3?fo:'#fff';x.globalAlpha=r(.1,.3);x.beginPath();x.arc(r(L),r(H),r(.8,2.6),0,7);x.fill()}x.globalAlpha=1
  for(let [v,n,q,d,col,al] of [[H*.3,6,30,0,mo,.9],[H*.52,8,40,.5,fo,.85],[H*.74,7,34,0,'#fffbe8',.75]])for(let i=0;i<n;i++){x.globalAlpha=al;motif(x,t,(i+.5+d*.5)*L/n%L,v+r(-10,10),q*r(.85,1.1),col,r(-.3,.3))}x.globalAlpha=1
  for(let v of [H*.41,H*.63]){x.strokeStyle='#fffbe8';x.globalAlpha=.75;x.lineWidth=5;x.beginPath();for(let i=0;i<=64;i++)x[i?'lineTo':'moveTo'](i*L/64,v+7*Math.sin(i*.785));x.stroke()}x.globalAlpha=1
  if(rare){for(let i=0;i<70;i++){let u=r(L),v=r(H*.1,H*.95),q=r(3,10);x.fillStyle=i%3?'#fff6b0':'#ffffff';x.beginPath();for(let k=0;k<8;k++)x[k?'lineTo':'moveTo'](u+(k%2?q*.28:q)*Math.cos(k*.785),v+(k%2?q*.28:q)*Math.sin(k*.785));x.fill()}}
  // fissures : la ligne de rupture, puis des branches
  if(fente){let y=a=>H*(1-COUPE-dent(a)),bout=[0,.26,.62,1][fente]
   let traits=[],seg=[];for(let d=-1;d<=1;d+=2){seg=[];for(let i=0;i<=22*bout/2;i++){let a=Math.PI*2/22*16+d*i/22*Math.PI*2;seg.push([a/(Math.PI*2)*L,y(a)])}traits.push(seg)}
   for(let i=0;i<fente*5;i++){let a=Math.PI*1.5+r(-1,1)*Math.PI*bout*.9,u=a/(Math.PI*2)*L,v=y(a),b=[[u,v]],dir=r()<.5?-1:1;for(let k=0;k<3+fente;k++){u+=r(-20,20);v+=dir*r(12,26);b.push([u,v])}traits.push(b)}
   for(let dx of [-L,0,L])for(let [w,col] of (fente>2?[[17,'#ffe9a055'],[10,'#3a2014'],[3.5,'#ffd763']]:[[12,'#fff6d888'],[7.5,'#3a2014']])){x.lineWidth=w;x.strokeStyle=col;x.lineJoin='miter';for(let b of traits){x.beginPath();b.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](u+dx,v));x.stroke()}}}
  let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=T.RepeatWrapping;tex.anisotropy=8;bandeaux.set(k,tex);return tex
 }
 // Profil d'œuf : hauteur 1, plus étroit en haut.
 const rayon=v=>{let y=v*2-1;return .385*Math.sqrt(Math.max(0,1-y*y))*(1-.17*y)}
 function forme(v0,v1){// v0/v1 : 'coupe' ou nombre
  let nu=78,nv=26,pos=[],uv=[],id=[]
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){let a=i/nu*Math.PI*2,c=COUPE+dent(a),b=v0==='coupe'?c:v0,h=v1==='coupe'?c:v1,s=j/nv,v=b+(h-b)*(v1===1&&v0===0?s:s),r=rayon(Math.min(1,Math.max(0,.5-.5*Math.cos(v*Math.PI)*1)));v=.5-.5*Math.cos(v*Math.PI);pos.push(r*Math.cos(a),v,-r*Math.sin(a));uv.push(i/nu,v)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let a=j*(nu+1)+i,b=a+nu+1;id.push(a,a+1,b,b,a+1,b+1)}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();return g
 }
 const entier=forme(0,1),bas=forme(0,'coupe'),haut=forme('coupe',1),mats=new Map()
 function matiere(t,rare,f){let k=t+'-'+rare+'-'+f;if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({map:peinture(t,rare,f),roughness:.42,metalness:rare?.12:0,side:T.DoubleSide}));return mats.get(k)}
 const poser=(p,g,m,x=0,y=0,z=0,s=1)=>{let o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.setScalar(s);o.castShadow=o.receiveShadow=true;p.add(o);return o}
 const oeuf=(p,o,s=1,f=0)=>poser(p,entier,matiere(arts74.type({i:o.i}),!!o.rare,f),0,0,0,s)
 function nid(p,s=1){let g=new T.Group();g.scale.setScalar(s);p.add(g);for(let r=0;r<4;r++)for(let n=0;n<17;n++){let a=n*.37+r*.19,q=.43+r*.035,m=C(g,['#a9764a','#c99557','#8a5a38','#ddb06a'][(n*3+r)%4],q*Math.cos(a),.03+r*.075,q*Math.sin(a),.055,.42,.055);m.rotation.set(1.42,-a,.25*Math.sin(n*5+r))}for(let n=0;n<5;n++){let a=n*1.3+.4;O(g,n%2?leaf:'#8cc454',.5*Math.cos(a),.27,.5*Math.sin(a),.2,.05,.11).rotation.y=-a}O(g,'#ecd7a4',0,.05,0,.8,.16,.8);for(let n=0;n<9;n++)O(g,'#fff6e0',.27*Math.cos(n*.7),.13,.27*Math.sin(n*.7),.2,.06,.12).rotation.y=n;batch(g);return g}
 const lumieres=sc=>{let a=new T.DirectionalLight('#fff0d4',2.15),b=new T.DirectionalLight('#a9d0ff',1.2);a.position.set(-2.5,4,4);b.position.set(3,2,-3);sc.add(a,b,new T.HemisphereLight('#fffaf0','#d9b494',1.7))}
 // Images fixes : une seule prise de vue par élément et par état.
 const photos=new Map()
 function photo(o,taille=64,f=0){
  let t=arts74.type({i:o.i}),cache=!!o.rare&&f>0,k=t+'-'+cache+'-'+f
  if(!photos.has(k)){
   let W=280,HH=340,sc=new T.Scene(),e=new T.PerspectiveCamera(22,W/HH,.1,20);lumieres(sc);let m=poser(sc,entier,matiere(t,cache,f));m.rotation.y=.35;m.rotation.z=.05;e.position.set(0,.95,3.25);e.lookAt(0,.49,0)
   let rt=new T.WebGLRenderTarget(W,HH,{samples:4}),px=new Uint8Array(W*HH*4),prev=R.getRenderTarget(),al=R.getClearAlpha(),col=R.getClearColor(new T.Color()),c=document.createElement('canvas');rt.texture.colorSpace=T.SRGBColorSpace
   try{R.setRenderTarget(rt);R.setClearColor(0,0);R.render(sc,e);R.readRenderTargetPixels(rt,0,0,W,HH,px)}finally{R.setRenderTarget(prev);R.setClearColor(col,al);rt.dispose()}
   c.width=W;c.height=HH;let x=c.getContext('2d'),d=x.createImageData(W,HH);for(let y=0;y<HH;y++)d.data.set(px.subarray((HH-1-y)*W*4,(HH-y)*W*4),y*W*4);x.putImageData(d,0,0);photos.set(k,c.toDataURL())
  }
  return '<img class="oeuf105" alt="Œuf '+arts74.noms[t]+'" src="'+photos.get(k)+'" style="width:'+taille+'px;height:'+Math.round(taille*340/280)+'px">'
 }
 // --- Éclosion : une petite scène à part, avec son propre rendu.
 function scene(canvas,o,quand){
  let sc=new T.Scene(),e=new T.PerspectiveCamera(30,1,.1,30),g=new T.WebGLRenderer({canvas,antialias:true,alpha:true}),t=arts74.type({i:o.i}),[cl,mo,fo]=tons[t]
  g.setPixelRatio(Math.min(2,devicePixelRatio));g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;g.outputColorSpace=T.SRGBColorSpace
  lumieres(sc);let sol=sc.children[0];sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-2,right:2,top:2,bottom:-2});sol.shadow.radius=5
  let ombre=new T.Mesh(new T.CircleGeometry(2.4,48),new T.ShadowMaterial({opacity:.22}));ombre.rotation.x=-Math.PI/2;ombre.receiveShadow=true;sc.add(ombre);nid(sc,1.15)
  let oe=new T.Group();oe.position.y=.1;sc.add(oe);let coque=poser(oe,entier,matiere(t,false,0),0,0,0,1.12);coque.receiveShadow=false;coque.rotation.y=.12
  let lueur=new T.PointLight(mo,0,4);lueur.position.set(0,.65,0);sc.add(lueur)
  // rayons et halo derrière l'œuf
  let rc=document.createElement('canvas');rc.width=rc.height=512;let x=rc.getContext('2d');x.translate(256,256);let gr=x.createRadialGradient(0,0,10,0,0,250);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.35,'rgba(255,232,150,.55)');gr.addColorStop(1,'rgba(255,225,140,0)');x.fillStyle=gr;for(let k=0;k<14;k++){x.rotate(Math.PI/7);x.beginPath();x.moveTo(0,0);x.lineTo(-34,-256);x.lineTo(34,-256);x.fill()}
  let rayons=new T.Mesh(new T.PlaneGeometry(4.6,4.6),new T.MeshBasicMaterial({map:new T.CanvasTexture(rc),transparent:true,opacity:0,depthWrite:false}));rayons.position.set(0,.75,-1.1);sc.add(rayons)
  let eclats=[],bebe=null,capot=null,fond=null,etape=0,choc=9,tps=0,naissance=-1,fini=false,vivant=true
  const eclat=(n,force,y=.72)=>{for(let k=0;k<n;k++){let a=Math.random()*7,s=.05+Math.random()*.1,tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([0,s,0,-s*.8,-s*.5,.01,s*.7,-s*.6,0],3));tri.computeVertexNormals();let m=new T.Mesh(tri,new T.MeshStandardMaterial({color:[cl,mo,'#fff8e6'][k%3],side:T.DoubleSide,roughness:.5}));m.castShadow=true;m.position.set(.38*Math.cos(a),y+Math.random()*.15,.38*Math.sin(a));sc.add(m);eclats.push({m,v:new T.Vector3(Math.cos(a)*force*(.4+Math.random()),force*(.9+Math.random()*.9),Math.sin(a)*force*(.4+Math.random())),r:new T.Vector3(Math.random()*9-4,Math.random()*9-4,Math.random()*9-4)})}}
  const etincelles=[];const brille=n=>{for(let k=0;k<n;k++){let a=Math.random()*7,m=new T.Mesh(gem90,new T.MeshBasicMaterial({color:['#fff3b0','#ffffff',mo,'#ffd34a'][k%4],transparent:true}));m.scale.setScalar(.03+Math.random()*.07);m.position.set(.2*Math.cos(a),.8,.2*Math.sin(a));sc.add(m);etincelles.push({m,v:new T.Vector3(Math.cos(a)*(.6+Math.random()*1.5),1+Math.random()*2.3,Math.sin(a)*(.4+Math.random())),t:0,d:1+Math.random()*.9})}}
  function taper(){
   if(etape>2)return etape
   etape++;choc=0;let base=[0,210,170,120][etape];note(base,.09,.09,base*.6);setTimeout(()=>note(1500+etape*300,.05,.04,600),25)
   if(etape<3){coque.material=matiere(t,false,etape);eclat(5+etape*5,1.1)}
   else{coque.material=matiere(t,false,3);setTimeout(()=>{if(vivant)eclore()},opts.fx===false?60:620)}
   return etape
  }
  function eclore(){
   naissance=tps;coque.visible=false;fond=poser(oe,bas,matiere(t,!!o.rare,3),0,0,0,1.12);capot=poser(oe,haut,matiere(t,!!o.rare,3),0,0,0,1.12);fond.receiveShadow=capot.receiveShadow=false;fond.rotation.y=capot.rotation.y=.12
   eclat(26,1.9);brille(o.rare?90:46);bebe=pet(sc,o.i,!!o.rare);bebe.position.y=.12;bebe.scale.setScalar(.01);bebe.rotation.y=-.1
   note(392,.14,.06);[523,659,784,1047].forEach((h,k)=>setTimeout(()=>note(h,.18,.055),110+k*95))
  }
  function dessiner(){
   if(!vivant)return
   if(!canvas.isConnected||$('veil').hidden)return fermer()
   requestAnimationFrame(dessiner)
   let now=performance.now(),dt=Math.min(.05,(now-(dessiner.p||now))/1000);dessiner.p=now;tps+=dt;choc+=dt
   let w=canvas.clientWidth,h=canvas.clientHeight;if(w&&(canvas.width!==Math.round(w*g.getPixelRatio()))){g.setSize(w,h,false);e.aspect=w/h;e.updateProjectionMatrix()}
   let n=naissance<0?0:tps-naissance,secousse=Math.exp(-choc*5)*Math.sin(choc*42)*(.1+.05*etape)
   if(naissance<0){let vie=Math.pow(Math.max(0,Math.sin(tps*2.1)),12)*.07*(1+etape)*Math.sin(tps*32);if(etape===3)vie=.06*Math.sin(tps*55);oe.rotation.z=secousse+vie;oe.rotation.x=vie*.5;oe.position.y=.1+Math.abs(vie)*.4;let sq=Math.exp(-choc*7)*.06;coque.scale.set(1.12*(1+sq),1.12*(1-sq),1.12*(1+sq));lueur.intensity=etape*1.6+(etape===3?6*choc:0);rayons.material.opacity=etape===3?Math.min(1,choc*1.5):etape*.12}
   else{
    oe.rotation.set(0,0,0);oe.position.y=.1
    if(capot){let u=Math.min(1.32,n*1.35),y=1.75*u-1.55*u*u;capot.position.set(1.02*u,Math.max(-.42,y),-.25*u);capot.rotation.set(-u*.5,.12,-u*2.05)}
    let s=n<.12?0:Math.min(1,(n-.12)/.42),ressort=s<1?1.18*Math.sin(s*Math.PI*.62)/Math.sin(Math.PI*.62)*s**.4:1+.1*Math.exp(-(n-.54)*5)*Math.cos((n-.54)*17)
    if(bebe){let saut=n>1.35&&n<2.05?Math.sin((n-1.35)/.7*Math.PI)*.42:0,sorti=Math.min(1,Math.max(0,(n-1.35)/.7));bebe.scale.setScalar(Math.max(.01,ressort*(.78+.2*sorti)));bebe.scale.y*=1+.05*Math.sin(tps*7)*(n>2.1?.5:1);bebe.position.set(0,.4+saut-.32*sorti,.52*sorti);bebe.rotation.y=.25*Math.sin(tps*1.3);express35(bebe,tps,n>.6&&n<2.6?1:0)}
    if(fond&&n>1.3){let u=Math.min(1,(n-1.3)/.6);fond.position.set(-.12*u,-.04*u,-.2*u);fond.rotation.z=.16*u}
    rayons.material.opacity=Math.max(.42,1-n*.35);rayons.rotation.z=tps*.22;lueur.intensity=Math.max(1.2,14-n*12)
    if(n>1.0&&!fini){fini=true;quand?.()}
   }
   for(let q of eclats){q.v.y-=6.2*dt;q.m.position.addScaledVector(q.v,dt);if(q.m.position.y<.02){q.m.position.y=.02;q.v.set(q.v.x*.4,Math.abs(q.v.y)*.25,q.v.z*.4);q.r.multiplyScalar(.35)}q.m.rotation.x+=q.r.x*dt;q.m.rotation.y+=q.r.y*dt;q.m.rotation.z+=q.r.z*dt}
   for(let q of etincelles){q.t+=dt;q.v.y-=1.7*dt;q.m.position.addScaledVector(q.v,dt);q.m.rotation.y+=dt*5;q.m.material.opacity=Math.max(0,1-q.t/q.d);q.m.visible=q.t<q.d}
   let zoom=naissance<0?0:Math.min(1,n/1.6);e.position.set(.25*Math.sin(tps*.4),1.45+.1*zoom,4.5-.3*zoom);e.lookAt(0,.64+.02*zoom,0);g.render(sc,e)
  }
  function fermer(){if(!vivant)return;vivant=false;g.dispose();g.forceContextLoss()}
  g.setSize(canvas.clientWidth||600,canvas.clientHeight||320,false);e.aspect=(canvas.clientWidth||600)/(canvas.clientHeight||320);e.updateProjectionMatrix();dessiner()
  return {taper,fermer,get etape(){return etape}}
 }
 return {oeuf,nid,photo,scene}
})()
