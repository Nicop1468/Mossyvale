// Les habitants te remarquent, te saluent, discutent entre eux et s'occupent.
const habitants110=(()=>{
 const T=THREE,nom=()=>propre99(S.name)||'toi',nuit=()=>{let h=S.clock%1440/60;return h<6.5||h>=19},pluie=()=>S.sky===2&&season()!==3
 const mots=[
  ['Bonjour %n ! Ça sent bon la confiture.','Tu as vu les papillons ce matin ?','Mes nattes ont encore pris l’eau…','Passe prendre une tartine !'],
  ['Salut %n ! Le ponton tient bon.','Ça mord aujourd’hui, je le sens.','Une planche, deux clous, et voilà !','Attention où tu mets les pieds.'],
  ['Coucou %n ! La soupe est au feu.','Goûte-moi ça, tu m’en diras des nouvelles.','Il me manque toujours du poisson…','On ne court pas le ventre vide !'],
  ['Bonjour %n. Les lapins t’ont reconnu.','Les fleurs ont soif, je file.','Écoute… un Pomponche !','Quelle jolie équipe tu as là.'],
  ['Ah, %n ! J’observe les étoiles ce soir.','Eurêka ! Non, attends…','Mes lunettes ? Sur mon front, je sais.','Un cristal, et tout s’éclaire.']]
 const humides=['Quelle pluie !','Mes chaussettes sont trempées…','Bon temps pour les Gouttille !'],soirs=['Bonne nuit bientôt, %n.','Les lampions sont beaux ce soir.','Il se fait tard…'],duo=['Tu crois ?','Ha ha !','Et alors ?','Je te jure !','Oh non…','Exactement !','Raconte !','C’était un Soléo !'],compagnons=['Quel beau %c !','%c a grandi, non ?','Je peux caresser %c ?']
 const choix=l=>l[Math.floor(Math.random()*l.length)]
 function bulle(w,texte,duree=3.4){
  let b=w.bulle110;if(!b){let c=document.createElement('canvas');c.width=512;c.height=168;let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;b=w.bulle110=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,fog:false,toneMapped:false}));b.renderOrder=8;w.obj.add(b);b.userData.c=c}
  let c=b.userData.c,x=c.getContext('2d');x.clearRect(0,0,512,168);x.font='700 31px "Trebuchet MS",system-ui'
  let l=[''];for(let m of langue110.dire(texte).split(' ')){let t=(l.at(-1)+' '+m).trim();if(x.measureText(t).width>420&&l.at(-1))l.push(m);else l[l.length-1]=t}l=l.slice(0,3)
  let W=Math.max(...l.map(t=>x.measureText(t).width))+56,H=l.length*38+30,u=256-W/2,v=142-H
  x.shadowColor='#0f2a2555';x.shadowBlur=9;x.shadowOffsetY=4;x.fillStyle='#fffdf4';x.beginPath();x.roundRect(u,v,W,H,26);x.moveTo(238,v+H-1);x.lineTo(256,v+H+20);x.lineTo(274,v+H-1);x.fill();x.shadowColor='transparent';x.lineWidth=4;x.strokeStyle='#c99a5b';x.beginPath();x.roundRect(u,v,W,H,26);x.stroke();x.fillStyle='#fffdf4';x.fillRect(240,v+H-4,32,8)
  x.fillStyle='#3d3226';x.textAlign='center';x.textBaseline='middle';l.forEach((t,j)=>x.fillText(t,256,v+17+19+j*38))
  b.material.map.needsUpdate=true;w.dit110=tick;w.fin110=tick+duree
 }
 const base=routine;routine=(w,dt)=>{
  base(w,dt);let a=w.obj,q=a.userData,b=w.bulle110;if(!a.visible){if(b)b.visible=false;return}
  if(b){let k=clamp((tick-w.dit110)*5,0,1)*clamp((w.fin110-tick)*4,0,1);b.visible=k>.01;if(b.visible){let e=(1+.18*Math.sin(k*Math.PI))*clamp(eye.position.distanceTo(a.position)/7,.34,1.25);b.scale.set(2.5*k*e,.82*k*e,1);b.position.y=(2.15+.03*Math.sin(tick*2.4))/a.scale.y+.35}}
  if(S.guide||!q.limbs)return
  let d=dist(w.x,w.z,pos.x,pos.z),marche=w.activity31==='marche',parle=tick<(w.fin110||0)
  if(d>14)return
  if(d<3.4&&d>1&&$('veil').hidden&&tick>(w.prochain110||0)&&!walkers.some(v=>v!==w&&v.npc&&tick<(v.fin110||0))){
   w.prochain110=tick+38+Math.random()*30;w.salut110=tick;let c=S.team[0]
   bulle(w,(pluie()&&Math.random()<.5?choix(humides):nuit()&&Math.random()<.6?choix(soirs):c&&Math.random()<.25?choix(compagnons):choix(mots[w.i]||mots[0])).replace('%n',nom()).replace('%c',c?title(c).replace('✨ ',''):''))
  }
  let bras=q.limbs.find(l=>l.s>0)?.arm,gauche=q.limbs.find(l=>l.s<0)?.arm,s=tick-(w.salut110??-9)
  if(s<2.3&&!w.cover31.visible){let k=clamp(s*5,0,1)*clamp((2.3-s)*4,0,1);bras.rotation.z=bras.rotation.z*(1-k)+k*(1.95+.36*Math.sin(tick*11));bras.rotation.x*=1-k;if(!marche&&!w.sit31){turnTo(a,pos.x-w.x,pos.z-w.z,dt*.8);a.position.y+=.06*k*Math.abs(Math.sin(tick*7))}}
  if(w.activity31==='discussion'){
   let moi=Math.floor(tick/4.2)%2===w.i%2;if(moi){if(!parle&&tick>(w.causer110||0)){w.causer110=tick+13+Math.random()*12;if(d<9)bulle(w,choix(duo),2.3)}bras.rotation.x=-.7+.35*Math.sin(tick*3.7);bras.rotation.z=.35+.2*Math.sin(tick*2.9);gauche.rotation.x=-.45+.3*Math.sin(tick*3.1+1);q.a.rotation.z=.035*Math.sin(tick*2.6)}else{q.a.rotation.x=.05+.05*Math.max(0,Math.sin(tick*3.3));gauche.rotation.x=-.5;bras.rotation.x=-.5;bras.rotation.z=-.25;gauche.rotation.z=.25}
  }else if(w.activity31==='étude'){gauche.rotation.x=bras.rotation.x=-1.15;q.a.rotation.x=.16+.03*Math.sin(tick*1.3)}
  else if(w.activity31==='courses'){bras.rotation.x=-.9+.5*Math.max(0,Math.sin(tick*1.4))}
  else if(w.activity31==='pause'&&s>2.4){let t=(tick*.13+w.i*.37)%1;if(t<.16){let k=Math.sin(t/.16*Math.PI);bras.rotation.z=.1+2.2*k;gauche.rotation.z=-.1-2.2*k;q.a.rotation.x=-.12*k}else if(t>.5&&t<.72){let k=Math.sin((t-.5)/.22*Math.PI);bras.rotation.x=-1.9*k;bras.rotation.z=-.25*k;q.a.rotation.z=.05*k}}
  express35(q.a,tick,s<2.3||parle&&Math.sin(tick*13)>-.2?1:0)
 }
 return {bulle,mots}
})()
