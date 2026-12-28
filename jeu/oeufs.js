// Œufs : nids du jour, nurserie de Lise, couveuse et éclosion.
const oeufs103=(()=>{
 const PLACES=3,exclus=[12,14,15,16,17],pas={nid:450,pension:700},region103=['Bois des lanternes','Pics de givre','Port Corail','Ruines du soleil']
 const couvee=()=>S.oeufs??=[]
 const espece=t=>{let l=names.map((_,i)=>i).filter(i=>i<40&&!exclus.includes(i)&&(t<0||arts74.type({i})===t));return l[Math.floor(Math.random()*l.length)]??0}
 const pret=o=>o.fait>=o.pas,type=o=>arts74.type({i:o.i})
 const dessin=(o,taille=64,fente=0)=>coquille105.photo(o,taille,fente)
 function ajoute(i,rare,sorte){
  if(couvee().length>=PLACES){msg('Ta couveuse est pleine. Fais d’abord éclore un œuf.');return null}
  let o={i,rare,pas:pas[sorte],fait:0};couvee().push(o);save();sons99.air('trouve')
  fete92('Un œuf !','Élément '+arts74.noms[type(o)],'<div class="vedette92">'+dessin(o,96)+'</div><em>Promène-toi : il éclora en route.</em>',3800)
  astuce('oeuf103','Un œuf avance quand tu marches, même à vélo ou sur le dos de ton compagnon. Touche <kbd>N</kbd> pour le regarder.')
  return o
 }
 // --- Nids : deux par vraie journée, à des endroits tirés de la date.
 const decor=group(world);let nids=[],jourNid=''
 const jour=()=>{let t=S.nids;return t?.date===date96()?t:S.nids={date:date96(),pris:[]}}
 function semer(){
  let d=date96();if(jourNid===d||room>=0||isle18(pos.x,pos.z)>=0)return;jourNid=d
  for(let v of nids)retirer(v);nids=[]
  let g=[...d].reduce((n,c)=>(n*31+c.charCodeAt(0))%2147483647,7),alea=()=>(g=g*48271%2147483647)/2147483647,quand=Math.floor(Date.parse(d+'T12:00:00Z')/864e5)
  for(let k=0;k<2;k++){let r=(quand+k*2+(quand>>2))%4,[bx,bz]=bases[r]
   for(let n=0;n<90;n++){let x=bx+(alea()-.5)*20,z=bz+(alea()-.5)*20
    if(region(x,z)!==r||!free(x,z)||![[.7,0],[-.7,0],[0,.7],[0,-.7]].every(([u,v])=>free(x+u,z+v))||items.some(q=>dist(q.x,q.z,x,z)<2.4)||!pathTo(x,z,.8,3,3.4).length)continue
    let v={k,r,x,z,t:Math.floor(alea()*8)};nids.push(v);montrer(v);break}}
 }
 function montrer(v){
  if(jour().pris.includes(v.k))return
  let g=v.g=group(decor,v.x,high(v.x,v.z),v.z);coquille105.nid(g,.92);v.o={i:espece(v.t),rare:Math.random()<1/14};let m=coquille105.oeuf(g,{i:v.o.i},.62);m.position.y=.1;m.rotation.set(.12,1,.1)
  v.q=item(v.x,v.z,'Regarder dans le nid',()=>{if(couvee().length>=PLACES)return msg('Ta couveuse est pleine. Reviens quand un œuf aura éclos.');let o=ajoute(v.o.i,v.o.rare,'nid');if(o){jour().pris.push(v.k);retirer(v);save()}},null,1.7)
 }
 function retirer(v){v.g?.traverse(m=>{if(m.isInstancedMesh)m.dispose()});v.g?.removeFromParent();v.g=null;let i=items.indexOf(v.q);if(i>=0)items.splice(i,1);if(near===v.q)near=null;v.q=null}
 // --- Nurserie : deux amis se rencontrent, un œuf attend au retour. Les parents restent avec toi.
 const DUREE=600,PRIX=30
 function nurserie(){
  let p=S.pension,reste=p?Math.ceil((p.fin-S.clock)/3):0
  lieu94('La nurserie de Lise','FERME DE LISE','Deux amis qui se plaisent, un nid bien chaud, et parfois… un œuf ! Les parents restent avec toi.',[
   p?[dessin({i:p.i},40),reste>0?'Un œuf se prépare':'L’œuf est prêt !',reste>0?names[p.a]+' et '+names[p.b]+' · encore '+Math.floor(reste/60)+' min '+String(reste%60).padStart(2,'0'):'Prends-en bien soin',()=>{if(p.fin>S.clock)return;let o=ajoute(p.i,p.rare,'pension');if(o){delete S.pension;save();closeUI()}},'fort94',reste>0?'Encore '+Math.floor(reste/60)+' min '+String(reste%60).padStart(2,'0')+' de jeu':'']
   :['Baie Lune','Présenter deux amis',PRIX+' pièces · 40 ♥ chacun',()=>choisir(),'fort94',tous92().filter(ok).length<2?'Il te faut deux compagnons à 40 ♥':''],
   ['menu1','Ma couveuse',couvee().length+' œuf'+(couvee().length>1?'s':'')+' sur '+PLACES,couveuse],
   ['menu3','Discuter avec Lise','Ses demandes et ses histoires',()=>talk(0)]
  ],'<div class="bas94">'+btn('Fermer',closeUI)+'</div>','#b4673a')
 }
 const ok=a=>(a.aff||0)>=40&&!exclus.includes(a.i)
 function choisir(premier=null){
  let l=tous92().filter(a=>ok(a)&&a!==premier)
  lieu94(premier?'Et pour '+title(premier)+' ?':'Qui veux-tu présenter ?','LA NURSERIE','L’œuf tient de l’un des parents. Avec deux éléments identiques, une surprise est possible. Un parent brillant aide à obtenir un petit brillant.',l.map(a=>[portrait(a,44),title(a),arts74.noms[arts74.type(a)]+' · niveau '+a.l+' · ♥ '+(a.aff||0),()=>premier?marier(premier,a):choisir(a)]),'<div class="bas94">'+btn('Retour',premier?()=>choisir():nurserie)+'</div>','#b4673a')
 }
 function marier(a,b){
  if(S.pension)return nurserie();if(S.money<PRIX)return msg('Il te manque '+(PRIX-S.money)+' pièces.')
  S.money-=PRIX;let t=arts74.type(a),i=t===arts74.type(b)&&Math.random()<.35?espece(t):Math.random()<.5?a.i:b.i
  S.pension={a:a.i,b:b.i,i,rare:Math.random()<(a.rare&&b.rare?1/3:a.rare||b.rare?1/6:1/16),fin:S.clock+DUREE};save();barUpdate();sons99.cri(a);sons99.cri(b,false,.5);nurserie()
 }
 // --- Couveuse
 function couveuse(){
  let l=couvee(),pris=jour().pris,reste=nids.filter(v=>!pris.includes(v.k))
  show('','<div class="tete90 tete94" style="--fond:#b4673a"><div><small>TOUCHE N</small><h2>Ma couveuse</h2></div></div><div class="oeufs103">'+Array.from({length:PLACES},(_,k)=>{let o=l[k];return o?'<div class="'+(pret(o)?'pret103':'')+'">'+dessin(o,92,pret(o)?2:0)+'<b>'+arts74.signes[type(o)]+' '+arts74.noms[type(o)]+'</b>'+(pret(o)?btn('Faire éclore',()=>eclore(o),'green'):'<div class="jauge93"><i style="width:'+100*o.fait/o.pas+'%"></i></div><small>encore '+Math.ceil(o.pas-o.fait)+' m</small>')+'</div>':'<div class="vide103"><span>＋</span><small>Place libre</small></div>'}).join('')+'</div><p class="dit90">'+(reste.length?'Nid'+(reste.length>1?'s':'')+' du jour : '+reste.map(v=>'<b>'+region103[v.r]+'</b>').join(' et ')+'. ':'Les nids du jour sont vides. De nouveaux œufs arrivent demain. ')+(S.pension?'Un œuf se prépare aussi chez Lise.':'Lise peut aussi présenter deux de tes amis, à la ferme.')+'</p><div class="bas94">'+btn('Fermer',closeUI)+'</div>','boutique90 lieu94')
 }
 let ecran=null
 function eclore(o){
  if(!couvee().includes(o))return
  show('','<div class="eclot103"><small id="sur105">ÇA BOUGE LÀ-DEDANS…</small><button id="oeuf105" aria-label="Taper sur la coquille"><canvas></canvas></button><div id="bas105"><p>Tapote la coquille pour l’aider à sortir.</p><div class="coups105"><i></i><i></i><i></i></div></div></div>','boutique90 livre100')
  let b=$('oeuf105'),mots=['','Encore un peu…','Ça craque de partout !','Il arrive !']
  ecran=coquille105.scene(b.querySelector('canvas'),o,()=>naitre(o))
  b.onclick=()=>{let n=ecran.taper();$('bas105').querySelector('p').textContent=mots[n];document.querySelectorAll('.coups105 i').forEach((v,k)=>v.classList.toggle('la105',k<n));if(n===3)$('panel').querySelector('#close')?.remove()}
  b.focus()
 }
 function naitre(o){
  let l=couvee(),j=l.indexOf(o);if(j<0)return;l.splice(j,1)
  let a=creature(o.i,3,!!o.rare),neuf=!S.seen[o.i],ou=S.team.length<5?S.team:S.box;a.aff=30;a.hp=max(a);ou.push(a);S.seen[o.i]=Math.max(S.seen[o.i]||0,o.rare?2:1);S.eclos=(S.eclos||0)+1;save();barUpdate()
  setTimeout(()=>sons99.cri(a),260)
  let b=$('bas105');if(!b)return
  $('sur105').textContent=o.rare?'✨ UN BRILLANT !':neuf?'NOUVELLE ESPÈCE !':'BIENVENUE !';$('oeuf105').onclick=()=>sons99.cri(a)
  b.className='ne105';b.innerHTML='<h2>'+title(a)+'</h2><p>'+badge(a)+' '+(ou===S.team?'rejoint ton équipe':'t’attend dans ta réserve')+' · ♥ 30</p><div class="bas94">'+btn('Bienvenue !',closeUI,'green')+btn('Lui donner un surnom',()=>surnom(a))+'</div>'
 }
 function surnom(a){
  show('Un surnom pour '+names[a.i],'<p>14 lettres au maximum.</p><input id="surnom99" maxlength="14" autocomplete="off" aria-label="Surnom">'+btn('Valider',()=>{let v=propre99($('surnom99').value);if(v)a.nom=v;save();barUpdate();closeUI();if(v)msg('Bienvenue, '+title(a)+' !')},'green')+btn('Plus tard',closeUI),'nom99');$('surnom99').focus()
 }
 // --- La marche fait avancer les œufs.
 let der=null,pastille=document.createElement('button');pastille.id='pastille103';pastille.hidden=true;pastille.title='Ma couveuse · N';pastille.onclick=()=>{if($('veil').hidden&&!battle)couveuse()};$('hud').append(pastille)
 let cle='',cumul=0
 boucles99.push(dt=>{
  if(!S.name||intro)return
  if(room<0&&!battle&&!flight18&&!run17){let d=der?dist(pos.x,pos.z,...der):0;der=[pos.x,pos.z];if(d>0&&d<1.2&&S.oeufs?.length){for(let o of S.oeufs)if(!pret(o)){o.fait=Math.min(o.pas,o.fait+d);if(pret(o)){sons99.air('histoire');msg('Un œuf est prêt à éclore ! · N');save()}}}}else der=null
  if((cumul+=dt)<.5)return;cumul=0
  let l=S.oeufs||[],b=l.reduce((m,o)=>Math.max(m,o.fait/o.pas),0),k=l.length?l.length+'-'+Math.floor(b*100):'';if(k!==cle){cle=k;pastille.hidden=!l.length;if(l.length){let o=l.reduce((m,v)=>v.fait/v.pas>m.fait/m.pas?v:m);pastille.innerHTML=dessin(o,24,b>=1?1:0)+'<span>'+(b>=1?'Prêt !':Math.floor(b*100)+' %')+'</span>';pastille.classList.toggle('pret103',b>=1)}}
 })
 setInterval(()=>{if(S.name&&!intro&&!S.guide&&!battle&&!flight18)semer()},1500)
 window.addEventListener('keydown',e=>{if(e.key.toLowerCase()!=='n'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,textarea,select')||!$('veil').hidden||!S.name||S.guide||intro||battle||placing||flight18||rowing48||run17||cast||document.body.classList.contains('taking39'))return;couveuse()})
 return {couveuse,nurserie,ajoute,espece,eclore,dessin,get nids(){return nids},reste:()=>nids.filter(v=>!jour().pris.includes(v.k)),region103}
})()
