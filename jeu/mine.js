// La carrière des lucioles : une vraie mine. La terre s’enlève à la pelle, la roche se casse à la pioche,
// et tout reste arrondi : le terrain est une matière continue, pas un empilement de cubes.
const mine110=(()=>{
 const T=THREE,W=64,H=56,SOL=40,W2=W*W,ID=(x,y,z)=>x+z*W+y*W*W,borne=(x,y,z)=>x>=0&&x<W&&z>=0&&z<W&&y>=0&&y<H
 // nom, dureté (s), teinte, lumière, son. Les numéros sont ceux des parties déjà gardées : ne pas les changer.
 const BLOCS={1:['Grès',.75,'#a98a6d',0,'pierre'],2:['Schiste',1.05,'#7b8096',0,'pierre'],3:['Basalte',1.5,'#565472',0,'pierre'],4:['Cuivre',1.25,'#f08a4e',0,'minerai'],5:['Fer',1.6,'#c9dbe0',0,'minerai'],6:['Or',2,'#ffc62e',0,'minerai'],7:['Jade',2.4,'#46e6b6',5,'minerai'],8:['Améthyste',3,'#c787ff',6,'minerai'],9:['Étoile bleue',3.8,'#5cd2ff',9,'minerai'],10:['Socle',Infinity,'#3a3546',0,'pierre'],11:['Terre',.38,'#7c5b43',0,'terre'],12:['Mousse',.45,'#6f9a45',0,'terre'],13:['Bois',.85,'#8d5c34',0,'bois'],14:['Feuilles',.18,'#5fa845',0,'feuille'],15:['Planches',.7,'#c48d4e',0,'bois'],16:['Sable',.36,'#dcc184',0,'terre'],18:['Coffre',.9,'#b9742f',0,'bois'],19:['Torche',.05,'#ffc45c',14,'bois'],20:['Torche',.05,'#ffc45c',14,'bois'],21:['Torche',.05,'#ffc45c',14,'bois'],22:['Torche',.05,'#ffc45c',14,'bois'],23:['Torche',.05,'#ffc45c',14,'bois'],24:['Lanterne',.4,'#ffe08a',15,'bois'],25:['Dynamite',.2,'#d9483b',0,'bois'],26:['Briques',1.2,'#a85a48',0,'pierre'],27:['Verre',.25,'#bfeaf2',0,'verre'],28:['Racine',.5,'#7d5230',0,'bois'],29:['Souvenir enfoui',.7,'#a9743c',0,'terre']}
 const torche=b=>b>=19&&b<=23,ROCHE=new Uint8Array(32),MATIERE=new Uint8Array(32),RVB=[];for(let b of [1,2,3,4,5,6,7,8,9,10])ROCHE[b]=1;for(let b of [1,2,3,4,5,6,7,8,9,10,11,12,14,16,28,29])MATIERE[b]=1
 {let c=new T.Color();for(let b=0;b<32;b++){c.set(BLOCS[b]?.[2]||'#000').convertLinearToSRGB();let k=b>=4&&b<=9?new T.Color(b<7?'#8a7f86':'#5b5877').convertLinearToSRGB().lerp(c,.34):c.clone();if(b===29)k.set('#7c5b43').convertLinearToSRGB();RVB[b]=[k.r*255,k.g*255,k.b*255]}}
 const estMatiere=b=>MATIERE[b]===1,plein=b=>b&&!torche(b)
 // --- Formes : chaque sommet porte sa teinte, sa matière et sa lumière, donc une seule matière graphique suffit pour toute la mine
 const uni={detail:{value:null},relief:{value:null},jour:{value:new T.Color('#ffffff')},ciel:{value:new T.Color('#120d14')},temps:{value:0},force:{value:new T.Vector4(0,0,0,1)},brume:{value:.02},choc:{value:new T.Vector4(0,-99,0,0)},frontale:{value:1}}
 const VS='in vec3 teinte;in vec4 trait;in vec4 lum;in vec4 cap;out vec3 vT;out vec4 vR,vL;out vec3 vC,vP,vW,vN;void main(){vT=teinte;vR=trait;vL=lum;vC=cap.xyz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vec4 p=viewMatrix*w;vP=p.xyz;gl_Position=projectionMatrix*p;}'
 const FS=`uniform sampler2D detail,relief;uniform vec3 jour,ciel;uniform float temps,brume,frontale;uniform vec4 force,choc;in vec3 vT;in vec4 vR,vL;in vec3 vC,vP,vW,vN;out vec4 sortie;
 vec4 lire(sampler2D t,vec3 p,vec3 k){
 #ifdef MODESTE
  return k.y>max(k.x,k.z)?texture(t,p.xz):k.x>k.z?texture(t,p.zy):texture(t,p.xy);
 #else
  return texture(t,p.xz)*k.y+texture(t,p.zy)*k.x+texture(t,p.xy)*k.z;
 #endif
 }
 void main(){
  vec3 n=normalize(vN),k=pow(abs(n),vec3(5.));k/=k.x+k.y+k.z;float roche=vR.x,lisse=vR.w,d=length(vP);
  vec3 c=pow(vT,vec3(2.2));float h=.5;
  if(lisse<.9){
   vec4 g=lire(detail,vW*.23,k),f=lire(detail,vW*.071+.37,k),r=lire(relief,vW*.115+vec3(.1,.2,.3),k),q=lire(relief,vW*.41,k);
   float terre=(g.g-.5)*1.5+(q.r-.5)*.55,caillou=smoothstep(.68,.82,g.g),arete=smoothstep(.55,.95,r.g);
   float pierre=(r.r-.5)*1.1+(q.r-.5)*.8-arete*.34,bande=sin(vW.y*4.6+(r.b-.5)*7.+vW.x*.25)*.5+.5;
   float force_=1.-smoothstep(9.,30.,d);
   h=mix((g.g-.5)*.8+(q.r-.5)*.3,(q.r-.5)*.8+(q.g-.5)*.3+(r.r-.5)*.25,roche)*smoothstep(.5,3.,d);
   vec3 t=c*(1.+terre*1.05+(f.b-.5)*.7);t=mix(t,vec3(.42,.36,.31)*(.7+g.g*.5),caillou*.42*(1.-step(.25,c.g-c.r)));
   vec3 p=c*(1.+pierre*.95+(f.b-.5)*.8);p*=mix(1.,.76+.42*bande,vR.y>.01&&vR.y<.2?1.:0.);
   c=mix(t,p,roche)*mix(1.,.94,force_);
   // La pierre se fend autour du dernier coup.
   float dc=distance(vW,choc.xyz);if(choc.w>.01&&dc<1.25){float fe=smoothstep(.36,.02,abs(q.g-.62)+abs(r.r-.5)*.5)*smoothstep(1.15,.1,dc/max(choc.w,.2))*roche;c*=1.-.86*fe;h-=fe*.8;}
   // Relief tiré de la même matière.
   vec3 dx=dFdx(vW),dy=dFdy(vW);vec3 a=cross(dy,n),b=cross(n,dx);float det=dot(dx,a);vec3 gr=sign(det)*(dFdx(h)*a+dFdy(h)*b);n=normalize(abs(det)*n-gr*.17*force_*(1.-lisse));
  }else c*=.93+.14*texture(relief,vW.xz*.7+vW.y*.5).r;
  float s=mix(vL.x,force.x,force.z),fe=mix(vL.y,force.y,force.z);
  vec3 cap=vC;float lc=length(cap);float sens=lc>.08?.34+1.02*max(0.,dot(n,cap/lc)*.72+.28):.86;
  vec3 V=normalize(cameraPosition-vW);
  vec3 l=jour*pow(s,1.9)*(.55+.75*max(0.,n.y*.75+.25))+vec3(1.62,1.16,.74)*pow(fe,1.35)*sens*(.95+.05*sin(temps*8.+vW.x*.7+vW.z*.4));
  l+=mix(vec3(.068,.058,.068),vec3(.09,.084,.115),n.y*.5+.5);
  // La lampe du chapeau : un cône chaud qui suit le regard.
  float cone=smoothstep(.72,.985,-vP.z/max(d,.01))*.95+.28;l+=vec3(1.35,1.1,.82)*frontale*cone*(.35+.65*max(0.,dot(n,V)))/(1.+d*d*.055)*(1.-.75*max(s,fe*.55));
  c*=l*vL.z*force.w;
  float br=vR.z;if(br>.02){vec3 R=reflect(-V,n);float e=pow(max(0.,dot(R,V)),22.)+.5*pow(max(0.,dot(R,normalize(vec3(.3,.9,.2)))),12.);c+=(vec3(1.,.92,.8)*.55+pow(vT,vec3(2.2)))*e*br*(.25+l*.6);}
  float em=vR.y>.2?vR.y:0.;c+=pow(vT,vec3(2.2))*em*(.72+.14*sin(temps*1.7+vW.y*2.+vW.x));
  float f=1.-exp(-pow(d*brume,1.6));c=mix(c,ciel,f);sortie=linearToOutputTexel(vec4(c,1.));
 }`
 const matiere=u=>{let m=new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:u,vertexShader:VS,fragmentShader:FS,side:T.FrontSide});if(globalThis.modeste110)m.defines={MODESTE:''};return m}
 const mBloc=matiere(uni),mObjet=matiere({...uni,force:{value:new T.Vector4(1,1,1,1)},frontale:{value:0}}),mIcone=matiere({...uni,force:{value:new T.Vector4(.86,.42,1,1)},frontale:{value:0},brume:{value:0},temps:{value:0}})
 // Établi : assemble des formes dans une seule géométrie.
 function etabli(){
  let nv=0,ni=0,cv=2048,P=new Float32Array(cv*3),N=new Int8Array(cv*4),C=new Uint8Array(cv*4),R=new Uint8Array(cv*4),L=new Uint8Array(cv*4),D=new Int8Array(cv*4),I=new Uint32Array(6144)
  const plus=(a,n)=>{let b=new a.constructor(n);b.set(a);return b}
  function place(v,i){if(nv+v>cv){cv=Math.max(cv*2,nv+v);P=plus(P,cv*3);N=plus(N,cv*4);C=plus(C,cv*4);R=plus(R,cv*4);L=plus(L,cv*4);D=plus(D,cv*4)}if(ni+i>I.length)I=plus(I,Math.max(I.length*2,ni+i))}
  function sommet(x,y,z,nx,ny,nz,c,t,s,f,ao,dx,dy,dz){let a=nv*3,b=nv*4;P[a]=x;P[a+1]=y;P[a+2]=z;N[b]=nx*127;N[b+1]=ny*127;N[b+2]=nz*127;C[b]=c[0];C[b+1]=c[1];C[b+2]=c[2];R[b]=t[0];R[b+1]=t[1];R[b+2]=t[2];R[b+3]=t[3];L[b]=s;L[b+1]=f;L[b+2]=ao;D[b]=dx*127;D[b+1]=dy*127;D[b+2]=dz*127;return nv++}
  const nm=new T.Matrix3(),e={place,sommet,get n(){return nv},vider(){nv=ni=0},face(a,b,c){I[ni++]=a;I[ni++]=b;I[ni++]=c},
   // l : [ciel, feu, dx, dy, dz] ou une fonction (x,y,z) qui le rend
   poser(q,m,c,t,l){place(q.n,q.i.length);let a=m.elements,o=nm.getNormalMatrix(m).elements,b=nv;for(let k=0;k<q.n;k++){let x=q.p[k*3],y=q.p[k*3+1],z=q.p[k*3+2],u=q.q[k*3],v=q.q[k*3+1],w=q.q[k*3+2],X=a[0]*x+a[4]*y+a[8]*z+a[12],Y=a[1]*x+a[5]*y+a[9]*z+a[13],Z=a[2]*x+a[6]*y+a[10]*z+a[14],nx=o[0]*u+o[3]*v+o[6]*w,ny=o[1]*u+o[4]*v+o[7]*w,nz=o[2]*u+o[5]*v+o[8]*w,j=Math.hypot(nx,ny,nz)||1,g=typeof l==='function'?l(X,Y,Z):l;sommet(X,Y,Z,nx/j,ny/j,nz/j,c,t,g[0],g[1],255,g[2]||0,g[3]||0,g[4]||0)}for(let k=0;k<q.i.length;k++)I[ni++]=b+q.i[k]},
   fin(){if(!ni)return null;let g=new T.BufferGeometry(),A=(n,a,k,o,j)=>g.setAttribute(n,new T.BufferAttribute(a.slice(0,nv*k),k,o));A('position',P,3,false);A('normal',N,4,true);A('teinte',C,4,true);A('trait',R,4,true);A('lum',L,4,true);A('cap',D,4,true);g.setIndex(new T.BufferAttribute(nv<65536?new Uint16Array(I.subarray(0,ni)):I.slice(0,ni),1));g.computeBoundingSphere();return g}}
  return e
 }
 const souder=g=>{let p=g.attributes.position,m=new Map(),P=[],I=[];for(let k=0;k<p.count;k++){let c=[p.getX(k),p.getY(k),p.getZ(k)].map(v=>Math.round(v*1e4)),q=c.join();if(!m.has(q)){m.set(q,P.length/3);P.push(...c.map(v=>v/1e4))}I.push(m.get(q))}let n=new T.BufferGeometry();n.setAttribute('position',new T.Float32BufferAttribute(P,3));n.setIndex(I);return n}
 const modele=(g,facettes)=>{if(facettes){g=g.index?g.toNonIndexed():g;g.computeVertexNormals()}let p=g.attributes.position,q=g.attributes.normal,i=g.index?Array.from(g.index.array):Array.from({length:p.count},(_,k)=>k);return {n:p.count,p:Float32Array.from(p.array),q:Float32Array.from(q.array),i}}
 const bosseler=(g,f,s)=>{let p=g.attributes.position;for(let k=0;k<p.count;k++){let x=p.getX(k),y=p.getY(k),z=p.getZ(k),e=1+f*(Math.sin(x*7+s)*Math.sin(y*6.1+s*2)+.6*Math.sin(z*8.3+s*3+x*4));p.setXYZ(k,x*e,y*e,z*e)}g.computeVertexNormals();return g}
 const arrondie=new Map(),boite=(w,h,d,r=.05)=>{let k=[w,h,d,r].join();if(arrondie.has(k))return arrondie.get(k);let g=new T.BoxGeometry(1,1,1,3,3,3),p=g.attributes.position,q=g.attributes.normal,v=new T.Vector3(),a=new T.Vector3();for(let i=0;i<p.count;i++){let f=t=>Math.abs(t)>.4?Math.sign(t):t>0?.99:-.99;v.set(p.getX(i),p.getY(i),p.getZ(i));let c=[[v.x,w],[v.y,h],[v.z,d]].map(([t,l])=>{let o=l/2,e=Math.abs(t)>.4;return [Math.sign(t)*(o-r),e?Math.sign(t):0,o]});a.set(c[0][1],c[1][1],c[2][1]);let l=a.length();a.divideScalar(l||1);p.setXYZ(i,c[0][0]+a.x*r,c[1][0]+a.y*r,c[2][0]+a.z*r);q.setXYZ(i,a.x,a.y,a.z)}let m=modele(g);arrondie.set(k,m);return m}
 const cristal=(()=>{let a=new T.CylinderGeometry(.42,.5,.7,6,1,true).translate(0,.35,0),b=new T.CylinderGeometry(0,.42,.34,6,1,true).translate(0,.87,0),x=modele(a,1),y=modele(b,1);return {n:x.n+y.n,p:Float32Array.from([...x.p,...y.p]),q:Float32Array.from([...x.q,...y.q]),i:[...x.i,...y.i.map(k=>k+x.n)]}})()
 const pepite=[1,2,3].map(s=>modele(bosseler(souder(new T.IcosahedronGeometry(.5,1)),.16,s))),galet=[1,2,3,4].map(s=>modele(bosseler(souder(new T.IcosahedronGeometry(.5,1)),.12,s*2.3),1)),motte=[1,2,3].map(s=>modele(bosseler(new T.SphereGeometry(.5,12,9),.13,s*1.7)))
 const fut=modele(new T.CylinderGeometry(.5,.5,1,14)),branche=modele(new T.CylinderGeometry(.42,.5,1,10)),flammeM=modele(new T.SphereGeometry(.5,10,10).scale(1,1.7,1)),bol=modele(new T.SphereGeometry(.5,14,8,0,7,0,Math.PI/2)),cerceau=modele(new T.TorusGeometry(.5,.06,6,18)),demi=modele(new T.CylinderGeometry(.5,.5,1,16,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(0))
 const M_=new T.Matrix4(),Q_=new T.Quaternion(),E_=new T.Euler(),V_=new T.Vector3(),S_=new T.Vector3(),pose=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>M_.compose(V_.set(x,y,z),Q_.setFromEuler(E_.set(rx,ry,rz)),S_.set(sx,sy,sz))
 const teinteDe=new Map(),rvb=c=>{if(Array.isArray(c))return c;if(!teinteDe.has(c)){let k=new T.Color(c).convertLinearToSRGB();teinteDe.set(c,[k.r*255,k.g*255,k.b*255])}return teinteDe.get(c)}
 // Traits : [roche, éclat propre (ou couches si < 50), brillance, lisse]
 const BOIS=[0,0,20,255],METAL=[0,0,190,255],TERRE=[0,0,0,0],PIERRE=[255,0,14,0],LUEUR=[0,255,0,255]
 const melee=(x,y,z)=>{let n=Math.imul(x|0,73856093)^Math.imul(y|0,19349663)^Math.imul(z|0,83492791);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296}
 const joyaux={4:['#f08a4e','#5fae8a',0,150],5:['#d3e2e6','#94a7ae',0,170],6:['#ffc62e','#ffe48a',0,220],7:['#46e6b6','#b9ffe8',95,200],8:['#c787ff','#efd2ff',105,200],9:['#5cd2ff','#d6f6ff',150,220]}
 // Un minerai sort de la paroi : pépites pour les métaux, cristaux pour les pierres précieuses.
 function gemmes(e,b,x,y,z,nx,ny,nz,l,g,n=5,t=1){let [c1,c2,em,br]=joyaux[b],q=new T.Quaternion(),h=new T.Vector3(nx,ny,nz).normalize(),u=new T.Vector3(Math.abs(h.y)>.8?1:0,Math.abs(h.y)>.8?0:1,0).cross(h).normalize(),w=u.clone().cross(h),haut=new T.Vector3(0,1,0)
  for(let k=0;k<n;k++){let a=k*2.4+g*6.3,r=(k?.12+.16*melee(k,g*99,3):0)*t,r1=melee(k,g*999,7),c=k%3===2?c2:c1,v=h.clone().addScaledVector(u,Math.cos(a)*(k?.75:.1)).addScaledVector(w,Math.sin(a)*(k?.75:.1)).normalize(),px=x+(u.x*Math.cos(a)+w.x*Math.sin(a))*r,py=y+(u.y*Math.cos(a)+w.y*Math.sin(a))*r,pz=z+(u.z*Math.cos(a)+w.z*Math.sin(a))*r
   if(b<7){let s=(.2+.17*r1)*t;pose(px+h.x*.03,py+h.y*.03,pz+h.z*.03,a,r1*6,k,s,s*.8,s);e.poser(b===5?galet[k%4]:pepite[k%3],M_,rvb(c),[0,0,br,255],l)}
   else{let s=(.13+.09*r1)*t,o=(k?.34+.3*r1:.72)*t;q.setFromUnitVectors(haut,v);M_.compose(V_.set(px-h.x*.08,py-h.y*.08,pz-h.z*.08),q,S_.set(s,o,s));e.poser(cristal,M_,rvb(c),[0,em,br,255],l)}}}
 // Les objets posés ou étayés. (x,y,z) est le centre de la case ; o.nat : bois de l’étayage d’origine.
 function composer(e,b,x,y,z,l,o={}){let P=(q,c,t,...a)=>e.poser(q,pose(x+a[0],y+a[1],z+a[2],...a.slice(3)),rvb(c),t,l),h=(k)=>melee(Math.floor(x)*7+k,Math.floor(y)*13,Math.floor(z)*5+k*3)
  if(torche(b)){let [u,v]=[[0,0],[.36,0],[-.36,0],[0,.36],[0,-.36]][b-19],m=u||v?.18:0;P(branche,'#7d4f2b',BOIS,u*.86,-.24+m,v*.86,v?-Math.sign(v)*.34:0,0,u?Math.sign(u)*.34:0,.1,.52,.1);let a=u*.6,c=v*.6;P(fut,'#3b2a22',BOIS,a,.02+m,c,0,0,0,.14,.1,.14);P(flammeM,'#ffb04a',LUEUR,a,.12+m,c,0,0,0,.11,.11,.11);return}
  if(b===24){let k=o.chaine||0;P(bol,'#4b3a2c',METAL,0,.22,0,0,0,0,.52,.32,.52);P(fut,'#ffcf6b',LUEUR,0,.02,0,0,0,0,.36,.4,.36);P(fut,'#4b3a2c',METAL,0,-.22,0,0,0,0,.46,.08,.46);for(let i=0;i<4;i++){let a=i*1.571+.78;P(fut,'#4b3a2c',METAL,Math.cos(a)*.2,.02,Math.sin(a)*.2,0,0,0,.045,.42,.045)}P(cerceau,'#6d5640',METAL,0,.42,0,0,0,0,.16);if(k)P(fut,'#3a2f28',METAL,0,.48+k/2,0,0,0,0,.035,k,.035);else if(o.pied)P(fut,'#4b3a2c',METAL,0,-.38,0,0,0,0,.1,.26,.1);return}
  if(b===13){if(o.nat===1){P(branche,'#87582f',BOIS,0,0,0,0,h(1)*6,0,.36,1.04,.36);if(o.bas)P(boite(.5,.2,.5,.05),'#6b4428',BOIS,0,-.42,0);return}P(fut,'#7d4f2c',[60,0,0,120],0,0,0,0,h(1)*6,0,.94,1,.94);P(fut,'#d3a066',BOIS,0,0,0,0,0,0,.8,1.012,.8);P(fut,'#b98048',BOIS,0,0,0,0,0,0,.42,1.02,.42);return}
  if(b===15){if(o.nat===2){let t=o.axe?[Math.PI/2,0,0]:[0,0,Math.PI/2];P(branche,'#8a5a31',BOIS,0,-.22,0,...t,.34,1.04,.34);P(boite(.98,.1,.98,.04),'#a06a3a',BOIS,0,.06,0);return}
   for(let k=0;k<4;k++)P(boite(.98,.97,.235,.035),['#c48d4e','#b67f43','#cf9a5b','#bd8648'][Math.floor(h(k)*4)],BOIS,0,0,-.375+k*.25);for(let s of [-1,1])P(boite(.1,1.012,1.01,.03),'#8f5e31',BOIS,s*.34,0,0);return}
  if(b===26){P(boite(.95,.98,.95,.03),'#cbb493',[0,0,0,140],0,0,0);for(let j=0;j<3;j++)for(let k=0;k<2;k++){let d=j%2?.25:0,u=-.25+k*.5+d;if(u>.5)u=.25;P(boite(.46,.29,1.0,.07),['#a85a48','#95493b','#b8685a'][Math.floor(h(j*2+k)*3)],[0,0,0,200],u-(j%2?.12:0),-.33+j*.33,0);P(boite(1.0,.29,.46,.07),['#a85a48','#95493b','#b8685a'][Math.floor(h(j*2+k+9)*3)],[0,0,0,200],0,-.33+j*.33,u-(j%2?.12:0))}return}
  if(b===27){for(let a of [-1,1])for(let c of [-1,1]){P(boite(.1,1,.1,.03),'#a9743f',BOIS,a*.45,0,c*.45);P(boite(1,.1,.1,.03),'#a9743f',BOIS,0,a*.45,c*.45);P(boite(.1,.1,1,.03),'#a9743f',BOIS,a*.45,c*.45,0)}for(let k=0;k<3;k++)for(let s of [0,1.571])P(boite(.05,.5-.12*k,.012,.005),'#e8fbff',[0,70,255,255],s?.44:-.18+k*.16,.04*k,s?-.18+k*.16:.44,0,s,.7);return}
  if(b===18){let ry=o.tour||0,c=Math.cos(ry),s=Math.sin(ry),K=(q,t,r,u,v,w,...a)=>P(q,t,r,u*c+w*s,v,-u*s+w*c,0,ry,0,...a);K(boite(.86,.5,.6,.06),'#a9682f',BOIS,0,-.24,0);P(demi,'#bb7937',BOIS,0,0,0,0,ry,0,.84,.56,.6);for(let u of [-.3,.3]){K(boite(.1,.52,.64,.03),'#e2a93b',METAL,u,-.24,0);P(demi,'#e2a93b',METAL,u*c,0,-u*s,0,ry,0,.1,.62,.65)}K(boite(.18,.2,.1,.03),'#ffd45e',METAL,0,-.02,.31);return}
  if(b===25){for(let [u,v] of [[-.14,-.1],[.14,-.1],[0,.13]]){P(fut,'#d9483b',[0,0,60,255],u,-.08,v,0,0,0,.26,.78,.26);P(fut,'#f3dcb8',BOIS,u,.32,v,0,0,0,.22,.03,.22)}P(cerceau,'#f0d9a0',BOIS,0,-.08,0,1.571,0,0,.62);P(branche,'#e8d6b0',BOIS,.04,.45,0,0,0,-.3,.04,.28,.04);return}
  // Matières ramassées : poignée de terre, éclat de roche, minerai dans sa gangue.
  if(ROCHE[b]){P(galet[b%4],b<4||b===10?BLOCS[b][2]:b<7?'#8a7f86':'#5b5877',PIERRE,0,-.06,0,.3,.7,.2,.96,.78,.9);if(b>3&&b<10){gemmes(e,b,x+.02,y+.18,z+.12,.15,.85,.5,l,.3,6,1.05)}return}
  if(b===28){P(branche,'#7d5230',[0,0,0,170],0,0,0,.3,0,.7,.3,1,.3);return}
  P(motte[0],BLOCS[b][2],TERRE,0,-.12,0,0,0,0,.98,.6,.92);P(motte[1],BLOCS[b][2],TERRE,-.2,-.22,.18,0,1,0,.6,.42,.56);P(motte[2],BLOCS[b][2],TERRE,.22,-.24,-.1,0,2,0,.58,.4,.52)
 }
 const formes=new Map(),forme=b=>{if(torche(b))b=19;if(!formes.has(b)){let e=etabli();composer(e,b,0,b===19?.05:0,0,[255,255,0,0,0],{});formes.set(b,e.fin())}return formes.get(b)}
 // --- Monde : la matière de chaque case, et sa densité (128 et plus : plein). C’est la densité qui arrondit tout.
 const monde=new Uint8Array(W2*H),dens=new Uint8Array(W2*H),nature=new Uint8Array(W2*H),soleil=new Uint8Array(W2*H),feu=new Uint8Array(W2*H),haut=new Int16Array(W2),puits=new Uint8Array(W2),sc=new T.Scene(),eye=new T.PerspectiveCamera(72,1,.05,140)
 const etat=()=>{let d=S.mine46??={seed:Math.floor(dice()*999999),edits:{},stock:Array(9).fill(0),tier:0,depth:0,hits:0};d.sac??={19:8};d.blocs??={};d.but??=0;d.compte??={};d.reliques??=[];return d}
 let graine=1;const h3=(x,y,z)=>{let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,2147483647)^graine;n=Math.imul(n^n>>>13,1274126177);n=Math.imul(n^n>>>15,2246822519);return((n^n>>>16)>>>0)/4294967296}
 const li=(a,b,t)=>a+(b-a)*t,ad=t=>t*t*(3-2*t)
 function n3(x,y,z){let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=ad(x-a),v=ad(y-b),w=ad(z-c);return li(li(li(h3(a,b,c),h3(a+1,b,c),u),li(h3(a,b+1,c),h3(a+1,b+1,c),u),v),li(li(h3(a,b,c+1),h3(a+1,b,c+1),u),li(h3(a,b+1,c+1),h3(a+1,b+1,c+1),u),v),w)}
 const C0=32,sol=(x,z)=>{let d=Math.hypot(x-C0,z-C0),bord=Math.max(0,Math.max(Math.abs(x-C0),Math.abs(z-C0))-23);return Math.min(H-5,Math.round(SOL-1+clamp((d-8)/9,0,1)*(n3(x/11,3,z/11)*5+n3(x/5,9,z/5)*2)+bord*.95))}
 // Creuse une forme douce : s est la distance à l’intérieur du vide, en mètres.
 function evider(i,s){let v=Math.round(255*clamp(.5-s*.5,0,1));if(v>=dens[i]||monde[i]===10&&!puits[i%W2])return;dens[i]=v;if(v<128){monde[i]=0;nature[i]=0}}
 function boule(x,y,z,r,sy=1,plancher=-1){for(let b=Math.max(1,Math.floor(y-r*sy-1));b<=Math.min(H-2,y+r*sy+1);b++)for(let c=Math.max(1,Math.floor(z-r-1));c<=Math.min(W-2,z+r+1);c++)for(let a=Math.max(1,Math.floor(x-r-1));a<=Math.min(W-2,x+r+1);a++){if(b<plancher)continue;let q=Math.hypot(a+.5-x,(b+.5-y)/sy,c+.5-z);evider(ID(a,b,c),(r-q)*Math.min(1,sy))}}
 function poserNature(x,y,z,b,n){if(!borne(x,y,z))return;let i=ID(x,y,z);monde[i]=b;nature[i]=n;dens[i]=estMatiere(b)?255:0}
 let nids=[],couloirs=[]
 function naitre(){
  let d=etat();graine=(d.seed*2654435761|0)+17;monde.fill(0);dens.fill(0);nature.fill(0);puits.fill(0)
  // 1. Le sous-sol d’origine, au bloc près : ce qui a été creusé avant la nouvelle mine reste à sa place.
  for(let x=0;x<W;x++)for(let z=0;z<W;z++){let h=sol(x,z),sab=n3(x/7,40,z/7)>.74;for(let y=0;y<=h;y++){let p=h-y,prof=SOL-y,b,v=255;if(y<2&&h3(x,y,z)<(y?.5:2)||x===0||z===0||x===W-1||z===W-1)b=10;else if(!p)b=sab?16:12;else if(p<4)b=sab?16:11;else b=prof+h3(x,y,z)*3<9?1:prof+h3(x,y,z)*4<23?2:3
   if(b!==10&&p>5){let a=Math.abs(n3(x/12,y/8,z/12)-.5),c=Math.abs(n3(x/12+50,y/9,z/12+50)-.5),g=n3(x/13+9,y/8+9,z/13+9);if(a<.052&&c<.085||g>.775)b=0;let s=Math.min(Math.max((a-.052)/.1,(c-.085)/.1),(.775-g)/.09);v=b?clamp(Math.round(128+s*127),128,255):clamp(Math.round(128+s*127),0,127)}
   let i=ID(x,y,z);monde[i]=b;dens[i]=v}}
  let s=d.seed%99991+7,al=()=>(s=s*48271%2147483647)/2147483647
  for(let [b,min,n,t] of [[4,2,120,6],[5,3,88,5],[6,8,56,5],[7,13,40,4],[8,19,28,4],[9,26,18,3]])for(let i=0;i<n;i++){let x=2+Math.floor(al()*60),z=2+Math.floor(al()*60),y=1+Math.floor(al()*(SOL-min));for(let k=0;k<t+al()*3;k++){let q=ID(x,y,z);if(borne(x,y,z)&&monde[q]>=1&&monde[q]<=3)monde[q]=b;[()=>x+=al()<.5?1:-1,()=>y+=al()<.5?1:-1,()=>z+=al()<.5?1:-1][Math.floor(al()*3)]()}}
  // Galerie d'entrée étayée, qui descend vers les grottes
  let cadres=[],poserG=(...a)=>{cadres.push(a);poserNature(...a)},gx=C0,gy=SOL-1;for(let k=0;k<34;k++){let z=C0-8-Math.min(k,18),x=k<19?gx:gx+(k-18);gy=SOL-1-Math.floor(k*.5);if(x>W-5||z<4)break;for(let u=-1;u<=1;u++)for(let v=0;v<3;v++){let a=k<19?x+u:x,c=k<19?z:z+u;if(borne(a,gy+v,c))poserG(a,gy+v,c,0,0)}for(let u=-1;u<=1;u++){let a=k<19?x+u:x,c=k<19?z:z+u;if(!plein(monde[ID(a,gy-1,c)]))poserG(a,gy-1,c,15,0)}
   if(k%5===1&&k>1)for(let u of [-2,2]){let a=k<19?x+u:x,c=k<19?z:z+u;for(let v=0;v<3;v++)poserG(a,gy+v,c,13,1);for(let e=-1;e<=1;e++)poserG(k<19?x+e:x,gy+3,k<19?z:z+e,15,k<19?2:3);if(u>0&&k<30)poserG(k<19?a-1:x,gy+2,k<19?z:c-1,k<19?20:22,0)}}
  // Les arbres d’autrefois comptent encore dans le tirage : sans eux, les coffres changeraient de place.
  let arbres=[],mis=(x,y,z,b)=>{let i=ID(x,y,z);arbres.push([i,monde[i]]);monde[i]=b}
  for(let i=0,p=0;i<200&&p<34;i++){let x=4+Math.floor(al()*56),z=4+Math.floor(al()*56),y=sol(x,z);if(Math.hypot(x-C0,z-C0)<9||Math.abs(x-C0)<4&&z<C0||y>H-11||monde[ID(x,y,z)]!==12||monde[ID(x,y+1,z)])continue;p++;let h=4+Math.floor(al()*3);for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)for(let b=-2;b<=2;b++)if(a*a+c*c+b*b*1.3<6.3-al()*1.4&&borne(x+a,y+h+b,z+c)&&!monde[ID(x+a,y+h+b,z+c)])mis(x+a,y+h+b,z+c,14);for(let v=1;v<=h;v++)mis(x,y+v,z,13);mis(x,y,z,11)}
  for(let i=0,p=0;i<9000&&p<14;i++){let x=3+Math.floor(al()*58),z=3+Math.floor(al()*58),y=3+Math.floor(al()*(SOL-12));if(!monde[ID(x,y,z)]&&!monde[ID(x,y+1,z)]&&plein(monde[ID(x,y-1,z)])){poserNature(x,y,z,18,0);p++;i+=200}}
  while(arbres.length){let [i,b]=arbres.pop();monde[i]=b}
  // 2. Une partie d’avant : ses constructions en plein air deviennent des salles reliées à la grande salle.
  if(d.v!==2){let col={};for(let k of Object.keys(d.blocs)){let i=+k,x=i%W,z=Math.floor(i/W)%W,y=Math.floor(i/W2),h=sol(x,z),b=d.blocs[k];if(y>h&&!b){delete d.blocs[k];continue}if(y>=h-3)col[x+z*W]=Math.max(col[x+z*W]||0,y>h?y:h)}d.ancien=Object.entries(col).map(([k,y])=>[+k,y]);d.v=2}
  // 3. La montagne par-dessus : plus de ciel ni d’herbe, mais de la terre, des racines et de la roche.
  for(let x=0;x<W;x++)for(let z=0;z<W;z++){let h=sol(x,z);for(let y=h;y<H;y++){let i=ID(x,y,z),b=y===H-1||x===0||z===0||x===W-1||z===W-1?10:y<h+3||n3(x/8,y/6,z/8)>.42?11:1;monde[i]=b;dens[i]=255;nature[i]=0}}
  for(let i=W2*26;i<W2*H;i++)if(monde[i]>=1&&monde[i]<=2){let x=i%W,z=Math.floor(i/W)%W,y=Math.floor(i/W2);if(n3(x/8+30,y/6,z/8+30)>.56)monde[i]=n3(x/9,y/9+7,z/9)>.74?16:11}
  // La grande salle, son puits de lumière, et quatre directions
  boule(C0+.5,40.6,C0+.5,9,.78,40);for(let [a,c,r] of [[-6,-5,4],[6,4,4.4],[7,-5,3.4],[-5,6,3.6]])boule(C0+.5+a,41,C0+.5+c,r,.8,40)
  let px=C0-3.5,pz=C0-3.5;for(let x=0;x<W;x++)for(let z=0;z<W;z++)if(Math.hypot(x+.5-px,z+.5-pz)<4)puits[x+z*W]=1;for(let y=45;y<H;y++)for(let c=-4;c<=4;c++)for(let a=-4;a<=4;a++){let x=Math.floor(px)+a,z=Math.floor(pz)+c,q=Math.hypot(x+.5-px,z+.5-pz),i=ID(x,y,z);if(monde[i]===10&&q<2.6)monde[i]=11;evider(i,1.75+.35*Math.sin(y*.9+a)-q)}
  for(let a=-9;a<=9;a++)for(let c=-9;c<=9;c++){let q=Math.hypot(C0+a+.5-px,C0+c+.5-pz);poserNature(C0+a,39,C0+c,q<2.9+h3(a,1,c)?12:n3((C0+a)/4,2,(C0+c)/4)>.55?11:1,0)}
  for(let c of cadres)if(c[1]>=sol(c[0],c[2]))poserNature(...c)
  couloirs=[];let galerie=(x,z,dx,dz,n,pente=0,cadre=5)=>{let y=40;for(let k=0;k<n;k++){y=40-Math.floor(k*pente);let u=Math.sin(k*.34+x+z)*.8*(pente||dz<0||dx?1:0),a=x+dx*k+(dz?u:0),c=z+dz*k+(dx?u:0);if(a<4||c<4||a>W-4||c>W-4)break;boule(a+.5,y+1.15,c+.5,2.15,.92,y);let fx=Math.floor(a+.5),fz=Math.floor(c+.5);for(let e=-2;e<=2;e++){let i=ID(dz?fx+e:fx,y-1,dz?fz:fz+e);if(!monde[i]||!estMatiere(monde[i])){monde[i]=11;dens[i]=255;nature[i]=0}}
    couloirs.push([a+.5,y,c+.5]);if(k%cadre===3)for(let e=-2;e<=2;e++){let X=dz?fx+e:fx,Z=dz?fz:fz+e;if(Math.abs(e)===2)for(let v=0;v<3;v++)poserNature(X,y+v,Z,13,1);poserNature(X,y+3,Z,15,dz?2:3)}if(k%cadre===3)poserNature(fx,y+2,fz,24,0)}}
  galerie(C0,C0+9,0,1,26);galerie(C0+9,C0,1,0,20,.3);galerie(C0-9,C0+1,-1,0,20,.22)
  for(let k=0;k<34;k+=5){let z=C0-8-Math.min(k,18),x=k<19?C0:C0+(k-18),y=SOL-1-Math.floor(k*.5);if(z>4&&x<W-5)couloirs.push([x+.5,y,z+.5])}
  for(let [a,y,c] of [[-5,44,3],[5,44,-3],[4,44,6],[0,45,-1]])poserNature(C0+a,y,C0+c,24,0)
  // Salles d’avant, reliées par une galerie
  for(let [k,t] of d.ancien||[]){let x=k%W,z=Math.floor(k/W),h=sol(x,z);for(let y=h+1;y<=Math.min(H-3,Math.max(h+3,t+2));y++)for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(a*a+c*c<6&&borne(x+a,y,z+c))evider(ID(x+a,y,z+c),1.6-Math.hypot(a,c)*.6)
   let n=Math.hypot(x-C0,z-C0);for(let q=n;q>7;q-=.8){let X=Math.round(C0+(x-C0)*q/n),Z=Math.round(C0+(z-C0)*q/n),g=sol(X,Z);for(let y=g+1;y<=g+3;y++)for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)if(borne(X+a,y,Z+c))evider(ID(X+a,y,Z+c),1);if(!(X%7)&&!(Z%5)&&!monde[ID(X,g+3,Z)])poserNature(X,g+3,Z,24,0)}}
  // Racines qui pendent de la terre
  let s2=d.seed%77773+11,al2=()=>(s2=s2*48271%2147483647)/2147483647
  for(let i=0;i<70;i++){let g=i<24,a=al2()*6.28,r=g?6+al2()*5:0,x=g?Math.round(C0+Math.cos(a)*r):3+Math.floor(al2()*58),z=g?Math.round(C0+Math.sin(a)*r):3+Math.floor(al2()*58),y=g?41+Math.floor(al2()*6):31+Math.floor(al2()*16);for(let k=0;k<5+al2()*4;k++){if(borne(x,y,z)&&monde[ID(x,y,z)]===11)monde[ID(x,y,z)]=28;y-=al2()<.7?1:0;x+=Math.round(al2()*1.4-.7);z+=Math.round(al2()*1.4-.7)}}
  // 4. Ce que le joueur a creusé ou bâti
  let cles=Object.keys(d.blocs);retenus=cles.length;for(let k of cles){let i=+k,b=d.blocs[k];monde[i]=b;nature[i]=0;dens[i]=estMatiere(b)?255:0}d.edits={}
  adoucir(cles)
  // 5. Souvenirs enfouis : toujours près d’une paroi, là où dansent les lucioles
  nids=[];for(let i=0;i<9000&&nids.length<11;i++){let n=nids.length,prof=n<5?-4+al2()*11:n<8?10+al2()*12:23+al2()*12,pres=i<2500&&n<5,x=pres?C0-15+Math.floor(al2()*31):4+Math.floor(al2()*56),z=pres?C0-15+Math.floor(al2()*31):4+Math.floor(al2()*56),y=Math.round(SOL-prof),q=ID(x,y,z);if(!borne(x,y,z)||q in d.blocs||!monde[q]||!estMatiere(monde[q])||monde[q]===10||monde[q]>3&&monde[q]<10||nids.some(v=>Math.hypot(v.x-x,v.y-y,v.z-z)<5))continue
   let air=null,colle=false;for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++)for(let a=-3;a<=3;a++){let e=Math.hypot(a,b,c);if(e>3||!borne(x+a,y+b,z+c)||monde[ID(x+a,y+b,z+c)])continue;if(e<1.8)colle=true;if(!air||e<air.e)air={e,x:x+a+.5,y:y+b+.5,z:z+c+.5}}
   if(colle||!air)continue;monde[q]=29;dens[q]=255;nids.push({i:q,x,y,z,air})}
  for(let x=0;x<W;x++)for(let z=0;z<W;z++)sommet(x,z)
  eclairer(0,0,0,W-1,H-1,W-1);for(let m of mailles.values()){sc.remove(m);m.geometry.dispose()}mailles.clear();sales.clear();for(let a=0;a<W/16;a++)for(let c=0;c<W/16;c++)for(let b=0;b<Math.ceil(H/16);b++)sales.add(a+b*8+c*64)
  decorer()
 }
 // Les bords taillés au carré par une ancienne partie s’arrondissent, sans boucher ni ouvrir une seule case.
 function adoucir(cles){let vu=new Set();for(let k of cles){let i=+k,x=i%W,z=Math.floor(i/W)%W,y=Math.floor(i/W2);for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)for(let a=-1;a<=1;a++)if(x+a>0&&z+c>0&&x+a<W-1&&z+c<W-1&&y+b>0&&y+b<H-1)vu.add(ID(x+a,y+b,z+c))}
  let l=[...vu],v=l.map(i=>{let n=0;for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)for(let a=-1;a<=1;a++)if(dens[i+a+c*W+b*W2]>127)n+=a||b||c?1:3;return n/29});l.forEach((i,k)=>{if(monde[i]&&!estMatiere(monde[i]))return;dens[i]=dens[i]>127?clamp(Math.round(v[k]*290),150,255):clamp(Math.round(v[k]*150)-20,0,100)})}
 const opaque=i=>{let b=monde[i];return b!==0&&!(b>=19&&b<=24)&&b!==27&&!nature[i]}
 function sommet(x,z){let k=x+z*W;if(!puits[k]){haut[k]=H;return}let y=H-1;while(y>0&&!opaque(ID(x,y,z)))y--;haut[k]=y}
 // Lumière du ciel et des lampes, propagée de proche en proche
 const file=new Int32Array(W2*H*2)
 function eclairer(x0,y0,z0,x1,y1,z1){
  x0=Math.max(0,x0);y0=Math.max(0,y0);z0=Math.max(0,z0);x1=Math.min(W-1,x1);y1=Math.min(H-1,y1);z1=Math.min(W-1,z1)
  for(let [l,quoi] of [[soleil,0],[feu,1]]){let q=0,t=0
   for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){let i=ID(x,y,z),b=monde[i],v=quoi?b?BLOCS[b][3]:0:y>haut[x+z*W]?15:0;l[i]=v;if(v>1)file[t++]=i}
   let bord=(x,y,z)=>{if(!borne(x,y,z))return;let i=ID(x,y,z);if(l[i]>1)file[t++]=i}
   for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){bord(x0-1,y,z);bord(x1+1,y,z)}for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){bord(x,y,z0-1);bord(x,y,z1+1)}for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){bord(x,y0-1,z);bord(x,y1+1,z)}
   repandre(l,t,x0,y0,z0,x1,y1,z1)}
 }
 const touche=[0,0,0,0,0,0];function repandre(l,t,x0,y0,z0,x1,y1,z1){let q=0;while(q<t){let i=file[q++],v=l[i]-1;if(v<1)continue;let x=i%W,z=Math.floor(i/W)%W,y=Math.floor(i/W2)
   for(let k=0;k<6;k++){let a=x+(k===0)-(k===1),b=y+(k===2)-(k===3),c=z+(k===4)-(k===5);if(a<x0||a>x1||b<y0||b>y1||c<z0||c>z1)continue;let j=a+c*W+b*W2;if(l[j]>=v||opaque(j))continue;l[j]=v;if(a<touche[0])touche[0]=a;if(b<touche[1])touche[1]=b;if(c<touche[2])touche[2]=c;if(a>touche[3])touche[3]=a;if(b>touche[4])touche[4]=b;if(c>touche[5])touche[5]=c;if(t<file.length)file[t++]=j}}}
 // Ouvrir une case ne peut qu’ajouter de la lumière : on la laisse simplement couler, sans tout recalculer.
 function laisserPasser(cases){touche[0]=touche[1]=touche[2]=99;touche[3]=touche[4]=touche[5]=-1;for(let l of [soleil,feu]){let t=0;for(let i of cases){let m=0;for(let j of [1,-1,W,-W,W2,-W2])if(l[i+j]>m)m=l[i+j];l[i]=Math.max(0,m-1);if(l[i]>1)file[t++]=i}repandre(l,t,1,0,1,W-2,H-1,W-2)}}
 // --- Maillage : une peau lisse tendue sur la densité, par morceaux de 16 mètres
 const mailles=new Map(),sales=new Set(),DIRS=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]]
 const lire=(x,y,z)=>borne(x,y,z)?monde[ID(x,y,z)]:y>=H&&x>=0&&z>=0&&x<W&&z<W&&puits[x+z*W]?0:10
 const dense=(x,y,z)=>x>=0&&x<W&&z>=0&&z<W&&y>=0&&y<H?dens[x+z*W+y*W2]:y>=H&&x>=0&&z>=0&&x<W&&z<W&&puits[x+z*W]?0:255
 const NL=20,NL2=400,lD=new Uint8Array(8000),lI=new Int32Array(8000),NC=19,NC2=361,cV=new Int32Array(6859),cX=new Float32Array(6859*3),cY=new Float32Array(6859*3),peau=etabli()
 const lampe=[0,0,0,0,0],TR=[0,0,0,0],CO=[0,0,0]
 function lueur(x,y,z){// lumière et direction d’où elle vient, autour d’un point
  let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),s=0,f=0,n=0,dx=0,dy=0,dz=0;for(let k=0;k<7;k++){let u=a+(k===1)-(k===2),v=b+(k===3)-(k===4),w=c+(k===5)-(k===6);if(u<0||v<0||w<0||u>=W||v>=H||w>=W)continue;let i=u+w*W+v*W2;if(opaque(i))continue;let g=feu[i];s=Math.max(s,soleil[i]);f=Math.max(f,g);n++;if(k){dx+=(u-a)*g;dy+=(v-b)*g;dz+=(w-c)*g}}
  let l=Math.hypot(dx,dy,dz)||1;lampe[0]=s*17;lampe[1]=f*17;lampe[2]=dx/l;lampe[3]=dy/l;lampe[4]=dz/l;return lampe}
 function mailler(cle){
  let a=(cle%8)*16,b=(Math.floor(cle/8)%8)*16,c=Math.floor(cle/64)*16,vieux=mailles.get(cle);peau.vider()
  let pleins=0;for(let y=0;y<NL;y++)for(let z=0;z<NL;z++)for(let x=0;x<NL;x++){let X=a+x-2,Y=b+y-2,Z=c+z-2,j=x+z*NL+y*NL2,v=dense(X,Y,Z);lD[j]=v;if(v>127)pleins++;lI[j]=X>=0&&Y>=0&&Z>=0&&X<W&&Y<H&&Z<W?X+Z*W+Y*W2:-1}
  if(pleins&&pleins<8000){
   // Un sommet par petit cube traversé par la surface
   for(let y=0,k=0;y<NC;y++)for(let z=0;z<NC;z++)for(let x=0;x<NC;x++,k++){let j=x+z*NL+y*NL2,m=0;for(let q=0;q<8;q++)if(lD[j+(q&1)+(q>>1&1)*NL+(q>>2)*NL2]>127)m|=1<<q;if(!m||m===255){cV[k]=-1;continue}
    let n=0,X=0,Y=0,Z=0;for(let q=0;q<8;q++)for(let e=0;e<3;e++){let r=q|1<<e;if(r===q||(m>>q&1)===(m>>r&1))continue;let u=lD[j+(q&1)+(q>>1&1)*NL+(q>>2)*NL2],v=lD[j+(r&1)+(r>>1&1)*NL+(r>>2)*NL2],t=clamp((127.5-u)/(v-u),.04,.96);X+=(q&1)+(e===0?t:0);Z+=(q>>1&1)+(e===1?t:0);Y+=(q>>2)+(e===2?t:0);n++}
    cV[k]=-2;cX[k*3]=x+X/n;cX[k*3+1]=y+Y/n;cX[k*3+2]=z+Z/n}
   // Un lissage : chaque sommet se rapproche de ses voisins sans quitter son cube
   for(let y=1;y<NC-1;y++)for(let z=1;z<NC-1;z++)for(let x=1;x<NC-1;x++){let k=x+z*NC+y*NC2;if(cV[k]===-1)continue;let n=0,X=0,Y=0,Z=0;for(let j of [k-1,k+1,k-NC,k+NC,k-NC2,k+NC2])if(cV[j]!==-1){X+=cX[j*3];Y+=cX[j*3+1];Z+=cX[j*3+2];n++}let o=k*3,f=n?.55:0;n=n||1;cY[o]=clamp(cX[o]*(1-f)+X/n*f,x,x+1);cY[o+1]=clamp(cX[o+1]*(1-f)+Y/n*f,y,y+1);cY[o+2]=clamp(cX[o+2]*(1-f)+Z/n*f,z,z+1)}
   const point=k=>{if(cV[k]>=0)return cV[k];let x=k%NC,z=Math.floor(k/NC)%NC,y=Math.floor(k/NC2),j=x+z*NL+y*NL2,gx=0,gy=0,gz=0,cr=0,cg=0,cb=0,ro=0,so=0,w=0,n=0,su=0,fe=0,na=0,dx=0,dy=0,dz=0,em=0
     for(let q=0;q<8;q++){let u=q&1,v=q>>1&1,t=q>>2,i=j+u+v*NL+t*NL2,D=lD[i],g=lI[i];gx+=lD[i+1]-lD[i-1];gy+=lD[i+NL2]-lD[i-NL2];gz+=lD[i+NL]-lD[i-NL]
      if(D>127){n++;let B=g<0?10:monde[g],p=D-100,r=RVB[B];cr+=r[0]*p;cg+=r[1]*p;cb+=r[2]*p;ro+=ROCHE[B]*p;if(B===1)so+=p;if(B>6&&B<10)em+=p;w+=p}
      else if(g>=0&&!opaque(g)){let f=feu[g];su+=soleil[g];fe+=f;na++;dx+=(u-.5)*f;dz+=(v-.5)*f;dy+=(t-.5)*f}}
     let l=Math.hypot(gx,gy,gz)||1;gx/=-l;gy/=-l;gz/=-l;w=w||1;na=na||1;ro/=w
     let X=a-1.5+cY[k*3],Y=b-1.5+cY[k*3+1],Z=c-1.5+cY[k*3+2],o=(.075+.07*ro)*(Math.sin(X*2.3+Z*1.1)*Math.sin(Y*2.9+X*.8)+.6*Math.sin(Z*3.1-Y*1.7+X*.5))*(gy>.75?.35:1)
     CO[0]=cr/w;CO[1]=cg/w;CO[2]=cb/w;TR[0]=ro*255;TR[1]=so/w>.5?25:em/w>.35?52:0;TR[2]=ro*16;TR[3]=0;let h=Math.hypot(dx,dy,dz)||1
     return cV[k]=peau.sommet(X+gx*o,Y+gy*o,Z+gz*o,gx,gy,gz,CO,TR,su/na*17,fe/na*17,[255,255,255,250,232,205,176,150,140][n],dx/h,dy/h,dz/h)}
   peau.place(5000,30000)
   for(let y=2;y<18;y++)for(let z=2;z<18;z++)for(let x=2;x<18;x++){let j=x+z*NL+y*NL2,p=lD[j]>127,k=x+z*NC+y*NC2
    if(p!==lD[j+1]>127)quad(p,k,k-NC2,k-NC2-NC,k-NC)
    if(p!==lD[j+NL2]>127)quad(p,k,k-NC,k-NC-1,k-1)
    if(p!==lD[j+NL]>127)quad(p,k,k-1,k-1-NC2,k-NC2)}
   function quad(p,q,r,s,t){peau.place(4,6);q=point(q);r=point(r);s=point(s);t=point(t);if(p){peau.face(q,r,s);peau.face(q,s,t)}else{peau.face(q,s,r);peau.face(q,t,s)}}
  }
  for(let y=b;y<Math.min(H,b+16);y++)for(let z=c;z<c+16;z++)for(let x=a;x<a+16;x++){let i=x+z*W+y*W2,m=monde[i];if(!m||m<4||m===10||m===11||m===12||m===14||m===16)continue
   if(m<10||m===28||m===29){// minerais, racines et souvenirs affleurent sur la paroi
    if(x<1||z<1||y<1||x>W-2||z>W-2||y>H-2)continue;let g=melee(x,y,z),nx=dens[i-1]-dens[i+1],ny=dens[i-W2]-dens[i+W2],nz=dens[i-W]-dens[i+W],vu=false,l=Math.hypot(nx,ny,nz);for(let j of [1,-1,W,-W,W2,-W2])if(dens[i+j]<128)vu=true;if(!vu||l<8)continue
    nx/=l;ny/=l;nz/=l;let t=.5;while(t<1.1&&champ(x+.5+nx*t,y+.5+ny*t,z+.5+nz*t)>127)t+=.08;let X=x+.5+nx*t,Y=y+.5+ny*t,Z=z+.5+nz*t,L=lueur(X+nx*.4,Y+ny*.4,Z+nz*.4)
    if(m<10){let q=m<7?.05:-.07;gemmes(peau,m,X+nx*q,Y+ny*q,Z+nz*q,nx,ny,nz,L,g,m<7?7:6,m<7?1.15:1)}
    else if(m===28)for(let k=0;k<3;k++){let q=g*20+k*2.1;pose(X-nx*.03+Math.cos(q)*.2,Y+Math.sin(q)*.2,Z-nz*.03+Math.sin(q*2)*.2,.4*Math.sin(q),q,.9*Math.cos(q),.13-.03*k,1.15,.13-.03*k);peau.poser(branche,M_,rvb(k%2?'#8d6038':'#6f4727'),BOIS,L)}
    continue}
   let h=0;if(m===24)while(h<7&&!estMatiere(lire(x,y+1+h,z))&&lire(x,y+1+h,z)!==15&&y+h<H-1)h++
   let o={nat:nature[i]===1?1:nature[i]>1?2:0,axe:nature[i]===3,bas:nature[i]===1&&nature[i-W2]!==1,chaine:m===24&&h<7?h+(lire(x,y+1+h,z)===15?.1:.35):0,pied:plein(lire(x,y-1,z)),tour:m===18?[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0]].findIndex(([u,,v])=>!monde[i+u+v*W])*1.5708:0};if(o.chaine&&o.pied&&h>1)o.chaine=0
   composer(peau,m,x+.5,y+.5,z+.5,lueur(x+.5,y+.5,z+.5),o)}
  let g=peau.fin()
  if(vieux){vieux.geometry.dispose();if(!g){sc.remove(vieux);mailles.delete(cle);return}vieux.geometry=g;return}
  if(g){let m=new T.Mesh(g,mBloc);sc.add(m);mailles.set(cle,m)}
 }
 const cles=(x0,y0,z0,x1,y1,z1)=>{let l=[];for(let a=Math.max(0,x0>>4);a<=Math.min(3,x1>>4);a++)for(let c=Math.max(0,z0>>4);c<=Math.min(3,z1>>4);c++)for(let b=Math.max(0,y0>>4);b<=Math.min(Math.ceil(H/16)-1,y1>>4);b++)l.push(a+b*8+c*64);return l}
 const salir=(...a)=>{for(let k of cles(...a))sales.add(k)},refaire=(...a)=>{for(let k of cles(...a)){mailler(k);sales.delete(k)}}
 // Quelques millisecondes par image au plus : le reste attend, le plus proche d’abord.
 function avancer(ms){if(!sales.size)return;let t=performance.now(),d=k=>Math.hypot((k%8)*16+8-pieds.x,(Math.floor(k/8)%8)*16+8-pieds.y,Math.floor(k/64)*16+8-pieds.z),l=[...sales].sort((a,b)=>d(a)-d(b));for(let k of l){mailler(k);sales.delete(k);if(performance.now()-t>ms)break}}
 let retenus=0;function retenir(i,b){let o=etat().blocs;if(!(i in o)){if(retenus>=20000){if(retenus++===20000)annonce('Ce chantier est plein : change de chantier à l’atelier pour garder tes prochains blocs.',7);return}retenus++}o[i]=b}
 function change(x,y,z,b,garder=true){let i=ID(x,y,z);monde[i]=b;nature[i]=0;dens[i]=estMatiere(b)?255:b?0:Math.min(dens[i],127);if(garder)retenir(i,b);sommet(x,z);eclairer(x-15,y-15,z-15,x+15,puits[x+z*W]?H-1:y+15,z+15);if(puits[x+z*W])eclairer(x-15,0,z-15,x+15,H-1,z+15);refaire(x-2,y-2,z-2,x+2,y+2,z+2);salir(x-14,y-14,z-14,x+14,y+14,z+14)}
 // --- Densité en un point quelconque, et contact avec la matière
 function champ(x,y,z){x-=.5;y-=.5;z-=.5;let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=x-a,v=y-b,w=z-c;if(a>=0&&b>=0&&c>=0&&a<W-1&&b<H-1&&c<W-1){let i=a+c*W+b*W2;return ((dens[i]*(1-u)+dens[i+1]*u)*(1-w)+(dens[i+W]*(1-u)+dens[i+W+1]*u)*w)*(1-v)+((dens[i+W2]*(1-u)+dens[i+W2+1]*u)*(1-w)+(dens[i+W2+W]*(1-u)+dens[i+W2+W+1]*u)*w)*v}
  return ((dense(a,b,c)*(1-u)+dense(a+1,b,c)*u)*(1-w)+(dense(a,b,c+1)*(1-u)+dense(a+1,b,c+1)*u)*w)*(1-v)+((dense(a,b+1,c)*(1-u)+dense(a+1,b+1,c)*u)*(1-w)+(dense(a,b+1,c+1)*(1-u)+dense(a+1,b+1,c+1)*u)*w)*v}
 // Objet à cet endroit : son numéro, sinon 0. « viser » accepte aussi les torches et les lanternes.
 function objet(x,y,z,visee){let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z);if(!borne(a,b,c))return 0;let i=a+c*W+b*W2,m=monde[i];if(!m||estMatiere(m))return 0;let u=x-a-.5,v=y-b,w=z-c-.5,n=nature[i];if(torche(m)){if(!visee)return 0;let [p,q]=[[0,0],[.3,0],[-.3,0],[0,.3],[0,-.3]][m-19];return Math.hypot(u-p,w-q)<.17&&v<.85?m:0}if(m===24)return Math.hypot(u,w)<.27&&v>.18&&v<.95?m:0;if(n===1)return Math.hypot(u,w)<.2?m:0;if(n>1)return v>.08&&v<.62&&Math.abs(n===2?w:u)<.2?m:0;if(m===18)return v<.85?m:0;return m}
 const solide=(x,y,z)=>champ(x,y,z)>127.5||objet(x,y,z)>0
 // --- Décor posé dans la grande salle : rails, wagonnet, atelier de Léo, étagère aux souvenirs
 const RAIL=C0+.5,ARRET=C0+7.2,LEO=[C0-4.6,C0-.6],ETAGERE=[C0-5.3,C0+6.6]
 const decor=new T.Group(),vivant=new T.Group();sc.add(decor,vivant);const lampeC=new T.HemisphereLight('#ffe9c8','#8a6a58',2.1),lampeS=new T.DirectionalLight('#ffdca8',1.5);lampeS.position.set(3,6,4);sc.add(lampeC,lampeS)
 let decorM=null,rayon=null;const pousses=[]
 // Ce qui poussait là où l’on creuse s’en va avec la terre.
 function cueillir(q,r){for(let k=pousses.length-1;k>=0;k--){let o=pousses[k];if(Math.hypot(o.x-q.x,o.y-q.y,o.z-q.z)<r){decor.remove(o.m);o.m.geometry.dispose();pousses.splice(k,1);jaillir(12,o,HAUT,8,.8,true)}}}
 const solSous=(x,z,y=41.2)=>{while(y>2&&!solide(x,y,z))y-=.08;return y}
 function decorer(){
  let e=etabli(),l=(x,y,z)=>lueur(x,y+.25,z),P=(q,c,t,...a)=>e.poser(q,pose(...a),rvb(c),t,l)
  for(let k=0;k<46;k++){let z=C0+4.4+k*.6;P(boite(1.5,.12,.26,.04),k%3?'#7c5230':'#6a4426',BOIS,RAIL,40.03,z,0,.05*Math.sin(k*5),0)}
  for(let s of [-1,1]){P(boite(.09,.13,27.4,.025),'#a4acb8',METAL,RAIL+s*.45,40.15,C0+18)}
  P(boite(1.7,.34,.3,.06),'#8a5a31',BOIS,RAIL,40.36,C0+4.2);for(let s of [-1,1])P(boite(.24,.7,.24,.05),'#6b4428',BOIS,RAIL+s*.62,40.3,C0+4.3)
  let [x,z]=LEO,y=solSous(x-1.5,z-1.1);P(boite(1.9,.14,.86,.05),'#b57c44',BOIS,x-1.5,y+.86,z-1.1,0,.35,0);for(let [u,v] of [[-.8,-.3],[.8,-.3],[-.8,.3],[.8,.3]])P(boite(.13,.84,.13,.03),'#7d5230',BOIS,x-1.5+u*Math.cos(.35)+v*Math.sin(.35),y+.42,z-1.1-u*Math.sin(.35)+v*Math.cos(.35),0,.35,0)
  P(galet[1],'#8a7f86',PIERRE,x-1.9,y+1.05,z-.95,0,1,0,.3);gemmes(e,8,x-1.15,y+.98,z-1.2,0,1,0,l(x-1.15,y+1,z-1.2),.4,5,.7);P(fut,'#5a6472',METAL,x-1.5,y+.98,z-1.05,0,0,0,.2,.12,.2);P(branche,'#a56b3b',BOIS,x-.95,y+.99,z-.72,1.5,0,.7,.06,.5,.06)
  for(let [a,c,s,g] of [[-6.4,-4.1,.8,.3],[-5.7,-4.7,.62,1.1],[5.9,2.6,.85,.2],[6.4,3.6,.7,.9],[6,3.1,.55,.5]]){let X=C0+a,Z=C0+c,Y=solSous(X,Z)+(a===6?.82:0);P(boite(1,1,1,.05),'#b07a42',BOIS,X,Y+s/2,Z,0,g,0,s);for(let k of [-1,1])P(boite(1.03,.14,1.03,.03),'#855528',BOIS,X,Y+s/2+k*s*.36,Z,0,g,0,s)}
  for(let [a,c] of [[7,-2.2],[6.3,-2.9]]){let X=C0+a,Z=C0+c,Y=solSous(X,Z);P(fut,'#8f5c33',BOIS,X,Y+.42,Z,0,0,0,.62,.84,.62);for(let k of [.14,.7])P(cerceau,'#58616e',METAL,X,Y+k,Z,1.571,0,0,.66)}
  // Champignons lumineux et cailloux le long des galeries
  for(let q of pousses){decor.remove(q.m);q.m.geometry.dispose()}pousses.length=0;let e0=e;let g=etat().seed%9973+5,al=()=>(g=g*48271%2147483647)/2147483647;for(let [a,b,c] of [...couloirs.filter((_,k)=>k%2),...Array.from({length:26},()=>{let t=al()*6.3,r=5.5+al()*3;return [C0+.5+Math.cos(t)*r,40,C0+.5+Math.sin(t)*r]})]){let t=al()*6.3,r=.9+al()*.7,X=a+Math.cos(t)*r,Z=c+Math.sin(t)*r,Y=solSous(X,Z,b+1.2);if(Math.abs(X-RAIL)<1&&Z>C0+3||Y<b-2||solide(X,Y+.35,Z))continue;e=etabli()
   if(al()<.5){let q=al()<.5?['#5ff0c8','#c8fff0']:['#8fb8ff','#e2ecff'];for(let k=0;k<3;k++){let s=.09+al()*.13,u=X+(al()-.5)*.4,v=Z+(al()-.5)*.4;P(branche,'#e9ddc6',[0,0,30,255],u,Y+s*.7,v,.1,0,.1,s*.4,s*1.6,s*.4);P(bol,q[0],[0,85,120,255],u,Y+s*1.35,v,.1,0,.1,s*2,s*1.8,s*2)}}
   else for(let k=0;k<3;k++){let s=.1+al()*.2;P(galet[k],'#8b7f78',PIERRE,X+(al()-.5)*.6,Y+s*.25,Z+(al()-.5)*.6,al()*6,al()*6,0,s)}
   let m=new T.Mesh(e.fin(),mBloc);decor.add(m);pousses.push({m,x:X,y:Y,z:Z})}e=e0
  // Lianes et fougères au puits de lumière
  let px=C0-3.5,pz=C0-3.5;for(let k=0;k<16;k++){let t=k*.393,r=1.5+.2*al(),L=.8+al()*2.2,X=px+Math.cos(t)*r,Z=pz+Math.sin(t)*r,Y=47.4;while(Y<54&&!solide(X+Math.cos(t)*.5,Y,Z+Math.sin(t)*.5))Y+=.2;for(let j=0;j<L*4;j++){let q=Y-j*.25;P(branche,'#5d7f3a',[0,0,0,255],X+.05*Math.sin(j+k),q,Z,0,0,.1*Math.sin(j),.045,.27,.045);if(j%2)P(motte[0],j%4>2?'#86b84f':'#6a9c40',[0,0,20,255],X+.1*Math.sin(j*3),q,Z+.1*Math.cos(j*3),.4,j,.3,.2,.05,.13)}}
  for(let k=0;k<34;k++){let t=al()*6.3,r=Math.sqrt(al())*2.5,X=px+Math.cos(t)*r,Z=pz+Math.sin(t)*r,Y=solSous(X,Z),fl=k%6===0;for(let j=0;j<5;j++){let u=j*1.257+k;P(branche,'#7fae48',[0,0,10,255],X+Math.cos(u)*.09,Y+.11,Z+Math.sin(u)*.09,Math.sin(u)*.6,0,-Math.cos(u)*.6,.035,.3,.035)}if(fl){P(branche,'#7fae48',BOIS,X,Y+.18,Z,0,0,0,.03,.36,.03);for(let j=0;j<5;j++)P(motte[1],['#fff0d8','#ffb3c4','#c9b4ff'][k%3],[0,60,20,255],X+Math.cos(j*1.257)*.07,Y+.37,Z+Math.sin(j*1.257)*.07,0,0,0,.1,.04,.1);P(motte[1],'#ffc94a',[0,60,20,255],X,Y+.385,Z,0,0,0,.06)}}
  if(decorM){decor.remove(decorM);decorM.geometry.dispose()}decorM=new T.Mesh(e.fin(),mBloc);decor.add(decorM)
  if(!rayon){rayon=new T.Mesh(new T.CylinderGeometry(1.5,2.5,15,28,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{c:{value:new T.Color()}},vertexShader:'varying vec3 n,p;varying float h;void main(){h=uv.y;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n,p;varying float h;uniform vec3 c;void main(){float f=abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(c*pow(f,2.2)*smoothstep(0.,.35,h)*.16*smoothstep(.5,3.,length(p)),1.);}'}));rayon.position.set(C0-3.5,47.3,C0-3.5);decor.add(rayon)}
 }
 // --- Les douze souvenirs enfouis
 const RELIQUES=[['Toupie de bois','Elle tourne encore. Un peu de travers.',0],['Théière fêlée','Églantine jure que c’était la sienne.',0],['Girouette du vieux moulin','Elle montre toujours le même côté : la maison.',0],['Boîte à musique','Trois notes, puis un silence. Mossy sourit dans son sommeil.',0],
  ['Coquille en spirale','La mer est passée par ici, il y a très longtemps.',1],['Plume de pierre','Légère comme une vraie. Presque.',1],['Fleur endormie','Mille ans, et pas un pétale de travers.',1],['Œuf fossile','Il n’éclora plus. Il est tiède quand même.',1],
  ['Lanterne des premiers gardiens','La mèche est neuve. Quelqu’un veillait.',2],['Clochette de jade','Son écho revient toujours deux fois.',2],['Masque souriant','On le portait pour la fête des lucioles.',2],['Écaille de Mossy','Elle est tombée toute seule. Il n’a rien senti.',2]]
 function relique(p,n){let g=group(p),M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.45,metalness:.1,...o}),X=(q,c,...a)=>mesh(g,q,typeof c==='string'?M(c):c,...a),tour=(l,s=24)=>new T.LatheGeometry(l.map(([r,y])=>new T.Vector2(r,y)),s),or=M('#f2b93b',{metalness:.35,roughness:.3})
  if(n===0){X(tour([[0,-.4],[.05,-.34],[.3,.02],[.33,.12],[.22,.2],[.06,.24],[.05,.42],[0,.44]]),'#c4703a',0,0,0,1,1,1);X(tour([[.31,.05],[.345,.1],[.31,.15]]),'#ffd77a',0,0,0,1,1,1);X(tour([[.2,-.12],[.225,-.09],[.24,-.05]]),'#4fa08b',0,0,0,1,1,1);g.rotation.z=.16}
  if(n===1){X(tour([[0,-.26],[.2,-.26],[.34,-.05],[.3,.14],[.16,.22],[0,.22]]),'#7fb8c4',0,0,0,1,1,1);X(tour([[0,.3],[.05,.28],[.04,.23],[.17,.21],[0,.21]]),'#f6ead2',0,0,0,1,1,1);X(new T.TorusGeometry(.15,.035,8,18),'#7fb8c4',-.36,0,0,1,1,1);let b=X(new T.CylinderGeometry(.03,.07,.3,10),'#7fb8c4',.38,.06,0,1,1,1);b.rotation.z=-.85;for(let k=0;k<5;k++)X(ball,'#f6ead2',Math.cos(k*1.26)*.33,-.03,Math.sin(k*1.26)*.33,.07,.09,.07)}
  if(n===2){X(tube,M('#8a6a4a'),0,-.1,0,.05,.7,.05);let f=X(tube,or,.02,.14,0,.035,.8,.035);f.rotation.z=1.571;let c=X(cone,or,.44,.14,0,.2,.2,.05);c.rotation.z=-1.571;X(ball,'#c9553d',-.02,.36,0,.34,.24,.1);X(ball,'#c9553d',.14,.5,0,.16,.16,.09);X(cone,or,.25,.5,0,.05,.12,.05).rotation.z=-1.571;for(let k=0;k<3;k++)X(ball,k%2?or:'#2f7f78',-.24,.36+k*.07,0,.2,.07,.05).rotation.z=-.5-k*.25;X(tube,'#8a7f78',0,-.46,0,.3,.08,.3)}
  if(n===3){X(box,'#8e4f63',0,-.12,0,.66,.3,.46);X(box,'#f3d9a4',0,.05,0,.7,.05,.5);let c=X(box,'#8e4f63',0,.24,-.2,.66,.36,.07);c.rotation.x=-.35;X(tube,or,.02,.09,.02,.13,.12,.3).rotation.z=1.571;X(ball,'#fff3d9',.18,.19,.05,.11,.2,.11);X(ball,'#ffcaa0',.18,.32,.05,.09,.09,.09);X(tube,or,.4,-.1,.05,.03,.16,.03).rotation.z=1.571;X(ball,or,.48,-.1,.05,.07,.07,.07)}
  if(n===4){for(let k=0;k<26;k++){let a=k*.42,r=.05+.016*k;X(ball,k%2?'#d9b48a':'#b98a62',Math.cos(a)*r*.86,Math.sin(a)*r*.86,0,.07+.0085*k,.07+.0085*k,.09+.007*k).rotation.z=a}}
  if(n===5){let b=X(ball,'#b7aea2',0,-.02,-.05,.8,.98,.12);b.rotation.z=.4;let r=X(tube,'#efe6d3',0,0,.03,.035,.98,.035);r.rotation.z=.4;for(let k=0;k<9;k++)for(let s of [-1,1]){let t=-.3+k*.085,q=X(ball,k%2?'#8fa6b8':'#a9bdca',-Math.sin(.4)*t+s*.11,Math.cos(.4)*t+.04,.03,.3-.02*Math.abs(k-3),.07,.05);q.rotation.z=.4+s*.6}}
  if(n===6){X(tube,'#6f8f5c',0,-.25,0,.05,.42,.05);for(let k=0;k<7;k++){let a=k*.898,q=X(ball,'#e58fa8',Math.cos(a)*.21,.08+.04,Math.sin(a)*.21,.3,.09,.17);q.rotation.set(0,-a,.45)}X(ball,or,0,.12,0,.18,.13,.18);X(ball,'#6f8f5c',.13,-.22,0,.26,.05,.12).rotation.z=.5}
  if(n===7){X(tour([[0,-.4],[.19,-.35],[.3,-.15],[.29,.06],[.19,.3],[.08,.41],[0,.43]]),'#cdbb9b',0,0,0,1,1,1);for(let k=0;k<11;k++){let a=k*2.4,y=-.24+k*.05,r=.31*Math.sqrt(Math.max(.05,1-(y/.44)**2));X(ball,'#7f6f9a',Math.cos(a)*r*.93,y,Math.sin(a)*r*.93,.1,.12,.1)}}
  if(n===8){X(tour([[0,-.4],[.26,-.4],[.26,-.33],[.2,-.3]]),or,0,0,0,1,1,1);X(tube,M('#ffe59a',{emissive:'#ffb53d',emissiveIntensity:1.3}),0,-.05,0,.3,.42,.3);for(let k=0;k<5;k++)X(tube,or,Math.cos(k*1.257)*.2,-.05,Math.sin(k*1.257)*.2,.035,.5,.035);X(tour([[.28,.2],[.24,.25],[.1,.36],[.04,.4],[0,.4]]),or,0,0,0,1,1,1);X(new T.TorusGeometry(.1,.02,8,18),or,0,.48,0,1,1,1)}
  if(n===9){X(tour([[.33,-.3],[.3,-.24],[.22,-.05],[.19,.14],[.1,.25],[0,.27]]),M('#48d9ab',{emissive:'#0d6b50',emissiveIntensity:.5,roughness:.2,side:T.DoubleSide}),0,0,0,1,1,1);X(ball,or,0,-.31,0,.13,.13,.13);X(new T.TorusGeometry(.08,.025,8,18),or,0,.33,0,1,1,1);X(tour([[.245,-.09],[.262,-.12],[.262,-.15]]),or,0,0,0,1,1,1)}
  if(n===10){X(ball,'#f1dfbd',0,0,-.08,.74,.86,.3);for(let s of [-1,1]){X(ball,'#4b3550',s*.16,.1,.045,.14,.09,.08);X(ball,'#e58a7a',s*.23,-.07,.03,.13,.09,.06);X(cone,'#63a583',s*.27,.42,-.06,.17,.3,.1).rotation.z=-s*.4}let b=X(new T.TorusGeometry(.14,.025,8,18,3.1),'#4b3550',0,-.1,.07,1,1,1);b.rotation.z=3.16;X(ball,or,0,.24,.06,.1,.1,.06)}
  if(n===11){let s=new T.Shape();s.moveTo(0,-.42);s.bezierCurveTo(.42,-.3,.42,.2,0,.44);s.bezierCurveTo(-.42,.2,-.42,-.3,0,-.42);X(new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:18}),M('#7fbf6a',{emissive:'#2c6b35',emissiveIntensity:.55,roughness:.28}),0,0,-.03,1,1,1);for(let k=0;k<4;k++)X(new T.TorusGeometry(.12+.07*k,.012,6,24,2.4),'#d6f2a8',0,-.24,.075,1,1,1).rotation.z=.37}
  g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});return g}
 // Léo et son étagère
 let leo=null,etagere=null,garde='',monWagon=null
 function installer(){
  if(!leo){leo=person(vivant,'#4f8f63','#ffd77c','leo');leo.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false});monWagon=wagonnet136.wagon(vivant)}
  let [x,z]=LEO;leo.position.set(x,solSous(x,z),z);leo.rotation.y=1.1;monWagon.position.set(RAIL,40.2,ARRET);monWagon.rotation.y=0
  let d=etat(),k=d.reliques.join();if(etagere&&garde===k)return;garde=k;if(etagere)vivant.remove(etagere);etagere=group(vivant,ETAGERE[0],solSous(...ETAGERE),ETAGERE[1]);etagere.rotation.y=2.45
  for(let s of [-1,1])mesh(etagere,box,'#7d5230',s*1.72,1.14,0,.12,2.3,.5);for(let j=0;j<4;j++)mesh(etagere,box,j%2?'#b57c44':'#a87140',0,.2+j*.66,0,3.5,.09,.5);mesh(etagere,box,'#8a5a31',0,1.15,-.24,3.4,2.1,.05)
  RELIQUES.forEach((r,n)=>{let u=-1.26+(n%4)*.84,v=.25+(2-Math.floor(n/4))*.66;if(d.reliques.includes(n)){let q=relique(etagere,n);q.position.set(u,v+.25,.02);q.scale.setScalar(.5)}else{let q=mesh(etagere,ball,'#6a4a30',u,v+.02,.02,.36,.05,.3);q.receiveShadow=false}})
  etagere.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false})
 }
 // --- Viseur, poudre, éclats, objets, lucioles
 const anneau=new T.Mesh(new T.RingGeometry(.2,.235,36),new T.MeshBasicMaterial({color:'#fff2cc',transparent:true,opacity:.5,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));anneau.visible=false;sc.add(anneau)
 const NG=globalThis.modeste110?150:260,grains=new T.InstancedMesh(new T.IcosahedronGeometry(.5,0),new T.MeshLambertMaterial({color:'#ffffff'}),NG),lg=Array.from({length:NG},()=>({t:0,p:new T.Vector3(),v:new T.Vector3(),r:0,s:0}));grains.frustumCulled=false;{let c=new T.Color('#fff');for(let k=0;k<NG;k++)grains.setColorAt(k,c)}sc.add(grains);let ig=0
 const flou=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,.85)');q.addColorStop(.45,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
 const poudres=Array.from({length:22},()=>{let s=new T.Sprite(new T.SpriteMaterial({map:flou,transparent:true,opacity:0,depthWrite:false,fog:false}));s.visible=false;s.userData={t:0,v:new T.Vector3()};sc.add(s);return s});let ip=0
 const TC=new T.Color(),autour=(x,y,z)=>{let l=lueur(x,y,z);return clamp(.34+l[1]/255*.75+l[0]/255*.8,.34,1.15)}
 // genre 1 : terre qui s’effrite ; 0 : éclats de pierre
 function jaillir(b,p,n,nb,f=1,terre=!ROCHE[b]){let c=rvb(b>3&&b<10?joyaux[b][0]:BLOCS[b]?.[2]||'#8a5936'),k0=autour(p.x+n.x*.4,p.y+n.y*.4,p.z+n.z*.4)
  for(let k=0;k<nb;k++){let g=lg[ig];g.pose=false;let s=terre?.025+Math.random()**2*.085:.03+Math.random()**2*.12;g.t=terre?.9+Math.random()*1.1:1+Math.random()*1.4;g.s=s;g.r=Math.random()*9;g.p.set(p.x+n.x*.06+(Math.random()-.5)*.34,p.y+n.y*.06+(Math.random()-.5)*.3,p.z+n.z*.06+(Math.random()-.5)*.34);let e=(terre?1.5:2.5)*f;g.v.set((Math.random()-.5)*e*1.5+n.x*e,Math.random()*e*1.15+n.y*e*.7+.3,(Math.random()-.5)*e*1.5+n.z*e);let v=k0*(.7+Math.random()*.5);TC.setRGB(c[0]/255,c[1]/255,c[2]/255,T.SRGBColorSpace).multiplyScalar(v);if(b>3&&b<10&&k%3)TC.setRGB(.36,.33,.4,T.SRGBColorSpace).multiplyScalar(v);grains.setColorAt(ig,TC);ig=(ig+1)%NG}grains.instanceColor.needsUpdate=true}
 function poussiere(b,p,n,nb,t=1){let c=rvb(BLOCS[b]?.[2]||'#8a5936'),k=autour(p.x+n.x*.4,p.y+n.y*.4,p.z+n.z*.4);for(let i=0;i<nb;i++){let s=poudres[ip++%poudres.length],u=s.userData;s.visible=true;s.position.set(p.x+n.x*.15+(Math.random()-.5)*.4,p.y+n.y*.15+(Math.random()-.5)*.3,p.z+n.z*.15+(Math.random()-.5)*.4);u.v.set(n.x*.7+(Math.random()-.5)*.6,.25+Math.random()*.4+n.y*.4,n.z*.7+(Math.random()-.5)*.6);u.t=u.T=.8+Math.random()*.7;u.s=(.35+Math.random()*.4)*t;s.material.color.setRGB(c[0]/255,c[1]/255,c[2]/255,T.SRGBColorSpace).lerp(TC.set('#e8d3b4'),.35).multiplyScalar(k)}}
 const GM=new T.Matrix4(),GQ=new T.Quaternion(),GE=new T.Euler(),GS=new T.Vector3();function animerGrains(dt){let vu=false;for(let k=0;k<NG;k++){let g=lg[k];if(g.t<=0){if(g.s){g.s=0;GM.makeScale(0,0,0);grains.setMatrixAt(k,GM);vu=true}continue}vu=true;g.t-=dt;if(!g.pose){g.v.y-=dt*12;let x=g.p.x+g.v.x*dt,y=g.p.y+g.v.y*dt,z=g.p.z+g.v.z*dt;if(champ(x,y,z)>127){g.v.multiplyScalar(.28);g.v.y=Math.abs(g.v.y)*.5;if(g.v.lengthSq()<.12)g.pose=true}else g.p.set(x,y,z);g.r+=dt*(3+g.v.length()*2)}if(g.t<=0)g.pose=false;let s=g.s*Math.min(1,g.t*3);GM.compose(g.p,GQ.setFromEuler(GE.set(g.r,g.r*.7,k)),GS.set(s,s*.8,s*1.1));grains.setMatrixAt(k,GM)}grains.visible=vu;if(vu)grains.instanceMatrix.needsUpdate=true
  for(let s of poudres)if(s.visible){let u=s.userData;u.t-=dt;if(u.t<=0){s.visible=false;continue}let k=1-u.t/u.T;s.position.addScaledVector(u.v,dt*(1-k));s.scale.setScalar(u.s*(.5+1.7*k));s.material.opacity=.42*(1-k)*(1-k)*Math.min(1,k*8)}}
 const chutes=[];function lacher(b,x,y,z,nb=1){let m=new T.Mesh(forme(b),mObjet);m.scale.setScalar(.27);m.position.set(x,y,z);sc.add(m);chutes.push({m,b,nb,v:new T.Vector3((Math.random()-.5)*2,2.4,(Math.random()-.5)*2),t:0})}
 const rond=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'#aaa');q.addColorStop(.6,'#222');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
 const halos=Array.from({length:22},()=>{let s=new T.Sprite(new T.SpriteMaterial({map:rond,color:'#ffa844',transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,fog:false}));s.visible=false;sc.add(s);return s}),langues=halos.map(()=>{let f=flammes141.creer(sc,0,0,0,.42);f.visible=false;return f});let listeHalos=[],majHalos=0
 const essaim=(n,c,s)=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3).fill(-99),3));let p=new T.Points(g,new T.PointsMaterial({map:rond,color:c,size:s,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.frustumCulled=false;p.userData.l=Array.from({length:n},()=>({x:0,y:-99,z:0,p:Math.random()*9}));sc.add(p);return p},luc=essaim(38,'#d9ff7a',.1),guides=essaim(99,'#ffd35a',.13)
 // --- La main : pelle et pioche, même manche et même prise
 const mains=new T.Scene(),focale=new T.PerspectiveCamera(58,1,.03,6),lueurM=new T.HemisphereLight('#fff6e6','#b58a70',2.2),soleilM=new T.DirectionalLight('#fff0d0',1.6);soleilM.position.set(-1,2,2);mains.add(lueurM,soleilM)
 const prise=new T.Group(),porte=new T.Group();mains.add(prise);prise.add(porte)
 const metaux=['#8d95a4','#d3e2e6','#f6c23c','#48dcb0']
 // L’outil suit la diagonale du plan, manche en bas à gauche, fer en haut à droite.
 function outil(n,pelle){let g=new T.Group(),a=new T.Group(),lisse=(c,o={})=>{let m=new T.MeshStandardMaterial({color:c,roughness:.8,...o});m.defines.LISSE110='';return m},bois=lisse('#a0683a'),bois2=lisse('#6d4123'),fer=lisse(metaux[n],{roughness:n?.32:.5,metalness:n?.35:.2,side:T.DoubleSide}),cuivre=lisse('#dc9d36',{roughness:.35,metalness:.3}),X=(q,m,x,y,z,s=[1,1,1])=>{let o=new T.Mesh(q,m);o.position.set(x,y,z);o.scale.set(...s);a.add(o);return o}
  g.add(a);a.rotation.z=-Math.PI/4;let bas=-.62,haut=pelle?.4:.52
  X(new T.CylinderGeometry(.04,.034,haut-bas,14),bois,0,(haut+bas)/2,0);X(new T.CylinderGeometry(.043,.043,.2,14),bois2,0,-.36,0);for(let k=0;k<4;k++)X(new T.TorusGeometry(.043,.008,6,16),bois,0,-.44+k*.05,0).rotation.x=1.571
  if(pelle){let w=9,h=12,P=[],I=[];for(let f=0;f<2;f++)for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){let v=j/h,u=i/w*2-1,l=.185*Math.pow(1-Math.pow(clamp((v-.35)/.65,0,1),2.6),.6)*(v<.12?.72+v*2.3:1);P.push(u*l,.4+v*.47,.075*(1-u*u)*(1-.35*v)-.055*v*v-f*.016)}for(let f=0;f<2;f++)for(let j=0;j<h;j++)for(let i=0;i<w;i++){let q=f*(w+1)*(h+1)+j*(w+1)+i;f?I.push(q,q+w+1,q+1,q+1,q+w+1,q+w+2):I.push(q,q+1,q+w+1,q+1,q+w+2,q+w+1)}let q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();X(q,fer,0,0,0);X(new T.CylinderGeometry(.045,.055,.2,14),fer,0,.38,.01);X(new T.CylinderGeometry(.05,.05,.035,14),cuivre,0,.28,0)
   g.userData.motte=X(bosseler(new T.SphereGeometry(.5,14,10),.13,2),lisse('#8a5936'),0,.62,.06,[.3,.36,.17]);g.userData.motte.visible=false;a.rotation.y=0}
  else{let N=22,P=[],I=[],c=8;for(let i=0;i<=N;i++){let t=i/N*2-1,ang=t*.86,r=.62,x=Math.sin(ang)*r,y=.49+(Math.cos(ang)-1)*r*.78,e=Math.abs(t),h=.062*(1-.62*e),p=.05*(1-.86*e*e);for(let k=0;k<c;k++){let q=k/c*6.283,u=Math.cos(q),v=Math.sin(q);u=Math.sign(u)*Math.pow(Math.abs(u),.7);P.push(x+Math.sin(ang)*u*h,y+Math.cos(ang)*u*h,v*p)}}for(let i=0;i<N;i++)for(let k=0;k<c;k++){let q=i*c+k,r=i*c+(k+1)%c;I.push(q,r,q+c,r,r+c,q+c)}let q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();X(q,fer,0,0,0);X(new T.CylinderGeometry(.075,.068,.17,16),cuivre,0,.49,0);X(new T.SphereGeometry(.05,14,10),bois,0,.6,0)}
  return g}
 // Le bras du héros, aux proportions de person() (monde.js) : moufle, poignet crème, manche bombée. La manche part de la main
 // et file toujours vers l'épaule, derrière la caméra : son bout n'entre jamais dans l'image.
 const bras=new T.Group(),EPAULE=new T.Vector3(.72,-.74,.12),PAUME=new T.Vector3(.02,-.03,.03);mains.add(bras)
 const [peauM,poignetM,mancheM]=['#ffca99','#fff3d6','#24977e'].map(color=>{let m=new T.MeshStandardMaterial({color,roughness:.92});m.defines.LISSE110='';return m})
 {let boule=new T.SphereGeometry(.5,28,20),o=(g,m,z,w,h,d)=>{let a=new T.Mesh(g,m);a.position.z=z;a.scale.set(w,h,d);bras.add(a)}
  let tour=l=>new T.LatheGeometry(l.map(([r,y])=>new T.Vector2(r,y)),36).rotateX(Math.PI/2)
  o(boule,peauM,0,.22,.22,.25);o(tour([[.09,-.032],[.112,-.028],[.121,-.014],[.121,.014],[.112,.028],[.09,.032]]),poignetM,.098,1,1,1)
  o(tour([[.09,.1],[.112,.122],[.127,.155],[.135,.2],[.138,.26],[.138,.34],[.142,.6],[.15,1.6]]),mancheM,0,1,1,1)}
 // La couleur de la peau, des gants et de la manche suit la garde-robe.
 function habiller(){let [c,,q]=garde99.allure();peauM.color.set(q.gants||q.peau);mancheM.color.set(q.manches||c)}
 let tenu=null,rangTenu='',pelle=true;const outils={}
 // L’outil change tout seul : la pelle devant la terre, la pioche devant la pierre.
 function empoigner(){let d=etat(),s=barre[choix],cle=s.b?'b'+s.b:(pelle?'q':'p')+rangOutil();if(cle===rangTenu)return;rangTenu=cle;if(tenu)porte.remove(tenu);if(s.b){tenu=new T.Mesh(forme(s.b),mObjet);tenu.scale.setScalar(torche(s.b)?.62:.3);tenu.rotation.set(.15,.72,0);tenu.position.set(.01,torche(s.b)?.17:.2,-.05);if(torche(s.b))flammes141.creer(tenu,0,.1,0,.5)}else{tenu=outils[cle]??=outil(rangOutil(),pelle);tenu.scale.setScalar(.66);if(pelle)tenu.rotation.set(-.5,.35,.62);else tenu.rotation.set(-.12,2.02,.2);tenu.position.set(-.05,.25,-.12)}porte.add(tenu)}
 // --- Sons
 let souffleB=null;function choc(genre,force=1){let sortie=sons99.sortie();if(!sortie)return;let c=audioCtx;if(!souffleB){souffleB=c.createBuffer(1,c.sampleRate*.4,c.sampleRate);let d=souffleB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  let coups={pierre:[[1500,1.1,.085,.55],[240,1.2,.1,.8]],minerai:[[2100,1.6,.1,.5],[300,1.2,.08,.6]],terre:[[520,.8,.13,.8],[1900,.6,.2,.16]],bois:[[820,2.4,.09,.75]],feuille:[[3400,.7,.1,.3]],verre:[[4200,3,.16,.4]],boum:[[170,.6,.4,2.6]],pelle:[[950,.9,.16,.6],[330,.8,.12,.7],[2900,.7,.24,.13]],verse:[[1300,.5,.34,.2],[2600,.6,.26,.1]],eboule:[[420,.7,.32,1],[1200,.9,.2,.5],[180,.8,.3,1]]}[genre]||[[900,1,.1,.5]]
  for(let [f,q,l,v] of coups){let t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=souffleB;s.playbackRate.value=.85+Math.random()*.3;b.type='bandpass';b.frequency.value=f*(.9+Math.random()*.2);b.Q.value=q;g.gain.setValueAtTime(v*force*.32,t);g.gain.exponentialRampToValueAtTime(.0001,t+l);s.connect(b);b.connect(g);g.connect(sortie);s.start(t,Math.random()*.02);s.stop(t+l+.02)}}
 // --- Interface
 const p=document.createElement('div');p.id='mine110';p.hidden=true;document.body.append(p)
 const images=new Map(),atelierI=(()=>{let s=new T.Scene(),c=new T.PerspectiveCamera(26,1,.1,10),t=null,a=new T.HemisphereLight('#fff6e6','#a08070',2.4),b=new T.DirectionalLight('#fff0d0',2);b.position.set(-2,3,3);s.add(a,b);return (cle,obj,dist,cx=.9,cy=.75)=>{
  if(images.has(cle))return images.get(cle);let N=224;t??=(()=>{let r=new T.WebGLRenderTarget(N,N);r.isXRRenderTarget=true;r.texture.colorSpace=T.SRGBColorSpace;r.texture.internalFormat='RGBA8';return r})()
  s.add(obj);c.position.set(cx,cy,1).normalize().multiplyScalar(dist);c.lookAt(0,0,0);let av=R.getRenderTarget(),coul=R.getClearColor(new T.Color()),al=R.getClearAlpha(),au=R.autoClear;R.autoClear=true;R.setClearColor(0,0);R.setRenderTarget(t);R.clear();R.render(s,c);let d=new Uint8Array(N*N*4);R.readRenderTargetPixels(t,0,0,N,N,d);R.setRenderTarget(av);R.setClearColor(coul,al);R.autoClear=au;s.remove(obj)
  let q=document.createElement('canvas'),q2=document.createElement('canvas');q.width=q.height=N;q2.width=q2.height=N/2;let x=q.getContext('2d'),im=x.createImageData(N,N);for(let y=0;y<N;y++)im.data.set(d.subarray((N-1-y)*N*4,(N-y)*N*4),y*N*4);x.putImageData(im,0,0);let y=q2.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(q,0,0,N/2,N/2);let u=q2.toDataURL();images.set(cle,u);return u}})()
 const icone=b=>atelierI('o'+(torche(b)?19:b),new T.Mesh(forme(b),mIcone),torche(b)?2.1:2.75)
 const iconeOutil=(n,q)=>{let g=outil(n,q);if(g.userData.motte)g.userData.motte.visible=false;g.position.set(-.06,-.06,0);return atelierI((q?'q':'p')+n,g,3.05,.25,.1)}
 const iconeRelique=n=>{let g=relique(new T.Group(),n);return atelierI('r'+n,g,2.7,.35,.3)}
 const barre=[{},{b:19},{b:1},{b:2},{b:11},{b:13},{b:15},{b:24},{b:25}];let choix=0
 const NOMS=['Outils de pierre','Outils de fer','Outils dorés','Outils de jade']
 const nombre=b=>{let d=etat();return b<=9?d.stock[b-1]||0:d.sac[torche(b)?19:b]||0},ajoute=(b,n=1)=>{let d=etat();if(torche(b))b=19;if(b<=9)d.stock[b-1]=(d.stock[b-1]||0)+n;else d.sac[b]=(d.sac[b]||0)+n}
 const buts=[['Enlève 12 morceaux de terre ou de roche','blocs',12,30],['Pose 4 torches pour y voir clair','torches',4,30],['Trouve 6 cuivres','b4',6,50],['Fabrique des planches avec des racines','planches',4,40],['Descends à 12 mètres','prof',12,60],['Forge les outils de fer','tier',1,80],['Ouvre un coffre dans une grotte','coffres',1,80],['Récolte 8 ors','b6',8,120],['Descends à 26 mètres','prof',26,150],['Trouve 3 étoiles bleues','b9',3,300],['Retrouve 4 souvenirs pour Léo','reliques',4,200],['Complète l’étagère de Léo','reliques',12,800]]
 const FIXES=['prof','tier','reliques'],avance=()=>{let d=etat(),q=buts[d.but];return q?[q,q[1]==='prof'?d.depth:q[1]==='tier'?d.tier:q[1]==='reliques'?d.reliques.length:d.compte[q[1]]||0]:null},compter=(k,n=1)=>{let d=etat();d.compte[k]=(d.compte[k]||0)+n;verifier();conter(k,n)},conter=(k,n)=>{let t=typeof livre2==='undefined'?'':livre2.mine(k,n);if(t)annonce(t,4)}
 function verifier(){let a=avance();if(a&&a[1]>=a[0][2]){let d=etat();d.but++;S.money+=a[0][3];sons99.air('trouve');annonce('Objectif réussi ! +'+a[0][3]+' pièces',3.4);let b=buts[d.but];if(b&&!FIXES.includes(b[1]))d.compte[b[1]]=0;save();hud(true)}}
 // 2.7.43 · Pour la cloche de Léo : il prête sa bonne pioche, et la carte mène par la vieille galerie puis vers l'étoile bleue la plus proche.
 const pourLeo=()=>typeof livre2!=='undefined'&&livre2.ici(3,1),rangOutil=()=>pourLeo()?Math.max(2,etat().tier):etat().tier
 const descente=[];for(let k=0;k<34;k++){let z=C0-8-Math.min(k,18),x=k<19?C0:C0+(k-18);if(x>W-5||z<4)break;descente.push([x+.5,SOL-1-Math.floor(k*.5),z+.5])}
 let etoile=null,cherche=0,capVu='',auFond=false
 function etoileProche(){if(etoile&&monde[etoile.i]===9&&tick<cherche)return etoile;cherche=tick+4;let m=1e9,ancien=etoile;etoile=null;for(let i=0;i<W2*SOL;i++)if(monde[i]===9){let x=i%W+.5,y=Math.floor(i/W2)+.5,z=Math.floor(i/W)%W+.5,e=Math.hypot(x-pieds.x,y-pieds.y-1,z-pieds.z)-(ancien?.i===i?3:0);if(e<m){m=e;etoile={i,x,y,z}}}return etoile}
 function suivreCap(){
  let c=p.querySelector('.cap143');if(!c)return;let l=pourLeo()&&!mots&&!atelierOuvert?livre2.lu():null;c.hidden=!l;if(!l){capVu='';return}
  let prof=SOL-Math.round(pieds.y),but=null,nom='',q=etoileProche(),e=q?Math.hypot(q.x-pieds.x,q.y-pieds.y-1,q.z-pieds.z):99
  if(prof>16)auFond=true;else if(prof<3)auFond=false
  if(!auFond&&e>9){let n=0,m=1e9;descente.forEach(([x,y,z],i)=>{let v=Math.hypot(x-pieds.x,(y-pieds.y)*1.5,z-pieds.z);if(v<m){m=v;n=i}});if(m<3&&n>descente.length-3)auFond=true;let v=descente[m>3.5?n:Math.min(descente.length-1,n+3)];but={x:v[0],y:v[1],z:v[2]};nom='Vieille galerie'}
  else if((l.b9||0)<3&&q){but=q;nom='Étoile bleue'}
  let bas=26-prof,t=but?nom+' · '+Math.round(Math.hypot(but.x-pieds.x,but.y-pieds.y-1,but.z-pieds.z))+' m':'Creuse encore '+Math.max(1,bas)+' m vers le bas',h=but?but.y-pieds.y-1:-9,droit9=nom==='Étoile bleue'&&Math.hypot(but.x-pieds.x,but.z-pieds.z)<1.1,dessous=droit9&&h<-.8,sens=nom==='Vieille galerie'||!but?'':dessous?'juste sous tes pieds':droit9&&h>.8?'juste au-dessus de toi':h<-2.5?'plus bas':h>2.5?'plus haut':'à ta hauteur'
  if(t+sens!==capVu){capVu=t+sens;c.querySelector('b').textContent=t;c.querySelector('small').textContent=sens;c.querySelector('small').hidden=!sens}
  c.querySelector('svg').style.transform='rotate('+(but&&!dessous?Math.atan2(but.x-pieds.x,-(but.z-pieds.z))+yaw:Math.PI)+'rad)'
 }
 let texte='',finTexte=0,cleHud='',invite='';function annonce(t,s=2.2){let n=p.querySelector('.note110');if(n){n.textContent=t;n.hidden=false;n.style.animation='none';void n.offsetWidth;n.style.animation=''}finTexte=s}
 function hud(tout=false){if(!p.querySelector('.prof110'))return;let d=etat(),prof=Math.max(0,SOL-Math.round(pieds.y)),k=[prof,rangOutil(),choix,d.but,d.reliques.length,JSON.stringify(d.compte),...barre.map(s=>s.b?nombre(s.b):0),...d.stock,pourLeo()?livre2.lu().b9||0:-1].join();if(!tout&&k===cleHud){empoigner();return}cleHud=k;if(prof>d.depth){d.depth=prof;verifier()}conter('prof',prof)
  p.querySelector('.prof110').innerHTML='<b>'+prof+' m</b><small>Record '+d.depth+' m</small>';let a=avance(),n9=pourLeo()?Math.min(3,livre2.lu().b9||0):-1;p.querySelector('.but110').innerHTML=n9>=0?'<small>LA CLOCHE DE LÉO</small><b>'+(n9<3?'Trouve 3 étoiles bleues':'Descends à 26 mètres')+'</b><i><u style="width:'+(n9<3?n9/3:Math.min(1,prof/26))*100+'%"></u></i><em>'+(n9<3?n9+' / 3':prof+' / 26 m')+'</em>':a?'<small>OBJECTIF '+(d.but+1)+' / '+buts.length+'</small><b>'+a[0][0]+'</b><i><u style="width:'+Math.min(100,a[1]/a[0][2]*100)+'%"></u></i><em>'+Math.min(a[1],a[0][2])+' / '+a[0][2]+' · '+a[0][3]+' pièces</em>':'<small>OBJECTIFS</small><b>Tous réussis, bravo !</b>'
  p.querySelector('.barre110').innerHTML=barre.map((s,i)=>'<button type="button" data-c="'+i+'" class="'+(i===choix?'ici110':'')+(s.b&&!nombre(s.b)?' vide110':'')+'"><kbd>'+(i+1)+'</kbd>'+(s.b?'<img alt="" src="'+icone(s.b)+'"><b>'+nombre(s.b)+'</b>':'<img alt="" class="duo136" src="'+iconeOutil(rangOutil(),true)+'"><img alt="" class="duo136" src="'+iconeOutil(rangOutil(),false)+'">')+'</button>').join('')
  p.querySelector('.tresor110').innerHTML=[4,5,6,7,8,9].filter(b=>nombre(b)).map(b=>'<span><img alt="" src="'+icone(b)+'">'+nombre(b)+'</span>').join('');empoigner()}
 // --- Atelier
 const recettes=[[15,4,{13:1},'planches'],[19,3,{13:1}],[26,4,{2:4}],[27,2,{16:2}],[24,1,{5:2,19:1}],[25,2,{4:3,16:2}]],prix={4:2,5:4,6:11,7:22,8:41,9:90},forge=[[4,4],[5,6],[6,4]];let onglet=0,atelierOuvert=false
 function atelier(){
  atelierOuvert=true;liberer();let d=etat(),a=p.querySelector('.atelier110');a.hidden=false;let mise=(b,n)=>'<span class="'+(nombre(b)<n?'non110':'')+'"><img alt="" src="'+icone(b)+'">'+n+'</span>',h='',paire=n=>'<img alt="" src="'+iconeOutil(n,true)+'"><img alt="" src="'+iconeOutil(n,false)+'">'
  if(onglet===0)h='<div class="grille110">'+recettes.map(([b,n,q],i)=>{let ok=Object.entries(q).every(([k,v])=>nombre(+k)>=v);return '<article><img alt="" src="'+icone(b)+'"><div><b>'+BLOCS[b][0]+' × '+n+'</b><small>Tu en as '+nombre(b)+'</small><p>'+Object.entries(q).map(([k,v])=>mise(+k,v)).join('')+'</p></div><button data-a="f'+i+'" '+(ok?'':'disabled')+'>Fabriquer</button></article>'}).join('')+'</div>'
  if(onglet===1)h='<div class="grille110">'+Object.entries(prix).map(([b,v])=>'<article><img alt="" src="'+icone(+b)+'"><div><b>'+BLOCS[b][0]+'</b><small>'+v+' pièces l’unité · tu en as '+nombre(+b)+'</small></div><button data-a="v'+b+'" '+(nombre(+b)?'':'disabled')+'>Vendre 1</button><button data-a="t'+b+'" '+(nombre(+b)>1?'':'disabled')+'>Tout</button></article>').join('')+'</div>'
  if(onglet===2){let q=forge[d.tier];h='<div class="forge110">'+paire(d.tier)+'<div><small>TA PELLE ET TA PIOCHE</small><b>'+NOMS[d.tier]+'</b><p>Vitesse '+'★'.repeat(d.tier+1)+'☆'.repeat(3-d.tier)+'</p></div>'+(q?'<span>→</span>'+paire(d.tier+1)+'<div><small>AMÉLIORATION</small><b>'+NOMS[d.tier+1]+'</b><p>'+mise(q[0],q[1])+'</p><button data-a="p" '+(nombre(q[0])>=q[1]?'':'disabled')+'>Forger</button></div>':'<div><b>Les meilleurs outils de la vallée !</b></div>')+'</div>'}
  if(onglet===3)h='<div class="etagere136">'+RELIQUES.map(([n,t],i)=>d.reliques.includes(i)?'<article><img alt="" src="'+iconeRelique(i)+'"><b>'+n+'</b><small>'+t+'</small></article>':'<article class="vide136"><i>?</i><small>'+['Entre 0 et 9 mètres','Entre 10 et 22 mètres','Sous 23 mètres'][RELIQUES[i][2]]+'</small></article>').join('')+'</div>'
  if(onglet===4)h='<div class="chantier110"><p>'+(d.compte.total||d.hits||0)+' morceaux enlevés · record '+d.depth+' m</p><p>Un nouveau chantier ouvre une autre mine, avec de nouvelles grottes, de nouveaux coffres et de nouveaux souvenirs. Tu gardes tes ressources, tes outils et tes objectifs, mais tes galeries et tes constructions disparaissent.</p><button data-a="'+(onglet3?'neuf':'demande')+'">'+(onglet3?'Oui, changer de chantier':'Changer de chantier')+'</button></div>'
  a.innerHTML='<header><div><small>CARRIÈRE DES LUCIOLES</small><h2>L’atelier de Léo</h2></div><strong>'+S.money+' pièces</strong><button data-a="x" aria-label="Fermer">×</button></header><nav>'+['Fabriquer','Vendre','Outils','Souvenirs','Chantier'].map((n,i)=>'<button data-a="o'+i+'" class="'+(i===onglet?'ici110':'')+'">'+n+(i===3?' <em>'+d.reliques.length+'/12</em>':'')+'</button>').join('')+'</nav>'+h
 }
 let onglet3=false
 function agir(k){let d=etat()
  if(k==='x'){p.querySelector('.atelier110').hidden=true;atelierOuvert=false;onglet3=false;hud(true);capturer();return}
  if(k==='mot')return motSuivant();if(k==='sortir')return fermer();if(k==='surface'){naissance();annonce('Retour à la grande salle');capturer();return}if(k==='atelier')return atelier()
  if(k==='demande'){onglet3=true;return atelier()}if(k==='neuf'){onglet3=false;d.seed=Math.floor(dice()*999999);d.blocs={};d.ancien=[];naitre();ouvrir.monde=d.seed;naissance();installer();save();agir('x');annonce('Nouveau chantier !');return}
  if(k[0]==='o'){onglet=+k[1];return atelier()}
  if(k[0]==='f'){let [b,n,q,c]=recettes[+k[1]];if(!Object.entries(q).every(([e,v])=>nombre(+e)>=v))return;for(let [e,v] of Object.entries(q))ajoute(+e,-v);ajoute(b,n);if(c)compter(c,n);note(660,.09,.05);setTimeout(()=>note(990,.12,.05),70)}
  if(k[0]==='v'||k[0]==='t'){let b=+k.slice(1),n=k[0]==='t'?nombre(b):Math.min(1,nombre(b));if(!n)return;ajoute(b,-n);S.money+=n*prix[b]}
  if(k==='p'){let q=forge[d.tier];if(!q||nombre(q[0])<q[1])return;ajoute(q[0],-q[1]);d.tier++;sons99.air('trouve');verifier()}
  save();atelier();hud(true)}
 // --- Léo parle
 let mots=null;function dialogue(l,fin){mots={l,n:-1,fin};liberer();motSuivant()}
 function motSuivant(){let c=p.querySelector('.parle136');if(!mots||!c)return;mots.n++;if(mots.n>=mots.l.length){let f=mots.fin;mots=null;c.hidden=true;f?.();if(!atelierOuvert)capturer();return}c.hidden=false;c.innerHTML='<img alt="" src="'+buste93(4)+'"><div><small>LÉO · LAPIDAIRE</small><p>'+mots.l[mots.n]+'</p></div><button type="button" data-a="mot">'+(mots.n<mots.l.length-1?'Continuer':'D’accord')+' <kbd>E</kbd></button>';note(360+Math.random()*60,.05,.03)}
 const PAROLES=['Écoute la paroi. Quand les lucioles tournent en rond, c’est qu’un souvenir dort derrière.','La terre, à la pelle. La pierre, à la pioche. Et Mossy, tout doucement.','J’ai trié tes cailloux par couleur. Puis par taille. Puis je les ai mélangés, c’était plus joli.','Les racines, garde-les. On en fait de très bonnes planches.','Plus on descend, plus la pierre est tiède. Tu sais pourquoi, toi.']
 function parlerLeo(){let d=etat();if(!d.accueil136){d.accueil136=1;save();return dialogue(['Ah, te voilà en bas ! Attention à la tête. Moi, je n’ai jamais eu le problème.','La vallée oublie vite, mais la terre garde tout. Des jouets, des lanternes, des bouts de fête. Il y a douze souvenirs là-dessous.','Les lucioles les sentent. Là où elles dansent en doré, creuse. Je leur ai fait une étagère.','La pelle pour la terre, la pioche pour la pierre. Le minerai est à toi : vends-le, ou fabrique avec.','Et creuse en douceur. Mossy dort juste en dessous.'])}
  let q=d.montre136;delete d.montre136;if(q!=null){save();return dialogue([RELIQUES[q][0]+' ! Donne, donne. Doucement.',RELIQUES[q][1],d.reliques.length===12?'Douze sur douze. Regarde-la, cette étagère. On dirait que la vallée se souvient de son enfance.':'Sur l’étagère, avec les autres. Ça fait '+d.reliques.length+' sur 12.'],()=>{onglet=3;atelier()})}
  dialogue([PAROLES[Math.floor(Math.random()*PAROLES.length)]],()=>atelier())}
 // --- Joueur
 const pieds=new T.Vector3(),vit=new T.Vector3(),cle={};let yaw=0,pitch=0,auSol=false,balance=0,pasFait=0,coup=1,mine=false,visee=null,rythme=0,equipe=0,secousse=0,marche=0,poseT=0,luxS=0,luxF=1,visible=false,meche=[],taps=0
 function naissance(){let x=RAIL+1.15,z=ARRET-2.6,y=solSous(x,z,42.6);pieds.set(x,y+.02,z);vit.set(0,0,0);yaw=.12;pitch=-.03;marche=0;for(let k in cle)cle[k]=false;mine=false}
 // Hauteur du sol sous les pieds, cherchée depuis une petite marche.
 function plancher(x,z,y,bas=.7){let m=-9;for(let [u,v] of [[0,0],[.15,0],[-.15,0],[0,.15],[0,-.15]]){let q=y;if(solide(x+u,q,z+v)){if(!u&&!v)return 99;continue}while(q>y-bas-.62&&!solide(x+u,q-.09,z+v))q-=.09;if(q<=y-bas-.62)continue;let a=q-.09,b=q;for(let k=0;k<5;k++){let c=(a+b)/2;solide(x+u,c,z+v)?a=c:b=c}m=Math.max(m,b)}return m}
 const RINGS=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25],[.18,.18],[-.18,.18],[.18,-.18],[-.18,-.18]]
 const degage=(x,y,z,bas=.72)=>{for(let h of [bas,1.2,1.66])for(let [u,v] of RINGS)if(solide(x+u,y+h,z+v))return false;return x>1.4&&z>1.4&&x<W-1.4&&z<W-1.4}
 const heurte=(x,y,z)=>!degage(x,y,z,.3)
 function glisser(dx,dz){let x=pieds.x+dx,z=pieds.z+dz,y=pieds.y;if(auSol){let h=plancher(x,z,y+.62,.6);if(h===99)return false;if(h>-9)y=Math.max(h,y-.5);if(h>-9&&h<pieds.y-.5)y=pieds.y}if(!degage(x,y,z,auSol?.72:.35))return false;if(auSol&&y!==pieds.y&&Math.abs(y-pieds.y)<.66){marche+=pieds.y-y;pieds.y=y}pieds.x=x;pieds.z=z;return true}
 function marcher(dt){
  yaw+=((cle.arrowleft?1:0)-(cle.arrowright?1:0))*dt*2;pitch=clamp(pitch+((cle.arrowup?1:0)-(cle.arrowdown?1:0))*dt*1.6,-1.55,1.55)
  let f=(cle.z||cle.w?1:0)-(cle.s?1:0),s=(cle.d?1:0)-(cle.q||cle.a?1:0),n=Math.hypot(f,s)||1,cours=cle.shift&&f>0,v=cours?6.1:4.3,bx=(s*Math.cos(yaw)-f*Math.sin(yaw))/n*v,bz=(-s*Math.sin(yaw)-f*Math.cos(yaw))/n*v;if(!f&&!s)bx=bz=0
  let k=1-Math.exp(-dt*(auSol?13:4.5));vit.x+=(bx-vit.x)*k;vit.z+=(bz-vit.z)*k;if(cle[' ']&&auSol){vit.y=8.3;auSol=false}vit.y=Math.max(-30,vit.y-25*dt)
  let m=vit.y,d=Math.hypot(vit.x,vit.z)*dt,pas=Math.ceil(d/.12)||1,x0=pieds.x,z0=pieds.z
  if(d>1e-5)for(let i=0;i<pas;i++){let ux=vit.x*dt/pas,uz=vit.z*dt/pas;if(glisser(ux,uz))continue
   let px=pieds.x+ux*2,pz=pieds.z+uz*2,y=pieds.y+1,gx=champ(px+.3,y,pz)-champ(px-.3,y,pz),gz=champ(px,y,pz+.3)-champ(px,y,pz-.3),l=Math.hypot(gx,gz);if(l>20){gx/=l;gz/=l;let q=ux*gx+uz*gz;if(q>0&&glisser(ux-gx*q*1.02,uz-gz*q*1.02))continue}
   if(glisser(ux,0)||glisser(0,uz))continue;break}
  let reel=dt?Math.hypot(pieds.x-x0,pieds.z-z0)/dt:0
  // Chute, saut et sol
  let dy=vit.y*dt;if(dy>0){if(solide(pieds.x,pieds.y+1.76+dy,pieds.z)){vit.y=0;dy=0}pieds.y+=dy;auSol=false}
  else{let etait=auSol,h=plancher(pieds.x,pieds.z,pieds.y+.45,Math.max(.12,-dy)+(etait?.4:0));if(h===99){pieds.y+=.1;vit.y=0;auSol=true}else if(h>-9&&(pieds.y+dy<=h+.02||etait&&h>pieds.y-.42)){if(Math.abs(pieds.y-h)<.66&&etait)marche+=pieds.y-h;pieds.y=h;auSol=true;vit.y=0;if(m<-7){secousse=Math.min(.3,-m*.016);let b=sousPieds();choc(BLOCS[b]?.[4]||'terre',1);V1.set(pieds.x,pieds.y+.05,pieds.z);if(estMatiere(b)){jaillir(b,V1,HAUT,8,.6);poussiere(b,V1,HAUT,3,1.3)}}}else{auSol=false;pieds.y+=dy}}
  marche*=Math.exp(-dt*13);if(pieds.y<0)naissance()
  if(auSol&&reel>.6){balance+=reel*dt*1.75;pasFait+=reel*dt;if(pasFait>1.9){pasFait=0;choc(BLOCS[sousPieds()]?.[4]||'terre',.36)}}
  eye.fov+=((cours&&reel>4.6?80:72)-eye.fov)*(1-Math.exp(-dt*7));return reel
 }
 const V1=new T.Vector3(),HAUT=new T.Vector3(0,1,0),sousPieds=()=>{let a=Math.floor(pieds.x),b=Math.floor(pieds.y-.35),c=Math.floor(pieds.z);return lire(a,b,c)||lire(a,b-1,c)||11}
 const VISE=new T.Vector3(),NORM=new T.Vector3()
 function normale(x,y,z,o){let e=.32;o.set(champ(x-e,y,z)-champ(x+e,y,z),champ(x,y-e,z)-champ(x,y+e,z),champ(x,y,z-e)-champ(x,y,z+e));let l=o.length();return l>1?o.divideScalar(l):o.copy(VISE).negate()}
 function viser(){
  eye.getWorldDirection(VISE);let o=eye.position,d=VISE,t=.1,touche_=(t)=>{let x=o.x+d.x*t,y=o.y+d.y*t,z=o.z+d.z*t;return champ(x,y,z)>127.5?1:objet(x,y,z,true)?2:0},k=0
  for(;t<4.7;t+=.07)if(k=touche_(t))break;if(!k)return null;let a=t-.07,b=t;for(let i=0;i<5;i++){let c=(a+b)/2;touche_(c)?b=c:a=c}
  let q=new T.Vector3(o.x+d.x*b,o.y+d.y*b,o.z+d.z*b),x=Math.floor(q.x),y=Math.floor(q.y),z=Math.floor(q.z)
  if(k===2){let u=q.x-x-.5,v=q.y-y-.5,w=q.z-z-.5,m=Math.max(Math.abs(u),Math.abs(v),Math.abs(w)),n=new T.Vector3(m===Math.abs(u)?Math.sign(u):0,m===Math.abs(v)&&m!==Math.abs(u)?Math.sign(v):0,m===Math.abs(w)&&m!==Math.abs(u)&&m!==Math.abs(v)?Math.sign(w):0);return borne(x,y,z)&&monde[ID(x,y,z)]?{x,y,z,b:monde[ID(x,y,z)],n,t:b,p:q}:null}
  // Dans la matière : la case pleine la plus proche du point touché.
  let n=normale(q.x,q.y,q.z,new T.Vector3()),m=-1,X=0,Y=0,Z=0,a0=Math.floor(q.x-.5),b0=Math.floor(q.y-.5),c0=Math.floor(q.z-.5);for(let v=0;v<2;v++)for(let w=0;w<2;w++)for(let u=0;u<2;u++){let A=a0+u,B=b0+v,C=c0+w;if(!borne(A,B,C))continue;let i=ID(A,B,C);if(dens[i]<128)continue;let g=2-Math.hypot(A+.5-q.x,B+.5-q.y,C+.5-q.z)+((monde[i]>3&&monde[i]<10||monde[i]>27)?.35:0);if(g>m){m=g;X=A;Y=B;Z=C}}
  return m<0?null:{x:X,y:Y,z:Z,b:monde[ID(X,Y,Z)],n,t:b,p:q,doux:true}}
 // --- Creuser : chaque coup retire un peu de matière autour du point touché. Une case vidée donne son contenu.
 const RAYON=1.55
 function entamer(h,budget){
  let l=[],tot=0,{p:q}=h,dur=BLOCS[h.b][1];for(let y=Math.floor(q.y-RAYON);y<=q.y+RAYON;y++)for(let z=Math.floor(q.z-RAYON);z<=q.z+RAYON;z++)for(let x=Math.floor(q.x-RAYON);x<=q.x+RAYON;x++){if(!borne(x,y,z))continue;let i=ID(x,y,z),b=monde[i];if(!dens[i]||b===10||b&&!estMatiere(b))continue;let but=x===h.x&&y===h.y&&z===h.z,e=Math.hypot(x+.5-q.x,y+.5-q.y,z+.5-q.z),w=Math.pow(Math.max(0,1-e/RAYON),1.6);if(but)w=Math.max(w,.75);else if(b>3&&b<10||b===29)w*=.25;else if(!b)w*=.5;if(w<=0)continue;w*=Math.min(1.6,dur/(BLOCS[b]?.[1]||dur));l.push([i,x,y,z,b,w]);tot+=w}
  let k=budget*127/tot,vides=[];for(let e of l){let [i,,,,b,w]=e;dens[i]=Math.max(0,dens[i]-k*w);if(b&&dens[i]<128)vides.push(e)}
  // Une motte qui ne tient plus à rien s’effrite.
  for(let e of l){let [i,,,,b]=e;if(b&&dens[i]>127&&b!==29&&!(b>3&&b<10)&&![1,-1,W,-W,W2,-W2].some(j=>dens[i+j]>127)){dens[i]=90;vides.push(e)}}
  vider(vides);if(vides.length)cueillir(q,1.15);let r=RAYON+.5;refaire(Math.floor(q.x-r)-1,Math.floor(q.y-r)-1,Math.floor(q.z-r)-1,Math.ceil(q.x+r)+1,Math.ceil(q.y+r)+1,Math.ceil(q.z+r)+1);return vides}
 function vider(vides,poche=false){if(!vides.length)return;let cases=[],or=false
  for(let [i,x,y,z,b] of vides){monde[i]=0;nature[i]=0;retenir(i,0);cases.push(i);if(b>6&&b<10)or=[x,y,z]
   if(b===29)trouver(x,y,z);else if(poche)ajoute(b===12?11:b===28?13:b);else lacher(b===12?11:b===28?13:b,x+.5,y+.5,z+.5)
   if(b>=4&&b<=9)note(760+b*60,.2,.03,1300+b*60)
   for(let [a,c,e] of DIRS){let t=lire(x+a,y+c,z+e);if(torche(t)){let [u,w]=[[0,0],[1,0],[-1,0],[0,1],[0,-1]][t-19];if(t===19?c===1:a===-u&&e===-w){change(x+a,y+c,z+e,0);lacher(19,x+a+.5,y+c+.5,z+e+.5)}}}}
  let d=etat(),n=vides.length;d.hits+=n;d.compte.total=(d.compte.total||d.hits-n)+n;atelier60.xp(2,2*n);compter('blocs',n)
  if(or)eclairer(or[0]-10,or[1]-10,or[2]-10,or[0]+10,or[1]+10,or[2]+10);laisserPasser(cases);if(touche[3]>=0)salir(touche[0]-1,touche[1]-1,touche[2]-1,touche[3]+1,touche[4]+1,touche[5]+1);if(or)salir(or[0]-10,or[1]-10,or[2]-10,or[0]+10,or[1]+10,or[2]+10);save()}
 // Défaire un objet posé : planches, briques, torche, coffre…
 let progres=0,surQuoi=-1;function demonter(h){let {x,y,z,b}=h,i=ID(x,y,z),c={x:x+.5,y:y+.5,z:z+.5};if(b===18)return coffre(h);change(x,y,z,0);if(b!==27)lacher(torche(b)?19:b,c.x,c.y,c.z);jaillir(b,c,HAUT,12,1,false);choc(BLOCS[b][4],1.4);majHalos=0;let d=etat();d.hits++;d.compte.total=(d.compte.total||d.hits-1)+1;compter('blocs');save()}
 function coffre(h){let {x,y,z}=h,l=[];change(x,y,z,0);let n=25+Math.floor(Math.random()*50),c={x:x+.5,y:y+.6,z:z+.5};S.money+=n;l.push(n+' pièces');if(Math.random()<.6){S.bag.Cristal=(S.bag.Cristal||0)+2;l.push('2 cristaux')}else{S.bag.Cocon=(S.bag.Cocon||0)+2;l.push('2 cocons')}ajoute(19,4);l.push('4 torches');jaillir(6,c,HAUT,26,1.2,false);choc('bois',1.5);sons99.air('trouve');annonce('Coffre ouvert : '+l.join(', '),4);compter('coffres');save();hud(true)}
 // --- Surprises
 let revele=null,visiteur=null
 function trouver(x,y,z){let d=etat(),prof=SOL-y,rang=prof<10?0:prof<23?1:2;nids=nids.filter(v=>v.i!==ID(x,y,z));let l=RELIQUES.map((r,n)=>n).filter(n=>!d.reliques.includes(n)),q=l.filter(n=>RELIQUES[n][2]===rang),n=(q.length?q:l.filter(n=>RELIQUES[n][2]<rang))[0],c={x:x+.5,y:y+.5,z:z+.5};jaillir(6,c,HAUT,24,1,false);sons99.air('trouve')
  if(n==null){S.money+=60;annonce('Un vieux trésor de la vallée · +60 pièces',4);return}
  d.reliques.push(n);d.montre136=n;let g=[60,90,140][RELIQUES[n][2]];S.money+=g;let o=relique(vivant,n);o.position.set(c.x,c.y,c.z);o.scale.setScalar(.01);revele={o,t:0,n,g,de:o.position.clone()};let f=p.querySelector('.fiche136');f.innerHTML='<small>SOUVENIR ENFOUI · '+d.reliques.length+' / 12</small><h3>'+RELIQUES[n][0]+'</h3><p>'+RELIQUES[n][1]+'</p><em>+'+g+' pièces · Montre-le à Léo</em>';f.hidden=false;setTimeout(verifier,2600);save()}
 // De temps en temps, creuser réserve autre chose que de la terre.
 function surprise(h){let d=etat();d.calme136=(d.calme136||0)+1;let n=d.surprises136||0;if(d.calme136<(n?34:14)||Math.random()>.05+(d.calme136-34)*.012&&n)return;d.calme136=0;d.surprises136=n+1;let c={x:h.p.x+h.n.x*.2,y:h.p.y+h.n.y*.2,z:h.p.z+h.n.z*.2},k=n%4
  if(k===0||k===2){if(!visiteur){let i=[0,3,6,9,15,18,27,33][Math.floor(Math.random()*8)],o=pet(vivant,i);o.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=false});let y=solSous(c.x,c.z,c.y+.4);visiteur={o,i,t:0,x:c.x,y,z:c.z,b:h.b,don:false};o.position.set(c.x,y-1.2,c.z);o.scale.setScalar(.6);annonce('Quelqu’un remue sous la terre…',2.4);choc('eboule',.6)}}
  else if(k===1){jaillir(8,c,h.n,46,1.4,false);poussiere(8,c,h.n,5,1.4);choc('verre',1.6);sons99.air('trouve');S.bag.Cristal=(S.bag.Cristal||0)+1;ajoute(8,2);annonce('Une géode ! +1 cristal et 2 améthystes',4)}
  else{let g=30+Math.floor(Math.random()*40);S.money+=g;ajoute(19,3);jaillir(6,c,h.n,38,1.3,false);choc('minerai',1.3);sons99.air('trouve');annonce('Une vieille bourse oubliée · +'+g+' pièces et 3 torches',4)}
  save();hud(true)}
 function animerSurprises(dt){
  if(revele){let r=revele,o=r.o;r.t+=dt;let k=clamp(r.t/.9,0,1),e=1-Math.pow(1-k,3);eye.getWorldDirection(V1);let L=.3;while(L<2.1&&champ(eye.position.x+V1.x*L,eye.position.y+V1.y*L,eye.position.z+V1.z*L)<128)L+=.1;r.l=li(r.l||L,L,Math.min(1,dt*8));let l=Math.max(.34,r.l-.42);r.f=l/1.75;let cx=eye.position.x+V1.x*l,cy=eye.position.y+V1.y*l+.12*r.f,cz=eye.position.z+V1.z*l;o.position.set(li(r.de.x,cx,e),li(r.de.y,cy,e),li(r.de.z,cz,e));o.rotation.y=r.t*1.5;o.scale.setScalar(.62*r.f*Math.min(e,clamp((4.6-r.t)/.4,0,1)));if(r.t<3.5&&Math.random()<dt*16)jaillir(6,{x:o.position.x,y:o.position.y-.1,z:o.position.z},HAUT,1,.35,false);if(r.t>4.6){vivant.remove(o);revele=null;p.querySelector('.fiche136').hidden=true}}
  if(visiteur){let v=visiteur,o=v.o;v.t+=dt;let t=v.t,s=clamp(t/.6,0,1),q=clamp((t-4.4)/.5,0,1),saut=Math.abs(Math.sin(clamp(t-1,0,2.4)*5.2))*.18*(t<3.4?1:0);o.position.y=v.y-1.05*(1-(1-Math.pow(1-s,3)))-1.1*q*q+saut;let but=Math.atan2(pieds.x-v.x,pieds.z-v.z);o.rotation.y=but+Math.sin(t*7)*.12*(1-q);if(t<.7&&Math.random()<dt*50||q>.05&&q<.9&&Math.random()<dt*50)jaillir(estMatiere(v.b)?v.b:11,{x:v.x,y:v.y+.05,z:v.z},HAUT,2,.8,true)
   if(t>1.4&&!v.don){v.don=true;let g=estMatiere(v.b)&&ROCHE[v.b]?6:4,n=g===6?2:3;lacher(g,v.x,v.y+.8,v.z,n);annonce((names[v.i]||'Une créature')+' creusait aussi ! Il te laisse un cadeau.',3.6);note(980,.08,.05,1400);setTimeout(()=>note(1300,.1,.05,1750),110)}if(t>5){vivant.remove(o);visiteur=null}}
 }
 function poser(){let h=visee;if(!h||poseT>0)return;if(h.b===18)return coffre(h);let s=barre[choix];if(!s.b)return annonce('Choisis quoi poser avec 2 à 9 ou la molette',1.6);if(!nombre(s.b))return annonce('Plus de '+BLOCS[s.b][0].toLowerCase()+' · fabrique ou creuse',1.8)
  let x,y,z,b=s.b,n=h.n;if(torche(h.b))return;if(h.doux){let ok=false;for(let e of [.12,.35,.6,.85]){x=Math.floor(h.p.x+n.x*e);y=Math.floor(h.p.y+n.y*e);z=Math.floor(h.p.z+n.z*e);if(borne(x,y,z)&&!monde[ID(x,y,z)]){ok=true;break}}if(!ok)return}else{x=h.x+n.x;y=h.y+n.y;z=h.z+n.z}
  if(!borne(x,y,z)||x<1||z<1||x>W-2||z>W-2||y>H-3||plein(lire(x,y,z))||torche(lire(x,y,z)))return
  if(b===19){if(!plein(lire(x,y-1,z))){let m=[[1,0,20],[-1,0,21],[0,1,22],[0,-1,23]].filter(([u,v])=>plein(lire(x+u,y,z+v))).sort((a,c)=>n.x*a[0]+n.z*a[1]-n.x*c[0]-n.z*c[1])[0];if(!m)return annonce('Pose la torche au sol ou contre un mur',1.6);b=m[2]}else if(Math.abs(n.y)<.5){let m=[[1,0,20],[-1,0,21],[0,1,22],[0,-1,23]].filter(([u,v])=>plein(lire(x+u,y,z+v))).sort((a,c)=>n.x*a[0]+n.z*a[1]-n.x*c[0]-n.z*c[1])[0];if(m)b=m[2]}}
  let i=ID(x,y,z),u=dens[i],nu=nature[i];if(plein(b)){monde[i]=b;nature[i]=0;dens[i]=estMatiere(b)?255:0;let gene=Math.hypot(x+.5-pieds.x,z+.5-pieds.z)<.85&&y+1>pieds.y+.1&&y<pieds.y+1.75&&heurte(pieds.x,pieds.y,pieds.z);monde[i]=0;dens[i]=u;nature[i]=nu;if(gene)return annonce('Recule un peu',1.2)}
  change(x,y,z,b);ajoute(b,-1);choc(estMatiere(b)?ROCHE[b]?'pierre':'verse':BLOCS[b][4],1.1);if(estMatiere(b)){let c={x:x+.5,y:y+.5,z:z+.5};jaillir(b,c,HAUT,16,.7);poussiere(b,c,HAUT,3)}coup=0;poseT=.2;majHalos=0;if(torche(b))compter('torches');if(b===25){meche.push({x,y,z,t:2});note(520,.5,.03,1200)}save();hud()}
 function exploser({x,y,z}){choc('boum',1.4);choc('eboule',1.3);note(74,.6,.13,28);secousse=.55;let vides=[],c={x:x+.5,y:y+.5,z:z+.5};for(let b=-4;b<=4;b++)for(let a=-4;a<=4;a++)for(let e=-4;e<=4;e++){let X=x+a,Y=y+b,Z=z+e,q=Math.hypot(a,b,e);if(q>4||!borne(X,Y,Z))continue;let i=ID(X,Y,Z),m=monde[i],v=Math.round(255*clamp((q-3+.35*Math.sin(a*2+e*3+b))*.5+.5,0,1));if(m===10||m===18||m===29)continue;if(m===25&&q>.1){let f=meche.find(v=>v.x===X&&v.y===Y&&v.z===Z);if(f)f.t=Math.min(f.t,.18);else if(q<3)meche.push({x:X,y:Y,z:Z,t:.18});continue}if(m&&!estMatiere(m)){if(q<2.7||q<.1){monde[i]=0;nature[i]=0;retenir(i,0);if(m!==25)ajoute(m)}continue}if(v<dens[i]){dens[i]=v;if(m&&v<128)vides.push([i,X,Y,Z,m])}}
  vider(vides,true);cueillir(c,4);for(let k=0;k<5;k++){V1.set((Math.random()-.5),Math.random(),(Math.random()-.5)).normalize();jaillir(vides[k*7]?.[4]||1,c,V1.clone(),22,2.4,false)}poussiere(1,c,HAUT,14,3.4)
  eclairer(x-18,y-18,z-18,x+18,H-1,z+18);refaire(x-6,y-6,z-6,x+6,y+6,z+6);salir(x-17,y-17,z-17,x+17,y+17,z+17);let d=Math.hypot(pieds.x-x-.5,pieds.y-y,pieds.z-z-.5)||1;if(d<6){vit.set((pieds.x-x-.5)/d*7,6,(pieds.z-z-.5)/d*7);auSol=false}save();hud(true);majHalos=0}
 // --- Image
 const JOUR=new T.Color('#fff3dc'),NUIT=new T.Color('#5d70b4').multiplyScalar(.5),CIEL=new T.Color(),FOND=new T.Color()
 function ambiance(dt,oeil){
  let m=S.clock%1440/60,nuit=clamp(Math.max(6.6-m,m-18)/1.6,0,1);uni.temps.value=tick;let ex=Math.floor(oeil.x),ey=Math.floor(oeil.y),ez=Math.floor(oeil.z),i=borne(ex,ey,ez)?ID(ex,ey,ez):-1,s=i<0?0:soleil[i]/15,f=i<0?0:feu[i]/15,q=1-Math.exp(-dt*4);luxS+=(s-luxS)*q;luxF+=(f-luxF)*q
  uni.jour.value.copy(JOUR).lerp(NUIT,nuit);if(S.sky===2)uni.jour.value.multiplyScalar(.7);CIEL.set(S.sky===2?'#9fb4bf':'#a6def5').lerp(FOND.set('#1a2348'),nuit);uni.ciel.value.set('#1a1216').lerp(FOND.set('#33231c'),clamp(luxF,0,1)*.6);uni.brume.value=.024-.006*luxF;sc.background=oeil.y>34?CIEL:uni.ciel.value;if(rayon){rayon.material.uniforms.c.value.copy(uni.jour.value);rayon.visible=oeil.y>34}
  let lm=clamp(Math.max(luxS*(1-.6*nuit),luxF*1.05,.42),.42,1);mObjet.uniforms.force.value.set(luxS,Math.max(.5,luxF),1,1);lueurM.intensity=1.75*lm+.1;soleilM.intensity=1.45*lm;lueurM.color.set('#fff6e6').lerp(FOND.set('#ffc88c'),clamp(luxF-luxS,0,1)*.7)
  uni.choc.value.w=Math.max(0,uni.choc.value.w-dt*.55);return nuit}
 function rendre(dt,cam=eye,main=true){
  let nuit=ambiance(dt,cam.position),ex=Math.floor(cam.position.x),ey=Math.floor(cam.position.y),ez=Math.floor(cam.position.z)
  if((majHalos-=dt)<0){majHalos=.5;listeHalos=[];for(let y=Math.max(0,ey-9);y<Math.min(H,ey+10);y++)for(let z=Math.max(0,ez-18);z<Math.min(W,ez+19);z++)for(let x=Math.max(0,ex-18);x<Math.min(W,ex+19);x++){let b=monde[x+z*W+y*W2];if(torche(b)||b===24){let [a,c]=torche(b)?[[0,0],[.22,0],[-.22,0],[0,.22],[0,-.22]][b-19]:[0,0];listeHalos.push([x+.5+a,y+(torche(b)?.68+(a||c?.18:0):.52),z+.5+c,b])}}listeHalos.sort((a,b)=>dist(a[0],a[2],ex,ez)-dist(b[0],b[2],ex,ez))}
  halos.forEach((o,k)=>{let v=listeHalos[k],f=langues[k];o.visible=!!v;f.visible=!!v&&v[3]!==24;if(f.visible)f.position.set(v[0],v[1]-.12,v[2]);if(!v)return;o.position.set(v[0],v[1],v[2]);o.scale.setScalar((v[3]===24?1.9:1.25)*(1+.07*Math.sin(tick*11+k*2.3)));o.material.opacity=v[3]===24?.34:.46})
  let a=luc.geometry.attributes.position;luc.userData.l.forEach((e,k)=>{if(dist(e.x,e.z,ex,ez)>13||Math.abs(e.y-ey)>8){for(let t=0;t<4;t++){let x=cam.position.x+Math.random()*24-12,y=cam.position.y+Math.random()*10-5,z=cam.position.z+Math.random()*24-12;if(champ(x,y,z)<20&&borne(Math.floor(x),Math.floor(y),Math.floor(z))){e.x=x;e.y=y;e.z=z;break}else e.y=-99}}a.setXYZ(k,e.x+.5*Math.sin(tick*.7+e.p*3),e.y+.35*Math.sin(tick*.9+e.p),e.z+.5*Math.cos(tick*.6+e.p*2))});a.needsUpdate=true;luc.material.opacity=.55+.4*Math.sin(tick*2.1)
  // Les lucioles dorées tournent devant chaque souvenir enfoui.
  let g=guides.geometry.attributes.position;for(let k=0;k<99;k++){let n=nids[Math.floor(k/9)];if(!n){g.setXYZ(k,0,-99,0);continue}let j=k%9,t=tick*(.9+.13*j)+j*.7,r=.18+.07*j;g.setXYZ(k,n.air.x+Math.cos(t)*r,n.air.y+.35*Math.sin(t*.63+j),n.air.z+Math.sin(t)*r)}g.needsUpdate=true;guides.material.opacity=.75+.25*Math.sin(tick*3)
  cam.aspect=focale.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();focale.updateProjectionMatrix();lumiere110.rendre(R,sc,cam,{nuit:0,pluie:0,rayon:.8});if(!main||portails130.tenue)return;let au=R.autoClear;R.autoClear=false;R.clearDepth();R.render(mains,focale);R.autoClear=au
 }
 function vivreLeo(dt){if(!leo)return;let a=Math.hypot(pieds.x-leo.position.x,pieds.z-leo.position.z)<6?Math.atan2(pieds.x-leo.position.x,pieds.z-leo.position.z):1.9,r=a-leo.rotation.y;leo.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*(1-Math.exp(-dt*4));stride(leo,dt,0)}
 function frame(dt){
  if(!visible)return false
  if(wagonnet136.actif){wagonnet136.frame(dt);return true}
  avancer(2.5);vivreLeo(dt);let fini=1
  if(!atelierOuvert){
   if(mots){for(let k in cle)cle[k]=false;mine=false}
   let u=marcher(Math.min(dt,.05)),b=auSol?Math.min(1,u/4.3):0;secousse=Math.max(0,secousse-dt*1.5)
   eye.position.set(pieds.x+Math.cos(yaw)*Math.sin(balance)*.035*b,pieds.y+marche+1.58+Math.abs(Math.cos(balance))*.055*b-secousse*.22*Math.abs(Math.sin(secousse*24)),pieds.z-Math.sin(yaw)*Math.sin(balance)*.035*b);eye.rotation.set(pitch+secousse*.05*Math.sin(tick*47),yaw+secousse*.05*Math.sin(tick*39),Math.sin(balance)*.0045*b,'YXZ');eye.updateMatrixWorld(true)
   let h=viser();visee=h;poseT-=dt;let s=barre[choix]
   if(h&&!s.b&&coup>=1){let q=h.doux&&!ROCHE[h.b];if(q!==pelle){pelle=q;equipe=Math.max(equipe,.55);empoigner()}}
   anneau.visible=!!h&&!!h.doux&&!mots;if(anneau.visible){anneau.position.copy(h.p).addScaledVector(h.n,.05);V1.copy(anneau.position).add(h.n);anneau.lookAt(V1);anneau.material.opacity=.3+.2*Math.sin(tick*4)}
   let v=(s.b?.55:1)*[1,1.65,2.5,3.6][rangOutil()]*(1+atelier60.tier(2)*.08),duree=(pelle&&!s.b?.44:.38)/(1+.12*rangOutil()),avant=coup
   if(mine&&coup>=1){coup=0;fini=0}if(coup<1)coup=Math.min(1,coup+dt/duree)
   if(avant<.42&&coup>=.42&&fini&&h&&(mine||taps>0)){taps=0
    if(h.b===10){choc('pierre',.9);jaillir(3,h.p,h.n,4,.6);annonce('Cette roche-là porte la vallée. On n’y touche pas.',1.6)}
    else if(h.doux){let roche=ROCHE[h.b]===1,budget=duree*v/BLOCS[h.b][1]*1.7,mt=tenu?.userData?.motte;uni.choc.value.set(h.p.x-h.n.x*.1,h.p.y-h.n.y*.1,h.p.z-h.n.z*.1,roche?1:0);let vides=entamer(h,budget)
     if(roche){choc(h.b>3?'minerai':'pierre',.95);jaillir(h.b,h.p,h.n,7,.9);poussiere(h.b,h.p,h.n,1,.8);if(vides.length){choc('eboule',.5);jaillir(vides[0][4],h.p,h.n,14,1.15);poussiere(vides[0][4],h.p,h.n,3,1.3);secousse=Math.max(secousse,.05)}}
     else{choc('pelle',1);jaillir(h.b,h.p,h.n,12,.75);poussiere(h.b,h.p,h.n,2);if(mt&&pelle&&!s.b){mt.visible=true;let tb=h.b>27?11:h.b;mt.userData.b=tb;mt.material.color.set(BLOCS[tb][2]);versee=false}if(vides.length)jaillir(h.b,h.p,h.n,12,.9)}
     if(vides.length)surprise(h)}
    else{let i=ID(h.x,h.y,h.z);if(surQuoi!==i){surQuoi=i;progres=0}progres+=duree*v/BLOCS[h.b][1]*1.15;choc(BLOCS[h.b][4],.8);jaillir(h.b,h.p,h.n,5,.8,false);if(progres>=1){progres=0;demonter(h);visee=null}}}
   // La terre quitte la pelle en fin de geste.
   let mt=tenu?.userData?.motte;if(mt?.visible&&coup>.8&&!versee){versee=true;mt.visible=false;choc('verse',.8);V1.set(.9,.05,-1.5).applyMatrix4(eye.matrixWorld);NORM.set(.6,.35,-.3).transformDirection(eye.matrixWorld);jaillir(mt.userData.b||11,V1,NORM,26,.8,true);poussiere(11,V1,NORM,2)}
   if(droit&&poseT<=0)poser()
   for(let m of meche){m.t-=dt;if(Math.random()<dt*22)jaillir(6,{x:m.x+.5,y:m.y+1.05,z:m.z+.5},HAUT,1,.4,false)}for(let m of meche.filter(m=>m.t<=0))exploser(m);meche=meche.filter(m=>m.t>0)
   // La main : la pioche tombe en arc, la pelle pousse, soulève puis verse sur le côté.
   let e=Math.sqrt(coup),g1=Math.sin(e*Math.PI),g2=Math.sin(coup*coup*Math.PI),lent=.006*Math.sin(tick*1.9);if(rangTenu!==rangAvant){rangAvant=rangTenu;equipe=1}equipe*=Math.exp(-dt*11);let bl=!!s.b
   if(pelle&&!bl){let pousse=Math.sin(clamp(coup/.45,0,1)*Math.PI*.5)*(coup<.45?1:clamp(1-(coup-.45)/.3,0,1)),leve=Math.sin(clamp((coup-.38)/.62,0,1)*Math.PI)
    prise.position.set(.46+Math.sin(balance)*.026*b-pousse*.2+leve*.1,-.36+Math.abs(Math.cos(balance))*.03*b+lent-equipe*.5-pousse*.06+leve*.17-clamp(vit.y*.006,-.06,.06),-.82-pousse*.36+leve*.04);prise.rotation.set(-pousse*.62+leve*.42,.12+pousse*.22-leve*.35,-leve*.5)}
   else{prise.position.set(.5+Math.sin(balance)*.026*b-g1*(bl?.2:.34),-.345+Math.abs(Math.cos(balance))*.03*b+lent-equipe*.5+Math.sin(e*Math.PI*2)*.13-clamp(vit.y*.006,-.06,.06),-.86-Math.sin(coup*Math.PI)*.2);prise.rotation.set(-g1*(bl?.7:1.05),.12-g2*.42+g1*.22,g1*.34)}
   porte.position.set(0,0,0);prise.updateMatrixWorld();bras.position.copy(PAUME).applyMatrix4(prise.matrixWorld);bras.lookAt(EPAULE)
  }
  animerGrains(dt);animerSurprises(dt)
  for(let k=chutes.length-1;k>=0;k--){let c=chutes[k],q=c.m.position;c.t+=dt;let d=Math.hypot(q.x-pieds.x,q.y-pieds.y-.8,q.z-pieds.z);if(c.t>.42&&d<3.4){let v=Math.min(1,dt*(6+c.t*6)/Math.max(d,.01));q.x+=(pieds.x-q.x)*v;q.y+=(pieds.y+.8-q.y)*v;q.z+=(pieds.z-q.z)*v}else{c.v.y-=dt*14;let ny=q.y+c.v.y*dt;if(solide(q.x,ny-.14,q.z))c.v.set(c.v.x*.5,0,c.v.z*.5);else q.y=ny;let a=q.x+c.v.x*dt,b=q.z+c.v.z*dt;if(!solide(a,q.y,b)){q.x=a;q.z=b}}c.m.rotation.y+=dt*2.6;if(c.t>.42&&d<.7||c.t>50){sc.remove(c.m);chutes.splice(k,1);ajoute(c.b,c.nb);if(c.b<=9)compter('b'+c.b,c.nb);note(620+Math.random()*180,.07,.03,1250);gain(c.b,c.nb);hud()}}
  if((finTexte-=dt)<0){let n=p.querySelector('.note110');if(n&&!n.hidden)n.hidden=true}
  let nom=visee&&!mots?(visee.b===18?'Coffre · clic droit pour ouvrir':visee.b===29?'Quelque chose brille ici…':BLOCS[visee.b][0]):'';if(nom!==texte){texte=nom;p.querySelector('.nom110').textContent=nom}
  let inv=mots||atelierOuvert?'':presWagon()?'<kbd>E</kbd> Remonter en wagonnet':presLeo()?'<kbd>E</kbd> Parler à Léo':'';if(inv!==invite){invite=inv;let n=p.querySelector('.invite136');n.innerHTML=inv;n.hidden=!inv}
  suivreCap();hud();rendre(dt);return true
 }
 const presWagon=()=>dist(pieds.x,pieds.z,RAIL,ARRET)<1.75&&Math.abs(pieds.y-40)<2,presLeo=()=>dist(pieds.x,pieds.z,LEO[0],LEO[1])<2.5&&Math.abs(pieds.y-40)<2
 let rangAvant='',droit=false,versee=true
 function gain(b,nb=1){let l=p.querySelector('.gains110'),e=[...l.children].find(e=>e.dataset.b==b);if(!e){e=document.createElement('div');e.dataset.b=b;e.n=0;l.append(e)}e.n+=nb;e.innerHTML='<img alt="" src="'+icone(b)+'">+'+e.n+' '+BLOCS[b][0];clearTimeout(e.t);e.t=setTimeout(()=>e.remove(),2200)}
 const prisS=()=>document.pointerLockElement===p;let libre=false
 function capturer(){if(!visible||atelierOuvert||prisS())return;try{let q=p.requestPointerLock?.();q?.catch?.(()=>{libre=true})}catch{libre=true}}
 function liberer(){libre=false;mine=droit=false;for(let k in cle)cle[k]=false;if(prisS())document.exitPointerLock()}
 document.addEventListener('pointerlockerror',()=>{if(visible)libre=true})
 document.addEventListener('pointerlockchange',()=>{if(!visible)return;p.classList.toggle('souris110',!prisS()&&!wagonnet136.actif);if(prisS())libre=false;else{mine=droit=false;for(let k in cle)cle[k]=false;if(!atelierOuvert&&!mots&&!wagonnet136.actif)annonce('Clique pour reprendre',99)}if(prisS()&&finTexte>50)finTexte=0})
 document.addEventListener('mousemove',e=>{if(!visible||atelierOuvert||wagonnet136.actif||!(prisS()||libre))return;if(Math.abs(e.movementX)>380||Math.abs(e.movementY)>380)return;yaw-=e.movementX*.0027*opts.sensitivity;pitch=clamp(pitch-e.movementY*.0027*opts.sensitivity,-1.55,1.55)})
 p.oncontextmenu=e=>e.preventDefault()
 p.onclick=e=>{let b=e.target.closest('button');if(!b||wagonnet136.actif)return;if(b.dataset.c!=null){choisir(+b.dataset.c);return}if(b.dataset.a)agir(b.dataset.a)}
 p.onmousedown=e=>{if(wagonnet136.actif){e.preventDefault();return wagonnet136.passer()}if(atelierOuvert||e.target.closest('button'))return;e.preventDefault();if(mots)return motSuivant();if(!prisS()&&!libre)return capturer();if(e.button===0){mine=true;taps=1}if(e.button===2){droit=true;poseT=0;poser()}}
 window.addEventListener('mouseup',e=>{if(e.button===0)mine=false;if(e.button===2)droit=false});window.addEventListener('blur',()=>{if(visible)liberer()})
 p.addEventListener('wheel',e=>{if(atelierOuvert||wagonnet136.actif)return;e.preventDefault();choisir((choix+(e.deltaY>0?1:-1)+9)%9)},{passive:false})
 function choisir(i){if(i===choix)return;choix=i;progres=0;note(900,.03,.02);let s=barre[i];annonce(s.b?BLOCS[s.b][0]:NOMS[etat().tier],1.1);hud(true)}
 for(let t of ['keydown','keyup'])window.addEventListener(t,e=>{if(!visible)return;e.stopImmediatePropagation();let k=e.key.toLowerCase();if(!['f5','f11','f12'].includes(k))e.preventDefault();cle[k]=t==='keydown';if(k==='shift'||e.shiftKey!==undefined)cle.shift=e.shiftKey;if(t==='keyup'||e.repeat)return
  if(wagonnet136.actif){if(['escape','enter',' ','e'].includes(k))wagonnet136.passer();return}
  if(mots){if(['escape','enter',' ','e'].includes(k))motSuivant();return}
  if(atelierOuvert){if(['escape','i','e'].includes(k))agir('x');return}let n=/^(Digit|Numpad)([1-9])$/.exec(e.code);if(n)return choisir(n[2]-1);if(k==='e')return presWagon()?fermer():presLeo()?parlerLeo():atelier();if(k==='i')return atelier();if(k==='tab')return prisS()?liberer():capturer();if(k==='escape'&&!prisS())return fermer();if(k==='f'){droit=false;poseT=0;poser()}},true)
 function ouvrir(){
  if(visible||visit33||battle||flight18||cast||hall21||run17||placing||room!==-1||dist(pos.x,pos.z,quarry47.x,quarry47.door)>1.75)return visible||msg('Rejoins l’entrée de la carrière.')
  stand();target=null;show('','','quarry46',true)
  uni.detail.value=nature110.detail.value;uni.relief.value=lumiere110.relief
  p.innerHTML='<div class="haut110"><div class="prof110"></div><div class="but110"></div></div><div class="droite110"><button type="button" data-a="atelier">Atelier <kbd>E</kbd></button><button type="button" data-a="surface">Grande salle</button><button type="button" data-a="sortir">Remonter <kbd>Échap</kbd></button><div class="tresor110"></div></div><div class="vise110"></div><div class="cap143" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 18-7-4-7 4z"/></svg><div><b></b><small></small></div></div><div class="nom110"></div><div class="invite136" hidden></div><div class="fiche136" hidden></div><div class="note110" hidden></div><div class="gains110"></div><div class="barre110"></div><div class="aide110"><b>ZQSD</b> marcher <b>Maj</b> courir <b>Espace</b> sauter <b>Clic gauche</b> creuser <b>Clic droit</b> poser <b>1–9</b> choisir <b>E</b> atelier</div><section class="atelier110" hidden></section><div class="parle136" hidden></div><div class="voile136"></div><div class="passer136">Clic ou <kbd>Espace</kbd> pour passer</div>'
  p.hidden=false;visible=true;atelierOuvert=false;mots=null;invite='';texte='';cleHud='';p.classList.remove('souris110');if(navigator.userActivation?.isActive)capturer()
  wagonnet136.descendre()
 }
 // Préparé pendant la descente, quand l’écran est noir.
 function preparer(){let d=etat();if(ouvrir.monde!==d.seed){naitre();ouvrir.monde=d.seed}naissance();rangTenu='';rangAvant='x';habiller();installer();majHalos=0;progres=0;visee=null;try{R.compile(mains,focale)}catch(e){console.warn(e)}}
 function arriver(){let d=etat();while(sales.size)avancer(200);hud(true);annonce(d.accueil136?'Bon retour au chantier !':'Clique pour prendre la vue · va voir Léo, sur la gauche',4);capturer();setTimeout(()=>p.querySelector('.aide110')?.classList.add('part110'),14000)}
 function fermer(){if(!visible||wagonnet136.actif)return;liberer();for(let c of chutes){sc.remove(c.m);ajoute(c.b,c.nb);if(c.b<=9)compter('b'+c.b,c.nb)}chutes.length=0;if(revele){vivant.remove(revele.o);revele=null}if(visiteur){vivant.remove(visiteur.o);visiteur=null}save();wagonnet136.remonter()}
 function quitter(){visible=false;p.hidden=true;p.innerHTML='';save();closeUI()}
 mine46.open=ouvrir;mine46.frame=frame
 return {ouvrir,fermer,frame,preparer,arriver,quitter,rendre,avancer,etabli,composer,gemmes,boite,modele,pose,rvb,mBloc,uni,forme,sc,eye,vivant,monde,dens,lire,champ,solide,change,poser,atelier,naitre,exploser,trouver,surprise,agir,RAIL,ARRET,TRAITS:{BOIS,METAL,PIERRE,TERRE,LUEUR},pieces:{fut,branche,galet,cerceau,bol,cristal},M:M_,
  get sales(){return sales.size},get revele(){return revele},get wagon(){return monWagon},get nids(){return nids},get pieds(){return pieds},get visee(){return visee},get p(){return p},vue(a,b){yaw=a;pitch=b},get cap(){return yaw},creuser(v){mine=v},choisir,get visible(){return visible},etat,soleil,feu,mailles,get auSol(){return auSol},touches:cle}
})()
