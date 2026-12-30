// Le rêve de la vallée : l'histoire des quatre sceaux, de Sacha et d'Églantine.
const hist100=(()=>{
 const tons=['#7cc35a','#8ad4ef','#4b8fe0','#ffc93c'],FIN=99
 const sceaux=()=>[0,1,2,3].filter(i=>S.cool['seal'+i]).length,etape=()=>S.histoire100||0
 const nuit=()=>{let m=S.clock%1440;return m<360||m>=1140}
 const cape=(col,ourlet)=>a=>{K(a,col,0,.47,-.17,.98,.96,.66);C(a,ourlet,0,.72,0,.56,.07,.5);O(a,ourlet,0,.69,.26,.13,.13,.07)}
 const queue=(k,m)=>a=>{O(a,'#e2563f',0,1.2,-.5,.18,.18,.13);for(let n=0;n<5;n++)O(a,n%2?m:k,.03*n,1.13-n*.12,-.58-.05*Math.sin(n),.28-.03*n,.25,.25-.025*n)}
 const habits={
  sacha:['#39456f','#fff',{sac:0,peau:'#e2a274',cheveux:'#2f6f8a',meche:'#58a5bd',coiffe:'nu',pantalon:'#2a2f4a',bottes:'#7c3f35',manches:'#f3e4c3',plus(a){cape('#2f3a63','#e2563f')(a);queue('#2f6f8a','#58a5bd')(a)}}],
  eglantine:['#f3ead4','#fff',{sac:0,peau:'#e2a274',cheveux:'#f1eef6',meche:'#ffffff',coiffe:'couronne',chignon:1,binocles:1,manches:'#d8688f',pantalon:'#8a5a6a',plus:cape('#c9577f',gold)}],
  corentin:['#2c4a78','#fff',{sac:0,peau:'#d9935f',cheveux:'#d9d5cf',meche:'#f7f4ee',coiffe:'bonnet',barbe:1,manches:'#2c4a78',pantalon:'#4a4f66',bottes:'#2a3350',plus:cape('#e0a23a','#fff1c8')}]
 }
 const corps=(p,cle)=>cle==='moi'?garde99.batir(p):person(p,...habits[cle])
 // --- Portraits
 const photos=new Map()
 function photo(cle,humeur=0){
  let k=cle+humeur+(cle==='moi'?JSON.stringify(garde99.choix()):'');if(photos.has(k))return photos.get(k)
  let url=''
  try{let g=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});g.setSize(360,360)
   let sc=new T.Scene(),m=corps(sc,cle),l=new T.DirectionalLight('#fff1d6',2.3),c=new T.PerspectiveCamera(26,1,.1,20)
   express35(m.userData.a,.8,humeur);m.rotation.y=.32;l.position.set(2,4,5);sc.add(l,new T.HemisphereLight('#ffffff','#d2b48c',1.9));c.position.set(0,1.28,3.9);c.lookAt(0,1.12,0);g.render(sc,c);url=g.domElement.toDataURL();g.dispose();g.forceContextLoss()
  }catch(e){console.warn(e)}
  photos.set(k,url);return url
 }
 // Mossy endormi : la vallée entière sur son dos. n = sceaux ravivés, eveil = yeux ouverts.
 function mossy(n=4,eveil=false,sombre=false){
  let ciel=sombre?['#1b1433','#46305f']:eveil?['#ffb98a','#ffe9b8']:['#23305e','#6f7fb4'],h1=sombre?'#3c4a4c':'#5f9a4c',h2=sombre?'#2f3b41':'#43793f',h3=sombre?'#4c5a58':'#84b95c'
  let maison=(x,y,t,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-13" y="-16" width="26" height="18" rx="2" fill="#f3ddb0"/><path d="M-18-14 0-31 18-14Z" fill="'+t+'"/><rect x="-4" y="-9" width="8" height="11" rx="2" fill="#7b4a2e"/><circle cx="8" cy="-8" r="2.600" fill="#ffd86b"/></g>'
  let arbre=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><rect x="-2.500" y="-10" width="5" height="12" fill="#6f452c"/><circle cy="-19" r="12" fill="'+h2+'"/><circle cx="-4" cy="-22" r="6" fill="'+h3+'"/></g>'
  let oeil=x=>eveil?'<ellipse cx="'+x+'" cy="205" rx="10" ry="12" fill="#2c2a3a"/><circle cx="'+(x-3)+'" cy="200" r="4" fill="#fff"/><circle cx="'+(x+3)+'" cy="210" r="2" fill="#ffd86b"/>':'<path d="M'+(x-11)+' 205q11 9 22 0" fill="none" stroke="#2c2a3a" stroke-width="4.500" stroke-linecap="round"/>'
  return '<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMax slice" role="img" aria-label="La vallée, sur le dos d’un gardien géant"><defs><linearGradient id="ciel100" x2="0" y2="1"><stop stop-color="'+ciel[0]+'"/><stop offset="1" stop-color="'+ciel[1]+'"/></linearGradient></defs><rect width="640" height="300" fill="url(#ciel100)"/>'
  +(eveil?'<circle cx="530" cy="72" r="34" fill="#fff3c4"/>':'<circle cx="536" cy="58" r="25" fill="#fff3d0"/><circle cx="527" cy="52" r="23" fill="'+ciel[0]+'"/>'+[[60,40],[140,70],[230,32],[320,60],[410,28],[470,88],[600,120],[30,110],[280,20]].map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(1.5+i%3*.7)+'" fill="#fff6d8"/>').join(''))
  +'<path d="M590 262q58-44 24-92-20-26-42-4 28 10 8 44-14 26-40 30Z" fill="'+h2+'"/><path d="M150 276Q150 150 268 128q46-34 112-14 60-24 118 18 88 38 96 144Z" fill="'+h1+'"/><path d="M196 270q18-88 104-112 44-18 86 2 60-12 104 30 48 34 54 80Z" fill="'+h3+'" opacity=".45"/>'
  +arbre(240,150)+arbre(262,140,.8)+maison(306,122,'#d2624a')+maison(348,118,'#3f9a93',.85)+arbre(378,118,.9)+maison(414,120,'#d99a2f')+maison(462,133,'#8a63ad',.9)+arbre(494,150)+arbre(520,168,.85)
  +tons.map((c,i)=>{let x=284+i*76,y=[176,162,166,196][i],a=i<n;return (a?'<circle cx="'+x+'" cy="'+y+'" r="21" fill="'+c+'" opacity=".35"/>':'')+'<path d="M'+x+' '+(y-14)+'l10 14-10 14-10-14Z" fill="'+(a?c:'#7c7f86')+'" stroke="'+(a?'#fff6d8':'#575a61')+'" stroke-width="2.500"/>'}).join('')
  +'<path d="M66 168q-30-46 8-62 26 18 22 54Z" fill="'+h3+'"/><path d="M196 160q14-52 52-44 6 34-26 62Z" fill="'+h3+'"/><ellipse cx="140" cy="212" rx="92" ry="66" fill="'+h1+'"/><ellipse cx="140" cy="240" rx="58" ry="34" fill="#f5e8c6"/><path d="M130 224q10-7 20 0-10 12-20 0Z" fill="#7b4a2e"/><path d="M140 232q-8 12-18 6m18-6q8 12 18 6" fill="none" stroke="#7b4a2e" stroke-width="3" stroke-linecap="round"/><ellipse cx="74" cy="226" rx="12" ry="8" fill="#ff9d8c" opacity=".7"/><ellipse cx="206" cy="226" rx="12" ry="8" fill="#ff9d8c" opacity=".7"/>'
  +oeil(100)+oeil(180)+'<path d="M120 152q18-16 40 0" fill="none" stroke="'+h3+'" stroke-width="9" stroke-linecap="round"/><path d="M0 276q160-18 320 0t320 0v24H0Z" fill="'+h2+'"/></svg>'
 }
 const pages=[
  ['Page 1 · Les veilleuses','Les anciens les appelaient des sceaux. Un mauvais mot ! Un sceau enferme. Ceux-là veillent. Quatre lumières, posées aux quatre bouts de la vallée, comme on laisse une lampe allumée dans la chambre d’un enfant.',1],
  ['Page 2 · Le cœur sous la pierre','Cette nuit j’ai collé l’oreille au sol de la mine. Un battement, puis plus rien, puis un autre. Très lent. Le même que celui de la fontaine. La vallée respire.',2],
  ['Page 3 · Le mauvais rêve','Les lumières faiblissent. Quand elles s’éteindront, il fera un cauchemar, et tout ce qui vit sur son dos tremblera avec lui. Quelqu’un doit descendre le rassurer. Pardonne-moi, ma petite Sacha.',3],
  ['Page 4 · Mossy','Il s’appelle Mossy. Il s’est couché ici il y a mille ans, si fatigué que l’herbe a poussé sur lui. Puis les arbres. Puis nous. Ne le réveillez pas par la force. Restez près de lui, c’est tout.',4]
 ]
 function page(i,suite){
  let [t,x,n]=pages[i]
  show('','<div class="page100">'+mossy(n,false,i===2)+'<div><small>LE CARNET D’ÉGLANTINE</small><h2>'+t+'</h2><p>'+x+'</p><div class="bas94">'+btn(suite?'Continuer':'Fermer',suite||carnet,'green')+'</div></div></div>','boutique90 livre100');sons99.air('histoire')
 }
 function carnet(){
  let n=[0,0,0,1,2,3,4][Math.min(6,etape())]??4;if(etape()===FIN)n=4
  lieu94('Le carnet d’Églantine','L’HISTOIRE DES QUATRE SCEAUX',n?'Les pages que Sacha t’a montrées.':'Tu n’as encore lu aucune page de ce carnet. Continue l’histoire avec Sacha.',pages.slice(0,n).map((p,i)=>['menu3',p[0].split(' · ')[1],p[0].split(' · ')[0],()=>page(i)]).concat(typeof livre2!=='undefined'&&livre2.commence?[['menu3','La berceuse de la mer',livre2.vers+' vers sur 4',livre2.berceuse]]:[]),'<div class="bas94">'+(etape()===FIN?btn('Revoir la fin',()=>generique(true)):'')+(typeof livre2!=='undefined'&&livre2.fini?btn('Revoir la fin du livre 2',()=>livre2.generique(true)):'')+btn('Fermer',closeUI)+'</div>','#4a5a96')
 }
 // --- Scènes dialoguées : [qui, texte, humeur] ou {choix:[[réponse, réplique]]}
 const voix={sacha:['Sacha','Exploratrice','#aeb8e6'],moi:[null,'','#a9dcc8'],leo:['Léo','Lapidaire','#f6d58c'],eglantine:['Églantine','Dernière gardienne','#f4bccd'],mossy:['Mossy','Gardien endormi','#b9dc9a'],village:['','Au village','#f1dcae'],mina:['Mina','Cuisinière','#cdb4ea'],corentin:['Corentin','Gardien du phare','#f3d08e'],houle:['Houle','Gardienne de la mer','#8fc7dc']}
 let scene=null
 // Entre la fin d'un duel et la scène qui suit, plus rien ne se relance.
 let attente=0
 const pause=ms=>{attente=performance.now()+ms}
 function jouer(lignes,fin){
  if(attente>performance.now())return
  if(room>=0||battle)return;stand();target=null;keys={};if(ocean78.active)ocean78.figer()
  scene={l:[...lignes],i:-1,fin};sons99.air('histoire')
  show('','<div class="buste93"></div><div class="dit93"><div class="tete93"><h2></h2><span></span></div><p class="mots93" aria-live="polite"></p><div class="choix93"></div></div>','parle93 scene100')
  suivant()
 }
 function ecrire(texte){
  // Traduit avant d’écrire lettre par lettre, sinon l’anglais commencerait en français.
  texte=langue110.dire(texte);let p=$('panel').querySelector('.mots93'),s=scene;p.translate=false;clearInterval(s.t);s.plein=texte;s.n=0
  p.innerHTML='<span></span><span style="opacity:0"></span>';let [a,b]=p.children;b.textContent=texte
  s.t=setInterval(()=>{if(scene!==s||$('veil').hidden)return clearInterval(s.t);s.n+=2;a.textContent=texte.slice(0,s.n);b.textContent=texte.slice(s.n);if(s.n>=texte.length){clearInterval(s.t);s.t=0}},28)
 }
 function parle(qui,texte,humeur=0){
  let [nom,role,ton]=voix[qui],b=$('panel').querySelector('.buste93'),img=qui==='leo'?buste93(4):qui==='mina'?buste93(2):['mossy','houle','village'].includes(qui)?'':'<img alt="" src="'+photo(qui,humeur)+'">'
  b.style.setProperty('--ton',ton);b.innerHTML=qui==='mossy'||qui==='houle'?'<div class="oeil100">'+(qui==='houle'?livre2.houle(livre2.vers,livre2.fini):mossy(4,true))+'</div>':img
  $('panel').querySelector('h2').textContent=nom??S.name;$('panel').querySelector('.tete93 span').textContent=role;ecrire(texte)
 }
 function boutons(l){let c=$('panel').querySelector('.choix93');c.innerHTML='';c.classList.toggle('attend93',!!scene?.attend);for(let [t,f,k] of l){let b=document.createElement('button');b.textContent=t;b.className=k||'';b.onclick=f;c.append(b)}}
 function suivant(){
  let s=scene;if(!s)return
  if(s.t){clearInterval(s.t);s.t=0;let p=$('panel').querySelector('.mots93');p.textContent=s.plein;return}
  let l=s.l[++s.i]
  if(!l){scene=null;closeUI();return s.fin?.()}
  note(l[0]==='sacha'?420:l[0]==='eglantine'?360:300,.05,.03)
  if(l.choix){s.attend=true;return boutons(l.choix.map(([r,rep,h],i)=>[r,()=>{dernier=r;s.attend=false;if(rep)s.l.splice(s.i+1,0,[l.a||'sacha',rep,h]);suivant()},i?'':'green']))}
  parle(...l);let ch=s.l[s.i+1]?.choix
  boutons([['Suite',suivant,'green'],...(ch?[]:[['Passer la scène',()=>{let k=s.l.findIndex((v,j)=>j>s.i&&v.choix);clearInterval(s.t);s.t=0;if(k<0)s.i=s.l.length;else s.i=k-1;suivant()}]])])
 }
 window.addEventListener('keydown',e=>{if(!scene||$('veil').hidden||!$('veil').classList.contains('scene100'))return;let k=e.key.toLowerCase();if(['e','enter',' '].includes(k)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&!scene.attend)suivant()}},true)
 // --- Combats de l'histoire
 function duel(p){if(!S.team.some(a=>a.hp>0))return msg('Ton équipe est épuisée. Passe au centre de soins, l’histoire t’attend.');prep100=p;fight(p.i,false,true)}
 const apres=f=>{let n=0,t=setInterval(()=>{if(++n<20&&$('fete92')&&!$('fete92').hidden)return;if(!$('veil').hidden||battle||room>=0)return n>400&&clearInterval(t);clearInterval(t);f()},250)}
 const gagne=f=>{S.gagne100=etape();save();pause(20000);apres(()=>{attente=0;f()})}
 const avance=n=>{S.histoire100=n;save();placer()}
 // --- Le récit
 const recit=[
  {quand:()=>!S.guide&&(S.chap92||0)>=1,ou:[5.6,2.4],titre:'L’inconnue de la fontaine',texte:'Une voyageuse observe la fontaine depuis l’aube. Va lui parler.',joue(){jouer([
   ['sacha','Quatre pierres grises au-dessus de l’eau… Exactement comme dans le carnet.'],
   ['sacha','Oh. Je ne t’avais pas entendu approcher. Moi, c’est Sacha. Et lui, c’est Étincelle.'],
   ['moi','Que font ces pierres ici ?'],
   ['sacha','Ce sont les quatre sceaux de la vallée. Ils brillaient, autrefois. Une nuit, il y a dix ans, ils se sont tous éteints.'],
   ['sacha','Pour les rallumer, il faut battre les gardiens des quatre sanctuaires. Et je compte bien le faire avant tout le monde.'],
   {choix:[['On pourrait s’aider ?','M’aider ? C’est gentil. Mais je voyage plus vite sans personne.',0],['Pas si je les trouve avant toi !','Ha ! Enfin quelqu’un d’amusant. Que la course commence !',1]]},
   ['sacha','Commence par l’arène. Si tu bats son gardien, je saurai que tu vaux le détour.',1]
  ],()=>{avance(1);fete92('Une histoire commence','Le rêve de la vallée','<em>Les quatre pierres de la fontaine attendent leur lumière.</em>',4200)})}},
  {quand:()=>S.champ,ou:()=>[coords[6][0]+3,coords[6][1]+6],suite:()=>jouer([
   ['sacha','Étincelle ! Ça va, mon grand ? … Il n’avait encore jamais perdu.'],['sacha','D’accord. Tu n’es pas là par hasard. Le portail de l’ouest mène à la Crypte des spores. Le premier sceau s’y trouve.'],['sacha','Ne traîne pas. Je pars devant.',1]
  ],()=>{S.money+=60;avance(2);msg('Sacha te laisse 60 pièces pour la route.')}),titre:'Le défi de Sacha',texte:'Sacha t’attend devant l’arène. Prépare ton équipe avant d’y aller.',joue(){jouer([
   ['sacha','J’étais dans les gradins. Joli combat.',1],['sacha','Seulement, le gardien de l’arène ne m’a tenu tête que deux minutes. Voyons combien de temps tu tiens.'],['moi','Quand tu veux.',1]
  ],()=>duel({i:19,e:{nom:'Étincelle'},log:'Sacha te défie !',suite:g=>{if(!g)return msg('Sacha : « Pas mal. Reviens quand tu veux, je ne bouge pas. »');gagne(recit[1].suite)}}))}},
  {quand:()=>sceaux()>=1,ou:[5.6,2.4],titre:'Une pierre s’est rallumée',texte:'Une lumière flotte au-dessus de la fontaine. Sacha veut te voir.',joue(){jouer([
   ['sacha','Tu l’as fait. La pierre brille.'],['sacha','Moi aussi, j’ai battu un gardien. Trois fois. Il ne s’est rien passé. Rien !'],
   {choix:[['Ça doit être dur.','Garde ta pitié. … Pardon. Je suis fatiguée.',0],['Tu y mets peut-être trop de force.','Trop de force ? C’est drôle. C’est ce que ma grand-mère disait toujours.',0]]},
   ['sacha','Tiens. C’est une page d’un vieux carnet. Tu y verras peut-être quelque chose qui m’échappe.']
  ],()=>page(0,()=>{closeUI();avance(3);msg('Le carnet d’Églantine se relit à la bibliothèque.')}))}},
  {quand:()=>sceaux()>=2,ou:[5.6,2.4],titre:'La terre a tremblé',texte:'Le sol a bougé sous le village. Léo et Sacha en parlent près de la fontaine.',joue(){note(58,1.6,.11,38);jouer([
   ['leo','Tu l’as senti aussi ? Je taille la pierre depuis trente ans, et je n’ai jamais vu ça : elle est tiède.'],['leo','Et ce n’est pas un tremblement de terre. Ça revient toutes les neuf secondes. Comme…'],
   ['moi','Comme un cœur ?'],['leo','J’allais dire comme une horloge. Mais je préfère ta version. Non, en fait, je ne la préfère pas du tout.'],
   ['sacha','Il y a une page là-dessus. Je croyais que c’était une image…']
  ],()=>page(1,()=>{closeUI();avance(4)}))}},
  {quand:()=>sceaux()>=3,ou:()=>[coords[4][0]+1.5,coords[4][1]+5.5],suite:()=>jouer([
   ['sacha','… Églantine. La gardienne qui a écrit ce carnet. C’est ma grand-mère.'],['sacha','La nuit où les sceaux se sont éteints, elle est sortie avec sa lanterne. J’avais six ans. Elle n’est jamais rentrée.'],
   ['sacha','Je me disais que si je rallumais tout moi-même, elle me verrait. Où qu’elle soit.'],
   {choix:[['On va la retrouver. Ensemble.','Ensemble… D’accord. D’accord !',1],['Elle serait fière de toi.','Tu crois ? … Merci. Vraiment.',1]]},
   ['sacha','Lis ça. C’est la page que je n’ai jamais montrée à personne.']
  ],()=>page(2,()=>{closeUI();avance(5)})),titre:'L’aveu de Sacha',texte:'Sacha tourne en rond devant la bibliothèque. Elle n’a pas l’air bien. Emmène une équipe en forme.',joue(){jouer([
   ['sacha','Arrête-toi. N’allume pas le dernier sceau.'],['moi','Pourquoi ? Il n’en reste qu’un !'],
   ['sacha','Parce que je dois être là la première ! Parce que… Laisse tomber. Si tu veux passer, bats-nous.']
  ],()=>duel({i:19,e:{nom:'Étincelle',evo:true},log:'Sacha se bat pour de bon !',suite:g=>{if(!g)return msg('Sacha détourne les yeux. Soigne ton équipe et reviens la voir.');gagne(recit[4].suite)}}))}},
  {quand:()=>sceaux()>=4,ou:[5.6,2.4],titre:'Les quatre lumières',texte:'Les quatre pierres brillent. Sacha t’attend à la fontaine.',joue(){note(58,2,.12,36);jouer([
   ['sacha','Regarde l’eau. Elle monte et elle descend. Comme une respiration.'],['sacha','Et la dernière page du carnet… Elle était blanche. L’encre vient d’apparaître. Lis avec moi.']
  ],()=>page(3,()=>jouer([
   ['moi','La vallée… est vivante ?'],['sacha','Les collines, ce sont ses épaules. Le bois, sa fourrure. On marche sur son dos depuis toujours !',1],['sacha','Mais il fait encore son cauchemar. C’est pour ça que mamie n’est pas revenue : elle est restée auprès de lui, dans son rêve.'],
   ['sacha','Cette nuit, quand les étoiles se lèveront, on descend la chercher. Soigne tes compagnons. Et… merci d’être là.',1]
  ],()=>avance(6))))}},
  {quand:()=>true,ou:[5.6,2.4],suite:()=>epilogue(),titre:'La nuit du grand rêve',texte:'Soigne ton équipe, puis rejoins Sacha à la fontaine à la nuit tombée.',joue(){
   if(!nuit())return jouer([['sacha','Le rêve ne s’ouvre qu’à la nuit tombée. On attend ensemble ?'],{choix:[['Oui, attendons la nuit.','Alors assieds-toi. Je te raconterai comment Étincelle a mangé ma carte.',1],['Je reviens ce soir.','Prends ton temps. Je ne bouge pas.',0]]}],()=>{if(dernier==='Oui, attendons la nuit.'){S.clock+=1215-S.clock%1440;save();msg('La nuit tombe sur la vallée…')}})
   jouer([
    ['sacha','L’eau est devenue noire. On voit les étoiles au fond, mais pas les nôtres.'],['moi','Prête ?'],['sacha','Pas du tout. Allons-y.',1],
    ['mossy','… Froid… Noir… Où sont passées mes lumières ?…'],['sacha','Il a peur. Regarde, là : son cauchemar a pris une forme !'],['sacha','Ne cherche pas à lui faire du mal. Tiens bon jusqu’à ce qu’il se calme !']
   ],()=>duel({i:12,ombre:true,e:{nom:'Cauchemar'},log:'Le cauchemar de Mossy se dresse devant toi !',suite:g=>{if(!g)return msg('Le rêve te repousse doucement vers la rive. Soigne ton équipe et réessaie.');gagne(epilogue)}}))}}
 ]
 let dernier=''
 function epilogue(){
  jouer([
   ['mossy','… Oh. Il fait doux, maintenant.'],['mossy','Quatre petites lumières. Et tant de petits pas sur mon dos. C’étaient vous ?'],['moi','C’était nous. On s’excuse pour les pioches.',1],
   ['mossy','Cela chatouille. J’aime bien.'],['mossy','Il y a quelqu’un, ici, qui m’a chanté des chansons pendant dix ans. Elle peut rentrer. Je n’ai plus peur.'],
   ['eglantine','Eh bien. Tu as grandi, ma petite Sacha.',1],['sacha','… Mamie ?'],['sacha','Mamie ! Tu… Dix ans ! J’ai cherché partout ! J’ai battu un gardien TROIS FOIS !',1],
   ['eglantine','Je sais. Je t’entendais râler jusque dans le rêve.',1],['eglantine','Et toi… Tu n’as pas forcé les sceaux. Tu as pris soin de ceux qui t’accompagnent, et les lumières t’ont suivi. C’est cela, être gardien.',1],
   ['eglantine','Mon manteau est un peu usé, mais il devrait t’aller. La vallée est entre de bonnes mains.',1]
  ],()=>{S.money+=500;S.bag.Cristal+=10;S.histoire100=FIN;save();S.fin100=day();save();barUpdate();placer();generique()})
 }
 function generique(revoir=false){
  show('','<div class="page100 fin100">'+mossy(4,true)+'<div><small>FIN DU PREMIER LIVRE</small><h2>Le rêve de la vallée</h2><p>Cette nuit-là, Mossy ouvrit un œil, sourit, et se rendormit. Au matin, chaque fleur de la vallée était ouverte.</p><p>Avec <b id="heros100"></b>, '+title(S.team[0])+', Sacha, Étincelle et Églantine.</p>'+(revoir?'':'<div class="butin92">'+icones91.piece+'<b>+500</b>'+supply('Cristal')+'<b>× 10</b></div>')+'<p>La tenue de Gardien de la vallée t’attend dans ta garde-robe. Sacha te propose un duel chaque jour, près de la fontaine.</p><div class="bas94">'+btn('Retourner dans la vallée',()=>{closeUI();S.sky=0;fete92('Merci d’avoir joué','Gardien de la vallée','<em>L’aventure continue !</em>',4200)},'green')+'</div></div></div>','boutique90 livre100')
  $('heros100').textContent=S.name;sons99.air('histoire')
 }
 // --- Personnages présents dans le village
 const troupe=group(world);let presents=[],pose=null
 function endroit(x,z){for(let r=0;r<5;r+=.4)for(let k=0;k<(r?12:1);k++){let u=x+Math.cos(k*.524)*r,v=z+Math.sin(k*.524)*r;if(free(u,v)&&free(u+.35,v)&&free(u-.35,v)&&free(u,v+.35)&&free(u,v-.35)&&!items.some(q=>dist(q.x,q.z,u,v)<1.5&&!q.h100)&&!presents.some(q=>dist(q.x,q.z,u,v)<1.6))return [u,v]}return [x,z]}
 function ajoute(cle,x,z,label,fn,ami){
  [x,z]=endroit(x,z);let m=corps(troupe,cle);m.position.set(x,high(x,z),z)
  let q=item(x,z,label,fn,null,1.9);q.h100=true;let p=null
  if(ami){p=pet(troupe,19,false);if(etape()>=4)grow(p,{i:19,evo:true});p.position.set(x+.95,high(x+.95,z+.2),z+.2)}
  presents.push({cle,m,q,x,z,p})
 }
 function placer(){
  let e=etape(),r=recit[e],l2=e===FIN&&typeof livre2!=='undefined'?livre2:null,k=e===FIN?'fin'+(l2?l2.pose():''):r?.quand()?e:'';if(k===pose)return;pose=k
  for(let v of presents){let i=items.indexOf(v.q);if(i>=0)items.splice(i,1);if(near===v.q)near=null}
  presents=[];for(let o of [...troupe.children]){o.traverse(m=>{if(m.isInstancedMesh)m.dispose()});troupe.remove(o)}
  if(k==='')return
  if(e===FIN){
   let q=l2?.scene(),la=(cle,x,z,label,fn,ami)=>q?.cle===cle?ajoute(cle,...q.ou,label,q.joue,ami):ajoute(cle,x,z,label,fn,ami)
   la('sacha',5.6,2.4,'Parler à Sacha',bavarder,true);la('eglantine',.6,2.8,'Parler à Églantine',conseil)
   if(l2?.fini)ajoute('corentin',3,5.2,'Parler à Corentin',l2.phareAuRepos);return
  }
  let [x,z]=typeof r.ou==='function'?r.ou():r.ou;ajoute('sacha',x,z,'Parler à Sacha',()=>{let r=recit[etape()];if(r)S.gagne100===etape()&&r.suite?r.suite():r.joue()},true)
 }
 function bavarder(){
  let fait=S.duel100===day()
  jouer([['sacha',fait?'Encore ? Laisse Étincelle souffler un peu. Demain, promis !':['Mamie a refait la carte de toute la vallée. Elle a dessiné des moustaches à Mossy.','Étincelle s’ennuie. Un petit duel ?','J’ai dormi dix heures. Je crois que Mossy ronfle.'][day()%3],1],...(fait?[]:[{choix:[['Un duel !','En garde !',1],['Une autre fois.','Quand tu veux.',1]]}])],()=>{
   if(fait||dernier!=='Un duel !')return
   duel({i:19,e:{nom:'Étincelle',evo:true},log:'Duel du jour contre Sacha !',suite:g=>{S.duel100=day();if(g){S.money+=40;S.bag.Cocon+=2;msg('Duel gagné · +40 pièces et 2 cocons')}else msg('Sacha : « Revanche demain ! »');save();barUpdate()}})})
 }
 function conseil(){if(typeof livre2!=='undefined'&&livre2.chantDuSoir())return;jouer([['eglantine',['Les créatures sentent quand on les aime. Une caresse vaut dix potions.','Quand il pleut, écoute bien : c’est Mossy qui rêve de la mer.','Dix ans sans tarte aux baies. Dix ans ! Mina m’en doit au moins vingt.','Les îles du ciel ? Des bulles de ses rêves, qui ont oublié d’éclater.'][day()%4],1]])}
 setInterval(()=>{if(S.name&&!intro&&!battle)placer()},900)
 // --- Les quatre pierres au-dessus de la fontaine
 const ronde=group(world,3.04,0,.2),eteint=new T.MeshStandardMaterial({color:'#8b8f99',roughness:.85})
 const pierres=tons.map((c,i)=>{let g=group(ronde),on=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.75,roughness:.3}),m=mesh(g,new T.OctahedronGeometry(.2),eteint,0,0,0,.85,1.35,.85),h=mesh(g,new T.SphereGeometry(.36,16,12),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.22,depthWrite:false}),0,0,0,1,1.25,1);h.castShadow=h.receiveShadow=false;return {g,m,h,on}})
 boucles99.push(dt=>{
  if(room>=0||battle)return
  ronde.visible=dist(pos.x,pos.z,3.04,.2)<46
  if(ronde.visible){let y=groundY(3.04,.2)+3.55;pierres.forEach((p,i)=>{let a=tick*.32+i*Math.PI/2,on=!!S.cool['seal'+i];p.g.position.set(1.25*Math.cos(a),y+.13*Math.sin(tick*1.4+i*1.6),1.25*Math.sin(a));p.m.rotation.y=tick*.8;p.g.visible=on||[0,1,2,3].some(k=>S.cool['seal'+k]);p.m.material=on?p.on:eteint;p.h.visible=on;p.h.scale.setScalar(1+.1*Math.sin(tick*2.2+i))})}
  for(let v of presents){let d=dist(pos.x,pos.z,v.x,v.z);if(d>30)continue;stride(v.m,dt,0);express35(v.m.userData.a,tick,d<3?1:0);if(d<6)turnTo(v.m,pos.x-v.x,pos.z-v.z,dt);if(v.p){express35(v.p,tick+2,0);if(d<6)turnTo(v.p,pos.x-v.x,pos.z-v.z,dt)}}
 })
 function but(){
  let e=etape(),r=recit[e];if(e===FIN&&!S.guide&&typeof livre2!=='undefined')return livre2.but(presents);if(S.guide||e===FIN||!r||!r.quand()||!presents.length)return null
  return {petit:'L’HISTOIRE · '+(e+1)+' / '+recit.length,titre:r.titre,texte:e===6&&nuit()?'La nuit est là. Rejoins Sacha à la fontaine.':r.texte,v:0,t:0,bouton:'M’y emmener',action:()=>{if(room>=0)leave();let q=presents[0]?.q;if(q)go(q.x,q.z,q)}}
 }
 return {pause,but,cible:()=>but()&&(etape()===FIN?livre2.cible(presents):presents[0]),corps,mossy,duel,get dernier(){return dernier},carnet,page,jouer,suivant,recit,placer,generique,epilogue,get scene(){return scene},get presents(){return presents}}
})()
