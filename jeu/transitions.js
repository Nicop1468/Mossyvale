// Mouvement de l’interface sur PC : une fenêtre s’ouvre depuis le bouton touché et y retourne, les menus glissent, les boutons s’enfoncent.
// Rien ici ne change le jeu : une fenêtre fermée l’est aussitôt, seule son image finit de s’effacer.
const transitions120=(()=>{
 const veil=$('veil'),panel=$('panel'),nav=$('nav'),calme=matchMedia('(prefers-reduced-motion: reduce)')
 const actif=()=>document.body.classList.contains('pc120')&&!calme.matches
 const GLISSE='cubic-bezier(.32,.72,0,1)',RESSORT='cubic-bezier(.34,1.5,.64,1)'
 const APART=/\b(fight|battle36|title|mer78|evolution38)\b/

 // Un seul mouvement à la fois par élément. S’il est interrompu, le suivant repart de l’image affichée.
 // L’opacité a son propre rythme : une fenêtre devient vite pleine, puis finit de grandir.
 const encours={geste:new WeakMap(),voile:new WeakMap()}
 function bouger(el,de,vers,duree,courbe,fin,piste='geste'){
  let m=encours[piste],a=m.get(el)
  if(a){let c=getComputedStyle(el);de={};for(let k of Object.keys(vers))de[k]=c[k];m.delete(el);a.cancel()}
  a=el.animate([de,vers],{duration:duree,easing:courbe,fill:'both'});m.set(el,a)
  a.onfinish=()=>{if(m.get(el)!==a)return;m.delete(el);fin?.();a.cancel()}
  return a
 }
 const paraitre=(el,duree,de=0)=>bouger(el,{opacity:de},{opacity:1},duree,'ease-out',null,'voile')
 const arreter=el=>{for(let m of Object.values(encours)){m.get(el)?.cancel();m.delete(el)}}
 // Garde l’image d’un élément déjà masqué, le temps de sa sortie.
 const sorties=new Map()
 function garder(el,affichage){el.style.setProperty('display',affichage,'important');el.inert=true;sorties.set(el,1)}
 function rendre(el){if(!sorties.delete(el))return;el.style.removeProperty('display');el.inert=false;if(el===veil)document.body.classList.remove('reste120')}

 // D’où part la fenêtre : le dernier bouton touché, ou celui de la touche utilisée.
 let source=null,origine=null
 const viser=el=>{if(!el)return;let r=el.getBoundingClientRect();if(r.width)source={x:r.x+r.width/2,y:r.y+r.height/2,t:performance.now()}}
 addEventListener('pointerdown',e=>{
  let b=e.target.closest?.('button,#place,#time,#fuel,#prompt,#radar18');if(b&&!panel.contains(b))viser(b)
 },true)
 addEventListener('keydown',e=>{
  if(!actif()||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,textarea,select'))return
  let n=/^(?:Digit|Numpad)(\d)$/.exec(e.code)?.[1],k=e.key.toLowerCase(),b=null
  if(n>=1&&n<=6)b=nav.children[n-1]
  else if(n)b=$('poche73').querySelectorAll('.slot73')[(+n+3)%10]
  else b={i:nav.children[0],c:$('place'),o:$('kit59'),n:$('pastille103'),escape:$('menu120'),e:$('prompt')}[k]
  if(!b||b.hidden)return
  if(veil.hidden||nav.contains(b))viser(b)
  if(n||k==='o')b.animate([{scale:1},{scale:.9,offset:.3},{scale:1}],{duration:300,easing:'ease-out'})
 },true)
 function depart(part=.55,taille=.5){
  if(!origine)return {scale:.92,translate:'0px 26px'}
  let r=panel.getBoundingClientRect(),x=origine.x-r.x-r.width/2,y=origine.y-r.y-r.height/2
  return {scale:taille,translate:(x*part).toFixed(1)+'px '+(y*part).toFixed(1)+'px'}
 }
 const pose={scale:1,translate:'0px 0px'}

 function ouvrir(){
  let enSortie=sorties.has(veil);rendre(veil)
  origine=source&&performance.now()-source.t<900?source:null
  if(veil.matches('.parle93'))origine=null
  if(!enSortie)arreter(panel)
  fond(true);bouger(panel,depart(),pose,430,GLISSE);paraitre(panel,130)
 }
 // Le décor s’assombrit et se floute sans toucher à la fenêtre posée dessus.
 function fond(v,fin){
  let c=getComputedStyle(veil),uni=c.backgroundImage==='none',vide={backgroundColor:'rgba(16,46,42,0)',backdropFilter:'blur(0px)'}
  let plein={backgroundColor:c.backgroundColor,backdropFilter:c.backdropFilter==='none'?'blur(0px)':c.backdropFilter}
  if(encours.geste.has(veil)){encours.geste.get(veil).effect.getKeyframes().forEach(k=>{if(k.backgroundColor&&k.backgroundColor!==vide.backgroundColor)plein={backgroundColor:k.backgroundColor,backdropFilter:k.backdropFilter}})}
  if(!uni){vide={opacity:0};plein={opacity:1}}
  bouger(veil,v?vide:plein,v?plein:vide,v?300:280,'ease-out',fin)
 }
 function fermer(barre){
  document.body.classList.toggle('reste120',barre)
  garder(veil,'grid');let vers=depart(.8,.32)
  bouger(panel,pose,vers,300,GLISSE);bouger(panel,{opacity:1},{opacity:0},210,'ease-in',null,'voile')
  fond(false,()=>{arreter(panel);if(veil.hidden)rendre(veil)})
 }
 const glisser=(el,dx,duree=300)=>el&&(bouger(el,{translate:dx+'px 0px'},{translate:'0px 0px'},duree,GLISSE),paraitre(el,130,el===panel?.5:0))

 // Ce qui distingue deux contenus d’une même fenêtre : l’onglet choisi et la fiche affichée.
 const onglet=()=>veil.classList.contains('carnet39')?+(panel.querySelector('.scroll39')?.dataset.tab??-1):veil.classList.contains('journal61')?3:veil.classList.contains('atlas30')?4:-1
 function lire(){
  let sous=[...panel.querySelectorAll('.tabs60>button')]
  return {classe:veil.className,n:onglet(),sous:sous.findIndex(b=>b.classList.contains('sel60')),fiche:panel.querySelector('.detail39 h2')?.textContent}
 }
 let visible=!veil.hidden,avant=lire()
 function suivre(){
  let v=!veil.hidden,neuf=lire(),anciens=avant;avant=neuf
  if(v&&!actif())rendre(veil)
  if(!actif()){visible=v;return}
  if(v!==visible){
   visible=v
   if(v)APART.test(neuf.classe)?rendre(veil):ouvrir()
   else if(!/\b(fight|battle36|mer78|evolution38)\b/.test(neuf.classe)&&!battle)fermer(anciens.n>=0)
  }else if(v&&!APART.test(neuf.classe)&&!APART.test(anciens.classe)){
   if(neuf.n!==anciens.n&&neuf.n>=0&&anciens.n>=0)glisser(panel,neuf.n>anciens.n?46:-46)
   else if(neuf.classe!==anciens.classe)glisser(panel,neuf.classe==='pause120'?-46:46)
   else if(neuf.sous!==anciens.sous&&neuf.sous>=0){
    let d=neuf.sous>anciens.sous?30:-30,e=panel.querySelector('.tabs60');while(e=e?.nextElementSibling)glisser(e,d,260)
   }else if(neuf.fiche!==anciens.fiche)glisser(panel.querySelector('.detail39'),14,240)
  }
  curseur()
 }
 new MutationObserver(suivre).observe(veil,{attributes:true,attributeFilter:['class','hidden']})
 new MutationObserver(suivre).observe(panel,{childList:true})

 // Un réglage modifié ne renvoie plus en haut de la page des paramètres.
 const montrer=show
 show=function(t,b,mode='',...r){
  let y=mode==='settings desktop82'&&!veil.hidden&&veil.className===mode?panel.scrollTop:0
  montrer(t,b,mode,...r);if(y)panel.scrollTop=y
 }

 // Le repère de la barre du bas glisse d’un menu à l’autre.
 const repere=document.createElement('i');repere.id='repere120';nav.append(repere)
 let place=null
 function curseur(){
  let b=nav.querySelector('button[aria-current],button[aria-expanded=true]')
  if(!b){repere.style.opacity=0;place=null;return}
  let x=b.offsetLeft;if(place===null)repere.style.transition='opacity .2s'
  Object.assign(repere.style,{left:'0',top:b.offsetTop+'px',width:b.offsetWidth+'px',height:b.offsetHeight+'px',translate:x+'px',opacity:1})
  if(place===null){void repere.offsetWidth;repere.style.transition=''}
  place=x
 }
 new MutationObserver(curseur).observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-current','aria-expanded']})
 addEventListener('resize',curseur)

 // Petits éléments qui vont et viennent : [apparence masquée, durée d’entrée, durée de sortie].
 const petits=new Map([
  ['voyage120',[{opacity:0,scale:.6},340,200]],
  ['toast',[{opacity:0,scale:.86,translate:'0px 14px'},340,220]],
  ['astuce93',[{opacity:0,scale:.9},340,220]],
  ['prompt',[{opacity:0,scale:.82},260,140]],
  ['nouveau110',[{opacity:0,translate:'40px 0px'},0,240]],
  ['wheel32',[{opacity:0},200,180]],
  ['trail28',[{opacity:0},260,180]]
 ])
 const vus=new Map(),affichages=new Map()
 function petit(el){
  let [cache,entree,sortie]=petits.get(el.id),v=!el.hidden
  if(v===vus.get(el))return;vus.set(el,v)
  if(!actif())return rendre(el)
  let montre=Object.fromEntries(Object.keys(cache).map(k=>[k,k==='translate'?'0px 0px':1]))
  if(v){
   rendre(el);affichages.set(el,getComputedStyle(el).display)
   if(entree)bouger(el,cache,montre,entree,'scale' in cache?RESSORT:'ease-out')
   if(el.id==='wheel32')el.firstElementChild.animate([{scale:.7},{scale:1}],{duration:380,easing:RESSORT})
  }else if(affichages.has(el)&&veil.hidden&&!$('hud').hidden&&!battle){
   garder(el,affichages.get(el));bouger(el,montre,cache,sortie,'ease-in',()=>{if(el.hidden)rendre(el)})
  }
 }
 const oeil=new MutationObserver(l=>{for(let el of new Set(l.map(m=>m.target)))petit(el)})
 function surveiller(){for(let id of petits.keys()){let el=$(id);if(el&&!vus.has(el)){vus.set(el,!el.hidden);oeil.observe(el,{attributes:true,attributeFilter:['hidden']})}}return $('wheel32')&&$('trail28')}
 if(!surveiller()){let t=setInterval(()=>{if(surveiller())clearInterval(t)},1000)}

 // Jauges qui glissent jusqu’à leur nouvelle valeur, pièces qui sautillent quand leur nombre change.
 for(let id of ['fuel','place']){
  let anciennes=[]
  new MutationObserver(()=>{
   let l=[...$(id).querySelectorAll('.track>b')]
   if(actif())l.forEach((b,i)=>{let a=anciennes[i],n=b.style.width;if(a&&Math.abs(parseFloat(a)-parseFloat(n))>.8)b.animate([{width:a},{width:n}],{duration:600,easing:GLISSE})})
   anciennes=l.map(b=>b.style.width)
  }).observe($(id),{childList:true})
 }
 let bourse=null
 new MutationObserver(()=>{let n=S.money;if(bourse!==null&&n!==bourse&&S.name&&!intro&&actif())$('coins').animate([{scale:1},{scale:n>bourse?1.16:.92,offset:.35},{scale:1}],{duration:420,easing:'ease-out'});bourse=n}).observe($('coins'),{childList:true})
 return {suivre}
})()
