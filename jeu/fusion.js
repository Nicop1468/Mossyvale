// Décor fixe fusionné par matière : dix fois moins d'ordres d'affichage.
const fusion110=(()=>{
 const T=THREE,vivants=new Set([leaf,'#76b941','#4ea352','#9ac743','#f59883','#539840','#72aa47','#80b54a','#adc849','#377858','#459562','#73b457','#ffdb83'].map(c=>mats[c]).filter(Boolean));for(let m of vivants)if(m!==mats['#ffdb83']){m.defines={...m.defines,FEUILLE110:''};m.needsUpdate=true}else{m.defines={...m.defines,LAMPE110:''};m.needsUpdate=true}
 const bons=new Map(),mat4=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),c=new T.Color(),c2=new T.Color()
 const simple=m=>m?.isMeshStandardMaterial&&!Array.isArray(m)&&!m.map&&!m.transparent&&!m.userData.coat&&!m.userData.sol110&&!vivants.has(m)&&m.metalness===0&&m.emissive.getHex()===0&&!m.vertexColors&&m.colorWrite&&m.visible&&m.side===T.FrontSide&&!m.alphaTest&&m.opacity===1&&!m.flatShading
 const cle=m=>m.customProgramCacheKey().length+'§'+m.customProgramCacheKey()+'§'+m.roughness
 function matiere(m){let k=cle(m);if(!bons.has(k)){let n=m.clone();n.color.set('#fff');n.vertexColors=true;n.onBeforeCompile=(sh,r)=>{m.onBeforeCompile.call(m,sh,r);sh.vertexShader=sh.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=vColor.rgb;')};let d=m.customProgramCacheKey();n.customProgramCacheKey=()=>d+'§f';bons.set(k,n)}return bons.get(k)}
 // Une perle de trois centimètres n'a pas besoin de quatre cents facettes : chaque forme en reçoit selon sa taille.
 const S1=new T.SphereGeometry(.5,6,4),S3=new T.SphereGeometry(.5,12,8),T1b=new T.CylinderGeometry(.5,.5,1,6),T2b=new T.CylinderGeometry(.5,.5,1,10),T3b=new T.CylinderGeometry(.5,.5,1,16),C1b=new T.CylinderGeometry(.09,.5,1,8)
 function mesuree(g,m,parent){
  if(g!==ball&&g!==mini91&&g!==tube&&g!==cone)return g
  let e=m.elements,k=(parent?.matrixWorld.getMaxScaleOnAxis()||1)/2,x=Math.hypot(e[0],e[1],e[2])*k,y=Math.hypot(e[4],e[5],e[6])*k,z=Math.hypot(e[8],e[9],e[10])*k,r=Math.max(x,z)
  if(g===tube)return r<.035?T1b:r<.11?T2b:r<.2?T3b:g
  if(g===cone)return r<.06?C1b:g
  r=Math.max(r,y);return r<.04?S1:g===mini91?g:r<.1?mini91:r<.3?S3:g
 }
 function affiner(){
  world.updateMatrixWorld();world.traverse(o=>{
   if(!o.isMesh||!o.frustumCulled||o.userData.dyn||o.userData.coat||o.userData.fusion110)return
   if(!o.isInstancedMesh){if(Math.min(o.scale.x,o.scale.y,o.scale.z)<.004)return;o.updateMatrix();o.geometry=mesuree(o.geometry,o.matrix,o.parent);return}
   let grand=null,r=0;for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat4);let e=mat4.elements,q=Math.max(Math.hypot(e[0],e[1],e[2]),Math.hypot(e[8],e[9],e[10]),o.geometry===ball||o.geometry===mini91?Math.hypot(e[4],e[5],e[6]):0);if(q>r){r=q;grand=mat4.clone()}}
   if(r>.008)o.geometry=mesuree(o.geometry,grand,o)
  })
 }
 // Le décor est découpé en carrés : ce qui est hors champ n'est plus calculé, sans rien changer à l'image.
 const CARRE=20,carre=(x,z)=>Math.floor(x/CARRE)+','+Math.floor(z/CARRE)
 function fondre(g,liste){
  let lots=new Map(),g0=g;g.updateWorldMatrix(true,false);for(let o of liste){let k=cle(o.material)+o.castShadow+o.receiveShadow;(lots.get(k)||lots.set(k,[]).get(k)).push(o)}
  let gain=0
  for(let l of lots.values()){
   if(l.length<2)continue
   let nv=0,ni=0;for(let o of l){let a=o.geometry,k=o.isInstancedMesh?o.count:1;nv+=a.attributes.position.count*k;ni+=(a.index?a.index.count:a.attributes.position.count)*k}
   if(nv>900000)continue
   let zones=new Map()
   for(let o of l){o.updateMatrix();for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
    if(o.isInstancedMesh){o.getMatrixAt(j,mat4);mat4.premultiply(o.matrix)}else mat4.copy(o.matrix)
    let k=nv>18000?carre(mat4.elements[12],mat4.elements[14]):'';let q=zones.get(k);if(!q)zones.set(k,q={l:[],nv:0,ni:0});let g=mesuree(o.geometry,mat4,g0);q.l.push([o,j,g]);q.nv+=g.attributes.position.count;q.ni+=(g.index||g.attributes.position).count}}
   if(zones.size>1){let grands=[...zones.values()].sort((a,b)=>b.nv-a.nv),garde=grands.filter(q=>q.nv>7000),petits=grands.filter(q=>q.nv<=7000);if(petits.length){let r={l:[],nv:0,ni:0};for(let q of petits){r.l.push(...q.l);r.nv+=q.nv;r.ni+=q.ni}garde.push(r)}zones=garde}else zones=[...zones.values()]
   for(let {l:morceaux,nv,ni} of zones){
   let P=new Float32Array(nv*3),N=new Float32Array(nv*3),K=new Uint8Array(nv*3),I=new Uint32Array(ni),p=0,q=0,brins=[],R4=morceaux.some(([,,a])=>a.userData.noyau)?new Int16Array(nv*4):null
   for(let [o,j,a] of morceaux){let ap=a.attributes.position,an=a.attributes.normal,n=ap.count,ix=a.index
    {
     if(o.isInstancedMesh){o.getMatrixAt(j,mat4);mat4.premultiply(o.matrix)}else mat4.copy(o.matrix)
     nm.getNormalMatrix(mat4);c.copy(o.material.color);if(o.instanceColor){o.getColorAt(j,c2);c.multiply(c2)}
     let r=Math.round(Math.sqrt(Math.min(1,c.r))*255),ve=Math.round(Math.sqrt(Math.min(1,c.g))*255),b=Math.round(Math.sqrt(Math.min(1,c.b))*255),retourne=mat4.determinant()<0
     for(let i=0;i<n;i++){let t=(p+i)*3;v.fromBufferAttribute(ap,i).applyMatrix4(mat4);P[t]=v.x;P[t+1]=v.y;P[t+2]=v.z;v.fromBufferAttribute(an,i).applyMatrix3(nm).normalize();N[t]=v.x;N[t+1]=v.y;N[t+2]=v.z;K[t]=r;K[t+1]=ve;K[t+2]=b}
     let bu=R4&&a.attributes.brin;if(bu)for(let i=a.userData.noyau;i<n;i++){let e=mat4.elements,x=bu.getX(i),y=bu.getY(i),z=bu.getZ(i),t=(p+i)*4;R4[t]=32767*clamp(e[0]*x+e[4]*y+e[8]*z,-1,1);R4[t+1]=32767*clamp(e[1]*x+e[5]*y+e[9]*z,-1,1);R4[t+2]=32767*clamp(e[2]*x+e[6]*y+e[10]*z,-1,1);R4[t+3]=(i-a.userData.noyau)%12+16*(1+Math.floor((i-a.userData.noyau)/12))}
     let m=ix?ix.count:n,coeur=a.userData.noyau;if(coeur){for(let i=coeur;i<m;i+=12)(brins[(i-coeur)/12]??=[]).push(p+i);m=coeur}for(let i=0;i<m;i+=3){let x=ix?ix.getX(i):i,y=ix?ix.getX(i+1):i+1,z=ix?ix.getX(i+2):i+2;I[q]=p+x;I[q+1]=p+(retourne?z:y);I[q+2]=p+(retourne?y:z);q+=3}
     p+=n}}
   // Les feuilles passent en dernier, une par arbre à tour de rôle : on peut en dessiner moins sans dégarnir un arbre.
   let coeur=q;for(let rang of brins)for(let d of rang)for(let i=0;i<12;i++)I[q++]=d+i
   let geo=new T.BufferGeometry();if(brins.length){geo.userData={noyau:coeur,total:q};touffes.push(geo)}geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('normal',new T.BufferAttribute(N,3));geo.setAttribute('color',new T.BufferAttribute(K,3,true));if(R4&&brins.length){let n=0,cum=brins.map(l=>[n,n+=l.length][0]);for(let i=3;i<nv*4;i+=4){let e=R4[i];if(e)R4[i]=code(cum[(e>>4)-1]/n,COINS[e&15])}geo.setAttribute('brin',new T.BufferAttribute(R4,4,true))}geo.setIndex(new T.BufferAttribute(I,1));geo.computeBoundingSphere()
   let f=new T.Mesh(geo,matiere(l[0].material));f.castShadow=l[0].castShadow;f.receiveShadow=l[0].receiveShadow;f.userData.fusion110=true;doser(f)
   g.add(f)}
   for(let o of l)g.remove(o);gain+=l.length-1
  }
  return gain
 }
 // Feuillages : boules de vraies feuilles ; sapins : jupes en étages.
 const touffes=[]
 // Machines modestes : on garde le volume et la moitié des feuilles.
 let dense=1
 const garnir=(e,k)=>{let {noyau:a,total:b}=e.userData;e.setDrawRange(0,k>=1?Infinity:a+Math.floor((b-a)/12*k)*12)}
 function densite(k){dense=densite110.value=k;for(let e of touffes)garnir(e,k)}
 // Chaque feuille porte son rang et le coin du losange : elle se dessine nette, avec sa nervure,
 // et se replie doucement sur sa tige quand elle s'éloigne, sans jamais sauter.
 const densite110={value:1},COINS=[0,1,2,0,2,3,0,2,1,0,3,2],code=(r,c)=>4*(1+Math.min(8189,Math.floor(r*8190)))+c,habits=new Map()
 function habiller(m0,sapin=false){
  if(m0.userData.feuillu)return m0
  let cle0=m0.uuid+sapin;if(habits.has(cle0))return habits.get(cle0)
  let vif=vivants.has(m0),m=new T.MeshStandardMaterial({roughness:.9,metalness:0});m.color=m0.color;m.userData.feuillu=true;m.userData.sapin=sapin;m.defines={...m.defines,FEUILLE110:'',...(sapin?{AIGUILLE110:''}:{})}
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{densite110,feuilles141,breeze:windTime})
   sh.vertexShader='attribute vec4 brin;uniform float densite110,breeze;varying vec4 vFeu;varying vec3 vW;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 lieu110=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
#else
vec3 lieu110=(modelMatrix*vec4(position,1.)).xyz;
#endif
vW=lieu110;
{float e=floor(brin.w*32767.+.5),coin=mod(e,4.),rang=(floor(e/4.)-1.)/8190.;bool feu=e>3.5&&e<32765.5;
float loin110=projectionMatrix[3][3]>.5?0.:distance(cameraPosition,lieu110);
#ifdef AIGUILLE110
float garde110=clamp(1.9-loin110/40.,.6,1.)*(.4+.6*densite110);
#else
float garde110=clamp(1.7-loin110/40.,.4,1.)*densite110;
#endif
if(feu)transformed+=brin.xyz*2.*(1.-clamp((garde110*1.1-rang)*10.,0.,1.));
bool bout=abs(coin-2.)<.5;vFeu=vec4(coin<.5?0.:bout?1.:.42,coin<.5||bout?0.:coin<1.5?1.:-1.,fract(rang*913.7),feu?1.:0.);}`).replace('#include <project_vertex>',vif?`
#ifdef USE_INSTANCING
{vec3 base=instanceMatrix[3].xyz;float gust=sin(breeze*1.9+base.x*.71+base.z*.63)+.25*sin(3.2*breeze+base.z);transformed.x+=gust*(.035+.035*position.y);}
#endif
#include <project_vertex>`:'#include <project_vertex>')
   sh.fragmentShader='uniform sampler2D feuilles141;varying vec4 vFeu;varying vec3 vW;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{vec3 X=dFdx(vW),Y=dFdy(vW);float fin110=max(fwidth(vFeu.y),fwidth(vFeu.x)*2.4),net=1.-smoothstep(.2,.75,fin110),neige=smoothstep(.62,.8,min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)));float t;
if(vFeu.w>.5){float u=vFeu.x,v=abs(vFeu.y);
#ifdef AIGUILLE110
 float brins=abs(fract(u*(6.5+3.*fract(vFeu.z*5.1))-v*(2.2+1.6*vFeu.z)+vFeu.z*3.)-.5)*2.;t=mix(.56,1.44,u*u*.35+u*.65)*(.84+.32*vFeu.z);t*=mix(1.,mix(.7,1.14,smoothstep(.1,.8,brins)),net);t*=1.+.2*net*smoothstep(.16,.04,v);
#else
 float veine=abs(fract(u*5.-v*1.5)-.5)*2.;t=mix(.64,1.36,u)*(.8+.42*vFeu.z);t*=mix(1.,.9+.16*smoothstep(.0,.35,veine),net);t*=1.+.34*net*smoothstep(.2,.06,v);
#endif
 t*=vFeu.y<0.?.9:1.04;t=mix(t,.8+.3*u,neige);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.9,1.03,.96),vec3(1.13,1.02,.82),fract(vFeu.z*7.3)),1.-neige);
}else{
#ifdef AIGUILLE110
 t=.46;
#else
 vec3 n=abs(cross(X,Y));vec2 q,a,b;if(n.y>max(n.x,n.z)){q=vW.xz;a=X.xz;b=Y.xz;}else if(n.x>n.z){q=vW.zy;a=X.zy;b=Y.zy;}else{q=vW.xy;a=X.xy;b=Y.xy;}
 t=.12+1.05*textureGrad(feuilles141,q*.75,a*.75,b*.75).r;
#endif
 t=mix(t,.74,neige);}
