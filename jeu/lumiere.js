// Rendu final : occlusion douce, halo, étalonnage, et préparation des effets au démarrage.
const lumiere110=(()=>{
 const T=THREE,etat={pret:false,palier:2,voile:{value:1}},trou={value:new Float32Array(4)},trouB={value:new Float32Array(4)}
 // Ce qui cache le héros s'ouvre en rond, avec un bord tramé, au lieu de disparaître ou de s'aplatir.
 const percer=v=>`
 if(trou110.w>.01){vec3 q110=-${v};if(q110.z-trou110.z>.43&&dot(viewMatrix[1].xyz,q110)+cameraPosition.y>trouB110.y){
  float d110;if(trouB110.x>.5)d110=length(q110.xy-trou110.xy);else{vec3 a110=normalize(trou110.xyz);float t110=max(dot(q110,a110),.05);d110=length(q110-a110*t110)*mix(1.,length(trou110.xyz)/t110,.55);}
  if(smoothstep(trou110.w*.62,trou110.w,d110)<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.96+.02)discard;}}`
 const uni='uniform vec4 trou110,trouB110;\n'
 for(let k of ['physical','basic']){let s=T.ShaderLib[k];s.uniforms.trou110=trou;s.uniforms.trouB110=trouB;s.fragmentShader=uni+s.fragmentShader}
 T.ShaderLib.basic.vertexShader='varying vec3 vTrou110;\n'+T.ShaderLib.basic.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvTrou110=-mvPosition.xyz;')
 T.ShaderLib.basic.fragmentShader='varying vec3 vTrou110;\n'+T.ShaderLib.basic.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>'+percer('vTrou110'))
 // Tout ce qui passe trop près de l'objectif se dissout au lieu de boucher la vue.
 T.ShaderLib.physical.fragmentShader=T.ShaderLib.physical.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
 if(vViewPosition.z<1.35&&dot(cameraPosition,cameraPosition)>.0001){
  vec3 face110=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),haut110=(viewMatrix*vec4(0.,1.,0.,0.)).xyz;
  float trame110=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  if(!(abs(dot(face110,haut110))>.8&&dot(vViewPosition,haut110)>.25)&&trame110>smoothstep(.45,1.35,vViewPosition.z))discard;
 }`+percer('vViewPosition'))
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),plan=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,2);quad.frustumCulled=false;plan.add(quad)
 const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const passe=(u,f)=>new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,uniforms:Object.fromEntries(Object.entries(u).map(([k,x])=>[k,{value:x}])),vertexShader:V,fragmentShader:'varying vec2 v;\n'+f})
 const ao=passe({prof:null,inv:new T.Matrix4(),proj:new T.Matrix4(),pas:new T.Vector2(),rayon:.6},`uniform sampler2D prof;uniform mat4 inv,proj;uniform vec2 pas;uniform float rayon;
 vec3 vue(vec2 u){vec4 p=inv*vec4(vec3(u,texture2D(prof,u).x)*2.-1.,1.);return p.xyz/p.w;}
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
 const flouAo=passe({img:null,prof:null,pas:new T.Vector2()},`uniform sampler2D img,prof;uniform vec2 pas;
 void main(){float z=texture2D(prof,v).x,s=texture2D(img,v).x,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 u=v+pas*float(i);float k=exp(-abs(texture2D(prof,u).x-z)*2400.);s+=texture2D(img,u).x*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`)
 const vif=passe({img:null,pas:new T.Vector2()},`uniform sampler2D img;uniform vec2 pas;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,i==0||i==2?-1.:1.);vec3 k=texture2D(img,v+o*pas).rgb;if(k.x+k.y+k.z<=0.||!(k.x+k.y+k.z<60.))k=vec3(0.);c+=min(k,vec3(4.))*.25;}float l=max(c.r,max(c.g,c.b)),g=max(0.,l-1.02);gl_FragColor=vec4(c*g/max(l,.001)*1.25,1.);}`)
 const bas=passe({img:null,pas:new T.Vector2()},`uniform sampler2D img;uniform vec2 pas;void main(){vec3 c=texture2D(img,v).rgb*.25;c+=(texture2D(img,v+pas*vec2(1.,1.)).rgb+texture2D(img,v+pas*vec2(-1.,1.)).rgb+texture2D(img,v+pas*vec2(1.,-1.)).rgb+texture2D(img,v-pas).rgb)*.1875;gl_FragColor=vec4(c,1.);}`)
 const haut=passe({img:null,pas:new T.Vector2(),force:1},`uniform sampler2D img;uniform vec2 pas;uniform float force;void main(){vec3 c=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)c+=texture2D(img,v+pas*vec2(x,y)).rgb*(x==0&&y==0?.25:x==0||y==0?.125:.0625);gl_FragColor=vec4(c*force,1.);}`);haut.blending=T.AdditiveBlending;haut.transparent=true
 const fin=passe({img:null,halo:null,omb:null,ao1:0,nuit:0,pluie:0,grain:0,vig:1},`uniform sampler2D img,halo,omb;uniform float ao1,nuit,pluie,grain,vig;
 void main(){
  vec3 c=texture2D(img,v).rgb;
  if(!(c.r+c.g+c.b<99.)||c.r+c.g+c.b<.0001){vec2 px=1./vec2(textureSize(img,0));vec3 s=vec3(0.);float w=0.;for(int i=0;i<4;i++){vec3 q=texture2D(img,v+px*vec2(i<2?float(i)*4.-2.:0.,i<2?0.:float(i)*4.-10.)).rgb;if(q.r+q.g+q.b<99.){s+=q;w+=1.;}}c=w>0.?s/w:vec3(0.);}
  c=max(c,0.);
  if(ao1>.5){float a=mix(1.,texture2D(omb,v).x,smoothstep(.3,1.,texture2D(img,v).a));float l=dot(c,vec3(.3,.59,.11));c*=mix(mix(vec3(.55,.47,.58),vec3(1.),a),vec3(1.),smoothstep(.75,1.3,l)*.6);}
  c+=texture2D(halo,v).rgb*(.34+.3*nuit);
  vec3 h=max(c-.82,0.);c=min(c,.82)+.2*(1.-exp(-h/.2));
  float l=dot(c,vec3(.299,.587,.114));
  c=mix(c,c*c*(3.-2.*c),.07);
  float s=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));c=mix(vec3(l),c,1.+.05*(1.-s)-.1*s-.1*pluie);
  c+=mix(vec3(-.006,.0,.022),vec3(.018,.007,-.014),smoothstep(.12,.8,l))*(1.-.5*nuit);
  c*=mix(1.,smoothstep(1.25,.32,length((v-.5)*vec2(1.05,.95))),.15*vig);
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;
  gl_FragColor=vec4(c,1.);
 }`)
 // Flou d'objectif du mode photo : net sur le sujet, disques doux devant et derrière.
 const objectif=passe({img:null,prof:null,pas:new T.Vector2(),bords:new T.Vector2(),net:5,force:0},`uniform sampler2D img,prof;uniform vec2 pas,bords;uniform float net,force;
 float loin(vec2 u){float d=texture2D(prof,u).x;return bords.x*bords.y/(bords.y-d*(bords.y-bords.x));}
 float disque(float z){return clamp((abs(z-net)-.35)/max(z,.2)*force,0.,1.);}
 void main(){
  float z=loin(v),c=disque(z),w=1.;vec4 base=texture2D(img,v);vec3 s=min(base.rgb,vec3(6.));if(!(s.r+s.g+s.b<99.))s=vec3(0.);
  for(int i=1;i<72;i++){float r=sqrt(float(i)/72.),a=float(i)*2.39996;vec2 u=v+vec2(cos(a),sin(a))*r*pas;float q=loin(u),k=disque(q);if(q>z)k=min(k,c*2.);vec3 p=min(texture2D(img,u).rgb,vec3(6.));if(!(p.r+p.g+p.b<99.))p=s/w;s+=mix(s/w,p,smoothstep(r-.12,r+.12,k));w+=1.;}
  gl_FragColor=vec4(s/w,base.a);
 }`)
 let net=null
 let rt=null,demi=[],niveaux=[],taille=new T.Vector2(),fond=new T.Color(),lentes=0,mes=0,t0=0
 const cible=(w,h,t)=>new T.WebGLRenderTarget(Math.max(1,w),Math.max(1,h),{depthBuffer:false,type:t,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 function vider(){rt?.dispose();rt=null;net?.dispose();net=null;for(let c of [...demi,...niveaux])c.dispose();demi=[];niveaux=[]}
 function preparer(R,p){
  R.getDrawingBufferSize(taille);let {x:w,y:h}=taille
  if(rt&&rt.width===w&&rt.height===h&&rt.palier===p)return
  vider();rt=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:p>1?4:2,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});rt.palier=p
  // Même encodage que l'écran : les effets préparés servent aux deux.
  rt.isXRRenderTarget=true;rt.texture.colorSpace=T.SRGBColorSpace
  if(p>1)demi=[0,1].map(()=>cible(w>>1,h>>1,T.UnsignedByteType));for(let i=0,a=w>>1,b=h>>1;i<5&&Math.min(a,b)>8;i++,a>>=1,b>>=1)niveaux.push(cible(a,b,T.HalfFloatType))
 }
 function tirer(R,m,c){quad.material=m;R.setRenderTarget(c);R.render(plan,oeil)}
 const choisi=()=>eco63()||opts.fx===false||opts.finition===0?0:opts.finition===1?1:Math.min(2,etat.palier)
 function regler(p){etat.palier=p;lentes=0;if(typeof fusion110!=='undefined')fusion110.densite(p>1?1:p?.5:.25)}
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
  if(p>1){let u=ao.uniforms,w=demi[0].width,h=demi[0].height;u.prof.value=rt.depthTexture;u.inv.value.copy(camera.projectionMatrixInverse);u.proj.value.copy(camera.projectionMatrix);u.pas.value.set(1/w,1/h);u.rayon.value=o.rayon||.6;tirer(R,ao,demi[0])
   let f=flouAo.uniforms;f.prof.value=rt.depthTexture;f.img.value=demi[0].texture;f.pas.value.set(1/w,0);tirer(R,flouAo,demi[1]);f.img.value=demi[1].texture;f.pas.value.set(0,1/h);tirer(R,flouAo,demi[0]);fin.uniforms.omb.value=demi[0].texture}
  let nette=rt.texture
  if(o.flou>0){net??=cible(rt.width,rt.height,T.HalfFloatType);let u=objectif.uniforms;u.img.value=rt.texture;u.prof.value=rt.depthTexture;u.bords.value.set(camera.near,camera.far);u.net.value=o.net;u.force.value=o.flou*1.9;let t=.022*Math.min(1.6,Math.max(.7,o.zoom||1));u.pas.value.set(t*rt.height/rt.width,t);tirer(R,objectif,net);nette=net.texture}
  vif.uniforms.img.value=nette;vif.uniforms.pas.value.set(.5/rt.width,.5/rt.height);tirer(R,vif,niveaux[0])
  for(let i=1;i<niveaux.length;i++){bas.uniforms.img.value=niveaux[i-1].texture;bas.uniforms.pas.value.set(1/niveaux[i-1].width,1/niveaux[i-1].height);tirer(R,bas,niveaux[i])}
  R.autoClear=false;for(let i=niveaux.length-1;i>0;i--){haut.uniforms.img.value=niveaux[i].texture;haut.uniforms.pas.value.set(1/niveaux[i].width,1/niveaux[i].height);haut.uniforms.force.value=.85;tirer(R,haut,niveaux[i-1])}R.autoClear=auto
  let u=fin.uniforms;u.img.value=nette;u.halo.value=niveaux[0].texture;u.ao1.value=p>1?1:0;u.nuit.value=o.nuit||0;u.pluie.value=o.pluie||0;tirer(R,fin,null);R.shadowMap.autoUpdate=sm
 }
 // Un objet à matière manquante bloquerait la préparation : on l'écarte le temps de préparer.
 function preparables(s){let l=[];s.traverse(o=>{let m=o.material;if(m!==undefined&&(!m||typeof m!=='object'||Array.isArray(m)&&m.some(v=>!v))){l.push([o,m]);o.material=new T.MeshBasicMaterial()}});return l}
 const remettre=l=>{for(let [o,m] of l)o.material=m}
 // Démarrage : la carte graphique prépare tous les effets en parallèle, derrière l'écran d'accueil.
 async function prechauffer(R,scene,cameras,avance){
  R.debug.checkShaderErrors=false
  try{let g=R.getContext(),e=g.getExtension('WEBGL_debug_renderer_info'),n=e?String(g.getParameter(e.UNMASKED_RENDERER_WEBGL)):'';if(/intel(?!.*arc)|iris|uhd|mali|adreno|swiftshader|basic render|llvmpipe|radeon\(tm\) (graphics|vega|r[2-7])/i.test(n))regler(1)}catch{}
  try{await Promise.race([(async()=>{let lots=preparables(scene);for(let c of cameras)await R.compileAsync(scene,c);remettre(lots)})(),new Promise(ok=>setTimeout(ok,25000))])}catch(e){console.warn(e)}
  etat.pret=true
 }
 return {rendre,prechauffer,etat,choisi,vider,trou,trouB}
})()
