// « Donner mon avis » : un petit formulaire dans le jeu, lisible seulement par le créateur.
const avis110=(()=>{
 let genre='avis',note=0,texte='',envoi=false
 const genres=[['avis','😊 Un avis'],['idee','💡 Une idée'],['bug','🐞 Un problème']],aides={avis:'Ce que tu as aimé, ce qui t’a ennuyé…',idee:'Ce que tu aimerais voir dans la vallée…',bug:'Que faisais-tu, et que s’est-il passé ?'}
 function garder(){let z=$('panel').querySelector('textarea');if(z)texte=z.value}
 function dessiner(){
  handlers=[]
  show('Donner mon avis','<p>Ton message arrive directement au créateur du jeu.</p><div class="genres110" role="group" aria-label="Type de message">'+genres.map(([k,n])=>btn(n,()=>{garder();genre=k;dessiner()},genre===k?'green':'')).join('')+'</div>'+
   (genre==='avis'?'<div class="notes110" role="group" aria-label="Note">'+[1,2,3,4,5].map(i=>'<button type="button" class="'+(i<=note?'on':'')+'" data-n="'+i+'" aria-label="'+i+' sur 5" aria-pressed="'+(i===note)+'">★</button>').join('')+'</div>':'')+
   '<textarea maxlength="1000" aria-label="Ton message" placeholder="'+aides[genre]+'"></textarea><div class="pied110"><small>Ton avancée et ton niveau de graphismes sont joints. N’écris pas d’informations personnelles.</small>'+btn('Envoyer',envoyer,'green')+'</div>','avis110')
  let z=$('panel').querySelector('textarea');z.value=texte;z.addEventListener('keydown',e=>e.stopPropagation());z.focus()
  for(let b of $('panel').querySelectorAll('.notes110 button'))b.onclick=()=>{garder();note=+b.dataset.n;dessiner()}
 }
 async function envoyer(){
  garder();if(envoi)return
  if(texte.trim().length<3)return msg('Écris quelques mots avant d’envoyer.')
  envoi=true;msg('Envoi…')
  try{
   let r=await cloud25.avis(genre,genre==='avis'?note:0,texte.trim(),{version:(document.body.innerHTML.match(/(\d+\.\d+\.\d+) · /)||[])[1]||'',langue:langue110.lang,jour:day(),chapitre:S.chap92||0,histoire:S.histoire100||0,captures:S.caught||0,niveau:niveau110()||'perso',ips:Math.round(ips()),ecran:innerWidth+'x'+innerHeight,demo:!cloud25.online,lieu:room>=0?'interieur '+room:[Math.round(pos.x),Math.round(pos.z)].join()})
   if(r==='trop')return msg('Tu as déjà envoyé plusieurs messages. Réessaie dans une heure.')
   texte='';note=0;closeUI();fete92('Message envoyé','Merci !','',2600)
  }catch{msg('Envoi impossible. Ton texte est gardé, réessaie dans un instant.')}finally{envoi=false}
 }
 let n=0,t0=performance.now(),val=0;boucles99.push(()=>{n++;let t=performance.now();if(t-t0>2000){val=n*1000/(t-t0);n=0;t0=t}});const ips=()=>val
 // Soutenir : le jeu reste gratuit. DONS à false retire le bouton de don.
 const DONS=true,PAGE='https://mossyvale.itch.io/mossyvale',aller=u=>{window.open(u,'_blank','noopener');msg('Page ouverte dans un nouvel onglet.')}
 function soutenir(){
  handlers=[]
  show('Soutenir le jeu','<p>'+(DONS?'Mossyvale est gratuit, sans pub, et le restera. Un don aide à le faire grandir, mais ne donne aucun avantage dans le jeu.':'Mossyvale est gratuit, sans pub, et le restera. Un petit geste l’aide déjà beaucoup.')+'</p><div class="choix110">'+(DONS?btn('💛 Faire un don',()=>aller(PAGE+'/donate'),'green'):'')+btn('⭐ Suivre le jeu et commenter sur itch.io',()=>aller(PAGE),DONS?'':'green')+btn('🔗 Copier le lien pour un ami',copier)+btn('💬 Donner mon avis',dessiner)+'</div>','soutien110')
 }
 async function copier(){try{await navigator.clipboard.writeText(PAGE);msg('Lien copié !')}catch{prompt('Copie ce lien :',PAGE)}}
 return {ouvrir(){dessiner()},soutenir,ips}
})()

