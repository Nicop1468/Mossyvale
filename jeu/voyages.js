// Les voyages : derrière chaque porte, une vraie galerie. Le héros y marche, y glisse, y navigue ou y grimpe jusqu'au lieu, sans coupure.
// Rien ne change dans la partie : seule l'image suit le héros, sa vraie place est rendue après chaque dessin.
const voyages136=(()=>{
 const T=THREE,PI=Math.PI,P=portails130,{V,M,atelier,tube,champignon,embleme,arc,sur,contours,forme,palettes,galets,cristal,boite,fut,boule,petite,pointe,losange,chapeau,matiere,rondes,hz}=P.outils,ID=new T.Matrix4()
 const temps={value:0},NB=32,lisse=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}

 // ---------- Les galeries. chemin : du seuil (z = 0) vers l'intérieur ; coupe : la forme du couloir ; lampes : posées dans la forme.
 const helice=(R,n,pas)=>{let l=[[0,0,0],[0,0,-.7]];for(let k=1;k<=n;k++){let a=k*.42;l.push([-R+R*Math.cos(a),pas*a*R,-.9-R*Math.sin(a)])}return l}
 const lieux={
  // Crypte : un escalier de racines s'enroule sous le grand champignon.
  0:{chemin:[[0,0,0],[0,-.15,-1.4],[.35,-1.1,-4],[1.9,-2.4,-6.8],[4.8,-3.6,-8.3],[8.2,-4.6,-7.6],[10.8,-5.1,-5]],coupe:arc(1.75,1.5,1.9),rug:.3,murs:['#4a3050','#5d3f62','#6e4a63','#3f2a49'],sol:['#574055','#6b5160'],brume:'#5a2f7c',jour:'#d49bff',amb:.34,marches:['#8d6a72','#a5807c'],
   garnir(o){for(let k=0;k<17;k++){let c=k%2?1:-1,s=1.8+k*.86;champignon(o.S,o.F,...o.pt(s,c*(1.2+.3*hz(k)),-.05),.5+.75*hz(k*3),[['#7a3fb0','#c08aee'],['#b53d8b','#ff9ac4'],['#4a55b8','#93b4ff']][k%3],c*.12);if(k%2)o.lampe(s,c*1.05,.8,0,['#d88cff','#ff8fd0','#8fb0ff'][k%3],2.5,1.5)}
    for(let k=0;k<11;k++){let c=k%2?1:-1,s=1.2+k*1.3;o.S.pose(tube([o.v(s,c*1.8,.1),o.v(s+.3,c*1.5,1.6),o.v(s+.7,c*.8,2.9),o.v(s+1.1,-c*.5,3.15),o.v(s+1.4,-c*1.5,2.5)],u=>.2-.13*u,['#6b4660','#8d6a78','#5f7f52'],16,6),null,ID)}
    for(let k=0;k<26;k++)o.F.pose(petite,k%2?'#ffd9ff':'#c9b4ff',M(...o.pt(1+k*.55,1.2*Math.sin(k*2.4),1.6+1.1*hz(k)),0,0,0,.07))}},
  // Mine de glace : une longue glissade bleue.
  1:{chemin:[[0,0,0],[0,-.1,-1.6],[-.3,-1.3,-4.6],[-1.8,-3.1,-8],[-1.6,-4.9,-11.6],[.6,-6.1,-14.6],[2.6,-6.5,-17.4]],coupe:arc(1.85,1,2.35),rug:.42,murs:['#3f86c4','#6cb6e4','#2f6aa8','#9ad8f4'],sol:['#c9f0ff','#e8fbff'],brume:'#4d9fd6',jour:'#e6fbff',amb:.44,lisse:true,glisse:2.1,vite:1.55,
   garnir(o){for(let k=0;k<24;k++){let c=k%2?1:-1,s=1.4+k*.72,vif=k%5===2;(vif?o.F:o.S).pose(cristal,vif?['#39c6f0','#d8fbff']:['#2c78c4','#c7f6ff'],o.m(s,c*1.55,-.05,0,.2*Math.sin(k),k,c*.35,.42,.8+.9*hz(k),.42),true);if(vif)o.lampe(s,c*1.2,.9,0,'#7fe4ff',2.8,1.3)}
    for(let k=0;k<30;k++)o.S.pose(pointe,['#f4feff','#7cc4ea'],o.m(1.2+k*.58,1.1*Math.sin(k*2.1),3.1-.25*Math.abs(Math.sin(k*2.1)),0,PI,0,0,.2,.5+.6*hz(k),.2),true)
    for(let s=2;s<17.5;s+=.6)for(let c of [-1,1])o.S.pose(galets[Math.round(s*7)%4],'#f4fbff',o.m(s,c*1.42,.02,0,0,s,0,.7,.42,.8))}},
  // Caverne des marées : quelques pas de sable, puis une barque sur le canal.
  2:{chemin:[[0,0,0],[0,-.1,-1.5],[0,-.85,-3.6],[.1,-1.1,-5.2],[1,-1.1,-8],[3.4,-1.1,-10.6],[6.8,-1.1,-11.6],[10.4,-1.1,-10.6]],coupe:arc(2.35,.9,2.5),rug:.34,murs:['#1f6f78','#2f8c8c','#17535f','#4aa59a'],sol:['#e8cf96','#d9b97c'],brume:'#17808c',jour:'#8ffbe6',amb:.44,eau:4.6,barque:5.1,vite:1.1,
   garnir(o){for(let k=0;k<20;k++){let c=k%2?1:-1,s=1.6+k*.8,y=s>4.4?-.55:0;for(let q=0;q<3;q++)o.S.pose(tube([o.v(s,c*1.95,y),o.v(s+.12*q,c*(1.8-.1*q),y+.6),o.v(s+.3*q-.2,c*(1.72-.2*q),y+.95+.4*hz(k+q))],u=>.1*(1-.6*u),[['#d8434f','#ffa08a'],['#b8489a','#ffb4de'],['#f08a3c','#ffd98a']][k%3],8,6),null,ID);if(k%3===1){o.F.pose(boule,'#d8fff4',o.m(s,c*1.6,y+.75,0,0,0,0,.26));o.lampe(s,c*1.45,1,0,'#8ff7e2',3,1.35)}}
    for(let k=0;k<3;k++){let s=6+k*3.6;o.F.pose(galets[k],'#d9fff4',o.m(s,.3*(k%2?1:-1),3.3,0,0,k,0,1.3,.3,1));o.lampe(s,0,2.8,0,'#d9fff4',3.6,1.5)}
    for(let k=0;k<5;k++)o.S.pose(boite,k%2?'#a5713f':'#8d5c32',o.m(4.35+k*.2,0,.02,0,0,0,0,1.3,.07,.17));for(let c of [-1,1])o.S.pose(fut,'#6d4526',o.m(5.1,c*.72,.1,0,0,0,0,.13,1.1,.13))}},
  // Temple : un escalier monumental qui monte vers la lumière.
  3:{chemin:[[0,0,0],[0,.05,-1.3],[0,1.3,-3.8],[0,2.9,-7],[0,4.5,-10.2],[0,5.5,-12.6],[0,5.6,-14.6]],coupe:arc(2,2.4,1.5),rug:0,briques:[.85,.62],murs:['#c9693f','#dd8350','#b5583a','#e59a5c'],sol:['#b5583a','#c9693f'],brume:'#f2a04a',jour:'#fff0b8',amb:.36,marches:['#ffd08a','#f2b468'],bas:1.4,
   garnir(o){for(let s=1.6;s<14.6;s+=2.1)for(let c of [-1,1]){o.S.pose(fut,['#f0b06a','#ffdc9c'],o.m(s,c*1.68,1.35,0,0,0,0,.46,3.4,.46));for(let y of [-.1,2.95])o.S.pose(fut,'#ffc549',o.m(s,c*1.68,y,0,0,0,0,.62,.13,.62));for(let q=0;q<5;q++)o.S.pose(new T.TorusGeometry(1.7,.06,4,10,PI/5),'#ffc549',o.m(s,0,2.25,0,0,0,q*PI/5));o.S.pose(new T.LatheGeometry([[.06,0],[.24,.1],[.3,.24]].map(p=>new T.Vector2(...p)),10),'#ffc549',o.m(s+1.05,c*1.5,.62,0));o.F.pose(cristal,['#ffd35e','#ff7a1a'],o.m(s+1.05,c*1.5,.78,0,0,s,0,.3,.55,.3));o.lampe(s+1.05,c*1.25,1.2,0,'#ffb04a',2.4,.85)}
    for(let k=0;k<20;k++)o.F.pose(losange,k%2?'#ffb53f':'#ffe79a',o.m(1.5+Math.floor(k/2)*1.3,(k%2?1:-1)*1.9,2.1,0,0,0,0,.07,.42,.24))}},
  // Grottes : une pente douce entre les cristaux.
  4:{chemin:[[0,0,0],[0,-.2,-1.6],[.4,-1,-4.2],[1.9,-1.9,-6.8],[4.4,-2.5,-8.4],[7.2,-2.8,-8.6]],coupe:arc(1.6,1.2,1.8),rug:.4,murs:['#3f5f6a','#52737a','#2f4a58','#5f8a86'],sol:['#5f7678','#4d656b'],brume:'#1f7a74',jour:'#a8ffe4',amb:.38,
   garnir(o){for(let k=0;k<18;k++){let c=k%2?1:-1,s=1.3+k*.62,vif=k%3===1;for(let q=0;q<3;q++)(vif?o.F:o.S).pose(cristal,vif?['#24b98c','#d8fff0']:['#1f8f78','#8dffda'],o.m(s+.16*q,c*(1.3+.08*q),hz(k)>.6?1.5:-.05,0,.3*q,k,c*(.35+.3*q),.26-.05*q,.95-.25*q+.3*hz(k),.26-.05*q),true);if(vif)o.lampe(s,c*1,.9,0,'#5ff5c8',2.5,1.45)}}},
  5:{chemin:[[0,0,0],[0,-.1,-1.2],[0,-1.4,-3.8],[-.6,-2.6,-6.6],[-2.6,-3.4,-8.8],[-5.4,-3.8,-9.6],[-7.6,-3.9,-9.4]],coupe:arc(1.5,1.7,1.3),rug:.04,briques:[.7,.36],murs:['#7a5a48','#8d6a54','#664a3e','#9c7a60'],sol:['#5f463a','#6d5244'],brume:'#6a3418',jour:'#ffc07a',amb:.3,marches:['#a48468','#8f7159'],bas:.95,
   garnir(o){for(let k=0;k<6;k++){let c=k%2?1:-1,s=1.7+k*1.75;o.S.pose(fut,'#4a2f22',o.m(s,c*1.3,1.5,0,0,0,c*.35,.09,.6,.09));o.F.pose(cristal,['#ffe08a','#ff6a1a'],o.m(s,c*1.2,1.78,0,0,s,0,.26,.5,.26));o.lampe(s,c*1,1.9,0,'#ffa860',2.6,1.25)}
    for(let k=0;k<9;k++){let c=k%2?1:-1,s=1.3+k*1.15;o.S.pose(tube([o.v(s,c*1.5,-.1),o.v(s+.2,c*1.38,1.3),o.v(s+.5,c*.95,2.35),o.v(s+.9,c*.1,2.75),o.v(s+1.2,-c*.6,2.3)],u=>.15-.1*u,['#5d3a26','#8d5f3c','#6f8a48'],16,6),null,ID)}}},
  6:{chemin:[[0,0,0],[0,-.2,-1.6],[-.5,-1,-4.2],[-2.2,-1.8,-6.6],[-4.8,-2.3,-7.8],[-7.4,-2.5,-7.6]],coupe:arc(1.65,1.2,1.9),rug:.4,murs:['#4a5478','#5d6a92','#3a4364','#7280a8'],sol:['#646a86','#70769a'],brume:'#6a86c8',jour:'#dce8ff',amb:.42,
   garnir(o){for(let k=0;k<15;k++){let c=k%2?1:-1,s=1.4+k*.74;champignon(o.S,o.F,...o.pt(s,c*(1.12+.25*hz(k)),-.05),.4+.75*hz(k*3),k%2?['#5a6ac8','#a9c4ff']:['#7a5ac0','#c9b4ff'],c*.14);if(k%3===0)o.lampe(s,c*.95,.8,0,k%2?'#8fd0ff':'#b79bff',2.7,1.4)}}},
  7:{chemin:[[0,0,0],[0,-.2,-1.6],[.4,-1.1,-4.2],[2,-2,-6.6],[4.6,-2.6,-7.8],[7.2,-2.9,-7.4]],coupe:arc(1.6,1.2,1.8),rug:.4,murs:['#7d5142','#97664f','#68402f','#b08063'],sol:['#96705a','#a37d63'],brume:'#a5541c',jour:'#ffdf9a',amb:.36,
   garnir(o){for(let k=0;k<28;k++){let x=1.1*Math.sin(k*2.3),L=.25+.5*hz(k*3),s=1.2+k*.38,y=2.95-.5*Math.abs(x);o.F.pose(cristal,['#ffd87a','#e8871a'],o.m(s,x,y-L,0,0,k,0,.13,L,.13));if(k%5===2)o.lampe(s,x,1.9,0,'#ffb04a',2.8,1.4)}
    for(let k=0;k<12;k++){let c=k%2?1:-1;o.S.pose(cristal,['#c86a14','#ffd070'],o.m(1.5+k*.85,c*1.3,-.05,0,.2,k,c*.4,.34,.7+.5*hz(k),.34),true)}}},
  // Tour : l'escalier en colimaçon, avec ses fenêtres sur le ciel.
  9:{chemin:helice(2.55,11,.36),coupe:arc(1.12,2.1,1),rug:0,briques:[.6,.4],murs:['#d9c6a0','#e8d8b4','#cbb58c','#f0e2c4'],sol:['#c2a878','#cbb58c'],brume:'#5a78c8',jour:'#fff2c4',amb:.33,marches:['#b98a56','#d0a26a'],bas:1,
   garnir(o){for(let k=0;k<5;k++){let s=2.3+k*2.1;o.F.pose(boite,['#8fc8f4','#dff2ff'],o.m(s,1.1,1.55,0,0,0,0,.06,1,.6));for(let y of [.98,2.12])o.S.pose(boite,'#b98a56',o.m(s,1.06,y,0,0,0,0,.16,.12,.82));o.S.pose(boite,'#b98a56',o.m(s,1.04,1.55,0,0,0,0,.08,1.05,.06));o.lampe(s,.6,1.6,0,'#cfe8ff',1.7,.6);o.F.pose(boite,'#ffd76a',o.m(s+1,-.98,1.75,0,0,0,0,.14,.26,.14));o.lampe(s+1,-.7,1.8,0,'#ffc56a',1.5,.6)}}}
 }
 const formes=new Map()
 function galerie(i){
  if(formes.has(i))return formes.get(i)
  let d=lieux[i],courbe=new T.CatmullRomCurve3(d.chemin.map(p=>V(...p)),false,'centripetal'),L=courbe.getLength();courbe.arcLengthDivisions=400;courbe.updateArcLengths()
  // Avant le seuil, le chemin continue tout droit dehors.
  const point=(s,c=new T.Vector3())=>s<=0?c.set(0,0,-s):courbe.getPointAt(Math.min(1,s/L),c),cap=(s,c=new T.Vector3())=>s<=.05?c.set(0,0,-1):courbe.getTangentAt(Math.min(1,s/L),c)
  const a=new T.Vector3(),b=new T.Vector3()
  const v=(s,x,y,z=0)=>{point(s,a);cap(s,b);let n=Math.hypot(b.x,b.z)||1,tx=b.x/n,tz=b.z/n;return V(a.x-tz*x-tx*z,a.y+y,a.z+tx*x-tz*z)}
  const m=(s,x,y,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{let p=v(s,x,y,z);cap(s,b);return M(p.x,p.y,p.z,0,Math.atan2(-b.x,-b.z),0).multiply(M(0,0,0,rx,ry,rz,sx,sy,sz))}
  let S_=atelier(),F=atelier(),lampes=[],o={S:S_,F,v,m,pt:(s,x,y)=>v(s,x,y).toArray(),lampe:(s,x,y,z,k,r,f)=>lampes.push([v(s,x,y,z),new T.Color(k),r,f])}
  let pos_=[],nor=[],col=[],e=[],c=new T.Color(),t1=new T.Vector3(),t2=new T.Vector3(),n=new T.Vector3()
  const tri=(A,B,C,k,q)=>{n.crossVectors(t1.subVectors(B,A),t2.subVectors(C,A)).normalize();for(let z of [A,B,C]){pos_.push(z.x,z.y,z.z);nor.push(n.x,n.y,n.z);col.push(k.r,k.g,k.b);e.push(q)}}
  const quadr=(A,B,C,D,k,q=0)=>{tri(A,B,C,k,q);tri(A,C,D,k,q)}
  // Murs et voûte
  let N=34,R=Math.ceil(L/.42),l0=contours[forme[i]],anneaux=[],tons=d.murs.map(k=>new T.Color(k)),sols=d.sol.map(k=>new T.Color(k)),fond=s=>d.eau?-.75*lisse((s-d.eau+.5)/.9):0
  for(let r=0;r<=R;r++){let s=L*r/R,q=lisse(s/1.7),w=[];for(let k=0;k<=N;k++){let u=k/N,[x0,y0]=sur(l0,u),[x1,y1,p,h]=sur(d.coupe,u),g=d.rug*q*(hz(r*37+k*11+i)-.35);let x=x0+(x1-x0)*q+p*g,y=y0+(y1-y0)*q+h*g*.8;if(k===0||k===N)y=Math.min(y,y0*(1-q))+fond(s);w.push(v(s,x,y))}anneaux.push(w)}
  for(let r=0;r<R;r++){for(let k=0;k<N;k++){let A=anneaux[r][k],B=anneaux[r][k+1],C=anneaux[r+1][k+1],D=anneaux[r+1][k],q;if(d.briques){let y=Math.floor(k/2),x=Math.floor((r+(y%2)*.9)/2);q=hz(x*17+y*5+i)}else q=hz(r*13+k*7+i*3);c.copy(tons[Math.floor(q*tons.length)%tons.length]).multiplyScalar(d.briques&&k%2===0?.88:1);quadr(A,D,C,B,c)}
   // Sol
   let A=anneaux[r][0],B=anneaux[r][N],C=anneaux[r+1][N],D=anneaux[r+1][0],K=6;for(let k=0;k<K;k++){c.copy(sols[(r*5+k*3)%7>3?1:0]);let z=q=>[t1.lerpVectors(A,B,q/K).clone(),t1.lerpVectors(D,C,q/K).clone()],[a0,d0]=z(k),[a1,d1]=z(k+1);if(d.lisse){let cr=q=>.34*Math.pow(2*q/K-1,2)*lisse((r/R*L-1)/2),cs=q=>.34*Math.pow(2*q/K-1,2)*lisse(((r+1)/R*L-1)/2);a0.y+=cr(k);a1.y+=cr(k+1);d0.y+=cs(k);d1.y+=cs(k+1)}quadr(a0,a1,d1,d0,c)}
   if(d.eau){let s=L*r/R,s2=L*(r+1)/R;if(s2>d.eau){c.set('#1c9aa4');quadr(v(s,-2.7,-.2),v(s,2.7,-.2),v(s2,2.7,-.2),v(s2,-2.7,-.2),c,2)}}
  }
  // Au bout, la lumière du lieu où l'on arrive.
  {let w=anneaux[R],z=v(L,0,1.5);c.set(d.jour).multiplyScalar(1.05);for(let k=0;k<N;k++)tri(z,w[k],w[k+1],c,.7);tri(z,w[N],w[0],c,.7);for(let j=col.length-(N+1)*9;j<col.length;j+=9)for(let q=0;q<3;q++)col[j+q]=1.35;lampes.push([v(L-.7,0,1.7),new T.Color(d.jour),4.6,1.7])}
  if(d.marches)for(let s=.55,k=0;s<L-.3;s+=.44,k++)S_.pose(boite,d.marches[k%2],m(s,0,-.1,0,0,0,0,2*(d.bas||1.3),.2,.47))
  d.garnir(o)
  // Le jour du dehors éclaire les premiers pas.
  lampes.push([V(0,1.6,.4),new T.Color('#fff1d8'),3,.95])
  // Lumière peinte dans la forme : rien à calculer pendant le jeu.
  let cuire=(p,n,k)=>{let r=d.amb*(.72+.28*n.y),g=r,b_=r;for(let [q,t,ray,f] of lampes){let x=q.x-p.x,y=q.y-p.y,z=q.z-p.z,D2=x*x+y*y+z*z;if(D2>ray*ray*7)continue;let D=Math.sqrt(D2)||1,w=(x*n.x+y*n.y+z*n.z)/D,at=1+D2/(ray*ray)*1.6;w=f*Math.max(0,w*.72+.28)/(at*at)*1.2;r+=t.r*w;g+=t.g*w;b_+=t.b*w}k.r*=r;k.g*=g;k.b*=b_}
  for(let [g,q] of [[S_.fin(),0],[F.fin(),1]]){let x=g.attributes;for(let j=0;j<x.position.count;j++){pos_.push(x.position.getX(j),x.position.getY(j),x.position.getZ(j));nor.push(x.normal.getX(j),x.normal.getY(j),x.normal.getZ(j));let f=q?1.3:1;col.push(x.color.getX(j)*f,x.color.getY(j)*f,x.color.getZ(j)*f);e.push(q)}g.dispose()}
  for(let j=0;j<e.length;j++)if(e[j]!==1&&e[j]!==.7){let p=j*3;a.set(pos_[p],pos_[p+1],pos_[p+2]);n.set(nor[p],nor[p+1],nor[p+2]);c.setRGB(col[p],col[p+1],col[p+2]);cuire(a,n,c);col[p]=c.r;col[p+1]=c.g;col[p+2]=c.b}
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos_,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setAttribute('e',new T.Float32BufferAttribute(e,1));geo.computeBoundingSphere()
  let g={geo,L,point,cap,d,i};formes.set(i,g);return g
 }
 // Demi-largeur de chaque ouverture selon la hauteur : dehors, la galerie ne se voit qu'à travers sa porte.
 const larg=l=>{let H=Math.max(...l.map(p=>p[1])),w=[];for(let k=0;k<=NB;k++){let y=H*k/NB,m=0;for(let j=0;j<l.length-1;j++){let [x0,y0]=l[j],[x1,y1]=l[j+1];if((y-y0)*(y-y1)<=0){let t=y1===y0?0:(y-y0)/(y1-y0);m=Math.max(m,Math.abs(x0+(x1-x0)*t))}}if(!m&&k<4)m=Math.abs(l[0][0]);w.push(m)}return [w,H]}
 const VS='attribute vec3 color;attribute float e;varying vec3 c,q,o,w;varying float g,loin;void main(){c=color;g=e;q=position;vec4 m=modelMatrix*vec4(position,1.);w=m.xyz;o=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;m=viewMatrix*m;loin=-m.z;gl_Position=projectionMatrix*m;}'
 const FS=`varying vec3 c,q,o,w;varying float g,loin;uniform float dehors,t,dens,H,l[${NB+1}];uniform vec3 brume;
 float h2(vec2 n){return fract(sin(dot(n,vec2(127.1,311.7)))*43758.5453);}
 float br(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 void main(){
  if(dehors>.5){if(o.z<=0.||q.z>.02)discard;vec3 m=o+(q-o)*(o.z/(o.z-min(q.z,-.0001)));float y=max(0.,m.y)/H*${NB}.;int k=int(y);if(m.y<-.04||k>=${NB}||abs(m.x)>mix(l[k],l[k+1],fract(y)))discard;}
  vec3 k=c;float f=1.-exp(-dens*loin*loin);
  if(g>1.5){float r=pow(1.-abs(br(q.xz*2.2+vec2(t*.5,-t*.3))*2.-1.),6.)+.6*pow(1.-abs(br(q.zx*3.7-vec2(t*.4,t*.55))*2.-1.),8.);k=k*(.7+.3*br(q.xz*1.3+t*.3))+vec3(.35,.95,.85)*r*.5;}
  else if(g>.5){if(g>.9)k*=.92+.14*sin(t*3.+q.x*5.+q.z*7.);f*=.45;}
  else k*=.9+.2*br(q.xz*3.+q.yy*2.7);
  gl_FragColor=vec4(mix(k,brume,f),1.);
  #include <colorspace_fragment>
 }`
 const matieres=new Map()
 function materiau(i,dehors){let k=i+(dehors?'d':'');if(matieres.has(k))return matieres.get(k);let d=lieux[i],[w,H]=larg(contours[forme[i]]);let m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:temps,dehors:{value:dehors?1:0},dens:{value:.0075},brume:{value:new T.Color(d.brume).multiplyScalar(.75)},H:{value:H},l:{value:w}},vertexShader:VS,fragmentShader:FS});matieres.set(k,m);return m}
 // Le trou : il efface la profondeur derrière la porte, pour que la galerie s'enfonce même dans le sol.
 // D'abord on marque ce qui est réellement visible de l'ouverture, puis on y efface la profondeur : un arbre devant reste devant.
 const marque=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide,stencilWrite:true,stencilRef:1,stencilZPass:T.ReplaceStencilOp}),trou=new T.ShaderMaterial({colorWrite:false,side:T.DoubleSide,depthFunc:T.AlwaysDepth,stencilWrite:true,stencilRef:1,stencilFunc:T.EqualStencilFunc,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragDepth=1.;gl_FragColor=vec4(0.);}'})

 // ---------- Portes à deux battants. Fermées tant que le lieu l'est, elles s'ouvrent quand on arrive.
 const bois={0:[['#5d3a5c','#7d5670','#6b4660'],'#e0a95c'],1:[['#5fa8d8','#8fd0f0','#4a8cc4'],'#f2fbff'],2:[['#2a7a80','#3f9a96','#23666f'],'#f2c777'],3:[['#a8442f','#c9693f','#b5583a'],'#ffc549'],5:[['#6b4128','#84532f','#5a3622'],'#8d949c'],9:[['#33468f','#4560ac','#2b3b7c'],'#ffcf5c']}
 const batt=new Map()
 function battants(i){
  if(batt.has(i))return batt.get(i)
  let l=contours[forme[i]],W=Math.max(...l.map(p=>p[0])),[w,H]=larg(l),[tons,or]=bois[i],haut=x=>{let y=H;while(y>0&&w[Math.min(NB,Math.round(y/H*NB))]<Math.abs(x))y-=H/NB/2;return y},bas=x=>{let y=0;while(y<H/2&&w[Math.round(y/H*NB)]<Math.abs(x)-.001)y+=H/NB/2;return y}
  let r=[-1,1].map(c=>{let A=atelier(),n=Math.max(3,Math.round(W/.27)),e=W/n;for(let k=0;k<n;k++){let x=(k+.5)*e,h=Math.max(.06,haut(x+e*.42)-.02),b=bas(x+e*.42);A.pose(boite,tons[(k+(c>0))%3],M(c*(x-W),(h+b)/2,-.1,0,0,0,e*.95,h-b,.1+.03*(k%2)))}
   for(let y of [.17,.52,.84]){let L=Math.max(.2,w[Math.round(y*NB)]-.08);A.pose(boite,or,M(c*(L/2-W),y*H,-.03,0,0,0,L,.11,.08));for(let k=0;k<3;k++)A.pose(petite,'#fff3d0',M(c*(L*(k+.5)/3-W),y*H,.02,0,0,0,.08))}
   A.pose(new T.TorusGeometry(.13,.03,6,18),or,M(c*(.2-W),H*.36,.05));return A.fin()})
  batt.set(i,r={g:r,W});return r
 }
 // Derrière les quatre sanctuaires, la colline où la galerie s'enfonce.
 function colline(i){
  let A=atelier(),g=new T.SphereGeometry(1,22,12,0,PI*2,0,PI*.52),p=g.attributes.position,k=new Float32Array(p.count*3),tons=[['#4f7d48','#6f9f58','#5b5566'],['#dcefff','#f7fcff','#8fb8d8'],['#e2c48a','#f0d9a4','#4a8f90'],['#c9693f','#e59a5c','#a8553a']][i].map(q=>new T.Color(q))
  if(i===3){for(let q=0;q<4;q++)A.pose(boite,['#a8553a','#c9693f','#dd8350','#eaa062'][q],M(0,.55+q*.98,-2.3,0,0,0,4.9-q*.95,1.1,3.5-q*.62));for(let q=0;q<4;q++)A.pose(boite,'#ffc549',M(0,1.08+q*.98,-2.3,0,0,0,4.98-q*.95,.08,3.58-q*.62))}
  else{for(let j=0;j<p.count;j++){let x=p.getX(j),y=p.getY(j),z=p.getZ(j),r=.93+.14*hz(Math.round(x*40)*3+Math.round(y*40)*7+Math.round(z*40)*11);p.setXYZ(j,x*2.75*r,y*[3.5,3.7,3.3][i]*r-.05,Math.min(z*2.1*r,1.75)-2.25);let c=tons[y>.35?hz(j)>.5?1:0:hz(j*3)>.55?2:0];k.set([c.r,c.g,c.b],j*3)}g.setAttribute('color',new T.BufferAttribute(k,3));A.pose(g,null,ID,true)
   for(let q=0;q<13;q++){let a=PI*(1.02+.96*q/12);A.pose(galets[q%4],tons[q%3],M(2.7*Math.cos(a),.12,-2.1+2.1*Math.sin(a),0,q,0,.9+.5*hz(q),.6+.5*hz(q*3),.9),true)}}
  return A.fin()
 }

 // ---------- Percer un passage : le voile disparaît, une vraie ouverture le remplace.
 const buttes=[]
 function percer(r){
  let i=r.i;if(!lieux[i]||r.percee)return;r.percee=true
  let g=galerie(i),f=r.voile.geometry;r.voile.visible=false
  let mk=(geo,m,o)=>{let q=new T.Mesh(geo,m);q.renderOrder=o;r.g.add(q);return q}
  r.marque=mk(f,marque,49);r.trou=mk(f,trou,50);r.trou.position.copy(r.marque.position.copy(r.voile.position));r.galerie=mk(g.geo,materiau(i,true),51);r.galerie.position.z=r.voile.position.z-.005
  if(r.sol)r.sol.removeFromParent(),r.sol=null
  if(bois[i]&&!r.o.petit){let b=battants(i);r.portes=b.g.map((q,k)=>{let p=new T.Group();p.position.set(k?b.W:-b.W,0,r.voile.position.z-.02);r.g.add(p);let m=new T.Mesh(q,matiere);m.castShadow=m.receiveShadow=true;m.renderOrder=52;p.add(m);p.renderOrder=0;return p});r.ouv=0}
  if(i<4&&!r.o.petit){let m=new T.Mesh(colline(i),matiere);m.castShadow=m.receiveShadow=true;r.g.add(m);r.g.updateWorldMatrix(true,false);let c=r.g.localToWorld(V(0,0,-2.4)),z=r.g.localToWorld(V(1,0,-2.4)).sub(c),x=Math.abs(z.x)>.5;buttes.push([c.x,c.z,x?2.3:1.6,x?1.6:2.3,r]);block(c.x,c.z,x?4.6:3.2,x?3.2:4.6)}
 }
 for(let r of P.liste)percer(r);gridCache.clear();links.clear();P.apres=percer

 // ---------- Barque du canal et du départ en mer
 const barque=(()=>{let A=atelier(),n=16,R=9,c=['#a8653a','#8d4f2c'],pr=u=>.62*Math.pow(Math.sin(PI*clamp(.5+u*.46,0,1)),.55);for(let r=0;r<R;r++){let a=-PI/2+PI*(r+.5)/R,pts=[];for(let k=0;k<=n;k++){let u=2*k/n-1,w=pr(u);pts.push(V(w*Math.sin(a),.16-.36*Math.cos(a)+.26*u*u*(1-Math.cos(a)*.4),u*1.35))}A.pose(tube(pts,.115,[c[r%2],r%2?'#b9763f':'#a8653a'],18,6),null,ID)}
  for(let s of [-1,1]){let pts=[];for(let k=0;k<=n;k++){let u=2*k/n-1;pts.push(V(s*(pr(u)+.05),.24+.28*u*u,u*1.4))}A.pose(tube(pts,.07,['#ffe2a0','#fff3d0','#ffe2a0'],18,6),null,ID)}
  A.pose(fut,'#8d4f2c',M(0,.3,1.4,PI/2,0,0,.84,.1,.84));A.pose(boite,'#fff3d0',M(0,.62,1.4,0,0,0,.66,.09,.16));A.pose(boule,'#a8653a',M(0,.36,-1.28,0,0,0,.42,.62,.3))
  for(let k=0;k<13;k++){let z=-1.2+k*.2;A.pose(boite,k%2?'#c98d50':'#b97b42',M(0,.1,z,0,0,0,2*pr(z/1.35)-.08,.05,.19))}
  for(let z of [-.65,.7])A.pose(boite,'#e2b06a',M(0,.24,z,0,0,0,1,.08,.3));A.pose(fut,'#6d4526',M(0,.75,-1.28,0,0,0,.07,.85,.07));A.pose(boite,'#ffd76a',M(0,1.2,-1.28,0,0,0,.2,.28,.2));A.pose(pointe,'#a8442f',M(0,1.42,-1.28,0,0,0,.36,.2,.36))
  let m=new T.Mesh(A.fin(),matiere),g=new T.Group();g.add(m);g.visible=false;m.renderOrder=61;m.castShadow=true;scene.add(g);return g})()

 // ---------- Le voyage en cours
 let v=null;const dedans=new T.Mesh(new T.BufferGeometry(),materiau(4,false));dedans.visible=false;dedans.frustumCulled=false;scene.add(dedans)
 const A_=new T.Vector3(),B_=new T.Vector3(),C_=new T.Vector3(),mat=new T.Matrix4(),quat=new T.Quaternion(),haut=new T.Vector3(0,1,0),noir=new T.Color(),nuls=[]
 const etiquette=on=>document.body.classList.toggle('voyage136',on)
 {let c=document.createElement('style');c.textContent='body.voyage136>:not(canvas):not(script):not(#passer136):not(#veil):not(#door25){opacity:0!important;pointer-events:none!important;transition:opacity .2s}#passer136{position:fixed;right:24px;bottom:22px;z-index:30;padding:9px 16px;border-radius:16px;background:#133e36d9;color:#fff9e7;font:600 15px/1.3 "Segoe UI",system-ui;pointer-events:none;opacity:0;transition:opacity .35s}body.voyage136 #passer136.la136{opacity:1}';document.head.append(c)}
 const passer=document.createElement('div');passer.id='passer136';passer.textContent=matchMedia('(pointer:coarse)').matches?'Touche pour passer':'Clique pour passer';document.body.append(passer)
 // Déjà fait : le trajet devient court. Gardé dans la partie.
 const connu=i=>!!S.voyages136?.includes(i)
 function partir(rec,action,o={}){
  if(v)return false
  if(P.calme()||!rec?.percee||!formes.has(rec.i))return P.fermer(rec?rec.i:4,action),true
  let i=rec.i,g=galerie(i),d=g.d,deja=connu(i);rec.g.updateWorldMatrix(true,false);rec.g.worldToLocal(A_.copy(pos))
  v={genre:'aller',rec,i,g,d,action,tard:!!o.tard,t:0,s:-A_.z,x0:A_.x,y0:A_.y,s0:-A_.z,vue:[first,tp],vit:(deja?6.2:4.1)*(d.vite||1),fin:deja?Math.min(g.L*.62,9.5):g.L-1.5,court:deja,oeil:eye.position.clone(),quat:eye.quaternion.clone(),fov:eye.fov,avant:performance.now(),deja}
  if(!first||!tp){first=tp=true;v.neuf=true}
  if(!deja){(S.voyages136??=[]).push(i);passer.classList.add('la136')}
  keys={};target=null;rec.traverse=true;etiquette(true);P.sonner(i,'entre');ranger(true)
  v.secours=setTimeout(()=>finir(),1e3*(4+g.L/v.vit*2));return true
 }
 function agir(q){if(q.fait)return;q.fait=true;if(q.rec)q.rec.traverse=false;keys={};try{q.action?.()}catch(e){console.warn(e)}}
 // Le héros et son compagnon se dessinent après la galerie quand ils sont dedans.
 function ranger(on){for(let r of [hero,buddy])r?.traverse(o=>{if(o.isGroup||o===r)o.renderOrder=on?60:0})}
 function finir(){
  let q=v;if(!q||q.fini)return;q.fini=true;clearTimeout(q.secours);P.photo(true);P.lever(q.i)
  if(q.neuf)[first,tp]=q.vue
  v=null;agir(q);dedans.visible=barque.visible=false;ranger(false);etiquette(false);passer.classList.remove('la136')
  if(room>=0)arriver(q.i)
 }
 // Arrivée : le héros finit d'entrer. Sortie : il ressort par la vraie porte.
 function arriver(i){if(P.calme()||!first||!tp||room<11)return;v={genre:'pas',t:0,duree:.75,de:1.7,a:0,dir:hero.rotation.y||PI,avant:performance.now()}}
 function sortir(rec){if(v||P.calme()||!first||!tp||!rec?.percee)return;v={genre:'retour',rec,i:rec.i,g:galerie(rec.i),t:0,duree:1.5,avant:performance.now()};rec.traverse=true;rec.ouv=1;ranger(true)}
 // Dans un sanctuaire : quelques pas vers la porte, puis la salle suivante.
 function pas(sens,action){if(v)return;if(P.calme()||!first||!tp)return P.fermer(4,action);v={genre:'pas',t:0,duree:.55,de:0,a:1.35,dir:sens,action,avant:performance.now()};keys={};target=null;ranger(true);v.secours=setTimeout(()=>fini2(),1800)}
 function fini2(){let q=v;if(!q||q.fini)return;q.fini=true;clearTimeout(q.secours);if(q.rec)q.rec.traverse=false;if(q.action){P.photo(true);P.lever(q.genre==='mer'?2:4)}v=null;ranger(false);barque.visible=false;if(voile)voile.visible=false;if(q.neuf)[first,tp]=q.vue;if(q.genre==='mer')etiquette(false);if(q.action){agir(q);if(room>=0)arriver(4)}}
 // Départ en mer : le voilier quitte le ponton de Port Corail.
 let voile=null
 function embarquer(action){
  if(v)return false;if(P.calme()||room>=0)return P.fermer(2,action,{mer:true}),true
  if(!voile){voile=large143.voilier(world);voile.scale.setScalar(.8);voile.userData.grande.scale.x=voile.userData.petite.scale.x=.8}P.photo();P.lever(2);let deja=connu(20);if(!deja)(S.voyages136??=[]).push(20)
  v={genre:'mer',t:0,duree:deja?1.7:3.4,action,vue:[first,tp],neuf:true,avant:performance.now()};first=tp=true;keys={};target=null;etiquette(true);v.secours=setTimeout(()=>fini2(),9e3);return true}

 const etats=[]
 const garde=(o,...k)=>{if(o)for(let n of k)etats.push([o,n,o[n]?.clone?o[n].clone():o[n]])}
 const camera0=globalThis.camFilm110
 globalThis.camFilm110=()=>{
  camera0?.();if(!v)return;let q=v,n=performance.now(),dt=Math.min(.05,(n-q.avant)/1000);q.avant=n;q.t+=dt
  garde(hero,'position','visible');etats.push([hero.rotation,'y',hero.rotation.y]);if(buddy){garde(buddy,'position','visible');etats.push([buddy.rotation,'y',buddy.rotation.y])}
  lumiere110.trou.value[3]=0
  if(q.genre==='pas'){
   let k=clamp(q.t/q.duree,0,1),e=q.action?k*k*(3-2*k):1-Math.pow(1-k,2),d=q.de+(q.a-q.de)*e;let s=Math.sin(q.dir),c=Math.cos(q.dir),r=q.action?d:-d
   hero.position.x+=s*r;hero.position.z+=c*r;hero.rotation.y=q.dir;stride(hero,dt,q.action?3:3.4*(1-k)+.2);if(q.action)eye.position.addScaledVector(A_.set(s,0,c),d*.8)
   if(k>=1)q.bout=true;return
  }
  if(q.genre==='retour'){
   q.but??=pos.clone();if(dist(pos.x,pos.z,q.but.x,q.but.z)>.05)q.bout=true;let g=q.rec.g;g.updateWorldMatrix(true,false);g.worldToLocal(A_.copy(q.but));let k=clamp(q.t/q.duree,0,1),s=2.5+(-A_.z-2.5)*(1-Math.pow(1-k,1.6)),w=clamp(-s/Math.max(.1,A_.z),0,1);q.g.point(s,B_);B_.x+=A_.x*w;B_.y=B_.y*(1-w)+A_.y*w
   hero.position.copy(g.localToWorld(B_));q.g.cap(Math.max(0,s),C_).negate().transformDirection(g.matrixWorld);hero.rotation.y=Math.atan2(C_.x,C_.z);stride(hero,dt,3*(1-k*.7));if(buddy)buddy.visible=k>.8
   if(q.i===1&&s>.2)hero.userData.a.rotation.x=.3
   if(k>=1)q.bout=true;return
  }
  if(q.genre==='mer'){
   // Le large, vu depuis le bout du ponton.
   let k=q.t/q.duree,x=48.9+2.5*Math.pow(clamp(k,0,1.1),1.5),z=3.1+.5*k,y=.05+.05*Math.sin(tick*2.1);voile.visible=true;voile.position.set(x+1.1,y,z);voile.rotation.set(0,PI/2,0);voile.userData.corps.rotation.set(.03*Math.sin(tick*2.4),0,.05*Math.sin(tick*1.8));hero.position.set(x-.15,y+.36,z);hero.rotation.y=PI/2+.1;stride(hero,dt,0);if(buddy){buddy.visible=true;buddy.position.set(x+2.6,y+.38,z);buddy.rotation.y=PI/2}
   eye.position.set(x-5.2+.5*k,2.3+.35*k,z+3-.6*k);mat.lookAt(eye.position,A_.set(x+1.1,1.35,z-.35),haut);eye.quaternion.setFromRotationMatrix(mat);hero.visible=true;if(k>=1)q.bout=true;return
  }
  let {rec,g,d}=q,G=rec.g;G.updateWorldMatrix(true,false)
  // Avancée : on marche, on glisse, on navigue.
  let gl=d.glisse&&q.s>d.glisse,ba=d.barque&&q.s>d.barque,att=q.s>=q.fin&&P.tenue,vit=q.vit*(gl?1.25+.25*Math.min(1,(q.s-d.glisse)/3):1)*Math.min(1,.35+q.t*2.2)*(att?.12:1)
  q.s=Math.min(g.L-.6,q.s+vit*dt);let s=q.s,w=s<0?clamp(s/Math.min(-.1,q.s0),0,1):0
  g.point(s,A_);A_.x+=q.x0*w;A_.y+=q.y0*w;let lx=A_.x,ly=A_.y
  if(ba)A_.y+=-.12+.035*Math.sin(tick*2.3)
  if(d.lisse)A_.y+=.02
  hero.position.copy(G.localToWorld(A_));g.cap(Math.max(0,s),C_).transformDirection(G.matrixWorld);hero.rotation.y=Math.atan2(C_.x,C_.z);hero.visible=true
  stride(hero,dt,ba?0:gl?0:Math.min(vit,5.4))
  if(gl){let u=hero.userData;hero.position.y-=.24;u.a.rotation.x=-.22;for(let {s:c,arm,leg} of u.limbs){leg.rotation.x=-1.42;arm.rotation.x=-2.5+.15*Math.sin(tick*9+c);arm.rotation.z=c*.5}q.pose=true}
  else if(ba)for(let {s:c,arm} of hero.userData.limbs)arm.rotation.z=c*(.35+.1*Math.sin(tick*2+c))
  if(d.barque){barque.visible=true;g.point(ba?s:d.barque+.55,B_);g.cap(ba?s:d.barque+.55,C_);B_.y+=-.24+.035*Math.sin(tick*2.3);barque.position.copy(G.localToWorld(B_));C_.transformDirection(G.matrixWorld);barque.rotation.set(0,Math.atan2(-C_.x,-C_.z),.04*Math.sin(tick*1.7))}
  if(buddy){let k=s+(ba?.78:q.i===9?.95:1.15);buddy.visible=!!S.team?.length&&!q.sansAmi;g.point(k,B_);g.cap(Math.max(0,k),C_);let c=ba?0:q.i===9?.3:.62;B_.x+=q.x0*w+C_.z*c;B_.z-=C_.x*c;B_.y+=q.y0*w+(ba?-.05:gl?0:Math.abs(Math.sin(tick*9))*.12);buddy.position.copy(G.localToWorld(B_));C_.transformDirection(G.matrixWorld);buddy.rotation.y=Math.atan2(C_.x,C_.z)}
  if(bike){garde(bike,'visible');bike.visible=false}
  // Caméra : elle rejoint le héros de dos, puis passe la porte avec lui.
  let k=lisse(q.t/(q.court?.55:.95)),haute=clamp(1.25-innerWidth/innerHeight,0,.7),r=(q.i===9?1.95:2.5)+haute*1.3;g.point(s-r,B_);B_.x+=q.x0*w*.6+(q.i===9?.12:.28)*lisse((s-r)/2);B_.y+=1.5+(q.i===9?.05:.12)*lisse((s-r)/2)+q.y0*w;G.localToWorld(B_)
  g.point(Math.min(g.L,s+1.1),C_);C_.y+=1.02+q.y0*w;G.localToWorld(C_);mat.lookAt(B_,C_,haut);quat.setFromRotationMatrix(mat)
  eye.position.copy(q.oeil).lerp(B_,k);eye.quaternion.copy(q.quat).slerp(quat,k);eye.fov=66+6*lisse((s-1)/4)+haute*14
  G.worldToLocal(B_.copy(eye.position));if(!q.dedans&&B_.z<.12){q.dedans=true;dedans.geometry=g.geo;dedans.material=materiau(q.i,false);G.matrixWorld.decompose(dedans.position,dedans.quaternion,dedans.scale);dedans.translateZ(rec.galerie.position.z*dedans.scale.z);if(!q.tard)setTimeout(()=>{if(v===q)agir(q)},0)}
  if(q.dedans){haze.density=0;for(let o of [world,indoor,dome,clouds,loft])if(o){garde(o,'visible');o.visible=false}garde(scene,'background');scene.background=noir.set(d.brume).multiplyScalar(.3);dedans.visible=true}
  if(s>=q.fin&&!(P.tenue&&q.t<9)||s>=g.L-.61)q.bout=true
 }
 // Juste après le dessin : chacun reprend sa vraie place.
 function apres(){
  if(!etats.length)return
  for(let j=etats.length-1;j>=0;j--){let [o,k,x]=etats[j];if(k==='position')o.position.copy(x);else o[k]=x}etats.length=0
  dedans.visible=false;let q=v;if(!q)return
  if(q.bout){if(q.genre==='aller')finir();else fini2()}
 }
 {let o=globalThis.ouvrir110;globalThis.ouvrir110=c=>{if(v){lumiere110.trou.value[3]=0;return}o?.(c)}}
 P.suivre({get dedans(){return !!v?.dedans},get actif(){return !!v},apres})
 // Une touche ou un clic : on arrive tout de suite.
 for(let e of ['keydown','pointerdown','click'])window.addEventListener(e,x=>{
  if(!v||/^F\d+$/.test(x.key||''))return;let q=v
  if(q.genre==='retour'||q.genre==='pas'&&!q.action){if(e==='keydown'&&!x.repeat)q.bout=true;return}
  x.stopImmediatePropagation();x.preventDefault();
  // On entre en marchant : les touches de marche ne passent pas le voyage.
  if(e==='keydown'&&/^(arrow.*|[zqsdwa])$/i.test(x.key))return
  if(q.t>.3&&!x.repeat&&e!=='click'&&!['Shift','Control','Alt','Meta'].includes(x.key))q.bout=true
 },true)
 // Salles des gardiens : la porte du fond donne sur la suite de la galerie.
 function salle(){let q=hall21;if(!q)return;if(!q.porte136){let g=q.porte136=new T.Group();g.position.set(0,0,-4.262);q.root.add(g);for(let [f,m,o,e] of [[rondes,marque,49,1],[rondes,trou,50,1],[galerie(q.i).geo,materiau(q.i,true),51,1.14]]){let u=new T.Mesh(f,m);u.renderOrder=o;u.scale.setScalar(e);g.add(u)}}q.porte136.visible=q.whirl.visible}
 // Battants : ils pivotent quand on approche d'un lieu ouvert.
 boucles99.push(dt=>{temps.value=tick%3600;salle();
  // Une partie gardée là où se dresse maintenant une colline reprend devant la porte.
  if(room<0&&!v&&!flight18&&!battle&&!run17)for(let [x,z,w,h,r] of buttes)if(Math.abs(pos.x-x)<w&&Math.abs(pos.z-z)<h){r.g.localToWorld(A_.set(0,0,2.6));pos.set(A_.x,groundY(A_.x,A_.z),A_.z);save()}
  for(let r of P.liste){if(!r.portes)continue;let libre=!r.o.ouvert||r.o.ouvert(),b=libre&&(r.traverse||r.eveil>.25)?1:0;r.ouv+=(b-r.ouv)*(1-Math.exp(-dt*(r.traverse?6:3.2)));let a=1.72*r.ouv;r.portes[0].rotation.y=a;r.portes[1].rotation.y=-a;r.marque.visible=r.trou.visible=r.galerie.visible=r.ouv>.01}})
 return {buttes,partir,sortir,pas,embarquer,percer,galerie,lieux,formes,connu,get etat(){return v},get actif(){return !!v}}
})()

