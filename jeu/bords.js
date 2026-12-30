// Les bords de la vallée : une pelouse qui s'arrondit au-dessus du vide, et la mer qui tombe en cascade.
// edge17 (monde.js) donne le tracé des bords herbeux dans pelouses17 ; nature.js y sème la même herbe qu'ailleurs.
const bords151=(()=>{
 const T=THREE,PI=Math.PI,lisse=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k
 const hz=(i,j)=>{let s=Math.sin(i*54.27+j*127.51)*4375.13;return s-Math.floor(s)},br=(x,z)=>{let i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(hz(i,j),hz(i+1,j),u),mix(hz(i,j+1),hz(i+1,j+1),u),v)}

 // ---------- La pelouse
 // Distance vers l'intérieur de la bande herbeuse : positive dessus, négative dehors.
 const dedans=(x,z)=>{let d=9;for(let [a,b,c,e] of pelouses17){let u=c-a,v=e-b,k=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1),0,1);d=Math.min(d,Math.hypot(x-a-u*k,z-b-v*k))}return d>3?-3:2+.75*(br(x*.55+7,z*.55)-.5)+.3*(br(x*1.7,z*1.7)-.5)-d}
 // La couleur du sol voisin, fondue d'un quartier à l'autre.
 const sols=[...districts48.map(a=>[a.x,a.z,11.5,11,new T.Color(a.color)]),[-36,0,13,11,new T.Color('#759965')],[36,0,13,11,new T.Color('#a8d675')]],ton=new T.Color(),clair=new T.Color('#a8c55c')
 function couleur(x,z){let r=0,g=0,b=0,s=0;for(let [u,v,w,h,c] of sols){let d=Math.hypot(Math.max(0,Math.abs(x-u)-w),Math.max(0,Math.abs(z-v)-h)),k=1/(.2+d*d);r+=c.r*k;g+=c.g*k;b+=c.b*k;s+=k}ton.setRGB(r/s,g/s,b/s);return ton.lerp(clair,.35*br(x*.3,z*.3+9)).multiplyScalar(.86+.24*br(x*.8+4,z*.8))}
 // Côté vallée, la pelouse sort de terre en pente douce ; côté vide, elle s'arrondit plus vite.
 const relief=(x,z,f)=>{let e=9;for(let [u,v,w,h] of sols)e=Math.min(e,Math.max(Math.abs(x-u)-w,Math.abs(z-v)-h));return mix(mix(-.03,-.07,lisse(-1,.2,e))+.2*lisse(0,2.1,f),-.07+.3*lisse(0,1.15,f),lisse(-.6,.4,e))+.2*lisse(.2,1.8,f)*(br(x*.45,z*.45+3)-.35)}
 const hauteur=(x,z)=>{let f=dedans(x,z);return f>0?relief(x,z,f):-9}
 const givre={value:0}
 {
  // Une grille serrée ; les sommets du contour glissent jusqu'au bord exact.
  const PAS=.42,P=[],C=[],I=[],nums=new Map(),aretes=new Map(),cle=(i,j)=>i*1000+j
  const sommet=(i,j)=>{let k=cle(i,j);if(nums.has(k))return nums.get(k);let x=i*PAS,z=j*PAS,f=dedans(x,z);for(let n=0;n<4&&f<0;n++){let e=.05,a=(dedans(x+e,z)-f)/e,b=(dedans(x,z+e)-f)/e,l=a*a+b*b||1;x-=f*a/l;z-=f*b/l;f=dedans(x,z)}let c=couleur(x,z),n=P.length/3;P.push(x,relief(x,z,Math.max(0,f)),z);C.push(c.r,c.g,c.b);nums.set(k,n);return n}
  const m=Math.ceil(53/PAS)
  for(let i=-m;i<m;i++)for(let j=-m;j<m;j++){if(dedans((i+.5)*PAS,(j+.5)*PAS)<0)continue
   let q=[sommet(i,j),sommet(i,j+1),sommet(i+1,j+1),sommet(i+1,j)];I.push(q[0],q[1],q[2],q[0],q[2],q[3])
   for(let e=0;e<4;e++){let a=q[e],b=q[(e+1)%4],k=Math.min(a,b)*1e6+Math.max(a,b);aretes.has(k)?aretes.delete(k):aretes.set(k,[a,b])}}
  // Le bord retombe : la terre passe dessous, sans arête vive.
  const suite=new Map(),bord=[...aretes.values()];for(let [a,b] of bord){(suite.get(a)||suite.set(a,[]).get(a)).push(b);(suite.get(b)||suite.set(b,[]).get(b)).push(a)}
  let bas=new Map(),terre=new T.Color('#7d6a4c'),ourlet=[]
  for(let a of suite.keys()){let x=P[a*3],y=P[a*3+1],z=P[a*3+2],e=.08,u=dedans(x-e,z)-dedans(x+e,z),v=dedans(x,z-e)-dedans(x,z+e),l=Math.hypot(u,v)||1;u/=l;v/=l;let n=[a],h=.45+.5*br(x*1.3,z*1.3);ourlet.push([x,y,z,u,v])
   for(let [o,d,k] of [[.13,.1,.12],[.1,.3,.45],[-.25,h,.95]]){n.push(P.length/3);P.push(x+u*o,y-d,z+v*o);ton.setRGB(C[a*3],C[a*3+1],C[a*3+2]).multiplyScalar(1-.3*k).lerp(terre,k*k);C.push(ton.r,ton.g,ton.b)}bas.set(a,n)}
  for(let [a,b] of bord){let p=bas.get(a),q=bas.get(b);for(let r=0;r<3;r++)I.push(p[r],p[r+1],q[r+1],p[r],q[r+1],q[r])}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals()
  let mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.95})
  mat.onBeforeCompile=sh=>{sh.uniforms.detail151=nature110.detail
   sh.vertexShader='varying vec3 vBord;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvBord=transformed;')
   sh.fragmentShader='varying vec3 vBord;uniform sampler2D detail151;\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 gros151=texture2D(detail151,vBord.xz*.037).rgb,moy151=texture2D(detail151,vBord.xz*.21+.3).rgb,fin151=texture2D(detail151,mat2(.8,-.6,.6,.8)*(vBord.xz+vBord.y*.7)*.62).rgb;
   float pres151=clamp(1.-length(vViewPosition)/34.,0.,1.);
   diffuseColor.rgb*=(1.+(gros151.b-.5)*.3)*(1.+(moy151.r-.5)*.6+(fin151.r-.5)*.9*pres151);`)}
  mat.customProgramCacheKey=()=>'pelouse151'
  let o=new T.Mesh(g,mat);o.receiveShadow=true;world.add(o)
  // Des brins retombent par-dessus le bord, côté vide.
  const libre=ourlet.filter(([x,,z,u,v])=>!sols.some(([a,b,w,h])=>Math.abs(x+u*.6-a)<w&&Math.abs(z+v*.6-b)<h)),Q=[],K=[],N=[]
  for(let [x,y,z,u,v] of libre)for(let i=0;i<6;i++){let r=k=>hz(x*31+i*7.7+k,z*17-i*3.1),w=(i+r(1)-3)*.085,X=x-v*w-u*.1*r(2),Z=z+u*w-v*.1*r(2),Y=y+.03,a=(r(3)-.5)*1.3,ca=Math.cos(a),sa=Math.sin(a),du=u*ca-v*sa,dv=u*sa+v*ca,L=.24+.38*r(4),e=.034+.018*r(5),c=couleur(x,z).clone().multiplyScalar(.75+.5*r(6))
   let pts=[[0,0,1],[.42,.1,.9],[.72,-.22,.6],[.82,-.75,0]].map(([o,h,l])=>[[X+du*o*L-dv*e*l,Y+h*L,Z+dv*o*L+du*e*l],[X+du*o*L+dv*e*l,Y+h*L,Z+dv*o*L-du*e*l]])
   for(let s=0;s<3;s++){let [p,q]=pts[s],[t,f]=pts[s+1],m0=.8+.25*s,m1=1.05+.25*s;for(let [k,m] of [[p,m0],[q,m0],[f,m1],...(s<2?[[p,m0],[f,m1],[t,m1]]:[])]){Q.push(...k);N.push(du*.5,.86,dv*.5);K.push(c.r*m,c.g*m,c.b*m)}}}
  let gb=new T.BufferGeometry();gb.setAttribute('position',new T.Float32BufferAttribute(Q,3));gb.setAttribute('normal',new T.Float32BufferAttribute(N,3));gb.setAttribute('color',new T.Float32BufferAttribute(K,3))
  let mb=new T.MeshStandardMaterial({vertexColors:true,roughness:.95,side:T.DoubleSide});mb.onBeforeCompile=sh=>{sh.uniforms.givre151=givre;sh.fragmentShader='uniform float givre151;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.87,.95),givre151*.75);').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);')};mb.customProgramCacheKey=()=>'ourlet151'
  o=new T.Mesh(gb,mb);o.receiveShadow=true;o.userData.dyn=true;world.add(o)
 }
 // Sous l'herbe haute, la même couleur que la pelouse (nature.js).
 const peindre=(x,k,E)=>{for(let i=-E;i<E;i+=.5)for(let j=-E;j<E;j+=.5)if(dedans(i+.25,j+.25)>-1){x.fillStyle='#'+couleur(i+.25,j+.25).getHexString();x.fillRect((i+E)*k,(j+E)*k,k*.5+1,k*.5+1)}}

 // ---------- Les chutes de la mer
 // L'eau glisse par-dessus le bord, s'arrondit, puis tombe en nappes qui se déchirent et se perdent dans la brume.
 const FOND=17,U={t:waterClock,jour:{value:1},brumeC:{value:haze.color},brumeD:{value:0}}
 const COMMUN=`uniform float t,jour,brumeD;uniform vec3 brumeC;
 float hz(vec2 q){return fract(sin(dot(mod(q,512.),vec2(54.27,127.51)))*4375.13);}
 float br(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}
 vec3 ombre(){return mix(vec3(.17,.25,.42),vec3(1.),jour);}
 float air(float l){float d=l*brumeD;return 1.-exp(-d*d);}
