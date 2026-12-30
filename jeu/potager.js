// Le grand potager : douze vraies planches devant la serre, et de larges allées pour passer entre elles. On sème, on arrose, on regarde pousser et on récolte sur place.
// Les cultures vivent dans S.farm37 (monde.js) ; ici, leur aspect et leurs gestes.
const potager133=(()=>{
 const T=THREE,J=J133,NL=J.lits.length,LW=J.lw,LH=J.lh,W0=J.x-J.w,E0=J.x+J.w,N0=J.z-J.h,S0=J.z+J.h
 const NOMS=['Carotte','Tomate','Courge','Pommier','Poirier'],EMO=['🥕','🍅','🎃','🍎','🍐'],PAR=[15,8,3,1,1]
 let graine=4177;const h=(a=1,b)=>{graine=graine*48271%2147483647;let v=graine/2147483647;return b===undefined?v*a:a+v*(b-a)}
 const doux=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}

 // --- Petites formes, fondues en une seule géométrie colorée par plante
 const v3=new T.Vector3(),nm=new T.Matrix3(),teinte=new T.Color()
 function atelier(){
  const P=[],N=[],K=[],I=[]
  const poser=(g,c,m)=>{let b=P.length/3,a=g.attributes,n=a.position.count;teinte.set(c);nm.getNormalMatrix(m);for(let i=0;i<n;i++){v3.fromBufferAttribute(a.position,i).applyMatrix4(m);P.push(v3.x,v3.y,v3.z);v3.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();N.push(v3.x,v3.y,v3.z);K.push(teinte.r,teinte.g,teinte.b)}if(g.index)for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));else for(let i=0;i<n;i++)I.push(b+i)}
  const M=(x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(sx,sy,sz))
  // Tige entre deux points.
  const tige=(a,b,r,c,r2=r)=>{let A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),l=d.length(),g=new T.CylinderGeometry(r2,r,l,6,1,true);poser(g,c,new T.Matrix4().compose(A.add(B).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1)))}
  // Feuille : un losange courbé, plus clair vers la pointe. Les normales montent, pour une lumière douce.
  const feuille=(x,y,z,cap,montee,l,w,c1,c2)=>{
   let b=P.length/3,D=[Math.sin(cap),Math.cos(cap)],a=new T.Color(c1),q=new T.Color(c2)
   for(let [t,e] of [[0,.12],[.38,1],[.72,.72],[1,0]])for(let s of e?[-1,1]:[0]){
    let r=l*t*Math.cos(montee*(1-t*.75)),y1=l*t*Math.sin(montee*(1-t*.9))-l*.22*t*t,o=s*w*e*.5
    P.push(x+D[0]*r+D[1]*o,y+y1+Math.abs(s)*w*.1,z+D[1]*r-D[0]*o)
    let n=v3.set(D[0]*-.35+D[1]*s*.45,1,D[1]*-.35-D[0]*s*.45).normalize();N.push(n.x,n.y,n.z);teinte.copy(a).lerp(q,t);K.push(teinte.r,teinte.g,teinte.b)}
   I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4,b+4,b+5,b+6)}
  const fin=()=>{let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
  return {poser,M,tige,feuille,fin}
 }
 const boule=new T.SphereGeometry(.5,12,8),petite=new T.SphereGeometry(.5,8,6)
 // Une courge à côtes.
 const cotes=(()=>{let g=new T.SphereGeometry(.5,28,12),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),k=.86+.14*Math.pow(Math.abs(Math.cos(a*4)),.6),c=1-.32*Math.exp(-(x*x+z*z)*34);p.setXYZ(i,x*k,y*.76*c,z*k)}g.computeVertexNormals();return g})()
 const poire=new T.LatheGeometry([[0,-.5],[.2,-.48],[.34,-.36],[.38,-.18],[.32,.02],[.2,.2],[.14,.36],[.07,.46],[0,.48]].map(([x,y])=>new T.Vector2(x,y)),12)
 const corps=[
  // Carotte : une gerbe de fanes découpées.
  (()=>{let a=atelier();for(let i=0;i<7;i++){let cap=i*2.4+.3,inc=.95+.33*(i%3)/2,l=.36+.05*(i%3);let q=[0,.015,0];for(let k=1;k<=4;k++){let t=k/4,r=l*t*Math.cos(inc)*(1+.5*t),y=l*t*Math.sin(inc)*(1.12-.28*t),n=[Math.sin(cap)*r,.015+y,Math.cos(cap)*r];a.tige(q,n,.008,'#5f9a3b',.006);if(k>1)for(let s of [-1,1])a.feuille(n[0],n[1],n[2],cap+s*(1.05-.12*k),.35,.12-.014*k,.052,'#4f9a3a','#9ad257');q=n}a.feuille(q[0],q[1],q[2],cap,.5,.09,.05,'#5ba83f','#a9dc62')}return a.fin()})(),
  // Tomate : une tige qui grimpe et de larges feuilles en couronne.
  (()=>{let a=atelier(),q=[.03,0,.02];for(let k=1;k<=6;k++){let n=[.035*Math.sin(k*1.7),k*.165,.035*Math.cos(k*1.7)];a.tige(q,n,.017-.0015*k,'#5f9440');q=n;for(let j=0;j<3;j++){let cap=k*2.4+j*2.094,l=.29-.022*k,x=n[0]+Math.sin(cap)*l*.45,z=n[2]+Math.cos(cap)*l*.45,y=n[1]+.05;a.tige(n,[x,y,z],.007,'#5f9440');a.feuille(x,y,z,cap,.25,l*.72,.13,'#3f8a3b','#7fbe4c');for(let s of [-1,1])a.feuille(x,y,z,cap+s*1.05,.2,l*.5,.1,'#3a8238','#74b548')}}a.feuille(q[0],q[1],q[2],1,.9,.16,.08,'#6cb344','#b2de68');a.feuille(q[0],q[1],q[2],3.6,.9,.14,.08,'#6cb344','#b2de68');return a.fin()})(),
  // Courge : un pied rampant et de grandes feuilles rondes.
  (()=>{let a=atelier();for(let i=0;i<8;i++){let cap=i*.785+.2*(i%2),r=.2+.13*(i%3),y=.17+.075*((i*5)%3),x=Math.sin(cap)*r,z=Math.cos(cap)*r;a.tige([0,.02,0],[x,y,z],.015,'#7fae52',.011);for(let j=0;j<5;j++)a.feuille(x,y,z,cap+(j-2)*.92,.16-.05*Math.abs(j-2),.23-.022*Math.abs(j-2),.2,'#3b843c','#76b44b')}for(let i=0;i<3;i++){let cap=i*2.09+.5;a.tige([0,.03,0],[Math.sin(cap)*.42,.03,Math.cos(cap)*.42],.014,'#6fa347',.008);a.feuille(Math.sin(cap)*.42,.03,Math.cos(cap)*.42,cap,.8,.12,.07,'#6cb344','#b2de68')}return a.fin()})(),
  arbre('#5d9b3c','#a6cf55',1),arbre('#4c9147','#93c65c',1.18)
 ]
 // Arbre fruitier : un tronc qui fourche et des boules de vraies feuilles.
 function arbre(c1,c2,k){
  let a=atelier(),bois='#8a5636',b=[[0,1.62*k,0,.92],[-.46,1.32*k,.12,.7],[.46,1.36*k,-.08,.72],[.06,1.26*k,.44,.66],[-.04,1.3*k,-.42,.64]]
  a.tige([.04,-.05,0],[-.02,.45,.02],.1,bois,.075);a.tige([-.02,.43,.02],[.02,.95*k,0],.076,bois,.055);for(let q of b)a.tige([0,.72*k,0],[q[0]*.85,q[1]-.12,q[2]*.85],.045,bois,.022)
  for(let i=0;i<4;i++)a.tige([.03,.1,0],[.2*Math.sin(i*1.57+.4),-.03,.2*Math.cos(i*1.57+.4)],.05,bois,.02)
  let noyau=new T.IcosahedronGeometry(.5,1);for(let [x,y,z,r] of b){a.poser(noyau,c1,a.M(x,y,z,r*.8,r*.72,r*.8));let n=Math.round(105*r);for(let i=0;i<n;i++){let u=1-(i+.5)/n*1.86,t=i*2.39996,q=Math.sqrt(Math.max(0,1-u*u));a.feuille(x+q*Math.sin(t)*r*.4,y+u*r*.37,z+q*Math.cos(t)*r*.4,t+h(-.6,.6),u*1.15-.05+h(-.15,.35),h(.15,.22),h(.1,.14),i%3?c1:c2,i%4?c2:'#c9e274')}}
  return a.fin()
 }
 // Les fruits restent blancs : leur couleur dépend de leur maturité.
 const brut=[
  (()=>{let a=atelier();a.poser(new T.SphereGeometry(.5,10,6,0,7,0,1.57),'#fff',a.M(0,-.012,0,.11,.1,.11));a.poser(petite,'#7a8f45',a.M(0,.04,0,.035,.02,.035));return a.fin()})(),
  (()=>{let a=atelier();for(let i=0;i<7;i++){let t=i*2.4+.6,y=.24+.105*i,r=.15-.006*i;a.poser(boule,'#fff',a.M(Math.sin(t)*r,y,Math.cos(t)*r,.135,.122,.135));a.poser(petite,'#4c7a35',a.M(Math.sin(t)*r,y+.06,Math.cos(t)*r,.07,.022,.07))}return a.fin()})(),
  (()=>{let a=atelier();a.poser(cotes,'#fff',a.M(.2,.17,.16,.54,.52,.54));a.tige([.2,.32,.16],[.24,.43,.13],.035,'#6d7d3c',.024);return a.fin()})(),
  (()=>{let a=atelier();for(let i=0;i<9;i++){let t=i*2.4,y=1.08+.085*i,r=.62-.05*Math.max(0,i-3);a.poser(boule,'#fff',a.M(Math.sin(t)*r,y,Math.cos(t)*r,.17,.16,.17));a.tige([Math.sin(t)*r,y+.06,Math.cos(t)*r],[Math.sin(t)*r*.94,y+.14,Math.cos(t)*r*.94],.008,'#6b4a2f')}return a.fin()})(),
  (()=>{let a=atelier();for(let i=0;i<8;i++){let t=i*2.4+1,y=1.22+.11*i,r=.63-.06*Math.max(0,i-3);a.poser(poire,'#fff',a.M(Math.sin(t)*r,y,Math.cos(t)*r,.2,.23,.2));a.tige([Math.sin(t)*r,y+.09,Math.cos(t)*r],[Math.sin(t)*r*.95,y+.17,Math.cos(t)*r*.95],.008,'#6b4a2f')}return a.fin()})()
 ]
 // Ce qui saute de terre à la récolte.
 const cueilli=[
  (()=>{let a=atelier();a.poser(new T.CylinderGeometry(.075,.012,.36,10,3),'#fff',a.M(0,0,0,1,1,1));a.poser(petite,'#fff',a.M(0,.18,0,.15,.07,.15));for(let i=0;i<5;i++)a.feuille(0,.19,0,i*1.257,1.05,.24,.07,'#4f9a3a','#9ad257');return a.fin()})(),
  (()=>{let a=atelier();a.poser(boule,'#fff',a.M(0,0,0,.24,.21,.24));for(let i=0;i<5;i++)a.feuille(0,.1,0,i*1.257,.1,.09,.035,'#3f7a35','#6aa547');return a.fin()})(),
  (()=>{let a=atelier();a.poser(cotes,'#fff',a.M(0,0,0,.52,.5,.52));a.tige([0,.13,0],[.04,.26,0],.035,'#6d7d3c',.024);return a.fin()})(),
  (()=>{let a=atelier();a.poser(boule,'#fff',a.M(0,0,0,.24,.22,.24));a.tige([0,.08,0],[.02,.18,0],.01,'#6b4a2f');a.feuille(0,.12,0,1,.5,.12,.06,'#5d9b3c','#a6cf55');return a.fin()})(),
  (()=>{let a=atelier();a.poser(poire,'#fff',a.M(0,0,0,.26,.3,.26));a.tige([0,.12,0],[.02,.23,0],.01,'#6b4a2f');a.feuille(0,.16,0,1,.5,.12,.06,'#5d9b3c','#a6cf55');return a.fin()})()
 ]
 const pousse=(()=>{let a=atelier();a.tige([0,-.02,0],[0,.13,0],.012,'#a9cf6c',.009);for(let s of [0,Math.PI])a.feuille(0,.125,0,s,.55,.13,.085,'#6fb944','#b7e26c');return a.fin()})()
 const motte=(()=>{let a=atelier();a.poser(petite,'#6b4028',a.M(0,0,0,.17,.075,.17));for(let i=0;i<4;i++)a.poser(petite,'#8a5636',a.M(.075*Math.sin(i*1.7),.01,.075*Math.cos(i*1.7),.045,.035,.045));return a.fin()})()
 const tuteur=(()=>{let a=atelier();a.tige([-.045,-.1,-.045],[-.03,1.16,-.03],.018,'#c08a50',.014);for(let y of [.42,.8])a.poser(petite,'#f2dcae',a.M(-.03,y,-.03,.055,.03,.055));return a.fin()})()

 // --- Matières : le feuillage ondule, s'écarte autour des pieds et se secoue à la récolte
 const temps={value:0},vent={value:1},pieds={value:[new T.Vector3(0,0,0),new T.Vector3(0,0,0)]}
 const feuillage=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86});feuillage.defines={FEUILLE110:'',LISSE110:''}
 feuillage.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{temps133:temps,vent133:vent,pieds133:pieds});sh.vertexShader='uniform float temps133,vent133;uniform vec3 pieds133[2];\n'+sh.vertexShader.replace('#include <project_vertex>',`
 #ifdef USE_INSTANCING
 {vec3 o133=instanceMatrix[3].xyz;float y133=max(0.,transformed.y),r133=sin(temps133*1.7+o133.x*.9+o133.z*.7)+.45*sin(temps133*3.3+o133.x*2.1);
 vec2 p133=vec2(r133,.6*cos(temps133*1.3+o133.z))*.034*vent133*y133*(.6+.4*y133);
 for(int i=0;i<2;i++){vec2 e=o133.xz-pieds133[i].xy;float l=length(e);p133+=e/max(l,.06)*(1.-smoothstep(.1,.72,l))*pieds133[i].z*.34*min(y133,.7);}
 transformed.xz+=p133;transformed.y-=dot(p133,p133)*.5;}
 #endif
 #include <project_vertex>`)};feuillage.customProgramCacheKey=()=>'feuille133'
 const chair=new T.MeshStandardMaterial({vertexColors:true,roughness:.5});chair.defines={LISSE110:''}
 const mouille={value:new Array(NL).fill(0)}
 const terre=new T.MeshStandardMaterial({vertexColors:true,roughness:.97})
 terre.onBeforeCompile=sh=>{sh.uniforms.mouille133=mouille
  sh.vertexShader='attribute float lit133;uniform float mouille133['+NL+'];varying vec3 vT133;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvT133=vec3(position.xz,mouille133[int(lit133+.5)]);')
  sh.fragmentShader='varying vec3 vT133;\nfloat h133(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}float n133(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h133(i),h133(i+vec2(1.,0.)),f.x),mix(h133(i+vec2(0.,1.)),h133(i+vec2(1.,1.)),f.x),f.y);}\n'+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  float g133=n133(vT133.xy*21.)*.6+n133(vT133.xy*47.)*.4,m133=smoothstep(0.,.32,vT133.z*1.35-(n133(vT133.xy*3.4)*.7+g133*.33));
  diffuseColor.rgb*=(.74+.52*g133)*mix(vec3(1.),vec3(.47,.45,.5),m133);`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.52,m133);')}
 terre.customProgramCacheKey=()=>'terre133'

 // --- Le lieu
 const lieu=group(world),SOL=J.lits.map(([x,z])=>groundY(x,z)),pente=J.lits.map(([x,z])=>(groundY(x,z+LH)-groundY(x,z-LH))/(2*LH))
 // Hauteur de la terre meuble dans une planche (trois sillons).
 const bosse=(u,v)=>{let e=Math.min(LW-Math.abs(u),LH-Math.abs(v));return .035+.085*doux(e/.16)+.022*Math.cos(v*13.6)*doux(e/.1)}
 const hautLit=(i,u,v)=>SOL[i]+pente[i]*v+bosse(u,v)
 {const P=[],K=[],L=[],I=[],NX=26,NZ=22,c=new T.Color(),a=new T.Color('#7a4a30'),b=new T.Color('#94603c')
  J.lits.forEach(([x,z],i)=>{let o=P.length/3;for(let k=0;k<=NZ;k++)for(let j=0;j<=NX;j++){let u=(j/NX*2-1)*LW,v=(k/NZ*2-1)*LH;P.push(x+u,hautLit(i,u,v)+h(-.007,.007),z+v);c.copy(a).lerp(b,.5+.5*Math.cos(v*13.6)).multiplyScalar(h(.93,1.07));K.push(c.r,c.g,c.b);L.push(i);if(j<NX&&k<NZ){let n=o+k*(NX+1)+j;I.push(n,n+NX+1,n+1,n+1,n+NX+1,n+NX+2)}}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('lit133',new T.Float32BufferAttribute(L,1));g.setIndex(I);g.computeVertexNormals()
  const m=new T.Mesh(g,terre);m.receiveShadow=true;m.userData.dyn=true;lieu.add(m)}
 // Allées de terre battue et de paille, qui se fondent dans l'herbe.
 const allees=(()=>{
  const M=.75,w=(J.w+M)*2,d=(J.h+M)*2,k=60,c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(d*k)
  const x=c.getContext('2d'),g=new T.PlaneGeometry(w,d,64,64).rotateX(-Math.PI/2),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,Math.max(groundY(J.x+p.getX(i),J.z+p.getZ(i))+.022,J.z+p.getZ(i)>20.8?.046:0));g.computeVertexNormals()
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  const m=new T.Mesh(g,new T.MeshStandardMaterial({map:t,transparent:true,roughness:.96,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.position.set(J.x,0,J.z);m.receiveShadow=true;m.userData.dyn=true;m.renderOrder=-1;lieu.add(m)
  let saison=-1
  function peindre(){
   if(saison===season())return;saison=season();graine=911;x.clearRect(0,0,c.width,c.height)
   const rond=(u,v,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(u,v,r,0,7);x.fill()},W=c.width,H=c.height,b=M*k
   x.fillStyle='#cfa36a';x.fillRect(b,b,W-2*b,H-2*b)
   // Bords effilochés, et deux seuils usés devant les portes.
   for(let i=0;i<2600;i++){let t=h(4),q=(h(-.16,.14)+h(-.16,.14))*k,s=h(.02,.1)*k;rond(t<1?h(b,W-b):t<2?h(b,W-b):t<3?b-q:W-b+q,t<1?b-q:t<2?H-b+q:h(b,H-b),s,i%3?'#cfa36a':'#c4965e')}
   for(let [u,v] of [[(J.porteN-J.x+J.w+M)*k,b*.5],[W-b*.5,(J.porteE-J.z+J.h+M)*k],[(J.porteS-J.x+J.w+M)*k,H-b*.5]])for(let i=0;i<90;i++)rond(u+h(-.6,.6)*k,v+h(-.6,.6)*k,h(.08,.26)*k,i%2?'#cfa36a':'#d8b07a')
   for(let i=0;i<2600;i++)rond(h(b*.8,W-b*.8),h(b*.8,H-b*.8),h(.01,.09)*k,['#b9854f30','#ffe3a838','#a8743f2a','#e3bd8440'][i%4])
   x.lineCap='round';for(let i=0;i<2100;i++){let u=h(b*.7,W-b*.7),v=h(b*.7,H-b*.7),a=h(6.28),l=h(.05,.17)*k;x.strokeStyle=['#f3d58ab0','#e2b75e90','#fff0bc90','#a87a3f70'][i%4];x.lineWidth=h(1,2.4);x.beginPath();x.moveTo(u,v);x.lineTo(u+Math.cos(a)*l,v+Math.sin(a)*l);x.stroke()}
   if(saison===3)for(let i=0;i<1500;i++)rond(h(W),h(H),h(.03,.2)*k,'#eef5fb'+(i%2?'70':'a8'))
   if(saison===2)for(let i=0;i<170;i++){x.fillStyle=['#dc7042','#ecb64e','#cf5149'][i%3];x.beginPath();x.ellipse(h(W),h(H),h(4,8),h(2,4),h(3),0,7);x.fill()}
   // Le bord s'efface en douceur.
   x.globalCompositeOperation='destination-in';let f=(a,b2,c2,d2)=>{let q=x.createLinearGradient(a,b2,c2,d2),e=.3*k/(a===c2?H:W);q.addColorStop(0,'#0000');q.addColorStop(e,'#000');q.addColorStop(1-e,'#000');q.addColorStop(1,'#0000');x.fillStyle=q;x.fillRect(0,0,W,H)};f(0,0,W,0);f(0,0,0,H);x.globalCompositeOperation='source-over'
   t.needsUpdate=true
  }
  return {peindre,m}
 })()
 // Planches de bois, clôture, portes, établi, épouvantail et tonneau.
 {const g=group(lieu),chene='#b87845',clair='#d7985d'
  J.lits.forEach(([x,z],i)=>{let y=SOL[i],r=Math.atan(pente[i])
   for(let s of [-1,1]){let b=B(g,i%2?chene:'#ad6f40',x,y+pente[i]*s*(LH+.03)+.075,z+s*(LH+.03),2*LW+.16,.17,.075);B(g,clair,x,y+pente[i]*s*(LH+.03)+.165,z+s*(LH+.03),2*LW+.16,.022,.095)
    let a=B(g,i%2?'#ad6f40':chene,x+s*(LW+.03),y+.075,z,.075,.17,2*LH+.06);a.rotation.x=-r;a=B(g,clair,x+s*(LW+.03),y+.165,z,.095,.022,2*LH+.06);a.rotation.x=-r
    for(let q of [-1,1]){C(g,wood,x+s*(LW+.05),y+pente[i]*q*LH+.12,z+q*(LH+.05),.12,.32,.12);C(g,cream,x+s*(LW+.05),y+pente[i]*q*LH+.29,z+q*(LH+.05),.135,.035,.135)}}})
  // Clôture : poteaux crème et deux lisses, qui suivent la pente.
  // Aux portes, le poteau de l'entrée remplace celui de la clôture.
  const portes=[-.72,.72].flatMap(s=>[[J.porteN+s,N0],[E0,J.porteE+s],[J.porteS+s,S0]])
  const rang=(x1,z1,x2,z2)=>{let l=dist(x1,z1,x2,z2),n=Math.max(1,Math.round(l/.98)),cap=Math.atan2(-(z2-z1),x2-x1)
   for(let j=0;j<=n;j++){let x=x1+(x2-x1)*j/n,z=z1+(z2-z1)*j/n,y=groundY(x,z);if(!portes.some(([u,v])=>dist(u,v,x,z)<.1)){B(g,'#d39450',x,y+.38,z,.14,.86,.14);K(g,cream,x,y+.86,z,.21,.15,.21)}
    if(j<n){let u=x+(x2-x1)/n,w=z+(z2-z1)/n,y2=groundY(u,w),q=l/n;for(let hy of [.27,.6]){let b=B(g,'#efb96c',(x+u)/2,(y+y2)/2+hy,(z+w)/2,Math.hypot(q,y2-y)+.02,.1,.06);b.rotation.set(0,cap,Math.atan2(y2-y,q),'YXZ')}
     for(let p=1;p<4;p++){let a=x+(u-x)*p/4,b=z+(w-z)*p/4;B(g,p%2?'#e2a75f':'#d99c55',a,groundY(a,b)+.42,b,Math.abs(x2-x1)>.1?.09:.035,.62,Math.abs(x2-x1)>.1?.035:.09)}}}
   block((x1+x2)/2,(z1+z2)/2,Math.abs(x2-x1)+.1,Math.abs(z2-z1)+.1)}
  const pn=J.porteN,pe=J.porteE,o=.72
  rang(W0,N0,pn-o,N0);rang(pn+o,N0,E0,N0);rang(W0,S0,J.porteS-o,S0);rang(J.porteS+o,S0,E0,S0);rang(W0,N0,W0,S0);rang(E0,N0,E0,pe-o);rang(E0,pe+o,E0,S0)
  // Portique d'entrée, face à la porte de la serre.
  {const y=groundY(pn,N0),a=group(g,pn,y,N0);for(let s of [-1,1]){B(a,wood,s*o,1.12,0,.17,2.3,.17);B(a,dark,s*o,.12,0,.26,.26,.26);B(a,wood,s*.5,1.93,0,.1,.62,.1).rotation.z=s*.8;}
   B(a,wood,0,2.27,0,1.95,.17,.2);B(a,'#e2a75f',0,2.38,0,2.1,.06,.3);
   B(a,'#8b4f33',0,1.93,.02,1.12,.36,.07);B(a,cream,0,1.93,.02,1.2,.43,.045)
   let c=document.createElement('canvas');c.width=512;c.height=160;let x=c.getContext('2d');x.fillStyle='#8b4f33';x.fillRect(0,0,512,160);x.strokeStyle='#ffdf9b';x.lineWidth=6;x.strokeRect(12,12,488,136);x.font='bold 84px Georgia';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffecb3';x.fillText('Potager',256,84,440)
   let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;for(let s of [-1,1]){let p=mesh(lieu,new T.PlaneGeometry(1.12,.35),new T.MeshStandardMaterial({map:t,roughness:.85}),pn,y+1.93,N0+.02+s*.043,1,1,1);p.rotation.y=s<0?Math.PI:0;p.castShadow=false;p.userData.dyn=true}
   for(let s of [-1,1])block(pn+s*o,N0,.1,.1)}
  for(let s of [-1,1])for(let [x,z] of [[E0,pe+s*o],[J.porteS+s*o,S0]]){let y=groundY(x,z);B(g,wood,x,y+.6,z,.18,1.24,.18);K(g,cream,x,y+1.29,z,.28,.2,.28);}
  // Pas de pierre dans les deux grandes allées, d'une porte à l'autre.
  {const pas=(x,z,i)=>{let y=Math.max(groundY(x,z)+.02,z>20.8?.045:0),t=.62+.12*Math.sin(i*2.7);C(g,['#cdbd9c','#bfae8f','#d8c9a8'][i%3],x+.1*Math.sin(i*5.1),y+.012,z,t,.035,t*.82).rotation.y=i*1.9;C(g,'#a9987b',x+.1*Math.sin(i*5.1),y+.004,z,t+.07,.03,t*.82+.07).rotation.y=i*1.9}
   let i=0;for(let z=N0+.5;z<S0-.2;z+=.82)pas(J.porteS,z,i++);for(let x=E0-.5;x>W0+.7;x-=.82)if(Math.abs(x-J.porteS)>.55)pas(x,pe,i++)}
  // Tournesols et lavande contre la clôture, hors du passage.
  for(let i=0;i<13;i++){const z=N0+1.6+i*.76,x=W0-.36+.08*Math.sin(i*4),y=groundY(x,z),H=1.15+.35*Math.abs(Math.sin(i*2.3)),a=group(g,x,y,z)
   if(i%3===2){for(let k=0;k<7;k++){let u=.2*Math.sin(k*2.4),v=.22*Math.cos(k*2.4);C(a,'#7da35a',u,.2,v,.03,.4,.03);O(a,k%2?'#a884d8':'#8f6cc8',u,.47,v,.09,.26,.09)}L(a,leaf,0,.1,0,.5,.24,.5);continue}
   C(a,'#6f9a45',0,H/2,0,.055,H,.055);for(let s of [-1,1])L(a,s>0?'#76b941':leaf,.04,H*(.42+.1*s),s*.17,.13,.07,.36).rotation.x=s*-.4
   let t=group(a,.05,H,0);t.rotation.z=-1.15;for(let k=0;k<11;k++){let c=k*.5712,q=L(t,k%2?'#ffc93c':'#ffb02e',Math.cos(c)*.2,0,Math.sin(c)*.2,.2,.035,.12);q.rotation.y=-c}C(t,'#6b4028',0,.02,0,.25,.07,.25);C(t,'#8a5636',0,.05,0,.15,.05,.15)}
  // Brouette garée dans l'angle, chargée de paille.
  {const x=E0-.62,z=S0-.75,a=group(g,x,groundY(x,z),z);a.rotation.y=.35;B(a,'#3f8fa3',0,.42,0,.56,.28,.74);B(a,'#357c8e',0,.57,0,.64,.05,.82);O(a,'#f0cd72',0,.6,0,.5,.34,.66);for(let k=0;k<6;k++)C(a,'#e2b75e',.16*Math.sin(k*2),.72+.02*(k%3),.2*Math.cos(k*2),.022,.36,.022).rotation.z=1.2+k*.3
   for(let s of [-1,1]){let m=C(a,wood,s*.25,.4,-.62,.05,.72,.05);m.rotation.x=1.45;B(a,wood,s*.22,.17,-.26,.06,.36,.06)}let q=C(a,dark,0,.19,.5,.38,.08,.38);q.rotation.z=1.57;q=C(a,gold,0,.19,.5,.13,.1,.13);q.rotation.z=1.57;block(x,z,.3,.4)}
  // Rosiers grimpants : une tige qui s'enroule autour de chaque poteau, de vraies feuilles et des fleurs à pétales.
  {const v=atelier(),fleur=(x,y,z,cap,c,t)=>{for(let k=0;k<5;k++)v.feuille(x+Math.sin(cap)*.03,y,z+Math.cos(cap)*.03,cap+(k-2)*1.05,.5+.35*Math.cos(k*2.5),t,t*.95,c,'#fff1ea');v.poser(petite,'#ffd35c',v.M(x+Math.sin(cap)*.055,y+.03,z+Math.cos(cap)*.055,.05,.045,.05))}
   const grimper=(x,z,y0,haut,r,n)=>{let q=null;for(let k=0;k<=n;k++){let t=k/n,a=t*haut*5.4+x+z,p=[x+Math.sin(a)*r,y0+.04+t*haut,z+Math.cos(a)*r];if(q)v.tige(q,p,.017-.008*t,'#6f7f3a');q=p;for(let j=0;j<2;j++)v.feuille(...p,a+(j-.5)*1.5,h(-.1,.5),h(.13,.2),h(.09,.13),k%2?'#3f8a3b':'#4f9a3a',k%3?'#8cc653':'#a9d862');if(k%4===2)fleur(...p,a,['#ff7f98','#ffd5dd','#ffb04a'][(k>>2)%3],.1)}}
   const y=groundY(pn,N0);for(let s of [-1,1])grimper(pn+s*o,N0,y+.25,1.95,.13,26)
   for(let k=0;k<46;k++){let u=(k/45*2-1)*1.02,w=h(-.13,.13);v.feuille(pn+u,y+2.42+h(0,.05),N0+w,h(6.28),h(-.5,.7),h(.15,.23),h(.1,.15),k%2?'#3f8a3b':'#58a03f',k%3?'#8cc653':'#b2de68');if(k%5===2)fleur(pn+u,y+2.47,N0+(k%2?.15:-.15),k%2?0:Math.PI,['#ff7f98','#ffd5dd','#ffb04a'][k%3],.11)}
   for(let s of [-1,1])for(let [x,z] of [[E0,pe+s*o],[J.porteS+s*o,S0]])grimper(x,z,groundY(x,z)+.05,1.05,.13,14)
   const m=new T.Mesh(v.fin(),Object.assign(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.86}),{defines:{FEUILLE110:'',LISSE110:''}}));m.castShadow=m.receiveShadow=true;m.userData.dyn=true;lieu.add(m)}
  // Établi du jardinier : graines, outils et caisses.
  {const [x,z]=J.stand,a=crops;a.position.set(x,groundY(x,z),z);const zz=N0+.36-z
   for(let s of [-1,1])for(let k of [-1,1])B(a,wood,s*.72,.34,zz+k*.16,.09,.7,.09)
   B(a,'#e6b066',0,.72,zz,1.66,.09,.48);B(a,chene,0,.3,zz,1.5,.06,.4)
   for(let s of [-1,1])B(a,wood,s*.76,1.1,zz-.2,.08,1.1,.08);B(a,'#d39450',0,1.52,zz-.2,1.66,.1,.07);for(let j=0;j<8;j++){let b=B(a,j%2?cream:'#5fa25a',-.77+j*.22,1.76,zz+.02,.222,.05,.7);b.rotation.x=.3}
   for(let j=0;j<3;j++){let u=-.55+j*.36;O(a,['#e9d3a4','#dcbf88','#efdcb0'][j],u,.9,zz+.02,.29,.31,.26);C(a,['#d0603f','#e59a3a','#5d9b3c'][j],u,1.04,zz+.02,.17,.045,.16);O(a,['#6b4028','#c58c46','#8a5636'][j],u,1.065,zz+.02,.14,.05,.13)}
   C(a,'#399f8c',.55,.9,zz,.24,.24,.24);C(a,cream,.55,1.02,zz,.255,.03,.255);C(a,'#439e94',.55,.93,zz+.2,.05,.28,.05).rotation.x=.99
   for(let j=0;j<4;j++)O(a,j%2?'#ff8536':'#ff513c',-.45+j*.2,.41,zz+.03,.17,.16,.17)}
  // Récupérateur d'eau dans l'angle, avec son robinet ; brouette et compost.
  {const x=E0-.52,z=N0+.5,y=groundY(x,z);C(g,'#8a5636',x,y+.48,z,.72,.96,.72);for(let q of [.14,.5,.84])C(g,'#5c6b70',x,y+q,z,.75,.05,.75);C(g,'#3f8fa3',x,y+.965,z,.62,.015,.62);C(g,gold,x,y+.24,z+.38,.05,.14,.05).rotation.x=1.57;block(x,z,.6,.6)}
  {const x=E0-1.5,z=N0+.42,y=groundY(x,z);for(let s of [-1,1]){B(g,wood,x+s*.4,y+.24,z,.07,.5,.62);B(g,chene,x,y+.24,z+s*.28,.8,.44,.06)}O(g,'#5a3a28',x,y+.4,z,.72,.32,.5);for(let j=0;j<5;j++)L(g,j%2?leaf:'#c98a4b',x-.24+j*.12,y+.55,z+.1*Math.sin(j*3),.15,.07,.14);block(x,z,.8,.56)}
  batch(g);batch(crops)
  for(let q of blocks.slice(-1))q.active??=true
 }
 // Épouvantail : il penche avec le vent et tourne la tête vers le héros.
 const gardien=(()=>{const x=W0+.5,z=S0-.5,a=group(lieu,x,groundY(x,z),z);C(a,wood,0,.75,0,.09,1.5,.09);let c=group(a,0,.75,0);B(c,wood,0,.36,0,1.24,.08,.08);O(c,'#3f7fa0',0,.18,0,.5,.62,.34);B(c,'#d9694a',0,.02,.15,.18,.18,.05);for(let s of [-1,1]){let m=C(c,'#3f7fa0',s*.38,.36,0,.2,.44,.2);m.rotation.z=1.57;for(let k=0;k<4;k++)C(c,'#f0cd72',s*.66,.36+.03*(k-1.5),.03*Math.sin(k*2),.022,.2,.022).rotation.z=1.57+.22*(k-1.5)}for(let k=0;k<7;k++)C(c,'#f0cd72',.15*Math.sin(k*.9),-.17,.1*Math.cos(k*.9),.022,.2,.022).rotation.z=.2*Math.sin(k);C(c,'#e55f3f',0,.5,0,.3,.07,.26)
  let t=group(c,0,.7,0);O(t,'#f4d695',0,0,0,.4,.4,.38);for(let s of [-1,1])O(t,dark,s*.08,.03,.175,.045,.06,.03);O(t,'#e88b67',0,-.03,.19,.05,.05,.05);for(let k=-2;k<=2;k++)B(t,'#8a5636',k*.035,-.1+.006*k*k,.172,.025,.014,.02);C(t,'#d99c45',0,.16,0,.62,.035,.6);K(t,'#e3aa50',0,.29,0,.34,.28,.34);C(t,'#d0603f',0,.19,0,.35,.05,.35);for(let m of [a]){let d=m.children.filter(o=>o.isMesh)}batch(t);let l=c.children.filter(o=>o.isMesh),q=group(c);for(let o of l)q.add(o);batch(q);for(let g of [t,q])for(let o of g.children)o.userData.dyn=true;block(x,z,.06,.06);return {c,t,x,z}})()

 // --- Les plantes. Chaque planche garde sa croissance affichée, qui rattrape la vraie avec un petit rebond.
 const M4=new T.Matrix4(),Q=new T.Quaternion(),EU=new T.Euler(),PO=new T.Vector3(),EC=new T.Vector3(),CO=new T.Color(),nul=new T.Matrix4().makeScale(0,0,0)
 const semis=(id,n)=>{let l=[];if(!id)for(let k=0;k<3;k++)for(let j=0;j<5;j++)l.push([(j-2)*.41,(k-1)*.45]);else if(id===1)for(let k=0;k<2;k++)for(let j=0;j<4;j++)l.push([(j-1.5)*.52,(k-.5)*.62]);else if(id===2)l.push([-.68,-.05],[.02,.12],[.7,-.08]);else l.push([0,0]);return l}
 const PLACES=NOMS.map((_,id)=>semis(id)),hasard=Array.from({length:NL*15},()=>[h(-.045,.045),h(-.04,.04),h(6.28),h(.88,1.12),h()])
 const instances=(g,m,n,ombre=true,couleur=false)=>{let o=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++)o.setMatrixAt(i,nul);if(couleur)for(let i=0;i<n;i++)o.setColorAt(i,CO.set('#fff'));o.boundingSphere=new T.Sphere(new T.Vector3(J.x,.8,J.z),8.6);o.castShadow=ombre;o.receiveShadow=true;o.userData.dyn=true;lieu.add(o);return o}
 const mCorps=corps.map((g,id)=>instances(g,feuillage,NL*PAR[id])),mFruit=brut.map((g,id)=>instances(g,chair,NL*PAR[id],id>0,true)),mPousse=instances(pousse,feuillage,NL*15,false),mMotte=instances(motte,feuillage,NL*15,false),mTuteur=instances(tuteur,feuillage,NL*8)
 const VERT=['#d9a05a','#8fbf4f','#6f9a45','#9cc65a','#7fae4a'].map(c=>new T.Color(c)),MUR=['#ff8126','#f23a26','#ff8a17','#e22f38','#c9d63f'].map(c=>new T.Color(c)),FLEUR=new T.Color('#ffe3ea')
 // g : taille du pied ; f : fruits ; m : mottes ; vg, vf : vitesses ; sec : secousse.
 const etats=Array.from({length:NL},()=>({id:-1,g:0,vg:0,f:0,vf:0,mur:0,m:0,eau:0,sec:0,t0:0,pret:false,neuf:true}))
 function cible(p){
  if(!p)return {g:0,f:0,mur:0}
  let d=p.d||harvest37[p.id][2],k=clamp(1-(p.end-S.clock)/d,0,1),fin=p.end<=S.clock
  // Un jeune arbre grandit une fois ; ensuite, seuls ses fruits repoussent.
  let g=p.id>=3&&!p.j?1:.04+.96*Math.pow(k,.85)
  return {g:fin?1:g,f:fin?1:p.id===0?(k>.75?.45:0):clamp((k-.42)/.58,0,1)*.78,mur:fin?1:clamp((k-.7)*1.6,0,.45),fin,k}
 }
 function ecrire(i){
  let e=etats[i],[X,Z]=J.lits[i],id=e.id
  const zero=()=>{for(let q=0;q<5;q++)for(let j=0;j<PAR[q];j++){if(q===id)continue;mCorps[q].setMatrixAt(i*PAR[q]+j,nul);mFruit[q].setMatrixAt(i*PAR[q]+j,nul)}if(id!==1)for(let j=0;j<8;j++)mTuteur.setMatrixAt(i*8+j,nul);for(let j=id<0?0:PAR[id];j<15;j++){mPousse.setMatrixAt(i*15+j,nul);mMotte.setMatrixAt(i*15+j,nul)}}
  if(e.vu!==id){e.vu=id;zero()}
  if(id>=0){let P=PLACES[id];for(let j=0;j<P.length;j++){
   let [dx,dz,cap,k,r]=hasard[i*15+j],u=P[j][0]+(id<3?dx:0),v=P[j][1]+(id<3?dz:0),x=X+u,z=Z+v,y=hautLit(i,u,v)-.012
   // Chaque pied a un léger retard : la planche pousse par vagues.
   let g=clamp(e.g*(1+.22*(1-Math.min(1,e.g)))-.16*r*(1-Math.min(1,e.g)),0,1.25),jeune=doux((.3-g)/.16),grand=id>=3&&e.g>.98?g:g*doux((g-.1)/.22),se=e.sec*.16*Math.sin(tick*34+j)
   if(id>=3)jeune=doux((.2-g)/.1)
   Q.setFromEuler(EU.set(se,cap,se*.7));PO.set(x,y,z);let s=k*grand;mCorps[id].setMatrixAt(i*PAR[id]+j,M4.compose(PO,Q,EC.set(s*(.72+.28*g),s,s*(.72+.28*g))))
   let q=e.g>.02?jeune*k*clamp(.35+g*5,0,1.25)*(id>=3?1.7:id===2?1.5:1):0;mPousse.setMatrixAt(i*15+j,M4.compose(PO,Q,EC.setScalar(q)))
   let m=clamp(e.m*1.7-r*.7,0,1.15)*(1-doux((g-.3)/.4));PO.y=y+.012;mMotte.setMatrixAt(i*15+j,M4.compose(PO,Q,EC.set(m,m,m)));PO.y=y
   let f=clamp(e.f*(1.12-.12*r),0,1.3)*k;if(id===0){PO.y=y+.02*f;f*=1.12}
   if(id===2){Q.setFromEuler(EU.set(0,cap,0));f*=grand>.2?1:0}
   if(id===1||id>=3){mFruit[id].setMatrixAt(i*PAR[id]+j,f>.02?M4.compose(PO,Q,EC.set(s*(.72+.28*g),s,s*(.72+.28*g))):nul)}
   else mFruit[id].setMatrixAt(i*PAR[id]+j,f>.02?M4.compose(PO,Q,EC.setScalar(f)):nul)
   let c=clamp(e.mur*(1.15-.15*r),0,1);CO.copy(VERT[id]).lerp(MUR[id],c);if(id>=3&&e.f<.3)CO.lerp(FLEUR,1-e.f/.3);mFruit[id].setColorAt(i*PAR[id]+j,CO)
   if(id===1){let w=doux(e.m*1.4-r*.4);PO.set(x,y-.9*(1-w),z);mTuteur.setMatrixAt(i*8+j,M4.compose(PO,Q.setFromEuler(EU.set(0,cap,0)),EC.set(1,1,1)))}
  }}
  for(let o of [mPousse,mMotte,mTuteur,...mCorps,...mFruit])o.instanceMatrix.needsUpdate=true;for(let o of mFruit)o.instanceColor.needsUpdate=true
  }

 // --- Particules : graines, gouttes, terre, feuilles et éclats
 const NP=260,grains=instances(petite,new T.MeshStandardMaterial({color:'#fff',roughness:.45}),NP,false,true),parts=Array.from({length:NP},()=>({t:9,v:1}));grains.receiveShadow=false;let np=0,actives=0
 function jet(o){let p=parts[np++%NP];p.x=o.x;p.y=o.y;p.z=o.z;p.vx=o.vx||0;p.vy=o.vy||0;p.vz=o.vz||0;p.t=-(o.r||0);p.v=o.v||.7;p.s=o.s||.05;p.e=o.e||1;p.gr=o.gr??9;p.sol=o.sol??-9;p.fin=o.fin;p.rebond=o.rebond||0;p.c=o.c;p.pose=true;actives=1}
 function particules(dt){
  if(!actives)return;let n=0
  for(let i=0;i<NP;i++){let p=parts[i];if(p.t>=p.v){if(p.pose){grains.setMatrixAt(i,nul);p.pose=false}continue}
   n++;p.t+=dt;if(p.t<0)continue;if(p.c){grains.setColorAt(i,CO.set(p.c));grains.instanceColor.needsUpdate=true;p.c=null}
   p.vy-=p.gr*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt
   if(p.y<p.sol&&p.vy<0){p.y=p.sol;if(p.rebond){p.vy*=-p.rebond;p.vx*=.5;p.vz*=.5}else{let f=p.fin;p.t=p.v;p.fin=null;f?.(p);grains.setMatrixAt(i,nul);p.pose=false;continue}}
   let u=p.t/p.v,s=p.s*Math.min(1,u*9)*(u>.7?(1-u)/.3:1);grains.setMatrixAt(i,M4.compose(PO.set(p.x,p.y,p.z),Q.identity(),EC.set(s,s*p.e,s)))}
  actives=n;grains.instanceMatrix.needsUpdate=true
 }
 const riche=()=>opts.fx!==false
 function terreau(i,n,force=1){let [X,Z]=J.lits[i];if(riche())for(let k=0;k<n;k++){let u=Math.random()*1.8-.9,v=Math.random()-.5,y=hautLit(i,u,v);jet({x:X+u,y,z:Z+v,vx:(Math.random()-.5)*1.1,vy:(1.2+Math.random()*1.5)*force,vz:(Math.random()-.5)*1.1,s:.03+Math.random()*.045,v:.75,c:k%3?'#7a4a30':'#a8713f',sol:y,rebond:.25,r:Math.random()*.12})}}
 function eclats(i,n=10){let [X,Z]=J.lits[i];if(riche())for(let k=0;k<n;k++)jet({x:X+Math.random()*2-1,y:SOL[i]+.3+Math.random()*.5,z:Z+Math.random()*1.2-.6,vy:.5+Math.random()*.6,gr:-.1,s:.035+Math.random()*.03,v:.9,c:k%2?'#fff0a0':'#ffd35c',r:Math.random()*.35})}
 // Une averse d'arrosoir : du bec vers la planche, en balayant.
 function averse(i,retard=0,bec=null){
  let [X,Z]=J.lits[i],n=riche()?bec?64:26:12
  for(let k=0;k<n;k++){let q=k/n,u=(bec?Math.sin(q*9.4)*.85:Math.random()*1.8-.9)+Math.random()*.24-.12,v=(Math.random()-.5)*1.1,sol=hautLit(i,u,v)+.01,r=retard+q*(bec?.62:.4),vol=bec?.42:.38
   let x0=bec?bec[0]+(Math.random()-.5)*.09:X+u*.94,y0=bec?bec[1]:sol+1.35+Math.random()*.3,z0=bec?bec[2]+(Math.random()-.5)*.09:Z+v
   jet({x:x0,y:y0,z:z0,vx:(X+u-x0)/vol,vz:(Z+v-z0)/vol,vy:bec?(sol-y0)/vol+4.5*vol:-.8,s:.034,e:1.9,v:1.2,c:k%3?'#8bdff2':'#d6f6ff',sol,r,fin:p=>{if(k%2)jet({x:p.x,y:p.sol+.01,z:p.z,vx:Math.random()-.5,vy:.9,vz:Math.random()-.5,s:.02,v:.28,c:'#d6f6ff'})}})}
 }
 // Légumes qui sautent de terre et filent dans le sac.
 const vols=cueilli.map(g=>{let o=instances(g,chair,6,true,true);o.boundingSphere.radius=11;return {o,l:[]}})
 function envoyer(i,id,n){
  let [X,Z]=J.lits[i],m=vols[id].o;for(let k=0;k<6;k++)m.setColorAt(k,MUR[id]);m.instanceColor.needsUpdate=true
  vols[id].l=Array.from({length:Math.min(6,n)},(_,k)=>{let u=id>=3?Math.sin(k*2.4)*.55:(k-(n-1)/2)*.5,v=id>=3?Math.cos(k*2.4)*.5:.25*Math.sin(k*2.2);return {t:-k*.085,x:X+u,z:Z+v,y:SOL[i]+(id>=3?1.45:.1),tour:Math.random()*6}})
 }
 function voler(dt){for(let {o,l} of vols){if(!l.length)continue;let vivant=false
  l.forEach((p,k)=>{let avant=p.t;p.t+=dt;if(p.t<0){vivant=true;return}let t=p.t/.95;if(t>=1){if(avant/.95<1){o.setMatrixAt(k,nul);note(660+k*110,.09,.028)}return}vivant=true
   // Un saut, une hésitation en l'air, puis tout droit dans le sac du héros.
   let a=doux(t/.42),b=Math.pow(clamp((t-.42)/.58,0,1),1.9),s=(.35+.65*doux(t/.16))*(1-.72*b)*1.15
   PO.set(p.x+(pos.x-p.x)*b,(p.y+1.02*a+.06*Math.sin(t*9))*(1-b)+(pos.y+.95)*b,p.z+(pos.z-p.z)*b);Q.setFromEuler(EU.set(.3*Math.sin(t*7),p.tour+t*7,.25*Math.sin(t*5)));o.setMatrixAt(k,M4.compose(PO,Q,EC.setScalar(s)))})
  o.instanceMatrix.needsUpdate=true;if(!vivant){vols.find(v=>v.o===o).l=[]}}}

 // --- Cadre doré autour de la planche visée
 const cadre=(()=>{let s=new T.Shape(),r=(p,a,b,c)=>{p.moveTo(-a+c,-b);p.lineTo(a-c,-b);p.quadraticCurveTo(a,-b,a,-b+c);p.lineTo(a,b-c);p.quadraticCurveTo(a,b,a-c,b);p.lineTo(-a+c,b);p.quadraticCurveTo(-a,b,-a,b-c);p.lineTo(-a,-b+c);p.quadraticCurveTo(-a,-b,-a+c,-b)};r(s,LW+.17,LH+.17,.16);let t=new T.Path();r(t,LW+.105,LH+.105,.12);s.holes.push(t);let m=new T.Mesh(new T.ShapeGeometry(s,5).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#ffe38a',transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));m.renderOrder=3;m.userData.dyn=true;m.frustumCulled=false;lieu.add(m);return m})()

 // --- Choisir une planche et agir
 let vise=-1,force=0
 const tousSecs=()=>field37().plots.map((p,i)=>i).filter(i=>{let p=field37().plots[i];return p&&!p.wet&&p.end>S.clock})
 const secondes=p=>Math.max(1,Math.ceil((p.end-S.clock)/3))
 // Du héros vers l'avant : la planche sous ses pieds ou juste devant lui.
 function planche(){
  if(room>=0||!dans133(pos.x,pos.z,.5))return -1
  let c=first&&!tp?[Math.sin(yaw),-Math.cos(yaw)]:[Math.sin(hero.rotation.y),Math.cos(hero.rotation.y)],x=pos.x+c[0]*.62,z=pos.z+c[1]*.62,b=-1,s=.62
  J.lits.forEach(([u,v],i)=>{let d=Math.hypot(Math.max(0,Math.abs(x-u)-LW),Math.max(0,Math.abs(z-v)-LH))+.12*Math.hypot(x-u,z-v)*.5;if(d<s){s=d;b=i}})
  return b
 }
 function etiquette(i){
  // Une planche vide se sème toujours, même l'arrosoir en main.
  let p=field37().plots[i];if(p&&tools59.outil===5&&tousSecs().length>1)return 'Tout arroser'
  if(!p)return S.bag.Graine?'Semer · '+NOMS[seed37]:'Acheter des graines'
  if(p.end<=S.clock)return 'Récolter · '+NOMS[p.id]
  return p.wet?NOMS[p.id]+' · mûr dans '+secondes(p)+' s':'Arroser · '+NOMS[p.id]
 }
 function descendre(){if(ride)ride=bike.visible=false}
 const bec=(x,z)=>{let d=dist(x,z,pos.x,pos.z)||1,k=Math.min(.75,d*.6);return [pos.x+(x-pos.x)/d*k,pos.y+.86,pos.z+(z-pos.z)/d*k]}
 function agir(i,geste){
  if(tools59.busy)return;let f=field37(),p=f.plots[i],[x,z]=J.lits[i],cx=clamp(pos.x,x-LW*.7,x+LW*.7),cz=dist(pos.x,pos.z,x,z)<.35?z+.3:z
  descendre()
  if(p&&tools59.outil===5&&tousSecs().length>1&&!geste)return arroserTout()
  if(!p){
   if(!S.bag.Graine)return farm37(2,'Achète des graines au marché.')
   let id=seed37;tools59.agir(cx,cz,()=>{if(semer37(i,id)){etats[i].neuf=false;save();barUpdate();nearby()}},6)
   if(tools59.geste?.i===6){let P=PLACES[id],n=P.length;for(let k=0;k<n*(id<1?1:2);k++){let j=k%n,[u,v]=P[j],y=hautLit(i,u,v),q=.2+.42*(j+.5)/n;jet({x:pos.x+(cx-pos.x)*.4,y:pos.y+.62,z:pos.z+(cz-pos.z)*.4,vx:(x+u-pos.x-(cx-pos.x)*.4)/.4,vz:(z+v-pos.z-(cz-pos.z)*.4)/.4,vy:(y-pos.y-.62)/.4+4.5*.4,s:.05,e:1.4,v:.9,c:'#f0cf86',sol:y,r:q,fin:()=>{if(riche())for(let l=0;l<2;l++)jet({x:x+u,y,z:z+v,vx:Math.random()-.5,vy:.8,vz:Math.random()-.5,s:.035,v:.4,c:'#8a5636',sol:y})}})}}
   return}
  if(p.end<=S.clock){
   tools59.agir(cx,cz,()=>{let id=p.id,n=recolter37(i);if(!n)return;let e=etats[i];e.sec=1;if(id<3){e.g=e.f=e.m=e.vg=e.vf=0;e.id=-1;ecrire(i)}else{e.f=e.mur=0;e.vf=0}terreau(i,id<3?22:0);feuilles(i,id);envoyer(i,id,n);save();barUpdate();nearby();msg('Récolte ajoutée · +'+n+' '+EMO[id])},7);return}
  if(!p.wet){tools59.agir(cx,cz,()=>{water37(p,true);etats[i].sec=.5;save();nearby()},5);if(tools59.geste?.i===5)averse(i,.3,bec(cx,cz));return}
  msg(p.id>=3?'Les fruits mûrissent tout seuls. Reviens après une promenade.':'Déjà arrosé. C’est mûr dans '+secondes(p)+' s.')
 }
 function feuilles(i,id){if(!riche())return;let [X,Z]=J.lits[i];for(let k=0;k<(id<3?10:18);k++)jet({x:X+Math.random()*1.4-.7,y:SOL[i]+(id<3?.3:1.5)+Math.random()*.4,z:Z+Math.random()-.5,vx:(Math.random()-.5)*1.4,vy:.9+Math.random(),vz:(Math.random()-.5)*1.4,gr:3,s:.07,e:.35,v:1.1,c:k%2?'#7dbb4a':'#4f9a3a',r:Math.random()*.1})}
 function arroserTout(){
  let l=tousSecs();if(!l.length||tools59.busy)return
  let i=l.sort((a,b)=>dist(...J.lits[a],pos.x,pos.z)-dist(...J.lits[b],pos.x,pos.z))[0],[x,z]=J.lits[i]
  tools59.agir(x,z,()=>{let n=0;for(let k of l){let p=field37().plots[k];if(p&&!p.wet&&p.end>S.clock){water37(p,true);etats[k].sec=.5;n++}}save();nearby();msg('Semis arrosés · '+n)},5)
  if(tools59.geste?.i===5)l.forEach((k,j)=>averse(k,.3+j*.09,j?null:bec(x,z)))
 }
 function choisir(q){
  if(S.guide||sitting)return null
  let i=planche();if(i<0)return null
  if(q?.label==='Potager'&&pos.z<J.lits[0][1]-LH-.12&&(first&&!tp?-Math.cos(yaw):Math.cos(hero.rotation.y))<.35)return null
  let [x,z]=J.lits[i];return {x,z,r:1.5,label:etiquette(i),planche133:i,fn:()=>agir(i)}
 }
 // Un clic sur une planche y conduit, puis fait le geste utile.
 const rayon=new T.Vector3(),plan=new T.Plane(new T.Vector3(0,1,0),0)
 function vers(i){let [x,z]=J.lits[i];return {x,z,r:1.16,label:'',fn:()=>{hero.rotation.y=Math.atan2(x-pos.x,z-pos.z);agir(i)}}}
 function clic(ray){
  if(room>=0||S.guide)return null;for(let i=0;i<NL;i++){plan.constant=-(SOL[i]+.12);let p=ray.ray.intersectPlane(plan,rayon),[x,z]=J.lits[i];if(p&&Math.abs(p.x-x)<LW&&Math.abs(p.z-z)<LH&&dist(p.x,p.z,pos.x,pos.z)<22)return vers(i)}
  return null
 }

 // --- Quête « La main verte » et commandes de carottes : toujours la bonne planche
 const proche=l=>l.sort((a,b)=>dist(...J.lits[a],pos.x,pos.z)-dist(...J.lits[b],pos.x,pos.z))[0],stand=()=>items.find(q=>q.label==='Potager')
 function etape(q){
  let f=field37().plots,l=f.map((p,i)=>i),c=l.filter(i=>f[i]?.id===0),mur=proche(c.filter(i=>f[i].end<=S.clock)),sec=proche(c.filter(i=>f[i].end>S.clock&&!f[i].wet)),libre=proche(l.filter(i=>!f[i])),reste=q?q.t-q.v:3
  const va=(i,texte,avant)=>({texte,lieu:{x:J.lits[i][0],z:J.lits[i][1],y:0},aller:()=>{if(room>=0)leave();avant?.();let v=vers(i);go(v.x,v.z,v)}})
  if(mur!==undefined)return va(mur,'C’est mûr ! Approche la planche et récolte tes carottes avec <kbd>E</kbd>.')
  if(sec!==undefined)return va(sec,'Arrose tes semis avec <kbd>E</kbd>, ils pousseront bien plus vite.')
  if(c.length&&(c.length*3>=reste||libre===undefined))return {texte:'Tes carottes poussent sous tes yeux. Encore quelques secondes !',lieu:{x:J.lits[c[0]][0],z:J.lits[c[0]][1],y:0},aller:()=>{if(room>=0)leave();go(J.porteS,J.porteE)}}
  if(!S.bag.Graine||libre===undefined){let s=stand();return {texte:S.bag.Graine?'Toutes tes planches sont prises. Récolte ou retire un arbre pour semer des carottes.':'Il te faut des graines. L’établi du potager en vend.',lieu:s,aller:()=>{if(room>=0)leave();go(s.x,s.z,{x:s.x,z:s.z,r:s.r,label:s.label,fn:()=>farm37(S.bag.Graine?0:2)})}}}
  return va(libre,c.length?'Sème encore des carottes pour en récolter trois.':q?.v?'Continue : sème, arrose et récolte encore quelques carottes.':q?.c?.[1]||'',()=>{seed37=0;barre()})
 }

 // --- Choix de la culture, au-dessus de l'action
 const choix=document.createElement('section');choix.id='semis133';choix.hidden=true;choix.setAttribute('aria-label','Choisir une culture');$('hud').append(choix)
 let vuBarre=''
 function barre(){
  let cle=[seed37,S.bag?.Graine,season(),touch24].join();if(cle===vuBarre)return;vuBarre=cle
  choix.replaceChildren(...NOMS.map((n,i)=>{let b=document.createElement('button');b.type='button';b.innerHTML='<i>'+EMO[i]+'</i><span>'+n+'</span><small>'+(i===favori37()?'☀ ':'')+Math.ceil(duree37(i)/3)+' s</small>';b.setAttribute('aria-pressed',i===seed37);b.onclick=()=>{changer(i);b.blur()};return b}))
  let g=document.createElement('p');g.innerHTML=(touch24?'':'<kbd>L</kbd> ')+'<b>🌱 '+S.bag.Graine+'</b>';choix.append(g)
 }
 // Un arbre fruitier garde sa planche pour toujours : on peut l'arracher sur place. Un premier appui demande, un second confirme.
 let sur=-1,surA=0
 function barreArbre(i){
  let id=field37().plots[i].id;if(sur>=0&&tick-surA>5)sur=-1
  let cle='arbre'+[i,id,sur,touch24].join();if(cle===vuBarre)return;vuBarre=cle
  let b=document.createElement('button');b.type='button';b.innerHTML='<i>'+EMO[id]+'</i><span>'+(sur===i?'Encore une fois pour arracher':'Arracher cet arbre')+'</span><small>Libère la planche · +1 graine</small>';b.onclick=()=>{b.blur();arracher(i)}
  choix.replaceChildren(b);if(!touch24){let g=document.createElement('p');g.innerHTML='<kbd>U</kbd>';choix.prepend(g)}
 }
 function arracher(i){
  let f=field37(),p=f.plots[i];if(!(p?.id>=3)||tools59.busy)return
  if(sur!==i){sur=i;surA=tick;bruits123.geste('grain');return}
  sur=-1;descendre();let [x,z]=J.lits[i]
  tools59.agir(x,z,()=>{
   if(f.plots[i]!==p)return
   // Les fruits mûrs vont dans le sac avant.
   let id=p.id,n=recolter37(i);f.plots[i]=null;S.bag.Graine++;etats[i].sec=1;terreau(i,22,1.2);feuilles(i,id);if(n)envoyer(i,id,n)
   save();barUpdate();nearby();msg('Planche libre · +1 graine')},2)
 }
 function changer(i){seed37=(i+5)%5;bruits123.geste('grain');barre();nearby()}
 addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='u'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||choix.hidden||!$('veil').hidden||vise<0||!(field37().plots[vise]?.id>=3)||e.target.matches?.('input,textarea,select,[contenteditable]'))return;e.preventDefault();arracher(vise)})
 addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='l'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||choix.hidden||!$('veil').hidden||e.target.matches?.('input,textarea,select,[contenteditable]'))return;e.preventDefault();changer(seed37+(e.shiftKey?-1:1))})

 // --- À chaque image
 let affiche=-1
 function image(dt){
  if(!S?.bag)return
  let dehors=room<0&&!battle,loin=dist(pos.x,pos.z,J.x,J.z);if(dehors)allees.peindre()
  let f=field37().plots,ouvert=dehors&&!$('hud').hidden&&$('veil').hidden&&!intro&&!document.body.classList.contains('taking39')
  let i=near?.planche133??-1;if(!ouvert||tools59.busy)i=-1
  if(i>=0)vise=i;force+=((i>=0?1:0)-force)*(1-Math.exp(-dt*11));cadre.visible=force>.02
  if(cadre.visible&&vise>=0){let [x,z]=J.lits[vise];if(affiche!==vise){affiche=vise;cadre.position.set(x,SOL[vise]+.19,z);cadre.rotation.x=Math.atan(-pente[vise])*-1}cadre.scale.setScalar(1+.012*Math.sin(tick*4)+.05*(1-force));cadre.material.opacity=force*(.72+.2*Math.sin(tick*4))}
  let montre=i>=0&&!f[i]&&S.bag.Graine>0,arbre=i>=0&&f[i]?.id>=3;montre||=arbre;if(!arbre||sur!==i)sur=-1;if(choix.hidden===montre)choix.hidden=!montre;if(montre)arbre?barreArbre(i):barre()
  if(!dehors||loin>60)return
  temps.value=tick;vent.value=riche()?S.sky===2?2:1:.3;pieds.value[0].set(pos.x,pos.z,jy?.2:1);pieds.value[1].set(buddy.position.x,buddy.position.z,buddy.visible?1:0)
  for(let k=0;k<NL;k++){
   let p=f[k],e=etats[k],c=cible(p),id=p?p.id:-1,neuf=e.neuf
   if(id!==e.id){e.id=id;if(p&&!neuf&&c.g<.5){e.g=e.f=e.vg=e.vf=0;e.m=0}e.pret=!!c.fin}
   if(neuf){Object.assign(e,{neuf:false,g:c.g,f:c.f,mur:c.mur,m:p?1:0,eau:p?.wet?1:0,vg:0,vf:0,pret:!!c.fin,vu:undefined});mouille.value[k]=e.eau;ecrire(k);continue}
   let a=[e.g,e.f,e.m,e.mur,e.sec].join()
   // Ressort : la plante dépasse un peu sa taille puis se pose.
   let ds=Math.min(dt,.04);for(let n=dt>.04?2:1;n--;){e.vg+=((c.g-e.g)*46-e.vg*8.5)*ds;e.g=Math.max(0,e.g+e.vg*ds);e.vf+=((c.f-e.f)*60-e.vf*9)*ds;e.f=Math.max(0,e.f+e.vf*ds)}
   e.mur+=(c.mur-e.mur)*(1-Math.exp(-dt*3.2));e.m+=((p?1:0)-e.m)*(1-Math.exp(-dt*5));e.sec=Math.max(0,e.sec-dt*1.7)
   if(Math.abs(c.g-e.g)<1e-4&&Math.abs(e.vg)<1e-3){e.g=c.g;e.vg=0}if(Math.abs(c.f-e.f)<1e-4&&Math.abs(e.vf)<1e-3){e.f=c.f;e.vf=0}if(Math.abs(c.mur-e.mur)<.002)e.mur=c.mur;if(Math.abs((p?1:0)-e.m)<.002)e.m=p?1:0
   let eau=p?.wet?1:0;e.eau+=(eau-e.eau)*(1-Math.exp(-dt*(eau>e.eau?2.6:1.1)));if(Math.abs(eau-e.eau)<.004)e.eau=eau;mouille.value[k]=e.eau
   if(c.fin&&!e.pret&&loin<16){eclats(k,14);if(!tools59.busy)bruits123.geste('mur')}e.pret=!!c.fin
   // Une planche mûre scintille de temps en temps.
   if(c.fin&&loin<18&&riche()&&Math.random()<dt*.9)eclats(k,1)
   if(a!==[e.g,e.f,e.m,e.mur,e.sec].join())ecrire(k)
  }
  particules(dt);voler(dt)
  if(loin<30){let w=S.sky===2?1.8:1;gardien.c.rotation.z=.035*w*Math.sin(tick*1.4);gardien.c.rotation.x=.02*w*Math.sin(tick*1.9);let a=Math.atan2(pos.x-gardien.x,pos.z-gardien.z),d=loin<9?clamp(Math.atan2(Math.sin(a),Math.cos(a)),-1.1,1.1):0;gardien.t.rotation.y+=(d-gardien.t.rotation.y)*(1-Math.exp(-dt*2.5))}
 }
 // Une autre partie chargée reprend directement ses plantes adultes.
 let partie=null;boucles99.push(dt=>{let f=S?.farm37;if(f!==partie){partie=f;for(let e of etats)e.neuf=true}image(dt)})
 gridCache.clear();links.clear()
 // Une partie sauvée à l'endroit d'une clôture reprend juste à côté.
 function degager(){if(room<0&&!free(pos.x,pos.z)&&dans133(pos.x,pos.z,1)){pos.set(J.porteN,0,N0-.8);pos.y=high(pos.x,pos.z);buddy.position.copy(pos)}}
 setInterval(()=>{if(S?.name&&!intro)degager()},700)
 return {arracher,choisir,clic,etape,agir,arroserTout,lieu:()=>{let e=etape();return {...e.lieu,r:1.16}},aller:()=>etape().aller(),image,etats,get vise(){return vise}}
})()
