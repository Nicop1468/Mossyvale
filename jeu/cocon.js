// Cocons de soie : l’objet en volume, et toute la capture (lancer, fermeture, suspense, réussite, évasion).
// Rien ici ne décide du résultat : monde.js le tire au sort avant, avec les mêmes chances.
const cocon135=(()=>{
 const V3=(x,y,z)=>new T.Vector3(x,y,z),adouci=k=>k*k*(3-2*k),part=(t,a,b)=>clamp((t-a)/(b-a),0,1),mix=(a,b,k)=>a+(b-a)*k
 const ressort=(k,f=2.4)=>k<=0?0:k>=1?1:1-Math.exp(-6.5*k)*Math.cos(k*f*Math.PI*2)
 const doux=()=>opts.fx===false||matchMedia('(prefers-reduced-motion: reduce)').matches

 // --- L’objet. Un œuf de soie enroulée, coupé juste au-dessus de sa ceinture brodée.
 const COUPE=.47,TOURS=8,Y=v=>-.6+1.26*v
 const rayon=v=>.5*Math.sqrt(Math.max(0,1-(2*v-1)**2))*(1-.15*(2*v-1))
 function coque(v0,v1){
  const nu=72,nv=44,pos=[],uv=[],id=[]
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   let u=i/nu,k=j/nv,v=v0===0?v1*(1-Math.cos(k*Math.PI/2)):v0+(1-v0)*Math.sin(k*Math.PI/2),a=u*Math.PI*2
   let fil=Math.sqrt(Math.abs(Math.sin(Math.PI*(v*TOURS-u))))*.024*Math.min(1,rayon(v)*5),r=Math.max(0,rayon(v)+(rayon(v)>.02?fil:0))
   pos.push(r*Math.sin(a),Y(v),r*Math.cos(a));uv.push(u,v)
  }
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let a=j*(nu+1)+i,b=a+nu+1;id.push(a,a+1,b,b,a+1,b+1)}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals()
  // La couture du tour : mêmes normales au début et à la fin.
  let n=g.attributes.normal;for(let j=0;j<=nv;j++){let a=j*(nu+1),b=a+nu,q=V3(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,q.x,q.y,q.z);n.setXYZ(b,q.x,q.y,q.z)}
  return g
 }
 function toile(L,H,f){let c=document.createElement('canvas');c.width=L;c.height=H;f(c.getContext('2d'));let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=8;return t}
 let graine=71;const h=()=>((graine=graine*16807%2147483647)/2147483647)
 const soie=toile(1024,512,x=>{
  let g=x.createLinearGradient(0,0,0,512);[['0','#fff0bd'],['.3','#ffd878'],['.62','#f9b445'],['1','#d9812a']].forEach(([k,c])=>g.addColorStop(+k,c));x.fillStyle=g;x.fillRect(0,0,1024,512)
  // Fils enroulés : chaque fil rejoint le suivant après un tour, donc aucune couture.
  const p=512/TOURS
  for(let [n,sens,forces] of [[26,1,.5],[9,-2,.26]])for(let s=0;s<n;s++){
   let y0=h()*p,w=.8+h()*2.2,amp=h()*3,ph=h()*6.28;x.strokeStyle=['#fffbe6','#fff0b8','#c56f1f','#fffdf2','#e8963a'][s%5];x.globalAlpha=forces*(.35+h()*.65);x.lineWidth=w
   for(let k=-3;k<TOURS+3;k++){x.beginPath();for(let i=0;i<=32;i++){let u=i/32;x[i?'lineTo':'moveTo'](u*1024,y0+k*p-sens*u*p+amp*Math.sin(u*Math.PI*4+ph))}x.stroke()}
  }
  // Creux entre deux tours.
  x.globalAlpha=.3;x.strokeStyle='#a95a1c';x.lineWidth=5;for(let k=-2;k<TOURS+2;k++){x.beginPath();x.moveTo(0,512-k*p);x.lineTo(1024,512-(k+1)*p);x.stroke()}x.globalAlpha=1
 })
 const galon=toile(1024,64,x=>{
  x.fillStyle='#fff6dc';x.fillRect(0,0,1024,64);x.fillStyle='#f0d9a4';for(let i=0;i<256;i++)x.fillRect(i*4,0,1,64)
  for(let i=0;i<16;i++){let u=i*64+32;x.fillStyle=i%2?'#e2682f':'#3f8f5b';x.beginPath();x.moveTo(u,13);x.lineTo(u+17,32);x.lineTo(u,51);x.lineTo(u-17,32);x.fill();x.fillStyle='#fff6dc';x.beginPath();x.arc(u,32,4.5,0,7);x.fill();x.fillStyle='#c98a2c';x.beginPath();x.arc(u+32,32,3.6,0,7);x.fill()}
  x.fillStyle='#d99a35';for(let i=0;i<64;i++)for(let y of [5,56])x.fillRect(i*16+3,y,9,3)
 })
 const lisse=m=>{m.defines={...m.defines,LISSE110:''};return m}
 const mSoie=lisse(new T.MeshPhysicalMaterial({map:soie,bumpMap:soie,bumpScale:1.4,roughness:.46,sheen:.7,sheenColor:new T.Color('#fff0c2'),sheenRoughness:.38,side:T.DoubleSide,emissive:'#ff9a2e',emissiveIntensity:0}))
 const mGalon=lisse(new T.MeshStandardMaterial({map:galon,roughness:.8})),mOr=lisse(new T.MeshStandardMaterial({color:'#ffc247',roughness:.3,metalness:.35}))
 const mFeuille=lisse(new T.MeshStandardMaterial({vertexColors:true,roughness:.6,side:T.DoubleSide})),mTige=lisse(new T.MeshStandardMaterial({color:'#5f9a3e',roughness:.7}))
 const mGemme=lisse(new T.MeshStandardMaterial({color:'#ff8a2b',roughness:.12,emissive:'#ff7a1c',emissiveIntensity:.55}))
 const bas=coque(0,COUPE),haut=coque(COUPE,1),rc=rayon(COUPE)
 const ceinture=(()=>{let l=[];for(let i=0;i<=10;i++){let a=-Math.PI/2+i/10*Math.PI;l.push(new T.Vector2(rc+.012+.042*Math.cos(a),.098*Math.sin(a)))}return new T.LatheGeometry(l,64)})(),lisere=new T.TorusGeometry(rc+.026,.014,8,64).rotateX(Math.PI/2)
 const feuille=(()=>{// longueur vers +x, bord ondulé, nervure claire
  const n=14,m=6,pos=[],col=[],id=[],c=new T.Color()
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){let s=i/n,w=(j/m*2-1),l=.2*Math.sin(Math.PI*Math.pow(s,.72))*(1+.05*Math.sin(s*22));pos.push(.5*s-.1*s*s,.2*Math.sin(s*2.3)+.055*Math.abs(w)*Math.sin(s*Math.PI)-.1*s*s,w*l);c.set(j===m/2?'#dcf59a':'#4f9f45').lerp(new T.Color('#a8d95c'),j===m/2?0:s*.55+.22*(1-Math.abs(w)));col.push(c.r,c.g,c.b)}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*(m+1)+j,b=a+m+1;id.push(a,a+1,b,b,a+1,b+1)}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(id);g.computeVertexNormals();return g
 })()
 const vrille=new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:16},(_,i)=>{let k=i/15,a=k*9,r=.02+.075*k*(1.25-k);return V3(r*Math.cos(a)+.05*k,.02+.3*k,r*Math.sin(a))})),48,.013,6)
 const boule=new T.SphereGeometry(.5,24,18),anneau=new T.TorusGeometry(.118,.026,10,36)
 function creer(parent,gemme=mGemme,matSoie=mSoie){
  const g=group(parent),pose=(p,geo,m,x=0,y=0,z=0)=>{let o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
  const yc=Y(COUPE);pose(g,bas,matSoie);pose(g,ceinture,mGalon,0,yc-.05);for(let s of [-1,1])pose(g,lisere,mOr,0,yc-.05+s*.09).castShadow=false
  const broche=group(g,0,yc-.05,rc+.045);pose(broche,anneau,mOr);let pierre=pose(broche,boule,gemme,0,0,.012);pierre.scale.set(.2,.2,.13);let reflet=pose(broche,boule,new T.MeshBasicMaterial({color:'#fffbe8'}),-.035,.045,.062);reflet.scale.set(.05,.036,.02);reflet.castShadow=false
  // Le couvercle tourne autour de l’arrière de la ceinture.
  const lid=group(g,0,yc,-rc),dome=group(lid,0,-yc,rc),charniere=pose(lid,boule,mOr,0,0,-.03);charniere.scale.set(.3,.09,.11);pose(dome,haut,matSoie)
  const tete=group(dome,0,Y(1)-.015,0),feuilles=[[-.5,1.12],[-2.65,1.12],[1.5,.8]].map(([a,s])=>{let p=group(tete);p.rotation.y=a;let f=pose(p,feuille,mFeuille);f.scale.setScalar(s);return f});pose(tete,vrille,mTige);pose(tete,boule,mOr,0,.015,0).scale.set(.11,.08,.11)
  return {g,lid,feuilles}
 }
 // Cocons posés en décor, dans une boutique par exemple.
 const poser=(p,x,y,z,s=.4,r=0)=>{let o=creer(p);o.g.position.set(x,y+.6*s,z);o.g.scale.setScalar(s);o.g.rotation.y=r;return o.g}

 // La table de la boutique : quatre cocons, regroupés en quelques dessins seulement.
 function etal(piece){let g=group(piece);for(let i=0;i<4;i++)poser(g,4-.42+i%2*.84,.8,.03+Math.floor(i/2)*.66,.52,.3-.35*i);batch(g);return g}

 // --- La scène de capture.
 const scene135=group(scene),gemme=mGemme.clone(),soieVive=mSoie.clone();for(let m of [gemme,soieVive])lisse(m)
 const pod=creer(scene135,gemme,soieVive),coeur=new T.Mesh(boule,new T.MeshBasicMaterial({color:'#fff3c4'}));coeur.scale.setScalar(0);pod.g.add(coeur)
 const halo=toile(128,128,x=>{let g=x.createRadialGradient(64,64,0,64,64,64);for(let [k,a] of [[0,1],[.18,.62],[.45,.2],[.75,.05],[1,0]])g.addColorStop(k,'rgba(255,255,255,'+a+')');x.fillStyle=g;x.fillRect(0,0,128,128)})
 // Fondu qui laisse intacte la transparence de l’image, dont le rendu final se sert pour les ombres.
 const fondu=m=>Object.assign(m,{blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})
 const lueur=()=>{let s=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,fog:false}));s.renderOrder=6;scene135.add(s);return s},eclat=lueur(),aura=lueur()
 // Rayon de lumière à cinq branches de soie, enroulé autour de la créature.
 const fils=(()=>{
  const n=6,m=70,pos=[],id=[];for(let f=0;f<n;f++)for(let i=0;i<=m;i++)for(let s of [-1,1]){pos.push(i/m,s,f/n);if(i<m&&s<0){let a=(f*(m+1)+i)*2;id.push(a,a+1,a+2,a+2,a+1,a+3)}}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(id)
  let mt=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{k:{value:0},serre:{value:0},pied:{value:V3(2,.2,-.59)},but:{value:V3(0,0,0)},teinte:{value:new T.Color('#ffe08a')}},
   vertexShader:'uniform float k,serre;uniform vec3 pied,but;varying float u,w,f;void main(){u=position.x;w=position.y;f=position.z;float a=(f+u*(1.35+f*.5)+k*1.5)*6.2832,b=smoothstep(0.,1.,u);float r=mix(1.32+.12*sin(f*40.),.06,smoothstep(.45,1.,u))*(1.-serre*.8);vec3 c=mix(pied,but,vec3(b,mix(u,u*u,.3),b));c+=vec3(cos(a)*r,0.,sin(a)*r);c.y+=w*(.05+.03*sin(f*50.))*(1.-.6*u);gl_Position=projectionMatrix*viewMatrix*vec4(c,1.);}',
   fragmentShader:'uniform float k,serre;uniform vec3 teinte;varying float u,w,f;void main(){float t=k*1.7-f*.35,a=smoothstep(t,t-.12,u)*smoothstep(t-1.15,t-.5,u);a*=(1.-w*w)*(1.-smoothstep(.75,1.,serre));gl_FragColor=vec4(mix(teinte,vec3(1.,.97,.86),.45+.4*u)*a*.8,a);}'})
  let o=new T.Mesh(g,mt);o.frustumCulled=false;o.renderOrder=4;scene135.add(o);return o
 })()
 // Traînée de soie derrière le lancer.
 const NT=26,trainee=(()=>{let g=new T.BufferGeometry(),id=[],a=n=>new T.BufferAttribute(new Float32Array(NT*2*n),n);g.setAttribute('position',a(3));g.setAttribute('color',a(4));for(let i=0;i<NT-1;i++){let q=i*2;id.push(q,q+1,q+2,q+2,q+1,q+3)}g.setIndex(id);let o=new T.Mesh(g,fondu(new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false})));o.frustumCulled=false;scene135.add(o);return o})()
 const onde=(()=>{let o=new T.Mesh(new T.RingGeometry(.93,1,72).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#fff0b0',transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false}));scene135.add(o);return o})()
 // Étoiles, pétales et bouffées : trois lots, une seule matière chacun.
 const forme=(pts)=>{let s=new T.Shape();pts(s);return new T.ShapeGeometry(s,6)}
 const etoile=forme(s=>{for(let i=0;i<8;i++){let r=i%2?.17:1,a=i*Math.PI/4;s[i?'lineTo':'moveTo'](r*Math.sin(a),r*Math.cos(a))}}),petale=forme(s=>{s.moveTo(0,-1);s.quadraticCurveTo(.85,-.1,0,1);s.quadraticCurveTo(-.85,-.1,0,-1)})
 const lot=(geo,mat,n)=>{let o=new T.InstancedMesh(geo,mat,n);for(let i=0;i<n;i++){o.setMatrixAt(i,new T.Matrix4().makeScale(0,0,0));o.setColorAt(i,new T.Color('#fff'))}o.frustumCulled=false;scene135.add(o);return o}
 const plat=()=>new T.MeshBasicMaterial({side:T.DoubleSide,fog:false}),etoiles=lot(etoile,plat(),30),petales=lot(petale,plat(),26),bouffees=lot(new T.PlaneGeometry(2,2),fondu(new T.MeshBasicMaterial({color:'#fff6dd',map:halo,transparent:true,opacity:.85,depthWrite:false,fog:false})),12)
 const D=new T.Object3D(),cacher=l=>{D.scale.setScalar(0);D.updateMatrix();for(let i=0;i<l.count;i++)l.setMatrixAt(i,D.matrix);l.instanceMatrix.needsUpdate=true}
 scene135.visible=false

 // --- Le déroulé, en secondes.
 const E=1.16,SOL=.1,OUVRE=.6,ASPIRE=.8,FERME=1.42,TOMBE=1.62,POSE=1.94,SEC=[2.42,3,3.58]
 const DE=V3(-6.4,.7,3),HAUT=V3(1.75,3.05,-.15),LA=V3(2,SOL+.6*E,-.45),P=V3(),Q=V3(),vue=V3(),cote=V3()
 const vol=(t,p)=>{let k=clamp(t/OUVRE,0,1),e=1-(1-k)**1.7;p.lerpVectors(DE,HAUT,e);p.y+=4*e*(1-e)*.95;return p}
 const teintes=['#a6e36a','#ff9a5c','#74cdf2','#bfe9fb','#ffe25e','#e0b17c','#bb98ee','#ffe39a'],creme1=new T.Color('#fff4cf')
 let c=null
 function lancer(ok){
  let b=battle,e=b.e
  // Une évasion peut arriver dès la première secousse. C’est seulement pour l’œil : le sort est déjà jeté.
  let n=ok?3:1+Math.floor(Math.random()*3),verdict=SEC[n-1]+.56
  c={b,ok,n,t:0,avant:performance.now(),verdict,fin:verdict+(ok?1.15:1),vitesse:1,faits:new Set(),couleur:new T.Color(teintes[arts74.type(e)]||'#ffe39a'),matieres:null,bete:null}
  b.capturing=c;fils.material.uniforms.teinte.value.copy(c.couleur).lerp(creme1,.1);gemme.emissive.set('#ff7a1c');gemme.color.set('#ff8a2b')
  scene135.visible=true;for(let l of [etoiles,petales,bouffees])cacher(l)
  show('','<div class="prise135"><div class="mot135" role="status">Le cocon s’envole…</div><div class="points135" aria-hidden="true"><i></i><i></i><i></i></div></div>','fight capture135',true)
 }
 const une=(cle,quand,f)=>{if(c.t>=quand&&!c.faits.has(cle)){c.faits.add(cle);f()}}
 function mot(texte,etat=''){let d=document.querySelector('.prise135'),m=d?.firstChild;if(!m)return;d.dataset.etat=etat;m.textContent=texte;if(!doux())m.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.32,.72,0,1)'})}
 // La créature se change en lumière, sans toucher aux matières partagées avec les autres.
 function eclairer(bete,k){
  if(c.bete!==bete){c.bete=bete;c.matieres=[];bete.traverse(o=>{let m=o.material;if(!o.isMesh||!m||Array.isArray(m)||!m.emissive)return;let v=m.clone();if(Object.hasOwn(m,'onBeforeCompile')){v.onBeforeCompile=m.onBeforeCompile;v.customProgramCacheKey=m.customProgramCacheKey}c.matieres.push([o,m,v,m.emissive.clone(),m.emissiveIntensity])})}
  for(let [o,m,v,e,i] of c.matieres){o.material=k>0?v:m;if(k>0){v.emissive.copy(e).multiplyScalar(i*(1-k)).add(lum.copy(c.couleur).lerp(creme1,.12+.3*k).multiplyScalar(k*.62));v.emissiveIntensity=1}}
 }
 const lum=new T.Color(),semer=i=>{let a=i*2.39996;return [Math.cos(a),Math.sin(a),(i*.618)%1,(i*.414+.3)%1]}
 function gerbe(l,u,duree,o,f){// position, taille et couleur selon l’âge u
  for(let i=0;i<l.count;i++){let s=semer(i),v=clamp((u-s[2]*.12)/duree,0,1);if(v<=0||v>=1)D.scale.setScalar(0);else{D.position.copy(o);f(i,v,s);if(l===etoiles)D.position.addScaledVector(vue,-1)}D.updateMatrix();l.setMatrixAt(i,D.matrix)}
  l.instanceMatrix.needsUpdate=true;if(l.instanceColor)l.instanceColor.needsUpdate=true
 }
 function poussiere(u,force){gerbe(bouffees,u,.5,Q.set(2,SOL+.06,-.45),(i,v,s)=>{let r=(.45+.75*(1-(1-v)**2))*force;D.position.x+=s[0]*r;D.position.z+=s[1]*r*.8;D.position.y+=.14+.2*v;D.position.addScaledVector(vue,-.8);D.quaternion.copy(cam.quaternion);D.scale.setScalar(.36*force*Math.sin(Math.PI*Math.min(1,v+.18))*(.7+.5*s[3]))})}
 function frame(){
  if(!c||battle!==c.b)return ranger()
  let maintenant=performance.now(),dt=Math.min(.25,(maintenant-c.avant)/1000);c.avant=maintenant
  if(c.passe){let but=c.t<c.verdict-.2?6:1.7;c.vitesse+=(but-c.vitesse)*Math.min(1,dt*12)}
  c.t+=dt*c.vitesse;dessiner135(c.t)
  if(c.t<c.fin)return
  let {b,ok}=c;ranger();b.capturing=null
  if(ok)return win(true)
  b.log='Le cocon s’ouvre !';locked=false;enemyResponse(4,b,b.a,b.e)
 }
 function dessiner135(t){
  cam.getWorldDirection(vue);let bete=duo.children[1],g=pod.g,{verdict,ok,couleur}=c,u=t-verdict,calme=doux()
  une('lance',0,()=>bruits123.combat('cocon',0));une('ouvre',OUVRE,()=>bruits123.combat('coconOuvre',1));une('aspire',ASPIRE,()=>{bruits123.combat('coconAspire',1);mot('Le cocon se referme…')})
  une('ferme',FERME,()=>bruits123.combat('coconFerme',1));une('pose',POSE,()=>bruits123.combat('coconPose',1));une('souffle',SEC[0]-.15,()=>mot('Retiens ton souffle…'))
  for(let i=0;i<c.n;i++)une('s'+i,SEC[i],()=>{bruits123.combat('secousse'+i,1);document.querySelectorAll('.points135 i')[i]?.classList.add('on135')})
  une('verdict',verdict+(ok?0:.2),()=>{if(ok){bruits123.combat('scelle',1);mot('Capture réussie !','gagne')}else{bruits123.combat('ouvert',1);sons99.cri(c.b.e,false,.15);mot('Il s’est échappé !','perdu')}})
  // Lancer, puis suspension au-dessus de la créature.
  let angleX=0,angleY=.12,angleZ=0,ouvert=0,sx=1,sy=1,energie=0,feuilles=0
  vol(t,g.position)
  if(t<OUVRE){let k=t/OUVRE,r=1-(1-k)**1.8;angleZ=-(1-r)*Math.PI*4;angleX=(1-r)*2;sy=1+.16*Math.sin(k*Math.PI);sx=1-.09*Math.sin(k*Math.PI);feuilles=-.5*Math.sin(k*Math.PI)}
  if(t>=OUVRE&&t<TOMBE){
   let k=ressort(part(t,OUVRE,OUVRE+.42),1.1),f=part(t,FERME-.1,FERME+.03);ouvert=k*(1-f*f)*2.2;angleX=.55*k*(1-adouci(part(t,FERME,TOMBE)));g.position.y+=.05*Math.sin((t-OUVRE)*7)
   let p=t-FERME;if(p>0){let q=Math.exp(-p*13)*Math.cos(p*34);sx=1+.17*q;sy=1-.15*q}
   feuilles=.25*k*(1-f);energie=k*(1-f)
  }
  if(t>=TOMBE){
   let k=part(t,TOMBE,POSE);g.position.lerpVectors(HAUT,LA,k);g.position.y=mix(HAUT.y,LA.y,k*k)
   if(t<POSE){sy=1+.12*k;sx=1-.06*k;feuilles=.35*k}
   else{let v=t-POSE,rebond=.36*Math.abs(Math.sin(v*8.6))*Math.exp(-v*6.2),q=.24*Math.exp(-v*8)*Math.cos(v*27);sy=1-q;sx=1+q*.62;g.position.y+=v<.46?rebond:0;feuilles=.3*Math.exp(-v*5)*Math.cos(v*20)}
  }
  // Secousses : le cocon bascule sur sa base, la pierre s’allume un peu plus chaque fois.
  let secousse=0
  for(let i=0;i<c.n;i++){let v=(t-SEC[i])/.5;if(v>0&&v<1){let s=(i%2?-1:1)*(.3+.07*i);secousse=s*Math.sin(v*Math.PI*2.5)*(1-v)**1.15;energie=Math.max(energie,(.35+.25*i)*Math.sin(v*Math.PI));feuilles-=secousse*.7;g.position.y+=.09*(1+i*.4)*Math.max(0,Math.sin(v*Math.PI*2))*(1-v)}}
  if(ok&&u>0){// Réussite : une petite détente, un saut, un tour sur lui-même.
   let k=part(u,.1,.62),saut=Math.sin(k*Math.PI),tasse=u<.1?Math.sin(u/.1*Math.PI/2):Math.max(0,1-(u-.1)*14);sy=1-.17*tasse+.09*saut;sx=1+.12*tasse-.05*saut
   if(u>.62){let v=u-.62,q=.13*Math.exp(-v*9)*Math.cos(v*26);sy-=q;sx+=q*.6}
   g.position.y+=.72*saut;angleY=.12+Math.PI*2*adouci(k);feuilles=.45*saut;energie=u<.1?u*7:Math.max(.25,.7-(u-.1)*.9);gemme.emissive.set('#ff7a1c').lerp(couleur,part(u,0,.15))
  }
  if(!ok&&u>0){// Évasion : la soie frémit, la lumière filtre, le couvercle saute.
   if(u<.2){secousse+=.09*Math.sin(u*150);ouvert=.13*u/.2*(1+.5*Math.sin(u*120));energie=u*5;sx=1+.12*u/.2}
   else{let v=u-.2,k=part(v,0,.55);ouvert=2.15*ressort(part(v,0,.5),1.2);energie=Math.max(0,1-v*3);g.position.x+=1.75*k;g.position.y+=1.5*4*k*(1-k)*.55;g.position.z-=.5*k;secousse=-k*4.4;let s=1-adouci(part(v,.28,.62));sx=sy=Math.max(.001,s)}
  }
  g.rotation.set(angleX,angleY,angleZ);g.scale.set(E*sx,E*sy,E*sx)
  if(secousse){g.rotation.z+=secousse;g.position.x-=Math.sin(secousse)*.6*E*(u>.2&&!ok?0:1);if(!(u>.2&&!ok))g.position.y+=(Math.abs(Math.sin(secousse))*.26-(1-Math.cos(secousse))*.6)*E}
  g.visible=sx>.01;pod.lid.rotation.x=-ouvert
  pod.feuilles.forEach((f,i)=>f.rotation.z=-.22+feuilles*(i===2?.7:1)+.035*Math.sin(t*5+i*2))
  coeur.scale.setScalar(.78*Math.min(1,ouvert*1.2)*(u>.4&&!ok?0:1));coeur.position.y=-.04;coeur.material.color.copy(couleur).lerp(creme1,.6).multiplyScalar(1.02)
  gemme.emissiveIntensity=.55+1.1*energie+.12*Math.sin(t*6);soieVive.emissiveIntensity=t>FERME?.03+.2*energie:0

  // La créature.
  let revient=!ok?part(u,.2,.78):0
  if(t>OUVRE&&bete){
   let k=part(t,ASPIRE+.08,FERME-.06),e=k*k*k*(k*.4+.6)
   if(revient>0){let r=ressort(revient,1.35);bete.scale.multiplyScalar(Math.max(.001,r));bete.position.y+=.75*Math.sin(Math.min(1,revient*1.5)*Math.PI);eclairer(bete,1-part(u,.24,.62))}
   else if(k>=1)bete.scale.setScalar(.0001)
   else{let l=part(t,OUVRE+.05,ASPIRE+.22);eclairer(bete,adouci(l));bete.position.x+=.05*Math.sin(t*70)*l*(1-k);bete.position.lerp(P.copy(HAUT).add(Q.set(.02,-.1,.28)),e);bete.rotation.y+=e*5;let s=Math.max(.0001,1-e);bete.scale.x*=s*(1-.25*Math.sin(k*Math.PI));bete.scale.z*=s*(1-.25*Math.sin(k*Math.PI));bete.scale.y*=s*(1+.35*Math.sin(k*Math.PI))}
  }
  // Fils de soie.
  let kf=part(t,OUVRE+.08,FERME+.02);fils.visible=kf>0&&kf<1;fils.material.uniforms.k.value=kf;fils.material.uniforms.serre.value=part(kf,.45,1);fils.material.uniforms.but.value.set(HAUT.x+.02,HAUT.y-.05,HAUT.z+.3)
  // Traînée.
  trainee.visible=t<OUVRE+.22
  if(trainee.visible){
   let pos=trainee.geometry.attributes.position,col=trainee.geometry.attributes.color;
   for(let i=0;i<NT;i++){let q=t-.03-i*.0125;vol(Math.max(0,q),P);vol(Math.max(0,q)-0+.01,Q);cote.copy(Q).sub(P).cross(vue).normalize();let s=1-i/(NT-1),w=.24*s*(q<=0?0:1);let f=s*s*.75*(1-part(t,OUVRE-.05,OUVRE+.22));pos.setXYZ(i*2,P.x+cote.x*w,P.y+cote.y*w,P.z+cote.z*w);pos.setXYZ(i*2+1,P.x-cote.x*w,P.y-cote.y*w,P.z-cote.z*w);col.setXYZW(i*2,1,.93,.66,f);col.setXYZW(i*2+1,1,.62,.2,f*.9)}
   pos.needsUpdate=col.needsUpdate=true
  }
  // Lueurs : une autour du cocon, une pour les éclats.
  aura.position.copy(g.position);aura.scale.setScalar(2.6+1.6*energie);aura.material.color.copy(couleur).lerp(creme1,.45);aura.material.opacity=t<TOMBE?.3*energie:.24*energie
  let flash=Math.max(0,1-Math.abs(t-FERME-.02)*7,ok&&u>0?1-Math.abs(u-.12)*4:0,!ok&&u>0?1-Math.abs(u-.25)*5:0);eclat.visible=flash>0;eclat.position.copy(t>TOMBE?Q.set(2,1.05,-.4):g.position);eclat.scale.setScalar(1.8+3*flash);eclat.material.color.copy(creme1);eclat.material.opacity=.42*flash*(calme?.4:1)
  // Onde au sol : à la pose, à chaque secousse, puis en grand à la réussite.
  let o=0,taille=0;for(let [q,d,r] of [[POSE,.45,1.15],...SEC.slice(0,c.n).map((q,i)=>[q,.5,1.05+.2*i]),[ok?verdict+.06:1e9,.75,2.6]]){let v=(t-q)/d;if(v>0&&v<1){o=(1-v)**1.5*(r>2?1:.5);taille=.5+r*(1-(1-v)**2.4)}}
  onde.visible=o>0;onde.position.set(2,SOL+.03,-.45);onde.scale.set(taille,1,taille*.85);onde.material.opacity=o;onde.material.color.copy(couleur).lerp(creme1,.6)
  // Éclats.
  if(t>POSE&&t<verdict)poussiere(t-POSE,1);else if(!ok&&u>.2)poussiere(u-.2,1.7);else if(ok&&u>.62)poussiere(u-.62,.8);else if(t<POSE)cacher(bouffees)
  let face=(i,s,r,k=1)=>{D.quaternion.copy(cam.quaternion);D.rotateZ(r);D.scale.set(s*k,s,s)}
  if(t>FERME&&t<verdict)gerbe(etoiles,t-FERME,.6,HAUT,(i,v,s)=>{let r=.35+1.25*(1-(1-v)**2);D.position.x+=s[0]*r;D.position.y+=s[1]*r*.8-.5*v*v;D.position.z+=.5;face(i,.11*Math.sin(Math.PI*v)*(i<14?1:0),s[3]*3+v*2);etoiles.setColorAt(i,lum.copy(i%2?couleur:creme1))})
  else if(ok&&u>=0)gerbe(etoiles,u-.06,.95,Q.set(2,.95,-.3),(i,v,s)=>{let r=.4+2.1*(1-(1-v)**2.6)*(.6+.5*s[3]);D.position.x+=s[0]*r;D.position.y+=s[1]*r*.62+1.1*v-1.1*v*v;D.position.z+=.7;face(i,(.1+.13*s[2])*Math.sin(Math.PI*Math.min(1,v*1.25+.05*(v<.8)))*(v<.8?1:0),s[3]*4+v*2.6);etoiles.setColorAt(i,lum.copy([creme1,couleur,creme1][i%3]).multiplyScalar(1.15))})
  else if(!ok&&u>=.2)gerbe(etoiles,u-.2,.7,Q.set(2,.9,-.3),(i,v,s)=>{let r=.3+2.2*(1-(1-v)**2)*(.6+.5*s[3]);D.position.x+=s[0]*r;D.position.y+=s[1]*r*.7+.7*v-1.9*v*v;D.position.z+=.7;face(i,.26*(1-v)*(.6+.6*s[2]),s[3]*6+v*5,.24);etoiles.setColorAt(i,lum.set(i%3?'#ffd471':'#fff6dc'))})
  else cacher(etoiles)
  if(ok&&u>=0)gerbe(petales,u-.08,1.05,Q.set(2,.9,-.3),(i,v,s)=>{let r=.3+1.75*(1-(1-v)**2)*(.55+.6*s[3]);D.position.x+=s[0]*r+.12*Math.sin(v*9+i);D.position.y+=1.9*v*(.7+.6*s[2])-1.9*v*v+.3*s[1];D.position.z+=.6+s[1]*.4;D.rotation.set(v*5+i,v*4+i*2,v*3+i);let q=.13*Math.min(1,v*8)*Math.min(1,(1-v)*4);D.scale.set(q,q*1.35,q);petales.setColorAt(i,lum.set(['#ffb53c','#fff1c4','#8fd05c','#ff8f5a'][i%4]))})
 }
 // La caméra se rapproche pendant le suspense, puis revient à sa place.
 function viser(){
  if(!c||doux())return
  let {t,verdict,ok,fin}=c,u=t-verdict,k=.3*adouci(part(t,.1,OUVRE+.1))+.35*adouci(part(t,TOMBE,POSE+.3))+.35*adouci(part(t,SEC[0],verdict)),retour=adouci(ok?part(u,.05,.6)*.45:part(u,.2,fin-verdict));k*=1-retour
  let x=1.9*k,y=t<TOMBE?.55*adouci(part(t,.1,OUVRE)):.55*(1-adouci(part(t,TOMBE,POSE+.2))),s=!ok&&u>.2?.09*Math.exp(-(u-.2)*9)*Math.sin(u*90):t>POSE&&t<POSE+.3?.035*Math.exp(-(t-POSE)*14)*Math.sin(t*95):0
  cam.zoom=1+.4*k;cam.position.x+=x+s;cam.position.y+=y+s;cam.lookAt(x+s,.65-clamp(210/innerHeight,.18,.49)*.72*(1-k)+y+.2*k+s,.51-.35*k);cam.updateProjectionMatrix()
 }
 // L’ombre au sol suit la créature, puis le cocon.
 function ombre(m){let {t,ok,verdict}=c,k=part(t,ASPIRE,FERME),p=part(t,TOMBE,POSE),r=!ok?part(t-verdict,.2,.5):0,s=Math.max(1-k,.5*p,r);m.visible=s>.02;m.position.x=2;m.position.z=-.5;m.scale.set(2.77*s,1,1.72*s)}
 function ranger(){if(c?.matieres)for(let [o,m,v] of c.matieres){o.material=m;v.dispose()}c=null;scene135.visible=false}
 // Un clic ou une touche accélère jusqu’au résultat.
 const presser=e=>{if(!c||c.t<.35||c.passe||e.type==='keydown'&&(e.repeat||!['Enter',' ','Escape'].includes(e.key)))return;c.passe=true;document.querySelector('.prise135')?.classList.add('vite135')}
 addEventListener('pointerdown',presser,true);addEventListener('keydown',presser,true)
 return {creer,poser,etal,lancer,frame,viser,ombre,get etat(){return c}}
})()
