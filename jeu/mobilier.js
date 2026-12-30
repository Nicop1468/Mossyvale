// Mobilier : tous les objets des intérieurs et de la maison, façonnés un par un (bois veiné, tissu, osier, émail, métal, verre, nourriture).
// Chaque meuble est une seule forme peinte sommet par sommet ; la matière de chaque morceau est notée dans genre143 et dessinée par la carte graphique.
const mobilier144=(()=>{
 const T=THREE,PI=Math.PI,{UNI,BOIS,PLANCHE,PIERRE,graine,en,poser,tri,fin,pave,tourne,barre,nuance,vers,dans}=details143.outils
 const TISSU=4,EMAIL=5,METAL=6,OSIER=7,LUEUR=8,FRUIT=9,PAILLE=10,VERNI=11
 // ---------- La matière : une seule pour tout, son grain et son éclat dépendent du genre
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.8})
 mat.onBeforeCompile=sh=>{
  sh.vertexShader='attribute float genre143;varying float vG143;varying vec3 vP143;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG143=genre143;vP143=position;')
  sh.fragmentShader=`varying float vG143;varying vec3 vP143;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n143(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float g144=floor(vG143+.5),rug144=.82,met144=0.,lis144=.55;
{float u=vP143.x+vP143.z*.83,w=vP143.y*1.2+vP143.z-vP143.x*.83,y=vP143.y,t=1.,net=1.-smoothstep(.25,1.1,fwidth(u*46.)+fwidth(w*46.));
if(g144==1.||g144==2.||g144==11.){vec2 q=g144==2.?vec2(y,u):vec2(u,y+vP143.z*.6);q.y+=.03*n143(q*vec2(2.6,5.));t=.8+.22*n143(q*vec2(2.1,31.))+.16*n143(q*vec2(4.,74.));lis144=.4;rug144=g144==11.?.5:.74;}
else if(g144==3.){t=.84+.2*n143(vec2(u*3.1,y*3.4))+.14*n143(vec2(u*13.,y*15.));lis144=1.;}
else if(g144==4.){t=.92+.12*n143(vec2(u,w)*5.)+net*.1*(sin(u*290.)*sin(w*290.));rug144=.96;lis144=.35;}
else if(g144==5.){t=.97+.05*n143(vec2(u,w)*7.);rug144=.2;lis144=.06;}
else if(g144==6.){t=.93+.1*n143(vec2(u*6.,w*40.));rug144=.34;met144=.42;lis144=.08;}
else if(g144==7.){float r=y*24.+vP143.x*.01,l=floor(r);t=.66+.26*sqrt(abs(sin(r*3.1416)))+.2*net*abs(sin(u*34.+mod(l,2.)*1.57));t*=.94+.1*n143(vec2(u*20.,l));rug144=.86;lis144=.4;}
else if(g144==8.){rug144=.5;lis144=0.;}
else if(g144==9.){t=.9+.16*n143(vec2(u,w)*16.);rug144=.42;lis144=.14;}
else if(g144==10.){t=.62+.32*n143(vec2(u*7.,w*70.))+.32*n143(vec2(u*66.,w*9.));rug144=.95;}
else{lis144=.3;}
diffuseColor.rgb*=t;}`).replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=rug144;').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=met144;')
  .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(g144==8.)totalEmissiveRadiance+=diffuseColor.rgb*1.15;').replace(/FORCE_BOSSE110\*f110/,m=>m+'*vec2(lis144).x')
 }
 mat.customProgramCacheKey=()=>'mobilier144'
 const verreM=new T.MeshStandardMaterial({vertexColors:true,transparent:true,opacity:.2,roughness:.08,metalness:.1,depthWrite:false,side:T.DoubleSide})

 // ---------- Formes
 let vitres=[]
 // Ce qui est en verre est mis de côté, à sa place, puis assemblé à part.
 let repere=new T.Matrix4()
 const place=(x,y,z,ry,s,f,rx=0,rz=0)=>{let M=en(x,y,z,rx,ry,rz,s),R=repere;repere=R.clone().multiply(M);dans(M,f);repere=R}
 const verre=f=>{let M=repere.clone();vitres.push(()=>dans(M,f))}
 const boule=(k,g,x,y,z,w,h=w,d=w,rx=0,ry=0,rz=0)=>{let m=Math.max(w,h,d);poser(new T.SphereGeometry(.5,...(m<.05?[6,4]:m<.12?[8,6]:m<.3?[12,9]:[20,14])),k,g,en(x,y,z,rx,ry,rz,[w,h,d]))}
 const rond=(k,g,x,y,z,pts,n=20,rx=0,ry=0,rz=0)=>tourne(k,g,n,pts,en(x,y,z,rx,ry,rz))
 const disque=(k,g,x,y,z,r,e,n=24,rx=0,ry=0,rz=0)=>rond(k,g,x,y,z,[[0,-e/2],[r-.006,-e/2],[r,-e/2+.006],[r,e/2-.006],[r-.006,e/2],[0,e/2]],n,rx,ry,rz)
 const tore=(k,g,x,y,z,r,e,rx=0,ry=0,rz=0,arc=PI*2,n=20)=>poser(new T.TorusGeometry(r,e,7,n,arc),k,g,en(x,y,z,rx,ry,rz))
 const fil=(k,g,pts,r,n=0,c=6)=>poser(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n||pts.length*4,r,c),k,g)
 // Une surface souple, vue des deux côtés si besoin. f(u, v) donne un point, u et v entre 0 et 1.
 function surface(k,g,nu,nv,f,deux=false,teinte){
  let p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)p.push(...f(i/nu,j/nv));for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){let a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;ix.push(a,c,b,b,c,d)}
  let q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setIndex(ix);q.computeVertexNormals();poser(q,k,g,undefined,teinte)
  if(deux){let h=q.clone(),l=[];for(let i=0;i<ix.length;i+=3)l.push(ix[i],ix[i+2],ix[i+1]);h.setIndex(l);let n=h.attributes.normal;for(let i=0;i<n.array.length;i++)n.array[i]*=-1;poser(h,k,g,undefined,teinte)}
 }
 const signe=Math.sign,puis=(v,e)=>signe(v)*Math.pow(Math.abs(v),e)
 // Coussin : gonflé au milieu, pincé aux coins.
 function coussin(k,x,y,z,w,h,d,rx=0,ry=0,rz=0,liseret){
  let q=new T.SphereGeometry(1,24,14),p=q.attributes.position;for(let i=0;i<p.count;i++){let a=puis(p.getX(i),.42),c=puis(p.getZ(i),.42),b=p.getY(i),m=Math.pow(Math.abs(a*c),3);p.setXYZ(i,a*w/2*(1+.05*m-.03*(1-Math.abs(c))),puis(b,.8)*h/2*(1-.5*m),c*d/2*(1+.05*m-.03*(1-Math.abs(a))))}
  q.computeVertexNormals();poser(q,k,TISSU,en(x,y,z,rx,ry,rz))
  if(liseret)dans(en(x,y,z,rx,ry,rz),()=>fil(liseret,TISSU,[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1]].map(([a,b])=>[a*w*.485,0,b*d*.485]),.011,40,5))
 }
 // Couverture : épouse le matelas, retombe sur les côtés en plis. De z0 (tête) à z1 (pied).
 function couverture(k,w,y,z0,z1,chute,o={}){
  let L=z1-z0,e=o.e||.05,r=.09,mi=w/2+e
  surface(k,TISSU,o.teinte?60:34,o.teinte?56:26,(u,v)=>{
   let s=(u*2-1)*(mi+chute),a=Math.abs(s),z=z0+L*v,X,Y,c=PI/2*r
   if(a<mi-r){X=a;Y=y+e}else if(a<mi-r+c){let t=(a-mi+r)/r;X=mi-r+r*Math.sin(t);Y=y+e-r+r*Math.cos(t)}else{X=mi;Y=y+e-r-(a-mi+r-c)}
   let bas=Math.max(0,(y+e-Y)/chute),pli=Math.sin(z*17+signe(s))*.5+Math.sin(z*7.3+2*signe(s))
   X+=bas*(.011*pli+.008);Y+=(1-bas)*(.012*Math.sin(s*5+z*3)+.009*Math.sin(z*8-s*4))+(o.gonfle||0)*(1-bas)*(.55+.45*Math.cos(s/w*PI*(o.carre?6:2)))*(o.carre?.6+.4*Math.cos((z-z0)*7.2):1)
   let bout=Math.min(1,v*9)*(o.pied===false?1:Math.min(1,(1-v)*9));Y-=(1-bout)*(1-bas)*e*.9
   return [signe(s)*X,Y,z]},true,o.teinte)
 }
 // Feuille : un ruban plié en deux qui se courbe. az : direction ; monte : hauteur gagnée ; tombe : retombée du bout.
 function feuille(k,x,y,z,az,l,w,monte=.5,tombe=.3,n=5){
  let s=Math.sin(az),c=Math.cos(az)
  surface(k,FRUIT,2,n,(u,v)=>{let r=l*v*(1-.12*v),h=monte*l*v-tombe*l*v*v,b=(u-.5)*w*Math.sin(Math.min(1,v*1.08+.06)*PI*.94)**.8,q=Math.abs(u-.5)*w*.5*Math.sin(v*PI);return [x+s*r+c*b,y+h+q,z+c*r-s*b]},true,(p,i)=>.86+.2*((i*7)%5)/5)
 }
 function fleur(k,x,y,z,r,coeur='#f2b632',rx=.5,n=6){dans(en(x,y,z,rx,x*9),()=>{for(let i=0;i<n;i++){let a=i*2*PI/n;boule(k,FRUIT,r*.62*Math.sin(a),.12*r,r*.62*Math.cos(a),r*.62,r*.2,r*.98,-.25,a,0)}boule(coeur,UNI,0,r*.16,0,r*.55,r*.34,r*.55)})}

 // ---------- Couleurs de la maison
 const CH='#c48a52',NOYER='#7a4a2e',SOMBRE='#54331f',MIEL='#d09a5c',CREME='#f4e8d0',LIN='#e9dcc2',LAITON='#d6a24a',FER='#4a4f55',ACIER='#c3cacd',CUIVRE='#c8794a',BLANC='#f7f3ea',TERRE='#b9643f',VERT='#4f8f4a',VIF='#76b352',ROUGE='#b8402f'

 // ---------- Vaisselle et nourriture
 function assiette(x,y,z,r=.2,k=BLANC,bord){rond(k,EMAIL,x,y,z,[[0,0],[r*.62,0],[r,.034],[r,.042],[r*.7,.027],[r*.6,.022],[0,.022]],26);if(bord)tore(bord,EMAIL,x,y+.04,z,r*.97,.005,PI/2)}
 function tasse(x,y,z,s=1,k=BLANC,plein='#4a2a18',soucoupe=true,ry=.6){place(x,y,z,ry,s,()=>{
  if(soucoupe){assiette(0,0,0,.115,k,LAITON);}let b=soucoupe?.016:0
  rond(k,EMAIL,0,b,0,[[0,0],[.036,0],[.04,.008],[.058,.03],[.066,.07],[.067,.1],[.062,.1],[.058,.07],[.05,.034],[0,.03]],20);tore(k,EMAIL,.074,b+.058,0,.027,.0075,0,0,-PI/2,PI);disque(plein,EMAIL,0,b+.084,0,.06,.004,18)})}
 function chope(x,y,z,s=1,k='#d9b483',ry=0){place(x,y,z,ry,s,()=>{rond(k,EMAIL,0,0,0,[[0,0],[.07,0],[.076,.01],[.076,.17],[.07,.175],[.064,.17],[.064,.02],[0,.02]],20);for(let v of [.03,.15])tore(nuance(k,.6),EMAIL,0,v,0,.077,.006,PI/2);tore(k,EMAIL,.09,.09,0,.045,.012,0,0,-PI/2,PI);boule('#fff8e6',UNI,0,.17,0,.13,.05,.13);boule('#fff8e6',UNI,.03,.19,.01,.06,.04,.06)})}
 function theiere(x,y,z,s=1,k='#3f7d78',ry=0){place(x,y,z,ry,s,()=>{
  rond(k,EMAIL,0,0,0,[[0,0],[.1,0],[.105,.012],[.15,.06],[.165,.11],[.15,.17],[.1,.205],[.075,.212],[0,.215]],26);rond(k,EMAIL,0,.205,0,[[.085,0],[.088,.012],[.06,.032],[.016,.042],[.012,.05],[.024,.066],[.012,.08],[0,.082]],20)
  fil(k,EMAIL,[[.14,.08,0],[.2,.1,0],[.225,.16,0],[.27,.2,0]],.022,12,10);fil(NOYER,VERNI,[[-.14,.17,0],[-.2,.19,0],[-.235,.13,0],[-.2,.075,0],[-.148,.07,0]],.014,16,8);tore(LAITON,METAL,0,.2,0,.088,.005,PI/2)})}
 const pomme=(x,y,z,s=.17,k=ROUGE,a=0)=>place(x,y,z,a*3,s,()=>{rond(k,FRUIT,0,0,0,[[0,.09],[.18,.02],[.36,.1],[.49,.36],[.5,.55],[.42,.8],[.24,.92],[.1,.88],[0,.78]],14,.18*Math.sin(a*7),0,.18*Math.cos(a*5));barre(SOMBRE,UNI,[0,.78,0],[.05,1.04,.02],.03,.022,5);if(a%2<1)feuille(VERT,.03,.95,0,a,.34,.2,.2,.3,3)})
 const carotte=(x,y,z,l=.3,ry=0,rx=PI/2,rz=0)=>place(x,y,z,ry,1,()=>{rond('#e47a2c',FRUIT,0,0,0,[[0,-l],[.012,-l*.9],[.026,-l*.5],[.038,-l*.1],[.034,0],[.012,.012],[0,.01]],9);for(let i=0;i<5;i++){let a=i*1.26;feuille(i%2?VERT:VIF,0,.005,0,a,.09+.02*(i%3),.03,1.3,.4,3)}},rx,rz)
 const patate=(x,y,z,s=.14,a=0)=>boule(a%2?'#b98d58':'#a87a48',PIERRE,x,y,z,s*1.35,s*.92,s,a*.4,a*1.7,.2)
 const chou=(x,y,z,s=.28)=>place(x,y,z,x*5,s,()=>{boule('#a8cf7a',FRUIT,0,.5,0,.82,.8,.82);for(let i=0;i<9;i++){let a=i*2.4,b=.2+.09*(i%4);surface(i%2?'#7fb556':'#5f9a44',FRUIT,4,4,(u,v)=>{let t=(u-.5)*1.15,q=b*1.6+v*1.25,r=.47+.05*v+.04*Math.sin(u*14)*v;return [r*Math.sin(a+t)*Math.sin(q)*1.02,.5-r*Math.cos(q),r*Math.cos(a+t)*Math.sin(q)*1.02]},true)}})
 const potiron=(x,y,z,s=.36,k='#de7d2a')=>place(x,y,z,x*3,s,()=>{for(let i=0;i<9;i++){let a=i*2*PI/9;boule(nuance(k,.94+.1*(i%2)),FRUIT,.24*Math.sin(a),.36,.24*Math.cos(a),.46,.72,.54,0,a,0)}fil('#6d7a3a',PLANCHE,[[0,.62,0],[.02,.8,.01],[.12,.92,.03]],.05,6,6)})
 const tomate=(x,y,z,s=.13)=>{boule('#cf3a26',FRUIT,x,y,z,s,s*.84,s);for(let i=0;i<5;i++)feuille(VERT,x,y+s*.4,z,i*1.26,s*.42,s*.16,.1,.5,2)}
 const oeuf=(x,y,z,s=.09,k='#f2dcc0',rx=0,rz=0)=>rond(k,EMAIL,x,y,z,[[0,0],[.3*s,.05*s],[.47*s,.3*s],[.48*s,.5*s],[.36*s,.85*s],[.18*s,1.08*s],[0,1.15*s]],12,rx,0,rz)
 // Pain : croûte dorée, incisions claires, dessous plus mat.
 const pain=(x,y,z,l=.42,ry=0,s=1)=>place(x,y,z,ry,s,()=>{let q=new T.SphereGeometry(.5,18,12),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setXYZ(i,puis(p.getX(i)*2,.8)/2*l,Math.max(-.045,p.getY(i)*.19),p.getZ(i)*.2);q.computeVertexNormals();poser(q,'#c07a34',FRUIT,en(0,.045,0),v=>.78+Math.max(0,v.y)*2.6);for(let i=0;i<4;i++){let u=(i-1.5)*l*.2;surface('#f0cf97',UNI,6,2,(a,b)=>{let X=u+(a-.5)*.07,Z=(a-.5)*.13,h=Math.sqrt(Math.max(0,1-(2*X/l)**2-(Z/.1)**2));return [X+(b-.5)*.02*Math.sin(a*PI),.052+.095*h,Z]},true)}})
 const baguette=(x,y,z,l=.62,ry=0,rx=0,rz=0)=>place(x,y,z,ry,1,()=>{poser(new T.CapsuleGeometry(.042,l-.09,6,12).rotateZ(PI/2),'#c9853c',FRUIT,en(0,.036,0,0,0,0,[1,.84,1]),v=>.82+Math.max(0,v.y)*3.5);for(let i=0;i<6;i++)pave('#e6bd80',UNI,(i-2.5)*l*.145,.0705,0,.07,.004,.014,0,.6,0,.001)},rx,rz)
 const croissant=(x,y,z,ry=0,s=1)=>place(x,y,z,ry,s,()=>surface('#cf8636',FRUIT,14,34,(u,v)=>{let a=(v-.5)*3.5,b=u*2*PI,c=v*7%1,q=Math.pow(Math.sin(v*PI),.75)*.058*(.84+.24*Math.sin(c*PI)),R=.1+q*Math.cos(b)*.9;return [R*Math.sin(a),.8*q*(1+Math.sin(b)),R*Math.cos(a)-.05]},true,p=>.72+Math.max(0,p.y-y)*5*(1/s)+.14*Math.sin(p.x*60)))
 const brioche=(x,y,z,s=1)=>place(x,y,z,x*4,s,()=>{rond('#a8602a',FRUIT,0,0,0,[[0,0],[.06,0],[.095,.07],[0,.07]],12);boule('#cf8a3a',FRUIT,0,.09,0,.2,.11,.2);boule('#dda054',FRUIT,0,.155,0,.09,.075,.09)})
 function tarte(x,y,z,r=.2,k='#a92f45'){rond('#cf9448',FRUIT,x,y,z,[[0,0],[r*.84,0],[r,.05],[r*.98,.062],[r*.9,.045],[0,.045]],28);disque(k,FRUIT,x,y+.044,z,r*.88,.014);for(let i=0;i<4;i++)for(let j of [0,1]){let u=(i-1.5)*r*.44,l=2*Math.sqrt(Math.max(0,(r*.9)**2-u*u));j?pave('#deab5e',FRUIT,x+u,y+.057,z,.028,.012,l,0,0,0,.005):pave('#deab5e',FRUIT,x,y+.052,z+u,l,.012,.028,0,0,0,.005)}for(let i=0;i<18;i++){let a=i*PI/9;boule('#d99b4c',FRUIT,x+r*.95*Math.sin(a),y+.056,z+r*.95*Math.cos(a),.05,.03,.05)}}
 function gateau(x,y,z,r=.17){assiette(x,y,z,r*1.3);rond('#f6e6cd',FRUIT,x,y+.02,z,[[0,0],[r,0],[r+.004,.02],[r,.13],[r*.92,.15],[0,.152]],26);tore('#c7667a',FRUIT,x,y+.085,z,r+.002,.012,PI/2);for(let i=0;i<8;i++){let a=i*PI/4;boule('#fffaf0',FRUIT,x+r*.76*Math.sin(a),y+.18,z+r*.76*Math.cos(a),.055,.05,.055);boule('#c22f3e',FRUIT,x+r*.76*Math.sin(a),y+.21,z+r*.76*Math.cos(a),.04)}}
 function fromage(x,y,z,r=.16,ry=0){place(x,y,z,ry,1,()=>{let g=new T.CylinderGeometry(r,r,.1,26,1,false,.45,PI*2-.75);poser(g,'#e0ab3e',FRUIT,en(0,.05,0));for(let s of [.45,-.3]){let a=[0,.1,0],b=[r*Math.sin(s),.1,r*Math.cos(s)],c=[r*Math.sin(s),0,r*Math.cos(s)],d=[0,0,0];for(let l of [[a,b,c],[a,c,d],[c,b,a],[d,c,a]])tri(...l,'#f6d685',FRUIT)}})}
 const poisson=(x,y,z,l=.36,k='#7fa3b8',ry=0,rz=0)=>place(x,y,z,ry,l,()=>{boule(k,EMAIL,0,0,0,.8,.27,.15);boule(vers(k,'#ffffff',.6),EMAIL,.02,-.045,0,.72,.19,.142);for(let s of [-1,1]){boule('#fdfbf2',EMAIL,.27,.035,s*.052,.062,.062,.03);boule('#16181c',EMAIL,.275,.035,s*.066,.034,.034,.016)}surface(nuance(k,.8),FRUIT,2,3,(u,v)=>[-.36-.2*v,(u-.5)*(.05+.4*v),0],true);surface(nuance(k,.8),FRUIT,3,2,(u,v)=>[.14-.3*u,.12+.1*v*Math.sin(u*PI)-.02*u,0],true)},0,rz)

 // ---------- Contenants
 function bocal(x,y,z,k,o={}){let s=o.s||1,h=.24;place(x,y,z,o.ry||0,s,()=>{
  rond(k,o.lisse?EMAIL:FRUIT,0,.012,0,[[0,0],[.078,0],[.082,.02],[.082,h*.66],[0,h*.68]],14);verre(()=>rond('#e8f6f6',UNI,0,0,0,[[0,0],[.09,0],[.094,.014],[.094,h*.78],[.078,h*.9],[.072,h]],18))
  if(o.toile){surface(o.toile,TISSU,20,3,(u,v)=>{let a=-u*2*PI,r=v<.4?.08*v/.4:.08+.028*(v-.4)/.6+.008*Math.sin(a*9)*(v-.4);return [r*Math.sin(a),h+.018-(v<.4?.004*v:.055*(v-.4)/.6),r*Math.cos(a)]},true);tore(LIN,TISSU,0,h-.008,0,.08,.005,PI/2)}else disque(o.bouchon||LAITON,o.bouchon?BOIS:METAL,0,h+.012,0,.08,.03,18)
  surface(CREME,UNI,6,1,(u,v)=>{let a=(u-.5)*1.1;return [.096*Math.sin(a),.05+.085*v,.096*Math.cos(a)]},true);surface(o.marque||k,UNI,4,1,(u,v)=>{let a=(u-.5)*.6;return [.097*Math.sin(a),.08+.028*v,.097*Math.cos(a)]},true)})}
 function bouteille(x,y,z,k,o={}){let s=o.s||1;place(x,y,z,0,s,()=>{rond(k,EMAIL,0,0,0,[[0,0],[.058,0],[.064,.012],[.064,.2],[.05,.25],[.024,.29],[.022,.36],[.028,.365],[.028,.38],[0,.38]],16);barre('#b98a5a',PIERRE,[0,.38,0],[0,.41,0],.019,.021);surface(CREME,UNI,6,1,(u,v)=>{let a=(u-.5)*1.5;return [.066*Math.sin(a),.07+.095*v,.066*Math.cos(a)]},true);if(o.croix){pave(ROUGE,UNI,0,.117,.066,.05,.016,.004,0,0,0,.001);pave(ROUGE,UNI,0,.117,.067,.016,.05,.004,0,0,0,.001)}else pave(nuance(k,.8),UNI,0,.117,.064,.05,.02,.006,0,0,0,.001)})}
 function conserve(x,y,z,k,s=1){place(x,y,z,x*9,s,()=>{rond(ACIER,METAL,0,0,0,[[0,0],[.07,0],[.074,.006],[.07,.012],[.07,.15],[.074,.158],[.07,.163],[.062,.156],[0,.156]],18);surface(k,UNI,18,1,(u,v)=>[.0715*Math.sin(u*2*PI),.022+.12*v,.0715*Math.cos(u*2*PI)],true);surface(CREME,UNI,6,1,(u,v)=>{let a=(u-.5)*1.3;return [.073*Math.sin(a),.055+.05*v,.073*Math.cos(a)]},true)})}
 function sac(x,y,z,s=1,k='#d8c49c',o={}){place(x,y,z,o.ry||0,s,()=>{let q=new T.SphereGeometry(1,24,18),p=q.attributes.position;for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i),h=(b+1)/2,e=h>.86?1-(h-.86)*4.4:1,w=.9+.13*Math.sin(h*3.4)+.03*Math.sin(Math.atan2(a,c)*7+h*5);p.setXYZ(i,puis(a,.72)*.23*w*e,Math.pow(h,.92)*.56,puis(c,.72)*.17*w*e)}q.computeVertexNormals();poser(q,k,TISSU)
  if(o.ouvert){disque(o.ouvert,PAILLE,0,.55,0,.12,.06,16);for(let i=0;i<14;i++)boule(o.ouvert,FRUIT,.09*Math.sin(i*2.4)*Math.sqrt(i/14),.585,.09*Math.cos(i*2.4)*Math.sqrt(i/14),.045,.03,.045);tore(nuance(k,.9),TISSU,0,.55,0,.125,.026,PI/2)}else{tore('#8a5a34',TISSU,0,.5,0,.07,.014,PI/2);surface(k,TISSU,18,2,(u,v)=>{let a=-u*2*PI,r=.055+.05*v+.012*Math.sin(a*6)*v;return [r*Math.sin(a),.5+.09*v,r*.8*Math.cos(a)]},true)}
  if(o.marque)for(let i=0;i<3;i++)boule(o.marque,UNI,(i-1)*.045,.26+.04*(i===1),.183,.04,.1,.012,0,0,(i-1)*-.5)})}
 function panier(x,y,z,r=.24,h=.2,o={}){place(x,y,z,o.ry||0,1,()=>{let k=o.k||'#c08f52';rond(k,OSIER,0,0,0,[[0,.01],[r*.76,.01],[r*.9,h*.5],[r,h],[r*.95,h],[r*.84,h*.5],[r*.7,.03],[0,.03]],26);tore(nuance(k,.85),OSIER,0,h,0,r*.98,.018,PI/2,0,0,PI*2,28);if(o.anse)fil(nuance(k,.85),OSIER,[[-r*.96,h,0],[-r*.8,h+r*.75,0],[0,h+r*1.12,0],[r*.8,h+r*.75,0],[r*.96,h,0]],.016,22);o.dedans?.()})}
 // Cagette à claire-voie. L'intérieur est rempli par dedans().
 function cagette(x,y,z,w,h,d,o={}){place(x,y,z,o.ry||0,1,()=>{let k=o.k||CH,n=Math.max(2,Math.round(h/.1)),r=graine(Math.round(w*900+x*70+z*31)+9999);for(let i=0;i<n;i++)for(let s of [-1,1]){let e=h/n;pave(nuance(k,.88+.2*r()),BOIS,0,e*(i+.5),s*d/2,w,e*.8,.022);pave(nuance(k,.84+.2*r()),BOIS,s*w/2,e*(i+.5),0,.022,e*.8,d)}for(let a of [-1,1])for(let b of [-1,1])pave(nuance(k,.8),PLANCHE,a*(w/2-.03),h/2+.01,b*(d/2-.03),.045,h+.02,.045);pave(nuance(k,.7),BOIS,0,.02,0,w-.02,.03,d-.02);o.dedans?.()},o.rx||0)}
 // Des objets répartis en tas dans un rectangle : f(x, y, z, i).
 function tas(w,d,y,pas,f,bosse=.06){let i=0,nx=Math.max(1,Math.round(w/pas)),nz=Math.max(1,Math.round(d/pas)),r=graine(Math.round(w*1e3+d*77+pas*991)+5);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){let u=(a+.5)/nx-.5,v=(b+.5)/nz-.5;f(u*w+(r()-.5)*pas*.2,y+bosse*(1-4*u*u)*(1-4*v*v)+(r()-.5)*.02,v*d+(r()-.5)*pas*.2,i++)}}

 // ---------- Plantes
 function pot(x,y,z,s=1,k=TERRE,f){place(x,y,z,x*3+z,s,()=>{rond(k,PIERRE,0,0,0,[[0,0],[.13,0],[.18,.24],[.2,.245],[.205,.32],[.18,.325],[.17,.28],[0,.28]],22);disque('#4a3222',PIERRE,0,.285,0,.17,.03,18);f?.()})}
 const PLANTES={
  touffe(){for(let i=0;i<15;i++){let a=i*2.4,j=i/15;feuille(i%3?VERT:VIF,.03*Math.sin(a),.28,.03*Math.cos(a),a,.34+.16*(1-j),.12,.5+1.1*j,.62-.3*j)}},
  fougere(){for(let i=0;i<11;i++){let a=i*2.4,L=.42+.08*(i%3),q=.9+.08*i;for(let j=1;j<8;j++){let v=j/8,r=L*v,h=q*L*v-1.05*L*v*v;for(let s of [-1,1])feuille(i%2?'#5fa04c':'#4c8a44',r*Math.sin(a),.29+h,r*Math.cos(a),a+s*1.15,.12*(1-v*.62),.04,.1,.4,2)}fil('#5c8a44',FRUIT,[[0,.28,0],[L*.5*Math.sin(a),.29+q*L*.5-.26*L,L*.5*Math.cos(a)],[L*Math.sin(a),.29+q*L-1.05*L,L*Math.cos(a)]],.006,8,4)}},
  geranium(k='#d8485a'){PLANTES.buisson();for(let i=0;i<6;i++){let a=i*2.4+.5,r=.06+.03*i;barre(VERT,FRUIT,[r*.6*Math.sin(a),.4,r*.6*Math.cos(a)],[r*Math.sin(a),.62+.03*(i%3),r*Math.cos(a)],.007,.006,5);for(let j=0;j<4;j++)fleur(j%2?k:vers(k,'#ffffff',.2),r*Math.sin(a)+.035*Math.sin(j*1.6),.63+.03*(i%3)+.012*j,r*Math.cos(a)+.035*Math.cos(j*1.6),.042,'#ffe08a',.3,5)}},
  buisson(){for(let i=0;i<26;i++){let a=i*2.4,h=.3+.2*((i*7)%10)/10;feuille(i%3?VERT:'#6aa352',.07*Math.sin(a),h,.07*Math.cos(a),a,.13+.03*(i%3),.11,.25,.35,3)}},
  tomate(){barre(CH,PLANCHE,[0,.25,0],[0,.98,0],.012);for(let i=0;i<13;i++){let a=i*2.4,h=.36+i*.046;feuille(i%2?VERT:'#5f9c4a',0,h,0,a,.24-.008*i,.12,.35,.6,4)}for(let i=0;i<5;i++){let a=i*2.2+.4,h=.42+.1*i;tomate(.12*Math.sin(a),h,.12*Math.cos(a),.09)}},
  cactus(){rond('#5f9a58',PIERRE,0,.28,0,[[0,0],[.08,0],[.1,.1],[.1,.3],[.07,.4],[0,.43]],14);for(let s of [-1,1])fil('#5f9a58',PIERRE,[[s*.08,.45,0],[s*.17,.46,0],[s*.18,.6,0]],.034,8,10);fleur('#ef7fa0',0,.72,0,.07);for(let i=0;i<20;i++){let a=i*2.4;barre('#f3e7c0',UNI,[.09*Math.sin(a),.32+i*.017,.09*Math.cos(a)],[.13*Math.sin(a),.33+i*.017,.13*Math.cos(a)],.003,.001,3)}},
  langue(){for(let i=0;i<9;i++){let a=i*2.4,r=.02+.011*i;feuille(i%2?'#5a8f5c':'#7fae62',r*Math.sin(a),.28,r*Math.cos(a),a,.13+.03*(i%3),.085,4.2-.2*i,.5,5)}},
  salade(){for(let i=0;i<16;i++){let a=i*2.4,j=i/16;feuille(vers('#8fcb5e','#d2eaa0',j),0,.28,0,a,.22*(1-j*.5),.15,.5+j*1.6,.35,4)}},
  orchidee(k='#e9a7d8'){for(let i=0;i<5;i++)feuille(VERT,0,.28,0,i*1.26,.27,.1,.35,.5);for(let s of [-1,1]){fil('#6d8f4a',FRUIT,[[0,.28,0],[s*.04,.55,.02],[s*.14,.74,.05],[s*.28,.76,.08]],.008,14,5);for(let j=0;j<4;j++)fleur(k,s*(.07+.065*j),.66+.09*Math.sin(j*.9),.05+.012*j,.062,'#fff4c0',1.1,5)}},
  semis(){for(let i=0;i<9;i++){let a=i*2.4,r=.045*Math.sqrt(i);for(let s of [-1,1])feuille('#8fd06a',r*Math.sin(a),.3+.02*(i%3),r*Math.cos(a),a+s*1.4,.06,.035,.5,.4,2)}}
 }
 const plante=(n,x,y,z,s=1,k=TERRE,...a)=>pot(x,y,z,s,k,()=>PLANTES[n](...a))
 function bouquet(x,y,z,s,teintes,k='#5f8f96'){place(x,y,z,.3,s,()=>{rond(k,EMAIL,0,0,0,[[0,0],[.07,0],[.105,.07],[.1,.15],[.05,.22],[.045,.26],[.062,.285],[.052,.28],[.036,.25],[0,.24]],22);for(let i=0;i<9;i++){let a=i*2.4,r=.05+.014*i,h=.56-.018*i;barre(VERT,FRUIT,[0,.24,0],[r*Math.sin(a),h,r*Math.cos(a)],.006,.005,4);fleur(teintes[i%teintes.length],r*Math.sin(a),h,r*Math.cos(a),.062,'#f4c04a',.35);if(i%2)feuille(VIF,r*.4*Math.sin(a),.34,r*.4*Math.cos(a),a+.6,.15,.05,.7,.7,3)}})}

 // ---------- Livres, papiers, écriture
 // Livre debout, dos vers +z.
 function livre(k,x,y,z,e,h,p,rz=0){dans(en(x,y,z,0,0,rz),()=>{pave(k,TISSU,0,h/2,0,e,h,p,0,0,0,.008);pave('#efe4c8',PAILLE,0,h/2,-.006,e*.7,h+.003,p*.96,0,0,0,.002);for(let v of [.16,.82])pave(LAITON,METAL,0,h*v,p/2+.0015,e*.9,.008,.004,0,0,0,.001);pave(vers(k,'#e0b768',.45),UNI,0,h*.6,p/2+.001,e*.55,h*.1,.004,0,0,0,.001)})}
 // Livre à plat.
 function plat(k,x,y,z,w,e,p,ry=0){dans(en(x,y,z,0,ry,0),()=>{for(let v of [.006,e-.006])pave(k,TISSU,0,v,0,w,.012,p,0,0,0,.004);pave(k,TISSU,-w/2+.006,e/2,0,.012,e,p,0,0,0,.004);pave('#f1e7cd',PAILLE,.004,e/2,0,w-.022,e-.02,p-.02,0,0,0,.002)})}
 const pile=(x,y,z,l,ry=0)=>{let h=y;l.forEach(([k,w,e,p],i)=>{plat(k,x+.008*Math.sin(i*5),h,z,w,e,p,ry+.22*Math.sin(i*4.1+x));h+=e});return h}
 function ouvert(x,y,z,s=1,ry=0,image=false){place(x,y,z,ry,s,()=>{pave('#6d3a2c',TISSU,0,.008,0,.62,.016,.42,0,0,0,.006);for(let c of [-1,1]){surface('#f6eed8',UNI,8,1,(u,v)=>{let X=c*(.004+.29*u),h=.02+.045*Math.sin(Math.pow(u,.6)*PI)*(1-u*.4);return [X,h,(c>0?.5-v:v-.5)*.38]},true);for(let i=0;i<9;i++){if(image&&c>0&&i<5)continue;let l=i%4===3?.13:.2;pave('#8d8273',UNI,c*.15-(.2-l)/2,.063,-.14+i*.034,l,.0015,.006,0,0,-c*.09,.0005)}}if(image){pave('#8fb7a0',UNI,.15,.064,-.075,.17,.002,.14,0,0,-.09,.001);boule('#d8793f',UNI,.15,.066,-.07,.07,.006,.06)}barre(ROUGE,TISSU,[0,.06,.18],[.03,.012,.27],.006,.006,4)})}
 function encrier(x,y,z,s=1){place(x,y,z,0,s,()=>{rond('#263a55',EMAIL,0,0,0,[[0,0],[.05,0],[.056,.012],[.052,.05],[.026,.062],[.026,.08],[.032,.085],[.02,.085],[0,.07]],16);fil('#e9dcc0',UNI,[[0,.05,0],[.03,.18,-.01],[.09,.33,-.03]],.004,8,4);surface('#f4efe2',TISSU,3,6,(u,v)=>{let t=.35+.65*v,w=(u-.5)*.075*Math.sin(Math.min(1,v*1.1+.1)*PI*.9);return [.03+.075*t-.01+w*.9,.13+.24*t-w*.3,-.03*t]},true)})}
 const parchemin=(x,y,z,l=.4,ry=0)=>place(x,y,z,ry,1,()=>{barre('#e8d7ae',PAILLE,[-l/2,.03,0],[l/2,.03,0],.03,.03,12);tore(ROUGE,TISSU,0,.03,0,.031,.006,0,PI/2)})
 const feuilleP=(x,y,z,w=.22,d=.3,ry=0,k='#f6efdc')=>dans(en(x,y,z,0,ry,0),()=>{pave(k,UNI,0,.002,0,w,.003,d,0,0,0,.001);for(let i=0;i<6;i++)pave('#9a8f80',UNI,-(i%3===2)*w*.12,.0042,-d*.34+i*d*.13,w*(i%3===2?.5:.74),.001,.005,0,0,0,.0003)})

 // ---------- Lumières
 function lampeBureau(x,y,z,k='#2f6b5a',s=1){place(x,y,z,0,s,()=>{rond(LAITON,METAL,0,0,0,[[0,0],[.1,0],[.1,.012],[.05,.03],[.016,.045],[.014,.3],[0,.3]],22);rond(k,EMAIL,0,.27,0,[[.05,.1],[.12,.075],[.17,.01],[.165,.008],[.115,.068],[.05,.09]].reverse(),24,.0);disque(LAITON,METAL,0,.375,0,.052,.014,16);boule('#ffe2a0',LUEUR,0,.3,0,.09,.07,.09)})}
 function bougie(x,y,z,h=.14,s=1){place(x,y,z,0,s,()=>{rond(LAITON,METAL,0,0,0,[[0,0],[.09,0],[.1,.016],[.092,.018],[.082,.008],[.03,.01],[.03,.035],[0,.035]],20);tore(LAITON,METAL,.11,.02,0,.024,.006,PI/2);rond('#f7ecd2',EMAIL,0,.03,0,[[0,0],[.024,0],[.024,h],[.014,h+.004],[0,h-.004]],12);barre('#3a2a20',UNI,[0,.03+h-.005,0],[0,.045+h,0],.003,.003,4);boule('#ffc25a',LUEUR,0,.066+h,0,.024,.052,.024)})}
 function lanterne(x,y,z,s=1){place(x,y,z,.4,s,()=>{disque(FER,METAL,0,.012,0,.1,.024,8);disque(FER,METAL,0,.27,0,.09,.018,8);rond(FER,METAL,0,.28,0,[[.09,0],[.03,.06],[.03,.08],[0,.085]],8);for(let i=0;i<4;i++){let a=i*PI/2+.4;barre(FER,METAL,[.08*Math.sin(a),.02,.08*Math.cos(a)],[.08*Math.sin(a),.27,.08*Math.cos(a)],.006)}tore(FER,METAL,0,.4,0,.04,.006);rond('#f7ecd2',EMAIL,0,.024,0,[[0,0],[.026,0],[.026,.09],[0,.09]],10);boule('#ffc25a',LUEUR,0,.145,0,.03,.06,.03);verre(()=>rond('#ffeec4',UNI,0,.03,0,[[.076,0],[.076,.235]],8))})}

 // ---------- Meubles communs aux bâtiments
 // Lit : cadre à montants tournés, vrai matelas, draps bordés, couverture qui retombe et oreillers. Tête vers -z, milieu à l'origine.
 function cadreLit(w,l,o={}){
  let k=o.k||NOYER,h=o.h||.5,t=o.tete||1.15,p=o.pied||.62,c=vers(k,MIEL,.35)
  for(let s of [-1,1]){for(let [z,H] of [[-l/2,t],[l/2,p]]){rond(k,VERNI,s*w/2,0,z,[[0,0],[.05,0],[.062,.03],[.045,.07],[.06,.12],[.06,h*.75],[.05,h*.82],[.06,h*.9],[.052,H-.1],[.062,H-.07],[.045,H-.04],[.06,H+.01],[.045,H+.055],[0,H+.07]],14)}pave(k,BOIS,s*w/2,h*.55,0,.06,.2,l-.08)}
  for(let [z,H,n] of [[-l/2,t,1],[l/2,p,0]]){let b=h*.45;pave(k,BOIS,0,H-.06,z,w-.06,.1,.06,0,0,0,.02);pave(k,BOIS,0,b,z,w-.06,.12,.05);let m=Math.round(w/.2);for(let i=0;i<m;i++)pave(nuance(c,.9+.08*(i%3)),PLANCHE,(i+.5)/m*(w-.1)-(w-.1)/2,(b+H-.06)/2,z,(w-.1)/m-.012,H-.12-b,.03);if(n)for(let s of [-1,1])fil(k,VERNI,[[s*(w/2-.05),H-.02,z],[s*w*.28,H+.03,z],[0,H+.12,z]],.035,10,8)}
  for(let i=0;i<6;i++)pave(CH,BOIS,0,h*.5,-l/2+.3+i*(l-.6)/5,w-.08,.025,.1)
 }
 function matelas(w,l,y0,y1,o={}){let e=y1-y0;pave('#eee4cf',TISSU,0,y0+e/2,0,w,e,l,0,0,0,.06);for(let v of [y0+.03,y1-.03])for(let s of [-1,1]){barre('#d9c6a0',TISSU,[s*(w/2+.002),v,-l/2+.05],[s*(w/2+.002),v,l/2-.05],.011);barre('#d9c6a0',TISSU,[-w/2+.05,v,s*(l/2+.002)],[w/2-.05,v,s*(l/2+.002)],.011)}for(let i=0;i<(o.n??7);i++)for(let s of [-1,1])boule('#c9b388',TISSU,s*(w/2+.002),(y0+y1)/2,-l/2+.25+i*(l-.5)/6,.012,.035,.035)}
 // y : dessus du matelas. La literie est à part : la maison la fait bouger quand on se couche.
 function literie(w,l,y,k,o={}){
  let z0=-l/2+(o.replie??.95),z1=l/2-.03,b=vers(k,'#ffffff',.3)
  couverture(BLANC,w,y,z0-.13,z0+.2,.12,{e:.012});couverture(k,w,y+.018,z0,z1,o.chute||.34,{e:.035,gonfle:.055,carre:o.carre,teinte:o.motif})
  // Le drap rabattu sur la couverture.
  surface(BLANC,TISSU,24,7,(u,v)=>{let s=(u*2-1)*(w/2+.05),r=Math.PI*v,Y=v<.3?0:.0;return [s*(1+.004*Math.sin(v*9)),y+.085+.03*Math.sin(Math.min(1,v*1.6)*PI)+.006*Math.sin(s*9),z0-.14+.3*v]},true)
  if(o.bande)surface(o.bande,TISSU,24,2,(u,v)=>{let s=(u*2-1)*(w/2+.052);return [s,y+.118+.006*Math.sin(s*9)-.012*v,z0+.02+.05*v]})
 }
 const oreillers=(w,l,y,n=1,k=BLANC,x=0)=>{for(let i=0;i<n;i++){let L=n>1?w/2-.1:Math.min(w-.24,.95);coussin(k,x+(n>1?(i-.5)*(w/2-.02):0),y+.1,-l/2+.42,L,.2,.46,.16,0,0,nuance(k,.88))}}
 function lit(x,z,k,o={}){place(x,0,z,o.ry||0,1,()=>{let w=1.86,l=3.36,y=.74;cadreLit(w+.2,l+.1,{k:o.bois,tete:1.25,pied:.86,h:.62});matelas(w,l,.42,y);oreillers(w,l,y,o.n||1);if(!o.nu)literie(w,l,y,k,o)})}
 function chevet(x,z,k=NOYER,f){place(x,0,z,0,1,()=>{for(let a of [-1,1])for(let b of [-1,1])barre(k,PLANCHE,[a*.17,0,b*.15],[a*.19,.5,b*.17],.018,.024);pave(k,BOIS,0,.42,0,.42,.16,.38);pave(vers(k,MIEL,.4),BOIS,0,.42,.192,.32,.11,.014);boule(LAITON,METAL,0,.42,.21,.03);pave(k,BOIS,0,.52,0,.48,.035,.44);pave(k,BOIS,0,.14,0,.38,.02,.34);f?.(.538)})}
 // Comptoir : panneaux moulurés, plateau épais, repose-pieds en laiton. Dessus à 1,31.
 function comptoir(k,bois=NOYER,l=4){
  pave(nuance(bois,.8),BOIS,0,.07,-2.7,l-.06,.14,.92);pave(bois,BOIS,0,.62,-2.71,l,.98,.94)
  let n=5,w=l/n;for(let i=0;i<n;i++){let x=(i-(n-1)/2)*w;pave(nuance(k,.86),PLANCHE,x,.64,-2.235,w-.12,.76,.03);pave(k,PLANCHE,x,.64,-2.222,w-.24,.6,.035,0,0,0,.016);for(let s of [-1,1]){pave(vers(bois,MIEL,.3),PLANCHE,x+s*(w/2-.09),.64,-2.212,.035,.72,.03);pave(vers(bois,MIEL,.3),BOIS,x,.64+s*.35,-2.212,w-.14,.035,.03)}}
  for(let i=0;i<=n;i++)rond(bois,VERNI,(i-n/2)*w*(i===0||i===n?.99:1),.14,-2.2,[[0,0],[.05,0],[.05,.05],[.035,.08],[.042,.5],[.035,.9],[.05,.94],[.05,1],[0,1]],10)
  pave(vers(bois,MIEL,.45),VERNI,0,1.18,-2.7,l+.14,.06,1.14,0,0,0,.02);pave(vers(bois,MIEL,.6),VERNI,0,1.26,-2.7,l+.24,.1,1.26,0,0,0,.035)
  barre(LAITON,METAL,[-l/2+.1,.2,-2.06],[l/2-.1,.2,-2.06],.022);for(let i=0;i<4;i++)barre(LAITON,METAL,[(i-1.5)*l*.29,.2,-2.06],[(i-1.5)*l*.29,.2,-2.24],.014)
 }
 // Étagère du fond : montants, fond en planches, corniche. f(rang, x0, x1, y) garnit chaque tablette.
 function rayonnage(x,f,k=NOYER,o={}){
  let W=2.72,z=-3.94,p=.5;for(let i=0;i<9;i++)pave(nuance(k,.62+.08*(i%3)),PLANCHE,x+(i-4)*W/9,1.46,-4.19,W/9-.008,2.88,.03)
  for(let s of [-1,0,1])if(s||o.milieu)pave(k,PLANCHE,x+s*(W/2-.03),1.46,z,.07,2.9,p);pave(k,BOIS,x,.07,z+.01,W,.14,p+.02);pave(k,BOIS,x,2.93,z+.03,W+.1,.09,p+.1,0,0,0,.025);pave(vers(k,MIEL,.3),BOIS,x,2.86,z+.05,W+.02,.05,p+.04)
  for(let r=0;r<(o.rangs||4);r++){let H=2.7/(o.rangs||4),y=.14+r*H;if(r)pave(vers(k,MIEL,.25),BOIS,x,y-.02,z+.01,W-.08,.045,p,0,0,0,.012);f(r,x-W/2+.09,x+W/2-.09,y+.003,z)}
 }
 const RELIURES=['#8d3530','#2f5a63','#3f6a45','#b58332','#5d3b4a','#7a4a2e','#2f4570','#a65a35','#6b7a3c','#8a3a58','#d9c8a0','#415a50']
 // Une rangée de livres : épaisseurs et hauteurs variées, quelques-uns penchés, un vide ou un objet de temps en temps.
 function rangee(x0,x1,y,z,h,n){let r=graine(n*7919+13),x=x0;while(x<x1-.05){let q=r(),e=.035+.05*r();if(q<.06&&x<x1-.4){let t=pile(x+.16,y,z,[[RELIURES[Math.floor(r()*12)],.2,.05,.28],[RELIURES[Math.floor(r()*12)],.18,.04,.26],[RELIURES[Math.floor(r()*12)],.17,.045,.25]],PI/2);if(q<.03)boule(LAITON,METAL,x+.16,t+.04,z,.08);x+=.35;continue}if(q<.1&&x<x1-.25){livre(RELIURES[Math.floor(r()*12)],x+.09,y,z,e,h*.72,.27,.2);x+=.2;continue}if(x+e>x1)break;livre(nuance(RELIURES[Math.floor(r()*12)],.85+.3*r()),x+e/2,y,z,e,h*(.62+.3*r()),.24+.07*r());x+=e+.004}}
 // Chaise de bois à barreaux, assise paillée ou coussin. Dossier vers -z.
 function chaise(x,z,ry,o={}){place(x,0,z,ry,o.s||1,()=>{let k=o.k||NOYER,h=.46;for(let s of [-1,1]){barre(k,PLANCHE,[s*.19,0,.19],[s*.17,h,.16],.02,.026);fil(k,PLANCHE,[[s*.2,0,-.22],[s*.18,h,-.18],[s*.19,.98,-.27]],.024,10,8);barre(k,BOIS,[s*.185,.2,.18],[s*.19,.22,-.2],.012)}barre(k,BOIS,[-.18,.16,.18],[.18,.16,.18],.012);barre(k,BOIS,[-.19,.26,-.2],[.19,.26,-.2],.012);pave(k,BOIS,0,h,-.01,.44,.04,.42,0,0,0,.018);for(let y of [.64,.78,.92])pave(vers(k,MIEL,.25),BOIS,0,y,-.2-(y-.46)*.14,.38,.07,.022,-.16,0,0,.01);coussin(o.t||'#b9564a',0,h+.045,0,.4,.09,.38)})}
 function tabouret(x,z,k,h=.6,s=1){place(x,0,z,x,s,()=>{for(let i=0;i<4;i++){let a=i*PI/2+.4;barre(NOYER,PLANCHE,[.22*Math.sin(a),0,.22*Math.cos(a)],[.13*Math.sin(a),h-.06,.13*Math.cos(a)],.019,.025)}tore(NOYER,VERNI,0,h*.35,0,.19,.012,PI/2);disque(vers(NOYER,MIEL,.4),VERNI,0,h-.05,0,.21,.05);rond(k,TISSU,0,h-.03,0,[[0,0],[.19,0],[.215,.03],[.2,.07],[.1,.085],[0,.08]],22);boule(nuance(k,.7),TISSU,0,h+.05,0,.03,.015,.03)})}
 // Table ronde à pied tourné, dessus à y.
 function gueridon(x,z,r,y,nappe){place(x,0,z,0,1,()=>{for(let i=0;i<4;i++){let a=i*PI/2+.78;fil(NOYER,VERNI,[[0,.2,0],[.2*Math.sin(a),.16,.2*Math.cos(a)],[.36*Math.sin(a),.04,.36*Math.cos(a)],[.44*Math.sin(a),.02,.44*Math.cos(a)]],.032,12,8)}rond(NOYER,VERNI,0,.12,0,[[0,0],[.08,0],[.1,.05],[.06,.14],[.05,.24],[.085,.36],[.055,.5],[.05,y-.24],[.14,y-.17],[0,y-.17]],18);disque(vers(NOYER,MIEL,.55),VERNI,0,y-.03,0,r,.06,40);if(!nappe)tore(NOYER,VERNI,0,y-.035,0,r,.014,PI/2,0,0,PI*2,44)
  if(nappe)surface(nappe,TISSU,64,12,(u,v)=>{let a=-u*2*PI,q=v*(r+.3),R=q<r?q:r+.02+.05*(q-r)/.3*(1+.7*Math.sin(a*11)),Y=q<r?y+.004:y+.004-(q-r)*.95;return [R*Math.sin(a),Y,R*Math.cos(a)]},true,(p,i)=>{let a=Math.floor((p.x-x+9)*7)%2,b=Math.floor((p.z-z+9)*7)%2;return a&&b?.8:a||b?.92:1.08})})}
 // Table droite. Dessus à y.
 function table(x,z,w,d,y,k=CH,ry=0){place(x,0,z,ry,1,()=>{for(let a of [-1,1])for(let b of [-1,1])rond(nuance(k,.8),VERNI,a*(w/2-.09),0,b*(d/2-.09),[[0,0],[.035,0],[.045,.03],[.03,.07],[.05,.16],[.036,y*.5],[.05,y*.72],[.055,y-.16],[.055,y-.05],[0,y-.05]],12);for(let s of [-1,1]){pave(nuance(k,.86),BOIS,0,y-.12,s*(d/2-.09),w-.2,.12,.03);pave(nuance(k,.86),BOIS,s*(w/2-.09),y-.12,0,.03,.12,d-.2)}let n=Math.max(2,Math.round(d/.22));for(let i=0;i<n;i++)pave(nuance(k,.92+.12*((i*3)%4)/3),BOIS,0,y-.03,(i+.5)/n*d-d/2,w,.06,d/n-.004,0,0,0,.01)})}
 // Rideau plissé, retenu par une embrasse.
 function rideau(x,k,s){let z=-3.8;surface(k,TISSU,44,18,(u,v)=>{let q=v<.62?1-.52*Math.pow(v/.62,1.6):.48+.2*(v-.62)/.38,w=.62*q,X=x+s*.33-s*u*w,Y=3.02-2.12*v;return [X,Y,z+.05*Math.sin(u*31+v*1.5)*(1-.45*(v>.4&&v<.75))+.02]},true);tore(LAITON,TISSU,x+s*.17,1.72,z+.02,.16,.018,PI/2+.25,0,0);boule(LAITON,METAL,x+s*.33,1.74,z+.05,.06)}
 function tringle(x,k){barre(NOYER,VERNI,[x-1.62,3.04,-3.8],[x+1.62,3.04,-3.8],.026);for(let s of [-1,1]){boule(LAITON,METAL,x+s*1.64,3.04,-3.8,.1);rideau(x+s*1.18,k,s);for(let i=0;i<6;i++)tore(LAITON,METAL,x+s*(1.5-i*.11),3.04,-3.8,.036,.006,0,PI/2)}}
 // Cadre accroché au mur latéral (s : -1 à gauche, 1 à droite) ; la toile est posée par interieurs.js.
 function cadre(w,h,k=NOYER){for(let s of [-1,1]){pave(k,VERNI,0,s*(h/2+.03),.02,w+.14,.075,.05,0,0,0,.02);pave(k,VERNI,s*(w/2+.03),0,.02,.075,h+.14,.05,0,0,0,.02);pave(LAITON,METAL,0,s*(h/2-.006),.026,w+.01,.014,.03,0,0,0,.004);pave(LAITON,METAL,s*(w/2-.006),0,.026,.014,h+.01,.03,0,0,0,.004)}}

 // Équerre de fer sous une tablette ; le mur est en -z.
 const equerre=(x,y,z,d=.24)=>{pave(FER,METAL,x,y-d/2,z-d/2+.012,.03,d,.022,0,0,0,.004);pave(FER,METAL,x,y-.012,z,.03,.022,d,0,0,0,.004);fil(FER,METAL,[[x,y-d*.85,z-d/2+.02],[x,y-d*.5,z-.02],[x,y-.02,z+d*.38]],.01,10,6)}
 const F={equerre,surface,coussin,couverture,feuille,fleur,boule,rond,disque,tore,fil,place,verre,assiette,tasse,chope,theiere,pomme,carotte,patate,chou,potiron,tomate,oeuf,pain,baguette,croissant,brioche,tarte,gateau,fromage,poisson,bocal,bouteille,conserve,sac,panier,cagette,tas,pot,plante,bouquet,livre,plat,pile,ouvert,encrier,parchemin,feuilleP,lampeBureau,bougie,lanterne,cadreLit,matelas,literie,oreillers,lit,chevet,comptoir,rayonnage,rangee,chaise,tabouret,gueridon,table,tringle,cadre,PLANTES}
 const G={UNI,BOIS,PLANCHE,PIERRE,TISSU,EMAIL,METAL,OSIER,LUEUR,FRUIT,PAILLE,VERNI},TEINTES={CH,NOYER,SOMBRE,MIEL,CREME,LIN,LAITON,FER,ACIER,CUIVRE,BLANC,TERRE,VERT,VIF,ROUGE}

 // ---------- Assemblage
 const garde=new Map()
 function modele(cle,f){
  let q=cle&&garde.get(cle);if(q)return q
  vitres=[];repere=new T.Matrix4();f();let g=fin(),v=null;if(vitres.length){for(let h of vitres)h();v=fin()}vitres=[];q={g,v};if(cle)garde.set(cle,q);return q
 }
 function pose(p,q){
  let o=new T.Mesh(q.g,mat);o.castShadow=o.receiveShadow=true;p.add(o)
  if(q.v){let v=new T.Mesh(q.v,verreM);v.castShadow=false;v.renderOrder=2;p.add(v)}
  return o
 }
 const creer=(p,cle,f)=>pose(p,modele(cle,f))
 return {F,G,TEINTES,RELIURES,mat,modele,pose,creer}
})()
