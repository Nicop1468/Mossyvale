// La berceuse de la mer : le deuxième livre. Houle, Corentin et les quatre vers perdus.
// S.livre2 = {e: chapitre, p: moment du chapitre, …}. Le premier livre (S.histoire100) n'est jamais modifié.
const livre2=(()=>{
 const FIN=99,VERS=['Dors, la lampe est allumée,','La marée s’en va, revient,','Sous la pierre un cœur s’est calmé,','Quelqu’un veille jusqu’au matin.']
 const TITRES=['La pluie salée','Le phare éteint','Celle qui ne dort pas','Le cœur de la carrière','Les bulles de rêve','La voix de la tour','La nuit de la berceuse']
 // Le livre s'ouvre le lendemain de la fin du premier. Les anciennes parties peuvent commencer tout de suite.
 const ouvert=()=>S.histoire100===99&&(S.fin100==null||day()>S.fin100)
 const lu=()=>S.livre2||{e:0,p:0},etat=()=>S.livre2??={e:0,p:0},ici=(e,p)=>{let l=lu();return ouvert()&&l.e===e&&(p==null||l.p===p)}
 const vers=()=>{let l=lu();return l.e===FIN?4:clamp(l.e-1,0,4)}
 const nuit=()=>{let m=S.clock%1440;return m<360||m>=1140},neige=()=>season()===3
 const moment=(p,plus={})=>{Object.assign(etat(),{p},plus);save();hist100.placer()}
 const jouer=(l,f)=>hist100.jouer(l,f)
 function chapitre(n,pieces,objets){
  S.livre2={e:n,p:0};S.money+=pieces;for(let [k,q] of Object.entries(objets))S.bag[k]=(S.bag[k]||0)+q
  save();barUpdate();hist100.placer()
  fete92('Chapitre '+n+' terminé',TITRES[n-1],'<div class="butin92">'+icones91.piece+'<b>+'+pieces+'</b>'+Object.entries(objets).map(([k,q])=>supply(k)+'<b>× '+q+'</b>').join('')+'</div>',4200)
 }
 // Attend la fin d'un combat et de ses annonces, dans la vallée comme dans l'archipel.
 const apres=f=>{let n=0,t=setInterval(()=>{if(++n<20&&$('fete92')&&!$('fete92').hidden)return;let libre=!battle&&(ocean78.active?$('veil').classList.contains('mer78'):$('veil').hidden&&room<0);if(!libre)return n>400&&clearInterval(t);clearInterval(t);f()},250)}
 // Les trois grands combats : robustesse, force et manière de se battre de chaque adversaire.
 const DUELS={
  fanal:{i:41,e:{nom:'Fanal',vig:1.5},force:1,tact:{nom:'Gardien de lampe',txt:'Il s’abrite derrière sa lumière, puis cogne. Soigne-toi quand il se protège.',cycle:['frappe','garde','fort','frappe','charge']}},
  etincelle:{i:19,e:{nom:'Étincelle',evo:true,vig:1.6},force:.9,tact:{nom:'Colère de Sacha',txt:'Étincelle frappe fort, un coup sur deux. Garde amortit ses gros coups.',cycle:['fort','frappe','fort','frappe','charge']}},
  insomnie:{i:54,ombre:true,e:{nom:'Insomnie',vig:1.85},force:1,tact:{nom:'Nuits blanches',txt:'Elle endort, puis reprend des forces. Garde bloque le sommeil, un coup puissant coupe ses soins.',cycle:['frappe','sort','fort','soin','charge']}}
 }
 // Le niveau suit le meneur sans oublier le plus fort de l'équipe. Chaque défaite (pas une fuite) rend la revanche un peu plus douce, trois fois au plus.
 function duel(cle,log,suite,perdu){
  let d=DUELS[cle],doux=1-.15*Math.min(3,lu().d||0),forts=S.team.filter(a=>a.hp>0),l=forts.length?Math.max(forts[0].l+1,Math.max(...forts.map(a=>a.l))-1):1
  let p={i:d.i,ombre:d.ombre,tact:d.tact,force:d.force*doux,e:{...d.e,l,vig:d.e.vig*doux},log}
  p.suite=g=>{if(!g){if(!oxygene()){etat().d=(lu().d||0)+1;save()}return ocean78.active?ocean78.dire(perdu):msg(perdu)}etat().g=1;save();apres(suite)}
  ocean78.active?ocean78.duel(p):hist100.duel(p)
 }
 const oxygene=()=>S.team.some(a=>a.hp>0)
 // --- La berceuse, jouée note à note
 const AIR=[[0,64],[.45,67],[.9,69],[1.8,67],[2.3,64],[3.2,62],[3.65,64],[4.1,67],[5,64],[6.1,60],[6.55,64],[7,67],[7.9,69],[8.4,72],[9.3,71],[9.75,69],[10.2,67],[11.1,60]]
 function chanter(n=4){for(let [t,m] of AIR.filter(a=>a[0]<n*3))setTimeout(()=>{let f=440*2**((m-69)/12);note(f,.8,.05);note(f/2,1.1,.025)},t*560)}
 // --- Images
 const etoiles='<g fill="#fff6d8">'+[[40,34],[110,62],[205,24],[300,52],[392,22],[455,74],[548,38],[606,86],[254,84]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(1.5+i%3*.7)+'"/>').join('')+'</g>'
 // Houle sous les îles nacrées. n = vers retrouvés, dort = yeux fermés, plate = mer miroir.
 function houle(n=0,dort=false,plate=false,rire=false){
  let ciel=plate?['#26376b','#e9a98f']:rire?['#7fd0ea','#fff0c4']:['#1b2550','#5b6fa8'],dos='#3f6f96',clair='#5f97b8',ventre='#cfe6e4'
  let vague=(y,c,o)=>'<path d="M0 '+y+(plate?'H640':Array.from({length:8},(_,i)=>'q20 '+(i%2?9:-9)+' 40 0t40 0').join(''))+'V300H0Z" fill="'+c+'" opacity="'+o+'"/>'
  let palme=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0q5-14 1-28" fill="none" stroke="#a8713f" stroke-width="4"/>'+[-70,-25,25,70].map(a=>'<ellipse cx="1" cy="-38" rx="5" ry="13" fill="#57a85f" transform="rotate('+a+' 1 -28)"/>').join('')+'</g>'
  let ile=(x,r)=>'<ellipse cx="'+x+'" cy="122" rx="'+r+'" ry="13" fill="#f4d79b"/><ellipse cx="'+x+'" cy="117" rx="'+r*.68+'" ry="8" fill="#84b95c"/>'
  let corail=(x,y,c)=>'<g stroke="'+c+'" stroke-width="5" stroke-linecap="round" fill="none"><path d="M'+x+' '+y+'v-20m0 11l-9-9m9 4l9-10"/></g>'
  return '<svg viewBox="0 50 640 238" preserveAspectRatio="xMinYMid slice" role="img" aria-label="Houle, la gardienne de la mer, sous les îles nacrées"><defs><linearGradient id="ciel200" x2="0" y2="1"><stop stop-color="'+ciel[0]+'"/><stop offset="1" stop-color="'+ciel[1]+'"/></linearGradient><linearGradient id="fond200" x2="0" y2="1"><stop stop-color="'+(rire?'#3fa9bd':'#2c6a94')+'"/><stop offset="1" stop-color="#152f5c"/></linearGradient></defs><rect width="640" height="300" fill="url(#ciel200)"/>'
  +(rire?'<circle cx="545" cy="50" r="27" fill="#fff3c4"/>':etoiles+'<circle cx="560" cy="46" r="20" fill="#fff3d0"/>')
  +'<rect y="126" width="640" height="174" fill="url(#fond200)"/>'
  +'<path d="M556 214q46-10 58-62 24 24 16 54 14 18 2 50-44 6-76-20Z" fill="'+dos+'"/><path d="M22 216C24 146 96 128 200 128H430C540 132 602 190 596 228 560 286 420 296 250 294 100 294 20 282 22 216Z" fill="'+dos+'"/><path d="M60 170Q180 132 420 140 520 150 560 186 420 160 60 170Z" fill="'+clair+'" opacity=".6"/><path d="M26 240Q120 262 260 252 380 246 470 268 380 298 220 296 60 290 26 240Z" fill="'+ventre+'"/>'
  +[70,110,150,190].map(x=>'<path d="M'+x+' 262q34 14 88 10" fill="none" stroke="#9fc3c6" stroke-width="2.500"/>').join('')+'<path d="M232 244q40 6 58 48-52-2-74-34Z" fill="'+dos+'"/>'
  +corail(262,160,'#f0846e')+corail(352,156,'#f6b45f')+corail(500,176,'#f0846e')+corail(226,150,'#8ad9bd')
  +(dort?'<path d="M112 210q14 11 28 0" fill="none" stroke="#1c2745" stroke-width="5" stroke-linecap="round"/>':'<ellipse cx="126" cy="206" rx="13" ry="15" fill="#1c2745"/><circle cx="122" cy="200" r="5" fill="#fff"/><circle cx="130" cy="212" r="2.500" fill="#8ad4ef"/>'+(rire?'':'<path d="M108 226q18 8 36 0" fill="none" stroke="#2c4f74" stroke-width="3.500" stroke-linecap="round"/>'))
  +'<ellipse cx="158" cy="230" rx="13" ry="8" fill="#ff9d8c" opacity=".55"/><path d="M34 236q34 '+(rire||dort?'24':'10')+' 78 12" fill="none" stroke="#1c2745" stroke-width="4" stroke-linecap="round"/>'
  +[0,1,2,3].map(i=>{let x=322+i*58,y=[214,206,208,220][i],a=i<n;return (a?'<circle cx="'+x+'" cy="'+y+'" r="19" fill="#ffe08a" opacity=".32"/>':'')+'<circle cx="'+x+'" cy="'+y+'" r="8" fill="'+(a?'#fff0b0':'#2f567c')+'" stroke="'+(a?'#fff':'#254768')+'" stroke-width="2.500"/>'}).join('')
  +vague(128,'#7cc9dc',plate?.18:.28)+ile(250,44)+ile(362,62)+ile(486,46)+palme(236,114)+palme(268,114,.8)+palme(334,112,.9)+palme(500,113)+palme(466,113,.75)
  +'<path d="M376 114l5-44h16l5 44Z" fill="#fff1d0"/><path d="M378 98h22l1 8h-24Z" fill="#e2563f"/><rect x="381" y="60" width="16" height="11" fill="'+(n?'#ffe07a':'#6d7c92')+'"/><path d="M377 60l12-10 12 10Z" fill="#e2563f"/>'+(n?'<path d="M381 65L236 40v44ZM397 65L560 36v54Z" fill="#fff0a8" opacity=".25"/>':'')
  +'</svg>'
 }
 // La maison d'Églantine, la nuit du départ : 0 depuis le chemin, 1 depuis la fenêtre.
 function maison(dedans){
  let ciel='<defs><linearGradient id="nuit200" x2="0" y2="1"><stop stop-color="#191f45"/><stop offset="1" stop-color="#4d5590"/></linearGradient></defs>'
  if(dedans)return '<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sacha à six ans, à sa fenêtre">'+ciel+'<rect width="640" height="300" fill="#6d4636"/><rect x="170" y="22" width="300" height="236" rx="8" fill="url(#nuit200)"/><circle cx="420" cy="62" r="18" fill="#fff3d0"/><g fill="#fff6d8"><circle cx="214" cy="58" r="2"/><circle cx="286" cy="44" r="2.500"/><circle cx="352" cy="84" r="1.800"/></g><path d="M170 206q80-38 156-16t144-14v82H170Z" fill="#2f4a4a"/><circle cx="244" cy="176" r="22" fill="#ffcf5a" opacity=".28"/><circle cx="244" cy="176" r="6" fill="#ffe9a0"/><path d="M316 22v236M170 140h300" stroke="#8d5c42" stroke-width="9"/><rect x="170" y="22" width="300" height="236" rx="8" fill="none" stroke="#a8714e" stroke-width="13"/><path d="M130 14h74q-8 120-60 210-20-100-14-210ZM510 14h-74q8 120 60 210 20-100 14-210Z" fill="#c9577f"/><path d="M328 300q2-52 52-54 50 2 52 54Z" fill="#8aa3d8"/><circle cx="380" cy="216" r="38" fill="#2f6f8a"/><path d="M412 226q26 10 20 42-18-8-26-28Z" fill="#58a5bd"/><circle cx="414" cy="232" r="7" fill="#e2563f"/><rect x="150" y="256" width="340" height="16" rx="5" fill="#a8714e"/></svg>'
  return '<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Églantine s’éloigne avec sa lanterne">'+ciel+'<rect width="640" height="300" fill="url(#nuit200)"/>'+etoiles+'<path d="M0 214q150-46 320-14t320-20v120H0Z" fill="#2f4a4a"/><path d="M470 214q-150 14-210 86h-90q80-88 280-100Z" fill="#7d7660"/><rect x="452" y="128" width="120" height="88" rx="4" fill="#d9c094"/><path d="M432 134l80-66 80 66Z" fill="#8a3f3a"/><rect x="482" y="152" width="40" height="36" rx="3" fill="#ffd86b"/><circle cx="502" cy="176" r="10" fill="#2f6f8a"/><path d="M502 152v36M482 170h40" stroke="#7b4a2e" stroke-width="3"/><circle cx="196" cy="222" r="62" fill="#ffcf5a" opacity=".2"/><circle cx="196" cy="222" r="30" fill="#ffcf5a" opacity=".3"/><path d="M212 262q2-54 26-58 26 4 28 58Z" fill="#c9577f"/><circle cx="238" cy="192" r="15" fill="#f1eef6"/><circle cx="247" cy="180" r="7" fill="#f1eef6"/><path d="M216 214l-18-2" stroke="#d8688f" stroke-width="6" stroke-linecap="round"/><path d="M196 208v6" stroke="#5b4430" stroke-width="3"/><rect x="189" y="214" width="14" height="18" rx="3" fill="#fff0b0" stroke="#5b4430" stroke-width="3"/></svg>'
 }
 const image=(svg,sur,titre,corps,bouton,f)=>{show('','<div class="page100">'+svg+'<div><small>'+sur+'</small><h2>'+titre+'</h2>'+corps+'<div class="bas94">'+btn(bouton,f,'green')+'</div></div></div>','boutique90 livre100');if(ocean78.active)ocean78.figer()}
 const couplet=n=>VERS.slice(0,n).map(v=>'<p>'+v+'</p>').join('')
 function trouve(n,f){sons99.air('histoire');image(houle(n),'LA BERCEUSE DE LA MER','Un vers retrouvé',couplet(n),'Continuer',()=>{closeUI();f()});setTimeout(()=>chanter(n),900)}
 function berceuse(){let n=vers();image(houle(n,lu().e===FIN,lu().e===FIN),'LA BERCEUSE DE LA MER',n<4?'Il manque encore des vers':'La berceuse complète',couplet(n)||'<p>Personne ne se souvient des paroles. Pas encore.</p>','Fermer',closeUI);if(n)chanter(n)}
 // --- Souvenirs des îles du ciel
 const souvenirs=[
  ['Île des bourgeons','Mossy, tout jeune','Il court. Il court vraiment ! Chaque pas creuse un vallon. Au bord de la mer, il s’arrête net : quelqu’un chante sous l’eau.',()=>hist100.mossy(0,true)],
  ['Île des braises','Le rire de Houle','Mossy a voulu apprendre à nager. Houle rit si fort que cinq îles sortent de l’eau. Elle ne les a jamais remises en place.',()=>houle(4,false,false,true)],
  ['Île des embruns','La lanterne sur le chemin','Églantine ferme la porte sans bruit. Elle se retourne une fois. Elle ne voit pas la petite ombre à la fenêtre.',()=>maison(false)],
  ['Île du clair de lune','La petite fille à la fenêtre','Sacha a six ans. Elle regarde la lanterne devenir une étoile, puis plus rien. Alors elle s’assoit, et elle chante tout bas la fin de la berceuse.',()=>maison(true)]
 ]
 const nbSouvenirs=()=>Object.keys(lu().s||{}).length
 function bulle(i){
  if(i===3&&!nuit())return jouer([['village','La bulle est presque transparente. Il lui faut la nuit.'],{muet:1,choix:[['Attendre la nuit ici.'],['Revenir plus tard.']]}],()=>{if(hist100.dernier!=='Attendre la nuit ici.')return;S.clock+=1215-S.clock%1440;save();msg('La nuit tombe sur la vallée…');apres(()=>bulle(3))})
  let [lieu,titre,texte,svg]=souvenirs[i];sons99.air('histoire')
  image(svg(),lieu.toUpperCase(),titre,'<p>'+texte+'</p>','Garder ce souvenir',()=>{
   if(!ici(4,1))return closeUI();let l=etat();(l.s??={})[i]=1;closeUI();semer()
   if(nbSouvenirs()>3){moment(2);msg('Les quatre souvenirs sont réunis. Églantine t’attend à la fontaine.')}else{save();msg('Souvenir '+nbSouvenirs()+' sur 4')}
  })
 }
 const champs=group(world);let bulles=[]
 const mBulle=new T.MeshBasicMaterial({color:'#cfeaff',transparent:true,opacity:.6,depthWrite:false}),mCoeur=new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:.85,depthWrite:false})
 function semer(){
  let l=lu(),voulu=ici(4,1)?[0,1,2,3].filter(i=>!l.s?.[i]):[];if(voulu.join()===bulles.map(b=>b.i).join())return
  for(let b of bulles){let i=items.indexOf(b.q);if(i>=0)items.splice(i,1);if(near===b.q)near=null;b.g.removeFromParent()}
  bulles=voulu.map(i=>{let [a,b]=isles18[i],x=a-2,z=b-1.3,g=group(champs,x,high(x,z)+1.25,z),v=mesh(g,new T.SphereGeometry(.62,20,14),mBulle,0,0,0,1,1,1),c=mesh(g,new T.SphereGeometry(.2,14,10),mCoeur,0,0,0,1,1,1);v.castShadow=v.receiveShadow=c.castShadow=c.receiveShadow=false;let q=item(x,z,'Regarder dans la bulle de rêve',()=>bulle(i),null,2);return {i,g,q,y:g.position.y}})
 }
 boucles99.push(()=>{for(let b of bulles){b.g.position.y=b.y+.14*Math.sin(tick*1.3+b.i);b.g.scale.setScalar(1+.05*Math.sin(tick*2+b.i))}})
 // --- Les scènes : [chapitre][moment] = {qui, où, titre, texte, joue} ou une quête {titre, texte, v, t, bouton, action}
 const fontaine=[5.6,2.4],banc=[.6,2.8]
 const mener=q=>{if(room>=0)leave();q?go(q.x,q.z,q):msg('Les créatures reviennent bientôt.')}
 const embarquer=()=>{if(room>=0)leave();if(battle||flight18||rowing48||run17||cast||placing||sitting)return msg('Rejoins le plein air.');ocean78.open()}
 const entree=()=>items.find(q=>q.building&&q.label==='Carrière des lucioles')
 const actes=[
  [
   {cle:'eglantine',ou:banc,titre:TITRES[0],texte:'Églantine regarde le ciel depuis la fontaine. Quelque chose l’inquiète.',joue(){S.sky=2;jouer([
    ['eglantine',neige()?'Tire la langue. Allez, ne fais pas cette tête. Attrape un flocon.':'Tire la langue. Allez, ne fais pas cette tête. Attrape une goutte.'],
    ['moi','… C’est salé ?'],
    ['mina',neige()?'J’ai goûté la neige. Trop de sel. Et je sais de quoi je parle, j’ai déjà raté une soupe.':'J’ai goûté la pluie. Trop de sel. Et je sais de quoi je parle, j’ai déjà raté une soupe.'],
    ['leo','Il y a pire. Le cœur de Mossy bat toujours toutes les neuf secondes. Mais maintenant, un autre cœur lui répond. À l’est.'],
    ['sacha','À l’est, il n’y a que la mer.'],
    ['leo','C’est bien ce qui m’embête.'],
    ['eglantine','Les Bruinette voyagent avec les nuages. Trouves-en un sur la rive du lac, et rapporte-moi une de ses plumes. Vite, avant l’éclaircie.']
   ],()=>moment(1))}},
   {titre:'Un messager des nuages',texte:'Trouve un Bruinette près du lac et approche-le.',bouton:'M’y emmener',action(){S.sky=2;let w=walkers.filter(w=>!w.npc&&w.i===11&&!(w.until>tick))[0];if(room>=0)leave();w?go(w.x,w.z,w):msg('Le Bruinette revient bientôt.')}},
   {cle:'eglantine',ou:banc,titre:'La plume salée',texte:'Rapporte la plume à Églantine, près de la fontaine.',joue(){jouer([
    ['eglantine','Du sel jusque dans le duvet. Cette pluie vient du grand large.'],
    ['eglantine','Et ce battement… Je le connais. Je l’entendais dans le rêve, très loin derrière celui de Mossy.'],
    ['sacha','Tu ne m’en as jamais parlé.'],
    ['eglantine','Il commence à faire froid, non ? Je vais refaire du thé.'],
    ['sacha','Elle change de sujet. Elle change TOUJOURS de sujet quand c’est grave.'],
    {choix:[['Il faut aller voir la mer.','Port Corail. Je pars devant. … Non. Pardon. On part ensemble.',1],['Elle a peut-être peur.','Elle ? … Oui. Peut-être. Alors on y va pour elle.',0]]},
    ['sacha','Retrouve-moi à Port Corail, à l’est du village.']
   ],()=>chapitre(1,120,{Potion:3}))}}
  ],[
   {cle:'sacha',ou:()=>[bases[2][0],bases[2][1]+3],titre:TITRES[1],texte:'Sacha t’attend à Port Corail, à l’est du village.',joue(){jouer([
    ['sacha','Tu vois les îles, là-bas ? Le phare devrait briller. Il s’éteint toutes les nuits.'],
    ['sacha','Les pêcheurs disent que la mer respire trop vite. Personne ne veut plus sortir.'],
    ['moi','Et toi ?'],
    ['sacha','Moi, j’ai le mal de mer. Étincelle aussi. Ne ris pas.'],
    ['sacha','Le gardien du phare s’appelle Corentin. Il paraît qu’il est têtu. Emmène une équipe en forme.',1]
   ],()=>moment(1))}},
   {titre:'Le gardien du phare',texte:'Embarque pour les îles nacrées et parle à Corentin, au pied du phare.',bouton:'Embarquer',action:embarquer},
   {titre:'Rallumer la lampe',texte:'Entre dans le phare des embruns et allume la lanterne.',bouton:'Embarquer',action:embarquer}
  ],[
   {titre:TITRES[2],texte:'Une lueur a répondu au phare. Plonge au récif englouti et ouvre son coffre.',bouton:'Embarquer',action:embarquer}
  ],[
   {cle:'sacha',ou:()=>[quarry47.x+2.2,quarry47.door+2.6],titre:TITRES[3],texte:'Léo et Sacha t’attendent devant la carrière des lucioles.',joue(){jouer([
    ['leo','Deux gardiens qui se chantent des chansons. Bon. D’accord. Je m’assois une minute.'],
    ['sacha','Mossy connaît un vers. Mais il dort, et il dort bien. Il faut un son qu’il entende jusque dans son rêve.'],
    ['leo','Une cloche. Pas une grosse. Une juste. Pour ça, il me faut trois étoiles bleues, et elles ne poussent qu’à côté de son cœur.'],
    ['moi','C’est profond ?'],
    ['leo','Vingt-six mètres. Tiens, des torches et de la dynamite. La dynamite, c’est pour la roche. Pas pour lui.'],
    ['leo','Prends aussi ma bonne pioche. Commence par la vieille galerie, droit devant : elle descend déjà loin. Et tu me la rendras.'],
    ['leo','Et si creuser n’est pas ton truc, apporte-moi quatre cristaux. Je descendrai moi-même. En râlant.',1]
   ],()=>{let d=mine110.etat();d.sac[19]=(d.sac[19]||0)+10;d.sac[25]=(d.sac[25]||0)+4;moment(1,{b9:0,prof:0});msg('+10 torches et 4 dynamites pour la carrière')})}},
   {cle:'sacha',ou:()=>[quarry47.x+2.2,quarry47.door+2.6],titre:'Trois étoiles bleues',get texte(){let l=lu();return 'Descends à 26 mètres dans la carrière et trouve 3 étoiles bleues : la flèche t’y mène. Ou donne 4 cristaux à Léo. Profondeur : '+(l.prof||0)+' m'},get v(){return Math.min(3,lu().b9||0)},t:3,bouton:'M’y emmener',action(){mener(entree())},joue(){
    let n=S.bag.Cristal||0
    jouer([['leo','Alors, cette descente ?'],{a:'leo',choix:[['Je m’en occupe.','Garde une torche pour le retour. On oublie toujours le retour.',0],['Voilà quatre cristaux.',n>3?'Parfait. Ne bougez pas. Si je crie, c’est normal.':'Il m’en faut quatre. Les coffres et les gardiens en donnent.',n>3?1:0]]}],()=>{
     if(hist100.dernier!=='Voilà quatre cristaux.'||(S.bag.Cristal||0)<4)return
     S.bag.Cristal-=4;moment(2);msg('Léo descend dans la carrière…')
    })}},
   {cle:'sacha',ou:()=>[quarry47.x+2.2,quarry47.door+2.6],titre:'La cloche de Léo',texte:'Léo a de quoi fabriquer sa cloche. Retrouve-le devant la carrière.',joue(){jouer([
    ['leo','J’ai posé la main sur la paroi. Elle a bougé. Doucement. Comme un chat.'],
    ['leo','Trente ans que je tape sur des cailloux. Personne ne m’avait dit que c’était quelqu’un.'],
    ['sacha','Tu pleures ?'],['leo','C’est la poussière. Bon. Je sonne.'],
    ['mossy','… Hmm… Cette note… Elle la chantait toujours trop haut…'],
    ['sacha','Il rêve d’elle !',1],
    ['mossy','… Sous la pierre… un cœur s’est calmé…']
   ],()=>trouve(3,()=>chapitre(4,200,{Cristal:4})))}}
  ],[
   {cle:'eglantine',ou:banc,titre:TITRES[4],texte:'Il manque un seul vers. Églantine t’attend à la fontaine.',joue(){jouer([
    ['eglantine','Le dernier vers… Je l’ai chanté dix ans, et il s’est envolé le jour où je suis rentrée.'],
    ['sacha','Envolé où ?'],
    ['eglantine','Dans les îles du ciel, je suppose. Ce sont des bulles de rêve. Les souvenirs y restent coincés, comme des mouches dans la confiture.'],
    ['sacha','Merci pour l’image, mamie.'],
    ['eglantine','J’ai marqué les quatre îles sur la carte de la montgolfière. Et pour celle du clair de lune, attends la nuit.',1]
   ],()=>{for(let i=0;i<4;i++)S.cool['isle18'+i]=1;moment(1,{s:{}});semer()})}},
   {titre:'Quatre souvenirs',get texte(){let l=lu(),r=souvenirs.filter((_,i)=>!l.s?.[i]).map(s=>s[0]);return r.length===4?'Un souvenir flotte sur chaque île du ciel. Vas-y en montgolfière ou en planeur.':'Il reste : '+r.join(', ')},get v(){return nbSouvenirs()},t:4,get bouton(){return bulles.some(b=>b.i===isle18(pos.x,pos.z))?'M’y emmener':'Prendre la montgolfière'},action(){
    if(room>=0)leave();let b=bulles.find(b=>b.i===isle18(pos.x,pos.z));if(b)return go(b.q.x,b.q.z,b.q)
    // L'île du clair de lune attend la nuit : elle passe en dernier.
    let d=b=>dist(b.q.x,b.q.z,pos.x,pos.z)+(b.i===3&&!nuit()?999:0);b=[...bulles].sort((a,b)=>d(a)-d(b))[0];b?ballon18(5+b.i,()=>go(b.q.x,b.q.z,b.q)):travel18()}},
   {cle:'sacha',ou:fontaine,titre:'Pas sans moi',texte:'Églantine a pris sa lanterne. Sacha ne la laisse pas passer. Emmène une équipe en forme.',joue(){
    if(lu().g)return vers4()
    jouer([
     ['eglantine','J’ai compris, en regardant ces souvenirs. Houle dormait parce que je chantais. C’est moi qui l’ai réveillée, en rentrant.'],
     ['eglantine','Alors j’y retourne. C’est simple.'],
     ['sacha','Simple ?!'],
     ['sacha','Dix ans, mamie. Tu ne vas pas recommencer à être courageuse sans moi.'],
     ['eglantine','Laisse-moi passer, ma chérie.'],
     ['sacha','Non. Et toi, là ! Ne prends pas sa défense ! Tu veux qu’elle parte ? Alors bats-nous d’abord !'],
     {choix:[['Je suis de ton côté, Sacha.','Je sais. … J’ai quand même besoin de taper sur quelque chose.',0],['D’accord. Viens.','Merci. Étincelle, on y va !',0]]}
    ],()=>duel('etincelle','Sacha ne laissera passer personne !',vers4,'Sacha croise les bras. Soigne ton équipe et reviens la voir.'))}}
  ],[
   {cle:'sacha',ou:()=>[tour106.entree.x+1.8,tour106.entree.z+1.4],titre:TITRES[5],texte:'La mer est loin. Rejoins Sacha au pied de la tour de l’horizon.',joue(){jouer([
    ['sacha','Tout le village est là. Mamie a fait un planning. Avec des couleurs.',1],
    ['mina','J’ai monté la soupe au deuxième. Ne la renversez pas en vous battant.'],
    ['corentin','Cent quarante-deux… cent quarante-trois… Quelqu’un a parlé ? Bon. Un. Deux.'],
    ['leo','La cloche pèse le poids d’un âne. Je le sais, j’ai demandé à l’âne.'],
    ['sacha','Ouvre-nous la voie jusqu’au cinquième étage. Son gardien n’aime pas la musique.']
   ],()=>moment(1))}},
   {titre:'Ouvrir la voie',get texte(){return 'Franchis 5 étages de la tour en une seule ascension. Meilleur essai : étage '+(lu().f||0)},get v(){return Math.min(5,lu().f||0)},t:5,bouton:'M’y emmener',action(){mener(tour106.entree)}},
   {cle:'sacha',ou:()=>[tour106.entree.x+1.8,tour106.entree.z+1.4],titre:'Sonner la cloche',texte:'La voie est libre. Retrouve Sacha au pied de la tour.',joue(){jouer([
    ['leo','Elle est posée. Personne n’est tombé. Je ne referai JAMAIS ça.'],
    ['corentin','Cent quarante-quatre marches. J’en étais sûr. … Ou cent douze.'],
    ['sacha','Vas-y. À toi de sonner.',1],
    ['village','La note part au-dessus des toits, des pins, des vagues. Une à une, les îles nacrées s’allument.'],
    ['houle','… C’est… pour moi ?…'],
    ['eglantine','Cette nuit, on chante tous. Soignez vos compagnons. Et mettez des chaussettes, il fait frais au bord de l’eau.',1]
   ],()=>{note(392,2.4,.09);note(784,2,.05);chapitre(6,250,{Potion:5,Cristal:4})})}}
  ],[
   {cle:'sacha',ou:fontaine,titre:TITRES[6],get texte(){return nuit()?'La nuit est là. Rejoins Sacha à la fontaine.':'Soigne ton équipe, puis rejoins Sacha à la fontaine à la nuit tombée.'},joue(){
    if(lu().g)return epilogue()
    if(!nuit())return jouer([['sacha','On chante à la nuit tombée. On attend ensemble ?'],{choix:[['Oui, attendons la nuit.','Assieds-toi. Corentin va nous raconter le phare. Tout le phare. Marche par marche.',1],['Je reviens ce soir.','Prends ton temps. On répète encore. Léo chante faux.',0]]}],()=>{if(hist100.dernier==='Oui, attendons la nuit.'){S.clock+=1215-S.clock%1440;save();msg('La nuit tombe sur la vallée…')}})
    jouer([
     ['village','Ils sont tous venus. Au fond de la fontaine, on ne voit plus les étoiles. On voit la mer.'],
     ['houle','… Vous êtes nombreux… Je voudrais bien fermer les yeux…'],
     ['houle','… Mais si je dors, et qu’il a peur ?…'],
     ['eglantine','Alors nous serons là. Nous avons fait un planning.',1],
     ['sacha','Regarde l’eau ! Toutes ses nuits blanches… Elles ont pris une forme !'],
     ['corentin','Je connais cette chose. Elle s’assoit au bout de mon lit depuis des semaines.'],
     ['sacha','On chante. Toi, tiens bon jusqu’à la fin de la berceuse !']
    ],()=>{chanter(2);duel('insomnie','Les nuits blanches de Houle se dressent devant toi !',epilogue,'La vague te repose doucement sur la rive. Soigne ton équipe et réessaie.')})}}
  ]
 ]
 function vers4(){jouer([
  ['sacha','… Voilà. J’ai fini d’être en colère. Enfin, presque.'],
  ['sacha','J’étais à la fenêtre, mamie. Je t’ai vue partir. Et comme tu n’étais plus là, j’ai chanté la fin toute seule.'],
  ['eglantine','Tu… connais la fin ?'],
  ['sacha','« Quelqu’un veille jusqu’au matin. »'],
  ['moi','Quelqu’un. Pas toujours la même personne.'],
  ['eglantine','… Dix ans. Dix ans que je chante ce vers, et je ne l’avais jamais écouté.'],
  ['sacha','On se relaie. Toi, moi, tout le village. Et quand c’est ton tour de dormir, tu DORS.',1]
 ],()=>trouve(4,()=>chapitre(5,200,{Cocon:6})))}
 function epilogue(){jouer([
  ['village','La dernière note reste longtemps au-dessus de l’eau. Puis, toutes les neuf secondes, une autre voix se lève. Très grave. Un peu fausse.'],
  ['mossy','… Quelqu’un veille… jusqu’au matin…'],
  ['houle','… Tu chantes toujours aussi mal…'],
  ['mossy','… Toi, toujours trop haut…'],
  ['houle','… Bonne nuit, Mossy…'],
  ['village','La mer devient plate comme un miroir.'],
  ['corentin','Je vais juste fermer les yeux pour mieux… mieux…',1],
  ['sacha','Il s’est endormi debout !',1],
  ['eglantine','Bien. Qui prend le premier tour ?'],
  ['sacha','Nous. Toi, tu rentres te coucher. C’est écrit sur ton planning.',1],
  ['eglantine','… En rouge, en plus. Bonne nuit, mes petits.',1]
 ],()=>{S.money+=700;S.bag.Cristal=(S.bag.Cristal||0)+12;S.livre2={e:FIN,p:0};save();barUpdate();hist100.placer();generique()})}
 function generique(revoir=false){
  show('','<div class="page100 fin100">'+houle(4,true,true)+'<div><small>FIN DU DEUXIÈME LIVRE</small><h2>La berceuse de la mer</h2><p>Cette nuit-là, personne ne veilla seul. Au matin, la pluie avait de nouveau le goût de la pluie.</p><p>Avec <b id="heros200"></b>, '+title(S.team[0])+', Sacha, Étincelle, Églantine, Corentin et Fanal.</p>'+(revoir?'':'<div class="butin92">'+icones91.piece+'<b>+700</b>'+supply('Cristal')+'<b>× 12</b></div>')+'<p>La tenue de Veilleur des marées t’attend dans ta garde-robe. La nuit, chante la berceuse avec Églantine, près de la fontaine.</p><div class="bas94">'+btn('Retourner dans la vallée',()=>{closeUI();S.sky=0;if(!revoir)troisieme()},'green')+'</div></div></div>','boutique90 livre100')
  $('heros200').textContent=S.name;sons99.air('histoire');setTimeout(()=>chanter(4),1200)
 }
 const troisieme=()=>jouer([['village','Loin au nord, sous la glace, un troisième cœur se met à battre.'],['leo','… Ah non.']],()=>fete92('Merci d’avoir joué','Veilleur des marées','<em>L’aventure continue !</em>',4200))
 // --- L'archipel : appelé par ocean78
 const surMer=l=>({
  gardien(){
   if(ici(1,1)){
    if(lu().g)return lampe()
    if(!oxygene())return ocean78.dire('Ton équipe est épuisée. Passe à la maison turquoise du port.')
    return jouer([
     ['corentin','Halte ! Personne ne touche à la lampe. Personne ! … Il y a quelqu’un, hein ? Je n’ai pas rêvé ?'],
     ['moi','Quand avez-vous dormi pour la dernière fois ?'],
     ['corentin','Je ne suis pas fatigué. Je ferme les yeux pour mieux surveiller.'],
     ['corentin','Toutes les nuits, une vague monte jusqu’en haut et souffle la flamme. Comme une bougie. Alors je garde. Fanal garde aussi.'],
     {a:'corentin',choix:[['Laissez-moi vous relayer.','Me relayer ? On ne m’a jamais proposé ça. … Montre d’abord ce que tu vaux.',0],['Fanal a l’air costaud.','Costaud ? C’est le meilleur gardien de lampe de tout l’archipel ! Essaie donc !',1]]}
    ],()=>duel('fanal','Fanal défend la lampe !',lampe,'Corentin : « Fanal a gagné. Moi, je… je surveille. »'))
   }
   if(ici(1,2))return ocean78.dire('Corentin : « La lampe est là-haut. Deux allumettes, pas trois. »')
   if(ici(2))return ocean78.dire('Corentin : « La lueur vient du récif, au sud-ouest. »')
   ocean78.dire('Corentin : « La mer est moins nerveuse, tu ne trouves pas ? »')
  },
  phare(){
   if(ici(1,1)){ocean78.dire('Corentin garde la lampe. Parle-lui dehors, au pied du phare.');return true}
   if(!ici(1,2))return false
   jouer([
    ['village','La flamme prend. Sous la lampe, quelqu’un a gravé une ligne, il y a très longtemps.'],
    ['moi','« Dors, la lampe est allumée… »'],
    ['corentin','C’est une amie qui l’a écrite. Une jeune femme, avec une lanterne et un chignon impossible. Elle chantait ça à la mer. Je croyais qu’elle parlait au vent.'],
    ['moi','Elle s’appelait Églantine ?'],
    ['corentin','… Elle va bien ? Non, ne lui dis pas que j’ai demandé. … Si. Dis-lui.',1],
    ['village','Au large, dans le noir, une lueur répond au phare. Une fois. Deux fois.']
   ],()=>trouve(1,()=>chapitre(2,150,{Cocon:4})));return true
  },
  recif(){
   if(!ici(2))return false
   jouer([
    ['village','Le coffre s’ouvre. Le sol se soulève, puis redescend, très lentement. Ce n’est pas le sol.'],
    ['houle','… Tu marches doucement… Lui aussi, on lui marche dessus ?…'],
    ['moi','Tout le temps.'],
    ['houle','… Le pauvre…'],
    ['moi','Vous êtes la gardienne de la mer ?'],
    ['houle','… Houle… Je porte les îles. Il porte la vallée. Le soir, on se chantait la berceuse, un vers chacun, jusqu’à s’endormir…'],
    ['houle','… Il y a dix ans, il a cessé de répondre. Quelqu’un d’autre a chanté, une petite voix. C’était bien aussi. Et puis, plus rien…'],
    ['moi','Alors vous veillez.'],
    ['houle','… Il faut bien que quelqu’un écoute… au cas où…'],
    ['houle','… Je me souviens de mon vers. Les autres sont partis. Tu veux bien les chercher ?…']
   ],()=>trouve(2,()=>chapitre(3,180,{Cristal:3})));return true
  }
 })[l]()
 // Corentin, au pied du phare. Il n'apparaît qu'une fois l'histoire arrivée jusqu'à lui, puis rejoint le village.
 const vu=()=>ouvert()&&lu().e>=1&&lu().e<5
 function archipel(terrain,pins,obstacles){
  let m=hist100.corps(terrain,'corentin'),f=pet(terrain,41,false);m.position.set(5.2,.45,-.4);m.rotation.y=.35;f.position.set(6.05,.45,0);f.scale.setScalar(.85);f.rotation.y=.2
  pins.push([5.2,.75,'Parler à Corentin',()=>surMer('gardien'),undefined,vu])
  return ()=>{m.visible=f.visible=vu();return !ici(1)}
 }
 const cotier=j=>!ouvert()?'':ici(1)?(j?'Marin : « Je ne sors plus. La mer respire trop vite. »':'Rose : « Rien à vendre. Les poissons ont mal dormi aussi. »'):lu().e===FIN?(j?'Marin : « Une mer d’huile ! J’ai pêché sans même me mouiller. »':'Rose : « Le soir, tout le port chantonne. Même les mouettes. »'):''
 const lampe=()=>jouer([
  ['corentin','Fanal ! … Il s’est endormi. Il ronfle. Il n’avait pas dormi depuis des semaines, lui non plus.'],
  ['corentin','Bon. Monte. L’allumette, c’est de ce côté. Moi, je m’assois une seconde. Une seule.',1]
 ],()=>{moment(2);delete etat().g;save();ocean78.dire('Entre dans le phare et allume la lanterne.')})
 // --- La carrière et la tour préviennent le livre
 function mine(k,n){
  if(!ici(3,1)||k!=='b9'&&k!=='prof')return ''
  let l=etat();if(k==='prof'){if(n<=(l.prof||0))return '';l.prof=n}else l.b9=(l.b9||0)+n
  save();if(l.prof>=26&&l.b9>=3){moment(2);return 'Tu as tout ce qu’il faut pour la cloche ! Remonte voir Léo.'}
  return k==='b9'&&l.b9<=3?'Étoiles bleues pour Léo : '+l.b9+' sur 3':k==='prof'&&n===26?'Le battement est tout près…':''
 }
 function etage(f){
  if(!ici(5,1))return false;let l=etat();l.f=Math.max(l.f||0,f);if(f<5)return false;moment(2);return true
 }
 // --- Suivi
 const acte=()=>{let l=lu();return ouvert()&&l.e!==FIN?actes[l.e]?.[l.p]:null}
 function scene(){let a=acte();return a?.cle?{cle:a.cle,ou:typeof a.ou==='function'?a.ou():a.ou,joue:()=>acte()===a&&a.joue()}:null}
 const pose=()=>{let l=lu();return ouvert()?l.e+'-'+l.p:'attente'}
 function but(presents){
  let a=acte(),l=lu();if(!a)return null
  return {petit:'LIVRE 2 · '+(l.e+1)+' / '+actes.length,titre:a.titre,texte:a.texte,v:a.v||0,t:a.t||0,bouton:a.bouton||'M’y emmener',action:()=>{if(a.action)return a.action();let q=presents.find(v=>v.cle===a.cle)?.q;if(q)mener(q)}}
 }
 function cible(presents){
  let a=acte();if(!a)return null
  if(ici(0,1)){let w=walkers.find(w=>!w.npc&&w.i===11);return w&&{x:w.x,z:w.z}}
  if(ici(1)&&lu().p||ici(2))return {x:bases[2][0],z:bases[2][1]}
  if(ici(3,1))return entree()
  if(ici(4,1))return bulles.map(b=>b.q).sort((a,b)=>dist(a.x,a.z,pos.x,pos.z)-dist(b.x,b.z,pos.x,pos.z))[0]
  if(ici(5,1))return tour106.entree
  return presents.find(v=>v.cle===a.cle)
 }
 // --- Après l'histoire
 function chantDuSoir(){
  let fait=S.chant200===day()
  if(lu().e!==FIN||!nuit())return false
  jouer([['eglantine',fait?'Encore une fois ? Pour le plaisir, alors.':'C’est l’heure. Tu chantes avec moi ?',1],{a:'eglantine',choix:[['Chanter la berceuse.','Pas trop fort. Ils ont le sommeil léger, là-dessous.',1],['Pas ce soir.','Alors écoute. C’est déjà veiller.',1]]}],()=>{
   if(hist100.dernier!=='Chanter la berceuse.')return
   berceuse();if(fait)return;S.chant200=day();for(let a of S.team)a.aff=Math.min(100,(a.aff||0)+4);save();barUpdate();msg('Toute l’équipe s’est blottie contre toi · ♥ +4')
  });return true
 }
 function phareAuRepos(){jouer([['corentin',['Cent quarante-quatre marches. J’ai recompté. En dormant.','J’ai dormi onze heures. ONZE. Je me suis réveillé avec un crabe sur le nez.','Églantine m’a offert un pyjama. C’est un message, tu crois ?','Fanal rêve de sardines. Il remue les pattes.'][day()%4],1]])}
 // Un Bruinette croisé pendant la quête laisse sa plume, quelle que soit la fin de la rencontre.
 let croise=false
 setInterval(()=>{
  if(!S.name||intro||S.histoire100!==99)return
  semer()
  if(!ici(0,1)){croise=false;return}
  if(S.sky!==2)S.sky=2
  if(battle){if(battle.e.i===11&&!battle.asc&&!battle.friendly)croise=true}
  else if(croise&&$('veil').hidden){croise=false;moment(2);msg('Le Bruinette te laisse une plume. Elle a un goût de sel.')}
 },500)
 // Une fois en mer, la carte d'objectif de la vallée n'est plus là : le bandeau de la mer prend le relais.
 const enMer=()=>ici(1,1)?'Parle à Corentin, au pied du phare du port.':ici(1,2)?'Entre dans le phare et allume la lanterne.':ici(2)?'Va à l’Écueil des sirènes, au sud-ouest, et plonge au récif.':''
 return {ici,lu,enMer,scene,pose,but,cible,archipel,cotier,phare:()=>surMer('phare'),recif:()=>surMer('recif'),mine,etage,duel,houle,berceuse,generique,chantDuSoir,phareAuRepos,epilogue,actes,moment,get fini(){return lu().e===FIN},get commence(){return ouvert()&&!!S.livre2},get vers(){return vers()}}
})()