// Tableau de bord du créateur : la base ne répond qu’à son compte, le bouton n’apparaît pour personne d’autre.
const tableau110=(()=>{
 let d=null
 const net=t=>String(t??'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';'),quand=t=>t?new Date(t).toLocaleString(langue110.lang==='en'?'en-GB':'fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):'—'
 const vus={lire(){try{return +localStorage.getItem('mossyvale_inscrits')||0}catch{return 0}},ecrire(n){try{localStorage.setItem('mossyvale_inscrits',n)}catch{}}}
 async function charger(essai){d=await cloud25.tableau110(essai);return d}
 const ETAPES=['Ont ouvert le jeu','Ont commencé une partie','Ont fait leurs premiers pas','Ont aidé Lise','Ont capturé une créature','Ont gagné un combat','Ont fini la première journée','Ont rencontré Sacha','Ont rallumé un sceau','Ont fini l’histoire']
 function parcours(p){
  if(!p)return ''
  // Les deux étapes du chargement se placent juste après l'ouverture.
  let e=[...p.etapes||[]],noms=[...ETAPES]
  if(p.lances!=null){e.splice(1,0,p.lances,p.prets);noms.splice(1,0,'Ont lancé le chargement','Ont fini le chargement')}
  let base=e[0]||0,part=n=>base?Math.round(n/base*100):0,ligne=(t,v)=>'<span>'+t+' <b translate="no">'+v+'</b></span>'
  return '<h2>Parcours des nouveaux joueurs · 30 jours</h2>'+(base?'<div class="parcours110">'+noms.map((t,i)=>'<div><span>'+t+'</span><i><u style="width:'+part(e[i])+'%"></u></i><b translate="no">'+(+e[i]||0)+' · '+part(e[i])+' %</b></div>').join('')+'</div><div class="bilan110">'+ligne('Temps de jeu médian (min)',+p.minutes||0)+ligne('Revenus un autre jour',(+p.revenus||0)+' / '+(+p.anciens_nouveaux||0))+ligne('Venus d’itch.io',+p.itch||0)+ligne('En anglais',+p.anglais||0)+ligne('Chargement médian (s)',p.charge??'—')+ligne('Images par seconde',p.ips??'—')+'</div>':'<p>Encore aucun nouveau joueur mesuré. Avec ou sans compte, ils apparaîtront ici.</p>')
 }
 async function ouvrir(){
  try{await charger(false)}catch{return msg('Tableau indisponible. Réessaie dans un instant.')}
  if(!d)return
  vus.ecrire(d.total);handlers=[]
  let chiffre=(n,t)=>'<div><b translate="no">'+(+n)+'</b><span>'+t+'</span></div>'
  show('Tableau de bord','<div class="chiffres110">'+chiffre(d.total,'Inscrits en tout')+chiffre(d.jour,'Inscrits aujourd’hui')+chiffre(d.semaine,'Inscrits cette semaine')+chiffre(d.actifs,'Ont joué depuis 24 h')+chiffre(d.actifs7,'Ont joué cette semaine')+'</div>'+
   parcours(d.parcours)+'<div class="cote110"><section><h2>Dernières inscriptions</h2><div class="liste110"><table><tr><th>Date</th><th>Prénom</th><th>Adresse</th><th>Jour atteint</th></tr>'+d.inscrits.map(i=>'<tr translate="no"><td>'+quand(i.cree)+'</td><td>'+net(i.nom||'—')+'</td><td>'+net(i.adresse)+'</td><td>'+net(i.nom?i.jour_jeu:'—')+'</td></tr>').join('')+'</table></div></section>'+
   '<section><h2>Derniers avis</h2><div class="liste110">'+(d.avis.length?d.avis.map(a=>'<p translate="no"><small>'+quand(a.cree)+' '+({avis:'😊',idee:'💡',bug:'🐞'}[a.genre]||'')+' '+'★'.repeat(a.note||0)+'</small><br>'+net(a.texte)+'</p>').join(''):'<p>Aucun avis pour l’instant.</p>')+'</div></section></div>'+
   '<h2>Être prévenu à chaque inscription</h2><p>Sur ce PC : ouvre la page des alertes et accepte les notifications. Sur ton téléphone : installe l’application gratuite ntfy et abonne-toi à ce nom, qui doit rester secret :</p><p class="canal110"><code translate="no">'+net(d.canal)+'</code></p><div class="row">'+btn('🔔 Ouvrir la page des alertes',()=>window.open('https://ntfy.sh/'+d.canal,'_blank','noopener'),'green')+btn('M’envoyer un essai',essai)+btn('Actualiser',ouvrir)+'</div>','tableau110')
 }
 async function essai(){try{await charger(true);msg('Essai envoyé. Il arrive en quelques secondes.')}catch{msg('Envoi impossible. Réessaie dans un instant.')}}
 // Dès la connexion, puis de plus en plus rarement si le réseau ne répond pas.
 async function presenter(essais=0){
  try{if(await charger(false)){let n=d.total-vus.lire();if(vus.lire()&&n>0)msg('Nouvelles inscriptions : '+n);vus.ecrire(d.total)}}
  catch{if(essais<5)setTimeout(()=>presenter(essais+1),4000*2**essais)}
 }
 if(cloud25.online)setTimeout(presenter,2000)
 return {get createur(){return !!d},get total(){return d?.total||0},ouvrir}
})()