`
 // Le tracé du bord : points réguliers, serrés près de la côte, espacés au loin, avec la direction du vide.
 const trace=[];for(let x=48.6,u=0,p=null;x<118;){let z=large17(x),e=(large17(x+.05)-large17(x-.05))/.1,l=Math.hypot(1,e);if(p)u+=Math.hypot(x-p[0],z-p[1]);p=[x,z];trace.push([x,z,-e/l,1/l,u]);x+=clamp(.42+(x-55)*.05,.42,2.6)/l}
 // Profil : distance vers le vide, hauteur, longueur d'eau parcourue.
 const profil=[];{let L=0,p=null;for(let i=0;i<=30;i++){let k=i/30,o,y;if(k<.4){let a=k/.4;o=-1.1+1.55*a;y=.112-.62*Math.max(0,a-.42)**2*2.1}else{let a=(k-.4)/.6,h=a*a*.55+a*.45;o=.45+1.25*Math.sqrt(h);y=-.44-(FOND-.44)*h}if(p)L+=Math.hypot(o-p[0],y-p[1]);p=[o,y];profil.push([o,y,L])}}
 function nappe(avance){let P=[],N=[],V=[],I=[],n=profil.length
  for(let s of [-1,1])trace.forEach(([x,z,a,b,u],i)=>{profil.forEach(([o,y,L],j)=>{let q=o+avance*lisse(.9,4,L);P.push(x+a*q,y,s*(z+b*q));N.push(a,0,s*b);V.push(u+(s>0?300:0),L);if(i&&j){let d=P.length/3-1,c=d-1,f=d-n,e=f-1;I.push(e,c,d,e,d,f)}})})
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);return g}
 const eau=voile=>new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:!voile,uniforms:U,defines:voile?{VOILE:''}:{},vertexShader:'varying vec2 q;varying vec3 m;varying float creux;\n'+COMMUN+`
 // Les plis : de larges lobes qui restent en place, et des vagues d'eau qui descendent.
 void main(){q=uv;float D=q.y,k=smoothstep(1.,5.,D);
  float lobe=br(vec2(q.x*.42,D*.05))-.5+.5*(br(vec2(q.x*1.15+3.,D*.09))-.5),paquet=br(vec2(q.x*.9,sqrt(D+.3)*2.1-t*1.15))-.5;
  creux=lobe+.35*paquet;
  vec3 p=position+normal*(lobe*1.9*k+paquet*.55*k);
  p.y+=.05*(br(vec2(q.x*.8,D*1.5-t*.8))-.5)*smoothstep(.2,1.2,D)-lobe*.22*smoothstep(.7,1.6,D)*(1.-k);
  m=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(m,1.);}`,fragmentShader:'varying vec2 q;varying vec3 m;varying float creux;\n'+COMMUN+`
 void main(){float D=q.y,l=distance(cameraPosition,m),fin=1.-smoothstep(16.,60.,l),c0=sqrt(D+.3);
  float biais=(br(vec2(q.x*.7,c0*.8-t*.3))-.5)*.5,x=q.x+biais,s=c0*2.4-t*1.7;
  float gros=br(vec2(x*1.5,s*.55)),moy=br(vec2(x*4.3+5.,s*.8)),fil=br(vec2(x*12.+9.,s*1.15-t*.3));
  float brin=gros*.45+moy*.35+mix(.5,fil,fin)*.2,chute=smoothstep(1.,7.,D);
  vec3 n=normalize(cross(dFdx(m),dFdy(m)));if(dot(n,cameraPosition-m)<0.)n=-n;
  float lum=.72+.4*max(dot(n,normalize(vec3(-.38,.62,-.3))),0.)+.75*creux*smoothstep(1.,4.,D);
  // Bleu profond venu du large, turquoise là où l'eau s'amincit en basculant, puis blanc.
  vec3 c=mix(vec3(.035,.43,.62),vec3(.10,.66,.76),smoothstep(.5,1.6,D)*(1.-.75*chute));
  c=mix(c,vec3(.03,.33,.52),chute*(1.-gros)*.8);c*=lum;
  float ec=smoothstep(mix(.70,.47,chute),mix(.86,.68,chute),brin);
  ec=max(ec,.75*smoothstep(.55,.8,br(vec2(q.x*3.2,D*2.4-t*1.1)))*smoothstep(.8,1.3,D)*(1.-smoothstep(1.4,2.6,D)));
  float bas=smoothstep(6.,15.,D+3.*(gros-.5));
  c=mix(c,vec3(.93,.99,.98)*(.8+.28*lum),clamp(ec*.85+bas*.45,0.,1.));
 #ifdef VOILE
  float a=smoothstep(.54,.76,brin)*smoothstep(1.2,3.5,D)*.8*(1.-smoothstep(45.,80.,l));
 #else
  float a=smoothstep(0.,.95,D);
 #endif
  a*=1.-smoothstep(8.,15.5,D+5.*(br(vec2(x*.9,s*.35))-.5));
  if(a<.01)discard;
  c=pow(max(c*ombre(),0.),vec3(2.2));c=mix(c,brumeC,max(air(l),bas*.35));
  float loin=1.-smoothstep(105.,150.,l);
  gl_FragColor=vec4(c,a*loin);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`})
 const chutes=[0,.38].map((d,i)=>{let o=new T.Mesh(nappe(d),eau(!!i));o.renderOrder=1+i;o.userData.dyn=true;world.add(o);return o})
 // La brume qui remonte du pied, et les gouttes qui s'échappent.
 const instances=(liste,vertex,fragment,ordre)=>{let g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('lieu',new T.InstancedBufferAttribute(new Float32Array(liste.flatMap(a=>a.slice(0,3))),3));g.setAttribute('vide',new T.InstancedBufferAttribute(new Float32Array(liste.flatMap(a=>a.slice(3))),3));g.instanceCount=liste.length
  let o=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:'attribute vec3 lieu,vide;varying vec2 v;varying float o,g;varying vec3 m;\n'+COMMUN+vertex,fragmentShader:'varying vec2 v;varying float o,g;varying vec3 m;\n'+COMMUN+fragment}));o.frustumCulled=false;o.renderOrder=ordre;o.userData.dyn=true;world.add(o);return o}
 const nuees=[],perles=[];trace.forEach(([x,z,a,b],i)=>{for(let s of [-1,1]){let r=hz(i,s+5);if(i%5===2&&x<100)nuees.push([x+a*2,-10-3*r,s*(z+b*2),a,s*b,r]);if(x<74)for(let k=0;k<3;k++){let r2=hz(i*3+k,s+9);perles.push([x+a*.7,-.4,s*(z+b*.7),a,s*b,r2])}}})
 const brumes=instances(nuees,`void main(){v=position.xy;g=vide.z;float e=fract(t*(.05+.03*g)+g*9.);vec3 c=lieu+vec3(vide.x,0.,vide.y)*(e*2.6+g)+vec3(0.,e*4.,0.);m=c;o=sin(3.1416*e);
  vec4 p=viewMatrix*vec4(c,1.);p.xy+=v*(2.6+2.4*g+2.*e)*vec2(1.25,.85);gl_Position=projectionMatrix*p;}`,`void main(){float r=length(v);if(r>1.)discard;float n=br(v*2.3+g*40.+vec2(t*.12,-t*.2))*.6+br(v*5.+g*17.-t*.15)*.4,a=(1.-smoothstep(.15,1.,r+.5*(n-.5)))*o*.42;
  float l=distance(cameraPosition,m);vec3 c=mix(pow(vec3(.93,.98,1.)*ombre(),vec3(2.2)),brumeC,.35+.65*air(l));gl_FragColor=vec4(c,a*(1.-smoothstep(60.,100.,l)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,3)
 const gouttes=instances(perles,`void main(){v=position.xy;g=vide.z;float e=fract(t*(.42+.2*g)+g*13.);vec3 c=lieu+vec3(vide.x,0.,vide.y)*(.25+(1.+1.1*g)*e)+vec3(vide.y,0.,-vide.x)*(fract(g*57.)-.5)*.7+vec3(0.,.35*e-7.*e*e,0.);m=c;o=smoothstep(0.,.1,e)*(1.-smoothstep(.7,1.,e));
  vec4 p=viewMatrix*vec4(c,1.);p.xy+=v*(.025+.035*fract(g*31.))*vec2(1.,1.+2.2*e);gl_Position=projectionMatrix*p;}`,`void main(){float r=length(v);if(r>1.)discard;float l=distance(cameraPosition,m);vec3 c=mix(pow(vec3(.93,1.,1.)*ombre(),vec3(2.2)),brumeC,air(l));gl_FragColor=vec4(c,(1.-smoothstep(.4,1.,r))*o*.8*(1.-smoothstep(25.,45.,l)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`,4)
 boucles99.push(()=>{if(room>=0||battle)return;givre.value=season()===3?1:0;U.jour.value=lisse(.36,.95,waterMat.uniforms.brightness.value);U.brumeC.value=haze.color;U.brumeD.value=haze.density
  let vu=opts.fx!==false;chutes[1].visible=brumes.visible=vu&&pos.x>4;gouttes.visible=vu&&pos.x>28})
 return {dedans,hauteur,peindre,chutes}
})()
