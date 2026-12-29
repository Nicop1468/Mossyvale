// Petits films dans le décor du jeu : l'ouverture, et les plans de la vidéo de présentation.
const film110=(()=>{
 let caches=new Set(),plan=null,k=0,t=0,fin=null,heure=null,ciel=0,vue=null
 const d=document.createElement('div');d.id='film110';d.hidden=true;d.innerHTML='<i></i><p></p><small></small>';document.body.append(d)
 const voile=d.querySelector('i'),mots=d.querySelector('p'),aide=d.querySelector('small')
 const doux=v=>{v=clamp(v,0,1);return v*v*(3-2*v)},entre=(a,b,v)=>a+(b-a)*v
 function coupe(){
  let q=plan[k];t=0;for(let o of caches)o.visible=true;caches.clear();mots.classList.remove('la');voile.style.opacity=0
  setTimeout(()=>{if(plan&&plan[k]===q){mots.textContent=q.mots||'';if(q.mots)mots.classList.add('la')}},450)
  q.avant?.()
 }
 function jouer(plans,apres,o={}){
  if(plan)return
  plan=plans;fin=apres;k=0;heure=S.clock;ciel=S.sky;vue=[first,tp];first=tp=true;keys={};target=null
  document.body.classList.add('film110');d.hidden=false;d.style.opacity=1;voile.style.opacity=1;aide.textContent=o.muet?'':'Clique pour passer'
  requestAnimationFrame(()=>requestAnimationFrame(coupe))
 }
 function stop(){
  if(!plan)return
  let f=fin,q=vue;plan=fin=null;for(let o of caches)o.visible=true;caches.clear();voile.style.opacity=1;mots.classList.remove('la')
  setTimeout(()=>{S.clock=heure;S.sky=ciel;[first,tp]=q;document.body.classList.remove('film110');d.style.opacity=0;setTimeout(()=>{d.hidden=true;f?.()},600)},480)
 }
 // Appelé à chaque image, juste après la caméra du jeu.
 globalThis.camFilm110=()=>{
  if(!plan)return
  let q=plan[k],v=doux(t/q.duree)*.55+clamp(t/q.duree,0,1)*.45
  if(q.heure!=null)S.clock=heure-heure%1440+entre(q.heure,q.heure2??q.heure,v);S.sky=q.ciel??0
  eye.position.set(...q.de.map((a,i)=>entre(a,q.a[i],v)));eye.fov=q.fov||46
  let y=q.vers,z=q.vers2||y;eye.lookAt(entre(y[0],z[0],v),entre(y[1],z[1],v),entre(y[2],z[2],v));lumiere110.trou.value[3]=0
  // Personne ne passe devant l'objectif.
  let c=eye.position,ux=entre(y[0],z[0],v)-c.x,uz=entre(y[2],z[2],v)-c.z,l=Math.hypot(ux,uz)||1
  if(balise93)balise93.visible=false
  for(let w of walkers){let dx=w.obj.position.x-c.x,dz=w.obj.position.z-c.z,av=(dx*ux+dz*uz)/l,co=Math.abs(dx*uz-dz*ux)/l;if(w.obj.visible&&av>-.5&&av<l-.3&&av<9&&co<1.05+av*.14||w.obj.visible&&q.vide&&w.npc){w.obj.visible=false;caches.add(w.obj)}}
 }
 boucles99.push(dt=>{
  if(!plan)return
  let q=plan[k];t+=dt
  if(t>q.duree-.5)voile.style.opacity=1
  if(t>=q.duree){if(k+1<plan.length){k++;coupe()}else stop()}
 })
 for(let e of ['keydown','keyup','pointerdown','pointerup','click','wheel'])window.addEventListener(e,v=>{
  if(!plan&&d.hidden)return
  v.stopImmediatePropagation();if(e!=='wheel')v.preventDefault();if(plan&&(e==='pointerdown'||e==='keydown'&&!v.repeat&&!['Shift','Control','Alt','Meta'].includes(v.key))&&!film110.bloque)stop()
 },{capture:true,passive:false})
 // Le ciel est recalculé toutes les 36 minutes du jeu : un plan qui franchit ce palier change d'un coup de lumière.
 function ouverture(apres){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||!lumiere110.etat.pret)return apres()
  let nom=title(S.team[0]),x=pos.x,z=pos.z,y=groundY(x,z),a=hero.rotation.y,ax=Math.sin(a),az=Math.cos(a)
  jouer([
   {duree:6,heure:397,heure2:431,de:[-15,13,25],a:[-7,8.5,17],vers:[2,2.5,-6],vers2:[2,2,-4],fov:44,mots:'Autrefois, quatre lumières veillaient sur la vallée de Mossyvale.'},
   {duree:5.2,vide:true,heure:1290,heure2:1295,de:[-.6,2.5,-3.4],a:[.7,2,-2.1],vers:[3.2,1.45,.3],fov:42,mots:'Une nuit, il y a dix ans, elles se sont toutes éteintes.'},
   {duree:5.4,heure:heure0(),de:[x+ax*5.6+az*1.6,y+2.1,z+az*5.6-ax*1.6],a:[x+ax*3.5+az*.4,y+1.5,z+az*3.5-ax*.4],vers:[x,y+1.05,z],fov:40,mots:'Ce matin, '+nom+' et toi arrivez au village.'}
  ],apres)
 }
 const heure0=()=>S.clock%1440
 return {jouer,stop,ouverture,regler(u){if(plan)t=plan[k].duree*u},saut(i,u=.5){if(!plan)return;k=i;coupe();t=plan[i].duree*u},bloque:false,get actif(){return !!plan},d}
})()
