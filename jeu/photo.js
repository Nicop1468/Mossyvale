// Studio photo : lumière, objectif, poses, filtres et cadres.
const photo110=(()=>{
 const depart=()=>({fov:54,roulis:0,flou:25,heure:Math.round(S.clock%1440/5)*5,filtre:0,cadre:0,pose:1,regard:true,moi:true,ami:true})
 const filtres=[['Naturel',''],['Doré','sepia(.28) saturate(1.28) contrast(1.04) hue-rotate(-8deg)'],['Pastel','saturate(.78) brightness(1.1) contrast(.9)'],['Éclatant','saturate(1.42) contrast(1.09)'],['Crépuscule','hue-rotate(-16deg) saturate(1.2) brightness(.93) contrast(1.06)'],['Rêve','brightness(1.12) contrast(.88) saturate(1.15) hue-rotate(10deg)'],['Rétro','sepia(.5) contrast(.93) brightness(1.05) saturate(.9)'],['Noir et blanc','grayscale(1) contrast(1.12)']]
 const cadres=['Plein écran','Polaroid','Portrait','Cinéma','Carte postale'],poses=['Debout','Coucou','Victoire','Timide','Danse','Assis'],humeurs=[0,1,1,2,1,0]
 let r=null,ouvert=false,actuel='',cache=null
 const ui=$('photo39'),panneau=document.createElement('aside');panneau.id='studio110';ui.append(panneau)
 const vue=document.createElement('div');vue.id='cadre110';ui.prepend(vue)
 const flash=document.createElement('div');flash.id='flash110';ui.append(flash)
 const lieu=()=>isles18[isle18(pos.x,pos.z)]?.[2]||district48(pos.x,pos.z)?.name||lands[region(pos.x,pos.z)]||'Mossyvale'
 function curseur(nom,k,min,max,pas,texte){let l=document.createElement('label');l.innerHTML='<span>'+nom+'<b></b></span><input type="range" min="'+min+'" max="'+max+'" step="'+pas+'">';let i=l.querySelector('input'),b=l.querySelector('b');i.value=r[k];b.textContent=texte(r[k]);i.oninput=()=>{r[k]=+i.value;b.textContent=texte(r[k]);if(k==='heure')eclairer();i.blur()};return l}
 function choix(nom,k,l,cls=''){let d=document.createElement('div');d.className='choix110 '+cls;d.innerHTML='<small>'+nom+'</small>';l.forEach((t,n)=>{let b=document.createElement('button');b.type='button';if(k==='filtre'){let i=document.createElement('i');i.style.filter=t[1]||'none';b.append(i)}b.append(Array.isArray(t)?t[0]:t);b.setAttribute('aria-pressed',r[k]===n);b.onclick=()=>{r[k]=n;d.querySelectorAll('button').forEach((q,j)=>q.setAttribute('aria-pressed',j===n));appliquer();b.blur()};d.append(b)});return d}
 function bascule(nom,k){let b=document.createElement('button');b.type='button';b.textContent=nom;b.setAttribute('aria-pressed',r[k]);b.onclick=()=>{r[k]=!r[k];b.setAttribute('aria-pressed',r[k]);b.blur()};return b}
 function batir(){
  panneau.replaceChildren();let h=document.createElement('h3');h.textContent='Studio photo';panneau.append(h)
  panneau.append(choix('Pose','pose',poses),choix('Filtre','filtre',filtres,'filtres110'),choix('Cadre','cadre',cadres))
  panneau.append(curseur('Zoom','fov',18,75,1,v=>'× '+(54/v).toFixed(1)),curseur('Flou d’arrière-plan','flou',0,100,1,v=>v?v+' %':'Aucun'),curseur('Heure','heure',0,1435,5,v=>String(Math.floor(v/60)).padStart(2,'0')+' h '+String(v%60).padStart(2,'0')),curseur('Inclinaison','roulis',-25,25,1,v=>v+'°'))
  let d=document.createElement('div');d.className='choix110';d.innerHTML='<small>Dans la photo</small>';d.append(bascule('Moi','moi'),bascule('Compagnon','ami'),bascule('Regarder l’objectif','regard'));panneau.append(d)
 }
 function appliquer(){R.domElement.style.filter=(cache.f+' '+filtres[r.filtre][1]).trim();vue.className='c'+r.cadre;vue.dataset.lieu=lieu()}
 // La lumière d'une autre heure, sans jamais avancer le temps de la partie.
 function eclairer(){let c=S.clock;try{S.clock=Math.floor(c/1440)*1440+r.heure;for(let k=0;k<2;k++)eclairage110(.4);let w=globalThis.dusk||0;sun.position.set(pos.x-12+w*14,23-14*w,pos.z+9+w*(r.heure<720?-27:9));sun.target.position.set(pos.x,0,pos.z);caler110()}finally{S.clock=c}}
 function entrer(){ouvert=true;r=depart();cache={h:hero.rotation.y,b:buddy.rotation.y,bv:buddy.visible,bp:buddy.position.clone(),f:R.domElement.style.filter};nid96.visible=false;for(let k of [1,-1]){let x=pos.x+k*1.2*Math.cos(.23),z=pos.z-k*1.2*Math.sin(.23);if(free(x,z)){buddy.position.set(x,groundY(x,z),z);break}}batir();appliquer()}
 function sortir(){ouvert=false;R.domElement.style.filter=cache.f;buddy.position.copy(cache.bp);hero.rotation.y=cache.h;buddy.rotation.y=cache.b;buddy.visible=cache.bv;hero.position.y=groundY(pos.x,pos.z);eclairage110(.016)}
 function poser(e,dt){
  balise93.visible=false
  let m=hero.userData,t=tick,n=r.pose
  hero.visible=r.moi;buddy.visible=r.ami&&cache.bv
  if(r.regard){turnTo(hero,e.position.x-hero.position.x,e.position.z-hero.position.z,dt);turnTo(buddy,e.position.x-buddy.position.x,e.position.z-buddy.position.z,dt)}
  stride(hero,dt,0)
  if(m.limbs)for(let {s,arm,leg} of m.limbs){
   if(n===1&&s>0){arm.rotation.z=1.95+.3*Math.sin(t*9);arm.rotation.x=-.15}
   if(n===2){arm.rotation.z=s*2.02;arm.rotation.x=-.1}
   if(n===3){arm.rotation.x=-.75;arm.rotation.z=-s*.38}
   if(n===4){arm.rotation.z=s*(1.35+.7*Math.sin(t*7+s));leg.rotation.x=.45*s*Math.sin(t*7)}
   if(n===5){leg.rotation.x=-1.45;arm.rotation.x=-.35}
  }
  if(m.a){if(n===2)m.a.position.y=.1*Math.abs(Math.sin(t*6));if(n===4)m.a.rotation.z=.13*Math.sin(t*7);if(n===3)m.a.rotation.z=.09;express35(m.a,t,humeurs[n])}
  hero.position.y=groundY(pos.x,pos.z)-(n===5?.24:0)
  buddy.position.y=groundY(buddy.position.x,buddy.position.z)
  motion(buddy,S.team[0].i,t,S.team[0].evo?1.13:1);express35(buddy,t,n===2||n===4?1:0)
 }
 function rendre(e,dt,prise){
  poser(e,dt);e.fov=r.fov;e.updateProjectionMatrix();e.rotateZ(r.roulis*Math.PI/180);e.updateMatrixWorld()
  let net=new T.Vector3(pos.x,groundY(pos.x,pos.z)+.9,pos.z);net=r.moi?net.distanceTo(e.position):4
  let o={...ambiance110(),flou:r.flou/100,net,zoom:54/r.fov},ratio=R.getPixelRatio()
  if(!prise)return lumiere110.rendre(R,scene,e,o)
  // Le cliché est tiré plus grand que l'écran quand la carte graphique le permet.
  let k=lumiere110.etat.palier>1?Math.max(1,Math.min(2,3840/(innerWidth*ratio))):1
  if(k>1)R.setPixelRatio(ratio*k);lumiere110.rendre(R,scene,e,o);let c=composer(R.domElement);if(k>1){R.setPixelRatio(ratio);lumiere110.rendre(R,scene,e,o)}
  flash.animate([{opacity:.95},{opacity:0}],{duration:420,easing:'ease-out'});return c
 }
 function composer(src){
  let W=src.width,H=src.height,n=r.cadre,c=document.createElement('canvas'),x=c.getContext('2d'),w=W,h=H,sx=0,sy=0
  if(n===1)w=h=Math.min(W,H)*.78|0;if(n===2){h=H;w=Math.min(W,H*9/16)|0}if(n===3)h=Math.min(H,W/2.35)|0
  sx=(W-w)/2;sy=(H-h)/2
  let b=n===1||n===4?Math.round(h*.045):0,bas=n===1?Math.round(h*.17):n===4?Math.round(h*.105):0
  c.width=w+2*b;c.height=h+b+(bas||b)
  if(b){x.fillStyle='#fffaf0';x.fillRect(0,0,c.width,c.height)}
  x.filter=(cache.f+' '+filtres[r.filtre][1]).trim()||'none';x.drawImage(src,sx,sy,w,h,b,b,w,h);x.filter='none'
  let m=Math.floor(day()%7)+1,date=seasons[season()]+' '+m
  if(b){x.fillStyle='#5a4630';x.textBaseline='middle';let y=b+h+bas/2;x.font='italic 600 '+Math.round(bas*(n===1?.34:.42))+'px Georgia,serif';x.fillText(n===4?'Souvenir de '+lieu():lieu(),b*1.2,y);x.textAlign='right';x.font='600 '+Math.round(bas*(n===1?.2:.26))+'px Georgia,serif';x.fillStyle='#9a8260';x.fillText('Mossyvale · '+date,c.width-b*1.2,y)}
  return c
 }
 return {rendre,entrer,sortir,eclairer,composer,get r(){return r},get ouvert(){return ouvert}}
})()
