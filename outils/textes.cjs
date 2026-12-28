// Vérifie que chaque texte français du jeu a sa version anglaise dans jeu/anglais.js.
// Usage : npm i acorn, puis node outils/textes.cjs   (sort en erreur s’il manque une traduction)
const fs=require('fs'),path=require('path'),A=require('acorn'),R=path.join(__dirname,'..'),D=R+'/jeu/',SAUF=new Set(['illustrations.js','anglais.js','langue.js'])
const H='\u0001',tous=new Map(),bruts=[];let F
function mettre(p,f,l){
 let k=p.replace(/&nbsp;/g,' ').replace(/&times;/g,'×').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().replace(/\d+(?:[.,]\d+)?/g,'#').replace(/%[nc]\b/g,H).replaceAll(H,'¤').replace(/[#¤]{2,}/g,'¤')
 if(/[a-zà-ÿœA-ZÀ-Ý]{2}/.test(k)&&!tous.has(k))tous.set(k,f+':'+l)
}
function ajouter(s,f,l){
 for(let m of s.matchAll(/(?:title|placeholder|aria-label|alt|data-lieu)="([^"]*)"/g))mettre(m[1],f,l)
 let t=s.replace(/<(style|svg|script)[^]*?<\/\1>/g,'<x>').replace(/<[^>]*>/g,'\u0002').replace(/^[^<]*>/,m=>/^[^<"=]*=|"[^<]*>$/.test(m)?'\u0002':m).replace(/<[^>]*$/,'\u0002')
 for(let p of t.split('\u0002'))mettre(p,f,l)
}
const aTexte=n=>n.type==='Literal'?typeof n.value==='string':n.type==='TemplateLiteral'||n.type==='BinaryExpression'&&n.operator==='+'&&(aTexte(n.left)||aTexte(n.right))
function lire(n){
 if(n.type==='Literal'&&typeof n.value==='string')return n.value
 if(n.type==='TemplateLiteral'){let s='';n.quasis.forEach((q,i)=>{s+=q.value.cooked;if(i<n.expressions.length){s+=H;visite(n.expressions[i])}});return s}
 if(aTexte(n))return lire(n.left)+lire(n.right)
 if(n.type==='Literal')return typeof n.value==='number'?'1':H
 visite(n);return H
}
function visite(n){
 if(!n||typeof n!=='object')return
 if(Array.isArray(n))return n.forEach(visite)
 if(!n.type)return
 if(aTexte(n)){let s=lire(n);if(s.replaceAll(H,'').trim())bruts.push([s,F,n.loc.start.line]);return}
 for(let k in n)if(!['type','loc','start','end'].includes(k))visite(n[k])
}
for(let f of fs.readdirSync(D).filter(f=>f.endsWith('.js')&&!SAUF.has(f)).sort()){F=f;visite(A.parse(fs.readFileSync(D+f,'utf8'),{ecmaVersion:'latest',locations:true}))}
for(let b of bruts)ajouter(...b)
ajouter(fs.readFileSync(R+'/index.html','utf8').replace(/<style[^]*?<\/style>/g,'').replace(/<script[^]*?<\/script>/g,''),'index.html',0)
const technique=s=>!/[a-zà-ÿ][’][a-zà-ÿ]|[a-zà-ÿ] [;:!?](?: [a-zà-ÿ]|$)|[a-zA-Z]*[àéèêçùœî][a-z]* [a-z]/.test(s)&&(/[{};]|=>|gl_|vec[234]|void |uniform|varying|#include|px\b|rgba?\(|translate|scale\(|rotate\(|::|:root|@media|!important|https?:|sans-serif|Georgia|Segoe|querySelector|§|vec#\(|getShadow|gradient|^#[\w]/.test(s)||/^[a-z0-9_\-#¤.:]+$/.test(s)||/^[a-zA-Z]+(Down|Up|Start|End|Left|Right)$/.test(s)||/^[MmLlHhVvCcSsQqTtAaZz0-9#¤ .,\-]+$/.test(s)&&/#.*#/.test(s)||/^[a-z]+[A-Z]\w*$/.test(s))
if(require.main===module){
 let g={};new Function('globalThis',fs.readFileSync(D+'anglais.js','utf8'))(g)
 let {textes,noms}=g.ANGLAIS110,sauf=new Set(fs.readFileSync(__dirname+'/textes-techniques.txt','utf8').split('\n')),n=new Set(noms),trous=s=>(s.match(/[#¤]/g)||[]).length
 let manque=[...tous].filter(([k])=>!(k in textes)&&!n.has(k)&&!sauf.has(k)&&!technique(k)),faux=Object.entries(textes).filter(([k,v])=>trous(k)!==trous(v))
 for(let [k,o] of manque)console.log('SANS ANGLAIS  '+o+'  '+k)
 for(let [k,v] of faux)console.log('TROUS DIFFÉRENTS  '+k+'  =>  '+v)
 console.log(Object.keys(textes).length+' textes traduits, '+manque.length+' manquants, '+faux.length+' à corriger');process.exit(manque.length+faux.length?1:0)
}
module.exports={tous,technique}
