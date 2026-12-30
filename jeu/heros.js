// Le héros en détail : un corps d'une seule pièce (os d'épaule, coude, poignet, hanche, genou et cheville),
// un vrai visage, des cheveux en mèches et des étoffes tissées. Les tenues et les chapeaux sont choisis dans garderobe.js.
const heros150=(()=>{
 const PI=Math.PI,sin=Math.sin,cos=Math.cos,abs=Math.abs,max=Math.max,min=Math.min,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
 const li=(a,b,k)=>a+(b-a)*k,doux=(a,b,x)=>{let k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)},bosse=(x,s)=>Math.exp(-x*x/(2*s*s))
 const teintes=new Map(),coul=c=>{if(c.isColor)return c;let q=teintes.get(c);if(!q)teintes.set(c,q=new T.Color(c));return q},mel=(a,b,k)=>coul(a).clone().lerp(coul(b),clamp(k,0,1))
 let graine=7;const al=()=>(graine=graine*16807%2147483647)/2147483647,semer=n=>graine=n
 // Matières : le premier nombre de l'attribut aM choisit le grain dessiné par le shader.
 const PEAU=0,TOILE=1,POIL=2,CUIR=3,PAILLE=4,TRICOT=5,METAL=6,LISSE=7,JEAN=8,FOURRURE=9
 // grain150 rend x : relief, y : clarté, z : rugosité, w : métal.
 const GRAIN=`varying vec4 vM150;varying vec3 vR150;
 float h150(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n150(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h150(i),h150(i+vec2(1.,0.)),f.x),mix(h150(i+vec2(0.,1.)),h150(i+1.),f.x),f.y);}
 float net150(vec2 q){return clamp(1.35-max(fwidth(q.x),fwidth(q.y))*1.7,0.,1.);}
 vec4 grain150(){int m=int(vM150.x+.5);vec2 u=vM150.yz;vec3 r=vR150;float gros=n150(vec2(r.x+r.z*.7,r.y)*11.)*.6+n150(vec2(r.x-r.z,r.y)*27.)*.4;
  if(m==0){float p=n150(vec2(r.x+r.z,r.y)*230.),k=net150(r.xy*230.);return vec4(p*.00022*k,1.07+.05*gros,.6,0.);}
  if(m==1){vec2 q=u*250.;float k=net150(q),a=sin(q.x*3.14159),b=sin(q.y*3.14159),c=mod(floor(q.x)+floor(q.y),2.);float t=mix(abs(a),abs(b),c);return vec4(t*.0007*k+gros*.004,mix(.965,.87+.18*t,k)*(.93+.14*gros)*(.96+.08*mix(.5,h150(floor(q*vec2(1.,.12))),k)),.9,0.);}
  if(m==2){float s=n150(vec2(u.x*15.,u.y*1.3))*.55+n150(vec2(u.x*37.,u.y*2.1+4.))*.45;return vec4(s*.0052,.56+.84*s,.46+.16*(1.-s),0.);}
  if(m==3){float k=net150(u*70.),p=n150(u*70.)*.6+n150(u*150.)*.4;return vec4(p*.0014*k,.86+.13*p+.12*(gros-.5),.55+.16*p,0.);}
  if(m==4){vec2 q=u;float l=floor(q.y),f=fract(q.y),k=net150(u);float t=fract(q.x*.5+f*(mod(l,2.)<.5?.55:-.55)),b=sin(t*3.14159)*sin(f*3.14159);return vec4(b*.0052*k,mix(.93,.66+.42*sqrt(max(b,0.)),k)*(.9+.2*h150(vec2(l,floor(q.x*.5)))*k+.1*(1.-k)),.8,0.);}
  if(m==5){vec2 q=u*vec2(46.,58.);float k=net150(q),x=abs(fract(q.x)-.5),f=fract(q.y+x*1.1),b=sin(f*3.14159)*(1.-smoothstep(.3,.5,x)*.75)*smoothstep(0.,.1,x+.03);return vec4(b*.0042*k,mix(.9,.68+.38*b,k)*(.95+.1*gros),.95,0.);}
  if(m==6)return vec4(gros*.0006,.92+.12*gros,.3+.12*gros,.72);
  if(m==7)return vec4(0.,1.,.32,0.);
  if(m==8){vec2 q=u*105.;float k=net150(q),t=abs(fract((q.x+q.y)*.5)-.5)*2.;return vec4(t*.001*k+gros*.003,mix(.95,.8+.28*t,k)*(.86+.26*gros),.88,0.);}
  float p=n150(u*vec2(95.,60.))*.5+n150(u*vec2(210.,130.))*.5;return vec4(p*.009,.74+.42*p,.97,0.);}
 vec4 g150;
`
 const tisser=()=>{let m=new T.MeshStandardMaterial({roughness:.9,vertexColors:true,side:T.DoubleSide,envMapIntensity:.8});m.defines={...m.defines,LISSE110:''};m.userData={coat:'heros'}
  m.onBeforeCompile=s=>{s.vertexShader='attribute vec4 aM;varying vec4 vM150;varying vec3 vR150;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvM150=aM;vR150=position;')
   s.fragmentShader=GRAIN+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ng150=grain150();diffuseColor.rgb*=g150.y*vM150.w;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=g150.z;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=g150.w;')
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 {vec3 p1=dFdx(-vViewPosition),p2=dFdy(-vViewPosition),r1=cross(p2,normal),r2=cross(normal,p1);float d1=dot(p1,r1);vec3 gr=sign(d1)*(clamp(dFdx(g150.x),-.004,.004)*r1+clamp(dFdy(g150.x),-.004,.004)*r2);vec3 nn=abs(d1)*normal-gr*faceDirection;if(dot(nn,nn)>0.)normal=normalize(nn);}`)
    // La lumière traverse un peu la peau et accroche une bande brillante sur les cheveux.
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 #if NUM_DIR_LIGHTS>0
 {vec3 L=directionalLights[0].direction,W=normalize(vViewPosition);float nl=dot(normal,L);
  if(vM150.x<.5)reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*vec3(.16,.07,.05)*exp(-nl*nl*9.);
  else if(abs(vM150.x-2.)<.5){vec3 H=normalize(L+W),t=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz-normal*dot((viewMatrix*vec4(0.,1.,0.,0.)).xyz,normal));float th=dot(t,H)+(g150.y-1.)*.22;reflectedLight.directSpecular+=directionalLights[0].color*(diffuseColor.rgb*.5+.035)*pow(max(0.,1.-th*th),34.)*smoothstep(-.1,.5,nl)*.42;}}
 #endif`)}
  m.customProgramCacheKey=()=>'heros150';return m}
 const matPeau=tisser(),matFixe=tisser()

 // ---------- Atelier : chaque forme est une grille, avec couleur, matière et os
 // Les villageois sont nombreux : leurs formes ont moins de facettes que celles du héros.
 let leger=false
 function atelier(){
  let P=[],N=[],C=[],M=[],SI=[],SW=[],I=[]
  // f(u,v) rend [x,y,z,couleur?,ombre?,uu?,vv?]. u tourne vers la droite du héros, v descend.
  function grille(nu,nv,f,o={}){
   if(leger&&!o.fixe)nu=max(5,Math.round(nu*.62))
   let b=P.length/3,c0=coul(o.c||'#ffffff'),m=o.m??TOILE,p=[],L=0
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){let q=f(i/nu,j/nv,i,j),c=q[3]?coul(q[3]):c0;p.push(q);P.push(q[0],q[1],q[2]);C.push(c.r,c.g,c.b);M.push(m,q[5]??i/nu*(o.ru||1),q[6]??j/nv*(o.rv||1),q[4]??1)
    let w=o.w?o.w(q[0],q[1],q[2],i/nu,j/nv):[[0,1]];for(let k=0;k<4;k++){SI.push(w[k]?.[0]||0);SW.push(w[k]?.[1]||0)}}
   let S=new Map(),cle=q=>Math.round(q[0]*2e4)+','+Math.round(q[1]*2e4)+','+Math.round(q[2]*2e4),A=V(),B_=V(),n=V(),tri=(x,y,z)=>{let X=p[x],Y=p[y],Z=p[z];A.set(Y[0]-X[0],Y[1]-X[1],Y[2]-X[2]);B_.set(Z[0]-X[0],Z[1]-X[1],Z[2]-X[2]);n.crossVectors(A,B_);if(n.lengthSq()<1e-18)return;I.push(b+x,b+y,b+z);for(let q of [X,Y,Z]){let k=cle(q),s=S.get(k);s?s.add(n):S.set(k,n.clone())}}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let a=j*(nu+1)+i,e=a+1,c=a+nu+1,d=c+1;if(o.inv){tri(a,e,c);tri(e,d,c)}else{tri(a,c,e);tri(e,c,d)}}
   for(let q of p){let s=S.get(cle(q));if(s&&s.lengthSq()>0)n.copy(s).normalize();else n.set(0,1,0);N.push(n.x,n.y,n.z)}
  }
  // Un tube le long d'une courbe. r(t) rend [épaisseur vers « haut », largeur].
  function tube(pts,r,o={}){
   let cv=pts.length>2?new T.CatmullRomCurve3(pts.map(p=>p.isVector3?p:V(...p)),false,'centripetal'):new T.LineCurve3(...pts.map(p=>p.isVector3?p:V(...p))),nv=leger?max(2,Math.round((o.nv||10)*.6)):o.nv||10,nu=o.nu||8,R=[],n0=null,L=cv.getLength()
   for(let j=0;j<=nv;j++){let t=j/nv,p=cv.getPoint(t),g=cv.getTangent(t),h=o.haut?(typeof o.haut==='function'?o.haut(p,t):o.haut.clone()):n0||(abs(g.y)<.8?V(0,1,0):V(0,0,1));h.addScaledVector(g,-h.dot(g));if(h.lengthSq()<1e-8)h.copy(n0||V(1,0,0));h.normalize();if(o.tord)h.applyAxisAngle(g,o.tord*t);n0=o.tord?n0:h.clone();R.push([p,h,V().crossVectors(g,h)])}
   let bouts=o.bouts!==false,k=bouts?2:0
   grille(nu,nv+k,(u,v,i,jj)=>{let j=bouts?clamp(jj-1,0,nv):jj,ferme=bouts&&(jj===0||jj===nv+k),t=j/nv,[p,h,b]=R[j],q=r(t,u),[e,l]=Array.isArray(q)?q:[q,q],a=u*2*PI,x=ferme?0:cos(a)*e,y=ferme?0:-sin(a)*l,c=o.teinte?.(t,u);return [p.x+h.x*x+b.x*y,p.y+h.y*x+b.y*y,p.z+h.z*x+b.z*y,c,o.ombre?.(t,u),o.uv==='poil'?u+(o.decale||0):u*(o.ru||.2),t*(o.rv||L)]},o)
  }
  const e_=new T.Euler(),q_=V()
  function boule(x,y,z,a,b,c,co,m=TOILE,o={}){let rot=o.rot;grille(o.nu||16,o.nv||10,(u,v)=>{let t=u*2*PI,f=v*PI,k=o.f?o.f(t,f):1;q_.set(a*sin(f)*sin(t)*k,b*cos(f)*k,c*sin(f)*cos(t)*k);if(rot)q_.applyEuler(e_.set(...rot));return [x+q_.x,y+q_.y,z+q_.z,o.teinte?.(t,f),o.ombre,u*(a+c)*3,v*b*3]},{c:co,m,w:o.w})}
  // Révolution : profil [[rayon,y]…] de haut en bas ; f(θ,v) module le rayon et la hauteur.
  function tour(pr,co,m,o={}){let nu=o.nu||48;grille(nu,pr.length-1,(u,v,i,j)=>{let t=u*2*PI,[r,y]=pr[j],[kr,dy]=o.f?.(t,j/(pr.length-1),j)||[1,0];return [(o.x||0)+r*kr*sin(t)*(o.ex||1),y+dy,(o.z||0)+r*kr*cos(t)*(o.ez||1),o.teinte?.(t,j),o.ombre?.(t,j),o.tours?u*o.tours:u*2*PI*.35,o.rangs?j/(pr.length-1)*o.rangs:v*.6]},{c:co,m,w:o.w})}
  function fin(os){if(!I.length)return null;let g=new T.BufferGeometry();for(let [n,t,k] of [['position',P,3],['normal',N,3],['color',C,3],['aM',M,4]])g.setAttribute(n,new T.Float32BufferAttribute(t,k));if(os){g.setAttribute('skinIndex',new T.Uint16BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(SW,4))}g.setIndex(I);g.boundingSphere=new T.Sphere(V(0,.8,0),1.5);return g}
  return {grille,tube,boule,tour,fin,get n(){return P.length/3}}
 }

 // ---------- Squelette. Os 0 : le buste ; puis, de chaque côté : bras, avant-bras, main, cuisse, tibia, pied.
 const EP=[.2,.602],L1=.142,L2=.138,DX1=.034,DX2=.018,HX=.1,HY=.35,GEN=.15,CHE=.13
 const os=(j,k)=>1+6*j+k,cote=j=>j?1:-1
 function squelette(root){
  let m=root.userData;if(m.os150)return m.os150
  let l=[m.a],inv=[new T.Matrix4()],pos0=(x,y,z=0)=>inv.push(new T.Matrix4().makeTranslation(-x,-y,-z))
  for(let j of [0,1]){let s=cote(j),{arm,leg}=m.limbs[j],restes=arm.children.filter(o=>!o.isMesh),av=group(arm),ma=group(av),ti=group(leg),pi_=group(ti)
   leg.position.x=s*HX;ti.position.y=-GEN;pi_.position.y=-CHE;for(let g of restes){ma.add(g);g.position.set(0,-.052,.018)}
   arm.userData.main=ma;arm.userData.av=av;leg.userData.ti=ti;leg.userData.pied=pi_
   l.push(arm,av,ma,leg,ti,pi_);pos0(s*EP[0],EP[1]);pos0(s*(EP[0]+DX1),EP[1]-L1);pos0(s*(EP[0]+DX1+DX2),EP[1]-L1-L2);pos0(s*HX,HY);pos0(s*HX,HY-GEN);pos0(s*HX,HY-GEN-CHE)}
  let sq=new T.Skeleton(l,inv),base=T.Object3D.prototype.updateMatrixWorld;m.os150=sq
  root.updateMatrixWorld=function(f){accorder(this);base.call(this,f)}
  return sq
 }
 // Juste avant chaque image : les épaules suivent le buste, coudes, genoux et chevilles se plient.
 const p_=V()
 function epaule(a,s,v=V()){return v.set(s*EP[0],EP[1],0).applyEuler(a.rotation).multiply(a.scale).add(a.position)}
 function accorder(root){
  let m=root.userData
  for(let {s,arm,leg} of m.limbs){
   let b=arm.userData,g=leg.userData,k=b.tire||1,ik=b.ik
   arm.position.copy(epaule(m.a,s,p_));b.av.position.set(ik?0:s*DX1,-L1*k,0);b.main.position.set(ik?0:s*DX2,-L2*k,0);b.av.rotation.x=-(b.coude??.2);b.main.rotation.x=ik?b.poignet:.06
   let r=leg.rotation.x,ass=g.droit?0:doux(.85,1.35,-r)*.1;g.ti.position.z=ass*.35;g.pied.position.z=ass*.3;let n=(g.genou||0)+ass;g.ti.rotation.x=n;g.pied.rotation.x=g.droit?.1:ass?-.12*ass:clamp(-(r+n)*.7,-.5,.5)
  }
 }
 // Marche et course : le coude et le genou accompagnent le balancement (appelé par step35).
 function pas(m,w,run,v,f,cycle){
  if(m.cape150){m.cape150.rotation.x=.03+.1*w+.42*run+(.02+.05*w)*sin(tick*(3+3*w)+m.phase);m.cape150.scale.z=1+.25*w}
  for(let {s,arm,leg} of m.limbs){let b=arm.userData;b.ik=false;b.tire=1;b.coude=cycle?.35:.2+w*(.2+.12*s*-v)+run*.95;leg.userData.droit=false;leg.userData.genou=cycle?.75+.45*s*v:max(0,s*f)*(.55+.5*run)+.05*w}
 }
 // Pose une main sur un point (repère du héros) : le coude se plie, le bras s'allonge à peine si c'est loin.
 const X_=V(),Y_=V(),Z_=V(),D_=V(),Q_=V(),M4=new T.Matrix4(),q1=new T.Quaternion()
 function main(root,j,x,y,z,k=1,poignet=.15){
  let m=root.userData,{s,arm}=m.limbs[j],b=arm.userData,l2=L2+.045,S0=epaule(m.a,s,V());D_.set(x,y,z).sub(S0)
  let d=max(.06,D_.length()),lim=(L1+l2)*.985,t=max(1,d/lim),a=L1*t,c=l2*t;D_.divideScalar(D_.length()||1)
  let u=(a*a-c*c+d*d)/(2*d),h=Math.sqrt(max(0,a*a-u*u));Q_.set(s*.75,-1,-.35);Q_.addScaledVector(D_,-Q_.dot(D_)).normalize()
  Y_.copy(D_).multiplyScalar(u).addScaledVector(Q_,h).normalize();let coude=Y_.clone().multiplyScalar(a);Z_.copy(D_).multiplyScalar(d).sub(coude).normalize();let ang=Math.acos(clamp(Z_.dot(Y_),-1,1))
  Z_.addScaledVector(Y_,-Z_.dot(Y_)).normalize();Y_.negate();X_.crossVectors(Y_,Z_);M4.makeBasis(X_,Y_,Z_);q1.setFromRotationMatrix(M4);arm.quaternion.slerp(q1,k)
  b.ik=true;b.poignet=poignet;b.tire=1+(t-1)*k;b.coude=li(b.coude??.2,ang,k)
 }
 function relacher(root){for(let {arm} of root.userData.limbs){let b=arm.userData;b.ik=false;b.tire=1;b.coude=.2;arm.scale.y=1;arm.rotation.set(0,0,0)}}

 // ---------- Tête
 const CY=1.045,RX=.352,RY=.342,RZ=.335,OX=.143,OY=.995
 function tete(t,f,nue){
  let sy=cos(f),r=Math.pow(max(0,sin(f)),.88),bas=max(0,-sy),x=RX*r*sin(t),z=RZ*r*cos(t),av=max(0,cos(t))
  x*=1-.2*bas*bas+.035*bosse(sy+.28,.22);z*=1-.1*bas*bas*(cos(t)<0?1.6:.5);let y=CY+RY*sy
  if(!nue&&av>0){z+=.026*bosse(abs(x)-.19,.07)*bosse(y-.915,.06)*av;z-=.02*(bosse(x-OX,.06)+bosse(x+OX,.06))*bosse(y-OY,.062);z+=.034*bosse(x,.019+.012*doux(.99,.92,y))*bosse(y-.93,.024)+.011*bosse(x,.017)*bosse(y-.975,.03);z+=.009*bosse(x,.05)*bosse(y-.852,.014)-.006*bosse(x,.05)*bosse(y-.828,.01)+.012*bosse(x,.06)*bosse(y-.775,.03)}
  return [x,y,z]
 }
 const devant=(x,y)=>{let f=Math.acos(clamp((y-CY)/RY,-1,1)),a=-1.5,b=1.5;for(let i=0;i<16;i++){let m=(a+b)/2;tete(m,f)[0]<x?a=m:b=m}return tete((a+b)/2,f)}
 function peindreTete(F,q){
  let peau=coul(q.peau),rose=mel(q.peau,'#e8584a',.56),ombre=mel(q.peau,'#a04a3a',.3)
  F.grille(100,leger?60:88,(u,v)=>{let s=u*2*PI-PI,t=s-.68*sin(s),p=tete(t,v*PI),[x,y,z]=p,c=peau;if(z>0){let j=bosse(abs(x)-.2,.05)*bosse(y-.9,.036)*.85+.2*bosse(x,.022)*bosse(y-.93,.02);c=mel(c,rose,j);c=mel(c,ombre,.42*(bosse(abs(x)-OX,.07)*bosse(y-OY-.055,.03))+.3*bosse(x,.03)*bosse(y-.899,.011))}return [x,y,z,c,1-.22*doux(.8,.7,y)]},{m:PEAU})
  // Oreilles : pavillon, ourlet et creux.
  for(let s of [-1,1]){F.grille(18,12,(u,v)=>{let a=u*2*PI,r=v,h=.062*r*(1-.18*sin(a)*(sin(a)<0?-1.1:.2)),e=.026*sin(min(1,r*1.06)*PI*.5)+(r<.75?-.018*(1-r/.75):.004);let y=.965+h*sin(a)*1.12,z=-.01+h*cos(a)*.72;return [s*(.342+(r>.99?-.02:.03-e*.2+(r>.55?.012*sin((r-.55)/.45*PI):-.012*(1-r/.55))+.16*max(0,-z)*.25)),y,z-.012,mel(q.peau,'#d8604c',.3*(1-r)+.12)]},{m:PEAU,inv:s>0})}
  // Cou
  F.grille(28,8,(u,v)=>{let a=u*2*PI,r=li(.098,.112,v*v);return [r*sin(a),li(.79,.62,v),-.015+r*.92*cos(a),peau,li(.72,.95,v)]},{m:PEAU})
 }
 // Œil : globe peint, paupière qui tourne, cils. Tout est à l'échelle d'une sphère unité.
 let imageOeil=null
 function oeilTex(){
  if(imageOeil)return imageOeil;let c=document.createElement('canvas');c.width=c.height=256;let x=c.getContext('2d'),g=x.createLinearGradient(0,40,0,210);g.addColorStop(0,'#c9b9ae');g.addColorStop(.35,'#f7efe6');g.addColorStop(1,'#fff8ef');x.fillStyle=g;x.fillRect(0,0,256,256)
  x.save();x.translate(128,130);x.scale(1,1.06);g=x.createRadialGradient(0,26,6,0,0,78);g.addColorStop(0,'#b9743f');g.addColorStop(.5,'#7b4427');g.addColorStop(.86,'#4a2519');g.addColorStop(1,'#26120e');x.fillStyle=g;x.beginPath();x.arc(0,0,78,0,7);x.fill()
  semer(91);x.lineWidth=1.6;for(let i=0;i<90;i++){let a=i/90*2*PI;x.strokeStyle=i%3?'rgba(233,164,98,'+(.1+.22*al())+')':'rgba(40,16,8,.3)';x.beginPath();x.moveTo(36*cos(a),36*sin(a));x.lineTo((58+12*al())*cos(a),(58+12*al())*sin(a));x.stroke()}
  x.fillStyle='#150a0a';x.beginPath();x.arc(0,0,37,0,7);x.fill();g=x.createLinearGradient(0,-80,0,10);g.addColorStop(0,'rgba(20,8,8,.75)');g.addColorStop(1,'rgba(20,8,8,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,78,0,7);x.fill();x.restore()
  x.fillStyle='#fffdf6';x.beginPath();x.ellipse(102,96,20,24,-.3,0,7);x.fill();x.globalAlpha=.85;x.beginPath();x.ellipse(160,164,10,11,0,0,7);x.fill();x.globalAlpha=1
  imageOeil=new T.CanvasTexture(c);imageOeil.colorSpace=T.SRGBColorSpace;imageOeil.anisotropy=4;return imageOeil
 }
 const globe=new T.SphereGeometry(1,28,20);{let p=globe.attributes.position,u=globe.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)*.5,.5+p.getY(i)*.5)}
 let matOeil=null;const matieresOeil=()=>matOeil??=Object.assign(new T.MeshStandardMaterial({map:oeilTex(),roughness:.16,emissive:'#fff',emissiveMap:oeilTex(),emissiveIntensity:.16}),{userData:{coat:'heros'},defines:{STANDARD:'',LISSE110:''}})
 function paupiere(q,bas){let F=atelier(),peau=mel(q.peau,'#b8583f',.3),cil='#2a1613'
  // Demi-coque dont le bord porte les cils ; elle bascule autour de l'axe des x.
  F.grille(22,8,(u,v)=>{let a=(u-.5)*PI,b=v*PI/2,r=1.07;return [r*sin(a),r*cos(a)*sin(b),r*cos(a)*cos(b),mel(peau,'#7a4034',(v<.08&&!bas?.55:0)+.3*doux(.5,1,v)+.3*doux(.6,1,abs(u-.5)*2))]},{m:PEAU,inv:true})
  if(!bas){F.tube(Array.from({length:9},(_,i)=>{let a=(i/8-.5)*PI*.94;return [1.09*sin(a),.01,1.09*cos(a)]}),t=>[.055+.045*sin(t*PI),.05+.02*sin(t*PI)],{c:cil,m:LISSE,nv:16,nu:7});for(let s of [-1,1])for(let i=0;i<3;i++){let a=s*(.84+i*.16);F.tube([[1.07*sin(a),.02,1.07*cos(a)],[1.2*sin(a),.05+.04*i,1.22*cos(a)+.08],[1.3*sin(a),.17+.06*i,1.3*cos(a)+.14]],t=>.05*(1-t*.9),{c:cil,m:LISSE,nv:4,nu:5})}}
  return F.fin()}
 function visageMobile(q){
  let sg={s:paupiere(q),b:paupiere(q,1)},F=atelier();for(let s of [1])F.tube([-1,-.45,.2,.8,1].map((k,i)=>[k*.062,.004+.016*cos(k*1.25),[-.016,-.003,.003,0,-.007][i]]),t=>[.007*sin(PI*(.1+.86*t))+.0018,.0125*sin(PI*(.14+.8*t))+.002],{c:q.cheveux==='#d9d5cf'?'#b9b1a8':mel(q.cheveux,'#1c1010',.25),m:POIL,uv:'poil',nv:12,haut:V(0,0,1)});sg.sourcil=F.fin()
  F=atelier();let lev=mel(q.peau,'#b03a3c',.62),sour=(t,k=1)=>[(t-.5)*.16,.05*Math.pow(abs(t-.5)*2,1.7)*k,-.02*Math.pow(abs(t-.5)*2,2)];F.tube([0,.12,.3,.5,.7,.88,1].map(t=>sour(t)),t=>[.0045*sin(PI*(.08+.84*t)),.0052*sin(PI*(.08+.84*t))],{c:mel(lev,'#5a1c22',.45),m:LISSE,nv:16,nu:7,haut:V(0,0,1)});F.tube([.22,.36,.5,.64,.78].map(t=>{let p=sour(t);return [p[0],p[1]-.0125,p[2]-.001]}),t=>[.0055*sin(PI*t)+.0005,.0072*sin(PI*t)+.0005],{c:lev,m:PEAU,nv:10,nu:7,haut:V(0,0,1)});sg.bouche=F.fin()
  // Bouche ouverte : fond sombre, dents, langue.
  F=atelier();F.grille(22,6,(u,v)=>{let a=u*2*PI,r=v,x=.05*r*cos(a),y=(sin(a)>0?.008:.036)*r*sin(a);return [x,y+.012*Math.pow(abs(x)/.05,1.7),-.016*Math.pow(abs(x)/.05,2)+(r>.99?-.004:.002),r>.8?lev:mel('#4a1418','#e0706c',y<-.012?doux(.012,.03,-y):0)]},{m:LISSE});F.grille(12,2,(u,v)=>{let x=(u-.5)*.066;return [x,.0045-.0095*v+.012*Math.pow(abs(x)/.05,1.7),.0035-.016*Math.pow(abs(x)/.05,2),'#fffaf0']},{m:LISSE});sg.ouverte=F.fin()
  return sg
 }

 // ---------- Cheveux
 const RAIE=[[0,1.215],[.45,1.2],[.85,1.13],[1.18,1.02],[1.36,.985],[1.5,1.03],[1.72,1.03],[1.95,.93],[2.4,.83],[PI,.8]]
 const table=(l,x)=>{for(let i=1;i<l.length;i++)if(x<=l[i][0]){let k=(x-l[i-1][0])/(l[i][0]-l[i-1][0]);k=k*k*(3-2*k);return li(l[i-1][1],l[i][1],k)}return l.at(-1)[1]}
 const phi=y=>Math.acos(clamp((y-CY)/RY,-1,1))
 function crane(t,f,e){let [x,y,z]=tete(t,f,1),h=max(0,cos(f));return V(x*(1+e/RX),CY+(y-CY)*(1+e/RY)+.028*h*h,z*(1+e/RZ))}
 const dehors=p=>V(p.x,(p.y-CY)*.8,p.z)
 function coiffure(F,D,q,coupe){
  let k=coul(q.cheveux),m=coul(q.meche),fonce=mel(k,'#150a0a',.34)
  F.grille(72,22,(u,v)=>{let t=u*2*PI-PI,a=abs(t),bord=phi(table(RAIE,a)+.012*sin(t*23)),f=bord*min(1,v*1.04),e=.03*(v>.96?-.4:1-.35*v*v),p=crane(t,f,e);return [p.x,p.y,p.z,mel(k,fonce,.25+.55*doux(.6,1,v)),1,t*2.2,f*1.2]},{m:POIL})
  // Une mèche glisse sur le crâne puis se termine en pointe. y1 : hauteur de la pointe.
  function meche(t0,y0,t1,y1,o={}){
   let A=o.f||F,n=5,pts=[],e=o.e??.04,g=o.g??.022;for(let i=0;i<=n;i++){let s=i/n,f=li(phi(y0),phi(max(y1,o.sol??.8)),s),t=li(t0,t1,s*s*.6+s*.4);pts.push(crane(t,f,e+g*sin(PI*min(1,s*1.1))+(o.bout||0)*s*s*s))}
   if(o.suite)pts.push(...o.suite.map(p=>V(...p)));let l=(o.l||.05)*(.88+.24*al()),h=o.h||.019,cl=al(),dc=al()*9,tw=o.tw||0
   A.tube(pts,t=>{let r=min(1,.35+t*3.2)*(1-Math.pow(t,o.pointe||3.2));return [h*r+.001,l*r+.001]},{m:POIL,uv:'poil',decale:dc,nv:o.nv||(o.suite?20:12),nu:8,haut:p=>dehors(p),tord:tw,teinte:t=>mel(mel(fonce,k,min(1,t*2.6)),m,(o.clair??.45)*cl*.8+.75*doux(.35,1,t)*(o.clair??.45))})
  }
  semer(17);const cotes=f=>{for(let s of [-1,1])f(s)}
  // Frange balayée, puis tempes.
  let fr=[[-.98,1.05],[-.78,1.1],[-.6,1.125],[-.42,1.145],[-.25,1.16],[-.08,1.15],[.1,1.165],[.26,1.15],[.44,1.135],[.62,1.12],[.8,1.095],[.99,1.05]];if(coupe!=='boucles')fr.forEach(([t,y],i)=>meche(t*.72+.13,1.335,t-.07*(t<.1?1:-.6),y+.018*al()-.004,{l:.058,h:.02,e:.036,g:.024,bout:-.004,clair:.9}));if(coupe!=='boucles')for(let t of [-.5,-.15,.2,.55])meche(t*.6+.1,1.34,t+.06,1.175+.02*al(),{l:.036,h:.012,e:.058,g:.02,clair:1})
  // Dessus : visible sans chapeau.
  for(let r=0;r<3;r++)for(let i=0;i<13;i++){let t=i/13*2*PI+r*.27;meche(t+.5,1.386-.005*r,t+.1*r,1.32-r*.055-(abs(Math.atan2(sin(t),cos(t)))>1.2?.05:0),{f:D,l:.07,h:.022,e:.034+.004*r,g:.028,pointe:4,clair:.5})}
  const nuque=(yf,o={})=>{for(let r=0;r<3;r++)for(let i=0;i<15;i++){let t=1.62+(2*PI-3.24)*(i+.5*(r%2))/14.5;if(t>2*PI-1.6)continue;meche(t,1.31-r*.11,t+(al()-.5)*.14,yf(t)+(2-r)*.085+al()*.02,{l:.058,h:.02,e:.03+.006*(2-r),bout:.016,...o})}}
  const fin=t=>{let a=abs(Math.atan2(sin(t),cos(t)));return table(RAIE,a)-.035}
  if(coupe==='court'||coupe==='queue'||coupe==='chignon'||coupe==='nattes'||coupe==='long')cotes(s=>{for(let i=0;i<3;i++)meche(s*(.95+.13*i),1.31,s*(1.13+.1*i),1.0-.02*i+.03*(i===2),{l:.046,h:.017,e:.032,clair:.55});for(let i=0;i<3;i++)meche(s*(1.4+.18*i),1.3,s*(1.52+.2*i),1.035-.05*i,{l:.05,h:.018,e:.034})})
  if(coupe==='court')nuque(fin)
  if(coupe==='nattes'||coupe==='chignon'||coupe==='queue')nuque(t=>fin(t)+.01,{l:.05,h:.015,bout:-.01,e:.028})
  if(coupe==='long'){for(let r=0;r<2;r++)for(let i=0;i<17-r;i++){let u=(i+.5*r)/16*2-1,t=PI+u*1.55,x=sin(t),z=cos(t),b=abs(u);meche(t,1.33-.07*r,t,.93,{l:.07,h:.024,e:.036+.012*r,sol:.93,pointe:5,suite:[[x*.36,.8,z*.37-.02],[x*(.33+.02*b),.68,z*.4-.02-.02*(1-b)],[x*.33+.02*al(),li(.5,.56,b)+.04*al(),z*.41-.03]]})}cotes(s=>{for(let i=0;i<3;i++)meche(s*(1.2+.15*i),1.28,s*(1.3+.12*i),.95,{l:.066,h:.024,e:.036,sol:.95,pointe:4.5,suite:[[s*(.325+.012*i),.82,.09-.05*i],[s*(.29+.02*i),.68,.13-.05*i],[s*(.27+.02*i),.55+.03*i,.155-.05*i]]})})}
  if(coupe==='carre'){for(let r=0;r<2;r++)for(let i=0;i<23;i++){let t=.98+(2*PI-1.96)*(i+.5*r)/22.5;if(t>2*PI-.95)continue;let x=sin(t),z=cos(t);meche(t,1.3-.05*r,t,.95,{l:.06,h:.022,e:.036+.01*(1-r),sol:.95,pointe:7,suite:[[x*.385,.87,z*.375-.01],[x*.365,.795+.02*r+.01*al(),z*.35-.01],[x*.33,.765+.02*r,z*.315-.01]]})}}
  if(coupe==='nattes')cotes(s=>{meche(s*1.5,1.2,s*1.62,.97,{l:.07,h:.03,e:.03});natte([[s*.33,.95,-.02],[s*.365,.84,.05],[s*.325,.7,.135],[s*.3,.54,.17]],.036,s)})
  function natte(pts,r,s){let cv=new T.CatmullRomCurve3(pts.map(p=>V(...p))),L=4.2;for(let n=0;n<3;n++){let p0=n/3*2*PI,l=[];for(let i=0;i<=34;i++){let t=i/34,a=t*L*2*PI+p0,p=cv.getPoint(t),g=cv.getTangent(t),b=V(0,0,1).cross(g).normalize(),h=V().crossVectors(g,b),am=r*(1-.25*t);l.push(p.addScaledVector(b,am*sin(a)).addScaledVector(h,am*.55*sin(2*a)))}let dc=al()*9;F.tube(l,t=>[r*.62*(1-.22*t),r*.78*(1-.22*t)],{m:POIL,uv:'poil',decale:dc,nv:64,nu:8,rv:2,teinte:t=>mel(k,m,.25+.3*(n/2)+.2*sin(t*40+n)*.5),haut:V(s*.3,0,1)})}
   let b=cv.getPoint(1),o=q.fleur||gold;F.tour([[.0,.012],[.026,.01],[.031,0],[.026,-.01],[0,-.012]].map(([a,y])=>[a,y+b.y]),o,TOILE,{x:b.x,z:b.z,nu:16});for(let i=0;i<7;i++){let a=i*.9;F.tube([[b.x,b.y,b.z],[b.x+.02*sin(a),b.y-.04,b.z+.02*cos(a)],[b.x+.014*sin(a+.6),b.y-.095+.02*al(),b.z+.014*cos(a+.6)]],t=>.015*(1-t*t)+.001,{m:POIL,uv:'poil',nv:7,nu:6,decale:i,teinte:t=>mel(k,m,.3+.5*t)})}}
  if(coupe==='chignon'){for(let n=0;n<7;n++){let l=[],a0=n*.9;for(let i=0;i<=14;i++){let t=i/14,a=a0+t*3.6,r=.085-.075*t+.006*(n%2);l.push(V(r*sin(a),1.2+r*cos(a),-.375-.075*Math.sqrt(t)-.02*(n%2)))}F.tube(l,t=>[.022*(1-.5*t),.032*(1-.45*t)],{m:POIL,uv:'poil',decale:n,nv:22,nu:8,haut:V(0,0,-1),teinte:t=>mel(k,m,.2+.35*(n%3)/2)})}F.tube(Array.from({length:17},(_,i)=>{let a=i/16*2*PI;return [.082*sin(a),1.2+.082*cos(a),-.36]}),()=>.012,{c:gold,m:TOILE,nv:32,nu:7,bouts:false})}
  if(coupe==='queue'){let y=1.15,z=-.375;for(let i=0;i<20;i++){let a=i*2.4,r=.045*Math.sqrt(i/20),x=r*sin(a),yy=r*cos(a);F.tube([[x*.7,y+yy*.7,z+.03],[x*1.6,y+.02+yy*1.3,z-.07],[x*2.6,y-.08+yy,z-.12-.02*al()],[x*3+.02,y-.24,z-.12+yy*.5],[x*1.8+.03,y-.36+.09*al(),z-.075+yy*.4]],t=>{let q=1-Math.pow(t,4);return [.02*q+.001,.03*q+.001]},{m:POIL,uv:'poil',decale:i,nv:18,nu:7,haut:V(0,.3,-1),teinte:t=>mel(mel(fonce,k,min(1,t*2.4)),m,(i%3)*.16+.5*t)})}F.tube(Array.from({length:13},(_,i)=>{let a=i/12*2*PI;return [.05*sin(a),y+.05*cos(a),z-.018]}),()=>[.014,.017],{c:gold,m:TOILE,nv:24,nu:7,bouts:false})}
  if(coupe==='boucles'){let boucle=(t,y,n,r=.026,D_=F,e=.05)=>{let l=[],a0=al()*7,p=crane(t,phi(y),e),o=dehors(p).normalize(),b=V(0,1,0).cross(o).normalize(),L=.05*n,sens=al()<.5?1:-1;for(let i=0;i<=Math.round(n*8);i++){let u=i/(n*8),a=a0+sens*u*n*2*PI,R=r*(1-.35*u),c=y-L*u<.78?p.clone().setY(y-L*u):crane(t,phi(y-L*u),e);l.push(c.addScaledVector(b,R*sin(a)).addScaledVector(o,R*cos(a)*.8))}let cl=al();D_.tube(l,u=>[.018*(1-.6*u*u*u),.0245*(1-.6*u*u*u)],{m:POIL,uv:'poil',decale:cl*9,nv:Math.round(n*9),nu:6,rv:n*.5,teinte:u=>mel(k,m,cl*.7+.25*u)})}
   for(let i=0;i<13;i++){let t=(i/12*2-1)*1.0;boucle(t,1.29+.015*al(),2.4+(abs(t)>.75?1.2:0),.026,F,.045)}for(let r=0;r<5;r++)for(let i=0;i<17;i++){let t=1.12+(2*PI-2.24)*(i+.5*(r%2))/16.5;if(t>2*PI-1.1)continue;if(abs(Math.atan2(sin(t),cos(t)))<1.7&&r>2)continue;boucle(t,1.3-r*.095,2+Math.floor(al()*2),.03+.006*al(),F,.045+.02*al())}for(let i=0;i<34;i++){let f=.03+1.05*Math.sqrt(i/34);boucle(i*2.4,CY+RY*cos(f),1.8,.032,D,.07)}}
  // Barbe et moustache en vraies mèches
  if(q.barbe){for(let r=0;r<4;r++)for(let i=0;i<19;i++){let u=i/18*2-1,x=u*(.27-.035*r),y=.905-.032*r-(1-u*u)*.055,p;if(abs(x)<.062&&y>.83)continue;p=devant(clamp(x,-.3,.3),y);F.tube([[p[0],p[1],p[2]-.004],[p[0]*1.02,p[1]-.03,p[2]+.018],[p[0]*.94,p[1]-.075-.012*al()-(1-abs(u))*.025,p[2]+.002-.012*r]],t=>[.012*(1-t*t)+.001,.022*(1-t*t)+.001],{m:POIL,uv:'poil',decale:i+r,nv:7,nu:6,haut:V(0,0,1),teinte:t=>mel(k,m,.2+.5*t*al())})}}
  if(q.barbe||q.moustache)cotes(s=>{for(let i=0;i<5;i++){let p=devant(s*.012,.893-.004*i),g=devant(s*(.05+.008*i),.886-.007*i);F.tube([[p[0],p[1],p[2]+.004],[g[0],g[1],g[2]+.016],[g[0]+s*.042,g[1]-.004+.011*(4-i)*.4,g[2]-.004]],t=>[.0095*sin(PI*(.15+.83*t))+.001,.013*sin(PI*(.15+.83*t))+.001],{m:POIL,uv:'poil',decale:i,nv:9,nu:6,haut:V(0,0,1),teinte:t=>mel(m,k,.4*al())})}})
 }

 // ---------- Buste, manches, mains, jambes
 const PROFILS={robe:[[.665,.088,.082],[.652,.125,.102],[.634,.172,.118],[.605,.2,.132],[.56,.196,.142],[.5,.182,.142],[.445,.18,.143],[.405,.198,.158],[.35,.232,.19],[.3,.26,.22],[.262,.276,.238]],
  droit:[[.665,.088,.082],[.652,.125,.102],[.634,.172,.118],[.605,.2,.132],[.56,.198,.144],[.5,.192,.15],[.445,.196,.154],[.405,.202,.158],[.35,.208,.162],[.315,.2,.156],[.285,.18,.14]]}
 function buste(forme){let l=PROFILS[forme].map(p=>[-p[0],p[1],p[2]]),X=l.map(p=>[p[0],p[1]]),Z=l.map(p=>[p[0],p[2]]),lin=(t,y)=>{let n=t.length,i=1;while(i<n-1&&y>t[i][0])i++;let a=t[max(0,i-2)],b=t[i-1],c=t[i],d=t[min(n-1,i+1)],k=clamp((y-b[0])/(c[0]-b[0]),0,1),m1=(c[1]-a[1])/((c[0]-a[0])||1)*(c[0]-b[0]),m2=(d[1]-b[1])/((d[0]-b[0])||1)*(c[0]-b[0]),k2=k*k,k3=k2*k;return (2*k3-3*k2+1)*b[1]+(k3-2*k2+k)*m1+(-2*k3+3*k2)*c[1]+(k3-k2)*m2}
  let bas=PROFILS[forme].at(-1)[0],S=(t,y,e=0)=>{let rx=lin(X,-y),rz=lin(Z,-y),j=doux(.44,bas,y),pli=forme==='robe'?.017*j*(sin(t*9+.6)+.45*sin(t*17+1.7))*(1+.2*sin(t*2)):.004*j*sin(t*8),fr=.0035*bosse(y-.452,.022)*sin(t*31+3*sin(t*4))+.0028*bosse(y-.54,.05)*sin(t*7+y*70),r=1+0,cx=Math.sign(sin(t))*Math.pow(abs(sin(t)),.9),cz=Math.sign(cos(t))*Math.pow(abs(cos(t)),.9);return [(rx+e+pli+fr)*cx*r,y,(rz+e+pli+fr)*cz*r]}
  S.bas=bas;return S}
 const poidsBuste=(x,y)=>{let b=doux(.41,.27,y)*.5,r=doux(-.09,.09,x);return b<=0?[[0,1]]:[[0,1-b],[os(0,3),b*(1-r)],[os(1,3),b*r]]}
 function etoffe(F,S,c,m,o={}){
  let nv=leger?28:46,haut=.665,bas=S.bas
  F.grille(96,nv+3,(u,v,i,j)=>{let t=u*2*PI,k=min(1,j/nv),y=li(haut,bas,k),p=S(t,y);if(j>nv){let q=(j-nv)/3;p=S(t,bas+.004+.03*q*(q>.4?1:0),-.012-.01*q)}let om=1-.2*bosse(y-.46,.02)-.18*doux(.05,0,k)*0;return [p[0],p[1],p[2],j>nv?mel(c,'#1a1210',.45):o.teinte?.(t,y),(j>nv?.7:1)*om*(1-.16*doux(.4,S.bas,y)*(.5-.5*sin(t*9+.6))),t*.2,y]},{c,m,w:poidsBuste})
 }
 // Pièce cousue sur le buste : bande, poche, bavette, tablier. th(v) et le bord s'arrondissent.
 function piece(F,S,t0,t1,y0,y1,c,o={}){let e=o.e??.007,nu=o.nu||max(6,Math.ceil(abs(t1-t0)*14)),nv=o.nv||max(3,Math.ceil(abs(y0-y1)*70))
  F.grille(nu+2,nv+2,(u,v,i,j)=>{let a=clamp((i-1)/nu,0,1),b=clamp((j-1)/nv,0,1),bord=i===0||j===0||i===nu+2||j===nv+2,g=o.g?o.g(b):1,m=(t0+t1)/2,t=m+(li(t0,t1,a)-m)*g,y=li(y0,y1,b)+(o.dy?.(a,b)||0),p=S(t,y,bord?-.002:e+(o.vol?o.vol*sin(PI*a)*sin(PI*b):0)),pt=o.point&&!bord&&(a<.09||a>.91||b<.09||b>.93);return [p[0],p[1],p[2],o.teinte?.(a,b)||(pt?mel(c,'#fff6e0',.28):null),bord?.6:1,t*.2,y]},{c,m:o.m??TOILE,w:o.w||poidsBuste,fixe:1})}
 const tourBande=(F,S,y0,y1,c,e=.006,m=TOILE)=>piece(F,S,0,2*PI,y0,y1,c,{e,m,nu:leger?48:96,nv:leger?2:3})
 function bouton(F,S,t,y,r,c,m=LISSE,e=.008){let p=S(t,y,e),n=[sin(t),0,cos(t)];F.tour([[0,.35],[.6,.35],[.92,.2],[1,-.1],[.9,-.5]].map(q=>q),c,m,{nu:16,f:()=>[1,0]});return [p,n]}
 function pastille(F,p,n,r,c,m=LISSE,ep=.35){let N_=V(...n).normalize(),A=V(0,1,0);if(abs(N_.y)>.9)A.set(1,0,0);let B=V().crossVectors(A,N_).normalize(),C_=V().crossVectors(N_,B),pr=[[0,ep*.7],[.55,ep*.62],[.7,ep*.95],[.93,ep*.75],[1,0],[.95,-ep]];let w=poidsBuste(p[0],p[1])
  F.grille(16,5,(u,v,i,j)=>{let a=u*2*PI,[k,h]=pr[j],x=k*r*sin(a),y=k*r*cos(a),z=h*r;return [p[0]+B.x*x+C_.x*y+N_.x*z,p[1]+B.y*x+C_.y*y+N_.y*z,p[2]+B.z*x+C_.z*y+N_.z*z,j<2&&m===LISSE?mel(c,'#000',.12):null]},{c,m,w:()=>w,inv:true})}
 const bt=(F,S,t,y,r,c,m,e=.006)=>pastille(F,S(t,y,e),[sin(t),.12,cos(t)],r,c,m)
 function manche(F,j,c,m,o){
  let s=cote(j),x0=s*EP[0],n=30,cen=k=>{let y=k<0?EP[1]+.02:EP[1]-k*(L1+L2),q=clamp((EP[1]-y)/L1,0,1),r=clamp((EP[1]-L1-y)/L2,0,1);return [x0+s*(DX1*q+DX2*r),y]},poignet=.93
  let pds=(x,y)=>{let d=EP[1]-y,a=doux(-.03,.05,d+(abs(x)-EP[0])*.45),e=doux(L1-.055,L1+.055,d),h=doux(L1+L2-.012,L1+L2+.02,d);return [[0,1-a],[os(j,0),a*(1-e)],[os(j,1),a*e*(1-h)],[os(j,2),a*e*h]]}
  // La manche naît dans le buste, coiffe l'épaule puis descend : la couture tombe à l'emmanchure.
  let R=[];for(let i=0;i<=n;i++){let k=i/n;if(k<.26){let a=k/.26*PI/2,r=.074,ox=x0-s*.062;R.push({c:[ox+s*.064*sin(a),EP[1]+.0-.02+.024*cos(a)*0-.012*sin(a)],d:a,r:li(.07,.0755,sin(a))})}else{let q=(k-.26)/.74*poignet,y=q,[x,yy]=cen(.12+q*.88*1);R.push({c:[x,yy],d:PI/2,r:li(.0745,o.serre??.052,Math.pow(q,.85))+.005*sin(q*PI)})}}
  F.grille(26,n+2,(u,v,i,jj)=>{let k=min(n,jj),{c:[cx,cy],d,r}=R[k],a=u*2*PI,fin=jj-n,q=k/n;r*=1+.0+(k>4?(.045*bosse(q-.63,.07)*sin(q*95+a)+.03*bosse(q-.92,.06)*sin(q*120+2*a)+.02*sin(a*3+q*9)*doux(.3,1,q)):.035*sin(a*11)*bosse(q-.1,.07));if(fin>0)r*=1-.13*fin
   // d : direction de l'axe, de l'horizontale (dans le buste) à la verticale (le long du bras)
   let ex=s*cos(d),ey=-sin(d),hx=-ey*s*1,hy=ex*s,px=cx+s*r*sin(a)*sin(d)*1,py=cy+r*sin(a)*cos(d),pz=r*.97*cos(a);return [px,py,pz,fin>0?mel(c,'#1a1210',.5):o.teinte?.(q,a),fin>0?.6:1-.25*bosse(q-.2,.05)*(.5-.5*sin(a)),a*.07,q*.3]},{c,m,w:pds,inv:s<0})
  // Poignet retourné
  let P_=o.poignet;if(P_){let [hx,hy]=cen(.93),r=(o.serre??.052)+.007;F.grille(26,7,(u,v,i,q)=>{let a=u*2*PI,pr=[[-.012,.024],[0,.026],[.004,.018],[.004,0],[.003,-.018],[-.001,-.024],[-.012,-.022],[-.02,0]][q],f=o.pelisse?1+.07*sin(a*9+q*2):1;return [hx+s*DX2*-pr[1]*2+(r+pr[0]*(o.pelisse?2:1))*f*s*sin(a),hy+pr[1]*(o.pelisse?1.2:1),(r+pr[0]*(o.pelisse?2:1))*f*cos(a),null,q>5?.6:1,a*.06,pr[1]]},{c:P_,m:o.pelisse?FOURRURE:TOILE,w:pds,inv:s<0})}
 }
 // Le bout d'une moufle ou d'un pouce : une demi-boule bien ronde.
 const rond=(t,d=.68)=>Math.sqrt(max(.02,1-Math.pow(max(0,(t-d)/(1-d)),2)))
 // Une main de peluche : une moufle ronde et un petit pouce, sans doigts ni ongles.
 function mainDetail(F,j,c,gant){
  let s=cote(j),x0=s*(EP[0]+DX1+DX2),y0=EP[1]-L1-L2,m=gant?CUIR:PEAU,w=()=>[[os(j,2),1]],v3=(x,y,z)=>V(x0+x,y0+y,z)
  F.tube([v3(0,.034,.002),v3(s*.002,-.004,.003),v3(s*.003,-.044,.003),v3(-s*.007,-.082,.002),v3(-s*.021,-.106,.001)],t=>{let g=li(.034,.05,doux(.08,.5,t))*rond(t,.55);return [g,g*.8]},{c,m,w,nv:24,nu:24,haut:V(0,0,1),ombre:t=>li(.8,1,min(1,t*4))})
  F.tube([v3(-s*.002,-.014,.026),v3(-s*.01,-.034,.052),v3(-s*.016,-.055,.058)],t=>.0195*rond(t),{c,m,w,nv:14,nu:14})
 }
 // Le bras vu à la première personne (mine.js) : le poing se referme sur l'axe Y, l'avant-bras file vers +Z.
 function poing(c,peau,gant,cm=TOILE){
  let F=atelier(),m=gant?CUIR:PEAU,P=(a,r,y)=>[r*cos(a),y,-r*sin(a)]
  F.tube([[.05,0,-.04],[.058,0,.0],[.052,-.002,.05],[.034,-.004,.105],[.02,-.006,.17]],t=>{let k=Math.sqrt(1-Math.pow(1-min(1,t/.2),2)*.75);return [li(.094,.064,doux(.35,.85,t))*k,li(.046,.058,doux(.1,.85,t))*k]},{c:peau,m,nv:26,nu:28,haut:V(0,1,0)})
  // La moufle fait le tour du manche d'un seul tenant, le pouce passe par-dessus.
  let tour=[[.066,0,.03]];for(let k=0;k<=10;k++)tour.push(P(li(.05,3.85,k/10),.056+.012*doux(.75,1,k/10),-.006*k/10))
  F.tube(tour,t=>[.09*rond(t,.6)*(1-.06*t),.036*rond(t,.74)],{c:peau,m,nv:40,nu:32,haut:V(0,1,0)})
  F.tube([[.034,.03,.08],[.0,.064,.076],[-.04,.08,.056],[-.074,.07,.016]],t=>.036*rond(t),{c:peau,m,nv:24,nu:20,haut:V(0,1,0)})
  return {F,suite(cp){let z=[.17,.2,.3,.45,.7,1.1,1.7].map(k=>[.02-.012*doux(.17,.6,k),-.006,k])
   F.tube(z,(t,u)=>{let a=u*2*PI,q=t*1.53;return (li(.084,.128,doux(.0,.55,q)))*(1+.05*bosse(q-.13,.035)*sin(a*2+1)+.055*bosse(q-.24,.04)*sin(a*2+2.6)+.045*bosse(q-.38,.05)*sin(a*3)+.02*sin(q*38+a*2)*doux(0,.1,q))},{c,m:cm,nv:60,nu:40,haut:V(0,1,0),ru:.42,rv:.62})
   F.tube([[.02,-.006,.146],[.02,-.006,.152],[.02,-.006,.16],[.0195,-.006,.18],[.019,-.006,.2],[.019,-.006,.208],[.019,-.006,.213]],(t,u)=>(t<.02?.078:t<.12?.089:t>.95?.086:.0945)*(1+.012*sin(u*2*PI*3)),{c:cp,m:TOILE,nv:18,nu:40,haut:V(0,1,0),ru:.42,rv:.07})
   return F.fin()}}
 }
 function jambe(F,j,c,m,bottes,o){
  let s=cote(j),x0=s*HX,pds=(x,y)=>{let g=doux(HY-GEN+.045,HY-GEN-.045,y);return [[os(j,3),1-g],[os(j,4),g]]},larg=o.large||0
  F.grille(24,leger?14:22,(u,v)=>{let a=u*2*PI,y=li(.385,.125,v),r=li(.092,.07,doux(0,.8,v))+larg*v+.004*bosse(v-.72,.09)*sin(v*70+a*2)+.004*sin(a*5+v*4)*v;return [x0+r*sin(a),y,r*cos(a),null,1-.2*doux(.3,0,v),a*.08,y]},{c,m,w:pds})
  if(o.pyjama)return pied(F,s,x0,j,bottes,1)
  // Tige de la botte, rebord, puis pied
  let W=(x,y,z)=>{let k=doux(.085,.045,y);return [[os(j,4),1-k],[os(j,5),k]]},rev=mel(bottes,'#fff0d8',.2)
  F.grille(24,9,(u,v,i,q)=>{let a=u*2*PI,[r,y]=[[.066,.165],[.078,.172],[.085,.165],[.084,.142],[.077,.137],[.0735,.13],[.07,.1],[.069,.075],[.071,.05],[.072,.03]][q];r+=q>5?.002*sin(q*2.3+a*3):0;return [x0+r*sin(a),y,r*1.04*cos(a)+.004,q<5?rev:null,q===5?.65:1,a*.08,y]},{c:bottes,m:CUIR,w:W})
  pied(F,s,x0,j,bottes)
 }
 function pied(F,s,x0,j,c,mou){
  let w=(x,y)=>{let k=doux(.085,.045,y);return [[os(j,4),1-k],[os(j,5),k]]},wp=()=>[[os(j,5),1]],contour=(a,r)=>{let z=cos(a),l=z>0?.128:.078;return [x0+s*.007*max(0,z)+r*(.0665+.007*max(0,z))*Math.sign(sin(a))*Math.pow(abs(sin(a)),.82),.012+r*l*Math.sign(z)*Math.pow(abs(z),.86)]}
  F.grille(32,12,(u,v)=>{let a=u*2*PI,k=v,y=.092-(.092-.022)*k,f=k<.5?1:1,r=Math.sqrt(1-Math.pow(1-k,2.3)),[x,z]=contour(a,r*(mou?1.06:1)),dos=max(0,z-.02)/.12;y=.022+(y-.022)*(1-.38*dos*dos)+.0;return [x,y,z,!mou&&z>.088?mel(c,'#000',.16):mou?mel(c,'#fff',.12*sin(a*3)):null,1-.3*doux(.85,1,k),x*1.4,z*1.4]},{c,m:mou?FOURRURE:CUIR,w})
  let sem=mou?mel(c,'#7a4a3a',.4):'#8a5a35';F.grille(32,6,(u,v,i,q)=>{let a=u*2*PI,[r,y]=[[.96,.03],[1.07,.029],[1.09,.022],[1.09,.006],[1.05,0],[.6,0],[0,.0]][q],[x,z]=contour(a,r);return [x,y+(q>2&&z<.02&&z>-.004?.004:0),z,q===1?mel(sem,'#ffe8c0',.4):null,q>4?.6:1,x,z]},{c:sem,m:CUIR,w:wp})
  if(!mou){for(let i=0;i<3;i++){let y=.098-.0125*i,z=.072+.0165*i,l=.028;for(let e of [-1,1])F.tube([[x0-e*l,y-.004,z-.004],[x0,y+.0065,z+.004],[x0+e*l,y-.004-.009,z+.009]],()=>.0036,{c:'#f0dcb0',m:TOILE,nv:6,nu:5,w:wp})}for(let e of [-1,1]){F.tube([[x0,.104,.07],[x0+e*.022,.116,.078],[x0+e*.034,.102,.084],[x0+e*.006,.1,.074]],()=>.003,{c:'#f0dcb0',m:TOILE,nv:10,nu:5,w:wp});F.tube([[x0,.104,.072],[x0+e*.016,.092,.09],[x0+e*.03,.078,.092]],()=>.003,{c:'#f0dcb0',m:TOILE,nv:7,nu:5,w:wp})}}
 }

 // ---------- Vêtements
 const ruban=(F,pts,l,e,c,m,o={})=>F.tube(pts,t=>[e,l*(o.l?.(t)??1)],{c,m,nu:10,nv:o.nv||24,rv:.5,...o})
 function col(F,c,o={}){// deux pointes de chemise rabattues
  F.grille(40,5,(u,v,i,j)=>{let t=u*2*PI,av=max(0,cos(t)),d=abs(Math.atan2(sin(t),cos(t))),pointe=.045*bosse(d-.42,.17)-.03*bosse(d,.13),r=[.1,.108,.118,.14+pointe*.4,.146+pointe*.6,.138][j],y=[.655,.69,.692,.668-pointe*.5,.645-pointe,.642-pointe][j];return [r*sin(t)*1.08,y,r*cos(t)*.92-.004,null,j===5?.6:1]},{c,m:o.m??TOILE})}
 function echarpe(F,c){let T1=(k,dy,dr,ph)=>F.grille(56,14,(u,v)=>{let t=u*2*PI,a=v*2*PI,r=.034+.0045*sin(t*5+a*2+ph)+.003*sin(t*11+ph),R=.118+dr,y=.69+dy+.014*sin(t+ph)*k-.012*max(0,cos(t));return [(R+r*cos(a))*sin(t)*1.06,y+r*.86*sin(a),(R+r*cos(a))*cos(t)*.98-.004,null,.82+.18*sin(a),t*.16,v*.2]},{c,m:TRICOT,inv:true})
  T1(1,.012,-.006,.4);T1(1,-.016,.012,3)
  F.boule(.05,.665,.142,.036,.034,.026,c,TRICOT,{rot:[.2,0,.3]});ruban(F,[[.05,.67,.146],[.066,.62,.168],[.074,.565,.166],[.07,.515,.162]],.028,.0085,c,TRICOT,{haut:V(0,0,1),l:t=>.7+.35*t,teinte:t=>t>.8&&t<.93?cream:null,nv:16});for(let i=0;i<6;i++)F.tube([[.07+(i-2.5)*.009,.516,.162],[.07+(i-2.5)*.0105,.492,.163+.003*(i%2)]],()=>.0032,{c,m:TRICOT,nv:2,nu:5})}
 function panEcharpe(c){let F=atelier();ruban(F,[[0,.012,.02],[0,-.012,-.018],[.004,-.12,-.03],[-.006,-.26,-.026],[.002,-.36,-.032]],.052,.009,c,TRICOT,{haut:V(0,0,-1),nv:26,teinte:t=>t>.78&&t<.86||t>.9&&t<.94?cream:null,l:t=>.8+.2*t+.05*sin(t*12)});for(let i=0;i<9;i++)F.tube([[(i-4)*.0115,-.355,-.032],[(i-4)*.0125,-.395-.006*(i%2),-.034]],()=>.0042,{c:i%2?c:cream,m:TRICOT,nv:2,nu:5});return F.fin()}
 function sacADos(S){
  let F=atelier(),c='#96603a',f='#7a4a2d',o='#e0a83e',bloc=(cx,cy,cz,a,b,d,co,n=5,m=CUIR,om)=>F.grille(40,20,(u,v)=>{let t=u*2*PI,g=v*PI,p=(q,e)=>Math.sign(q)*Math.pow(abs(q),2/e),x=a*p(sin(g),n)*p(sin(t),n),y=b*p(cos(g),n),z=d*p(sin(g),n)*p(cos(t),n);return [cx+x*(1-.06*(y/b)),cy+y,cz+z*(1-.1*y/b),null,om,u*.9,y]},{c:co,m})
  bloc(0,.485,-.245,.172,.165,.088,c);bloc(0,.418,-.328,.115,.072,.034,mel(c,'#fff',.05));for(let s of [-1,1])bloc(s*.178,.42,-.245,.034,.075,.055,mel(c,'#3a2010',.14))
  // Rabat et coutures
  F.grille(22,16,(u,v)=>{let x=(u-.5)*2,k=v,a=min(1,k/.45)*PI/2,y,z;if(k<.45){y=.6+.062*sin(a);z=-.165-.1*(1-cos(a))-.07*(k/.45)}else{let q=(k-.45)/.55;y=.662-.02*q*q-.17*q;z=-.335-.014*sin(q*PI)}let ar=k>.45?max(0,abs(x)-.75)/.25:0,lx=.18*(1-.0*ar);if(k>.8)y+=.035*ar*ar;let pt=abs(abs(x)-.92)<.035&&k>.1||k>.93;return [x*lx,y,z,pt?mel(f,'#ffe2b0',.35):null,1,x*.2,k*.4]},{c:f,m:CUIR,inv:true});F.grille(22,2,(u,v)=>{let x=(u-.5)*2,ar=max(0,abs(x)-.75)/.25;return [x*.18,.472+.035*ar*ar,-.336+.01*v,'#4c2c1a']},{c:f,m:CUIR})
  // Attache, boucle
  ruban(F,[[0,.56,-.352],[0,.49,-.356],[0,.43,-.366],[0,.385,-.366]],.021,.005,f,CUIR,{haut:V(0,0,-1),nv:12});let R_=[[-.028,.455],[.028,.455],[.028,.418],[-.028,.418],[-.028,.455]];for(let i=0;i<4;i++)F.tube([[R_[i][0],R_[i][1],-.372],[R_[i+1][0],R_[i+1][1],-.372]],()=>.0052,{c:o,m:METAL,nv:2,nu:7});F.tube([[0,.455,-.374],[0,.425,-.376]],()=>.0035,{c:o,m:METAL,nv:2,nu:6})
  // Couverture roulée, sous le sac
  let bl='#c9b48a';F.grille(28,14,(u,v,i,q)=>{let a=u*2*PI,x=li(-.17,.17,v),r=(q===0||q===14)?0:.046*(1+.04*sin(a*4+v*20))*(q===1||q===13?.92:1);return [x,.312+r*sin(a),-.262+r*cos(a),q<2||q>12?mel(bl,'#7a5a30',.4*(.5+.5*sin(a*3))):abs(v-.5)>.3&&abs(v-.5)<.36?'#a9543a':null,1,a*.05,x]},{c:bl,m:TRICOT,inv:true});for(let s of [-1,1])F.tube(Array.from({length:13},(_,i)=>{let a=i/12*2*PI;return [s*.095,.312+.05*sin(a),-.262+.05*cos(a)]}),()=>[.004,.011],{c:f,m:CUIR,nv:20,nu:7,bouts:false,haut:p=>V(0,p.y-.312,p.z+.262)})
  // Bretelles : elles épousent l'épaule, le devant, puis repassent sous le bras.
  for(let s of [-1,1]){let sur=(t,y,e=.006)=>V(...S(s*t,y,e)),l=[V(s*.095,.6,-.165),V(s*.1,.648,-.108),V(s*.112,.666,-.035),V(s*.118,.655,.05),sur(.74,.61),sur(.78,.56),sur(.84,.5),sur(1.0,.455,.01),sur(1.45,.42,.012),sur(2.1,.4,.006),V(s*.14,.38,-.18)];ruban(F,l,.0215,.0062,f,CUIR,{nv:56,haut:p=>V(p.x*.5,max(0,p.y-.56)*3.2,p.z),teinte:(t,u)=>{let e=abs(sin(u*2*PI));return e>.62&&e<.86?mel(f,'#ffe2b0',.3):null}});let p=sur(.775,.545,.016);let g=[[-.026,.016],[.026,.016],[.026,-.016],[-.026,-.016],[-.026,.016]],n=V(sin(s*.6),0,cos(.6)),b=V(cos(.6),0,-sin(s*.6));for(let i=0;i<4;i++)F.tube([V().copy(p).addScaledVector(b,g[i][0]).setY(p.y+g[i][1]),V().copy(p).addScaledVector(b,g[i+1][0]).setY(p.y+g[i+1][1])],()=>.0042,{c:o,m:METAL,nv:2,nu:6})}
  return F.fin()}
 function ceinture(F,S,c='#6e4429',y=.447,b=gold){tourBande(F,S,y+.017,y-.017,c,.01,CUIR);let p=S(0,y,.017),g=[[-.026,.022],[.026,.022],[.026,-.022],[-.026,-.022],[-.026,.022]];for(let i=0;i<4;i++)F.tube([[g[i][0],y+g[i][1],p[2]],[g[i+1][0],y+g[i+1][1],p[2]]],()=>.0052,{c:b,m:METAL,nv:2,nu:7});F.tube([[-.026,y,p[2]+.002],[.016,y,p[2]+.004]],()=>.0036,{c:b,m:METAL,nv:2,nu:6})}
 function cape(F,c,o={}){// tombe des épaules, plis profonds, doublure plus claire
  let G_=F.cape=atelier(),bas=o.bas??.13,A=1.95;for(let cote_ of [0,1])G_.grille(60,26,(u,v)=>{let q=u*2-1,t=PI+q*A*(1-.12*v),y=li(.672,bas,v),ep=Math.pow(min(1,v/.2),.62),rx=li(.115,.33,ep)+.05*v,rz=li(.1,.178,ep)+.2*v,p=.021*v*(sin(q*17)+.4*sin(q*31+1))*(1-.2*abs(q)),k=cote_*.007;return [(rx+p-k)*sin(t),y-.018*v*cos(q*17)+.01*(1-v)*0,(rz+p-k)*cos(t)-.012,cote_?null:v>.94||abs(q)>.965?o.bord||gold:null,1-.25*v*(.5-.5*sin(q*17)),q*.5,y]},{c:cote_?mel(c,'#ffffff',.18):c,m:TOILE,inv:!cote_&&false})
  F.grille(44,5,(u,v,i,j)=>{let t=u*2*PI,[r,y]=[[.1,.66],[.112,.715],[.122,.718],[.142,.672],[.15,.655],[.13,.65]][j];y-=.018*max(0,cos(t));return [r*sin(t)*1.06,y,r*cos(t)*.95-.004]},{c:mel(c,'#000',.12),m:TOILE})}
 function fourrure(F,S,y,r,c,e=0){F.grille(72,8,(u,v)=>{let t=u*2*PI,a=v*2*PI,p=S(t,y,e),k=r*(1+.16*sin(t*19)+.12*sin(t*31+a*2));return [p[0]+k*cos(a)*sin(t),y+k*.95*sin(a),p[2]+k*cos(a)*cos(t),null,.9+.1*sin(a),t*.3,v*.2]},{c,m:FOURRURE,w:poidsBuste,inv:true})}
 function etoile(F,p,n,r,c){let N_=V(...n).normalize(),B=V(0,1,0).cross(N_).normalize(),U=V().crossVectors(N_,B),w=poidsBuste(p[0],p[1]);F.grille(10,2,(u,v,i,j)=>{let a=u*2*PI,R=(i%2?.45:1)*r*(j/2),h=j===0?r*.35:j===1?r*.2:-.002;return [p[0]+B.x*R*sin(a)+U.x*R*cos(a)+N_.x*h,p[1]+U.y*R*cos(a)+N_.y*h,p[2]+B.z*R*sin(a)+U.z*R*cos(a)+N_.z*h]},{c,m:METAL,w:()=>w,inv:true})}
 const galons=(F,S,c)=>{let b=S.bas;tourBande(F,S,b+.03,b+.004,c,.005);tourBande(F,S,b+.052,b+.045,c,.004)}
 const doree=(F,S,y,e=.008)=>tourBande(F,S,y+.012,y-.012,gold,e,METAL)
 const gemme=(F,S,t,y,r,c,e=.008)=>{bt(F,S,t,y,r*1.35,gold,METAL,e);let p=S(t,y,e+r*.35);F.boule(p[0],p[1],p[2],r,r*1.15,r*.6,c,LISSE,{w:()=>poidsBuste(p[0],p[1]),nu:12,nv:8})}
 const claire=c=>mel(c,'#fff3d6',.55)
 // Chaque tenue : coupe du buste, puis ce qui est cousu dessus.
 const PATRONS={
  // Les métiers du village
  habitant:{pose(F,S,c){galons(F,S,claire(c));ceinture(F,S);for(let i=0;i<3;i++)bt(F,S,0,.62-.05*i,.0105,'#f3e2bd')}},
  chef:{pose(F,S,c,q){let t='#fffdf6';piece(F,S,-.62,.62,.652,.47,t,{e:.007,point:1});for(let s of [-1,1])for(let i=0;i<3;i++)bt(F,S,s*.3,.615-.05*i,.011,c);piece(F,S,-1.05,1.05,.46,.28,t,{e:.012,point:1,nv:14,g:v=>li(.86,1,v)});tourBande(F,S,.468,.436,mel(t,'#a07840',.2),.015)}},
  soigneur:{pose(F,S,c,q){let t='#ffffff';galons(F,S,t);piece(F,S,-.62,.62,.6,.46,t,{e:.01,point:1});piece(F,S,-1.0,1.0,.455,.285,t,{e:.012,point:1,nv:14,g:v=>li(.86,1,v)});tourBande(F,S,.468,.436,'#f3b8b0',.015);for(let [a,b] of [[.13,.012],[.045,.036]])piece(F,S,-a,a,.548+b,.548-b,'#e2413f',{e:.02})}},
  blouse:{forme:'droit',pose(F,S,c,q){let t='#f7fbff',o=mel(t,'#7f93a8',.35);piece(F,S,.2,2*PI-.2,.652,.245,t,{e:.013,point:1,nv:26});for(let s of [-1,1]){piece(F,S,s*.2,s*.44,.65,.52,o,{e:.02,g:v=>li(1,.25,v)});piece(F,S,s*.55,s*1.05,.4,.32,mel(t,'#7f93a8',.12),{e:.021,vol:.005,point:1})}for(let i=0;i<3;i++)bt(F,S,.27,.49-.07*i,.0105,'#8fa3b8',LISSE,.02);for(let i=0;i<2;i++){let p=S(.62+.12*i,.56,.026);F.tube([[p[0],.545,p[2]],[p[0],.6,p[2]+.003]],()=>.0062,{c:i?'#d9603a':'#3f7fc4',m:LISSE,nv:3,nu:6,w:poidsBuste})}piece(F,S,.5,.88,.575,.52,mel(t,'#7f93a8',.12),{e:.021,point:1})}},
  gilet:{pose(F,S,c,q){let t=q.gilet||mel(c,'#2a1a18',.4);galons(F,S,claire(c));piece(F,S,.24,2*PI-.24,.652,.42,t,{e:.013,nv:18});for(let s of [-1,1])piece(F,S,s*.24,s*.285,.645,.425,claire(t),{e:.016});piece(F,S,.24,2*PI-.24,.432,.42,claire(t),{e:.016,nv:2});for(let i=0;i<3;i++)bt(F,S,.32,.57-.05*i,.0105,gold,METAL,.02);ceinture(F,S);if(q.tablier){piece(F,S,-.95,.95,.455,.29,q.tablier,{e:.014,point:1,nv:14,g:v=>li(.88,1,v)})}}},
  outilleur:{forme:'droit',pose(F,S,c,q){let t=q.tablier||'#6c5a8e';galons(F,S,claire(c));piece(F,S,-.66,.66,.61,.46,t,{e:.01,m:CUIR,point:1});piece(F,S,-1.05,1.05,.455,.3,t,{e:.012,m:CUIR,point:1,nv:14});tourBande(F,S,.472,.438,'#5a3b2a',.017,CUIR);for(let s of [-1,1])piece(F,S,s*.22,s*.66,.41,.335,mel(t,'#000',.16),{e:.022,vol:.007,m:CUIR,point:1});for(let [th,h,co] of [[.36,.45,'#c9d3d8'],[.5,.44,'#e0a83e'],[-.42,.455,'#a0683a']]){let p=S(th,.4,.03);F.tube([[p[0],.385,p[2]],[p[0],h,p[2]+.004]],k=>k>.7?.011:.006,{c:co,m:co==='#a0683a'?CUIR:METAL,nv:6,nu:7,w:poidsBuste})}}},
  tunique:{echarpe:1,pose(F,S,c){galons(F,S,claire(c));ceinture(F,S);piece(F,S,-.075,.075,.645,.475,mel(c,'#000',.08),{e:.004,point:1});for(let i=0;i<3;i++)bt(F,S,0,.617-.05*i,.0105,'#f3e2bd')}},
  salopette:{echarpe:1,forme:'droit',m:JEAN,large:.012,teinte:(t,y,c)=>y<.462?'#3f6791':null,pose(F,S,c){let j='#4472a0';piece(F,S,-.72,.72,.6,.445,j,{e:.011,m:JEAN,point:1,g:v=>li(.78,1,v)});tourBande(F,S,.47,.436,mel(j,'#0a1830',.15),.012,JEAN);piece(F,S,-.3,.3,.56,.495,mel(j,'#ffffff',.07),{e:.018,m:JEAN,point:1});for(let s of [-1,1]){ruban(F,[V(...S(s*.5,.585,.018)),V(s*.115,.65,.075),V(s*.11,.668,0),V(s*.1,.65,-.09),V(...S(PI-s*.3,.56,.01)),V(...S(PI-s*.12,.46,.012))],.02,.0055,j,JEAN,{nv:40,haut:p=>V(p.x*.4,max(0,p.y-.58)*3,p.z)});bt(F,S,s*.5,.58,.0145,gold,METAL,.024);piece(F,S,s*.45,s*1.15,.42,.35,mel(j,'#ffffff',.05),{e:.009,m:JEAN,point:1})}}},
  tablier:{echarpe:1,pose(F,S,c,q){galons(F,S,claire(c));let t=q.tablier||'#f6ecd2';piece(F,S,-.62,.62,.6,.46,t,{e:.01,point:1});piece(F,S,-1.0,1.0,.455,.285,t,{e:.012,point:1,nv:14,g:v=>li(.86,1,v)});tourBande(F,S,.468,.44,mel(t,'#a07840',.22),.015);piece(F,S,-.42,.42,.405,.33,mel(t,'#a07840',.1),{e:.02,vol:.006,point:1});for(let s of [-1,1]){let p=S(PI,.45,.03);F.tube([[0,p[1],p[2]],[s*.05,.475,p[2]-.012],[s*.075,.45,p[2]-.012],[0,.447,p[2]-.004]],()=>[.004,.012],{c:t,nv:12,nu:7})}for(let i=0;i<3;i++){let p=S(-.12+.1*i,.4,.024);F.tube([p,[p[0]+.006*(i-1),.43+.008*(i%2),p[2]+.004]],()=>.004,{c:'#6f9b4d',nv:3,nu:5,w:poidsBuste})}}},
  marin:{pose(F,S,c){let b='#2c5590';for(let y of [.3,.345,.39,.5,.545])tourBande(F,S,y+.009,y-.009,b,.0035);for(let cc of [0,1])F.grille(40,10,(u,v)=>{let q=u*2-1,t=PI+q*2.75,av=max(0,cos(t)),y=li(.678,cos(t)<-.2?.555:.6-.06*av*(1-v)*0-.05*av,v),p=S(t,min(.655,y),.011+.012*(1-v)-cc*.003),k=v<.12?.72+v*2:1;return [p[0]*k,y,p[2]*k,cc?null:v>.8&&v<.92?'#f7f3e6':null]},{c:b,m:TOILE});for(let s of [-1,1]){F.boule(s*.034,.6,.158,.036,.021,.013,red,TOILE,{rot:[0,0,s*.35]});ruban(F,[[0,.6,.158],[s*.014,.565,.166],[s*.026,.525,.162]],.014,.004,red,TOILE,{haut:V(0,0,1),nv:8})}F.boule(0,.6,.164,.014,.014,.012,mel(red,'#000',.12))}},
  pyjama:{forme:'droit',large:.012,pyjama:1,pose(F,S,c){let cl='#fff0a8';semer(5);for(let r=0;r<5;r++)for(let i=0;i<7;i++){let t=(i+.5*(r%2))/7*2*PI+.35,y=.59-r*.066;if(abs(Math.atan2(sin(t),cos(t)))<.2)continue;etoile(F,S(t,y,.004),[sin(t),0,cos(t)],.013+.004*(i%2),cl)}piece(F,S,-.07,.07,.65,.3,mel(c,'#fff',.18),{e:.005});for(let i=0;i<4;i++)bt(F,S,0,.61-.075*i,.011,'#ffffff');col(F,mel(c,'#ffffff',.35));tourBande(F,S,.305,.29,mel(c,'#fff',.35),.006)}},
  cape:{pose(F,S,c){galons(F,S,claire(c));ceinture(F,S);cape(F,c,{bord:mel(c,'#fff3d6',.5)});bt(F,S,0,.632,.024,gold,METAL,.03)}},
  manteau:{echarpe:1,pelisse:'#fff7ea',pose(F,S,c){let f='#fff7ea';fourrure(F,S,S.bas+.012,.026,f);fourrure(F,S,.652,.032,f,.012);piece(F,S,-.05,.05,.63,.29,mel(c,'#000',.1),{e:.004,nv:20});for(let i=0;i<4;i++){let y=.585-.07*i,p=S(0,y,.012);F.boule(p[0],y,p[2],.024,.0085,.0085,wood,CUIR,{w:poidsBuste,nu:12,nv:8});for(let s of [-1,1])F.tube([[s*.01,y,p[2]],[s*.045,y+.008,S(s*.24,y,.008)[2]],[s*.062,y,S(s*.33,y,.005)[2]],[s*.045,y-.008,S(s*.24,y,.008)[2]],[s*.01,y,p[2]]],()=>.0036,{c:'#5a3b2a',nv:14,nu:5,w:poidsBuste})}}},
  naturaliste:{echarpe:1,pose(F,S,c){ceinture(F,S,'#5a3f2a');piece(F,S,-.05,.05,.64,.29,mel(c,'#000',.07),{e:.004,nv:20,point:1});for(let i=0;i<4;i++)bt(F,S,0,.61-.05*i,.0095,'#6b4a2c');for(let s of [-1,1]){for(let [y0,y1,t0,t1] of [[.585,.52,.3,.8],[.395,.32,.4,.92]]){piece(F,S,s*t0,s*t1,y0,y1,'#a48b55',{e:.007,vol:.009,point:1});piece(F,S,s*(t0-.03),s*(t1+.03),y0+.006,y0-.02,'#8f7845',{e:.018,point:1});bt(F,S,s*(t0+t1)/2,y0-.01,.008,gold,METAL,.02)}}let p=S(.42,.605,.02);for(let a of [-.5,.1,.7])F.boule(p[0]+.014*sin(a),p[1]+.016*cos(a),p[2]+.004,.007,.02,.004,leaf,LISSE,{rot:[0,0,-a],nu:8,nv:6})}},
  champion:{pose(F,S,c){doree(F,S,S.bas+.02);cape(F,'#7d1f2f');piece(F,S,-.34,.34,.62,.47,mel(c,'#fff',.08),{e:.006,g:v=>li(1,.7,v)});for(let s of [-1,1])for(let i=0;i<4;i++){bt(F,S,s*(.32-.03*i),.6-.036*i,.0095,gold,METAL,.01)}for(let i=0;i<4;i++){let y=.6-.036*i,p=S(0,y,.012);F.tube([S(-.3+.03*i,y,.012),[0,y-.006,p[2]+.002],S(.3-.03*i,y,.012)],()=>.0042,{c:gold,m:METAL,nv:8,nu:6})}for(let s of [-1,1]){F.grille(20,5,(u,v)=>{let a=u*2*PI,r=.062*v;return [s*(.165+0)+r*sin(a)*1.05,.668-.035*v*v-.055*max(0,s*sin(a))*v,r*cos(a)]},{c:gold,m:METAL});for(let i=0;i<9;i++){let a=s*(i/8*PI-PI/2)+PI/2*0,x=s*(.165+.064*cos(i/8*PI-PI/2)),z=.062*sin(i/8*PI-PI/2);F.tube([[x,.61+.02*abs(z)/.06,z],[x+s*.008,.575+.02*abs(z)/.06,z*1.06]],()=>.005,{c:'#e8b948',m:METAL,nv:3,nu:5})}}ceinture(F,S,'#f4ead4')}},
  cristal:{pose(F,S,c){let g='#e4fbff';tourBande(F,S,S.bas+.028,S.bas+.004,g,.006);tourBande(F,S,.46,.434,'#2f6f8a',.01);col(F,'#2f6f8a');for(let s of [-1,1])for(let n=0;n<5;n++){let x=s*(.15+.02*n),z=-.055+.03*n,h=.075-.012*abs(n-2),d=V(s*(.55+.1*n),1,(n-2)*.18).normalize();let p=V(x,.645-.006*n,z);F.tube([p,p.clone().addScaledVector(d,h*.75),p.clone().addScaledVector(d,h)],t=>t<.6?.0125:.0125*(1-(t-.6)/.4)+.0005,{c:n%2?g:'#8fe2ee',m:LISSE,nv:8,nu:6})}gemme(F,S,0,.57,.02,'#9beaf2',.01);gemme(F,S,0,.447,.016,g,.014);for(let i=0;i<9;i++)etoile(F,S(i*.698+.35,.335,.006),[sin(i*.698+.35),0,cos(i*.698+.35)],.015,g)}},
  horizon:{pose(F,S,c){cape(F,'#243169');doree(F,S,S.bas+.016);ceinture(F,S,'#1f2a55');semer(12);for(let i=0;i<22;i++){let t=i*2.4,y=.6-.3*((i*.618)%1);if(y>.42&&y<.475)continue;etoile(F,S(t,y,.004),[sin(t),0,cos(t)],.008+.008*al(),'#ffe48a')}gemme(F,S,0,.62,.022,'#fff3b8',.022)}},
  gardien:{pose(F,S,c){cape(F,'#1f8a7a');doree(F,S,S.bas+.016);piece(F,S,-.2,.2,.455,.28,'#1f8a7a',{e:.009,point:1,nv:14});ceinture(F,S,'#c99432');['#7cc35a','#8ad4ef','#4b8fe0','#ffc93c'].forEach((k,n)=>gemme(F,S,(n-1.5)*.36,.565-.012*abs(n-1.5),.0145,k,.006));bt(F,S,0,.632,.022,gold,METAL,.028)}},
  marees:{pose(F,S,c){let n='#bfe9ef';cape(F,'#2f6a8f',{bord:n});F.grille(96,3,(u,v)=>{let t=u*2*PI,y=S.bas+.02+.022*(1-v)+.012*sin(t*12),p=S(t,y,.006);return [p[0],y,p[2]]},{c:n,m:TOILE,w:poidsBuste});tourBande(F,S,.46,.434,n,.01);for(let i=0;i<9;i++)bt(F,S,i*.698,.385,.0125,'#fff3cf',LISSE,.006);gemme(F,S,0,.6,.022,'#ffe08a',.018)}}
 }

 // ---------- Chapeaux
 function marguerite(F,x,y,z,n,r){let N_=V(...n).normalize(),B=V(0,1,0).cross(N_).normalize(),U=V().crossVectors(N_,B);for(let k=0;k<(leger?1:2);k++)for(let i=0;i<12;i++){let a=(i+.5*k)/12*2*PI,d=V().addScaledVector(B,sin(a)).addScaledVector(U,cos(a)),R=r*(1-.1*k),o=V(x,y,z).addScaledVector(N_,.006+.007*k);F.tube([o.clone().addScaledVector(d,R*.15),o.clone().addScaledVector(d,R*.6).addScaledVector(N_,.012),o.clone().addScaledVector(d,R).addScaledVector(N_,.003-.008*(i%3)*.5)],t=>[.003,r*.17*sin(PI*(.14+.8*t))],{m:LISSE,haut:N_,nv:8,nu:6,teinte:t=>mel('#f3e6b8','#fffdf4',t*2)})}let o=V(x,y,z).addScaledVector(N_,.014);F.boule(o.x,o.y,o.z,r*.27,r*.27,r*.2,'#f2a922',FOURRURE,{nu:14,nv:9})}
 function paille(F,c,rub,o={}){
  let nu=96,on=(t,k)=>.012*sin(t*2+.6)*k+.006*sin(t*5+1)*k,cal=[[.001,1.6],[.1,1.598],[.2,1.585],[.29,1.558],[.355,1.515],[.392,1.46],[.408,1.4],[.415,1.35],[.422,1.335],[.46,1.33],[.5,1.33],[.54,1.333],[.575,1.34],[.592,1.346],[.594,1.338],[.575,1.33],[.5,1.32],[.425,1.322]]
  F.grille(nu,cal.length-1,(u,v,i,j)=>{let t=u*2*PI,[r,y]=cal[j],b=j>8?1:0;return [r*sin(t),y+(b?on(t,(r-.42)/.17):0)-(j<4?.012*bosse(sin(t)*r,.05)*0:0),r*cos(t),j>12?mel(c,'#7a5220',.22):mel(c,'#d79a3c',.16*(.5+.5*sin(t*3+j))),1-.16*bosse(j-8,1)-(j>13?.18:0),u*220,j]},{c,m:PAILLE})
  // Brins qui dépassent du bord
  semer(33);for(let i=0;i<54;i++){let t=i/54*2*PI+al()*.08,r=.588,y=1.342+on(t,1),l=.012+.016*al();F.tube([[r*sin(t),y,r*cos(t)],[(r+l)*sin(t+.03),y+.012*(al()-.4),(r+l)*cos(t+.03)]],k=>.0028*(1-.6*k),{c:mel(c,'#fff2c0',al()*.5),m:LISSE,nv:2,nu:4})}
  if(rub){F.grille(72,8,(u,v)=>{let t=u*2*PI,y=li(1.44,1.338,v),r=li(.404,.421,v)+.005*sin(v*PI)+.0022*sin(v*18+sin(t*3));return [r*sin(t),y,r*cos(t),null,v<.06||v>.94?.7:1]},{c:rub,m:TOILE});if(!o.simple){for(let s of [-1,1])ruban(F,[[-.05*0+.0,1.385,-.425],[s*.055,1.41,-.455],[s*.1,1.385,-.45],[s*.05,1.368,-.45],[0,1.385,-.43]],.026,.005,rub,TOILE,{haut:V(0,.2,-1),nv:18});for(let s of [-1,1])ruban(F,[[0,1.38,-.43],[s*.03,1.345,-.5],[s*.055,1.335,-.6],[s*.06,1.28,-.635]],.026,.004,rub,TOILE,{haut:V(0,1,-.5),nv:16});F.boule(0,1.385,-.445,.024,.026,.018,mel(rub,'#000',.12))}}}
 function chapeau(F,q,c,hat){
  let m=q.coiffe,k=coul(c);if(m==='nu')return
  if(m==='classique'){paille(F,hat,c);marguerite(F,.3,1.415,.318,[.68,.3,.72],.088);marguerite(F,.365,1.4,.215,[.86,.2,.5],.056);for(let [a,r] of [[-.4,.09],[2.4,.085]])F.tube([[.3,1.41,.32],[.3+.05*sin(a),1.41+.05*cos(a),.34-.03*sin(a)],[.3+r*sin(a),1.41+r*cos(a),.335-.06*sin(a)]],t=>[.003,.02*sin(PI*(.1+.85*t))],{c:'#4f8a45',m:LISSE,nv:8,nu:6,haut:V(.6,.2,.7)})}
  else if(m==='paille'){paille(F,hat,q.fleur,{simple:1});for(let i=0;i<11;i++){let t=i/11*2*PI+.2;marguerite(F,.425*sin(t),1.39,.425*cos(t),[sin(t),.3,cos(t)],i%2?.05:.062)}}
  else if(m==='bonnet'){F.tour([[.001,1.66],[.12,1.652],[.24,1.612],[.34,1.54],[.405,1.44],[.432,1.35],[.436,1.29]],c,TRICOT,{nu:80,f:(t,v)=>[1+.012*sin(t*26),0]});F.tour([[.43,1.315],[.455,1.312],[.466,1.29],[.466,1.235],[.455,1.205],[.43,1.205]],cream,TRICOT,{nu:80,f:t=>[1+.014*sin(t*40),0]});F.boule(0,1.7,0,.1,.095,.1,cream,FOURRURE,{nu:28,nv:18,f:(t,f)=>1+.07*sin(t*9)*sin(f*8)})}
  else if(m==='casquette'){F.tour([[.001,1.6],[.13,1.592],[.26,1.555],[.36,1.485],[.42,1.39],[.44,1.3],[.442,1.255],[.425,1.25]],c,TOILE,{nu:72,f:t=>[1-.012*Math.pow(abs(cos(t*3)),24),0]});for(let cc of [0,1])F.grille(26,8,(u,v)=>{let t=(u-.5)*2.1,r=.425+.23*v*Math.pow(cos(t*.72),.6);return [r*sin(t)*(1-.06*v),1.268-.05*v*v-.09*Math.pow(abs(t)/1.05,2)*v-cc*.012,r*cos(t),v>.85&&v<.93?mel(k,'#fff6e0',.35):null,cc?.7:1]},{c:mel(k,'#000',.1),m:TOILE});F.boule(0,1.603,0,.022,.012,.022,mel(k,'#000',.2));F.tour([[.443,1.29],[.449,1.285],[.449,1.26],[.443,1.255]],mel(k,'#000',.25),TOILE,{nu:60})}
  else if(m==='soin'){for(let cc of [0,1])F.grille(26,7,(u,v)=>{let a=(u-.5)*2.3,h=.13*Math.pow(cos(a*.68),.55),e=.43-.035*v-cc*.012;return [e*sin(a),1.35+h*v+.03*cos(a),-.01+e*cos(a)+.012*sin(v*PI),v>.85?mel('#ffffff','#9db4c8',.18):null,cc?.8:1]},{c:'#ffffff',m:TOILE});for(let d of [[.042,0],[0,.042]])F.tube([[-d[0],1.445-d[1],.415],[d[0],1.445+d[1],.405]],()=>.0125,{c:'#e2413f',m:LISSE,nv:4,nu:8})}
  else if(m==='beret'){F.tour([[.001,1.6],[.16,1.595],[.33,1.575],[.46,1.52],[.505,1.45],[.49,1.38],[.45,1.33],[.436,1.27],[.42,1.27]],c,FOURRURE,{nu:60,f:(t,v)=>[1+.02*sin(t*3+1)*v,-.05*sin(t+.3)*(1-v)]});F.tube([[.0,1.58,0],[.01,1.64,0],[.03,1.67,.01]],t=>.014*(1-.3*t),{c,m:FOURRURE,nv:5,nu:7});F.tour([[.444,1.31],[.452,1.3],[.452,1.258],[.44,1.255]],dark,CUIR,{nu:48})}
  else if(m==='toque'){F.tour([[.001,1.83],[.15,1.83],[.32,1.8],[.44,1.73],[.455,1.64],[.4,1.56],[.385,1.5]],'#fffdf4',TOILE,{nu:96,f:(t,v)=>[1+.06*sin(t*13)*sin(v*PI),.02*sin(t*4)*(1-v)]});F.tour([[.39,1.52],[.408,1.515],[.442,1.27],[.436,1.245]],'#ffffff',TOILE,{nu:72,f:t=>[1+.008*sin(t*34),0]});F.tour([[.44,1.315],[.446,1.31],[.45,1.268],[.442,1.262]],c,TOILE,{nu:60})}
  else if(m==='couronne'){semer(21);F.tube(Array.from({length:25},(_,i)=>{let a=i/24*2*PI;return [.425*sin(a),1.38+.008*sin(a*7),-.02+.415*cos(a)]}),()=>.016,{c:'#7a5a34',m:CUIR,nv:60,nu:7,bouts:false});for(let i=0;i<34;i++){let t=i/34*2*PI,x=.43*sin(t),z=-.02+.42*cos(t),h=(i%2?1:-1)*.035;F.tube([[x,1.38,z],[x*1.04+.02*cos(t),1.38+h,z*1.04],[x*1.09+.045*cos(t),1.38+h*1.5,z*1.07-.045*sin(t)]],u=>[.003,.017*sin(PI*(.1+.86*u))],{c:i%3?'#5fa050':'#3f8040',m:LISSE,nv:6,nu:6,haut:V(sin(t),.3,cos(t))})}for(let n=0;n<11;n++){let t=n*.571;let cc=['#fff6d8','#f08aa5','#ffcb4d','#b28ce8'][n%4],x=.44*sin(t),z=-.02+.43*cos(t);for(let r=0;r<3;r++)for(let i=0;i<6;i++){let a=i*1.047+r*.5,R=.042*(1-r*.27),B=V(cos(t),0,-sin(t)),N_=V(sin(t),.35,cos(t)).normalize(),U=V().crossVectors(N_,B).negate(),o=V(x,1.39,z).addScaledVector(N_,.006+.009*r).addScaledVector(B,R*.6*sin(a)).addScaledVector(U,R*.6*cos(a));F.boule(o.x,o.y,o.z,R*.55,R*.55,R*.4,mel(cc,'#fff',.12*r),LISSE,{nu:8,nv:6})}F.boule(x*1.06,1.4,z*1.06,.012,.012,.012,gold,FOURRURE,{nu:8,nv:6})}}
  else if(m==='lunettes'){F.tube(Array.from({length:25},(_,i)=>{let a=i/24*2*PI;return [.438*sin(a),1.305+.02*cos(a),-.01+.428*cos(a)]}),()=>[.008,.032],{c:'#6b4430',m:CUIR,nv:60,nu:8,bouts:false,haut:p=>V(p.x,0,p.z)});for(let s of [-1,1]){let N_=V(s*.36,.22,.92).normalize(),B=V(0,1,0).cross(N_).normalize(),U=V().crossVectors(N_,B),o=V(s*.155,1.33,.405),an=(R,d,e,c2,mm)=>F.tube(Array.from({length:17},(_,i)=>{let a=i/16*2*PI;return o.clone().addScaledVector(B,R*sin(a)).addScaledVector(U,R*cos(a)).addScaledVector(N_,d)}),()=>e,{c:c2,m:mm,nv:28,nu:8,bouts:false});an(.098,.018,.022,'#5a3826',CUIR);an(.09,.04,.013,gold,METAL);F.grille(20,4,(u,v)=>{let a=u*2*PI,R=.086*v,p=o.clone().addScaledVector(B,R*sin(a)).addScaledVector(U,R*cos(a)).addScaledVector(N_,.04+.02*(1-v*v));return [p.x,p.y,p.z,mel('#bff0f6','#4aa5bd',v*.8+.2*sin(a))]},{m:LISSE,inv:true})}F.tube([[-.05,1.345,.44],[.05,1.345,.44]],()=>[.008,.014],{c:gold,m:METAL,nv:4,nu:7})}
 }
 // Les couvre-chefs rares, à la même taille que les autres.
 const astre=(F,o,n,r,c)=>etoile(F,o,n,r,c),anneau=(F,y,h,r,c,m)=>F.tour([[r-.012,y+h],[r+.004,y+h],[r+.009,y],[r+.004,y-h],[r-.012,y-h]],c,m,{nu:64})
 const RARES={
  oreilles(F){anneau(F,1.4,.016,.435,'#6b4430',CUIR);for(let s of [-1,1]){let U=V(s*.36,1,-.06).normalize(),B=V(1,0,0).addScaledVector(U,-U.x).normalize(),N_=V().crossVectors(B,U),o=V(s*.25,1.41,0);for(let k of [0,1])F.grille(22,12,(u,v)=>{let a=u*2*PI,h=v*(k?.25:.33),w=(k?.095:.135)*Math.pow(1-v,.62)*(1+.35*sin(v*PI)),x=w*sin(a),z=w*.42*cos(a)*(cos(a)>0?.25:1)+(k?.012+.012*(1-v):0)-.05*v*v+.02;return [o.x+B.x*x+U.x*h+N_.x*z,o.y+B.y*x+U.y*h+N_.y*z,o.z+B.z*x+U.z*h+N_.z*z,!k&&v>.72?mel('#e9772e','#3a2018',doux(.72,.9,v)):null]},{c:k?'#ffe3cf':'#e9772e',m:FOURRURE,inv:true})}},
  pirate(F){let c='#2c3148',bord=t=>.27*Math.pow(abs(cos(1.5*t)),1.5);F.tour([[.001,1.6],[.17,1.595],[.31,1.56],[.4,1.47],[.43,1.36],[.436,1.28]],c,TOILE,{nu:60});for(let k of [0,1])F.grille(96,8,(u,v)=>{let t=u*2*PI,b=cos(3*(t-PI)/1)*.5+.5,r=.436+.17*v*b+.045*Math.sin(v*PI/2)*(1-b)-k*.006,y=1.285+.02*v+(.26*(1-b)+.05)*Math.pow(v,.9);return [r*sin(t),y,r*cos(t),v>.86?gold:null,k?.8:1]},{c,m:TOILE});let p=[0,1.445,.505];F.boule(...p,.045,.042,.018,'#fffcf0',LISSE);F.boule(0,1.408,.505,.026,.02,.015,'#fffcf0',LISSE);for(let s of [-1,1]){F.boule(s*.017,1.447,.521,.0115,.0125,.006,'#1b1b26',LISSE,{nu:9,nv:6});F.tube([[s*.075,1.4,.497],[0,1.385,.51],[-s*.075,1.37,.497]],()=>.0095,{c:'#fffcf0',m:LISSE,nv:8,nu:7})}F.tube([[.4,1.46,.02],[.46,1.62,-.04],[.44,1.76,-.13],[.36,1.82,-.22]],t=>[.008,.055*sin(PI*(.12+.82*t))],{c:'#e2413f',m:POIL,uv:'poil',nv:20,nu:10,haut:V(1,.2,0)})},
  sorcier(F){let c='#59409b';F.grille(80,16,(u,v)=>{let t=u*2*PI,k=v,y=li(2.12,1.36,k),r=.425*Math.pow(k,.86)+.001,pl=.02*bosse(k-.42,.05)-.022*bosse(k-.5,.04)+.012*bosse(k-.72,.05),dx=.13*Math.pow(1-k,2.2),dz=-.2*Math.pow(1-k,1.7);return [dx+(r+pl)*sin(t),y-.06*Math.pow(1-k,3),dz+(r+pl)*cos(t),null,1-6*max(0,-pl)]},{c,m:TOILE});for(let k of [0,1])F.grille(80,8,(u,v)=>{let t=u*2*PI,r=.42+.25*v;return [r*sin(t),1.345-.03*v*v+.022*v*sin(t*3+.5)-k*.008,r*cos(t),v>.93?mel(c,'#ffe08a',.6):null,k?.7:1]},{c,m:TOILE});F.tour([[.41,1.43],[.424,1.425],[.434,1.355],[.425,1.35]],gold,TOILE,{nu:60});let b=[[-.045,1.43],[.045,1.43],[.045,1.352],[-.045,1.352],[-.045,1.43]];for(let i=0;i<4;i++)F.tube([[b[i][0],b[i][1],.436],[b[i+1][0],b[i+1][1],.436]],()=>.008,{c:'#fff0b0',m:METAL,nv:2,nu:6});for(let [t,y,r] of [[.42,1.56,.04],[-.5,1.52,.034],[-.12,1.72,.036],[1.5,1.6,.04],[2.6,1.55,.038],[-1.7,1.62,.036],[3.6,1.72,.03]]){let k=(2.12-y)/.76,R=.425*Math.pow(k,.86)+.006;astre(F,[.13*Math.pow(1-k,2.2)+R*sin(t),y-.06*Math.pow(1-k,3),-.2*Math.pow(1-k,1.7)+R*cos(t)],[sin(t),.45,cos(t)],r,'#ffe48a')}},
  or(F){let n=7;for(let k of [0,1])F.grille(98,8,(u,v)=>{let t=u*2*PI,q=abs(((u*n)%1)-.5)*2,h=.075+.12*Math.pow(q,1.5),r=.405-.008*k+.03*(1-v);return [r*sin(t),1.385+h*(1-v),-.015+r*cos(t)]},{c:gold,m:METAL});for(let y of [1.385,1.43])F.tube(Array.from({length:33},(_,i)=>{let a=i/32*2*PI;return [.412*sin(a),y,-.015+.412*cos(a)]}),()=>.009,{c:'#ffd772',m:METAL,nv:64,nu:7,bouts:false});for(let i=0;i<n;i++){let t=i/n*2*PI,g=(i+.5)/n*2*PI;F.boule(.436*sin(t),1.592,-.015+.436*cos(t),.02,.02,.02,'#ffe39a',METAL,{nu:12,nv:8});F.boule(.413*sin(g),1.408,-.015+.413*cos(g),.017,.02,.014,i%2?'#e2413f':'#3f9fd0',LISSE,{rot:[0,g,0],nu:12,nv:8})}},
  etoile(F){anneau(F,1.4,.026,.435,'#33468c',TOILE);anneau(F,1.426,.004,.437,gold,METAL);anneau(F,1.374,.004,.437,gold,METAL);F.tube([[0,1.42,.432],[0,1.5,.425],[0,1.55,.415]],()=>.009,{c:gold,m:METAL,nv:6,nu:7});for(let s of [1,-1])etoile(F,[0,1.6,.41],[0,.1,s],.135,'#ffe48a');F.boule(0,1.6,.43,.03,.03,.026,'#fff6cf',LISSE);for(let i=1;i<8;i++){let t=i*.785;etoile(F,[.446*sin(t),1.4,.446*cos(t)],[sin(t),0,cos(t)],.028,'#ffe48a')}},
  diademe(F){anneau(F,1.39,.014,.435,'#fff2c0',METAL);['#7cc35a','#8ad4ef','#ffc93c','#4b8fe0','#d08cf0'].forEach((c,n)=>{let t=(n-2)*.3,h=n===2?.17:.115,x=.437*sin(t),z=.437*cos(t);F.tube([[x,1.4,z],[x*1.02,1.4+h*.4,z*1.02],[x*1.02,1.4+h,z*1.02]],k=>[.02*sin(PI*(.2+.78*k)),.034*sin(PI*(.2+.78*k))],{c,m:LISSE,nv:8,nu:6,haut:V(sin(t),0,cos(t))});for(let s of [-1,1])F.tube([[x,1.4,z],[.445*sin(t+s*.09),1.4+h*.35,.445*cos(t+s*.09)],[.445*sin(t+s*.05),1.4+h*.62,.445*cos(t+s*.05)]],()=>.0055,{c:gold,m:METAL,nv:8,nu:6})})}
 }
 // ---------- Assemblage, avec les formes gardées en mémoire pour chaque allure
 const cache=new Map(),gens=new Map()
 function formes(cle,v,c,hat,q){
  let r=gens.get(cle);if(r)return r;r=cache.get(cle);if(r){cache.delete(cle);cache.set(cle,r);return r}
  let P_=PATRONS[v.tenue]||PATRONS.tunique,S=buste(q.forme||P_.forme||'robe'),F=atelier(),pant=q.pantalon||'#54445b',bottes=q.bottes||'#5f3f33',jean=v.tenue==='salopette'
  r={sacQ:!!q.sac,echarpe:!!P_.echarpe}
  etoffe(F,S,c,TOILE,{teinte:P_.teinte&&((t,y)=>P_.teinte(t,y,c))});P_.pose(F,S,c,q)
  let laine=q.echarpe??(P_.echarpe?'#d9603a':0);r.echarpe=!!laine
  if(q.cape){cape(F,q.cape[0],{bord:q.cape[1]});bt(F,S,0,.632,.024,gold,METAL,.03)}
  if(P_.echarpe||leger&&v.tenue!=='marin')col(F,'#fff3d6');if(laine)echarpe(F,laine)
  for(let j of [0,1]){manche(F,j,q.manches||c,TOILE,{poignet:P_.pelisse||(P_.pyjama?mel(c,'#fff',.4):'#fff3d6'),pelisse:P_.pelisse});mainDetail(F,j,q.gants||q.peau,!!q.gants);jambe(F,j,pant,jean?JEAN:TOILE,bottes,{large:P_.large,pyjama:P_.pyjama})}
  r.corps=F.fin(1);r.cape=F.cape?.fin()||null
  F=atelier();peindreTete(F,q)
  if(v.visage==='taches'){semer(3);for(let s of [-1,1])for(let i=0;i<11;i++){let x=s*(.05+.17*al()),y=.945-.05*al()+.02*abs(x),p=devant(x,y);F.boule(p[0],p[1],p[2],.0042+.003*al(),.0042+.002*al(),.0016,mel(q.peau,'#9c4a24',.62),PEAU,{nu:7,nv:4,rot:[0,x*2.6,0]})}}
  if(v.visage==='lunettes'){let c2='#5a3524';for(let s of [-1,1]){F.tube(Array.from({length:21},(_,i)=>{let a=i/20*2*PI;return [s*OX+.088*sin(a),OY-.004+.09*cos(a),.352-.05*max(0,s*sin(a))]}),()=>.0072,{c:c2,m:LISSE,nv:36,nu:7,bouts:false});F.tube([[s*(OX+.086),OY+.01,.302],[s*.345,OY+.012,.16],[s*.362,OY+.005,.0]],()=>[.0045,.0075],{c:c2,m:LISSE,nv:8,nu:6})}F.tube([[-.056,OY+.008,.35],[0,OY+.022,.362],[.056,OY+.008,.35]],()=>.0065,{c:c2,m:LISSE,nv:8,nu:6})}
  r.tete=F.fin();F=atelier();let D=atelier();coiffure(F,D,q,v.coupe);r.cheveux=F.fin();r.dessus=D.fin()
  F=atelier();chapeau(F,q,c,hat);RARES[v.chapeau]?.(F);r.chapeau=F.fin();r.nu=['nu','couronne','lunettes','soin'].includes(q.coiffe)
  r.sac=q.sac?sacADos(S):null;r.pan=laine&&!q.cape?panEcharpe(laine):null;r.visage=visageMobile(q)
  cache.set(cle,r);if(leger){gens.set(cle,r);cache.delete(cle)}else if(cache.size>14){let [k,o]=cache.entries().next().value;cache.delete(k);for(let g of [o.corps,o.tete,o.cheveux,o.dessus,o.chapeau,o.sac,o.pan,o.cape,...Object.values(o.visage)])g?.dispose()}
  return r
 }
 const b150=(m,g)=>m.cape150=g
 const piecesDe=r=>r.userData.pieces150??=[]
 function habiller(root,v,[c,hat,q]){
  let m=root.userData,a=m.a,sq=squelette(root),f=formes(JSON.stringify(leger?[v,c,hat,q]:v),v,c,hat,q),P=piecesDe(root)
  // Les anciennes formes simples s'en vont ; ce que d'autres scripts ont ajouté (outils, parures) reste.
  for(let e of P)e.removeFromParent();P.length=0
  for(let e of [...a.children])if(e.isInstancedMesh||e===m.ribbon35)a.remove(e)
  for(let {arm,leg} of m.limbs)for(let g of [arm,leg])for(let e of [...g.children])if(e.isMesh)g.remove(e)
  let poser=(g,p=a,o=0)=>{if(!g)return null;let e=new T.Mesh(g,matFixe);e.castShadow=!!o;e.receiveShadow=true;p.add(e);P.push(e);return e}
  let corps=new T.SkinnedMesh(f.corps,matPeau);corps.bind(sq,new T.Matrix4());corps.boundingSphere=new T.Sphere(V(0,.8,0),1.6);corps.castShadow=corps.receiveShadow=true;root.add(corps);P.push(corps)
  let tete_=poser(f.tete),cheveux=poser(f.cheveux,a,1),dessus=poser(f.dessus),chap=poser(f.chapeau,a,1),sac=poser(f.sac,a,1);if(dessus)dessus.visible=f.nu;if(chap)chap.scale.set(.93,.95,.93)
  for(let g of a.children)if(g.isGroup&&!P.includes(g)&&g!==m.ribbon35)g.scale.set(.93,.95,.93)
  b150(m,null);if(f.cape){let g=group(a,0,.66,-.04),e=poser(f.cape,g,1);e.position.set(0,-.66,.04);P.push(g);b150(m,g)}
  m.ribbon35=null;if(f.pan){let g=group(a,f.sacQ?-.06:-.05,f.sacQ?.69:.7,f.sacQ?-.36:-.14);g.userData.sac=f.sacQ;poser(f.pan,g);if(f.sacQ){let F=formes.pont??=(()=>{let F=atelier();ruban(F,[[-.05,.7,-.115],[-.055,.716,-.18],[-.06,.708,-.28],[-.06,.7,-.35]],.05,.0085,'#d9603a',TRICOT,{haut:V(0,1,0),nv:12});return F.fin()})();poser(F)}P.push(g);m.ribbon35=g}
  // Visage mobile
  let yeux=[],p0=devant(OX,OY),brows=[];for(let s of [-1,1]){let g=group(a,s*OX,OY,p0[2]-.03);g.rotation.y=s*.3;g.rotation.x=-.03;g.scale.set(.067,.087,.052);P.push(g);let b=new T.Mesh(globe,matieresOeil());b.receiveShadow=true;b.rotation.y=-s*.2;g.add(b);let h=poser(f.visage.s,g),l=poser(f.visage.b,g);l.rotation.x=PI*.5+.78;l.rotation.x=0;l.scale.y=-1;yeux.push([h,l]);let bp=devant(s*OX,1.105),r=poser(f.visage.sourcil);r.position.set(s*(OX+.004),1.104,bp[2]+.004);r.rotation.set(-.25,s*.42,s*.07);r.scale.x=s;brows.push([r,s])}
  let bz=devant(0,.862)[2],bo=poser(f.visage.bouche),ouv=poser(f.visage.ouverte);for(let e of [bo,ouv]){e.position.set(0,.853,bz+.0035);e.rotation.x=.12}ouv.visible=false
  let ouvert=[.78,-1],rig=a.userData.rig35={parts:[],human:true,phase:a.userData.rig35?.phase||Math.random()*5}
  rig.visage=(t,mood,pace)=>{let cl=clamp(1-abs((t%3.86)-.135)/.127,0,1),b=max(cl,mood===2?1:mood===1?.07:0),mv=sin(t*3.1)
   for(let [h,l] of yeux){h.rotation.x=-li(ouvert[0],-.18,b);l.rotation.x=li(-ouvert[1],.2,b*.9+.0)*1}
   for(let [r,s] of brows)r.position.y=1.104+.004*mv+.012*pace+(mood===1?.01:mood===2?-.006:0)
   ouv.visible=mood===1;bo.visible=mood!==1;bo.scale.set(mood===2?.72:1,mood===2?.6:1,1)}
  rig.visage(rig.phase,0,0)
  m.decoiffer=oui=>{if(chap)chap.visible=!oui;if(sac)sac.visible=!oui;if(m.ribbon35)m.ribbon35.visible=!oui;if(dessus)dessus.visible=oui||f.nu;for(let e of P)if(e.geometry===formes.pont)e.visible=!oui;for(let g of a.children)if(g.isGroup&&!P.includes(g))g.visible=!oui}
  accorder(root);return root
 }
 // Un villageois : même corps que le héros, avec sa coiffure, son chapeau et les habits de son métier.
 function habitant(root,c,hat,q){
  let v={coupe:q.coupe||(q.nattes?'nattes':q.chignon?'chignon':q.longs?'long':'court'),visage:q.binocles?'lunettes':q.visage||'rien',tenue:q.tenue||(q.tablier?'tablier':'habitant'),chapeau:''}
  leger=true;try{return habiller(root,v,[c,hat,{coiffe:'classique',cheveux:dark,meche:'#714328',peau:'#ffca99',...q,sac:0}])}finally{leger=false}
 }
 // Ceux qui sont nés avant ce fichier s'habillent un par un, du plus proche au plus lointain.
 ;(function peupler(){if(!gens150.length)return;let d=g=>Math.hypot(g[0].position.x-pos.x,g[0].position.z-pos.z);gens150.sort((a,b)=>d(b)-d(a));let g=gens150.pop();try{habitant(...g)}catch(e){console.warn(e)}setTimeout(peupler,30)})()
 return {habitant,habiller,pas,main,relacher,poing,mat:matFixe}
})()
