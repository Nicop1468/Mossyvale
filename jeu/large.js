// Le grand large : l’eau et ses reflets, le ciel, le voilier, les îles lointaines, la vie marine et le carnet de voyage.
// Appelé par ocean78 (dans monde.js), qui garde le port, les déplacements à terre et les rencontres.
const large143=(()=>{
 const T=THREE,PI=Math.PI,EX=270,EZ=230,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
 // Nom, x, z, rayon. Les cinq premières îles, autour du port, restent dans monde.js.
 const iles=[
  [62,-34,9,'Île aux Mille Fleurs'],[30,-150,9.5,'Banquise bleue'],[150,-95,12,'Île du Volcan'],[-70,38,8,'Baie des Tortues'],
  [-150,-60,10,'Cité engloutie'],[-85,-125,9,'Île aux Champignons'],[75,85,9,'Crique des Pirates'],[170,40,11,'Île du Grand Arbre'],
  [-180,90,9,'Île aux Cristaux'],[-40,150,10,'Île du Moulin'],[95,175,8,'Rocher aux Oiseaux'],[215,-180,9,'Bout du Monde']
 ]
 const betes=[
  ['dauphin','Dauphins','Ils rejoignent les bateaux qui filent.'],['baleine','Baleine à bosse','Un souffle blanc, loin des côtes.'],['volant','Poissons volants','Ils jaillissent devant l’étrave.'],
  ['tortue','Tortue marine','Elle nage lentement, juste sous la surface.'],['raie','Raie manta','Une grande ombre ailée sous la coque.'],['meduse','Méduses','Elles brillent dès que la nuit tombe.'],
  ['goeland','Goélands','Ils suivent le bateau en criant.'],['phoque','Phoques','Ils se reposent sur la glace, au nord.'],['manchot','Manchots','Une petite colonie vit sur la banquise.'],['narval','Narvals','Leur corne perce l’eau près de la banquise.']
 ]
 const carnet=()=>{let c=S.large143;if(!c||typeof c!=='object')c=S.large143={};c.i??=[];c.a??=[];return c}
 const connue=i=>i<5||carnet().i.includes(i-5)
 const brillants=[]
 let api,dire=()=>{},iles78=null,rocs=[]

 // ---------- Rivages : une image des distances à la côte sert à l’écume, aux fonds et à la hauteur des vagues.
 function rivage(x,z){let d=12;iles78.forEach(([u,v,r],i)=>{let l=Math.hypot(x-u,z-v);if(l<r+16)d=Math.min(d,l-rive82(r,Math.atan2(z-v,x-u),i))});return d}
 function imageRivage(){
  const p=2.5,w=Math.round(EX*2*p),h=Math.round(EZ*2*p),brut=new Float32Array(w*h).fill(12),d=new Uint16Array(w*h)
  iles78.forEach(([u,v,r],i)=>{
   let m=r+16,a=Math.max(0,Math.floor((u-m+EX)*p)),b=Math.min(w-1,Math.ceil((u+m+EX)*p)),c=Math.max(0,Math.floor((v-m+EZ)*p)),e=Math.min(h-1,Math.ceil((v+m+EZ)*p))
   for(let j=c;j<=e;j++)for(let k=a;k<=b;k++){let X=(k+.5)/p-EX-u,Z=(j+.5)/p-EZ-v,l=Math.hypot(X,Z)-rive82(r,Math.atan2(Z,X),i),n=j*w+k;if(l<brut[n])brut[n]=l}
  })
  for(let i=0;i<d.length;i++)d[i]=T.DataUtils.toHalfFloat(Math.max(-12,brut[i]))
  let t=new T.DataTexture(d,w,h,T.RedFormat,T.HalfFloatType);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t
 }
 // La même houle dans le jeu et sur la carte graphique : le bateau flotte sur les vagues que l’on voit.
 const lisse=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)}
 const ampli=d=>.03+.36*lisse(1,10,d)
 function houle(x,z){if(opts.fx===false)return .045;let t=tick;return .045+ampli(rivage(x,z))*(.5*Math.sin(.21*x+.13*z+.9*t)+.3*Math.sin(-.17*x+.33*z+1.2*t)+.2*Math.sin(.52*x+.41*z+1.7*t))}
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
 const U={t:{value:0},jour:{value:1},dore:{value:0},soleil:{value:V(0,1,0)},zenith:{value:V()},horizon:{value:V()},brume:{value:new T.Vector2(70,230)},riv:{value:null},centre:{value:new T.Vector2()},mir:{value:null},mirM:{value:new T.Matrix4()},mirOn:{value:0}}
 // L’écume : deux ourlets qui respirent sur le sable, et des moutons sur les crêtes du large.
 const surface=()=>new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:`
 uniform sampler2D riv;uniform vec2 centre;uniform mat4 mirM;varying vec3 wp;varying vec4 mq;varying float am;
 uniform float t;${HOULE}
 void main(){vec2 p=position.xz+centre;float d=texture2D(riv,p/vec2(${EX*2}.,${EZ*2}.)+.5).r;am=ampli(d);wp=vec3(p.x,.045+am*houle(p),p.y);mq=mirM*vec4(p.x,.045,p.y,1.);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
 uniform sampler2D riv,mir;uniform float mirOn;varying vec3 wp;varying vec4 mq;varying float am;${COMMUN}${HOULE}
 float ride(vec2 p){return br(p*1.1+vec2(.3,.42)*t)*.5+br(mat2(.8,-.6,.6,.8)*p*2.4-vec2(.5,.3)*t)*.32+br(mat2(.6,.8,-.8,.6)*p*5.3+vec2(.7,-.6)*t)*.18;}
 void main(){
  vec2 p=wp.xz;float d=texture2D(riv,p/vec2(${EX*2}.,${EZ*2}.)+.5).r;if(d<-1.2)discard;
  vec3 v=cameraPosition-wp;float l=length(v);v/=l;
  float w=length(fwidth(p)),fin=1.-smoothstep(.06,1.1,w),h=ride(p),e=.09;
  vec2 g=vec2(ride(p+vec2(e,0.))-h,ride(p+vec2(0.,e))-h)/e;
  float calme=smoothstep(-.5,6.,d);
  vec2 s=pente(p)*am*1.5+g*mix(.10,.21,calme)*fin;
  vec3 n=normalize(vec3(-s.x,1.,-s.y));
  float nv=max(dot(n,v),.02),f=.03+.97*pow(1.-nv,5.);f=min(f,.72);
  float m=d+.55*(br(p*.55+t*.1)-.5);
  vec3 c=mix(vec3(.56,.94,.82),vec3(.09,.72,.74),smoothstep(0.,3.8,m));
  c=mix(c,vec3(.035,.43,.62),smoothstep(2.5,10.,m));
  c+=vec3(.02,.10,.09)*(houle(p)*.5+.5)*calme+vec3(.05,.08,.07)*(h-.45);
  vec3 ombre=mix(vec3(.17,.25,.42),vec3(1.),jour);ombre=mix(ombre,ombre*vec3(1.08,.86,.80),dore);c*=ombre;
  vec3 r=reflect(-v,n);r.y=abs(r.y)+.02;r=normalize(r);vec3 re=ciel(r);
  if(mirOn>.5){vec2 q=mq.xy/mq.w+vec2(-s.x,s.y)*vec2(.16,.30)*min(1.,9./l+.25);vec4 o=texture2D(mir,clamp(q,.002,.998));re=mix(re,o.rgb,o.a);f=max(f,o.a*mix(.34,.62,1.-nv)*(1.-smoothstep(60.,150.,l)));}
  c=mix(c,re,f);
  float eclat=pow(max(dot(r,soleil),0.),420.)*2.2+pow(max(dot(r,soleil),0.),46.)*.16;
  eclat+=smoothstep(.80,.92,br(p*5.6+t*.8)*br(p*4.3-t*.62)*1.4)*(.10+.75*pow(max(dot(r,soleil),0.),7.))*(1.-.72*smoothstep(.55,.8,v.y))*fin*jour*smoothstep(5.,17.,l);
  float q=br(p*2.6+t*.25),band=.46+.19*sin(t*1.25+p.x*.42+p.y*.36)+.22*(q-.5);
  float foam=(1.-smoothstep(.02,.17,abs(d-band)))*(.62+.5*q)+(1.-smoothstep(-.1,.42,d-band+.28))*.34;
  foam+=.42*(1.-smoothstep(.02,.12,abs(d-1.12-.34*sin(t*.9+p.x*.2)-.5*(q-.5))))*smoothstep(.3,.62,q);
  foam+=smoothstep(.60,.96,houle(p)+.42*(br(p*1.7-t*.2)-.5))*smoothstep(.42,.72,br(p*vec2(3.4,2.2)+t*.4))*calme*.55*fin;
  foam=clamp(foam,0.,1.);
  c=mix(c,vec3(.97,1.,.96)*mix(ombre,vec3(1.),.25),foam);c+=mix(vec3(.75,.85,1.)*.55,mix(vec3(1.,.98,.9),vec3(1.,.72,.42),dore),jour)*eclat;
  float a=clamp(.30+.075*max(d,0.)+f*.8+foam+eclat,.30,.86);
  float b=smoothstep(brume.x,brume.y,l);gl_FragColor=vec4(mix(c,horizon,b),mix(a,1.,b));
 }`})
 // Le fond : sable clair et filets de lumière près des plages, puis le bleu profond.
 const fond=()=>new T.ShaderMaterial({uniforms:U,vertexShader:`
 uniform sampler2D riv;uniform vec2 centre;varying vec3 wp;
 void main(){vec2 p=position.xz+centre;float d=texture2D(riv,p/vec2(${EX*2}.,${EZ*2}.)+.5).r;wp=vec3(p.x,-mix(.36,3.4,smoothstep(.6,11.,d)),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
 varying vec3 wp;${COMMUN}
 void main(){
  vec2 p=wp.xz;float k=smoothstep(.4,3.2,-wp.y),n=br(p*.9)*.6+br(p*2.7)*.4,l=distance(cameraPosition,wp);
  vec3 c=mix(vec3(.93,.84,.62),vec3(.30,.66,.62),smoothstep(0.,.35,k+.25*(n-.5)));c=mix(c,vec3(.03,.27,.42),smoothstep(.2,1.,k));
  c*=.88+.24*n;float a=br(p*1.5+t*.35),b=br(p*1.5-t*.31+7.);c+=vec3(.9,1.,.8)*pow(1.-abs(a-b),14.)*.26*(1.-k)*jour;
  c*=mix(vec3(.2,.28,.45),vec3(1.),jour);gl_FragColor=vec4(mix(c,horizon,smoothstep(brume.x,brume.y,l)),1.);
 }`})
 const voute=()=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,uniforms:U,vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`
 varying vec3 dir;${COMMUN}
 void main(){
  vec3 d=normalize(dir),c=ciel(d);float s=dot(d,soleil);
  c=mix(c,mix(vec3(.93,.96,1.),mix(vec3(1.,.97,.84),vec3(1.,.82,.52),dore),jour),smoothstep(.9982,.9988,s));
  vec2 q=vec2(atan(d.x,d.z)*38.,d.y*44.),i=floor(q),f=fract(q)-.5;float h=hz(i);
  c+=vec3(.9,.95,1.)*step(.93,h)*smoothstep(.13,.02,length(f-.5*(vec2(hz(i+9.),hz(i+17.))-.5)))*(.6+.4*sin(t*2.+h*90.))*(1.-jour)*smoothstep(.04,.25,d.y);
  gl_FragColor=vec4(c,1.);
 }`})
 function disque(){
  let p=[],ix=[],seg=96,ray=[0];for(let r=.6;r<560;r+=Math.max(.6,r*.045))ray.push(r)
  ray.forEach((r,k)=>{for(let j=0;j<seg;j++){let a=j/seg*PI*2+k*.03;p.push(r*Math.cos(a),0,r*Math.sin(a));if(k){let A=k*seg+j,B=k*seg+(j+1)%seg;ix.push(A-seg,B-seg,A,A,B-seg,B)}}})
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);return g
 }

 // ---------- Formes lisses, réunies en un seul bloc coloré.
 // Un peu de lumière renvoyée par la mer : les ventres et les voiles restent clairs à l'ombre.
 const doux=(m,k,cle)=>{m.onBeforeCompile=s=>{s.uniforms.jour=U.jour;s.fragmentShader='uniform float jour;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vColor.rgb*vec3(.86,.97,1.08)*'+k+'*(.25+.75*jour);')};m.customProgramCacheKey=()=>cle;return m}
 const nacre=doux(new T.MeshStandardMaterial({vertexColors:true,roughness:.36}),'.24','nacre143'),peint=doux(new T.MeshStandardMaterial({vertexColors:true,roughness:.5,side:T.DoubleSide}),'.1','peint143'),toile=doux(new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide}),'.3','toile143')
 // Chaque modèle n'est sculpté qu'une fois : les suivants reprennent les mêmes formes.
 const moules={};let moule=null,rang=0,rejoue=false
 const neuf=()=>!rejoue,memo=(nom,f,cle=()=>'')=>(p,...a)=>{let k=nom+cle(...a),avant=[moule,rang,rejoue];rejoue=!!moules[k];moule=moules[k]??=[];rang=0;try{return f(p,...a)}finally{[moule,rang,rejoue]=avant}}
 function bloc(){
  let P=[],N=[],C_=[],I=[],b=0,M=new T.Matrix4(),nm=new T.Matrix3(),v=V(),c=new T.Color()
  let o={
   add(g,couleur,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
    if(rejoue||!g)return o
    M.compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(sx,sy,sz));nm.getNormalMatrix(M);let a=g.attributes
    for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i);if(couleur===null)c.fromBufferAttribute(a.color,i);else c.set(typeof couleur==='function'?couleur(v,i):couleur);v.applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);C_.push(c.r,c.g,c.b)}
    let n=g.index?g.index.count:a.position.count;let ordre=sx*sy*sz<0?[0,2,1]:[0,1,2];for(let i=0;i<n;i+=3)for(let k of ordre)I.push(b+(g.index?g.index.getX(i+k):i+k));b+=a.position.count;return o
   },
   geo(){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C_,3));g.setIndex(I);return g},
   mesh(p,m=nacre){let f=rejoue?moule[rang]:o.geo();if(moule&&!rejoue)moule.push(f);rang++;let q=new T.Mesh(f,m);p.add(q);return q}
  };return o
 }
 const boule=new T.SphereGeometry(1,18,14)
 // Un corps sculpté le long de z, à partir de quelques coupes : [z, demi-largeur, dessus, dessous, hauteur du centre].
 // La couleur est peinte point par point : peindre(z, c, x, y) où c va de -1 (ventre) à 1 (dos).
 const mel=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),clamp(k,0,1)),cour=(s,u)=>{let n=s.length-1,f=clamp(u,0,1)*n,i=Math.min(n-1,Math.floor(f)),t=f-i,p=k=>s[clamp(k,0,n)];return s[0].map((_,j)=>{let a=p(i-1)[j],b=p(i)[j],c=p(i+1)[j],d=p(i+2)[j];return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))})}
 function corps(sec,peindre,{n=30,m=52,relief}={}){
  if(rejoue)return null
  let p=[],k=[],ix=[];sec=sec.map(q=>q.length>4?q:[...q,0])
  for(let i=0;i<=m;i++){let [z,w,h,b,y]=cour(sec,i/m);w=Math.max(.002,w);h=Math.max(.002,h);b=Math.max(.002,b);for(let j=0;j<=n;j++){let a=j/n*PI*2,c=Math.cos(a),e=relief?relief(z,c,a):1,X=Math.sin(a)*w*e,Y=y+c*(c>0?h:b)*e;p.push(X,Y,z);let q=new T.Color(peindre(z,c,X,Y));k.push(q.r,q.g,q.b);if(i&&j){let A=i*(n+1)+j;ix.push(A-n-2,A-1,A-n-1,A-n-1,A-1,A)}}}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.setIndex(ix);g.computeVertexNormals()
  // Les deux bords de la couture partagent la même normale : aucune ligne visible.
  let N=g.attributes.normal;for(let i=0;i<=m;i++){let A=i*(n+1),B=A+n,v=V(N.getX(A)+N.getX(B),N.getY(A)+N.getY(B),N.getZ(A)+N.getZ(B)).normalize();N.setXYZ(A,v.x,v.y,v.z);N.setXYZ(B,v.x,v.y,v.z)}return g
 }
 // Une nageoire ou une aile, épaisse à la base et fine aux bords : bord avant et bord arrière en fonction de l'envergure s.
 function pale(L_,av,ar,peindre,{e=.1,h=()=>0,n=18,m=10,pointe=.12,rond=true}={}){
  if(rejoue)return null
  let p=[],k=[],ix=[],N=(n+1)*(m+1);for(let f of [1,-1])for(let i=0;i<=n;i++){let s=1-Math.pow(1-i/n,1.5),a=av(s),b=ar(s);{let o=rond&&s>.72?Math.sqrt(Math.max(0,1-((s-.72)/.28)**2)):1,m_=a+(b-a)*.55;a=m_+(a-m_)*o;b=m_+(b-m_)*o}for(let j=0;j<=m;j++){let c=j/m,w=e*(pointe+(1-pointe)*(1-s)**1.2)*2.6*Math.sqrt(c)*(1-c);p.push(L_*s,h(s)+f*w*(s>=1?.1:1),a+(b-a)*c);let q=new T.Color(peindre(s,c,f));k.push(q.r,q.g,q.b);if(i&&j){let A=(f>0?0:N)+i*(m+1)+j,B=A-m-1;f>0?ix.push(B-1,A-1,B,B,A-1,A):ix.push(B-1,B,A-1,B,A,A-1)}}}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.setIndex(ix);g.computeVertexNormals();return g
 }
 const fil=(pts,r,n=26)=>rejoue?null:new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>V(...q))),n,r,6),sph=new T.SphereGeometry(1,52,36)
 // Les corps ondulent vraiment : la queue se courbe depuis les hanches, les grandes ailes battent en vague.
 function souple(m){let u={value:new T.Vector4()};m=m.clone();let base=nacre.onBeforeCompile;m.onBeforeCompile=s=>{base(s);s.uniforms.flex=u;s.vertexShader='uniform vec4 flex;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat fx=max(0.,flex.y-transformed.z);transformed.y+=flex.x*fx*fx;float fa=abs(transformed.x);transformed.y+=flex.z*pow(fa,1.7)*sin(flex.w-fa*.95);')};m.customProgramCacheKey=()=>'souple143';m.userData.flex=u.value;return m}
 function animer(g,b,hanche=0,force=1){let m=b.mesh(g,souple(nacre)),f=m.material.userData.flex;f.y=hanche;g.userData.flex=f;g.userData.queue={rotation:{set x(v){f.x=v*force}}};return g}
 function oeil(b,x,y,z,r,peau){for(let s of [-1,1]){if(peau)b.add(boule,peau,s*(x-r*.42),y,z,r*.85,r*1.4,r*1.55);b.add(boule,'#141b26',s*x,y,z,r*.62,r,r).add(boule,'#ffffff',s*(x+r*.42),y+r*.44,z+r*.4,r*.24,r*.29,r*.29).add(boule,'#9fc4dc',s*(x+r*.47),y-r*.42,z-r*.2,r*.16,r*.2,r*.2)}return b}
 // Nageoire de queue des cétacés, avec son encoche au milieu.
 const caudale=(L_,c1,c2,d=0)=>pale(L_,s=>.42*L_-.98*L_*Math.pow(s,1.35),s=>-.1*L_-.46*L_*s-.2*L_*Math.sin(PI*s)+d*Math.sin(s*34)*(1-s),(s,c,f)=>f>0?mel(c1,c2,s*.35+c*.2):mel(c2,c1,c*1.3-.55),{e:.09*L_,h:s=>.05*L_*s*s})
 const faux=(L_,c1,c2)=>pale(L_,s=>.55*L_-1.15*L_*Math.pow(s,1.15),s=>-.5*L_-.1*L_*s+.3*L_*Math.sin(PI*s),(s,c)=>mel(c1,c2,s*.6),{e:.11*L_})
 const dauphin=memo('dauphin',p=>{
  let g=group(p),b=bloc(),dos='#4478a0',flanc='#8fc0da',ventre='#ffffff'
  b.add(corps([[-1.36,.03,.05,.05,.04],[-1.12,.06,.12,.11,.03],[-.78,.14,.21,.19,.02],[-.32,.27,.34,.3],[.14,.36,.41,.36],[.54,.35,.385,.35],[.84,.275,.31,.28,-.01],[1.01,.185,.2,.19,-.06],[1.1,.115,.11,.105,-.105],[1.27,.092,.07,.075,-.125],[1.43,.068,.045,.052,-.13],[1.5,.004,.004,.004,-.13]],(z,c)=>{let l=.30+.16*Math.sin(z*2.5+.6),k=mel(flanc,dos,(c-l+.2)*3);if(z>1.04)k=mel(flanc,dos,(c-.1)*3);return mel(k,ventre,(-.16-.12*Math.cos(z*1.7)-c)*4)}),null)
  b.add(faux(.46,dos,'#2f5470'),null,0,.375,-.1,1,1,1,0,0,PI/2).add(caudale(.72,dos,'#5c89a5'),null,0,.04,-1.42);b.add(caudale(.72,dos,'#5c89a5'),null,0,.04,-1.42,-1,1,1)
  let na=pale(.62,s=>.17-.36*s**1.4,s=>-.13-.2*s-.05*Math.sin(PI*s),(s,c,f)=>mel('#4b7896','#33586f',s+c*.2),{e:.07});for(let s of [-1,1]){b.add(na,null,s*.27,-.17,.52,s,1,1,0,s*.3,-s*.62);b.add(fil([[s*.005,-.142,1.5],[s*.068,-.135,1.4],[s*.098,-.135,1.24],[s*.135,-.125,1.09],[s*.222,-.075,.95],[s*.262,-.03,.88]],.0085),'#25465d')}
  oeil(b,.262,.05,.79,.058,'#5c8fb0').add(boule,'#23425a',0,.352,.66,.035,.012,.05);return animer(g,b,-.1,.42)
 })
 const narval=memo('narval',p=>{
  let g=group(p),b=bloc(),tache=(z,x,y)=>Math.sin(z*17+x*9)*Math.sin(x*21-y*8+z*5)*Math.sin(y*19+z*11)
  b.add(corps([[-1.5,.04,.06,.06,.05],[-1.2,.09,.14,.13,.04],[-.75,.23,.27,.25,.02],[-.15,.39,.42,.4],[.4,.44,.44,.44],[.85,.38,.41,.39],[1.14,.27,.31,.28,-.01],[1.3,.14,.16,.15,-.03],[1.36,.004,.004,.004,-.04]],(z,c,x,y)=>{let k=mel('#a9bccb','#5f7a92',c*.9+.1);if(c>-.45&&tache(z,x,y)>.17)k=mel(k,'#3d566d',.75);return mel(k,'#fbfaf2',(-.12-c)*2.6)},{n:44,m:76}),null)
  b.add(caudale(.78,'#5f7a92','#8fa6b8'),null,0,.05,-1.55).add(caudale(.78,'#5f7a92','#8fa6b8'),null,0,.05,-1.55,-1,1,1);let na=pale(.5,s=>.2-.28*s,s=>-.16-.1*s-.08*Math.sin(PI*s),()=>'#6b869c',{e:.08});for(let s of [-1,1]){b.add(na,null,s*.33,-.2,.62,s,1,1,0,s*.35,-s*.5);b.add(fil([[s*.06,-.11,1.33],[s*.17,-.1,1.24],[s*.27,-.04,1.09]],.011),'#48637a')}
  let co=[];for(let i=0;i<=90;i++){let u=i/90,a=u*44,r=.05*(1-u)+.006;co.push([Math.cos(a)*r,.02+Math.sin(a)*r,1.27+1.75*u])}b.add(cone,'#fff4d8',0,.02,2.14,.105,1.76,.105,PI/2,0,0).add(fil(co,.013,240),'#e2c893').add(boule,'#5f7a92',0,.02,1.29,.085,.085,.07)
  oeil(b,.325,.05,1.0,.05,'#6f8aa0');return animer(g,b,-.2,.4)
 })
 const baleine=memo('baleine',p=>{
  let g=group(p),b=bloc(),dos='#2f4f6e',flanc='#537a99',ventre='#eef3ea'
  b.add(corps([[-6.3,.1,.16,.15,.28],[-5.2,.24,.4,.38,.22],[-3.8,.66,.85,.78,.1],[-2,1.4,1.42,1.36],[-.1,1.88,1.74,1.78],[1.7,1.95,1.6,1.92,-.02],[3.3,1.68,1.22,1.6,-.06],[4.5,1.2,.84,1.06,-.12],[5.35,.66,.48,.56,-.16],[5.75,.02,.02,.02,-.16]],(z,c,x,y)=>{let k=mel(flanc,dos,c*1.5+.35),l=-.12-.5*lisse(0,-4.5,z);k=mel(k,ventre,(l-c)*4.5+.12*Math.sin(z*3.1+x*2));if(z>-.7&&c<-.16&&c>-.99){let a=Math.atan2(x,-c)*17;k=mel(k,'#7f9aa8',Math.pow(Math.abs(Math.sin(a)),7)*.75)}return k},{n:96,m:80,relief:(z,c,a)=>1-(z>-.7&&c<-.16?.022*Math.pow(Math.abs(Math.cos(a*17)),.6)*lisse(-.7,.3,z)*(1-lisse(4.6,5.6,z)):0)}),null)
  b.add(faux(.72,dos,'#284561'),null,0,1.42,-2.1,1,1,1.15,0,0,PI/2);let q=caudale(2.35,dos,flanc,.05);b.add(q,null,0,.3,-6.5).add(q,null,0,.3,-6.5,-1,1,1)
  let na=pale(3.7,s=>.62-.75*s**1.6+.07*Math.sin(s*30)*(1-s*.5),s=>-.42-.5*s-.16*Math.sin(PI*s),(s,c,f)=>f>0?mel(mel(dos,flanc,s),ventre,lisse(.62,1,s)*.7):mel(ventre,flanc,c*.4),{e:.3,n:44,h:s=>-.55*s*s})
  for(let s of [-1,1]){
   b.add(na,null,s*1.66,-.72,2.1,s,1,1,0,s*.42,-s*.22);b.add(fil([[s*.05,-.12,5.76],[s*.62,-.08,5.36],[s*1.2,-.06,4.5],[s*1.62,-.14,3.55],[s*1.79,-.5,2.92]],.035,40),'#1f3a53')
   for(let i=0;i<13;i++){let z=3.1+(i%7)*.36,h=.42+.3*Math.floor(i/7),[,w,u,,y]=cour([[3.1,1.72,1.28,1.6,-.05],[4,1.44,1.02,1.3,-.1],[4.7,1.1,.76,.95,-.13],[5.4,.62,.45,.5,-.16]],(z-3.1)/2.3);b.add(boule,'#6d93ae',s*w*Math.cos(h),y+u*Math.sin(h),z,.075,.06,.085)}
   for(let i=0;i<9;i++)b.add(boule,i%2?'#f3f0e2':'#d9dccf',s*(1.0+.09*Math.sin(i*5)),-1.18+.1*Math.cos(i*3),4.1-i*.09,.05,.05,.05)
   b.add(fil([[s*1.79,.06,3.42],[s*1.83,.15,3.2],[s*1.87,.04,2.98]],.03),'#28455f')
  }
  oeil(b,1.76,-.08,3.2,.135,'#45698a');for(let s of [-1,1])b.add(boule,'#1c3449',s*.11,1.375,2.55,.05,.03,.17);return animer(g,b,-1.2,.115)
 })
 const ecailles=(()=>{let l=[[0,.05],[0,.52],[0,-.42],[0,.86],[0,-.8]];for(let s of [-1,1])l.push([s*.46,.3],[s*.48,-.14],[s*.4,-.55],[s*.36,.68]);for(let k=0;k<14;k++){let a=(k+.5)/14*PI*2;l.push([Math.sin(a)*.95,Math.cos(a)*.98])}return l})()
 const tortue=memo('tortue',(p,t=1)=>{
  let g=group(p),b=bloc(),peau='#7fae72',motif=(x,z,f=11)=>Math.sin(x*f+z*3)*Math.sin(z*f*1.1-x*4)
  // Carapace : de vraies écailles, claires sur les bords et foncées au cœur.
  let car=neuf()?new T.SphereGeometry(1,92,58):boule.clone(),P=car.attributes.position,K=[];for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),d=[9,9];for(let [u,v] of ecailles){let e=Math.hypot(x-u,z-v);if(e<d[0])d=[e,d[0]];else if(e<d[1])d[1]=e}let w=d[1]-d[0],c=y<-.12?mel('#f0dca0','#d9bd78',.5+.5*motif(x,z,7)):mel('#e6cf7f',mel('#8c6a34','#3f6b3c',.35+.9*d[0]+.25*motif(x,z,16)),(w-.035)*14);K.push(c.r,c.g,c.b);let e=1-.03*(1-lisse(.02,.09,w))*(y>0?1:0),q=y<0?.42:1;P.setXYZ(i,x*e*(1-.1*Math.max(0,-z)),y*e*q,z*e*(1+.07*Math.max(0,z)))}
  car.setAttribute('color',new T.Float32BufferAttribute(K,3));car.computeVertexNormals();b.add(car,null,0,.05,0,.56,.34,.7);b.add(new T.TorusGeometry(1,.07,8,48),'#c9a95d',0,.035,.01,.555,.71,.6,PI/2,0,0)
  let tete=corps([[-.3,.09,.09,.09],[-.1,.115,.11,.1],[.08,.155,.15,.13,.03],[.24,.15,.145,.13,.035],[.35,.085,.08,.09,.01],[.4,.004,.004,.004,-.02]],(z,c,x,y)=>mel(motif(x+y,z,34)>.2&&z>-.05?'#4d7b4f':peau,'#f2e6b4',(-.25-c)*4+(z>.33?.6:0)));b.add(tete,null,0,.09,.88);oeil(b,.135,.15,1.09,.043,'#5c8b5b');for(let s of [-1,1])b.add(fil([[s*.01,.072,1.285],[s*.085,.07,1.2],[s*.14,.09,1.08]],.007),'#3f6243')
  let ar=pale(.42,s=>.1-.12*s,s=>-.13-.14*s-.06*Math.sin(PI*s),(s,c)=>motif(s,c,15)>.12?'#4d7b4f':peau,{e:.06});for(let s of [-1,1])b.add(ar,null,s*.27,.0,-.5,s,1,1,0,s*.95,0);b.add(cone,peau,0,0,-.77,.1,.22,.07,-PI/2,0,0).mesh(g);g.userData.pattes=[]
  let av=pale(.95,s=>.15+.12*Math.sin(PI*s*.8)-.42*s*s,s=>-.12-.36*s-.05*Math.sin(PI*s),(s,c,f)=>f<0?'#efe2ae':mel(motif(s*1.5,c,13)>.1?'#46734a':peau,'#e6dba0',c>.88?.7:0),{e:.075,n:26,h:s=>-.1*s*s})
  for(let s of [-1,1]){let q=group(g,s*.4,.03,.42);bloc().add(av,null,0,0,0,s,1,1,0,s*.15,0).mesh(q);g.userData.pattes.push([q,s])}g.scale.setScalar(t);return g
 })
 const raie=memo('raie',p=>{
  let g=group(p),b=bloc(),dos='#24405f',bas='#f1f5f0'
  let f=pale(2.05,s=>.92-.18*s-.62*Math.pow(s,1.9)-.12*Math.sin(PI*s),s=>-.72+.36*Math.sin(PI*Math.pow(s,.8)*.62)-.02*s,(s,c,f)=>f>0?mel(mel(dos,'#3f6890',c*.5+.1*Math.sin(s*20)),'#e8f0f2',1-lisse(.7,1.15,Math.hypot((s-.2)/.1,(c-.27-.3*(s-.2))/.1))):mel(mel(bas,'#55718c',lisse(.62,1,s)),'#9fb2be',s>.07&&s<.17&&Math.abs(Math.sin(c*30))<.24&&c>.22&&c<.55?1:0),{e:.21,n:46,m:32,pointe:.05})
  for(let s of [-1,1]){b.add(f,null,0,0,0,s,1,1);b.add(pale(.42,q=>.13-.03*q,q=>-.12+.06*q,(q,c,f)=>f>0?dos:bas,{e:.05,h:q=>-.09*q*q}),null,s*.24,-.01,.76,1,1,s,0,-PI/2+s*.14,0)}
  b.add(fil([[0,.02,-.6],[0,.03,-1.2],[0,-.01,-2],[0,.05,-2.9]],.022,30),dos).add(faux(.17,dos,dos),null,0,.05,-.72,1,1,1,0,0,PI/2);oeil(b,.32,.03,.76,.045,dos);b.mesh(g,souple(nacre));let m=g.children[0];m.material.userData.flex.y=-99;g.userData.flex=m.material.userData.flex;return g
 })
 const phoque=memo('phoque',p=>{
  let g=group(p),b=bloc(),tache=(x,y,z)=>Math.sin(x*15+z*4)*Math.sin(z*13-y*6)*Math.cos(y*14+x*3)
  b.add(corps([[-1.05,.05,.04,.04,.09],[-.82,.13,.11,.09,.11],[-.4,.29,.26,.2,.21],[0,.37,.35,.29,.3],[.34,.33,.36,.32,.42],[.58,.25,.3,.29,.6],[.72,.245,.25,.25,.72],[.88,.215,.205,.2,.755],[1,.12,.115,.12,.735],[1.05,.004,.004,.004,.73]],(z,c,x,y)=>{let k=mel('#cfd8dd','#8496a4',c*.8+.25);if(c>-.35&&z<.62&&tache(x,y,z)>.22)k=mel(k,'#55697a',.7);return mel(k,'#f6f3e9',(-.3-c)*2.4+(z>.86?.35:0))},{n:60,m:92}),null)
  for(let s of [-1,1]){b.add(boule,'#fbf8ee',s*.068,.705,1.02,.088,.07,.07);for(let k=0;k<3;k++)b.add(fil([[s*.1,.71-k*.022,1.06],[s*.22,.72-k*.04,1.08],[s*.33,.7-k*.07,1.03]],.0045,8),'#fffdf4');for(let k=0;k<4;k++)b.add(boule,'#8b97a0',s*(.07+.03*(k%2)),.7-.02*Math.floor(k/2),1.086,.007,.007,.007);b.add(boule,'#ffb5ab',s*.17,.68,.95,.04,.026,.03)
   b.add(pale(.46,q=>.13-.1*q,q=>-.13-.13*q-.03*Math.sin(q*15),(q,c)=>mel('#8d9eab','#62778a',q),{e:.06,h:q=>-.16*q}),null,s*.28,.19,.3,s,1,1,0,s*.55,-s*.1);b.add(pale(.36,q=>.08+.06*q,q=>-.08-.06*q,(q,c)=>mel('#8d9eab','#62778a',q),{e:.05}),null,s*.03,.09,-1.0,s,1,1,0,s*1.05,0)}
  b.add(boule,'#29313d',0,.765,1.075,.05,.034,.034);oeil(b,.115,.83,.945,.05);b.mesh(g);return g
 })
 const manchot=memo('manchot',(p,t=1)=>{
  let g=group(p),b=bloc(),noir='#2b3a55'
  let c=(neuf()?sph:boule).clone(),P=c.attributes.position,K=[];for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i),v=lisse(.18,.34,z-.12*Math.abs(x)-(y>.62?(y-.62)*1.5:0)),k=mel(mel(noir,'#46608a',.3*y+.2),mel('#fffdf4','#ffd272',lisse(.32,.75,y)),v);K.push(k.r,k.g,k.b);P.setXYZ(i,x*(1-.18*Math.max(0,y)),y,z*(1+.12*Math.max(0,-y)*Math.max(0,z)))}c.setAttribute('color',new T.Float32BufferAttribute(K,3));c.computeVertexNormals();b.add(c,null,0,.45,0,.3,.43,.27)
  let h=(neuf()?sph:boule).clone(),Q=h.attributes.position,C_=[];for(let i=0;i<Q.count;i++){let x=Q.getX(i),y=Q.getY(i),z=Q.getZ(i),k=mel(noir,'#fffaf0',lisse(0,.09,.5-Math.hypot((Math.abs(x)-.36)*1.05,(y+.16)*.92))*lisse(.2,.38,z));let o=lisse(0,.08,.27-Math.hypot((Math.abs(x)-.95)*.9,(y+.3)*.8));k=mel(k,'#ffb43d',o);C_.push(k.r,k.g,k.b)}h.setAttribute('color',new T.Float32BufferAttribute(C_,3));b.add(h,null,0,.94,.01,.215,.205,.21)
  b.add(cone,'#39455c',0,.935,.26,.085,.17,.07,PI/2,0,0).add(cone,'#ff9f3a',0,.908,.25,.075,.13,.05,PI/2,0,0)
  for(let s of [-1,1]){b.add(boule,'#141b26',s*.092,.965,.193,.03,.038,.022).add(boule,'#ffffff',s*.084,.98,.212,.011,.013,.008).add(boule,'#ff9d92',s*.142,.9,.168,.03,.018,.014);b.add(pale(.44,q=>.1-.05*q,q=>-.09+.03*q-.03*Math.sin(PI*q),(q,k,f)=>f>0?noir:'#e8ecef',{e:.05}),null,s*.25,.68,0,s,1,1,0,0,-s*1.22);for(let k=-1;k<2;k++)b.add(boule,'#ff9f3a',s*.12+k*.045,.03,.13+.02*(1-Math.abs(k)),.032,.026,.085,0,k*.3,0);b.add(boule,'#ff9f3a',s*.12,.03,.07,.07,.028,.08)}
  b.add(cone,noir,0,.12,-.27,.2,.2,.08,-1.9,0,0).mesh(g);g.scale.setScalar(t);return g
 })
 const goeland=memo('goeland',p=>{
  let g=group(p),b=bloc(),bl='#fffdf6',gr='#b4c3cf',no='#3a4351'
  b.add(corps([[-.46,.03,.02,.02,.02],[-.3,.075,.05,.06,.01],[-.05,.13,.11,.13],[.16,.12,.115,.12,.02],[.3,.085,.095,.085,.06],[.4,.088,.092,.08,.085],[.49,.05,.05,.045,.075],[.52,.003,.003,.003,.07]],(z,c)=>mel(bl,gr,z<.2?(c-.45)*3:0),{n:22,m:34}),null)
  b.add(corps([[0,.034,.036,.03],[.08,.026,.03,.024],[.15,.018,.022,.018,-.008],[.18,.003,.003,.006,-.03]],(z,c)=>z>.08&&z<.13&&c<-.2?'#e4483a':'#ffbf3f',{n:12,m:12}),null,0,.072,.5);oeil(b,.074,.105,.425,.02);for(let s of [-1,1]){b.add(pale(.24,q=>.05,q=>-.1-.03*Math.cos(q*2),()=>bl,{e:.02,n:6,m:5}),null,s*.012,.02,-.44,1,1,s,0,s>0?PI/2+.28:PI/2-.28,0);b.add(boule,'#ffb13d',s*.05,-.12,-.16,.02,.018,.07)}
  b.mesh(g);g.userData.ailes=[];let dedans=pale(.55,s=>.15+.05*Math.sin(PI*s),s=>-.15+.02*s,(s,c,f)=>f<0?bl:mel(gr,bl,(c-.72)*6),{e:.045,pointe:.6,rond:false}),dehors=pale(.75,s=>.15-.38*s**1.5,s=>-.13-.12*s-.05*Math.sin(PI*s),(s,c,f)=>s>.68?(s>.86&&s<.92?bl:no):f<0?bl:mel(gr,bl,(c-.75)*6),{e:.03})
  for(let s of [-1,1]){let q=group(g,s*.07,.06,.06);bloc().add(dedans,null,0,0,0,s,1,1).mesh(q);let e=group(q,s*.54,0,0);bloc().add(dehors,null,0,0,0,s,1,1).mesh(e);g.userData.ailes.push([q,s,e])}return g
 })
 const poissonVolant=memo('poissonVolant',p=>{
  let g=group(p),b=bloc();b.add(corps([[-.44,.012,.03,.03],[-.32,.035,.05,.05],[-.05,.085,.095,.1],[.18,.09,.095,.1],[.33,.062,.068,.07],[.41,.004,.004,.004,-.01]],(z,c)=>mel(mel('#e9f8f6','#66c3dc',(c+.35)*2),'#1f5f9c',(c-.2)*3),{n:18,m:26}),null);oeil(b,.068,.018,.28,.028)
  let q=(c1,c2)=>(s,c)=>mel(Math.abs(Math.sin(c*22))<.3?c2:c1,'#ffffff',s*.4),A_=pale(.66,s=>.09-.05*s,s=>-.1-.3*Math.sin(PI*s*.62),q('#8fdcee','#3f9cc4'),{e:.014,h:s=>.12*s}),B_=pale(.3,s=>.05-.05*s,s=>-.07-.08*s,q('#8fdcee','#3f9cc4'),{e:.012});for(let s of [-1,1]){b.add(A_,null,s*.06,.02,.14,s,1,1,0,s*.12,0).add(B_,null,s*.04,-.02,-.2,s,1,1,0,s*.3,0);b.add(pale(s>0?.2:.3,k=>.05-.24*k,k=>-.07-.24*k+.09*Math.sin(PI*k),()=>'#3f86b8',{e:.018}),null,0,0,-.42,1,1,1,0,0,s*PI/2)}b.mesh(g);return g
 })
 const dauphinGeo=()=>{if(!moules.dauphin)dauphin(new T.Group());return moules.dauphin[0]}
 const perle=new T.SphereGeometry(1,7,5),poisson=()=>{let b=bloc();b.add(corps([[-.24,.012,.03,.03],[-.14,.035,.07,.065],[.04,.07,.125,.12],[.17,.062,.1,.095],[.27,.035,.05,.05],[.31,.003,.003,.003]],(z,c)=>mel(Math.sin(z*30+.6)>.45?'#fffdf2':'#e9e9e9','#ffffff',-c),{n:10,m:11}),null);for(let s of [-1,1])b.add(pale(.16,k=>.03-.16*k,k=>-.03-.15*k+.05*Math.sin(PI*k),()=>'#d8d8d8',{e:.014,n:4,m:3}),null,0,0,-.22,1,1,1,0,0,s*PI/2).add(pale(.12,k=>.03-.06*k,k=>-.05-.07*k,()=>'#f4f4f4',{e:.012,n:4,m:3}),null,s*.055,-.02,.08,s,1,1,0,s*.5,-s*.5).add(perle,'#141b26',s*.052,.025,.2,.014,.022,.022);b.add(pale(.12,k=>.12-.16*k,k=>-.1-.02*k,()=>'#dedede',{e:.014,n:4,m:3}),null,0,.1,0,1,1,1,0,0,PI/2);return b.geo()}
 const meduse=memo('meduse',(p,i=0)=>{
  let g=group(p),c=['#ffb1da','#b6c4ff','#a2fff0'][i%3],q=new T.MeshStandardMaterial({vertexColors:true,emissive:['#ff74bf','#8796ff','#3fe8cd'][i%3],emissiveIntensity:.2,roughness:.25,transparent:true,opacity:.62,side:T.DoubleSide,depthWrite:false}),q2=q.clone();q2.opacity=.85;for(let m of [q,q2]){m.userData.f=m===q?.75:1.25;brillants.push(m)}
  // L'ombrelle, côtelée et festonnée, puis les bras ondulés et les filaments.
  let om=neuf()?new T.SphereGeometry(.5,64,20,0,PI*2,0,PI*.58):boule.clone(),P=om.attributes.position,K=[];for(let k=0;k<P.count;k++){let x=P.getX(k),y=P.getY(k),z=P.getZ(k),a=Math.atan2(z,x),u=1-(y+.12)/.62,f=1+.05*u*u*Math.cos(a*16);P.setXYZ(k,x*f,y*.86+.035*u**6*Math.cos(a*16),z*f);let v=mel(c,'#ffffff',Math.pow(Math.abs(Math.cos(a*8)),10)*.7*u+.25*(1-u));K.push(v.r,v.g,v.b)}om.setAttribute('color',new T.Float32BufferAttribute(K,3));om.computeVertexNormals();bloc().add(om,null).mesh(g,q)
  let b=bloc();for(let k=0;k<4;k++){let a=k*PI/2;b.add(new T.TorusGeometry(.085,.024,8,20),mel(c,'#ffffff',.55),Math.cos(a)*.15,.2,Math.sin(a)*.15,1,1,.7,PI/2,0,0);let l=[];for(let j=0;j<=8;j++)l.push([Math.cos(a)*(.1+.05*Math.sin(j*1.3))+.05*Math.sin(j*1.9+k),.1-j*.13,Math.sin(a)*(.1+.05*Math.sin(j*1.3))+.05*Math.cos(j*1.7+k)]);b.add(fil(l,.034,30),mel(c,'#ffffff',.3))}
  for(let k=0;k<16;k++){let a=k/16*PI*2,l=[];for(let j=0;j<=6;j++)l.push([Math.cos(a)*(.48-.02*j)+.035*Math.sin(j*1.4+k),-.07-j*(.13+.03*(k%3)),Math.sin(a)*(.48-.02*j)+.035*Math.cos(j*1.2+k)]);b.add(fil(l,.0085,18),c)}b.mesh(g,q2);return g
 },i=>i%3)

 // ---------- Le voilier : coque bordée à clins, petite cabine, roue, gréement, deux voiles qui se gonflent et une lanterne.
 const dorure=new T.MeshStandardMaterial({color:'#ffc94f',roughness:.28,emissive:'#7a4b08',emissiveIntensity:.35}),vitre=new T.MeshStandardMaterial({color:'#bfeaf2',emissive:'#ffd27a',emissiveIntensity:.1,roughness:.15});vitre.userData.f=1.3;brillants.push(vitre)
 const voilier=memo('voilier',(p,coque='#d9573f',bande='#fff1cf')=>{
  let g=group(p),fixe=group(g),b=bloc(),N=44,W=u=>1.02*Math.pow(Math.max(0,Math.sin(PI*(.19+.81*u))),.66),H=u=>.76+.26*(1-u)**2.2+.72*u**2.8,Q=u=>-.44+.62*u**4.2+.14*(1-u)**3,Z=u=>-2.2+4.85*u
  // La coque : à chaque hauteur k, un bordé qui recouvre légèrement le suivant.
  let bord=(dedans)=>{let P=[],K=[],I=[],m=36,ins=dedans?.93:1;for(let i=0;i<=N;i++){let u=i/N,w=W(u)*ins,h=H(u),q=Q(u)+(dedans?.07:0);for(let j=0;j<=m;j++){let a=j/m*2-1,k=Math.abs(a),f=(k*8)%1,e=dedans?1:1+.028*(f-.5)*(k>.06?1:0),x=Math.sign(a)*w*Math.pow(k,.52)*e,y=q+(h-q)*Math.pow(k,2),c;P.push(x,y,Z(u)+(u>.8?.3*k*(u-.8)*5:0));c=dedans?mel('#c08a55','#a87240',Math.abs(Math.sin(u*70))>.96?1:0):k>.93?new T.Color('#8a5230'):k>.80?new T.Color(bande):k>.765?new T.Color('#f0b944'):k>.42?mel(coque,'#000000',f<.12?.28:0):mel('#23717a','#0d3f47',f<.12?.4:0);K.push(c.r,c.g,c.b);if(i&&j){let A=i*(m+1)+j,B=A-m-1;dedans?I.push(B-1,A-1,B,B,A-1,A):I.push(B-1,B,A-1,B,A,A-1)}}}let o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('color',new T.Float32BufferAttribute(K,3));o.setIndex(I);o.computeVertexNormals();return o}
  if(neuf()){
   b.add(bord(false),null).add(bord(true),null)
   // Tableau arrière bombé, avec son étoile et son liseré.
   let ta=new T.CircleGeometry(1,40),Pt=ta.attributes.position,Kt=[];for(let i=0;i<Pt.count;i++){let x=Pt.getX(i),y=Pt.getY(i),k=(y+1)/2;Pt.setXYZ(i,x*Math.pow(k,.1),y,0);let c=y>.7?new T.Color(bande):new T.Color(y<-.35?'#23717a':coque);Kt.push(c.r,c.g,c.b)}ta.setAttribute('color',new T.Float32BufferAttribute(Kt,3))
   let w0=W(0),hb=(H(0)-Q(0))/2;let P=[0,Q(0)+hb*1.15,0],K=[...new T.Color(coque)],I=[];for(let j=0;j<=48;j++){let a=j/48*2-1,k=Math.abs(a),y=Q(0)+(H(0)-Q(0))*Math.pow(k,2);P.push(Math.sign(a)*w0*Math.pow(k,.52),y,0);let c=new T.Color(k<.42?'#23717a':coque);K.push(c.r,c.g,c.b);if(j)I.push(0,j+1,j)}P.push(-w0,H(0),0,w0,H(0),0);for(let j=0;j<2;j++)K.push(...new T.Color(coque));I.push(0,51,50);let t=new T.BufferGeometry();t.setAttribute('position',new T.Float32BufferAttribute(P,3));t.setAttribute('color',new T.Float32BufferAttribute(K,3));t.setIndex(I);t.computeVertexNormals();b.add(t,null,0,0,Z(0)).add(t,'#a87240',0,0,Z(0)+.05,-1,1,1)
   let ez=Z(0)-.03;b.add(box,bande,0,H(0)-.09,ez,w0*1.98,.15,.05).add(box,'#8a5230',0,H(0)+.03,ez+.02,w0*2.08,.09,.14)
   // Lisse, pont et bancs.
   for(let s of [-1,1]){let l=[];for(let i=0;i<=20;i++){let u=i/20;l.push([s*W(u)*(u>.98?.4:1),H(u)+.03,Z(u)+(u>.8?.3*(u-.8)*5:0)])}b.add(fil(l,.062,70),'#a96638');let l2=[];for(let i=0;i<=20;i++){let u=i/20;l2.push([s*(W(u)+.02),Q(u)+(H(u)-Q(u))*.6,Z(u)+(u>.8?.23*(u-.8)*5:0)])}b.add(fil(l2,.026,70),'#f0b944')}
   for(let i=0;i<34;i++){let u=.02+i/34*.86,z=Z(u),w=W(u)*Math.pow(Math.max(0,(.36-Q(u))/(H(u)-Q(u))),.26)*.93-(u>.8?.05:0);if(w>.05)b.add(box,['#d9a468','#cd9558','#e0ae74'][i%3],0,.36,z,w*2,.05,.115)}
   b.add(box,'#b9793f',0,.66,-1.92,1.25,.07,.32).add(box,'#8f5a34',0,.5,-1.92,1.1,.28,.22)
   // Cabine : murs crème, hublots, toit bombé et porte vers la barre.
   b.add(box,'#fff4d9',0,.66,.12,1.16,.56,1.5).add(box,'#a96638',0,.41,.12,1.22,.09,1.56).add(sph,coque,0,.93,.12,.68,.19,.88).add(box,'#8a5230',0,.93,.12,1.27,.07,1.62)
   b.add(box,'#8a5230',-.22,.66,-.645,.42,.52,.04).add(boule,'#ffc94f',-.08,.66,-.675,.028,.028,.028)
   for(let s of [-1,1])for(let z of [-.28,.5])b.add(new T.TorusGeometry(.135,.033,10,26),'#ffc94f',s*.585,.7,z,1,1,1,0,PI/2,0)
   // Mât, beaupré, haubans et étais.
   b.add(tube,'#b87a45',0,2.75,.98,.13,4.8,.13).add(boule,'#ffc94f',0,5.2,.98,.09,.09,.09).add(tube,'#7d4a2b',0,.5,.98,.3,.3,.3);for(let y of [1.35,3.1,4.75])b.add(tube,'#ffc94f',0,y,.98,.155,.05,.155);b.add(tube,'#b87a45',0,1.62,3.05,.1,1.35,.1,PI/2-.2,0,0).add(boule,'#ffc94f',0,1.76,3.72,.07,.07,.07)
   let co='#e8d2a2';for(let s of [-1,1]){for(let z of [.45,.95])b.add(fil([[s*.05,4.7,.98],[s*.93,1.0,z-.1]],.012,2),co);for(let y=1.5;y<4;y+=.5){let k=(4.7-y)/3.7;b.add(fil([[s*(.05+.88*k),y,.98-.63*k],[s*(.05+.88*k),y,.98-.13*k]],.01,2),co)}}b.add(fil([[0,5.1,.98],[0,1.78,3.66]],.012,2),co).add(fil([[0,5.1,.98],[-.45,1.2,-2.1]],.012,2),co)
   // Petits fanions le long de l'étai arrière.
   for(let k=1;k<10;k++){let u=k/10.5,x=-.45*u,y=5.1-3.9*u,z=.98-3.08*u;b.add(cone,['#ffd24f','#ff8b7a','#8ed8c8','#fff4d9'][k%4],x,y-.1,z,.17,.2,.02,PI,.9,0)}
   // Vie à bord : bouée, cordage, tonneau, caisse de fruits, pot de fleurs, pare-battages.
   for(let i=0;i<24;i++){let a=i/24*PI*2;b.add(boule,Math.floor(i/3)%2?'#fff8e8':'#ef5b45',.52+.2*Math.cos(a),.5+.2*Math.sin(a),ez-.05,.065,.065,.06)}for(let r=0;r<3;r++)b.add(new T.TorusGeometry(.2-r*.045,.03,8,26),'#e3c48b',-.3,.41+r*.045,1.5,1,1,1,PI/2,0,0)
   b.add(corps([[-.24,.13,.13,.13],[-.12,.165,.165,.165],[0,.18,.18,.18],[.12,.165,.165,.165],[.24,.13,.13,.13]],()=>'#b0733f',{n:20,m:12}),null,-.7,.6,-.95,1,1,1,PI/2,0,0).add(tube,'#8a5230',-.7,.83,-.95,.25,.03,.25);for(let y of [.5,.7])b.add(tube,'#4a5661',-.7,y,-.95,.35,.035,.35)
   b.add(box,'#c08347',.68,.5,-.95,.36,.24,.36);for(let k=0;k<7;k++)b.add(boule,k%3?'#ff6f52':'#ffc24a',.68+.1*Math.cos(k*2.4)*(k?1:0),.65+.02*(k%2),-.95+.1*Math.sin(k*2.4)*(k?1:0),.07,.065,.07)
   b.add(tube,'#c8653f',.34,.52,1.42,.24,.26,.24);for(let k=0;k<8;k++){let a=k*2.4,d=.03*k**.6;b.add(boule,'#5cab57',.34+Math.cos(a)*d*2,.71,1.42+Math.sin(a)*d*2,.09,.07,.09);b.add(boule,['#ffd24f','#ff8fa8','#fffaf0'][k%3],.34+Math.cos(a)*d*2,.79,1.42+Math.sin(a)*d*2,.05,.035,.05)}
   for(let s of [-1,1])for(let u of [.3,.5,.7]){b.add(boule,'#fff4d9',s*(W(u)+.1),.36,Z(u),.09,.17,.09).add(fil([[s*(W(u)+.02),H(u)+.05,Z(u)],[s*(W(u)+.1),.5,Z(u)]],.012,3),co)}
   // Lanterne de poupe.
   b.add(fil([[.66,.9,-2.1],[.7,1.5,-2.14],[.66,1.95,-2.2],[.52,2.02,-2.22]],.03,18),'#8a5230').add(tube,'#ffc94f',.52,1.9,-2.22,.24,.04,.24).add(cone,'#c8653f',.52,1.98,-2.22,.3,.14,.3).add(tube,'#ffc94f',.52,1.58,-2.22,.24,.05,.24);for(let k=0;k<4;k++)b.add(tube,'#ffc94f',.52+.095*Math.cos(k*PI/2+.78),1.74,-2.22+.095*Math.sin(k*PI/2+.78),.022,.3,.022)
  }
  b.mesh(fixe,peint);bloc().add(boule,'#ffffff',.52,1.74,-2.22,.075,.115,.075).mesh(fixe,vitre);{let v=bloc();for(let s of [-1,1])for(let z of [-.28,.5])v.add(boule,'#ffffff',s*.582,.7,z,.02,.125,.125);v.add(box,'#ffffff',.3,.74,-.64,.26,.22,.03);v.mesh(fixe,vitre)}
  // Figure de proue : un petit dauphin doré.
  let fig=dauphinGeo();if(fig){let o=new T.Mesh(fig,dorure);o.scale.setScalar(.36);o.position.set(0,1.22,2.98);o.rotation.x=-.55;fixe.add(o)}
  // Gouvernail et roue.
  let barre=group(fixe,0,.55,-2.26);bloc().add(box,'#a96638',0,-.35,-.1,.07,1.15,.3).add(box,'#ffc94f',0,.1,-.1,.09,.06,.32).add(box,'#ffc94f',0,-.3,-.1,.09,.06,.32).mesh(barre,peint)
  let roue=group(fixe,.0,1.02,-.8),r=bloc();if(neuf()){r.add(new T.TorusGeometry(.24,.032,10,32),'#a96638').add(new T.TorusGeometry(.24,.014,8,32),'#ffc94f',0,0,-.03).add(boule,'#ffc94f',0,0,-.02,.06,.06,.05);for(let k=0;k<4;k++)r.add(tube,'#a96638',0,0,0,.034,.72,.034,0,0,k*PI/4)}r.mesh(roue,peint)
  function voile(q,L_,Ht,creux,peinte,fend=0){
   let o=neuf()?(()=>{let P=[],K=[],ix=[],n=fend?20:44,w=fend?30:76;for(let j=0;j<=w;j++)for(let i=0;i<=n;i++){let v=j/w,u=i/n,l=L_*Math.pow(1-v,.8)+.03;P.push(creux*Math.sin(PI*Math.min(1,u*1.04))*Math.sin(PI*(.14+.82*v))+.006*Math.sin(v*60),Ht*v-.05*Math.sin(PI*u)*(1-v),-u*l-fend*Ht*v);let c=new T.Color(peinte(u,v));if(u>.965||v<.018||u<.03)c.multiplyScalar(.86);if(Math.abs((v*9)%1-.5)<.035)c.multiplyScalar(.95);K.push(c.r,c.g,c.b);if(i&&j){let A=j*(n+1)+i;ix.push(A-n-2,A-n-1,A-1,A-1,A-n-1,A)}}let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(ix);g.computeVertexNormals();return g})():null
   return bloc().add(o,null).mesh(q,toile)
  }
  // La grand-voile porte une feuille de mousse dans un soleil.
  let bord2=x=>lisse(-.045,.045,x),feuille=(u,v,fond)=>{let x=(u*2.2*Math.pow(1-v,.8)-.72)/.5,y=(v*3.2-1)/.5,a=(x+y)*.707,b=(y-x)*.707,l=.62*Math.sqrt(Math.max(0,1-(a/.82)**2))*(1-.25*a),c=mel(fond,'#ffd66b',bord2(1-Math.hypot(x,y)));c=mel(c,'#4f9d55',Math.abs(a)<.82?bord2(l-Math.abs(b)):0);return mel(c,'#e9f3c4',Math.abs(a)<.72&&Math.abs(b)<l*.8?Math.max(bord2(.035-Math.abs(b)),bord2(.02-Math.abs(((a-Math.abs(b)*.9+2)%.3)-.15))*.8):0)}
  let bome=group(fixe,0,1.5,.92),grande=voile(bome,2.2,3.2,.44,(u,v)=>feuille(u,v,v>.55&&v<.63||v>.67&&v<.7?coque:'#fffaf0'));bloc().add(tube,'#b87a45',0,-.07,-1.12,.09,2.35,.09,PI/2,0,0).add(boule,'#ffc94f',0,-.07,-2.3,.06,.06,.06).mesh(bome,peint)
  let foc=group(fixe,0,1.76,3.5),petite=voile(foc,2.25,2.85,.32,(u,v)=>v>.6||v<.1?coque:'#fffaf0',.80)
  let fanion=group(fixe,0,5.02,.98);bloc().add(pale(.95,s=>.17*(1-s*.4),s=>-.17*(1-s*.4),(s)=>s>.5?'#ff8b5f':'#ffcf5c',{e:.01,h:s=>.05*Math.sin(s*7)}),null,0,0,0,1,1,1,-PI/2,0,PI/2).mesh(fanion,toile)
  let lueur=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd27a',transparent:true,opacity:0,depthWrite:false}));lueur.position.set(.52,1.74,-2.22);lueur.scale.set(3.4,3.4,1);lueur.renderOrder=5;fixe.add(lueur)
  g.userData={corps:fixe,barre,roue,bome,grande,foc,petite,fanion,lueur};return g
 },(c='')=>c)

 // La voile prend le vent, la coque suit les vagues et se penche dans les virages.
 function flotter(g,x,z,cap,vit,vire,dt){
  let u=g.userData,s=Math.sin(cap),c=Math.cos(cap),y=houle(x,z),av=houle(x+s*2,z+c*2),ar=houle(x-s*2,z-c*2),ba=houle(x+c*.9,z-s*.9),tr=houle(x-c*.9,z+s*.9),k=clamp(vit/10,0,1)
  g.position.set(x,(y*2+av+ar)/4+.02,z);g.rotation.set(0,cap,0);u.corps.rotation.x=(ar-av)/4*.9-k*.045+.012*Math.sin(tick*2.1);u.corps.rotation.z=(ba-tr)/1.8*.7-vire*.13*k+.02*Math.sin(tick*1.6)
  let gonfle=.28+.72*k+.05*Math.sin(tick*3.1);u.grande.scale.x=gonfle;u.petite.scale.x=gonfle*1.05;let v=.5-.35*vire;u.bome.rotation.y+=(v-u.bome.rotation.y)*Math.min(1,dt*2);u.foc.rotation.y=.16;u.barre.rotation.y=-vire*.5;u.roue.rotation.z=vire*2.4
  u.fanion.rotation.y=.35*Math.sin(tick*5)+.3;u.lueur.material.opacity=.75*(1-U.jour.value)*(.92+.08*Math.sin(tick*9))
 }

 // ---------- Éclaboussures, ronds dans l’eau et sillage.
 let gouttes,ronds=[],sillage
 function effets(sea){
  let n=220,g=new T.BufferGeometry(),p=new Float32Array(n*3).fill(-90),a=new Float32Array(n*2);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('info',new T.BufferAttribute(a,2))
  let m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{haut:{value:600},jour:U.jour},vertexShader:'attribute vec2 info;varying float o;uniform float haut;void main(){o=info.y;vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;gl_PointSize=clamp(info.x*haut*projectionMatrix[1][1]/-q.z,1.,90.);}',fragmentShader:'varying float o;uniform float jour;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(.55,.66,.85),vec3(1.),jour),o*smoothstep(.5,.16,d));}'})
  let o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=6;sea.add(o);gouttes={o,p,a,l:Array.from({length:n},()=>({v:0})),i:0,m}
  let c=document.createElement('canvas');c.width=c.height=128;let q=c.getContext('2d');for(let [r,w,al] of [[52,7,.9],[38,4,.5],[24,3,.3]]){q.strokeStyle='rgba(255,255,255,'+al+')';q.lineWidth=w;q.beginPath();q.arc(64,64,r,0,7);q.stroke()}
  let map=new T.CanvasTexture(c),plan=new T.PlaneGeometry(1,1).rotateX(-PI/2);ronds=Array.from({length:12},()=>{let r=new T.Mesh(plan,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));r.visible=false;r.renderOrder=4;sea.add(r);r.userData.t=9;return r})
  // Le sillage : deux rubans d’écume qui s’écartent derrière la coque.
  let M=70,G=new T.BufferGeometry(),ix=[];G.setAttribute('position',new T.BufferAttribute(new Float32Array(M*18),3));G.setAttribute('info',new T.BufferAttribute(new Float32Array(M*12),2))
  for(let k=0;k<3;k++)for(let i=1;i<M;i++){let A=(i*6+k*2),B=A-6;ix.push(B,B+1,A,A,B+1,A+1)}G.setIndex(ix)
  let S_=new T.Mesh(G,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:U,vertexShader:'attribute vec2 info;varying vec2 q;varying vec3 wp;void main(){q=info;wp=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;varying vec3 wp;${COMMUN}void main(){float n=br(wp.xz*3.2)*.6+br(wp.xz*7.)*.4,b=1.-abs(q.y);float a=q.x*smoothstep(0.,.6,b)*smoothstep(.62-q.x*.5,.86,n+.25*q.x);if(a<.01)discard;gl_FragColor=vec4(mix(vec3(.5,.62,.82),vec3(1.),jour),a*.9);}`}));S_.frustumCulled=false;S_.renderOrder=3;sea.add(S_);sillage={o:S_,M,l:[],d:0}
 }
 function gicler(x,z,n=14,f=2.4,r=.3,y){if(opts.fx===false||!gouttes)return;y??=houle(x,z);for(let i=0;i<n;i++){let q=gouttes.l[gouttes.i++%gouttes.l.length],a=Math.random()*PI*2,k=Math.random();Object.assign(q,{x:x+Math.cos(a)*r,y,z:z+Math.sin(a)*r,vx:Math.cos(a)*f*.4*k,vz:Math.sin(a)*f*.4*k,vy:f*(.5+.7*Math.random()),v:1,d:.7+.5*Math.random(),t:(.07+.12*Math.random())*Math.max(1,f/2.4)})}}
 function rond(x,z,t=2){let r=ronds.find(r=>r.userData.t>1);if(r){r.userData.t=0;r.userData.k=t;r.position.set(x,houle(x,z)+.05,z);r.visible=true}}
 function majEffets(dt,x,z,cap,vit,voile){
  gouttes.m.uniforms.haut.value=innerHeight*R.getPixelRatio()*.5
  gouttes.l.forEach((q,i)=>{if(q.v<=0)return;q.v-=dt/q.d;q.vy-=6.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;let ok=q.v>0;gouttes.p.set([q.x,ok?q.y:-90,q.z],i*3);gouttes.a.set([q.t,Math.max(0,Math.min(1,q.v*1.6))*.85],i*2)});gouttes.o.geometry.attributes.position.needsUpdate=gouttes.o.geometry.attributes.info.needsUpdate=true
  for(let r of ronds)if(r.visible){let u=r.userData;u.t+=dt/1.7;let k=.5+u.k*Math.sqrt(u.t);r.scale.set(k*2,1,k*2);r.material.opacity=.7*Math.max(0,1-u.t);if(u.t>1)r.visible=false}
  let W=sillage,s=Math.sin(cap),c=Math.cos(cap);W.o.visible=opts.fx!==false;if(!W.o.visible)return
  W.d+=vit*dt;if(voile&&W.d>.42){W.d=0;W.l.unshift({x,z,s,c,t:tick,f:Math.min(1,vit/7)});if(W.l.length>W.M)W.l.pop()}
  let P=W.o.geometry.attributes.position,I=W.o.geometry.attributes.info
  for(let i=0;i<W.M;i++){
   let q=W.l[Math.max(0,Math.min(i-1,W.l.length-1))],age,f;if(i===0&&voile||!q){q={x:x,z:z,s,c};age=0;f=Math.min(1,vit/7)}else{age=tick-q.t;f=q.f}
   let v=Math.max(0,1-age/5.2)*f*lisse(-.1,.55,age);if(i>=W.l.length)v=0
   for(let k=0;k<3;k++){let e=k===2?0:(k?1:-1),o=e*(.5+age*1.1),l=k===2?.42+age*.24:.16+age*.3;for(let j=0;j<2;j++){let d=o+(j?l:-l),X=q.x-q.s*1.5+q.c*d,Z=q.z-q.c*1.5-q.s*d;P.setXYZ(i*6+k*2+j,X,houle(X,Z)+.035,Z);I.setXY(i*6+k*2+j,v*(k===2?.75:1),j?1:-1)}}
  }
  P.needsUpdate=I.needsUpdate=true
  if(voile&&vit>4.5&&Math.random()<dt*vit*1.6){let e=Math.random()<.5?-1:1;gicler(x+s*2+c*e*.45,z+c*2-s*e*.45,2,1.3+vit*.09,.1)}
 }

 // ---------- Les douze îles lointaines
 const hasard=(()=>{let s=4711;return ()=>((s=s*16807%2147483647)/2147483647)})()
 const jourJeu=()=>Math.floor(S.clock/1440)
 function plateau(g,r,i,retrait,h,couleur,bord){
  let n=96,p=[0,h,0],c=[],ix=[],q=new T.Color(couleur);c.push(q.r,q.g,q.b)
  for(let k=0;k<2;k++)for(let j=0;j<n;j++){let a=j/n*PI*2,d=Math.max(.5,rive82(r,a,i)-retrait+.35*Math.sin(a*7+i)+(k?.5:0));p.push(d*Math.cos(a),h-(k?.02:0),d*Math.sin(a));q.set(k?bord:couleur);c.push(q.r,q.g,q.b);let A=1+k*n+j,B=1+k*n+(j+1)%n;k?ix.push(A-n,B-n,A,A,B-n,B):ix.push(0,B,A)}
  let o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(p,3));o.setAttribute('color',new T.Float32BufferAttribute(c,3));o.setIndex(ix);o.computeVertexNormals();g.add(new T.Mesh(o,teinte))
 }
 const unis={},new_=c=>unis[c]??=new T.MeshBasicMaterial({color:c}),rondelle=new T.CircleGeometry(1,24).rotateX(-PI/2),ombrage=new T.MeshBasicMaterial({color:'#2b3a2a',transparent:true,opacity:.2,depthWrite:false})
 const teinte=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const lueur=(couleur,f=1.2)=>{let m=new T.MeshStandardMaterial({color:couleur,emissive:couleur,emissiveIntensity:.15,roughness:.25});m.userData.f=f;brillants.push(m);return m}
 function halo(p,x,y,z,t,couleur){let s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:couleur,transparent:true,opacity:0,depthWrite:false}));s.position.set(x,y,z);s.scale.set(t,t,1);s.renderOrder=5;p.add(s);halos.push(s)}
 const halos=[],mobiles=[],reperes=[]
 function construire(terrain,pins,obstacles){
  iles.forEach(([u,v,r],n)=>{
   let i=n+5,vie=group(terrain,u,0,v),a=group(vie);reperes[i]=vie
   const ombre=(x,z,l)=>{let o=mesh(a,rondelle,ombrage,x+l*.18,.468,z+l*.12,l,1,l*.8);o.castShadow=o.receiveShadow=false},obst=(x,z,l)=>{obstacles.push([u+x,v+z,l]);if(l>.35)ombre(x,z,l*1.35)},pin=(x,z,t,f)=>pins.push([u+x,v+z,t,f])
   const semer=(nb,f,de=1.5,a_=r-2.4)=>{for(let k=0,e=0;k<nb&&e<nb*9;e++){let t=hasard()*PI*2,d=de+(a_-de)*Math.sqrt(hasard()),x=Math.cos(t)*d,z=Math.sin(t)*d;if(Math.abs(x)<1.3&&z>0)continue;if(obstacles.some(([X,Z,l])=>Math.hypot(X-u-x,Z-v-z)<l+.25))continue;f(x,z,k++)}}
   const rocher=(x,z,t,c='#8d9aa0')=>{L(a,c,x,.35+t*.25,z,t*1.5,t*1.25,t*1.3).rotation.y=x*3;L(a,c,x+t*.6,.35,z+t*.3,t*.8,t*.7,t*.8).rotation.y=z;obst(x,z,t*.85+.2)}
   const palmier=(x,z)=>{let g=group(a,x,.45,z);g.rotation.y=x*2+z;for(let j=0;j<9;j++)C(g,j%2?'#bc7a46':'#d99b58',j*j*.009,.18+j*.34,0,.36-j*.014,.37,.36-j*.014).rotation.z=-j*.045;for(let j=0;j<9;j++){let q=group(g,.6,3.05,0);q.rotation.y=j*.7;L(q,['#419550','#83bd54','#51ae6c'][j%3],.86,.1*Math.sin(j*2),0,2.1,.24,.66).rotation.z=-.28}for(let s of [-1,1])O(g,wood,.56+s*.18,2.72,.15,.4,.41,.41);obst(x,z,.55)}
   const coffre=(x,z,nb)=>{let g=group(a,x,.45,z);B(g,'#9a5d36',0,.27,0,1.05,.5,.68);C(g,'#b0673a',0,.52,0,.68,1.05,.68).rotation.z=PI/2;for(let s of [-1,0,1]){C(g,gold,s*.44,.52,0,.73,s?.1:.13,.73).rotation.z=PI/2;B(g,gold,s*.44,.27,.345,s?.1:.13,.5,.03)}B(g,'#fff1ab',0,.48,.37,.2,.24,.06);obst(x,z,.75);pin(x,z+.9,'Ouvrir le coffre',()=>api.tresor('large143_'+n,nb))}
   const cueillir=(x,z,t,o,nb)=>pin(x,z,t,()=>{let c=carnet(),k='j'+n;if(c[k]===jourJeu())return dire('Reviens demain, ça repousse doucement.');c[k]=jourJeu();S.bag[o]=(S.bag[o]||0)+nb;save();sons99.air('trouve');dire('+'+nb+' '+o)})
   const herbe=(c1,c2)=>{plateau(vie,r,i,2.1,.452,c1,c2);let c=new T.Color(c1),f='#'+c.clone().offsetHSL(0,.02,-.07).getHexString(),k='#'+c.clone().offsetHSL(.015,.03,.05).getHexString()
    semer(16,(x,z)=>{let q=.5+hasard()*.9;mesh(a,rondelle,new_(k),x,.456,z,q*1.5,1,q)},1.5,r-3.4);semer(90,(x,z)=>{for(let j=-1;j<2;j++)K(a,j?f:k,x+j*.09,.56,z,.09,.3+.08*hasard(),.09).rotation.z=-j*.4},1.2,r-2.9)}
   let dock=group(a,0,0,r);for(let j=0;j<10;j++)B(dock,j%2?'#c98650':'#da9a5c',0,.49,-.8+j*.36,2.03,.14,.33);for(let s of [-1,1])for(let j of [0,1.2,2.4]){C(dock,wood,s*.98,.4,j,.2,1.07,.2);C(dock,cream,s*.98,.79,j,.22,.11,.22)}
   {let q=group(a,1.35,.45,r-1.2);C(q,wood,0,.55,0,.12,1.1,.12);B(q,'#d9a068',0,1.05,.05,.95,.46,.1);B(q,cream,0,1.05,.11,.8,.32,.02)}
   if(n===0){ // Mille fleurs : un tapis coloré, des ruches et des papillons.
    herbe('#8fd06a','#b9dd83');let tons=['#ff7d8c','#ffd24f','#fff7f0','#b493ff','#ff9f4d','#7fc4ff'];coffre(-4.6,-4.4,30)
    for(let [x,z] of [[-5.2,.6],[4.9,-3.6],[1.2,-6]]){let g=group(a,x,.45,z);C(g,'#a06a42',0,.95,0,.55,1.9,.55);for(let j=0;j<16;j++)L(g,j%3?'#ffb3c9':'#ffd6e1',Math.cos(j*2.4)*(.4+j*.06),2.5+Math.sin(j*1.7)*.55,Math.sin(j*2.4)*(.4+j*.06),1.15,.95,1.1);obst(x,z,.8)}
    for(let [x,z] of [[3.1,1.8],[4.3,1.2]]){let g=group(a,x,.45,z);for(let j=0;j<5;j++)C(g,j%2?'#e9b04b':'#f5c969',0,.25+j*.2,0,.85-j*j*.035,.22,.85-j*j*.035);O(g,'#6b4327',0,.35,.42,.22,.22,.08);obst(x,z,.65)}
    semer(260,(x,z,k)=>{let c=tons[Math.floor(hasard()*6)],h=.18+hasard()*.22;C(a,'#4f9a4b',x,.45+h/2,z,.035,h,.035);O(a,c,x,.47+h,z,.2,.1,.2);O(a,'#ffe28a',x,.51+h,z,.08,.07,.08)})
    for(let k=0;k<9;k++){let g=group(vie);for(let s of [-1,1]){let q=group(g);O(q,tons[k%6],s*.12,0,0,.22,.02,.17);q.userData.s=s}mobiles.push([i,t=>{let b=t*.35+k*2.1;g.position.set(Math.cos(b)*(2+k*.6),1.3+.4*Math.sin(t*1.7+k),Math.sin(b*1.3)*(2+k*.55));g.rotation.y=-b;g.children.forEach(q=>q.rotation.z=q.userData.s*(.5+.7*Math.sin(t*15+k)))}])}
    cueillir(-1.9,-2.2,'Cueillir des graines','Graine',3)
   }else if(n===1){ // Banquise : glace, igloo, manchots et phoques.
    plateau(vie,r,i,1,.452,'#d6ebff','#a9d6f2');coffre(-4.8,-3.6,35)
    let ig=group(a,3.4,.45,-3.4);for(let j=0;j<6;j++)for(let k=0;k<14;k++){let q=j/6*PI/2,b=k/14*PI*2+(j%2)*.2;if(Math.sin(b)>.86&&j<3)continue;let o=B(ig,(j+k)%2?'#c3def5':'#dcecff',Math.cos(b)*1.9*Math.cos(q),1.9*Math.sin(q)+.15,Math.sin(b)*1.9*Math.cos(q),.82*Math.cos(q)+.08,.46,.34);o.rotation.y=PI/2-b}O(ig,'#cfe6fa',0,1.8,0,1.3,.5,1.3);obst(3.4,-3.4,2.25)
    semer(16,(x,z)=>{let t=.35+hasard()*.6;K(a,hasard()<.5?'#a9def2':'#d8f3fd',x,.45+t*.6,z,t*.7,t*1.5,t*.7).rotation.z=(hasard()-.5)*.5;obst(x,z,t*.4)},5)
    for(let k=0;k<8;k++){let t=k<3?.62:1,g=manchot(vie,t),X=-2.8+(k%4)*1.05,Z=.2+Math.floor(k/4)*1.3-(k%2)*.4;mobiles.push([i,w=>{let b=w*.5+k*1.9,m=Math.max(0,Math.sin(b*.7));g.position.set(X+Math.cos(b)*.32,.45+.04*Math.abs(Math.sin(w*7))*m,Z+Math.sin(b)*.32);g.rotation.set(0,Math.sin(b)*1.2,.1*Math.sin(w*7)*m)}])}
    pin(-1.6,1.9,'Saluer les manchots',()=>{voir('manchot');note(880,.09,.05,1200);dire('Les manchots battent des ailes. Tu as été adopté !')})
    for(let k=0;k<4;k++){let b=.5+k*1.75,X=Math.cos(b)*(r+7),Z=Math.sin(b)*(r+7);rocs.push([u+X,v+Z,1.9]);let q=group(vie,X,0,Z);O(q,'#d3e9ff',0,.06,0,4,.5,3.3);O(q,'#a5dcec',0,-.12,0,4.1,.5,3.4);let g=phoque(q);g.position.y=.26;g.rotation.y=b*2;mobiles.push([i,t=>{q.position.y=houle(u+X,v+Z);q.rotation.z=.03*Math.sin(t+k);g.rotation.x=-.06*Math.max(0,Math.sin(t*.8+k*2))}])}
   }else if(n===2){ // Volcan : lave, fumée et source chaude.
    herbe('#7fb35c','#a9b873');let P=[],K_=[],I=[],m=40,q=new T.Color();for(let j=0;j<=12;j++)for(let k=0;k<=m;k++){let h=j/12,b=k/m*PI*2,d=(5.6*Math.pow(1-h,1.45)+1.35)*(1+.09*Math.sin(b*5)+.05*Math.sin(b*11+j)),c=j===12?.92:1;P.push(Math.cos(b)*d*c,h*8.6+.1*Math.sin(b*7),Math.sin(b)*d*c);q.set(h>.9?'#5a3d44':(j+k)%5===0?'#8a6660':h<.25?'#7c7d5c':'#73535a');K_.push(q.r,q.g,q.b);if(j&&k<m){let A=j*(m+1)+k,B_=A-m-1;I.push(B_,A,B_+1,B_+1,A,A+1)}}
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K_,3));g.setIndex(I);g.computeVertexNormals();let mont=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.95,flatShading:true}));mont.position.set(-.6,.4,-4.4);vie.add(mont);obst(-.6,-4.4,6)
    let lave=lueur('#ff6a2b',2.2);lave.userData.min=.9;mesh(a,tube,lave,-.6,8.75,-4.4,2.5,.12,2.5);for(let [b,l] of [[1.15,.12],[2.1,.36],[.35,.3]]){let c=[];for(let k=0;k<=12;k++){let h=1.01-k/12*(1-l),w=b+.13*Math.sin(k*.9+b*4),d=(5.6*Math.pow(Math.max(0,1-h),1.45)+1.35)*(1+.09*Math.sin(w*5))+.04;c.push(V(Math.cos(w)*d-.6,h*8.6+.4,Math.sin(w)*d-4.4))}mesh(a,new T.TubeGeometry(new T.CatmullRomCurve3(c),40,.26,7),lave,0,0,0,1,1,1)}
    halo(vie,-.6,9.4,-4.4,9,'#ff8a3d');let fum=Array.from({length:9},(_,k)=>{let s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#dcd6da',transparent:true,depthWrite:false}));s.renderOrder=5;vie.add(s);return s});mobiles.push([i,t=>fum.forEach((s,k)=>{let w=(t*.09+k/9)%1;s.position.set(-.6+w*3.2+.5*Math.sin(k*3+t*.3),9.3+w*8.5,-4.4);let e=2.4+w*6;s.scale.set(e,e,1);s.material.opacity=.55*Math.sin(PI*w)})])
    for(let [x,z] of [[8,1],[-8.2,1.6],[6.6,4.4],[-6,5.2]])palmier(x,z)
    O(a,'#b7a58e',4.7,.45,2.6,3.6,.3,3);O(a,'#79e0dc',4.7,.53,2.6,3,.2,2.4);for(let k=0;k<11;k++)L(a,'#9a8f8a',4.7+Math.cos(k*.571)*1.75,.52,2.6+Math.sin(k*.571)*1.45,.6,.5,.55);obst(4.7,2.6,1.5)
    pin(3,3.1,'Se baigner à la source chaude',()=>{api.soigner();gicler(u+4.7,v+2.6,10,1.6,.6,.6)});coffre(-5.6,2.9,45);cueillir(6.9,.2,'Casser un cristal de lave','Cristal',1)
   }else if(n===3){ // Tortues : nids et bébés à raccompagner.
    plateau(vie,r,i,4.2,.452,'#9ccf6f','#cfd993');for(let [x,z] of [[-1.4,-2.6],[2.2,-2.2],[.6,-3.6],[-4.2,-3.6]])palmier(x,z);coffre(4.1,-2.8,30)
    for(let k=0;k<3;k++){let g=tortue(vie,1.25-.15*k);mobiles.push([i,t=>{let b=t*.05+k*2.1;g.position.set(Math.cos(b)*(r-2.1),.55,Math.sin(b)*(r-2.1)-.8);g.rotation.y=-b+(0);for(let [q,s] of g.userData.pattes)q.rotation.y=s*.35*Math.sin(t*1.4+k)}])}
    for(let k=0;k<3;k++){let x=-3.6+k*.9,z=1.5+(k%2)*.5;O(a,'#dcb97a',x,.45,z,.85,.22,.85);for(let j=0;j<4;j++)O(a,'#fffaf0',x+Math.cos(j*1.6)*.17,.56,z+Math.sin(j*1.6)*.17,.19,.2,.19)}
    let petits=Array.from({length:7},()=>{let g=tortue(vie,.27);g.visible=false;return g}),debut=-99
    mobiles.push([i,t=>{let w=t-debut;petits.forEach((g,k)=>{let q=(w-k*.35)*.62;g.visible=q>0&&q<8;if(!g.visible)return;g.position.set(-3.6+(k%3)*.7-q*.55,q>4.6?.05:.52,1.7+q*.75+.12*Math.sin(q*6+k));g.rotation.y=-.63;for(let [p,s] of g.userData.pattes)p.rotation.y=s*.6*Math.sin(t*12+k)})}])
    pin(-2.7,2.9,'Raccompagner les bébés tortues',()=>{debut=tick;voir('tortue');note(660,.1,.05,990);let c=carnet();if(c.bebes!==jourJeu()){c.bebes=jourJeu();S.money+=10;save();dire('Les bébés filent vers la mer ! +10 pièces')}else dire('Bonne route, les petites !')})
   }else if(n===4){ // Cité engloutie : colonnes, arche et statues sous l’eau.
    herbe('#a7c477','#d6cf98');const colonne=(p,x,y,z,h,c='#efe6cf')=>{C(p,c,x,y+h/2,z,.62,h,.62);for(let e of [0,h])B(p,'#d9cba9',x,y+e,z,.95,.22,.95)}
    for(let k=0;k<7;k++){let b=PI+k*PI/6,h=[3.4,1.6,3.4,3.4,2.2,3.4,1.1][k],x=Math.cos(b)*4.4,z=Math.sin(b)*4.4;colonne(a,x,.45,z,h);obst(x,z,.65)}
    B(a,'#d9cba9',-1.05,4.05,-4.3,2.6,.42,1);B(a,'#e8dcc0',0,.5,-1.6,4,.18,3.2);B(a,'#d9cba9',0,.68,-1.8,2.9,.2,2.2);let st=group(a,0,.75,-1.9);B(st,'#e8dcc0',0,.35,0,1.1,.7,1.1);let da=dauphin(vie);da.position.set(0,2.15,-1.9);da.rotation.x=-.75;da.traverse(o=>{if(o.isMesh)o.material=statue});C(st,'#d9cba9',0,.95,0,.3,.6,.3);obst(0,-1.9,1.5)
    for(let k=0;k<9;k++){let b=.4+k*.7,d=r+3.4+(k%3)*1.5,x=Math.cos(b)*d,z=Math.sin(b)*d;if(Math.abs(x)<3&&z>0)continue;colonne(a,x,-1.9,z,1.2+(k%4)*.95,'#b9cfc0');rocs.push([u+x,v+z,.7])}
    pin(0,.35,'Lire la fresque',()=>dire('« Ici, on parlait aux dauphins. Ils n’ont rien oublié. »'));coffre(5.4,.4,40);semer(9,(x,z)=>rocher(x,z,.4,'#cfc3a4'),5.4);palmier(-6,1.4);palmier(5.6,-3.4)
   }else if(n===5){ // Champignons : l’un d’eux fait rebondir.
    herbe('#6fb58a','#9acb8f');const champi=(x,z,h,t,c)=>{C(a,'#fff0dc',x,.45+h/2,z,t*.34,h,t*.34);O(a,'#ffe3cf',x,.45+h,z,t*1.02,t*.22,t*1.02);O(a,c,x,.5+h,z,t*1.15,t*.75,t*1.15);for(let k=0;k<7;k++)O(a,'#fffaf0',x+Math.cos(k*2.4)*t*(.2+k*.035),.5+h+t*(.35-.02*k),z+Math.sin(k*2.4)*t*(.2+k*.035),t*.17,t*.09,t*.17);obst(x,z,t*.24+.3)}
    champi(-4.3,-3.4,4.6,4.2,'#e4573f');champi(3.7,-4.6,3.6,3.4,'#9a6fd0');champi(-5.4,1.7,2.4,2.3,'#ffa94d');champi(5.6,.2,2.8,2.6,'#5db7c9');champi(.2,-6.2,2.7,2.4,'#ff8fa3')
    let lu=lueur('#8ff5d0',1.6);semer(38,(x,z)=>{let h=.14+hasard()*.3;C(a,'#f4ffe9',x,.45+h/2,z,.07,h,.07);mesh(a,ball,lu,x,.46+h,z,.25,.17,.25)});C(a,'#fff0dc',2.6,.7,1.6,.7,.5,.7);O(a,'#ff6f61',2.6,.98,1.6,1.9,.5,1.9);obst(2.6,1.6,.8)
    pin(1.5,2,'Rebondir',()=>{saut=tick;note(300,.2,.06,900)});cueillir(-2.6,-.4,'Cueillir des baies','Baies',4);coffre(-1.6,-4,35)
   }else if(n===6){ // Pirates : épave, tentes et croix rouge.
    herbe('#a3c063','#dccf8c');for(let [x,z] of [[-6,-1.4],[-4.6,-4.4],[5.8,-2.6],[4.6,3.6]])palmier(x,z);let g=group(a,.4,.5,-4.6);g.rotation.set(.12,.5,.24);for(let k=-6;k<=6;k++)for(let s of [-1,1]){let w=1.55*Math.sqrt(Math.max(.05,1-(k/7)**2));for(let j=0;j<4;j++)B(g,(k+j)%2?'#7d4f33':'#936040',s*w*(.62+j*.13),.2+j*.45,k*.58,.14,.42,.56)}B(g,'#a87448',0,1,-.4,2.4,.12,5.2);C(g,'#7d4f33',0,3.2,.3,.24,5,.24);B(g,'#7d4f33',0,4.3,.3,3.1,.14,.14);for(let j=0;j<6;j++)B(g,'#39404d',(j-2.5)*.44,3.3+.1*Math.sin(j*2),.38,.42,1.8+.35*Math.sin(j*3),.05);O(g,'#fffaf0',0,3.5,.43,.62,.58,.06);for(let s of [-1,1]){O(g,'#39404d',s*.13,3.55,.47,.14,.16,.05);B(g,'#fffaf0',0,3.12,.43,.95,.1,.05).rotation.z=s*.5}obst(.4,-4.6,3)
    let te=group(a,-3.6,.45,1.4);for(let s of [-1,1])B(te,s>0?'#e4573f':'#fff1cf',s*.5,.75,0,.07,1.85,1.9).rotation.z=s*.6;obst(-3.6,1.4,1.1);let f=group(a,3.2,.45,.6);for(let k=0;k<7;k++)L(f,'#8d9aa0',Math.cos(k*.9)*.55,.08,Math.sin(k*.9)*.55,.3,.26,.3);for(let k=0;k<3;k++)C(f,wood,0,.18,0,.13,.85,.13).rotation.set(PI/2,0,k*1.05);let fe=lueur('#ffa53d',1.6);fe.userData.min=1;let fl=group(vie,3.2,.72,.6);mesh(fl,cone,fe,0,.2,0,.5,.8,.5);mobiles.push([i,t=>fl.scale.set(1+.12*Math.sin(t*9),1+.2*Math.sin(t*13),1)]);halo(vie,3.2,1.1,.6,4,'#ffb35c');obst(3.2,.6,.8)
    for(let s of [-1,1])B(a,'#d8402f',-2.3,.47,-1.3,1.15,.03,.24).rotation.y=s*PI/4;pin(-2.3,-1.3,'Creuser sous la croix',()=>api.tresor('large143_6',60));for(let k=0;k<4;k++){C(a,'#9a5d36',5.1+k%2*.75,.85,-.2-Math.floor(k/2)*.75,.65,.8,.65);C(a,'#3e4a54',5.1+k%2*.75,.95,-.2-Math.floor(k/2)*.75,.68,.08,.68)}obst(5.5,-.55,1.05)
   }else if(n===7){ // Un arbre immense, visible de très loin.
    herbe('#6fbf63','#a3d07c');let x=0,z=-4.2,g=group(a,x,.4,z);{let p=[];for(let j=0;j<=14;j++){let q=j/14;p.push(new T.Vector2(.75+2.1*Math.pow(1-q,2.6),q*10.4))}let tr=new T.LatheGeometry(p,22),b=tr.attributes.position;for(let k=0;k<b.count;k++){let x=b.getX(k),z=b.getZ(k),e=1+.09*Math.sin(Math.atan2(z,x)*7+b.getY(k)*.35);b.setX(k,x*e+.03*b.getY(k)*Math.sin(b.getY(k)*.4));b.setZ(k,z*e)}tr.computeVertexNormals();mesh(g,tr,'#8f603c',0,0,0,1,1,1)}for(let k=0;k<9;k++){let b=k*.7;O(g,'#8a5c3b',Math.cos(b)*2,.15,Math.sin(b)*2,2.6,.7,.8).rotation.y=-b}
    for(let k=0;k<46;k++){let b=k*2.4,d=Math.sqrt(k/46)*6.4,y=10.8+3.1*Math.sqrt(Math.max(0,1-(d/7)**2))-(k%3)*.8;O(g,['#4f9f52','#66b659','#83c764','#5aab63'][k%4],Math.cos(b)*d,y,Math.sin(b)*d,4.2-d*.22,3.1,4.2-d*.22)}obst(x,z,2.7)
    let lu=lueur('#ffe07a',1.8);for(let k=0;k<20;k++){let b=k*2.4,d=2.6+(k%5)*.75,y=7.4+(k%4)*.55;C(g,'#e3c48b',Math.cos(b)*d,y+1,Math.sin(b)*d,.025,2,.025);mesh(g,ball,lu,Math.cos(b)*d,y,Math.sin(b)*d,.3,.36,.3)}halo(vie,0,8,-3,13,'#ffdf8a')
    semer(60,(x,z)=>{O(a,hasard()<.5?'#5dab55':'#8acb6b',x,.52,z,.4,.3,.4);if(hasard()<.4)O(a,'#fff7f0',x+.1,.7,z,.14,.1,.14)},3.2,r-3);cueillir(-2.6,-1.3,'Ramasser des baies dorées','Baies',5);pin(2.7,-1.6,'Écouter le grand arbre',()=>{for(let k of [0,4,7,11])setTimeout(()=>note(330*2**(k/12),.7,.04),k*90);dire('Le vent chante dans les feuilles. Tout est calme.')});coffre(5.8,1.4,40)
   }else if(n===8){ // Cristaux, qui brillent la nuit et chantent.
    plateau(vie,r,i,1.8,.452,'#8a86c4','#b9b2dc');let ms=[lueur('#8deaff',1.5),lueur('#c29bff',1.5),lueur('#ff9fdc',1.4)];const amas=(x,z,t)=>{for(let k=0;k<7;k++){let b=k*2.4,h=t*(1.9-.2*k);let o=mesh(a,pointe,ms[k%3],x+Math.cos(b)*t*.12*k,.4+h*.42,z+Math.sin(b)*t*.12*k,t*.42,h,t*.42);o.rotation.set(Math.sin(b)*.09*k,b,-Math.cos(b)*.09*k)}obst(x,z,t*.62)}
    for(let [x,z,t] of [[-3.8,-3.6,2.7],[3.6,-4.4,2.2],[0,-6,1.8],[-5.6,1,1.4],[5.5,.8,1.6]])amas(x,z,t);semer(22,(x,z)=>amas(x,z,.32+hasard()*.3),3.4);halo(vie,-3.8,2.6,-3.4,9,'#a9b8ff');halo(vie,3.6,2.2,-4.2,8,'#d8a6ff')
    pin(0,-1.2,'Faire chanter les cristaux',()=>[0,7,12,16,19].forEach((k,j)=>setTimeout(()=>{note(523*2**(k/12),.9,.05);gicler(u-3.8+j*1.8,v-3.4,4,2,.3,1.5)},j*190)));cueillir(3.3,-1.7,'Prendre un éclat','Cristal',1);coffre(-3,1.4,45)
   }else if(n===9){ // Moulin et champs de blé, avec Nola.
    herbe('#a9cf6a','#d5d98a');let g=group(a,-2.8,.45,-4.3);for(let j=0;j<7;j++)C(g,j%2?'#fff4dc':'#f3e2c2',0,.4+j*.75,0,3.3-j*.2,.77,3.3-j*.2);K(g,'#d9573f',0,6.4,0,2.7,1.8,2.7);B(g,'#8a5230',0,.75,1.62,.9,1.5,.12);for(let y of [2.4,4])B(g,'#ffdb83',0,y,1.42-y*.05,.5,.6,.1);obst(-2.8,-4.3,2)
    let ai=group(vie,-2.8,5,-2.75);for(let k=0;k<4;k++){let q=group(ai);q.rotation.z=k*PI/2;B(q,'#8a5230',0,1.6,0,.13,3.2,.1);for(let j=0;j<6;j++)B(q,j%2?'#fff7e4':'#ffd9b0',.42,.75+j*.45,.02,.75,.41,.04)}O(ai,gold,0,0,.1,.4,.4,.3);mobiles.push([i,t=>ai.rotation.z=-t*.55])
    for(let k=0;k<150;k++){let x=2.1+(k%15)*.36,z=-5.2+Math.floor(k/15)*.42,h=.62+hasard()*.2;C(a,'#d9ab45',x,.45+h/2,z,.06,h,.06);O(a,'#f6cf62',x,.5+h,z,.24,.5,.24);K(a,'#cfae4e',x+.12,.6,z,.12,.5,.12)}obst(4.6,-3.3,1.6);obst(3.1,-3.3,1.4);obst(6.2,-3.3,1.4)
    let m=person(vie,'#5b8fc0','#ffe08a');m.position.set(-.5,.45,-1.6);obst(-.5,-1.6,.5);pin(-.5,-.6,'Parler à Nola',()=>{let c=carnet(),q=c.i.length;dire(q>=12?'Nola : « Toutes les îles ? Tu navigues mieux que les goélands ! »':'Nola : « Le vent m’a parlé d’une terre '+(piste()||'au loin')+'. »')})
    coffre(4.6,1.6,35);cueillir(3.2,-.9,'Glaner des carottes','Carotte',2);palmier(-6.4,.8);rocher(-5.4,3.2,.7)
   }else if(n===10){ // Falaises blanches, nids et longue-vue.
    plateau(vie,r,i,2.4,.452,'#b7c987','#dcd9ac');for(let [x,z,t,h] of [[-2.6,-3.6,2.6,6.4],[2.7,-3.8,2.1,4.6],[-4.8,-.8,1.4,2.7]]){for(let j=0;j<6;j++)L(a,j%2?'#e9e6da':'#d6d4c8',x+.2*Math.sin(j*2),.3+h*(j+.4)/6,z,t*(1.35-j*.1),h/4.2,t*(1.3-j*.1)).rotation.y=j*1.3;O(a,'#b08a55',x,.55+h,z,1.2,.35,1.2);for(let k=0;k<3;k++)O(a,'#dff0f2',x+Math.cos(k*2.1)*.22,.75+h,z+Math.sin(k*2.1)*.22,.24,.32,.24);obst(x,z,t*.78)}
    for(let k=0;k<12;k++){let g=goeland(vie);g.scale.setScalar(1.5);mobiles.push([i,t=>{let b=t*(.32+.03*(k%4))+k*.9,d=4+(k%5)*1.7;g.position.set(Math.cos(b)*d,5.5+(k%4)*1.3+.5*Math.sin(t+k),Math.sin(b)*d-1.5);g.rotation.set(0,-b,-.25);battre(g,t,k)}])}
    let q=group(a,2.4,.45,1.2);for(let k=0;k<3;k++)C(q,wood,Math.cos(k*2.1)*.24,.5,Math.sin(k*2.1)*.24,.08,1.1,.08).rotation.set(Math.sin(k*2.1)*-.4,0,Math.cos(k*2.1)*.4);C(q,gold,0,1.2,.1,.26,1,.26).rotation.x=1.35;obst(2.4,1.2,.6);pin(2.4,2.2,'Regarder dans la longue-vue',()=>{let p=piste();dire(p?'Une terre inconnue '+p+' !':'Tu reconnais toutes les îles de l’horizon.')});coffre(4,-.8,35)
   }else{ // Bout du Monde : des arches d’os blancs et la conque des baleines.
    herbe('#7fb8a4','#c4d8b4');for(let k=0;k<6;k++)for(let s of [-1,1])for(let j=0;j<8;j++){let b=j/8*PI/2;C(a,'#fff8e6',s*2.9*Math.cos(b)*(1-k*.07),.5+3.4*Math.sin(b)*(1-k*.09),-1.2-k*1.1,.3-j*.018,.68,.3-j*.018).rotation.z=s*b}for(let k=0;k<6;k++)obst(0,-2-k,k>2?1:.01);for(let k=0;k<9;k++)O(a,'#f1e6cc',0,3.95-k*.24,-1.1-k*.75,.65,.5,.8)
    let g=group(a,2.2,.45,.8);B(g,'#a9b7b0',0,.35,0,1.1,.7,1.1);for(let k=0;k<7;k++)O(g,k%2?'#ffd2b8':'#fff0dc',-.42+k*.15,1-.05*k,0,.2+k*.1,.2+k*.1,.2+k*.1);O(g,'#ff9f94',.62,.75,.1,.3,.5,.45);obst(2.2,.8,.8)
    pin(2.2,1.8,'Souffler dans la conque',()=>{bruit('conque',.12);appel=tick+1.6;dire('Un long chant répond, tout au fond de la mer…')});coffre(-4.2,.6,80);semer(8,(x,z)=>rocher(x,z,.45,'#b9c6c0'),5);let lu=lueur('#9fe8ff',1.5);semer(30,(x,z)=>{C(a,'#5d9f7d',x,.6,z,.04,.3,.04);mesh(a,ball,lu,x,.78,z,.16,.16,.16)},3.2)
   }
   // Quelques récifs autour de chaque île.
   if(n!==1)for(let k=0;k<5;k++){let b=n+k*1.31,d=r+4.6+(k*7%4),x=Math.cos(b)*d,z=Math.sin(b)*d;if(Math.abs(x)<4&&z>0)continue;let t=.55+(k%3)*.3;L(a,['#7c8b92','#8f9b98','#6f8088'][k%3],x,.05,z,t*2.2,t*2.4,t*2);L(a,'#6fae7c',x,.05+t*.85,z,t*1.3,t*.8,t*1.2);rocs.push([u+x,v+z,t*1.25])}
   batch(a)
  })
  // Icebergs et arches de pierre au milieu de l’eau.
  let g=group(terrain);for(let [x,z,t] of [[2,-118,3],[58,-138,4.2],[12,-178,3.4],[60,-172,2.6],[-8,-150,2.4],[88,-128,2.2]]){L(g,'#cfe7fd',x,t*.35,z,t*1.7,t*1.7,t*1.4).rotation.set(.2,x,.1);L(g,'#a5d2ee',x+t*.6,t*.15,z+t*.3,t*1.1,t*1.1,t);L(g,'#8fd4e8',x,-.3,z,t*2,t*.8,t*1.7);rocs.push([x,z,t*1.05])}
  for(let [x,z,t,b] of [[-42,-52,1,.4],[118,-22,1.3,1.2],[-112,20,1.2,-.5],[20,112,1.1,.2],[-120,140,1.2,1.4],[190,120,1.3,.7]]){let q=group(g,x,0,z);q.rotation.y=b;for(let j=0;j<=10;j++){let w=j/10*PI;L(q,j%2?'#9fa79f':'#8b958f',Math.cos(w)*4*t,Math.sin(w)*5.2*t-.1,0,2*t,1.9*t,1.9*t).rotation.y=j}for(let j=3;j<8;j++){let w=j/10*PI;O(q,'#7cba6c',Math.cos(w)*4.1*t,Math.sin(w)*5.4*t+.75*t,0,1.7*t,.6*t,1.6*t)}for(let s of [-1,1])rocs.push([x+Math.cos(b)*4*t*s,z-Math.sin(b)*4*t*s,1.35*t])}
  batch(g)
 }
 const pointe=new T.ConeGeometry(.5,1,6),statue=new T.MeshStandardMaterial({color:'#e6dcc4',roughness:.9})
 let saut=-9,appel=0
 // Direction de l’île inconnue la plus proche, en mots.
 const vents=['à l’est','au sud-est','au sud','au sud-ouest','à l’ouest','au nord-ouest','au nord','au nord-est']
 function inconnue(){let m=null,d=1e9;iles.forEach(([u,v],n)=>{let l=Math.hypot(u-etat.x,v-etat.z);if(!connue(n+5)&&l<d){d=l;m=n}});return m}
 const cap8=(u,v)=>vents[Math.round(Math.atan2(v,u)/(PI/4)+8)%8]
 function piste(){let n=inconnue();return n===null?'':cap8(iles[n][0]-etat.x,iles[n][1]-etat.z)}

 // ---------- La vie marine
 const bruit=(n,v=.06)=>{let o=sons99.sortie('amb');if(o)bruits123.vie[n]?.(o,audioCtx.currentTime+.02,v)}
 function battre(g,t,k){let w=.45*Math.sin(t*(5+k%3)+k)*(Math.sin(t*.7+k)>-.2?1:.15);for(let [q,s,e] of g.userData.ailes){q.rotation.z=s*(w+.12);e.rotation.z=s*(-.2-.7*w+.25*Math.cos(t*(5+k%3)+k))}}
 function voir(id){let c=carnet();if(c.a.includes(id))return;c.a.push(id);S.money+=10;let b=betes.find(b=>b[0]===id);sons99.air('trouve');dire('Nouvelle rencontre : '+b[1]+' · +10 pièces');if(c.a.length===betes.length){S.money+=200;setTimeout(()=>dire('Toute la vie marine observée ! +200 pièces'),3200)}save()}
 let faune
 function peupler(sea){
  let g=group(sea);faune={g,dau:[],nage:[],vol:[],moi:0,pod:{t:0,etat:'loin',x:0,z:0},ba:{t:-1,attente:35},vo:{t:-1,attente:12},objets:[]}
  for(let i=0;i<6;i++){let m=dauphin(g);m.scale.setScalar(i>4?.72:1.05+.08*(i%3));m.visible=false;faune.dau.push({m,cote:i%2?1:-1,l:2.6+(i%3)*1.15,a:3.6-i*1.35,p:i*.61,x:0,z:0,cap:0,air:false})}
  faune.baleine=baleine(g);faune.baleine.visible=false
  for(let i=0;i<9;i++){let m=poissonVolant(g);m.visible=false;faune.vol.push(m)}
  let ajout=(m,genre,y,v,r)=>{m.visible=false;faune.nage.push({m,genre,y,v,r,x:1e4,z:0,cap:Math.random()*6,p:Math.random()*9})}
  for(let i=0;i<4;i++)ajout(tortue(g,1+.2*(i%2)),'tortue',-.32,.9,2);for(let i=0;i<3;i++)ajout(raie(g),'raie',-.75,1.7,3)
  for(let i=0;i<12;i++)ajout(meduse(g,i),'meduse',-.45,.25,2)
  // Bancs de petits poissons, un seul bloc par banc.
  let forme=poisson();for(let i=0;i<6;i++){let n=22,m=new T.InstancedMesh(forme,new T.MeshStandardMaterial({color:['#ffb347','#ffe066','#7fd6ff','#ff8c7a','#d9f2ff','#b9f28a'][i],roughness:.35,vertexColors:true}),n);m.frustumCulled=false;g.add(m);ajout(m,'banc',-.55,1.5,2.2)}
  for(let i=0;i<4;i++){let m=goeland(g);m.scale.setScalar(1.25);faune.objets.push({m,k:i,oiseau:true,x:0,z:0,y:6})}
  for(let i=0;i<3;i++){let m=narval(g);m.visible=false;faune.objets.push({m,k:i,narval:true})}
  // Ce que la mer apporte : tonneaux et bouteilles.
  for(let i=0;i<5;i++){let m=group(g);if(i%2)bloc().add(tube,'#7fd0b4',0,.05,0,.2,.45,.2,0,0,1.2).add(tube,'#7fd0b4',.28,.16,0,.09,.2,.09,0,0,1.2).add(tube,'#c98e55',.38,.2,0,.08,.08,.08,0,0,1.2).add(tube,'#fff4d2',0,.05,0,.1,.32,.1,0,0,1.2).mesh(m);else bloc().add(tube,'#a96a3c',0,.12,0,.62,.8,.62,0,0,1.4).add(tube,'#3e4a54',.2,.15,0,.65,.07,.65,0,0,1.4).add(tube,'#3e4a54',-.2,.09,0,.65,.07,.65,0,0,1.4).mesh(m);m.scale.setScalar(1.35);faune.objets.push({m,k:i,trouvaille:true,bouteille:!!(i%2),x:1e4,z:0,pause:0})}
 }
 const M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),P3=V(),S3=V()
 const libre=(x,z,m)=>Math.abs(x)<EX-12&&Math.abs(z)<EZ-12&&rivage(x,z)>m&&!rocs.some(([a,b,r])=>Math.hypot(x-a,z-b)<r+1.4)
 function placer(o,x,z,de,a,m,devant=null){for(let k=0;k<8;k++){let b=devant===null?Math.random()*PI*2:devant+(Math.random()-.5)*2.2,d=de+Math.random()*(a-de),X=x+Math.sin(b)*d,Z=z+Math.cos(b)*d;if(libre(X,Z,m)){o.x=X;o.z=Z;return true}}return false}
 function vivre(dt,x,z,cap,vit,voile){
  let f=faune,t=tick,s=Math.sin(cap),c=Math.cos(cap),large=voile&&rivage(x,z)>5
  // Dauphins : ils arrivent par le côté, escortent le voilier en sautant, puis replongent.
  let p=f.pod;p.t+=dt
  if(p.etat==='loin'){if(large&&vit>3&&p.t>(p.vu?26:5)){p.etat='escorte';p.t=0;p.vu=true;f.dau.forEach(d=>{d.x=x-s*13+c*d.cote*(9+d.l);d.z=z-c*13-s*d.cote*(9+d.l);d.cap=cap;d.phase=d.p})}}
  else if(p.etat==='escorte'&&(p.t>46||!voile||rivage(x,z)<2)){p.etat='adieu';p.t=0}else if(p.etat==='adieu'&&p.t>5){p.etat='loin';p.t=0}
  for(let d of f.dau){
   if(p.etat==='loin'){d.m.visible=false;continue}
   let ox=d.x,oz=d.z,av=d.a+1.6*Math.sin(t*.4+d.p*5),co=d.cote*(d.l+.7*Math.sin(t*.33+d.p*7)),X,Z
   if(p.etat==='adieu'){X=d.x+(s*.5+c*d.cote)*9;Z=d.z+(c*.5-s*d.cote)*9}
   else if(vit<1.6){let b=t*.55*d.cote+d.p*2;X=x+Math.cos(b)*(4.4+d.l*.4);Z=z+Math.sin(b)*(4.4+d.l*.4)}
   else{X=x+s*av+c*co;Z=z+c*av-s*co}
   let k=1-Math.exp(-dt*(p.etat==='adieu'?.8:1.5)),mx=(X-d.x)*k+(p.etat==='escorte'?s*vit*dt*(1-k):0),mz=(Z-d.z)*k+(p.etat==='escorte'?c*vit*dt*(1-k):0),l=Math.hypot(mx,mz),mm=16*dt;if(l>mm){mx*=mm/l;mz*=mm/l}
   // Chacun garde sa place : deux dauphins ne se traversent pas.
   for(let e of f.dau)if(e!==d){let X=d.x-e.x,Z=d.z-e.z,q=Math.hypot(X,Z)||.01;if(q<2.6){mx+=X/q*(2.6-q)*2.4*dt;mz+=Z/q*(2.6-q)*2.4*dt}}
   if(rivage(d.x+mx,d.z+mz)>.9){d.x+=mx;d.z+=mz}
   let v=Math.hypot(d.x-ox,d.z-oz)/Math.max(dt,.001);if(v>.4){let a=Math.atan2(d.x-ox,d.z-oz)-d.cap;d.cap+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*6)}
   // Une nage sous l’eau, puis un bond : montée, sommet, plongeon, le museau toujours dans le sens de l’arc.
   d.phase+=dt/3.1;let w=d.phase%1,h=houle(d.x,d.z),haut=1.55+.5*Math.sin(d.p*9+Math.floor(d.phase)*2),y,tang
   if(w>.62&&p.etat!=='adieu'){let u=(w-.62)/.38;y=h-.75+(haut+.75)*4*u*(1-u);tang=(haut+.75)*4*(1-2*u)/(.38*3.1)}else{y=h-.72-.18*Math.sin(w/.62*PI)-(p.etat==='adieu'?p.t*.5:0);tang=.35*Math.cos(w/.62*PI*2)}
   d.m.visible=p.etat!=='adieu'||p.t<3.5;d.m.position.set(d.x,y,d.z);d.m.rotation.set(-Math.atan2(tang,Math.max(5.2,v)),d.cap,d.cote*.12*Math.sin(t*.8+d.p),'YXZ');d.m.userData.queue.rotation.x=.42*Math.sin(t*9+d.p*8)
   let air=y>h+.1;if(air!==d.air){d.air=air;gicler(d.x,d.z,air?10:18,air?2:2.9,.3);rond(d.x,d.z,air?1:1.8);if(!air){if(Math.random()<.4)bruit('plouf',.05)}else{if(Math.random()<.22)bruit('dauphin',.045);voir('dauphin')}}
  }
  // Baleine : souffle, dos rond, queue levée. La conque la fait sauter.
  let b=f.ba,m=f.baleine;if(appel&&t>appel){appel=0;b.t=0;b.saut=true;b.x=x+3;b.z=z+13;let q={};for(let k=0;k<30;k++){let e=k*.4,X=x+Math.sin(e)*(11+k*.4),Z=z+Math.cos(e)*(11+k*.4);if(rivage(X,Z)>7){b.x=X;b.z=Z;break}}b.cap=Math.atan2(x-b.x,z-b.z)+PI/2;bruit('baleine',.1)}
  if(b.t<0){m.visible=false;if(large&&(b.attente-=dt)<0){let q={};b.attente=12;if(placer(q,x,z,20,30,9,cap)){Object.assign(b,{t:0,saut:Math.random()<.3,x:q.x,z:q.z,cap:cap+(Math.random()-.5)*1.4,vu:false});bruit('baleine',.075)}}}
  else{
   b.t+=dt;let D=b.saut?6.2:15,u=b.t/D,h=houle(b.x,b.z),bs=Math.sin(b.cap),bc=Math.cos(b.cap),vb=b.saut?2.4:1.7;if(rivage(b.x+bs*6,b.z+bc*6)>5){b.x+=bs*vb*dt;b.z+=bc*vb*dt}
   let y,rx;if(b.saut){let w=clamp((u-.12)/.5,0,1);y=h-5.6+9*Math.sin(PI*w);rx=-1.15*Math.cos(PI*w)-.12;if(w>=1)y=h-6;if(w>.06&&!b.s1){b.s1=1;gicler(b.x,b.z,50,6.5,1.6);rond(b.x,b.z,4)}if(w>.86&&!b.s2){b.s2=1;gicler(b.x,b.z,90,7.5,2.6);rond(b.x,b.z,7);bruit('vague',.16)}}
   else{y=h-3.4+2.75*lisse(0,.18,u)*(1-lisse(.78,1,u)*1.1)+.18*Math.sin(b.t*1.1);rx=.10*Math.sin(b.t*1.1)+.62*lisse(.72,.92,u);if(u>.2&&u<.66&&b.t%3.4<.75&&Math.random()<dt*46)gicler(b.x+bs*2.6,b.z+bc*2.6,4,6.4,.14,h+1.2);if(b.t%3.4<dt&&u>.2&&u<.66)bruit('souffle',.09)}
   m.visible=true;m.position.set(b.x,y,b.z);m.rotation.set(rx,b.cap,b.saut?.5*u:0,'YXZ');m.userData.queue.rotation.x=.3*Math.sin(b.t*1.6)-.5*lisse(.74,.95,u);if(Math.hypot(b.x-x,b.z-z)<34&&u>.25)voir('baleine')
   if(u>=1){b.t=-1;b.s1=b.s2=0;b.attente=45+Math.random()*40}
  }
  // Poissons volants : une volée rase les vagues en travers de la route.
  let o=f.vo;if(o.t<0){for(let v of f.vol)v.visible=false;if(large&&vit>4&&(o.attente-=dt)<0){Object.assign(o,{t:0,x:x+s*15-c*9,z:z+c*15+s*9,s:c+s*.25,c:-s+c*.25,attente:18+Math.random()*20})}}
  else{o.t+=dt;f.vol.forEach((v,i)=>{let u=(o.t-i*.13)/1.9,q=o.t*8.5-(i%3)*.9,e=(i%4-1.5)*1.15,X=o.x+o.s*q+o.c*e,Z=o.z+o.c*q-o.s*e;v.visible=u>0&&u<1;if(!v.visible)return;if(!v.userData.v)gicler(X,Z,5,1.6,.15);v.userData.v=1;v.position.set(X,houle(X,Z)+1.35*Math.sin(PI*u)-.1,Z);v.rotation.set(-.6*Math.cos(PI*u),Math.atan2(o.s,o.c),.12*Math.sin(t*20+i),'YXZ');if(u>.93){v.userData.v=0;if(Math.random()<.5)rond(X,Z,.7)}});if(o.t>1)voir('volant');if(o.t>3.4){o.t=-1;f.vol.forEach(v=>v.userData.v=0)}}
  // Sous la surface : bancs, tortues, raies et méduses se promènent autour du bateau.
  let nuit=1-U.jour.value
  for(let q of f.nage){
   let d=Math.hypot(q.x-x,q.z-z);if(d>34){q.m.visible=false;if((q.att=(q.att??Math.random())-dt)<0){q.att=.6;let assez=q.genre!=='meduse'||nuit>.4||q.p<2.2;if(assez&&placer(q,x,z,d>90?5:22,31,q.r,voile&&vit>3?cap:null)){q.cap=Math.random()*6}else q.x=1e4}continue}
   q.m.visible=true;q.cap+=.35*Math.sin(t*.3+q.p)*dt;let X=q.x+Math.sin(q.cap)*q.v*dt,Z=q.z+Math.cos(q.cap)*q.v*dt;if(rivage(X,Z)<q.r-.4)q.cap+=dt*2.6;else{q.x=X;q.z=Z}
   let y=houle(q.x,q.z)+q.y;q.m.position.set(q.x,y,q.z)
   if(q.genre==='tortue'){q.m.rotation.set(.08*Math.sin(t+q.p),q.cap,0);if(Math.sin(t*.25+q.p)>.8)q.m.position.y+=.26;for(let [w,e] of q.m.userData.pattes){w.rotation.z=e*.5*Math.sin(t*2.2+q.p);w.rotation.y=e*.3*Math.cos(t*2.2+q.p)}}
   else if(q.genre==='raie'){q.m.rotation.set(0,q.cap,.16*Math.sin(t*.5+q.p));q.m.userData.flex.z=.2;q.m.userData.flex.w=t*2+q.p}
   else if(q.genre==='meduse'){let k=.5+.5*Math.sin(t*2+q.p);q.m.scale.set(1+.12*k,1-.16*k,1+.12*k);q.m.position.y+=.1*k;q.m.rotation.z=.15*Math.sin(t*.6+q.p)}
   else{q.m.rotation.set(0,q.cap,0);for(let i=0;i<22;i++){let a=i*2.4,r=.35+.17*i**.7*(1+.12*Math.sin(t+i));P3.set(Math.cos(a)*r,-.12*(i%4)+.06*Math.sin(t*2+i),Math.sin(a)*r*1.4);E.set(0,.35*Math.sin(t*8+i),0);S3.setScalar(.85+.3*(i%3)/2);q.m.setMatrixAt(i,M4.compose(P3,Q.setFromEuler(E),S3))}q.m.instanceMatrix.needsUpdate=true}
   if(q.genre!=='banc'&&d<8)voir(q.genre)
  }
  for(let q of f.objets){let g=q.m
   if(q.oiseau){let k=q.k,a=t*.22*(k%2?1:-1)+k*1.7,d=7+k*2.2,X=x+Math.cos(a)*d+s*2,Z=z+Math.sin(a)*d+c*2,e=1-Math.exp(-dt*1.4),ox=q.x,oz=q.z;if(Math.hypot(X-q.x,Z-q.z)>70){q.x=X;q.z=Z}q.x+=(X-q.x)*e;q.z+=(Z-q.z)*e;g.visible=voile;g.position.set(q.x,6.4+k*.9+.4*Math.sin(t*.9+k),q.z);if(Math.hypot(q.x-ox,q.z-oz)>.002)g.rotation.set(0,Math.atan2(q.x-ox,q.z-oz),.2*Math.sin(t*.7+k));battre(g,t,k);if(voile&&(f.moi+=dt)>50)voir('goeland')}
   else if(q.narval){let [u,v,r]=iles[1],a=t*.09+q.k*2.1,d=r+13+q.k*1.6,X=u+Math.cos(a)*d,Z=v+Math.sin(a)*d*.9,l=Math.hypot(X-x,Z-z);g.visible=l<130;if(g.visible){let w=Math.sin(t*.75+q.k*2);g.position.set(X,houle(X,Z)-.42+.5*w,Z);g.rotation.set(-.28*Math.cos(t*.75+q.k*2),-a,0,'YXZ');g.userData.queue.rotation.x=.3*Math.sin(t*4);if(w>.9&&Math.random()<dt*3){rond(X,Z,1.4);gicler(X,Z,6,2.4,.3)}if(l<14)voir('narval')}}
   else{let l=Math.hypot(q.x-x,q.z-z);if(q.pause>t){g.visible=false;continue}if(l>75){g.visible=false;if((q.att=(q.att||0)-dt)<0){q.att=1;placer(q,x,z,24,60,4,voile&&vit>3?cap:null)}continue}
    g.visible=true;let y=houle(q.x,q.z);g.position.set(q.x,y,q.z);g.rotation.set(.16*Math.sin(t*1.3+q.k),q.k+.2*Math.sin(t*.4),.18*Math.sin(t*1.1+q.k*2))
    if(voile&&l<2.3){q.pause=t+45;q.x=1e4;gicler(x+s*2,z+c*2,8,2,.3);sons99.air('trouve');let pi=q.bouteille&&piste();if(pi){S.money+=5;dire('Un message dans la bouteille : « Terre '+pi+' ! »')}else{let [o,n]=[['Bois',2],['Baies',2],['Graine',1],['Poisson',1]][Math.floor(Math.random()*4)];S.bag[o]=(S.bag[o]||0)+n;dire('Repêché : +'+n+' '+o)}save()}}
  }
  // Près de la banquise, les phoques se laissent observer depuis le bateau.
  if(voile&&Math.hypot(x-iles[1][0],z-iles[1][1])<iles[1][2]+11)voir('phoque')
 }

 // ---------- Lumière du jour, reflets et caméra
 const etat={x:0,z:0,k:0,cap:0,dome:null,miroir:null},A=new T.Color(),Bc=new T.Color(),vers=(v,a,b,c,j,g)=>{A.set(b).lerp(Bc.set(a),j).lerp(Bc.set(c),g);let h=A.clone().convertLinearToSRGB();v.set(h.r,h.g,h.b);return h}
 function lumiere(sea,sable){
  let h=S.clock%1440,j=lisse(300,420,h)*(1-lisse(1140,1260,h)),g=Math.max(0,1-Math.abs(h-385)/85,1-Math.abs(h-1150)/95);g=Math.min(1,g*1.25)*(.35+.65*j)
  U.t.value=opts.fx===false?0:tick;U.jour.value=j;U.dore.value=g;vers(U.zenith.value,'#3f9fe4','#0e1c44','#6d86c4',j,g*.8);vers(U.horizon.value,'#cdf0f3','#2b4370','#ffc79a',j,g*.85)
  let jour=h>330&&h<1215,a=jour?(h-330)/885*PI:((h+1440-1215)%1440)/555*PI;U.soleil.value.set(Math.cos(a)*.9,Math.max(.1,Math.sin(a)*(jour?.8:.6)),-.5).normalize()
  sea.fog.color.setRGB(U.horizon.value.x,U.horizon.value.y,U.horizon.value.z,T.SRGBColorSpace)
  etat.hemi.intensity=.75+.96*j;etat.hemi.color.set('#8fa6ea').lerp(Bc.set('#fff9df'),j);etat.sol.intensity=.55+1.49*j;etat.sol.color.set('#a9bcff').lerp(Bc.set('#ffedc4'),j).lerp(Bc.set('#ffb067'),g*.6)
  let t=Bc.set('#4d5f94').lerp(A.set('#ffffff'),j).lerp(A.set('#ffdcc0'),g*.6);teinte.color.copy(t);for(let m of sable)m.color.copy(t);for(let c in unis)unis[c].color.set(c).multiply(t)
  for(let m of brillants)m.emissiveIntensity=Math.max(m.userData.min||.12,m.userData.f*(1-j));for(let s of halos)s.material.opacity=.7*(1-j)
 }
 function installer(sea,terrain,hemi,sol,isl){
  iles78=isl;Object.assign(etat,{hemi,sol});U.riv.value=imageRivage();sea.fog=new T.Fog('#cdf0f3',70,230)
  let g=disque(),f=new T.Mesh(g,fond()),o=new T.Mesh(g,surface());for(let m of [f,o]){m.frustumCulled=false;terrain.add(m)}o.renderOrder=2;etat.eau=[f,o]
  let d=new T.Mesh(new T.SphereGeometry(400,32,20),voute());d.frustumCulled=false;d.renderOrder=-9;terrain.add(d);etat.dome=d
  effets(sea);peupler(sea)
 }
 // La scène vue de dessous l’eau, à moitié de la définition, pour les reflets du bateau, des îles et des dauphins.
 const mir={cam:new T.PerspectiveCamera(),plan:new T.Plane(),v4:new T.Vector4(),q:new T.Vector4()}
 function refleter(sea,cam,caches){
  let on=opts.fx!==false&&!eco63()&&!where_;U.mirOn.value=on?1:0;if(!on)return
  // Sur téléphone, un reflet sur deux images suffit.
  if(coarse63&&etat.miroir&&(mir.n=!mir.n))return
  let k=coarse63?.36:.5,w=Math.round(R.domElement.width*k),h=Math.round(R.domElement.height*k);if(!etat.miroir){etat.miroir=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType});etat.miroir.isXRRenderTarget=true;etat.miroir.texture.colorSpace=T.SRGBColorSpace}else if(etat.miroir.width!==w||etat.miroir.height!==h)etat.miroir.setSize(w,h)
  let v=mir.cam,Y=.05,dir=cam.getWorldDirection(P3).clone();v.position.set(cam.position.x,2*Y-cam.position.y,cam.position.z);v.up.set(0,1,0).applyQuaternion(cam.quaternion);v.up.y*=-1;v.lookAt(v.position.x+dir.x,v.position.y-dir.y,v.position.z+dir.z);v.updateMatrixWorld();v.projectionMatrix.copy(cam.projectionMatrix)
  U.mirM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse)
  // On coupe tout ce qui est sous l’eau (plan proche oblique).
  mir.plan.set(P3.set(0,1,0),-Y+.03).applyMatrix4(v.matrixWorldInverse);let c=mir.v4.set(mir.plan.normal.x,mir.plan.normal.y,mir.plan.normal.z,mir.plan.constant),e=v.projectionMatrix.elements,q=mir.q;q.x=(Math.sign(c.x)+e[8])/e[0];q.y=(Math.sign(c.y)+e[9])/e[5];q.z=-1;q.w=(1+e[10])/e[14];c.multiplyScalar(2/c.dot(q));e[2]=c.x;e[6]=c.y;e[10]=c.z+1;e[14]=c.w;v.projectionMatrixInverse.copy(v.projectionMatrix).invert()
  let l=[...etat.eau,etat.dome,gouttes.o,sillage.o,...ronds,...faune.nage.map(q=>q.m),...caches].map(o=>[o,o.visible]),bg=sea.background,cc=R.getClearColor(new T.Color()),ca=R.getClearAlpha(),au=R.shadowMap.autoUpdate;for(let [o] of l)o.visible=false;sea.background=null;R.setClearColor(0,0);R.shadowMap.autoUpdate=false
  R.setRenderTarget(etat.miroir);R.clear();R.render(sea,v);R.setRenderTarget(null);R.setClearColor(cc,ca);R.shadowMap.autoUpdate=au;sea.background=bg;for(let [o,b] of l)o.visible=b;U.mir.value=etat.miroir.texture
 }
 let where_=false
 // À terre, la vue plongeante du port ; en mer, la caméra descend derrière la poupe jusqu’à voir l’horizon.
 function cadrer(cam,dt,x,z,cap,vit,voile,zoom,couper){
  let a=innerWidth/innerHeight,but=voile?1:0;etat.k=couper?but:etat.k+clamp(but-etat.k,-dt/1.5,dt/1.5);let k=lisse(0,1,etat.k),m=(x_,y)=>x_+(y-x_)*k
  let ec=Math.atan2(Math.sin(cap-etat.cap),Math.cos(cap-etat.cap));if(couper||k<.01)etat.cap=voile&&couper?cap:Math.abs(ec)>9?0:k<.01?PI:etat.cap;else if(voile)etat.cap+=Math.atan2(Math.sin(cap-etat.cap),Math.cos(cap-etat.cap))*Math.min(1,dt*(k<1?2.6:1.55))
  let fov=m(12,a<1?64:52)+k*Math.min(4,vit*.4),haut=Math.max(9.4,5.25/a)*zoom,dT=haut/Math.tan(6*PI/180),dM=(a<1?12.5:11.4)*Math.sqrt(zoom),d=Math.exp(m(Math.log(dT),Math.log(dM))),pen=m(.918,.27),b=voile||k>.01?etat.cap:PI,lac=PI+Math.atan2(Math.sin(b-PI),Math.cos(b-PI))*k
  let y=m(.6,1.9),s=Math.sin(lac),c=Math.cos(lac),av=m(0,1.5);cam.fov=fov;cam.aspect=a;cam.near=Math.max(.3,d*.32*(1-k)+.3);cam.far=900;cam.position.set(x+s*av-s*Math.cos(pen)*d,y+Math.sin(pen)*d,z+c*av-c*Math.cos(pen)*d);cam.up.set(0,1,0);cam.lookAt(x+s*av,y,z+c*av);cam.updateProjectionMatrix();cam.updateMatrixWorld()
  U.brume.value.set(d+60,d+235);U.centre.value.set(x,z);etat.dome.position.copy(cam.position)
  return d
 }
 function cadreMer(sea,cam,dt,o){
  Object.assign(etat,{x:o.x,z:o.z});where_=false;lumiere(sea,o.sable);let d=cadrer(cam,dt,o.x,o.z,o.cap,o.vit,o.voile,o.zoom,o.couper);sea.fog.near=d+60;sea.fog.far=d+235
  for(let i=5;i<reperes.length;i++){let [u,v]=iles[i-5];reperes[i].visible=Math.hypot(u-o.x,v-o.z)<275}
  for(let [i,f] of mobiles)if(reperes[i].visible&&Math.hypot(iles[i-5][0]-o.x,iles[i-5][1]-o.z)<110)f(tick)
  flotter(o.ship,o.sx,o.sz,o.scap,o.vit,o.vire,dt);vivre(dt,o.x,o.z,o.cap,o.vit,o.voile);majEffets(dt,o.x,o.z,o.cap,o.vit,o.voile)
  // Une île se découvre en s’en approchant.
  iles.forEach(([u,v,r,nom],n)=>{if(!connue(n+5)&&Math.hypot(u-o.x,v-o.z)<r+15){let c=carnet();c.i.push(n);S.money+=20;save();sons99.air('medaille');annoncer(nom,c.i.length);if(c.i.length===iles.length){S.money+=300;S.bag.Cristal+=5;save();setTimeout(()=>dire('Toutes les îles découvertes ! +300 pièces et 5 cristaux'),4200)}}})
 }

 // ---------- Carnet de voyage et annonces
 let titre;{let s=document.createElement('style');s.textContent='#terre143{position:absolute;left:50%;top:9%;transform:translate(-50%,0);text-align:center;color:#fffaf0;pointer-events:none;text-shadow:0 2px 14px #0b3440cc,0 1px 2px #0b3440;opacity:0;transition:opacity .7s;width:92vw}#terre143.la{opacity:1}#terre143 b{display:block;font:700 clamp(28px,6vw,54px) Georgia,serif}#terre143 span{font:700 15px system-ui}.carnet143{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px;margin:8px 0 18px}.carnet143 div{background:#fff8e4;border:1px solid #e2cf9e;border-radius:14px;padding:10px 12px;text-align:left}.carnet143 b{display:block;color:#22524c}.carnet143 small{color:#6b6a58}.carnet143 .non143{background:#e9ecdf;border-style:dashed}.carnet143 .non143 b{color:#7f8a80}';document.head.append(s);}
 function annoncer(nom,n){
  if(!titre){titre=document.createElement('div');titre.id='terre143';$('mer78').append(titre)}
  titre.innerHTML='<span>TERRE EN VUE</span><b>'+nom+'</b><span>Île '+n+' sur '+iles.length+' · +20 pièces</span>';titre.classList.add('la');clearTimeout(annoncer.t);annoncer.t=setTimeout(()=>titre.classList.remove('la'),4200)
 }
 function ouvrirCarnet(){
  let c=carnet(),loin=(u,v)=>{let l=Math.hypot(u-etat.x,v-etat.z);return l<70?'Tout près':l<150?'Au large':'Très loin'}
  show('Carnet de voyage','<h3>Îles découvertes · '+c.i.length+' sur '+iles.length+'</h3><div class="carnet143">'+iles.map(([u,v,,nom],n)=>{let ou=loin(u,v)+', '+cap8(u-etat.x,v-etat.z);return c.i.includes(n)?'<div><b>'+nom+'</b><small>'+ou+'</small></div>':'<div class="non143"><b>Terre inconnue</b><small>'+ou+'</small></div>'}).join('')+'</div><h3>Vie marine · '+c.a.length+' sur '+betes.length+'</h3><div class="carnet143">'+betes.map(([id,nom,ou])=>(c.a.includes(id)?'<div>':'<div class="non143">')+'<b>'+(c.a.includes(id)?nom:'À observer')+'</b><small>'+ou+'</small></div>').join('')+'</div>'+btn('Reprendre la mer',closeUI,'green'))
 }
 api={modeles:{dauphin,baleine,narval,tortue,raie,phoque,manchot,goeland,poissonVolant,poisson:p=>p.add(new T.Mesh(poisson(),nacre)),meduse,voilier},iles,EX,EZ,connue,rivage,houle,voilier,construire,installer,cadreMer,refleter,ouvrirCarnet,voir,inconnue,rocs,gicler,peindre:()=>U,get saut(){let u=(tick-saut)/1.5;return u>0&&u<1?3.1*4*u*(1-u):0},lier(o){dire=o.dire;api.tresor=o.tresor;api.soigner=o.soigner},forcer(n){if(n==='baleine'){faune.ba.attente=0;faune.ba.t=-1}if(n==='dauphin'){faune.pod.t=99}if(n==='volant')faune.vo.attente=0},get faune(){return faune},etat}
 return api
})()
