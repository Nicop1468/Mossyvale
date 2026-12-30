// Lance le vrai jeu dans un navigateur sans écran et joue un petit moment :
// nouvelle partie, marche, menus, tous les intérieurs, un combat, puis reprise de la partie gardée.
// La moindre erreur rencontrée en route fait échouer l’essai.
// Usage : npm i --no-save playwright-core, puis node outils/essai.cjs   (Chrome doit être installé ;
//         CHROME=/chemin/vers/chrome pour en choisir un autre, CAPTURE=image.png pour voir l’écran où l’essai se bloque)
// Rien ne part en ligne : tout ce qui sort de l’ordinateur est bloqué, la base des joueurs comprise.
const fs=require('fs'),path=require('path'),http=require('http'),{chromium}=require('playwright-core')
const R=path.join(__dirname,'..'),TYPES={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp'}
const serveur=http.createServer((q,r)=>{
 let f=path.join(R,decodeURIComponent(new URL(q.url,'http://x').pathname));if(f.endsWith(path.sep))f+='index.html'
 fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':TYPES[path.extname(f)]||'application/octet-stream'});r.end(d)})
})
const debut=Date.now(),erreurs=new Map();let etape='ouverture de la page',page
function noter(t){t=etape+' : '+t;if(!erreurs.has(t))console.log('ERREUR  '+t);erreurs.set(t,1)}
async function faire(nom,f){etape=nom;let t=Date.now();await f();console.log('ok  '+nom+'  ('+((Date.now()-t)/1000).toFixed(1)+' s)')}
// Sans carte graphique, dessiner une image prend plus d’une seconde. Le jeu continue donc de tourner normalement,
// mais ne dessine que lorsqu’on le demande : images() dessine pour de vrai ce qui est à l’écran.
const economiser=()=>page.evaluate(()=>{let vrai=R.render;R.render=function(...a){if(globalThis.dessiner){globalThis.dessins++;return vrai.apply(this,a)}}})
async function images(){
 let n=await page.evaluate(async()=>{globalThis.dessins=0;globalThis.dessiner=true;for(let i=0;i<2;i++)await new Promise(ok=>requestAnimationFrame(ok));globalThis.dessiner=false
  // Relire un pixel oblige à attendre que tout soit vraiment dessiné, au lieu de laisser le travail s’accumuler.
  let g=R.getContext();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));return dessins
 })
 if(!n)noter('rien ne se dessine')
}
const attendre=(f,a)=>page.waitForFunction(f,a,{timeout:180000,polling:100})
const libre=()=>attendre(()=>document.getElementById('veil').hidden&&!battle&&!locked)
async function demarrer(){await page.click('#guest25');await attendre(()=>!document.getElementById('door25'));await economiser();await images()}

