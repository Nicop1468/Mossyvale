// Rendu final : occlusion douce, halo, étalonnage, et préparation des effets au démarrage.
// Positions : un objet immobile n'est plus recalculé à chaque image, un lieu caché n'est plus parcouru.
THREE.Object3D.prototype.updateMatrix=function(){
 let c=this.pose110??=new Float64Array(10),p=this.position,q=this.quaternion,e=this.scale
 c[0]=p.x;c[1]=p.y;c[2]=p.z;c[3]=q._x;c[4]=q._y;c[5]=q._z;c[6]=q._w;c[7]=e.x;c[8]=e.y;c[9]=e.z;this.parent110=this.parent
 this.matrix.compose(p,q,e);this.matrixWorldNeedsUpdate=true
}
THREE.Object3D.prototype.updateMatrixWorld=function(force){
 let c=this.pose110
 if(c&&!this.visible&&this.parent?.sommet110&&this.parent110===this.parent)return
 if(this.matrixAutoUpdate){let p=this.position,q=this.quaternion,e=this.scale
  if(!c||c[0]!==p.x||c[1]!==p.y||c[2]!==p.z||c[3]!==q._x||c[4]!==q._y||c[5]!==q._z||c[6]!==q._w||c[7]!==e.x||c[8]!==e.y||c[9]!==e.z||this.parent110!==this.parent)this.updateMatrix()}
 if(this.matrixWorldNeedsUpdate||force){this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=false;force=true}
 let l=this.children;for(let i=0,n=l.length;i<n;i++){let o=l[i];if(o.matrixWorldAutoUpdate===true||force===true)o.updateMatrixWorld(force)}
}
const lumiere110=(()=>{
 const T=THREE,etat={pret:false,palier:2,voile:{value:1}},trou={value:new Float32Array(4)},trouB={value:new Float32Array(4)}
 // Ce qui cache le héros s'ouvre en rond, avec un bord tramé, au lieu de disparaître ou de s'aplatir.
 const percer=v=>`
 #ifndef LISSE110
 if(trou110.w>.01){vec3 q110=-${v};if(q110.z-trou110.z>.15&&dot(viewMatrix[1].xyz,q110)+cameraPosition.y>trouB110.y){
  float d110;if(trouB110.x>.5)d110=length(q110.xy-trou110.xy);else{vec3 a110=normalize(trou110.xyz);float t110=max(dot(q110,a110),.05);d110=length(q110-a110*t110)*mix(1.,length(trou110.xyz)/t110,.55);}
  if(smoothstep(trou110.w*.62,trou110.w,d110)<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.96+.02)discard;}}
 #endif
`
 const uni='uniform vec4 trou110,trouB110;\n'
 for(let k of ['physical','basic']){let s=T.ShaderLib[k];s.uniforms.trou110=trou;s.uniforms.trouB110=trouB;s.fragmentShader=uni+s.fragmentShader}
 T.ShaderLib.basic.vertexShader='varying vec3 vTrou110;\n'+T.ShaderLib.basic.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvTrou110=-mvPosition.xyz;')
 T.ShaderLib.basic.fragmentShader='varying vec3 vTrou110;\n'+T.ShaderLib.basic.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>'+percer('vTrou110'))
 // Tout ce qui passe trop près de l'objectif se dissout au lieu de boucher la vue.
 T.ShaderLib.physical.fragmentShader=T.ShaderLib.physical.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 #ifdef LAMPE110
 #define PRES110 2.9
 #else
 #define PRES110 1.35
 #endif
 if(vViewPosition.z<PRES110&&dot(cameraPosition,cameraPosition)>.0001){
  vec3 face110=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),haut110=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
  float trame110=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  if(!(abs(dot(face110,haut110))>.8&&dot(vViewPosition,haut110)>.25)&&trame110>smoothstep(.45,PRES110,vViewPosition.z))discard;
 }`+percer('vViewPosition'))
 // Relief et rugosité : une texture de bruit procédural, projetée sur tout le décor.
 const relief=(()=>{const N=512,d=new Uint8Array(N*N*4);let g=4211;const al=()=>(g=g*16807%2147483647)/2147483647
  const octave=n=>{let t=new Float32Array(n*n);for(let i=0;i<t.length;i++)t[i]=al();return (x,y)=>{let u=x*n/N,v=y*n/N,a=Math.floor(u),b=Math.floor(v),f=u-a,e=v-b;f=f*f*(3-2*f);e=e*e*(3-2*e);let q=(i,j)=>t[(i%n)+(j%n)*n];return (q(a,b)*(1-f)+q(a+1,b)*f)*(1-e)+(q(a,b+1)*(1-f)+q(a+1,b+1)*f)*e}}
  const o=[8,16,32,64,128,256].map(octave),p=[octave(4),octave(12)];for(let y=0;y<N;y++)for(let x=0;x<N;x++){let v=o.map(f=>f(x,y)),fin=v[2]*.2+v[3]*.32+v[4]*.3+v[5]*.18,gros=1-Math.abs(v[0]*.5+v[1]*.32+v[2]*.18-.5)*2.6,r=p[0](x,y)*.45+p[1](x,y)*.3+v[4]*.25,k=(x+y*N)*4;d[k]=fin*255;d[k+1]=Math.max(0,gros)*255;d[k+2]=r*255;d[k+3]=255}
  let t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;t.clone=()=>t;return t})()
 {let P=T.ShaderLib.physical;P.uniforms.bosse110={value:relief}
  P.fragmentShader='uniform sampler2D bosse110;\n'+P.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 #ifdef FEUILLE110
 #define FORCE_BOSSE110 .8
 #else
 #define FORCE_BOSSE110 2.7
 #endif
 #ifndef LISSE110
 {mat3 M110=mat3(viewMatrix);vec3 nm110=normal*M110,w110=(-vViewPosition)*M110+cameraPosition;float d110=length(vViewPosition),f110=1.-smoothstep(8.,24.,d110);
  if(f110>.01){vec3 a110=abs(nm110);bool haut=a110.y>max(a110.x,a110.z),cote=a110.x>a110.z;vec2 u110=(haut?w110.xz:cote?w110.zy:w110.xy)*.36;float l110=max(0.,log2(d110*.42));
   vec3 h110=textureLod(bosse110,u110,l110).rgb;vec2 e110=vec2(.0034,0.),k110=vec2(.62,.38);float b110=dot(h110.rg,k110);
   vec2 g110=vec2(dot(textureLod(bosse110,u110+e110.xy,l110).rg,k110)-b110,dot(textureLod(bosse110,u110+e110.yx,l110).rg,k110)-b110)*FORCE_BOSSE110*f110;
   normal=normalize(normal-M110*(haut?vec3(g110.x,0.,g110.y):cote?vec3(0.,g110.y,g110.x):vec3(g110.x,g110.y,0.)));
   roughnessFactor=clamp(roughnessFactor*mix(1.,.62+.62*h110.b,f110),.12,1.);
   float m110=trouB110.z*smoothstep(.45,.92,nm110.y)*smoothstep(.38,.62,h110.b*.6+b110*.55);roughnessFactor=mix(roughnessFactor,.16+.2*h110.r,m110*.92);diffuseColor.rgb*=1.-.3*trouB110.z*(.4+.6*smoothstep(.2,.9,nm110.y));}}
 #endif`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
 #if NUM_DIR_LIGHTS>0
 {vec3 L110=directionalLights[0].direction,Vu110=normalize(vViewPosition),C110=directionalLights[0].color;
 #ifdef FEUILLE110
  float t110=pow(clamp(dot(Vu110,-normalize(L110+normal*.35)),0.,1.),3.)*.85+clamp(-dot(normal,L110),0.,1.)*.2;reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.12,1.15,.5)*C110*t110*.34;
 #elif defined(LISSE110)
  float t110=pow(1.-clamp(dot(normal,Vu110),0.,1.),2.6)*(.35+.65*clamp(dot(Vu110,-L110)*.5+.6,0.,1.));reflectedLight.directDiffuse+=(diffuseColor.rgb*.7+vec3(.12,.05,.03))*C110*t110*.16;
 #endif
 }
 #endif`)}
 // Une lampe éteinte ou une face à l'ombre n'apporte rien : inutile de la calculer. L'image reste identique.
 {let c=T.ShaderChunk.lights_fragment_begin,r='RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );',o='( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap'
  if(c.split(r).length>3&&c.includes(o)){c=c.replace(r,'if(directLight.visible){'+r+'}').replace(o,'( directLight.visible && receiveShadow && dot( geometryNormal, directLight.direction ) > 0. ) ? getShadow( directionalShadowMap');T.ShaderChunk.lights_fragment_begin=c}}
 // Ombres douces : nettes au contact, plus floues à mesure que l'objet s'éloigne du sol.
 function ombresDouces(){let c=T.ShaderChunk.shadowmap_pars_fragment,a='#if defined( SHADOWMAP_TYPE_PCF )';if(!c.includes(a)||c.includes('ign110'))return;T.ShaderChunk.shadowmap_pars_fragment=c.replace(a,`#if defined( SHADOWMAP_TYPE_PCF )
   {vec2 px110=1./shadowMapSize;float ign110=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2832,s110=0.,n110=0.;
   for(int i=0;i<9;i++){float r=sqrt((float(i)+.5)/9.),t=float(i)*2.39996+ign110;float z=unpackRGBAToDepth(textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*px110*9.,0.));if(z<shadowCoord.z-.0006){s110+=z;n110+=1.;}}
   if(n110<.5)shadow=1.;else{float w110=clamp((shadowCoord.z-s110/n110)*88.*12.,1.5,11.),o110=0.;for(int i=0;i<16;i++){float r=sqrt((float(i)+.5)/16.),t=float(i)*2.39996+ign110;o110+=step(shadowCoord.z,unpackRGBAToDepth(textureLod(shadowMap,shadowCoord.xy+vec2(cos(t),sin(t))*r*px110*w110,0.)));}shadow=o110/16.;}}
  #elif defined( SHADOWMAP_TYPE_PCF_110 )`)}
 // Ciel HDR : la voûte éclaire et se reflète sur toutes les matières.
 const ciel=(()=>{let sc=new T.Scene(),m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,toneMapped:false,uniforms:{haut:{value:new T.Color()},bord:{value:new T.Color()},sol:{value:new T.Color()},astre:{value:new T.Color()},dir:{value:new T.Vector3(0,1,0)},force:{value:1}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 haut,bord,sol,astre,dir;uniform float force;
  float hz(vec2 q){return fract(sin(dot(q,vec2(54.27,127.51)))*4375.13);}float br(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}
  void main(){vec3 v=normalize(d);vec3 c=mix(bord,haut,pow(clamp(v.y,0.,1.),.55));if(v.y>0.){vec2 q=v.xz/(v.y+.22)*2.2;float n=br(q)*.6+br(q*2.3)*.3+br(q*5.)*.1;c=mix(c,vec3(dot(bord,vec3(.4)))*1.9+astre*.05,smoothstep(.52,.8,n)*.6*smoothstep(0.,.3,v.y));}
  c=mix(c,sol,smoothstep(.02,-.18,v.y));float s=max(dot(v,dir),0.);c+=astre*(pow(s,900.)*46.+pow(s,48.)*1.1+pow(s,6.)*.12);gl_FragColor=vec4(c*force,1.);}`});let voute=new T.Mesh(new T.SphereGeometry(20,32,20),m);sc.add(voute)
  // Three.js jette puis refait son effet de fond à chaque ciel : on le garde, sinon le jeu accroche toutes les dix secondes.
  voute.onBeforeRender=R=>{let p=R.info.programs.find(p=>p.name==='PMREM.Background');if(p&&!p.garde132){p.garde132=true;p.usedTimes++}}
  let gen=null,actuel=null,cle='',actif=false;return {get actif(){return actif},activer(){actif=true},maj(R,scene,k,regle){if(!actif||k===cle)return;cle=k;regle(m.uniforms);gen??=new T.PMREMGenerator(R);let c=R.getRenderTarget(),a=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;let r=gen.fromScene(sc,.015,.1,60);R.shadowMap.autoUpdate=a;R.setRenderTarget(c);scene.environment=r.texture;let v=actuel;actuel=r;v?.dispose()}}})()
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),plan=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,2);quad.frustumCulled=false;plan.add(quad)
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const passe=(u,f)=>new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:Object.fromEntries(Object.entries(u).map(([k,x])=>[k,{value:x}])),vertexShader:V,fragmentShader:'varying vec2 v;\n'+f})
 const ao=passe({prof:null,inv:new T.Matrix4(),proj:new T.Matrix4(),pas:new T.Vector2(),rayon:.6},`uniform sampler2D prof;uniform mat4 inv,proj;uniform vec2 pas;uniform float rayon;
 // Position lue au centre exact d'un pixel de profondeur : entre deux pixels, le sol se rayait de bandes sombres.
 vec3 vue(vec2 u){ivec2 t=textureSize(prof,0),q=clamp(ivec2(floor(u*vec2(t)+.01)),ivec2(0),t-1);vec4 p=inv*vec4(vec3((vec2(q)+.5)/vec2(t),texelFetch(prof,q,0).x)*2.-1.,1.);return p.xyz/p.w;}
 void main(){
  float d=texture2D(prof,v).x;if(d>.99999){gl_FragColor=vec4(1.);return;}
  vec3 p=vue(v),dx1=vue(v+vec2(pas.x,0.))-p,dx2=p-vue(v-vec2(pas.x,0.)),dy1=vue(v+vec2(0.,pas.y))-p,dy2=p-vue(v-vec2(0.,pas.y));
  vec3 n=normalize(cross(abs(dx1.z)<abs(dx2.z)?dx1:dx2,abs(dy1.z)<abs(dy2.z)?dy1:dy2));
  float a=6.2831*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.;
  vec4 c=proj*vec4(p+vec3(rayon,0.,0.),1.),c0=proj*vec4(p,1.);float r=min(.16,abs(c.x/c.w-c0.x/c0.w)*.5);
  float asp=pas.x/pas.y;
  for(int i=0;i<14;i++){float k=(float(i)+.5)/14.,t=a+float(i)*2.39996;vec2 u=v+vec2(cos(t)*1.,sin(t)/asp)*r*sqrt(k);
   vec3 q=vue(u)-p;float l=dot(q,q);s+=max(0.,dot(q,n)-.012-.0016*-p.z)/(l+.02)*smoothstep(rayon*rayon*2.2,0.,l);}
  gl_FragColor=vec4(vec3(clamp(1.-s*.115*2.1,0.,1.)),1.);
 }`)
 const flouAo=passe({img:null,prof:null,pas:new T.Vector2(),raide:2400},`uniform sampler2D img,prof;uniform vec2 pas;uniform float raide;
 void main(){float z=texture2D(prof,v).x,s=texture2D(img,v).x,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 u=v+pas*float(i);float k=exp(-abs(texture2D(prof,u).x-z)*raide);s+=texture2D(img,u).x*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`)
 const vif=passe({img:null,pas:new T.Vector2()},`uniform sampler2D img;uniform vec2 pas;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.);vec3 k=texture2D(img,v+o*pas).rgb;if(k.x+k.y+k.z<=0.||!(k.x+k.y+k.z<60.))k=vec3(0.);c+=min(k,vec3(4.))*.25;}float l=max(c.r,max(c.g,c.b)),g=max(0.,l-1.02);gl_FragColor=vec4(c*g/max(l,.001)*1.25,1.);}`)
 const bas=passe({img:null,pas:new T.Vector2()},`uniform sampler2D img;uniform vec2 pas;void main(){vec3 c=texture2D(img,v).rgb*.25;c+=(texture2D(img,v+pas*vec2(1.,1.)).rgb+texture2D(img,v+pas*vec2(-1.,1.)).rgb+texture2D(img,v+pas*vec2(1.,-1.)).rgb+texture2D(img,v-pas).rgb)*.1875;gl_FragColor=vec4(c,1.);}`)
 const haut=passe({img:null,pas:new T.Vector2(),force:1},`uniform sampler2D img;uniform vec2 pas;uniform float force;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(img,v+pas*vec2(x,y)).rgb*(x==0&&y==0?.25:x==0||y==0?.125:.0625);gl_FragColor=vec4(c*force,1.);}`);haut.blending=T.AdditiveBlending;haut.transparent=true
 const fin=passe({img:null,halo:null,omb:null,ao1:0,nuit:0,pluie:0,grain:0,vig:1,vol:null,raisK:0,raisC:new T.Color('#ffe2b0'),chaud:0,net110:1},`uniform sampler2D vol;uniform float raisK,chaud,net110;uniform vec3 raisC;uniform sampler2D img,halo,omb;uniform float ao1,nuit,pluie,grain,vig;
 void main(){
  vec3 c=texture2D(img,v).rgb;
  if(!(c.r+c.g+c.b<99.)||c.r+c.g+c.b<.0001){vec2 px=1./vec2(textureSize(img,0));vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec3 q=texture2D(img,v+px*vec2(i<2?float(i)*4.-2.:0.,i<2?0.:float(i)*4.-10.)).rgb;if(q.r+q.g+q.b<99.){s+=q;w+=1.;}}c=w>0.?s/w:vec3(0.);}
  c=max(c,0.);
  if(ao1>.5){float a=mix(1.,texture2D(omb,v).x,smoothstep(.3,1.,texture2D(img,v).a));float l=dot(c,vec3(.3,.59,.11));c*=mix(mix(vec3(.55,.47,.58),vec3(1.),a),vec3(1.),smoothstep(.75,1.3,l)*.6);}
  // Netteté : un léger renfort des contours, sans liseré.
  if(net110>.01){vec2 px=1./vec2(textureSize(img,0));vec3 a=min(texture2D(img,v+vec2(px.x,0.)).rgb,vec3(4.)),b=min(texture2D(img,v-vec2(px.x,0.)).rgb,vec3(4.)),d=min(texture2D(img,v+vec2(0.,px.y)).rgb,vec3(4.)),e=min(texture2D(img,v-vec2(0.,px.y)).rgb,vec3(4.));vec3 m=min(min(a,b),min(d,e)),M=max(max(a,b),max(d,e)),g=c+(c*4.-a-b-d-e)*.11*net110;if(M.r+M.g+M.b<12.)c=clamp(g,min(m,c)*.96,max(M,c)*1.04);}
  if(raisK>.01)c+=raisC*texture2D(vol,v).x*raisK;
  c+=texture2D(halo,v).rgb*(.34+.3*nuit);
  vec3 h=max(c-.82,0.);c=min(c,.82)+.2*(1.-exp(-h/.2));
  float l=dot(c,vec3(.299,.587,.114));
  c=mix(c,c*c*(3.-2.*c),.07);
  float s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));c=mix(vec3(l),c,1.+.05*(1.-s)-.1*s-.1*pluie);
  c+=mix(vec3(-.006,.0,.022),vec3(.018,.007,-.014),smoothstep(.12,.8,l))*(1.-.5*nuit);
  c*=mix(vec3(1.),vec3(1.05,1.,.92),chaud);c=mix(c,vec3(l)*vec3(.86,.96,1.18),nuit*.16);
  c*=mix(1.,smoothstep(1.25,.32,length((v-.5)*vec2(1.05,.95))),.15*vig);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(c,1.);
 }`)
 // Flou d'objectif du mode photo : net sur le sujet, disques doux devant et derrière.
 const objectif=passe({img:null,prof:null,pas:new T.Vector2(),bords:new T.Vector2(),net:5,force:0},`uniform sampler2D img,prof;uniform vec2 pas,bords;uniform float net,force;
 float loin(vec2 u){float d=textureLod(prof,u,0.).x;return bords.x*bords.y/(bords.y-d*(bords.y-bords.x));}
 float disque(float z){return clamp((abs(z-net)-.35)/max(z,.2)*force,0.,1.);}
 void main(){
  float z=loin(v),c=disque(z),w=1.;vec4 base=texture2D(img,v);vec3 s=min(base.rgb,vec3(6.));if(!(s.r+s.g+s.b<99.))s=vec3(0.);
  for(int i=1;i<72;i++){float r=sqrt(float(i)/72.),a=float(i)*2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*pas;float q=loin(u),k=disque(q);if(q>z)k=min(k,c*2.);vec3 p=min(textureLod(img,u,0.).rgb,vec3(6.));if(!(p.r+p.g+p.b<99.))p=s/w;s+=mix(s/w,p,smoothstep(r-.12,r+.12,k));w+=1.;}
  gl_FragColor=vec4(s/w,base.a);
 }`)
 // Lumière volumétrique : on suit chaque rayon de vue dans la carte d'ombre du soleil.
 const rais=passe({prof:null,ombre:null,inv:new T.Matrix4(),cam:new T.Matrix4(),sol:new T.Matrix4(),dir:new T.Vector3()},`#include <packing>
 uniform sampler2D prof,ombre;uniform mat4 inv,cam,sol;uniform vec3 dir;
 void main(){vec4 p=inv*vec4(vec3(v,texture2D(prof,v).x)*2.-1.,1.);vec3 q=p.xyz/p.w;float l=min(length(q),19.);vec3 o=cam[3].xyz,r=normalize(mat3(cam)*q);
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),s=0.;for(int i=0;i<22;i++){vec3 w=o+r*l*(float(i)+j)/22.;vec4 h=sol*vec4(w,1.);vec3 u=h.xyz/h.w;float e=u.x<0.||u.x>1.||u.y<0.||u.y>1.||u.z>1.?.75:step(u.z-.0012,unpackRGBAToDepth(textureLod(ombre,u.xy,0.)));s+=e*exp(-max(0.,w.y-1.)*.16);}
 float g=.62,c=dot(r,dir),ph=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.42+.16;gl_FragColor=vec4(vec3(min(1.,s/22.*l/19.*ph*1.15)),1.);}`)
 // Flou de mouvement : seulement le décor, jamais le héros.
 const file=passe({img:null,prof:null,inv:new T.Matrix4(),avant:new T.Matrix4(),force:1,heros:4},`uniform sampler2D img,prof;uniform mat4 inv,avant;uniform float force,heros;
 void main(){float z=texture2D(prof,v).x;vec4 w=inv*vec4(vec3(v,z)*2.-1.,1.);w/=w.w;vec4 a=avant*w;vec4 base=texture2D(img,v);vec2 d=(v-(a.xy/a.w*.5+.5))*force;float l=length(d);if(l>.028)d*=.028/l;
 vec4 c0=inv*vec4(0.,0.,-1.,1.);float loin=smoothstep(heros+.7,heros+3.,distance(c0.xyz/c0.w,w.xyz));d*=loin;if(l*loin<.0009){gl_FragColor=base;return;}
 vec3 s=base.rgb;float n=1.,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;for(int i=-4;i<=4;i++){if(i==0)continue;vec3 c=textureLod(img,v+d*(float(i)+j)/8.,0.).rgb;if(c.r+c.g+c.b<99.){s+=c;n+=1.;}}gl_FragColor=vec4(s/n,base.a);}`)
 const vpA=new T.Matrix4(),vpB=new T.Matrix4(),vInv=new T.Matrix4();let vpT=0,vpC=null
 let net=null,vite=null
 let rt=null,demi=[],niveaux=[],taille=new T.Vector2(),fond=new T.Color(),lentes=0,mes=0,t0=0
 const cible=(w,h,t)=>new T.WebGLRenderTarget(Math.max(1,w),Math.max(1,h),{depthBuffer:false,type:t,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 function vider(){rt?.dispose();rt=null;net?.dispose();net=null;vite?.dispose();vite=null;for(let c of [...demi,...niveaux])c.dispose();demi=[];niveaux=[]}
 function preparer(R,p){
  R.getDrawingBufferSize(taille);let {x:w,y:h}=taille
  if(rt&&rt.width===w&&rt.height===h&&rt.palier===p)return
  vider();rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:p>1?4:2,stencilBuffer:true,depthTexture:new T.DepthTexture(w,h,T.UnsignedInt248Type,undefined,undefined,undefined,undefined,undefined,undefined,T.DepthStencilFormat)});rt.palier=p
  // Même encodage que l'écran : les effets préparés servent aux deux.
  rt.isXRRenderTarget=true;rt.texture.colorSpace=T.SRGBColorSpace
  if(p>1)demi=[0,1,2,3].map(()=>cible(w>>1,h>>1,T.UnsignedByteType));for(let i=0,a=w>>1,b=h>>1;i<5&&Math.min(a,b)>8;i++,a>>=1,b>>=1)niveaux.push(cible(a,b,T.HalfFloatType))
 }
 function tirer(R,m,c){quad.material=m;R.setRenderTarget(c);R.render(plan,oeil)}
 const choisi=()=>eco63()||opts.fx===false||opts.finition===0?0:opts.finition===1?1:opts.finition===2?2:Math.min(2,etat.palier)
 function regler(p){etat.palier=p;lentes=0;if(typeof fusion110!=='undefined')fusion110.densite([.35,.75,1][choisi()])}
 // Qualité automatique : on descend d'un cran si l'image ne suit pas.
 function mesurer(){
  let n=performance.now();if(!t0||n-t0>400||!$('veil').hidden){t0=n;mes=0;return}
  mes++;if(n-t0<390)return;let ms=(n-t0)/mes;t0=n;mes=0;if(opts.finition!=null)return
  lentes=ms>25?lentes+1:Math.max(0,lentes-1);if(lentes>9&&etat.palier>0)regler(etat.palier-1)
 }
 function rendre(R,scene,camera,o={}){
  let p=choisi();mesurer()
  if(!p||!R.capabilities.isWebGL2){if(rt)vider();globalThis.ouvrir110?.(camera);R.render(scene,camera);trou.value[3]=0;return}
  preparer(R,p);let b=scene.background,auto=R.autoClear
  if(b?.isColor)scene.background=fond.copy(b).convertLinearToSRGB()
  R.setRenderTarget(rt);etat.voile.value=.25;globalThis.ouvrir110?.(camera);R.render(scene,camera);trou.value[3]=0;etat.voile.value=1;if(b)scene.background=b
  let sm=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false
  if(p>1){let u=ao.uniforms,w=demi[0].width,h=demi[0].height;u.prof.value=rt.depthTexture;u.inv.value.copy(camera.projectionMatrixInverse);u.proj.value.copy(camera.projectionMatrix);u.pas.value.set(1/w,1/h);u.rayon.value=o.rayon||.6;tirer(R,ao,demi[0]);flouAo.uniforms.raide.value=camera.isPerspectiveCamera?91.2/camera.near:2400
   let f=flouAo.uniforms;f.prof.value=rt.depthTexture;f.img.value=demi[0].texture;f.pas.value.set(1/w,0);tirer(R,flouAo,demi[1]);f.img.value=demi[1].texture;f.pas.value.set(0,1/h);tirer(R,flouAo,demi[0]);fin.uniforms.omb.value=demi[0].texture}
  let nette=rt.texture
  if(o.flou>0){net??=cible(rt.width,rt.height,T.HalfFloatType);let u=objectif.uniforms;u.img.value=rt.texture;u.prof.value=rt.depthTexture;u.bords.value.set(camera.near,camera.far);u.net.value=o.net;u.force.value=o.flou*1.9;let t=.022*Math.min(1.6,Math.max(.7,o.zoom||1));u.pas.value.set(t*rt.height/rt.width,t);tirer(R,objectif,net);nette=net.texture}
  // Rayons
  let k=o.rais||0;if(p>1&&k>.01&&o.soleil?.shadow.map){let u=rais.uniforms,w=demi[0].width,h=demi[0].height;u.prof.value=rt.depthTexture;u.ombre.value=o.soleil.shadow.map.texture;u.inv.value.copy(camera.projectionMatrixInverse);u.cam.value.copy(camera.matrixWorld);u.sol.value.copy(o.soleil.shadow.matrix);u.dir.value.copy(o.soleil.position).sub(o.soleil.target.position).normalize();tirer(R,rais,demi[2])
   let f=flouAo.uniforms;f.prof.value=rt.depthTexture;f.img.value=demi[2].texture;f.pas.value.set(1.4/w,0);tirer(R,flouAo,demi[3]);f.img.value=demi[3].texture;f.pas.value.set(0,1.4/h);tirer(R,flouAo,demi[2]);fin.uniforms.vol.value=demi[2].texture}else k=0
  fin.uniforms.raisK.value=k;if(o.couleur)fin.uniforms.raisC.value.copy(o.couleur)
  {let n=performance.now();vpB.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);let suite=vpC===camera&&n-vpT<90,dt=n-vpT;vpT=n;vpC=camera;if(p>1&&o.file&&suite&&!o.flou){vite??=cible(rt.width,rt.height,T.HalfFloatType);let u=file.uniforms;u.img.value=nette;u.prof.value=rt.depthTexture;u.inv.value.copy(vInv.copy(vpB).invert());u.avant.value.copy(vpA);u.force.value=o.file*Math.min(2.5,16.7/Math.max(4,dt));u.heros.value=o.heros??0;tirer(R,file,vite);nette=vite.texture}vpA.copy(vpB)}
  vif.uniforms.img.value=nette;vif.uniforms.pas.value.set(.5/rt.width,.5/rt.height);tirer(R,vif,niveaux[0])
  for(let i=1;i<niveaux.length;i++){bas.uniforms.img.value=niveaux[i-1].texture;bas.uniforms.pas.value.set(1/niveaux[i-1].width,1/niveaux[i-1].height);tirer(R,bas,niveaux[i])}
  R.autoClear=false;for(let i=niveaux.length-1;i>0;i--){haut.uniforms.img.value=niveaux[i].texture;haut.uniforms.pas.value.set(1/niveaux[i].width,1/niveaux[i].height);haut.uniforms.force.value=.85;tirer(R,haut,niveaux[i-1])}R.autoClear=auto
  let u=fin.uniforms;u.img.value=nette;u.halo.value=niveaux[0].texture;u.ao1.value=p>1?1:0;u.nuit.value=o.nuit||0;u.pluie.value=o.pluie||0;u.chaud.value=o.chaud||0;tirer(R,fin,null);R.shadowMap.autoUpdate=sm
 }
 // Un objet à matière manquante bloquerait la préparation : on l'écarte le temps de préparer.
 function preparables(s){let l=[];s.traverse(o=>{let m=o.material;if(m!==undefined&&(!m||typeof m!=='object'||Array.isArray(m)&&m.some(v=>!v))){l.push([o,m]);o.material=new T.MeshBasicMaterial()}});return l}
 const remettre=l=>{for(let [o,m] of l)o.material=m}
 // Un lieu jamais vu : ses effets se préparent en parallèle, sans bloquer le jeu. Renvoie une fonction « est-ce prêt ? ».
 function preparerLieu(R,racine,scene,camera){
  try{
   let ext=R.getContext().getExtension('KHR_parallel_shader_compile');if(!ext)return ()=>true
   if(typeof lampes110!=='undefined'&&scene!==racine)lampes110.recense(racine)
   let connus=new Set(R.info.programs),lots=preparables(racine)
   try{R.compile(scene===racine?racine:{traverse:f=>racine.traverse(f),traverseVisible(){}},camera,scene)}finally{remettre(lots)}
   let g=R.getContext(),p=R.info.programs.filter(q=>!connus.has(q)).map(q=>q.program),fin=performance.now()+1500
   return ()=>{p=p.filter(q=>!g.getProgramParameter(q,ext.COMPLETION_STATUS_KHR));return !p.length||performance.now()>fin}
  }catch(e){console.warn(e);return ()=>true}
 }
 // Démarrage : la carte graphique prépare tous les effets en parallèle, derrière l'écran d'accueil.
 async function prechauffer(R,scene,cameras,avance){
  R.debug.checkShaderErrors=!!globalThis.verif110
  try{let g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info'),n=e?String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)):'';if(/intel(?!.*arc)|iris|uhd|mali|adreno|swiftshader|basic render|llvmpipe|radeon\(tm\) (graphics|vega|r[2-7])/i.test(n)&&!globalThis.fort110){regler(1);globalThis.modeste110=true;/* Petites cartes graphiques : pas de relief calculé. */let P=T.ShaderLib.physical;P.fragmentShader=P.fragmentShader.replace(/#ifndef LISSE110\s+\{mat3 M110/,'#if 0\n {mat3 M110')}else{ombresDouces();ciel.activer();mirrorTarget.setSize(1024,640);globalThis.ciel110?.()}}catch(e){console.warn(e)}
  // Par petits lots, pour que la page reste vivante ; un seul exemplaire de chaque matière suffit.
  const pause=()=>new Promise(ok=>{let c=new MessageChannel();c.port1.onmessage=ok;c.port2.postMessage(0)}),lots=preparables(scene),vus=new Set(),uniques=[]
  try{
   scene.traverse(o=>{let m=o.material;if(!m)return;for(let v of Array.isArray(m)?m:[m]){let a=o.geometry?.attributes||{},k=[v.uuid,o.isInstancedMesh,!!o.instanceColor,o.receiveShadow,o.isSkinnedMesh,!!a.color,!!a.tangent,!!a.uv,o.isPoints,o.isLine].join();if(vus.has(k))continue;vus.add(k);uniques.push(o)}})
   let t=performance.now();for(let i=0;i<uniques.length;i+=5){let l=uniques.slice(i,i+5);R.compile({traverse:f=>l.forEach(f),traverseVisible(){}},cameras[0],scene);if(performance.now()-t>9){avance?.(.6*i/uniques.length);await pause();t=performance.now()}}
   // Les effets d'image et les portraits des menus, sinon leur première apparition bloque le jeu.
   {let c=cible(8,8,T.HalfFloatType),avant=R.getRenderTarget();try{if(choisi()){for(let m of [ao,flouAo,vif,bas,haut,objectif,rais,file,fin]){R.setRenderTarget(m===fin?null:c);quad.material=m;R.compile(plan,oeil)}}globalThis.portraits132?.()}finally{R.setRenderTarget(avant);c.dispose()}}
   // On attend que la carte graphique ait vraiment fini, sans jamais la bloquer.
   let ext=R.getContext().getExtension('KHR_parallel_shader_compile'),g=R.getContext();if(ext){let fin=performance.now()+25000,p=R.info.programs.map(p=>p.program),n=p.length;while(p.length&&performance.now()<fin){p=p.filter(q=>!g.getProgramParameter(q,ext.COMPLETION_STATUS_KHR));avance?.(.6+.35*(1-p.length/n));if(p.length)await new Promise(ok=>setTimeout(ok,30))}}
  }catch(e){console.warn(e)}
  remettre(lots)
  // Formes et images envoyées d'avance à la carte graphique, par paquets, pour une première promenade sans accroc.
  try{
   let petit=new T.WebGLRenderTarget(48,48,{type:T.HalfFloatType});petit.isXRRenderTarget=true;petit.texture.colorSpace=T.SRGBColorSpace
   let l=[];scene.traverseVisible(o=>{if(o.isMesh||o.isPoints||o.isSprite)l.push(o)});let caches=l.map(o=>o.frustumCulled),masques=l.map(o=>o.layers.mask),n=8,auto=R.shadowMap.autoUpdate
   for(let o of l){o.frustumCulled=false;o.layers.mask=2}let c=cameras[0].clone();c.layers.mask=3
   for(let k=0;k<n;k++){let a=Math.floor(l.length*k/n),b=Math.floor(l.length*(k+1)/n);for(let i=0;i<l.length;i++)l[i].layers.mask=i>=a&&i<b?2:4;R.shadowMap.autoUpdate=k===n-1;R.setRenderTarget(petit);R.render(scene,c);R.setRenderTarget(null);avance?.(.95+.05*(k+1)/n);await pause()}
   l.forEach((o,i)=>{o.frustumCulled=caches[i];o.layers.mask=masques[i]});R.shadowMap.autoUpdate=auto;petit.dispose()
  }catch(e){console.warn(e)}
  etat.pret=true
 }
 return {rendre,prechauffer,preparerLieu,etat,choisi,vider,trou,trouB,ciel,relief}
})()
