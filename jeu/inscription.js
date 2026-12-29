// Créer son compte en pleine partie : la partie commencée sans inscription le rejoint, rien n'est à refaire.
const inscription122=(()=>{
 const css=document.createElement('style')
 css.textContent='#veil.compte122 article{width:min(520px,94vw)}.compte122 form,.compte122 .choix122{display:grid;gap:10px;margin:12px 0 4px;text-align:left}.compte122 .choix122 button{margin:0!important}.compte122 label{display:grid;gap:4px;font:700 14px system-ui;color:#4b5a3c}.compte122 input{box-sizing:border-box;width:100%;margin:0;padding:12px 14px;font:16px system-ui;color:#33452f;background:#fffdf4;border:2px solid #d9bf8d;border-radius:14px;user-select:text}.compte122 input:focus{outline:2px solid #508b6a}.compte122 ul{display:grid;gap:7px;margin:12px 0;padding:0;list-style:none;text-align:left;font:600 15px/1.4 system-ui}.compte122 li{background:#e2ebcc;border-radius:14px;padding:10px 14px}.compte122 #note122{min-height:20px;margin:0;text-align:center;font:600 14px/1.4 system-ui;color:#a0402b}'
 document.head.append(css)
 const raisons={
  '':'Ta partie en cours est conservée : rien n’est à refaire.',
  amis:'Les amis, les lettres et les visites ont besoin d’un compte. Ta partie en cours est conservée.',
  tour:'Le classement de la tour a besoin d’un compte. Ta partie en cours est conservée.'
 }
 let creer=true,occupe=false,attente=null,pret=false,raison='',calme=0
 const ici=()=>!$('veil').hidden&&$('veil').classList.contains('compte122')
 const note=t=>{let n=$('note122');if(n)n.textContent=t}
 const bloquer=v=>{occupe=v;if(ici())for(let b of $('panel').querySelectorAll('button,input'))b.disabled=v}
 const page=(titre,corps)=>show(titre,corps,'compte122')
 function ouvrir(pourquoi=''){
  if(cloud25.online||battle||!S.name)return
  if(intro)resume() // depuis les Paramètres de l'écran de reprise
  raison=pourquoi
  if(pret)return prete()
  if(attente)return courrier()
  formulaire()
 }
 function formulaire(adresse='',texte=''){
  handlers=[]
  page(creer?'Créer mon compte':'Me connecter','<p>'+raisons[raison]+'</p><form id="form122"><label>Adresse e-mail<input id="mail122" type="email" autocomplete="username" maxlength="254" required placeholder="toi@exemple.fr"></label><label>Mot de passe<input id="mot122" type="password" autocomplete="'+(creer?'new-password':'current-password')+'" minlength="8" maxlength="72" required placeholder="8 caractères minimum"></label>'+(creer?'<label>Confirme ton mot de passe<input id="encore122" type="password" autocomplete="new-password" maxlength="72" required></label>':'')+'<p id="note122" role="status"></p><button class="green">'+(creer?'Créer mon compte':'Me connecter')+'</button></form>'+btn(creer?'J’ai déjà un compte':'Je n’ai pas encore de compte',()=>{let a=$('mail122').value;creer=!creer;formulaire(a)})+btn('Plus tard',closeUI))
  $('mail122').value=adresse;note(texte)
  const f=$('form122')
  // Les lettres tapées ici ne doivent pas déclencher les raccourcis du jeu.
  for(let t of ['keydown','keyup'])f.addEventListener(t,e=>{if(e.key!=='Escape')e.stopPropagation()})
  f.onsubmit=async e=>{
   e.preventDefault();if(occupe)return
   let email=$('mail122').value.trim(),mot=$('mot122').value
   if(creer&&mot!==$('encore122').value)return note('Les mots de passe sont différents.')
   bloquer(true);note('Connexion à la vallée…')
   let r=await cloud25.identifier122(email,mot,creer)
   bloquer(false)
   if(r.etat==='mail'){attente={email,mot,debut:Date.now(),dernier:Date.now()};if(ici())courrier();return}
   if(r.etat==='pret'){pret=true;if(ici())ranger();return}
   if(r.code==='user_already_exists'){creer=false;if(ici())formulaire(email,r.texte);return}
   note(r.texte)
  }
  $(adresse?'mot122':'mail122').focus()
 }
 function courrier(texte=''){
  handlers=[]
  page('Vérifie tes e-mails','<p>Un lien vient de partir à <b id="adresse122" translate="no"></b>. Ouvre-le, puis reviens ici. Pense aux indésirables.</p><p>Garde cet onglet ouvert : ta partie rejoindra ton compte.</p><p id="note122" role="status"></p><div class="choix122">'+btn('J’ai ouvert le lien',()=>verifier(true),'green')+btn('Continuer à jouer',closeUI)+btn('Changer d’adresse',()=>{attente=null;creer=true;formulaire()})+'</div>')
  $('adresse122').textContent=attente.email;note(texte)
 }
 // L'adresse a-t-elle été confirmée ? Vérifié au retour dans l'onglet, puis de temps en temps.
 async function verifier(demande=false){
  if(!attente||occupe||pret)return
  const a=attente;a.dernier=Date.now();occupe=true;if(demande)note('Vérification…')
  let r=await cloud25.identifier122(a.email,a.mot,false,false)
  occupe=false
  if(attente!==a){if(r.etat==='pret')cloud25.oublier122();return}
  if(r.etat==='pret'){pret=true;attente=null;if(ici())ranger();return}
  if(demande)note(r.etat==='mail'?'Adresse pas encore confirmée. Ouvre le lien reçu par e-mail.':r.texte)
 }
 function prete(texte=''){
  handlers=[]
  page('Ton compte est prêt','<p>Il ne reste qu’à y ranger ta partie. Le jeu se recharge, puis tu reprends où tu en étais.</p><p id="note122" role="status"></p><div class="choix122">'+btn('Ranger ma partie dans mon compte',ranger,'green')+btn('Plus tard',closeUI)+'</div>');note(texte)
 }
 async function ranger(){
  if(occupe)return
  if(!$('note122'))prete()
  bloquer(true);note('Enregistrement en ligne…')
  let r=await cloud25.rattacher122()
  if(r.etat==='fait')return
  bloquer(false);if(!ici())return
  if(r.etat==='deja')return deja()
  prete(r.texte)
 }
 function deja(){
  prete.vu=true
  handlers=[]
  page('Ce compte a déjà une partie','<p>Elle reste intacte, et les deux parties ne peuvent pas être réunies.</p><p>Si tu ouvres celle du compte, la partie en cours reste gardée sur cet ordinateur. Tu la retrouveras en te déconnectant.</p><p id="note122" role="status"></p><div class="choix122">'+btn('Rester dans cette partie',()=>{pret=false;creer=true;cloud25.oublier122();closeUI()},'green')+btn('Ouvrir la partie du compte',()=>{if(!cloud25.ouvrirCompte122())note('Ton navigateur bloque la sauvegarde : cette partie serait perdue.')})+'</div>')
 }
 function proposer(){
  let fois=S.compte122
  handlers=[]
  page('Garde ta partie','<p>'+(fois?'Tu as déjà fait un beau chemin. Mets-le à l’abri !':'Ton aventure commence bien ! Pour l’instant, elle n’existe que dans ce navigateur.')+'</p><ul><li>Ta partie enregistrée en ligne, sur tous tes appareils</li><li>Des amis à inviter, des lettres et des colis</li><li>Ta place au classement de la tour</li></ul><p>C’est gratuit, et rien n’est à refaire.</p><div class="choix122">'+btn('Créer mon compte',()=>{creer=true;ouvrir()},'green')+btn('J’ai déjà un compte',()=>{creer=false;ouvrir()})+btn('Plus tard',()=>{closeUI();msg('D’accord ! Tu peux créer ton compte quand tu veux dans les Paramètres.')})+'</div>')
  S.compte122=palier();save()
 }
 // Une proposition après le premier chapitre, puis deux rappels seulement, au fil des chapitres.
 const palier=()=>{let c=S.guide?0:S.chap92||0;return c>=8?3:c>=4?2:c>=1&&S.caught>=1?1:0}
 const libre=()=>S.name&&!globalThis.foyer140?.occupe&&!intro&&!S.guide&&room<0&&epreuves134.active()<0&&!battle&&!locked&&!cast&&!placing&&!flight18&&!rowing48&&!run17&&!jy&&!vy&&!hall21&&!target&&!Object.values(keys).some(Boolean)&&!tools59.busy&&!ocean78.active&&!document.hidden&&$('veil').hidden&&!document.querySelector('dialog[open]')&&!document.body.classList.contains('taking39')&&['fete92','nouveau110','film110','mine110','wheel32','plot43'].every(i=>$(i)?.hidden??true)
 setInterval(()=>{
  if(cloud25.online)return
  if(attente&&!document.hidden&&Date.now()-attente.debut<12e5&&Date.now()-attente.dernier>4e4)verifier()
  if(!libre()){calme=0;return}
  // Quelques secondes de calme : jamais au milieu d'une action.
  if(++calme<8)return
  if(pret&&!prete.vu){prete.vu=true;return prete()}
  if(!attente&&!pret&&palier()>(S.compte122||0))proposer()
 },500)
 document.addEventListener('visibilitychange',()=>{if(attente&&!document.hidden&&Date.now()-attente.dernier>5e3)verifier()})
 return {ouvrir,proposer,palier}
})()
