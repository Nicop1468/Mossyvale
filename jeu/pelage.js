// Matières des créatures : vraie fourrure en couches, duvet, plumes, écailles, peau mouillée, feuilles, nageoires, cristal, flammes et regard.
// Une créature est une liste de pièces (forme, couleur, matière). Chaque espèce est assemblée une seule fois, puis recopiée.
const pelage147=(()=>{
 const T=THREE,COUCHES=16
 const N={peau:0,poil:1,laine:2,plume:3,ecaille:4,penne:5,feuille:6,nageoire:7,cristal:8,flamme:9,oeil:10,lustre:11,bouche:12,chapeau:13,meche:14,coquille:15,lueur:16,aile:17,fibre:18}
 const POILUES=new Set(['poil','laine','plume'])
 const temps={value:0}

 // --- Images de détail : R hauteur du brin, V nuance du brin, B mèches larges, A boucles de laine.
 const brins=(()=>{
  const n=512,d=new Uint8Array(n*n*4);let g=7717;const al=()=>(g=g*16807%2147483647)/2147483647
  const h=new Float32Array(n*n),t=new Float32Array(n*n),bl=new Float32Array(n*n)
  const poser=(cases,rayon,cible,teinte)=>{let c=n/cases;for(let j=0;j<cases;j++)for(let i=0;i<cases;i++){
   let x=(i+al())*c,y=(j+al())*c,r=c*rayon*(.8+.4*al()),H=.45+.55*al(),q=al(),R=Math.ceil(r)
   for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){let X=Math.floor(x)+u,Y=Math.floor(y)+v,e=Math.hypot(X+.5-x,Y+.5-y)/r;if(e>=1)continue;let k=(X+n)%n+((Y+n)%n)*n,a=H*(teinte?1-e:Math.sqrt(1-e*e));if(a>cible[k]){cible[k]=a;if(teinte)t[k]=q}}}}
  poser(74,.82,h,true);poser(26,.86,bl,false)
  const oct=m=>{let q=Float32Array.from({length:m*m},al);return (x,y)=>{let u=x*m/n,v=y*m/n,a=Math.floor(u),b=Math.floor(v),f=u-a,e=v-b;f=f*f*(3-2*f);e=e*e*(3-2*e);let w=(i,j)=>q[i%m+j%m*m];return (w(a,b)*(1-f)+w(a+1,b)*f)*(1-e)+(w(a,b+1)*(1-f)+w(a+1,b+1)*f)*e}}
  let o1=oct(9),o2=oct(21)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let k=x+y*n;d[k*4]=h[k]*255;d[k*4+1]=t[k]*255;d[k*4+2]=(o1(x,y)*.6+o2(x,y)*.4)*255;d[k*4+3]=bl[k]*255}
  let i=new T.DataTexture(d,n,n,T.RGBAFormat);i.wrapS=i.wrapT=T.RepeatWrapping;i.magFilter=T.LinearFilter;i.minFilter=T.LinearMipmapLinearFilter;i.generateMipmaps=true;i.anisotropy=4;i.needsUpdate=true;return i
 })()

 // --- Matière. Toutes les créatures partagent deux programmes : avec et sans couches de poils.
 const TETE_V=`
#ifdef POILS147
 attribute float couche;
#endif
 attribute vec4 mtr;attribute vec3 t2,t3;uniform float temps147;
 varying vec3 vP,vC,vS,vT2,vT3;varying float vK;flat varying vec4 vM;
 float masque147(vec3 c){vec2 q=vec2(abs(c.x),c.y);float f=smoothstep(.05,.25,c.z);
  float o=smoothstep(.075,.19,length((q-vec2(.206,.575))*vec2(1.,.86))),b=mix(.3,1.,smoothstep(.07,.2,length((q-vec2(0.,.425))*vec2(.8,1.))));return mix(1.,o*b,f);}
`
 const CORPS_V=`
 vec3 transformed=position;
 #ifdef USE_INSTANCING
 {vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vM=mtr;vT2=t2;vT3=t3;vP=position*2.;vK=0.;
  vec3 c147=(instanceMatrix*vec4(position,1.)).xyz;vC=c147;
  if(mtr.x>8.5&&mtr.x<9.5){float h=position.y+.5;transformed.x+=.16*h*h*sin(temps147*7.+h*5.+instanceMatrix[3].x*9.);transformed.z+=.12*h*h*cos(temps147*5.7+h*6.);transformed.y+=.06*h*sin(temps147*9.+instanceMatrix[3].x*7.);}
  #ifdef POILS147
  vK=couche;
  if(couche>0.){
   mat3 R=mat3(instanceMatrix[0].xyz/vS.x,instanceMatrix[1].xyz/vS.y,instanceMatrix[2].xyz/vS.z);
   vec3 n=normalize(R*(normal/vS)),d=vec3(0.,-.8,-.5);float l=mtr.y,z=mtr.z;
   if(z>.5&&z<1.5)l*=masque147(c147);
   else if(z>1.5&&z<2.5){d=R[1];l*=.35+.65*smoothstep(-.35,.3,-position.z);}
   else if(z>3.5&&z<4.5)d=vec3(0.,.15,-1.);
   else if(z>5.5)d=vec3(0.,-.25,0.);
   d+=.22*vec3(sin(c147.y*17.+c147.z*11.),sin(c147.x*15.),cos(c147.y*13.+c147.x*9.));d.x+=.12*sin(temps147*1.7+c147.x*5.+c147.y*3.);
   d-=n*dot(d,n);vec3 o=l*(n*couche*(1.-.25*couche)+d*couche*couche*.85);
   transformed+=(o*R)/vS;}
  #endif
 }
 #endif
`
 const TETE_F=`
 uniform sampler2D brins147;uniform float temps147;
 varying vec3 vP,vC,vS,vT2,vT3;varying float vK;flat varying vec4 vM;
 float h147(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float bruit147(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float r=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1),w=mix(1.-f,f,o),j=i+o;r+=w.x*w.y*w.z*h147(j.xy+j.z*17.3);}return r;}
 vec4 grain147(vec3 d,vec3 s,float e){vec3 p=d*s*.5*e,a=abs(d),X=dFdx(p),Y=dFdy(p);vec2 u,x,y;float k;
  if(a.x>a.y&&a.x>a.z){u=p.zy;x=X.zy;y=Y.zy;k=.13;}else if(a.y>a.z){u=p.xz;x=X.xz;y=Y.xz;k=.51;}else{u=p.xy;x=X.xy;y=Y.xy;k=.77;}
  return textureGrad(brins147,u+k*sign(d.x+d.y+d.z),x,y);}
 // Rangées qui se recouvrent, du museau vers la queue. x : bord proche, y : numéro, z : avancée sur la pièce, w : côté.
 vec4 tuiles147(vec3 d,float rangs,float tour){float th=acos(clamp(d.z,-1.,1.))*rangs/3.14159,lo=atan(d.x,d.y)/6.28318+.5;
  for(int i=1;i>=0;i--){float k=floor(th)-float(i),n=max(3.,floor(tour*sin((k+.6)*3.14159/rangs)+.5)),q=lo*n+.5*mod(k,2.),c=floor(q),x=q-c-.5,y=th-k;float r=x*x/.33+y*y/2.1;
   if(r<1.||i==0)return vec4(1.-r,h147(vec2(k,mod(c,n))),y*.5,x);}
  return vec4(0.);}
 vec3 relief147(vec3 n,vec3 vue,float h,float f){vec3 X=dFdx(vue),Y=dFdy(vue),a=cross(Y,n),b=cross(n,X);float d=dot(X,a);float hx=dFdx(h),hy=dFdy(h),lx=length(X)*.75,ly=length(Y)*.75;vec3 g=sign(d)*(clamp(hx,-lx,lx)*a+clamp(hy,-ly,ly)*b)*f;return normalize(abs(d)*n-g+n*1e-9);}
`
 const COULEUR_F=`
 float rug147=.85,met147=0.,bos147=0.,fb147=1.,bord147=.35;vec3 eme147=vec3(0.);
 {vec3 c=vColor,d=normalize(vP);int m=int(vM.x+.5);float z=vM.z;bool corps=z>.5&&z<1.5;float fin=clamp(.036/max(vM.y,.001),1.8,3.2)/1.8;if(m==0||m>3)fin=1.;vec4 g=grain147(d,vS,(m==1?1.45:1.)*fin);float mo=floor(vM.w/10.),ve=vM.w-mo*10.;
  float haut=smoothstep(.15,.95,corps?vC.y:.5+.4*d.y);
  float usure=0.;
  if(corps){
   vec2 q=vec2(abs(vC.x),vC.y);float av=smoothstep(-.02,.16,vC.z),n=(g.b-.5)*.34+(g.g-.5)*.16;
   c*=mix(1.1,.86,haut)*(1.-.1*smoothstep(.1,-.45,vC.z));
   // Dessins du dos et des flancs.
   if(mo==1.){float s=sin((vC.y*1.15+abs(vC.x)*.35)*38.+(g.b-.5)*2.4);c=mix(c,vT3,smoothstep(.35,.62,s)*smoothstep(.3,.44,abs(vC.x))*smoothstep(.95,.7,vC.y)*smoothstep(.3,.42,vC.y));}
   else if(mo==2.){vec3 e=vC*5.6+3.;vec3 b=floor(e);float s=0.;for(int i=0;i<8;i++){vec3 o=vec3(i&1,(i>>1)&1,(i>>2)&1),k=floor(e-.5)+o;vec3 r=vec3(h147(k.xy+k.z*7.),h147(k.yz+k.x*3.),h147(k.zx+k.y*5.));s=max(s,smoothstep(.0,.07,.12+.2*r.x-length(e-k-.2-.6*r)));}c=mix(c,vT3,s*.75*smoothstep(.5,.72,vC.y-.25*vC.z));}
   else if(mo==3.){vec2 e=vec2(atan(vC.x,vC.z)*3.2,vC.y*7.);vec2 b=floor(e),f=fract(e)-.5;float r=h147(b);f-=vec2(r-.5,h147(b+9.)-.5)*.5;f=abs(f);float s=smoothstep(.035,.0,f.x*f.y*6.+.12*(f.x+f.y)-.012*(1.+r))*step(.45,r);c=mix(c,vT3,s);eme147+=vT3*s*.35;}
   else if(mo==4.){vec3 e=vC*13.;float r=h147(floor(e.xy)+floor(e.z)*5.),s=smoothstep(.34,.2,length(fract(e)-.5))*step(.86,r);c=mix(c,vT3,s*.8);eme147+=vT3*s*.5;}
   // Ventre clair, au bord irrégulier.
   float e=length(vec2(q.x/.37,(q.y-.25)/.245));if(ve==1.)e=min(e,length(vec2((q.x-.24)/.2,(q.y-.41-.18*q.x)/.125)));if(ve==2.)e=length(vec2(q.x/.47,(q.y-.2)/.31));
   float v=av*(1.-smoothstep(.93,1.05,e+(m==1||m==3?n:n*.12)));if(ve==3.)v=0.;
   c=mix(c,vT2*mix(1.,1.1,smoothstep(0.,.45,vC.y)),v);if(ve==2.){float s=abs(fract(vC.x*13.)-.5);c*=1.-.16*v*smoothstep(.12,.0,s);bos147-=v*.012*smoothstep(.16,.0,s);}
   // Paupières, joues roses et coin des lèvres.
   float oe=length((q-vec2(.206,.575))*vec2(1.,.8));c*=1.-.42*av*smoothstep(.105,.062,oe);
   vec2 j=(q-vec2(.318,.462))/vec2(.082,.05);c=mix(c,vec3(1.,.31,.27),.55*av*exp(-dot(j,j)*1.25));
   usure=v;
  }
  if(z>1.5&&z<2.5){// Oreille : l'intérieur est rose et presque nu.
   float w=max(.12,1.-.86*pow(clamp(vP.y*.5+.5,0.,1.),2.1)),r=length(vec2(vP.x/(w*.7),(vP.y+.16)/.78));float s=smoothstep(.05,.3,vP.z)*(1.-smoothstep(.78,1.,r+(g.b-.5)*.3));c=mix(c,vT2*(.78+.22*r),s);usure=s;c*=mix(1.,.72,smoothstep(.55,1.,vP.y)*(1.-s));}
  if(z>4.5&&z<5.5){float r=length(vP.xy);float s=smoothstep(.05,.3,vP.z)*(1.-smoothstep(.55,.72,r+(g.b-.5)*.2));c=mix(c,vT2*(.8+.25*r),s);usure=s;}
  if(z>6.5&&z<8.5){vec3 q=vT2+vP*.5*vS;float e=(g.b-.5)*.1+(g.g-.5)*.05;// Robe pie (7) ou tigrée (8), continue d'une pièce à l'autre.
   if(z<7.5)c=mix(c,vT3,smoothstep(.55,.6,bruit147(q*vec3(3.1,2.5,2.6)+vM.w*7.3)+e));else c=mix(c,vT3,.85*smoothstep(.2,.55,sin((q.x*1.25+q.y*.35)*30.+e*16.))*smoothstep(-.1,.25,vP.y));}
  if(z>2.5&&z<3.5){float s=smoothstep(.45,.8,vP.z)*(1.-smoothstep(.0,.075,abs(abs(vP.x)-.3)))*smoothstep(.6,.1,vP.y);c*=1.-.5*s;}// Orteils
  if(m==1||m==2||m==3){
   #ifdef POILS147
   vec4 b=m==3?grain147(d,vS,.8*fin):g;float h=m==2?b.a*.92+.08:b.r;if(vK>0.&&vK*.94>h*(1.-.45*usure))discard;
   float k=vK,t=mix(.68,1.12,k)*(.88+.26*b.g)*(.9+.22*b.b);t=mix(t,1.,.3*usure);if(m==2)t=mix(.74,1.05,k)*(.93+.1*b.b);
   if(corps){vec2 q=vec2(abs(vC.x),vC.y);float r=smoothstep(.08,.2,length(q-vec2(.206,.575)));t=mix(mix(.92,t,.35),t,mix(1.,r,smoothstep(.05,.25,vC.z)));}
   if(m==3){vec4 u=tuiles147(corps?d:d.xzy,corps?11.:6.,corps?24.:12.);float f=corps?smoothstep(.36,.1,vC.z):1.;t*=mix(1.,(.8+.3*u.z)*(.93+.14*u.y)*(1.-.16*smoothstep(.09,.0,abs(u.w))),f);}
   c*=t;c+=c*k*k*.1;rug147=.92;bord147=m==2?.45:.7;
   #endif
  }
  else if(m==4){vec4 u=tuiles147(corps?d:d.xzy,corps?13.:6.,corps?25.:11.);float f=corps?mix(1.,.0,smoothstep(.12,.33,vC.z)):1.;f*=1.-usure*.7;
   c*=mix(1.,(.74+.42*u.z)*(.9+.2*u.y)*mix(.62,1.,smoothstep(.0,.2,u.x)),f);c=mix(c,c*vec3(.85,1.08,1.16)+vec3(.03,.06,.09),.6*f*smoothstep(.15,.75,u.z)*u.y);bos147+=f*(u.z*.03+.012*smoothstep(0.,.25,u.x));rug147=mix(.42,.27,f);bord147=.5;}
  else if(m==0){c*=.94+.12*g.b;bos147+=g.a*.0012;rug147=.34+.14*g.b;bord147=.55;}
  else if(m==5||m==17){// Grande plume : tige, barbes et bout plus sombre.
   float y=vP.y*.5+.5,x=vP.x,w=(y*1.7-abs(x)*.75)*46.,b=sin(w)*clamp(1.4-fwidth(w)*.9,0.,1.);float t=smoothstep(.07,.02,abs(x))*clamp(1.4-fwidth(x)*9.,0.,1.);c*=(.86+.09*b)*(1.-.32*smoothstep(.55,1.,y));c=mix(c,c*1.5+.08,t*.75);c=mix(c,vT2,smoothstep(.7,.9,abs(x)/max(.2,sqrt(max(0.,1.-vP.y*vP.y))))*step(.5,vM.w));bos147=.0035*b+.012*t;rug147=.7;bord147=.45;}
  else if(m==6){float y=vP.y*.5+.5,x=abs(vP.x);float n=abs(fract((y-x*.55)*6.)-.5)*2.,s=smoothstep(.2,.0,n)*smoothstep(1.,.2,x),t=smoothstep(.075,.02,x)*clamp(1.4-fwidth(vP.x)*9.,0.,1.);s*=clamp(1.5-fwidth(vP.y)*9.,0.,1.);
   c*=(.8+.3*g.b)*(.84+.3*smoothstep(0.,.7,x));c=mix(c,c*1.42+vec3(.05,.07,.02),max(t,s*.55));bos147=-.012*max(t,s*.6);rug147=.55;bord147=.4;}
  else if(m==7){float y=vP.y*.5+.5,r=vP.x/(.35+.65*y),w=clamp(1.6-fwidth(r)*9.,0.,1.),b=mix(.5,abs(fract(r*4.5)-.5)*2.,w);c*=.72+.42*y;c=mix(c,c*1.35+.06,smoothstep(.35,.0,b)*.7*w);c=mix(c,vT2,.35*smoothstep(.6,1.,y));bos147=.014*(1.-b);rug147=.33;bord147=.9;}
  else if(m==8){float f=.5+.5*dot(normalize(cross(dFdx(vC),dFdy(vC))),normalize(vec3(.4,.8,.35)));c=mix(c*.62,mix(c,vec3(1.),.55),f*f)*(.8+.35*(vP.y*.5+.5));eme147+=c*(.12+.2*f*f);rug147=.09;bord147=1.;}
  else if(m==9){float y=vP.y*.5+.5,x=length(vP.xz);vec3 f=mix(vec3(1.,.86,.34),vec3(1.,.42,.06),smoothstep(.12,.6,y+x*.22));f=mix(f,vec3(.86,.1,.03),smoothstep(.55,1.,y));c=mix(c,f,.8);eme147+=f*(1.15-.35*y);c*=.35;rug147=1.;bord147=0.;}
  else if(m==10){float r=length(vP.xy);vec3 i=mix(vec3(.018,.009,.012),vT2,smoothstep(-.05,-.75,vP.y)*smoothstep(.98,.6,r));i=mix(i,vec3(.012,.006,.008),smoothstep(.44,.36,length(vP.xy-vec2(0.,.05))));
   float a=smoothstep(.31,.25,length((vP.xy-vec2(-.24,.4))*vec2(1.,.92))),b=smoothstep(.15,.1,length(vP.xy-vec2(.3,-.32)));float ouv=smoothstep(.05,.11,vS.y);a*=ouv;b*=ouv;c=mix(i,vec3(1.),max(a,b*.75));eme147+=vec3(.75)*a+vec3(.35)*b+vT2*.12*smoothstep(-.1,-.7,vP.y)*(1.-max(a,b));rug147=.12;bord147=0.;}
  else if(m==11){rug147=.24;met147=.25*vM.w;c*=.92+.14*g.b;eme147+=c*.05;bord147=.7;}
  else if(m==12){float t=smoothstep(.62,.5,length((vP.xy-vec2(0.,-.62))*vec2(.85,1.)));vec3 i=mix(vec3(.26,.035,.045),vec3(.93,.32,.33),t);c=mix(i,vec3(.17,.045,.04),smoothstep(.8,.93,length(vP.xy*vec2(1.,vP.y>0.?2.6:1.))));rug147=.3;bord147=0.;}
  else if(m==13){float a=atan(vP.z,vP.x),l=abs(fract(a*7.)-.5)*2.;float u=step(vP.y,-.02);c=mix(c*(.86+.26*smoothstep(0.,.9,vP.y))*(.92+.16*g.b),vT2*(.62+.42*smoothstep(.0,.7,l))*(.72+.3*length(vP.xz)),u);bos147=u*.015*l+(1.-u)*g.a*.0015;rug147=mix(.45,.85,u);bord147=.5;}
  else if(m==14){float y=vP.y*.5+.5,b=sin(vP.x*19.+g.b*4.)*.5+.5;c=mix(c*.68,c*1.1,smoothstep(.0,.6,y))*(.84+.24*b);c=mix(c,vT2,vM.w*smoothstep(.45,.95,y));bos147=.006*b;rug147=.88;bord147=.7;}
  else if(m==15){float a=abs(fract(length(vP.xy-vec2(0.,-1.))*5.)-.5)*2.;c*=.82+.26*a;c=mix(c,c*1.2+.08,g.b*.4);bos147=.014*a;rug147=.3;bord147=.6;}
  else if(m==16){eme147+=c*.95;c*=.5;rug147=.2;bord147=1.;}
  else if(m==18){float b=grain147(d,vS*vec3(1.,.22,1.),1.3).r;c*=.62+.62*b;bos147=.006*b;rug147=.95;}
  diffuseColor.rgb*=c;eme147*=diffuse;}
`
 function matiere(poils){
  const m=new T.MeshStandardMaterial({roughness:.9});m.userData.coat='pelage';m.defines={...m.defines,LISSE110:''}
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{brins147:{value:brins},temps147:temps});let d=poils?'#define POILS147\n':''
   s.vertexShader=d+TETE_V+s.vertexShader.replace('#include <begin_vertex>',CORPS_V)
   s.fragmentShader='#ifndef LISSE110\n#define LISSE110\n#endif\n'+d+TETE_F+s.fragmentShader.replace('#include <color_fragment>',COULEUR_F)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=rug147;').replace('#include <metalnessmap_fragment>','float metalnessFactor=met147;')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n if(bos147!=0.)normal=relief147(normal,-vViewPosition,bos147,1.);')
    .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=eme147;')
    .replace('#include <opaque_fragment>','{float b=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=(diffuseColor.rgb*.8+vec3(.08,.07,.05))*b*bord147*clamp(.65+.65*normal.y,0.,1.)*.6;}\n#include <opaque_fragment>')
  }
  m.customProgramCacheKey=()=>'pelage147'+poils;return m
 }
 const mats147=[matiere(false),matiere(true)]

 // --- Formes, toutes tirées d'une boule d'un mètre.
 const sculpter=(f,w=20,h=16)=>{let g=new T.SphereGeometry(.5,w,h),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);f(v,v.y+.5);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
  // La couture de la boule : mêmes normales des deux côtés.
  let n=g.attributes.normal;for(let j=0;j<=h;j++){let a=j*(w+1),b=a+w;v.set(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)}return g}
 const bas=(t,a)=>Math.pow(Math.max(0,1-t),a)
 let F=null
 const formes=()=>F??={
  corps:new T.SphereGeometry(.5,44,30),boule:new T.SphereGeometry(.5,20,14),bille:new T.SphereGeometry(.5,12,8),tube,cone:new T.CylinderGeometry(.09,.5,1,16,4),boite:box,get gemme(){return gem90},
  oreille:oreille110,
  feuille:sculpter((v,t)=>{let k=Math.sin(Math.PI*Math.pow(t,.8))/Math.max(.05,Math.sqrt(1-4*v.y*v.y));v.x*=Math.min(1.1,k);v.z=v.z*.3*Math.min(1,k)+.16*(t-.5)**2-.22*v.x*v.x},16,14),
  penne:sculpter((v,t)=>{v.x*=.62+.45*t;v.z=v.z*.32+.1*(t-.5)**2-.12*v.x*v.x},10,8),plumette:sculpter((v,t)=>{v.x*=.62+.45*t;v.z=v.z*.32+.1*(t-.5)**2-.12*v.x*v.x},6,5),
  nageoire:sculpter((v,t)=>{v.x*=.45+.75*t;v.y*=1-.12*Math.cos(v.x*26)*t*t;v.z*=.34},22,12),
  bec:sculpter((v,t)=>{let k=1-.62*t;v.x*=k*1.15;v.z*=k;v.z+=.1*t*t},16,12),
  petale:sculpter((v,t)=>{let k=.35+.75*Math.pow(t,.7);v.x*=k;v.z=v.z*.34+.14*t*t-.2*v.x*v.x},14,12),
  flamme:sculpter((v,t)=>{let k=(.55+1.05*Math.pow(t,.45)*bas(t,.85));v.x*=k/Math.max(.35,Math.sqrt(Math.max(0,1-4*v.y*v.y)))*Math.sqrt(Math.max(0,1-4*v.y*v.y))*1.15;v.z*=k*1.15;v.x+=.07*Math.sin(t*7)*t},14,14),
  meche:sculpter((v,t)=>{let k=.95*bas(t,.75)+.05;v.x*=k*1.5;v.z*=k*.9;v.z-=.3*t*t},9,9),
  bouche:sculpter((v)=>{if(v.y>0)v.y*=.42},16,10),
  truffe:sculpter((v,t)=>{v.x*=.72+.4*t},12,8),
  chapeau:sculpter((v,t)=>{let r=Math.hypot(v.x,v.z)*2;if(v.y<0)v.y=.05-.16*r*r},40,22),
  eclair:(()=>{let s=new T.Shape([[.1,.5],[-.42,-.06],[-.06,-.06],[-.22,-.5],[.42,.12],[.04,.12],[.4,.5]].map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:.6,bevelEnabled:true,bevelSize:.05,bevelThickness:.2,bevelSegments:3}).translate(0,0,-.3);return g})(),
  moustaches:(()=>{let P=[],q=[];for(let s of [-1,1])for(let j=-1;j<=1;j++){let c=new T.QuadraticBezierCurve3(new T.Vector3(s*.13,.0+j*.022,.0),new T.Vector3(s*.3,.03+j*.06,.03),new T.Vector3(s*.47,-.01+j*.1,-.12));let g=new T.TubeGeometry(c,7,.0042,4).toNonIndexed();q.push(g)}
   let g=new T.BufferGeometry();for(let k of ['position','normal','uv']){let t=[];for(let v of q)t.push(...v.attributes[k].array);g.setAttribute(k,new T.Float32BufferAttribute(t,k==='uv'?2:3))}return g})()
 }
 // Même forme, répétée de la peau vers la pointe des poils.
 const epaisses=new Map()
 function epaisse(nom){
  if(epaisses.has(nom))return epaisses.get(nom)
  let g=formes()[nom],p=g.attributes.position,n=g.attributes.normal,nv=p.count,ni=g.index.count,L=COUCHES+1,P=new Float32Array(nv*3*L),M=new Float32Array(nv*3*L),K=new Float32Array(nv*L),I=new Uint32Array(ni*L)
  for(let l=0;l<L;l++){P.set(p.array,l*nv*3);M.set(n.array,l*nv*3);
   // Ordre des couches : 16, 8, 4, 12, 2, 6… si bien qu'en dessiner moins garde une fourrure régulière.
   K.fill(l?ORDRE[l-1]/COUCHES:0,l*nv,(l+1)*nv);for(let i=0;i<ni;i++)I[l*ni+i]=g.index.getX(i)+l*nv}
  let e=new T.BufferGeometry();e.setAttribute('position',new T.BufferAttribute(P,3));e.setAttribute('normal',new T.BufferAttribute(M,3));e.setAttribute('couche',new T.BufferAttribute(K,1));e.setIndex(new T.BufferAttribute(I,1));e.userData.tranche=ni
  epaisses.set(nom,e);return e
 }
 const ORDRE=(()=>{let l=[];for(let p=COUCHES;p>=1;p/=2)for(let k=p;k<=COUCHES;k+=p)if(!l.includes(k))l.push(k);return l})()

 // Couches dessinées selon la distance et la machine.
 const v147=new T.Vector3()
 let force=1
 function couches(o,cam){
  if(eco63())return 0
  // Hauteur de monde visible à l'écran, rapportée à la taille de l'animal : la même règle vaut pour la vue du dessus et pour les portraits.
  let e=Math.max(.4,o.matrixWorld.getMaxScaleOnAxis())*(o.userData.taille147||1)*(cam.zoom||1),d=cam.isPerspectiveCamera?v147.setFromMatrixPosition(o.matrixWorld).distanceTo(cam.position)/e*Math.tan(cam.fov*Math.PI/360)/.5:(cam.top-cam.bottom)/e
  let n=cam===eye?garde(o,d):NIVEAUX[rang(d)]
  if(globalThis.modeste110)n=Math.min(n,8)>>(n>4?1:0)
  return n
 }
 // On ne change d'épaisseur qu'en franchissant nettement un seuil : sinon le pelage du compagnon clignote.
 const NIVEAUX=[16,8,4,2,0],rang=d=>d<4.5?0:d<7?1:d<11?2:d<24?3:4
 function garde(o,d){let u=o.userData,a=u.rang147??rang(d),r=rang(d);if(r>a)r=Math.max(a,rang(d/1.12));else if(r<a)r=Math.min(a,rang(d*1.08));u.rang147=r;return NIVEAUX[r]}
 function avant(R,s,cam,g){temps.value=performance.now()/1000%3600;g.setDrawRange(0,g.userData.tranche*(1+couches(this,cam)))}
 function ombre(R,o,cam,sc,g){g.setDrawRange(0,g.userData.tranche)}
 const anime=()=>{temps.value=performance.now()/1000%3600}

 // --- Assemblage.
 const couleur=new T.Color(),q0=new T.Quaternion(),B0=new T.Matrix4(),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3()
 // Feuille, plume, nageoire : la longueur suit le grand côté de la pièce et la pointe s'écarte du corps.
 function orienter(p,M){
  let e=[p.w,p.h,p.d],l=e.indexOf(Math.max(...e)),f=e.indexOf(Math.min(...e));if(f===l)f=(l+1)%3;let m=3-l-f
  let ax=i=>new T.Vector3(+(i===0),+(i===1),+(i===2)).applyQuaternion(q0)
  Y.copy(ax(l));Z.copy(ax(f));let loin=X.set(p.x,p.y-.45,p.z).dot(Y);if(loin<0)Y.negate();if(Z.z<0)Z.negate();X.crossVectors(Y,Z)
  M.makeBasis(X.clone().multiplyScalar(e[m]),Y.clone().multiplyScalar(e[l]),Z.clone().multiplyScalar(e[f]));M.setPosition(p.x,p.y,p.z)
 }
 const FORMES={feuille:'feuille',penne:'penne',aile:'penne',nageoire:'nageoire',flamme:'flamme',meche:'meche',bouche:'bouche',chapeau:'chapeau'}
 const TRIEES=new Set(['feuille','penne','nageoire'])
 function modele(pieces){
  let lots=new Map()
  for(let p of pieces){
   let poil=POILUES.has(p.m),nom=p.forme||(p.f==='boule'||p.f==='cone'&&p.m==='flamme'?FORMES[p.m]:null)||p.f
   if(nom==='boule'&&!poil&&Math.max(p.w,p.h,p.d)<(p.m==='oeil'?.06:.13))nom='bille'
   let k=nom+poil;if(!lots.has(k))lots.set(k,{nom,poil,l:[]});let M=new T.Matrix4();q0.setFromEuler(p.rotation)
   if(TRIEES.has(nom)&&!p.fixe)orienter(p,M);else M.compose(X.set(p.x,p.y,p.z),q0,Y.set(p.w,p.h,p.d))
   lots.get(k).l.push([p,M])
  }
  return [...lots.values()].map(({nom,poil,l})=>{
   let b=poil?epaisse(nom):formes()[nom],g=new T.BufferGeometry(),n=l.length,c=new Float32Array(n*3),m=new Float32Array(n*4),t2=new Float32Array(n*3),t3=new Float32Array(n*3),mm=new Float32Array(n*16),rig=[]
   for(let a in b.attributes)if(a!=='uv')g.setAttribute(a,b.attributes[a]);if(b.index)g.setIndex(b.index);g.userData={tranche:b.userData.tranche}
   l.forEach(([p,M],j)=>{couleur.set(p.c).toArray(c,j*3);couleur.set(p.t2||'#fff0c7').toArray(t2,j*3);couleur.set(p.t3||p.t2||'#fff0c7').toArray(t3,j*3);m.set([N[p.m],p.l||0,p.zone||0,p.v||0],j*4);M.toArray(mm,j*16)
    let genre=p.k===undefined?(p.z<-.41?'tail':Math.abs(p.x)>.46&&p.z<0?'wing':null):p.k;if(genre)rig.push({kind:genre,j,base:M,x:p.x,y:p.y,z:p.z,s:Math.sign(p.x)})})
   g.setAttribute('mtr',new T.InstancedBufferAttribute(m,4));g.setAttribute('t2',new T.InstancedBufferAttribute(t2,3));g.setAttribute('t3',new T.InstancedBufferAttribute(t3,3))
   g.boundingSphere=new T.Sphere(new T.Vector3(),.9);let gros=Math.max(...l.map(([p])=>[p.w,p.h,p.d].sort((a,b)=>b-a)).map(e=>e[0]*e[1]))
   return {g,poil,n,mm,c:new T.InstancedBufferAttribute(c,3),rig,gros}
  })
 }
 const sphere=new T.Sphere(new T.Vector3(0,.6,0),1.6)
 function monter(racine,lots,taille=1){
  let parts=[]
  for(let q of lots){
   let m=new T.InstancedMesh(q.g,mats147[+q.poil],0);m.count=q.n;m.instanceMatrix=new T.InstancedBufferAttribute(q.mm.slice(),16);m.instanceColor=q.c;m.boundingSphere=sphere.clone();m.userData.taille147=taille
   if(q.poil){m.onBeforeRender=avant;m.onBeforeShadow=ombre}else m.onBeforeRender=anime
   m.castShadow=q.gros>.03;m.receiveShadow=true;racine.add(m);for(let r of q.rig)parts.push({...r,m})
  }
  return parts
 }
 const modeles=new Map()
 function creer(racine,cle,dessiner,taille){let l=modeles.get(cle);if(!l)modeles.set(cle,l=modele(dessiner()));return monter(racine,l,taille)}
 return {creer,mats:mats147,modeles,temps}
})()
