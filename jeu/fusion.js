// Décor fixe fusionné par matière : dix fois moins d'ordres d'affichage.
const fusion110=(()=>{
 const T=THREE,vivants=new Set([leaf,'#76b941','#4ea352','#9ac743','#f59883','#539840','#72aa47','#80b54a','#adc849','#377858','#459562','#73b457','#ffdb83'].map(c=>mats[c]).filter(Boolean))
 const bons=new Map(),mat4=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),c=new T.Color(),c2=new T.Color()
 const simple=m=>m?.isMeshStandardMaterial&&!Array.isArray(m)&&!m.map&&!m.transparent&&!m.userData.coat&&!m.userData.sol110&&!vivants.has(m)&&m.metalness===0&&m.emissive.getHex()===0&&!m.vertexColors&&m.colorWrite&&m.visible&&m.side===T.FrontSide&&!m.alphaTest&&m.opacity===1&&!m.flatShading
 const cle=m=>m.customProgramCacheKey().length+'§'+m.customProgramCacheKey()+'§'+m.roughness
 function matiere(m){let k=cle(m);if(!bons.has(k)){let n=m.clone();n.color.set('#fff');n.vertexColors=true;n.onBeforeCompile=(sh,r)=>{m.onBeforeCompile.call(m,sh,r);sh.vertexShader=sh.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb*=vColor.rgb;')};let d=m.customProgramCacheKey();n.customProgramCacheKey=()=>d+'§f';bons.set(k,n)}return bons.get(k)}
 function fondre(g,liste){
  let lots=new Map();for(let o of liste){let k=cle(o.material)+o.castShadow+o.receiveShadow;(lots.get(k)||lots.set(k,[]).get(k)).push(o)}
  let gain=0
  for(let l of lots.values()){
   if(l.length<2)continue
   let nv=0,ni=0;for(let o of l){let a=o.geometry,k=o.isInstancedMesh?o.count:1;nv+=a.attributes.position.count*k;ni+=(a.index?a.index.count:a.attributes.position.count)*k}
   if(nv>900000)continue
   let P=new Float32Array(nv*3),N=new Float32Array(nv*3),K=new Uint8Array(nv*3),I=new Uint32Array(ni),p=0,q=0
   for(let o of l){let a=o.geometry,ap=a.attributes.position,an=a.attributes.normal,n=ap.count,ix=a.index;o.updateMatrix()
    for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
     if(o.isInstancedMesh){o.getMatrixAt(j,mat4);mat4.premultiply(o.matrix)}else mat4.copy(o.matrix)
     nm.getNormalMatrix(mat4);c.copy(o.material.color);if(o.instanceColor){o.getColorAt(j,c2);c.multiply(c2)}
     let r=Math.round(Math.sqrt(Math.min(1,c.r))*255),ve=Math.round(Math.sqrt(Math.min(1,c.g))*255),b=Math.round(Math.sqrt(Math.min(1,c.b))*255),retourne=mat4.determinant()<0
     for(let i=0;i<n;i++){let t=(p+i)*3;v.fromBufferAttribute(ap,i).applyMatrix4(mat4);P[t]=v.x;P[t+1]=v.y;P[t+2]=v.z;v.fromBufferAttribute(an,i).applyMatrix3(nm).normalize();N[t]=v.x;N[t+1]=v.y;N[t+2]=v.z;K[t]=r;K[t+1]=ve;K[t+2]=b}
     let m=ix?ix.count:n;for(let i=0;i<m;i+=3){let x=ix?ix.getX(i):i,y=ix?ix.getX(i+1):i+1,z=ix?ix.getX(i+2):i+2;I[q]=p+x;I[q+1]=p+(retourne?z:y);I[q+2]=p+(retourne?y:z);q+=3}
     p+=n}}
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(P,3));geo.setAttribute('normal',new T.BufferAttribute(N,3));geo.setAttribute('color',new T.BufferAttribute(K,3,true));geo.setIndex(new T.BufferAttribute(I,1));geo.computeBoundingSphere()
   let f=new T.Mesh(geo,matiere(l[0].material));f.castShadow=l[0].castShadow;f.receiveShadow=l[0].receiveShadow;f.userData.fusion110=true
   for(let o of l)g.remove(o);g.add(f);gain+=l.length-1
  }
  return gain
 }
 function tout(){
  let t=performance.now(),gain=0,exclus=new Set([fronts[0],actors,hero,buddy])
  let visite=g=>{
   if(exclus.has(g)||g.userData.rig35||g.userData.limbs||g.isInstancedMesh)return
   let l=g.children.filter(o=>o.isInstancedMesh&&!o.tree72&&!o.userData.coat&&simple(o.material)&&!o.children.length&&o.layers.mask===1&&o.visible&&!o.userData.dyn)
   if(l.length>2)gain+=fondre(g,l)
   for(let o of [...g.children])if(o.children.length)visite(o)
  }
  visite(world);return {gain,ms:Math.round(performance.now()-t)}
 }
 // Ombres des personnages : seules les grosses formes en portent une.
 function alleger(root){
  let l=[];root.traverse(o=>{if(o.isInstancedMesh&&o.castShadow){let r=0;for(let j=0;j<o.count;j++){o.getMatrixAt(j,mat4);let e=mat4.elements;r=Math.max(r,Math.hypot(e[0],e[1],e[2])*Math.hypot(e[4],e[5],e[6]))}l.push([r,o])}else if(o.isMesh&&o.castShadow&&!o.isInstancedMesh){let s=o.scale;l.push([s.x*s.y*.6,o])}})
  l.sort((a,b)=>b[0]-a[0]);l.slice(4).forEach(([,o])=>o.castShadow=false)
 }
 return {tout,alleger}
})()