// Franchir une porte suffit pour entrer : sanctuaires, donjon, grotte de jade et carrière.
// Les deux petites grottes de la forêt ont leur propre seuil dans monde.js, et la touche E marche toujours.
const seuils142=(()=>{
 const P=portails130,ici=new THREE.Vector3()
 // Profondeur du seuil devant chaque porte : juste avant l'endroit où le mur arrête le héros.
 const portes=[...[0,1,2,3].map(i=>[i,1.25,()=>sanctuaire(i)]),['s11',0,()=>items[11].fn()],['s12',0,()=>items[12].fn()],['mine',.95,()=>visit33||items.find(q=>q.building&&q.label==='Carrière des lucioles')?.fn()]]
  .filter(([k])=>P.parPorte[k]).map(([k,fond,entrer])=>({k,r:P.parPorte[k],fond,entrer,loin:false}))
 // Encore fermé : l'épreuve se présente une seule fois. Pendant l'épreuve, on peut frôler le portail sans être dérangé.
 function sanctuaire(i){if(unlocked17(i))P.sanctuaire(i,()=>enter(13+i));else if(!S.guide&&!epreuves134.commencee(i))portal17(i)}
 const libre=()=>S.name&&!intro&&room<0&&!battle&&!locked&&!cast&&!placing&&!flight18&&!rowing48&&!run17&&!jy&&!sitting&&!hall21&&!tools59.busy&&!ocean78.active&&!P.actif&&$('veil').hidden
 const marche=()=>!!target||mobile57.axis.power>0||['z','q','s','d','w','a','arrowup','arrowdown','arrowleft','arrowright'].some(k=>keys[k])
 boucles99.push(()=>{
  // En ressortant, le héros est encore sur le seuil : il doit d'abord s'en éloigner pour pouvoir entrer de nouveau.
  if(!libre()){for(let p of portes)p.loin=false;return}
  for(let p of portes){
   let g=p.r.g;g.updateWorldMatrix(true,false);g.worldToLocal(ici.copy(pos))
   if(Math.abs(ici.x)>1.7||ici.z>p.fond+.8||ici.z<-1.5){p.loin=true;continue}
   if(!p.loin||Math.abs(ici.x)>1.05||ici.z>p.fond||!marche()||target?.friend28||target?.q)continue
   // Il faut marcher vers la porte, pas seulement passer devant.
   ici.set(Math.sin(hero.rotation.y),0,Math.cos(hero.rotation.y)).transformDirection(g.matrixWorld.clone().invert());if(ici.z>-.6)continue
   p.loin=false;target=null;keys={};p.entrer();return
  }
 })
 return {portes}
})()
