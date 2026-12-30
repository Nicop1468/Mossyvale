// La matière de tous les rochers : plaques taillées, fissures, couches, grain et lichen, calculés au pixel près.
// Le motif suit la place du rocher dans le monde : deux rochers de même forme n'ont jamais la même surface.
const roche150=(()=>{
 const T=THREE,N=512
 // Une seule image, qui se répète sans couture. r, g : pente ; b : hauteur ; a : fissures.
 const image=(()=>{
  let g=9173;const al=()=>(g=g*48271%2147483647)/2147483647,H=new Float32Array(N*N),F=new Float32Array(N*N)
  const lisse=f=>f*f*(3-2*f)
  const octave=n=>{let t=new Float32Array(n*n).map(al);return (x,y)=>{let u=x*n/N,v=y*n/N,a=Math.floor(u),b=Math.floor(v),f=lisse(u-a),e=lisse(v-b),q=(i,j)=>t[(i%n)+(j%n)*n];return (q(a,b)*(1-f)+q(a+1,b)*f)*(1-e)+(q(a,b+1)*(1-f)+q(a+1,b+1)*f)*e}}
  // Plaques : chaque éclat a sa hauteur et sa pente, et une arête vive avec ses voisins.
  const plaques=n=>{let c=Array.from({length:n*n},()=>[al()*.86+.07,al()*.86+.07,al(),al()-.5,al()-.5]);return (x,y)=>{let u=x*n/N,v=y*n/N,a=Math.floor(u),b=Math.floor(v),d1=9,d2=9,h=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){let q=c[((a+i+n)%n)+((b+j+n)%n)*n],X=u-a-i-q[0],Y=v-b-j-q[1],d=Math.hypot(X,Y);if(d<d1){d2=d1;d1=d;h=q[2]*.6+.2+X*q[3]*1.05+Y*q[4]*1.05}else if(d<d2)d2=d}return [h,d2-d1]}}
  const grand=plaques(5),petit=plaques(15),o=[6,16,40,96,200].map(octave),tx=octave(7),ty=octave(7)
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   let X=(x+26*(tx(x,y)-.5)+5*(o[2](x,y)-.5)+N)%N,Y=(y+26*(ty(x,y)-.5)+5*(o[2](y,x)-.5)+N)%N,[a,fa]=grand(X,Y),[b,fb]=petit(X,Y),grain=o[2](x,y)*.25+o[3](x,y)*.4+o[4](x,y)*.35,ouvre=Math.max(0,o[1](x,y)*1.6-.45)
   let creux=Math.max(0,1-fa/.045)*Math.min(1,ouvre+.08),fin=Math.max(0,1-fb/.07)*Math.min(1,ouvre)
   F[x+y*N]=Math.min(1,creux+.55*fin);H[x+y*N]=a*.48+b*.24+grain*.2+o[0](x,y)*.1-.22*creux-.1*fin}
  let d=new Uint8Array(N*N*4),oct=v=>Math.max(0,Math.min(255,Math.round(v)))
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){let k=x+y*N,dx=H[(x+1)%N+y*N]-H[(x+N-1)%N+y*N],dy=H[x+(y+1)%N*N]-H[x+(y+N-1)%N*N];d[k*4]=oct(127.5+dx*1000);d[k*4+1]=oct(127.5+dy*1000);d[k*4+2]=oct(H[k]*255);d[k*4+3]=oct(F[k]*255)}
  let t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;t.clone=()=>t;return t})()

 // La mousse, la neige et le sable restent dans les creux et découvrent les bosses.
 // Couches : des bancs de quelques centimètres, plus ou moins clairs, séparés par un joint d'ombre.
 // Arêtes usées, plus claires ; lichen pâle par plaques.
 const COULEUR=`#include <color_fragment>
 float part150=1.;vec3 pente150=vec3(0.);
 #ifdef COUVERT150
 if(vC150>-.5)
 #endif
 {vec3 n150=normalize(vNormal)*mat3(viewMatrix),w150=pow(abs(n150),vec3(5.));w150/=w150.x+w150.y+w150.z;vec3 p150=vR150;
  // De côté, le motif est couché : la pierre se lit en couches.
  p150.xz+=.13*sin(p150.y*1.7+p150.zx*.6);
  vec4 a150=vec4(.5,.5,.5,0.),b150=a150,s150=vec4(0.),t150=vec4(0.);
  if(w150.x>.02){a150=texture2D(img150,p150.zy*vec2(.26,.42));b150=texture2D(img150,p150.zy*vec2(.83,1.2)+.37);s150+=w150.x*a150;t150+=w150.x*b150;pente150+=w150.x*vec3(0.,a150.g+.6*b150.g-.8,a150.r+.6*b150.r-.8);}
  if(w150.y>.02){a150=texture2D(img150,p150.xz*.3);b150=texture2D(img150,p150.xz*.93+.61);s150+=w150.y*a150;t150+=w150.y*b150;pente150+=w150.y*vec3(a150.r+.6*b150.r-.8,0.,a150.g+.6*b150.g-.8);}
  if(w150.z>.02){a150=texture2D(img150,p150.xy*vec2(.26,.42)+.19);b150=texture2D(img150,p150.xy*vec2(.83,1.2)+.73);s150+=w150.z*a150;t150+=w150.z*b150;pente150+=w150.z*vec3(a150.r+.6*b150.r-.8,a150.g+.6*b150.g-.8,0.);}
  float h150=s150.b*.62+t150.b*.38;
  #ifdef COUVERT150
  part150=smoothstep(.36,.64,vC150+(h150-.5)*1.1);
  #endif
  float y150=p150.y*3.1+.55*sin(p150.x*.9)+.5*sin(p150.z*1.1)+1.6*(s150.b-.5),l150=floor(y150),q150=fract(y150),flanc150=1.-w150.y,j150=smoothstep(.0,.05,q150)*(1.-smoothstep(.9,1.,q150)),v150=fract(sin(l150*78.233)*43758.5453);
  float ton150=.6+.7*smoothstep(.24,.74,h150);
  ton150*=mix(1.,(.86+.26*v150)*mix(.8,1.,j150),flanc150*.8);
  ton150*=1.-.62*s150.a;ton150*=1.-.34*t150.a;
  vec3 c150=diffuseColor.rgb*ton150;c150=mix(c150,c150*1.08+.012,smoothstep(.56,.74,h150));
  float g150=smoothstep(.6,.68,texture2D(img150,p150.xz*.11+p150.y*.07).b*.7+t150.b*.3);c150=mix(c150,mix(c150,vec3(dot(c150,vec3(.4)))*vec3(1.12,1.1,.92)+.02,.5),g150*.38);
  c150*=mix(vec3(1.),vec3(1.05,1.,.93),v150*flanc150);
  diffuseColor.rgb=mix(diffuseColor.rgb*(.62+.5*t150.b+.28*s150.b)*(1.-.25*t150.a),c150,part150);
  float loin150=1.-smoothstep(14.,42.,length(vViewPosition));pente150*=(.35+.65*loin150)*mix(.6,1.,part150);}
 `
 function habiller(m,cle,avant,couvert){
  m.defines={...m.defines};if(couvert)m.defines.COUVERT150=''
  m.onBeforeCompile=(sh,r)=>{
   avant?.call(m,sh,r);sh.uniforms.img150={value:image}
   sh.vertexShader='varying vec3 vR150;\n'+(couvert?'attribute float roche150;varying float vC150;\n':'')+sh.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
 {vec4 q150=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 q150=instanceMatrix*q150;
 #endif
 vR150=mat3(modelMatrix)*q150.xyz;}${couvert?'vC150=roche150;':''}`)
   sh.fragmentShader='uniform sampler2D img150;varying vec3 vR150;\n'+(couvert?'varying float vC150;\n':'')+sh.fragmentShader.replace('#include <color_fragment>',COULEUR).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n {vec3 e150=normal*mat3(viewMatrix);pente150-=e150*dot(e150,pente150);normal=normalize(normal-mat3(viewMatrix)*pente150*1.25);roughnessFactor=clamp(roughnessFactor+.06*part150*step(.001,dot(abs(pente150),vec3(1.))),0.,1.);}')}
  m.customProgramCacheKey=()=>cle;return m
 }
 // Pour les rochers d'une seule couleur, dispersés sur la carte.
 const tons=new Map()
 function matiere(m){if(m.userData.roche150)return m;let k=m.uuid;if(!tons.has(k)){let n=m.clone();n.userData={...m.userData,roche150:true};habiller(n,'roche150');tons.set(k,n)}return tons.get(k)}
 // Pour les amas de buttes.js : l'attribut roche150 dit où la pierre est à nu.
 // Pour un cadre qui mêle pierre et autres matières : -1 dans l'attribut laisse la surface telle quelle.
 const mixte=(m,cle)=>habiller(m.clone(),'roche150'+cle,m.onBeforeCompile,true)
 const {mat}=details143.outils,amas=habiller(mat.clone(),'roche150c',mat.onBeforeCompile,true)
 // Montagnes : la pierre garde ses fissures, la neige ses congères.
 function montagne(o){let g=o.geometry,a=g.attributes.genre143;if(!g.attributes.roche150)g.setAttribute('roche150',new T.Float32BufferAttribute(Array.from(a.array,v=>v>2.5?1:0),1));o.material=amas;return o}
 return {matiere,mixte,amas,montagne,image}
})()