diffuseColor.rgb*=t;}`)}
  let k='feuillu'+sapin+vif;m.customProgramCacheKey=()=>k;if(vif)vivants.add(m);textured.add(m);habits.set(cle0,m);return m
 }
 // De loin, les arbres perdent peu à peu les feuilles qu'on ne distingue plus ; leur ombre se contente du volume.
 function doser(o){
  if(!o.geometry.userData.noyau)return
  let pin=!!o.material.userData.sapin,dose=k=>pin?(.4+.6*dense)*k*1.1:dense*k*1.1
  o.onBeforeRender=(r,s,cam,g)=>{let k=1;if(cam.isPerspectiveCamera){let b=o.boundingSphere||g.boundingSphere;if(b){v.copy(b.center).applyMatrix4(o.matrixWorld);let d=Math.max(0,v.distanceTo(cam.position)-b.radius*o.matrixWorld.getMaxScaleOnAxis());k=pin?clamp(1.9-d/40,.6,1):clamp(1.7-d/40,.4,1)}}garnir(g,dose(k))}
  o.onBeforeShadow=(r,ob,cam,sh,g)=>garnir(g,pin?.5:dense*.4)
 }
 function touffe(nb=150,taille=.88){
  let g=new T.IcosahedronGeometry(.42,1),p=g.attributes.position,P=[],N=[],F=[],s=9,r=(a=1,b)=>{s=s*48271%2147483647;let q=s/2147483647;return b===undefined?q*a:a+q*(b-a)}
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);let q=1+.07*Math.sin(v.x*13+1)*Math.sin(v.y*11)*Math.sin(v.z*12+2);P.push(v.x*q,v.y*q*.94,v.z*q);F.push(0,0,0,0);v.normalize();N.push(v.x,v.y,v.z)}
  let n=new T.Vector3(),t=new T.Vector3(),d=new T.Vector3(),w=new T.Vector3()
  let saut=nb>100?43:23;for(let j=0;j<nb;j++){let i=j*saut%nb,y=1-(i+.5)/nb*2,a=i*2.39996,q=Math.sqrt(1-y*y);n.set(q*Math.cos(a),y,q*Math.sin(a));t.set(r(-1,1),r(-1,.35),r(-1,1)).cross(n).normalize();d.copy(n).multiplyScalar(.55).add(t).normalize();w.crossVectors(d,n).normalize()
   let L=r(.17,.25)*taille,W=L*.34,o=n.clone().multiplyScalar(r(.37,.43)),k=[o,o.clone().addScaledVector(d,L*.5).addScaledVector(w,W),o.clone().addScaledVector(d,L),o.clone().addScaledVector(d,L*.5).addScaledVector(w,-W)]
   n.addScaledVector(d,.35).addScaledVector(t,r(-.3,.3)).normalize();for(let z of [0,1,2,0,2,3,0,2,1,0,3,2]){P.push(k[z].x,k[z].y,k[z].z);F.push((o.x-k[z].x)/2,(o.y-k[z].y)/2,(o.z-k[z].z)/2,code(j/nb,z)/32767);let q=z===1?.4:z===3?-.4:0;N.push(n.x+w.x*q,n.y+w.y*q,n.z+w.z*q)}}
  let e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setAttribute('normal',new T.Float32BufferAttribute(N,3));e.setAttribute('brin',new T.BufferAttribute(Int16Array.from(F,x=>Math.round(x*32767)),4,true));e.userData={noyau:p.count,total:P.length/3};touffes.push(e);return e
 }
 // Un étage de sapin : un cœur sombre, couvert de rameaux pliés en toit qui retombent, rang par rang.
 function sapin(){
  let P=[],N=[],F=[],s=77,r=(a,b)=>{s=s*48271%2147483647;return a+(b-a)*s/2147483647},v3=(a,q,y)=>new T.Vector3(q*Math.sin(a),y,q*Math.cos(a))
  let S2=10,coeur=(a,b,c)=>{let m=new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a)).normalize();for(let q of [a,b,c]){P.push(q.x,q.y,q.z);N.push(m.x,m.y,m.z);F.push(0,0,0,0)}}
  for(let i=0;i<S2;i++){let a=i/S2*Math.PI*2,b=(i+1)/S2*Math.PI*2;coeur(v3(0,0,.44),v3(a,.32,-.36),v3(b,.32,-.36));coeur(v3(b,.32,-.36),v3(a,.32,-.36),v3(0,0,-.3));if(i%2)coeur(v3(0,0,.56),v3(a,.05,.33),v3(b+.7,.05,.33))}
  let noyau=P.length/3,l=[]
  for(let i=0;i<8;i++){let n=6+2*i,h=i/7;for(let j=0;j<n;j++)l.push([h,(j+(i%2)*.5+r(-.16,.16))/n*Math.PI*2,n])}
  for(let k=l.length-1;k>0;k--){let j=Math.floor(r(0,k+1));[l[k],l[j]]=[l[j],l[k]]}
  l.forEach(([h,a,n],j)=>{let R=(.11+.39*h)+r(-.035,.035)*(.4+h),y=.4-.74*h+r(-.015,.015),o=v3(a,R*.34,y+.12),b=v3(a+r(-.14,.14),R,y-.12-.05*h+r(-.03,.03)),t=new T.Vector3(Math.cos(a),0,-Math.sin(a)),W=Math.max(.05,Math.PI*R/n*r(.84,1.06)),m=o.clone().lerp(b,.5);m.y-=.03
   let k=[o,m.clone().addScaledVector(t,W),b,m.clone().addScaledVector(t,-W)],e=new T.Vector3(Math.sin(a),.75,Math.cos(a)).normalize()
   for(let z of [0,1,2,0,2,3,0,2,1,0,3,2]){P.push(k[z].x,k[z].y,k[z].z);F.push((o.x-k[z].x)/2,(o.y-k[z].y)/2,(o.z-k[z].z)/2,code(j/l.length,z)/32767);let q=z===1?.5:z===3?-.5:0;N.push(e.x+t.x*q,e.y,e.z+t.z*q)}})
  let e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setAttribute('normal',new T.Float32BufferAttribute(N,3));e.setAttribute('brin',new T.BufferAttribute(Int16Array.from(F,x=>Math.round(x*32767)),4,true));e.userData={noyau,total:P.length/3};touffes.push(e);return e
 }
 const hsl={},rose=new T.Color('#f59883').getHex(),givre=new T.Color('#e4faff').getHex(),roux=new Set(['#b8662f','#7d4a33'].map(c=>new T.Color(c).getHex())),vegetal=c=>{c.getHSL(hsl);return hsl.h>.17&&hsl.h<.52&&hsl.s>.2&&hsl.l<.62||c.getHex()===rose||roux.has(c.getHex())}
 let modeles=null
 // Ce qui reste des anciennes formes à facettes : rochers taillés, galets, mousse, touffes et fougères, selon la taille et la couleur.
 // Un petit galet n'est de la pierre que s'il en a la couleur.
 const minerale=o=>{o.material.color.getHSL(hsl);return !o.instanceColor&&(hsl.s<.3||hsl.h>.03&&hsl.h<.15&&hsl.s<.55)}
 const neige=o=>{o.material.color.getHSL(hsl);return !o.instanceColor&&hsl.l>.8}
 function tailler(racine){
  let O4=ornements144,l=[],tour=new T.Matrix4();racine.traverse(o=>{if(o.isInstancedMesh&&(o.geometry===O4.marguerite||o.geometry===O4.dahlia||o.geometry===O4.tulipe))o.castShadow=false;if(o.isInstancedMesh&&o.geometry===low&&o.material.isMeshStandardMaterial&&!o.material.userData.coat&&!o.tree72&&o.parent!==actors&&!o.parent.userData.rig35)l.push(o)})
  for(let o of l){
   let lots=new Map()
   for(let j=0;j<o.count;j++){
    o.getMatrixAt(j,mat4);let e=mat4.elements,x=Math.hypot(e[0],e[1],e[2]),y=Math.hypot(e[4],e[5],e[6]),z=Math.hypot(e[8],e[9],e[10]),m=Math.max(x,y,z),h=Math.abs(Math.floor(e[12]*41.3+e[14]*67.7+e[13]*13)),g,a=0
    c.copy(o.material.color);if(o.instanceColor){o.getColorAt(j,c2);c.multiply(c2)}
    if(m<.1&&!vegetal(c))g=low
    else if(vegetal(c)&&z>x*2.4&&z>y*2.4)g=O4.fronde
    else if(vegetal(c)&&m<.95&&y>x*.7){g=O4.pousse;a=h}
    else if(m>3.2){g=O4.rocher[h%3];a=h%7}
    else if(m>1.7){g=O4.bloc[h%2];a=h%7}
    else if(m>.8){g=O4.caillou[h%2];a=h%7}
    else g=O4.galet
    if(a)mat4.multiply(tour.makeRotationY(a));let q=lots.get(g);if(!q)lots.set(g,q=[]);q.push([mat4.clone(),j])}
   for(let [g,q] of lots){let pierre=g===O4.caillou[0]||g===O4.caillou[1]||O4.bloc.includes(g)||O4.rocher.includes(g)||g===O4.galet&&minerale(o),m=new T.InstancedMesh(g,pierre&&!neige(o)?roche150.matiere(o.material):o.material,q.length);q.forEach(([M,j],i)=>{m.setMatrixAt(i,M);if(o.instanceColor){o.getColorAt(j,c2);m.setColorAt(i,c2)}});m.castShadow=o.castShadow&&g!==O4.pousse&&g!==O4.fronde;m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);m.visible=o.visible;m.computeBoundingSphere();o.parent.add(m)}
   o.parent.remove(o)}
 }
 function feuillages(racine=world){
  let [T1,T3,T2]=modeles??=[touffe(),touffe(80,1.1),sapin()],faits=0,l=[]
  racine.traverse(o=>{if(o.isInstancedMesh&&(o.geometry===low||o.geometry===cone)&&o.material.isMeshStandardMaterial&&!o.material.userData.coat&&!o.material.transparent)l.push(o)})
  for(let o of l){
   if(o.parent===actors||o.parent.userData.rig35)continue
   let bon=[],reste=[],pine=o.geometry===cone,grand=0
   for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat4);let e=mat4.elements,x=Math.hypot(e[0],e[1],e[2]),y=Math.hypot(e[4],e[5],e[6]);c.copy(o.material.color);if(o.instanceColor){o.getColorAt(j,c2);c.multiply(c2)};if(!pine)grand=Math.max(grand,x);(((pine&&c.getHex()===givre&&x<4)||vegetal(c))&&(pine?x>.42&&y>(racine===world?.42:1)&&y<x*2.6:x>.38&&y>.26)?bon:reste).push(j)}
   if(!bon.length)continue;faits+=bon.length
   let geo=pine?T2:grand>.95?T1:T3;let decoupe=bon.length*geo.attributes.position.count>40000;if(!reste.length&&!decoupe){o.geometry=geo;o.material=habiller(o.material,pine);o.computeBoundingSphere?.();doser(o);continue}
   let extrait=(ids,g)=>{let m=new T.InstancedMesh(g,g===geo?habiller(o.material,pine):o.material,ids.length);ids.forEach((j,i)=>{o.getMatrixAt(j,mat4);m.setMatrixAt(i,mat4);if(o.instanceColor){o.getColorAt(j,c2);m.setColorAt(i,c2)}let arbre=o.tree72?.[j];if(arbre){(m.tree72??=[])[i]=arbre;let q=arbre.parts.find(q=>q[0]===o&&q[1]===j);if(q){q[0]=m;q[1]=i}}});m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);m.computeBoundingSphere();doser(m);o.parent.add(m)}
   if(decoupe){let z=new Map();for(let j of bon){o.getMatrixAt(j,mat4);let k=carre(mat4.elements[12],mat4.elements[14]);(z.get(k)||z.set(k,[]).get(k)).push(j)}let petits=[];for(let ids of z.values())if(ids.length*geo.attributes.position.count>12000)extrait(ids,geo);else petits.push(...ids);if(petits.length)extrait(petits,geo)}else extrait(bon,geo)
   if(reste.length)extrait(reste,o.geometry);o.parent.remove(o)
  }
  tailler(racine)
  racine.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.geometry===low&&o.material.isMeshStandardMaterial&&!o.material.userData.coat&&o.scale.x>.42&&vegetal(c.copy(o.material.color))){o.geometry=o.scale.x>.95?T1:T3;o.material=habiller(o.material);doser(o);faits++}})
  return faits
 }
 // Petits animaux : les morceaux qui bougent ensemble ne font plus qu'un, avec les mêmes couleurs et le même plumage.
 const formes=new Map()
 function souder(parent,liste,nom,rug){
  let base=liste[0],k=nom+liste.map(o=>o.material.color.getHexString()).join(),r=formes.get(k)
  if(!r){
   let P=[],N=[],K=[],V=[],I=[]
   for(let o of liste){let m=new T.Matrix4(),a=o.geometry,ap=a.attributes.position,an=a.attributes.normal,n0=P.length/3,q=o;while(q&&q!==parent){q.updateMatrix();m.premultiply(q.matrix);q=q.parent}nm.getNormalMatrix(m);let e=m.elements,x=Math.hypot(e[0],e[1],e[2]),y=Math.hypot(e[4],e[5],e[6]),z=Math.hypot(e[8],e[9],e[10])
    for(let i=0;i<ap.count;i++){v.fromBufferAttribute(ap,i);V.push(v.x*x,v.y*y,v.z*z);v.applyMatrix4(m);P.push(v.x,v.y,v.z);v.fromBufferAttribute(an,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);K.push(o.material.color.r,o.material.color.g,o.material.color.b)}
    if(a.index)for(let i=0;i<a.index.count;i++)I.push(n0+a.index.getX(i));else for(let i=0;i<ap.count;i++)I.push(n0+i)}
   let g=new T.BufferGeometry();for(let [n,t] of [['position',P],['normal',N],['color',K],['vo110',V]])g.setAttribute(n,new T.Float32BufferAttribute(t,3));g.setIndex(I);g.computeBoundingSphere()
   let source=liste.find(o=>o.material.onBeforeCompile!==T.Material.prototype.onBeforeCompile)?.material||base.material,mk='m'+source.customProgramCacheKey()+(rug??source.roughness),mat=formes.get(mk)
   if(!mat){mat=source.clone();mat.color.set('#fff');mat.vertexColors=true;if(rug)mat.roughness=rug;let c0=source.onBeforeCompile,cl=source.customProgramCacheKey();mat.onBeforeCompile=(sh,R)=>{c0.call(source,sh,R);sh.vertexShader='attribute vec3 vo110;\n'+sh.vertexShader.replace('vO=transformed*vec3(','vO=vo110*vec3(')};mat.customProgramCacheKey=()=>cl+'§soude';formes.set(mk,mat)}
   r=[g,mat];formes.set(k,r)}
  let f=new T.Mesh(r[0],r[1]);f.castShadow=base.castShadow;f.receiveShadow=base.receiveShadow;return f
 }
 function animaux(){
  let oiseaux=[];world.traverse(o=>{if(o.userData.wings)oiseaux.push(o)})
  for(let o of oiseaux){let l=o.children.filter(m=>m.isMesh&&!m.children.length&&m.material.userData.coat);if(l.length<3)continue;let f=souder(o,l,'oiseau');l.forEach(m=>o.remove(m));o.add(f)}
  if(typeof flutter!=='undefined')for(let f of flutter)for(let w of f.children.slice(0,2)){
   if(!w.isMesh||w.children.length!==2)continue
   let g=new T.Group();g.position.copy(w.position);let l=[w,...w.children],ech=w.scale.clone(),rot=w.rotation.clone(),pos0=w.position.clone();w.position.set(0,0,0);w.rotation.set(0,0,0);w.scale.set(1,1,1);let p=w.parent,j=p.children.indexOf(w);p.remove(w);let faux=new T.Group();faux.add(w);let n=souder(faux,l,'aile'+j,.86);w.children.slice().forEach(c=>w.remove(c));faux.remove(w);w.geometry=n.geometry;w.material=n.material;w.position.copy(pos0);w.rotation.copy(rot);w.scale.copy(ech);p.children.splice(j,0,w);w.parent=p}
 }
 // Plantes identiques dispersées dans plusieurs lots : un seul lot par forme et par matière.
 function regrouper(g){
  let lots=new Map();for(let o of g.children)if(o.isInstancedMesh&&!o.tree72&&!o.userData.dyn&&!o.userData.fusion110&&o.visible&&!o.children.length&&o.layers.mask===1&&!Array.isArray(o.material)&&!o.material.transparent&&!o.material.userData?.coat&&o.frustumCulled&&Object.values(mats).includes(o.material)){let k=[o.geometry.uuid,o.material.uuid,o.castShadow,o.receiveShadow,o.renderOrder].join();(lots.get(k)||lots.set(k,[]).get(k)).push(o)}
  for(let l of lots.values()){if(l.length<2||l.some(o=>o.position.lengthSq()||o.rotation.x||o.rotation.y||o.rotation.z||o.scale.x!==1))continue
   let a=l[0],nb=a.geometry.attributes.position.count,n=l.reduce((s,o)=>s+o.count,0),couleurs=l.some(o=>o.instanceColor),z=new Map()
   for(let o of l)for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat4);let k=n*nb>30000?carre(mat4.elements[12],mat4.elements[14]):'';(z.get(k)||z.set(k,[]).get(k)).push([o,j])}
   let gardes=[],petits=[];for(let q of z.values())if(q.length*nb>9000)gardes.push(q);else petits.push(...q);if(petits.length)gardes.push(petits);if(gardes.length>=l.length)continue
   for(let q of gardes){let m=new T.InstancedMesh(a.geometry,a.material,q.length);q.forEach(([o,j],i)=>{o.getMatrixAt(j,mat4);m.setMatrixAt(i,mat4);if(couleurs){o.instanceColor?o.getColorAt(j,c2):c2.set('#fff');m.setColorAt(i,c2)}});m.castShadow=a.castShadow;m.receiveShadow=a.receiveShadow;m.renderOrder=a.renderOrder;m.computeBoundingSphere();g.add(m)}
   for(let o of l)g.remove(o)}
 }
 // Une matière partagée entre objets seuls et objets groupés changerait de programme à chaque objet :
 // chaque usage reçoit son double, qui suit en direct toutes les valeurs de l'original.
 let nDoubles=0;const doubles=new WeakMap(),usages=new WeakMap()
 function dedoubler(racine){racine.traverse(o=>{let m=o.material;if(!o.isMesh||!m?.isMaterial)return
  // Halos et plans transparents : une seule passe suffit, le résultat est le même.
  if(m.transparent&&m.side===T.DoubleSide&&!m.forceSinglePass&&(m.blending===T.AdditiveBlending||/Plane|Circle|Ring/.test(o.geometry?.type)))m.forceSinglePass=true
  if(m.isShaderMaterial)return
  let k=(o.isInstancedMesh?1:0)+(o.instanceColor?2:0),r=m.double110||m;if(r.double110)return
  let u=usages.get(r);if(!u)usages.set(r,u=k+1);if(u===k+1){if(m!==r)o.material=r;return}
  let d=doubles.get(r);if(!d)doubles.set(r,d={});if(!d[k]){let n=Object.create(r,{id:{value:1e7+ ++nDoubles},uuid:{value:T.MathUtils.generateUUID(),writable:true},_listeners:{value:undefined,writable:true},double110:{value:r}});d[k]=n}o.material=d[k]})}
 function tout(){
  let t=performance.now(),gain=0,feuilles=eco63()?0:feuillages(),exclus=new Set([fronts[0],actors,hero,buddy])
  let visite=g=>{
   if(exclus.has(g)||g.userData.rig35||g.userData.limbs||g.isInstancedMesh)return
   let l=g.children.filter(o=>o.isInstancedMesh&&!o.tree72&&!o.userData.coat&&simple(o.material)&&!o.children.length&&o.layers.mask===1&&o.visible&&!o.userData.dyn)
   if(l.length>2)gain+=fondre(g,l)
   if(g!==world)regrouper(g)
   for(let o of [...g.children])if(o.children.length)visite(o)
  }
  world.sommet110=actors.sommet110=true;visite(world);try{animaux()}catch(e){console.warn(e)}
  // Montagnes de l'horizon : seules celles qu'on regarde sont calculées.
  let loin=[];world.traverse(o=>{if(o.isInstancedMesh&&!o.tree72&&!o.castShadow&&!o.children.length&&!o.material.transparent&&o.parent!==world&&!o.userData.dyn&&o.parent!==actors&&!o.parent.userData.rig35&&o.count>40&&o.count*(o.geometry.index?.count||0)/3>9000)loin.push(o)})
  for(let o of loin){o.computeBoundingSphere();if(o.boundingSphere.radius<45)continue
   let z=new Map();for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat4);let e=mat4.elements,k=Math.floor((Math.atan2(e[14],e[12])+Math.PI)/Math.PI*5);(z.get(k)||z.set(k,[]).get(k)).push(j)}
   for(let ids of z.values()){let m=new T.InstancedMesh(o.geometry,o.material,ids.length);ids.forEach((j,i)=>{o.getMatrixAt(j,mat4);m.setMatrixAt(i,mat4);if(o.instanceColor){o.getColorAt(j,c2);m.setColorAt(i,c2)}});m.receiveShadow=o.receiveShadow;m.renderOrder=o.renderOrder;m.visible=o.visible;m.layers.mask=o.layers.mask;m.position.copy(o.position);m.quaternion.copy(o.quaternion);m.scale.copy(o.scale);m.computeBoundingSphere();o.parent.add(m)}
   o.parent.remove(o)}
  affiner()
  // La forme du feuillage est partagée : un lot regroupé doit aussi régler sa quantité de feuilles,
  // sinon il garde celle du dernier arbre dessiné et clignote d'une image à l'autre.
  world.traverse(o=>{if(o.isMesh&&o.geometry.userData.noyau&&!Object.hasOwn(o,'onBeforeRender'))doser(o)})
  if(dense<1)densite(dense)
  return {gain,feuilles,ms:Math.round(performance.now()-t)}
 }
 // Ombres des personnages : seules les grosses formes en portent une.
 function alleger(root){
  let l=[];root.traverse(o=>{if(o.isInstancedMesh&&o.castShadow){let r=0;for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat4);let e=mat4.elements;r=Math.max(r,Math.hypot(e[0],e[1],e[2])*Math.hypot(e[4],e[5],e[6]))}l.push([r,o])}else if(o.isMesh&&o.castShadow&&!o.isInstancedMesh){let s=o.scale;l.push([s.x*s.y*.6,o])}})
  l.sort((a,b)=>b[0]-a[0]);l.slice(4).forEach(([,o])=>o.castShadow=false)
 }
 return {tout,alleger,densite,dedoubler,feuillages,habiller,touffe:()=>(modeles??=[touffe(),touffe(80,1.1),sapin()])[0]}
})()
