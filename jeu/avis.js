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
 // Soutenir : le jeu reste gratuit. Passer DONS à true une fois les dons activés sur itch.io.
 const DONS=false,PAGE='https://mossyvale.itch.io/mossyvale',aller=u=>{window.open(u,'_blank','noopener');msg('Page ouverte dans un nouvel onglet.')}
 function soutenir(){
  handlers=[]
  show('Soutenir le jeu','<p>'+(DONS?'Mossyvale est gratuit, sans pub, et le restera. Un don aide à le faire grandir, mais ne donne aucun avantage dans le jeu.':'Mossyvale est gratuit, sans pub, et le restera. Un petit geste l’aide déjà beaucoup.')+'</p><div class="choix110">'+(DONS?btn('💛 Faire un don',()=>aller(PAGE+'/donate'),'green'):'')+btn('⭐ Suivre le jeu et commenter sur itch.io',()=>aller(PAGE),DONS?'':'green')+btn('🔗 Copier le lien pour un ami',copier)+btn('💬 Donner mon avis',dessiner)+'</div>','soutien110')
 }
 async function copier(){try{await navigator.clipboard.writeText(PAGE);msg('Lien copié !')}catch{prompt('Copie ce lien :',PAGE)}}
 return {ouvrir(){dessiner()},soutenir}
})()
