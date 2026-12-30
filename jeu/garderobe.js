// Garde-robe : peau, coupes, visage, tenues et chapeaux du héros.
const garde99=(()=>{
 const peaux=['#ffe0c2','#ffca99','#f0b17e','#d9935f','#b87345','#935433','#7c4730','#633a29']
 const cheveux=[[dark,'#714328','Châtain'],['#241d25','#443744','Noir'],['#7a4424','#a5683a','Noisette'],['#e0a23c','#f7cb6b','Blond'],['#c4532b','#ec8347','Roux'],['#d9d5cf','#f7f4ee','Argent'],['#d8608f','#f493b7','Rose'],['#3f7fbf','#77b4e6','Bleu'],['#4f9a5c','#86cb84','Vert'],['#7a55b0','#aa86dd','Violet']]
 const teintes=['#24977e','#3f7fc4','#cf4f45','#e0913a','#8a5bb5','#d8688f','#6c9440','#4a4f66']
 const coupes={
  court:['Courts',{}],
  long:['Longs',{longs:1}],
  nattes:['Nattes',{nattes:1}],
  chignon:['Chignon',{chignon:1}],
  queue:['Queue',{}],
  boucles:['Bouclés',{}],
  carre:['Au carré',{}]
 }
 const visages={rien:['Aucun',{}],lunettes:['Lunettes',{binocles:1}],taches:['Taches de rousseur',{}],moustache:['Moustache',{moustache:1}],barbe:['Barbe',{barbe:1}]}
 const sceaux=()=>[0,1,2,3].filter(i=>S.cool['seal'+i]).length
 const tenues={
  tunique:{n:'Tunique',teinte:1},
  salopette:{n:'Salopette',prix:80,teinte:1,q:{pantalon:'#3f6791'}},
  tablier:{n:'Jardinier',prix:80,teinte:1,q:{tablier:'#f6ecd2'}},
  marin:{n:'Marin',prix:120,c:'#f7f3e6',q:{pantalon:'#2c4a78',bottes:'#2a3350'}},
  pyjama:{n:'Pyjama étoilé',prix:150,c:'#8f86d6',q:{pantalon:'#8f86d6',bottes:'#f3b6cc',sac:0}},
  cape:{n:'Voyageur à cape',prix:180,teinte:1,q:{sac:0,manches:'#f3e4c3',pantalon:'#6a4a35'}},
  manteau:{n:'Grand froid',prix:200,teinte:1,q:{pantalon:'#5a6a80',gants:'#fff3e0'}},
  naturaliste:{n:'Naturaliste',aide:'Rencontre 25 espèces',cond:()=>observees114().length>=25,c:'#b59a62',q:{pantalon:'#6d6240'}},
  champion:{n:'Champion',aide:'Gagne le tournoi de l’arène',cond:()=>S.champ,c:'#b8323f',q:{pantalon:'#f4ead4',bottes:'#7a2430',sac:0}},
  cristal:{n:'Tisseur de cristal',aide:'Ravive 2 sceaux',cond:()=>sceaux()>1,c:'#5fc4cf',q:{pantalon:'#2f6f8a',bottes:'#28506e'}},
  horizon:{n:'Maître de l’horizon',aide:'Atteins l’étage 30 de la tour',cond:()=>(S.tour?.best||0)>=30,c:'#2f3f7f',q:{pantalon:'#1f2a55',bottes:'#d9a53a',sac:0,manches:'#4b67ad'}},
  gardien:{n:'Gardien de la vallée',aide:'Termine l’histoire',cond:()=>S.histoire100>=99,c:'#fbf5e2',q:{pantalon:'#1f6d63',bottes:'#c99432',sac:0,manches:'#1f8a7a'}},
  marees:{n:'Veilleur des marées',aide:'Termine le deuxième livre',cond:()=>S.livre2?.e===99,c:'#24476f',q:{pantalon:'#1b2f4f',bottes:'#c99432',sac:0,manches:'#3f7f9f'}}
 }
 const chapeaux={
  classique:{n:'Paille',hat:'#ffcc64'},nu:{n:'Tête nue'},
  casquette:{n:'Casquette',prix:40},bonnet:{n:'Bonnet',prix:60},beret:{n:'Béret',prix:60},
  toque:{n:'Toque de chef',prix:70},paille:{n:'Paille fleurie',prix:80,hat:'#f7d382',q:{fleur:'#ec5b87'}},couronne:{n:'Couronne de fleurs',prix:90},
  lunettes:{n:'Aviateur',prix:120},
  oreilles:{n:'Oreilles de renard',prix:150,nu:1},
  pirate:{n:'Capitaine',prix:160},
  sorcier:{n:'Enchanteur',prix:200},
  or:{n:'Couronne d’or',aide:'Gagne le tournoi de l’arène',cond:()=>S.champ,nu:1},
  etoile:{n:'Étoile polaire',aide:'Atteins l’étage 20 de la tour',cond:()=>(S.tour?.best||0)>=20,nu:1},
  diademe:{n:'Diadème des sceaux',aide:'Ravive les 4 sceaux',cond:()=>sceaux()>3,nu:1}
 }
 const base=()=>({peau:1,cheveux:0,coupe:'court',visage:'rien',tenue:'tunique',teinte:0,chapeau:'classique'})
 function choix(l=S.look){
  let v={...base(),...l||{}},ok=(t,n)=>Number.isInteger(n)&&n>=0&&n<t.length
  if(!ok(peaux,v.peau))v.peau=1;if(!ok(cheveux,v.cheveux))v.cheveux=0;if(!ok(teintes,v.teinte))v.teinte=0
  for(let [k,t] of [['coupe',coupes],['visage',visages],['tenue',tenues],['chapeau',chapeaux]])if(typeof v[k]!=='string'||!Object.hasOwn(t,v[k]))v[k]=base()[k]
  return v
 }
 function allure(v=choix()){
  let t=tenues[v.tenue],h=chapeaux[v.chapeau],[k,m]=cheveux[v.cheveux],c=t.teinte?teintes[v.teinte]:t.c,cp=coupes[v.coupe],vs=visages[v.visage]
  let q={sac:1,peau:peaux[v.peau],cheveux:k,meche:m,coiffe:h.nu?'nu':v.chapeau,...cp[1],...vs[1],...t.q,...h.q}
  return [c,h.hat||'#ffcc64',q]
 }
 // Le corps, le visage, les cheveux et les étoffes sont modelés dans heros.js ; person() ne donne plus que l'ossature.
 const batir=(p,v=choix())=>vetir(person(p,c0,'#ffcc64'),v),c0='#24977e',suivis=[hero]
 function vetir(root,v){return heros150.habiller(root,v,allure(v))}
 let cle=''
 function rafraichir(){let k=JSON.stringify(choix());if(k===cle)return;cle=k;for(let r of suivis)vetir(r,choix());draw39.images?.delete('human')}
 const possede=(t,id)=>{let v=t[id];return !v.prix&&!v.cond||(S.tenues||[]).includes(id)}
 // Gains : une tenue méritée rejoint l'armoire toute seule.
 setInterval(()=>{
  if(!S.name||intro)return;rafraichir()
  if(!$('veil').hidden||battle)return
  let neufs=[];for(let t of [tenues,chapeaux])for(let [id,v] of Object.entries(t))if(v.cond&&!possede(t,id)&&v.cond()){(S.tenues??=[]).push(id);neufs.push(v.n)}
  if(neufs.length){save();sons99.air('trouve');msg('Dans ta garde-robe (H) : '+neufs.join(', ')+' !')}
 },1000)
 // --- L'écran
 let angle=.45,onglet='corps',essai=null,creation=null
 function apercu(){
  let c=$('miroir99');if(!c)return
  let sc=new T.Scene(),W=340,H=440,eye=new T.OrthographicCamera(-.98,.98,1.27,-1.27,.1,15),sun=new T.DirectionalLight('#fff0d6',2.3);sun.position.set(-2,4,4);sc.add(sun,new T.HemisphereLight('#fffaff','#e9cfc5',2))
  let r=batir(sc,essai);r.rotation.y=angle;stride(r,0,0);eye.position.set(0,1.75,5);eye.lookAt(0,1.04,0)
  let rt=new T.WebGLRenderTarget(W*2,H*2),px=new Uint8Array(W*H*16),prev=R.getRenderTarget(),al=R.getClearAlpha(),col=R.getClearColor(new T.Color());rt.texture.colorSpace=T.SRGBColorSpace
  try{R.setRenderTarget(rt);R.setClearColor(0,0);R.render(sc,eye);R.readRenderTargetPixels(rt,0,0,W*2,H*2,px)}finally{R.setRenderTarget(prev);R.setClearColor(col,al);rt.dispose();sc.traverse(o=>{if(o.isInstancedMesh)o.dispose()})}
  let t=document.createElement('canvas');t.width=W*2;t.height=H*2;t.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px.buffer),W*2,H*2),0,0)
  c.width=W*2;c.height=H*2;let x=c.getContext('2d');x.translate(0,H*2);x.scale(1,-1);x.drawImage(t,0,0)
 }
 const pastilles=(k,liste)=>'<div class="teintes99">'+liste.map((c,i)=>btn('',()=>{essai[k]=i;ecran()},essai[k]===i?'choisi99':'').replace('<button','<button style="background:'+(Array.isArray(c)?c[0]:c)+'!important" aria-label="'+(Array.isArray(c)?c[2]:'Couleur '+(i+1))+'"')).join('')+'</div>'
 const cartes=(k,t,ferme)=>'<div class="cartes99">'+Object.entries(t).map(([id,v])=>{let n=Array.isArray(v)?v[0]:v.n,a=!ferme||possede(t,id);return btn('<b>'+n+'</b>'+(a?ferme?'<small>'+(essai[k]===id?'Porté':'Dans ton armoire')+'</small>':'':'<small>'+(v.prix?icones91.piece+' '+v.prix:'🔒 '+v.aide)+'</small>'),()=>{essai[k]=id;ecran()},(essai[k]===id?'choisi99 ':'')+(a?'':'ferme99'))}).join('')+'</div>'
 const manque=()=>[[tenues,essai.tenue],[chapeaux,essai.chapeau]].filter(([t,id])=>!possede(t,id)).map(([t,id])=>({t,id,...t[id]}))
 function ecran(){
  let m=manque(),prix=m.reduce((s,v)=>s+(v.prix||0),0),verrou=m.find(v=>v.cond),haut=$('panel').querySelector('.choix99')?.scrollTop||0
  let corps={corps:()=>'<h3>Peau</h3>'+pastilles('peau',peaux)+'<h3>Visage</h3>'+cartes('visage',visages),
   cheveux:()=>'<h3>Couleur</h3>'+pastilles('cheveux',cheveux)+'<h3>Coupe</h3>'+cartes('coupe',coupes),
   tenue:()=>(tenues[essai.tenue].teinte?'<h3>Couleur</h3>'+pastilles('teinte',teintes):'')+'<h3>Tenue</h3>'+cartes('tenue',tenues,true),
   chapeau:()=>'<h3>Chapeau</h3>'+cartes('chapeau',chapeaux,true)}
  let fin=verrou?btn('🔒 '+verrou.aide,()=>msg(verrou.aide+' pour l’obtenir.'),'ferme99'):btn(prix?'Acheter et porter · '+icones91.piece+' '+prix:creation?'C’est moi !':'Porter',valider,'green')
  show('','<div class="tete90 tete94" style="--fond:#7a4f8f"><div><small>'+(creation?'NOUVELLE AVENTURE':'MA GARDE-ROBE')+'</small><h2>'+(creation?'À quoi ressembles-tu ?':'Mon style')+'</h2></div><strong>'+icones91.piece+S.money+'</strong></div><div class="garde99"><div class="glace99"><canvas id="miroir99" aria-label="Aperçu du héros. Glisse pour le faire tourner."></canvas><div class="tourne99">'+btn('⟲',()=>{angle-=.6;apercu()})+btn('⟳',()=>{angle+=.6;apercu()})+'</div></div><div class="droite99"><div class="ong90">'+[['corps','Visage'],['cheveux','Cheveux'],['tenue','Tenues'],['chapeau','Chapeaux']].map(([k,n])=>btn(n,()=>{onglet=k;ecran()},onglet===k?'ici90':'')).join('')+'</div><div class="choix99">'+corps[onglet]()+'</div><div class="bas94">'+btn('Au hasard',hasard)+fin+'</div></div></div>','boutique90 lieu94 gardeur99')
  $('panel').querySelector('.choix99').scrollTop=haut
  let c=$('miroir99'),x0=null;c.onpointerdown=e=>{x0=e.clientX;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(x0===null)return;angle+=(e.clientX-x0)*.014;x0=e.clientX;apercu()};c.onpointerup=c.onpointercancel=()=>x0=null
  apercu()
 }
 function hasard(){
  let d=n=>Math.floor(Math.random()*n),cle=(t,f)=>{let l=Object.keys(t).filter(id=>!f||possede(t,id));return l[d(l.length)]}
  essai={peau:d(peaux.length),cheveux:d(cheveux.length),teinte:d(teintes.length),coupe:cle(coupes),visage:Math.random()<.5?'rien':cle(visages),tenue:cle(tenues,1),chapeau:cle(chapeaux,1)};ecran()
 }
 function valider(){
  let m=manque(),prix=m.reduce((s,v)=>s+(v.prix||0),0)
  if(m.some(v=>v.cond))return
  if(prix>S.money)return msg('Il te manque '+(prix-S.money)+' pièces.')
  S.money-=prix;for(let v of m)(S.tenues??=[]).push(v.id)
  S.look={...essai};rafraichir();save();barUpdate();let f=creation;creation=null;closeUI();if(prix)sons99.air('trouve');f?f():msg('Ça te va très bien !')
 }
 function ouvrir(suite){essai=choix();creation=typeof suite==='function'?suite:null;onglet=creation?'corps':'tenue';angle=.45;ecran()}
 window.addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='h'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,textarea,select')||!$('veil').hidden||!S.name||S.guide||intro||battle||placing||flight18||rowing48||run17||cast||document.body.classList.contains('taking39'))return;ouvrir()})
 rafraichir()
 return {ouvrir,batir,allure,ami(root,look){vetir(root,choix(look));return root},suivre(r){suivis.push(r);vetir(r,choix());return r},tenues,chapeaux,possede,choix}
})()
