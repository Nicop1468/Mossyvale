// Garde-robe : peau, coupes, visage, tenues et chapeaux du héros.
const garde99=(()=>{
 const peaux=['#ffe0c2','#ffca99','#f0b17e','#d9935f','#b87345','#935433','#7c4730','#633a29']
 const cheveux=[[dark,'#714328','Châtain'],['#241d25','#443744','Noir'],['#7a4424','#a5683a','Noisette'],['#e0a23c','#f7cb6b','Blond'],['#c4532b','#ec8347','Roux'],['#d9d5cf','#f7f4ee','Argent'],['#d8608f','#f493b7','Rose'],['#3f7fbf','#77b4e6','Bleu'],['#4f9a5c','#86cb84','Vert'],['#7a55b0','#aa86dd','Violet']]
 const teintes=['#24977e','#3f7fc4','#cf4f45','#e0913a','#8a5bb5','#d8688f','#6c9440','#4a4f66']
 const tour=(n,r,f,d=0)=>{for(let j=0;j<n;j++){let a=j/n*Math.PI*2+d;f(Math.sin(a)*r,Math.cos(a)*r,a,j)}}
 const coupes={
  court:['Courts',{}],
  long:['Longs',{longs:1}],
  nattes:['Nattes',{nattes:1}],
  chignon:['Chignon',{chignon:1}],
  queue:['Queue',{},(a,k,m)=>{O(a,gold,0,1.16,-.5,.17,.17,.12);for(let n=0;n<5;n++)O(a,n%2?m:k,0,1.09-n*.13,-.57-.05*Math.sin(n),.27-.03*n,.24,.24-.025*n)}],
  boucles:['Bouclés',{},(a,k,m)=>{for(let r=0;r<3;r++)tour(9,.43-.015*r,(x,z,t,j)=>{if(z>.2)return;O(a,(j+r)%3?k:m,x,1.17-.17*r,z-.05,.25,.24,.25)},r*.3);for(let s of [-1,1])for(let n=0;n<3;n++)O(a,n%2?m:k,s*.4,1.17-n*.14,.13,.2,.2,.2)}],
  carre:['Au carré',{},(a,k,m)=>{tour(13,.41,(x,z,t,j)=>{if(z>.16)return;O(a,j%3?k:m,x,.95,z-.05,.22,.5,.22)})}]
 }
 const visages={rien:['Aucun',{}],lunettes:['Lunettes',{binocles:1}],taches:['Taches de rousseur',{},(a)=>{for(let s of [-1,1])for(let n=0;n<3;n++)O(a,'#b9683f',s*(.19+.045*n),.945+.022*(n%2),.383-.022*n,.022,.022,.016)}],moustache:['Moustache',{moustache:1}],barbe:['Barbe',{barbe:1}]}
 const sceaux=()=>[0,1,2,3].filter(i=>S.cool['seal'+i]).length
 const tenues={
  tunique:{n:'Tunique',teinte:1},
  salopette:{n:'Salopette',prix:80,teinte:1,q:{pantalon:'#3f6791'},plus(a){O(a,'#3f6791',0,.43,0,.75,.46,.62);B(a,'#4c78a6',0,.6,.24,.34,.26,.07).rotation.x=-.22;for(let s of [-1,1]){B(a,'#3f6791',s*.15,.69,.2,.07,.2,.06).rotation.x=-.3;O(a,gold,s*.15,.66,.265,.055,.055,.04)}}},
  tablier:{n:'Jardinier',prix:80,teinte:1,q:{tablier:'#f6ecd2'}},
  marin:{n:'Marin',prix:120,c:'#f7f3e6',q:{pantalon:'#2c4a78',bottes:'#2a3350'},plus(a){for(let [y,r] of [[.42,.67],[.53,.55],[.64,.42]])C(a,'#2c5590',0,y,0,r,.05,r*.8);B(a,'#2c5590',0,.72,-.23,.5,.05,.2).rotation.x=.3;for(let s of [-1,1])B(a,'#2c5590',s*.1,.71,.24,.17,.05,.07).rotation.z=s*.5;O(a,red,0,.655,.28,.1,.1,.06)}},
  pyjama:{n:'Pyjama étoilé',prix:150,c:'#8f86d6',q:{pantalon:'#8f86d6',bottes:'#f3b6cc',sac:0},plus(a){for(let [y,r,n] of [[.36,.35,8],[.48,.285,7],[.6,.215,6]])tour(n,r,(x,z)=>O(a,'#fff0a8',x,y,z*.77,.055,.055,.05),y*3);for(let n=0;n<3;n++)O(a,'#ffffff',0,.4+n*.12,.27-.04*n,.05,.05,.04)}},
  cape:{n:'Voyageur à cape',prix:180,teinte:1,q:{sac:0,manches:'#f3e4c3',pantalon:'#6a4a35'},plus(a,c){K(a,c,0,.47,-.17,.98,.96,.66);C(a,gold,0,.71,0,.55,.05,.49);O(a,gold,0,.69,.255,.13,.13,.07)}},
  manteau:{n:'Grand froid',prix:200,teinte:1,q:{pantalon:'#5a6a80',gants:'#fff3e0'},plus(a){tour(13,.265,(x,z)=>O(a,'#fff7ea',x,.72,z*.9,.17,.15,.17));tour(17,.355,(x,z)=>O(a,'#fff7ea',x,.31,z*.77,.17,.13,.16));for(let n=0;n<2;n++)O(a,wood,0,.44+n*.13,.27-.04*n,.07,.07,.05)}},
  naturaliste:{n:'Naturaliste',aide:'Rencontre 25 espèces',cond:()=>observees114().length>=25,c:'#b59a62',q:{pantalon:'#6d6240'},plus(a){for(let s of [-1,1]){B(a,'#8f7845',s*.17,.45,.245,.16,.14,.07).rotation.x=-.2;O(a,gold,s*.17,.47,.29,.04,.04,.03)}B(a,leaf,.13,.62,.23,.09,.09,.05);C(a,'#5a3f2a',0,.36,0,.71,.06,.55);O(a,gold,0,.36,.285,.11,.09,.05)}},
  champion:{n:'Champion',aide:'Gagne le tournoi de l’arène',cond:()=>S.champ,c:'#b8323f',q:{pantalon:'#f4ead4',bottes:'#7a2430',sac:0},plus(a){K(a,'#7d1f2f',0,.47,-.17,.98,.96,.66);for(let s of [-1,1]){O(a,gold,s*.29,.75,0,.23,.13,.25);B(a,gold,s*.09,.55,.235,.035,.32,.04).rotation.x=-.24}O(a,gold,0,.6,.26,.13,.13,.05);C(a,gold,0,.31,0,.77,.05,.58)}},
  cristal:{n:'Tisseur de cristal',aide:'Ravive 2 sceaux',cond:()=>sceaux()>1,c:'#5fc4cf',q:{pantalon:'#2f6f8a',bottes:'#28506e'},plus(a){for(let s of [-1,1])for(let n=0;n<3;n++)K(a,n%2?'#e4fbff':'#9beaf2',s*(.27+n*.04),.8+n*.015,-.05+.07*n,.09,.24-.03*n,.09).rotation.z=-s*.45;C(a,'#e4fbff',0,.33,0,.75,.05,.57);K(a,'#e4fbff',0,.59,.255,.1,.2,.07)}},
  horizon:{n:'Maître de l’horizon',aide:'Atteins l’étage 30 de la tour',cond:()=>(S.tour?.best||0)>=30,c:'#2f3f7f',q:{pantalon:'#1f2a55',bottes:'#d9a53a',sac:0,manches:'#4b67ad'},plus(a){K(a,'#243169',0,.47,-.17,1,.98,.68);tour(9,.36,(x,z)=>O(a,'#ffe48a',x,.36,z*.77,.06,.06,.05));for(let [x,y] of [[.1,.5],[-.12,.56],[.02,.62]])O(a,'#ffe48a',x,y,.25,.05,.05,.04);C(a,gold,0,.71,0,.55,.06,.49);O(a,'#fff3b8',0,.69,.27,.14,.14,.08)}},
  gardien:{n:'Gardien de la vallée',aide:'Termine l’histoire',cond:()=>S.histoire100>=99,c:'#fbf5e2',q:{pantalon:'#1f6d63',bottes:'#c99432',sac:0,manches:'#1f8a7a'},plus(a){K(a,'#1f8a7a',0,.47,-.17,1,.98,.68);C(a,gold,0,.3,0,.79,.055,.6);C(a,gold,0,.71,0,.55,.06,.49);for(let [n,c] of [['0','#7cc35a'],['1','#8ad4ef'],['2','#4b8fe0'],['3','#ffc93c']])O(a,c,(n-1.5)*.1,.57-.02*Math.abs(n-1.5),.255,.075,.09,.06)}},
  marees:{n:'Veilleur des marées',aide:'Termine le deuxième livre',cond:()=>S.livre2?.e===99,c:'#24476f',q:{pantalon:'#1b2f4f',bottes:'#c99432',sac:0,manches:'#3f7f9f'},plus(a){K(a,'#2f6a8f',0,.47,-.17,1,.98,.68);C(a,'#bfe9ef',0,.3,0,.79,.055,.6);C(a,'#bfe9ef',0,.71,0,.55,.06,.49);tour(9,.33,(x,z)=>O(a,'#fff3cf',x,.42,z*.77,.07,.07,.05));O(a,'#ffe08a',0,.57,.262,.15,.17,.08);O(a,'#fff8dc',0,.58,.3,.07,.08,.04)}}
 }
 const cuir='#6b4430'
 const chapeaux={
  classique:{n:'Paille',hat:'#ffcc64'},nu:{n:'Tête nue'},
  casquette:{n:'Casquette',prix:40},bonnet:{n:'Bonnet',prix:60},beret:{n:'Béret',prix:60},
  toque:{n:'Toque de chef',prix:70},paille:{n:'Paille fleurie',prix:80,hat:'#f7d382',q:{fleur:'#ec5b87'}},couronne:{n:'Couronne de fleurs',prix:90},
  lunettes:{n:'Aviateur',prix:120},
  oreilles:{n:'Oreilles de renard',prix:150,nu:1,plus(a){C(a,cuir,0,1.36,-.02,.88,.045,.86);for(let s of [-1,1]){K(a,'#e9772e',s*.27,1.63,-.02,.36,.42,.24).rotation.z=-s*.28;K(a,'#ffe3cf',s*.265,1.59,.08,.2,.27,.12).rotation.z=-s*.28}}},
  pirate:{n:'Capitaine',prix:160,plus(a){O(a,'#2c3148',0,1.38,-.02,.9,.5,.88);O(a,'#2c3148',0,1.42,.2,1.14,.34,.3);O(a,'#2c3148',0,1.42,-.28,1.05,.32,.3);O(a,gold,0,1.33,.33,1.08,.05,.13);O(a,white,0,1.46,.34,.17,.17,.08);O(a,'#e2413f',.42,1.6,-.02,.12,.42,.24).rotation.z=-.5}},
  sorcier:{n:'Enchanteur',prix:200,plus(a){C(a,'#59409b',0,1.33,0,1.25,.06,1.2);K(a,'#59409b',0,1.72,-.02,.86,.82,.84);O(a,'#59409b',.07,2.08,-.06,.2,.26,.2).rotation.z=-.7;C(a,gold,0,1.4,0,.84,.09,.82);for(let [x,y,z] of [[.16,1.62,.24],[-.2,1.55,.24],[-.02,1.82,.15]])O(a,'#ffe48a',x,y,z,.08,.08,.05)}},
  or:{n:'Couronne d’or',aide:'Gagne le tournoi de l’arène',cond:()=>S.champ,nu:1,plus(a){C(a,gold,0,1.45,-.03,.66,.13,.64);tour(7,.29,(x,z,t,j)=>{K(a,gold,x,1.58,z-.03,.15,.2,.12);O(a,j%2?'#e2413f':'#5cb9d3',x*1.13,1.45,z*1.13-.03,.075,.085,.075)})}},
  etoile:{n:'Étoile polaire',aide:'Atteins l’étage 20 de la tour',cond:()=>(S.tour?.best||0)>=20,nu:1,plus(a){C(a,'#33468c',0,1.37,-.02,.92,.09,.9);for(let j=0;j<5;j++){let t=j*1.257;K(a,'#ffe48a',.13*Math.sin(t),1.6+.13*Math.cos(t),.1,.13,.24,.1).rotation.z=-t}O(a,'#fff6cf',0,1.6,.1,.2,.2,.13);tour(6,.45,(x,z)=>O(a,'#ffe48a',x,1.38,z-.02,.07,.07,.07))}},
  diademe:{n:'Diadème des sceaux',aide:'Ravive les 4 sceaux',cond:()=>sceaux()>3,nu:1,plus(a){C(a,'#fff2c0',0,1.37,-.02,.91,.05,.89);['#7cc35a','#8ad4ef','#ffc93c','#4b8fe0','#d08cf0'].forEach((c,n)=>{let t=(n-2)*.33;K(a,c,.44*Math.sin(t),1.49+(n===2?.05:0),.42*Math.cos(t),.1,n===2?.3:.2,.08)})}}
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
  let q={sac:1,peau:peaux[v.peau],cheveux:k,meche:m,coiffe:h.nu?'nu':v.chapeau,...cp[1],...vs[1],...t.q,...h.q,plus(a){cp[2]?.(a,k,m);vs[2]?.(a);t.plus?.(a,c);h.plus?.(a)}}
  return [c,h.hat||'#ffcc64',q]
 }
 const batir=(p,v)=>person(p,...allure(v)),suivis=[hero]
 function vetir(root,v){
  let atelier=new T.Group(),neuf=batir(atelier,v),m=root.userData,n=neuf.userData,a=m.a
  for(let e of [...a.children])if(e.isInstancedMesh||e===m.ribbon35){a.remove(e);e.dispose?.()}
  for(let e of [...n.a.children])a.add(e)
  a.userData.rig35=n.a.userData.rig35;m.ribbon35=n.ribbon35
  m.limbs.forEach((l,j)=>{for(let k of ['arm','leg']){for(let e of [...l[k].children])if(e.isMesh)l[k].remove(e);for(let e of [...n.limbs[j][k].children])l[k].add(e)}})
 }
 let cle=JSON.stringify(base())
 function rafraichir(){let k=JSON.stringify(choix());if(k===cle)return;cle=k;for(let r of suivis)vetir(r);draw39.images?.delete('human')}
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
 return {ouvrir,batir,allure,ami(root,look){vetir(root,choix(look))},suivre(r){suivis.push(r);if(cle!==JSON.stringify(base()))vetir(r);return r},tenues,chapeaux,possede,choix}
})()
