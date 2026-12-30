// L'eau du jeu : une seule recette pour le grand large, la mer de Port Corail, le lac, l'étang et la rivière.
// COMMUN, HOULE et RIDE servent aussi au grand large (large.js) : changer une couleur ici la change partout.
const onde148=(()=>{
 const T=THREE,A=new T.Color(),B=new T.Color(),lisse=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
 const COMMUN=`
 uniform float t,jour,dore;uniform vec3 soleil,zenith,horizon;uniform vec2 brume;
 float hz(vec2 q){return fract(sin(dot(mod(q,512.),vec2(54.27,127.51)))*4375.13);}
 float br(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}
 vec3 ciel(vec3 d){
  float y=max(d.y,0.);vec3 c=mix(horizon,zenith,pow(clamp(y*1.25,0.,1.),.55));
  float s=max(dot(d,soleil),0.);
  c+=vec3(1.,.48,.16)*pow(s,5.)*dore*.55*(1.-y)+vec3(1.,.9,.7)*pow(s,60.)*.3;
  vec2 q=d.xz/(y+.16)*1.15+vec2(t*.012,t*.004);
  float n=br(q)*.55+br(q*2.1+3.)*.3+br(q*4.3)*.15,k=smoothstep(.5,.78,n)*smoothstep(.02,.22,y);
  c=mix(c,mix(vec3(.34,.40,.58),mix(vec3(1.),vec3(1.,.80,.66),dore),jour),k*mix(.4,.85,jour));
  return c;
 }`
 const HOULE=`
 float ampli(float d){return .03+.36*smoothstep(1.,10.,d);}
 float houle(vec2 p){return .5*sin(.21*p.x+.13*p.y+.9*t)+.3*sin(-.17*p.x+.33*p.y+1.2*t)+.2*sin(.52*p.x+.41*p.y+1.7*t);}
 vec2 pente(vec2 p){float a=cos(.21*p.x+.13*p.y+.9*t),b=cos(-.17*p.x+.33*p.y+1.2*t),c=cos(.52*p.x+.41*p.y+1.7*t);return vec2(.105*a-.051*b+.104*c,.065*a+.099*b+.082*c);}`
 const RIDE=`
 float ride(vec2 p){return br(p*1.1+vec2(.3,.42)*t)*.5+br(mat2(.8,-.6,.6,.8)*p*2.4-vec2(.5,.3)*t)*.32+br(mat2(.6,.8,-.8,.6)*p*5.3+vec2(.7,-.6)*t)*.18;}`
 const lumieres=()=>({jour:{value:1},dore:{value:0},soleil:{value:new T.Vector3(0,1,0)},zenith:{value:new T.Vector3()},horizon:{value:new T.Vector3()},brume:{value:new T.Vector2(70,230)}})
 const vers=(v,a,b,c,j,g)=>{A.set(b).lerp(B.set(a),j).lerp(B.set(c),g).convertLinearToSRGB();v.set(A.r,A.g,A.b)}
 // Couleurs du ciel et place du soleil selon l'heure (0 à 1440).
 function heure(U,h){
  let j=lisse(300,420,h)*(1-lisse(1140,1260,h)),g=Math.max(0,1-Math.abs(h-385)/85,1-Math.abs(h-1150)/95);g=Math.min(1,g*1.25)*(.35+.65*j)
  U.jour.value=j;U.dore.value=g;vers(U.zenith.value,'#3f9fe4','#0e1c44','#6d86c4',j,g*.8);vers(U.horizon.value,'#cdf0f3','#2b4370','#ffc79a',j,g*.85)
  let jour=h>330&&h<1215,a=jour?(h-330)/885*Math.PI:((h+1440-1215)%1440)/555*Math.PI;U.soleil.value.set(Math.cos(a)*.9,Math.max(.1,Math.sin(a)*(jour?.8:.6)),-.5).normalize()
  return [j,g]
 }
 const U={...lumieres(),meteo:{value:1}}
 // L'eau de la vallée. big50 : lac et mer ; mer110 : la mer ; flow34 : la rivière ; aucun : l'étang.
 const vertex=`
 uniform mat4 mirrorVP;varying vec4 ref;varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;ref=mirrorVP*vec4(wp,1.);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`
 const fragment=`
 varying vec4 ref;varying vec3 wp;
 uniform sampler2D surface;uniform vec4 boat50,ducks34[3];uniform float big50,mer110,reflectionOn,rain34,flow34,fx34,meteo;${COMMUN}${HOULE}${RIDE}
 void main(){
  vec2 p=wp.xz,co=p-vec2(.02,.84)*flow34*t;
  // d : distance à la rive. Les petites eaux descendent plus vite, pour atteindre le même bleu profond.
  float d,am,petit=1.-big50;
  if(mer110>.5){d=p.x-44.75+.2*sin(p.y*.8+1.)+.32*sin(t*.55+p.y*.24);am=ampli(d);}
  else if(big50>.5){d=(7.94-length(p-vec2(26.,32.)))*1.6;am=.12;}
  else if(flow34>.5){d=1.16-abs(p.x-(12.12+.166*p.y+.53*sin(p.y*.64)));d*=6.;am=.03;}
  else{d=(1.-length((p-16.)/vec2(4.675,4.24)))*4.4*4.;am=.05;}
  if(big50>.5&&d<-.05)discard;
  vec3 v=cameraPosition-wp;float l=length(v);v/=l;
  float w=length(fwidth(p)),fin=1.-smoothstep(.06,1.1,w),h=ride(co),e=.09;
  vec2 g=vec2(ride(co+vec2(e,0.))-h,ride(co+vec2(0.,e))-h)/e;
  float calme=smoothstep(-.5,6.,d),plus=0.,ombreC=0.;
  vec2 s=pente(p)*am*1.5+g*mix(.10,.21,calme)*fin;
  if(rain34>.0){
   vec2 cell=p*2.35,id=floor(cell);float seed=hz(id),age=fract(t*1.29+seed*7.),r=distance(fract(cell),vec2(.32+.36*seed,.32+.36*hz(id+3.1)));
   float ring=(1.-smoothstep(.0,.038,abs(r-age*.32)))*(1.-age)*fin;s+=ring*.3;plus+=ring*.26;
  }
  if(flow34<.5&&mer110<.5)for(int i=0;i<3;i++){
   vec2 delta=p-ducks34[i].xy;float size=max(.1,ducks34[i].z);vec2 axis=vec2(sin(ducks34[i].w),cos(ducks34[i].w));
   float r=length(delta+axis*.22*size)/size,sil=smoothstep(.76,.98,fract(r*1.9-t*.94+.027*h))*(1.-smoothstep(.47,1.4,r));
   s+=sil*.2;plus+=sil*.3*fx34;ombreC+=1.-smoothstep(.12,.67,length(delta)/size);
  }
  vec3 n=normalize(vec3(-s.x,1.,-s.y));
  float nv=max(dot(n,v),.02),f=.03+.97*pow(1.-nv,5.);f=min(f,.72);
  float df=mer110>.5?d*1.7:d,m=df+.55*(br(p*.55+t*.1)-.5);
  vec3 c=mix(vec3(.56,.94,.82),vec3(.09,.72,.74),smoothstep(0.,3.8,m));
  c=mix(c,vec3(.035,.43,.62),smoothstep(2.5,10.,m));
  c+=vec3(.02,.10,.09)*(houle(p)*.5+.5)*calme+vec3(.05,.08,.07)*(h-.45);
  vec3 ombre=mix(vec3(.17,.25,.42),vec3(1.),jour);ombre=mix(ombre,ombre*vec3(1.08,.86,.80),dore);c*=ombre;
  // Le fond, vu à travers l'eau : sable clair au bord, bleu profond au large.
  float prof=mix(.2,3.4,smoothstep(.6,11.,df)),k=smoothstep(.4,3.2,prof);
  vec2 b=p-v.xz/max(v.y,.35)*prof*mix(.75,.3,petit)-s*prof*.5;float bn=br(b*.9)*.6+br(b*2.7)*.4;
  vec3 sol=mix(vec3(.93,.84,.62),vec3(.30,.66,.62),smoothstep(0.,.35,k+.25*(bn-.5)));sol=mix(sol,vec3(.03,.27,.42),smoothstep(.2,1.,k));
  float u1=br(b*1.5+t*.35),u2=br(b*1.5-t*.31+7.);
  sol=sol*(.88+.24*bn)+vec3(.9,1.,.8)*pow(1.-abs(u1-u2),14.)*.26*(1.-k)*jour*fx34;sol*=mix(vec3(.2,.28,.45),vec3(1.),jour);
  // Les carpes de l'étang.
  if(flow34+big50<.5&&fx34>.5)for(int i=0;i<6;i++){
   float j=float(i),th=t*(.34+.017*j)+1.08*j;vec2 aim=vec2(cos(th),sin(th)),dv=p-vec2(16.)-vec2(2.7+.66*sin(j*3.),2.29)*aim+s*.05;
   float a=dot(dv,vec2(-aim.y,aim.x)),o=dot(dv,aim)+.055*sin(14.*a+7.*t+j),q=1.-smoothstep(.85,1.,length(vec2(a*2.7,o*6.4)));
   q=max(q,(1.-smoothstep(.08,.14,abs(o)))*step(-.52,a)*step(a,-.28));
   c=mix(c,mix(vec3(.05,.33,.44),vec3(.96,.62,.30),step(3.,j))*ombre,.72*q);
  }
  // Le ciel et le décor, en reflet.
  vec3 r=reflect(-v,n);r.y=abs(r.y)+.02;r=normalize(r);vec3 re=ciel(r);
  if(reflectionOn>.5){
   vec2 q=ref.xy/max(.001,ref.w)*.5+.5+vec2(-s.x,s.y)*vec2(.16,.30)*min(1.,9./l+.25);float bord=smoothstep(.0,.05,min(min(q.x,q.y),min(1.-q.x,1.-q.y)));
   vec4 o=texture2D(surface,clamp(q,.002,.998));o.a*=bord;re=mix(re,o.rgb,o.a);f=max(f,o.a*mix(.34,.62,1.-nv)*(1.-smoothstep(60.,150.,l)));
  }
  float a=clamp(.30+.075*max(df,0.)+f*.8,.30,.86);
  c=mix(sol,mix(c,re,f),a);
  float eclat=pow(max(dot(r,soleil),0.),420.)*2.2+pow(max(dot(r,soleil),0.),46.)*.16;
  eclat+=smoothstep(.80,.92,br(p*5.6+t*.8)*br(p*4.3-t*.62)*1.4)*(.10+.75*pow(max(dot(r,soleil),0.),7.))*(1.-.72*smoothstep(.55,.8,v.y))*fin*jour*smoothstep(5.,17.,l);
  // L'écume : deux ourlets qui respirent sur la rive, et des moutons au large.
  float q=br(p*2.6+t*.25),band=.46+.19*sin(t*1.25+p.x*.42+p.y*.36)+.22*(q-.5);
  float foam=(1.-smoothstep(.02,.17,abs(d-band)))*(.62+.5*q)+(1.-smoothstep(-.1,.42,d-band+.28))*.34;
  foam+=.42*(1.-smoothstep(.02,.12,abs(d-1.12-.34*sin(t*.9+p.x*.2)-.5*(q-.5))))*smoothstep(.3,.62,q);
  foam*=mix(1.,.45,petit);
  if(mer110>.5)foam+=smoothstep(.60,.96,houle(p)+.42*(br(p*1.7-t*.2)-.5))*smoothstep(.42,.72,br(p*vec2(3.4,2.2)+t*.4))*calme*.55*fin;
  if(boat50.w>.1){
   vec2 z=p-boat50.xy,av=vec2(sin(boat50.z),cos(boat50.z));float aft=-dot(z,av),cote=abs(dot(z,vec2(av.y,-av.x)));
   foam+=(1.-smoothstep(0.,.22,abs(cote-.63-.39*aft+.5*(q-.5))))*smoothstep(-.35,.71,aft)*(1.-smoothstep(.7,3.3,aft))*min(1.,boat50.w*.32)*smoothstep(.2,.75,q)*.7;
  }
  foam=clamp(foam+plus,0.,1.);
  c=mix(c,vec3(.97,1.,.96)*mix(ombre,vec3(1.),.25),foam);c+=mix(vec3(.75,.85,1.)*.55,mix(vec3(1.,.98,.9),vec3(1.,.72,.42),dore),jour)*eclat;
  c*=meteo*(1.-.4*min(1.,ombreC));
  // Ces couleurs sont celles de l'écran ; la vallée, elle, calcule en lumière linéaire.
  float opaque=big50>.5?smoothstep(-.05,.3,d):1.;if(mer110>.5)opaque*=1.-smoothstep(105.,160.,p.x);
  gl_FragColor=vec4(pow(max(c,0.),vec3(2.2)),opaque);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
 return {COMMUN,HOULE,RIDE,lumieres,heure,U,vertex,fragment}
})()
