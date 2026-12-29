// Embruns au pied de la cascade et petits poissons qui sautent.
const eau110=(()=>{
 const T=THREE,c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fffffff0');q.addColorStop(.4,'#ffffff80');q.addColorStop(1,'#ffffff00');x.fillStyle=q;x.fillRect(0,0,64,64);const map=new T.CanvasTexture(c)
 const brume=group(world),nuees=Array.from({length:22},(_,i)=>{let s=new T.Sprite(new T.SpriteMaterial({map,color:'#f2ffff',transparent:true,opacity:.3,depthWrite:false}));brume.add(s);s.userData.p=i/22;return s})
 // Un poisson saute de temps en temps dans le lac ou l'étang.
 const poisson=group(world);O(poisson,'#f08a3c',0,0,0,.2,.22,.42);O(poisson,'#ffd9a0',0,-.05,.03,.15,.13,.33);K(poisson,'#e2603a',0,0,-.3,.24,.24,.09).rotation.x=Math.PI/2;for(let s of [-1,1])O(poisson,dark,s*.085,.04,.13,.04,.05,.05);poisson.visible=false
 const ronds=[0,1,2].map(()=>{let m=mesh(world,new T.RingGeometry(.42,.5,40),new T.MeshBasicMaterial({color:'#f4ffff',transparent:true,opacity:0,depthWrite:false}),0,.1,0,1,1,1);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;m.visible=false;return m})
 // La mer : vagues qui roulent jusqu'au sable.
 {let m=new T.ShaderMaterial({vertexShader:waterMat.vertexShader,fragmentShader:waterMat.fragmentShader,uniforms:{...waterMat.uniforms,big50:{value:1},mer110:{value:1},boat50:{value:new T.Vector4()}},transparent:true,depthWrite:false}),g=new T.PlaneGeometry(9.6,26).rotateX(-Math.PI/2),o=new T.Mesh(g,m);o.position.set(48.4,.102,0);world.add(o);globalThis.mer110g=o;seaglass.visible=false}
 let saut=null,prochain=5,onde=null
 boucles99.push(dt=>{
  let ok=room<0&&!battle&&!intro&&opts.fx!==false,pres=ok&&dist(pos.x,pos.z,fxWater,-17)<26;brume.visible=pres
  if(pres)for(let s of nuees){let i=nuees.indexOf(s),t=(s.userData.p+tick*.34)%1,l=(i*.618%1)*2.1-1.05;s.position.set(fxWater+l*(1+t*.5),.12+t*(1+.5*(i%3)),-17.35+.55*Math.sin(i*2.1)+t*.75);let k=(.5+t*1.15)*(.8+.4*(i%2));s.scale.set(k,k,1);s.material.opacity=.36*Math.sin(Math.PI*Math.min(1,t*1.15))**1.3*(.35+.3*sun.intensity)}
  if(!ok){poisson.visible=false;return}
  if(!saut&&(prochain-=dt)<0){prochain=6+Math.random()*9;let grand=dist(pos.x,pos.z,26,32)<20,petit=dist(pos.x,pos.z,16,16)<16;if(grand||petit){let a=Math.random()*7,r=(grand?5.6:2.6)*Math.sqrt(Math.random());saut={x:(grand?26:16)+r*Math.cos(a),z:(grand?32:16)+r*Math.sin(a),a:Math.random()*7,t:0};onde={x:saut.x,z:saut.z,t:0}}}
  if(saut){saut.t+=dt/.85;let k=saut.t,d=(k-.5)*1.5;poisson.visible=k<1;poisson.position.set(saut.x+Math.sin(saut.a)*d,.05+1.05*Math.sin(Math.PI*clamp(k,0,1)),saut.z+Math.cos(saut.a)*d);poisson.rotation.set(-1.05*Math.cos(Math.PI*clamp(k,0,1)),saut.a,.25*Math.sin(k*20),'YXZ');if(k>=1){onde={x:saut.x+Math.sin(saut.a)*.75,z:saut.z+Math.cos(saut.a)*.75,t:0};saut=null}}
  if(onde){onde.t+=dt;ronds.forEach((m,i)=>{let t=(onde.t-i*.22)/1.5;m.visible=t>0&&t<1;if(m.visible){m.position.set(onde.x,.105,onde.z);m.scale.setScalar(.3+2.6*t);m.material.opacity=.55*(1-t)**1.5}});if(onde.t>2.2)onde=null}
 })
 return {get saut(){return saut}}
})()
// Fontaine de la place et puits : fond de mosaïque, ondes, jets et gouttes. Tout le mouvement est calculé par la carte graphique, en trois ordres d'affichage.
const fontaine126=(()=>{
 const T=THREE,W=waterMat.uniforms,L=T.ShaderLib.physical.uniforms,commun={t:waterClock,clair:W.brightness,pluie:W.rain34,trou110:L.trou110,trouB110:L.trouB110}
 const outils=`uniform float t,clair,pluie;uniform vec4 trou110,trouB110;
 float hz(vec2 q){return fract(sin(dot(q,vec2(54.27,127.51)))*4375.13);}
 float br(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}
 void percer(vec3 m){if(trou110.w>.01){vec3 q=(viewMatrix*vec4(m,1.)).xyz;if(q.z-trou110.z>.15&&m.y>trouB110.y){float d;if(trouB110.x>.5)d=length(q.xy-trou110.xy);else{vec3 a=normalize(trou110.xyz);float k=max(dot(q,a),.05);d=length(q-a*k)*mix(1.,length(trou110.xyz)/k,.55);}if(smoothstep(trou110.w*.62,trou110.w,d)<fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*.96+.02)discard;}}}
`,sortie='\n #include <tonemapping_fragment>\n #include <colorspace_fragment>\n}'
 // percer : la même fenêtre ronde que le reste du décor quand le héros est caché.
 // Le fond est peint à travers l'eau, avec les pièces des vœux déjà faits. La nuit, le ciel étoilé se reflète.
 // genre : 0 grand bassin, 1 vasque du haut, 2 puits et seau
 const surface=(genre,rayon,fond)=>new T.ShaderMaterial({defines:{GENRE:genre},uniforms:{...commun,rayon:{value:rayon},fond:{value:fond}},vertexShader:'varying vec3 m;varying vec2 p;void main(){p=position.xz;m=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(m,1.);}',fragmentShader:'varying vec3 m;varying vec2 p;uniform float rayon,fond;'+outils+`
 float toile(vec2 q,float s){vec2 i=floor(q),f=fract(q);float a=8.,b=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));float h=hz(i+g);vec2 o=g+.5+.38*vec2(sin(s+6.283*h),cos(s*.8+17.*h))-f;float d=dot(o,o);if(d<a){b=a;a=d;}else if(d<b)b=d;}return 1.-smoothstep(0.,.26,sqrt(b)-sqrt(a));}
 void main(){
  percer(m);
  vec3 V=normalize(cameraPosition-m);float loin=distance(cameraPosition,m),fin=1.-smoothstep(7.,24.,loin),r=length(p),nuit=1.-smoothstep(.3,.6,clair),ecume=0.;
  vec2 dir=p/max(r,.001),q=p*3.2;
  float h=br(q+t*.32),k=br(q*2.1-t*.41);
  vec2 pente=vec2(br(q+vec2(.12,0.)+t*.32)-h,br(q+vec2(0.,.12)+t*.32)-h)*1.5+vec2(br(q*2.1+vec2(.12,0.)-t*.41)-k,br(q*2.1+vec2(0.,.12)-t*.41)-k)*.7;
 #if GENRE==0
  for(int i=0;i<8;i++){float a=float(i)*.785398;vec2 d=p-.93*vec2(sin(a),cos(a));float l=length(d)+.0001,f=exp(-l*5.);
   pente+=d/l*cos(l*44.-t*8.5+float(i)*1.7)*f*.42*smoothstep(0.,.06,l);
   ecume+=1.-smoothstep(.03,.125+.035*sin(t*2.3+float(i)*2.),l+(br(p*17.+vec2(t*.8,-t*.6)+float(i))-.5)*.11);}
  ecume+=.55*(1.-smoothstep(.0,.05,rayon-.115-r+.045*(br(p*9.+t*.5)-.3)))+.6*(1.-smoothstep(.17,.215+.03*br(p*11.-t*.6),r));
 #elif GENRE==1
  pente+=dir*cos(r*38.-t*6.5)*.24*smoothstep(.06,.2,r);
  ecume+=.7*(1.-smoothstep(.07,.13,r+.05*(br(p*18.+t)-.5)))+.75*smoothstep(rayon-.07,rayon-.005,r+.05*(br(vec2(atan(p.x,p.y)*9.,r*14.-t*3.))-.5));
 #else
  float onde=fract(t*.23),l=length(p-vec2(.1,-.06)*rayon);pente+=dir*cos((l-onde*rayon*1.3)*60.)*exp(-abs(l-onde*rayon*1.3)*16.)*(1.-onde)*.5;
 #endif
  if(pluie>0.){vec2 c=p*7.,id=floor(c);float g=hz(id),age=fract(t*1.29+g*7.),d=distance(fract(c),vec2(.35+.3*g,.35+.3*hz(id+3.1)));float an=(1.-smoothstep(0.,.07,abs(d-age*.33)))*(1.-age)*fin;pente+=an*.35;ecume+=an*.3;}
  pente*=.3+.7*fin;
  vec3 N=normalize(vec3(-pente.x*.5,1.,-pente.y*.5));
  vec2 b=p-V.xz/max(V.y,.32)*fond*.72-pente*fond*.3;float rb=length(b),paroi=smoothstep(rayon*.93,rayon*1.02,rb);
 #if GENRE==2
  vec3 sol=mix(vec3(.02,.13,.17),vec3(.05,.27,.3),br(b*5.));
 #else
  float an=atan(b.x,b.y),rang=floor(rb*8.),nb=max(6.,floor(rang*6.)),u=an/6.28318*nb+rang*.5;vec2 cel=vec2(fract(u),fract(rb*8.)),bord=min(cel,1.-cel)*vec2(6.28318*rb/nb,.125);
  float joint=mix(.75,smoothstep(.003,.012,min(bord.x,bord.y)),fin),teinte=hz(vec2(mod(floor(u),nb),rang)),petale=smoothstep(.03,-.03,rb-(.34+.3*abs(cos(an*4.))));
  vec3 sol=mix(vec3(.05,.42,.52),vec3(.16,.66,.68),teinte);sol=mix(sol,mix(vec3(.72,.82,.66),vec3(.95,.86,.6),teinte),petale*(GENRE==0?.62:0.));sol*=.62+.38*joint;
 #if GENRE==0
  for(int i=0;i<9;i++){float j=float(i),a=j*2.4+.5;vec2 d=b-(.42+.4*fract(j*.618))*vec2(sin(a),cos(a));float l=length(d);sol=mix(sol*(1.-.35*(1.-smoothstep(.035,.065,length(d-vec2(.012))))),vec3(1.,.55,.06)*(.85+.5*smoothstep(.03,-.02,d.x+d.y)),1.-smoothstep(.034,.041,l));}
  sol*=.55+.45*smoothstep(.16,.42,length(b-vec2(.05)));
 #endif
 #endif
  sol*=1.-.5*paroi;
  float lum=max(toile(b*4.6+pente*.25,t*1.1),.55*toile(b*7.7+3.7,t*1.4))*(.35+.65*fin);
  vec3 c=mix(sol,vec3(.03,.42,.52),GENRE==2?.35:.26+.2*smoothstep(.2,1.,rb/rayon));
  c+=vec3(.3,.44,.36)*lum*(GENRE==2?.22:.4)*(1.-.6*paroi);
  c*=clair*(1.+.1*nuit);c+=vec3(.01,.08,.11)*lum*nuit;
  float fres=.05+.75*pow(1.-clamp(dot(N,V),0.,1.),3.2);vec3 S=reflect(-V,N);
  c=mix(c,mix(vec3(.72,.88,.95),vec3(.36,.66,.92),clamp(S.y,0.,1.))*clair*(.86+.28*br(S.xz*3.+t*.05)),clamp(fres,0.,.8));
  float eclat=pow(max(dot(S,normalize(vec3(-.38,.62,-.3))),0.),90.)+.7*pow(max(dot(S,normalize(vec3(.3,.7,.42))),0.),130.);
  c+=vec3(1.,.97,.86)*eclat*clair*1.1*(.3+.7*fin);
  if(nuit>0.){vec2 e=(p+pente*.05)*8.,id=floor(e);float g=hz(id+11.);float d=length(fract(e)-.3-.4*vec2(hz(id+5.),hz(id+8.)));c+=vec3(.62,.8,1.)*nuit*fin*step(.72,g)*(1.-smoothstep(.02,.11,d))*(.45+.25*sin(t*.9+g*40.));}
  c=mix(c,vec3(.86,.98,1.)*(clair*1.05+.05*nuit),clamp(ecume,0.,1.)*.82);
  gl_FragColor=vec4(c,1.);`+sortie})
 const disque=(r,bombe=0)=>{let g=new T.CircleGeometry(r,48).rotateX(-Math.PI/2);if(bombe){g=new T.LatheGeometry([[0,bombe],[r*.5,bombe*.86],[r*.8,bombe*.5],[r*.94,bombe*.12],[r+.016,-.02],[r+.022,-.07]].reverse().map(([x,y])=>new T.Vector2(x,y)),48)}return g}
 const poser=(parent,g,m,y)=>{let o=new T.Mesh(g,m);o.position.y=y;o.userData.dyn=true;parent.add(o);return o}
 const f=group(world,3.04,groundY(3.04,.2),.2)
 poser(f,disque(1.19),surface(0,1.19,.42),.555)
 poser(f,disque(.592,.05),surface(1,.592,.12),1.4)
 poser(street51.well,disque(.605),surface(2,.605,.5),.497)
 poser(street51.bucket,disque(.178),surface(2,.178,.1),.166)
 // Huit jets : un filet d'eau rond qui ondule, puis se défait en tombant.
 const JET='vec3 jet(float a,float s){float d=.5+.43*s;return vec3(d*sin(a),1.4+.55*s-1.4*s*s,d*cos(a));}\n'
 {const P=[],A=[],I=[],n=22,c=8;for(let j=0;j<8;j++)for(let i=0;i<=n;i++)for(let k=0;k<=c;k++){let b=P.length/3;P.push(k/c,i/n,j);if(i<n&&k<c)I.push(b,b+c+1,b+1,b+1,b+c+1,b+c+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.3)
  poser(f,g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:commun,vertexShader:'uniform float t;varying vec3 m,n,q;'+JET+`void main(){q=position;float s=q.y,a=q.z*.785398,w=q.x*6.28318;
   vec3 c=jet(a,s),T=normalize(jet(a,s+.01)-jet(a,s-.01)),B=vec3(cos(a),0.,-sin(a)),H=cross(T,B);
   float r=mix(.034,.021,smoothstep(0.,.45,s))+.014*smoothstep(.75,1.,s)+.0065*s*sin(s*34.-t*15.+q.z*2.)+.003*sin(w*3.+s*9.-t*6.);
   c+=B*.013*s*sin(t*2.7+q.z*1.9+s*5.);n=normalize(B*cos(w)+H*sin(w));m=(modelMatrix*vec4(c+n*r,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(m,1.);}`,
  fragmentShader:'varying vec3 m,n,q;'+outils+`void main(){percer(m);vec3 V=normalize(cameraPosition-m),N=normalize(n);float s=q.y,f=1.-abs(dot(N,V)),v=s*(1.+.7*s);
   float bande=br(vec2(q.x*8.+q.z*3.,v*9.-t*5.)),file=br(vec2(q.x*15.+q.z*7.,v*4.-t*3.6));
   float blanc=smoothstep(.5,.85,bande*.55+file*.5+.28*s*s),ec=pow(max(dot(reflect(-V,N),normalize(vec3(-.38,.62,-.3))),0.),28.);
   vec3 c=mix(vec3(.3,.74,.84),vec3(.9,.99,1.),clamp(blanc*.85+f*f*.7,0.,1.));
   float nuit=1.-smoothstep(.3,.6,clair);c=c*(clair*1.02+.06*nuit)+ec*clair*.9;
   gl_FragColor=vec4(c,clamp(.4+.4*blanc+.35*f*f+ec,0.,.95)*smoothstep(0.,.07,s));`+sortie}),0).renderOrder=2}
 // Gouttes : couronne d'éclaboussures à chaque point de chute, et perles qui s'échappent des jets.
 {const g=new T.InstancedBufferGeometry(),N=112,G=new Float32Array(N*4);for(let i=0;i<N;i++){let h=k=>{let v=Math.sin(i*12.9898+k*78.233)*43758.5453;return v-Math.floor(v)};G.set([i%8,h(1),h(2),i<80?0:1],i*4)}
  g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('graine',new T.InstancedBufferAttribute(G,4));g.instanceCount=N;g.boundingSphere=new T.Sphere(new T.Vector3(0,1,0),1.4)
  poser(f,g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:commun,vertexShader:'uniform float t;attribute vec4 graine;varying vec2 v;varying vec3 m;varying float o;'+JET+`void main(){v=position.xy;float a=graine.x*.785398,e,z;vec3 c;
   if(graine.w<.5){e=fract(t*(1.5+.5*graine.z)+graine.y*7.);float w=graine.y*6.28318,l=.05+.09*graine.z;c=vec3(.93*sin(a),.56,.93*cos(a))+vec3(cos(w)*l*e,(.32+.34*graine.z)*e*(1.-e),sin(w)*l*e);z=(.009+.009*graine.y)*(1.-.45*e);o=smoothstep(0.,.08,e)*(1.-smoothstep(.85,1.,e));}
   else{e=fract(t*1.05+graine.y*5.);float s=.25+.75*e;c=jet(a,s)+vec3(cos(a),0.,-sin(a))*(graine.z-.5)*.13*e+vec3(sin(a),0.,cos(a))*(graine.y-.5)*.08*e;z=.008+.006*graine.z;o=smoothstep(0.,.15,e)*(1.-smoothstep(.93,1.,e));}
   m=(modelMatrix*vec4(c,1.)).xyz;vec4 p=viewMatrix*vec4(m,1.);p.xy+=v*vec2(z,z*1.25);gl_Position=projectionMatrix*p;}`,
  fragmentShader:'varying vec2 v;varying vec3 m;varying float o;'+outils+`void main(){float r=length(v);if(r>1.)discard;percer(m);vec3 c=mix(vec3(.62,.9,.97),vec3(1.),smoothstep(.55,.0,length(v-vec2(-.3,.35)))+.5*smoothstep(.6,1.,r));
   gl_FragColor=vec4(c*(clair*1.05+.06*(1.-smoothstep(.3,.6,clair))),o*.85*(1.-smoothstep(.75,1.,r)));`+sortie}),0).renderOrder=3}
 return {groupe:f}
})()
