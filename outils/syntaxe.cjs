// Vérifie que chaque script du jeu se lit sans erreur de syntaxe, sans l’exécuter.
// Usage : node outils/syntaxe.cjs   (sort en erreur si un script est cassé)
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'..')
let vus=0,casses=0
function verifier(code,nom,ligne=0){
 vus++
 try{new vm.Script(code,{filename:nom,lineOffset:ligne})}
 catch(e){casses++;console.log('SYNTAXE  '+e.stack.split('\n    at ')[0].trim()+'\n')}
}
for(let d of ['jeu','lib'])for(let f of fs.readdirSync(path.join(R,d)).filter(f=>f.endsWith('.js')).sort())verifier(fs.readFileSync(path.join(R,d,f),'utf8'),d+'/'+f)
// Les scripts écrits directement dans la page, avec leur vrai numéro de ligne.
const page=fs.readFileSync(path.join(R,'index.html'),'utf8')
for(let m of page.matchAll(/<script>([^]*?)<\/script>/g))verifier(m[1],'index.html',page.slice(0,m.index).split('\n').length-1)
console.log(vus+' scripts lus, '+casses+' cassés');process.exit(casses?1:0)