async function jouer(origine){
 await faire('ouverture de la page',()=>page.goto(origine))
 await faire('chargement de la vallée',demarrer)
 await faire('nouvelle partie',async()=>{
  await page.fill('#name','Essai')
  await page.click('#panel [aria-label="Brindoux"]')
  await page.click('#panel button:has-text("C’est moi !")')
  // Le film d’ouverture se passe d’un clic, comme pour un joueur pressé.
  await attendre(()=>film110.actif);await images();await page.keyboard.press('Enter')
  await attendre(()=>film110.d.hidden);await libre()
 })
 await faire('marche dans le village',async()=>{
  let [x,z]=await page.evaluate(()=>[pos.x,pos.z])
  await page.keyboard.down('ArrowDown');await attendre(([x,z])=>Math.hypot(pos.x-x,pos.z-z)>.5,[x,z]);await page.keyboard.up('ArrowDown')
 })
 for(let [i,nom] of ['sac','équipe','atlas','journal','carte'].entries())await faire('menu '+nom,async()=>{
  await page.evaluate(i=>menu(i),i);await attendre(()=>!document.getElementById('veil').hidden&&document.getElementById('panel').innerText.trim())
  await images();await page.evaluate(()=>closeUI());await libre()
 })
 let lieux=await page.evaluate(()=>places.slice())
 for(let [i,nom] of lieux.entries())await faire('intérieur '+nom,async()=>{
  // Midi, pour trouver toutes les portes ouvertes.
  await page.evaluate(i=>{S.clock=S.clock-S.clock%1440+720;enter(i)},i);await attendre(i=>room===i&&indoor.visible,i)
  await images();await page.evaluate(()=>{closeUI();leave()});await attendre(()=>room<0)
 })
 await faire('vie à la maison',async()=>{
  // Un meuble posé par le joueur reste à sa place quand la maison reçoit ses nouveaux meubles.
  await page.evaluate(()=>{S.guide=false;S.etage76=null;S.decor=[[1,-1.9,2.6,0,3],[0,2.5,2.4,1,2]];enter(0)});await images()
  let d=await page.evaluate(()=>JSON.stringify([S.decor.filter(v=>v[0]<2),S.decor.filter(v=>v[0]===CUISINE140).length]));if(d!=='[[[1,-1.9,2.6,0,3],[0,2.5,2.4,1,2]],1]')throw Error('meubles déplacés : '+d)
  // Repas, café, nuit : chaque geste va au bout, ou se passe d’une touche.
  for(let [nom,f] of [['repas',()=>foyer140.repas('Soupe',['Carotte'],0)],['café',()=>foyer140.cafe(decor76().find(v=>v[0]===CUISINE140))],['nuit',()=>foyer140.dormir()]]){
   let h=await page.evaluate(()=>S.clock);await page.evaluate(f);await attendre(()=>foyer140.scene?.i>=1);await images()
   if(nom!=='repas'){await page.waitForTimeout(300);await page.keyboard.press('Enter')}
   await attendre(()=>!foyer140.scene);if(nom==='nuit'&&await page.evaluate(()=>S.clock)-h<120)throw Error('la nuit ne passe pas')
  }
  // Aménager : poser, défaire, terminer.
  let n=await page.evaluate(()=>{closeUI();foyer140.ouvrir(0);foyer140.prendre(TABLEAU140,-1);let t=foyer140.deco.tenu;Object.assign(t,{m:2,x:5.77,y:1.9,z:2.4});t.non=foyer140.refus();foyer140.poser();return S.decor.length});await images()
  if(await page.evaluate(()=>{foyer140.defaire();foyer140.fermer();return S.decor.length})!==n-1)throw Error('déco mal défaite')
  await page.evaluate(()=>foyer140.sortir());await attendre(()=>room<0&&!foyer140.scene);await images();await page.evaluate(()=>{S.guide=true})
 })
 await faire('traversée des portails',async()=>{
  // Un sanctuaire, une grotte puis le départ en mer : on doit arriver, et revenir exactement au même endroit.
  await page.evaluate(()=>{first=tp=true});await libre()
  for(let k of ['0','s11']){
   let avant=await page.evaluate(k=>{let r=portails130.parPorte[k],v=r.g.localToWorld(new THREE.Vector3(0,0,2.2));pos.set(v.x,groundY(v.x,v.z),v.z);r.g.getWorldPosition(r.p);return [pos.x,pos.z]},k);await images()
   await page.evaluate(k=>k==='0'?portails130.sanctuaire(0,()=>enter(13)):items[11].fn(),k)
   await attendre(k=>room===(k==='0'?13:11)&&!portails130.actif,k);await images();await page.evaluate(()=>{closeUI();leave()});await attendre(()=>room<0&&!portails130.actif)
   let apres=await page.evaluate(()=>[pos.x,pos.z]);if(Math.hypot(apres[0]-avant[0],apres[1]-avant[1])>1)throw Error('retour au mauvais endroit : '+avant+' puis '+apres)
  }
  // La tour : le voyage dans l’escalier se termine par le premier combat.
  await page.evaluate(()=>{tour106.debut();if(!voyages136.actif)throw Error('pas de voyage dans la tour')});await images();await attendre(()=>battle&&!portails130.actif);await page.evaluate(()=>finish('Tu prends la fuite.'));await attendre(()=>!battle);await page.evaluate(()=>closeUI());await libre()
  // L'embarcadère : on marche sur le ponton, on monte à bord, et l'on se retrouve à la barre, en mer.
  // Peu après le combat, la tour rouvre son panneau : on le ferme avant de marcher.
  await attendre(()=>!voyages136.actif);await page.waitForTimeout(1500);await page.evaluate(()=>closeUI());await libre();await page.evaluate(()=>{pos.set(44.5,.2,1.42);let q=embarcadere144.entree;go(q.x,q.z,q)});try{await page.waitForFunction(()=>voyages136.etat?.genre==='mer',null,{timeout:20000,polling:100})}catch{throw Error('pas de départ depuis le ponton : '+JSON.stringify(await page.evaluate(()=>[pos.x,pos.z,!!target,room,voyages136.actif])))}await images();await attendre(()=>ocean78.active&&!portails130.actif)
  if(await page.evaluate(()=>ocean78.marin.land)!==-1)throw Error('on devrait commencer à la barre')
  // Le large : naviguer, découvrir une île, y marcher, voir les dauphins et la baleine, ouvrir le carnet.
  await page.evaluate(()=>{ocean78.placer(150,-60,3);S.clock=700});await page.keyboard.down('ArrowUp');await attendre(()=>ocean78.marin.vit>3);await page.keyboard.up('ArrowUp')
  await page.evaluate(()=>{for(let n of ['dauphin','baleine','volant'])large143.forcer(n)});await images()
  for(let i of [5,6,7,8,9,10,11,12,13,14,15,16]){
   await page.evaluate(i=>ocean78.poser(i),i);await attendre(i=>S.large143.i.includes(i-5),i)
   let m=await page.evaluate(i=>{let [u,v,r]=large143.iles[i-5];for(let q of ocean78.pins)if(!q[4]&&Math.hypot(q[0]-u,q[1]-v)<r+3)q[3]();return ocean78.can(ocean78.marin.x,ocean78.marin.z)},i);if(!m)throw Error('arrivée bloquée sur l’île '+i)
  }
  await images();await page.keyboard.press('c');await attendre(()=>!document.getElementById('veil').hidden&&document.getElementById('panel').innerText.includes('12 sur 12'));await images();await page.evaluate(()=>closeUI())
  await attendre(()=>!document.getElementById('mer78').hidden);await page.click('#exit78')
  await attendre(()=>!ocean78.active&&!portails130.actif)
 })
 await faire('entrer en marchant',async()=>{
  // Avancer dans la porte suffit. Au retour, on est encore sur le seuil : il faut s’en éloigner avant de pouvoir rentrer.
  await page.evaluate(()=>{first=tp=true;globalThis.guide142=S.guide;S.guide=false;S.cool.sky17_0=1})
  let devant=(k,z)=>page.evaluate(([k,z])=>{let r=portails130.parPorte[k],v=r.g.localToWorld(new THREE.Vector3(0,0,z)),p=r.g.getWorldPosition(new THREE.Vector3());pos.set(v.x,groundY(v.x,v.z),v.z);yaw=Math.atan2(p.x-v.x,v.z-p.z);stand()},[k,z])
  let avancer=async(k,arrive)=>{await devant(k,3.4);await attendre(k=>seuils142.portes.find(p=>String(p.k)===k).loin,k);await page.keyboard.down('ArrowUp');await attendre(arrive);await page.keyboard.up('ArrowUp')}
  // Ressortir : revenir vers la porte suffit aussi.
  let revenir=async()=>{await page.keyboard.down('ArrowDown');await attendre(()=>room<0);await page.keyboard.up('ArrowDown');await attendre(()=>!portails130.actif&&!foyer140.scene)}
  for(let [k,arrive] of [['0',()=>room===13],['s11',()=>room===11],['s12',()=>room===12]]){
   await avancer(k,arrive);await attendre(()=>!portails130.actif);await page.evaluate(()=>closeUI());await revenir()
   await page.keyboard.down('ArrowUp');await page.waitForTimeout(700);await page.keyboard.up('ArrowUp')
   if(await page.evaluate(()=>room>=0||portails130.actif))throw Error('le héros rentre aussitôt sorti ('+k+')')
  }
  await avancer('mine',()=>mine110.visible);await page.evaluate(()=>wagonnet136.passer());await attendre(()=>!wagonnet136.actif);await page.evaluate(()=>mine110.fermer());await page.keyboard.press('Escape');await attendre(()=>!mine110.visible);await libre()
  await page.keyboard.down('ArrowUp');await page.waitForTimeout(700);await page.keyboard.up('ArrowUp');if(await page.evaluate(()=>mine110.visible))throw Error('le héros redescend aussitôt remonté')
  // Les bâtiments aussi : on avance dans la porte, on se retrouve à l’intérieur, et l’on ressort devant sans rentrer de nouveau.
  // Le héros finit deux pas plus loin que le seuil : avancer longtemps vers la porte le ferait rentrer, et c’est voulu.
  await page.evaluate(()=>{S.clock=S.clock-S.clock%1440+720})
  for(let [k,n] of [['m0',0],['m3',3],['h0',10],['p1',18]]){
   await page.evaluate(k=>{let p=entrees147.liste.find(p=>p.cle===k),v=p.g.localToWorld(new THREE.Vector3(0,0,3.7)),w=p.g.getWorldPosition(new THREE.Vector3());pos.set(v.x,high(v.x,v.z),v.z);yaw=Math.atan2(w.x-v.x,v.z-w.z);stand()},k)
   await attendre(k=>seuils142.portes.find(p=>p.k===k).loin,k);await page.keyboard.down('ArrowUp');await attendre(()=>entrees147.actif);await images();await attendre(n=>room===n,n);await page.keyboard.up('ArrowUp');await attendre(()=>!foyer140.scene)
   await page.evaluate(()=>closeUI());await revenir();if(await page.evaluate(k=>{let p=entrees147.liste.find(p=>p.cle===k);return !free(pos.x,pos.z)||dist(pos.x,pos.z,p.item.x,p.item.z)>3},k))throw Error('sortie au mauvais endroit ('+k+')')
   await page.keyboard.down('ArrowUp');await page.waitForTimeout(200);await page.keyboard.up('ArrowUp')
   if(await page.evaluate(()=>room>=0||entrees147.actif))throw Error('le héros rentre aussitôt sorti ('+k+')')
  }
  // Portail fermé : l’épreuve se présente, puis ne revient plus une fois commencée.
  await avancer('1',()=>document.getElementById('panel').innerText.includes('Commencer l’épreuve')&&!document.getElementById('veil').hidden);await page.click('#panel button:has-text("Commencer l’épreuve")');await libre()
  await devant('1',3.4);await attendre(()=>seuils142.portes[1].loin);await page.keyboard.down('ArrowUp');await attendre(()=>!seuils142.portes[1].loin);await page.waitForTimeout(300);await page.keyboard.up('ArrowUp')
  if(!await page.evaluate(()=>document.getElementById('veil').hidden))throw Error('l’épreuve en cours est interrompue')
  await page.evaluate(()=>{delete S.cool.sky17_0;delete S.epreuves134;delete S.mine46;S.guide=guide142;closeUI()});await libre()
 })
 await faire('épreuves des donjons',async()=>{
  // Chaque portail fermé montre son épreuve, la fiche d’objectif la suit, et un sanctuaire déjà ouvert le reste.
  let avant=await page.evaluate(()=>{let g=S.guide;S.guide=false;return g})
  for(let i=0;i<4;i++){
   await page.evaluate(i=>{let q=shrines[i];pos.set(q.x,0,q.z);portal17(i)},i);await page.click('#panel button:has-text("Commencer l’épreuve")')
   await attendre(i=>epreuves134.active()===i&&document.getElementById('but93').innerText.includes(epreuves134.titres[i]),i);await images()
   let t=await page.evaluate(i=>{S.cool['sky17_'+i]=1;portal17(i);let t=epreuves134.active()+','+document.getElementById('panel').innerText.includes('Entrer dans le sanctuaire');delete S.cool['sky17_'+i];closeUI();return t},i)
   if(t!=='-1,true')throw Error('sanctuaire ouvert mal reconnu ('+i+' : '+t+')')
  }
  await page.evaluate(()=>{delete S.epreuves134;S.depth=1;enter(12)});await attendre(()=>epreuves134.racines.points().length===7);await images()
  await page.evaluate(()=>{let r=epreuves134.racines;for(let [e,n] of [[1,2],[2,0],[0,1]]){r.prendre(e);r.donner(n)}});let d=await page.evaluate(()=>S.depth);if(d!==2)throw Error('racines : salle '+d)
  await page.evaluate(g=>{S.depth=0;S.guide=g;closeUI();leave()},avant);await libre()
 })
 await faire('chemins libres et potager',async()=>{
  // Chaque chemin peint doit laisser passer le héros, et une partie à neuf planches garder ses cultures.
  let r=await page.evaluate(()=>{
   let mal=[],voir=(nom,x,z,w,dx,dz)=>{if(dist(x,z,3,.2)<2.6||dist(x,z,18.5,-22.6)<3.4||crossing(z)&&wet(x,z,.3))return
    let l=0,d=0,b=free(x,z);while(b&&l<w&&free(x-dz*l,z+dx*l))l+=.05;while(b&&d<w&&free(x+dz*d,z-dx*d))d+=.05;if(l+d<Math.min(w*1.5,1.2))mal.push(nom+' '+x.toFixed(1)+','+z.toFixed(1))}
   let suivre=(nom,l,w)=>l.forEach((p,i)=>{let q=l[i+1]||p,o=l[i+1]?p:l[i-1],n=Math.hypot(q[0]-o[0],q[1]-o[1])||1;if(n<.8||n===1)voir(nom,...p,Array.isArray(w)?w[i]:w,(q[0]-o[0])/n,(q[1]-o[1])/n)})
   splines49();for(let l of lanes49)suivre(l[0],l.samples.filter((_,i)=>i%3===0).map(p=>[p.x,p.z]),l[1])
   suivre('village',roads.map(p=>[p[0],p[1]]),roads.map(p=>p[2]))
   lines20.forEach((g,i)=>g.forEach(l=>suivre('route '+i,l.filter((_,k)=>k%4===0&&k<300).map(p=>[p.x,p.z]),.6)))
   let garde=S.farm37,vieux=[{id:0,end:5,d:60},null,{id:3,end:9,d:200},null,null,{id:4,end:1,d:9},null,{id:1,end:3,d:8},{id:2,end:7,d:9}],avant=JSON.stringify(vieux);S.farm37={plots:vieux,stock:[1,2,3,4,5,6],hens:[0]}
   let f=field37(),ferme=f.plots.length===J133.lits.length&&JSON.stringify(f.plots.slice(0,9))===avant&&f.stock.join()==='1,2,3,4,5,6';S.farm37=garde
   return {mal,ferme,lits:J133.lits.filter(([x,z])=>{let l=pathTo(x+1.7,z,.4,J133.porteN,14);return !l.length||dist(...l[0],x+1.7,z)>.5}).length}
  })
  if(r.mal.length)throw Error('chemin encombré : '+r.mal.slice(0,8).join(' ; '));if(!r.ferme)throw Error('anciennes cultures perdues');if(r.lits)throw Error('planches hors d’atteinte : '+r.lits)
 })
 await faire('semer et arracher un arbre',async()=>{
  // Une planche vide se sème même l’arrosoir en main ; un arbre s’arrache en deux appuis, jamais en un seul.
  await page.evaluate(()=>{closeUI();globalThis.avant133={f:S.farm37,g:S.bag.Graine,o:tools59.outil,s:seed37,d:S.guide};S.guide=false;let loin=S.clock+9999;S.farm37={plots:Array.from({length:12},(_,i)=>i===5?null:{id:i===4?3:0,end:loin,d:240}),stock:[0,0,0,0,0,0],hens:[0,0]};S.bag.Graine=1;seed37=0;tools59.equip(5);let [x,z]=J133.lits[5];pos.set(x,0,z+1.25);potager133.agir(5)})
  await attendre(()=>S.farm37.plots[5]?.id===0&&S.bag.Graine===0&&!tools59.busy)
  await page.evaluate(()=>{let [x,z]=J133.lits[4];pos.set(x,0,z+1.25)});await attendre(()=>near?.planche133===4)
  await page.evaluate(()=>potager133.arracher(4));await images();if(await page.evaluate(()=>tools59.busy||!S.farm37.plots[4]))throw Error('arbre arraché dès le premier appui')
  await page.evaluate(()=>potager133.arracher(4));await attendre(()=>!S.farm37.plots[4]&&S.bag.Graine===1&&!tools59.busy)
  await page.evaluate(()=>{let a=avant133;S.farm37=a.f;S.bag.Graine=a.g;seed37=a.s;S.guide=a.d;tools59.equip(a.o);save()});await libre()
 })
 await faire('herbe à sa place',async()=>{
  // Jamais dans le blé, sur les dalles, les pavés, les sentiers des quartiers, le sable ou au-dessus du vide ; toujours dans les prés, été comme hiver.
  // Seule la photo du sol est dessinée : c'est la seule scène dont les places sont figées.
  await page.evaluate(()=>{let avant=R.render;R.render=function(...a){let d=globalThis.dessiner;globalThis.dessiner=d||!a[0].matrixWorldAutoUpdate;try{return avant.apply(this,a)}finally{globalThis.dessiner=d}}})
  for(let hiver of [false,true]){
   await page.evaluate(h=>{globalThis.heure145??=S.clock;S.clock=heure145%1440+(h?21*1440:0);nature110.revoir()},hiver);await attendre(()=>nature110.pret)
   let r=await page.evaluate(()=>{let N=nature110.FIN,v=(x,z)=>nature110.permis[Math.floor((z+50)/100*N)*N+Math.floor((x+50)/100*N)],somme=(x,z,q=.5)=>{let s=0;for(let a=-q;a<=q;a+=.1)for(let b=-q;b<=q;b+=.1)s+=v(x+a,z+b)>60;return s}
    let sans={ble:[-6,16],dalles:[-15.6,-13.1,.1],place:[1.6,2.2],sentier:[-22,32,.3],pommiers:[27.8,-26,.3],sable:[27,-4],neige:[3,-28],vide:[-29,-17]},avec={pre:[-5.5,-9],jardin:[-13,-12.4],foret:[-30,6],lac:[18.5,38],verger:[35,-31]}
    return Object.entries(sans).filter(([,p])=>somme(...p)).map(([n])=>'herbe en trop : '+n).concat(Object.entries(avec).filter(([,p])=>!somme(...p)).map(([n])=>'herbe disparue : '+n))})
   if(r.length)throw Error((hiver?'hiver, ':'été, ')+r.join(' ; '))
  }
  await page.evaluate(()=>{S.clock=heure145})
 })
 await faire('combat',async()=>{
  await page.evaluate(()=>{closeUI();fight(3,false)});await images()
  let pv=await page.evaluate(()=>battle.e.hp)
  await page.click('.moves36 button >> nth=0')
  await attendre(pv=>!battle||battle.e.hp<pv||battle.round>1,pv)
  await attendre(()=>!locked);await images()
  await page.evaluate(()=>{if(battle)finish('Tu prends la fuite.')});await libre()
 })
 await faire('capture : réussie puis évasion',async()=>{
  for(let ok of [true,false]){
   let avant=await page.evaluate(ok=>{closeUI();fight(4,false);S.bag.Cocon=3;let r=dice;dice=()=>ok?0:.9999;turn(4);dice=r;return S.caught},ok);await images()
   if(await page.evaluate(()=>S.bag.Cocon)!==2)throw Error('cocon mal compté')
   // Une touche accélère jusqu’au résultat.
   await attendre(()=>cocon135.etat?.t>.4);await page.keyboard.press('Enter')
   await attendre(ok=>!cocon135.etat&&(ok?!battle:battle&&!locked),ok)
   let n=await page.evaluate(()=>S.caught);if(n!==avant+(ok?1:0))throw Error('capture mal comptée ('+avant+' puis '+n+')')
   await page.evaluate(()=>{if(battle)finish('Tu prends la fuite.')});await libre()
  }
 })
 await faire('mine : wagonnet, pelle, pioche et souvenirs',async()=>{
  // Une mine d’avant la refonte : une galerie creusée, un abri de planches en plein air, une torche. Rien ne doit se perdre.
  let id=(x,y,z)=>x+z*64+y*4096
  await page.evaluate(b=>{let d={seed:4242,edits:{},stock:[3,0,0,2,0,0,0,0,0],tier:1,depth:14,hits:40,sac:{19:3,15:7},blocs:b,but:4,compte:{total:40}};S.mine46=d;pos.set(quarry47.x,groundY(quarry47.x,quarry47.door+.6),quarry47.door+.6);first=tp=true},
   {[id(20,30,20)]:0,[id(21,30,20)]:0,[id(22,30,20)]:19,[id(50,46,50)]:15,[id(50,47,50)]:15,[id(51,46,50)]:27,[id(12,45,12)]:0})
  let avant=await page.evaluate(()=>[pos.x,pos.z].join());await page.evaluate(()=>mine110.ouvrir())
  // Chaque plan du film se dessine une fois, puis on passe le reste.
  for(let n of ['quai','rail','salle'])if(await page.evaluate(n=>{if(!wagonnet136.actif)return false;if(n==='rail')mine110.preparer();if(wagonnet136.etape!==n)wagonnet136.aller(n,0);return true},n)){await images();if(!await page.evaluate(()=>[pos.x,pos.z].join()).then(v=>v===avant))throw Error('le film a déplacé le héros')}
  await page.evaluate(()=>wagonnet136.passer());await attendre(()=>!wagonnet136.actif&&!mine110.sales);await images()
  let r=await page.evaluate(()=>{let m=mine110,b=(x,y,z)=>m.lire(x,y,z);return [b(20,30,20),b(21,30,20),b(22,30,20),b(50,46,50),b(50,47,50),b(51,46,50)].join()+'|'+m.solide(20.5,30.5,20.5)+m.solide(50.5,47.5,50.5)+'|'+S.mine46.stock[3]+S.mine46.sac[15]+S.mine46.tier+S.mine46.but})
  if(r!=='0,0,19,15,15,27|falsetrue|2714')throw Error('ancienne mine abîmée ('+r+')')
  // On doit pouvoir marcher jusqu’à l’ancien abri.
  if(!await page.evaluate(()=>{let m=mine110,q=[[32,40,34]],vu=new Set(['32,40,34']);while(q.length){let [x,y,z]=q.shift();if(Math.abs(x-50)<3&&Math.abs(z-50)<3)return true;for(let [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])for(let c of [0,1,-1]){let k=[x+a,y+c,z+b],n=k.join();if(vu.has(n)||k[0]<2||k[2]<2||k[0]>61||k[2]>61||m.lire(...k)||m.lire(k[0],k[1]+1,k[2])||!m.lire(k[0],k[1]-1,k[2]))continue;vu.add(n);q.push(k)}}}))throw Error('ancien abri coupé de la grande salle')
  // Creuser vers le bas, puis poser une torche.
  let creuse=await page.evaluate(()=>{mine110.pieds.x+=1.2;mine110.vue(0,-1.4);mine110.creuser(true);return S.mine46.hits});await attendre(n=>S.mine46.hits>n+3,creuse);await images()
  await page.evaluate(()=>{mine110.creuser(false);mine110.vue(.4,-.5);mine110.choisir(1)});let torches=await page.evaluate(()=>S.mine46.sac[19]);await page.waitForTimeout(400)
  await page.evaluate(()=>mine110.poser());if(await page.evaluate(()=>S.mine46.sac[19])!==torches-1)throw Error('torche non posée')
  // Un souvenir, une surprise, la dynamite, puis chaque page de l’atelier.
  await page.evaluate(()=>{let n=mine110.nids[0];mine110.pieds.set(n.air.x,n.air.y-.8,n.air.z);mine110.trouver(n.x,n.y,n.z)});if(await page.evaluate(()=>S.mine46.reliques.length)!==1)throw Error('souvenir perdu');await images()
  await page.evaluate(()=>{for(let k=0;k<4;k++){S.mine46.calme136=99;S.mine46.surprises136=k;mine110.surprise({p:mine110.pieds.clone(),n:new THREE.Vector3(0,1,0),b:11})}mine110.exploser({x:30,y:38,z:36})});await images()
  for(let k=0;k<5;k++)await page.evaluate(k=>{mine110.atelier();mine110.agir('o'+k)},k)
  await page.evaluate(()=>{mine110.agir('x');mine110.fermer()});await images();await page.keyboard.press('Escape');await attendre(()=>!mine110.visible);await libre()
  if(await page.evaluate(()=>[pos.x,pos.z].join())!==avant)throw Error('retour de la mine au mauvais endroit')
  await page.evaluate(()=>{delete S.mine46})
 })
 // À la souris, en première puis en 3e personne : entrer, gagner un étage, choisir une bénédiction, combattre au suivant, s’arrêter.
 for(let vue of [1,3])await faire('ascension de la tour, vue '+vue,async()=>{
  await page.evaluate(vue=>{closeUI();first=true;tp=vue===3;S.guide=false;S.tour={best:0};S.team[0].l=30;S.team[0].hp=max(S.team[0]);let e=tour106.entree;pos.set(e.x,groundY(e.x,e.z+.6),e.z+.6)},vue)
  await libre();await attendre(()=>near===tour106.entree);await images()
  // Un vrai clic sur la porte en première personne, la touche E en troisième.
  if(vue===1){await page.evaluate(()=>{yaw=pitch=0});await images();await page.mouse.click(480,300)}else await page.keyboard.press('e')
  await page.click('#panel button:has-text("Commencer l’ascension")')
  // Toute la traversée se joue sans rien dessiner : l’essai laisse au jeu le temps de se tromper.
  let combat=async f=>{
   await attendre(()=>battle||!tour106.run);let n=await page.evaluate(()=>battle?.asc?.f);if(n!==f)throw Error('étage '+f+' : le combat ne commence pas ('+await page.evaluate(()=>document.getElementById('panel').innerText.slice(0,80))+')')
  }
  await combat(1);await images()
  await page.evaluate(()=>{battle.e.hp=1});await attendre(()=>!locked);await page.click('.moves36 button >> nth=0')
  await attendre(()=>document.querySelector('.dons106'));await page.click('.dons106 button >> nth=0')
  await combat(2);await images()
  if(await page.evaluate(()=>S.tour.best)!==1)throw Error('étage franchi mal compté')
  await attendre(()=>!locked);await page.click('.kit36 button:has-text("Fuir")')
  await attendre(()=>!tour106.run&&!battle&&document.querySelector('.hall106'));await page.evaluate(()=>{closeUI();first=true;tp=true;S.guide=true;delete S.tour});await libre()
 })
 await faire('pass quotidien : les sept ouvertures',async()=>{
  for(let j=0;j<7;j++){
   await page.evaluate(j=>{S.guide=false;S.cadeau96={date:'2020-01-01',n:j};cadeau96()},j);await page.click('.pied124 button')
   // Le cadeau est acquis dès le clic, une seule fois, même si l’animation est passée.
   await page.waitForTimeout(400);await page.click('.pied124 button');await attendre(()=>document.querySelector('.passe124').dataset.pas==='fin')
   let n=await page.evaluate(()=>{passe124.recevoir(0);return S.cadeau96.n});if(n!==j+1)throw Error('cadeau du jour '+(j+1)+' mal compté ('+n+')')
   await page.click('.pied124 button');await libre()
  }
  await page.evaluate(()=>{S.guide=true})
 })
 await faire('reprise de la partie gardée',async()=>{
  await page.evaluate(()=>{S.money=1234;save()})
  await attendre(()=>JSON.parse(localStorage.getItem('mossyvale_partie')||'{}').money===1234)
  await page.reload();await demarrer()
  let s=await page.evaluate(()=>[S.name,S.money].join());if(s!=='Essai,1234')throw Error('partie retrouvée différente ('+s+')')
 })
 // Un faux serveur, sur place : la partie commencée sans compte doit rejoindre le compte, sans jamais remplacer une partie en ligne.
 const jeton=['{"alg":"HS256"}',JSON.stringify({sub:'00000000-0000-4000-8000-000000000001',exp:4e9,role:'authenticated'}),'x'].map(t=>Buffer.from(t).toString('base64url')).join('.')
 const joueur={id:'00000000-0000-4000-8000-000000000001',aud:'authenticated',email:'essai@exemple.fr',identities:[{}]}
 let ligne={revision:7,save_id:'ailleurs',state:{name:'Ancienne'}},confirme=false,ecritures=[]
 await page.route(u=>u.hostname.endsWith('.supabase.co'),async r=>{
  let q=r.request(),u=new URL(q.url()),rep=(status,d)=>r.fulfill({status,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'},contentType:'application/json',body:d===undefined?'':JSON.stringify(d)})
  if(q.method()==='OPTIONS')return rep(200)
  if(u.pathname.endsWith('/signup'))return rep(200,joueur)
  if(u.pathname.endsWith('/token'))return confirme?rep(200,{access_token:jeton,refresh_token:'r',token_type:'bearer',expires_in:1e6,expires_at:4e9,user:joueur}):rep(400,{code:'email_not_confirmed',error_code:'email_not_confirmed',msg:'Email not confirmed'})
  if(u.pathname.endsWith('/user'))return rep(200,joueur)
  if(u.pathname.endsWith('/logout'))return rep(204)
  if(u.pathname.endsWith('/mossyvale_saves')){
   if(q.method()==='GET')return rep(200,ligne?[ligne]:[])
   let d=q.postDataJSON();ecritures.push(q.method())
   if(q.method()==='POST'){if(ligne)return rep(409,{code:'23505',message:'duplicate'});ligne=d;return rep(201,[d])}
   if(u.searchParams.get('revision')!=='eq.'+ligne.revision)return rep(200,[])
   ligne=d;return rep(200,[d])
  }
  return r.abort()
 })
 await faire('compte déjà utilisé : sa partie reste intacte',async()=>{
  // Depuis l’écran de reprise, le bouton des Paramètres doit mener au formulaire.
  await page.evaluate(()=>settings());await page.click('#panel button:has-text("Créer un compte ou me connecter")');await page.click('#panel button:has-text("Plus tard")');await libre()
  await page.evaluate(()=>{S.guide=false;S.chap92=1;S.caught=1;inscription122.proposer()})
  await page.click('#panel button:has-text("Créer mon compte")')
  // « e », « i » et « 1 » sont aussi des raccourcis du jeu.
  await page.click('#mail122');await page.keyboard.type('ei1@exemple.fr')
  if(await page.inputValue('#mail122')!=='ei1@exemple.fr')throw Error('saisie de l’adresse gênée par le jeu')
  await page.fill('#mot122','motdepasse');await page.fill('#encore122','motdepasse');await page.click('#form122 button')
  await page.click('#panel button:has-text("J’ai ouvert le lien")')
  await attendre(()=>document.getElementById('note122')?.textContent.includes('pas encore confirmée'))
  confirme=true;await page.click('#panel button:has-text("J’ai ouvert le lien")')
  await page.click('#panel button:has-text("Rester dans cette partie")')
  if(ecritures.length||ligne.state.name!=='Ancienne')throw Error('la partie en ligne a été touchée')
 })
 await faire('compte créé en pleine partie',async()=>{
  ligne=null;await page.evaluate(()=>{S.money=4321;inscription122.ouvrir()})
  await page.fill('#mail122','essai@exemple.fr');await page.fill('#mot122','motdepasse');await page.fill('#encore122','motdepasse')
  await page.click('#form122 button')
  await Promise.all([page.waitForEvent('load',{timeout:60000}),page.click('#panel button:has-text("J’ai ouvert le lien")')])
  await attendre(()=>!document.getElementById('door25'));await economiser()
  await page.click('#panel button:has-text("Reprendre la partie")');await attendre(()=>document.getElementById('fete92')?.innerText.includes('Ta partie est à l’abri'))
  let s=await page.evaluate(()=>[S.name,S.money,cloud25.online,localStorage.getItem('mossyvale_partie')].join())
  if(s!=='Essai,4321,true,'||ecritures[0]!=='POST'||ligne?.state.money!==4321)throw Error('partie mal rangée dans le compte ('+s+')')
 })
}

(async()=>{
 await new Promise(ok=>serveur.listen(0,'127.0.0.1',ok));const origine='http://127.0.0.1:'+serveur.address().port+'/'
 const nav=await chromium.launch({...process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'},args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']})
 page=await nav.newPage({viewport:{width:960,height:600},locale:'fr-FR'})
 await page.route(u=>u.origin+'/'!==origine&&/^(https?|wss?):$/.test(u.protocol),r=>r.abort())
 // verif110 : le jeu vérifie aussi ses effets graphiques (voir lumiere.js).
 // Moins de pixels, pour la même raison de lenteur.
 await page.addInitScript(()=>{globalThis.verif110=true;if(!localStorage.getItem('mossy-pref'))localStorage.setItem('mossy-pref','{"quality":0.25}')})
 // Si la page se recharge, on veut savoir d'où cela vient.
 await page.addInitScript(()=>addEventListener('beforeunload',()=>console.log('rechargement : '+new Error().stack)))
 page.on('console',m=>{if(m.text().startsWith('rechargement'))console.log(etape+' · '+m.text().slice(0,700))})
 page.on('pageerror',e=>noter((e.stack||e.message||String(e)).split('\n').slice(0,3).join(' ')))
 page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origine)&&!r.url().endsWith('/favicon.ico'))noter('fichier introuvable '+r.url().slice(origine.length))})
 // Le jeu rattrape certaines erreurs et les signale par console.warn : elles comptent aussi.
 page.on('console',m=>{let t=m.text();if(m.type()==='error'&&!t.startsWith('Failed to load resource')||m.type()==='warning'&&/^\w*Error\b/.test(t))noter(t.slice(0,600))})
 page.on('crash',()=>noter('la page s’est arrêtée'))
 try{await jouer(origine)}catch(e){noter(e.message.split('\n').slice(0,4).join(' '));if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE,timeout:60000}).catch(()=>{})}
 await nav.close().catch(()=>{});serveur.close()
 console.log((erreurs.size?'Essai raté : '+erreurs.size+' erreur(s)':'Essai réussi')+' en '+Math.round((Date.now()-debut)/1000)+' s');process.exit(erreurs.size?1:0)
})()
