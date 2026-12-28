// Vie avec le compagnon : trouvailles, humeurs, cache-cache, monture et surnom.
const ami99=(()=>{
 const bulle=(()=>{
  let c=document.createElement('canvas');c.width=c.height=160
  let x=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  let s=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false,transparent:true}));s.visible=false;s.renderOrder=8;scene.add(s)
  return {s,dire(t){x.clearRect(0,0,160,160);x.fillStyle='#fffaf0';x.strokeStyle='#8f5a38';x.lineWidth=7;x.beginPath();x.arc(80,68,54,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(62,116);x.lineTo(76,146);x.lineTo(94,118);x.fill();x.stroke();x.fillStyle='#fffaf0';x.fillRect(60,104,40,14);x.font='bold 62px "Segoe UI Emoji",system-ui';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#c4472f';x.fillText(t,80,72);tex.needsUpdate=true}}
 })()
 const terre=group(scene);terre.visible=false
 for(let n=0;n<9;n++)O(terre,n%2?'#8a5a38':'#a9764a',.3*Math.cos(n*.7),.05,.3*Math.sin(n*.7),.17,.13,.17)
 const mottes=Array.from({length:7},()=>{let m=O(scene,'#8a5a38',0,0,0,.09,.08,.09);m.visible=false;m.castShadow=false;return m})
 let monte=false,trouve=null,jeu=null,marche=0,seuil=26,fin=0,humeur=18,dernier=[pos.x,pos.z],place=new T.Vector3()
 const libre=()=>S.name&&!intro&&room<0&&!battle&&!flight18&&!rowing48&&!cast&&!placing&&!run17&&!hall21&&!sitting&&!tools59.busy&&isle18(pos.x,pos.z)<0&&!ocean78.active
 const dehors=()=>libre()&&$('veil').hidden
 function dire(t,s=2.6){bulle.dire(t);fin=tick+s}
 // --- Trouvailles
 const butin=a=>{
  let r=Math.random(),t=arts74.type(a),fort=(a.aff||0)>=50
  if(r<(fort?.16:.07))return ['Cristal',1]
  if(r<.24)return [null,8+Math.floor(Math.random()*15)]
  let pool=[['Bois',2],['Graine',2],[fruits27[Math.floor(Math.random()*fruits27.length)],2],['Morille',1],['Menthe',1],['Potion',1],['Cocon',1]]
  let ajout={0:['Graine',3],2:['Poisson',1],5:['Cristal',1],3:['Menthe',2],1:['Bois',3]}[t];if(ajout)pool.push(ajout,ajout)
  return pool[Math.floor(Math.random()*pool.length)]
 }
 function lieu(min,max){
  for(let n=0;n<60;n++){let a=Math.random()*7,d=min+Math.random()*(max-min),x=pos.x+Math.cos(a)*d,z=pos.z+Math.sin(a)*d
   if(free(x,z)&&free(x+.4,z)&&free(x-.4,z)&&free(x,z+.4)&&free(x,z-.4)&&isle18(x,z)<0&&pathTo(x,z,.5,pos.x,pos.z).length&&!items.some(q=>dist(q.x,q.z,x,z)<1.7))return [x,z]}
  return null
 }
 function flaire(){
  let l=lieu(2.4,4.6);if(!l)return
  let a=S.team[0],[x,z]=l,q=item(x,z,'Regarder ce que '+title(a)+' a trouvé',()=>donne(),null,1.7)
  trouve={x,z,q,t:0,a};place.copy(buddy.position);sons99.cri(a);dire('!',4)
  astuce('trouve99','Ton compagnon a flairé quelque chose ! Rejoins-le et appuie sur <kbd>E</kbd>.')
 }
 function oublie(){if(!trouve)return;let i=items.indexOf(trouve.q);if(i>=0)items.splice(i,1);if(near===trouve.q)near=null;trouve=null;terre.visible=false;for(let m of mottes)m.visible=false;marche=0;seuil=48+Math.random()*40}
 function donne(){
  if(!trouve)return
  let [k,n]=butin(trouve.a),a=trouve.a;oublie()
  if(k)S.bag[k]=(S.bag[k]||0)+n;else S.money+=n
  a.aff=Math.min(100,(a.aff||0)+2);S.trouvailles=(S.trouvailles||0)+1;sons99.air('trouve');sons99.cri(a,false,.3);save();barUpdate();dire('♥')
  msg(title(a)+' a trouvé : '+(k?n+' × '+k:n+' pièces')+' !')
 }
 // --- Cache-cache
 const pastille=document.createElement('div');pastille.id='cache99';pastille.hidden=true;pastille.setAttribute('role','status');document.body.append(pastille)
 function cacher(){
  closeUI();descendre();oublie();if(!libre())return msg('Allez jouer dehors !')
  let l=lieu(7,15);if(!l)return msg('Il n’y a pas de bonne cachette ici.')
  companion35.reset();jeu={x:l[0],z:l[1],t:-2.4,cri:3};pastille.hidden=false
 }
 function finJeu(gagne){
  let a=S.team[0];pastille.hidden=true;let j=jeu;jeu=null;buddy.visible=true
  if(!gagne){follow();msg(title(a)+' a gagné cette fois !');return}
  buddy.position.set(j.x,high(j.x,j.z),j.z)
  let vite=j.t<20,p=vite?12:6;a.aff=Math.min(100,(a.aff||0)+8);S.money+=p;save();barUpdate();sons99.air('trouve');sons99.cri(a,false,.25)
  fete92('Trouvé !',title(a)+' est ravi','<div class="butin92"><b>♥ +8</b>'+icones91.piece+'<b>+'+p+'</b></div>',2600)
 }
 // --- Monture
 const peut=a=>a.evo||a.l>=8&&(a.aff||0)>=60
 function monter(){
  if(monte)return descendre()
  let a=S.team[0];if(!dehors()&&!libre())return msg('Impossible ici.')
  if(!peut(a))return msg(title(a)+' est encore trop petit : fais-le évoluer, ou atteins le niveau 8 et 60 ♥.')
  if(ride)bicycle()
  oublie();companion35.reset();target=null;monte=ride=true;bike.visible=false;sons99.cri(a);msg('En route ! · G pour descendre')
 }
 function descendre(){if(!monte)return;monte=false;ride=bike.visible=false;follow()}
 // --- À chaque image, après les déplacements habituels
 function image(dt){
  let a=S.team?.[0];if(!a||!buddy)return
  bulle.s.visible=false
  let ok=libre()
  if(monte){
   if(!ride||!ok||bike.visible){monte=false;if(ride&&!bike.visible)ride=false;if(ok)follow()}
   else{
    let sol=high(pos.x,pos.z),v=Math.min(1,dist(pos.x,pos.z,...dernier)/Math.max(dt,.01)/6),saut=.11*Math.abs(Math.sin(tick*9))*v
    buddy.visible=hero.visible;buddy.scale.setScalar(1.62);buddy.position.set(pos.x,sol+saut,pos.z);buddy.rotation.set(-.05*v,hero.rotation.y,0)
    pos.y=sol+1.02+saut*1.1
    for(let {s,arm,leg} of hero.userData.limbs){leg.rotation.set(-1.15,0,s*.42);leg.position.y=.36;arm.rotation.set(-.85,0,s*.1)}
    hero.userData.a.rotation.set(.06,0,0)
   }
  }
  if(!ok){if(trouve)oublie();if(jeu)finJeu(false);dernier=[pos.x,pos.z];return}
  let pas=dist(pos.x,pos.z,...dernier);dernier=[pos.x,pos.z]
  if(!$('veil').hidden)return
  if(!S.guide&&!monte&&!jeu&&!trouve&&pas<1){marche+=pas;if(marche>seuil&&!S.cours99){marche=0;flaire();if(!trouve)seuil=8}}
  if(trouve){
   trouve.t+=dt;let {x,z}=trouve,loin=dist(place.x,place.z,x,z)
   if(trouve.a!==a||trouve.t>45||dist(pos.x,pos.z,x,z)>22)oublie()
   else{
    if(loin>.08){let k=Math.min(1,dt*4.2/loin);place.x+=(x-place.x)*k;place.z+=(z-place.z)*k;buddy.rotation.y=Math.atan2(x-place.x,z-place.z)}
    let creuse=loin<=.35;place.y=high(place.x,place.z);buddy.position.copy(place);buddy.position.y+=creuse?.07*Math.abs(Math.sin(tick*11)):.15*Math.abs(Math.sin(tick*9))
    if(creuse){buddy.rotation.x=.28+.1*Math.sin(tick*11);terre.visible=true;terre.position.set(x+Math.sin(buddy.rotation.y)*.5,high(x,z),z+Math.cos(buddy.rotation.y)*.5)
     mottes.forEach((m,n)=>{let u=(tick*1.7+n*.143)%1;m.visible=true;m.position.set(terre.position.x+(n-3)*.13*u*2,terre.position.y+1.5*u*(1-u)*1.5,terre.position.z+Math.sin(n*2)*.5*u)})}
    if(tick>fin)dire('!',1.4)
   }
  }
  if(jeu){
   jeu.t+=dt
   if(jeu.t<0){pastille.textContent='Ne regarde pas… '+Math.ceil(-jeu.t);buddy.visible=jeu.t<-1.4}
   else{
    let d=dist(pos.x,pos.z,jeu.x,jeu.z);buddy.visible=true;buddy.position.set(jeu.x,high(jeu.x,jeu.z)-.12,jeu.z);buddy.rotation.y=Math.atan2(pos.x-jeu.x,pos.z-jeu.z)
    if(d>4.5)buddy.visible=false
    pastille.textContent=(d<3.5?'🔥 Brûlant !':d<6.5?'☀️ Chaud':d<10?'🌤️ Tiède':'❄️ Froid')+' · '+Math.max(0,Math.ceil(60-jeu.t))+' s'
    if((jeu.cri-=dt)<0){jeu.cri=5+Math.random()*3;sons99.cri(a)}
    if(d<1.7)finJeu(true);else if(jeu.t>60||d>32)finJeu(false)
   }
  }
  // Humeur du moment.
  if(!trouve&&!jeu&&!monte&&(humeur-=dt)<0){
   humeur=24+Math.random()*22;let t=arts74.type(a),m=S.clock%1440,nuit=m<330||m>1230,e=S.sky===2?(t===1?'☔':t===2?'♪':season()===3?'❄':'☂'):nuit?(t===6?'☾':'💤'):a.hp<max(a)*.35?'💧':(a.aff||0)>=60?'♥':['♪','☀','🍓','?'][Math.floor(Math.random()*4)]
   dire(e);if(e==='♪'||e==='♥')sons99.cri(a)
  }
  if(tick<fin&&buddy.visible&&companion35.state==='idle'){let b=buddy.position;bulle.s.visible=true;bulle.s.position.set(b.x,b.y+(a.evo?1.95:1.7)+.05*Math.sin(tick*4),b.z);bulle.s.scale.setScalar(.72)}
 }
 boucles99.push(image)
 // --- Fiche du compagnon
 function fiche(){
  let a=S.team[0],aff=a.aff||0,attente=a.hug>S.clock?Math.ceil((a.hug-S.clock)/3):0,faim=aff>=100&&a.hp>=max(a)
  let gagne=n=>{a.aff=Math.min(100,(a.aff||0)+n);save();barUpdate();sons99.cri(a);companion35.start('love')}
  lieu94(title(a),'MON COMPAGNON · NIVEAU '+a.l,'',[
   ['Baie Lune','Caresser','+10 ♥',()=>{a.hug=S.clock+90;gagne(10)},'fort94',attente?'Encore '+attente+' s de promenade':''],
   ['Baie Tise','Offrir une baie','+15 ♥ et 8 PV · '+count27('Baies')+' dans ton sac',()=>{if(use('Baies')){a.hp=Math.min(max(a),a.hp+8);gagne(15)}},'',!count27('Baies')?'Tu n’as plus de baie':faim?'Il est rassasié':''],
   ['Baie Pierre','Jouer à la balle','Pour le plaisir',()=>companion35.start('play')],
   ['menu2','Cache-cache','Trouve-le en moins d’une minute · +8 ♥',cacher],
   ['menu5',monte?'Descendre':'Monter sur son dos','Aussi rapide qu’un vélo · touche G',()=>{closeUI();monter()},'',peut(a)?'':'Fais-le évoluer, ou niveau 8 et 60 ♥'],
   a.evo?null:['Cristal','Faire évoluer en '+evolvedNames[a.i],'Une nouvelle forme, +8 PV et +3 de puissance',()=>evolution38(a),'fort94',a.l<5||aff<40?'Niveau 5 et 40 ♥ requis':''],
   ['outil0','Techniques','Choisir ses attaques',()=>arts74.stage(a,fiche)],
   ['menu3','Lui donner un surnom',a.nom?'Surnom actuel : '+title(a):'Rien que pour vous deux',surnom]
  ],'<div class="bas94">'+btn('Mon équipe',()=>team())+btn('Fermer',closeUI)+'</div>',['#4f8a3a','#b84a2a','#2f78a0','#4a93a8','#b57f16','#75583c','#5b3f80','#b98322'][arts74.type(a)])
  let p=$('panel').querySelector('.tete94');if(p)p.insertAdjacentHTML('beforeend','<div class="ami99"><i class="rond99">'+portrait(a,72)+'</i><div><span>♥ '+aff+' / 100</span><div class="jauge93"><i style="width:'+aff+'%"></i></div><span>'+a.hp+' / '+max(a)+' PV</span></div></div>')
 }
 function surnom(){
  let a=S.team[0]
  show('Un surnom pour '+names[a.i],'<p>14 lettres au maximum. Laisse vide pour retrouver son nom.</p><input id="surnom99" maxlength="14" autocomplete="off" aria-label="Surnom">'+btn('Valider',()=>{let v=propre99($('surnom99').value);if(v)a.nom=v;else delete a.nom;save();barUpdate();fiche()},'green')+btn('Retour',fiche),'nom99')
  $('surnom99').value=a.nom||'';$('surnom99').focus()
 }
 care=fiche
 $('place').style.cursor='pointer';$('place').style.pointerEvents='auto';$('place').title='Mon compagnon · C';$('place').onclick=()=>{if(dehors()||room>=0&&$('veil').hidden&&!battle)fiche()}
 window.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,textarea,select')||!$('veil').hidden||!S.name||intro||battle||placing||flight18||rowing48||run17||document.body.classList.contains('taking39'))return
  let k=e.key.toLowerCase();if(k==='c'&&!S.guide)fiche();if(k==='g'&&!S.guide)monter()
 })
 return {fiche,flaire,donne,cacher,monter,descendre,peut,get monte(){return monte},get trouve(){return trouve},get jeu(){return jeu}}
})()
