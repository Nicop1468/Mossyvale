// Objets de la carte en détail : portes à planches, maisons du port, coffres, palmiers, colonnes, cristaux,
// montagnes, bûches, cerisiers, dalles, boîte aux lettres, poulailler et nuages.
// Chaque objet est une seule forme peinte sommet par sommet ; les fibres du bois et le grain de la pierre sont calculés sur l'objet lui-même.
const details143=(()=>{
 const T=THREE,PI=Math.PI,UNI=0,BOIS=1,PLANCHE=2,PIERRE=3
 const graine=n=>()=>(n=n*48271%2147483647)/2147483647
 // ---------- Matières
 function matiere(rugosite,o={}){
  let m=new T.MeshStandardMaterial({vertexColors:true,roughness:rugosite,...o})
  m.onBeforeCompile=sh=>{
   sh.vertexShader='attribute float genre143;varying float vG143;varying vec3 vP143;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG143=genre143;vP143=position;')
   sh.fragmentShader=`varying float vG143;varying vec3 vP143;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n143(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}
`+sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float u=vP143.x+vP143.z*.83,y=vP143.y,t=1.;
if(vG143>2.5)t=.84+.2*n143(vec2(u*3.1,y*3.4))+.14*n143(vec2(u*13.,y*15.));
else if(vG143>.5){vec2 q=vG143>1.5?vec2(y,u):vec2(u,y);q.y+=.03*n143(q*vec2(2.6,5.));t=.8+.22*n143(q*vec2(2.1,31.))+.16*n143(q*vec2(4.,74.));}
diffuseColor.rgb*=t;}`)}
  m.customProgramCacheKey=()=>'details143';return m
 }
 const mat=matiere(.86),lisse=matiere(.5),glace=matiere(.24,{emissive:'#3f8fc4',emissiveIntensity:.3}),PEINT={}
 const peinture=c=>PEINT[c]??=matiere(.7,{color:c})
 // ---------- Outils de forme
 let P=[],N=[],K=[],G=[]
 const v=new T.Vector3(),n3=new T.Matrix3(),M0=new T.Matrix4(),col=new T.Color(),a3=new T.Vector3(),b3=new T.Vector3(),n0=new T.Vector3()
 const en=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),typeof s==='number'?new T.Vector3(s,s,s):new T.Vector3(...s))
 function poser(g,c,genre=UNI,M=M0,teinte){
  let q=g.index?g.toNonIndexed():g,p=q.attributes.position,n=q.attributes.normal;n3.getNormalMatrix(M);col.set(c)
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);P.push(v.x,v.y,v.z);let k=teinte?teinte(v,i):1;K.push(col.r*k,col.g*k,col.b*k);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);G.push(genre)}
 }
 function tri(a,b,c,k,genre=UNI,normales){
  a3.set(...b).sub(v.set(...a));b3.set(...c).sub(v);n0.crossVectors(a3,b3).normalize();col.set(k)
  ;[a,b,c].forEach((p,i)=>{P.push(...p);let n=normales?normales[i]:n0;N.push(n.x,n.y,n.z);K.push(col.r,col.g,col.b);G.push(genre)})
 }
 const quatre=(a,b,c,d,k,genre)=>{tri(a,b,c,k,genre);tri(a,c,d,k,genre)}
 function fin(){let g=new T.BufferGeometry();for(let [n,l,t] of [['position',P,3],['normal',N,3],['color',K,3],['genre143',G,1]])g.setAttribute(n,new T.Float32BufferAttribute(l,t));P=[];N=[];K=[];G=[];g.computeBoundingSphere();return g}
 // Pavé aux arêtes adoucies : c'est ce chanfrein qui accroche la lumière.
 function pave(k,genre,x,y,z,w,h,d,rx=0,ry=0,rz=0,e=.018){
  e=Math.min(e,w*.3,h*.3,d*.3);let W=w/2,H=h/2,D=d/2,M=en(x,y,z,rx,ry,rz),t=[],coin=(i,j,l,f)=>[i*(f===0?W:W-e),j*(f===1?H:H-e),l*(f===2?D:D-e)]
  let face=(...l)=>{let c=l.reduce((s,p)=>[s[0]+p[0],s[1]+p[1],s[2]+p[2]],[0,0,0]);for(let i=1;i<l.length-1;i++){let [a,b,q]=[l[0],l[i],l[i+1]];a3.set(...b).sub(v.set(...a));b3.set(...q).sub(v);n0.crossVectors(a3,b3);if(n0.x*c[0]+n0.y*c[1]+n0.z*c[2]<0)[b,q]=[q,b];t.push(...a,...b,...q)}}
  for(let s of [-1,1]){
   face(coin(s,-1,-1,0),coin(s,1,-1,0),coin(s,1,1,0),coin(s,-1,1,0));face(coin(-1,s,-1,1),coin(1,s,-1,1),coin(1,s,1,1),coin(-1,s,1,1));face(coin(-1,-1,s,2),coin(1,-1,s,2),coin(1,1,s,2),coin(-1,1,s,2))
   for(let r of [-1,1]){face(coin(s,r,-1,0),coin(s,r,1,0),coin(s,r,1,1),coin(s,r,-1,1));face(coin(s,-1,r,0),coin(s,1,r,0),coin(s,1,r,2),coin(s,-1,r,2));face(coin(-1,s,r,1),coin(1,s,r,1),coin(1,s,r,2),coin(-1,s,r,2));for(let q of [-1,1])face(coin(s,r,q,0),coin(s,r,q,1),coin(s,r,q,2))}
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(t,3));g.computeVertexNormals();poser(g,k,genre,M)
 }
 const tourne=(k,genre,cotes,pts,M,teinte)=>poser(new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),cotes),k,genre,M,teinte)
 const bille=(k,x,y,z,w,h=w,d=w,M)=>poser(new T.SphereGeometry(.5,...(Math.max(w,h,d)<.06?[6,4]:Math.max(w,h,d)<.2?[9,6]:[14,10])),k,UNI,M?M.clone().multiply(en(x,y,z,0,0,0,[w,h,d])):en(x,y,z,0,0,0,[w,h,d]))
 const barre=(k,genre,a,b,r,r2=r,cotes=8)=>{let A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());poser(new T.CylinderGeometry(r2,r,l,cotes),k,genre,new T.Matrix4().compose(A.addScaledVector(d,l/2),q,new T.Vector3(1,1,1)))}
 const anneau=(k,x,y,z,r,e,rx=0,ry=0,arc=PI*2)=>poser(new T.TorusGeometry(r,e,8,22,arc),k,UNI,en(x,y,z,rx,ry,0))
 const nuance=(c,k)=>'#'+new T.Color(c).multiplyScalar(k).getHexString(),vers=(a,b,k)=>'#'+new T.Color(a).lerp(new T.Color(b),k).getHexString()
 const FER='#454a50',OR='#d9a441',CLOU='#8d8f8c',MIEL='#b8763f',NOYER='#7d4a2c',SOMBRE='#553322'
 const HAUT=new T.Vector3(0,.8,0),cache={},une=(cle,f)=>cache[cle]??=(f(),fin())
 function mettre(p,g,m,x=0,y=0,z=0,ry=0,s=1){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=ry;typeof s==='number'?o.scale.setScalar(s):o.scale.set(...s);o.castShadow=o.receiveShadow=true;p.add(o);return o}

 // ---------- Porte de maison : cinq planches, trois traverses, pentures et heurtoir. L'origine est sur les gonds.
 function porte(p,c,vitre){
  let bois=une('porte'+(vitre?1:0),()=>{
   let r=graine(77);for(let j=0;j<5;j++){let k=nuance('#ffffff',.84+.16*r()),x=.108+j*.216;if(vitre&&j>0&&j<4){pave(k,PLANCHE,x,.6,0,.205,1.2,.082,0,0,0,.022);pave(k,PLANCHE,x,1.79,0,.205,.16,.082,0,0,0,.022)}else pave(k,PLANCHE,x,.935,0,.205,1.87,.082,0,0,0,.022)}
   for(let y of vitre?[.2,1.2,1.73]:[.2,1.66])for(let s of [-1,1])pave('#c4c4c4',BOIS,.54,y,s*.042,1.06,.13,.03)
   if(vitre){pave('#c4c4c4',PLANCHE,.54,1.46,0,.05,.44,.07);pave('#c4c4c4',BOIS,.54,1.46,0,.64,.045,.066)}
  })
  let fer=une('ferrures'+(vitre?1:0),()=>{
   for(let y of vitre?[.2,1.2]:[.2,1.66])for(let s of [-1,1]){pave(FER,UNI,.24,y,s*.062,.46,.055,.016);poser(new T.CylinderGeometry(.05,.05,.016,4),FER,UNI,en(.47,y,s*.062,PI/2));for(let x of [.07,.2,.33])bille(CLOU,x,y,s*.072,.03,.03,.02)}
   barre(FER,UNI,[0,.1,.05],[0,.31,.05],.026);barre(FER,UNI,[0,1.56,.05],[0,1.76,.05],.026)
   for(let s of [-1,1]){pave(OR,UNI,.93,.9,s*.055,.085,.2,.016);bille('#f0c766',.93,.94,s*.105,.092,.092,.085);barre(OR,UNI,[.93,.94,s*.05],[.93,.94,s*.1],.02);pave(SOMBRE,UNI,.93,.85,s*.064,.016,.04,.006)}
   if(vitre)pave('#ffd98a',UNI,.54,1.46,0,.62,.42,.02)
  })
  let a=mettre(p,bois,peinture(c));mettre(p,fer,lisse);return a
 }

 // ---------- Toit à quatre pans couvert de tuiles une à une. W, D : demi-largeurs à l'égout ; f : demi-longueur du faîte.
 function toit(c,W,D,y0,y1,f,rangs=8){
  let r=graine(911),bord=(t,s)=>[(W+(f-W)*t),y0+(y1-y0)*t,D*(1-t)]
  for(let face=0;face<4;face++)for(let i=0;i<rangs;i++){
   let t0=i/rangs-.012,t1=Math.min(1,(i+1)/rangs+.03),[W0,Y0,D0]=bord(Math.max(-.02,t0)),[W1,Y1,D1]=bord(t1),long=face<2,n=long?11:9,dec=i%2?.5:0
   for(let j=0;j<n+(i%2);j++){
    let a=clamp143((j-dec)/n)*2-1,b=clamp143((j+1-dec)/n)*2-1,e=.012,k=nuance(c,.8+.32*r()),pt=(u,w,y,d,h)=>{let s=face%2?-1:1;return long?[u*w,y+h,s*d]:[s*w,y+h,u*d*(1)]}
    if(b-a<.02)continue;let g=.055+.012*r(),A=pt(a+e,W0,Y0,D0,g),B=pt(b-e,W0,Y0,D0,g),C=pt(b-e,W1,Y1,D1,.012),E=pt(a+e,W1,Y1,D1,.012),A2=pt(a+e,W0,Y0,D0,-.02),B2=pt(b-e,W0,Y0,D0,-.02),inv=face===1||face===2
    let q=(a,b,c,d,k)=>inv?quatre(d,c,b,a,k,PIERRE):quatre(a,b,c,d,k,PIERRE);q(A,B,C,E,k);q(A2,B2,B,A,nuance(k,.72));q(A2,A,E,E,nuance(k,.8));q(B,B2,C,C,nuance(k,.8))
   }
  }
  // Un fond plein sous les tuiles : aucun jour entre deux rangs.
  let sous=nuance(c,.62);for(let s of [-1,1]){let a=[-s*W,y0,s*D],b=[s*W,y0,s*D],e=[s*f,y1,0],g=[-s*f,y1,0],h=[s*W,y0,-s*D];quatre(a,b,e,g,sous,PIERRE);tri(b,h,e,sous,PIERRE)}
  let dos=nuance(c,.82);for(let s of [-1,1]){for(let u of [-1,1])for(let i=0;i<7;i++){let [a,b,d]=bord(i/7),[a2,b2,d2]=bord((i+1)/7);barre(dos,PIERRE,[u*a,b+.04,s*d],[u*a2,b2+.04,s*d2],.085,.07,8)}bille(OR,s*f,y1+.17,0,.15,.17,.15)}
  barre(dos,PIERRE,[-f-.06,y1+.04,0],[f+.06,y1+.04,0],.09)
  // Planche de rive et dessous de toit.
  for(let s of [-1,1]){pave(NOYER,BOIS,0,y0-.05,s*(D-.03),W*2,.13,.07);pave(NOYER,BOIS,s*(W-.03),y0-.05,0,.07,.13,D*2)}
  pave('#a87850',BOIS,0,y0-.06,0,W*2-.1,.05,D*2-.1)
 }
 const clamp143=x=>Math.max(0,Math.min(1,x))
 function fenetre(x,y,z,ry,volet,fleurs){
  let M=en(x,y,z,0,ry,0),avant=P.length/3,F=(...a)=>pave(...a)
  F(NOYER,PLANCHE,-.4,0,0,.1,1,.14);F(NOYER,PLANCHE,.4,0,0,.1,1,.14);F(NOYER,BOIS,0,.47,0,.9,.1,.15);F(NOYER,BOIS,0,-.48,.05,1.02,.09,.26)
  F('#2f5a68',UNI,0,0,-.02,.74,.88,.05);for(let s of [-1,1]){tri([s*.36,.42,.012],[s*.1,.42,.012],[s*.36,-.3,.012],'#f3e3c0');tri([s*.36,-.3,.012],[s*.1,.42,.012],[s*.36,.42,.012],'#f3e3c0')}
  tri([-.3,-.36,.01],[-.02,-.36,.01],[.24,.3,.01],'#7fb4bd');F('#f2e2bf',PLANCHE,0,0,.03,.045,.86,.04);F('#f2e2bf',BOIS,0,.06,.03,.72,.045,.04)
  if(volet)for(let s of [-1,1]){for(let j=0;j<3;j++)F(nuance(volet,.9+.07*j),PLANCHE,s*(.56+j*.115),0,.03,.108,.98,.045);for(let u of [-.32,.32])F(nuance(volet,.72),BOIS,s*.675,u,.06,.34,.07,.025);F(FER,UNI,s*.47,.32,.065,.06,.04,.02);F(FER,UNI,s*.47,-.32,.065,.06,.04,.02)}
  if(fleurs){F(MIEL,BOIS,0,-.63,.17,.94,.2,.24);let r=graine(Math.round(x*100+977));for(let j=0;j<13;j++){let u=-.42+j*.07;bille(j%2?'#4f9a48':'#6fb552',u,-.5+.05*r(),.17+.1*(r()-.5),.17,.15,.17);if(j%2)bille(fleurs[j%fleurs.length],u,-.41+.05*r(),.2+.09*(r()-.5),.1,.08,.1)}}
  for(let i=avant;i<P.length/3;i++){v.set(P[i*3],P[i*3+1],P[i*3+2]).applyMatrix4(M);P[i*3]=v.x;P[i*3+1]=v.y;P[i*3+2]=v.z;v.set(N[i*3],N[i*3+1],N[i*3+2]).transformDirection(M);N[i*3]=v.x;N[i*3+1]=v.y;N[i*3+2]=v.z}
 }
 // ---------- Les trois maisons du port : étal, taverne et relais marin
 function port(p,x,z,j){
  mettre(p,une('port'+j,()=>{
   let [mur,volet,tuile,bat]=[['#fbeccb','#2f8f97','#e8704c','#efe2c4'],['#a9d4cf','#e9b44c','#3f7391','#9cc9c4'],['#fdf0d4','#c9563f','#e8704c','#f1e4c8']][j],r=graine(31+j*7)
   pave(mur,PIERRE,0,1.28,0,4.02,2.1,3.32,0,0,0,.03)
   // Soubassement de pierres, plus étroites au-dessus.
   for(let rang=0;rang<2;rang++)for(let [long,ax] of [[4.16,0],[3.46,1]])for(let s of [-1,1]){let n=long>4?8:7,l=long/n;for(let i=0;i<n+rang;i++){let u=-long/2+l*(i+.5-rang*.5),w=l;if(rang&&(i===0||i===n)){w=l/2;u+=i===0?l/4:-l/4}if(!ax&&s>0&&Math.abs(u)<.62)continue;let k=vers('#b9a58a','#d9c6a4',r()),y=.13+rang*.25;ax?pave(k,PIERRE,s*2.05,y,u,.14,.235,w-.02,0,0,0,.03):pave(k,PIERRE,u,y,s*1.7,w-.02,.235,.14,0,0,0,.03)}}
   for(let s of [-1,1])for(let u of [-1,1])pave(NOYER,PLANCHE,s*2,1.38,u*1.65,.2,1.94,.2)
   for(let s of [-1,1]){pave(NOYER,BOIS,0,2.27,s*1.68,4.16,.17,.13);pave(NOYER,BOIS,s*2.03,2.27,0,.13,.17,3.42);for(let u of [-1,1])barre(NOYER,BOIS,[u*1.93,1.72,s*1.7],[u*1.5,2.2,s*1.7],.055,.055,6)}
   toit(tuile,2.62,2.28,2.3,4.02,.55)
   // Porte à cadre de bois, marche et linteau.
   for(let s of [-1,1])pave(NOYER,PLANCHE,s*.57,.98,1.7,.15,1.94,.2);pave(NOYER,BOIS,0,1.96,1.71,1.4,.17,.25)
   for(let i=0;i<5;i++)pave(nuance(volet,.82+.14*r()),PLANCHE,-.4+i*.2,.94,1.69,.19,1.82,.09,0,0,0,.02);for(let y of [.3,1.55]){pave(FER,UNI,-.19,y,1.745,.6,.055,.02);bille(CLOU,.02,y,1.757,.035)}
   pave(OR,UNI,.36,.92,1.742,.08,.18,.016);bille('#f0c766',.36,.95,1.79,.09)
   pave('#cbb692',PIERRE,0,.06,2,1.5,.13,.62,0,0,0,.03)
   fenetre(-1.27,1.3,1.68,0,volet,['#ff8f7a','#fff1c4']);fenetre(1.27,1.3,1.68,0,volet,['#ffcf57','#ff8f7a']);for(let s of [-1,1])fenetre(s*2.02,1.32,0,s*PI/2,volet);
   // Cheminée de brique
   for(let i=0;i<7;i++)pave(i%2?'#b8674a':'#c67a59',PIERRE,1.35,2.95+i*.17,-.75,.5-(i%2)*.02,.165,.5-(i%2)*.02);pave('#8f8478',PIERRE,1.35,4.17,-.75,.64,.12,.64);barre('#7a3f2c',UNI,[1.35,4.2,-.75],[1.35,4.42,-.75],.13,.11,12)
   if(j===0){
    // Store rayé et caisses de poisson.
    for(let i=0;i<14;i++){let u=-1.95+i*.3,k=i%2?'#fff4dc':'#2f8f97';pave(k,UNI,u,2.13,2.12,.296,.035,1,.34,0,0,.01);poser(new T.CylinderGeometry(.148,.148,.03,14,1,false,PI/2,PI),k,UNI,en(u,1.965,2.595,PI/2,0,0))}
    for(let s of [-1,1])barre(NOYER,BOIS,[s*1.98,1.55,1.75],[s*1.98,1.98,2.5],.03)
    for(let s of [-1,1]){for(let q of [-1,1]){pave(MIEL,BOIS,s*1.5,.2,2.03+q*.19,.78,.3,.035);pave(MIEL,BOIS,s*1.5+q*.38,.2,2.03,.035,.3,.4)}pave('#e9f6f8',PIERRE,s*1.5,.27,2.03,.72,.08,.34);for(let i=0;i<4;i++){let u=s*1.5-.27+i*.18,k=s<0?'#8fb3c4':'#f0937a';bille(k,u,.36,2.03,.13,.1,.3);tri([u-.07,.37,2.24],[u+.07,.37,2.24],[u,.37,2.14],k);tri([u+.07,.37,2.24],[u-.07,.37,2.24],[u,.37,2.14],k);bille('#23323a',u+.045,.385,1.93,.024)}}
   }
   if(j===1){
    // Enseigne à la chope, tonneaux.
    barre(FER,UNI,[.98,2.14,1.72],[.98,2.14,2.42],.025);barre(FER,UNI,[.98,1.93,1.74],[.98,2.13,2.05],.016);for(let q of [1.98,2.34])barre(FER,UNI,[.98,2.13,q],[.98,2,q],.01)
    pave(MIEL,PLANCHE,.98,1.77,2.16,.07,.46,.5);for(let s of [-1,1]){pave('#fff4dc',UNI,.98+s*.042,1.74,2.14,.012,.24,.19);pave('#f0b440',UNI,.98+s*.05,1.71,2.14,.012,.15,.15);anneau('#fff4dc',.98+s*.045,1.74,2.28,.06,.016,0,PI/2);bille('#ffffff',.98+s*.048,1.87,2.1,.03,.09,.13);bille('#ffffff',.98+s*.048,1.88,2.18,.03,.09,.13)}
    for(let [u,w] of [[1.62,2.02],[-1.6,2.02]]){tourne('#a8683a',PLANCHE,18,[[0,0],[.2,0],[.27,.16],[.29,.32],[.27,.48],[.2,.64],[.19,.62],[0,.62]],en(u,0,w));for(let [y,q] of [[.12,.26],[.5,.27]])anneau(FER,u,y,w,q,.016,PI/2)}
   }
   if(j===2){
    // Bouée, ancre et filet.
    let M=en(0,2.62,2.23,-.35);poser(new T.TorusGeometry(.23,.075,10,28),'#fff4e2',UNI,M);for(let i=0;i<4;i++)poser(new T.TorusGeometry(.23,.08,10,7,.5),'#d94f3c',UNI,M.clone().multiply(en(0,0,0,0,0,i*PI/2+.5)))
    barre(FER,UNI,[1.72,.12,2.02],[1.62,1,1.86],.035);anneau(FER,1.61,1.07,1.85,.075,.02);barre(FER,UNI,[1.42,.84,1.88],[1.83,.88,1.88],.022);poser(new T.TorusGeometry(.28,.036,8,16,PI),FER,UNI,en(1.69,.42,1.97,0,0,PI));for(let s of [-1,1])poser(new T.ConeGeometry(.07,.17,4),FER,UNI,en(1.69+s*.29,.46,1.97))
    for(let i=0;i<3;i++)anneau('#d9b67a',-1.55,.08+i*.075,2.02,.26-.02*i,.045,PI/2);bille('#e8704c',-1.24,.12,2.18,.22);bille('#ffd05c',-1.86,.12,2.17,.2)
   }
  }),mat,x,0,z)
 }

 // ---------- Coffre au couvercle bombé. L'origine est au sol.
 function coffre(p,x,y,z,accent,s=1){
  mettre(p,une('coffre'+accent,()=>{
   let W=1.05,D=.72,h=.5,r=graine(5)
   for(let i=0;i<3;i++){let k=nuance(MIEL,.84+.2*r()),q=.1+i*.155;for(let u of [-1,1])pave(k,BOIS,0,q+.02,u*(D/2-.03),W-.04,.148,.06);for(let u of [-1,1])pave(nuance(k,.9),BOIS,u*(W/2-.04),q+.02,0,.06,.148,D-.08)}
   pave(SOMBRE,UNI,0,.3,0,W-.12,.42,D-.12)
   // Couvercle : neuf lattes en arc.
   for(let i=0;i<9;i++){let a=(i+.5)/9*PI,k=nuance(MIEL,.88+.2*r()),R=D/2-.015;pave(k,BOIS,0,h+.075+.285*Math.sin(a),-R*Math.cos(a),W-.03,.06,.142,Math.atan2(R*Math.sin(a),.285*Math.cos(a))-PI/2,0,0,.012)}
   for(let u of [-1,1])for(let i=0;i<8;i++){let a=i/8*PI,b=(i+1)/8*PI,q=t=>[u*(W/2-.03),h+.06+.28*Math.sin(t),-(D/2-.03)*Math.cos(t)],c=[u*(W/2-.03),h+.06,0];u>0?tri(c,q(b),q(a),nuance(MIEL,.8),BOIS):tri(c,q(a),q(b),nuance(MIEL,.8),BOIS)}
   // Ferrures dorées, coins et clous.
   for(let u of [-.36,.36]){for(let i=0;i<10;i++){let a=(i+.5)/10*PI,R=D/2+.018;pave(OR,UNI,u,h+.075+.318*Math.sin(a),-R*Math.cos(a),.1,.028,.135,Math.atan2(R*Math.sin(a),.318*Math.cos(a))-PI/2,0,0,.006);if(i%2)bille('#f6d27a',u,h+.075+.337*Math.sin(a),-(R+.017)*Math.cos(a),.035)}
    for(let q of [-1,1]){pave(OR,UNI,u,.29,q*(D/2+.008),.1,.48,.028);for(let y of [.13,.29,.45])bille('#f6d27a',u,y,q*(D/2+.026),.035)}}
   for(let q of [-1,1]){pave(OR,UNI,0,h+.03,q*(D/2+.004),W+.02,.062,.032);pave(OR,UNI,q*(W/2),h+.03,0,.032,.062,D)}
   for(let u of [-1,1])for(let q of [-1,1]){pave(nuance(OR,.92),UNI,u*(W/2-.05),.1,q*(D/2-.05),.13,.16,.13);bille(NOYER,u*(W/2-.07),.025,q*(D/2-.07),.13,.07,.13)}
   pave(OR,UNI,0,.5,D/2+.03,.24,.27,.05,0,0,0,.02);pave(accent,UNI,0,.5,D/2+.056,.16,.18,.03,0,0,0,.02);bille(SOMBRE,0,.525,D/2+.07,.055,.055,.02);pave(SOMBRE,UNI,0,.485,D/2+.072,.022,.07,.01)
   for(let u of [-1,1])poser(new T.TorusGeometry(.1,.018,8,16,PI),FER,UNI,en(u*(W/2+.02),.32,0,0,PI/2,PI))
  }),mat,x,y,z,0,s)
 }

 // ---------- Palmier : tronc annelé et penché, neuf palmes aux folioles effilées
 function palmier(p,x,y,z,ry=0,s=1){
  mettre(p,une('palmier',()=>{
   let r=graine(404),axe=t=>[.42*t*t,2.86*t,.05*Math.sin(t*4)],n=17
   for(let i=0;i<n;i++){let a=axe(i/n),b=axe((i+1)/n),R=.205-.07*i/n;barre(vers('#a36c43','#c79460',(i%2)*.55+.4*r()),PLANCHE,a,[b[0],b[1]+.03,b[2]],R*.86,R*1.08,12)}
   tourne('#96613b',PLANCHE,14,[[.34,-.05],[.27,.05],[.215,.2],[.2,.3]])
   let [X,Y,Z]=axe(1)
   for(let j=0;j<4;j++){let a=j*1.7+.4;bille(j%2?'#6d4327':'#805232',X+.17*Math.sin(a),Y-.13,Z+.17*Math.cos(a),.25,.27,.25)}
   for(let f=0;f<11;f++){
    let a=f*2.4+.3*r(),haut=f>7,L=haut?1.25:1.95+.35*r(),leve=haut?1.05:.36+.3*r(),ca=Math.cos(a),sa=Math.sin(a),vert=vers('#3d8a45','#7fb84a',.15+.7*r()),pt=t=>{let d=L*t*(1-.16*t*t);return [X+ca*d,Y+.04+leve*Math.sin(t*2)*.85-1.12*t*t*t*(haut?.35:1)*L/2,Z+sa*d]}
    for(let i=0;i<8;i++)barre(vers('#b2a850',vert,i/8),UNI,pt(i/8),pt((i+1)/8),.034*(1-i/9),.034*(1-(i+1)/9),5)
    let m=15;for(let i=1;i<=m;i++){let t=.1+.88*i/m,o=pt(t),av=pt(Math.min(1.04,t+.1)),d=[av[0]-o[0],av[1]-o[1],av[2]-o[2]],l=.66*Math.pow(Math.sin(Math.min(1,.12+t*.92)*PI),.62)+.07,k=vers(vert,'#a9cc55',.3*t+.15*r())
     for(let s of [-1,1]){let px=-sa*s,pz=ca*s,q=[o[0]+px*l*.82+d[0]*1.5*l,o[1]-.3*l+d[1]*l,o[2]+pz*l*.82+d[2]*1.5*l],w=.052,b1=[o[0]-ca*w,o[1],o[2]-sa*w],b2=[o[0]+ca*w,o[1],o[2]+sa*w],mi=[(o[0]+q[0])/2+ca*.03,(o[1]+q[1])/2+.05*l+.015,(o[2]+q[2])/2+sa*.03]
      let H=[0,1,2].map(()=>new T.Vector3(px*.45,1,pz*.45).normalize());for(let [u,h,e] of [[b1,mi,b2],[b1,q,mi],[mi,q,b2]]){tri(u,h,e,k,UNI,H);tri(u,e,h,nuance(k,.86),UNI,H)}}}
   }
  }),mat,x,y,z,ry,s)
 }

 // ---------- Colonne cannelée : base moulurée, fût qui s'affine, chapiteau à volutes
 function colonne(p,x,y,z,h){
  const S1='#e0ae78',S2='#efcb95',S3='#b98357'
  mettre(p,une('base',()=>{pave(S3,PIERRE,0,.13,0,1.18,.27,1.18,0,0,0,.04);pave(nuance(S3,1.13),PIERRE,0,.33,0,1.04,.16,1.04,0,0,0,.035);tourne(S1,PIERRE,28,[[.5,.4],[.54,.45],[.54,.51],[.49,.56],[.46,.57],[.45,.6],[.48,.63],[.48,.67],[.43,.7],[.4,.7]])}),mat,x,y,z)
  let fut=une('fut',()=>{let g=new T.CylinderGeometry(.34,.4,1,72,6,true),q=g.attributes.position,m=g.attributes.normal;for(let i=0;i<q.count;i++){let a=Math.atan2(q.getZ(i),q.getX(i)),c=Math.abs(Math.sin(a*6)),k=.905+.095*Math.pow(c,.55),b=1+.02*Math.sin((q.getY(i)+.5)*PI);q.setX(i,q.getX(i)*k*b);q.setZ(i,q.getZ(i)*k*b)}g.translate(0,.5,0);g.computeVertexNormals();poser(g,S1,PIERRE,M0,w=>{let a=Math.atan2(w.z,w.x);return .76+.27*Math.pow(Math.abs(Math.sin(a*6)),.5)})})
  let H=Math.max(.2,h-.42);mettre(p,fut,mat,x,y+.68,z,0,[1,H,1])
  mettre(p,une('chapiteau',()=>{tourne(S2,PIERRE,28,[[.33,-.04],[.39,-.02],[.39,.03],[.35,.05],[.36,.09],[.45,.17],[.52,.2],[.52,.24],[0,.24]]);for(let s of [-1,1]){barre(S2,PIERRE,[s*.5,.2,-.5],[s*.5,.2,.5],.12,.12,16);for(let q of [-1,1]){anneau(S3,s*.5,.2,q*.505,.085,.018);bille(S3,s*.5,.2,q*.505,.07,.07,.04)}}pave(S2,PIERRE,0,.33,0,1.24,.14,1.18,0,0,0,.03);pave(S1,PIERRE,0,.43,0,1.1,.08,1.06,0,0,0,.025)}),mat,x,y+.68+H,z)
 }

 // ---------- Cristaux de glace : prismes à six pans, pointes claires, pied de neige
 function cristaux(p,x,y,z,h,sorte){
  let i=Math.abs(Math.round(x*7+z*3))%3
  mettre(p,une('glace'+sorte+i,()=>{
   let r=graine(60+i*13),[bas,haut]=[['#63bdea','#effcff'],['#86acf2','#f3f7ff']][sorte%2]
   let prisme=(u,w,R,H,inc,sens)=>{let M=en(u,-.06,w,inc*Math.cos(sens),0,-inc*Math.sin(sens)),pt=(j,q,y)=>v.set(q*Math.cos(j*PI/3+u),y,q*Math.sin(j*PI/3+u)).applyMatrix4(M).toArray(),pointe=v.set(R*.2,H,0).applyMatrix4(M).toArray()
    for(let j=0;j<6;j++){let e=H*(.7+.09*Math.sin(j*2+u*9)),e2=H*(.7+.09*Math.sin((j+1)*2+u*9));if(j===5)e2=H*(.7+.09*Math.sin(u*9))
     let k=.86+.2*r(),b=nuance(bas,k),m=nuance(vers(bas,haut,.55),k);for(let [y0,y1,z0,z1,c0] of [[0,.34,0,.34,b],[.34,1,.34,1,m]])quatre(pt(j,R*(1+.12*z0),e*y0),pt(j,R*(1+.12*z1),e*y1),pt(j+1,R*(1+.12*z1),e2*y1),pt(j+1,R*(1+.12*z0),e2*y0),c0)
     tri(pt(j,R*1.12,e),pointe,pt(j+1,R*1.12,e2),nuance(haut,.86+.14*r()))}}
   prisme(0,0,.2,1,.06,1);for(let j=0;j<5;j++){let a=j*1.257+r()*.5;prisme(.25*Math.sin(a),.25*Math.cos(a),.085+.06*r(),.34+.34*r(),.3+.22*r(),a)}
  }),glace,x,y,z,i,[1,h,1])
  mettre(p,une('neige',()=>{let r=graine(8);for(let j=0;j<8;j++){let a=j*.785;bille(j%2?'#f4fbff':'#dcecf6',.36*Math.sin(a),.02,.36*Math.cos(a),.4+.14*r(),.2+.08*r(),.4+.1*r())}}),mat,x,y,z)
 }

 // ---------- Montagnes : arêtes, éboulis et neige accrochée aux pentes. Hauteur 1, rayon .5, base en y=0.
 function montagne(p,x,y,z,w,h,d,roche,neige='#f7fcff',limite=.52){
  let i=Math.abs(Math.round(x*5+z*11))%4
  roche150.montagne(mettre(p,une('mont'+roche+i,()=>{
   let r=graine(700+i*31),ph=[0,1,2,3,4].map(()=>r()*6.28),A=40,R=13,H=[],pt=(j,k)=>{let a=(j%A)/A*2*PI,t=k/R,arete=.5+.5*Math.cos(a*5+ph[0]+Math.sin(t*5+ph[1])*.55),fine=.5+.5*Math.sin(a*11+ph[2]+t*7),q=Math.pow(1-t,.86)*.5*(1-.3*(1-arete)*(1-t*.5)-.1*fine)+.004;return [q*Math.cos(a)+.07*t*Math.sin(ph[3]),Math.min(1,t*(1-.05*(1-arete))+.028*Math.sin(a*9+ph[4]+k*1.7)*(k&&k<R?1:0)),q*Math.sin(a)+.07*t*Math.cos(ph[3])]}
   for(let k=0;k<R;k++)for(let j=0;j<A;j++)for(let f of [[pt(j,k),pt(j,k+1),pt(j+1,k+1)],[pt(j,k),pt(j+1,k+1),pt(j+1,k)]]){
    a3.set(...f[1]).sub(v.set(...f[0]));b3.set(...f[2]).sub(v);n0.crossVectors(a3,b3).normalize();let y=(f[0][1]+f[1][1]+f[2][1])/3,m=y+.2*(n0.y-.35)+.09*Math.sin(j*1.3+ph[1])+.06*(r()-.5)
    tri(...f,m>limite?nuance(neige,.93+.07*r()):vers(nuance(roche,.8+.26*r()),neige,Math.max(0,.24*(m-limite+.16)/.16)),m>limite?UNI:PIERRE,m>limite&&[0,1,2].map(()=>n0.clone().multiplyScalar(.45).add(HAUT).normalize()))}
  }),mat,x,y,z,0,[w,h,d]))
 }

 // ---------- Bûche : écorce crevassée, cernes au bout, mousse et champignons. Longueur 1.16 selon x.
 function buche(p,x,y,z,l=1.16,d=.46,ry=0,rz=0){
  let o=mettre(p,une('buche',()=>{
   let n=26,r=graine(19),ray=(j,u)=>.5*(1+.07*Math.sin(j*4.1+u*3)+.045*Math.sin(j*9.7+u*7)),pt=(j,u)=>{let a=(j%n)/n*2*PI,q=ray(j%n,u);return [u-.5,q*Math.sin(a),q*Math.cos(a)]}
   for(let i=0;i<7;i++)for(let j=0;j<n;j++){let c=nuance(j%2?'#74472b':'#91603b',.85+.28*r()),h=Math.sin((j+.5)/n*2*PI);if(h>.62&&Math.sin(i*1.9+j)>-.1)c=vers('#5d8f3c','#8ab84e',r());quatre(pt(j,i/7),pt(j,(i+1)/7),pt(j+1,(i+1)/7),pt(j+1,i/7),c,BOIS)}
   for(let s of [0,1])for(let k=0;k<6;k++)for(let j=0;j<n;j++){let c=k===5?'#6d4229':k%2?'#d9a765':'#f0cb8b',q=(j,f)=>{let a=(j%n)/n*2*PI,R=ray(j%n,s)*f;return [s-.5+(s?1:-1)*.006*(1-f),R*Math.sin(a),R*Math.cos(a)]},a=q(j,k/6),b=q(j+1,k/6),e=q(j+1,(k+1)/6),g=q(j,(k+1)/6);s?quatre(a,g,e,b,c):quatre(b,e,g,a,c)}
   // Un moignon de branche.
   barre('#7d4f31',BOIS,[.16,.3,.2],[.24,.72,.42],.13,.11,10);barre('#eac184',UNI,[.24,.72,.42],[.241,.725,.423],.1,.1,10)
   for(let [u,h] of [[-.28,.24],[-.2,.17],[-.34,.14]]){barre('#fff0d8',UNI,[u,.42,-.16],[u,.45+h,-.17],.03,.026);poser(new T.SphereGeometry(.5,12,6,0,7,0,PI/2),'#d9694a',UNI,en(u,.43+h,-.17,0,0,0,[.17,.2,.32]))}
  }),mat,x,y,z,ry,[l,d,d]);o.rotation.z=rz;return o
 }

 // ---------- Cerisier en fleurs : branches, boules de pétales, tapis rose au pied
 function cerisier(p){
  mettre(p,une('cerisier',()=>{
   let r=graine(233),t=[];barre('#8a5a40',PLANCHE,[0,-.05,0],[.05,.75,0],.2,.14,10);barre('#8a5a40',PLANCHE,[.05,.72,0],[-.02,1.5,.03],.145,.1,10);for(let j=0;j<5;j++){let a=j*1.257;barre('#7c4f38',PLANCHE,[0,.04,0],[.32*Math.sin(a),-.04,.32*Math.cos(a)],.09,.03,6)}
   for(let j=0;j<6;j++){let a=j*1.047+.3,q=j<5?.6:0,y=j<5?1.62+.16*(j%3):2.35,X=q*Math.sin(a),Z=q*Math.cos(a);if(j<5)barre('#7c4f38',PLANCHE,[0,1.05+.1*j,0],[X*.9,y,Z*.9],.075,.045,7);t.push([X,y,Z,j<5?.56+.06*(j%2):.62])}
   for(let [X,Y,Z,R] of t){
    let g=new T.IcosahedronGeometry(R*.82,2),q=g.attributes.position;for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i);let k=1+.09*Math.sin(v.x*9+X)*Math.sin(v.y*8)*Math.sin(v.z*9);q.setXYZ(i,v.x*k,v.y*k,v.z*k)}for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i).normalize();g.attributes.normal.setXYZ(i,v.x,v.y,v.z)}
    poser(g,'#e58fa3',UNI,en(X,Y,Z),w=>.8+.24*clamp143((w.y-Y+R)/(2*R)))
    for(let j=0;j<170;j++){let y=1-(j+.5)/85,a=j*2.39996,e=Math.sqrt(1-y*y),o=new T.Vector3(e*Math.cos(a),y,e*Math.sin(a)),u=new T.Vector3(r()-.5,r()-.5,r()-.5).cross(o).normalize(),w=o.clone().cross(u),L=.12+.06*r(),c=o.clone().multiplyScalar(R*(.8+.16*r())).add(v.set(X,Y,Z)),H=[o,o,o],k=['#ffc2cf','#ffd9df','#f7a3b5','#fff0ee'][Math.floor(r()*4)],b=c.clone().addScaledVector(o,.05)
     let s=[[1,0],[0,1],[-1,0],[0,-1]].map(([m,n])=>b.clone().addScaledVector(u,m*L*.78).addScaledVector(w,n*L*.4).addScaledVector(o,.05*r()).toArray()),m=c.toArray()
     for(let i=0;i<4;i++){let f=s[i],h=s[(i+1)%4];tri(m,f,h,k,UNI,H);tri(m,h,f,k,UNI,H)}}
   }
   for(let j=0;j<46;j++){let a=j*2.4,q=.2+1.05*Math.sqrt(r()),X=q*Math.sin(a),Z=q*Math.cos(a),e=.05+.04*r(),h=.03;quatre([X-e,h,Z],[X,h+.01,Z+e],[X+e,h,Z],[X,h+.02,Z-e],r()<.5?'#ffc9d4':'#ffe4e6')}
  }),mat)
 }

 // ---------- Dalle de jardin aux bords arrondis, jamais deux fois tournée pareil
 function dalle(p,x,y,z,w,d,i){
  mettre(p,une('dalle'+i%3,()=>{
   let r=graine(90+i%3*17),n=18,q=[];for(let j=0;j<n;j++)q.push(.5*(.86+.14*r()));let L=(j,k,y)=>{let a=(j%n)/n*2*PI,c=(q[j%n]*2+q[(j+1)%n]+q[(j+n-1)%n])/4*k;return [c*Math.cos(a),y,c*Math.sin(a)]},c=['#d8c7a6','#cdbb9d','#e2d3b4'][i%3]
   for(let j=0;j<n;j++){for(let [a,b,ya,yb,k] of [[1,.99,-.6,.2,.7],[.99,.9,.2,.5,.95]])quatre(L(j,a,ya),L(j,b,yb),L(j+1,b,yb),L(j+1,a,ya),nuance(c,k),PIERRE);tri([0,.5,0],L(j+1,.9,.5),L(j,.9,.5),c,PIERRE)}
  }),mat,x,y,z,i*2.1,[w,.12,d])
 }
 // ---------- Boîte aux lettres
 function lettres(p,x,y,z){
  mettre(p,une('lettres',()=>{
   pave(MIEL,PLANCHE,0,.52,0,.15,1.08,.15,0,0,0,.03);barre(MIEL,BOIS,[0,.72,0],[0,1,.24],.035);pave('#c9b99a',PIERRE,0,.03,0,.42,.1,.42,0,0,0,.03);pave(MIEL,BOIS,0,1.06,0,.6,.06,.66)
   let W=.27,D=.32,R='#d9573f',q=[];for(let i=0;i<=12;i++){let a=i/12*PI;q.push([W*Math.cos(a),1.36+W*Math.sin(a)])}q=[[W,1.09],...q,[-W,1.09]]
   for(let i=1;i<q.length;i++){let [a,b]=q[i-1],[c,d]=q[i];quatre([a,b,D],[a,b,-D],[c,d,-D],[c,d,D],nuance(R,i===1||i===q.length-1?.9:1.04))}
   for(let s of [-1,1])for(let i=1;i<q.length-1;i++){let a=[...q[0],s*D],b=[...q[i],s*D],c=[...q[i+1],s*D];s>0?tri(a,b,c,nuance(R,.86)):tri(a,c,b,nuance(R,.86))}
   for(let i=2;i<q.length-1;i++)barre('#f3d9a4',UNI,[...q[i-1],D],[...q[i],D],.017,.017,6);for(let s of [-1,1])barre('#f3d9a4',UNI,[s*W,1.09,D],[s*W,1.36,D],.017,.017,6);barre('#f3d9a4',UNI,[-W,1.1,D],[W,1.1,D],.017,.017,6)
   pave('#fff4dc',UNI,0,1.27,D+.01,.36,.17,.02);tri([-.16,1.34,D+.024],[0,1.25,D+.024],[.16,1.34,D+.024],'#e4cfa4');pave(SOMBRE,UNI,0,1.46,D+.006,.3,.035,.02);bille(OR,0,1.4,D+.02,.05)
   pave(OR,UNI,W+.025,1.42,.05,.022,.32,.045);pave('#ffcf57',UNI,W+.03,1.53,-.03,.022,.13,.2)
  }),lisse,x,y,z)
 }
 // ---------- Poulailler sur pilotis
 function poulailler(p,x,y,z){
  mettre(p,une('poulailler',()=>{
   let r=graine(66),mur='#e0964f';for(let s of [-1,1])for(let q of [-1,1])pave(NOYER,PLANCHE,s*.92,.72,q*.66,.15,1.5,.15)
   for(let s of [-1,1]){for(let j=0;j<11;j++){let u=-.9+j*.18,porte=s>0&&Math.abs(u)<.3;pave(nuance(mur,.84+.24*r()),PLANCHE,u,porte?1.6:1.14,s*.72,.17,porte?.42:1.3,.07);let h=.86*(1-Math.abs(u)/1.02);if(h>.06)pave(nuance(mur,.8+.24*r()),PLANCHE,u,1.79+h/2,s*.72,.17,h,.07)}for(let j=0;j<8;j++)pave(nuance(mur,.82+.24*r()),PLANCHE,s*.95,1.14,-.6+j*.171,.07,1.3,.162)}
   pave(SOMBRE,UNI,0,.97,.68,.62,.88,.04);pave(NOYER,BOIS,0,.5,0,2,.1,1.5);pave(NOYER,BOIS,0,1.42,.77,.78,.09,.06);for(let s of [-1,1])pave(NOYER,PLANCHE,s*.35,.97,.77,.08,.9,.06)
   for(let s of [-1,1])for(let i=0;i<5;i++)for(let j=0;j<7;j++){let t=(i+.5)/5,u=1.22*(1-t);pave(nuance('#2f8576',.84+.28*r()),PLANCHE,s*u,1.72+1*t,-.95+(j+.5)*.272,.35,.05,.262,0,0,-s*.69,.012)}
   barre(NOYER,BOIS,[0,2.77,-1],[0,2.77,1],.06);anneau('#fff0cf',0,2.12,.77,.15,.03);poser(new T.CylinderGeometry(.13,.13,.02,18),'#5b3a2a',UNI,en(0,2.12,.76,PI/2))
   pave(MIEL,BOIS,0,.27,1.36,.6,.07,1.36,.39,0,0);for(let i=0;i<6;i++)pave(NOYER,BOIS,0,.505-.082*i,.86+.2*i,.6,.035,.05,.39)
   for(let j=0;j<9;j++)barre(j%2?'#e9c56b':'#d4a94c',UNI,[-.26+j*.065,.55,.72],[-.3+j*.075+.05*r(),.6+.05*r(),.95],.014,.01,4)
  }),mat,x,y,z)
 }

 // ---------- Nuages : cumulus à base plate, gonflés vers le haut
 function nuages(p,m){
  let r=graine(1201),l=[]
  for(let i=0;i<13;i++){
   let a=i*2.4,X=33*Math.cos(a),Y=9.2+4*Math.sin(i*1.37),Z=33*Math.sin(a),t=.85+.45*r(),n=9+Math.floor(r()*4)
   for(let j=0;j<n;j++){let u=(j+.5)/n*2-1,q=Math.pow(1-u*u*.86,.6),R=(1.5+1.5*q*(.62+.5*r()))*t,lx=u*5.6*t,lz=(r()-.5)*2.6*t,ly=R*.34;l.push([X-Math.sin(a)*lx+Math.cos(a)*lz,Y+ly,Z+Math.cos(a)*lx+Math.sin(a)*lz,R*2.1,R*1.62,R*2,Y])}
   for(let j=0;j<4;j++){let u=(r()-.5)*1.1,R=(1.2+.8*r())*t;l.push([X-Math.sin(a)*u*4*t,Y+(1.9+.7*r())*t,Z+Math.cos(a)*u*4*t,R*2,R*1.8,R*2,Y])}
  }
  let g=new T.SphereGeometry(.5,18,11),o=new T.InstancedMesh(g,m,l.length),base=new Float32Array(l.length*2);l.forEach(([x,y,z,w,h,d,b],i)=>{o.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));base[i*2]=b;base[i*2+1]=i*1.7})
  g.setAttribute('base143',new T.InstancedBufferAttribute(base,2));o.castShadow=o.receiveShadow=false;p.add(o)
 }
 // Construit f, puis déplace d'un bloc tout ce qu'elle vient d'ajouter.
 function dans(M,f){
  let a=P.length/3;f();let b=P.length/3,q=new T.Matrix3().getNormalMatrix(M)
  for(let i=a;i<b;i++){v.set(P[i*3],P[i*3+1],P[i*3+2]).applyMatrix4(M);P[i*3]=v.x;P[i*3+1]=v.y;P[i*3+2]=v.z;v.set(N[i*3],N[i*3+1],N[i*3+2]).applyMatrix3(q).normalize();N[i*3]=v.x;N[i*3+1]=v.y;N[i*3+2]=v.z}
 }
 return {outils:{poser,tri,quatre,pave,tourne,bille,barre,anneau,en,fin,une,mettre,nuance,vers,graine,mat,lisse,FER,OR,MIEL,NOYER,SOMBRE,UNI,BOIS,PLANCHE,PIERRE,dans},porte,peinture,port,coffre,palmier,colonne,cristaux,montagne,buche,cerisier,dalle,lettres,poulailler,nuages}
})()
