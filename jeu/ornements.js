// Petites choses qu'on voit de près : fleurs à pétales, touffes de feuilles, fougères, rochers taillés, blé, nénuphars,
// fruits et cageots, stores à festons, rideaux, lierre, moulin, terrasse du café.
// Les formes simples prennent la couleur qu'on leur donne ; les objets complets sont peints sommet par sommet, comme dans details.js.
const ornements144=(()=>{
 const T=THREE,PI=Math.PI,{poser,tri,quatre,pave,tourne,bille,barre,anneau,en,fin,une,mettre,nuance,vers,graine,mat,lisse,FER,OR,MIEL,NOYER,SOMBRE,UNI,BOIS,PLANCHE,PIERRE}=details143.outils
 // ---------- Formes d'une seule couleur, dans une boîte de côté 1
 function forme(f){let P=[],N=[],I=[];f((p,n)=>{P.push(...p);let l=Math.hypot(...n)||1;N.push(n[0]/l,n[1]/l,n[2]/l);return P.length/3-1},(...t)=>I.push(...t));let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);g.computeBoundingSphere();return g}
 // Un pétale en coque : pied, deux flancs, pointe. Visible des deux côtés.
 function petale(s,t,a,r0,y0,r1,y1,w,creux=.05){
  let c=Math.cos(a),n=Math.sin(a),pt=(r,y,u)=>[r*c-u*n,y,r*n+u*c],rm=r0+(r1-r0)*.62,ym=y0+(y1-y0)*.55-creux,N=[c*(y1-y0)*-.6,1,n*(y1-y0)*-.6]
  let q=[pt(r0,y0,0),pt(rm,ym+creux*1.3,-w),pt(r1,y1,0),pt(rm,ym+creux*1.3,w),pt(rm,ym,0)]
  let h=q.map((p,i)=>s(p,i===1?[N[0]+n*.45,1,N[2]-c*.45]:i===3?[N[0]-n*.45,1,N[2]+c*.45]:N))
  for(let [i,j] of [[0,1],[1,2],[2,3],[3,0]])t(h[4],h[j],h[i],h[4],h[i],h[j])
 }
 const marguerite=forme((s,t)=>{for(let i=0;i<9;i++)petale(s,t,i*PI*2/9+.1,.08,.1+.02*(i%2),.5,.16+.04*(i%2),.135,.03)})
 const dahlia=forme((s,t)=>{for(let [n,r,y0,y1,w,d] of [[8,.5,-.12,.0,.17,0],[7,.4,-.02,.24,.15,.4],[5,.24,.1,.44,.12,.8]])for(let i=0;i<n;i++)petale(s,t,i*PI*2/n+d,.05,y0,r,y1,w,.05)})
 const tulipe=forme((s,t)=>{for(let k=0;k<2;k++)for(let i=0;i<3;i++){let a=i*PI*2/3+k*PI/3,c=Math.cos(a),n=Math.sin(a),R=k?.3:.34,pt=(r,y,u)=>[r*c-u*n,y,r*n+u*c],q=[pt(.05,-.5,0),pt(R*.86,-.1,-.25),pt(R*.8,.5+.04*k,0),pt(R*.86,-.1,.25),pt(R*1.16,-.12,0)],h=q.map(p=>s(p,[p[0],.25,p[2]]));for(let [i,j] of [[0,1],[1,2],[2,3],[3,0]])t(h[4],h[j],h[i],h[4],h[i],h[j])}})
 const lotus=forme((s,t)=>{for(let [n,r,y1,w,d] of [[8,.5,.02,.16,0],[7,.4,.28,.14,.4],[5,.24,.48,.11,.2]])for(let i=0;i<n;i++)petale(s,t,i*PI*2/n+d,.04,-.4,r,y1,w,.07)})
 // Touffe : onze feuilles qui partent du pied et retombent.
 const pousse=forme((s,t)=>{let r=graine(41);for(let i=0;i<12;i++){let a=i*2.4,h=i<5?.92+.1*r():.55+.3*r(),l=i<5?.2+.14*r():.4+.12*r(),w=.085+.03*r(),c=Math.cos(a),n=Math.sin(a),pt=(d,y,u)=>[d*c-u*n,y-.5,d*n+u*c],q=[pt(.03,0,-w*.5),pt(.03,0,w*.5),pt(l*.62,h*.68,-w),pt(l*.62,h*.68,w),pt(l*1.05,h*(i<5?1:.86),0)],b=q.map((p,i)=>s(p,[c*.5,.75,n*.5]));for(let [x,y,z] of [[0,1,2],[1,3,2],[2,3,4]])t(b[x],b[y],b[z],b[x],b[z],b[y])}})
 // Fronde de fougère, couchée le long de z.
 const fronde=forme((s,t)=>{for(let c of [-1,1])for(let i=0;i<9;i++){let u=i/9,z=-.48+u*.9,w=.5*Math.pow(Math.sin(Math.min(1,.22+u*.9)*PI),.7)+.05,arc=.42*Math.sin(u*2.6)-.1,q=[s([0,arc,z],[c*.2,1,0]),s([0,arc+.03,z+.105],[c*.2,1,0]),s([c*w,arc-.3,z+.15],[c*.5,1,.2])];t(...q,q[0],q[2],q[1])}})
 // Rocher : une pierre taillée par quelques plans, arêtes émoussées et couches creusées par le vent. D'autant plus fin qu'il est gros.
 function roche(detail,g0,plans=11,strates=0,plante=false){
  let g=new T.IcosahedronGeometry(.5,detail),p=g.attributes.position,r=graine(g0),pl=[],u=new T.Vector3(),cle=new Map(),P=[],I=[],F=[]
  for(let i=0;i<plans;i++){let y=1-(i+.5)/plans*2,a=i*2.4+r()*1.1,q=Math.sqrt(1-y*y);pl.push([new T.Vector3(q*Math.cos(a),y+.3*(r()-.5),q*Math.sin(a)).normalize(),.34+.14*r()])}
  for(let i=0;i<p.count;i++){
   u.fromBufferAttribute(p,i).normalize();let k_=[u.x,u.y,u.z].map(v=>v.toFixed(3)).join()
   if(!cle.has(k_)){
    let m0=pl[0][0],f0=0;for(let [m,d] of pl)if(m.dot(u)/d>f0){f0=m.dot(u)/d;m0=m}F.push(plante&&u.y<-.1?new T.Vector3(m0.x,0,m0.z).normalize():m0)
    let portee=u=>{let s=0;for(let [m,d] of pl){let c=m.dot(u);if(c>.05)s+=Math.pow(c/d,80)}return Math.min(.55,Math.pow(s,-1/80))},e=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
    let R=portee(u),y=u.y*R,q=Math.hypot(u.x,u.z)
    // Les gros rochers sont plantés : sous leur ceinture, ils descendent droit au lieu de se refermer.
    if(plante&&u.y<-.1&&q>.02){let w=new T.Vector3(u.x/q,-.1,u.z/q).normalize(),f=portee(w),k=e((1+u.y)/.22);cle.set(k_,P.length/3);P.push(w.x*f*k,Math.min(y,-.1*f-.36*e((-u.y-.1)/.5)),w.z*f*k);I.push(cle.get(k_));continue}
    if(strates){let f=(y+.05*Math.sin(u.x*4+g0)+.04*Math.sin(u.z*5))*strates+g0,t=f-Math.floor(f);R*=1-(.06*e((t-.55)/.2)*(1-e((t-.84)/.14))+.03*Math.sin(Math.floor(f)*2.7))*Math.sqrt(Math.max(0,1-u.y*u.y))}
    cle.set(k_,P.length/3);P.push(u.x*R,y,u.z*R)}
   I.push(cle.get(k_))}
  g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  // Le méplat dominant donne sa lumière à chaque sommet : des faces franches.
  let n=g.attributes.normal;for(let i=0;i<F.length;i++){u.fromBufferAttribute(n,i).lerp(F[i],detail>1?.62:.3).normalize();n.setXYZ(i,u.x,u.y,u.z)}
  g.computeBoundingSphere();return g
 }
 const galet=roche(1,3),caillou=[roche(2,11),roche(2,29)],bloc=[roche(4,71,12,4,true),roche(4,83,13,3.4,true)],rocher=[roche(6,5,12,5,true),roche(6,17,13,4.4,true),roche(6,43,14,5.6,true)]
 // Feston de store : une languette arrondie, légèrement bombée.
 const feston=forme((s,t)=>{for(let c of [1,-1]){let m=s([0,.12,c*.3],[0,0,c]),b=[s([-.5,.5,c*.16],[-.3,0,c]),...Array.from({length:11},(_,i)=>{let a=PI+i/10*PI;return s([.5*Math.cos(a),.12+.62*Math.sin(a),c*.1],[Math.cos(a)*.6,Math.sin(a)*.6,c])}),s([.5,.5,c*.16],[.3,0,c])];for(let i=0;i<b.length;i++){let j=(i+1)%b.length;c>0?t(m,b[i],b[j]):t(m,b[j],b[i])}}})
 // Pomme : creusée en haut et en bas.
 const pomme=new T.LatheGeometry([[0,-.4],[.14,-.47],[.3,-.42],[.45,-.18],[.5,.08],[.44,.33],[.28,.47],[.12,.45],[.03,.36],[0,.34]].map(([r,y])=>new T.Vector2(r,y)),14)
 // Feuille de nénuphar fendue, au bord relevé.
 const nenuphar=forme((s,t)=>{let c=s([0,.1,0],[0,1,0]),n=20,b=[],h=[];for(let i=0;i<=n;i++){let a=.22+i/n*(PI*2-.44),x=Math.cos(a),z=Math.sin(a);b.push(s([.43*x,.2,.43*z],[-x*.1,1,-z*.1]));h.push(s([.5*x,.5+.3*Math.sin(i*1.9),.5*z],[-x*.6,1,-z*.6]))}for(let i=0;i<n;i++)t(c,b[i+1],b[i],b[i],b[i+1],h[i+1],b[i],h[i+1],h[i])})
 const pose=(p,g,c,x,y,z,w,h,d)=>mesh(p,g,c,x,y,z,w,h,d)
 // Une fleur à la place d'une boule : mêmes arguments, l'espèce dépend de l'endroit.
 function fleur(p,c,x,y,z,w,h=w,d=w,penche=.35,espece){
  let k=espece??Math.abs(Math.floor(x*37.1+z*53.7+y*11))%5,g=k<2?marguerite:k<4?dahlia:tulipe,t=(k<4?1.5:1.12)*Math.max(w,d),a=x*9.7+z*5.3
  let o=pose(p,g,c,x,y,z,t,k<4?t*.8:t*1.2,t);o.rotation.order='YXZ';o.rotation.set(penche*(.6+.4*Math.sin(a)),k<4?.5*Math.sin(a*1.7):a,0)
  if(k<2){let q=mesh(p,ball,c==='#ffb632'||c==='#ffdf79'||c==='#ffce52'?'#9a5a2b':gold,0,0,0,t*.3,t*.2,t*.3);q.position.set(0,.14*.8*t,0).applyEuler(o.rotation).add(o.position);q.rotation.copy(o.rotation)}
  return o
 }
 const fruit=(p,c,x,y,z,w,h=w,d=w)=>{let o=pose(p,pomme,c,x,y,z,w,h,d);o.rotation.set(.35*Math.sin(x*31),x*17+z*9,.35*Math.cos(z*29));return o}
 const volant=(p,c,x,y,z,w,h,d)=>pose(p,feston,c,x,y,z,w,h,Math.min(d,.1))

 // ---------- Blé : neuf tiges penchées, épis à grains et barbes. Hauteur 1.
 function ble(p,x,y,z,i,s=1){
  mettre(p,une('ble'+i%3,()=>{
   let r=graine(300+i%3*17);for(let j=0;j<9;j++){
    let a=j*2.4,q=.05+.07*Math.sqrt(j),X=q*Math.cos(a),Z=q*Math.sin(a),h=.56+.16*r(),L=.12+.16*r(),b=a+r()-.5,cx=Math.cos(b),cz=Math.sin(b),t=vers('#d9a63c','#f3cf6b',r()),m=[X+cx*L*.45,h*.62,Z+cz*L*.45],e=[X+cx*L,h,Z+cz*L]
    for(let [A,B] of [[[X,-.04,Z],m],[m,e]])barre(vers('#a9a24a',t,.5),UNI,A,B,.011,.009,3)
    let l=[X-cx*.16,.27+.1*r(),Z-cz*.16],w=.022;tri([X-cz*w,.05,Z+cx*w],[X+cz*w,.05,Z-cx*w],l,'#b9ad4f');tri([X+cz*w,.05,Z-cx*w],[X-cz*w,.05,Z+cx*w],l,'#a89d45')
    let d=[cx*.45,.85,cz*.45],n=Math.hypot(...d);d=d.map(v=>v/n)
    for(let k=0;k<4;k++)poser(new T.OctahedronGeometry(.5,0),nuance(t,.88+.07*k),UNI,en(e[0]+d[0]*(.03+k*.052),e[1]+d[1]*(.03+k*.052),e[2]+d[2]*(.03+k*.052),0,a+k*.8,0,[.088-.008*k,.09,.088-.008*k]))
    for(let k=0;k<3;k++){let o=[e[0]+d[0]*.17,e[1]+d[1]*.17,e[2]+d[2]*.17],u=k*2.1+a;barre('#f6de93',UNI,o,[o[0]+d[0]*.15+.05*Math.cos(u),o[1]+.14,o[2]+d[2]*.15+.05*Math.sin(u)],.004,.001,3)}
   }}),mat,x,y,z,i*1.7,s)
 }

 // ---------- Cageot de fruits à claire-voie. L'origine est au sol ; w sur x, d sur z.
 function cageot(p,x,y,z,quoi,ry=0,s=1){
  mettre(p,une('cageot'+quoi,()=>{
   let r=graine(51),W=1.02,D=.72,H=.36,[cs,forme]={pommes:[['#d8402f','#c9362c','#e2603a'],'p'],oranges:[['#f29a2e','#f6ab3c','#ea8a22'],'o'],salades:[['#7dba4b','#94cc57','#68a83f'],'s'],aubergines:[['#6b3a7c','#5a2f6d','#7d468f'],'a']}[quoi]
   for(let u of [-1,1])for(let v of [-1,1])pave(NOYER,PLANCHE,u*(W/2-.035),H/2+.02,v*(D/2-.035),.075,H+.05,.075)
   for(let i=0;i<3;i++){let k=nuance('#c98a4d',.86+.24*r()),q=.075+i*.13;for(let v of [-1,1])pave(k,BOIS,0,q,v*D/2,W,.1,.025);for(let u of [-1,1])pave(nuance(k,.94),BOIS,u*W/2,q,0,.025,.1,D)}
   for(let u of [-1,1])for(let v of [-1,1])for(let i=0;i<3;i++)bille('#8d8f8c',u*(W/2-.04),.075+i*.13,v*(D/2+.014),.02,.02,.012)
   pave('#8a5a35',BOIS,0,.13,0,W-.05,.12,D-.05)
   let pt=(X,Y,Z,t,c,k)=>{let M=en(X,Y,Z,.5*Math.sin(k*3),k*2.1,.5*Math.cos(k*5),t)
    if(forme==='p'){poser(pomme,c,UNI,M,w=>.86+.5*Math.max(0,w.y-Y));barre('#6d4227',UNI,[X,Y+t*.32,Z],[X+.015,Y+t*.6,Z+.01],.008,.006,4);if(k%3===0)bille('#5d9c42',X+.05,Y+t*.52,Z,.09,.018,.045)}
    else if(forme==='o'){poser(new T.SphereGeometry(.5,14,10),c,UNI,M);bille('#6f8a3a',X,Y+t*.49,Z,.03,.015,.03)}
    else if(forme==='a'){poser(new T.LatheGeometry([[0,-.5],[.3,-.42],[.4,-.15],[.28,.2],[.17,.42],[0,.46]].map(([a,b])=>new T.Vector2(a,b)),12),c,UNI,M.multiply(en(0,0,0,PI/2.4,0,0)));}
    else{bille(nuance(c,.8),X,Y,Z,t*.8,t*.7,t*.8);for(let j=0;j<11;j++){let a=j*2.4,q=j<5?.26:.46;poser(new T.SphereGeometry(.5,7,5),nuance(c,.84+.05*(j%5)),UNI,en(X+q*t*Math.cos(a),Y+(j<5?.26:.02)*t,Z+q*t*Math.sin(a),.7*Math.sin(a),-a,.75,[t*.12,t*.62,t*.55]))}}}
   let n=forme==='s'?[3,2,.31]:[5,3,.205],k=0
   for(let i=0;i<n[0];i++)for(let j=0;j<n[1];j++)pt(-W/2+.13+(n[0]===3?.03:0)+i*(W-.26-(n[0]===3?.06:0))/(n[0]-1),.27+.02*r(),-D/2+.13+j*(D-.26)/(n[1]-1),n[2],cs[k%3],k++)
   if(forme!=='s')for(let i=0;i<4;i++)for(let j=0;j<2;j++)pt(-.27+i*.18+.02*r(),.41+.02*r(),-.1+j*.2,n[2],cs[k%3],k++)
  }),lisse,x,y,z,ry,s)
 }

 // ---------- Rideaux froncés dans une fenêtre de largeur w et de hauteur h, avec tringle et embrasses
 function rideaux(p,x,y,z,ry,w,h,c='#f6e7cb'){
  mettre(p,une('rideaux'+c+w+h,()=>{
   let n=8,ombre=nuance(c,.72);for(let s of [-1,1])for(let r=0;r<6;r++)for(let i=0;i<n;i++){
    let pt=(i,r)=>{let v=r/6,l=(v<.62?.47-.27*Math.sin(v/.62*PI/2)**1.5:.2+.1*(v-.62)/.38)*w,u=i/n;return [s*(w/2-l*u),h/2-v*h,.018*Math.sin(i*PI*.9)+.012]},a=pt(i,r),b=pt(i+1,r),d=pt(i,r+1),e=pt(i+1,r+1),k=i%2?c:ombre
    s>0?quatre(a,b,e,d,k):quatre(b,a,d,e,k)}
   for(let s of [-1,1])pave(OR,UNI,s*(w/2-.1*w),h/2-h*.62,.03,.2*w,.035,.03)
   for(let i=0;i<9;i++){let u=(i-4)*w/9,k=i%2?c:nuance(c,.86);quatre([u-w/18,h/2-.17*h,.045],[u+w/18,h/2-.17*h,.045],[u+w/18,h/2,.04],[u-w/18,h/2,.04],k);tri([u-w/18,h/2-.17*h,.045],[u,h/2-.23*h,.045],[u+w/18,h/2-.17*h,.045],k)}
  }),mat,x,y,z,ry).castShadow=false
 }

 // ---------- Lierre grimpant, plaqué contre un mur tourné vers +z. Hauteur 2, largeur .7
 function lierre(p,x,y,z,ry=0,s=1){
  mettre(p,une('lierre',()=>{
   let r=graine(777),tige=t=>[.13*Math.sin(t*5)+.05*Math.sin(t*11),2*t,.02];for(let i=0;i<10;i++)barre('#7a5a3a',BOIS,tige(i/10),tige((i+1)/10),.024*(1-i/14),.024*(1-(i+1)/14),5)
   for(let j=0;j<4;j++){let o=tige(.2+j*.17),s=j%2?1:-1;barre('#7a5a3a',BOIS,o,[o[0]+s*.24,o[1]+.26,.025],.013,.007,4)}
   for(let i=0;i<96;i++){
    let t=Math.pow(r(),.85),o=tige(t),e=.36*(1-.62*t)+.05,X=o[0]+(r()*2-1)*e,Y=o[1]+.06*r(),L=.075+.05*r(),a=PI+(r()-.5)*1.5,Z=.045+.05*r(),k=vers(['#2f6d3a','#4f9a48','#74b352'][i%3],'#94c95e',.35*r()),c=Math.cos(a),n=Math.sin(a),f=(u,v,q=0)=>[X+(u*c-v*n)*L,Y+(u*n+v*c)*L,Z+q*L]
    let m=f(0,.1,.35),b=[f(0,-.35),f(.75,-.35,.1),f(.55,.3,.12),f(0,1.15,.02),f(-.55,.3,.12),f(-.75,-.35,.1)];for(let j=0;j<6;j++)tri(m,b[j],b[(j+1)%6],nuance(k,j%2?1.08:.92))}
  }),mat,x,y,z,ry,s)
 }

 // ---------- Moulin : soubassement de moellons, tour qui s'affine, galerie, bardeaux
 const FEN=[[0,2.62],[PI/2,1.45],[-PI/2,1.45],[PI/2,3.2],[-PI/2,3.2],[PI,2.62]]
 function moulin(p){
  for(let [a,y] of FEN){let q=1.31-.075*y,o=mesh(p,box,'#ffdb83',q*Math.sin(a),y,q*Math.cos(a),.44,.56,.06);o.rotation.y=a}
  mettre(p,une('moulin',()=>{
   let r=graine(88),R=y=>1.32-.075*y
   tourne('#f7e8c4',PIERRE,40,[[R(0),0],[R(1.4),1.4],[R(2.8),2.8],[R(3.95),3.95]])
   for(let rang=0;rang<4;rang++){let n=15;for(let i=0;i<n;i++){let a=(i+rang*.5)/n*2*PI,k=vers('#a3978a','#cbb999',r()),y=.1+rang*.215;if(Math.abs(Math.sin(a/2+0))<.0)continue;let h=.2,q=R(y)+.035;pave(k,PIERRE,q*Math.sin(a),y,q*Math.cos(a),.53,h,.17,0,a,0,.035)}}
   // Quelques moellons percent sous l'enduit.
   for(let i=0;i<13;i++){let a=i*2.4+.5,y=1.15+2.4*r(),q=R(y);if(Math.cos(a)>.8)continue;pave(vers('#c9b492','#e2cfa8',r()),PIERRE,(q-.03)*Math.sin(a),y,(q-.03)*Math.cos(a),.34,.15,.12,0,a,0,.03);if(i%2)pave(vers('#c9b492','#e2cfa8',r()),PIERRE,(q-.03)*Math.sin(a+.22),y+.16,(q-.03)*Math.cos(a+.22),.26,.13,.12,0,a+.22,0,.03)}
   // Porte cintrée.
   for(let i=0;i<4;i++)pave(nuance('#3f7f79',.84+.2*r()),PLANCHE,-.3+i*.2,.86-.0,1.29,.19,1.42+(i%3?.16:0),.12);for(let y of [.45,1.25]){pave(FER,UNI,-.08,y,1.365,.56,.05,.02);for(let x of [-.28,.1])bille('#8d8f8c',x,y,1.38,.03)}
   for(let s of [-1,1])pave(NOYER,PLANCHE,s*.47,.8,1.31,.14,1.6,.2);for(let i=0;i<7;i++){let a=(i+.5)/7*PI;pave('#b9a68c',PIERRE,.5*Math.cos(a),1.6+.3*Math.sin(a),1.29,.2,.17,.22,0,0,a-PI/2,.03)}
   bille('#f0c766',.24,.9,1.38,.09);pave('#b9ab95',PIERRE,0,.05,1.55,1.2,.12,.5,0,0,0,.03)
   // Fenêtres à petits carreaux.
   for(let [a,y] of FEN){let q=R(y),M=(u,v,w)=>[q*Math.sin(a)+Math.cos(a)*u+Math.sin(a)*w,y+v,q*Math.cos(a)-Math.sin(a)*u+Math.cos(a)*w]
    let b=(k,g,u,v,w,l,h,e)=>pave(k,g,...M(u,v,w),l,h,e,0,a,0)
    for(let s of [-1,1]){b(NOYER,PLANCHE,s*.26,0,.03,.09,.7,.1);b(NOYER,BOIS,0,s*.33,.03,.6,.09,s<0?.2:.12)}b('#f2e2bf',PLANCHE,0,0,.035,.035,.56,.03);b('#f2e2bf',BOIS,0,.03,.035,.44,.035,.03)}
   // Galerie de bois et ses jambes de force.
   let yg=2.02;for(let i=0;i<22;i++){let a=(i+.5)/22*2*PI;pave(nuance(MIEL,.84+.24*r()),BOIS,1.42*Math.sin(a),yg,1.42*Math.cos(a),.39,.06,.5,0,a,0,.012)}
   for(let i=0;i<11;i++){let a=i/11*2*PI,q=1.62,s=Math.sin(a),c=Math.cos(a),b=(i+1)/11*2*PI;barre(NOYER,BOIS,[s*1.2,1.5,c*1.2],[s*q,yg,c*q],.035,.035,6);barre(NOYER,PLANCHE,[s*q,yg,c*q],[s*q,yg+.44,c*q],.034,.03,6);bille(OR,s*q,yg+.46,c*q,.07);for(let h of [.22,.4])barre(MIEL,BOIS,[s*q,yg+h,c*q],[Math.sin(b)*q,yg+h,Math.cos(b)*q],.02,.02,5)}
   // Coiffe en bardeaux.
   let y0=3.86,y1=5.9,r0=1.66;for(let e=0;e<9;e++){let t=e/9,q=r0*(1-t)+.03,h=(y1-y0)/9*1.35,n=Math.max(7,Math.round(26*(1-t))),pente=Math.atan2(r0,y1-y0);for(let i=0;i<n;i++){let a=(i+e%2*.5)/n*2*PI,k=nuance('#d9573c',.78+.34*r());pave(k,PLANCHE,(q-.06)*Math.sin(a),y0+t*(y1-y0)+h*.42,(q-.06)*Math.cos(a),2*PI*q/n*.97,h,.05,-pente*.98,a,0,.012)}}
   poser(new T.ConeGeometry(r0-.05,y1-y0,28),'#a33f2c',UNI,en(0,(y0+y1)/2,0));tourne(NOYER,BOIS,30,[[1.05,3.84],[r0-.02,3.84],[r0-.02,3.92],[1.05,3.92]])
   barre(OR,UNI,[0,5.8,0],[0,6.35,0],.035,.02);bille(OR,0,6.02,0,.17);pave(OR,UNI,.17,6.24,0,.36,.14,.02)
   // Moyeu.
   barre(NOYER,BOIS,[0,3.8,.7],[0,3.8,1.36],.16,.14,12);
   // Sacs de farine et meule au pied.
   for(let [x,z,s] of [[.98,1.28,1],[1.28,1.02,.9]]){tourne('#e6d3a8',PIERRE,14,[[0,0],[.2*s,0],[.25*s,.1],[.24*s,.32*s],[.12*s,.46*s],[.07*s,.49*s],[.13*s,.57*s],[0,.55*s]],en(x,0,z));anneau('#a4703c',x,.485*s,z,.085*s,.016,PI/2)}
   poser(new T.CylinderGeometry(.42,.42,.15,24),'#a79c8f',PIERRE,en(-1.12,.4,1.12,PI/2-.2,.75,0));poser(new T.CylinderGeometry(.1,.1,.17,10),SOMBRE,UNI,en(-1.12,.4,1.12,PI/2-.2,.75,0))
  }),mat)
 }
 function ailes(p){
  mettre(p,une('ailes',()=>{
   for(let q=0;q<4;q++){let M=q*PI/2,c=Math.cos(M),s=Math.sin(M),b=(k,g,x,y,z,w,h,d)=>pave(k,g,x*c-y*s,x*s+y*c,z,w,h,d,0,0,M,.012)
    b(NOYER,PLANCHE,0,1.42,0,.12,2.86,.12);for(let x of [.31,.62])b(MIEL,PLANCHE,x,1.78,.02,.045,2.12,.05);b(MIEL,PLANCHE,-.16,1.78,.02,.045,2.12,.05)
    for(let i=0;i<9;i++)b(MIEL,BOIS,.23,.74+i*.262,.03,.84,.045,.045)
    // La toile gonfle entre les barreaux.
    for(let i=0;i<8;i++){let y=.77+i*.262,k=i%2?'#fff6dc':'#f3e3bd',pt=(x,y,z)=>[x*c-y*s,x*s+y*c,z],m=[.34,y+.1,-.1];let l=[[.06,y-.03,-.02],[.62,y-.03,-.02],[.62,y+.235,-.02],[.06,y+.235,-.02]];for(let j=0;j<4;j++){let A=pt(...l[j]),B=pt(...l[(j+1)%4]),C=pt(...m);tri(A,B,C,k);tri(B,A,C,nuance(k,.88))}}}
   poser(new T.CylinderGeometry(.21,.25,.2,14),NOYER,BOIS,en(0,0,.04,PI/2));bille(OR,0,0,.16,.26,.26,.16);for(let i=0;i<4;i++){let a=i*PI/2+PI/4;bille('#8d8f8c',.16*Math.cos(a),.16*Math.sin(a),.14,.05)}
  }),mat)
 }
 // ---------- Parasol de plage : douze pans bombés, volant, baleines et mât
 function parasol(p,x,y,z,c){
  mettre(p,une('parasol'+c,()=>{
   let n=12,R=[0,.42,.84,1.2],H=[2.32,2.2,1.98,1.66];barre('#e9cfa0',BOIS,[0,-.1,0],[0,2.36,0],.04,.034,10);bille(OR,0,2.4,0,.13,.15,.13);poser(new T.ConeGeometry(.24,.1,14),'#e6c78c',UNI,en(0,.03,0))
   for(let i=0;i<n;i++){let k=i%2?'#fff1c8':c,pt=(j,u)=>{let a=(i+u)/n*2*PI,q=R[j]*(u===.5?1:.985);return [q*Math.sin(a),H[j]+(u===.5?.035*j/3:0),q*Math.cos(a)]}
    for(let j=0;j<3;j++)for(let [u,v] of [[0,.5],[.5,1]]){let l=[pt(j+1,u),pt(j+1,v),pt(j,v),pt(j,u)];quatre(...l,k);quatre(l[3],l[2],l[1],l[0],nuance(k,.72))}
    let bas=u=>{let q=pt(3,u);return [q[0]*1.01,q[1]-.06-.12*Math.sin(u*PI),q[2]*1.01]};for(let j=0;j<6;j++){let u=j/6,v=(j+1)/6,m=t=>{let a=pt(3,t<.5?0:.5),b=pt(3,t<.5?.5:1),f=t<.5?t*2:t*2-1;return [0,1,2].map(d=>a[d]+(b[d]-a[d])*f)},l=[bas(u),bas(v),m(v),m(u)];quatre(...l,nuance(k,.95));quatre(l[3],l[2],l[1],l[0],nuance(k,.72))}
    let a=i/n*2*PI;barre('#c9a36a',UNI,[0,2.26,0],[1.18*Math.sin(a),1.65,1.18*Math.cos(a)],.01,.008,4);if(i%2)barre('#c9a36a',UNI,[0,1.62,0],[.62*Math.sin(a),2.02,.62*Math.cos(a)],.01,.01,4)}
  }),mat,x,y,z)
 }
 // ---------- Ponton de l'étang : planches usées, poteaux, cordage et bollard
 function ponton(p,x,y,z){
  mettre(p,une('ponton',()=>{
   let r=graine(27);for(let i=0;i<13;i++)pave(vers('#8a5a38','#c08b57',r()),BOIS,.05*(r()-.5),.02*r(),-1.14+i*.19,2.3+.12*r(),.09,.172,0,.02*(r()-.5),0,.014)
   for(let s of [-1,1]){pave(NOYER,BOIS,s*.85,-.1,0,.13,.14,2.4);for(let i=0;i<13;i+=1)bille('#77797a',s*.85,.068,-1.14+i*.19,.035,.02,.035)}
   for(let s of [-1,1])for(let v of [-1.05,0,1.05]){barre('#6f4629',PLANCHE,[s*1.12,-.55,v],[s*1.12,.42,v],.075,.068,10);poser(new T.CylinderGeometry(.074,.07,.03,10),'#d9b98a',UNI,en(s*1.12,.43,v));for(let k=0;k<3;k++)anneau('#e3c48b',s*1.12,.27+k*.035,v,.078,.018,PI/2)}
   for(let s of [-1,1])for(let v of [-1.05,0])for(let i=0;i<7;i++){let f=t=>[s*1.12,.3-.17*Math.sin(t*PI),v+1.05*t];barre('#dcb97c',UNI,f(i/7),f((i+1)/7),.018,.018,5)}
  }),mat,x,y,z)
 }
 // ---------- Couvert de terrasse : tasse sur sa soucoupe, croissant, petit vase. y : dessus de la table.
 function couvert(p,x,y,z,ry=0){
  mettre(p,une('couvert',()=>{
   let C='#fff6e6';tourne(C,UNI,22,[[0,.0],[.09,0],[.15,.022],[.148,.03],[.085,.012],[0,.012]],en(-.17,0,.13));tourne('#d9694a',UNI,20,[[0,.014],[.045,.014],[.05,.026],[.075,.06],[.086,.115],[.079,.115],[.066,.06],[0,.05]],en(-.17,0,.13));poser(new T.CircleGeometry(.077,18),'#5b2f1c',UNI,en(-.17,.1,.13,-PI/2));poser(new T.TorusGeometry(.03,.009,6,12),'#d9694a',UNI,en(-.265,.07,.13));barre('#cfd4d6',UNI,[-.06,.022,.2],[-.1,.03,.06],.006,.006,5);bille('#cfd4d6',-.055,.024,.215,.032,.012,.045)
   tourne(C,UNI,22,[[0,0],[.1,0],[.165,.018],[.163,.026],[.1,.01],[0,.01]],en(.17,0,.1));for(let i=0;i<7;i++){let a=(i-3)*.36,q=1-Math.abs(i-3)*.2;poser(new T.SphereGeometry(.5,9,7),i%2?'#d98f3e':'#e8a854',UNI,en(.17+.1*Math.sin(a),.045,.14-.1*Math.cos(a),0,-a,0,[.055,.075*q,.1*q]))}
   tourne('#6fa9a4',UNI,16,[[0,0],[.045,0],[.06,.04],[.045,.1],[.025,.13],[.035,.15],[.02,.15],[0,.12]],en(.02,0,-.18));for(let i=0;i<3;i++){let a=i*2.1,X=.02+.06*Math.cos(a),Z=-.18+.06*Math.sin(a),Y=.27+.03*i;barre('#4f8a3f',UNI,[.02,.12,-.18],[X,Y,Z],.006,.005,4);for(let j=0;j<6;j++){let b=j*PI/3;bille(['#fff4d6','#ff9e8a','#ffd05c'][i],X+.028*Math.cos(b),Y,Z+.028*Math.sin(b),.034,.014,.034)}bille('#e8a030',X,Y+.006,Z,.024)}
  }),lisse,x,y,z,ry).castShadow=false
 }
 // ---------- Jarre et sa plante aux longues feuilles
 function jarre(p,x,y,z,s=1){
  mettre(p,une('jarre',()=>{let r=graine(64);tourne('#c56f45',PIERRE,24,[[0,0],[.2,0],[.24,.05],[.31,.26],[.3,.4],[.27,.45],[.34,.48],[.35,.55],[.29,.56],[.27,.5],[0,.5]]);anneau('#e39a68',0,.3,0,.312,.014,PI/2);poser(new T.CircleGeometry(.28,18),'#4d3323',PIERRE,en(0,.51,0,-PI/2))
   for(let i=0;i<17;i++){let a=i*2.4,L=.55+.4*r(),leve=i<7?1.05:.55,k=vers('#2f7a45','#8cc455',r()),c=Math.cos(a),n=Math.sin(a),pt=(t,u)=>{let d=L*t*(i<7?.55:.95),w=.085*Math.sin(Math.min(1,t*.93+.07)*PI)*u;return [d*c-w*n,.5+leve*Math.sin(t*(i<7?1.6:2.3))*.75*L+Math.abs(u)*.02,d*n+w*c]};for(let j=0;j<6;j++)for(let u of [-1,1]){let q=[pt(j/6,0),pt((j+1)/6,0),pt((j+1)/6,u),pt(j/6,u)],kk=nuance(k,u>0?1.05:.9);u>0?(quatre(...q,kk),quatre(q[3],q[2],q[1],q[0],nuance(kk,.85))):(quatre(q[3],q[2],q[1],q[0],kk),quatre(...q,nuance(kk,.85)))}}
  }),mat,x,y,z,x,s)
 }
 return {marguerite,dahlia,tulipe,lotus,pousse,fronde,galet,caillou,bloc,rocher,feston,pomme,nenuphar,fleur,fruit,volant,ble,cageot,rideaux,lierre,moulin,ailes,parasol,ponton,couvert,jarre,pose}
})()
