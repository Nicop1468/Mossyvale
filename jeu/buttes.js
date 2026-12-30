// Les buttes rocheuses derrière les quatre sanctuaires, la grotte de jade et le donjon des racines.
// Chaque butte est un amas de rochers taillés, étagés en terrasses, avec la végétation et les objets de son lieu.
// Elle tient dans une seule forme, peinte sommet par sommet : un seul dessin par butte.
const buttes150=(()=>{
 const T=THREE,PI=Math.PI,O4=ornements144,{graine,PIERRE,UNI,BOIS}=details143.outils
 const v=new T.Vector3(),n3=new T.Matrix3(),k1=new T.Color(),k2=new T.Color(),k3=new T.Color()
 const doux=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)}
 const h3=(x,y,z)=>{let s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
 function bruit(x,y,z){let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),e=x-a,f=y-b,g=z-c,m=(p,q,t)=>p+(q-p)*t;e=e*e*(3-2*e);f=f*f*(3-2*f);g=g*g*(3-2*g)
  let r=(j,k)=>m(h3(a,b+j,c+k),h3(a+1,b+j,c+k),e);return m(m(r(0,0),r(1,0),f),m(r(0,1),r(1,1),f),g)}
 // Sphère à sommets partagés : la lumière glisse d'une face à l'autre au lieu de casser à chaque triangle.
 const spheres={}
 function sphere(detail){return spheres[detail]??=(()=>{let p=new T.IcosahedronGeometry(1,detail).attributes.position,cle=new Map(),U=[],I=[];for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();let k=v.toArray().map(q=>q.toFixed(3)).join();if(!cle.has(k)){cle.set(k,U.length);U.push(v.clone())}I.push(cle.get(k))}return {U,I}})()}

 // ---------- Atelier : tout ce qu'on pose rejoint la même forme.
 function atelier(){
  const P=[],N=[],K=[],G=[],C_=[]
  // teinte : une couleur, ou [bas, haut] pour un dégradé.
  function pose(geo,teinte,M,genre=UNI){
   let g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position,q=g.attributes.normal,deux=Array.isArray(teinte),bas=1e9,haut=-1e9;k1.set(deux?teinte[0]:teinte);k2.set(deux?teinte[1]:teinte)
   for(let i=0;i<p.count;i++){bas=Math.min(bas,p.getY(i));haut=Math.max(haut,p.getY(i))}n3.getNormalMatrix(M)
   for(let i=0;i<p.count;i++){k3.copy(k1).lerp(k2,(p.getY(i)-bas)/(haut-bas||1));K.push(k3.r,k3.g,k3.b);v.fromBufferAttribute(p,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(q,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);G.push(genre);C_.push(-1)}
  }
  // Un rocher : quelques plans de taille, des strates, puis ce qui pousse ou se dépose sur le dessus.
  function rocher(x,y,z,w,h,d,ry,g0,o){
   let r=graine(g0),pl=[],n=o.plans||13,{U,I}=sphere(o.detail||(Math.max(w,h,d)>1.7?9:5)),Q=[],A=new T.Vector3(),B=new T.Vector3(),c=Math.cos(ry),s=Math.sin(ry)
   for(let i=0;i<n;i++){let y0=1-(i+.5)/n*2,a=i*2.4+r()*1.2,q=Math.sqrt(1-y0*y0);pl.push([new T.Vector3(q*Math.cos(a),y0+.3*(r()-.5),q*Math.sin(a)).normalize(),.35+.13*r()])}
   pl.push([new T.Vector3(.16*(r()-.5),1,.16*(r()-.5)).normalize(),.4])
   let portee=u=>{let t=0;for(let [m,e] of pl){let q=m.dot(u);if(q>.05)t+=Math.pow(q/e,90)}return Math.min(.56,Math.pow(t,-1/90))}
   // Sous sa ceinture, le rocher descend droit dans le sol : il est planté, pas posé.
   for(let u of U){let R=portee(u),X=u.x*R*w,Y=u.y*R*h,Z=u.z*R*d,q=Math.hypot(u.x,u.z);if(!o.vol&&u.y<-.12&&q>.02){let e=B.set(u.x/q,-.12,u.z/q).normalize(),f=portee(e)*(1.03+.05*bruit(u.x*3,g0,u.z*3)),k=doux(1,.75,-u.y);X=e.x*f*w*k;Z=e.z*f*d*k;Y=Math.min(Y,-.12*f*h-(y+.25)*doux(.12,.6,-u.y))}Q.push(new T.Vector3(x+X*c+Z*s,y+Y,z-X*s+Z*c))}
   // Strates : l'eau et le vent creusent les couches tendres.
   if(o.strates)for(let p of Q){let f=p.y*o.strates+.5*bruit(p.x*.7,g0,p.z*.7),t=f-Math.floor(f),creux=doux(.62,.8,t)*(1-doux(.88,1,t));let q=.016*creux+.05*(h3(Math.floor(f),g0,3)-.5);p.x-=(p.x-x)*q*2.2;p.z-=(p.z-z)*q*2.2}
   for(let p of Q){let e=.05*Math.min(1.4,Math.max(w,h,d)/2);p.x+=e*(bruit(p.x*2.3+g0,p.y*2.3,p.z*2.3)-.5);p.z+=e*(bruit(p.z*2.3,p.y*2.3+g0,p.x*2.3)-.5)}
   // Le méplat dominant donne sa lumière à chaque sommet : des faces franches, des arêtes nettes.
   let face=U.map(u=>{let m=null,f=0;for(let q of pl){let e=q[0].dot(u)/q[1];if(e>f){f=e;m=q[0]}}let n=new T.Vector3(m.x/w,m.y/h,m.z/d).normalize();if(!o.vol&&u.y<-.12){n.y=0;n.normalize()}return new T.Vector3(n.x*c+n.z*s,n.y,n.z*c-n.x*s)}),tailler=l=>l.forEach((n,i)=>n.lerp(face[i],.62*(1-couche[i])).normalize())
   let normales=()=>{let l=Q.map(()=>new T.Vector3());for(let i=0;i<I.length;i+=3){let [a,b,e]=[I[i],I[i+1],I[i+2]];A.subVectors(Q[b],Q[a]).cross(B.subVectors(Q[e],Q[a]));l[a].add(A);l[b].add(A);l[e].add(A)}for(let q of l)q.normalize();return l}
   let l=normales(),C=o.couvert,couche=Q.map((p,i)=>C?doux(C.seuil-.09,C.seuil+.09,l[i].y+.34*(bruit(p.x*2.1,p.y*2.1,p.z*2.1+5)-.5)+(C.haut||0)*(p.y-1.4)):0)
   if(C){Q.forEach((p,i)=>{let e=C.epais*couche[i];p.y+=e;p.x+=l[i].x*e*.7;p.z+=l[i].z*e*.7});l=normales()}
   tailler(l)
   let roc=o.roc[Math.floor(r()*o.roc.length)],cols=Q.map((p,i)=>{
    let t=bruit(p.x*1.6,p.y*2.4,p.z*1.6),f=p.y*(o.strates||1.3)+.5*bruit(p.x*.7,g0,p.z*.7)
    k1.set(roc).lerp(k2.set(o.roc[(Math.floor(f)%o.roc.length+o.roc.length)%o.roc.length]),o.strates?.7:.25).multiplyScalar((.8+.34*t)*(.72+.28*doux(0,.75,p.y+.25*t)))
    if(o.pied)k1.lerp(k2.set(o.pied[0]),.75*(1-doux(o.pied[1]-.22,o.pied[1]+.22,p.y+.3*(t-.5))))
    if(C)k1.lerp(k2.set(C.tons[0]).lerp(k3.set(C.tons[1]),clamp(bruit(p.x*3,p.y*3,p.z*3)*.8+.35*l[i].y-.1,0,1)),couche[i])
    return [k1.r,k1.g,k1.b]})
   for(let i of I){P.push(Q[i].x,Q[i].y,Q[i].z);N.push(l[i].x,l[i].y,l[i].z);K.push(...cols[i]);G.push(0);C_.push(1-couche[i])}
  }
  function fin(){let g=new T.BufferGeometry();for(let [n,l,t] of [['position',P,3],['normal',N,3],['color',K,3],['genre143',G,1],['roche150',C_,1]])g.setAttribute(n,new T.Float32BufferAttribute(l,t));g.computeBoundingSphere();return g}
  // Hauteur du rocher sous un point : les plantes prennent racine sur la pierre, jamais dans le vide.
  const rayon=new T.Raycaster(),bas=new T.Vector3(0,-1,0);let sol_=null
  function sol(x,z){if(!sol_){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P.slice(),3));sol_=new T.Mesh(g,new T.MeshBasicMaterial());sol_.updateMatrixWorld()}rayon.set(new T.Vector3(x,9,z),bas);let q=rayon.intersectObject(sol_)[0];return q?{y:q.point.y,n:q.face.normal}:{y:0,n:new T.Vector3(0,1,0)}}
  return {pose,rocher,sol,fin}
 }
 const E=new T.Euler(),Q=new T.Quaternion(),HAUT=new T.Vector3(0,1,0)
 const M=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(new T.Vector3(x,y,z),Q.setFromEuler(E.set(rx,ry,rz)).clone(),new T.Vector3(sx,sy,sz))
 const vers=(x,y,z,d,sx,sy=sx,sz=sx)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromUnitVectors(HAUT,d.clone().normalize()),new T.Vector3(sx,sy,sz))
 const boule=new T.SphereGeometry(.5,14,10),petite=new T.SphereGeometry(.5,8,6),pointe=new T.ConeGeometry(.5,1,7),lathe=(l,n)=>new T.LatheGeometry(l.map(p=>new T.Vector2(...p)),n)
 const net=g=>{g=g.toNonIndexed();g.computeVertexNormals();return g},cristal=net(lathe([[0,0],[.34,0],[.5,.5],[.4,.74],[0,1]],6)),chapeau=lathe([[0,-.02],[.5,-.05],[.86,-.02],[1,.07],[.97,.2],[.8,.42],[.5,.6],[.2,.69],[0,.7]],18)
 // Racine, corail ou algue : un tuyau qui s'amincit.
 function brin(pts,r0,r1,seg=16,rad=6){let c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),g=new T.TubeGeometry(c,seg,1,rad),p=g.attributes.position;for(let i=0;i<=seg;i++){let o=c.getPointAt(i/seg),r=r0+(r1-r0)*i/seg;for(let q=0;q<=rad;q++){let n=i*(rad+1)+q;p.setXYZ(n,o.x+(p.getX(n)-o.x)*r,o.y+(p.getY(n)-o.y)*r,o.z+(p.getZ(n)-o.z)*r)}}return g}

 // ---------- Ce qui vit sur la pierre
 const touffe=(A,x,z,t,k)=>{let {y}=A.sol(x,z);A.pose(O4.pousse,k,M(x,y+.42*t,z,0,x*9+z*5,0,t,t,t))}
 const fougere=(A,x,z,t,k)=>{let {y}=A.sol(x,z);for(let i=0;i<6;i++){let a=i*1.047+x*3;A.pose(O4.fronde,k,M(x+.36*t*Math.sin(a),y+.2*t,z+.36*t*Math.cos(a),-.35,a,0,.42*t,t*.6,t*.95))}}
 const fleur=(A,x,z,t,k,coeur='#ffd257')=>{let {y}=A.sol(x,z);A.pose(brin([[x,y-.03,z],[x+.02,y+.14*t,z],[x,y+.27*t,z]],.016,.012,4,4),'#5d8f45',M(0,0,0));A.pose(O4.marguerite,k,M(x,y+.26*t,z,.3*Math.sin(x*7),x*9,.3*Math.cos(z*7),.34*t,.3*t,.34*t));A.pose(petite,coeur,M(x,y+.3*t,z,0,0,0,.09*t,.06*t,.09*t))}
 const champignon=(A,x,z,t,k,penche=0)=>{let {y}=A.sol(x,z),m=M(x,y-.05,z,penche*.5,x*3,-penche,t);A.pose(brin([[0,0,0],[.05,.3,0],[0,.72,0]],.17,.1,6,8),['#e2cbbd','#fff4e4'],m);A.pose(chapeau,k,m.clone().multiply(M(0,.68,0,0,0,0,.6)));for(let j=0;j<5;j++){let a=j*2.4,r=.17+.3*h3(j,t,1);A.pose(petite,'#fff3dc',m.clone().multiply(M(r*Math.cos(a),.68+.41*Math.sqrt(Math.max(0,1-(r/.6)**2)),r*Math.sin(a),0,0,0,.13,.05,.13)))}}
 // Une racine qui épouse la butte, du sommet jusqu'au sol.
 const racine=(A,a,b,r,k)=>{let p=[];for(let i=0;i<=22;i++){let t=i/22,x=a[0]+(b[0]-a[0])*t+.16*Math.sin(t*7+a[0]*3),z=a[1]+(b[1]-a[1])*t+.12*Math.sin(t*6+b[0]*5);p.push([x,i===22?-.12:Math.max(0,A.sol(x,z).y)+r*.3,z])}
  // La racine colle à la paroi : ses grands à-pics sont ramenés vers la pierre.
  for(let i=1;i<22;i++)if(p[i-1][1]-p[i][1]>.45){p[i][0]+=(p[i-1][0]-p[i][0])*.45;p[i][2]+=(p[i-1][2]-p[i][2])*.45}
  A.pose(brin(p,r,r*.4,60,7),k,M(0,0,0),BOIS)}
 const gemme=(A,x,z,t,k,g=1)=>{let {y}=A.sol(x,z),r=graine(37+g*13);for(let i=0;i<6;i++){let a=i*1.26+g,e=i?.32+.2*r():.06,d=new T.Vector3(e*Math.cos(a),1,e*Math.sin(a)),h=t*(i?.42+.35*r():1);A.pose(cristal,k,vers(x+(i?.17*t*Math.cos(a):0),y-.1*t,z+(i?.17*t*Math.sin(a):0),d,.28*h+.05,h,.28*h+.05))}}
 function corail(A,x,z,t,k,g){let {y}=A.sol(x,z),br=(p,d,L,r,n)=>{let q=p.clone().addScaledVector(d,L);A.pose(brin([p.toArray(),p.clone().lerp(q,.5).toArray(),q.toArray()],r,r*.7,4,6),k[n%2],M(0,0,0));A.pose(petite,k[2],M(q.x,q.y,q.z,0,0,0,r*1.7));if(n)for(let s of [-1,1])br(q,d.clone().applyAxisAngle(new T.Vector3(Math.cos(g+n),0,Math.sin(g+n)),s*(.4+.2*h3(n,g,s))).normalize(),L*(.7+.15*h3(g,n,s)),r*.72,n-1)};br(new T.Vector3(x,y-.05,z),new T.Vector3(.1*Math.sin(g),1,.1*Math.cos(g)).normalize(),t*.42,t*.085,3)}
 const etoile=(A,x,z,t,k)=>{let {y,n}=A.sol(x,z),m=vers(x,y+.03*t,z,n,t);for(let i=0;i<5;i++)for(let j=0;j<4;j++)A.pose(petite,k,m.clone().multiply(M(.15*j*Math.cos(i*1.2566),0,.15*j*Math.sin(i*1.2566),0,0,0,.27-.045*j,.15-.022*j,.27-.045*j)))}

 // ---------- L'amas : une masse haute côté porte, puis des terrasses qui descendent vers l'arrière.
 const AMAS=[[-.25,1.25,-1.95,3.9,3.9,2.7,.1],[-1.75,.9,-2.35,2.5,2.9,2.7,.7],[1.75,.8,-2.15,2.5,2.45,2.6,2.1],[.55,.7,-3.25,2.9,2.1,2.1,.4],[-1.05,.45,-3.6,2.2,1.5,1.6,1.3],[2.25,.35,-3.35,1.5,1.2,1.4,.5],[-2.5,.3,-3.3,1.2,1,1.2,2],[1.35,.2,-4.15,1.15,.8,.95,.9],[-2.75,.35,-1.45,1.1,1.2,1.3,.2],[2.85,.3,-1.5,.95,1,1.15,1.7],[-.15,.12,-4.4,.8,.55,.7,2.6],[-1.95,.12,-4.05,.7,.5,.65,1.1],[2.75,.1,-2.6,.6,.45,.6,.3]]
 const amas=(A,g,o,haut=1,dz=0,miroir=1)=>AMAS.forEach(([x,y,z,w,h,d,ry],i)=>A.rocher(x*miroir,y*haut,z+dz,w,h*haut,d,ry*miroir,g+i*37,o))

 // Les rochers qui relient l'amas au cadre des deux grottes, autour du passage.
 const gorge=(A,g,o)=>[[-1.75,1,1.75,1.7,2.7,1.9,.3],[1.75,.95,1.75,1.7,2.55,1.9,1.9],[-.6,2.7,1.2,2.4,1.5,2.7,.1],[.8,2.6,1.1,2.1,1.45,2.6,.6],[-1.7,2,1,1.5,1.6,1.7,.8],[1.75,1.85,.95,1.5,1.5,1.7,1.4]].forEach(([x,y,z,w,h,d,ry],i)=>A.rocher(x,y,z,w,h,d,ry,g+i*37,{...o,vol:i>1}))
 const JADE={roc:['#83979a','#6d8186','#9aaca9'],couvert:{seuil:.6,epais:.06,tons:['#4f8648','#8fbf60']}},RACINES={roc:['#8d7a70','#76645d','#a08c7e'],couvert:{seuil:.5,epais:.08,tons:['#5f7f3a','#a2b858']}}

 const lieux={
  // Crypte des spores : un tertre moussu tenu par les racines du grand champignon.
  crypte(A){amas(A,101,{roc:['#77708a','#645d78','#8a8296'],couvert:{seuil:.42,epais:.09,tons:['#4c8240','#86b957'],haut:.1}},.95)
   for(let [a,b,r] of [[[-.5,-1.1],[-2.2,-4.1],.17],[[.6,-1.1],[2.7,-3.4],.16],[[.1,-1.2],[.35,-4.6],.14],[[-1,-1.2],[-3.1,-2.4],.13],[[1.2,-1.2],[3.1,-2],.11]])racine(A,a,b,r,['#5b3d50','#93707a'])
   for(let [x,z,t] of [[-1.2,-3.1,.95],[1.35,-2.75,.8],[.2,-2.5,.7],[-2.3,-2.2,.7],[2.4,-3.2,.6]])fougere(A,x,z,t,['#3f7d47','#7fbf5e'])
   for(let [x,z,t,k,p] of [[1.05,-3.55,.62,['#b53d8b','#f07ab8'],.15],[.7,-3.75,.4,['#b53d8b','#ff9ac4'],-.2],[1.4,-3.7,.32,['#b53d8b','#ff9ac4'],.3],[-1.75,-3.3,.7,['#7a3fb0','#b98af0'],-.15],[-1.4,-3.75,.42,['#7a3fb0','#c39af4'],.1],[2.2,-1.9,.5,['#7a3fb0','#b98af0'],.2],[-.5,-4.1,.34,['#b53d8b','#ff9ac4'],0]])champignon(A,x,z,t,k,p)
   for(let i=0;i<16;i++){let a=i*2.4,x=2.3*Math.sqrt(h3(i,1,2))*Math.cos(a),z=-2.6+1.5*Math.sqrt(h3(i,1,2))*Math.sin(a);i%3?touffe(A,x,z,.3+.2*h3(i,3,3),['#4d8a3f','#a5d169']):fleur(A,x,z,1,['#fff4fb','#f3c4ff'][i%2])}},
  // Mine de glace : de l'ardoise sous une épaisse couche de neige.
  glace(A){amas(A,211,{roc:['#6f8aa6','#58728f','#86a0b8'],couvert:{seuil:.5,epais:.2,tons:['#d3e8f8','#fbfeff'],haut:.16}},1.03,0,-1)
   for(let [x,z,t,g] of [[1.55,-3.3,1.25,1],[-1.2,-2.9,1.5,2],[2.3,-2.3,.9,3],[-2.55,-3.1,.8,4],[.2,-3.95,.75,5],[-.3,-1.9,1.1,6]])gemme(A,x,z,t,['#3f9fe6','#e6fdff'],g)
   // Les glaçons pendent au bord des terrasses.
   for(let i=0;i<46;i++){let a=PI*(1.04+.92*i/45),R=1.75+.55*h3(i,5,1),x=R*1.2*Math.cos(a),z=-2.3+R*.82*Math.sin(a),h=A.sol(x,z),b=A.sol(x*1.1,-2.3+(z+2.3)*1.1);if(h.y-b.y<.35)continue;let L=.22+.32*h3(i,2,9);A.pose(pointe,['#f4fdff','#9ed8f4'],M(x*1.04,h.y-.04-L/2,-2.3+(z+2.3)*1.04,PI,0,0,.1,L,.1))}},
  // Caverne des marées : des rochers de grès battus par la mer, avec leurs flaques, leurs coraux et leur herbe des dunes.
  marees(A){amas(A,307,{roc:['#dcbb8a','#c9a273','#ead2a4','#d3ae80'],strates:2.3,pied:['#5f8078',.3],couvert:{seuil:1,epais:.015,tons:['#e9cf97','#f8e7bb']}},.86)
   for(let [x,z,t,k,g] of [[-1.35,-4.35,.85,['#d8434f','#ff7a68','#ffc0a0'],1],[2.15,-4.2,.75,['#b8489a','#ef7cc0','#ffd0ea'],2],[-2.95,-2.75,.7,['#f08a3c','#ffc061','#fff0c0'],3],[3.1,-2.35,.6,['#d8434f','#ff7a68','#ffc0a0'],4],[.55,-4.65,.5,['#f08a3c','#ffc061','#fff0c0'],6]])corail(A,x,z,t,k,g)
   for(let [x,z,t,k] of [[.75,-3.7,.62,'#f2824e'],[-1.55,-3.55,.5,'#e8607a'],[1.95,-2.9,.45,'#f7b14a']])etoile(A,x,z,t,k)
   for(let [x,z,t] of [[-.75,-2.6,.75],[-.4,-2.35,.6],[1.6,-2.4,.7],[1.95,-2.2,.5],[-1.95,-2.5,.7],[-1.7,-2.9,.45],[.9,-3.1,.55],[.15,-1.7,.7],[2.45,-3.5,.45],[-2.6,-3.4,.45]])touffe(A,x,z,t,['#7f9a4a','#d6d98a'])
   for(let i=0;i<7;i++){let a=PI*(1.1+.8*i/6),x=2.95*Math.cos(a),z=-2.2+2.45*Math.sin(a);for(let q=0;q<3;q++)A.pose(brin([[x+.13*q,-.05,z],[x+.13*q+.06,.24,z+.05],[x+.13*q-.04,.42+.2*h3(i,q,1),z-.03]],.045,.008,8,5),['#1f7a5c','#6fcf94'],M(0,0,0))}
   // Bigorneaux et balanes collés sur la pierre humide.
   for(let i=0;i<34;i++){let a=PI*(1.02+.96*h3(i,8,2)),R=.86+.18*h3(i,4,4),x=2.7*R*Math.cos(a),z=-2.3+2.2*R*Math.sin(a),h=A.sol(x,z);if(h.y<.12||h.y>1.1)continue;A.pose(net(new T.CylinderGeometry(.22,.5,.6,7)),['#efe3cd','#fffaf0'],vers(x,h.y+.02,z,h.n,.13+.07*h3(i,1,1)))}},
  // Grotte de jade.
  jade(A){gorge(A,431,JADE);amas(A,401,JADE,.98,2.35)
   for(let [x,z,t,g] of [[1.5,-.75,1.15,1],[-1.6,-.55,1.35,2],[.35,-1.45,.8,3],[2.3,.5,.75,4],[-.5,.65,.85,5],[-2.45,-.95,.6,6]])gemme(A,x,z,t,['#23b592','#c4fff0'],g)
   for(let [x,z,t] of [[-.75,-1,.8],[1,-.35,.7],[-1.95,.45,.7],[.7,.5,.65],[2.1,-.9,.5]])fougere(A,x,z,t,['#3f7d47','#86c465'])
   for(let i=0;i<12;i++){let a=i*2.4,q=Math.sqrt(h3(i,6,2));touffe(A,2.2*q*Math.cos(a),-.3+1.4*q*Math.sin(a),.28+.2*h3(i,3,7),['#4d8a3f','#a5d169'])}},
  // Donjon des racines.
  racines(A){gorge(A,541,RACINES);amas(A,503,RACINES,.98,2.35,-1)
   for(let [a,b,r] of [[[.4,1.4],[-1.4,-2],.24],[[-.3,1.3],[1.6,-1.9],.21],[[.9,1.2],[3,-.6],.19],[[-.9,1.2],[-3,-.4],.2],[[0,.9],[.3,-2.3],.17],[[.5,.3],[2.3,-1.6],.12],[[-.6,.3],[-2.5,-1.4],.13]])racine(A,a,b,r,['#5a3a28','#9a6d48'])
   for(let [x,z,t] of [[-1.1,-.9,.75],[1.25,-.4,.7],[2.1,.6,.55],[-2,.3,.6]])fougere(A,x,z,t,['#54803a','#a9bd58'])
   for(let [x,z,t] of [[.75,-1.3,.42],[1.05,-1.15,.3],[-1.75,-1.05,.38]])champignon(A,x,z,t,['#b5622c','#f0a860'],.12)
   for(let i=0;i<14;i++){let a=i*2.4,q=Math.sqrt(h3(i,6,5));touffe(A,2.2*q*Math.cos(a),-.3+1.4*q*Math.sin(a),.28+.22*h3(i,3,8),['#6f8a3c','#c3cf72'])}}}
 // Temple de l'aube : une pyramide appareillée, bloc par bloc, avec son escalier et ses pierres usées.
 function pyramide(){
  let {pave,bille,fin,nuance,poser,en,barre}=details143.outils,r=graine(619),tons=['#c9774a','#d78a57','#bf6b43','#e09a63','#cf8150'],Z=-2.3,H=.4
  const bloc=(x,y,z,w,h,d,ry=0)=>pave(nuance(tons[Math.floor(r()*5)],.88+.2*r()),PIERRE,x,y,z,w-.018,h-.018,d,0,ry,(r()-.5)*.012,.045)
  for(let e=0;e<4;e++){let W=4.8-e*1.02,D=3.45-e*.7,y0=e*2*(H+.04)
   for(let c=0;c<2;c++){let y=y0+H*(c+.5),n=Math.round(W/.62),m=Math.round(D/.6),dec=c%2?.5:0
    for(let s of [-1,1]){for(let i=0;i<n+(c%2);i++){let a=Math.max(0,i-dec),b=Math.min(n,i+1-dec),w=(b-a)*W/n,x=-W/2+(a+b)/2*W/n;if(s<0&&Math.abs(x)<.52&&w>.3)continue;if(s<0&&e===2&&i===n-1&&c)continue;bloc(x,y,Z+s*(D/2-.17+.02*(r()-.5)),w,H,.36)}
     for(let i=0;i<m+(c%2);i++){let a=Math.max(0,i-dec),b=Math.min(m,i+1-dec),d=(b-a)*(D-.6)/m;bloc(s*(W/2-.17+.02*(r()-.5)),y,Z-(D-.6)/2+(a+b)/2*(D-.6)/m,.36,H,d)}}}
   // La corniche : dalles claires qui débordent un peu, et le dallage de la terrasse.
   let y=y0+2*H+.02;pave('#c98654',PIERRE,0,y-.05,Z,W-.3,.08,D-.3)
   for(let s of [-1,1]){let n=Math.round(W/.8);for(let i=0;i<n;i++){let x=-W/2+(i+.5)*W/n;if(s<0&&Math.abs(x)<.5)continue;pave(nuance('#f0c188',.92+.12*r()),PIERRE,x,y,Z+s*(D/2-.2),W/n-.02,.1,.52,0,0,0,.03)}let m=Math.round(D/.8);for(let i=0;i<m;i++)pave(nuance('#f0c188',.92+.12*r()),PIERRE,s*(W/2-.2),y,Z-D/2+(i+.5)*D/m,.52,.1,D/m-.02,0,0,0,.03)}
   for(let s of [-1,1])for(let q of [-1,1])if(e%2)poser(new T.OctahedronGeometry(.13),'#ffc549',UNI,en(s*(W/2-.17),y+.16,Z+q*(D/2-.17),0,.4,0,[1,1.35,1]))}
  // L'escalier du dos, entre deux rampes.
  let haut=4*2*(H+.04),n=17,z1=Z-1.725-.5,z0=Z-.68;for(let i=0;i<n;i++){let y=(i+1)*haut/n,z=z1+(z0-z1)*i/(n-1);pave(nuance('#e8b47a',.9+.14*r()),PIERRE,0,y/2,z+.1,.94,y,.2,0,0,0,.02)}
  for(let s of [-1,1]){let g=new T.BoxGeometry(.2,.3,Math.hypot(haut,z0-z1)+.1);poser(g,'#c9774a',PIERRE,en(s*.58,haut/2+.02,(z0+z1)/2,-Math.atan2(haut,z0-z1)))
   pave('#d78a57',PIERRE,s*.6,.3,z1-.05,.36,.6,.4,0,0,0,.04);pave('#f0c188',PIERRE,s*.6,.63,z1-.05,.46,.09,.5,0,0,0,.03);bille('#ffc549',s*.6,.8,z1-.05,.26)}
  // Au sommet, l'autel du soleil.
  pave('#e09a63',PIERRE,0,haut+.2,Z+.05,.82,.4,.62,0,0,0,.05);pave('#ffc549',UNI,0,haut+.43,Z+.05,.96,.07,.76,0,0,0,.02);poser(new T.SphereGeometry(.2,18,12),'#ffdc7a',UNI,en(0,haut+.63,Z+.05))
  // Pierres tombées, sable accumulé et herbes sèches au pied.
  for(let [x,z,t,a] of [[2.75,-3.6,.4,.5],[2.95,-3.1,.27,1.2],[-2.75,-3.9,.36,.9],[-1.7,-4.45,.3,.3],[2.05,-4.4,.24,2]])pave(nuance(tons[1],.95),PIERRE,x,t*.36,z,t*1.3,t*.85,t,.14,a,.1,.04)
  for(let [x,z,w,d] of [[-2.35,-4,1.7,.9],[2.4,-3.9,1.9,1],[-2.6,-1.6,.8,1.9],[2.6,-1.5,.8,1.7],[1.35,-4.2,1.3,.6]])poser(new T.SphereGeometry(.5,18,10),'#dba066',UNI,en(x,-.03,z,0,.2*x,0,[w,.42,d]))
  for(let [x,z,t] of [[-2.6,-4.15,.5],[2.85,-4,.45],[-1.15,-4.3,.4],[2.75,-2.4,.4],[-2.85,-2.3,.42]])poser(O4.pousse,'#a9a552',UNI,en(x,t*.44,z,0,x*7,0,[t,t,t]),(w)=>.75+.7*w.y)
  for(let [x,y,z,t] of [[-1.35,.93,-3.55,.34],[1.9,.9,-3.2,.3],[-1.2,1.8,-3,.28],[1.05,1.8,-3.1,.3]])poser(O4.pousse,'#8f9a4a',UNI,en(x,y+t*.42,z,0,x*7,0,[t,t,t]))
  return fin()}
 const cache={}
 const forme=nom=>cache[nom]??=nom==='temple'?pyramide():(()=>{let A=atelier();lieux[nom](A);return A.fin()})()
 function poser(p,nom){let o=new T.Mesh(forme(nom),nom==='temple'?details143.outils.mat:roche150.amas);o.castShadow=o.receiveShadow=true;p.add(o);o.userData.butte=nom;return o}
 // Les rochers en bordure du port et des ruines : du grès en couches, un seul dessin par région. liste : [x, y, z, largeur, hauteur, profondeur].
 const GRES={port:{herbe:['#7f9a4a','#cfd486'],roc:['#c9a26e','#b98f5e','#d6b884','#ae8456'],strates:2,detail:10,couvert:{seuil:1.02,epais:.015,tons:['#e6c88c','#f6e2b0']}},ruines:{herbe:['#8f8f48','#cbbd6c'],roc:['#c27a4c','#ad6540','#d18d5a','#b87048'],strates:2.2,detail:10,couvert:{seuil:1.02,epais:.015,tons:['#cf8f56','#e6b075']}}}
 // Jamais deux fois le même : dressé, fendu en deux ou couché en dalles, avec ses éboulis et ses herbes au pied.
 function bloc(A,x,y,z,w,h,d,i,o){
  let r=graine(1301+i*53),a=i*1.9,g=1301+i*53,c=Math.cos(a),s=Math.sin(a),en=(u,v)=>[x+u*c+v*s,z-u*s+v*c],petits={...o,detail:5},haut=y+h*.42
  if(h<1.1)A.rocher(x,y,z,w,h,d,a,g,o)
  else if(i%3===0){A.rocher(...plus(en(-.12*w,0),y),w*.8,h*1.06,d*.86,a,g,o);A.rocher(...plus(en(.3*w,.12*d),y-h*.16),w*.56,h*.72,d*.74,a+1.1,g+7,o)}
  else if(i%3===1){A.rocher(...plus(en(-.24*w,-.04*d),y),w*.62,h*1.1,d*.88,a,g,o);A.rocher(...plus(en(.25*w,.06*d),y-h*.08),w*.6,h*.9,d*.8,a+.5,g+7,o);A.rocher(...plus(en(.02*w,.33*d),y-h*.24),w*.5,h*.5,d*.44,a+2,g+11,petits)}
  else{A.rocher(x,y-h*.2,z,w,h*.66,d*.96,a,g,o);A.rocher(...plus(en(-.08*w,-.06*d),y+h*.2),w*.74,h*.56,d*.72,a+.8,g+7,{...o,vol:true});if(h>1.6)A.rocher(...plus(en(.1*w,-.08*d),y+h*.42),w*.42,h*.3,d*.4,a+1.9,g+11,{...petits,vol:true})}
  // Les éclats tombés au pied, du plus gros au plus petit.
  for(let k=0;k<9;k++){let t=k*2.4+i,q=.5+.12*r(),e=(k<3?.34:k<6?.2:.12)*(.8+.5*r()),[X,Z]=en(w*q*Math.cos(t),d*q*Math.sin(t));A.rocher(X,e*.2,Z,e*1.3,e,e*1.1,t,g+20+k,{...o,detail:k<3?3:2})}
  for(let k=0;k<3;k++){let t=k*2.1+i*1.3,[X,Z]=en(w*.53*Math.cos(t),d*.53*Math.sin(t)),e=.3+.16*r();A.pose(O4.pousse,o.herbe,M(X,e*.42,Z,0,t,0,e,e,e))}
 }
 const plus=([x,z],y)=>[x,y,z]
 function rochers(p,nom,liste){let A=atelier();liste.forEach(([x,y,z,w,h,d],i)=>bloc(A,x,y,z,w,h,d,i,GRES[nom]));let o=new T.Mesh(A.fin(),roche150.amas);o.castShadow=o.receiveShadow=true;p.add(o);return o}
 return {atelier,bruit,doux,brin,poser,rochers,forme,noms:['crypte','glace','marees','temple']}
})()
