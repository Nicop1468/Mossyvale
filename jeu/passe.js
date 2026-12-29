// Pass quotidien : le chemin de la semaine, de l’aube à la nuit étoilée, et une ouverture animée différente chaque jour.
// Les cadeaux et leur date restent dans monde.js (cadeaux96, donner96) : ici, tout n’est que mise en scène.
const passe124=(()=>{
 const L=880,H=500,NOMS=['Les cocons du matin','La graine pressée','Le coffre de la plage','La récolte surprise','La géode endormie','Le colis du ciel','L’étoile filante']
 const calme=matchMedia('(prefers-reduced-motion: reduce)'),doux=()=>calme.matches||opts.fx===false
 const RESSORT='cubic-bezier(.34,1.56,.64,1)',GLISSE='cubic-bezier(.32,.72,0,1)',CHUTE='cubic-bezier(.5,0,.9,.6)'
 const $$=(s,r=racine)=>[...r.querySelectorAll(s)]
 let racine=null,plan=null,mouvements=[],minuteurs=[],fini=null,tour=0

 // --- Petites pièces de dessin
 const trait='stroke="#4b2a28" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"'
 const deg=(id,l,v=true)=>'<linearGradient id="'+id+'" '+(v?'x2="0" y2="1"':'')+'>'+l.map((c,i)=>'<stop offset="'+(i/(l.length-1)).toFixed(3)+'" stop-color="'+c+'"/>').join('')+'</linearGradient>'
 const halo=(id,c,o=1)=>'<radialGradient id="'+id+'"><stop stop-color="'+c+'" stop-opacity="'+o+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>'
 const svg=(defs,b)=>'<svg class="decor124" viewBox="0 0 '+L+' '+H+'" aria-hidden="true"><defs>'+defs+'</defs>'+b+'</svg>'
 const nuage=(x,y,s,o=.9,c='#fff')=>'<g class="nuage124" style="--d:'+(26+s*20)+'s"><path transform="translate('+x+' '+y+') scale('+s+')" fill="'+c+'" opacity="'+o+'" d="M10 40Q-8 38 0 24Q4 14 18 18Q24 0 44 4Q60 6 62 20Q80 14 86 28Q90 40 74 40Z"/></g>'
 const arbre=(x,y,s,a='#7fbf57',b='#4f9150')=>'<g transform="translate('+x+' '+y+') scale('+s+')"><ellipse cx="0" cy="2" rx="22" ry="5" fill="#1c3b2c" opacity=".22"/><path fill="#8a5a38" d="M-4 2V-18H4V2Z"/><path fill="'+b+'" d="M-22 -22Q-30 -40 -14 -48Q-8 -66 8 -60Q24 -58 22 -42Q32 -30 20 -20Q0 -10 -22 -22Z"/><path fill="'+a+'" d="M-16 -32Q-20 -44 -8 -50Q0 -62 10 -54Q20 -48 14 -38Q0 -28 -16 -32Z"/></g>'
 const sapin=(x,y,s,a='#3f6f7a',b='#2d5563')=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path fill="'+b+'" d="M0 -74L18 -44H10L24 -20H12L28 2H-28L-12 -20H-24L-10 -44H-18Z"/><path fill="'+a+'" d="M0 -74L4 -44H-6L2 -20H-10L0 2H-28L-12 -20H-24L-10 -44H-18Z"/></g>'
 const fleurs=(l,cs)=>l.map(([x,y],i)=>'<g transform="translate('+x+' '+y+')"><path d="M0 0V9" stroke="#4d8a3a" stroke-width="2"/><circle r="4.200" fill="'+cs[i%cs.length]+'"/><circle r="1.700" fill="#fff3b8"/></g>').join('')
 const rayons=(x,y,r,c,n=12,cls='')=>'<g transform="translate('+x+' '+y+')"><g class="tourne124 '+cls+'">'+Array.from({length:n},(_,i)=>'<path fill="'+c+'" transform="rotate('+i*360/n+')" d="M0 0L'+(-r*.13).toFixed(0)+' '+-r+'H'+(r*.13).toFixed(0)+'Z"/>').join('')+'</g></g>'
 const etoiles=(n,h,x0=0)=>{let g=n*97+13,al=()=>(g=g*48271%2147483647)/2147483647;return Array.from({length:n},()=>'<circle class="scintille124" style="--d:'+(2+al()*3).toFixed(1)+'s;--r:'+(-al()*5).toFixed(1)+'s" cx="'+(x0+al()*(L-x0)).toFixed(0)+'" cy="'+(al()*h).toFixed(0)+'" r="'+(.7+al()*1.5).toFixed(1)+'" fill="#fff8dc"/>').join('')}
 const coche='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500L10 17.500L19 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 const a=(x,y,t,html,cls='',st='')=>'<div class="pose124 '+cls+'" style="left:'+x+'px;top:'+y+'px;width:'+t+'px;height:'+t+'px;'+st+'">'+html+'</div>'
 const ami=(x,y,t=112)=>'<div class="ami124" style="left:'+x+'px;top:'+y+'px;width:'+t+'px;height:'+t+'px"><i></i><div>'+portrait(S.team[0],t)+'</div></div>'
 const lot=(nom,n,x,y)=>'<div class="lot124" style="left:'+x+'px;top:'+y+'px"><b>'+nom+'</b><span>× '+n+'</span></div>'

 // --- Mouvement et sons, tous rattachés à la scène en cours pour pouvoir la passer d’un clic.
 function bouge(cible,images,duree,o={}){
  let l=typeof cible==='string'?$$(cible):[cible]
  l.forEach((e,i)=>mouvements.push(e.animate(images,{duration:duree,delay:(o.t||0)+i*(o.pas||0),easing:o.e||'ease-out',fill:'both',iterations:o.n||1,direction:o.va?'alternate':'normal'})))
 }
 const apres=(t,f)=>minuteurs.push(setTimeout(f,t))
 const air=(l,t=0)=>l.forEach(([d,hz,dur=.3,vol=.05,fin])=>apres(t+d,()=>note(hz,dur,vol,fin||hz)))
 const surgit=(c,t,pas=0)=>bouge(c,[{opacity:0,scale:.2},{opacity:1,scale:1}],520,{t,pas,e:RESSORT})
 const saute=(t,n=3)=>bouge('.scene124 .ami124>div',[{translate:'0 0',scale:'1 1'},{translate:'0 0',scale:'1.1 .88',offset:.18},{translate:'0 -46px',scale:'.95 1.06',offset:.55},{translate:'0 0',scale:'1.08 .92',offset:.9},{translate:'0 0',scale:'1 1'}],520,{t,n})
 function arreter(){for(let m of mouvements)m.cancel();mouvements=[];minuteurs.forEach(clearTimeout);minuteurs=[];fini=null}

 // --- Particules, sur une toile au-dessus du décor
 let grains=[],toile=null,pinceau=null,sources=[]
 const h=(x=1,y)=>y===undefined?Math.random()*x:x+Math.random()*(y-x),pris=l=>l[Math.floor(Math.random()*l.length)]
 function jet(n,f){if(!doux())for(let i=0;i<n;i++)grains.push({x:0,y:0,vx:0,vy:0,g:0,r:4,rot:h(6.3),vr:h(-4,4),vie:0,max:1.4,c:'#fff',f:'rond',air:0,...f(i)})}
 const eclats=(x,y,n=22,cs=['#fff6c2','#ffd45e','#fff'],v=260)=>jet(n,()=>{let q=h(6.3),w=h(.3,1)*v;return {x,y,vx:Math.cos(q)*w,vy:Math.sin(q)*w,air:2.4,r:h(5,11),max:h(.6,1.2),c:pris(cs),f:'eclat'}})
 const confettis=(x,y,n=60)=>jet(n,()=>({x:x+h(-30,30),y,vx:h(-330,330),vy:h(-520,-180),g:620,air:1.1,r:h(5,9),max:h(1.6,2.8),vr:h(-9,9),c:pris(['#ffc93c','#ef6f5a','#5dbb7a','#5cb9d3','#c18be0','#ff9ec4']),f:'papier'}))
 function dessine(p,c){
  let k=p.vie/p.max,o=k<.12?k/.12:k>.7?(1-k)/.3:1
  c.save();c.globalAlpha=Math.max(0,o)*(p.o??1);c.translate(p.x,p.y);c.fillStyle=p.c
  if(p.f==='eclat'){let r=p.r*(1-k*.6);c.globalCompositeOperation='lighter';c.rotate(p.rot*.15);c.beginPath();for(let i=0;i<8;i++){let q=i*Math.PI/4,w=i%2?r*.22:r;c.lineTo(Math.cos(q)*w,Math.sin(q)*w)}c.fill()}
  else if(p.f==='lueur'){c.globalCompositeOperation='lighter';let g=c.createRadialGradient(0,0,0,0,0,p.r);g.addColorStop(0,p.c);g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(-p.r,-p.r,p.r*2,p.r*2)}
  else if(p.f==='papier'){c.rotate(p.rot);c.scale(1,Math.cos(p.rot*1.7));c.fillRect(-p.r/2,-p.r*.35,p.r,p.r*.7)}
  else if(p.f==='petale'){c.rotate(p.rot);c.scale(1,.55+.35*Math.sin(p.rot*2));c.beginPath();c.moveTo(0,-p.r);c.quadraticCurveTo(p.r,-p.r*.2,0,p.r);c.quadraticCurveTo(-p.r,-p.r*.2,0,-p.r);c.fill()}
  else if(p.f==='piece'){let w=Math.abs(Math.cos(p.rot))*.9+.1;c.scale(w,1);c.strokeStyle='#7c4a1c';c.lineWidth=2;c.beginPath();c.arc(0,0,p.r,0,7);c.fill();c.stroke();c.strokeStyle='#fff0a8';c.lineWidth=1.500;c.beginPath();c.arc(0,0,p.r*.62,0,7);c.stroke()}
  else if(p.f==='trainee'){let g=c.createLinearGradient(0,0,-p.vx*.22,-p.vy*.22);g.addColorStop(0,p.c);g.addColorStop(1,'transparent');c.strokeStyle=g;c.lineWidth=p.r;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(-p.vx*.22,-p.vy*.22);c.stroke()}
  else if(p.f==='flocon'){c.beginPath();c.arc(0,0,p.r*.5,0,7);c.fill()}
  else{c.beginPath();c.arc(0,0,p.r,0,7);c.fill()}
  c.restore()
 }
 function boucle(){
  let n=++tour,avant=performance.now()
  requestAnimationFrame(function image(t){
   if(n!==tour||!toile?.isConnected||$('veil').hidden)return
   requestAnimationFrame(image)
   let dt=Math.min(.05,Math.max(0,t-avant)/1000);avant=t
   let d=Math.min(2,devicePixelRatio||1),l=Math.round(toile.clientWidth*d*echelle()),k=l/L;if(!l)return
   if(toile.width!==l){toile.width=l;toile.height=Math.round(H*k)}
   for(let s of sources)if((s.reste-=dt)<0){s.reste+=s.tous;if(grains.length<260)jet(1,s.f)}
   pinceau.setTransform(k,0,0,k,0,0);pinceau.clearRect(0,0,L,H)
   grains=grains.filter(p=>(p.vie+=dt)<p.max)
   for(let p of grains){
    p.vy+=p.g*dt;let f=Math.exp(-p.air*dt);p.vx*=f;p.vy*=f;p.x+=(p.vx+(p.onde?Math.sin(p.vie*2+p.rot)*p.onde:0))*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt
    if(p.sol&&p.y>p.sol&&p.vy>0){p.y=p.sol;p.vy*=-.42;p.vx*=.6;p.vr*=.6}
    dessine(p,pinceau)
   }
  })
 }
 const echelle=()=>plan?plan.parentNode.clientWidth/L:1
 const mesure=new ResizeObserver(()=>plan?.style.setProperty('--k',echelle()))
 const source=(tous,f)=>sources.push({tous,reste:h(tous),f})

 // --- Le chemin de la semaine
 const ROUTE='M-30 452C30 446 44 408 95 396S180 336 228 336S300 420 352 416S426 322 474 322S546 414 596 404S640 344 690 336S780 290 802 204'
 const ARRETS=[[95,396],[228,336],[352,416],[474,322],[596,404],[690,336],[802,204]]
 let reperes=null
 function trouver(route){
  let t=route.getTotalLength(),pts=Array.from({length:401},(_,i)=>{let p=route.getPointAtLength(t*i/400);return [p.x,p.y,i/400]})
  return ARRETS.map(([x,y])=>pts.reduce((m,p)=>Math.hypot(p[0]-x,p[1]-y)<Math.hypot(m[0]-x,m[1]-y)?p:m)[2])
 }
 const moulin='<g transform="translate(330 226)"><path fill="#f7e6c4" '+trait+' d="M-13 0L-9 -40H9L13 0Z"/><path fill="#c9553f" '+trait+' d="M-12 -40Q0 -58 12 -40Z"/><path fill="#8a5a38" d="M-4 0V-11Q0 -15 4 -11V0Z"/><g transform="translate(0 -38)"><g class="tourne124 ailes124">'+[0,90,180,270].map(r=>'<path transform="rotate('+r+')" fill="#fff8e4" stroke="#4b2a28" stroke-width="1.500" d="M-1 0V-33H8V-7L1 -5Z"/>').join('')+'</g></g></g>'
 const cabane='<g transform="translate(560 252)"><path fill="#e9cfa2" '+trait+' d="M-20 0V-20H20V0Z"/><path fill="#8b4a63" '+trait+' d="M-27 -18L0 -42L27 -18Z"/><path fill="#ffd97a" stroke="#4b2a28" stroke-width="1.500" d="M-12 -14H-2V-5H-12Z"/><path fill="#6b4630" d="M5 0V-14H14V0Z"/><path class="fumee124" d="M12 -40q8 -9 0 -17t2 -16" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/></g>'
 const paysage=()=>svg(
  deg('ciel124',['#ffd3ab','#ffe6bd','#a9e0f0','#8ed2ee','#ffd59a','#f79f86','#8a5f9f','#33306f','#1e2058'],false)+deg('voile124',['#ffffff00','#fff6dd66'])+deg('fond124',['#c5dca0','#a9d38e','#a6cf8a','#d4b975','#7f6d8c','#3c4478'],false)+deg('mi124',['#a8d272','#8bc765','#7fbf60','#b9b45c','#5d7672','#2e4a69'],false)+deg('pre124',['#8cc957','#76bb52','#6bb150','#8fae50','#44705e','#24455c'],false)+deg('ombre124',['#1f4b2a00','#1f4b2a55'])+halo('soleil124','#fff2b8')+halo('lune124','#cfd6ff',.75),
  '<rect width="880" height="500" fill="url(#ciel124)"/><rect width="880" height="300" fill="url(#voile124)"/>'+etoiles(46,210,600)+
  '<circle cx="420" cy="120" r="110" fill="url(#soleil124)"/><circle cx="420" cy="120" r="30" fill="#fff4c4"/>'+
  '<circle cx="662" cy="80" r="60" fill="url(#lune124)"/><path fill="#fff6da" d="M668 56A25 25 0 1 0 686 92A20 20 0 1 1 668 56Z"/>'+
  nuage(60,108,.9,.85)+nuage(345,40,.7,.7)+nuage(470,40,.8,.75,'#ffe9cf')+nuage(560,150,.6,.4,'#c9a3c4')+
  '<path fill="url(#fond124)" d="M0 262Q70 196 160 238Q240 184 330 226Q420 190 500 236Q590 190 670 226Q760 170 880 216V500H0Z"/>'+moulin+cabane+
  '<path fill="url(#mi124)" d="M0 320Q110 256 240 288Q360 250 480 284Q600 254 700 268Q800 220 880 244V500H0Z"/>'+
  arbre(36,318,.95)+arbre(160,290,.7)+arbre(290,290,.62)+arbre(408,282,.8,'#8dc45c','#5a9a4c')+arbre(540,292,.7,'#c9a24e','#94803f')+arbre(642,276,.72,'#6d8a6a','#48685a')+sapin(846,262,.8)+sapin(878,280,1,'#335f70','#254a5d')+
  '<path fill="url(#pre124)" d="M0 400Q140 346 300 374Q440 330 580 360Q740 290 880 322V500H0Z"/>'+
  '<path fill="none" stroke="#7a553a" stroke-width="34" stroke-linecap="round" opacity=".38" transform="translate(0 4)" d="'+ROUTE+'"/><path id="route124" fill="none" stroke="#f3dcab" stroke-width="27" stroke-linecap="round" d="'+ROUTE+'"/><path fill="none" stroke="#fff6dc" stroke-width="3" stroke-dasharray="2 15" stroke-linecap="round" d="'+ROUTE+'"/>'+
  '<path id="fait124" fill="none" stroke="#ffb937" stroke-width="9" stroke-linecap="round" pathLength="1000" stroke-dasharray="0 2000" d="'+ROUTE+'"/>'+
  '<path fill="url(#ombre124)" d="M0 420Q200 470 460 450T880 440V500H0Z"/>'+
  arbre(26,494,1.300)+arbre(286,484,1)+arbre(500,494,1.150,'#a8b955','#74904a')+sapin(706,480,1.100,'#3b6a6e','#2a505c')+sapin(752,496,1.350,'#305d6b','#224757')+sapin(850,420,1.100,'#305d6b','#224757')+sapin(818,500,.9,'#3b6a6e','#2a505c')+
  fleurs([[60,452],[134,462],[176,430],[214,470],[404,476],[430,454],[262,430],[566,470],[610,484]],['#ff9ec4','#fff3d6','#ffd45e','#c9a0ea']))
 const contenu=([o,p],i)=>i===6?portrait({i:Math.max(0,vedette96id),rare:true},84):Object.keys(o).map(k=>supply(k)).join('')+(p?icones91.piece:'')
 const gain=([o,p],i)=>i===6?'Rencontre brillante':[...Object.values(o),...p?[p]:[]].map(v=>'+'+v).join(' · ')
 function nuitDans(){let d=new Date(),m=Math.max(1,Math.ceil((new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d)/6e4));return m<60?'Prochain cadeau dans '+m+' min':'Prochain cadeau dans '+Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')}

 function ouvrir(){
  let n=S.cadeau96?.n||0,libre=pret96(),jour=libre?n%7:(n+6)%7,semaine=Math.floor((libre?n:Math.max(0,n-1))/7)+1
  arreter();grains=[];sources=[]
  show('','<div class="passe124" data-pas="'+(libre?'pret':'pris')+'"><div class="vue124"><div class="plan124">'+paysage()+
   ARRETS.map(([x,y],i)=>{let g=i===6,t=g?128:90,etat=i<jour||!libre&&i===jour?'fait124':libre&&i===jour?'auj124':!libre&&i===(jour+1)%7&&i?'demain124':''
    return '<button type="button" class="arret124 '+etat+(g?' grand124':'')+'" data-n="'+i+'" '+(libre&&i===jour?'':'tabindex="-1" ')+'style="left:'+(x-t/2)+'px;top:'+(y-t/2-(g?34:38))+'px;width:'+t+'px;height:'+t+'px;--i:'+i+'"><i class="rais124"></i><span class="rond124">'+contenu(cadeaux96[i],i)+'</span><small>'+(etat==='demain124'?'Demain':g?'Le grand jour':'Jour '+(i+1))+'</small><b>'+gain(cadeaux96[i],i)+'</b><em>'+coche+'</em></button>'}).join('')+
   ami(0,0,62)+'<canvas></canvas><div class="scene124" hidden></div></div><div class="titre124"><small>PASS QUOTIDIEN · SEMAINE '+semaine+'</small><h2>'+(libre?'Un cadeau pour toi !':'À demain !')+'</h2></div></div>'+
   '<div class="pied124"><p>'+(libre?'Un cadeau par jour. Si tu manques une journée, ta place est gardée.':nuitDans())+'</p><button type="button" class="green">'+(libre?'Ouvrir mon cadeau':'Fermer')+'</button></div></div>','boutique90 passe124f')
  racine=$('panel').querySelector('.passe124');plan=racine.querySelector('.plan124');toile=plan.querySelector('canvas');pinceau=toile.getContext('2d')
  mesure.disconnect();mesure.observe(plan.parentNode);plan.style.setProperty('--k',echelle())
  let bouton=racine.querySelector('.pied124 button');bouton.onclick=()=>libre?recevoir(jour):closeUI();bouton.focus({preventScroll:true})
  let auj=racine.querySelector('.auj124');if(auj)auj.onclick=()=>recevoir(jour)
  // Le compagnon marche de l’arrêt d’hier à celui d’aujourd’hui.
  let route=$('route124'),longueur=route.getTotalLength(),marcheur=plan.querySelector('.ami124'),corps=marcheur.lastChild;reperes??=trouver(route)
  let but=reperes[jour],depart=libre?jour?reperes[jour-1]:0:but
  const poser=(k,saut=0)=>{let p=route.getPointAtLength(longueur*k);marcheur.style.translate=(p.x-92)+'px '+(p.y-20)+'px';corps.style.translate='0 '+-saut+'px';$('fait124').style.strokeDasharray=k*1000+' 2000'}
  if(doux()||depart===but)poser(but)
  else{
   poser(depart);let ici=racine,t0=performance.now()+650,duree=1500,pas=0
   requestAnimationFrame(function marche(t){
    if(ici!==racine||!marcheur.isConnected||$('veil').hidden)return
    let k=clamp((t-t0)/duree,0,1),e=k*k*(3-2*k);poser(depart+(but-depart)*e,Math.abs(Math.sin(k*Math.PI*4))*16)
    if(Math.floor(k*4)>pas&&k<1){pas=Math.floor(k*4);note(330+pas*60,.07,.022)}
    if(k<1)return requestAnimationFrame(marche)
    if(ici.dataset.pas==='pret'){let [x,y]=ARRETS[jour];eclats(x,y-38,16);air([[0,784,.12,.035],[90,1047,.22,.035]])}
   })
  }
  if(!doux())$$('.arret124').forEach((e,i)=>e.animate([{opacity:0,scale:.3},{opacity:1,scale:1}],{duration:480,delay:120+i*65,easing:RESSORT,fill:'backwards'}))
  // Pétales, coquillages, feuilles ou flocons selon la saison ; lucioles du côté de la nuit.
  let k=season();source(.42,()=>({x:h(-40,L*.75),y:-10,vx:h(8,34),vy:h(24,48),onde:26,max:9,r:h(5,8),vr:h(-1.500,1.500),c:pris([['#ffb7d2','#ffd9e6'],['#fff6d8','#ffe08a'],['#ee8434','#e2b13c','#c9553f'],['#fff']][k]),f:k===3||k===1?'flocon':'petale',o:.9}))
  source(.5,()=>({x:h(590,L),y:h(250,H),vx:h(-12,12),vy:h(-16,-4),onde:14,max:h(2.500,4.500),r:h(6,11),c:'#e9ff8a',f:'lueur'}))
  if(libre)source(.24,()=>{let [x,y]=ARRETS[jour],q=h(6.3);return {x:x+Math.cos(q)*56,y:y-38+Math.sin(q)*56,vy:-22,max:1.100,r:h(4,8),c:'#ffe27a',f:'eclat'}})
  boucle()
 }

 // --- Les sept ouvertures. Chacune dessine son décor, puis renvoie la durée à attendre avant « Continuer ».
 const cocon=(x,y,t=86,cls='')=>a(x,y,t,supply('Cocon'),cls)
 const gazon=(id,c1,c2,y=370)=>'<path fill="url(#'+id+')" d="M0 '+(y+14)+'Q220 '+(y-22)+' 450 '+(y+4)+'T880 '+y+'V500H0Z"/>'
 const scenes=[
  // 1 · Trois cocons descendent sous des aigrettes de pissenlit.
  {html:()=>svg(deg('s1c',['#f7a9a0','#ffd2a4','#fff0cc'])+deg('s1h',['#cfdc9b','#9cc97a'])+deg('s1p',['#9bd463','#5fa84c'])+halo('s1s','#fff0b0'),
    '<rect width="880" height="500" fill="url(#s1c)"/><g class="s1soleil"><circle cx="440" cy="250" r="250" fill="url(#s1s)"/>'+rayons(440,250,1000,'#fff7d033',14,'lent124')+'<circle cx="440" cy="250" r="62" fill="#fff6cf"/></g>'+nuage(50,170,1.200,.7)+nuage(660,50,1.500,.7)+nuage(300,30,.8,.5)+
    '<path fill="url(#s1h)" d="M0 330Q140 250 300 310Q470 250 620 306Q760 256 880 310V500H0Z"/>'+arbre(80,350,1.200)+arbre(790,346,1.350)+arbre(700,340,.8)+gazon('s1p')+fleurs([[60,440],[120,470],[250,456],[330,484],[520,478],[640,450],[720,480],[820,446]],['#ff9ec4','#fff3d6','#ffd45e']))+
    [300,440,580].map((x,i)=>'<div class="vol124 v'+i+'" style="left:'+(x-60)+'px;top:'+(i===1?204:226)+'px"><svg class="aigrette124" viewBox="0 0 120 120"><g stroke="#fffdf2" stroke-width="1.800" stroke-linecap="round">'+[-66,-48,-30,-12,12,30,48,66].map(r=>'<g transform="rotate('+r+' 60 118)"><path d="M60 118V38"/><path d="M60 38l-11 -12M60 38l11 -12M60 38v-17M60 38l-6 -16M60 38l6 -16"/></g>').join('')+'</g></svg>'+supply('Cocon')+'</div>').join('')+ami(110,352)+lot('Cocon',3,440,440),
   joue(){
    bouge('.s1soleil',[{translate:'0 150px'},{translate:'0 0'}],2400,{e:GLISSE})
    for(let i=0;i<3;i++){let t=250+i*430
     bouge('.v'+i,[{translate:'0 -420px'},{translate:'0 0'}],1750,{t,e:'cubic-bezier(.3,.5,.6,1)'})
     bouge('.v'+i,[{rotate:'-15deg'},{rotate:'14deg'},{rotate:'-9deg'},{rotate:'5deg'},{rotate:'0deg'}],1750,{t,e:'ease-in-out'})
     bouge('.v'+i+'>svg:last-child',[{scale:'1 1'},{scale:'1.22 .74'},{scale:'.9 1.12'},{scale:'1 1'}],460,{t:t+1720})
     bouge('.v'+i+' .aigrette124',[{opacity:1,translate:'0 0',rotate:'0deg'},{opacity:0,translate:'60px -150px',rotate:'26deg'}],1200,{t:t+1780})
     apres(t+1720,()=>{note(520+i*130,.16,.05,420+i*130);jet(9,()=>({x:300+i*140+h(-26,26),y:418,vx:h(-90,90),vy:h(-150,-40),g:360,r:h(3,6),max:.8,c:pris(['#7fbf57','#5fa84c','#c8e58a']),f:'petale'}))})}
    source(.16,()=>({x:h(-60,L),y:h(0,260),vx:h(20,50),vy:h(6,22),onde:16,max:4,r:h(3,5),c:'#fff',f:'flocon',o:.85}))
    return 3050}},
  // 2 · Une graine pousse d’un trait, fleurit, et la fleur offre le cadeau.
  {html:()=>svg(deg('s2c',['#8fdcec','#d8f4e2','#fdf6cf'])+deg('s2h',['#b9dc92','#86c274'])+deg('s2p',['#8ccf5d','#519a4a'])+deg('s2t',['#a86f48','#6e4030'])+halo('s2f','#fff4b0')+halo('s2r','#ffd0e4'),
    '<rect width="880" height="500" fill="url(#s2c)"/><circle cx="440" cy="170" r="260" fill="url(#s2f)"/>'+nuage(60,150,1.200)+nuage(650,90,1.400,.85)+'<path fill="url(#s2h)" d="M0 320Q190 260 390 306Q620 246 880 308V500H0Z"/>'+arbre(60,344,1.300)+arbre(828,340,1.400)+arbre(738,330,.8)+gazon('s2p')+
    '<g '+trait+'><ellipse cx="440" cy="414" rx="128" ry="27" fill="url(#s2t)"/></g><path fill="none" stroke="#8d5a3d" stroke-width="4" stroke-linecap="round" d="M352 412q30 9 60 3M474 420q30 3 58 -8"/>'+
    '<g class="s2graine"><path fill="#c98a4b" '+trait+' d="M440 384q14 12 0 26q-14 -14 0 -26Z"/></g>'+
    '<path class="s2tige" fill="none" stroke="#4b2a28" stroke-width="15" stroke-linecap="round" pathLength="100" stroke-dasharray="100 200" d="M440 408C424 360 462 320 440 270S430 210 440 176"/><path class="s2tige" fill="none" stroke="#5cae45" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="100 200" d="M440 408C424 360 462 320 440 270S430 210 440 176"/>'+
    [[446,346,1],[442,292,-1],[438,236,1]].map(([x,y,s],i)=>'<g transform="translate('+x+' '+y+') scale('+s+' 1)"><g class="s2feuille"><path fill="#79c752" '+trait+' d="M0 0Q22 -40 74 -30Q58 14 0 0Z"/><path fill="none" stroke="#d9f2a2" stroke-width="2.500" d="M10 -4Q34 -20 58 -24"/></g></g>').join('')+
    '<g transform="translate(440 160)"><circle class="s2lueur" r="150" fill="url(#s2r)"/>'+[0,45,90,135,180,225,270,315].map((r,i)=>'<g transform="rotate('+r+')"><path class="s2petale" fill="'+(i%2?'#ff8fb8':'#ffb3cf')+'" '+trait+' d="M0 0C-34 -28 -28 -78 0 -86C28 -78 34 -28 0 0Z"/></g>').join('')+'<circle class="s2coeur" r="25" fill="#ffd24a" '+trait+'/></g>')+
    a(236,296,96,supply('Potion'),'don124 d0')+a(170,320,82,supply('Potion'),'don124 d1')+a(552,300,96,supply('Graine'),'don124 d2')+a(630,322,82,supply('Graine'),'don124 d3')+ami(40,352,104)+lot('Potion',2,250,432)+lot('Graine',2,630,432),
   joue(){
    bouge('.s2graine',[{translate:'0 -260px',opacity:1},{translate:'0 0',opacity:1,offset:.8},{translate:'0 14px',opacity:0}],620,{e:CHUTE})
    apres(500,()=>{note(210,.14,.06,120);jet(12,()=>({x:440+h(-20,20),y:402,vx:h(-120,120),vy:h(-200,-80),g:560,r:h(3,6),max:.8,c:pris(['#8d5a3d','#6e4030'])}))})
    bouge('.s2tige',[{strokeDashoffset:101},{strokeDashoffset:0}],1050,{t:780,e:'cubic-bezier(.4,0,.2,1)'})
    air([[0,262,.12],[150,330,.12],[300,392,.12],[450,523,.12],[600,659,.14],[750,784,.2]],820)
    bouge('.s2feuille',[{scale:0,rotate:'40deg'},{scale:1,rotate:'0deg'}],520,{t:1020,pas:200,e:RESSORT})
    bouge('.s2coeur',[{scale:0},{scale:1}],420,{t:1720,e:RESSORT});bouge('.s2petale',[{scale:0},{scale:1}],620,{t:1960,pas:42,e:RESSORT});bouge('.s2lueur',[{opacity:0,scale:.2},{opacity:1,scale:1}],800,{t:2000})
    apres(2150,()=>{air([[0,880,.3],[80,1175,.4]]);eclats(440,160,26,['#fff','#ffd0e4','#ffe27a'],340);jet(20,()=>({x:440,y:160,vx:h(-220,220),vy:h(-240,60),g:90,air:1,onde:20,r:h(6,10),max:h(2,3.200),c:pris(['#ff8fb8','#ffc6dc']),f:'petale'}))})
    ;[['.d0',156,-184],['.d1',229,-201],['.d2',-160,-188],['.d3',-231,-203]].forEach(([c,x,y],i)=>{let t=2380+i*110
     bouge(c,[{translate:x+'px '+y+'px',scale:.1,opacity:0},{translate:x*.55+'px '+(y-46)+'px',scale:.8,opacity:1,offset:.4,easing:'ease-in'},{translate:'0 0',scale:1,opacity:1,offset:.82},{translate:'0 0',scale:'1.14 .84',opacity:1,offset:.9},{translate:'0 0',scale:1,opacity:1}],820,{t});apres(t+680,()=>note(440+i*90,.1,.045))})
    return 3400}},
  // 3 · Un coffre tremble, s’ouvre et lance une fontaine de pièces.
  {html:()=>svg(deg('s3c',['#4fb9e0','#a9e6ee','#fff3cc'])+deg('s3m',['#2f9fc4','#7fd9d8'])+deg('s3p',['#ffe7ae','#eebd74'])+deg('s3b',['#c8803f','#7f4527'])+deg('s3o',['#ffe37a','#e09a26'])+'<linearGradient id="s3l" x2="0" y1="1" y2="0"><stop stop-color="#fff0a0" stop-opacity=".95"/><stop offset="1" stop-color="#fff0a0" stop-opacity="0"/></linearGradient>'+halo('s3h','#ffe58a'),
    '<rect width="880" height="500" fill="url(#s3c)"/>'+rayons(730,70,1100,'#ffffff24',12,'lent124')+'<circle cx="730" cy="70" r="40" fill="#fff6cf"/>'+nuage(70,140,1.300)+nuage(420,50,1)+
    '<path fill="#8cc6a4" d="M560 262Q610 216 660 236Q720 200 790 262Z"/><rect y="258" width="880" height="140" fill="url(#s3m)"/><g class="vague124" stroke="#ffffffaa" stroke-width="3.500" stroke-linecap="round" fill="none"><path d="M60 290q22 -9 44 0t44 0M330 280q18 -7 36 0t36 0M640 296q22 -9 44 0t44 0"/><path d="M180 318q22 -9 44 0t44 0M500 316q22 -9 44 0t44 0M770 322q18 -7 36 0t36 0"/></g>'+
    '<path fill="#fff" opacity=".75" d="M0 352Q200 322 440 344T880 336V400H0Z"/><path fill="url(#s3p)" d="M0 362Q200 332 440 354T880 346V500H0Z"/><g transform="translate(806 372)"><path fill="none" stroke="#8a5a38" stroke-width="15" stroke-linecap="round" d="M0 40Q-18 -60 -4 -150"/>'+[-150,-110,-60,-20,20].map(r=>'<path transform="translate(-4 -150) rotate('+r+')" fill="#58ab56" '+trait+' d="M0 0Q50 -34 96 8Q46 -6 0 0Z"/>').join('')+'</g>'+
    '<g transform="translate(680 440)" '+trait+'><path fill="#ff9f8a" d="M0 -22L6 -7L22 -7L9 3L14 19L0 9L-14 19L-9 3L-22 -7L-6 -7Z"/></g><path fill="#fff3e0" '+trait+' d="M270 482q-22 -8 -14 -24q18 -14 36 2q4 18 -22 22Z"/>'+
    '<ellipse cx="440" cy="428" rx="140" ry="17" fill="#7f4527" opacity=".25"/><circle class="s3halo" cx="440" cy="300" r="210" fill="url(#s3h)"/><path class="s3rai" fill="url(#s3l)" d="M352 322L250 0H630L528 322Z"/>'+
    '<g class="s3coffre"><path fill="#5a2d1c" '+trait+' d="M342 330L350 300H530L538 330Z"/><path class="s3or" fill="url(#s3o)" '+trait+' d="M352 332Q370 304 398 312Q418 292 446 308Q474 294 494 312Q518 306 530 332Z"/><g class="s3couvercle"><path fill="url(#s3b)" '+trait+' d="M332 332V306Q336 252 392 250H488Q544 252 548 306V332Z"/><path fill="url(#s3o)" '+trait+' d="M366 254Q382 250 392 250V332H366ZM488 250Q500 250 514 254V332H488Z"/></g><path fill="url(#s3b)" '+trait+' d="M332 330H548V414Q548 424 538 424H342Q332 424 332 414Z"/><path fill="none" stroke="#5a2d1c" stroke-width="2.500" d="M334 362H546M334 392H546"/><path fill="url(#s3o)" '+trait+' d="M366 330H392V424H366ZM488 330H514V424H488ZM332 326H548V340H332Z"/><path class="s3serrure" fill="url(#s3o)" '+trait+' d="M422 322H458V352Q440 368 422 352Z"/><circle cx="440" cy="338" r="4.500" fill="#4b2a28"/></g>')+ami(130,356)+lot('pièces',60,440,446),
   joue(){
    for(let i=0;i<3;i++){let t=350+i*430,f=1+i*.6
     bouge('.s3coffre',[{rotate:'0deg',translate:'0 0'},{rotate:-2*f+'deg',translate:'0 '+-7*f+'px'},{rotate:2.200*f+'deg',translate:'0 '+-9*f+'px'},{rotate:-f+'deg',translate:'0 -2px'},{rotate:'0deg',translate:'0 0'}],300,{t})
     apres(t,()=>{note(150+i*45,.11,.07,95);jet(8+i*4,()=>({x:440+h(-110,110),y:424,vx:h(-90,90),vy:h(-90,-20),g:240,r:h(3,7),max:.7,c:'#f7dca2',o:.8}))})}
    bouge('.s3couvercle',[{transform:'scaleY(1)'},{transform:'scaleY(-.62)'}],480,{t:1660,e:RESSORT})
    bouge('.s3or',[{opacity:0},{opacity:1}],120,{t:1680});bouge('.s3serrure',[{opacity:1},{opacity:0,translate:'0 -40px'}],260,{t:1640})
    bouge('.s3rai',[{opacity:0,scale:'.3 0'},{opacity:1,scale:'1 1'}],620,{t:1700,e:GLISSE});bouge('.s3halo',[{opacity:0,scale:.2},{opacity:1,scale:1}],700,{t:1680})
    apres(1700,()=>{note(196,.4,.07,392);eclats(440,310,24,['#fff6c2','#ffd45e','#fff'],380)})
    for(let i=0;i<14;i++)apres(1760+i*95,()=>{jet(4,()=>({x:440+h(-50,50),y:310,vx:h(-300,300),vy:h(-560,-320),g:820,sol:h(424,476),r:h(9,13),max:h(2.200,3.200),vr:h(-9,9),c:pris(['#ffcf45','#f8be3a','#ffdc6a']),f:'piece'}));note(1250+(i%4)*165,.07,.028)})
    let n=racine.querySelector('.lot124 span'),t0=null;n.textContent='× 0'
    apres(1900,function compte(){t0??=performance.now();let v=Math.min(60,Math.round((performance.now()-t0)/1200*60));if(!n.isConnected)return;n.textContent='× '+v;if(v<60)apres(45,compte)})
    return 3350},fin(){let n=racine.querySelector('.lot124 span');if(n)n.textContent='× 60'},lot:1850},
  // 4 · Les carottes frémissent puis jaillissent de terre.
  {html:()=>svg(deg('s4c',['#79c8ea','#c9eedf','#fff2c4'])+deg('s4h',['#c2dc8c','#90c56d'])+deg('s4p',['#98cf5c','#5c9f49'])+deg('s4t',['#a56a42','#6b3c2b']),
    '<rect width="880" height="500" fill="url(#s4c)"/>'+nuage(60,150,1.300)+nuage(560,80,1.200)+nuage(730,30,.9,.7)+'<path fill="url(#s4h)" d="M0 290Q170 222 360 280Q560 216 880 286V500H0Z"/>'+
    '<g transform="translate(726 290) scale(1.500)"><path fill="#f3dfb8" '+trait+' d="M-34 0V-34H34V0Z"/><path fill="#d9573f" '+trait+' d="M-44 -30L0 -68L44 -30Z"/><path fill="#8a5a38" '+trait+' d="M-10 0V-22H10V0Z"/><path fill="#bfe7f0" '+trait+' d="M16 -24H27V-13H16Z"/></g>'+arbre(92,300,1.300)+arbre(600,296,.9)+
    '<g fill="#e8c58e" '+trait+'><path d="M-6 306H886V316H-6ZM-6 330H886V340H-6Z"/>'+Array.from({length:12},(_,i)=>'<path d="M'+(14+i*76)+' 352V296L'+(23+i*76)+' 286L'+(32+i*76)+' 296V352Z"/>').join('')+'</g>'+gazon('s4p','','',356)+
    '<g '+trait+'><path fill="url(#s4t)" d="M232 404Q262 378 292 402Q320 378 350 402Q400 372 450 402Q490 378 530 402Q560 378 590 402Q620 378 654 404Q690 446 640 460H248Q196 446 232 404Z"/></g><path fill="none" stroke="#5a3023" stroke-width="3" stroke-linecap="round" opacity=".5" d="M262 430h54M352 438h70M470 428h48M566 440h56"/>')+
    [330,480].map((x,i)=>'<div class="trou124">'+a(x,276,124,supply('Carotte'),'s4c c'+i)+'</div>').join('')+[242,296,436,578,626].map((x,i)=>a(x-29,i===2?344:348,58,supply('Graine'),'s4g')).join('')+ami(96,352)+lot('Graine',5,330,438)+lot('Carotte',2,560,438),
   joue(){
    for(let i=0;i<2;i++){let t=350+i*950,x=392+i*150
     bouge('.c'+i,[{translate:'0 104px',rotate:'0deg'},{translate:'0 100px',rotate:'-7deg'},{translate:'0 98px',rotate:'7deg'},{translate:'0 92px',rotate:'-8deg'},{translate:'0 88px',rotate:'8deg'},{translate:'0 84px',rotate:'0deg'}],620,{t,e:'linear'})
     bouge('.c'+i,[{translate:'0 84px',rotate:'0deg'},{translate:'0 -120px',rotate:'200deg',offset:.45,easing:'ease-in'},{translate:'0 0',rotate:'360deg',offset:.84},{translate:'0 -16px',rotate:'366deg',offset:.92},{translate:'0 0',rotate:'360deg'}],880,{t:t+620,e:'cubic-bezier(.2,.7,.4,1)'})
     for(let k=0;k<3;k++)apres(t+k*190,()=>{note(130+k*25,.08,.05,100);jet(5,()=>({x:x+h(-30,30),y:402,vx:h(-60,60),vy:h(-120,-40),g:480,r:h(3,5),max:.6,c:pris(['#8d5a3d','#6b3c2b'])}))})
     apres(t+640,()=>{note(300,.26,.07,900);jet(24,()=>({x:x+h(-24,24),y:398,vx:h(-210,210),vy:h(-420,-140),g:760,r:h(3,8),max:1.100,c:pris(['#8d5a3d','#6b3c2b','#b98055','#7fbf57'])}))});apres(t+1360,()=>note(500,.1,.05,360))}
    bouge('.s4g',[{opacity:0,scale:'.4 0'},{opacity:1,scale:'.85 1.3',offset:.6},{opacity:1,scale:'1 1'}],480,{t:2700,pas:110,e:'ease-out'});air([[0,523,.12],[110,587,.12],[220,659,.12],[330,784,.12],[440,1047,.24]],2720)
    source(.5,()=>({x:h(0,L),y:h(40,260),vx:h(-24,24),vy:h(-6,10),onde:40,max:5,r:h(5,8),vr:h(6,9),c:pris(['#fff','#ffe27a','#ffb3cf']),f:'petale'}))
    return 3650}},
  // 5 · Dans la grotte, une géode se fend en trois battements de lumière.
  {html:()=>svg(deg('s5c',['#15193f','#2b2f6b','#3b4a86'])+deg('s5r',['#8d93b5','#4c5178'])+deg('s5s',['#3a3f70','#1c2047'])+deg('s5i',['#c8fff4','#8b6fe0'])+halo('s5h','#9ff5ee',.9)+halo('s5v','#b58cff',.55),
    '<rect width="880" height="500" fill="url(#s5c)"/><circle cx="130" cy="300" r="200" fill="url(#s5v)"/><circle cx="780" cy="240" r="210" fill="url(#s5v)"/><path fill="#1a1e48" d="M0 0H880V60L842 150L806 70L760 118L716 44L660 92L610 30L540 66L470 24L400 58L330 22L268 88L212 40L160 130L112 54L60 170L0 90Z"/>'+etoiles(26,320)+
    [[70,400,1.200,'#5cd6e0'],[150,420,.8,'#a77cf0'],[800,396,1.300,'#a77cf0'],[720,416,.8,'#5cd6e0'],[250,404,.6,'#5cd6e0']].map(([x,y,s,c],i)=>'<g class="scintille124" style="--d:'+(3+i*.4)+'s;--b:.65" transform="translate('+x+' '+y+') scale('+s+')"><path fill="'+c+'" d="M-24 0L-16 -50L-6 0ZM-8 0L4 -78L18 0ZM14 0L30 -44L34 0Z"/><path fill="#fff" opacity=".4" d="M-8 0L4 -78L5 0Z"/></g>').join('')+
    '<path fill="url(#s5s)" d="M0 392Q160 356 320 392T640 386T880 380V500H0Z"/><ellipse cx="440" cy="424" rx="170" ry="20" fill="#0c0f2c" opacity=".5"/><circle class="s5halo" cx="440" cy="300" r="260" fill="url(#s5h)"/><g class="s5rais">'+rayons(440,300,1000,'#b8fff52e',14)+'</g>'+
    '<g class="s5moitie g"><path fill="url(#s5r)" '+trait+' d="M446 190Q372 176 326 236Q290 300 316 368Q340 420 420 426L446 404L424 372L452 338L426 300L450 262L432 226Z"/><path class="s5dedans" fill="url(#s5i)" stroke="#e9fffb" stroke-width="2" d="M430 214Q376 216 350 262Q328 310 348 358Q366 398 412 406L432 392L408 368L434 338L410 300L432 262L416 228Z"/><path fill="#fff" opacity=".22" d="M340 258Q360 214 400 206Q360 238 352 290Z"/></g>'+
    '<g class="s5moitie d"><path fill="url(#s5r)" '+trait+' d="M446 190Q520 180 556 238Q590 300 562 370Q536 424 420 426L446 404L424 372L452 338L426 300L450 262L432 226Z"/><path class="s5dedans" fill="url(#s5i)" stroke="#e9fffb" stroke-width="2" d="M462 214Q512 220 532 264Q552 312 530 358Q512 396 456 406L466 394L444 370L472 338L446 300L470 262L454 228Z"/></g>'+
    ['M432 226L450 262L426 300','M426 300L452 338L424 372L446 404','M450 262L494 246M426 300L372 312L352 296M452 338L508 352L522 338M424 372L384 384'].map((d,i)=>'<path class="s5fente f'+i+'" fill="none" stroke="#d8fffa" stroke-width="'+(i===2?5:7)+'" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100 200" d="'+d+'"/>').join(''))+
    a(318,218,130,supply('Cristal'),'s5x x0')+a(432,218,130,supply('Cristal'),'s5x x1')+ami(96,352)+lot('Cristal',2,440,438),
   joue(){
    bouge('.s5dedans',[{opacity:0},{opacity:1}],200,{t:1850});bouge('.s5rais',[{opacity:0},{opacity:1}],700,{t:1900})
    for(let i=0;i<3;i++){let t=350+i*500
     bouge('.f'+i,[{strokeDashoffset:101,opacity:1},{strokeDashoffset:0,opacity:1}],300,{t});bouge('.f'+i,[{opacity:1},{opacity:0}],180,{t:1860})
     bouge('.s5moitie',[{translate:'0 0'},{translate:'-4px 1px'},{translate:'5px -2px'},{translate:'-3px 0'},{translate:'0 0'}],240,{t})
     apres(t,()=>{note(170+i*70,.12,.08,90);note(1300+i*300,.4,.03);eclats(440,300,8+i*5,['#d8fffa','#b58cff','#fff'],180+i*60);jet(8,()=>({x:440+h(-60,60),y:h(240,380),vx:h(-120,120),vy:h(-90,40),g:620,r:h(2,5),max:.8,c:pris(['#8d93b5','#4c5178'])}))})}
    bouge('.s5halo',[{opacity:0,scale:.2},{opacity:.35,scale:.5,offset:.55},{opacity:1,scale:1.120,offset:.85},{opacity:.85,scale:1}],2000,{t:350})
    bouge('.s5moitie.g',[{translate:'0 0',rotate:'0deg'},{translate:'-96px 22px',rotate:'-20deg'}],760,{t:1850,e:RESSORT});bouge('.s5moitie.d',[{translate:'0 0',rotate:'0deg'},{translate:'96px 22px',rotate:'20deg'}],760,{t:1850,e:RESSORT})
    bouge('.s5x',[{opacity:0,scale:.2,translate:'0 90px'},{opacity:1,scale:1,translate:'0 0'}],900,{t:1950,pas:180,e:RESSORT})
    apres(1860,()=>{note(110,.5,.09,55);air([[60,1047,.5],[180,1319,.5],[300,1568,.6],[460,2093,.8,.035]]);eclats(440,300,46,['#d8fffa','#9ff5ee','#c8a8ff','#fff'],460)})
    source(.1,()=>({x:440+h(-190,190),y:h(180,420),vy:h(-50,-18),onde:12,max:h(1.200,2.400),r:h(4,10),c:pris(['#d8fffa','#c8a8ff']),f:'eclat'}))
    return 3250}},
  // 6 · Une montgolfière livre un colis au coucher du soleil, sous un feu d’artifice.
  {html:()=>svg(deg('s6c',['#3a2f72','#a5538c','#f58a6c','#ffd08a'])+deg('s6h',['#8a5a80','#5e4272'])+deg('s6p',['#6d7a55','#3c5148'])+deg('s6b',['#e0a566','#a8683a'])+halo('s6s','#ffe6a0'),
    '<rect width="880" height="500" fill="url(#s6c)"/>'+etoiles(34,170)+'<circle cx="440" cy="330" r="280" fill="url(#s6s)"/><circle cx="440" cy="326" r="58" fill="#fff0bd"/>'+nuage(60,190,1.500,.45,'#ffc2a8')+nuage(660,170,1.700,.45,'#ffb0a0')+
    '<path fill="url(#s6h)" d="M0 340Q120 252 250 318Q380 262 500 326Q660 246 880 326V500H0Z"/>'+sapin(70,384,1.400,'#54486c','#40365c')+sapin(120,392,1,'#54486c','#40365c')+sapin(820,380,1.500,'#54486c','#40365c')+sapin(764,390,1,'#54486c','#40365c')+gazon('s6p','','',376))+
    '<svg class="s6ballon" viewBox="0 0 220 280" style="left:330px;top:-14px;width:220px;height:280px"><g '+trait+'><path fill="#f3694f" d="M110 6C40 6 10 58 14 104C18 150 66 178 84 204H136C154 178 202 150 206 104C210 58 180 6 110 6Z"/><path fill="#ffd87a" d="M110 6C72 20 54 60 58 106C62 150 84 178 94 204H126C136 178 158 150 162 106C166 60 148 20 110 6Z"/><path fill="#f3694f" d="M110 6C96 30 90 66 91 106C92 150 100 178 104 204H116C120 178 128 150 129 106C130 66 124 30 110 6Z"/><path fill="none" d="M86 206L92 236M134 206L128 236"/><path fill="#b87a42" d="M88 234H132L127 268Q110 274 93 268Z"/><path fill="#e0a566" d="M84 230H136V240H84Z"/></g><path fill="#fff" opacity=".35" d="M40 60Q54 26 84 20Q56 48 52 96Q36 84 40 60Z"/></svg>'+
    '<div class="s6caisse"><svg class="s6voile" viewBox="0 0 150 90"><g '+trait+'><path fill="#7fd0c0" d="M6 56Q14 8 75 6Q136 8 144 56Q126 44 110 56Q92 44 75 56Q58 44 40 56Q24 44 6 56Z"/><path fill="none" stroke-width="1.800" d="M6 56L62 90M40 56L68 90M110 56L82 90M144 56L88 90"/></g></svg><svg viewBox="0 0 110 96"><g '+trait+'><path fill="#c98a4b" d="M8 14H102V90H8Z"/><path fill="#e0a566" d="M4 6H106V24H4Z"/><path fill="#ef6f8c" d="M46 6H64V90H46Z"/><path fill="#ff9eb2" d="M55 8Q30 -12 26 4Q28 14 55 8Q82 14 84 4Q80 -12 55 8Z"/></g></svg></div>'+
    [246,322,398,474,550].map((x,i)=>a(x,i%2?326:310,84,supply('Cocon'),'s6o')).join('')+ami(96,352)+lot('Cocon',5,350,438)+lot('pièces',40,554,438),
   joue(){
    bouge('.s6ballon',[{translate:'-240px -330px',rotate:'-6deg'},{translate:'0 0',rotate:'3deg',offset:.8},{translate:'0 6px',rotate:'0deg'}],1700,{e:'cubic-bezier(.25,.6,.4,1)'});air([[0,392,.3,.03],[350,494,.3,.03],[700,587,.4,.03]],200)
    bouge('.s6caisse',[{translate:'0 -190px',scale:.3,opacity:0},{translate:'0 -170px',scale:.7,opacity:1,offset:.15},{translate:'-14px -80px',rotate:'-6deg',scale:1,opacity:1,offset:.55},{translate:'0 0',rotate:'0deg',scale:1,opacity:1}],1100,{t:1450,e:'linear'})
    bouge('.s6voile',[{opacity:1,scale:'1 1'},{opacity:0,scale:'1.3 .3',translate:'0 40px'}],300,{t:2550})
    bouge('.s6caisse>svg:last-child',[{scale:'1 1'},{scale:'1.18 .76'},{scale:'.94 1.1'},{scale:'1.3 1.3',opacity:1},{scale:'1.9 1.9',opacity:0}],620,{t:2540})
    apres(2550,()=>note(150,.16,.08,80));apres(2940,()=>{note(240,.3,.07,720);confettis(440,360,70);jet(26,()=>({x:440+h(-20,20),y:350,vx:h(-260,260),vy:h(-520,-260),g:820,sol:h(412,470),r:h(8,12),max:h(2,3),vr:h(-9,9),c:'#ffcf45',f:'piece'}))})
    $$('.s6o').forEach((e,i)=>{let x=(2-i)*76;bouge(e,[{opacity:0,translate:x+'px 20px',scale:.2},{opacity:1,translate:x*.5+'px -110px',scale:.9,offset:.45,easing:'ease-in'},{opacity:1,translate:'0 0',scale:1,offset:.82},{opacity:1,translate:'0 0',scale:'1.16 .82',offset:.9},{opacity:1,translate:'0 0',scale:1}],820,{t:2930+i*55})})
    bouge('.s6ballon',[{translate:'0 6px',rotate:'0deg'},{translate:'40px -46px',rotate:'3deg'}],1800,{t:2900,e:'ease-in-out'})
    const fusee=(t,x,y,c)=>{apres(t,()=>{note(300,.4,.025,1100);jet(1,()=>({x,y:390,vy:-(390-y)/.45,max:.45,r:4,c:'#fff3c0',f:'trainee'}))});apres(t+440,()=>{note(120,.35,.05,60);jet(44,i=>{let q=i*Math.PI/22,w=i%2?250:165;return {x,y,vx:Math.cos(q)*w,vy:Math.sin(q)*w,g:70,air:1.700,r:h(6,11),max:h(1,1.700),c:pris(c),f:'eclat'}})})}
    fusee(3000,190,120,['#ff9ec4','#fff']);fusee(3350,700,100,['#9ff5ee','#fff']);fusee(3750,250,80,['#ffe27a','#ffb05e']);fusee(4150,640,150,['#c8a8ff','#ff9ec4'])
    return 3950}},
  // 7 · Une étoile tombe, et la créature brillante apparaît dans sa lumière.
  {html:()=>{let v=Math.max(0,S.promis96??vedette96id);return svg(deg('s7c',['#0d1038','#1e2362','#41408c','#8a5f9f'])+deg('s7h',['#2f3a78','#222a5c'])+deg('s7p',['#2f5a63','#1b3547'])+halo('s7o','#fff0b4')+halo('s7m','#cfd6ff',.6),
    '<rect width="880" height="500" fill="url(#s7c)"/>'+etoiles(110,330)+'<circle cx="740" cy="84" r="92" fill="url(#s7m)"/><circle cx="740" cy="84" r="34" fill="#fff6da"/><circle cx="730" cy="76" r="6" fill="#ecdcb4"/><circle cx="750" cy="94" r="8" fill="#ecdcb4"/>'+
    '<path fill="url(#s7h)" d="M0 350Q160 270 300 330Q460 280 600 336Q740 280 880 332V500H0Z"/>'+sapin(60,390,1.500,'#2a4a68','#1e3853')+sapin(112,398,1.050,'#2a4a68','#1e3853')+sapin(826,386,1.600,'#2a4a68','#1e3853')+sapin(766,394,1.050,'#2a4a68','#1e3853')+gazon('s7p')+
    '<circle class="s7halo" cx="440" cy="268" r="270" fill="url(#s7o)"/><g class="s7rais">'+rayons(440,268,1000,'#fff0b42e',16)+'</g><ellipse class="s7halo" cx="440" cy="404" rx="190" ry="30" fill="url(#s7o)"/>')+
    '<svg class="s7etoile" viewBox="-50 -50 100 100"><path fill="#ffe27a" '+trait+' d="M0 -42L12 -14L42 -11L19 9L26 39L0 23L-26 39L-19 9L-42 -11L-12 -14Z"/></svg><div class="s7ombre">'+portrait({i:v,rare:true},210)+'</div><div class="s7flash"></div>'+ami(118,352)+
    '<div class="lot124 mot124" style="left:440px;top:432px"><b>'+names[v]+' t’attend</b><span>'+spots[v].split(' · ')[0]+'</span></div>'},
   joue(){
    for(let i=0;i<7;i++)apres(100+i*230,()=>{jet(1,()=>({x:h(120,L),y:h(-20,120),vx:h(-620,-420),vy:h(190,280),max:.75,r:2.600,c:'#fff',f:'trainee'}));note(1400+h(500),.12,.014,900)})
    bouge('.s7etoile',[{translate:'470px -330px',scale:.3,rotate:'0deg',opacity:0},{translate:'380px -270px',scale:.4,opacity:1,offset:.12},{translate:'0 0',scale:1.250,rotate:'720deg',opacity:1}],1300,{t:1150,e:'cubic-bezier(.45,0,.75,.8)'})
    for(let i=0;i<20;i++)apres(1250+i*58,()=>{let k=((i*58+100)/1300)**1.900;eclats(440+470*(1-k),268-330*(1-k),3,['#fff6c2','#ffe27a'],70)})
    apres(1200,()=>note(1500,1.150,.035,330))
    bouge('.s7etoile',[{opacity:1,scale:1.250},{opacity:0,scale:4}],280,{t:2450})
    bouge('.s7flash',[{opacity:0},{opacity:1,offset:.25},{opacity:0}],900,{t:2400});bouge('.s7halo',[{opacity:0,scale:.1},{opacity:1,scale:1}],700,{t:2480,e:GLISSE});bouge('.s7rais',[{opacity:0},{opacity:1}],900,{t:2500})
    apres(2440,()=>{note(90,.6,.09,45);eclats(440,268,60,['#fff','#ffe27a','#ffd0e4'],560)})
    // D’abord une silhouette de lumière, puis la vraie robe.
    bouge('.s7ombre',[{opacity:0,scale:.3,filter:'saturate(0) brightness(14)'},{opacity:1,scale:1,filter:'saturate(0) brightness(14)',offset:.35},{scale:.96,filter:'saturate(0) brightness(14)',offset:.7},{opacity:1,scale:1.120,filter:'saturate(1) brightness(1.7)',offset:.86},{opacity:1,scale:1,filter:'saturate(1) brightness(1)'}],1500,{t:2520})
    let v=Math.max(0,S.promis96??vedette96id)
    apres(3700,()=>{sons99.cri({i:v,rare:true});confettis(440,300,90);eclats(440,268,34,['#fff','#ffe27a'],420);air([[0,523,.2],[120,659,.2],[240,784,.2],[360,1047,.6]])})
    bouge('.s7ombre>*',[{translate:'0 0',scale:'1 1'},{translate:'0 -30px',scale:'.97 1.04'},{translate:'0 0',scale:'1.05 .95'},{translate:'0 0',scale:'1 1'}],620,{t:4050,n:2})
    source(.09,()=>({x:440+h(-170,170),y:h(120,400),vy:h(-44,-14),max:h(1,2.200),r:h(4,10),c:pris(['#fff','#ffe27a','#ffd0e4']),f:'eclat'}))
    return 4300}}
 ]

 // Le cadeau est donné dès le clic : fermer ou passer l’animation ne fait rien perdre.
 function recevoir(jour){
  if(!racine||racine.dataset.pas!=='pret')return
  if(!pret96())return closeUI()
  racine.dataset.pas='scene';donner96()
  jouer(jour)
 }
 function jouer(jour){
  arreter();sources=[]
  let s=scenes[jour],zone=racine.querySelector('.scene124'),pied=racine.querySelector('.pied124'),titre=racine.querySelector('.titre124'),[x,y]=ARRETS[jour]
  zone.innerHTML=s.html();zone.hidden=false
  titre.innerHTML='<small>CADEAU DU JOUR · JOUR '+(jour+1)+'</small><h2>'+NOMS[jour]+'</h2>';titre.classList.toggle('clair124',jour>3)
  pied.innerHTML='<div class="tampons124" role="img" aria-label="Jour '+(jour+1)+' sur 7">'+ARRETS.map((_,i)=>'<i class="'+(i<=jour?'fait124':'')+(i===jour?' neuf124':'')+'">'+(i<=jour?coche:i+1)+'</i>').join('')+'</div><button type="button">Passer</button>'
  let b=pied.querySelector('button');b.focus({preventScroll:true})
  const terminer=()=>{
   if(racine.dataset.pas!=='scene')return
   racine.dataset.pas='fin';b.textContent='Continuer';b.className='green'
   if(!doux()){b.animate([{scale:.8},{scale:1}],{duration:380,easing:RESSORT})
    pied.querySelector('.neuf124').animate([{opacity:0,scale:3,rotate:'-30deg'},{opacity:1,scale:.88,rotate:'0deg',offset:.7},{opacity:1,scale:1}],{duration:420,easing:'ease-in'})}
   pied.classList.add('recu124');note(190,.1,.07,110)
  }
  // Passer : tout se pose à sa place finale.
  fini=()=>{minuteurs.forEach(clearTimeout);minuteurs=[];for(let m of mouvements)if(m.effect.getTiming().iterations!==Infinity)m.finish();s.fin?.();terminer()}
  b.onclick=()=>racine.dataset.pas==='scene'?fini():closeUI()
  zone.onclick=()=>{if(racine.dataset.pas==='scene')fini()}
  if(doux())return s.fin?.(),terminer()
  grains=[]
  zone.animate([{clipPath:'circle(40px at '+x+'px '+(y-38)+'px)'},{clipPath:'circle(1000px at '+x+'px '+(y-38)+'px)'}],{duration:760,easing:'cubic-bezier(.5,0,.3,1)'})
  titre.animate([{opacity:0,translate:'0 -14px'},{opacity:1,translate:'0 0'}],{duration:500,delay:260,easing:GLISSE,fill:'backwards'})
  air([[0,392,.14],[90,523,.14],[180,659,.22]])
  let duree=s.joue(),lots=s.lot??duree-450
  surgit('.lot124',lots,140);saute(duree-350,3);air([[0,659,.16],[110,784,.16],[220,1047,.4]],duree-420);apres(duree-300,()=>sons99.cri(S.team[0]));apres(duree+250,terminer)
 }
 return {ouvrir,recevoir,noms:NOMS,scenes}
})()
