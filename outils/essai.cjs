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
 await faire('combat',async()=>{
  await page.evaluate(()=>{closeUI();fight(3,false)});await images()
  let pv=await page.evaluate(()=>battle.e.hp)
  await page.click('.moves36 button >> nth=0')
  await attendre(pv=>!battle||battle.e.hp<pv||battle.round>1,pv)
  await attendre(()=>!locked);await images()
  await page.evaluate(()=>{if(battle)finish('Tu prends la fuite.')});await libre()
 })
 await faire('reprise de la partie gardée',async()=>{
  await page.evaluate(()=>{S.money=1234;save()})
  await attendre(()=>JSON.parse(localStorage.getItem('mossyvale_partie')||'{}').money===1234)
  await page.reload();await demarrer()
  let s=await page.evaluate(()=>[S.name,S.money].join());if(s!=='Essai,1234')throw Error('partie retrouvée différente ('+s+')')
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
 page.on('pageerror',e=>noter((e.stack||e.message||String(e)).split('\n').slice(0,3).join(' ')))
 page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origine)&&!r.url().endsWith('/favicon.ico'))noter('fichier introuvable '+r.url().slice(origine.length))})
 // Le jeu rattrape certaines erreurs et les signale par console.warn : elles comptent aussi.
 page.on('console',m=>{let t=m.text();if(m.type()==='error'&&!t.startsWith('Failed to load resource')||m.type()==='warning'&&/^\w*Error\b/.test(t))noter(t.slice(0,600))})
 page.on('crash',()=>noter('la page s’est arrêtée'))
 try{await jouer(origine)}catch(e){noter(e.message.split('\n').slice(0,4).join(' '));if(process.env.CAPTURE)await page.screenshot({path:process.env.CAPTURE,timeout:60000}).catch(()=>{})}
 await nav.close().catch(()=>{});serveur.close()
 console.log((erreurs.size?'Essai raté : '+erreurs.size+' erreur(s)':'Essai réussi')+' en '+Math.round((Date.now()-debut)/1000)+' s');process.exit(erreurs.size?1:0)
})()
