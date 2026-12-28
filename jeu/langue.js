// Langue du jeu. Le code reste écrit en français : en anglais, chaque texte affiché est traduit
// d’après jeu/anglais.js juste avant l’affichage. Les sauvegardes et la logique ne changent jamais.
globalThis.langue110=(()=>{
 let choix=null;try{choix=localStorage.getItem('mossyvale_langue')}catch{}
 const lang=choix==='fr'||choix==='en'?choix:/^fr/i.test(navigator.language||'fr')?'fr':'en'
 const api={lang,en:lang==='en',dire:s=>s,manques:new Set(),changer(l){try{localStorage.setItem('mossyvale_langue',l)}catch{}}}
 if(!api.en)return api
 document.documentElement.lang='en'
 const nombre='\\d+(?:[.,]\\d+)?',NB=/\d+(?:[.,]\d+)?/g,LETTRE=/[a-zà-ÿœ]{2}/i,TROU=/[#¤]/g,PHRASE=/(?<=[.!?…»]) (?=\S)/
 let D=null,bas,modeles,noms
 const cache=new Map(),sorties=new Set()
 const plat=k=>k.replace(/\s+/g,' ').trim()
 const remplir=(t,v)=>{let i=0;return t.replace(TROU,()=>v[i++]??'')}
 function preparer(){
  if(!globalThis.ANGLAIS110)return false
  D=new Map(Object.entries(ANGLAIS110.textes));noms=new Set(ANGLAIS110.noms);bas=new Map();modeles=[]
  for(let [k,v] of D){
   bas.set(k.toLowerCase(),v)
   if(!k.includes('¤'))continue
   let bouts=k.split(/([#¤])/),long=bouts.filter(b=>!/^[#¤]$/.test(b)).sort((a,b)=>b.length-a.length)[0]
   if(!LETTRE.test(k.replace(TROU,''))&&k!=='# h ¤')continue
   modeles.push({r:RegExp('^'+bouts.map(b=>b==='¤'?'(.*?)':b==='#'?'('+nombre+')':b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$'),long,v,p:k.replace(TROU,'').length})
  }
  modeles.sort((a,b)=>b.p-a.p);return true
 }
 // Renvoie [texte anglais, sûr ?]
 function coeur(t,prof){
  if(!t||!LETTRE.test(t)||noms.has(t))return [t,true]
  let v=[],k=t.replace(NB,m=>{v.push(m);return '#'}),e=D.get(k)??D.get(k.replaceAll('#','¤'))
  if(e!=null)return [remplir(e,v),true]
  e=bas.get(k.toLowerCase());if(e!=null){e=remplir(e,v);return [t===t.toUpperCase()?e.toUpperCase():t[0]!==t[0].toUpperCase()?e[0].toLowerCase()+e.slice(1):e,true]}
  if(prof>5)return [t,false]
  let repli=null
  for(let m of modeles){
   if(!t.includes(m.long))continue
   let r=m.r.exec(t);if(!r)continue
   let sur=true,a=r.slice(1).map(x=>{let q=bord(x,prof+1);if(!q[1])sur=false;return q[0]}),s=remplir(m.v,a)
   if(sur)return [s,true]
   repli??=[s,false]
  }
  for(let sep of [' · ',' • ','　·　',' + ',' / ',' → ',' × ',' : ',PHRASE,', ',' et '])if(sep===PHRASE?PHRASE.test(t):t.includes(sep)){
   let sur=true,l=t.split(sep).map(x=>{let q=bord(x,prof+1);if(!q[1])sur=false;return q[0]})
   if(sur||!repli&&l.join(sep===PHRASE?' ':sep)!==t){let s=l.join(sep===PHRASE?' ':sep===' et '?' and ':sep===' : '?': ':sep);if(sur)return [s,true];repli=[s,false]}
  }
  let touche=/^([A-Z]) (\S.*)$/.exec(t);if(touche){let q=coeur(touche[2],prof+1);if(q[1]||!repli)return [touche[1]+' '+q[0],q[1]]}
  let b=/^([^a-zà-ÿœ0-9]*)(.*?)([^a-zà-ÿœ0-9]*)$/i.exec(t)
  if(b&&(b[1]||b[3])&&b[2]){let q=coeur(b[2],prof+1);if(q[1]||!repli)return [b[1]+q[0]+b[3],q[1]]}
  return repli||[t,false]
 }
 function bord(s,prof){let t=plat(s).replace(/(\d{1,2}) h (\d\d)/g,'$1:$2');if(!t)return [s,true];let q=coeur(t,prof);return [(/^\s/.test(s)?' ':'')+q[0]+(/\s$/.test(s)?' ':''),q[1]]}
 function dire(s){
  if(typeof s!=='string'||!LETTRE.test(s)&&!/\d h\b/.test(s)||sorties.has(plat(s)))return s
  if(!D&&!preparer())return s
  let c=cache.get(s);if(c!=null)return c
  if(cache.size>6000){cache.clear();sorties.clear()}
  let [r,sur]=bord(s,0);if(!sur)api.manques.add(plat(s))
  cache.set(s,r);if(r!==s)for(let m of [r,...r.split(/[^\p{L}\p{N}\p{P}\s+=<>|~^]+/u)]){m=plat(m);if(LETTRE.test(m))sorties.add(m)}return r
 }
 api.dire=dire;api.nom=n=>{if(n&&(D||preparer()))noms.add(n)}
 // Page : textes et attributs
 const ATTR=['title','placeholder','aria-label','alt','data-lieu'],non=new Set(['SCRIPT','STYLE','TEXTAREA']),PRIVE='#log26,#who26,[translate=no]'
 const fr=new WeakMap(),lireData=Object.getOwnPropertyDescriptor(Node.prototype,'textContent')
 function texte(n){
  let v=n.data,o=fr.get(n);if(o&&o[1]===v)return
  let p=n.parentElement;if(p&&(non.has(p.tagName)||p.closest(PRIVE)))return
  let r=p?.tagName==='KBD'&&{Z:'W',Q:'A'}[v]||dire(v);if(r!==v){fr.set(n,[v,r]);n.data=r}else if(o)fr.delete(n)
 }
 function attributs(e){for(let a of ATTR){let v=e.getAttribute(a);if(v){let r=dire(v);if(r!==v)e.setAttribute(a,r)}}}
 function noeud(n){
  if(n.nodeType===3)return texte(n)
  if(n.nodeType!==1||non.has(n.tagName))return
  attributs(n);let w=document.createTreeWalker(n,5),l=[];while(w.nextNode())l.push(w.currentNode)
  for(let x of l)x.nodeType===3?texte(x):attributs(x)
 }
 new MutationObserver(l=>{for(let m of l){
  if(m.type==='characterData')texte(m.target)
  else if(m.type==='attributes'){let v=m.target.getAttribute(m.attributeName),r=v&&dire(v);if(v&&r!==v)m.target.setAttribute(m.attributeName,r)}
  else for(let n of m.addedNodes)if(n.isConnected)noeud(n)
 }}).observe(document,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})
 // Le jeu relit parfois ses propres textes : il retrouve toujours le français.
 const ecrits=new WeakMap()
 Object.defineProperty(Node.prototype,'textContent',{...lireData,set(v){lireData.set.call(this,v);if(this.nodeType===1&&typeof v==='string')ecrits.set(this,v)},get(){
  if(this.nodeType===3){let o=fr.get(this);return o&&o[1]===this.data?o[0]:this.data}
  if(this.nodeType!==1||non.has(this.tagName))return lireData.get.call(this)
  let e=ecrits.get(this);if(e!=null&&dire(e)===lireData.get.call(this))return e
  let s='',w=document.createTreeWalker(this,4);while(w.nextNode()){let n=w.currentNode,o=fr.get(n);s+=o&&o[1]===n.data?o[0]:n.data}
  return s
 }})
 // Panneaux et étiquettes dessinés dans le monde
 for(let P of [globalThis.CanvasRenderingContext2D,globalThis.OffscreenCanvasRenderingContext2D])if(P)for(let f of ['fillText','strokeText','measureText']){let o=P.prototype[f];P.prototype[f]=function(t,...r){return o.call(this,dire(t),...r)}}
 for(let f of ['confirm','alert','prompt']){let o=globalThis[f].bind(globalThis);globalThis[f]=(t,...r)=>o(dire(t),...r)}
 let date=Date.prototype.toLocaleString;Date.prototype.toLocaleString=function(l,o){return date.call(this,l==='fr-FR'?'en-GB':l,o)}
 document.write('<script src="'+document.currentScript.dataset.en+'"><\/script><style>body:not(.mobile57) #tracker38:before{content:"TODAY’S LOG"!important}</style>')
 return api
})()
