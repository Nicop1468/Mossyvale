// La carte en relief : la vallée est photographiée en vue d'architecte, puis sert à la minimap et à la grande carte.
const carte110=(()=>{
 const T=THREE,COTE=112,N=4,PX=704,PENTE=56*Math.PI/180,pas=COTE/N
 let grande=null,petite=null,tuile=0,saison=-1,rt=null,attente=1.2,essai=null,prochaine=null
 const cam=new T.OrthographicCamera(-pas/2,pas/2,pas/2*Math.sin(PENTE),-pas/2*Math.sin(PENTE),1,190),tampon=new Uint16Array(PX*PX*4),table=new Uint8ClampedArray(65536)
 for(let i=0;i<31744;i++)table[i]=THREE.DataUtils.fromHalfFloat(i)*255
 function cliche(i,j){
  let cx=-COTE/2+(i+.5)*pas,cz=-COTE/2+(j+.5)*pas,caches=[],cache=o=>{if(o&&o.visible){o.visible=false;caches.push(o)}}
  for(let o of scene.children)if(o!==world&&!o.isLight&&o!==sun.target)cache(o)
  for(let o of [actors,nature110.pre,rain,nid96,motes,smoke,typeof puddles!=='undefined'&&puddles,typeof splash!=='undefined'&&splash])cache(o)
  let eteints=(vus95||[]).filter(v=>!v.on);for(let v of eteints)v.o.layers.enable(0)
  let c0=S.clock,s0=S.sky,d0=haze.density,f0=scene.fog,b0=scene.background,r0=reflectionOn.value,cible=R.getRenderTarget(),auto=R.shadowMap.autoUpdate,w0=world.visible
  try{
   S.clock=Math.floor(c0/1440)*1440+625;S.sky=0;eclairage110(0)
   haze.density=0;scene.fog=haze;world.visible=true;reflectionOn.value=0;scene.background=new T.Color('#5fb7c4');waterMat.uniforms.brightness.value=onde148.U.meteo.value=1;onde148.heure(onde148.U,625)
   sun.position.set(cx-12,24,cz+8);sun.target.position.set(cx,0,cz);sun.target.updateMatrixWorld()
   cam.position.set(cx,90*Math.sin(PENTE),cz+90*Math.cos(PENTE));cam.lookAt(cx,0,cz);cam.updateMatrixWorld()
   if(!rt){rt=new T.WebGLRenderTarget(PX,PX,{samples:4,type:T.HalfFloatType});rt.isXRRenderTarget=true;rt.texture.colorSpace=T.SRGBColorSpace}
   R.shadowMap.autoUpdate=true;R.setRenderTarget(rt);R.render(scene,cam);// Lecture différée : la carte graphique répond quand elle a fini, sans bloquer le jeu.
   let g=R.getContext(),fb=R.properties.get(rt).__webglFramebuffer;R.state.bindFramebuffer(g.FRAMEBUFFER,fb);let b=g.createBuffer();g.bindBuffer(g.PIXEL_PACK_BUFFER,b);g.bufferData(g.PIXEL_PACK_BUFFER,PX*PX*8,g.STREAM_READ);g.readPixels(0,0,PX,PX,g.RGBA,g.HALF_FLOAT,0);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);enVol={b,f:g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0),i,j,n:0};g.flush()
  }finally{
   S.clock=c0;S.sky=s0;haze.density=d0;scene.fog=f0;scene.background=b0;reflectionOn.value=r0;world.visible=w0;R.setRenderTarget(cible);R.shadowMap.autoUpdate=auto
   for(let o of caches)o.visible=true;for(let v of eteints)v.o.layers.disable(0);eclairage110(0)
  }
 }
 let enVol=null
 function recevoir(){
  let g=R.getContext(),v=enVol,e=g.clientWaitSync(v.f,0,0);if(e===g.TIMEOUT_EXPIRED&&v.n++<240)return false
  enVol=null;g.deleteSync(v.f);g.bindBuffer(g.PIXEL_PACK_BUFFER,v.b);g.getBufferSubData(g.PIXEL_PACK_BUFFER,0,tampon);g.bindBuffer(g.PIXEL_PACK_BUFFER,null);g.deleteBuffer(v.b);if(!prochaine)return false
  let img=new ImageData(PX,PX),L=PX*4,d=img.data;for(let y=0;y<PX;y++)for(let x=0,p=(PX-1-y)*L,q=y*L;x<L;x+=4){d[q+x]=table[tampon[p+x]];d[q+x+1]=table[tampon[p+x+1]];d[q+x+2]=table[tampon[p+x+2]];d[q+x+3]=255}
  prochaine.getContext('2d').putImageData(img,v.i*PX,v.j*PX);if(++tuile===N*N)finir();return true
 }
 function finir(){
  let g=document.createElement('canvas');g.width=g.height=N*PX;let x=g.getContext('2d');x.filter='saturate(1.1) contrast(1.04)';x.drawImage(prochaine,0,0);x.filter='none'
  // Les bords se perdent dans une brume claire.
  let P=N*PX,b=P*.035;for(let k=0;k<4;k++){x.save();x.translate(P/2,P/2);x.rotate(k*Math.PI/2);let d=x.createLinearGradient(0,-P/2,0,-P/2+b);d.addColorStop(0,'#e4f4ee');d.addColorStop(1,'#e4f4ee00');x.fillStyle=d;x.fillRect(-P/2,-P/2,P,b);x.restore()}
  let q=document.createElement('canvas');q.width=q.height=1408;let y=q.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(g,0,0,1408,1408)
  grande=g;petite=q;prochaine=null;rt?.dispose();rt=null
 }
 boucles99.push(dt=>{
  if(!S.name||intro||room>=0||battle||flight18||run17||rowing48||!lumiere110.etat.pret)return
  if(saison!==season()){saison=season();tuile=0;attente=1.2;prochaine=null}
  if(enVol){recevoir();return}
  if(tuile>=N*N||(attente-=dt)>0)return
  if(!prochaine){prochaine=document.createElement('canvas');prochaine.width=prochaine.height=N*PX;prochaine.getContext('2d',{willReadFrequently:false})}
  attente=.1;try{cliche(tuile%N,Math.floor(tuile/N))}catch(e){console.warn(e);tuile=99;prochaine=null;return}
 })
 const dessinee=landscape30;landscape30=()=>grande||dessinee()

 // --- Minimap
 const T2=Math.PI*2,rond=(c,x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,T2);c.fillStyle=f;c.fill()}
 let cadran=null,reflet=null
 function anneau(){
  let c=document.createElement('canvas'),R0=720;c.width=c.height=R0;let g=c.getContext('2d');g.scale(2,2);g.translate(180,180)
  let bague=(r,l,a,b,m)=>{let d=g.createLinearGradient(-r*.7,-r,r*.7,r);d.addColorStop(0,a);d.addColorStop(.5,m);d.addColorStop(1,b);g.beginPath();g.arc(0,0,r-l/2,0,T2);g.lineWidth=l;g.strokeStyle=d;g.stroke()}
  g.save();g.shadowColor='#0d1f1b99';g.shadowBlur=11;g.shadowOffsetY=6;bague(172,20,'#8a5a34','#4a2b18','#6e4226');g.restore()
  bague(173,3.2,'#ffe7a6','#8a5a1e','#dca445');bague(170,14,'#a9713f','#563219','#7f4d29')
  // Veines du bois
  g.save();for(let n=0;n<150;n++){let a=n*2.399,r=157.5+(n*7.3%11);g.beginPath();g.arc(0,0,r,a,a+.16+(n%5)*.05);g.lineWidth=.8;g.strokeStyle=n%2?'#3b200f55':'#e0a56a44';g.stroke()}g.restore()
  bague(157,4.5,'#fff0b8','#9a6420','#e3ae4c');bague(153,3,'#5b3414','#ffdf95','#8d5a26')
  for(let n=0;n<48;n++){let a=n*T2/48,l=n%12===0?0:n%4===0?7:4;if(!l)continue;g.save();g.rotate(a);g.fillStyle=n%4?'#ffdf9a88':'#ffe9b4';g.fillRect(-.8,-168,1.6,l);g.restore()}
  for(let [n,t] of [[0,'N'],[1,'E'],[2,'S'],[3,'O']]){let x=162*Math.sin(n*Math.PI/2),y=-162*Math.cos(n*Math.PI/2),r=n?12:16.5;g.save();g.shadowColor='#0009';g.shadowBlur=5;g.shadowOffsetY=2;rond(g,x,y,r,'#8a5a1e');g.restore();let d=g.createRadialGradient(x-r*.35,y-r*.45,1,x,y,r);d.addColorStop(0,'#fff6d2');d.addColorStop(.6,'#f0c367');d.addColorStop(1,'#a9701f');rond(g,x,y,r-1,d);rond(g,x,y,r-3.4,n?'#7c4a26':'#b8402f');g.fillStyle='#fff6dc';g.font='800 '+(n?12:17)+'px Georgia';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+.8)}
  let v=document.createElement('canvas');v.width=v.height=R0;let h=v.getContext('2d');h.scale(2,2);h.translate(180,180);h.beginPath();h.arc(0,0,152,0,T2);h.clip()
  let o=h.createRadialGradient(0,8,108,0,0,154);o.addColorStop(0,'#0b201c00');o.addColorStop(.75,'#0b201c22');o.addColorStop(1,'#0b201caa');h.fillStyle=o;h.fillRect(-180,-180,360,360)
  let e=h.createLinearGradient(-60,-150,-10,-40);e.addColorStop(0,'#ffffff66');e.addColorStop(1,'#ffffff00');h.beginPath();h.ellipse(-34,-92,104,54,-.32,0,T2);h.fillStyle=e;h.fill()
  cadran=c;reflet=v
 }
 // Épingle : ombre au sol, pointe, tête bombée.
 function epingle(c,x,y,r,col,dessin,h=1.75){
  let ty=y-r*h;c.save()
  c.fillStyle='#0a1c1855';c.beginPath();c.ellipse(x+r*.35,y+1,r*.62,r*.26,0,0,T2);c.fill()
  c.beginPath();c.moveTo(x,y+1);c.quadraticCurveTo(x-r*.35,ty+r*1.05,x-r*.86,ty+r*.52);c.arc(x,ty,r,Math.PI*.84,Math.PI*2.16);c.quadraticCurveTo(x+r*.35,ty+r*1.05,x,y+1);c.closePath()
  let d=c.createLinearGradient(x-r,ty-r,x+r,ty+r);d.addColorStop(0,'#fffdf2');d.addColorStop(1,'#e2c893');c.fillStyle=d;c.fill();c.lineWidth=1.1;c.strokeStyle='#5b3414aa';c.stroke()
  rond(c,x,ty,r*.8,col);let s=c.createRadialGradient(x-r*.3,ty-r*.4,0,x,ty,r*.85);s.addColorStop(0,'#ffffff77');s.addColorStop(.55,'#ffffff00');s.addColorStop(1,'#00000038');rond(c,x,ty,r*.8,s)
  c.translate(x,ty);c.scale(r/14,r/14);c.fillStyle='#fff';c.strokeStyle='#fff';dessin(c);c.restore()
 }
 const poly=(c,...p)=>{c.beginPath();for(let k=0;k<p.length;k+=2)c[k?'lineTo':'moveTo'](p[k],p[k+1]);c.closePath();c.fill()}
 const etoile=(c,a,b)=>{c.beginPath();for(let n=0;n<10;n++){let t=n*Math.PI/5-Math.PI/2,r=n%2?a:b;c[n?'lineTo':'moveTo'](r*Math.cos(t),r*Math.sin(t))}c.closePath()}
 const signes={
  maison(c){poly(c,-8,0,0,-7.5,8,0);c.fillRect(-5.2,-.5,10.4,7);c.fillStyle='#d9694a';c.fillRect(-1.6,2,3.2,4.5)},
  soin(c){c.fillRect(-2.5,-7,5,14);c.fillRect(-7,-2.5,14,5)},
  sac(c){c.beginPath();c.roundRect(-6,-3,12,10,2.5);c.fill();c.lineWidth=1.8;c.beginPath();c.arc(0,-3,3.4,Math.PI,0);c.stroke()},
  etoile(c){etoile(c,3.4,7.8);c.fill()},
  tour(c){c.fillRect(-3.4,-2,6.8,9);poly(c,-6,-2,0,-8.5,6,-2);c.fillStyle='#3d4f94';c.fillRect(-1.3,2.5,2.6,4.5)},
  cle(c){poly(c,0,-7,6,0,0,7,-6,0)}
 }
 function reperes(c,k){
  let ici=(x,z)=>[(x-pos.x)*k,(z-pos.z)*k],l=[],loin=Math.hypot
  for(let [i,f,s] of [[0,'#d9694a','maison'],[1,'#1f9a86','soin'],[2,'#d9912b','sac'],[6,'#8a5bb5','etoile']]){let [x,y]=ici(coords[i][0],coords[i][1]+1.6);if(loin(x,y)<148)l.push([y,()=>epingle(c,x,y,13.5,f,signes[s])])}
  for(let q of shrines){let [x,y]=ici(q.x,q.z);if(loin(x,y)<148)l.push([y,()=>epingle(c,x,y,12,'#7a4ab0',signes.cle)])}
  {let [x,y]=ici(...tour106.entree.at48);if(loin(x,y)<148)l.push([y,()=>epingle(c,x,y,13.5,'#3d4f94',signes.tour)])}
  let noms=['lise','noe','mina','iris','leo'],habits=[red,blue,'#a579db',leaf,gold]
  for(let w of walkers){if(!w.npc||!w.obj.visible)continue;let [x,y]=ici(w.obj.position.x,w.obj.position.z),q=allures91[noms[w.i]];if(!q||loin(x,y)>144)continue
   l.push([y,()=>{let h=habits[w.i];if(typeof h!=='string')h='#'+(h?.color?.getHexString?.()||'d9694a')
    epingle(c,x,y,12.5,h,c=>{rond(c,0,-1,8,q.cheveux);rond(c,0,1.6,6.4,q.peau);rond(c,-2.4,1.6,1.2,'#3a2529');rond(c,2.4,1.6,1.2,'#3a2529')},1.55)
    let etat=S.quests[w.i],pret=etat===1&&count27(jobs[w.i][1])>=jobs[w.i][2];if(!etat||pret){let u=x+10,v=y-31+Math.sin(tick*4+w.i)*1.5;rond(c,u,v,8,'#fff');rond(c,u,v,6.4,pret?'#2fa35c':'#f0a020');c.fillStyle='#fff';c.font='900 12px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(pret?'✓':'!',u,v+.8)}}])}
  l.sort((a,b)=>a[0]-b[0]);for(let [,f] of l)f()
 }
 function but(c,k){
  if(!objet91)return;let x=(objet91.x-pos.x)*k,y=(objet91.z-pos.z)*k,d=Math.hypot(x,y),loin=d>126;if(loin){x*=126/d;y*=126/d}
  let p=(tick*.8)%1;c.save();c.translate(x,y)
  if(!loin){c.beginPath();c.ellipse(0,0,8+22*p,(8+22*p)*.6,0,0,T2);c.strokeStyle='rgba(255,214,92,'+(1-p)+')';c.lineWidth=3.5;c.stroke();c.translate(0,-15-4*Math.abs(Math.sin(tick*3)))}
  else{c.save();c.rotate(Math.atan2(y,x));let q=2*Math.sin(tick*5);c.fillStyle='#fff';poly(c,15+q,-10,29+q,0,15+q,10);c.fillStyle='#d8492f';poly(c,17+q,-6.5,26+q,0,17+q,6.5);c.restore()}
  c.shadowColor='#0008';c.shadowBlur=5;c.shadowOffsetY=3;etoile(c,7,15.5);c.lineJoin='round';c.strokeStyle='#fff';c.lineWidth=6;c.stroke();c.shadowColor='transparent';let g=c.createLinearGradient(0,-14,0,14);g.addColorStop(0,'#fff2a0');g.addColorStop(.5,'#ffc62e');g.addColorStop(1,'#e88a12');c.fillStyle=g;c.fill();c.strokeStyle='#9c5312';c.lineWidth=1.6;c.stroke();c.restore()
 }
 function fleche(c){
  let a=first?yaw:Math.atan2(Math.sin(hero.rotation.y),-Math.cos(hero.rotation.y));c.save();c.rotate(a)
  let g=c.createRadialGradient(0,0,8,0,0,78);g.addColorStop(0,'#fffbe0aa');g.addColorStop(1,'#fffbe000');c.beginPath();c.moveTo(0,0);c.arc(0,0,78,-Math.PI/2-.56,-Math.PI/2+.56);c.closePath();c.fillStyle=g;c.fill()
  c.save();c.shadowColor='#0009';c.shadowBlur=6;c.beginPath();c.moveTo(0,-21);c.lineTo(15,15);c.lineTo(0,8);c.lineTo(-15,15);c.closePath();c.lineJoin='round';c.strokeStyle='#fffdf0';c.lineWidth=6.5;c.stroke();c.restore()
  c.fillStyle='#ff7657';poly(c,0,-21,-15,15,0,8);c.fillStyle='#c93a26';poly(c,0,-21,15,15,0,8);c.restore()
 }
 const nuages=[[0,40,30,1],[190,-80,24,.8],[-150,120,27,.9]]
 function ciel(c){
  let w=460;for(let [x,y,r,v] of nuages){let u=((x+tick*3.1*v-pos.x*5)%w+w)%w-w/2,q=((y-pos.z*5)%w+w)%w-w/2,d=Math.hypot(u,q),a=clamp((d-56)/40,0,1)*.62;if(a<=0||d>210)continue
   c.save();c.globalAlpha=a*.4;c.fillStyle='#16403a';c.beginPath();c.ellipse(u+9,q+26,r*1.35,r*.5,0,0,T2);c.fill();c.globalAlpha=a;c.fillStyle='#fffdf6';c.beginPath();for(let [e,f,s] of [[-1,.12,.58],[0,-.12,.82],[.95,.1,.62],[.35,.2,.6]]){c.moveTo(u+e*r+s*r,q+f*r);c.ellipse(u+e*r,q+f*r,s*r,s*r*.66,0,0,T2)}c.fill();c.restore()}
 }
 mini30=c=>{
  if(!cadran)anneau()
  const L=c.canvas.width,m=cloud25.walk?.meet,k=flight18?3.7:7.6,h=S.clock%1440/60
  c.setTransform(L/360,0,0,L/360,L/2,L/2);c.clearRect(-180,-180,360,360);c.save();c.beginPath();c.arc(0,0,153,0,T2);c.clip()
  c.fillStyle='#e4f4ee';c.fillRect(-160,-160,320,320);c.lineCap='round';c.imageSmoothingQuality='high'
  if(petite){let e=petite.width/COTE;c.save();c.scale(k/e,k/e);c.drawImage(petite,-(pos.x+COTE/2)*e,-(pos.z+COTE/2)*e);c.restore()}else c.drawImage(ground,(-32-pos.x)*k,(-32-pos.z)*k,64*k,64*k)
  let nuit=clamp(Math.max(6.4-h,h-18.2)/1.6,0,1)
  if(nuit>0){c.globalCompositeOperation='multiply';c.fillStyle='rgba(66,84,158,'+.72*nuit+')';c.fillRect(-160,-160,320,320);c.globalCompositeOperation='lighter';for(let [x,z] of coords.slice(0,11)){let u=(x-pos.x)*k,v=(z-pos.z)*k+6;if(Math.hypot(u,v)>175)continue;let g=c.createRadialGradient(u,v,0,u,v,19);g.addColorStop(0,'rgba(255,186,84,'+.75*nuit+')');g.addColorStop(1,'rgba(255,150,50,0)');rond(c,u,v,19,g)}c.globalCompositeOperation='source-over'}
  else if(S.sky===2){c.fillStyle='#41607a44';c.fillRect(-160,-160,320,320)}
  if(target?.route?.length){c.beginPath();c.moveTo(0,0);for(let [x,z] of target.route.slice().reverse())c.lineTo((x-pos.x)*k,(z-pos.z)*k);c.lineJoin='round';c.strokeStyle='#17443acc';c.lineWidth=8;c.stroke();c.strokeStyle='#fff3b8';c.lineWidth=4;c.setLineDash([7,9]);c.lineDashOffset=-tick*22;c.stroke();c.setLineDash([])}
  if(flight18){for(let [x,z] of winds18)epingle(c,(x-pos.x)*k,(z-pos.z)*k,9,'#138ebc',c=>poly(c,-5,2,0,-6,5,2));for(let [i,[x,z]] of isles18.entries()){let u=(x-pos.x)*k,v=(z-pos.z)*k,d=Math.hypot(u,v);if(d>128){u*=128/d;v*=128/d}epingle(c,u,v,13,S.cool['isle18'+i]?'#4c9a4a':'#d98a2b',c=>{c.font='900 15px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(S.cool['isle18'+i]?'★':'?',0,1)})}}
  else{points96(c,k);reperes(c,k)}
  ciel(c)
  let used=[[0,0]]
  for(let [id,p] of m?.peers||[]){
   let x=(p.to.x-pos.x)*k,y=(p.to.z-pos.z)*k,a=Math.atan2(y,x),d=Math.hypot(x,y),u,v
   for(let j=0;j<52;j++){let t=a+(j%2?1:-1)*Math.ceil(j/2)*.34,r=clamp(d,45,122);u=r*Math.cos(t);v=r*Math.sin(t);if(used.every(([l,h])=>dist(l,h,u,v)>39))break}
   used.push([u,v]);let col=m.color(id)
   if(d>132){c.save();c.translate(u,v);c.rotate(a);c.fillStyle=col;poly(c,17,-9,30,0,17,9);c.restore()}else{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=3;c.stroke();rond(c,x,y,5,col)}
   rond(c,u,v+2,19,'#0004');rond(c,u,v,19,'#fffdeb');rond(c,u,v,16,col);c.font='900 20px system-ui';c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText(Array.from(p.name)[0].toUpperCase(),u,v+1,27)
   rond(c,u+13,v+12,7,'#fff');rond(c,u+13,v+12,5,m.status(p)?'#ef9d33':'#26b978')
  }
  if(!flight18)but(c,k);fleche(c);c.restore();c.drawImage(reflet,-180,-180,360,360);c.drawImage(cadran,-180,-180,360,360)
  // Le soleil ou la lune fait le tour du cadran en une journée, midi en haut, sans masquer le Nord.
  {let jour=h>=6&&h<19,u=h/24*T2-Math.PI,a=(Math.abs(u)<.21?(u<0?-.21:.21):u)-Math.PI/2,x=163*Math.cos(a),y=163*Math.sin(a);c.save();c.shadowColor='#0009';c.shadowBlur=5;rond(c,x,y,9.5,'#5b3414');c.shadowColor='transparent';let g=c.createRadialGradient(x-3,y-3,0,x,y,9);g.addColorStop(0,jour?'#fff9d0':'#f4f7ff');g.addColorStop(1,jour?'#ffb52e':'#8fa4d8');rond(c,x,y,8,g);if(!jour)rond(c,x+3,y-2,5.6,'#33457e');c.restore()}
 }
 let cv=$('radar18');cv.width=cv.height=504;cv.style.width='clamp(136px,24.5vh,236px)';cv.style.filter='none'
 return {get pret(){return !!grande},get grande(){return grande},get petite(){return petite},cliche}
})()
