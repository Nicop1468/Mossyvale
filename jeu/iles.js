// Les îles du grand large : roches sculptées, arches naturelles, pontons, maisons, phare, moulin, igloo, temple, épave…
// ocean78 (monde.js) et large143 (large.js) gardent les règles et les emplacements ; ici, on ne fait que les modèles.
// Chaque modèle est une seule forme peinte sommet par sommet, gardée en mémoire et posée autant de fois que voulu.
const iles160=(()=>{
 const T=THREE,PI=Math.PI,O4=ornements144,D=details143,{atelier,bruit,doux,brin}=buttes150
 const {poser,tri,quatre,pave,tourne,barre,en,une,mettre,nuance,vers,graine,mat,lisse,FER,OR,MIEL,NOYER,SOMBRE,UNI,BOIS,PLANCHE,PIERRE,dans}=D.outils
 const v=new T.Vector3(),k1=new T.Color(),k2=new T.Color(),k3=new T.Color(),cos=Math.cos,sin=Math.sin,h1=n=>{let s=sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)}
 // Billes et anneaux légers : les îles sont nombreuses, et se voient surtout de loin.
 const bille=(k,x,y,z,w,h=w,d=w,M)=>{let t=Math.max(w,h,d),m=en(x,y,z,0,0,0,[w,h,d]);poser(new T.SphereGeometry(.5,...(t<.07?[5,3]:t<.22?[7,5]:t<.6?[10,6]:[13,8])),k,UNI,M?M.clone().multiply(m):m)}
 const anneau=(k,x,y,z,r,e,rx=0,ry=0,arc=PI*2)=>poser(new T.TorusGeometry(r,e,r<.1?4:5,r<.1?9:14,arc),k,UNI,en(x,y,z,rx,ry,0))
 const forme=(cle,f)=>une('i160'+cle,f),memo={},garder=(cle,f)=>memo[cle]??=f()
 const pose=(p,cle,f,x=0,y=0,z=0,ry=0,s=1,m=mat)=>mettre(p,forme(cle,f),m,x,y,z,ry,s)

 // Les rochers de buttes.js marquent leur pierre pour roche.js ; ici, tout tient dans la matière commune des objets.
 const taillee=A=>{let g=A.fin(),r=g.attributes.roche150,q=g.attributes.genre143;for(let i=0;r&&i<r.count;i++)if(r.getX(i)>.5)q.setX(i,PIERRE);g.deleteAttribute('roche150');return g}
 // ---------- Roche : une grille de points devient une masse creusée de strates, couverte d'herbe ou de neige sur le dessus.
 function normales(Q,I){let l=Q.map(()=>new T.Vector3()),A=new T.Vector3(),B=new T.Vector3();for(let i=0;i<I.length;i+=3){let [a,b,c]=[I[i],I[i+1],I[i+2]];A.subVectors(Q[b],Q[a]).cross(B.subVectors(Q[c],Q[a]));l[a].add(A);l[b].add(A);l[c].add(A)}for(let n of l)n.normalize();return l}
 // Grille de n rangs sur m colonnes ; ferme : la dernière colonne rejoint la première.
 function grille(n,m,f,ferme=true,inv=false){let Q=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<(ferme?m:m+1);j++)Q.push(new T.Vector3(...f(i/n,j/m)));let W=ferme?m:m+1;for(let i=0;i<n;i++)for(let j=0;j<m;j++){let a=i*W+j,b=i*W+(j+1)%W,c=a+W,d=b+W;inv?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d)}return [Q,I]}
 function masse([Q,I],o){
  let l=normales(Q,I),g=o.graine||1
  if(o.bosse)Q.forEach((p,i)=>{let e=o.bosse*(bruit(p.x*.8+g,p.y*.7,p.z*.8)-.5)*2+o.bosse*.45*(bruit(p.x*2.6,p.y*2.1+g,p.z*2.6)-.5)*2;p.addScaledVector(l[i],e)})
  if(o.strates)Q.forEach((p,i)=>{let f=p.y*o.strates+.6*bruit(p.x*.6,g,p.z*.6),t=f-Math.floor(f),e=(o.creux||.12)*doux(.55,.8,t)*(1-doux(.88,1,t))+(o.creux||.12)*.6*(h1(Math.floor(f)+g)-.5),n=l[i];p.x-=n.x*e;p.z-=n.z*e})
  l=normales(Q,I);let C=o.couvert,couche=Q.map((p,i)=>C?doux(C.seuil-.1,C.seuil+.1,l[i].y+.4*(bruit(p.x*1.7,p.y*1.7,p.z*1.7+g)-.5))*doux(C.bas??.3,(C.bas??.3)+.5,p.y):0)
  if(C){Q.forEach((p,i)=>p.addScaledVector(l[i],C.epais*couche[i]));l=normales(Q,I)}
  let cols=Q.map((p,i)=>{
   if(o.couleur)return o.couleur(p,l[i],k1).toArray()
   let t=bruit(p.x*1.5,p.y*2.3,p.z*1.5),t2=bruit(p.x*5,p.y*6,p.z*5),f=p.y*(o.strates||1)+.6*bruit(p.x*.6,g,p.z*.6),n=o.roc.length,q=((Math.floor(f)%n)+n)%n
   k1.set(o.roc[q]).lerp(k2.set(o.roc[(q+1)%n]),t).multiplyScalar(.8+.24*t+.12*t2)
   if(o.pied)k1.lerp(k2.set(o.pied[0]),.8*(1-doux(o.pied[1]-.25,o.pied[1]+.25,p.y+.35*(t-.5))))
   if(C)k1.lerp(k2.set(C.tons[0]).lerp(k3.set(C.tons[1]),clamp(bruit(p.x*2.4,p.y*2,p.z*2.4)*.9+.3*l[i].y-.15,0,1)),couche[i])
   return k1.toArray()})
  return sortir(Q,I,l,cols,i=>couche[i]<.5?PIERRE:UNI)
 }
 function sortir(Q,I,l,cols,genre){let P=[],N=[],K=[],G=[];for(let i of I){P.push(Q[i].x,Q[i].y,Q[i].z);N.push(l[i].x,l[i].y,l[i].z);K.push(...cols[i]);G.push(genre(i))}let g=new T.BufferGeometry();for(let [n,d,t] of [['position',P,3],['normal',N,3],['color',K,3],['genre143',G,1]])g.setAttribute(n,new T.Float32BufferAttribute(d,t));g.computeBoundingSphere();return g}
 // Plusieurs formes peintes n'en font plus qu'une.
 function fondre(l){let g=new T.BufferGeometry();for(let [n,t] of [['position',3],['normal',3],['color',3],['genre143',1]]){let L=0;for(let q of l)L+=q.attributes[n].array.length;let d=new Float32Array(L),o=0;for(let q of l){d.set(q.attributes[n].array,o);o+=q.attributes[n].array.length}g.setAttribute(n,new T.BufferAttribute(d,t))}g.computeBoundingSphere();return g}
 const MOUSSE={seuil:.62,epais:.07,tons:['#4f8f48','#95c763']}
 const ROC={
  recif:{roc:['#8d9a9c','#78878c','#a5ada6'],strates:1.7,detail:5,couvert:{seuil:.74,epais:.05,tons:['#558f4e','#9cc767']},pied:['#35524f',.3]},
  gris:{roc:['#a3a69c','#8c938d','#b9b7a8'],strates:1.7,detail:5,couvert:{seuil:.78,epais:.05,tons:['#5f9a4e','#9cc767']}},
  sable:{roc:['#d8c7a2','#c4b08a','#e6d9b8'],strates:2,detail:5,couvert:{seuil:.8,epais:.04,tons:['#8fae5a','#c0d283']}},
  lave:{roc:['#5d454b','#4a363d','#745459'],strates:1.2,detail:5,couvert:{seuil:.8,epais:.05,tons:['#6f9350','#9db565']}},
  craie:{roc:['#efeadd','#ddd5c4','#f8f4ea','#d2c9b5'],strates:1.5,detail:5,couvert:{seuil:.72,epais:.07,tons:['#86b25c','#b9d37d']}},
  glace:{roc:['#a9dcf0','#c8ebf8','#8ecbe8'],plans:9,detail:8,couvert:{seuil:.45,epais:.08,tons:['#eaf6ff','#ffffff']},pied:['#4fb0cf',.25]},
  violet:{roc:['#7f76ad','#6b6399','#978dc2'],strates:1.4,detail:5,couvert:{seuil:.7,epais:.05,tons:['#9d8fd0','#c6b9ea']}},
  brume:{roc:['#a8b8b3','#93a7a4','#c2cdc4'],strates:1.7,detail:5,couvert:{seuil:.76,epais:.05,tons:['#6fae9c','#a9d6bd']}}
 }
 for(let s of ['sable','lave','craie','violet','brume'])ROC[s+2]={...ROC[s],pied:[{sable:'#6d7a5c',lave:'#2b2a33',craie:'#6f8a7c',violet:'#3f4470',brume:'#3f6660'}[s],.3]}
 // Un amas de rochers. l : [x, y, z, largeur, hauteur, profondeur]
 const amas=(cle,sorte,l,g=1)=>garder('amas'+cle,()=>{let A=atelier();l.forEach(([x,y,z,w,h,d],i)=>A.rocher(x,y,z,w,h,d,i*1.9+g,g*97+i*53+11,ROC[sorte]));return taillee(A)})
 const TROIS=[[[0,.25,0,2.1,1.7,1.7],[.95,.1,.4,1.1,.9,1],[-.8,.05,-.5,1,.7,1.1]],[[0,.4,0,1.6,2.3,1.5],[-.85,.1,.35,1.2,1,1.1],[.5,.05,.8,.8,.6,.8]],[[0,.12,0,2.4,1.2,1.6],[.7,.3,-.3,1.2,1.5,1.1],[-1.05,.05,.35,.9,.7,.8]]]
 const recif=(p,sorte,x,y,z,t,i)=>mettre(p,amas(sorte+i%3,sorte,TROIS[i%3],i%3+1),mat,x,y,z,i*2.1,t)
 const caillou=(p,sorte,x,z,t,i)=>mettre(p,amas('c'+sorte+i%3,sorte,TROIS[i%3].map(q=>q.map(e=>e*.5)),i%3+4),mat,x,.4,z,i*1.7,t*1.7)

 // ---------- Arche naturelle : deux piles inégales, une voûte usée par la mer, de l'herbe et des lianes sur le dessus.
 // Les piles tombent à ± 4 du centre ; on passe dessous en bateau.
 function arche(i){return garder('arche'+i,()=>{
  let g=11+i*17,r=graine(g*131),pench=.35*(r()-.5),fort=i%2?1:-1
  let axe=t=>{let w=-.28+t*(PI+.56),c=cos(w),s=sin(w);if(s<0)return [4.05*Math.sign(c)+pench*0,s*5.2,0];return [4.05*Math.sign(c)*Math.pow(Math.abs(c),.72)+pench*s*2,5.3*Math.pow(s,.74),.35*sin(w*2+g)]}
  let ep=t=>{let w=(t-.5)*2,bas=Math.pow(Math.abs(w),2.4);return .92+.62*bas+(w*fort>0?.3*bas:0)+.24*bruit(t*7,g,3)}
  let F=(u,q)=>{let c=axe(u),a=axe(Math.max(0,u-.01)),b=axe(Math.min(1,u+.01)),dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,e=ep(u),w=q*2*PI,X=cos(w)*e,Z=sin(w)*e*1.12;X*=X>0?1:1.12;return [c[0]+dy/n*X,c[1]-dx/n*X,c[2]+Z]}
  let corps=masse(grille(64,30,F),{graine:g,bosse:.42,strates:1.5,creux:.3,roc:['#c2b59c','#938a7b','#d8cdb2','#a59a86'],pied:['#3d5953',.5],couvert:{seuil:.52,epais:.16,bas:2.2,tons:['#4c8d45','#a3cf68']}})
  let A=atelier(),o={...ROC.recif,roc:['#a99d88','#948b7b','#bfb39a']}
  for(let s of [-1,1]){A.rocher(s*5.1,.1,.9,1.7,1.5,1.6,s,g+s+3,o);A.rocher(s*4.4,0,-1.5,1.6,1.1,1.4,s*2,g+s+7,o)}A.rocher(fort*6.3,.25,-.5,1.7,2.6,1.6,.4,g+13,o);A.rocher(fort*-5.9,0,-.4,1,.8,1.1,.4,g+17,o)
  // L'herbe et les buissons s'accrochent à la voûte.
  let toit=new T.Mesh(corps,new T.MeshBasicMaterial()),ray=new T.Raycaster(),bas=new T.Vector3(0,-1,0),M=(x,y,z,ry,s)=>en(x,y,z,0,ry,0,s)
  for(let k=0;k<26;k++){let x=-3.4+6.8*r(),z=(r()-.5)*1.5;ray.set(new T.Vector3(x,12,z),bas);let h=ray.intersectObject(toit)[0];if(!h||h.point.y<3.6)continue;let t=.38+.34*r();A.pose(O4.pousse,['#3f8640','#a9d069'],M(x,h.point.y+t*.36,z,k,[t,t,t]))
   if(k%4===0){let q=.75+.4*r();for(let j=0;j<5;j++){let a=j*1.3;A.pose(boule,['#3c7d3f','#7fb956'],M(x+.3*q*cos(a),h.point.y+.2*q+(j%2)*.16,z+.3*q*sin(a),j,[.62*q,.52*q,.62*q]))}}}
  for(let k=0;k<9;k++){let x=-2.6+5.2*(k+.5*r())/9,z=k%2?.95:-.95;ray.set(new T.Vector3(x,12,z*.8),bas);let h=ray.intersectObject(toit)[0];if(!h)continue;let L=.9+1.1*r(),y=h.point.y-.05,p=[];for(let j=0;j<=5;j++)p.push([x+.12*sin(j+k),y-L*j/5,z*(1.02+.12*sin(j*.7))]);A.pose(brin(p,.03,.014,10,4),'#4d7d3c',M(0,0,0,0,1));for(let j=1;j<9;j++){let q=j/9;A.pose(O4.pousse,['#4f9446','#9acb62'],en(x+.12*sin(q*5+k),y-L*q,z*1.08,PI*.9,j*2,0,[.2,.24,.2]))}}
  return fondre([corps,taillee(A)])
 })}
 const boule=new T.SphereGeometry(.5,12,8),chapeau=new T.LatheGeometry([[0,-.02],[.5,-.05],[.86,-.02],[1,.07],[.97,.2],[.8,.42],[.5,.6],[.2,.69],[0,.7]].map(q=>new T.Vector2(...q)),16)

 // ---------- Le sol : herbe nuancée, chemin de sable depuis le ponton, bord déchiqueté. Rien n'est plat ni d'une seule couleur.
 // Un grain fin est ajouté au plus près ; il suit la lumière de la mer comme le sable.
 function grain(m,fort=1){
  m.onBeforeCompile=sh=>{sh.vertexShader='varying vec2 vS160;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvS160=(modelMatrix*vec4(position,1.)).xz;')
   sh.fragmentShader=`varying vec2 vS160;
float hs160(vec2 p){p=mod(p,311.);return fract(sin(dot(p,vec2(12.9898,78.233)))*4375.5453);}
float ns160(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs160(i),hs160(i+vec2(1,0)),f.x),mix(hs160(i+vec2(0,1)),hs160(i+1.),f.x),f.y);}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float verd=clamp((vColor.g-vColor.r)*6.+.2,0.,1.);
float ride=sin(dot(vS160,vec2(2.6,5.2))+3.*ns160(vS160*.7));
float brinS=ns160(vS160*vec2(17.,6.))*.55+ns160(vS160.yx*vec2(15.,7.)+9.)*.45;
float k=mix(.985+.025*ride*ns160(vS160*.5)+.05*(ns160(vS160*9.)-.5),.86+.28*brinS,verd);
diffuseColor.rgb*=mix(1.,k,${fort.toFixed(2)});}`)}
  m.customProgramCacheKey=()=>'grain160'+fort;return m
 }
 // tons : [sombre, moyen, clair], bord : couleur du liséré, chemin : couleur du sentier ou rien.
 function sol(p,m,r,i,retrait,tons,bord,chemin){
  let n=168,R=26,P=[],K=[],I=[],sable=k3.clone().set('#f8d793')
  let cote=a=>Math.max(.5,rive82(r,a,i)-retrait+.35*sin(a*7+i)+.3*sin(a*17+i*3)+.18*sin(a*31+i))
  for(let k=0;k<=R;k++)for(let j=0;j<n;j++){
   let a=j/n*2*PI,q=k/R,d=cote(a)*Math.pow(q,.9),x=cos(a)*d,z=sin(a)*d,t=bruit(x*.42+i*7,1.3,z*.42),t2=bruit(x*1.5,i+3.1,z*1.5)
   k1.set(tons[1]).lerp(k2.set(t<.5?tons[0]:tons[2]),Math.min(1,Math.abs(t-.5)*2.7)).multiplyScalar(.93+.14*t2)
   if(k===R)k1.set(bord);else if(q>.86)k1.lerp(k2.set(bord),(q-.86)/.14*.7)
   if(chemin&&z>0){let axe=.55*sin(z*.7+i),l=Math.abs(x-axe)-.72*doux(-.6,2.8,z)-.5*(t2-.5);k1.lerp(k2.set(chemin),.85*(1-doux(-.18,.3,l))*doux(.3,2.8,z))}
   P.push(x,.452+(k===R?-.014:0),z);K.push(k1.r,k1.g,k1.b)
   if(k&&k<=R){let A=(k-1)*n+j,B=(k-1)*n+(j+1)%n;I.push(A,B,A+n,B,B+n,A+n)}}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals();p.add(new T.Mesh(g,m));return a=>cote(a)
 }
 // ---------- Fleurs des champs : tige, feuilles et corolle, une forme par couleur
 function fleur(c,k){return forme('fleur'+c+k%3,()=>{barre('#4f8f45',UNI,[0,-.05,0],[.03,.42,0],.018,.014,4);poser(O4.pousse,'#5fa34d',UNI,en(0,.1,0,0,k,0,[.26,.26,.26]));let M=en(.03,.44,0,.25,0,-.12,[.3,.26,.3]);if(k%3===1){poser(O4.tulipe,c,UNI,en(.03,.5,0,0,0,0,[.2,.27,.2]),w=>.8+.8*(w.y-.38))}else{poser(k%3?O4.dahlia:O4.marguerite,c,UNI,M,w=>.86+.6*Math.max(0,w.y-.44));bille('#ffd257',.04,.48,.01,.1,.06,.1)}})}

 // ---------- Charpente : une lame est une planche posée sur quatre points, avec son épaisseur.
 function lame(a,b,c,d,e,k,genre=BOIS){
  let A=new T.Vector3(...a),n=new T.Vector3(...b).sub(A).cross(new T.Vector3(...d).sub(A)).normalize().multiplyScalar(e),q=p=>[p[0]-n.x,p[1]-n.y,p[2]-n.z],[a2,b2,c2,d2]=[a,b,c,d].map(q),s=nuance(k,.74)
  quatre(a,b,c,d,k,genre);quatre(d2,c2,b2,a2,s,genre);quatre(a,a2,b2,b,s,genre);quatre(b,b2,c2,c,s,genre);quatre(c,c2,d2,d,s,genre);quatre(d,d2,a2,a,s,genre)
 }
 const corde=(k,a,b,creux,r=.018,n=8)=>{let f=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-creux*sin(t*PI),a[2]+(b[2]-a[2])*t];for(let i=0;i<n;i++)barre(k,UNI,f(i/n),f((i+1)/n),r,r,5)}
 function fanal(x,y,z,t=1){pave(FER,UNI,x,y,z,.2*t,.03*t,.2*t);bille('#ffe39a',x,y+.13*t,z,.13*t,.2*t,.13*t);for(let a of [-1,1])for(let b of [-1,1])barre(FER,UNI,[x+a*.08*t,y,z+b*.08*t],[x+a*.08*t,y+.26*t,z+b*.08*t],.01*t,.01*t,4);poser(new T.ConeGeometry(.17*t,.13*t,4),FER,UNI,en(x,y+.32*t,z,0,PI/4));anneau(FER,x,y+.42*t,z,.035*t,.008*t)}
 function tonneau(x,y,z,s=1,couche=0){let M=en(x,y,z,couche?PI/2:0,0,couche?.0:0,s);tourne('#a8683a',PLANCHE,18,[[0,0],[.24,0],[.31,.2],[.33,.4],[.31,.6],[.24,.8],[.22,.77],[0,.77]],M);for(let [q,r] of [[.12,.29],[.3,.328],[.5,.328],[.68,.29]])poser(new T.TorusGeometry(r,.017,6,20),FER,UNI,M.clone().multiply(en(0,q,0,PI/2)))}
 function caisse(x,y,z,ry,t,g0=3){let r=graine(g0*31+7);dans(en(x,y,z,0,ry,0,t),()=>{for(let s of [-1,1])for(let i=0;i<4;i++){pave(nuance(MIEL,.84+.26*r()),BOIS,0,.11+i*.2,s*.38,.8,.185,.05);pave(nuance(MIEL,.8+.26*r()),BOIS,s*.38,.11+i*.2,0,.05,.185,.76)}for(let i=0;i<4;i++)pave(nuance(MIEL,.9+.26*r()),BOIS,-.3+i*.2,.82,0,.185,.05,.82);for(let a of [-1,1])for(let b of [-1,1])pave(NOYER,PLANCHE,a*.37,.41,b*.41,.09,.84,.05);for(let s of [-1,1])barre(NOYER,BOIS,[-.33,.08,s*.42],[.33,.74,s*.42],.035,.035,5)})}

 // Ponton : planches usées, poteaux cerclés, cordage, échelle et fanal. Même emprise que l'ancien.
 function ponton(p){return pose(p,'ponton',()=>{
  let r=graine(271);for(let i=0;i<19;i++)pave(vers('#9a663e','#cf9a62',r()),BOIS,.05*(r()-.5),.505+.02*r(),-.9+i*.192,2.05+.14*r(),.09,.176,0,.025*(r()-.5),0,.014)
  for(let s of [-1,1]){pave(NOYER,BOIS,s*.8,.4,.84,.13,.14,3.6);for(let i=0;i<19;i+=2)bille('#77797a',s*.8,.565,-.9+i*.192,.035,.02,.035)}
  for(let z of [0,1.2,2.4])barre(NOYER,BOIS,[-1,.3,z],[1,.3,z],.06)
  for(let s of [-1,1])for(let [i,z] of [0,1.2,2.4].entries()){let h=i===2?1.18:.98;barre('#74482b',PLANCHE,[s*1.04,-1.3,z],[s*(1.04+.02*i),h,z],.12,.1,11);barre('#3c5a4c',UNI,[s*1.04,-1.3,z],[s*1.04,.06,z],.127,.123,11);tourne('#e2c79a',UNI,11,[[.105,0],[.11,.03],[.06,.07],[0,.075]],en(s*(1.04+.02*i),h,z));for(let k=0;k<3;k++)anneau('#ead09c',s*1.045,.74+k*.045,z,.112,.024,PI/2)}
  for(let s of [-1,1])for(let z of [0,1.2])corde('#e0c18a',[s*1.05,.86,z],[s*1.06,.86,z+1.2],.17,.024)
  for(let s of [-1,1])barre(NOYER,PLANCHE,[.4+s*.2,-.7,2.72],[.4+s*.2,.72,2.68],.035,.035,6);for(let i=0;i<4;i++)barre(MIEL,BOIS,[.2,-.35+i*.26,2.71],[.6,-.35+i*.26,2.71],.028,.028,6)
  // Fanal sur sa potence, cordage lové, bouée.
  barre(NOYER,PLANCHE,[-1.06,.9,2.4],[-1.06,2.05,2.4],.055,.045);barre(NOYER,BOIS,[-1.08,1.98,2.4],[-.6,1.98,2.4],.035,.03);barre(NOYER,BOIS,[-1.05,1.66,2.4],[-.78,1.96,2.4],.024,.024,6);fanal(-.66,1.52,2.4,1.05)
  for(let i=0;i<4;i++)anneau(i%2?'#e2c48c':'#d3b177',.62,.59+i*.045,.35,.24-.025*i,.036,PI/2)
  let B=en(1.18,.62,1.2,0,PI/2);poser(new T.TorusGeometry(.2,.065,9,24),'#fff4e2',UNI,B);for(let i=0;i<4;i++)poser(new T.TorusGeometry(.2,.07,9,6,.5),'#d94f3c',UNI,B.clone().multiply(en(0,0,0,0,0,i*PI/2+.5)))
 })}

 // Panneau de l'île : planche gravée d'un emblème, pied calé par des pierres.
 const EMBLEMES=[
  ()=>{for(let i=0;i<6;i++)bille('#ff8fa3',.13*cos(i*1.047),.13*sin(i*1.047),0,.15,.15,.04);bille('#ffd24f',0,0,.02,.13,.13,.05)},
  ()=>{for(let i=0;i<6;i++){let a=i*PI/3,c=cos(a),s=sin(a);barre('#6fc3ea',UNI,[0,0,0],[.2*c,.2*s,0],.018,.014,5);for(let e of [-.5,.5])barre('#6fc3ea',UNI,[.13*c,.13*s,0],[.13*c+.08*cos(a+e*1.6),.13*s+.08*sin(a+e*1.6),0],.012,.01,4)}},
  ()=>{tri([-.27,-.16,0],[.27,-.16,0],[0,.14,.02],'#6a4a50');tri([-.1,.02,.025],[.1,.02,.025],[0,.15,.03],'#ff7a35');bille('#ff9a45',-.02,.2,0,.09,.1,.03);bille('#d9c9c4',.07,.24,0,.1,.08,.03)},
  ()=>{bille('#5f9e54',0,.02,0,.34,.25,.07);bille('#8cc96a',.22,.04,0,.12,.1,.05);for(let [a,b] of [[-.13,-.11],[.13,-.11]])bille('#8cc96a',a,b,0,.13,.08,.04);for(let i=0;i<3;i++)bille('#3f7a48',-.09+i*.09,.04,.03,.07,.09,.03)},
  ()=>{pave('#efe3c6',UNI,0,-.16,0,.36,.05,.05);pave('#efe3c6',UNI,0,.17,0,.36,.05,.05);for(let x of [-.12,0,.12])pave('#e0d0aa',UNI,x,0,0,.06,.28,.04)},
  ()=>{poser(new T.SphereGeometry(.2,14,6,0,PI*2,0,PI/2),'#e4573f',UNI,en(0,.0,0,0,0,0,[1,1,.25]));pave('#fff0dc',UNI,0,-.09,0,.11,.18,.04);for(let [a,b] of [[-.09,.07],[.03,.13],[.1,.05]])bille('#fff6ea',a,b,.045,.05,.05,.02)},
  ()=>{bille('#fff6e4',0,.05,0,.26,.24,.05);pave('#fff6e4',UNI,0,-.08,0,.14,.09,.045);for(let s of [-1,1]){bille('#3b3440',s*.06,.05,.02,.07,.08,.03);barre('#fff6e4',UNI,[-.2*s,-.2,0],[.2*s,-.02,-.01],.018,.018,5)}},
  ()=>{pave('#8a5a3a',UNI,0,-.11,0,.08,.2,.04);for(let [a,b,t] of [[-.1,.04,.2],[.1,.04,.2],[0,.13,.24]])bille('#5aab63',a,b,0,t,t*.85,.05)},
  ()=>{for(let [x,h,k] of [[-.11,.24,'#c29bff'],[0,.38,'#8deaff'],[.11,.22,'#ff9fdc']])poser(new T.OctahedronGeometry(.5),k,UNI,en(x,-.18+h/2,0,0,0,0,[.13,h,.05]))},
  ()=>{tri([-.09,-.19,0],[.09,-.19,0],[0,.13,0],'#d9573f');for(let i=0;i<4;i++){let a=i*PI/2+.5;barre('#7d4a2c',UNI,[0,.07,.03],[.2*cos(a),.07+.2*sin(a),.03],.025,.03,4)}},
  ()=>{for(let s of [-1,1])for(let i=0;i<5;i++){let f=t=>[s*.25*t,.1*sin(t*2.6),0];barre('#4a6c86',UNI,f(i/5),f((i+1)/5),.03,.026,5)}},
  ()=>{for(let i=0;i<7;i++){let q=i/7;bille(i%2?'#ffd2b8':'#ffb9a0',-.17+q*.3,.09-.12*q,0,.08+q*.18,.08+q*.18,.05)}}
 ]
 function panneau(p,n,x,z){return pose(p,'panneau'+n,()=>{
  let r=graine(17+n);barre(NOYER,PLANCHE,[0,-.1,0],[.02,1.42,0],.075,.06,9);bille(MIEL,.02,1.44,0,.15,.1,.15)
  for(let i=0;i<3;i++)pave(vers('#b97f48','#dba868',r()),BOIS,.02*(r()-.5),.86+i*.17,.075,1.06-.08*(i===1?0:1)+.05*r(),.16,.06,0,0,.015*(r()-.5));for(let s of [-1,1])pave(NOYER,PLANCHE,s*.4,1.03,.03,.07,.5,.04)
  for(let s of [-1,1])for(let y of [.86,1.2])bille('#8d8f8c',s*.4,y,.112,.04,.04,.02)
  dans(en(0,1.03,.125),EMBLEMES[n]);for(let i=0;i<5;i++)bille(i%2?'#9b9d92':'#b4b2a3',.15*cos(i*1.3),.02,.15*sin(i*1.3),.17,.14,.16)
  corde('#dcbf88',[.06,.72,0],[-.05,.66,.05],.03,.02,3)
 },x,.45,z)}

 // Cabane de planches à pignon, face à +z. o : {w,d,h,g,mur:[a,b],toit,chaume,porte,volet,graine,pilotis,enseigne}
 function cabane(o){
  let {w,d,h,g,mur}=o,r=graine(o.graine||5),W=w/2,P=d/2,y0=o.pilotis||.1,pente=g/W,dep=o.dep??.2,ph=Math.min(1.24,h-.06),pw=Math.min(.6,w*.46)
  pave(SOMBRE,BOIS,0,y0+h/2,0,w-.1,h,d-.1)
  if(o.pilotis)for(let a of [-1,1])for(let b of [-1,1])barre('#6f4629',PLANCHE,[a*(W-.08),-.6,b*(P-.08)],[a*(W-.08),y0,b*(P-.08)],.075,.07,9)
  else for(let i=0;i<Math.round((w+d)*5);i++){let t=i/Math.round((w+d)*5)*(2*w+2*d),[x,z]=t<w?[t-W,P]:t<w+d?[W,P-(t-w)]:t<2*w+d?[W-(t-w-d),-P]:[-W,-P+(t-2*w-d)];bille(vers('#a39c8e','#c8bfa9',r()),x,.03,z,.26,.24,.24)}
  pave(MIEL,BOIS,0,y0-.02,0,w+.1,.09,d+.1)
  let n=Math.max(6,Math.round(w/.155));for(let s of [-1,1])for(let i=0;i<n;i++){let u=-W+(i+.5)*w/n,haut=h+g*(1-Math.abs(u)/W)-.03,bas=s>0&&Math.abs(u)<pw/2?ph:0;if(haut-bas>.05)pave(nuance(mur[i%mur.length],.9+.16*r()),PLANCHE,u,y0+(haut+bas)/2,s*P,w/n-.012,haut-bas,.065,0,0,0,.012)}
  n=Math.max(5,Math.round(d/.155));for(let s of [-1,1])for(let i=0;i<n;i++)pave(nuance(mur[i%mur.length],.86+.16*r()),PLANCHE,s*W,y0+h/2,-P+(i+.5)*d/n,.065,h,d/n-.012,0,0,0,.012)
  for(let a of [-1,1])for(let b of [-1,1])pave(o.cadre||NOYER,PLANCHE,a*W,y0+h/2,b*P,.12,h+.04,.12)
  // Porte, encadrement, marche.
  let c=o.porte||'#2f8f97';for(let i=0;i<4;i++)pave(nuance(c,.86+.2*r()),PLANCHE,-pw/2+(i+.5)*pw/4,y0+ph/2,P-.0,pw/4-.008,ph-.02,.07,0,0,0,.012);for(let y of [.24,.78])pave(nuance(c,.7),BOIS,0,y0+ph*y,P+.045,pw*.9,.08,.02)
  for(let s of [-1,1])pave(o.cadre||NOYER,PLANCHE,s*(pw/2+.05),y0+ph/2,P+.04,.09,ph+.04,.1);pave(o.cadre||NOYER,BOIS,0,y0+ph+.05,P+.05,pw+.3,.11,.14);bille(OR,pw*.32,y0+ph*.48,P+.065,.065);pave('#c9b796',PIERRE,0,.05,P+.24,pw+.3,.1,.36,0,0,0,.03)
  // Hublot du pignon.
  if(h+g-ph>.62){let y=y0+Math.max(ph+.36,h+g*.32);poser(new T.CylinderGeometry(.12,.12,.03,18),'#ffe29b',UNI,en(0,y,P+.035,PI/2));poser(new T.TorusGeometry(.13,.03,7,20),o.cadre||NOYER,UNI,en(0,y,P+.05));barre(o.cadre||NOYER,UNI,[-.12,y,P+.055],[.12,y,P+.055],.011,.011,4);barre(o.cadre||NOYER,UNI,[0,y-.12,P+.055],[0,y+.12,P+.055],.011,.011,4)}
  // Fenêtres des côtés, volets et jardinière.
  if(d>1.1)for(let s of [-1,1])dans(en(s*(W+.03),y0+h*.56,0,0,s*PI/2),()=>{pave('#ffe29b',UNI,0,0,0,.42,.46,.03);for(let e of [-1,1]){pave(o.cadre||NOYER,PLANCHE,e*.24,0,.02,.07,.56,.07);pave(o.cadre||NOYER,BOIS,0,e*.26,.02,.55,.07,.08);pave(o.volet||c,PLANCHE,e*.36,0,.025,.17,.5,.04);pave(nuance(o.volet||c,.75),BOIS,e*.36,.12,.05,.15,.05,.02)}pave('#f2e2bf',UNI,0,0,.025,.03,.46,.03);pave('#f2e2bf',UNI,0,0,.025,.42,.03,.03);pave(MIEL,BOIS,0,-.36,.11,.52,.13,.16);for(let i=0;i<7;i++){bille(i%2?'#4f9a48':'#6fb552',-.21+i*.07,-.27,.11+.03*(i%2),.12,.12,.12);if(i%2)bille(['#ff8f7a','#ffd257','#fff1e0'][i%3],-.21+i*.07,-.2,.15,.08,.07,.08)}})
  // Toit : bardeaux ou chaume, planches de rive, faîtage.
  let Wt=W+dep,D=P+dep,L=Math.hypot(Wt,Wt*pente),a=Math.atan(pente),yr=y0+h+g+.09,rangs=o.chaume?5:Math.max(5,Math.round(L/.2)),nd=Math.round(2*D/(o.chaume?.13:.19))
  for(let s of [-1,1]){lame([0,yr-.05,s*D],[s*Wt,yr-.05-Wt*pente,s*D],[s*Wt,yr-.05-Wt*pente,-s*D],[0,yr-.05,-s*D],-.03,SOMBRE,BOIS);lame([0,yr-.07,-s*D],[s*Wt,yr-.07-Wt*pente,-s*D],[s*Wt,yr-.07-Wt*pente,s*D],[0,yr-.07,s*D],-.02,'#a87850',BOIS)
   for(let i=0;i<rangs;i++)for(let j=0;j<nd;j++){let t=(i+.5)/rangs,x=Wt*(1-t),e=o.chaume?.13:.05,l=L/rangs*(o.chaume?1.7:1.35),k=nuance(o.toit,.8+.32*r()),dec=i%2?.5:0,z=-D+(j+dec+.5)*2*D/nd;if(z>D)continue;pave(k,o.chaume?BOIS:PLANCHE,s*x+s*(o.chaume?.05*r():0),yr-x*pente+(o.chaume?.05:.012),z+(o.chaume?.03*(r()-.5):0),l,e,2*D/nd-.008,(o.chaume?.12*(r()-.5):0),(o.chaume?.1*(r()-.5):0),-s*a+s*(o.chaume?.07:.05),.014)}
   for(let e of [-1,1])lame([0,yr+.05,e*(D+.03)],[s*(Wt+.03),yr+.05-(Wt+.03)*pente,e*(D+.03)],[s*(Wt+.03),yr-.1-(Wt+.03)*pente,e*(D+.03)],[0,yr-.1,e*(D+.03)],s*e>0?-.05:.05,o.rive||'#f6e6c4',BOIS)}
  if(o.chaume){for(let j=0;j<Math.round(2*D/.16);j++){let z=-D+.08+j*.16;for(let s of [-1,1])pave(nuance(o.toit,.72+.2*r()),BOIS,s*.13,yr+.05,z,.36,.1,.15,0,.1*(r()-.5),-s*a*.8)}barre('#8a6236',UNI,[0,yr+.13,-D-.1],[0,yr+.13,D+.1],.035,.035,6)}
  else{for(let j=0;j<Math.round(2*D/.24);j++)barre(nuance(o.toit,.78+.14*r()),PIERRE,[0,yr+.035,-D+j*.24],[0,yr+.045,-D+j*.24+.27],.075,.085,9);for(let e of [-1,1]){bille(o.rive||'#f6e6c4',0,yr+.12,e*(D+.03),.12,.2,.1)}}
  if(o.lampe!==false)fanal(pw/2+.24,y0+ph*.72,P+.12,.62)
 }
 const HUTTES=[
  {w:1.12,d:1.5,h:1.28,g:.66,mur:['#fff1d6','#46a3a0'],toit:'#2f8f97',porte:'#2f8f97',rive:'#fff1d6',graine:31},
  {w:1.12,d:1.5,h:1.28,g:.66,mur:['#fff1d6','#f08a66'],toit:'#d9694a',porte:'#d9694a',rive:'#fff1d6',graine:47},
  {w:1.12,d:1.5,h:1.28,g:.66,mur:['#fff1d6','#f0c05a'],toit:'#cf9636',porte:'#8a5a35',rive:'#fff1d6',graine:59}
 ]
 // Trois cabines rayées ; chacune montre le métier de son propriétaire.
 const cabine=(p,j,x,z)=>pose(p,'cabine'+j,()=>{cabane(HUTTES[j]);dans(en(0,1.62,.98),()=>{if(j===0){bille('#8fd0d8',0,0,0,.3,.15,.05);tri([-.13,0,0],[-.24,.09,0],[-.24,-.09,0],'#6fb4c4')}else if(j===1){tri([.02,-.13,0],[.2,-.1,0],[.02,.18,0],'#ffffff');tri([-.02,-.1,0],[-.02,.13,0],[-.15,-.1,0],'#ffd9c4');pave(NOYER,UNI,.01,-.15,0,.32,.05,.04)}else{anneau('#3f5a68',0,.13,0,.05,.015);pave('#3f5a68',UNI,0,-.02,0,.03,.24,.03);poser(new T.TorusGeometry(.12,.02,6,14,PI),'#3f5a68',UNI,en(0,-.04,0,0,0,PI))}})
  if(j===0)for(let i=0;i<4;i++)bille('#9fc4cf',.72,.95-.03*i,-.3+i*.2,.06,.3,.12);if(j===1)for(let i=0;i<2;i++){barre('#fbeed2',UNI,[.7,.12,.1+i*.24],[.72,1.15,.02+i*.24],.075,.07,9);anneau('#d9694a',.71,.7,.06+i*.24,.077,.012,PI/2)}if(j===2){for(let i=0;i<3;i++)anneau('#d9b67a',.75,.05+i*.06,.2,.2-.02*i,.035,PI/2);barre(MIEL,BOIS,[.72,.05,-.35],[.66,1.5,-.4],.03,.03,6);bille('#e8704c',.75,.22,.2,.17)}},x,.45,z)

 // ---------- Phare : bandes peintes sur maçonnerie, soubassement, galerie, lanterne vitrée et dôme
 function phare(p,x,z){return pose(p,'phare',()=>{
  let r=graine(601),H=4.24,R=y=>1.3-.105*y+.012*y*y,B='#fff7ea',C='#e8634a'
  for(let i=0;i<5;i++){let a=i*H/5,b=(i+1)*H/5,q=[];for(let k=0;k<=4;k++){let y=a+(b-a)*k/4;q.push([R(y),y])}tourne(i%2?C:B,PIERRE,44,q)}
  for(let i=1;i<5;i++)tourne(i%2?'#f6e3c2':'#f6e3c2',PIERRE,44,[[R(i*H/5),i*H/5-.035],[R(i*H/5)+.03,i*H/5-.02],[R(i*H/5)+.03,i*H/5+.02],[R(i*H/5),i*H/5+.035]])
  for(let i=0;i<46;i++){let a=i*2.4,y=.75+3.3*r(),b=Math.floor(y/(H/5))%2,q=R(y);if(cos(a)>.86&&y<1.8)continue;pave(nuance(b?C:B,.86+.12*r()),PIERRE,(q-.025)*sin(a),y,(q-.025)*cos(a),.3,.13,.1,0,a,0,.025)}
  for(let g=0;g<3;g++){let n=17;for(let i=0;i<n;i++){let a=(i+g*.5)/n*2*PI,q=R(g*.2)+.05-.02*g;if(cos(a)>.93)continue;pave(vers('#a39786','#cdbda0',r()),PIERRE,q*sin(a),.1+g*.205,q*cos(a),.46,.195,.18,0,a,0,.035)}}
  // Porte sous son auvent, trois marches.
  for(let i=0;i<4;i++)pave(nuance('#237f83',.86+.2*r()),PLANCHE,-.27+i*.18,.78,1.29,.172,1.36+(i%3?.12:0),.1);for(let y of [.42,1.12]){pave(FER,UNI,-.06,y,1.35,.52,.05,.02)}bille(OR,.25,.78,1.37,.09)
  for(let s of [-1,1])pave('#d6c5a4',PIERRE,s*.44,.72,1.28,.16,1.4,.24,0,0,0,.03);for(let i=0;i<7;i++){let a=(i+.5)/7*PI;pave(i===3?'#e8634a':'#d6c5a4',PIERRE,.44*cos(a),1.42+.3*sin(a),1.27,.2,.17,.26,0,0,a-PI/2,.03)}
  for(let i=0;i<3;i++)pave(vers('#b9ab93','#d4c6aa',r()),PIERRE,0,.05+.06*(2-i),1.42+i*.2,1.16+i*.16,.1+.12*(2-i),.24,0,0,0,.03);fanal(.66,1.1,1.34,.7)
  // Hublots en spirale.
  for(let [a,y] of [[-.35,2.05],[.35,2.85],[-.2,3.6],[2.1,2.2],[3.4,3],[4.6,2.3]]){let q=R(y),M=en(q*sin(a),y,q*cos(a),0,a);poser(new T.CylinderGeometry(.17,.17,.05,20),'#7fcfd6',UNI,M.clone().multiply(en(0,0,.02,PI/2)));poser(new T.TorusGeometry(.19,.045,8,22),OR,UNI,M.clone().multiply(en(0,0,.045)));for(let e of [0,PI/2])poser(new T.CylinderGeometry(.013,.013,.34,5),OR,UNI,M.clone().multiply(en(0,0,.055,0,0,e)));poser(new T.SphereGeometry(.03,6,5),'#ffffff',UNI,M.clone().multiply(en(-.06,.06,.05)))}
  // Encorbellement, galerie et garde-corps.
  for(let i=0;i<16;i++){let a=i/16*2*PI;pave('#d6c5a4',PIERRE,1.04*sin(a),4.17,1.04*cos(a),.13,.26,.34,.25,a,0,.03)}tourne('#46606c',PIERRE,40,[[.8,4.27],[1.3,4.27],[1.34,4.32],[1.34,4.38],[1.28,4.42],[.7,4.42]])
  for(let i=0;i<16;i++){let a=i/16*2*PI,b=(i+1)/16*2*PI,q=1.25;barre('#34505c',UNI,[q*sin(a),4.4,q*cos(a)],[q*sin(a),4.86,q*cos(a)],.02,.02,5);bille(OR,q*sin(a),4.88,q*cos(a),.055);for(let h of [4.6,4.83])barre('#34505c',UNI,[q*sin(a),h,q*cos(a)],[q*sin(b),h,q*cos(b)],.015,.015,5)}
  // Lanterne.
  tourne('#e8634a',PIERRE,24,[[.76,4.42],[.76,4.6],[.72,4.62],[.6,4.62]]);poser(new T.CylinderGeometry(.66,.66,.94,24,1,true),'#ffe594',UNI,en(0,5.08,0));poser(new T.SphereGeometry(.34,16,12),'#fffbe6',UNI,en(0,5.1,0))
  for(let i=0;i<10;i++){let a=i/10*2*PI,b=(i+1)/10*2*PI,q=.69;barre('#34505c',UNI,[q*sin(a),4.6,q*cos(a)],[q*sin(a),5.56,q*cos(a)],.026,.026,6);for(let y of [4.92,5.24])barre('#34505c',UNI,[q*sin(a),y,q*cos(a)],[q*sin(b),y,q*cos(b)],.013,.013,4)}
  // Dôme nervuré, épi et girouette.
  let dome=[[0,5.5],[1.02,5.5],[1.05,5.55],[.98,5.62],[.86,5.82],[.64,6.08],[.36,6.28],[.16,6.38],[.1,6.5],[0,6.5]];tourne(C,PIERRE,36,dome);for(let i=0;i<12;i++){let a=i/12*2*PI;for(let k=3;k<7;k++){let [r0,y0]=dome[k],[r1,y1]=dome[k+1];barre('#c44a35',UNI,[r0*sin(a),y0,r0*cos(a)],[r1*sin(a),y1,r1*cos(a)],.026,.022,5)}}
  bille(OR,0,6.56,0,.2);barre(OR,UNI,[0,6.6,0],[0,7.02,0],.022,.014,6);barre(OR,UNI,[-.26,6.86,0],[.26,6.86,0],.014,.014,5);tri([.24,6.95,0],[.24,6.77,0],[.4,6.86,0],OR);tri([.24,6.77,0],[.24,6.95,0],[.4,6.86,0],OR)
 },x,.45,z)}

 // ---------- Étal de la criée : store festonné, poissons sur la glace, balance et ardoise
 function etal(p,x,z){return pose(p,'etal',()=>{
  let r=graine(83);for(let i=0;i<15;i++)pave(vers('#8a5432','#b87a48',r()),PLANCHE,-1.26+i*.18,.4,.46,.172,.8,.06);for(let i=0;i<15;i++)pave(vers('#8a5432','#a86c40',r()),PLANCHE,-1.26+i*.18,.4,-.46,.172,.8,.06);for(let s of [-1,1])pave('#7d4a2c',PLANCHE,s*1.33,.4,0,.07,.8,.9)
  pave('#d9a266',BOIS,0,.84,0,2.84,.09,1.12);pave('#e9f8fb',PIERRE,-.1,.92,.06,2.36,.12,.82,.05,0,0,.03);for(let s of [-1,1])pave(NOYER,BOIS,0,.93,s*.5,2.8,.12,.06)
  for(let i=0;i<40;i++)bille(i%2?'#ffffff':'#cfeef6',-1.2+2.3*r(),.99,-.3+.72*r(),.1,.06,.09)
  let poisson=(X,Z,k,k2,t)=>dans(en(X,1.02,Z,0,.25*(r()-.5),0,t),()=>{poser(new T.SphereGeometry(.5,12,8),k,UNI,en(0,0,0,0,0,0,[.17,.11,.46]),w=>.8+2.4*Math.max(0,w.y-1));bille(k2,0,-.02,.06,.15,.09,.3);for(let e of [1,-1]){let q=[[0,0,-.2],[-.1,.02,-.36],[.1,.02,-.36]];e>0?tri(q[0],q[2],q[1],k):tri(...q,k)}bille('#1f2a33',.06,.03,.15,.03);bille('#1f2a33',-.06,.03,.15,.03)})
  for(let i=0;i<10;i++)poisson(-1.08+i*.2,.02+.1*(i%2),i<4?'#7fa8bd':i<7?'#f0876a':'#8fc6b4',i<4?'#e6f1f3':i<7?'#ffd9c6':'#e3f5e6',i%3?1:1.15)
  for(let s of [-1,1]){barre(NOYER,PLANCHE,[s*1.32,0,-.5],[s*1.32,2.28,-.55],.055);barre(NOYER,PLANCHE,[s*1.32,0,.5],[s*1.32,1.95,.72],.055)}
  for(let i=0;i<11;i++){let u=-1.5+i*.3,k=i%2?'#fff4dc':'#e8634a',f=t=>[2.32-.12*t-.32*t*t,-.72+1.62*t];for(let j=0;j<5;j++){let [a,b]=f(j/5),[c,d]=f((j+1)/5);lame([u-.148,c,d],[u+.148,c,d],[u+.148,a,b],[u-.148,a,b],.03,k,UNI)}let [Y,Z]=f(1);poser(new T.CylinderGeometry(.148,.148,.03,14,1,false,PI/2,PI),nuance(k,.96),UNI,en(u,Y-.0,Z+.01,PI/2,0,0))}
  // Balance, citrons, ardoise, bouée suspendue.
  barre(OR,UNI,[1.12,.9,-.1],[1.12,1.36,-.1],.022);bille(OR,1.12,1.4,-.1,.08);barre(OR,UNI,[.9,1.32,-.1],[1.34,1.32,-.1],.014);for(let s of [-1,1]){for(let e of [-1,1])barre(OR,UNI,[1.12+s*.21,1.32,-.1],[1.12+s*.21+e*.07,1.12,-.1],.005,.005,3);tourne('#f0c766',UNI,14,[[0,0],[.09,.03],[.1,.05],[0,.03]],en(1.12+s*.21,1.1,-.1))}
  for(let i=0;i<5;i++)bille('#ffd84f',-.95+(i%3)*.12,1.05+(i>2?.08:0),-.28+(i%2)*.05,.12,.1,.1)
  dans(en(-.55,.42,.52,-.06),()=>{pave(NOYER,PLANCHE,0,0,0,.62,.46,.03);pave('#34454a',UNI,0,0,.02,.54,.38,.015);bille('#e8f3ee',-.08,.02,.03,.24,.1,.01);tri([-.19,.02,.036],[-.27,.08,.036],[-.27,-.04,.036],'#e8f3ee');for(let i=0;i<3;i++)pave('#e8f3ee',UNI,.15,.08-i*.07,.03,.13,.018,.008)})
  let B=en(1.32,1.45,.7,0,0);poser(new T.TorusGeometry(.17,.055,9,22),'#fff4e2',UNI,B);for(let i=0;i<4;i++)poser(new T.TorusGeometry(.17,.06,9,6,.5),'#2f8f97',UNI,B.clone().multiply(en(0,0,0,0,0,i*PI/2+.5)))
  caisse(1.95,0,.1,.3,.62,4);
 },x,.44,z)}
 // Pot de géraniums
 const pot=(p,x,z,i)=>pose(p,'pot'+i%3,()=>{let r=graine(41+i%3*9);tourne('#c56f45',PIERRE,22,[[0,0],[.22,0],[.25,.04],[.31,.34],[.36,.36],[.37,.46],[.31,.47],[.29,.42],[0,.42]]);anneau('#e39a68',0,.22,0,.29,.014,PI/2);for(let j=0;j<16;j++){let a=j*2.4,q=.26*Math.sqrt(j/16);poser(O4.pousse,vers('#3f8a45','#8cc455',r()),UNI,en(q*cos(a),.56+.1*r(),q*sin(a),.5*sin(a),a,-.5*cos(a),[.34,.3,.34]))}
   for(let j=0;j<11;j++){let a=j*2.4+.4,q=.05+.29*Math.sqrt(j/11),k=[['#ff7f66','#ffb199'],['#ffd257','#fff0c4'],['#f59ac0','#ffe0ec']][i%3][j%2];poser(O4.dahlia,k,UNI,en(q*cos(a),.76+.1*r()-.3*q,q*sin(a),.6*sin(a),a,-.6*cos(a),[.2,.19,.2]))}},x,.44,z,i*1.3,1.05)

 // ---------- Mille Fleurs : ruches de paille sous abri, tonnelle fleurie
 const ruche=(p,x,z,i)=>pose(p,'ruche'+i,()=>{
  let r=graine(91+i*7);for(let a of [-1,1])for(let b of [-1,1])barre(NOYER,PLANCHE,[a*.36,-.05,b*.3],[a*.32,.34,b*.26],.045,.04,7);for(let j=0;j<5;j++)pave(nuance(MIEL,.86+.2*r()),BOIS,0,.37,-.32+j*.16,.94,.05,.15)
  let R=y=>.4*Math.pow(Math.max(0,1-Math.pow(y/.78,2.3)),.5);for(let j=0;j<11;j++){let y=j*.068;poser(new T.TorusGeometry(Math.max(.03,R(y+.03)),.047,5,20),vers('#d39a3e','#f3cb70',r()),BOIS,en(0,.44+y,0,PI/2));for(let k=0;k<7;k++){let a=k*.9+j*.35,q=R(y+.03)+.03;pave('#b57c2e',UNI,q*cos(a),.44+y,q*sin(a),.03,.07,.022,0,-a)}}
  bille('#f3cb70',0,1.2,0,.13,.12,.13);poser(new T.SphereGeometry(.1,12,8),'#4a2e1c',UNI,en(0,.54,.385,0,0,0,[1,.85,.4]));pave(MIEL,BOIS,0,.41,.5,.26,.03,.16)
  for(let k=0;k<4;k++)bille(k%2?'#3b2a1e':'#ffc83d',-.1+k*.07,.52+.08*(k%2),.46+.04*k,.045,.04,.05)
 },x,.45,z,i*.5-.2)
 const tonnelle=(p,z)=>pose(p,'tonnelle',()=>{
  let r=graine(377),f=(t,e)=>[1.45*cos(PI*(1-t))*1,1.55+.85*sin(PI*t),e];for(let e of [-.36,.36]){for(let s of [-1,1])barre('#f3e6cc',PLANCHE,[s*1.45,-.1,e],[s*1.45,1.56,e],.05,.045,8);for(let i=0;i<12;i++)barre('#f3e6cc',PLANCHE,f(i/12,e),f((i+1)/12,e),.045,.045,7)}
  for(let i=1;i<12;i++){let a=f(i/12,-.42),b=f(i/12,.42);barre('#e6d3b0',BOIS,a,b,.028,.028,6)}for(let s of [-1,1])for(let i=0;i<6;i++)barre('#e6d3b0',BOIS,[s*1.45,.2+i*.24,-.36],[s*1.45,.2+i*.24,.36],.022,.022,5)
  for(let i=0;i<96;i++){let t=r(),e=(r()-.5)*.9,p_=t<.36?[-1.45,t/.36*1.6,e]:t>.64?[1.45,(1-t)/.36*1.6,e]:f((t-.36)/.28,e),k=.21+.1*r();poser(O4.pousse,vers('#3f8a45','#94c95e',r()),UNI,en(p_[0]+.12*(r()-.5),p_[1]+.06,p_[2],r()*6,r()*6,0,[k,k*.9,k]));if(i%3===0)poser(O4.dahlia,['#ff8fa8','#fff1ec','#ffc0cf'][i%9/3|0],UNI,en(p_[0]*1.04,p_[1]+.12,p_[2]*1.15,.8*(r()-.5),r()*6,.8*(r()-.5),[.2,.2,.2]))}
 },0,.45,z)

 // ---------- Banquise : igloo aux blocs taillés, glace flottante, traîneau
 const igloo=(p,x,z)=>pose(p,'igloo',()=>{
  let r=graine(131),R=1.95,pt=(th,ph,q)=>[q*sin(th)*cos(ph),q*sin(ph),q*cos(th)*cos(ph)]
  poser(new T.SphereGeometry(R-.09,30,14,0,PI*2,0,PI/2),'#8fc3e2',UNI);let rangs=7
  let bloc=(f,k)=>{let e=.05,[a,b,c,d]=[[0,0],[1,0],[1,1],[0,1]].map(([u,w])=>f(u,w,0)),[A,B,C,E]=[[e,e],[1-e,e],[1-e,1-e],[e,1-e]].map(([u,w])=>f(u,w,1)),n=2;quatre(a,b,B,A,nuance(k,.86));quatre(b,c,C,B,nuance(k,.92));quatre(c,d,E,C,nuance(k,1.02));quatre(d,a,A,E,nuance(k,.92));for(let i=0;i<3;i++){let u0=e+(1-2*e)*i/3,u1=e+(1-2*e)*(i+1)/3;quatre(f(u0,e,1),f(u1,e,1),f(u1,1-e,1),f(u0,1-e,1),k)}}
  for(let j=0;j<rangs;j++){let p0=j/rangs*PI/2*.96,p1=(j+1)/rangs*PI/2*.96,n=Math.max(5,Math.round(17*cos(p0)));for(let i=0;i<n;i++){let t0=(i+j%2*.5)/n*2*PI,t1=(i+1+j%2*.5)/n*2*PI,m=(t0+t1)/2;if(cos(m)>.94&&p0<.4)continue;bloc((u,w,h)=>pt(t0+(t1-t0)*u,p0+(p1-p0)*w,R-.05+h*.1+.02*r()*0),vers('#bfe0f7','#eef8ff',r()))}}
  poser(new T.SphereGeometry(.42,16,6,0,PI*2,0,PI/2),'#f7fcff',UNI,en(0,R-.09,0,0,0,0,[1,.35,1]))
  // Le tunnel d'entrée, en voussoirs.
  for(let k=0;k<3;k++)for(let i=0;i<7;i++){let a0=i/7*PI,a1=(i+1)/7*PI,z0=1.5+k*.36,z1=z0+.35;bloc((u,w,h)=>{let a=a0+(a1-a0)*(1-u),q=.72+.0*k+h*.1+.08;return [q*cos(a),q*sin(a)*1.12,z0+(z1-z0)*(1-w)]},vers('#bfe0f7','#eef8ff',r()))}
  for(let i=0;i<14;i++){let a0=i/14*PI,a1=(i+1)/14*PI,f=(a,q,Z)=>[q*cos(a),q*sin(a)*1.12,Z];quatre(f(a0,.6,2.58),f(a0,.9,2.58),f(a1,.9,2.58),f(a1,.6,2.58),'#d3eafa');quatre(f(a1,.6,1.4),f(a0,.6,1.4),f(a0,.6,2.58),f(a1,.6,2.58),'#8fbfdd');tri([0,0,1.75],f(a0,.6,1.75),f(a1,.6,1.75),'#3f6f96')}
  // Congères au pied, fanal et poissons à sécher.
  for(let i=0;i<22;i++){let a=i/22*2*PI;if(cos(a)>.9)continue;bille(i%2?'#ffffff':'#e8f4fd',2.02*sin(a),-.02,2.02*cos(a),.8+.4*r(),.3+.2*r(),.6+.3*r())}for(let s of [-1,1])bille('#f7fcff',s*.95,0,2.2,.5,.34,.9);fanal(1.08,.12,2.62,1)
 },x,.45,z)
 const floe=(p,i)=>pose(p,'floe'+i%3,()=>{let r=graine(61+i%3*13),n=15,q=Array.from({length:n},(_,j)=>1.6+.42*r()+.2*sin(j*1.9+i)),f=(j,k,y)=>{let a=j/n*2*PI,e=(q[j%n]*2+q[(j+1)%n]+q[(j+n-1)%n])/4*k;return [e*cos(a)*1.1,y,e*sin(a)*.95]}
  for(let j=0;j<n;j++){tri([0,.3,0],f(j+1,.9,.27),f(j,.9,.27),'#f7fcff');quatre(f(j,.9,.27),f(j+1,.9,.27),f(j+1,1,.18),f(j,1,.18),'#e3f2fc');quatre(f(j,1,.18),f(j+1,1,.18),f(j+1,1.04,-.08),f(j,1.04,-.08),'#a6daee');quatre(f(j,1.04,-.08),f(j+1,1.04,-.08),f(j+1,.8,-.7),f(j,.8,-.7),'#62b8d6')}for(let j=0;j<5;j++)bille('#ffffff',1.1*cos(j*1.4+i),.27,1.05*sin(j*1.4+i),.7,.16,.5)})
 const traineau=(p,x,z)=>pose(p,'traineau',()=>{let r=graine(5);for(let s of [-1,1]){let q=[[s*.34,.06,-.9],[s*.34,.05,.7],[s*.34,.14,.98],[s*.34,.36,1.08],[s*.34,.5,.98]];for(let i=0;i<4;i++)barre('#8a5230',BOIS,q[i],q[i+1],.032,.032,6);for(let z of [-.65,0,.6])barre(NOYER,BOIS,[s*.34,.06,z],[s*.3,.34,z],.026,.026,5)}for(let i=0;i<5;i++)pave(nuance(MIEL,.9+.2*r()),PLANCHE,-.28+i*.14,.37,-.05,.12,.04,1.6);for(let s of [-1,1])barre(NOYER,BOIS,[s*.3,.36,-.8],[s*.3,.95,-.95],.026,.026,5);barre(NOYER,BOIS,[-.34,.95,-.95],[.34,.95,-.95],.03,.03,6);caisse(0,.4,-.35,.1,.55,2);tourne('#c9604a',PIERRE,14,[[0,-.3],[.17,-.3],[.17,.3],[0,.3]],en(0,.56,.32,0,0,PI/2));for(let s of [-.16,.16])anneau('#f3d9a4',s,.56,.32,.175,.018,0,PI/2)},x,.45,z,.7)

 // ---------- Volcan : ravines, coulées dans leurs lits, lèvre du cratère
 const PROFIL=(h,b)=>(5.6*Math.pow(Math.max(0,1-h),1.45)+1.35)*(1+.09*sin(b*5)),lits=[[1.15,.1],[2.1,.36],[.35,.3],[4.3,.5]],lit=(j,h)=>lits[j][0]+.15*sin((1.01-h)*11+j*2)
 const volcan=()=>garder('volcan',()=>{
  let f=(u,q)=>{let b=q*2*PI,h=u/.86,cr=Math.max(0,h-1)/.163;h=Math.min(1,h);let d=PROFIL(h,b)*(1-.075*Math.pow(Math.abs(sin(b*7+1.6*bruit(b*2,h*3,2)+h)),1.7)*(1-h*.4)+.05*sin(b*13+h*4));let y=h*8.6+.16*sin(b*4)+.12*sin(b*9);for(let j=0;j<4;j++){let e=Math.abs(((b-lit(j,h)+PI*3)%(2*PI))-PI)*d;if(h>lits[j][1]-.04)d-=.24*Math.exp(-e*e*9)*(cr?0:1)}if(cr){d*=1-.3*cr;y-=.75*cr*cr-.12*sin(cr*PI)}return [cos(b)*d,y,sin(b)*d]}
  return masse(grille(58,132,f),{graine:23,bosse:.24,strates:.9,creux:.1,couleur:(p,n,c)=>{let t=bruit(p.x*.9,p.y*.8,p.z*.9),t2=bruit(p.x*3.4,p.y*3,p.z*3.4),h=p.y/8.6;c.set('#7a5c60').lerp(k2.set('#4b363d'),doux(.35,.95,h+.35*(t-.5))).lerp(k2.set('#a5705a'),.55*doux(.6,.85,t)*(1-h));c.multiplyScalar(.78+.42*t2);let herbe=doux(.42,.62,n.y+.3*(t2-.5)+.55*(1-doux(.02,.3,h))-.1)*(1-doux(.2,.38,h+.15*(t-.5)));c.lerp(k2.set('#6f9a4c').lerp(k3.set('#a6bf63'),t2),herbe);if(h>.93)c.lerp(k2.set('#d1613a'),.5*doux(.94,1.02,h)*t);return c}})})
 // Une coulée : bombée, plus large en bas, noyée dans son lit.
 function lave(j){return garder('lave'+j,()=>{let n=54,m=6,bas=lits[j][1],[Q,I]=grille(n,m,(u,q)=>{let h=1.0-u*(1-bas),b0=lit(j,h),large=(.2+.2*u+.07*sin(u*23+j))*(u>.93?Math.sqrt(Math.max(.02,(1-u)/.07)):1),w=(q-.5)*2,d0=PROFIL(h,b0),b=b0+w*large/d0,d=d0*(1-.0)-.12+.13*(1-w*w)+(u>.93?-.05:0);return [cos(b)*d,h*8.6+.05+.04*(1-w*w),sin(b)*d]},false,true),l=normales(Q,I);let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(Q.flatMap(p=>p.toArray()),3));g.setAttribute('normal',new T.Float32BufferAttribute(l.flatMap(p=>p.toArray()),3));g.setIndex(I);return g})}
 const source=(p,x,z)=>{mettre(p,amas('source','lave',Array.from({length:15},(_,k)=>{let a=k/15*2*PI,q=1+.1*sin(k*3);return [1.72*q*cos(a),.05,1.38*q*sin(a),.66+.2*sin(k*5),.55+.25*sin(k*2.3),.6]}),9),mat,x,.42,z)
  return pose(p,'bain',()=>{tourne('#5fcfd0',UNI,34,[[1.62,.14],[1.2,.14],[.7,.14],[0,.14]],en(0,0,0,0,0,0,[1,1,.8]),w=>.82+.34*Math.hypot(w.x,w.z)/1.6);for(let i=0;i<7;i++)anneau('#c9fbf4',.9*cos(i*2.1),.15,.6*sin(i*2.1),.09+.04*(i%3),.012,PI/2)
   barre('#8fae5a',PLANCHE,[-1.9,0,-1.3],[-1.9,1.15,-1.3],.07,.06,9);barre('#9cbb62',PLANCHE,[-1.95,.95,-1.33],[-1.1,.72,-.75],.055,.05,9);bille('#d9fbf6',-1.06,.45,-.72,.08,.5,.08);for(let i=0;i<3;i++)anneau('#6f8d42',-1.9,.25+i*.35,-1.3,.068,.012,PI/2)
   for(let s of [0,.8])barre(NOYER,PLANCHE,[1.9,0,-1.2+s],[1.9,1,-1.2+s],.04,.035,7);barre(NOYER,BOIS,[1.9,.96,-1.28],[1.9,.96,-.32],.03,.03,6);lame([1.95,.99,-1.1],[1.95,.99,-.6],[2,.4,-.6],[2,.4,-1.1],.03,'#fff1dc',UNI);pave('#e8634a',UNI,1.995,.5,-.85,.02,.05,.5)},x,.42,z)}

 // ---------- Tortues : nids creusés, abri de chaume, bois flotté
 const nid=(p,x,z,i)=>pose(p,'nid',()=>{let r=graine(33);tourne('#e2bf7f',PIERRE,24,[[.62,-.03],[.5,.09],[.4,.15],[.3,.1],[.18,.03],[0,.02]],en(0,0,0),w=>.86+1.1*w.y);for(let j=0;j<7;j++){let a=j*2.4,q=.05+.17*Math.sqrt(j/7);bille(j%2?'#fffaf0':'#f3ead8',q*cos(a),.1+.03*(j%2),q*sin(a),.15,.16,.15)}for(let j=0;j<4;j++)bille('#cfa766',.5*cos(j*1.7),.03,.5*sin(j*1.7),.13,.07,.1)},x,.45,z,i*2)
 const abri=(p,x,z,ry=0,s=1,cle='abri',garni=1)=>pose(p,cle,()=>{let r=graine(211),W=.95,yr=2.55;for(let a of [-1,1])for(let b of [-1,1])barre('#8a5a38',PLANCHE,[a*W,-.1,b*.8],[a*.86,1.72,b*.72],.065,.055,9);for(let b of [-1,1])barre('#8a5a38',BOIS,[-1.15,1.7,b*.74],[1.15,1.7,b*.74],.05,.05,7);for(let a of [-1,1])barre('#8a5a38',BOIS,[a*.88,1.74,-1],[a*.88,1.74,1],.05,.05,7)
  for(let e=0;e<5;e++){let q=1.62*(1-e/5)+.06,y=1.62+e*.2,n=Math.round(30*(1-e/6));for(let i=0;i<n;i++){let a=(i+e%2*.5)/n*2*PI,k=vers('#b98a45','#ecc778',r());pave(k,PLANCHE,(q-.16)*sin(a),y+.1,(q-.16)*cos(a),2*PI*q/n*.98,.52,.09,-1.02+.08*(r()-.5),a,0,.02)}}poser(new T.ConeGeometry(1.5,1.02,24),'#7a5428',UNI,en(0,2.08,0));bille('#d9ab58',0,2.68,0,.3,.24,.3);anneau('#8a6236',0,2.6,0,.13,.025,PI/2)
  if(garni){pave(MIEL,BOIS,0,.42,-.45,1.5,.07,.42);for(let s of [-1,1])pave(NOYER,PLANCHE,s*.6,.2,-.45,.09,.42,.36);bille('#8fd0d8',-.4,.54,-.45,.22,.18,.22);poser(O4.fronde,'#5fa34d',UNI,en(.35,.5,-.45,0,1,0,[.3,.3,.4]));fanal(.0,1.36,0,.8);barre(FER,UNI,[0,1.76,0],[0,2.3,0],.008,.008,4)}},x,.45,z,ry,s)
 const flotte=(p,x,z,ry)=>pose(p,'flotte',()=>{let q=[[-1.1,.1,0],[-.5,.17,.08],[.1,.16,0],[.7,.24,.1],[1.15,.42,.22]];for(let i=0;i<4;i++)barre(vers('#c9b69a','#a8957c',i/4),BOIS,q[i],q[i+1],.16-.03*i,.13-.03*i,9);barre('#b7a488',BOIS,[-.3,.18,.05],[-.05,.55,.3],.06,.02,7);barre('#b7a488',BOIS,[.3,.2,0],[.45,.5,-.3],.05,.015,7);for(let i=0;i<4;i++)bille('#8c7a63',-.8+i*.5,.24,.05,.1,.05,.06)},x,.45,z,ry)
 const etoile=(p,x,z,i)=>pose(p,'etoile'+i%3,()=>{let k=['#ff8a5c','#f26d7d','#ffc04d'][i%3];for(let a=0;a<5;a++)for(let j=0;j<4;j++){let w=a*PI*2/5;bille(nuance(k,1-.05*j),.07*j*cos(w),.03,.07*j*sin(w),.13-.022*j,.07-.01*j,.13-.022*j)}for(let a=0;a<5;a++)bille('#fff0dc',.09*cos(a*1.257),.066,.09*sin(a*1.257),.03,.02,.03)},x,.45,z,i)
 const coquille=(p,x,z,i)=>pose(p,'coquille'+i%2,()=>{let k=['#ffd9c4','#f5b8c8'][i%2];for(let j=0;j<7;j++){let a=(j-3)*.3;bille(nuance(k,j%2?1.04:.88),.1*sin(a),.04,.1*cos(a),.055,.06,.17,en(0,0,0,0,0,0))}bille(nuance(k,.8),0,.04,-.02,.12,.06,.07)},x,.45,z,i*1.9)
 const palourde=(p,x,z)=>pose(p,'palourde',()=>{for(let s of [0,1]){let M=en(0,.12,-.1,s?-.95:.12);for(let j=0;j<11;j++){let a=(j-5)*.25,c=vers('#b88ad0','#f0c6e6',j%2);poser(new T.SphereGeometry(.5,10,8),c,UNI,M.clone().multiply(en(.42*sin(a),s?.03:0,.1+.36*cos(a),0,a,0,[.21,.2,.72])),w=>.8+.3*j%2*.3+.2)}}bille('#fffaf4',0,.3,.22,.32);bille('#ffffff',-.06,.38,.33,.08);for(let j=0;j<5;j++)bille(j%2?'#e0604f':'#ffb08a',-.5+j*.25,.05,-.3,.12,.3+.1*(j%2),.12)},x,.45,z,.5)
 const hamac=(p,x,z,ry)=>pose(p,'hamac',()=>{for(let s of [-1,1]){barre('#8a5a38',PLANCHE,[s*1.25,-.1,0],[s*1.42,1.35,0],.08,.065,9);for(let i=0;i<5;i++)corde('#ead09c',[s*1.38,1.15,0],[s*.82,.72,-.3+i*.15],.02,.01,3)}let f=(u,w)=>[-.84+1.68*u,.72-.34*sin(u*PI)-.1*sin(w*PI),-.34+.68*w];for(let i=0;i<14;i++)for(let j=0;j<4;j++)lame(f(i/14,(j+1)/4),f((i+1)/14,(j+1)/4),f((i+1)/14,j/4),f(i/14,j/4),.02,i%2?'#fff1d8':'#e8804f',UNI);bille('#5fb3b8',-.55,.62,0,.3,.16,.5)},x,.45,z,ry)
 const transat=(p,x,z,ry)=>pose(p,'transat',()=>{for(let s of [-1,1]){barre(MIEL,BOIS,[s*.32,0,.7],[s*.32,.95,-.55],.03,.03,6);barre(MIEL,BOIS,[s*.32,0,-.5],[s*.32,.55,.62],.03,.03,6)}for(let i=0;i<9;i++){let f=t=>[.5-.42*sin(t*2.2)+.62*t*t+.0,.62-1.12*t],[a,b]=f(i/9),[c,d]=f((i+1)/9);lame([-.3,a,b],[.3,a,b],[.3,c,d],[-.3,c,d],.02,i%2?'#fff1d8':'#2f9ba0',UNI)}},x,.45,z,ry)

 // ---------- Cité engloutie : colonnes de marbre par tambours, architrave sculptée, fronton brisé
 const M1='#efe6d2',M2='#dccfb2',M3='#f8f2e4'
 function fut(h,casse,mousse,g){let r=graine(g),n=Math.max(1,Math.round(h/.72)),haut=0;pave(M2,PIERRE,0,.09,0,.98,.2,.98,0,0,0,.04);tourne(M1,PIERRE,26,[[.44,.19],[.47,.24],[.44,.3],[.36,.33],[.35,.37],[.38,.4],[.36,.44],[.3,.45]]);let H=h-(casse?.35:.72),a0=.44
  let geo=new T.CylinderGeometry(.27,.32,1,48,1,true),q=geo.attributes.position;for(let i=0;i<q.count;i++){let a=Math.atan2(q.getZ(i),q.getX(i)),k=.9+.1*Math.pow(Math.abs(sin(a*7)),.6);q.setX(i,q.getX(i)*k);q.setZ(i,q.getZ(i)*k)}geo.computeVertexNormals()
  for(let i=0;i<n;i++){let b=H/n,e=1-.12*i/n,dernier=casse&&i===n-1;poser(geo,mousse?vers(M1,'#8fb79a',.35+.3*r()):nuance(M1,.93+.12*r()),PIERRE,en(.02*(r()-.5),a0+b*(i+.5),.02*(r()-.5),dernier?.06:0,r()*6,dernier?.05:0,[e,b-.025,e]),w=>.8+.24*Math.abs(sin(Math.atan2(w.z,w.x)*7)));poser(new T.CylinderGeometry(.262*e,.262*e,.03,20),nuance(M2,.72),UNI,en(0,a0+b*(i+1)-.012,0))}
  let y=a0+H;if(casse){for(let i=0;i<9;i++){let a=i*.7,l=.1+.24*Math.pow(r(),2);poser(new T.CylinderGeometry(.03,.14,l,5),nuance(M1,.86+.14*r()),PIERRE,en(.17*cos(a),y+l*.3,.17*sin(a),0,a,0))}}
  else{tourne(M3,PIERRE,26,[[.24,-.02],[.3,0],[.3,.05],[.27,.07],[.4,.17],[.44,.2],[0,.2]],en(0,y,0));pave(M2,PIERRE,0,y+.26,0,.98,.13,.98,0,0,0,.03);for(let s of [-1,1])for(let e of [-1,1]){anneau(M3,s*.38,y+.12,e*.4,.085,.026);bille(M3,s*.38,y+.12,e*.4,.07,.07,.05)}}
  if(mousse)for(let i=0;i<9;i++)bille(i%2?'#4f8f68':'#7fb98a',.34*cos(i*2.4),.3+h*.7*r(),.34*sin(i*2.4),.2,.3,.2)}
 const colonne=(p,x,y,z,h,casse,mousse)=>{let cle='col'+h.toFixed(1)+(casse?1:0)+(mousse?1:0);return pose(p,cle,()=>fut(h,casse,mousse,Math.round(h*37)+5),x,y,z,x*2)}
 // Architrave posée sur deux colonnes, de A à B.
 const architrave=(p,A,B,y)=>pose(p,'architrave',()=>{
  let L=Math.hypot(B[0]-A[0],B[1]-A[1])+1.1,r=graine(19);pave(M1,PIERRE,0,.17,0,L,.32,.82,0,0,0,.03);pave(M2,PIERRE,0,.37,0,L+.1,.08,.92);pave(M1,PIERRE,0,.56,0,L,.32,.78,0,0,0,.02);for(let i=0;i<9;i++){let u=-L/2+.2+i*(L-.4)/8;for(let s of [-1,1])for(let e of [-.05,0,.05])pave(M3,PIERRE,u+e,.56,s*.4,.032,.28,.04)}pave(M3,PIERRE,0,.77,0,L+.24,.11,1.02,0,0,0,.03)
  // Fronton dont un angle est tombé.
  let W=L/2+.1;for(let s of [-1,1]){let bout=s>0?.52:1;tri([0,.83,s*0+.3],[bout*W,.83,.3],[0,1.55,.3],M1,PIERRE);tri([-W,.83,.3],[0,.83,.3],[0,1.55,.3],M1,PIERRE);tri([0,.83,-.3],[-W,.83,-.3],[0,1.55,-.3],M1,PIERRE);tri([W*.52,.83,-.3],[0,.83,-.3],[0,1.55,-.3],M1,PIERRE);let n=s>0?3:6;for(let i=0;i<n;i++){let t=(i+.5)/6;pave(nuance(M3,.92+.1*r()),PIERRE,s*W*t,1.6-.72*t,0,W/6*1.12,.13,.86,0,0,-s*Math.atan(.72/W),.02)}}
  anneau(M2,-.1,1.08,.32,.15,.035);for(let i=0;i<5;i++)bille(M3,-.1+.07*cos(i*1.257),1.08+.07*sin(i*1.257),.32,.07,.07,.04)
 },(A[0]+B[0])/2,y,(A[1]+B[1])/2,-Math.atan2(B[1]-A[1],B[0]-A[0]))
 const socle=(p,x,z)=>pose(p,'socle160',()=>{
  let r=graine(71);for(let [e,w,d,y] of [[0,4,3.2,.07],[1,2.95,2.25,.23]])for(let i=0;i<5;i++)for(let j=0;j<4;j++)pave(nuance(vers(M1,M2,r()),.93+.1*r()),PIERRE,-w/2+(i+.5)*w/5,y,-d/2+(j+.5)*d/4+.0,w/5-.015,.16,d/4-.015,0,0,.006*(r()-.5),.025)
  pave(M2,PIERRE,0,.4,-.1,1.35,.2,1.35,0,0,0,.04);pave(M1,PIERRE,0,.78,-.1,1.08,.6,1.08,0,0,0,.03);pave(M3,PIERRE,0,1.12,-.1,1.3,.13,1.3,0,0,0,.04)
  for(let a=0;a<4;a++)dans(en(0,.78,-.1,0,a*PI/2),()=>{for(let e of [-.23,.23])barre(M3,PIERRE,[-.42,e,.55],[.42,e,.55],.02,.02,5);for(let i=0;i<8;i++){let f=t=>[-.38+.76*t,.08*sin(t*PI*4),.55];barre('#6fb3b5',UNI,f(i/8),f((i+1)/8),.022,.022,5)}for(let i=0;i<3;i++)bille('#6fb3b5',-.26+i*.26,-.12,.55,.07,.07,.03)})
  for(let k=0;k<9;k++)bille(k%2?'#6fa86a':'#9cc87a',1.9*cos(k*2.4),.12,1.5*sin(k*2.4),.35,.1,.3)
 },x,.42,z)
 const mosaique=(p,x,z)=>pose(p,'mosaique',()=>{let r=graine(9);for(let c=0;c<4;c++){let n=8+c*7;for(let i=0;i<n;i++){let q=.16+c*.21,a=(i+.5)/n*2*PI;pave(nuance([['#f2e6c6'],['#3f9ca6','#f2e6c6'],['#f2e6c6','#e08a5c'],['#2f7f92','#3f9ca6']][c][i%(c?2:1)],.88+.2*r()),PIERRE,q*cos(a),.01,q*sin(a),.17,.025,2*PI*q/n*.88,0,-a,0,.006)}}bille('#e08a5c',0,.012,0,.2,.03,.2)},x,.455,z)
 const tambour=(p,x,z,ry)=>pose(p,'tambour',()=>{let g=new T.CylinderGeometry(.33,.33,.8,40,1),q=g.attributes.position;for(let i=0;i<q.count;i++){let X=q.getX(i),Z=q.getZ(i),R=Math.hypot(X,Z);if(R>.1){let k=.9+.1*Math.abs(sin(Math.atan2(Z,X)*7));q.setX(i,X*k);q.setZ(i,Z*k)}}g.computeVertexNormals();poser(g,M1,PIERRE,en(0,.27,0,0,0,PI/2));poser(new T.CylinderGeometry(.33,.33,.5,30),M2,PIERRE,en(1.05,.2,.35,.3,0,PI/2-.2));for(let i=0;i<5;i++)bille('#7fb46a',-.4+i*.3,.04,.32,.3,.12,.2)},x,.45,z,ry)

 // ---------- Champignons géants : pied galbé, collerette, lamelles, chapeau tacheté. Le plus grand est habité.
 function geant(x,z,h,t,c,maison){
  let r=graine(Math.round(h*31+t*7)),s=t*(maison?.2:.155),P=1.15*t/2,pli=.12*sin(x*3),pt=u=>[pli*sin(u*PI),0,.08*sin(u*PI+z)]
  let K=[];for(let i=0;i<=14;i++){let u=i/14;K.push([s*(1.35-.75*u+.55*u*u+.5*Math.pow(1-u,6)),u*h])}
  dans(en(x,0,z),()=>{
   tourne('#fff0dc',PLANCHE,28,K,en(0,0,0),w=>.8+.24*w.y/h);let y=h*.78;tourne('#ffe6cf',UNI,30,[[s*.95,y+.12],[s*1.35,y-.02],[s*1.75,y-.2],[s*1.7,y-.24],[s*1.2,y-.1],[s*.9,y+.02]],en(0,0,0),w=>.88+.14*Math.abs(sin(Math.atan2(w.z,w.x)*11)))
   // Lamelles sous le chapeau, puis le chapeau et son bourrelet.
   let H=t*.42,n=64;for(let i=0;i<n;i++){let a=i/n*2*PI,b=(i+1)/n*2*PI,f=(a,q,Y)=>[q*cos(a),Y,q*sin(a)],k=i%2?'#ffe9d2':'#e6bfa2';quatre(f(b,s*.8,h-.02),f(a,s*.8,h-.02),f(a,P*.62,h+.05),f(b,P*.62,h+.05),k);quatre(f(b,P*.62,h+.05),f(a,P*.62,h+.05),f(a,P*.96,h-.04),f(b,P*.96,h-.04),k)}
   let C=[[P*.95,h-.05],[P*1.0,h-.03],[P*1.02,h+.05]];for(let i=1;i<=12;i++){let w=i/12*PI/2;C.push([P*1.0*cos(w)+.0,h+.08+H*Math.pow(sin(w),.92)])}tourne(c,UNI,40,C,en(0,0,0),w=>.72+.36*doux(0,1,(w.y-h)/H))
   for(let i=0;i<19;i++){let a=i*2.4+x,w=.16+1.28*Math.pow((i+.5)/19,.75),q=P*cos(w),Y=h+.08+H*Math.pow(sin(w),.92),d=new T.Vector3(cos(a)*cos(w)/P,sin(w)/H,sin(a)*cos(w)/P).normalize(),e=t*(.05+.055*r());poser(new T.SphereGeometry(1,12,8),'#fff8ec',UNI,new T.Matrix4().compose(new T.Vector3(q*cos(a),Y,q*sin(a)),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d),new T.Vector3(e,e*.42,e)))}
   for(let i=0;i<6;i++)bille(i%2?'#5f9f66':'#8cc97a',s*1.7*cos(i*1.05),.02,s*1.7*sin(i*1.05),.4,.22,.4)
   if(maison){
    let R=y=>{let u=y/h;return s*(1.35-.75*u+.55*u*u+.5*Math.pow(1-u,6))},Z=R(.6)
    dans(en(0,0,0,0,.25),()=>{for(let i=0;i<4;i++)pave(nuance('#3f8f7a',.86+.2*r()),PLANCHE,-.27+i*.18,.72,Z+.03,.17,1.2+(i%3?.13:0),.12);for(let i=0;i<9;i++){let a=i/8*PI;pave('#c98f5e',PIERRE,.46*cos(a),(i===0||i===8?.9:1.24)+.36*sin(a),Z+.02,.17,.2,.24,0,0,a-PI/2,.04)}for(let e of [-1,1])pave('#c98f5e',PIERRE,e*.46,.42,Z+.05,.16,.84,.24,0,0,0,.04);bille(OR,.2,.72,Z+.12,.08);for(let i=0;i<3;i++)pave('#b9b09a',PIERRE,0,.05,Z+.35+i*.36,.8-.08*i,.1,.3,0,.1*i,0,.04);fanal(.68,1.25,Z+.06,.75)})
    for(let [a,y] of [[-.75,1.9],[.95,2.3],[2.6,1.7]]){let q=R(y);dans(en((q+.0)*sin(a),y,(q+.0)*cos(a),0,a),()=>{poser(new T.CylinderGeometry(.24,.24,.06,20),'#ffe08a',UNI,en(0,0,.02,PI/2));poser(new T.TorusGeometry(.25,.055,8,22),'#c98f5e',UNI,en(0,0,.05));pave('#c98f5e',UNI,0,0,.06,.44,.035,.03);pave('#c98f5e',UNI,0,0,.06,.035,.44,.03);pave(MIEL,BOIS,0,-.34,.12,.6,.1,.18);for(let i=0;i<5;i++)poser(O4.dahlia,i%2?'#ff9fb8':'#ffe08a',UNI,en(-.22+i*.11,-.24,.14,.4,i,0,[.13,.13,.13]))})}
    for(let i=0;i<5;i++)pave(vers('#a3968a','#cdbfa8',r()),PIERRE,P*.42,h+H*.72+i*.17,.2,.4,.17,.4,0,i*.4,0,.04);tourne('#c46a4a',PIERRE,14,[[.1,0],[.24,0],[.2,.1],[.1,.24]],en(P*.42,h+H*.72+.86,.2))
   }})
 }
 const champignons=(p,l)=>pose(p,'champis',()=>l.forEach(([x,z,h,t,c],i)=>geant(x,z,h,t,c,!i)),0,.45,0)
 const rebond=(p,x,z)=>pose(p,'rebond',()=>{tourne('#fff0dc',PLANCHE,20,[[.42,0],[.3,.18],[.3,.4]]);tourne('#ff6f61',UNI,36,[[.3,.34],[.9,.36],[.98,.42],[.95,.52],[.78,.62],[.45,.7],[0,.72]],en(0,0,0),w=>.78+.4*w.y);for(let i=0;i<12;i++){let a=i*2.4,q=.24+.6*(i/12);bille('#fff8ec',q*cos(a),.7-.3*Math.pow(q,3.2),q*sin(a),.2,.07,.2)}for(let i=0;i<24;i++){let a=i/24*2*PI;barre('#ffd9c4',UNI,[.32*cos(a),.36,.32*sin(a)],[.92*cos(a),.38,.92*sin(a)],.012,.012,4)}},x,.45,z)
 const veilleuse=()=>garder('veilleuse',()=>chapeau.clone().scale(.17,.17,.17)),pied=(p,x,z,h)=>pose(p,'pied',()=>barre('#f4ffe9',UNI,[0,-.05,0],[0,1,0],.05,.03,6),x,.45,z,x,[1,h,1])

 // ---------- Crique des pirates : le grand vaisseau échoué, le camp
 const vaisseau=()=>forme('vaisseau',()=>{
  let r=graine(907),L=3.7,W=u=>u<-.55?1.55*(.62+.38*Math.sqrt(Math.max(0,1-((-u-.55)/.55)**2))):1.55*Math.pow(Math.max(0,1-Math.pow(Math.max(0,(u+.1)/1.1),2.5)),.62),quille=u=>-.35+.5*Math.pow(Math.abs(u),4),bord=u=>1.55+.42*u*u+(u<-.42?.55*doux(-.42,-.5,u)*0:0),pt=(s,u,w,e=0)=>{let a=w*PI/2,b=W(u)*Math.pow(sin(Math.min(1,w*1.25)*PI/2),.75)*(w>.8?1-.08*(w-.8)/.2:1);return [s*(b+e),quille(u)+(bord(u)-quille(u))*Math.pow(w,1.35),u*L]}
  // Membrures, puis le bordé ; il manque des planches à tribord.
  for(let k=0;k<13;k++){let u=-.92+k*.147;for(let s of [-1,1])for(let j=0;j<7;j++)barre('#5a3824',BOIS,pt(s,u,j/7,-.1),pt(s,u,(j+1)/7,-.1),.06,.06,5)}
  let rang=11,n=12;for(let s of [-1,1])for(let j=0;j<rang;j++)for(let i=0;i<n;i++){let u0=-1+2*i/n,u1=-1+2*(i+1)/n,t=(j*7+i*5)%23;if(s>0&&(i>=6&&i<=8&&j>=3&&j<=6&&(i+j)%5!==1)||(t===4&&j>2))continue;let e=.02,k=vers('#6d4129','#a9713f',.65*h1(j*3+(i>>2)*5+(s>0?40:0))+.2*r());if(j===8)k=vers('#8c2f2b','#a63c33',r());let a=pt(s,u0,(j+e)/rang),b=pt(s,u1,(j+e)/rang),c=pt(s,u1,(j+1-e)/rang),d=pt(s,u0,(j+1-e)/rang);s>0?lame(b,a,d,c,.07,k,BOIS):lame(a,b,c,d,.07,k,BOIS)}
  for(let s of [-1,1])for(let j of [7.6,11])for(let i=0;i<16;i++)barre(j>9?'#c9904f':'#4a2d1e',BOIS,pt(s,-1+i/8,j/11,.04),pt(s,-1+(i+1)/8,j/11,.04),.05,.05,6)
  // Pont troué, étrave, tableau arrière et dunette.
  for(let i=0;i<17;i++){let u=-.9+i*.105,w=W(u)*.93;if(i===8||i===9){for(let s of [-1,1])pave(nuance('#a87448',.86+.2*r()),PLANCHE,s*w*.72,1.02,u*L,w*.5,.06,.34,0,.08*s,0);continue}pave(nuance('#a87448',.84+.24*r()),BOIS,0,1.02,u*L,w*2,.06,.36)}
  let et=[[0,-.35,L*.96],[0,.4,L*1.04],[0,1.3,L*1.08],[0,2.25,L*1.16]];for(let i=0;i<3;i++)barre('#5a3824',BOIS,et[i],et[i+1],.12,.11,8);barre('#7d4a2c',BOIS,[0,1.95,L*1.0],[0,3,L*1.52],.1,.05,9);bille(OR,0,2.35,L*1.2,.26,.34,.26);bille(OR,0,2.6,L*1.19,.18)
  let zA=-L*.98,wA=W(-.98);for(let j=0;j<9;j++)pave(vers('#6d4129','#a9713f',r()),BOIS,0,.2+j*.25,zA,wA*2*(.62+.38*Math.min(1,j/4)),.235,.09)
  for(let i=0;i<4;i++){let x=-.6+i*.4;pave('#ffd989',UNI,x,1.72,zA-.05,.27,.36,.04);for(let s of [-1,1])pave(OR,UNI,x+s*.155,1.72,zA-.07,.035,.46,.05);pave(OR,UNI,x,1.94,zA-.07,.36,.045,.05);pave(OR,UNI,x,1.5,zA-.07,.36,.045,.05)}
  for(let s of [-1,1]){for(let i=0;i<7;i++)pave(vers('#7d4b2d','#a9713f',r()),PLANCHE,s*wA*.98,2.1,zA+.12+i*.27,.07,.75,.26);barre('#c9904f',BOIS,[s*wA*.98,2.52,zA],[s*wA*.98,2.52,zA+1.95],.055,.055,7)}for(let i=0;i<7;i++)pave(nuance('#b27c4b',.84+.22*r()),BOIS,0,1.78,zA+.15+i*.27,wA*1.94,.06,.25);for(let i=0;i<7;i++){let x=-1.05+i*.35;pave('#7d4a2c',PLANCHE,x,1.4,zA+1.9,.33,.72,.06)}pave(SOMBRE,PLANCHE,.2,1.36,zA+1.94,.42,.66,.04);barre('#c9904f',BOIS,[-wA,2.52,zA],[wA,2.52,zA],.055,.055,7);fanal(0,2.58,zA-.02,1.5)
  // Mât brisé, vergue, voile noire en lambeaux et tête de mort.
  barre('#7d4a2c',PLANCHE,[0,-.1,.2],[0,4.9,.05],.16,.11,11);for(let i=0;i<6;i++)poser(new T.ConeGeometry(.045,.3+.2*r(),4),'#d9a877',UNI,en(.07*cos(i*1.05),4.98,.05+.07*sin(i*1.05)));for(let y of [1.4,2.2,4.1])anneau('#4a4f55',0,y,.12,.15,.025,PI/2);barre('#7d4a2c',BOIS,[-1.7,4.35,.22],[1.7,4.2,.22],.08,.08,8)
  let V=(a,b)=>[-1.5+3*a,4.27-.05*a*3-2.35*b,.3+.5*sin(b*2.6)*sin(a*PI)+.05*sin(a*17)*b],n1=22,n2=14;for(let i=0;i<n1;i++)for(let j=0;j<n2;j++){let a=(i+.5)/n1,b=(j+.5)/n2;if(b>.8+.2*sin(a*9+1)-.13*Math.abs(sin(a*31)))continue;if(Math.hypot(a-.82,(b-.5)*1.1)<.075||Math.hypot(a-.12,(b-.62)*1.1)<.06)continue;let A=V(i/n1,(j+1)/n2),B=V((i+1)/n1,(j+1)/n2),C=V((i+1)/n1,j/n2),E=V(i/n1,j/n2),k=nuance('#3a3f4c',.86+.2*sin(a*24)*.4+.14*(1-b));quatre(A,B,C,E,k);quatre(E,C,B,A,nuance(k,.8))}
  dans(en(0,3.32,.86,.1),()=>{bille('#fff6e4',0,.12,0,.72,.64,.1);pave('#fff6e4',UNI,0,-.22,0,.4,.22,.08,0,0,0,.03);for(let s of [-1,1]){bille('#2b2f3a',s*.16,.1,.035,.19,.21,.06);barre('#fff6e4',UNI,[-.62*s,-.62,-.02],[.62*s,-.2,-.02],.05,.05,7);for(let e of [-1,1]){bille('#fff6e4',e*.62*s,e<0?-.62:-.2,-.02,.15,.15,.08)}}tri([-.05,-.05,.055],[.05,-.05,.055],[0,.04,.055],'#2b2f3a');for(let i=0;i<3;i++)pave('#2b2f3a',UNI,-.1+i*.1,-.25,.04,.02,.14,.02)})
  for(let s of [-1,1]){for(let i=0;i<4;i++)barre('#d9c08c',UNI,[0,4.2,.1],[s*1.45,1.7,-.7+i*.45],.014,.014,4);for(let j=1;j<7;j++){let t=j/7,f=i=>[s*1.45*t,4.2-2.5*t,.1+(-.8+i*.45)*t];for(let i=0;i<3;i++)barre('#d9c08c',UNI,f(i),f(i+1),.01,.01,3)}}
  // Canons.
  for(let s of [-1,1])for(let z of [-.9,.9]){barre('#3f4449',UNI,[s*.75,1.28,z],[s*1.72,1.36,z],.13,.1,11);anneau('#5b6168',s*1.68,1.355,z,.1,.03,0,PI/2);pave(MIEL,BOIS,s*.85,1.14,z,.5,.16,.3)}
 })
 const tente=(p,x,z)=>pose(p,'tente',()=>{
  let H=1.75,W=1.12,D=1.05,n=12;for(let s of [-1,1])for(let i=0;i<n;i++)for(let j=0;j<8;j++){let f=(a,b)=>{let t=b,cr=.1*sin(t*PI)*(.6+.4*sin(a*PI));return [s*(W*t-cr*.6),H*(1-t)-cr*1.1-.1*sin(a*PI)*(1-t),-D+2*D*a]},a=f(i/n,j/8),b=f((i+1)/n,j/8),c=f((i+1)/n,(j+1)/8),d=f(i/n,(j+1)/8),k=nuance(Math.floor(i/2)%2?'#fff1cf':'#d9503c',.88+.16*(1-j/8));s>0?lame(a,d,c,b,.02,k,UNI):lame(b,c,d,a,.02,k,UNI)}
  for(let e of [-1,1]){barre(NOYER,PLANCHE,[0,-.1,e*D],[0,H+.18,e*D],.05,.045,8);bille(OR,0,H+.22,e*D,.1);for(let s of [-1,1]){barre('#ead09c',UNI,[0,H,e*D],[s*.7,.03,e*(D+.75)],.012,.012,4);barre(NOYER,BOIS,[s*.68,-.05,e*(D+.72)],[s*.74,.16,e*(D+.82)],.025,.02,5)}}
  tri([-W*.95,.02,-D+.02],[W*.95,.02,-D+.02],[0,H-.05,-D+.02],'#8c3a2e');tri([W*.95,.02,-D+.02],[-W*.95,.02,-D+.02],[0,H-.05,-D+.02],'#b8493a')
  pave('#5b7f86',UNI,.1,.1,-.05,.72,.16,1.5,0,0,0,.06);pave('#fff1dc',UNI,.1,.2,-.55,.6,.16,.36,0,0,0,.06);pave('#e2b34f',UNI,.1,.19,.35,.74,.04,.5);fanal(-.62,.02,D-.1,.9)
 },x,.45,z,.35)
 const feu=(p,x,z)=>pose(p,'feu160',()=>{let r=graine(77);for(let i=0;i<10;i++){let a=i*.628;bille(nuance('#9a9c94',.8+.35*r()),.56*cos(a),.07,.56*sin(a),.3,.26,.27)}bille('#4a3a36',0,.02,0,.95,.08,.95);for(let i=0;i<5;i++){let a=i*1.257;barre(vers('#5a3824','#8a5a38',r()),BOIS,[.42*cos(a),.08,.42*sin(a)],[-.05*cos(a),.42,-.05*sin(a)],.065,.05,7)}
  for(let i=0;i<3;i++){let a=i*2.094+.5;barre(NOYER,BOIS,[.72*cos(a),0,.72*sin(a)],[-.06*cos(a),1.62,-.06*sin(a)],.035,.03,6)}barre('#3f4449',UNI,[0,1.5,0],[0,1.05,0],.01,.01,4);tourne('#3f4449',UNI,18,[[0,.7],[.2,.73],[.27,.86],[.22,1],[.25,1.03],[.2,1.02],[0,1]]);poser(new T.TorusGeometry(.2,.014,5,14,PI),'#3f4449',UNI,en(0,1,0))
  barre('#8a5a38',BOIS,[-1.15,.18,-.65],[-1.1,.18,.75],.17,.17,10);for(let e of [-.66,.76])bille('#e2bd86',-1.12,.18,e,.32,.32,.03)},x,.45,z)
 const reserve=(p,x,z)=>pose(p,'reserve',()=>{tonneau(-.35,0,.3,1.12);tonneau(.42,0,.42,1);tonneau(.05,.33,-.35,1.02,1);caisse(.62,0,-.55,.3,.82,5);caisse(.55,.68,-.52,.7,.5,6);for(let i=0;i<9;i++)bille(i%3?'#5a6066':'#3f4449',-.72+(i%3)*.17,.09+(i>5?.14:0),-.42+(i%2)*.17,.18);for(let i=0;i<3;i++)anneau('#d9b67a',-.6,.04+i*.05,.95,.22-.02*i,.034,PI/2)},x,.45,z)
 const croix=(p,x,z)=>pose(p,'croix',()=>{for(let s of [-1,1])for(let i=0;i<9;i++){let t=-.5+i/8;bille(nuance('#d8402f',.86+.2*h1(i+s)),t*1.05,.015,s*t*1.05,.26,.05,.24)}for(let i=0;i<9;i++)bille('#d9b677',.75*cos(i*.7),.0,.75*sin(i*.7),.26,.12,.22);barre(MIEL,BOIS,[.95,-.05,-.35],[1.12,1.05,-.45],.03,.03,7);barre(MIEL,BOIS,[.98,1.06,-.45],[1.26,1.05,-.45],.03,.03,6);lame([.82,.3,-.3],[1.12,.3,-.34],[1.02,-.08,-.3],[.88,-.08,-.29],.03,'#8d9499',UNI)},x,.455,z)

 // ---------- Le grand arbre : contreforts, écorce torsadée, branches, feuillage par touffes, cabane perchée
 const tronc=y=>.78+2.0*Math.pow(1-Math.min(1,y/10.4),2.6)
 const arbre=()=>garder('arbre',()=>{
  let H=10.6,corps=masse(grille(46,60,(u,q)=>{let y=-.25+u*(H+.25),a=q*2*PI,b=Math.max(0,1-y/3.2),c=Math.pow(.5+.5*cos(a*7+sin(y*.5)*.9),1.8),d=tronc(Math.max(0,y))*(1+(.3*b*b)*c-.12*b*(1-c)+.05*sin(a*13+y*1.4)+.03*sin(a*23-y*2));return [cos(a)*d+.03*y*sin(y*.4),y,sin(a)*d]}),{graine:3,bosse:.12,couleur:(p,n,c)=>{let a=Math.atan2(p.z,p.x),t=bruit(a*7+p.y*.5,p.y*.55,3),t2=bruit(p.x*4,p.y*1.2,p.z*4);c.set('#6d452c').lerp(k2.set('#a8764a'),t).multiplyScalar(.8+.36*t2);c.lerp(k2.set('#6fa04e').lerp(k3.set('#9cc767'),t2),doux(.1,.5,n.y+.55*(1-doux(.2,2.2,p.y))+.5*(t-.5))*(1-doux(1.4,3,p.y+t)));return c}})
  let bois=forme('ramure',()=>{let r=graine(808);for(let i=0;i<11;i++){let a=i*2.4,y=7.6+(i%4)*.75,R=4.2+1.4*(i%3)*.6,q=[];for(let k=0;k<=6;k++){let t=k/6;q.push([cos(a+.25*sin(t*3+i))*R*t,y+2.7*Math.pow(t,1.25)+.15*sin(t*7+i),sin(a+.25*sin(t*3+i))*R*t])}for(let k=0;k<6;k++)barre(vers('#6d452c','#9a6a42',r()),PLANCHE,q[k],q[k+1],.36*(1-k/7.5),.36*(1-(k+1)/7.5),9)}
   // Escalier en colimaçon et sa corde.
   let N=30,g=k=>{let y=.35+k*.163,a=2.95-k*.235,q=tronc(y)*(1+.16*Math.max(0,1-y/3.2)**2);return [a,y,q]};for(let k=0;k<N;k++){let [a,y,q]=g(k),c=cos(a),s=sin(a);pave(vers('#9a663e','#cf9a62',r()),BOIS,c*(q+.32),y,s*(q+.32),.95,.09,.36,0,-a,0,.02);barre(NOYER,BOIS,[c*(q-.05),y-.42,s*(q-.05)],[c*(q+.62),y-.05,s*(q+.62)],.035,.03,5);barre(NOYER,BOIS,[c*(q+.72),y,s*(q+.72)],[c*(q+.72),y+.72,s*(q+.72)],.026,.024,5);if(k<N-1){let [a2,y2,q2]=g(k+1);corde('#ead09c',[c*(q+.72),y+.68,s*(q+.72)],[cos(a2)*(q2+.72),y2+.68,sin(a2)*(q2+.72)],.03,.016,2)}}
   // Plateforme et cabane.
   let Y=5.35;for(let i=0;i<34;i++){let a=i/34*2*PI;pave(vers('#9a663e','#cf9a62',r()),BOIS,1.75*cos(a),Y,1.75*sin(a),1.7,.09,.44,0,-a,0,.015)}for(let i=0;i<12;i++){let a=i/12*2*PI,b=(i+1)/12*2*PI;barre(NOYER,BOIS,[1.05*cos(a),Y-1.1,1.05*sin(a)],[2.45*cos(a),Y-.06,2.45*sin(a)],.06,.05,7);barre(NOYER,PLANCHE,[2.5*cos(a),Y,2.5*sin(a)],[2.5*cos(a),Y+.72,2.5*sin(a)],.04,.035,6);if(i!==5)for(let h of [.36,.68])barre(MIEL,BOIS,[2.5*cos(a),Y+h,2.5*sin(a)],[2.5*cos(b),Y+h,2.5*sin(b)],.026,.026,5)}
   dans(en(0,Y+.05,1.35,0,0,0),()=>cabane({w:1.7,d:1.35,h:1.3,g:.85,mur:['#c98f5a','#b57c49'],toit:'#d9ab58',chaume:1,porte:'#3f8f7a',volet:'#3f8f7a',graine:77,dep:.28}))
   for(let i=0;i<3;i++){let a=-.9-i*.5;barre('#ead09c',UNI,[3.1*cos(a),9.2,3.1*sin(a)],[3.1*cos(a),6.9,3.1*sin(a)],.012,.012,4)}
  })
  return fondre([corps,bois])
 })
 // Une touffe : un cœur sombre et des feuilles tournées vers la lumière.
 const touffe=k=>forme('touffe'+k,()=>{let r=graine(500+k),[a,b,c]=[['#3a7d43','#5aa653','#8fce66'],['#478f48','#72b957','#a6da72'],['#33744a','#4f9c5c','#82c274']][k],g=new T.IcosahedronGeometry(.8,2);poser(g,a,UNI,en(0,0,0),w=>.72+.3*(w.y+.8))
  for(let i=0;i<150;i++){let y=1-(i+.5)/75,q=Math.sqrt(1-y*y),t=i*2.39996,o=new T.Vector3(q*cos(t),y,q*sin(t)),u=new T.Vector3(r()-.5,r()-.5,r()-.5).cross(o).normalize(),w=o.clone().cross(u),L=.2+.09*r(),p=o.clone().multiplyScalar(.8+.17*r()),m=p.clone().addScaledVector(o,.07).toArray(),e=(s,z,h)=>p.clone().addScaledVector(u,s*L).addScaledVector(w,z*L).addScaledVector(o,h).toArray(),f=[e(1.15,0,-.02),e(0,.55,.02),e(-1,0,.03),e(0,-.55,.02)],k_=vers(vers(a,b,r()),c,Math.max(0,.55*y+.35*r())),H=[o,o,o];for(let j=0;j<4;j++){tri(m,f[j],f[(j+1)%4],k_,UNI,H);tri(m,f[(j+1)%4],f[j],k_,UNI,H)}}})
 const feuillage=(p,x,z)=>{for(let k=0;k<50;k++){let b=k*2.4,d=Math.sqrt(k/50)*6.5,y=11.1+3.1*Math.sqrt(Math.max(0,1-(d/7.2)**2))-(k%3)*.75,s=2.15-d*.1+.25*sin(k*5);mettre(p,touffe(k%3),mat,x+cos(b)*d,y,z+sin(b)*d,k*1.3,[s,s*.76,s])}}
 const buisson=(p,x,z,t,i)=>mettre(p,touffe(i%3),mat,x,.45+t*.4,z,i*1.7,[t,t*.8,t])

 // ---------- Cristaux : prismes à six pans, plus clairs vers la pointe
 const prisme=()=>garder('prisme',()=>{let g=new T.LatheGeometry([[0,0],[.34,0],[.5,.16],[.46,.7],[.16,.93],[0,1]].map(q=>new T.Vector2(...q)),6).toNonIndexed(),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>.65)p.setY(i,p.getY(i)+.1*p.getX(i));g.computeVertexNormals();let K=[];for(let i=0;i<p.count;i++){let y=p.getY(i),k=.62+.5*y+(y>.88?.25:0);K.push(k,k,Math.min(1.3,k*1.04))}g.setAttribute('color',new T.Float32BufferAttribute(K,3));return g})

 // ---------- Moulin : meules de foin, clôture, épouvantail, maisonnette de Nola
 const cloture=(p,cle,l)=>pose(p,cle,()=>{let r=graine(23);for(let i=0;i<l.length-1;i++){let [a,b]=[l[i],l[i+1]],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.95)),f=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];for(let k=0;k<n;k++){let [x,z]=f(k/n),[X,Z]=f((k+1)/n);barre('#8a5a38',PLANCHE,[x,-.1,z],[x+.02*r(),.82,z],.065,.055,8);for(let h of [.34,.64])barre(vers('#a9713f','#cf9a62',r()),BOIS,[x,h+.04*r(),z],[X,h+.04*r(),Z],.036,.034,6);if(k===n-1&&i===l.length-2)barre('#8a5a38',PLANCHE,[X,-.1,Z],[X,.82,Z],.065,.055,8)}}},0,.45,0)
 const foin=(p,x,z,ry)=>pose(p,'foin',()=>{let r=graine(29);poser(new T.CylinderGeometry(.48,.48,.72,26,4),'#e0b551',BOIS,en(0,.46,0,0,0,PI/2),w=>.86+.24*h1(Math.round(w.y*9+w.z*7)));for(let e of [-1,1])for(let i=1;i<5;i++)anneau(i%2?'#c9973c':'#f0cd74',e*.362,.46,0,.1*i,.022,0,PI/2);for(let i=0;i<70;i++){let a=r()*6.28,x=(r()-.5)*.7;barre('#f0cd74',UNI,[x,.46+.47*sin(a),.47*cos(a)],[x+.12*(r()-.5),.46+.55*sin(a+.15),.55*cos(a+.15)],.008,.004,3)}},x,.45,z,ry)
 const epouvantail=(p,x,z)=>pose(p,'epouvantail',()=>{barre(NOYER,PLANCHE,[0,-.1,0],[0,1.5,0],.045);barre(NOYER,BOIS,[-.62,1.12,0],[.62,1.12,0],.035);tourne('#4f86a8',UNI,14,[[.24,.55],[.21,.9],[.2,1.18],[.08,1.27],[0,1.27]]);for(let s of [-1,1]){barre('#4f86a8',UNI,[s*.12,1.12,0],[s*.5,1.1,0],.12,.1,9);for(let i=0;i<5;i++)barre('#e9c05c',UNI,[s*.5,1.1,0],[s*.72,1.1+.09*(i-2)*.6,.05*(i%2)],.014,.006,4)}pave('#d9503c',UNI,0,.86,.2,.2,.2,.05);bille('#f1d9a6',0,1.44,0,.34,.36,.32);for(let s of [-1,1])bille('#3b2a20',s*.07,1.47,.15,.045);tourne('#d9a94a',UNI,18,[[0,1.86],[.1,1.84],[.17,1.6],[.36,1.55],[.35,1.53],[0,1.56]]);anneau('#d9503c',0,1.63,0,.17,.022,PI/2)},x,.45,z,.4)
 const maison=(p,cle,o,x,z,ry=0,s=1)=>pose(p,'maison'+cle,()=>cabane(o),x,.45,z,ry,s)

 // ---------- Falaises blanches : aiguilles de craie, nids tressés, longue-vue
 function aiguille(p,x,z,R,h,g){return mettre(p,garder('aiguille'+g,()=>{let f=(u,q)=>{let a=q*2*PI,y=-.4+u*(h+.4)/.86,d;if(u<.86)d=R*(1.32-.62*Math.pow(u/.86,.8)+.16*sin(u*9+g))*(1+.1*sin(a*3+g+u*2)+.09*Math.abs(sin(a*4+u*2+g))+.04*sin(a*11+u*3));else{let w=(u-.86)/.14;y=h+.3*sin(w*PI/2);d=R*(.7+.16*sin(.86*9+g))*(1+.1*sin(a*3+g+2))*Math.sqrt(Math.max(0,1-w*w))}return [cos(a)*d+.12*sin(y*.8+g),y,sin(a)*d+.1*sin(y*.6)]}
  return masse(grille(40,40,f),{...ROC.craie,graine:g,bosse:.42,strates:1.1,creux:.13,couvert:{...ROC.craie.couvert,seuil:.55,bas:1.4,epais:.12}})}),mat,x,.45,z)}
 const perchoir=(p,x,y,z,i)=>pose(p,'perchoir',()=>{let r=graine(67);for(let j=0;j<64;j++){let a=r()*6.28,q=.42+.13*r(),b=a+.5+.4*r(),y=.02+.26*r();barre(vers('#7d5a38','#cda874',r()),UNI,[q*cos(a),y,q*sin(a)],[q*cos(b),y+.08*(r()-.5),q*sin(b)],.022,.012,4)}bille('#8a6a42',0,.05,0,.8,.1,.8);for(let k=0;k<3;k++){bille('#d9edf0',.14*cos(k*2.1),.17,.14*sin(k*2.1),.22,.28,.22);for(let j=0;j<3;j++)bille('#8aa3a6',.14*cos(k*2.1)+.07*cos(j*2),.24,.14*sin(k*2.1)+.07*sin(j*2),.03)}for(let j=0;j<4;j++)barre('#ffffff',UNI,[.4*cos(j*1.7),.2,.4*sin(j*1.7)],[.62*cos(j*1.7+.3),.32,.62*sin(j*1.7+.3)],.02,.004,3)},x,y,z,i)
 const lunette=(p,x,z)=>pose(p,'lunette',()=>{let r=graine(3);for(let i=0;i<9;i++)pave(vers('#9a663e','#cf9a62',r()),BOIS,0,.04,-.62+i*.155,1.3,.07,.145);for(let k=0;k<3;k++){let a=k*2.094+.5;barre(NOYER,PLANCHE,[.42*cos(a),.05,.42*sin(a)],[.05*cos(a),1.1,.05*sin(a)],.045,.035,7);bille(OR,.42*cos(a),.09,.42*sin(a),.1);barre(OR,UNI,[.24*cos(a),.6,.24*sin(a)],[.24*cos(a+2.094),.6,.24*sin(a+2.094)],.014,.014,4)}bille(OR,0,1.14,0,.17);dans(en(0,1.27,0,-.2),()=>{let M=en(0,0,0,PI/2);tourne(OR,UNI,20,[[.0,-.62],[.07,-.62],[.075,-.56],[.06,-.52],[.075,-.5],[.075,-.12]],M);tourne('#7d3f2c',UNI,20,[[.082,-.12],[.09,-.1],[.09,.3],[.082,.32]],M);tourne(OR,UNI,20,[[.09,.3],[.11,.34],[.11,.72],[.135,.74],[.135,.84],[.11,.84],[0,.8]],M);poser(new T.CircleGeometry(.11,18),'#a8e3ee',UNI,en(0,0,.845));for(let y of [-.12,.1,.32,.55])anneau('#f6d27a',0,0,y,.1+(y>.3?.014:-.006),.014)})},x,.45,z)

 // ---------- Bout du Monde : squelette de baleine, conque sur son autel
 const baleine=(p,x,z)=>pose(p,'baleine160',()=>{
  let O1='#fff6e2',O2='#e6d8ba',n=9,r=graine(55),dos=k=>[.12*sin(k*.6),3.95-.024*k*k*1.2,-k*.82],os=(l,r0,r1)=>{for(let i=0;i<l.length-1;i++){let t=i/(l.length-1);barre(vers(O1,O2,.3*r()),UNI,l[i],l[i+1],r0+(r1-r0)*t,r0+(r1-r0)*(t+1/(l.length-1)),8)}}
  for(let k=0;k<n;k++){let c=dos(k),e=1-.055*k;for(let s of [-1,1]){let l=[];for(let j=0;j<=11;j++){let b=j/11;l.push([c[0]+s*(2.95*e*sin(b*PI*.56)),c[1]-(c[1]+.15)*(1-cos(b*PI*.5)),c[2]+.32*sin(b*PI)])}os(l,.15,.055)}}
  for(let k=-1;k<n+5;k++){let c=k<n?dos(k):[dos(n-1)[0],Math.max(.05,dos(n-1)[1]-(k-n+1)*.52),dos(n-1)[2]-(k-n+1)*.42],t=k<n?1-.03*k:.72-.1*(k-n);if(c[2]<-8)continue;poser(new T.CylinderGeometry(.3*t,.3*t,.5*t,14),O1,PIERRE,en(c[0],c[1],c[2],PI/2));for(let e of [-.24,.24])poser(new T.CylinderGeometry(.35*t,.35*t,.08*t,14),O2,UNI,en(c[0],c[1],c[2]+e*t,PI/2));poser(new T.ConeGeometry(.13*t,.62*t,5),O1,UNI,en(c[0],c[1]+.5*t,c[2]-.08,-.3));for(let s of [-1,1])poser(new T.ConeGeometry(.1*t,.5*t,5),O1,UNI,en(c[0]+s*.42*t,c[1]+.06,c[2],0,0,-s*1.45))}
  for(let i=0;i<14;i++)bille(i%2?'#6fae9c':'#9fd2bb',(i%2?1:-1)*(2.75+.2*r()),.04,-.2-i*.42,.45,.16,.42)
 },x,.45,z)
 const conque=()=>garder('conque',()=>{let tours=4.2,n=150,m=22,W=2*PI*tours,A=.158,ray=t=>.56*Math.exp(-A*(W-t)),f=(u,q)=>{let t=u*W,R=ray(t),a=q*2*PI,ouv=doux(.93,1,u),e=R*(1+.055*Math.pow(Math.max(0,sin(t*9)),3))*(1+.4*ouv*Math.max(0,cos(a))),c=R*.86,rr=c+e*cos(a);return [rr*cos(t),-1.75*(R-.28)+e*1.18*sin(a),rr*sin(t)]}
  let dedans=(u,q)=>{let [x,y,z]=f(u,q),t=u*W,R=ray(t),c=R*.86,o=[c*cos(t),-1.75*(R-.28),c*sin(t)],k=u>.995?1:.93;return [o[0]+(x-o[0])*k,o[1]+(y-o[1])*k,o[2]+(z-o[2])*k]}
  return fondre([masse(grille(n,m,f,true,true),{graine:1,couleur:(p,l,c)=>{let R=Math.hypot(p.x,p.z),t=.5+.5*sin(p.y*17+3*bruit(p.x*4,p.y*4,p.z*4));c.set('#fff0dc').lerp(k2.set('#e79a78'),doux(.45,.9,t)*.75).lerp(k2.set('#ffb3a2'),.35*doux(.5,1,R));return c}}),masse(grille(n,m,dedans),{graine:1,couleur:(p,l,c)=>c.set('#ff9f94').lerp(k2.set('#ffe0d0'),doux(.3,1.1,Math.hypot(p.x,p.z)))})])})
 const autel=(p,x,z)=>{pose(p,'autel',()=>{let r=graine(44);for(let [y,w,h] of [[.08,1.35,.2],[.4,1,.48],[.7,1.2,.14]])pave(nuance('#a9b7b0',.94+.1*r()),PIERRE,0,y,0,w,h,w,0,0,0,.04);for(let a=0;a<4;a++)dans(en(0,.4,0,0,a*PI/2),()=>{for(let i=0;i<14;i++){let q=i/14*5.6,b=(i+1)/14*5.6,g=t=>[.028*t*cos(t),.028*t*sin(t),.51];barre('#7fe0e0',UNI,g(q),g(b),.018,.018,4)}});for(let i=0;i<8;i++)bille(i%2?'#6fae9c':'#a9d6bd',.68*cos(i*.8),.05,.68*sin(i*.8),.3,.18,.3);barre('#8a9a94',PIERRE,[0,.76,0],[0,.95,0],.16,.22,10)},x,.45,z);let o=mettre(p,conque(),lisse,x+.05,1.86,z);o.rotation.set(-.5,.7,1.15);return o}
 const eponge=(p,x,z,i)=>pose(p,'eponge'+i%3,()=>{let r=graine(12+i%3*5),k=['#7f9fd8','#b48ad6','#6fc0b8'][i%3];for(let j=0;j<4;j++){let a=j*1.7,q=.2*(j?1:0),h=.35+.5*r();tourne(k,PIERRE,12,[[.07,-.05],[.1,h*.5],[.14,h],[.1,h+.01],[.06,h*.6]],en(q*cos(a),0,q*sin(a),.15*sin(a),0,-.15*cos(a)))}},x,.45,z,i)

 return {arche,recif,caillou,amas,ROC,sol,grain,fleur,ponton,panneau,cabane,cabine,maison,phare,etal,pot,ruche,tonnelle,igloo,floe,traineau,volcan,lave,source,nid,abri,flotte,etoile,coquille,palourde,hamac,transat,colonne,architrave,socle,mosaique,tambour,champignons,rebond,veilleuse,pied,vaisseau,tente,feu,reserve,croix,arbre,feuillage,buisson,prisme,cloture,foin,epouvantail,aiguille,perchoir,lunette,baleine,autel,eponge,mettre,mat,lisse}
})()
