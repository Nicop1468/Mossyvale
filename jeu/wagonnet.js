// La descente à la carrière : le héros saute dans le wagonnet, la mine défile, et on arrive en bas sans changer de monde.
const wagonnet136=(()=>{
 const T=THREE,G=mine110,{fut,branche,galet,cerceau,bol}=G.pieces,{BOIS,METAL,PIERRE,LUEUR}=G.TRAITS,cam=new T.PerspectiveCamera(58,1,.05,160),doux=t=>t*t*(3-2*t),li=(a,b,t)=>a+(b-a)*t,sortir=t=>1-Math.pow(1-t,3)
 const calme=()=>opts.fx===false||opts.mouvement===false||matchMedia('(prefers-reduced-motion: reduce)').matches
 // --- Le wagonnet : une cuve arrondie, quatre roues et une lanterne
 function wagon(p){
  let g=group(p),caisse=group(g),M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.55,metalness:.15,side:T.DoubleSide,...o}),X=(q,m,...a)=>mesh(caisse,q,m,...a),bleu=M('#4f7f8d'),fer=M('#59636f',{metalness:.4}),or=M('#e0a63e',{metalness:.3,roughness:.4})
  // Cuve : un anneau de sections arrondies, plus large en haut
  let P=[],I=[],N=40,L=[[.0,.26,.12],[.8,.26,.12],[.93,.32,.16],[1,.72,.24],[1.05,.98,.26],[1.09,1.0,.27],[1.05,1.02,.26],[.96,.96,.24],[.9,.42,.18],[0,.36,.12]];for(let [s,y] of L)for(let k=0;k<N;k++){let a=k/N*6.2832,c=Math.cos(a),d=Math.sin(a),e=.42;P.push(Math.sign(c)*Math.pow(Math.abs(c),e)*.46*s,y,Math.sign(d)*Math.pow(Math.abs(d),e)*.66*s)}for(let j=0;j<L.length-1;j++)for(let k=0;k<N;k++){let a=j*N+k,b=j*N+(k+1)%N;I.push(a,a+N,b,b,a+N,b+N)}let q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setIndex(I);q.computeVertexNormals();X(q,bleu,0,0,0,1,1,1)
  for(let s of [-1,1]){X(box,'#8a5a31',s*.3,.2,0,.1,.1,1.28);for(let d of [-1,1]){X(box,or,s*.475,.66,d*.36,.03,.62,.07);X(ball,or,s*.49,.9,d*.36,.05,.05,.05)}}
  let roues=[];for(let s of [-1,1])for(let d of [-1,1]){let r=group(caisse,s*.45,.02,d*.4);let a=mesh(r,tube,fer,0,0,0,.36,.07,.36);a.rotation.z=1.571;let b=mesh(r,tube,or,s*.04,0,0,.12,.05,.12);b.rotation.z=1.571;for(let k=0;k<2;k++){let c=mesh(r,box,'#c9d2d8',s*.036,0,0,.02,.28,.045);c.rotation.x=k*1.571}roues.push(r)}
  X(tube,fer,0,.92,-.74,.05,.36,.05);X(tube,M('#ffd97a',{emissive:'#ffb53d',emissiveIntensity:1.6}),0,.82,-.78,.16,.18,.16);X(tube,'#4b3a2c',0,.93,-.78,.2,.04,.2);X(tube,'#4b3a2c',0,.71,-.78,.2,.04,.2)
  g.userData={caisse,roues};g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});return g}
 const roule=(w,d)=>{for(let r of w.userData.roues)r.rotation.x-=d/.18}
 // --- Bruit du roulement
 let son=null;function bruit(v){let o=sons99.sortie();if(!o)return;let c=audioCtx;if(!son){let b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0),l=0;for(let i=0;i<d.length;i++){l=l*.96+(Math.random()*2-1)*.04;d[i]=l*6}let s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;s.loop=true;f.type='lowpass';g.gain.value=0;s.connect(f);f.connect(g);g.connect(o);s.start();son={s,f,g}}
  son.g.gain.setTargetAtTime(Math.min(.3,v*.024),c.currentTime,.08);son.f.frequency.setTargetAtTime(160+v*70,c.currentTime,.1)}
 function taire(){if(!son)return;let {s,g}=son;son=null;try{g.gain.setTargetAtTime(0,audioCtx.currentTime,.12);s.stop(audioCtx.currentTime+.7)}catch{}}
 let joint=0;function clac(d){joint+=d;if(joint>2.4){joint=0;note(150+Math.random()*30,.03,.05,90);setTimeout(()=>note(140,.03,.035,85),70)}}
 // --- Le tunnel : une galerie sinueuse qui s’ouvre, à mi-chemin, sur une immense caverne de cristal
 let sc=null,voie=null,LONG=0,halos=[],lucioles=null,lumiere=null
 const bosse=(a,u)=>Math.sin(a*3+u*.9)*.5+Math.sin(a*5-u*1.7)*.3+Math.sin(a*2+u*2.9)*.35
 const large=u=>2.05+12*Math.pow(clamp(1-Math.abs(u-.56)/.17,0,1),.75)
 function batir(){
  sc=new T.Scene();sc.background=new T.Color('#0d090d');let pts=[];for(let k=0;k<=16;k++){let t=k/16,a=t*5.6;pts.push(new T.Vector3(Math.sin(a)*17*(1-.25*t),-t*31+Math.sin(t*12)*.9,-t*52+Math.cos(a)*9))}
  voie=new T.CatmullRomCurve3(pts);voie.arcLengthDivisions=600;LONG=voie.getLength()
  let e=G.etabli(),NU=Math.round(LONG/.95),NA=22,V=new T.Vector3(),lampes=[],rep=u=>{let p=voie.getPointAt(clamp(u,0,1)),t=voie.getTangentAt(clamp(u,0,1)),d=new T.Vector3(-t.z,0,t.x).normalize(),h=new T.Vector3().crossVectors(d,t).normalize();return {p,t,d,h}}
  for(let l=4;l<LONG-2;l+=7.5){let u=l/LONG;if(large(u)<5){let r=rep(u);let c=lampes.length%2?1.12:-1.12;lampes.push({v:r.p.clone().addScaledVector(r.h,1.95).addScaledVector(r.d,c),f:1,r,u,c})}}
  let cr=[];let hz=k=>{let s=Math.sin(k*127.1+3.7)*43758.5;return s-Math.floor(s)};for(let k=0;k<34;k++){let u=.41+.3*hz(k),a=hz(k+50)*6.283,r=rep(u),R_=large(u)*.93,dir=r.d.clone().multiplyScalar(Math.cos(a)).addScaledVector(r.h,Math.sin(a));if(Math.sin(a)>-.35&&Math.abs(Math.cos(a))<.35&&R_<6)continue;let v=r.p.clone().addScaledVector(dir,R_*(Math.sin(a)<0?.82:1));cr.push({v,n:dir.negate(),b:7+k%3,s:.7+hz(k+90)*1.9});if(k%2)lampes.push({v:v.clone().addScaledVector(dir,1.2),f:1.5})}
  const eclaire=(x,y,z)=>{let s=0,X=0,Y=0,Z=0;for(let q of lampes){let a=q.v.x-x,b=q.v.y-y,c=q.v.z-z,d=Math.sqrt(a*a+b*b+c*c),w=q.f*Math.pow(Math.max(0,1-d/(q.f>1?15:8.5)),1.5);if(w){s+=w;X+=a/d*w;Y+=b/d*w;Z+=c/d*w}}let l=Math.hypot(X,Y,Z)||1;return [0,Math.min(175,s*170),X/l,Y/l,Z/l]}
  let grille=[],terre=G.rvb('#85603f'),roc=G.rvb('#7a6f86'),bleu=G.rvb('#565472');for(let i=0;i<=NU;i++){let u=i/NU,r=rep(u),R_=large(u),l=[];for(let k=0;k<NA;k++){let a=k/NA*6.2832,c=Math.cos(a),s=Math.sin(a),sol=R_>3?-.55:-.0,g=R_*(1+.085*bosse(a,i*.42)),y=s*g+(R_>3?0:1);y=R_>3?Math.max(y,-R_*.72+.5*bosse(a*2,i*.6)):Math.max(y,sol-.02+.05*bosse(a*3,i));l.push(r.p.clone().addScaledVector(r.d,c*g).addScaledVector(r.h,y))}grille.push(l)}
  e.place((NU+1)*NA,NU*NA*6);let N=new T.Vector3(),A=new T.Vector3(),B_=new T.Vector3(),ids=grille.map((l,i)=>l.map((v,k)=>{A.subVectors(l[(k+1)%NA],l[(k+NA-1)%NA]);B_.subVectors((grille[i+1]||l)[k],(grille[i-1]||l)[k]);N.crossVectors(A,B_).normalize();let p=voie.getPointAt(i/NU).addScaledVector(rep(i/NU).h,large(i/NU)>3?0:1);if(N.dot(V.subVectors(p,v))<0)N.negate();let L=eclaire(v.x+N.x*.3,v.y+N.y*.3,v.z+N.z*.3),t=clamp((i/NU-.18)*4+Math.sin(k*1.3+i*.4)*.4,0,1),m=clamp((i/NU-.4)*8,0,1)*clamp((.78-i/NU)*8,0,1),c=[0,1,2].map(j=>li(li(terre[j],roc[j],t),bleu[j],m));return e.sommet(v.x,v.y,v.z,N.x,N.y,N.z,c,[t*255,0,t*16,0],0,L[1],225,L[2],L[3],L[4])}))
  let faces=(a,b,c)=>{e.face(a,b,c)},p0=grille[0],test=new T.Vector3().crossVectors(V.subVectors(grille[0][1],p0[0]),A.subVectors(grille[1][0],p0[0])),dedans=test.dot(B_.subVectors(voie.getPointAt(0).addScaledVector(rep(0).h,1),p0[0]))>0
  for(let i=0;i<NU;i++)for(let k=0;k<NA;k++){let a=ids[i][k],b=ids[i][(k+1)%NA],c=ids[i+1][k],d=ids[i+1][(k+1)%NA];if(dedans){faces(a,b,c);faces(b,d,c)}else{faces(a,c,b);faces(b,c,d)}}
  // Tout ce qui longe la voie : traverses, rails, étais, lanternes, pont de bois
  let mat=new T.Matrix4(),base=new T.Matrix4(),place=(q,r,c,t,x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>{base.makeBasis(r.d,r.h,r.t.clone().negate()).setPosition(r.p);mat.multiplyMatrices(base,G.pose(x,y,z,rx,ry,rz,sx,sy,sz));e.poser(q,mat,G.rvb(c),t,eclaire)}
  for(let l=.3;l<LONG;l+=.62){let r=rep(l/LONG),pont=large(l/LONG)>3;place(G.boite(1.5,.11,.25,.04),r,Math.round(l)%2?'#7c5230':'#694325',BOIS,0,.03,0)
   for(let s of [-1,1])place(G.boite(.08,.11,.7,.02),r,'#aab2bd',METAL,s*.45,.14,0);if(pont){place(G.boite(.2,.24,.72,.04),r,'#80532f',BOIS,.62,-.14,0);place(G.boite(.2,.24,.72,.04),r,'#80532f',BOIS,-.62,-.14,0)}}
  for(let l=1.2,k=0;l<LONG;l+=3.75,k++){let u=l/LONG,r=rep(u),R_=large(u);if(R_<3.2){for(let s of [-1,1])place(branche,r,'#87582f',BOIS,s*1.62,1.1,0,0,0,s*.06,.26,2.5,.26);place(branche,r,'#93612f',BOIS,0,2.32,0,0,0,1.571,.28,3.7,.28)}
   else{let h=Math.min(16,R_*.95);for(let s of [-1,1]){place(branche,r,'#7a4e2b',BOIS,s*(.7+h*.07),-.2-h/2,0,0,0,s*.14,.24,h,.24);place(branche,r,'#93612f',BOIS,s*.85,.45,0,0,0,0,.1,.9,.1)}for(let j=1;j<h/2.6;j++)place(branche,r,'#8a5a31',BOIS,0,-j*2.4,0,0,0,j%2?1.1:-1.1,.13,2.6+j*.5,.13);place(branche,r,'#a56b3b',BOIS,.86,.82,1.8,1.571,0,0,.08,3.7,.08);place(branche,r,'#a56b3b',BOIS,-.86,.82,1.8,1.571,0,0,.08,3.7,.08)}}
  for(let q of lampes)if(q.r){place(bol,q.r,'#4b3a2c',METAL,q.c,1.98,0,0,0,0,.42,.26,.42);place(fut,q.r,'#ffcf6b',LUEUR,q.c,1.83,0,0,0,0,.28,.3,.28);place(fut,q.r,'#4b3a2c',METAL,q.c,1.67,0,0,0,0,.36,.06,.36);place(fut,q.r,'#4b3a2c',METAL,q.c,2.15,0,0,0,0,.04,.3,.04)}
  for(let {v,n,b,s} of cr)G.gemmes(e,b,v.x,v.y,v.z,n.x,n.y,n.z,[0,95,n.x,n.y,n.z],(v.x*7.3%1+1)%1,7,s*2)
  for(let k=0;k<60;k++){let r=rep(k/60),R_=large(k/60);if(R_<3)place(galet[k%4],r,'#8b7f78',PIERRE,(k%2?1:-1)*(1.15+.3*Math.sin(k)),.1,Math.sin(k*3),k,k*2,0,.22+.16*Math.abs(Math.sin(k*5)))}
  let m=new T.Mesh(e.fin(),G.mBloc);m.frustumCulled=false;sc.add(m)
  let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'#999');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64);let rond=new T.CanvasTexture(c),hm=new T.SpriteMaterial({map:rond,color:'#ffa43c',transparent:true,opacity:.4,depthWrite:false,blending:T.AdditiveBlending})
  for(let q of lampes)if(q.r){let s=new T.Sprite(hm);s.position.copy(q.v).addScaledVector(q.r.h,-.12);s.scale.setScalar(1.9);sc.add(s)}
  let NL=170,g=new T.BufferGeometry(),pos_=new Float32Array(NL*3);for(let k=0;k<NL;k++){let u=.42+.28*Math.random(),r=rep(u),a=Math.random()*6.3,d=Math.random()*large(u)*.8,v=r.p.addScaledVector(r.d,Math.cos(a)*d).addScaledVector(r.h,Math.sin(a)*d);pos_.set([v.x,v.y,v.z],k*3)}g.setAttribute('position',new T.BufferAttribute(pos_,3));lucioles=new T.Points(g,new T.PointsMaterial({map:rond,color:'#e2ff86',size:.24,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));lucioles.frustumCulled=false;sc.add(lucioles)
  sc.add(new T.HemisphereLight('#ffe9c8','#7a5a50',1.5));lumiere=new T.DirectionalLight('#ffd9a0',1.4);sc.add(lumiere,lumiere.target);wagonR=wagon(sc)
 }
 // --- Mise en scène
 let etapes=null,etape=null,t=0,vite=false,w0=null,wagonR=null,garde=null
 const pied=quarry47.x,porte_=quarry47.z+1.5,fin_=quarry47.door+.25
 // Le héros est joué par une doublure : sa vraie position, gardée avec la partie, ne bouge jamais.
 let acteur=null,look=''
 const doubler=()=>{let k=JSON.stringify(garde99.choix());if(acteur&&k===look)return;look=k;acteur?.removeFromParent();acteur=garde99.batir(scene)}
 function embarquer(p,w){p.add(acteur);acteur.position.copy(w.position).add(V1.set(0,.36,.05).applyQuaternion(w.quaternion));acteur.quaternion.copy(w.quaternion).multiply(DEMI);acteur.visible=true;if(garde.ami){p.add(buddy);buddy.visible=true;buddy.scale.setScalar(garde.ech*.62);buddy.position.copy(w.position).add(V1.set(0,.62,-.5).applyQuaternion(w.quaternion));buddy.quaternion.copy(acteur.quaternion)}}
 const DEMI=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI),V1=new T.Vector3(),V2=new T.Vector3(),V3=new T.Vector3(),ECART=new T.Vector3()
 const noir=v=>{let e=G.p.querySelector('.voile136');if(e)e.style.opacity=v}
 function poseLibre(o,x,y,z,ry){o.position.set(x,y,z);o.rotation.set(0,ry,0)}
 function dehorsCam(k){let y=groundY(pied,fin_);cam.fov=44;cam.position.set(pied+li(4.5,2.5,k),y+li(2.7,1.9,k),fin_+li(6.4,4.6,k));cam.lookAt(pied-.1,y+li(1.25,1.05,k),li(fin_-.4,porte_-.4,k))}
 function rendreDehors(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();cam.updateMatrixWorld();lumiere110.rendre(R,scene,cam,{...ambiance110(),file:0,heros:0})}
 const lieux={
  // Dehors : le wagonnet sort tout seul de la mine, le héros et son compagnon sautent dedans.
  quai:{d:3.7,debut(){w0??=wagon(world);w0.visible=true;w0.rotation.set(0,0,0);scene.add(acteur);acteur.visible=true;V2.set(pos.x,groundY(pos.x,pos.z),pos.z);garde.x=pied+(pos.x<pied?-1.05:1.05)},
   f(t,dt){let y=groundY(pied,fin_)+.24,a=sortir(clamp(t/1.05,0,1)),part=clamp((t-2.45)/1.25,0,1),z=li(porte_-1.6,fin_-.25,a)-part*part*4.4,dz=z-w0.position.z;w0.position.set(pied,y+Math.abs(Math.sin(t*26))*.012,z);roule(w0,-dz);bruit(Math.min(6,Math.abs(dz)/Math.max(dt,.004)));w0.visible=z>porte_-1.5
    let q=clamp((t-.35)/.85,0,1),s=clamp((t-1.25)/.5,0,1),bx=garde.x,bz=fin_-.1;if(s<=0){acteur.position.set(li(V2.x,bx,doux(q)),groundY(li(V2.x,bx,q),li(V2.z,bz,q)),li(V2.z,bz,doux(q)));acteur.rotation.y=q<1?Math.atan2(bx-V2.x,bz-V2.z||.001):Math.atan2(pied-bx,0);stride(acteur,dt,q>0&&q<1?3.4:0)}
    else{let e=doux(s);acteur.position.set(li(bx,pied,e),li(groundY(bx,bz),y+.36,e)+Math.sin(s*Math.PI)*.75,li(bz,w0.position.z+.05,e));acteur.rotation.y=li(Math.atan2(pied-bx,0),Math.PI,e);stride(acteur,dt,0)}
    if(garde.ami){let g=clamp((t-1.55)/.6,0,1),e=doux(g);buddy.visible=true;buddy.scale.setScalar(garde.ech*li(1,.62,e));V1.set(garde.bx,0,garde.bz);buddy.position.set(li(V1.x,pied,e),li(groundY(V1.x,V1.z),y+.62,e)+Math.sin(g*Math.PI)*.8,li(V1.z,w0.position.z-.5,e));buddy.rotation.set(0,li(garde.ry,Math.PI,e),0)}
    w0.rotation.z=.05*Math.sin(clamp((t-1.75)/.5,0,1)*9)*(1-clamp((t-1.75)/.5,0,1));let k=doux(clamp((t-2.2)/1.4,0,1));dehorsCam(k);noir(Math.max(clamp((t-3.2)/.42,0,1),0));let cache=t>2&&w0.position.z<porte_-.2;acteur.visible=!cache;if(cache)buddy.visible=false;rendreDehors()}},
  // La descente
  rail:{d:9.2,attente:true,debut(){if(!sc)batir();G.preparer();embarquer(sc,wagonR);this.u=.012;this.v=6},
   f(t,dt){let T_=this.d,k=clamp(t/T_,0,1),fin=.985,cible=.012+(fin-.012)*(k+.045*Math.sin(k*Math.PI*2-.6)+.025),u=clamp(cible,.012,fin),d=(u-this.u)*LONG;this.u=u;let vit=d/Math.max(dt,.004);this.v+=(vit-this.v)*Math.min(1,dt*6);bruit(this.v);clac(d)
    let p=voie.getPointAt(u),a=voie.getTangentAt(u),av=voie.getTangentAt(Math.min(1,u+.03)),vir=(a.x*av.z-a.z*av.x);wagonR.position.copy(p);wagonR.position.y+=.24+.015*Math.sin(t*31);V1.copy(p).add(a);V1.y+=.24;wagonR.up.set(0,1,0);wagonR.lookAt(V2.copy(p).multiplyScalar(2).sub(V1).setY(2*p.y-V1.y+.48));wagonR.rotateZ(-vir*.9+.012*Math.sin(t*17));roule(wagonR,d);embarquer(sc,wagonR);stride(acteur,dt,0);acteur.rotateX(-.09-.05*Math.sin(t*2));let bras=acteur.userData.limbs;if(bras&&u>.44&&u<.62)for(let l of bras)l.arm.rotation.set(-2.75+.18*Math.sin(t*13+l.s),0,l.s*.25)
    let uc=clamp(u-3.1/LONG,0,1),recul=voie.getPointAt(uc),h=1.72+1.6*clamp((Math.min(large(uc),large(u))-3.6)/6,0,1),larg=clamp((Math.min(large(uc),large(u))-3.6)/7,0,1);cam.fov=62+this.v*.45;cam.position.copy(recul);cam.position.y+=h*.93;if(u*LONG<3.1)cam.position.addScaledVector(voie.getTangentAt(0),-(3.1-u*LONG));cam.position.x+=Math.sin(t*23)*.008;cam.position.addScaledVector(V3.set(-a.z,0,a.x),larg*1.7);V1.copy(voie.getPointAt(Math.min(1,u+4/LONG)));V1.y+=1.25-larg*.5;cam.up.set(0,1,0);cam.lookAt(V1);cam.rotateZ(vir*.35)
    lumiere.position.copy(p).add(V1.set(2,5,3));lumiere.target.position.copy(p);G.uni.temps.value=tick;G.uni.brume.value=.013;G.uni.ciel.value.set('#150f1a');G.uni.frontale.value=.8;lucioles.material.opacity=.7+.3*Math.sin(tick*2.4);noir(Math.max(1-clamp((t-.05)/.55,0,1),clamp((t-T_+.5)/.42,0,1)));G.avancer(3)
    cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();lumiere110.rendre(R,sc,cam,{nuit:0,pluie:0,rayon:.8})},
   fin(){G.uni.frontale.value=1}},
  // L’arrivée dans la grande salle, puis on reprend ses yeux
  salle:{d:3.6,attente:true,debut(){while(G.sales)G.avancer(500);embarquer(G.vivant,G.wagon);this.z=G.ARRET+13},
   f(t,dt){let w=G.wagon,k=clamp(t/2.1,0,1),z=G.ARRET+13*Math.pow(1-k,2.3),d=this.z-z;this.z=z;w.position.set(G.RAIL,40.24,z);roule(w,d);bruit(d/Math.max(dt,.004));clac(d);let s=clamp((t-2.15)/.62,0,1),e=doux(s);if(s<=0){embarquer(G.vivant,w);stride(acteur,dt,0)}else{acteur.position.set(li(G.RAIL,G.pieds.x,e),li(40.6,G.pieds.y,e)+Math.sin(s*Math.PI)*.7,li(z+.05,G.pieds.z,e));acteur.rotation.set(0,Math.PI,0);stride(acteur,dt,0);if(garde.ami){let g=doux(clamp((t-2.4)/.6,0,1));buddy.position.set(li(G.RAIL,G.pieds.x-1.9,g),li(40.86,40,g)+Math.sin(g*Math.PI)*.6,li(z-.5,G.pieds.z-.7,g))}}
    let q=doux(clamp((t-2.75)/.8,0,1));V1.set(li(G.RAIL-3.4,G.RAIL-1.5,k),li(42.1,41.9,k),li(G.ARRET-6.2,G.ARRET-5.8,k));V2.set(G.RAIL,40.9,li(G.ARRET+4,G.ARRET-.6,k));cam.fov=li(56,72,q);cam.position.copy(V1);cam.lookAt(V2);if(q>0){V3.set(G.pieds.x,G.pieds.y+1.58,G.pieds.z);let a=cam.quaternion.clone();cam.position.set(li(V1.x,V3.x,q)+Math.sin(q*3.14)*1.5,li(V1.y,V3.y,q),li(V1.z,V3.z,q));G.eye.rotation.set(-.03,.12,0,'YXZ');cam.quaternion.copy(a.slerp(G.eye.quaternion,q));acteur.visible=q<.35}
    noir(1-clamp((t-.05)/.5,0,1));G.rendre(dt,cam,false)}},
  // Le retour
  depart:{d:2.6,debut(){embarquer(G.vivant,G.wagon);this.z=G.ARRET;V3.copy(G.eye.position)},
   f(t,dt){let w=G.wagon,s=clamp(t/.55,0,1),k=clamp((t-.7)/1.8,0,1),z=G.ARRET+k*k*15,d=z-this.z;this.z=z;w.position.set(G.RAIL,40.24,z);roule(w,-d);bruit(d/Math.max(dt,.004));clac(d);embarquer(G.vivant,w);acteur.rotation.set(0,0,0);buddy.rotation.set(0,0,0);if(s<1){let e=doux(s);acteur.position.set(li(G.pieds.x,G.RAIL,e),li(G.pieds.y,40.6,e)+Math.sin(s*Math.PI)*.7,li(G.pieds.z,z+.05,e))}stride(acteur,dt,0)
    cam.fov=58;V1.set(G.RAIL-2.3,42,G.ARRET-4.6);cam.position.lerpVectors(V3,V1,doux(clamp(t/.6,0,1)));cam.lookAt(G.RAIL,41,z+.5);noir(clamp((t-2.1)/.42,0,1));G.rendre(dt,cam,false)}},
  sortie:{d:2.5,debut(){w0??=wagon(world);w0.visible=true;scene.add(acteur);acteur.visible=true;this.z=porte_-1.6},
   f(t,dt){let y=groundY(pied,fin_)+.24,k=clamp(t/1.25,0,1),z=li(porte_-1.6,fin_-.25,sortir(k)),d=z-this.z;this.z=z;w0.position.set(pied,y,z);w0.rotation.set(0,0,0);roule(w0,-d);bruit(d/Math.max(dt,.004));w0.visible=z>porte_-1.5;let s=clamp((t-1.35)/.6,0,1),e=doux(s);acteur.position.set(li(pied,garde.px,e),li(y+.36,groundY(garde.px,garde.pz),e)+Math.sin(s*Math.PI)*.7,li(z+.05,garde.pz,e));acteur.rotation.set(0,0,0);stride(acteur,dt,0);if(garde.ami){scene.add(buddy);let g=doux(clamp((t-1.55)/.6,0,1));buddy.visible=true;buddy.scale.setScalar(garde.ech*li(.62,1,g));buddy.position.set(li(pied,garde.bx,g),li(y+.62,groundY(garde.bx,garde.bz),g)+Math.sin(g*Math.PI)*.6,li(z-.5,garde.bz,g));buddy.rotation.set(0,li(0,garde.ry,g),0)}
    acteur.visible=z>porte_-.2;if(!acteur.visible)buddy.visible=false;dehorsCam(1-doux(clamp(t/1.6,0,1)));noir(1-clamp((t-.05)/.4,0,1));rendreDehors()}}
 }
 function garder(){doubler();garde={px:pos.x,pz:pos.z,ami:buddy.visible||tp,ech:buddy.scale.x,bx:buddy.position.x,bz:buddy.position.z,ry:buddy.rotation.y,hv:acteur.visible,parent:buddy.parent};hero.visible=false;if(dist(garde.bx,garde.bz,pos.x,pos.z)>4){garde.bx=pos.x+1;garde.bz=pos.z+.6}}
 function rendreHeros(){acteur.removeFromParent();for(let l of acteur.userData.limbs||[])l.arm.rotation.set(0,0,0);garde.parent?.add(buddy);hero.visible=garde.hv;buddy.scale.setScalar(garde.ech);buddy.position.set(garde.bx,groundY(garde.bx,garde.bz),garde.bz);buddy.rotation.set(0,garde.ry,0)}
 function lancer(l,apres){etapes={l,apres};vite=false;G.p.classList.add('film136');suivante()}
 function suivante(){etape?.fin?.();let n=etapes.l.shift();if(!n){let f=etapes.apres;etapes=etape=null;taire();noir(0);G.p.classList.remove('film136');f();return}etape=lieux[n];t=0;etape.nom=n;etape.debut()}
 function descendre(){garder();noir(0);bruits123.geste('grotte');lancer(calme()?['rapide']:['quai','rail','salle'],()=>{rendreHeros();if(w0)w0.visible=false;G.arriver()})}
 function remonter(){lancer(calme()?['rapideR']:['depart','sortie'],()=>{if(w0)w0.visible=false;rendreHeros();G.wagon.position.set(G.RAIL,40.24,G.ARRET);G.quitter()})}
 lieux.rapide={d:.7,debut(){noir(1);G.preparer()},f(t,dt){noir(1-t/.7);G.rendre(dt,G.eye,false)}};lieux.rapideR={d:.35,debut(){},f(t,dt){noir(t/.35);G.rendre(dt,G.eye,false)}}
 // Passer : on saute au dernier plan, le noir cache le raccord.
 function passer(){if(!etapes||vite)return;vite=true;let monte=etape.nom==='depart'||etape.nom==='sortie';etapes.l.length=0;if(!monte&&etape.nom!=='salle'&&etape.nom!=='rapide'){if(etape.nom==='quai')G.preparer()}suivante()}
 function frame(dt){
  if(!etape)return
  // Tant que la carte graphique prépare le décor, le film attend.
  let e=etape;t+=portails130.tenue&&e.attente?0:Math.min(dt,.05);if(t>=e.d)return suivante();e.f(t,dt)}
 return {wagon,descendre,remonter,passer,frame,get actif(){return !!etapes},get dehors(){return etape===lieux.quai||etape===lieux.sortie},get etape(){return etape?.nom},aller(n,x){etape=lieux[n];etape.nom=n;t=x;etape.debut()},get temps(){return t}}
})()
