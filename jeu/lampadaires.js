// Lampadaires en fonte : socle de pierre, fût cannelé, lanterne vitrée à quatre pans.
// Trois formes partagées par toute la vallée ; le verre et l'ampoule suivent la lumière du jour.
const lampadaires142=(()=>{
 const T=THREE,PI=Math.PI,HAUT=2.56
 const fonte=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.22})
 const verre=new T.MeshStandardMaterial({color:'#dcebe6',roughness:.12,metalness:0,transparent:true,opacity:.3,depthWrite:false,side:T.DoubleSide,forceSinglePass:true})
 const ampoule=new T.MeshStandardMaterial({color:'#fff3d2',roughness:.35})
 let P=[],N=[],K=[],I=[]
 const v=new T.Vector3(),n3=new T.Matrix3(),M0=new T.Matrix4()
 function poser(g,couleur,M=M0){
  let p=g.attributes.position,n=g.attributes.normal,d=P.length/3,c=new T.Color(couleur);n3.getNormalMatrix(M)
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(M);P.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();N.push(v.x,v.y,v.z);K.push(c.r,c.g,c.b)}
  if(g.index)for(let i=0;i<g.index.count;i++)I.push(d+g.index.getX(i));else for(let i=0;i<p.count;i++)I.push(d+i)
 }
 function fin(){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);P=[];N=[];K=[];I=[];return g}
 const en=(x,y,z,a=0)=>new T.Matrix4().makeRotationY(a).setPosition(x,y,z)
 const tour=(couleur,cotes,...pts)=>{let g=new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),cotes);poser(g,couleur)}
 const barre=(couleur,a,b,r,r2=r,cotes=7)=>{let A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length(),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());poser(new T.CylinderGeometry(r2,r,l,cotes),couleur,new T.Matrix4().compose(A.addScaledVector(d,l/2),q,new T.Vector3(1,1,1)))}
 const FER='#465a54',CLAIR='#5a6e67',LAITON='#c2924a',PIERRE='#a8a093'
 // Pans coupés nets : quatre côtés, normales à plat.
 const pans=(couleur,...pts)=>{let g=new T.CylinderGeometry(1,1,1,4,1,true);for(let i=1;i<pts.length;i++){let [r0,y0]=pts[i-1],[r1,y1]=pts[i];g=new T.CylinderGeometry(r1*Math.SQRT2,r0*Math.SQRT2,Math.max(.0001,y1-y0),4,1,true).toNonIndexed();g.computeVertexNormals();poser(g,couleur,en(0,(y0+y1)/2,0,PI/4))}}
 // Socle de pierre, enfoncé pour les sols en pente.
 tour(PIERRE,8,[.3,-.25],[.3,.05],[.27,.085],[0,.085])
 // Pied mouluré.
 tour(FER,20,[.215,.08],[.215,.15],[.19,.18],[.15,.21],[.135,.3],[.14,.42],[.165,.47],[.165,.51],[.125,.545],[.095,.62],[.08,.7])
 tour(LAITON,20,[.08,.695],[.102,.71],[.102,.745],[.08,.76])
 // Fût cannelé, un peu plus fin vers le haut.
 {let g=new T.CylinderGeometry(.046,.07,1.2,40,1,true),p=g.attributes.position,q=g.attributes.normal
  for(let i=0;i<p.count;i++){let x=p.getX(i),z=p.getZ(i),a=Math.atan2(z,x),c=Math.cos(a*10),k=1+.085*c,t=.34*Math.sin(a*10);p.setX(i,x*k);p.setZ(i,z*k);v.set(Math.cos(a)-Math.sin(a)*t,.02,Math.sin(a)+Math.cos(a)*t).normalize();q.setXYZ(i,v.x,v.y,v.z)}
  poser(g,FER,en(0,1.35,0))}
 tour(LAITON,18,[.046,1.93],[.075,1.945],[.075,1.98],[.046,1.995])
 tour(FER,18,[.05,1.99],[.042,2.06],[.05,2.14],[.085,2.19],[.12,2.21],[.12,2.235],[0,2.235])
 // Barre d'échelle, avec ses deux boules.
 barre(FER,[-.27,1.86,0],[.27,1.86,0],.017);for(let s of [-1,1])poser(new T.SphereGeometry(.034,10,8),LAITON,en(s*.28,1.86,0))
 // Quatre volutes portent la lanterne.
 for(let j=0;j<4;j++){let a=j*PI/2+PI/4,s=Math.sin(a),c=Math.cos(a),pts=[[.05,2.02],[.12,2.03],[.18,2.09],[.185,2.18],[.165,2.27]];for(let i=1;i<pts.length;i++)barre(FER,[s*pts[i-1][0],pts[i-1][1],c*pts[i-1][0]],[s*pts[i][0],pts[i][1],c*pts[i][0]],.013,.013,6)}
 // Lanterne : évasée vers le haut.
 const B0=.125,H0=2.27,B1=.205,H1=2.74
 pans(FER,[.02,H0-.035],[B0+.02,H0-.035],[B0+.02,H0+.012],[.02,H0+.012])
 for(let [x,z] of [[1,1],[1,-1],[-1,1],[-1,-1]])barre(FER,[x*B0,H0,z*B0],[x*B1,H1,z*B1],.016,.016,6)
 for(let j=0;j<4;j++){let a=j*PI/2,s=Math.sin(a),c=Math.cos(a),pt=(u,b,y)=>[u*c+b*s,y,-u*s+b*c],k=.72,b=B0+(B1-B0)*k,y=H0+(H1-H0)*k
  barre(CLAIR,pt(-b,b,y),pt(b,b,y),.009,.009,5);barre(CLAIR,pt(0,b,y),pt(0,B1,H1),.009,.009,5)}
 pans(FER,[B1-.03,H1-.012],[B1+.045,H1-.012],[B1+.055,H1+.03],[B1+.015,H1+.045],[.135,H1+.125],[.085,H1+.2],[.06,H1+.215])
 // Le dessous du toit réfléchit la lumière.
 pans('#e9ddc0',[B1-.01,H1-.004],[.02,H1+.03])
 tour(CLAIR,14,[.06,H1+.205],[.078,H1+.225],[.078,H1+.255],[.05,H1+.285],[.022,H1+.3]);poser(new T.SphereGeometry(.034,12,8),LAITON,en(0,H1+.325,0));tour(LAITON,8,[.016,H1+.35],[0,H1+.42])
 // Douille.
 tour(LAITON,12,[.045,H0+.01],[.045,H0+.05],[.03,H0+.09],[0,H0+.09])
 const corps=fin()
 pans('#fff',[B0-.004,H0+.012],[B1-.006,H1-.012]);const vitres=fin()
 {let g=new T.SphereGeometry(.5,16,12);poser(g,'#fff',new T.Matrix4().makeScale(.15,.24,.15).setPosition(0,H0+.2,0))}
 const lueur=fin()
 // Pose un lampadaire en (x,y,z), tourné de a.
 function creer(p,x,y,z,a=0,t=1){for(let [g,m] of [[corps,fonte],[vitres,verre],[lueur,ampoule]]){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.y=a;o.scale.setScalar(t);o.castShadow=o.receiveShadow=true;p.add(o)}}
 const nuitVerre=new T.Color('#ffb04a'),nuitAmpoule=new T.Color('#ffc466'),clair=new T.Color('#dcebe6'),chaud=new T.Color('#ffdf9e')
 let vu=-1
 // light : 1 en plein jour, 0 en pleine nuit. L'allumage suit celui des vraies lumières.
 function jour(light){
  let k=Math.max(0,Math.min(1,(.6-light)/.16));if(Math.abs(k-vu)<.004)return;vu=k
  verre.color.copy(clair).lerp(chaud,k);verre.opacity=.3+.28*k;verre.emissive.copy(nuitVerre).multiplyScalar(.75*k);ampoule.emissive.copy(nuitAmpoule).multiplyScalar(2.2*k)
 }
 return {creer,jour,HAUT}
})()
