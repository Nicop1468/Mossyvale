// Terrains de combat : un vrai morceau de chaque lieu, avec son sol, sa végétation et sa vie.
// Appelé par stage36 (monde.js) à la première rencontre dans un lieu, puis gardé. Rien ici ne touche aux règles du combat.
const arenes144=(()=>{
 const T=THREE,PI=Math.PI,{V,M,atelier,tube,champignon,galets,cristal,boite,fut,boule,petite,pointe,chapeau}=portails130.outils,D=details143
 const clair=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k),nu=(c,k)=>new T.Color(c).multiplyScalar(k)
 const bruit=(x,z)=>{let i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,h=(a,b)=>{let s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};u=u*u*(3-2*u);v=v*v*(3-2*v);return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v}
 // Distance aux deux cercles de combat : moins de 1, on est dedans.
 const cercle=(x,z)=>Math.min(Math.hypot((x-2)/1.98,(z+.59)/1.64),Math.hypot((x+2)/1.98,(z-.59)/1.64))
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.88,side:T.DoubleSide}),poli=new T.MeshStandardMaterial({vertexColors:true,roughness:.3}),feuille=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide}),vif=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 feuille.defines={...feuille.defines,FEUILLE110:'',LISSE110:''};poli.defines={...poli.defines,LISSE110:''}
 const LIEUX=[
  {sol:['#5f9a3c','#7fb54a','#9ccb5e'],terre:'#c8a26a',pierre:['#b9b2a0','#d2cab6','#a39c8c'],herbe:['#4f8f38','#a4d45c'],fleurs:['#fff8e4','#ffcf4a','#ff7d8f','#b98cf0']},
  {sol:['#345c38','#477a42','#5c8f4a'],terre:'#7f6249',pierre:['#7d8a78','#93a08a','#69766a'],herbe:['#2f6438','#7db85a'],fleurs:['#cdb6ff','#8fd6ff','#fff0c4']},
  {sol:['#cfe6f3','#f4fbff','#b7d8ec'],terre:'#a9daf0',pierre:['#e6f4fb','#ffffff','#cfe5f2'],herbe:['#8fb8c4','#dff2f4'],fleurs:['#d9f3ff','#ffffff','#a9c8ff']},
  {sol:['#eccb8a','#f9e3b0','#e0ba78'],terre:'#fbecc6',pierre:['#f7ede0','#ffd9c4','#e6d6c4'],herbe:['#7da35a','#c8d98a'],fleurs:['#ff9a86','#fff3d8']},
  {sol:['#c98a52','#dfa868','#b67a45'],terre:'#efcd92',pierre:['#d9a56c','#edc68c','#c08c58'],herbe:['#9a8a45','#dcc56c'],fleurs:['#ffc24a','#ff8a5c','#fff0c8']},
  {sol:['#465a64','#5a717a','#37484f'],terre:'#7c939a',pierre:['#5d747c','#71898f','#4a5f68'],herbe:['#2f7a62','#7fd9ac'],fleurs:['#8dffdc','#b9d4ff']},
  {sol:['#5b9447','#76ad52','#8fc262'],terre:'#ecdcb4',pierre:['#f3e8cc','#e0d0ab','#fff7e2'],herbe:['#4a8a3c','#9ccc5c'],fleurs:['#ffffff','#ffcf4a','#e8607a']},
  null,
  {sol:['#8f7a35','#b3943f','#c9a850'],terre:'#b98c5c',pierre:['#b0a08c','#c9b9a0','#968774'],herbe:['#8f7a30','#dcb658'],fleurs:['#ff9a4a','#ffd25c','#e8653c']}
 ]
 const DALLES=new Set([4,5,6]) // cercles pavés ; ailleurs, une clairière bordée de pierres
 // ---------- Petites formes instanciées
 function brins(){let P=[],N=[],C=[];for(let k=0;k<7;k++){let a=k*2.4,r=.05+.05*(k%3),x=r*Math.cos(a),z=r*Math.sin(a),h=.17+.05*((k*5)%4),p=.05+.035*(k%3),w=.022,c=Math.cos(a+1.5)*w,s=Math.sin(a+1.5)*w,t=[x+p*Math.cos(a),h,z+p*Math.sin(a)],m=[x+p*.35*Math.cos(a),h*.55,z+p*.35*Math.sin(a)]
   for(let f of [[[x-c,0,z-s],[x+c,0,z+s],[m[0]+c*.8,m[1],m[2]+s*.8]],[[x-c,0,z-s],[m[0]+c*.8,m[1],m[2]+s*.8],[m[0]-c*.8,m[1],m[2]-s*.8]],[[m[0]-c*.8,m[1],m[2]-s*.8],[m[0]+c*.8,m[1],m[2]+s*.8],t]])for(let q of f){P.push(...q);N.push(.25*Math.cos(a),1,.25*Math.sin(a));let u=.42+.58*q[1]/h;C.push(u,u,u)}}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
 // Une fleur : tige, deux feuilles, pétales en coupe. La corolle est blanche, teintée par l'instance ; le cœur est à part.
 function corolle(n,l,w,creux){let P=[],N=[],C=[];for(let k=0;k<n;k++){let a=k/n*2*PI,pt=(r,d,y)=>[r*Math.cos(a)-d*Math.sin(a),y,r*Math.sin(a)+d*Math.cos(a)],o=pt(.012,0,.2),g=pt(l*.6,-w,.2+creux*.6),d=pt(l*.6,w,.2+creux*.6),b=pt(l,0,.2+creux),bg=pt(l*.9,-w*.55,.2+creux*.95),bd=pt(l*.9,w*.55,.2+creux*.95)
   for(let f of [[o,d,g],[g,d,bd],[g,bd,bg],[bg,bd,b]])f.forEach(q=>{P.push(...q);N.push(.2*Math.cos(a),1,.2*Math.sin(a));let u=q===o?.62:1;C.push(u,u,u)})}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
 let F=null
 const formes=()=>F??={brins:brins(),fleurs:[corolle(8,.105,.026,.012),corolle(5,.1,.046,.045),corolle(6,.075,.034,.085)],
  tige:(()=>{let o=atelier();o.pose(new T.CylinderGeometry(.007,.01,.2,4),['#3f7a34','#6aa848'],M(0,.1,0));for(let s of [-1,1])o.pose(petite,'#5b9a40',M(s*.045,.05,0,0,0,s*.75,.1,.018,.035));o.pose(petite,'#ffc83c',M(0,.213,0,0,0,0,.045,.034,.045));return o.fin()})()}
 function semer(p,geo,m,l,teinte,ombre){if(!l.length)return;let o=new T.InstancedMesh(geo,m,l.length);l.forEach(([x,y,z,s,a,c],i)=>{o.setMatrixAt(i,M(x,y,z,0,a,0,s));if(teinte)o.setColorAt(i,new T.Color(c))});o.castShadow=!!ombre;o.receiveShadow=true;o.frustumCulled=false;p.add(o);return o}
 // ---------- Le lieu
 function batir(root,id){
  let L0=LIEUX[id],g=group(root),S=atelier(),P=atelier(),E=atelier(),G=atelier(),graine=911+id*77,r=(a=1,b)=>{graine=graine*48271%2147483647;let q=graine/2147483647;return b===undefined?q*a:a+q*(b-a)},vie=[],blobs=[],un=l=>l[Math.floor(r(l.length))]
  let dalles=DALLES.has(id),relief=(x,z)=>{let e=cercle(x,z);if(e<1.25)return 0;let k=clamp((e-1.25)*1.4,0,1);return k*(.12*bruit(x*.7+9,z*.7)+(id===3?-.0:clamp((-3-z)*.13,0,.6)*bruit(x*.35+id,2)+.05*bruit(x*2,z*2)))}
  const rive=x=>-3.35+.32*Math.sin(x*.7+.6)+.14*Math.sin(x*1.9)
  // Le sol : une seule nappe, peinte par endroits.
  {let geo=new T.PlaneGeometry(34,26,150,116).rotateX(-PI/2),p=geo.attributes.position,C=new Float32Array(p.count*3),[a,b,c]=L0.sol.map(k=>new T.Color(k)),t=new T.Color(L0.terre),q=new T.Color(),sombre=nu(L0.terre,.72),mouille=new T.Color('#c9a56c')
   for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i),n=bruit(x*.55+id*7,z*.55)*.6+bruit(x*1.7,z*1.7+id)*.4,f=bruit(x*5.3,z*5.3),e=cercle(x,z)+(f-.5)*.16+(n-.5)*.2;q.copy(a).lerp(b,clamp(n*1.9-.35,0,1)).lerp(c,clamp((n-.62)*3,0,1)*.8).multiplyScalar(.9+.18*f)
    // La terre battue des combats, et le petit chemin qui relie les deux cercles.
    let ch=Math.abs(z+x*.295)-(.42+.14*Math.sin(x*3)),k=dalles?0:Math.max(1-clamp((e-1)*4.5,0,1),Math.abs(x)<2.4?1-clamp(ch*3.4,0,1):0);if(k>0)q.lerp(sombre.clone().lerp(t,clamp(.35+1.1*f*n+.35*(1-e),0,1)),k*.96)
    if(id===3){let d=z-rive(x);q.lerp(mouille,clamp(1-d/.9,0,1)*.75)}
    let y=relief(x,z);if(id===3)y-=clamp((rive(x)-z)*.22,0,.8);p.setY(i,y);C.set([q.r,q.g,q.b],i*3)}
   geo.setAttribute('color',new T.BufferAttribute(C,3));geo.computeVertexNormals();let o=new T.Mesh(geo,id===2?new T.MeshStandardMaterial({vertexColors:true,roughness:.7}):mat);o.receiveShadow=true;g.add(o)}
  const pierre=(x,z,w,h=w*.6,y=0,k)=>S.pose(galets[Math.floor(r(4))],k||[nu(un(L0.pierre),.78),un(L0.pierre)],M(x,y+relief(x,z)+h*.2,z,r(-.2,.2),r(6.3),r(-.2,.2),w,h,w*r(.75,1)))
  // ---------- Les deux cercles
  for(let s of [-1,1]){let X=s*2,Z=-s*.59,R=1.98,Q=1.64
   if(dalles){
    // Pavage rayonnant, joint par joint.
    let [A,B1,C1]=L0.pierre,rangs=[[.0,.3,1],[.32,.6,12],[.62,.86,18],[.88,1.03,30]]
    for(let [i,[r0,r1,n]] of rangs.entries())for(let k=0;k<n;k++){let j=n===1?0:.02/(r0+r1),a0=k/n*2*PI+j+i*.13,a1=(k+1)/n*2*PI-j+i*.13,f=new T.Shape(),m=n===1?28:5;for(let q=0;q<=m;q++){let a=a0+(a1-a0)*q/m;f[q?'lineTo':'moveTo'](r1*R*Math.cos(a),r1*Q*Math.sin(a))}if(r0)for(let q=m;q>=0;q--){let a=a0+(a1-a0)*q/m;f.lineTo(r0*R*Math.cos(a),r0*Q*Math.sin(a))}
     let geo=new T.ExtrudeGeometry(f,{depth:.05,bevelEnabled:true,bevelSize:.014,bevelThickness:.016,bevelSegments:1,curveSegments:1}).rotateX(-PI/2),k0=i===3?(k%5===0?(id===5?'#5fe6bd':gold):C1):i===2?(k%2?A:B1):i===1?(k%3?B1:C1):A;S.pose(geo,nu(k0,.9+.2*r()),M(X,.03+.006*r(),Z))}
    S.pose(new T.CylinderGeometry(1,1.02,.05,56),nu(L0.pierre[2],.55),M(X,.03,Z,0,0,0,R*1.05,1,Q*1.05))
    // Au centre, l'emblème du lieu.
    let e=k=>P.pose(...k);if(id===4){e([new T.CylinderGeometry(.19,.19,.02,28),gold,M(X,.118,Z)]);for(let k=0;k<12;k++){let a=k*PI/6;e([pointe,k%2?gold:'#ffdf8a',M(X+.33*Math.cos(a),.112,Z+.27*Math.sin(a),PI/2,0,-a+PI/2+PI,.07,k%2?.13:.2,.02)])}}
    else for(let k=0;k<(id===5?6:5);k++){let a=k/(id===5?6:5)*2*PI;e([petite,id===5?'#5fe6bd':gold,M(X+.26*Math.cos(a),.114,Z+.22*Math.sin(a),0,-a,0,.32,.02,.13)])}
   }else for(let k=0;k<27;k++){let a=k/27*2*PI+r(-.05,.05),w=r(.24,.4),x=X+R*1.07*Math.cos(a),z=Z+Q*1.09*Math.sin(a);if(Math.abs(z+x*.295)<.46&&Math.abs(x)<1.1)continue
     if(id===3&&k%3===1){coquille(x,z,r(.8,1.15),un(['#ffc4b0','#fff0dc','#f7a58e']),r(6))}else pierre(x,z,w,w*r(.55,.8))}
   // Le sol tassé : petits cailloux et traces de pas.
   for(let k=0;k<16;k++){let a=r(6.3),d=Math.sqrt(r(.05,.8));if(!dalles)S.pose(galets[k%4],nu(L0.terre,r(.7,1.08)),M(X+R*d*Math.cos(a),.012,Z+Q*d*Math.sin(a),0,r(6),0,r(.05,.12),.045,r(.05,.1)))}
  }
  // ---------- Pièces de décor
  function coquille(x,z,t,k,a){let y=relief(x,z);for(let j=-3;j<=3;j++)S.pose(pointe,j%2?k:'#fff8ec',M(x+t*.045*j*Math.cos(a),y+.05,z-t*.045*j*Math.sin(a),PI/2-.3,a,j*.16,.07*t,.3*t,.05*t));S.pose(petite,k,M(x-.13*t*Math.sin(a),y+.05,z-.13*t*Math.cos(a),0,a,0,.12*t,.06*t,.08*t))}
  function etoile(x,z,t,k){let y=relief(x,z)+.012,f=new T.Shape(),n=60;for(let q=0;q<=n;q++){let a=q/n*2*PI,d=t*(.085+.15*Math.pow(.5+.5*Math.cos(5*a),1.6));f[q?'lineTo':'moveTo'](d*Math.cos(a),d*Math.sin(a))}let m=M(x,y,z,0,r(6),0);S.pose(new T.ExtrudeGeometry(f,{depth:.02,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:3}).rotateX(-PI/2),[nu(k,.8),k],m);for(let q=0;q<5;q++)for(let w of [.05,.1,.15])S.pose(petite,'#ffe9cf',m.clone().multiply(M(w*t*Math.cos(q*1.2566),.052,-w*t*Math.sin(q*1.2566),0,0,0,.026*t)))}
  // Arbre : tronc noueux, racines, branches, et des touffes de vraies feuilles.
  function arbre(x,z,h,tons,ecorce=['#5f3f2a','#8d6242']){let y=relief(x,z)-.05,p=r(-.25,.25),R=.13*h
   S.pose(tube([[0,0,0],[.04*h+p*.2,h*.25,0],[-.03*h+p*.6,h*.5,.03*h],[p,h*.72,0]],u=>R*(1.35-1.05*u)*(1+.35*Math.max(0,.18-u)*5),[ecorce[0],ecorce[1],ecorce[0]],12,9),null,M(x,y,z));for(let k=0;k<5;k++){let a=k*1.257+r(.6);S.pose(tube([[0,h*.09,0],[R*1.5*Math.cos(a),h*.03,R*1.5*Math.sin(a)],[R*2.9*Math.cos(a),-.05,R*2.9*Math.sin(a)]],u=>R*.55*(1-.75*u),ecorce,6,6),null,M(x,y,z))}
   for(let k=0;k<3;k++){let a=k*2.1+r(1);S.pose(tube([[p*.6,h*.46,0],[.18*h*Math.cos(a)+p,h*.62,.18*h*Math.sin(a)],[.3*h*Math.cos(a)+p,h*.78,.3*h*Math.sin(a)]],u=>R*.55*(1-.7*u),ecorce,6,6),null,M(x,y,z))}
   for(let k=0;k<7;k++){let a=k*1.047+r(.4),d=k<6?.29*h:0,w=h*r(.44,.54);blobs.push([x+p+d*Math.cos(a),y+h*(k<6?.76+.1*(k%2):1),z+d*Math.sin(a),w,w*.86,w,nu(k<6?tons[k%2]:tons[2],r(.92,1.08)),r(6)])}}
  function buisson(x,z,t,tons,fruits){let y=relief(x,z);for(let k=0;k<4;k++){let a=k*2.1+r(1),d=k?.27*t:0,w=t*(k?r(.55,.7):.85);blobs.push([x+d*Math.cos(a),y+w*.36,z+d*Math.sin(a)*.8,w,w*.85,w,nu(tons[k%3],r(.92,1.08)),r(6)])}if(fruits)for(let k=0;k<9;k++){let a=k*2.4,q=r(.3,.52)*t;S.pose(petite,un(fruits),M(x+q*Math.cos(a),y+t*(.62-.5*q/t)+.04,z+q*Math.sin(a),0,0,0,.09*r(.8,1.2)))}}
  function barriere(x0,z0,x1,z1,n){let a=Math.atan2(z0-z1,x1-x0),l=Math.hypot(x1-x0,z1-z0)/n;for(let k=0;k<=n;k++){let x=x0+(x1-x0)*k/n,z=z0+(z1-z0)*k/n,y=relief(x,z);S.pose(fut,['#8a5a36','#c08a56'],M(x,y+.32,z,r(-.05,.05),0,r(-.06,.06),.13,.76,.13));S.pose(petite,'#d6a069',M(x,y+.7,z,0,0,0,.14,.07,.14));if(k<n)for(let h of [.27,.5])S.pose(boite,[nu('#a8713f',r(.85,1)),nu('#c98f58',r(.9,1.05))],M(x+(x1-x0)/n/2,y+h,z+(z1-z0)/n/2,0,a,r(-.05,.05),l*1.06,.09,.045))}}
  // Une lanterne en papier, suspendue à sa corde.
  function guirlande(a,b,n,tons){let pt=u=>V(...a).lerp(V(...b),u).add(V(0,-Math.sin(u*PI)*.7,0));S.pose(tube([0,.2,.4,.6,.8,1].map(pt),.014,['#4a3428'],20,5),null,M(0,0,0));for(let k=1;k<=n;k++){let p=pt(k/(n+1)),c=tons[k%tons.length];S.pose(fut,'#5a3c28',M(p.x,p.y-.1,p.z,0,0,0,.14,.04,.14));E.pose(new T.LatheGeometry([[.05,0],[.13,.07],[.155,.16],[.13,.25],[.05,.32]].map(q=>new T.Vector2(...q)),12),[nu(c,1.12),nu(c,.86)],M(p.x,p.y-.44,p.z));for(let j=0;j<3;j++)S.pose(new T.TorusGeometry([.135,.157,.135][j],.006,4,16),nu(c,.6),M(p.x,p.y-.37+j*.09,p.z,PI/2));S.pose(fut,'#5a3c28',M(p.x,p.y-.45,p.z,0,0,0,.12,.03,.12));halo(p.x,p.y-.28,p.z,c,1)}}
  function halo(x,y,z,k,t,o=.5){let s=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:k,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending}));s.position.set(x,y,z);s.scale.setScalar(t);g.add(s);return s}
  function souche(x,z,t){let y=relief(x,z);S.pose(new T.CylinderGeometry(.42,.52,.5,18),['#5d3d28','#94683f'],M(x,y+.2*t,z,0,r(6),0,t));for(let k=5;k>0;k--)S.pose(new T.CylinderGeometry(.075*k,.075*k,.02,20),k%2?'#d9a767':'#efcf92',M(x,y+t*(.455+.004*(5-k)),z,0,0,0,t));for(let k=0;k<4;k++){let a=k*1.6+.4;S.pose(tube([[.36*Math.cos(a),.18,.36*Math.sin(a)],[.62*Math.cos(a),.04,.62*Math.sin(a)],[.85*Math.cos(a),-.05,.85*Math.sin(a)]],u=>.13*(1-.8*u),['#6b472e','#7d5638'],5,6),null,M(x,y,z,0,0,0,t))}}
  // Semis d'herbes et de fleurs, en laissant les cercles et le chemin libres.
  let libre=(x,z)=>cercle(x,z)>1.2&&(dalles||Math.abs(x)>1.6||Math.abs(z+x*.295)>.75)&&(id!==3||z>rive(x)+.8)
  function pre(n,nf){let h=[],f=[[],[],[]],[a,b]=L0.herbe.map(k=>new T.Color(k));for(let i=0;i<n*3&&h.length<n;i++){let x=r(-9,9),z=r(-6.8,5.6);if(!libre(x,z)||bruit(x*1.1+3,z*1.1)<.3)continue;h.push([x,relief(x,z)-.01,z,r(.8,1.7),r(6.3),a.clone().lerp(b,clamp(bruit(x*.8,z*.8)*.7+r(.4),0,1))])}
   semer(g,formes().brins,feuille,h,true);for(let i=0,m=0;i<nf*4&&m<nf;i++){let x=r(-7.6,7.6),z=r(-5.4,4);if(!libre(x,z)||bruit(x*.9+20,z*.9)<.46)continue;let k=Math.floor(bruit(x*.6+50,z*.6)*2.99),c=L0.fleurs[Math.floor(bruit(x*.5+80,z*.5+3)*L0.fleurs.length*.999)];f[k].push([x,relief(x,z),z,r(1.05,1.75),r(6.3),c]);m++}
   f.forEach((l,k)=>semer(g,formes().fleurs[k],feuille,l,true,true));semer(g,formes().tige,feuille,f.flat().map(q=>q.slice(0,5)),false)}
  const forte=eco63()?.5:1
  // ---------- Chaque lieu
  if(id===0||id===8){let auto=id===8,tons=auto?['#c9702c','#dd9434','#efb648']:['#4a8f3c','#63a847','#84c254']
   pre(1300*forte,auto?46:120)
   for(let [x,z,h] of [[-7.2,-5.6,3.5],[-4.4,-6.6,3.1],[-1.4,-7.1,3.4],[1.9,-6.7,3],[4.7,-6.9,3.5],[7.5,-5.4,3.2],[-7.9,-1.6,2.7],[8.1,-1.2,2.8]])arbre(x,z,h,auto&&r()<.4?['#b8482c','#cf6233','#e58a42']:tons)
   for(let [x,z,t] of [[-5.8,-3.9,1.1],[5.9,-3.7,1.15],[-6.7,1.9,1],[6.8,2.2,1.05],[-3,-5.3,.95],[3.2,-5.2,.95],[.5,-5.6,.85]])buisson(x,z,t,auto?['#a8602a','#c4822f','#d9a03c']:['#3f8238','#549a41','#6fb04c'],auto?['#e0452f','#ffb03a']:x<0?['#ff8fa6','#ffd0da']:['#e24f52','#ff8a7a'])
   barriere(-6.4,-4.7,-.6,-4.75,6);barriere(1.6,-4.7,6.6,-4.5,5)
   souche(-4.95,2.5,.85);for(let k=0;k<3;k++)champignon(S,null,-4.5+k*.2,.0,2.95-k*.1,.2+.07*k,['#d9563c','#ff8f6a'],.2);D.buche(g,5.2,.2,2.75,1.3,.42,.5)
   if(auto){for(let [x,z,t] of [[-5.5,-2.7,.62],[-4.9,-2.45,.42],[5.2,-2.6,.55],[4.75,-3.05,.38]]){let y=relief(x,z);for(let k=0;k<9;k++){let a=k*.698;S.pose(boule,k%2?'#f08a2c':'#e2741f',M(x+.21*t*Math.cos(a),y+.3*t,z+.21*t*Math.sin(a),0,-a,0,.55*t,.62*t,.4*t))}S.pose(tube([[0,.5,0],[.03,.68,0],[.12,.78,.04]],.05,['#5f7a34','#86a044'],5,6),null,M(x,y,z,0,0,0,t))}
    let f=[];for(let k=0;k<230*forte;k++){let x=r(-8,8),z=r(-5.6,4.4);f.push([x,relief(x,z)+.015+(cercle(x,z)<1?.004:0),z,r(.6,1.15),r(6.3),un(['#d9562c','#ef9a35','#f7c74e','#b8432a'])])}let o=new T.ShapeGeometry((()=>{let s=new T.Shape();s.moveTo(0,-.09);s.quadraticCurveTo(.075,-.03,.035,.03);s.lineTo(.06,.045);s.quadraticCurveTo(.02,.06,0,.12);s.quadraticCurveTo(-.02,.06,-.06,.045);s.lineTo(-.035,.03);s.quadraticCurveTo(-.075,-.03,0,-.09);return s})(),5).rotateX(-PI/2);o.setAttribute('color',new T.Float32BufferAttribute(new Array(o.attributes.position.count*3).fill(1),3));semer(g,o,feuille,f,true)}
   else{// Une ruche de paille, sur son banc.
    let x=-5.75,z=-1.35,y=relief(x,z);S.pose(boite,['#8a5a36','#b98550'],M(x,y+.26,z,0,.2,0,.8,.07,.5));for(let s of [-1,1])S.pose(boite,'#7a4e2e',M(x+s*.28,y+.12,z-s*.05,0,.2,0,.08,.26,.4));for(let k=0;k<6;k++)S.pose(new T.TorusGeometry([.24,.26,.25,.22,.16,.08][k],.055,7,20),k%2?'#e9b954':'#d9a03e',M(x,y+.34+k*.083,z,PI/2));S.pose(petite,'#5a3820',M(x+.05,y+.4,z+.28,0,0,0,.13,.1,.06))}
  }
  if(id===1){let tons=['#24573a','#33704a','#4a8c52']
   pre(1000*forte,60);for(let [x,z,h] of [[-7.4,-4.4,4.4],[-4.9,-6.4,4.2],[-2.1,-7.2,4.5],[.9,-6.8,4.1],[3.6,-7,4.4],[6.2,-5.9,4.3],[8.2,-2.8,4]])arbre(x,z,h,tons,['#3f2d28','#6a4a3a'])
   for(let [x,z,t] of [[-5.9,-3.3,.95],[6.1,-3.4,1.05],[-6.9,1.5,1.05],[7,1.7,1]])buisson(x,z,t,['#2b6440','#3b7a48','#54955a'],['#a78cff','#d9c4ff'])
   for(let [x,z,t,k] of [[-5.1,-4.6,1.9,0],[-4.2,-4.9,1.25,1],[5.1,-4.7,2.1,1],[4.15,-5,1.3,0],[-6.2,-1.1,1.2,1],[6.4,-1,1.25,0],[-5.2,2.5,.7,0],[-4.85,2.8,.45,1],[5.3,2.6,.75,1],[5.75,2.35,.5,0],[.2,-5,.8,1]])champignon(S,E,x,relief(x,z)-.03,z,t,k?['#7a4fc4','#b99cf5']:['#c23f5c','#ff8f9c'],x<0?.09:-.09)
   guirlande([-6.9,3.6,-4.6],[-1.6,3.5,-5.6],4,['#ffb84a','#ff8a5a','#ffd56a']);guirlande([1.2,3.5,-5.6],[6.6,3.7,-4.7],4,['#ffd56a','#ff9a5a','#ffb84a'])
   // Fougères : des frondes qui s'enroulent.
   for(let [x,z] of [[-5.4,-1.9],[5.4,-2],[-2.6,-4.6],[2.4,-4.7],[-6.2,3],[6.3,3.1]])for(let k=0;k<7;k++){let a=k*.9+r(.3),y=relief(x,z),pt=u=>[x+.75*u*Math.cos(a),y+.55*Math.sin(u*2.5),z+.75*u*Math.sin(a)];G.pose(tube([0,.35,.7,1].map(pt),u=>.016*(1-.6*u),['#3d6f3c','#7bb45c'],8,4),null,M(0,0,0));for(let j=1;j<10;j++)for(let s of [-1,1]){let u=j/10,[X,Y,Z]=pt(u),l=.24*Math.sin(Math.min(1,.25+u)*PI)+.05;G.pose(petite,nu('#4f8f4a',.85+.5*u),M(X-s*.5*l*Math.sin(a),Y,Z+s*.5*l*Math.cos(a),0,-a+s*1.2,0,l,.012,.055))}}
   souche(-3.1,3.35,.7)}
  if(id===2){
   for(let [x,z,w,h] of [[-6.6,-8.4,6,4.8],[-1.7,-9.3,6.6,6],[3.4,-8.8,6,5],[7.9,-7.8,5.4,4.6]])D.montagne(g,x,-.2,z,w,h,w*.8,'#6f93b4')
   const sapin=(x,z,h)=>{let y=relief(x,z)-.03;S.pose(new T.CylinderGeometry(.08*h,.12*h,.4*h,9),['#4f3a30','#7a5a45'],M(x,y+.15*h,z));for(let k=0;k<4;k++){let R=h*(.36-.075*k),Y=y+h*(.24+.2*k),n=13;for(let j=0;j<n;j++){let a=j/n*2*PI+k*.3;S.pose(pointe,[nu('#2f6a68',.9),'#4f918a'],M(x+R*.45*Math.cos(a),Y+.02*h,z+R*.45*Math.sin(a),0,-a,1.12,.14*h,R*1.12,.17*h));S.pose(petite,'#f5fcff',M(x+R*.55*Math.cos(a),Y+.055*h,z+R*.55*Math.sin(a),0,-a,-.42,R*.72,.05*h,.12*h))}S.pose(pointe,['#3a7a75','#5a9d95'],M(x,Y+.12*h,z,0,0,0,R*1.1,.3*h,R*1.1))}S.pose(pointe,['#eaf7ff','#ffffff'],M(x,y+1.06*h,z,0,0,0,.13*h,.24*h,.13*h))}
   for(let [x,z,h] of [[-7.1,-4.6,2.7],[-5.2,-5.6,2.3],[-2.9,-6,2.5],[2.7,-6.1,2.4],[5.3,-5.5,2.6],[7.3,-4.3,2.7],[-6.9,-2.2,1.5],[6.5,-1,1.35],[7.8,-.3,2.2],[-6.6,3.1,.9]])sapin(x,z,h)
   for(let [x,z,h] of [[-5.5,-2.8,1.15],[5.5,-2.9,1.3],[-.1,-5.2,1.35],[-5.2,2.3,.8],[6.1,2.1,1]])D.cristaux(g,x,relief(x,z)-.04,z,h,x<0?0:1)
   for(let k=0;k<26;k++){let x=r(-8,8),z=r(-5.4,3.8);if(cercle(x,z)>1.4)S.pose(boule,['#cfe6f4','#ffffff'],M(x,relief(x,z)-.03,z,0,r(6),0,r(.5,1.3),r(.14,.34),r(.4,.9)))}
   // Un bonhomme de neige qui regarde le combat.
   {let x=-5.75,z=-.75,y=relief(x,z);for(let [h,t] of [[.27,.72],[.72,.52],[1.08,.38]])S.pose(boule,['#d5e9f5','#ffffff'],M(x,y+h,z,0,0,0,t,t*.92,t));S.pose(pointe,'#f0882f',M(x+.05,y+1.08,z+.28,PI/2,0,0,.07,.26,.07));for(let s of [-1,1]){S.pose(petite,'#26303c',M(x+s*.08,y+1.16,z+.175,0,0,0,.05));S.pose(tube([[s*.22,.78,.05],[s*.48,.98,.08],[s*.62,1.02,.12]],.018,['#6a4a35'],5,5),null,M(x,y,z));S.pose(tube([[s*.48,.98,.08],[s*.55,1.12,.08]],.012,['#6a4a35'],3,4),null,M(x,y,z))}for(let k=0;k<3;k++)S.pose(petite,'#26303c',M(x,y+.62+k*.12,z+.265-.012*k,0,0,0,.05));S.pose(new T.TorusGeometry(.19,.052,7,22),['#c8413c','#e8635a'],M(x,y+.93,z,PI/2));S.pose(boite,'#d94f48',M(x+.14,y+.78,z+.23,0,0,.12,.1,.3,.05));S.pose(new T.CylinderGeometry(.13,.15,.2,16),'#2f5a72',M(x,y+1.35,z));S.pose(new T.CylinderGeometry(.23,.23,.03,18),'#264a5e',M(x,y+1.25,z))}
   for(let s of [-1,1])for(let k=0;k<7;k++)S.pose(petite,'#a3cbe2',M(-6.4+k*.42,relief(-6.4+k*.42,3.1-.2*k)+.004,3.15-.2*k+s*.07,0,.45,0,.17,.012,.09))
   for(let s of [-1,1]){let o=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#c4ecfb',roughness:.08,transparent:true,opacity:.55}));o.scale.set(1.9,1,1.56);o.position.set(s*2,.012,-s*.59);o.receiveShadow=true;g.add(o)}
  }
  if(id===3){
   // La mer, transparente au bord, et son écume qui va et vient.
   let mer=new T.PlaneGeometry(36,14,120,40).rotateX(-PI/2).translate(0,0,-9.9),p=mer.attributes.position,C=new Float32Array(p.count*4),a=new T.Color('#8fe9dc'),b=new T.Color('#2fb3c4'),c=new T.Color('#1877ae'),q=new T.Color()
   for(let i=0;i<p.count;i++){let d=rive(p.getX(i))-p.getZ(i),n=bruit(p.getX(i)*.6,p.getZ(i)*1.4);q.copy(a).lerp(b,clamp(d/1.4+n*.3,0,1)).lerp(c,clamp((d-1.3)/3+n*.25-.1,0,1));C.set([q.r,q.g,q.b,clamp(d*1.6+.1,0,.94)],i*4)}
   mer.setAttribute('color',new T.BufferAttribute(C,4));let o=new T.Mesh(mer,new T.MeshStandardMaterial({vertexColors:true,transparent:true,roughness:.14,depthWrite:false}));o.position.y=-.03;o.receiveShadow=true;g.add(o)
   for(let k=0;k<3;k++){let l=[];for(let x=-13;x<=13;x+=.5)l.push([x,0,rive(x)-.02-k*.95+.1*Math.sin(x*2.3+k*2)]);let e=atelier();e.pose(tube(l,u=>(k?.035:.06)*(.35+.65*Math.abs(Math.sin(u*31+k*3))),['#ffffff'],150,5),null,M(0,0,0,0,0,0,1,.35,1));let f=new T.Mesh(e.fin(),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:k?.5:.9,depthWrite:false}));f.position.y=.015;g.add(f);vie.push(t=>{f.position.z=.13*Math.sin(t*.9-k*1.1);f.material.opacity=(k?.42:.8)+.16*Math.sin(t*.9-k*1.1+1)})}
   for(let [x,z,ry,t] of [[-6.7,-2.7,.6,1.05],[-5.6,-3.1,3.4,.85],[6.6,-2.8,2.6,1.1],[7.5,-1.2,1.2,.9],[-7.7,.9,5,.95]])D.palmier(g,x,relief(x,z),z,ry,t)
   pre(260*forte,0);for(let [x,z] of [[-5.2,1.9],[5.3,2.1],[-3.6,3.4],[4.4,-2.4],[-4.7,-1.9]])etoile(x,z,r(1.1,1.5),un(['#ef7a56','#f7b14a','#e8607a']));for(let k=0;k<20;k++){let x=r(-7,7),z=r(-2.6,4);if(cercle(x,z)>1.35)coquille(x,z,r(.45,.8),un(['#ffc4b0','#fff0dc','#f7a58e','#d9c2f0']),r(6))}
   for(let k=0;k<9;k++){let x=-8+k*2+r(-.5,.5),z=rive(x)-r(.5,2.4);pierre(x,z,r(.5,1),r(.4,.75),-.12,['#5c6f74','#a9b4ae'])}
   // Parasol, serviette et seau : quelqu'un était là.
   {let x=5.4,z=-1.75,y=relief(x,z);S.pose(fut,'#f7ead0',M(x,y+.85,z,.1,0,-.14,.055,1.9,.055));for(let k=0;k<12;k++){let geo=new T.ConeGeometry(1,.42,2,1,true,k*PI/6,PI/6);S.pose(geo,k%2?'#fff6e2':'#ef6a50',M(x+.13,y+1.78,z+.09,.1,0,-.14,.98,1,.98))}S.pose(petite,gold,M(x+.16,y+2.02,z+.11,0,0,0,.1));for(let k=0;k<6;k++)S.pose(boite,k%2?'#fff6e2':'#3aa6b0',M(x-.55+k*.17,y+.02,z+.75,0,.12,0,.172,.025,.72));S.pose(new T.CylinderGeometry(.14,.1,.22,14),['#d9483c','#ff7a5c'],M(x+.75,y+.11,z+.7));S.pose(new T.TorusGeometry(.13,.012,5,14,PI),'#fff',M(x+.75,y+.22,z+.7))}
   // Une petite barque tirée au sec.
   {let x=-4.55,z=-2.75,y=relief(x,z),n=18,m=M(x,y+.12,z,.0,.5,.09);for(let e=0;e<4;e++)for(let s of [-1,1]){let l=[];for(let k=0;k<=n;k++){let u=k/n*2-1,w=(.24+.085*e)*Math.sqrt(1-Math.pow(Math.abs(u),2.6));l.push([u*(.95+.06*e),.02+.1*e+.13*u*u,s*w])}S.pose(tube(l,.052,[e===3?'#fff0d2':e%2?'#c0683c':'#a9572f'],24,6),null,m)}for(let u of [-.4,.15])S.pose(boite,['#a8713f','#d09a60'],m.clone().multiply(M(u,.3,0,0,0,0,.16,.04,.9)));S.pose(boite,'#7a4a2c',m.clone().multiply(M(0,.03,0,0,0,0,1.5,.03,.34)));S.pose(tube([[-.7,.36,.1],[0,.4,.05],[.8,.38,-.1]],.022,['#e0b880'],6,6),null,m);S.pose(petite,'#e0b880',m.clone().multiply(M(.9,.38,-.12,0,0,0,.3,.03,.13)))}
  }
  if(id===4){
   pre(420*forte,34);for(let [x,z,h] of [[-6.6,-4.9,3.7],[-4.4,-5.5,3.7],[-2.2,-5.9,3.7],[2.2,-5.9,3.7],[4.4,-5.5,2.1],[6.6,-4.9,3.7],[-6.3,-1.2,1.5],[6.4,-.9,2.1]])D.colonne(g,x,relief(x,z)-.06,z,h)
   for(let [x0,z0,x1,z1] of [[-6.6,-4.9,-4.4,-5.5],[-4.4,-5.5,-2.2,-5.9]]){let a=Math.atan2(z0-z1,x1-x0),l=Math.hypot(x1-x0,z1-z0);S.pose(boite,['#c08c58','#e6bb80'],M((x0+x1)/2,3.92,(z0+z1)/2,0,a,0,l+.9,.34,.85));S.pose(boite,['#d9a86a','#f3d196'],M((x0+x1)/2,4.16,(z0+z1)/2,0,a,0,l+1.05,.16,1));for(let k=0;k<5;k++)S.pose(boite,gold,M(x0+(x1-x0)*(k+.5)/5,3.92,z0+(z1-z0)*(k+.5)/5+.44,0,a,PI/4,.13,.13,.03))}
   // Le tambour tombé de la colonne brisée, et ses éclats.
   for(let [x,z,a] of [[-5.6,.55,.5],[-3.1,-3.7,.4],[2.5,-3.9,1.2]])S.pose(new T.CylinderGeometry(.36,.38,.85,24),['#c98f58','#eec488'],M(x,relief(x,z)+.32,z,PI/2,0,a));for(let k=0;k<22;k++){let x=r(-7.5,7.5),z=r(-5,4);if(cercle(x,z)>1.35)pierre(x,z,r(.18,.6),r(.14,.42))}
   // Au fond, l'arche du soleil et son escalier.
   for(let k=0;k<4;k++)S.pose(boite,['#c98f58',nu('#edc68c',1-.05*k)],M(0,.12+k*.2,-6.2-k*.38,0,0,0,3.6-.1*k,.24,.5));for(let s of [-1,1]){S.pose(boite,['#b57f4c','#e2b478'],M(s*1.35,1.9,-7.6,0,0,0,.75,2.6,.8));S.pose(boite,'#f0cb8e',M(s*1.35,3.2,-7.6,0,0,0,.95,.2,1))}for(let k=0;k<11;k++){let a=(k+.5)/11*PI;S.pose(boite,k%2?'#e6bb80':'#d29f64',M(1.35*Math.cos(a),3.3+1.3*Math.sin(a),-7.6,0,0,a-PI/2,.42,.6,.8))}E.pose(boule,['#ffb63a','#fff0a8'],M(0,3.5,-7.5,0,0,0,1,1,.25));for(let k=0;k<12;k++){let a=k*PI/6;E.pose(pointe,'#ffc84e',M(-.78*Math.sin(a),3.5+.78*Math.cos(a),-7.5,0,0,a,.16,k%2?.28:.44,.1))}halo(0,3.5,-7.2,'#ffcf6a',4,.55)
   for(let s of [-1,1]){let x=s*5.2,z=-2.1,y=relief(x,z);S.pose(new T.LatheGeometry([[.3,0],[.3,.1],[.16,.18],[.12,.62],[.2,.72],[.4,.86],[.42,.96],[.3,.92],[0,.9]].map(p=>new T.Vector2(...p)),20),['#a8703c','#f0c884'],M(x,y,z));P.pose(new T.TorusGeometry(.41,.028,6,26),gold,M(x,y+.95,z,PI/2));for(let k=0;k<5;k++)S.pose(galets[k%4],'#4a2f28',M(x+.17*Math.cos(k*1.3),y+.95,z+.17*Math.sin(k*1.3),0,k,0,.17));flammes141.creer(g,x,y+.95,z,.95,.8)}
   for(let [x,z,t] of [[-6.6,1.7,.85],[6.7,1.5,.95],[-5.4,-3.1,.7]]){let y=relief(x,z);// Cactus en fleur
    S.pose(tube([[0,0,0],[0,.5,0],[.02,1.15,0]],u=>.2*(1-.25*u*u*u),['#4f8a4a','#7db45e'],10,10),null,M(x,y,z,0,0,0,t));S.pose(boule,'#7db45e',M(x+.02*t,y+1.15*t,z,0,0,0,.31*t,.26*t,.31*t));for(let s of [-1,1])S.pose(tube([[s*.1,.45+.1*s,0],[s*.38,.5+.1*s,0],[s*.44,.86+.1*s,0]],.1,['#5a9550','#86bd66'],9,8),null,M(x,y,z,0,0,0,t));for(let k=0;k<26;k++){let a=k*2.4,h=.12+k*.04;S.pose(pointe,'#fff3d0',M(x+.2*t*Math.cos(a),y+h*t,z+.2*t*Math.sin(a),0,-a,-PI/2,.018,.09,.018))}for(let k=0;k<5;k++)S.pose(petite,'#ff7a9a',M(x+.02+.07*t*Math.cos(k*1.26),y+1.3*t,z+.07*t*Math.sin(k*1.26),0,0,0,.09*t,.06*t,.09*t))}
  }
  if(id===5){
   for(let k=0;k<44;k++){let u=k%22,x=(u-10.5)*.86,z=-5.9-r(.8)-(k>21?.5:0),h=r(1.6,3.2);S.pose(galets[k%4],['#2c3b45',un(['#4e6470','#5b737c','#445863'])],M(x,k>21?2.6+r(.8):h*.3,z,r(-.2,.2),r(6),r(-.2,.2),r(1.5,2.2),h,r(1.3,1.9)))}
   for(let s of [-1,1])for(let k=0;k<7;k++)S.pose(galets[k%4],['#2f3f49','#546a75'],M(s*r(7.7,8.5),r(.2,.7),-4.6+k*1.25,0,r(6),0,r(1.3,2),r(1.4,2.8),r(1.3,1.8)))
   let gemme=(x,z,t,n=6)=>{let y=relief(x,z)-.05;for(let k=0;k<n;k++){let a=k*1.05+x,d=k?t*.22:0,l=t*(k?r(.4,.8):1.15);E.pose(cristal,['#1f9f80',k%2?'#d9fff0':'#8dffda'],M(x+d*Math.cos(a),y,z+d*Math.sin(a),k?Math.sin(a)*.45:0,a,k?-Math.cos(a)*.45:.06,t*.26,l,t*.26),true)}for(let k=0;k<5;k++)pierre(x+.42*t*Math.cos(k*1.26),z+.36*t*Math.sin(k*1.26),t*.36,t*.24);let h=halo(x,y+t*.55,z,'#4ff0c0',t*2.4,.32);vie.push(q=>h.material.opacity=.3+.08*Math.sin(q*1.4+x))}
   for(let [x,z,t] of [[-6.4,-4.2,1.9],[6.2,-4.4,2.1],[-2.3,-5,1.15],[3,-5.1,1.3],[-6.9,.6,1.25],[7,.5,1.35],[-5.4,2.9,.65],[5.7,2.9,.7],[-3.3,-3.6,.8],[5.6,-1.7,.95]])gemme(x,z,t)
   for(let [x,z,t] of [[-5.1,-3,.7],[-4.75,-3.3,.45],[4.9,-3.1,.75],[5.35,-2.8,.5],[-5.9,1.9,.6],[6.1,1.8,.55]])champignon(S,E,x,relief(x,z)-.02,z,t,['#2f7fa8','#8fdcff'],.1)
   // Une source claire entre deux rochers.
   {let o=new T.Mesh(new T.CircleGeometry(1,40).rotateX(-PI/2),new T.MeshStandardMaterial({color:'#2fa7a2',emissive:'#0f6a68',emissiveIntensity:.5,roughness:.08}));o.scale.set(1.5,1,.8);o.position.set(.4,.12,-4.15);o.receiveShadow=true;g.add(o);for(let k=0;k<24;k++){let a=k/24*2*PI;S.pose(galets[k%4],['#33454f','#5f7780'],M(.4+1.56*Math.cos(a),.12,-4.15+.88*Math.sin(a),0,a,0,r(.3,.5),r(.24,.4),r(.3,.44)))}for(let k=0;k<4;k++)G.pose(new T.CircleGeometry(.17,16,.3,5.7).rotateX(-PI/2),'#5fae6a',M(-.3+k*.42,.135,-4.15+.3*Math.sin(k*2),0,k,0,1))}
   pre(320*forte,26);for(let k=0;k<30;k++){let x=r(-7.4,7.4),z=r(-4.6,4);if(cercle(x,z)>1.3)pierre(x,z,r(.12,.42))}
   for(let k=0;k<12;k++){let x=(k-5.5)*1.2,l=r(.5,1.3);S.pose(pointe,['#52666f','#2c3b45'],M(x,4.6-l/2,-5.2+r(.6),PI,0,0,r(.25,.45),l,r(.25,.45)))}}
  if(id===6){
   pre(700*forte,90);let haies=['#33753a','#448b42','#5aa04c']
   // Gradins fleuris, drapeaux et public.
   for(let e=0;e<3;e++){let z=-4.7-e*.72,h=.34+e*.36;S.pose(boite,[nu('#c9b78f',.85),nu('#efe2c2',1-.04*e)],M(0,h/2,z,0,0,0,11.6,h,.74));S.pose(boite,'#fff5dc',M(0,h+.02,z+.05,0,0,0,11.7,.05,.8));for(let k=0;k<10;k++)S.pose(boite,'#cdbb93',M(-5.4+k*1.2,h/2,z+.375,0,0,0,.05,h,.012))}
   for(let k=0;k<7;k++){let x=(k-3)*1.95;S.pose(fut,['#6a4a35','#a37a55'],M(x,2.2,-7.25,0,0,0,.1,4.2,.1));P.pose(petite,gold,M(x,4.36,-7.25,0,0,0,.2));if(k<6)for(let j=0;j<7;j++){let u=(j+.5)/7,y=4.1-.55*Math.sin(u*PI);S.pose(new T.ConeGeometry(.13,.3,3),['#e8607a','#ffcf4a','#4aa6c4','#7cc35a'][j%4],M(x+1.95*u,y-.12,-7.22,PI,.5,0,1,1,.15))}if(k<6)S.pose(tube([[x,4.12,-7.25],[x+.97,3.57,-7.25],[x+1.95,4.12,-7.25]],.012,['#7a5a40'],10,4),null,M(0,0,0))}
   for(let s of [-1,1]){for(let k=0;k<4;k++)buisson(s*(6.75+.1*k),-3.2+k*1.6,1.15,haies,s<0?['#fff','#ffcf4a']:['#ff8fa6','#fff']);lampadaires142.creer(g,s*5.15,relief(s*5.15,-2.75),-2.75,0,1.02);// Banderoles aux couleurs des deux camps
    let x=s*4.35;S.pose(boite,s<0?['#2f7d5b','#46a077']:['#b8433c','#e0675a'],M(x,2.35,-7.12,0,0,0,.95,1.7,.05));S.pose(boite,gold,M(x,3.22,-7.1,0,0,0,1.08,.09,.09));P.pose(new T.TorusGeometry(.24,.035,7,24),gold,M(x,2.5,-7.08));P.pose(petite,'#fff3c8',M(x,2.5,-7.07,0,0,0,.22,.22,.06));for(let q=-2;q<=2;q++)S.pose(pointe,s<0?'#2f7d5b':'#b8433c',M(x+q*.19,1.42,-7.12,PI,0,0,.19,.24,.05))}
   for(let [k,i] of [[0,2],[1,24],[2,6],[3,9],[4,22]].entries()){let rang=k%2,x=[-3.6,-1.9,0,1.8,3.5][k],y=[.37,.73][rang],z=[-4.65,-5.37][rang],p=pet(g,i[1]??i,false);p.position.set(x,y,z);p.scale.setScalar(.72);p.rotation.y=-x*.09;vie.push(t=>{let q=Math.abs(Math.sin(t*3.1+k*1.9));p.position.y=y+.12*q*(.5+.5*Math.sin(t*.5+k));p.scale.y=.72*(1-.05*(1-q))})}
  }
  // ---------- Dans l'air : pollen, lucioles, flocons, embruns, étincelles.
  {let [k,n,t,v]=[['#fff3b0',26,.09,.12],['#e8ff9a',30,.16,.1],['#ffffff',70,.085,-.55],['#ffffff',16,.07,.2],['#ffd27a',30,.08,.22],['#a8ffe4',30,.11,.13],['#fff0a8',24,.09,.12],null,['#f0a04a',26,.12,-.35]][id],geo=new T.BufferGeometry(),pos=new Float32Array(n*3),l=[...Array(n)].map(()=>[r(-7.5,7.5),r(4.5),r(-5,3.6),r(6.3)]);geo.setAttribute('position',new T.BufferAttribute(pos,3));let o=new T.Points(geo,new T.PointsMaterial({map:glowTex,color:k,size:t*110,sizeAttenuation:false,transparent:true,depthWrite:false,opacity:.85}));o.frustumCulled=false;g.add(o);vie.push(q=>{o.visible=opts.fx!==false;l.forEach(([x,y,z,p],i)=>{pos[i*3]=x+.5*Math.sin(q*.5+p);pos[i*3+1]=((y+q*v+p)%4.6+4.6)%4.6;pos[i*3+2]=z+.3*Math.cos(q*.4+p*2)});geo.attributes.position.needsUpdate=true})}
  // ---------- Assemblage
  if(blobs.length){let o=new T.InstancedMesh(low,new T.MeshStandardMaterial({color:'#fff',roughness:.9}),blobs.length);o.material.defines.FEUILLE110='';blobs.forEach(([x,y,z,w,h,d,k,a],i)=>{o.setMatrixAt(i,M(x,y,z,0,a,0,w,h,d));o.setColorAt(i,k)});o.castShadow=o.receiveShadow=true;o.frustumCulled=false;g.add(o);feuiller(o)}
  for(let [f,m,ombre] of [[S,mat,true],[P,poli,true],[G,feuille,true],[E,vif,false]])if(!f.vide){let o=new T.Mesh(f.fin(),m);o.castShadow=ombre;o.receiveShadow=ombre;o.frustumCulled=false;g.add(o)}
  vies.set(root,vie)
 }
 // Les touffes de vraies feuilles, quelle que soit la saison.
 function feuiller(o){try{let g=fusion110.touffe();if(g){o.geometry=g;o.material=fusion110.habiller(o.material)}}catch(e){console.warn(e)}}
 const vies=new Map()
 boucles99.push(()=>{let r=battle?.stage;if(!r||opts.fx===false)return;for(let f of vies.get(r)||[])f(tick)})
 return {batir,LIEUX}
})()
