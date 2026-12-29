// Les nouveautés s'ouvrent une par une, au rythme de l'aventure.
const decouverte110=(()=>{
 const liste=[
  ['tenue',()=>chap()>=2,()=>'<svg viewBox="0 0 48 48"><ellipse cx="24" cy="33" rx="21" ry="7.5" fill="#e0a23a" stroke="#7a4a22" stroke-width="2"/><path d="M11 32Q10 11 24 11T37 32Q24 38 11 32Z" fill="#ffd35a" stroke="#7a4a22" stroke-width="2"/><path d="M11 27Q24 33 37 27L37 32Q24 38 11 32Z" fill="#2f7d5b"/><circle cx="34" cy="28" r="5" fill="#fff" stroke="#7a4a22" stroke-width="1.5"/><circle cx="34" cy="28" r="2" fill="#f0a02c"/></svg>','Ta garde-robe','Coiffures, tenues et chapeaux : change de style quand tu veux.','H',()=>garde99.ouvrir()],
  ['fiche',()=>S.caught>=1&&S.wins+S.caught>=3,()=>portrait(S.team[0],52),'Ton compagnon te suit','Ouvre sa fiche pour le caresser, le nourrir et lui donner un surnom.','C',null,'c'],
  ['oeufs',()=>chap()>=3,()=>oeufs103.dessin({i:0},46),'Des œufs dans la nature','Des nids apparaissent chaque jour. Marche avec un œuf pour le faire éclore !','N',()=>oeufs103.couveuse()],
  ['monture',()=>S.team.some(a=>a.evo||a.l>=8&&a.aff>=60),()=>portrait(S.team[0],52),'En selle !','Un de tes compagnons est assez grand pour te porter. Mets-le en tête de ton équipe.','G',null,'g'],
  ['tour',()=>chap()>=5&&Math.max(...S.team.map(a=>a.l))>=5,()=>dessin94('Cristal'),'La tour de l’horizon','Au nord-est du village : des étages de plus en plus durs et une bénédiction après chaque victoire.','',()=>tour106.aller(),'','Y aller']
 ],chap=()=>S.chap92||0
 const d=document.createElement('aside');d.id='nouveau110';d.hidden=true;d.setAttribute('role','status');document.body.append(d)
 let montre=null,duree=0,attente=45
 const libre=()=>S.name&&!globalThis.foyer140?.occupe&&!intro&&!S.guide&&room<0&&!battle&&!cast&&!placing&&!flight18&&!rowing48&&!run17&&$('veil').hidden&&!document.body.classList.contains('taking39')&&($('fete92')?.hidden??true)
 function vu(){if(!montre)return;(S.decouvert??={})[montre[0]]=1;montre=null;d.hidden=true;attente=75;save()}
 function ouvre(v){
  montre=v;duree=24
  d.innerHTML='<i>'+v[2]()+'</i><div><small>NOUVEAU</small><b>'+v[3]+'</b><p>'+v[4]+'</p><div class="actions110"></div></div>'
  let l=d.querySelector('.actions110'),b=document.createElement('button');b.type='button';b.innerHTML=(v[8]||'Essayer')+(v[5]?' <kbd>'+v[5]+'</kbd>':'')
  b.onclick=()=>{if(!libre())return;vu();v[6]?v[6]():window.dispatchEvent(new KeyboardEvent('keydown',{key:v[7],bubbles:true}))}
  let p=document.createElement('button');p.type='button';p.className='tard110';p.textContent='Plus tard';p.onclick=vu
  if(v[0]!=='monture')l.append(b);l.append(p);if(v[0]==='monture')p.textContent='Compris'
  d.hidden=false;sons99.air('trouve')
 }
 // Une partie déjà avancée connaît ces activités : rien ne s'affiche.
 let tri=false
 setInterval(()=>{
  if(!S.name||intro||S.guide)return
  if(!tri){tri=true;if(!S.decouvert){S.decouvert={};for(let v of liste)if(v[1]()&&chap()>2)S.decouvert[v[0]]=1}}
  if(montre){d.hidden=!libre();if(!d.hidden&&(duree-=.5)<0)vu();return}
  if(!libre())return
  if((attente-=.5)>0)return
  let v=liste.find(v=>!S.decouvert[v[0]]&&v[1]());if(v)ouvre(v);else attente=5
 },500)
 return {liste,ouvre}
})()
