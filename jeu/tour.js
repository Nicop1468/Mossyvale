// La tour de l'horizon : ascension étage par étage, bénédictions et classement.
const tour106=(()=>{
 const X=18.5,Z=-22.6,CHEFS=[7,15,14,17,16]
 const semaine=()=>{let d=new Date(),j=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),n=j.getUTCDay()||7;j.setUTCDate(j.getUTCDate()+4-n);let a=j.getUTCFullYear();return a+'-'+String(Math.ceil(((j-Date.UTC(a,0,1))/864e5+1)/7)).padStart(2,'0')}
 const etat=()=>{let t=S.tour??={best:0},s=semaine();if(t.sem!==s){t.sem=s;t.semBest=0}return t}
 const hasard=n=>{let g=[...semaine()].reduce((v,c)=>(v*31+c.charCodeAt(0))%2147483647,11)+n*7919;g=g*48271%2147483647;g=g*48271%2147483647;return g/2147483647}
 // Les mêmes adversaires pour tout le monde, renouvelés chaque semaine.
 function adversaire(f){
  let chef=f%5===0,l=Math.round(2+f*.85)+(chef?1:0),i
  if(chef)i=CHEFS[(f/5-1+Math.floor(hasard(0)*5))%5];else{let l=names.map((_,i)=>i).filter(i=>!CHEFS.includes(i)&&i!==12);i=l[Math.floor(hasard(f)*l.length)]}
  return {i,chef,l,evo:f>=20,vig:vigueur(f)}
 }
 // Passé les premiers étages, chaque adversaire est plus robuste et frappe plus fort que le précédent.
 function vigueur(f){return Math.pow(1.045,Math.max(0,f-3))}
 const dons=[
  ['griffe','Griffes affûtées','Tes attaques gagnent 12 % de force','outil0',r=>r.atk+=.12],
  ['ecorce','Peau d’écorce','Tu résistes 10 % mieux aux coups','Bois',r=>r.def=1/(1/r.def+.1)],
  ['festin','Festin','Toute l’équipe récupère 45 % de ses PV','Brochette',r=>S.team.forEach(a=>{if(a.hp)a.hp=Math.min(max(a),Math.round(a.hp+max(a)*.45))})],
  ['souffle','Second souffle','Un compagnon épuisé revient avec la moitié de ses PV','Potion',r=>{let a=S.team.find(a=>!a.hp);if(a)a.hp=Math.round(max(a)/2)},()=>S.team.some(a=>!a.hp)],
  ['embuche','Embuscade','Le prochain adversaire commence avec 30 % de PV en moins','outil3',r=>r.piege=1],
  ['source','Source claire','+8 % de PV pour l’équipe après chaque étage','Tisane',r=>r.source+=.08],
  ['bourse','Bourse pleine','Pièces doublées pendant 4 étages','menu0',r=>r.or=4]
 ]
 const paliers={5:['100 pièces',()=>S.money+=100],10:['Un œuf brillant',()=>{let o={i:oeufs103.espece(-1),rare:true,pas:900,fait:0};if((S.oeufs??=[]).length<3)S.oeufs.push(o);else(S.tour.oeufs??=[]).push(o)}],15:['8 cristaux',()=>S.bag.Cristal+=8],20:['Le chapeau Étoile polaire',()=>{}],25:['300 pièces',()=>S.money+=300],30:['La tenue Maître de l’horizon',()=>{}]}
 let run=null
 function hall(){
  let t=etat(),suiv=Object.keys(paliers).map(Number).find(n=>n>t.best)
  if(t.oeufs?.length&&(S.oeufs??=[]).length<3){S.oeufs.push(t.oeufs.pop());save();msg('Ton œuf brillant de la tour est dans ta couveuse !')}
  let v=[1,2,3,4,5].map(f=>adversaire(f))
  show('','<div class="tete90 tete94" style="--fond:#3d4f94"><div><small>ASCENSION</small><h2>La tour de l’horizon</h2></div></div><div class="hall106"><div class="cadran106"><small>CETTE SEMAINE</small><b>'+(t.semBest||0)+'</b><span>étage'+(t.semBest>1?'s':'')+'</span></div><div class="cadran106 or106"><small>MON RECORD</small><b>'+t.best+'</b><span>étage'+(t.best>1?'s':'')+'</span></div><div class="suite106"><small>PREMIERS ADVERSAIRES</small><div>'+v.map(a=>portrait(a,46)).join('')+'</div>'+(suiv?'<em>Étage '+suiv+' · '+paliers[suiv][0]+'</em>':'<em>Tu as gagné toutes les récompenses de palier !</em>')+'</div></div><p class="dit90">Les combats s’enchaînent et tes PV ne remontent pas tout seuls. Après chaque victoire, choisis une bénédiction. Un gardien t’attend tous les 5 étages. Ni potion ni capture ici ; toute l’équipe est soignée au départ et à la sortie.</p><div class="bas94">'+btn('Commencer l’ascension',debut,'green')+btn('Classement',()=>classement(true))+btn('Fermer',closeUI)+'</div>','boutique90 lieu94')
 }
 const soigner=()=>{for(let a of S.team)a.hp=max(a)}
 function debut(){if(room>=0||battle)return;soigner();run={f:1,atk:1,def:1,source:0,or:0,piege:0,gains:0,cristaux:0,dons:{}};let r=run;closeUI();portails130.traverser(portails130.parPorte.tour,()=>{if(run===r)monter()},{tard:true})}
 function monter(){
  let a=adversaire(run.f),r=run
  if(!S.team.some(a=>a.hp>0))return fin('Ton équipe est épuisée')
  prep100={asc:{atk:r.atk,def:r.def*a.vig,f:r.f},e:{l:a.l,vig:a.vig,evo:a.evo||undefined},piege:r.piege,log:(a.chef?'Gardien de l’étage '+r.f+' : ':'Étage '+r.f+' : ')+names[a.i]+' te barre la route !',suite:g=>{if(run!==r)return;g?gagne(a):fin('Tu t’arrêtes à l’étage '+r.f)}}
  r.piege=0;r.combat=true;fight(a.i,false,a.chef)
 }
 function gagne(a){
  let r=run,t=etat(),f=r.f,or=(5+f+(a.chef?15:0))*(r.or>0?2:1),neuf=f>t.best;r.combat=false;if(r.or>0)r.or--
  S.money+=or;r.gains+=or;if(a.chef){S.bag.Cristal+=2;r.cristaux+=2}
  for(let c of S.team)if(c.hp)c.hp=Math.min(max(c),Math.round(c.hp+max(c)*(.06+r.source)))
  t.best=Math.max(t.best,f);t.semBest=Math.max(t.semBest||0,f);let voie=typeof livre2!=='undefined'&&livre2.etage(f)
  let prix=voie?'<p class="palier106">🔔 La voie est libre ! Redescends quand tu veux : Sacha t’attend au pied de la tour.</p>':'';if(neuf&&paliers[f]){paliers[f][1]();prix+='<p class="palier106">🏅 Palier '+f+' · <b>'+paliers[f][0]+'</b></p>';sons99.air('trouve')}
  r.f++;save();barUpdate();choisir(or,a,prix)
 }
 function choisir(or,a,prix){
  let r=run,l=dons.filter(d=>!d[5]||d[5]()).filter(d=>d[0]!=='festin'||S.team.some(a=>a.hp&&a.hp<max(a)*.95)).sort(()=>Math.random()-.5).slice(0,3),n=adversaire(r.f)
  r.menu=true
  show('','<div class="tete90 tete94" style="--fond:#3d4f94"><div><small>ÉTAGE '+(r.f-1)+' FRANCHI</small><h2>Choisis une bénédiction</h2></div><strong>'+icones91.piece+'+'+or+'</strong></div>'+prix+'<div class="dons106">'+l.map(d=>btn('<span>'+dessin94(d[3])+'</span><b>'+d[1]+'</b><small>'+d[2]+'</small>'+(r.dons[d[0]]?'<i>× '+(r.dons[d[0]]+1)+'</i>':''),()=>{if(run!==r||!r.menu)return;r.menu=false;d[4](r);r.dons[d[0]]=(r.dons[d[0]]||0)+1;note(660,.14,.05,990);closeUI();monter()})).join('')+'</div><div class="equipe106"><div>'+S.team.map(c=>'<span class="'+(c.hp?'':'ko106')+'">'+portrait(c,40)+'<i><b style="width:'+100*c.hp/max(c)+'%"></b></i></span>').join('')+'</div><div class="apres106"><small>'+(n.chef?'⚠ GARDIEN · ':'')+'ÉTAGE '+r.f+'</small>'+portrait(n,46)+'<b>'+names[n.i]+'</b><small>Niv. '+n.l+' · '+arts74.noms[arts74.type(n)]+'</small></div></div><div class="bas94">'+btn('Redescendre avec mes gains',()=>fin('Tu redescends de l’étage '+(r.f-1)))+'</div>','boutique90 lieu94 pause106',true)
 }
 function fin(texte){
  let r=run,t=etat();if(!r)return;run=null;soigner();save();barUpdate()
  let fait=r.f-1
  show('','<div class="tete90 tete94" style="--fond:#3d4f94"><div><small>FIN DE L’ASCENSION</small><h2>'+texte+'</h2></div></div><div class="hall106"><div class="cadran106"><small>FRANCHIS</small><b>'+fait+'</b><span>étage'+(fait>1?'s':'')+'</span></div><div class="cadran106 or106"><small>MON RECORD</small><b>'+t.best+'</b><span>étage'+(t.best>1?'s':'')+'</span></div><div class="suite106"><small>GAGNÉ</small><div class="butin92">'+icones91.piece+'<b>+'+r.gains+'</b>'+(r.cristaux?supply('Cristal')+'<b>× '+r.cristaux+'</b>':'')+'</div><em>Ton équipe est soignée.</em></div></div><div class="bas94">'+btn('Recommencer',debut,'green')+btn('Classement',()=>classement(true))+btn('Fermer',closeUI)+'</div>','boutique90 lieu94')
  if(fait&&fait===t.best)sons99.air('histoire')
 }
 // --- Classement en ligne, seulement avec l'accord du joueur.
 let demande=0
 async function classement(sem){
  let t=etat(),db=cloud25.db,n=++demande
  let page=c=>show('','<div class="tete90 tete94" style="--fond:#3d4f94"><div><small>TOUR DE L’HORIZON</small><h2>Classement</h2></div></div><div class="ong90">'+btn('Cette semaine',()=>classement(true),sem?'ici90':'')+btn('Records',()=>classement(false),sem?'':'ici90')+'</div>'+c+'<div class="bas94">'+btn(t.public?'Me retirer du classement':'Participer au classement',()=>{t.public=!t.public;save();msg(t.public?'Tu y apparaîtras dans quelques instants.':'Tu n’apparais plus dans le classement.');setTimeout(()=>{if(demande===n&&!$('veil').hidden)classement(sem)},4500)},t.public?'':'green')+btn('Retour',hall)+'</div>','boutique90 lieu94')
  if(!db)return page('<p class="dit90">Le classement est réservé aux joueurs qui ont un compte.</p>'+btn('Créer mon compte',()=>inscription122.ouvrir('tour'),'green'))
  page('<p class="dit90" role="status">Chargement…</p>')
  let r;try{let {data,error}=await db.rpc('tower_board',{week_in:sem}).abortSignal(AbortSignal.timeout(8000));if(error)throw error;r=data}catch{r=null}
  if(demande!==n||$('veil').hidden||run)return
  if(!r)return page('<p class="dit90">Le classement ne répond pas. Réessaie dans un moment.</p>')
  let l=Array.isArray(r.top)?r.top:[],txt=v=>String(v??'').replace(/[&<>"']/g,'')
  page((l.length?'<ol class="rangs106">'+l.map(v=>'<li class="'+(v.moi?'moi106':'')+'"><b class="r'+Math.min(4,Number(v.rang)||4)+'">'+(Number(v.rang)||'')+'</b>'+portrait({i:Number.isInteger(v.pet)?v.pet:0},38)+'<span>'+txt(v.nom)+'</span><em>Étage '+(Number(v.etage)||0)+'</em></li>').join('')+'</ol>':'<p class="dit90">Personne pour l’instant. La première place est libre !</p>')+'<p class="dit90">'+(r.me?'Tu es '+(r.me.rang===1?'premier du classement':'à la '+Number(r.me.rang)+'e place')+' sur '+Number(r.total)+'.':t.public?'Franchis un étage'+(sem?' cette semaine':'')+' pour entrer au classement.':'Si tu participes, les autres joueurs verront ton prénom de jeu, ton meilleur étage et ton compagnon.')+'</p>')
 }
 // Quitter l'écran en pleine ascension y met fin proprement. La traversée du portail, elle, mène au premier combat.
 setInterval(()=>{if(run&&!run.combat&&!portails130.actif&&$('veil').hidden&&!battle)fin('Tu redescends de l’étage '+(run.f-1))},700)
 // --- Le bâtiment
 const g=group(world,X,groundY(X,Z),Z),pierre='#e9dcc3',ombre='#c9b596',bleu='#4b67ad'
 for(let k=0;k<3;k++)C(g,k%2?ombre:pierre,0,.09+k*.17,0,4.5-k*.4,.18,4.5-k*.4)
 for(let e=0;e<4;e++){let y=.5+e*1.75,r=3.1-e*.42;C(g,pierre,0,y+.8,0,r,1.6,r);C(g,ombre,0,y+1.64,0,r+.3,.16,r+.3);C(g,bleu,0,y+1.77,0,r+.12,.12,r+.12)
  for(let n=0;n<10;n++){let a=n*.628+.314;B(g,ombre,(r/2+.02)*Math.sin(a),y+.8,(r/2+.02)*Math.cos(a),.12,1.6,.12).rotation.y=a}
  if(e)for(let n=0;n<4;n++){let a=n*1.571;C(g,wood,(r/2)*Math.sin(a),y+.85,(r/2)*Math.cos(a),.62,.14,.62).rotation.set(Math.PI/2,0,-a);let v=O(g,'#ffdf7e',(r/2+.045)*Math.sin(a),y+.85,(r/2+.045)*Math.cos(a),.4,.5,.12);v.rotation.y=a}
  for(let n=0;n<7;n++){let a=n*.898+e*.5;O(g,n%2?leaf:'#7cc35a',(r/2+.1)*Math.sin(a),y+1.8,(r/2+.1)*Math.cos(a),.34,.24,.34)}}
 C(g,ombre,0,7.6,0,2.1,.2,2.1);for(let n=0;n<6;n++){let a=n*1.047;C(g,pierre,.78*Math.sin(a),8.2,.78*Math.cos(a),.17,1.1,.17)}K(g,bleu,0,9.5,0,2.5,1.6,2.5);K(g,'#6f8bd0',0,9.95,0,1.6,1.3,1.6);O(g,gold,0,10.7,0,.3,.3,.3)
 // porte
 B(g,wood,0,1.35,1.5,1.25,1.75,.26);O(g,wood,0,2.2,1.5,1.25,.9,.26);for(let s of [-1,1]){C(g,pierre,s*.86,1.2,1.75,.26,1.5,.26);O(g,gold,s*.86,2.05,1.75,.28,.28,.28);B(g,s<0?'#cf4f45':'#e0a23a',s*1.42,2.35,1.02,.5,1.2,.05).rotation.y=s*.9;K(g,s<0?'#cf4f45':'#e0a23a',s*1.42,1.62,1.02,.45,.3,.05).rotation.set(Math.PI,s*.9,0)}
 for(let k=0;k<3;k++)B(g,k%2?ombre:pierre,0,.08+k*.13,2.55-k*.24,1.9-k*.15,.16+k*.02,.4)
 batch(g)
 const phare=group(world,X,groundY(X,Z)+8.25,Z),coeur=mesh(phare,gem90,new T.MeshStandardMaterial({color:'#fff3b8',emissive:'#ffcf55',emissiveIntensity:1.1,roughness:.25}),0,0,0,.42,.85,.42),halo=mesh(phare,new T.SphereGeometry(.5,18,14),new T.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:.24,depthWrite:false}),0,0,0,1.5,1.7,1.5);halo.castShadow=halo.receiveShadow=false
 const anneau=mesh(phare,new T.TorusGeometry(1.75,.045,8,60),new T.MeshBasicMaterial({color:'#ffe9a8',transparent:true,opacity:.75}),0,-.2,0,1,1,1);anneau.castShadow=false
 block(X,Z,4.1,4.1);gridCache.clear();links.clear()
 // Volume invisible, pour qu’un clic sur la tour mène à sa porte au lieu de viser ce qu’il y a derrière.
 const volume=mesh(world,new T.CylinderGeometry(1.9,2.1,11,12),new T.MeshBasicMaterial({visible:false}),X,groundY(X,Z)+5.5,Z,1,1,1);volume.castShadow=volume.receiveShadow=false
 const entree=item(X,Z+2.75,'La tour de l’horizon',()=>{if(S.guide)return msg('Termine d’abord ta première journée.');hall()},volume,1.9)
 entree.site48=true;entree.at48=[X,Z]
 boucles99.push(()=>{if(room>=0||battle||dist(pos.x,pos.z,X,Z)>60)return;coeur.rotation.y=tick*.7;coeur.position.y=.08*Math.sin(tick*1.6);halo.scale.setScalar(1.5+.1*Math.sin(tick*2.1));anneau.rotation.set(1.35+.12*Math.sin(tick*.6),.12*Math.cos(tick*.6),0)})
 return {hall,debut,dons,classement,adversaire,semaine,entree,paliers,aller(){closeUI();if(room>=0)leave();go(entree.x,entree.z,entree)},get run(){return run}}
})()
