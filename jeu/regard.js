// Première et 3e personne sur PC : la souris guide le regard sans cliquer. Le curseur revient dans les fenêtres, ou avec Tab.
globalThis.regard120=(()=>{
 const veil=$('veil'),toile=R.domElement
 // libere : le joueur a repris son curseur. sans : le navigateur refuse la capture, la souris guide quand même le regard.
 let actif=false,libere=false,sans=false,rendu=false,annonce=false,demande=0,echap=-1e4
 const prise=()=>document.pointerLockElement===toile
 const ouvert=id=>{let e=$(id);return e&&!e.hidden}
 function voulu(){
  return first&&!touch24&&!!S.name&&!intro&&!battle&&veil.hidden&&!$('hud').hidden&&!placing&&!flight18&&!rowing48&&!run17&&
   !document.body.classList.contains('taking39')&&!document.querySelector('dialog[open]')&&!document.activeElement?.matches('input,textarea,select')&&
   !['voyage120','wheel32','plot43','mine46','mine110','mer78','film110','tool33','photo39'].some(ouvert)
 }
 function refus(){demande=0;if(actif&&!prise())sans=true}
 function capturer(){
  let n=performance.now();if(prise()||demande&&n-demande<1500)return
  if(!toile.requestPointerLock)return refus()
  demande=n;try{toile.requestPointerLock()?.catch?.(refus)}catch{refus()}
 }
 function relacher(){sans=false;if(prise()){rendu=true;document.exitPointerLock()}}
 function suivre(){
  let v=voulu();if(v===actif)return
  actif=v;libere=false;if(!v)return relacher()
  capturer()
  if(!annonce){annonce=true;if(tp)msg('La souris guide le regard · Tab rend le curseur')}
 }
 function reprendre(){libere=false;capturer()}
 function liberer(){libere=true;relacher();msg('Curseur libre · clique ou Tab pour reprendre la vue')}
 ;(function boucle(){requestAnimationFrame(boucle);suivre()})()
 document.addEventListener('pointerlockerror',()=>{if(demande)refus()})
 document.addEventListener('pointerlockchange',()=>{
  if(prise()){demande=0;sans=false;rendu=false;if(!actif||libere)relacher();return}
  if(rendu){rendu=false;return}
  if(!actif)return
  // Le navigateur garde pour lui l’appui sur Échap qui rend le curseur : on le transmet au jeu, qui ouvre son menu.
  libere=true;sans=false
  setTimeout(()=>{if(actif&&document.hasFocus()&&performance.now()-echap>400)dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))},60)
 })
 document.addEventListener('mousemove',e=>{
  if(!actif||libere||!(prise()||sans)||Math.abs(e.movementX)>380||Math.abs(e.movementY)>380)return
  yaw+=e.movementX*.0027*opts.sensitivity;pitch=clamp(pitch-e.movementY*.0027*opts.sensitivity,-1.23,1.04)
 })
 // Un clic sur le décor reprend la vue ; celui-là ne déclenche rien d’autre.
 toile.addEventListener('pointerdown',e=>{if(!actif||e.pointerType==='touch')return;if(libere){dragged=true;reprendre()}else if(!prise())capturer()})
 addEventListener('keydown',e=>{
  if(e.key==='Escape'&&e.isTrusted)echap=performance.now()
  if(!actif||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();libere?reprendre():liberer()}
  else if(sans&&e.key!=='Escape')capturer()
 },true)
 return {
  get actif(){return actif},get prise(){return prise()},
  // Quand la souris guide le regard, un clic vise toujours le point au centre de l’écran.
  get vise(){return actif&&!libere},
  get curseur(){return actif?libere?'default':'none':''}
 }
})()
