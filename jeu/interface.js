// Interface sur PC : un seul bouton Menu en haut, les déplacements regroupés et une barre qui reste visible d’un menu à l’autre.
const interface120=(()=>{
 const pc=()=>!touch24&&innerWidth>=920,hud=$('hud'),nav=$('nav'),veil=$('veil')
 const picto=d=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'
 const sixieme=nav.children[5]
 // Fenêtre étroite ou écran tactile : l’ancienne disposition, où la sixième case est le vélo.
 function maj(){
  let p=pc(),nom=p?'Voyager':'Vélo';document.body.classList.toggle('pc120',p)
  if(sixieme.dataset.nom120!==nom){sixieme.dataset.nom120=nom;sixieme.querySelector('span').textContent=nom;sixieme.setAttribute('aria-label',nom)}
 }
 maj();addEventListener('resize',maj);addEventListener('pointerdown',maj)
 plie93=true

 // Coin haut droit : la date, les pièces et le menu. Vue, photo, réglages, son, aide et F8 sont rangés dedans.
 const bouton=document.createElement('button')
 bouton.id='menu120';bouton.type='button';bouton.setAttribute('aria-label','Menu');bouton.title='Menu · Échap'
 bouton.innerHTML=picto('<path d="M4 6.500H20M4 12H20M4 17.500H20"/>')+'<span>Menu</span><kbd>Échap</kbd>'
 document.querySelector('#hud header').append(bouton)
 bouton.onclick=()=>{if(veil.hidden&&!battle)ouvrir();bouton.blur()}

 // Coin bas gauche : faim, outil et objets rapides dans un même bloc.
 const bloc=document.createElement('section');bloc.id='bloc120'
 const ligne=document.createElement('div');bloc.append($('fuel'),ligne);ligne.append($('kit59'),$('poche73'));hud.append(bloc)
 $('fuel').title='Manger · ouvre le sac'

 // Voyager : tous les moyens de se déplacer, avec leur touche.
 const voyage=document.createElement('section');voyage.id='voyage120';voyage.hidden=true;voyage.setAttribute('aria-label','Voyager');hud.append(voyage)
 const touche=k=>dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}))
 sixieme.setAttribute('aria-expanded','false')
 function fermerVoyage(){voyage.hidden=true;sixieme.setAttribute('aria-expanded','false')}
 function voyager(){
  if(!voyage.hidden)return fermerVoyage()
  if(!veil.hidden||battle||flight18)return
  let a=S.team[0],choix=[['b','Vélo',icones91.menu[5],'0 0 40 40',bicycle]]
  if(!S.guide){
   if(a.evo||a.l>=8&&a.aff>=60)choix.push(['g','Monter sur '+title(a),'',0,()=>touche('g')])
   choix.push(['f','Planeur','<path fill="#ef8a4c" stroke="#5a321c" stroke-width="2" stroke-linejoin="round" d="M3 20Q20 2 37 20Q20 14 3 20Z"/><path fill="none" stroke="#5a321c" stroke-width="2" stroke-linecap="round" d="M9 18L20 34L31 18M20 15V34"/>','0 0 40 40',launch18],
    ['m','Montgolfière','<path fill="#ef6f5a" stroke="#5a321c" stroke-width="2" d="M20 3C10 3 6 10 6 16C6 22 12 26 16 29H24C28 26 34 22 34 16C34 10 30 3 20 3Z"/><path fill="#ffd87a" d="M20 4C15 8 15 22 18 28H22C25 22 25 8 20 4Z"/><rect fill="#b87a42" stroke="#5a321c" stroke-width="2" x="15" y="32" width="10" height="6" rx="2"/>','0 0 40 40',travel18])
  }
  voyage.replaceChildren(...choix.map(([k,nom,dessin,boite,action])=>{
   let b=document.createElement('button');b.type='button'
   b.innerHTML=(dessin?'<svg viewBox="'+boite+'" aria-hidden="true">'+dessin+'</svg>':portrait(a,34))+'<span>'+nom+'</span><kbd>'+k.toUpperCase()+'</kbd>'
   if(k==='b'&&ride)b.classList.add('actif120')
   b.onclick=()=>{fermerVoyage();action()};return b
  }))
  voyage.hidden=false;sixieme.setAttribute('aria-expanded','true')
 }
 addEventListener('pointerdown',e=>{if(!voyage.hidden&&!voyage.contains(e.target)&&!sixieme.contains(e.target))fermerVoyage()},true)

 // La barre du bas reste affichée dans ses cinq menus : on passe de l’un à l’autre d’un clic ou d’une touche.
 const classes=['atelier60 journal61','atlas30']
 function onglet(){
  if(veil.hidden||battle||intro)return -1
  if(veil.classList.contains('carnet39')){let t=+($('panel').querySelector('.scroll39')?.dataset.tab??-1);return t<3?t:-1}
  return veil.classList.contains('journal61')?3:veil.classList.contains('atlas30')?4:-1
 }
 function suivre(){
  let n=onglet(),c=document.body.classList;c.toggle('onglet120',n>=0);c.toggle('ouvert120',!veil.hidden&&!battle&&!intro)
  for(let i=0;i<5;i++)i===n?nav.children[i].setAttribute('aria-current','page'):nav.children[i].removeAttribute('aria-current')
  if(!veil.hidden)fermerVoyage()
 }
 new MutationObserver(suivre).observe(veil,{attributes:true,attributeFilter:['class','hidden']})
 new MutationObserver(suivre).observe($('panel'),{childList:true})
 const menuAvant=menu
 menu=function(i){
  if(!pc()||rowing48)return menuAvant(i)
  let n=onglet();if(i===5){if(n>=0)closeUI();return voyager()}
  if(n===i)return closeUI()
  if(n>=0)closeUI()
  menuAvant(i)
 }

 // Le menu du jeu
 function ouvrir(){
  fermerVoyage();handlers=[];keys={};target=null
  let actif=audioCtx&&!mute,tuile=(d,nom,k,f)=>btn(picto(d)+'<b>'+nom+'</b>'+(k?'<kbd>'+k+'</kbd>':''),f)
  let dehors=f=>()=>{closeUI();if(room>=0)return msg('Sors d’abord : cela se passe dehors.');f()}
  show('Menu','<div class="tuiles120">'+
   tuile('<path d="M3 7H7L9 4H15L17 7H21V19H3Z"/><circle cx="12" cy="13" r="3.700"/>','Mode photo','P',dehors(()=>$('camera39').click()))+
   tuile('<path d="M2 12Q12 1 22 12Q12 23 2 12Z"/><circle cx="12" cy="12" r="3.200"/>','Changer de vue','V',()=>{closeUI();toggleView()})+
   tuile('<circle cx="12" cy="12" r="9.500"/><path d="M8 14Q12 19 16 14M9 9V10M15 9V10"/>','Émotions et groupe','R',dehors(()=>$('mood32').click()))+
   tuile('<circle cx="12" cy="8" r="4.500"/><path d="M3.500 21Q4 14 12 14T20.500 21"/>','Mon profil','',profile39)+
   (cloud25.online||S.guide?'':tuile('<path d="M12 2L20 5V11Q20 18 12 22Q4 18 4 11V5Z"/><path d="M12 8V15M8.500 11.500H15.500"/>','Créer mon compte','',()=>inscription122.ouvrir()))+
   (S.guide?'':tuile('<path d="M8 3L2 7L4 11L7 10V21H17V10L20 11L22 7L16 3Q12 7 8 3Z"/>','Garde-robe','H',()=>{closeUI();touche('h')})+
    tuile('<path d="M12 2.500C7 2.500 4.500 10 4.500 14.500A7.500 7 0 0 0 19.500 14.500C19.500 10 17 2.500 12 2.500Z"/><path d="M5 13L9 11L12 14L15 11L19 13"/>','Mes œufs','N',()=>{closeUI();touche('n')}))+
   '</div><div class="reglages120">'+
   tuile('<path d="M3 6H8M13 6H21M3 17H13M18 17H21"/><circle cx="10" cy="6" r="2.600"/><circle cx="16" cy="17" r="2.600"/>','Paramètres','',settings)+
   tuile('<path d="M3 9H7L12 5V19L7 15H3Z"/>'+(actif?'<path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>':'<path d="M16 9L22 15M22 9L16 15"/>'),actif?'Couper le son':'Activer le son','',()=>{audioToggle();ouvrir()})+
   tuile('<circle cx="12" cy="12" r="10"/><path d="M9 9C9 4 18 6 14 11L12 13V14M12 17v.2"/>','Aide','',help)+
   tuile('<path d="M2 12Q12 1 22 12Q12 23 2 12ZM4 21L20 3"/>',document.body.classList.contains('zen82')?'Afficher l’interface':'Masquer l’interface','F8',()=>{closeUI();$('focus82')?.click()})+
   (tableau110.createur?tuile('<path d="M4 21V13M10 21V8M16 21V11M22 21V4"/>','Joueurs inscrits','',()=>tableau110.ouvrir()):'')+
   '</div><div class="touches120"><span><kbd>E</kbd> Interagir</span><span><kbd>X</kbd> Objectif</span><span><kbd>O</kbd> Outils</span><span><kbd>Maj</kbd> Courir</span><span><kbd>Espace</kbd> Sauter</span></div>'+btn('Reprendre',closeUI,'green'),'pause120')
  $('panel').querySelector('button.green').focus({preventScroll:true})
 }
 const cache=id=>!$(id)||$(id).hidden
 function libre(){
  return pc()&&S.name&&!intro&&!battle&&veil.hidden&&!hud.hidden&&!cast&&!placing&&!flight18&&!rowing48&&!run17&&!target?.friend28&&!document.body.classList.contains('taking39')&&
   !document.querySelector('dialog[open]')&&['wheel32','plot43','mine46','mine110','mer78','film110','deco140'].every(cache)
 }
 addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||!pc()||e.target.matches?.('input,textarea,select,[contenteditable]'))return
  if(e.key==='Escape'){
   if(!voyage.hidden){fermerVoyage();e.preventDefault();e.stopImmediatePropagation();return}
   // Les autres usages d’Échap (annuler, accoster, fermer) passent en premier.
   if(libre())setTimeout(()=>{if(!e.defaultPrevented&&libre())ouvrir()})
   return
  }
  let n=/^(Digit|Numpad)([1-6])$/.exec(e.code)
  if(n&&onglet()>=0){e.preventDefault();e.stopImmediatePropagation();menu(n[2]-1)}
  else if(e.key.toLowerCase()==='i'&&onglet()===0){e.preventDefault();e.stopImmediatePropagation();closeUI()}
 },true)
 return {ouvrir,voyager}
})()
