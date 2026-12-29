// Bruitages de Mossyvale : menus, pas, combats et ambiance de chaque lieu. Tout est synthétisé, sans fichier audio.
const bruits123=(()=>{
 const S1=()=>audioCtx.currentTime+.005,hasard=(a,b)=>a+Math.random()*(b-a),choix=l=>l[Math.floor(Math.random()*l.length)]
 // --- Outils : un souffle filtré et une note, avec attaque, durée, force et place à gauche ou à droite.
 function voie(o,pan,ferme){
  let c=audioCtx,n=o
  if(ferme){let q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=ferme;q.connect(n);n=q}
  if(pan){let p=c.createStereoPanner();p.pan.value=Math.max(-1,Math.min(1,pan));p.connect(n);n=p}
  return n
 }
 function env(o,t,a,v,d){let g=audioCtx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(Math.max(.00005,v*.012),t+a+d);g.gain.linearRampToValueAtTime(0,t+a+d+.02);g.connect(o);return g}
 function souf(o,t,f,d,v,{f2=0,q=1,a=.003,type='bandpass'}={}){
  let c=audioCtx,s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=sons99.souffle(c);s.loop=true
  b.type=type;b.Q.value=q;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+a+d)
  s.connect(b);b.connect(env(o,t,a,v,d));s.start(t,Math.random()*.9);s.stop(t+a+d+.05)
 }
 function ton(o,t,f,d,v,{f2=0,a=.004,type='sine',vib=0,vit=6}={}){
  let c=audioCtx,s=c.createOscillator();s.type=type;s.frequency.setValueAtTime(f,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+a+d)
  if(vib){let w=c.createOscillator(),g=c.createGain();w.frequency.value=vit;g.gain.value=vib;w.connect(g);g.connect(s.frequency);w.start(t);w.stop(t+a+d+.05)}
  s.connect(env(o,t,a,v,d));s.start(t);s.stop(t+a+d+.05)
 }
 const coup=(o,t,f,d,v)=>ton(o,t,f,d,v,{f2:f*.4,a:.003})

 // --- Menus
 const menus={
  clic(o,t){ton(o,t,720,.045,.07,{f2:560});souf(o,t,2600,.018,.09)},
  valide(o,t){ton(o,t,660,.06,.05,{type:'triangle'});ton(o,t+.055,990,.11,.045,{type:'triangle'})},
  retour(o,t){ton(o,t,600,.07,.05,{f2:400,type:'triangle'})},
  survol(o,t){ton(o,t,1250,.022,.011)},
  ouvre(o,t){souf(o,t,700,.17,.05,{f2:2600,a:.03,q:.8});ton(o,t+.02,440,.12,.022,{f2:660})},
  ferme(o,t){souf(o,t,2200,.15,.042,{f2:600,a:.02,q:.8});ton(o,t,560,.1,.018,{f2:390})},
  page(o,t){souf(o,t,3100,.1,.05,{f2:1700,a:.025,q:.7});souf(o,t+.075,4200,.05,.028,{q:.8})},
  refus(o,t){ton(o,t,233,.1,.07,{type:'triangle'});ton(o,t+.1,196,.16,.07,{type:'triangle'})},
  pieces(o,t){for(let [d,f] of [[0,1976],[.07,2637],[.15,2349]]){ton(o,t+d,f,.16,.034);ton(o,t+d,f*2.71,.05,.014)}},
  paye(o,t){for(let [d,f] of [[0,2349],[.06,1760]]){ton(o,t+d,f,.11,.034);ton(o,t+d,f*2.71,.04,.012)}souf(o,t+.02,3800,.05,.03)}
 }
 let muets={}
 function menu(nom,ecart=40){let o=sons99.sortie('menus'),m=performance.now();if(!o||m-(muets[nom]||-1e4)<ecart)return;muets[nom]=m;menus[nom](o,S1())}

 // --- Gestes dans la vallée
 const gestes={
  porte(o,t){souf(o,t,420,.07,.3,{q:2});ton(o,t+.03,210,.2,.03,{f2:270,type:'sawtooth'});souf(o,t+.24,260,.09,.4,{q:1.2})},
  grotte(o,t){souf(o,t,200,.9,.3,{f2:480,a:.25,q:.8});ton(o,t,92,1.1,.09,{f2:61,a:.1})},
  saut(o,t){souf(o,t,520,.09,.1,{f2:1300,q:.8})},
  atterrit(o,t){coup(o,t,140,.1,.13);souf(o,t,700,.07,.13,{q:.8})},
  cueille(o,t){for(let d of [0,.05,.11])souf(o,t+d,hasard(2600,4200),.05,.11,{q:.9});ton(o,t+.1,880,.09,.035,{f2:1175,type:'triangle'})},
  feuillage(o,t){for(let i=0;i<9;i++)souf(o,t+i*.055+Math.random()*.03,hasard(2400,5200),.08,.13*(1-i*.08),{q:.8});coup(o,t+.34,190,.08,.12);coup(o,t+.47,170,.08,.09)},
  plouf(o,t){souf(o,t,900,.22,.28,{f2:350,q:.7});ton(o,t+.03,300,.09,.09,{f2:720});ton(o,t+.13,420,.07,.06,{f2:900})},
  lancer(o,t){souf(o,t+.32,600,.2,.14,{f2:2400,a:.05,q:.9});for(let i=0;i<7;i++)souf(o,t+.42+i*.05,3600,.012,.05,{q:4})},
  touche(o,t){ton(o,t,1175,.09,.075,{type:'triangle'});ton(o,t+.1,1568,.2,.075,{type:'triangle'});souf(o,t,1000,.12,.14,{f2:500})},
  moulinet(o,t){for(let i=0;i<14;i++)souf(o,t+i*.055,3300,.012,.07,{q:4});souf(o,t,800,.3,.2,{f2:1600,q:.7})},
  // Outils, dans l’ordre du jeu : récolte, hache, bêche, pioche, filet, arrosoir.
  outil0(o,t){gestes.cueille(o,t)},
  outil1(o,t){souf(o,t,780,.07,.5,{q:2.2});coup(o,t,190,.1,.24)},
  outil2(o,t){souf(o,t,480,.14,.36,{f2:260,q:.8});coup(o,t,120,.08,.13)},
  outil3(o,t){ton(o,t,1480,.16,.05);ton(o,t,2210,.1,.035);souf(o,t,1700,.06,.36,{q:1.3});coup(o,t,150,.07,.16)},
  outil4(o,t){souf(o,t,900,.15,.17,{f2:2800,a:.04,q:.8})},
  outil5(o,t){for(let i=0;i<9;i++)ton(o,t+i*.045,hasard(900,1700),.04,.028,{f2:2100});souf(o,t,2600,.42,.07,{a:.06,q:.6})},
  // Au potager : semer, récolter, choisir une graine, planche mûre.
  outil6(o,t){for(let i=0;i<3;i++){souf(o,t+i*.05,hasard(500,800),.06,.17,{f2:300,q:.8});coup(o,t+i*.05,hasard(130,170),.05,.07)}},
  outil7(o,t){souf(o,t,700,.1,.3,{f2:1700,q:.8});coup(o,t,150,.08,.18);for(let i=0;i<3;i++)souf(o,t+.05+i*.04,hasard(2400,4200),.05,.1,{q:.9});ton(o,t+.07,392,.12,.05,{f2:784,type:'triangle'})},
  grain(o,t){for(let i=0;i<3;i++)souf(o,t+i*.03,hasard(2600,3800),.02,.09,{q:2.5});ton(o,t,880,.05,.03,{type:'triangle'})},
  // À la maison : poêle qui grésille, café versé, gorgée, bouchée, draps.
  cuit(o,t){for(let i=0;i<34;i++)souf(o,t+.3+i*.11+Math.random()*.06,hasard(3200,6200),.05,.05,{q:1.6});souf(o,t+.3,2600,3.9,.05,{a:.5,q:.5})},
  verse(o,t){for(let i=0;i<16;i++)ton(o,t+i*.11,hasard(380,520)+i*22,.07,.03,{f2:700+i*24});souf(o,t,1500,1.9,.05,{a:.2,q:.7})},
  gorgee(o,t){souf(o,t,1300,.2,.07,{f2:2300,a:.08,q:2});ton(o,t+.24,240,.08,.05,{f2:160})},
  croque(o,t){for(let d of [0,.12,.23])souf(o,t+d,hasard(1300,2100),.045,.13,{q:1.2})},
  drap(o,t){souf(o,t,900,.35,.13,{f2:380,a:.1,q:.6});souf(o,t+.12,2200,.25,.05,{a:.08,q:.6})},
  mur(o,t){[1047,1319,1760].forEach((f,i)=>ton(o,t+i*.07,f,.22,.028,{type:'triangle'}))}
 }
 // Traversée d’un portail (jeu/portails.js) : « entre » quand l’écran se ferme, « sort » quand il s’ouvre.
 // Genres : spores, givre, eau, soleil, roche et cristaux, lanternes, étoiles, courant d’air.
 const traversees=[
  (o,t,s)=>{for(let i=0;i<8;i++){let f=(s?760-i*55:330+i*60)*hasard(.95,1.05);ton(o,t+i*.07,f,.1,.045,{f2:f*1.35,type:'triangle'})}souf(o,t,s?1500:600,.55,.09,{f2:s?600:1700,a:.15,q:.9})},
  (o,t,s)=>{let l=[2093,2637,3136,3951,4699];(s?l.reverse():l).forEach((f,i)=>ton(o,t+i*.085,f,.45,.035));souf(o,t,s?6500:2600,.55,.075,{f2:s?2600:6500,a:.2,q:1.4})},
  (o,t,s)=>{souf(o,t,s?1700:350,.65,.26,{f2:s?380:1500,a:s?.03:.3,q:.6});for(let i=0;i<8;i++){let f=hasard(320,650)*(s?1.4:1);ton(o,t+i*.07,f,.07,.05,{f2:f*1.7})}},
  (o,t,s)=>{let l=[523,659,784,988,1175];(s?l.reverse():l).forEach((f,i)=>{ton(o,t+i*.08,f,.5,.045,{type:'triangle'});ton(o,t+i*.08,f*2,.3,.018)});souf(o,t,4200,.5,.03,{a:.25,q:.6})},
  (o,t,s)=>{souf(o,t,s?380:140,.6,.4,{f2:s?130:420,a:.12,q:.8});coup(o,t+(s?.32:.02),92,.24,.26);[1568,2349,1976].forEach((f,i)=>ton(o,t+.16+i*.11,f,.4,.035))},
  (o,t,s)=>{for(let i=0;i<5;i++)ton(o,t+i*.1,(s?[880,784,659,587,440]:[440,587,659,784,880])[i],.3,.05,{type:'triangle'});souf(o,t,360,.5,.13,{f2:s?240:700,a:.12,q:.7});for(let i=0;i<4;i++)souf(o,t+Math.random()*.5,2600,.013,.09,{q:2})},
  (o,t,s)=>{for(let i=0;i<9;i++)ton(o,t+i*.06,(s?3136-i*170:1568+i*190)*hasard(.98,1.02),.28,.026);ton(o,t,s?330:165,.6,.06,{f2:s?165:330,a:.15})},
  (o,t,s)=>souf(o,t,s?1900:380,.7,.3,{f2:s?420:2100,a:s?.05:.3,q:.9})
 ]
 let traverse=-1e4
 sons99.passage=(genre,moment)=>{let o=sons99.sortie();if(!o||!traversees[genre])return;traverse=performance.now();traversees[genre](o,S1(),moment==='sort')}
 function geste(nom,force=1){let o=sons99.sortie();if(!o||(nom==='grotte'||nom==='porte')&&performance.now()-traverse<1800)return;if(force!==1){let g=audioCtx.createGain();g.gain.value=force;g.connect(o);o=g}gestes[nom]?.(o,S1())}

 // --- Pas : jamais deux fois exactement le même, un peu à gauche puis un peu à droite.
 const sols={bois:[[320,.07,.5,1],[1500,.02,.1,1]],neige:[[2600,.16,.2,1],[1500,.09,.12,1]],eau:[[1100,.18,.3,1],[2700,.1,.12,.8]],chemin:[[1700,.06,.25,1],[420,.05,.2,1]],herbe:[[650,.1,.22,1],[3300,.07,.055,.7]],sable:[[900,.13,.2,.7],[3000,.09,.05,.7]],pierre:[[1150,.045,.27,1.6],[300,.05,.2,1]]}
 let pied=1
 function pas(sol,force=1){let o=sons99.sortie();if(!o)return;pied=-pied;let t=S1(),h=hasard(.86,1.16),v=hasard(.75,1.08)*force;o=voie(o,pied*.09);for(let [f,d,k,q] of sols[sol]||sols.herbe)souf(o,t,f*h,d,k*v*1.5,{q,f2:f*h*.8,a:.004})}
 function roue(){let o=sons99.sortie();if(!o)return;let t=S1();for(let i=0;i<3;i++)souf(o,t+i*.06,4300,.01,.05,{q:5})}
 function sabot(){let o=sons99.sortie();if(!o)return;let t=S1();for(let d of [0,.1]){coup(o,t+d,hasard(150,185),.07,.13);souf(o,t+d,700,.05,.11)}}

 // --- Combats : chaque élément a son départ et son impact.
 const departs=[
  (o,t)=>{for(let i=0;i<5;i++)souf(o,t+i*.055,hasard(2600,5000),.07,.1+.02*i,{q:.9});ton(o,t,310,.26,.04,{f2:620,type:'triangle'})},
  (o,t)=>{souf(o,t,320,.3,.3,{f2:1700,a:.09,q:.7});for(let i=0;i<7;i++)souf(o,t+Math.random()*.32,hasard(1800,4000),.014,.15,{q:2})},
  (o,t)=>{for(let i=0;i<6;i++){let f=hasard(300,560)*(1+i*.12);ton(o,t+i*.05,f,.07,.07,{f2:f*1.9})}souf(o,t,500,.28,.1,{f2:1300,a:.08,q:.8})},
  (o,t)=>{[2093,2637,3136,3951].forEach((f,i)=>ton(o,t+i*.055,f,.2,.036));souf(o,t,5200,.28,.055,{f2:7500,a:.1,q:1.5})},
  (o,t)=>{for(let i=0;i<9;i++)ton(o,t+i*.031,hasard(260,1900),.026,.05,{type:'sawtooth'});souf(o,t,3800,.27,.09,{q:2,a:.05})},
  (o,t)=>{souf(o,t,150,.3,.5,{f2:260,a:.07,q:.8});for(let i=0;i<4;i++)coup(o,t+i*.075,hasard(85,130),.08,.14)},
  (o,t)=>{ton(o,t,440,.36,.055,{f2:165,a:.06,vib:12,vit:9});ton(o,t,466,.36,.045,{f2:172,a:.06});souf(o,t,900,.34,.09,{f2:260,a:.16,q:1.2})},
  (o,t)=>{[784,988,1175,1568,1976].forEach((f,i)=>ton(o,t+i*.05,f,.22,.036,{type:'triangle'}));souf(o,t,6000,.28,.03,{a:.1})}
 ],impacts=[
  (o,t,k)=>{for(let i=0;i<4;i++)souf(o,t+i*.025,hasard(1800,4200),.09,.22*k,{q:.9});coup(o,t,210,.12,.24*k)},
  (o,t,k)=>{souf(o,t,1500,.36,.5*k,{f2:260,q:.6});coup(o,t,130,.22,.34*k);for(let i=0;i<6;i++)souf(o,t+.08+Math.random()*.3,hasard(2000,4200),.012,.14*k,{q:2})},
  (o,t,k)=>{souf(o,t,1900,.3,.4*k,{f2:420,q:.6});for(let i=0;i<5;i++)ton(o,t+.05+i*.045,hasard(500,900),.06,.05*k,{f2:1500});coup(o,t,150,.14,.2*k)},
  (o,t,k)=>{souf(o,t,5200,.16,.3*k,{q:.8});[3520,2794,4435,2349,3136].forEach((f,i)=>ton(o,t+i*.027,f,.2,.05*k));coup(o,t,190,.1,.2*k)},
  (o,t,k)=>{souf(o,t,3200,.11,.55*k,{f2:900,q:.5});ton(o,t,1400,.17,.09*k,{f2:90,type:'sawtooth'});souf(o,t+.1,300,.4,.26*k,{f2:120,q:.6})},
  (o,t,k)=>{coup(o,t,115,.3,.48*k);souf(o,t,320,.22,.6*k,{f2:130,q:.7});for(let i=0;i<5;i++)souf(o,t+.06+Math.random()*.25,hasard(700,1700),.03,.18*k,{q:1.6})},
  (o,t,k)=>{ton(o,t,220,.4,.17*k,{f2:52,vib:18,vit:13});souf(o,t,520,.32,.25*k,{f2:150,q:1});ton(o,t,233,.36,.1*k,{f2:58})},
  (o,t,k)=>{[1568,1976,2349,3136].forEach(f=>ton(o,t,f,.42,.05*k));souf(o,t,4500,.16,.19*k,{q:.7});coup(o,t,200,.12,.2*k)}
 ],neutre=(o,t,k)=>{souf(o,t,900,.09,.5*k,{f2:380,q:.7});coup(o,t,170,.14,.36*k)}
 // cote : 0 à gauche (nous), 1 à droite. info : critique, garde, rapport de force entre éléments, coup dévastateur.
 function attaque(element,action,cote,part,info={}){
  let o=sons99.sortie();if(!o)return
  let t=S1(),de=voie(o,cote?.4:-.4),vers=voie(o,cote?-.4:.4),x=t+.33,k=Math.min(1.35,.62+part*1.5)*(info.fort?1.15:1)
  if(action===0){souf(de,t,480,.2,.26,{f2:1500,a:.08,q:.8})}else departs[element](de,t)
  if(info.fort){ton(o,t,70,.34,.2,{f2:140,a:.2});coup(o,x,62,.5,.4)}
  if(info.garde){ton(vers,x,620,.3,.08,{type:'triangle'});ton(vers,x,1660,.2,.05);souf(vers,x,2100,.05,.28,{q:1.4});coup(vers,x,120,.1,.16);return}
  let r=info.rapport||1,ferme=action&&r<1?voie(vers,0,1100):vers
  ;(action===0?neutre:impacts[element])(ferme,x,action&&r<1?k*.8:k)
  if(info.critique){souf(vers,x,2600,.07,.42,{q:.6});ton(vers,x+.03,1760,.3,.075,{type:'triangle'});ton(vers,x+.09,2637,.4,.07)}
  else if(action&&r>1){ton(vers,x+.05,988,.16,.055,{type:'triangle'});ton(vers,x+.13,1319,.26,.055,{type:'triangle'})}
 }
 const combats={
  garde(o,t){ton(o,t,392,.3,.07,{type:'triangle',a:.02});ton(o,t+.04,587,.36,.06,{type:'triangle',a:.02});souf(o,t,1300,.25,.1,{f2:3200,a:.06,q:1.4})},
  potion(o,t){for(let i=0;i<4;i++)ton(o,t+i*.055,hasard(420,620),.05,.05,{f2:950});[1047,1319,1568].forEach((f,i)=>ton(o,t+.24+i*.08,f,.3,.05))},
  charge(o,t){ton(o,t,65,1,.13,{f2:190,a:.5});ton(o,t,131,1,.03,{f2:392,a:.6,type:'sawtooth'});souf(o,t,300,.9,.22,{f2:2300,a:.6,q:1.2})},
  releve(o,t){souf(o,t,1800,.18,.14,{f2:600,q:.8});ton(o,t+.17,523,.08,.06,{f2:1047,type:'triangle'})},
  fuite(o,t){for(let i=0;i<5;i++)souf(o,t+i*.085,700,.05,.26*(1-i*.17),{q:.9});souf(o,t,900,.4,.1,{f2:300,q:.7})},
  phase(o,t){souf(o,t,180,1.1,.42,{f2:900,a:.35,q:.7});ton(o,t,55,1.3,.26,{f2:41,a:.05});ton(o,t+.35,233,.8,.06,{type:'sawtooth',f2:220})},
  // Cocon : lancer, ouverture, fils de soie, fermeture, chute, secousses, puis réussite ou évasion (jeu/cocon.js donne le rythme).
  cocon(o,t){souf(o,t,600,.42,.17,{f2:2500,a:.14,q:.8});ton(o,t,420,.46,.045,{f2:990})},
  coconOuvre(o,t){souf(o,t,2300,.035,.2,{q:2});[784,1175,1568].forEach((f,i)=>ton(o,t+i*.045,f,.3,.038,{type:'triangle'}))},
  coconAspire(o,t){ton(o,t,330,.52,.06,{f2:1480,a:.12,vib:16,vit:13});souf(o,t,900,.5,.13,{f2:4200,a:.28,q:1.1});for(let i=0;i<6;i++)ton(o,t+.06+i*.075,[1047,1175,1319,1568,1760,2093][i],.12,.024)},
  coconFerme(o,t){souf(o,t,2400,.035,.36,{q:1.8});coup(o,t,240,.12,.2);ton(o,t+.02,988,.16,.055,{type:'triangle'})},
  coconPose(o,t){coup(o,t,190,.14,.3);souf(o,t,700,.07,.2,{f2:300,q:.8});coup(o,t+.365,230,.08,.12)},
  ...Object.fromEntries([0,1,2].map(i=>['secousse'+i,(o,t)=>{coup(o,t,270+i*26,.08,.2);souf(o,t,1500,.03,.16,{q:2});souf(o,t+.19,1300,.03,.1,{q:2});ton(o,t+.03,[523,587,698][i],.42,.05,{type:'triangle'});ton(o,t+.03,[784,880,1047][i],.34,.024)}])),
  scelle(o,t){souf(o,t,2700,.03,.3,{q:2});coup(o,t,260,.1,.14);[1047,1319,1568,2093].forEach((f,i)=>ton(o,t+.02+i*.05,f,.5-i*.05,.055-i*.006));souf(o,t+.1,6200,.5,.035,{a:.12})},
  ouvert(o,t){souf(o,t,1800,.18,.36,{f2:500,q:.7});coup(o,t,210,.14,.22);ton(o,t,620,.3,.07,{f2:190,type:'triangle'});for(let i=0;i<5;i++)souf(o,t+.05+i*.045,hasard(1800,3800),.02,.12,{q:2})}
 }
 function combat(nom,cote=.5){let o=sons99.sortie();if(o)combats[nom](voie(o,(cote-.5)*.8),S1())}
 // Altérations : poison, brûlure, sommeil, gel, paralysie.
 const maux=[(o,t)=>{for(let i=0;i<5;i++)ton(o,t+i*.07,hasard(170,300),.07,.09,{f2:120+i*30,type:'triangle'})},(o,t)=>{for(let i=0;i<9;i++)souf(o,t+Math.random()*.4,hasard(1500,3900),.016,.19,{q:2});souf(o,t,700,.35,.1,{q:.6,a:.05})},(o,t)=>{ton(o,t,523,.35,.06,{f2:392,a:.05,vib:5});ton(o,t+.32,440,.55,.06,{f2:294,a:.05,vib:5})},(o,t)=>{[2637,3136,2093,3951].forEach((f,i)=>ton(o,t+i*.06,f,.3,.038));souf(o,t,6000,.35,.05,{a:.05})},(o,t)=>{for(let i=0;i<8;i++)ton(o,t+i*.045,i%2?180:240,.03,.055,{type:'square'})}]
 function etat(i,retard=0){let o=sons99.sortie();if(o)maux[i]?.(o,S1()+retard)}

 // --- Bêtes et petits bruits de chaque lieu. v : force, selon la distance.
 const vie={
  mesange(o,t,v){let f=hasard(4600,5400);for(let i=0;i<choix([2,3,4]);i++){ton(o,t+i*.27,f,.07,v*.5);ton(o,t+i*.27+.12,f*.77,.09,v*.5)}},
  merle(o,t,v){let n=choix([4,5,6]);for(let i=0;i<n;i++){let f=hasard(1750,2850),d=hasard(.09,.22);ton(o,t,f,d,v*.55,{f2:f*hasard(.82,1.25),a:.02,vib:18,vit:22});t+=d+hasard(.05,.13)}},
  pinson(o,t,v){let f=hasard(4300,4900);for(let i=0;i<9;i++)ton(o,t+i*.075-i*i*.002,f*(1-i*.055),.045,v*(.25+i*.035),{f2:f*(1-i*.055)*.86});ton(o,t+.6,2500,.1,v*.55,{f2:3900})},
  moineau(o,t,v){for(let i=0;i<choix([2,3,5]);i++)ton(o,t+i*hasard(.13,.2),hasard(3100,3700),.045,v*.5,{f2:hasard(3900,4500)})},
  coucou(o,t,v){for(let i=0;i<choix([2,3]);i++){ton(o,t+i*1.15,659,.17,v*.8,{a:.03});ton(o,t+i*1.15+.33,523,.26,v*.8,{a:.03})}},
  pic(o,t,v){for(let i=0;i<14;i++)souf(o,t+i*.048,1150,.02,v*2.2*(1-i*.045),{q:4})},
  hibou(o,t,v){ton(o,t,392,.32,v*.9,{a:.08,f2:370});for(let i=0;i<3;i++)ton(o,t+.95+i*.24,392,i===2?.45:.12,v*.85,{a:.04,f2:365})},
  chouette(o,t,v){for(let i=0;i<12;i++)ton(o,t+i*.075,740-i*14,.04,v*(.35+.05*Math.min(i,6)))},
  grillon(o,t,v){let f=hasard(4100,4700);for(let j=0;j<choix([3,4,5]);j++)for(let i=0;i<3;i++)ton(o,t+j*.34+i*.043,f,.022,v*.42)},
  grenouille(o,t,v){let f=hasard(420,640);for(let j=0;j<choix([1,2,3]);j++)for(let i=0;i<8;i++)ton(o,t+j*.5+i*.031,f+i*14,.018,v*.55,{type:'triangle'})},
  cigale(o,t,v){for(let i=0;i<46;i++)souf(o,t+i*.036,6200,.018,v*1.3*Math.sin(Math.PI*(i+1)/47),{q:7})},
  mouette(o,t,v){let n=choix([2,3,4]);for(let i=0;i<n;i++){let f=hasard(1250,1450);ton(o,t+i*.36,f,.22,v*.42,{f2:f*.72,a:.05,type:'triangle',vib:35,vit:28})}},
  poule(o,t,v){for(let i=0;i<choix([3,4,6]);i++){let f=i%4===3?760:540;ton(o,t+i*.19,f,i%4===3?.16:.05,v*.4,{f2:f*.7,type:'triangle'});souf(o,t+i*.19,1300,.04,v*.6,{q:3})}},
  dauphin(o,t,v){for(let i=0;i<choix([1,2,3]);i++){let f=hasard(2600,3600);ton(o,t+i*.24,f,.17,v*.4,{f2:f*hasard(1.4,1.8),a:.02,vib:60,vit:30})}for(let i=0;i<9;i++)souf(o,t+.5+i*.035,5200,.012,v*.9,{q:6})},
  baleine(o,t,v){ton(o,t,150,1.7,v*.9,{f2:330,a:.4,vib:7,vit:4});ton(o,t+1.6,330,1.9,v*.8,{f2:115,a:.2,vib:9,vit:5});ton(o,t+1.6,662,1.6,v*.2,{f2:232,a:.3})},
  souffle(o,t,v){souf(o,t,1500,1.1,v*2.6,{f2:600,a:.06,q:.5})},
  plouf(o,t,v){souf(o,t,900,.3,v*2.4,{f2:300,a:.01,q:.6});ton(o,t+.03,220,.12,v*.6,{f2:90})},
  vague(o,t,v){souf(o,t,700,2,v*2.6,{f2:180,a:.05,q:.4})},
  conque(o,t,v){for(let [k,g] of [[1,.9],[2,.4],[3,.2]])ton(o,t,174*k,1.6,v*g,{f2:178*k,a:.25,type:'triangle',vib:2,vit:5})},
  poisson(o,t,v){souf(o,t,1200,.12,v*2,{f2:500,q:.8});ton(o,t+.05,400,.07,v*.6,{f2:900})},
  goutte(o,t,v){let f=hasard(950,1700);ton(o,t,f,.06,v*.9,{f2:f*1.7});ton(o,t+.13,f*1.1,.045,v*.35,{f2:f*1.8})},
  cristal(o,t,v){let f=choix([1568,1760,2093,2349]);ton(o,t,f,1.1,v*.4);ton(o,t,f*2.76,.5,v*.15);ton(o,t+.21,f*1.5,.9,v*.25)},
  rafale(o,t,v){souf(o,t,380,1.5,v*3,{f2:720,a:1,q:2.4})},
  gravats(o,t,v){for(let i=0;i<6;i++)souf(o,t+i*hasard(.05,.09),hasard(700,1900),.03,v*2.2*(1-i*.13),{q:2})},
  bateau(o,t,v){for(let i=0;i<3;i++)ton(o,t+i*.13,hasard(150,175),.13,v*.4,{f2:190,a:.05,type:'sawtooth',vib:9,vit:31})},
  bulles(o,t,v){for(let i=0;i<choix([4,6,9]);i++){let f=hasard(320,760);ton(o,t+i*hasard(.06,.12),f,.05,v*.7,{f2:f*1.7})}},
  page(o,t,v){souf(o,t,2700,.16,v*1.8,{f2:1500,a:.05,q:.8});souf(o,t+.14,3900,.06,v*1.1)},
  tasse(o,t,v){ton(o,t,3100,.2,v*.35);ton(o,t,5200,.1,v*.2);ton(o,t+hasard(.12,.3),3350,.16,v*.25)},
  bois(o,t,v){souf(o,t,500,.05,v*2,{q:4});ton(o,t,180,.14,v*.4,{f2:150,type:'triangle'})},
  drapeau(o,t,v){for(let i=0;i<5;i++)souf(o,t+i*hasard(.08,.13),420,.06,v*2.4,{q:1})},
  cloche(o,t,v){ton(o,t,392,2.6,v*1.1);ton(o,t,784*1.003,1.8,v*.5);ton(o,t,940,1.3,v*.34);ton(o,t,1568*1.01,.8,v*.2)}
 }
 // Écart moyen entre deux bruits, en secondes, puis les bruits possibles de jour et de nuit.
 const lieux={
  'marché':[4.5,['moineau','moineau','pinson','mesange','bois'],['grillon','chouette']],
  'pré':[3.6,['mesange','pinson','moineau','merle'],['grillon','grillon','hibou']],
  roche:[5.5,['rafale','gravats','merle'],['rafale','chouette']],
  verger:[3.2,['merle','pinson','mesange','moineau'],['grillon','hibou']],
  bois:[4,['coucou','pic','merle','mesange'],['hibou','chouette','grillon']],
  futaie:[4.2,['coucou','pic','merle'],['hibou','chouette','grillon']],
  lac:[4.4,['poisson','mesange','grenouille','merle'],['grenouille','grenouille','grillon']],
  givre:[6.5,['cristal','rafale'],['cristal','rafale','chouette']],
  port:[4.6,['mouette','mouette','bateau'],['bateau']],
  ruines:[5,['cigale','gravats','rafale'],['grillon','rafale']],
  ciel:[6,['rafale','cristal'],['rafale','cristal']],
  large:[6,['mouette','bateau'],['bateau']],
  recif:[2.6,['bulles','goutte'],['bulles','goutte']],
  mine:[3.4,['goutte','gravats','goutte'],['goutte','gravats','goutte']],
  grotte:[3,['goutte','goutte','gravats'],['goutte','goutte','gravats']],
  glace:[4,['cristal','goutte'],['cristal','goutte']],
  temple:[5.5,['rafale','gravats'],['rafale','gravats']],
  serre:[4.2,['goutte','moineau','feuilles'],['goutte','grillon']],
  ferme:[4.5,['poule','poule','bois'],['bois']],
  labo:[2.8,['bulles','tasse'],['bulles']],
  livres:[7,['page','bois'],['page','bois']],
  cafe:[4.8,['tasse','tasse','bois'],['tasse','bois']],
  arene:[5,['drapeau'],['drapeau']],
  maison:[9,['bois'],['bois']],
  soin:[0,[],[]]
 }
 vie.feuilles=(o,t,v)=>{for(let i=0;i<4;i++)souf(o,t+i*.06,hasard(2500,4500),.07,v*1.2,{q:.8})}
 const pieces=['maison','soin','maison','cafe','livres','labo','arene','cafe','serre','ferme','maison','grotte','grotte','grotte','glace','grotte','temple','maison','cafe','maison']

 // --- Fonds continus : chacun est un même souffle filtré, dont seule la force change.
 const recettes={
  vent:['bandpass',420,.8],feuilles:['bandpass',2300,.6],eau:['bandpass',900,.7],filet:['bandpass',2500,1],chute:['lowpass',1500,.4],
  mer:['lowpass',620,.5],pluie:['highpass',2100,.4],gouttes:['bandpass',1150,.6],toit:['lowpass',480,.6],feu:['lowpass',330,.6],creux:['lowpass',170,.8]
 }
 let fonds=null
 function preparer(o){
  if(fonds)return fonds;let c=audioCtx,b=c.createBuffer(1,c.sampleRate*6,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  // La fin rejoint le début en fondu, pour que la boucle ne s’entende pas.
  let n=Math.floor(c.sampleRate*.4);for(let i=0;i<n;i++){let u=i/n;d[i]=d[i]*Math.sqrt(u)+d[d.length-n+i]*Math.sqrt(1-u)}
  fonds={}
  for(let [k,[type,f,q]] of Object.entries(recettes)){
   let s=c.createBufferSource(),e=c.createBiquadFilter(),g=c.createGain(),p=c.createStereoPanner();s.buffer=b;s.loop=true;s.loopEnd=5.6;s.playbackRate.value=hasard(.93,1.07);e.type=type;e.frequency.value=f;e.Q.value=q;g.gain.value=0
   s.connect(e);e.connect(g);g.connect(p);p.connect(o);s.start(0,Math.random()*5);fonds[k]={e,g,p,f}
  }
  return fonds
 }
 // De quel côté de l’écran se trouve un point de la vallée.
 function cote(x,z){
  let dx=x-pos.x,dz=z-pos.z,l=Math.hypot(dx,dz);if(l<.5)return 0
  let m=first||tp?eye.matrixWorld.elements:null,a=m?m[0]:1,b=m?m[2]:0,n=Math.hypot(a,b)||1
  return .75*Math.min(1,l/4)*(dx*a+dz*b)/(l*n)
 }
 const pres=(x,z,r)=>{let k=Math.max(0,1-dist(pos.x,pos.z,x,z)/r);return k*k}
 let suivant=0,tic=0,pair=0,dernier=0,lieuAvant='',prochainFeu=0,orage=0,argent=null,heure=null,nomAvant=null,dehors=true
 function endroit(){
  if(typeof mine110!=='undefined'&&mine110.visible)return typeof wagonnet136!=='undefined'&&wagonnet136.dehors?'pré':'mine'
  if(ocean78.active){let o=ocean78.etat;return o.recif?'recif':o.voile?'large':'port'}
  if(hall21)return ['grotte','glace','grotte','temple'][hall21.i]
  if(room>=0)return pieces[room]||'maison'
  if(run17||flight18||isle18(pos.x,pos.z)>=0)return 'ciel'
  let a=district48(pos.x,pos.z);if(a===square48)return 'marché';if(a)return ['roche','verger','bois','lac'][districts48.indexOf(a)]
  return ['futaie','givre','port','ruines'][region(pos.x,pos.z)]||(pres(16,16,7)?'lac':'pré')
 }
 // Appelée à chaque image ; ne travaille que dix fois par seconde.
 function ambiance(){
  if(!audioCtx||document.hidden)return
  let c=audioCtx,t=c.currentTime;if(t-dernier<.1&&t>=dernier)return;dernier=t
  let o=sons99.sortie('amb');if(!o||!(opts.ambiance123??.8)){if(fonds)for(let k in fonds)fonds[k].g.gain.setTargetAtTime(0,t,.1);return}
  let F=preparer(o),l=endroit(),h=S.clock%1440,nuit=h<345||h>=1185,hiver=season()===3,mouille=S.sky===2&&!hiver
  let ferme=!$('veil').hidden,mine=l==='mine',mer=ocean78.active,dedans=room>=0||mine||l==='recif',vol=!!flight18
  dehors=!dedans
  let k=(battle?.35:ferme?.55:1)*(typeof film110!=='undefined'&&film110.actif?.7:1),v={},cotes={}
  let onde=(p,q=0)=>.5+.5*Math.sin(t*p+q),bouge=.55+.3*onde(.31)+.15*onde(.83,2)
  if(!dedans){
   v.vent={roche:.1,givre:.12,ciel:.13,ruines:.09,port:.05,large:.08}[l]||.045;if(vol)v.vent=.2
   if(mouille||hiver&&S.sky===2)v.vent*=1.4;v.vent*=bouge
   v.feuilles=(hiver||mer||['givre','port','ruines','ciel','roche'].includes(l)?0:['bois','futaie','verger'].includes(l)?.02:.011)*bouge
   if(mouille){v.pluie=.034;v.gouttes=.04}
   if(mer)v.mer=.3*(.45+.55*onde(.72)**2)
   else if(room<0&&!vol&&!run17){
    let chute=pres(fxWater,-17,15),font=pres(3.04,.2,7.5),lac=Math.max(pres(26,32,19),pres(16,16,8)),cote1=pos.x>30?Math.min(1,(pos.x-30)/14):0
    v.chute=.21*chute;cotes.chute=cote(fxWater,-17);v.filet=.05*font;cotes.filet=cote(3.04,.2)
    v.eau=.06*lac*(.6+.4*onde(1.3));cotes.eau=pres(26,32,19)>pres(16,16,8)?cote(26,32):cote(16,16)
    v.mer=.26*cote1*cote1*(.4+.6*onde(.62)**2);cotes.mer=cote(48,pos.z)
    let b=S.bivouac85;if(b&&b.fin>S.clock)v.feu=.3*pres(b.x,b.z,8),cotes.feu=cote(b.x,b.z)
   }
  }else{
   if(['grotte','glace','temple','mine'].includes(l))v.creux=.24*(.7+.3*onde(.4)),v.vent=l==='glace'||l==='temple'?.035*bouge:.012
   else if(l==='recif')v.creux=.26,v.eau=.02*(.6+.4*onde(1.1))
   else{v.creux=.04;if(mouille)v.toit=.12,v.gouttes=.009;if(l==='serre'&&mouille)v.gouttes=.03;if(l==='arene')v.vent=.03*bouge
    if([0,7,10,17,18,19].includes(room))v.feu=.13}
   if(hall21?.i===2)v.mer=.1*(.4+.6*onde(.6))
  }
  for(let n in F){let f=F[n];f.g.gain.setTargetAtTime((v[n]||0)*k,t,n==='pluie'||n==='gouttes'||n==='toit'?.8:.3);f.p.pan.setTargetAtTime(cotes[n]||0,t,.15)}
  F.vent.e.frequency.setTargetAtTime((vol?620:l==='givre'?330:420)*(.75+.5*bouge),t,.3)
  // Le feu crépite.
  if(v.feu>.01&&t>prochainFeu){prochainFeu=t+hasard(.05,.5);let g=voie(o,cotes.feu||0);for(let i=0;i<choix([1,1,2,3]);i++)souf(g,t+i*hasard(.02,.06),hasard(1500,3800),.013,Math.min(.16,v.feu*.75)*hasard(.3,1)*k,{q:2.2})}
  // L’horloge des maisons.
  if([0,4,7,10].includes(room)&&!battle){if(tic<t-1)tic=t+.2;while(tic<t+.3){pair^=1;souf(voie(o,.35),tic,pair?2300:1750,.014,.05*k,{q:7});tic+=.75}}
  // Le tonnerre s’entend aussi de l’intérieur, étouffé.
  if(mouille&&dedans&&!mine&&!mer&&!hall21){if(!orage)orage=t+hasard(12,30);else if(t>orage){orage=t+hasard(24,55);tonnerre(true)}}else orage=0
  if(l!==lieuAvant){lieuAvant=l;suivant=t+hasard(.8,2.2)}
  if(battle||ferme){suivant=Math.max(suivant,t+1.2);return}
  sonner(o,t)
  let [ecart,jour,soir]=lieux[l];if(!ecart||t<suivant)return
  let aube=h>=300&&h<480;suivant=t+ecart*hasard(.6,1.5)*(aube&&!dedans?.65:1)*(hiver&&!dedans?1.6:1)
  let liste=nuit&&!aube?soir:jour,oiseaux=['mesange','merle','pinson','moineau','coucou','pic'],insectes=['grillon','cigale','grenouille']
  if(!dedans)liste=liste.filter(n=>!(hiver&&(insectes.includes(n)||['coucou','merle','poisson'].includes(n)))&&!(mouille&&(oiseaux.includes(n)||n==='grillon'||n==='cigale'||n==='hibou')))
  if(!liste.length)return
  // Chaque bruit vient d’un endroit précis : plus loin, il est plus faible et plus sourd.
  let loin=Math.random(),pan=hasard(-.8,.8);vie[choix(liste)](voie(o,pan,dedans?0:7500-5200*loin),t+.02,(dedans?.042:.062)*(1-.68*loin))
 }
 // La cloche du village sonne midi et vingt heures.
 function sonner(o,t){
  let h=Math.floor(S.clock%1440/60);if(heure===null||room>=0||ocean78.active){heure=h;return}
  if(h===heure)return;let avant=heure;heure=h;let n=h===12&&avant===11?3:h===20&&avant===19?2:0,d=dist(pos.x,pos.z,0,-4);if(!n||d>46)return
  let q=voie(o,cote(0,-4),5200-80*d);for(let i=0;i<n;i++)vie.cloche(q,t+.1+i*1.7,.1*(1-d/60))
 }
 function tonnerre(sourd=false){
  let o=sons99.sortie('amb');if(!o)return;let t=S1(),k=sourd?.4:1,q=voie(o,hasard(-.5,.5),sourd?150:900)
  souf(q,t,170,2.2,.85*k,{type:'lowpass',f2:70,a:.12,q:.7});souf(q,t+.35,120,2.4,.6*k,{type:'lowpass',f2:55,a:.3,q:.7});if(!sourd)souf(q,t,850,.35,.13,{f2:220,q:.5})
 }
 // La bourse tinte dès que le nombre de pièces change, où que ce soit.
 function bourse(){
  let m=Number(S.money)||0;if(intro||nomAvant!==S.name||argent===null){nomAvant=S.name;argent=m;return}
  if(m!==argent){menu(m>argent?'pieces':'paye',120);argent=m}
 }
 function frame(){ambiance();bourse()}

 // --- Écoute de l’interface
 const bouton=e=>e.target.closest?.('button,a[href],summary,select,input[type=range],input[type=checkbox],[role=button],#place,#time')
 function presser(b){if(b.disabled)return;let c=b.classList;menu(b.id==='close'||/^(Fermer|Retour|Plus tard|Fuir|Annuler|×)/.test(b.textContent.trim())?'retour':c.contains('green')?'valide':'clic')}
 addEventListener('pointerdown',e=>{let b=e.button?null:bouton(e);if(b)presser(b)})
 // Un bouton choisi au clavier fait le même bruit qu’à la souris.
 addEventListener('click',e=>{if(e.isTrusted&&!e.detail){let b=bouton(e);if(b)presser(b)}},true)
 let survole=null
 addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;let b=e.target.closest?.('button,summary,[role=button]');if(b===survole)return;survole=b;if(b&&!b.disabled)menu('survol',55)},{passive:true})
 // Fenêtres : elles s’ouvrent, se ferment et tournent leurs pages.
 function surveiller(){
  const voile=$('veil'),muette=/\b(fight|battle36|title|mer78|evolution38|quarry46)\b/;const page=()=>voile.className+'|'+($('panel').querySelector('.scroll39')?.dataset.tab??'')
  let vu=!voile.hidden,classe=page()
  const oeil=new MutationObserver(()=>{
   let v=!voile.hidden,n=page(),avant=classe;if(v===vu&&n===classe)return
   let m=muette.test(n)||muette.test(avant)&&v!==vu;if(!m&&!intro){if(v!==vu)menu(v?'ouvre':'ferme',90);else if(n!==avant)menu('page',90)}
   vu=v;classe=n
  })
  oeil.observe(voile,{attributes:true,attributeFilter:['hidden','class']});oeil.observe($('panel'),{childList:true})
 }
 if(typeof document!=='undefined')document.addEventListener('visibilitychange',()=>{if(typeof audioCtx==='undefined'||!audioCtx)return;document.hidden?audioCtx.suspend():audioCtx.resume()})
 const message=t=>{if(/^(Il te manque|Il manque|Pas assez|Plus de|Reviens|Ressources insuff|Attaque en recharge|Impossible|Trop |Équipe épuisée|Déjà|Encore )/.test(t))menu('refus',200);else if(/quipe est en (pleine )?forme !$/.test(t))sons99.air('soin');else if(/ \+\d+ PV$/.test(t))combat('potion')}
 return {menu,menus,gestes,geste,pas,sols,roue,sabot,attaque,combat,combats,etat,maux,vie,lieux,pieces,tonnerre,frame,surveiller,message,endroit,get fonds(){return fonds}}
})()
