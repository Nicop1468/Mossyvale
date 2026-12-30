// Les bâtiments, pièce par pièce : ce qu'on trouve vraiment dans un centre de soins, une épicerie, un café, une bibliothèque…
// Les formes viennent de mobilier.js. Rien ne dépasse des zones où le héros ne marche pas (voir free dans monde.js).
const salles144=(()=>{
 const T=THREE,PI=Math.PI,{F,G,TEINTES,RELIURES}=mobilier144,{pave,barre,nuance,vers,graine,en,dans}=details143.outils
 const {UNI,BOIS,PLANCHE,PIERRE,TISSU,EMAIL,METAL,OSIER,LUEUR,FRUIT,PAILLE,VERNI}=G,{CH,NOYER,SOMBRE,MIEL,CREME,LIN,LAITON,FER,ACIER,CUIVRE,BLANC,TERRE,VERT,VIF,ROUGE}=TEINTES
 const {equerre,surface,coussin,feuille,fleur,boule,rond,disque,tore,fil,place,verre,assiette,tasse,chope,theiere,pomme,carotte,patate,chou,potiron,tomate,oeuf,pain,baguette,croissant,brioche,tarte,gateau,fromage,poisson,bocal,bouteille,conserve,sac,panier,cagette,tas,pot,plante,bouquet,plat,pile,ouvert,encrier,parchemin,feuilleP,lampeBureau,bougie,lanterne,lit,chevet,comptoir,rayonnage,rangee,chaise,tabouret,gueridon,table,tringle,cadre}=F
 const DESSUS=1.312
 // Accroché au mur latéral : +z local regarde la pièce.
 const mural=(s,y,z,f)=>place(s*5.83,y,z,-s*PI/2,1,f)
 const coins=(n,k,s=1.5)=>{for(let c of [-1,1])plante(n,c*5.15,0,-3.3,s,k)}
 // Suspension émaillée au-dessus d'un comptoir.
 function suspension(x,z,k,y=2.5){barre(SOMBRE,UNI,[x,y+.2,z],[x,3.4,z],.012);rond(k,EMAIL,x,y,z,[[.03,.24],[.05,.2],[.1,.15],[.24,.05],[.27,0],[.262,0],[.23,.045],[.09,.13],[.03,.16]].reverse(),26);tore(LAITON,METAL,x,y+.002,z,.268,.008,PI/2);boule('#ffe2a0',LUEUR,x,y+.04,z,.13,.15,.13)}
 function crochets(s,z,n,f){mural(s,1.72,z,()=>{pave(NOYER,BOIS,0,0,.02,n*.3,.12,.04);for(let i=0;i<n;i++){let x=(i-(n-1)/2)*.28;fil(LAITON,METAL,[[x,.01,.04],[x,-.01,.1],[x,.04,.13]],.01,8,6);f?.(i,x)}})}
 const torchon=(x,y,z,k,w=.2,h=.42)=>surface(k,TISSU,10,8,(u,v)=>[x+(u-.5)*w*(.45+.55*Math.min(1,v*2.4)),y-h*v,z+.03+.022*Math.sin(u*16)*(1-v*.4)],true,p=>Math.sin((p.y)*46)>.72?.62:1)
 const serviette=(x,y,z,k,w=.34,n=3,ry=0)=>place(x,y,z,ry,1,()=>{for(let i=0;i<n;i++){let c=Array.isArray(k)?k[i%k.length]:k;pave(c,TISSU,.006*(i%2),.035+i*.066,0,w,.034,.26,0,0,0,.016);pave(c,TISSU,0,.035+i*.066,.004,w-.01,.06,.24,0,0,0,.028)}})
 // Un panneau d'ardoise écrit à la craie, tracé en petits traits.
 function ardoise(w,h,l){pave(NOYER,VERNI,0,0,.02,w,h,.04,0,0,0,.015);pave('#2b3a35',PIERRE,0,0,.035,w-.1,h-.1,.03);let r=graine(l*77+5);pave('#f0ead8',UNI,0,h/2-.13,.053,w*.46,.035,.004,0,0,0,.001);for(let i=0;i<l;i++){let y=h/2-.25-i*(h-.36)/l,x=-w/2+.12;while(x<w*.2){let e=.03+.06*r();pave(i%3===1?'#f0c987':'#dfe6dc',UNI,x+e/2,y,.053,e,.018,.004,0,0,0,.001);x+=e+.022}pave('#e79a8a',UNI,w/2-.16,y,.053,.09,.02,.004,0,0,0,.001)}}

 const SALLES={
  1(t){ // Centre de soins
   lit(-4,.35,'#7fb3a8',{bois:'#e6dcc6'});lit(4,.35,'#5e93b8',{bois:'#e6dcc6'})
   for(let s of [-1,1]){chevet(s*5.35,-1.62,'#e2d6bd',y=>{rond(BLANC,EMAIL,.1,y,-.05,[[0,0],[.05,0],[.075,.05],[.07,.15],[.04,.2],[.05,.24],[.04,.235],[0,.1]],16);verre(()=>rond('#dff2f5',UNI,-.1,y,.08,[[0,0],[.032,0],[.038,.12]],14));disque('#8fcbd8',EMAIL,-.1,y+.04,.08,.032,.07,14)})
    // Fiche au pied du lit.
    place(s*4,.72,2.13,0,1,()=>{pave(MIEL,BOIS,0,0,0,.24,.32,.015,-.12);feuilleGrille()});plante('langue',s*5.2,0,-3.35,1.4,'#e9e2d2')}
   comptoir('#9fcdbf','#d8c7a6')
   pave(ROUGE,EMAIL,0,.66,-2.19,.4,.13,.03);pave(ROUGE,EMAIL,0,.66,-2.189,.13,.4,.03)
   for(let i=0;i<4;i++)bouteille(1.02+i*.2,DESSUS,-2.72+.06*(i%2),['#b5533f','#7a5a32','#3f7f8a','#7a5a32'][i],{croix:true,s:.95})
   bocal(1.86,DESSUS,-2.62,'#fbfaf4',{lisse:true,s:.95,bouchon:ACIER});serviette(-1.55,DESSUS,-2.75,['#ffffff','#bfe0d8'],.36,4)
   // Stéthoscope, registre et trousse.
   fil('#2d3a40',UNI,[[-.95,DESSUS+.02,-2.6],[-.78,DESSUS+.02,-2.42],[-.55,DESSUS+.02,-2.45],[-.5,DESSUS+.02,-2.68],[-.7,DESSUS+.02,-2.78],[-.9,DESSUS+.02,-2.72]],.013,30,7);disque(ACIER,METAL,-.96,DESSUS+.022,-2.61,.04,.022);ouvert(.42,DESSUS,-2.6,.75)
   // Armoire à pharmacie et grande croix au fond.
   place(0,2.3,-4.22,0,1,()=>{pave('#f4efe2',EMAIL,0,0,.03,.98,.98,.06,0,0,0,.02);pave(ROUGE,EMAIL,0,0,.075,.74,.24,.05);pave(ROUGE,EMAIL,0,0,.076,.24,.74,.05)})
   for(let s of [-1,1])place(s*1.3,2.2,-4.12,0,1,()=>{pave('#efe6d2',PLANCHE,0,0,-.12,.72,.86,.03);for(let q of [-1,1]){pave('#efe6d2',PLANCHE,q*.35,0,0,.03,.86,.26);pave('#efe6d2',BOIS,0,q*.43,.01,.76,.03,.3)}for(let y of [-.4,-.02,.36])pave('#d9ccb0',BOIS,0,y,.05,.66,.025,.22);for(let r=0;r<2;r++)for(let i=0;i<4;i++)(i+r)%3?bouteille(-.24+i*.16,-.385+r*.38,.06,['#7a5a32','#3f7f8a','#a8503c','#4d7f58'][(i+r)%4],{croix:true,s:.75}):bocal(-.24+i*.16,-.385+r*.38,.06,'#e9dfc6',{s:.85,lisse:true});verre(()=>pave('#dff0f2',UNI,0,0,.14,.64,.78,.01));for(let q of [-1,1])pave('#e2d6bd',PLANCHE,q*.33,0,.14,.05,.84,.03)})
   // Bassine et planche anatomique d'un Brindoux.
   for(let s of [-1,1])mural(s,2.05,-2.95,()=>{pave(NOYER,VERNI,0,.52,.02,.86,.05,.05);pave(NOYER,VERNI,0,-.52,.02,.86,.05,.05);pave('#f6eeda',UNI,0,0,.012,.8,1.04,.012);boule(s<0?'#8fc25a':'#e68a4a',UNI,0,-.06,.02,.42,.4,.02);for(let q of [-1,1]){boule(s<0?VERT:'#c9603a',UNI,q*.12,.2,.02,.12,.26,.02,0,0,-q*.4);boule('#33261f',UNI,q*.08,0,.03,.04,.055,.01)}for(let i=0;i<4;i++){let q=i%2?1:-1,y=.24-.16*i;barre('#a8503c',UNI,[q*.13,y,.03],[q*.3,y+.04,.03],.004);pave('#8d8273',UNI,q*.32,y+.06,.02,.1,.014,.004,0,0,0,.001)}})
  },
  2(t){ // Épicerie
   coins('langue','#8a6a46');comptoir('#d9a94e');boutiqueRayons()
   // Étals de gauche : trois cagettes inclinées par table.
   for(let z of [-.62,1.06])place(-4,0,z,0,1,()=>{for(let a of [-1,1])for(let b of [-1,1])pave(NOYER,PLANCHE,a*.82,.26,b*.55,.09,.52,.09);pave(NOYER,BOIS,0,.52,0,1.86,.07,1.32);pave(NOYER,BOIS,0,.16,0,1.7,.05,1.1);sac(-.45,.18,.05,.62,'#cdb78c',{marque:'#a8503c'});sac(.35,.18,-.05,.6,'#d8c49c',{marque:VERT})
    let l=z<0?['patate','chou','oignon']:['pomme','carotte','tomate'];l.forEach((n,i)=>place(-.6+i*.6,.6,.0,0,1,()=>cagette(0,0,0,.56,.2,1.16,{rx:.13,dedans(){
     if(n==='pomme')tas(.46,1.04,.12,.155,(x,y,z,k)=>pomme(x,y,z,.15,k%3?ROUGE:'#d9a53a',k));if(n==='patate')tas(.46,1.04,.13,.15,(x,y,z,k)=>patate(x,y+.04,z,.13,k));if(n==='tomate')tas(.46,1.04,.18,.14,(x,y,z)=>tomate(x,y,z,.14))
     if(n==='chou')tas(.4,1,.08,.26,(x,y,z)=>chou(x,y,z,.27),.03);if(n==='oignon')tas(.46,1.04,.12,.13,(x,y,z,k)=>rond(k%4?'#c98a4a':'#8d3f5a',FRUIT,x,y,z,[[0,0],[.045,.012],[.065,.05],[.05,.095],[.014,.12],[.01,.15],[0,.155]],12,.2*Math.sin(k),0,.2*Math.cos(k*3)))
     if(n==='carotte')for(let r=0;r<2;r++)for(let k=0;k<7;k++)carotte(-.18+k*.06+.02*(r%2),.17+.05*r,.02+(k%2)*.1-r*.12,.36,.1*Math.sin(k*3),PI/2-.05)
     pave('#2f3f39',PIERRE,0,.2,.6,.22,.13,.015,-.1);pave('#f0ead8',UNI,0,.21,.61,.13,.018,.004,-.1,0,0,.001)}})))})
   // Table de droite, où attendent les cocons : nappe et pieds.
   for(let z of [-.51,1.03]){table(4,z,1.8,1.32,.8,CH);surface(z<0?'#b8573f':'#3f7d78',TISSU,28,20,(u,v)=>{let a=(u-.5)*2.06,b=(v-.5)*1.5,X=Math.min(.9,Math.max(-.9,a)),q=Math.abs(a)-.9;return [4+X+(q>0?Math.sign(a)*.015:0),.806-(q>0?q*1.9:0),z+b*.6]},true,p=>Math.sin((p.z+p.y)*26)>.6?1.22:1)}
   for(let i=0;i<3;i++)panier(3.4+i*.62,.02,.28,.24,.2,{k:nuance('#c08f52',.85+.12*i),dedans:()=>{for(let k=0;k<7;k++){let a=k*.9;i===1?oeuf(.11*Math.sin(a)*(k?1:0),.13,.11*Math.cos(a)*(k?1:0),.1,k%2?'#f2dcc0':'#e0b58e'):i?boule('#8a5a34',FRUIT,.12*Math.sin(a),.15,.12*Math.cos(a),.1,.09,.1):boule('#5d8f45',FRUIT,.12*Math.sin(a)*(k?1:0),.16,.12*Math.cos(a)*(k?1:0),.12,.1,.12)}}})
   // Comptoir : caisse mécanique, balance, bonbons, papier kraft.
   caisse(1.22,-2.66);balance(-1.25,-2.62);bocal(-.62,DESSUS,-2.82,'#d9617a',{lisse:true,s:1.1});bocal(-.4,DESSUS,-2.86,'#e8b23f',{lisse:true,s:1.1,ry:.3});bocal(-.18,DESSUS,-2.8,'#6aa352',{lisse:true,s:1.1});disque('#b98a5a',PAILLE,.45,DESSUS+.07,-2.75,.07,.44,18,0,0,PI/2)
   sac(2.55,0,-3.1,1.25,'#dccaa2',{ouvert:'#e9d7a8'});sac(-2.55,0,-3.15,1.25,'#cdb78c',{ouvert:'#7a4a2e'});mural(-1,0,0,()=>{});crochets(1,-1.9,4,(i,x)=>i%2?tresse(x):torchon(x,-.0,.09,['#e9dcc2','','#cf8a6a',''][i]))
   for(let i=0;i<3;i++)suspension([-1.5,0,1.5][i],-2.35,'#b8573f',i===1?9:2.42)
  },
  3(t){ // Café
   coins('buisson',TERRE,1.4);comptoir('#a8452f')
   for(let s of [-1,1]){let x=s*3.91,z=.48;gueridon(x,z,1,1.115,s<0?'#c65a46':'#c65a46')
    for(let u of [-1,1])tabouret(x,z+u*1.29,'#b8402f',.62,1.15)
    tasse(x-.05*s,1.12,z+.56,1.25);tasse(x+.1,1.12,z-.58,1.25,BLANC,'#8a4a24');bouquet(x-.42,1.12,z,.85,['#f69177','#ffe6b5','#c98bc0'],'#73a799')
    if(s<0){assiette(x+.34,1.12,z+.08,.2,BLANC,LAITON);croissant(x+.27,1.14,z+.06,.4);croissant(x+.42,1.14,z+.12,-.7)}else{assiette(x+.36,1.12,z+.05,.22,BLANC,LAITON);tarte(x+.36,1.14,z+.05,.17)}
    for(let u of [-1,1]){place(x+.24*u,1.122,z+u*.5,.2*u,1,()=>{pave(ACIER,METAL,0,.004,0,.02,.008,.13,0,0,0,.003);boule(ACIER,METAL,0,.006,.08,.036,.012,.055)});pave('#f6eedd',TISSU,x-.3*u,1.126,z+u*.54,.15,.012,.17,0,.3,0,.004)}}
   // Le comptoir de Mina : pains, gâteau sous cloche, machine à café, tasses.
   place(-1.42,DESSUS,-2.62,0,1,()=>{panier(0,0,0,.29,.17,{dedans(){for(let i=0;i<5;i++)baguette(-.17+i*.08,.2+.03*(i%2),-.02,.6,PI/2-.15+.08*i,0,.35)}})});for(let i=0;i<3;i++)brioche(-.92+i*.2,DESSUS+.02+(i===1?.0:0),-2.52,1);pave(CH,BOIS,-.72,DESSUS+.012,-2.52,.72,.024,.3)
   gateau(.02,DESSUS+.1,-2.62,.17);rond(LAITON,METAL,.02,DESSUS,-2.62,[[0,0],[.12,0],[.1,.015],[.025,.03],[.025,.09],[0,.1]],20);verre(()=>rond('#e9f7f8',UNI,.02,DESSUS+.12,-2.62,[[.23,0],[.23,.2],[.19,.28],[.1,.33],[0,.345]],28));boule(LAITON,METAL,.02,DESSUS+.49,-2.62,.05)
   machineCafe(.92,-2.72);for(let i=0;i<3;i++)for(let j=0;j<2;j++)tasse(1.46+i*.15,DESSUS+j*.1,-2.62,1,j?BLANC:'#e9c9b8',BLANC,false,.6+i);theiere(1.75,DESSUS,-2.86,.85,'#417974',2.6)
   // Étagère à bocaux sous l'enseigne, et ardoise des plats du jour.
   pave(vers(NOYER,MIEL,.3),BOIS,0,1.92,-4.14,2.9,.05,.3);for(let s of [-1,1])equerre(s*1.2,1.9,-4.14);for(let i=0;i<11;i++)i%4===3?theiere(-1.3+i*.26,1.945,-4.13,.6,['#c65a46','#e0b34a'][i%2],i):bocal(-1.3+i*.26,1.945,-4.13,['#6a3b22','#b5723a','#7ba05a','#c98a4a','#8f3a3a'][i%5],{toile:i%2&&'#c65a46',s:.9})
   mural(-1,2.12,-2.95,()=>ardoise(.95,1.15,6));mural(1,2.12,-2.95,()=>ardoise(.95,1.15,5));for(let s of [-1,1])suspension(s*1.54,-2.43,'#a8452f')
  },
  4(t){ // Bibliothèque
   coins('fougere','#6b7a5a',1.25);comptoir('#3f6a55','#5f3a24')
   for(let s of [-1,1])rayonnage(s*3.48,(r,a,b,y,z)=>rangee(a,b,y,z+.04,.46,r*3+(s>0?17:1)),'#6b4028',{rangs:5})
   // Échelle roulante.
   for(let q of [-1,1])barre(MIEL,PLANCHE,[-2.62+q*.2,.02,-3.05],[-2.62+q*.2,2.86,-3.62],.024);for(let i=0;i<8;i++)barre(MIEL,BOIS,[-2.82,.3+i*.34,-3.107-.067*i],[-2.42,.3+i*.34,-3.107-.067*i],.018)
   // Tables de lecture.
   for(let s of [-1,1]){let x=s*4;table(x,0,1.96,1.24,.9,NOYER);ouvert(x-.1*s,.9,.12,1.05,s*.12,s>0);lampeBureau(x+.68*s,.9,-.32,s<0?'#2f6b5a':'#8d3530',1.15);encrier(x+.45,.9,.3,1);parchemin(x-.6,.9,-.36,.34,.4);pile(x-.55*s,.9,.36,[[RELIURES[0],.3,.06,.22],[RELIURES[6],.27,.05,.2],[RELIURES[3],.24,.045,.19]],.3);feuilleP(x+.1,.9,-.36,.2,.27,.5)
    chaise(x,1.02,PI,{t:'#7f3b32'});chaise(x,-1.05,0,{t:'#7f3b32'})
    // Piles à ranger, sur un petit chariot.
    place(s*4.3,0,2.02,s*.1,1,()=>{for(let a of [-1,1]){pave(NOYER,PLANCHE,a*.4,.42,0,.04,.62,.4);for(let b of [-1,1])disque(FER,METAL,a*.36,.055,b*.16,.055,.03,14,0,0,PI/2)}pave(CH,BOIS,0,.14,0,.78,.035,.38);pave(CH,BOIS,0,.46,0,.78,.035,.38);rangee(-.36,.36,.16,0,.27,s>0?23:29);rangee(-.36,.2,.48,0,.3,s>0?31:37);barre(LAITON,METAL,[-.4,.76,-.16],[-.4,.76,.16],.014)})}
   // Globe, registre et presse-papiers au comptoir.
   globe(1.35,DESSUS,-2.68,.95);ouvert(0,DESSUS,-2.55,.9);encrier(.5,DESSUS,-2.6);pile(-1.35,DESSUS,-2.66,[[RELIURES[2],.36,.07,.26],[RELIURES[8],.33,.055,.24],[RELIURES[9],.3,.06,.23],[RELIURES[10],.27,.04,.2]],.1);lampeBureau(-.78,DESSUS,-2.78,'#2f6b5a',1.1)
   for(let s of [-1,1])mural(s,2.1,-2.95,()=>carteMurale(s))
  },
  5(t){ // Laboratoire
   coins('langue','#dfe6e8');comptoir('#6f9fbd','#d3d9da')
   for(let s of [-1,1])rayonnage(s*3.48,(r,a,b,y,z)=>{for(let i=0,n=9;i<n;i++){let x=a+(i+.5)*(b-a)/n,k=['#5fb3c8','#d06a4e','#7cb35a','#e0b23f','#9a7ac0','#e9dfc6'][(i*5+r*2+(s>0?1:0))%6];(i+r)%5===4?conserve(x,y,z,k,1.2):(i+r)%3===0?bocal(x,y,z,k,{lisse:true,s:1.25}):(i+r)%3===1?fiole(x,y,z,k,1.1):bouteille(x,y,z,k,{s:1.05})}},'#8a6a4c',{rangs:4})
   // Capsules d'étude : socle boulonné, tuyaux, coussin, hublot.
   for(let s of [-1,1]){let x=s*4;disque('#59656d',METAL,x,.06,0,1.02,.12,40);rond('#7d8a92',METAL,x,.12,0,[[0,0],[.96,0],[.98,.02],[.94,.26],[.98,.3],[.98,.34],[0,.34]],40);disque('#8fd0d6',TISSU,x,.47,0,.84,.06,36);for(let i=0;i<12;i++){let a=i*PI/6;boule(ACIER,METAL,x+.99*Math.sin(a),.12,.99*Math.cos(a),.07,.05,.07)}
    verre(()=>rond('#bfe6ee',UNI,x,.46,0,[[.88,0],[.88,1.96]],40));rond('#7d8a92',METAL,x,2.4,0,[[0,.3],[.3,.28],[.7,.2],[.96,.08],[.98,0],[.9,0],[0,.02]].reverse(),40);for(let i=0;i<4;i++){let a=i*PI/2+.78;barre(ACIER,METAL,[x+.93*Math.sin(a),.44,.93*Math.cos(a)],[x+.93*Math.sin(a),2.42,.93*Math.cos(a)],.026)}
    fil(CUIVRE,METAL,[[x,2.68,0],[x,2.95,0],[x+s*.6,3.1,0],[x+s*1.78,3.1,-.2]],.045,20,10);place(x-s*.62,.02,1.12,-s*.4,1,()=>{pave('#59656d',METAL,0,.42,0,.5,.8,.2,0,0,0,.03);pave('#263238',EMAIL,0,.62,.095,.38,.2,.03);for(let i=0;i<9;i++)pave('#7fe0c0',LUEUR,-.15+i*.037,.6+.05*Math.sin(i*1.7),.113,.02,.02+.04*(i%3),.004,0,0,0,.001);for(let i=0;i<3;i++){disque([ROUGE,LAITON,VERT][i],EMAIL,-.12+i*.12,.38,.11,.03,.03,14,PI/2);disque(ACIER,METAL,-.12+i*.12,.24,.108,.035,.02,14,PI/2)}})}
   microscope(-.5,DESSUS,-2.6);portoir(.35,DESSUS,-2.6);alambic(1.35,DESSUS,-2.68);ouvert(-1.35,DESSUS,-2.56,.85,.1,true);fiole(-.95,DESSUS,-2.86,'#e0b23f',1.1);boule('#bcd9e2',EMAIL,.82,DESSUS+.05,-2.5,.1)
   mural(-1,2.1,-2.95,()=>carteMurale(2));mural(1,2.1,-2.95,()=>ardoise(1.1,1.1,5));for(let s of [-1,1])suspension(s*1.54,-2.43,'#4f7f9c')
  },
  6(t){ // Arène
   for(let s of [-1,1]){
    // Gradins à planches, contremarches et coussins.
    for(let j=0;j<3;j++){let x=s*(3.98+j*.56),h=.42+j*.38;for(let i=0;i<3;i++)pave(nuance(CH,.88+.08*((i+j)%3)),BOIS,x+s*(i-1)*.18,h-.03,-.2,.17,.06,5.4,0,0,0,.012);pave(nuance(NOYER,.85),BOIS,x-s*.25,h/2-.03,-.2,.04,h-.06,5.36);for(let z of [-2.9,-1.1,.7,2.46])pave(NOYER,PLANCHE,x-s*.23,h/2,z,.07,h,.09);for(let i=0;i<4;i++)if((i*3+j+(s>0?1:0))%4)coussin(['#8d4a86','#c9943a','#4b7aa0','#b8573f'][(i+j)%4],x,h+.055,-2.2+i*1.3+.2*j,.42,.12,.42,0,.1*i,0,LAITON)}
    // Bannière : hampe, drap lourd, emblème, franges.
    let x=s*3.35;barre(NOYER,VERNI,[x-.66,3.28,-3.7],[x+.66,3.28,-3.7],.03);for(let q of [-1,1])boule(LAITON,METAL,x+q*.68,3.28,-3.7,.09)
    surface('#6d3f86',TISSU,24,22,(u,v)=>{let p=v>.86?(v-.86)/.14:0;return [x+(u-.5)*1.06,3.27-2.15*v-(p?p*.34*(1-Math.abs(u*2-1)):0),-3.68+.035*Math.sin(u*13+v*2)*(.3+v)]},true,(p)=>Math.abs(Math.abs(p.x-x)-.46)<.035?2.1:1)
    disque(LAITON,METAL,x,2.36,-3.6,.29,.02,32,PI/2);disque('#6d3f86',TISSU,x,2.36,-3.588,.24,.02,32,PI/2);for(let i=0;i<5;i++){let a=i*PI*2/5;boule(LAITON,METAL,x+.13*Math.sin(a),2.36+.13*Math.cos(a),-3.57,.1,.17,.02,0,0,-a)}boule('#f6dd96',METAL,x,2.36,-3.56,.1,.1,.03)
    // Coin du dresseur : seau, serviette, bouteille.
    place(s*2.95,0,-3.35,0,1,()=>{rond(CH,PLANCHE,0,0,0,[[0,.02],[.15,.02],[.2,.32],[.185,.32],[.14,.05],[0,.05]],18);for(let y of [.08,.26])tore(FER,METAL,0,y,0,.165+y*.14,.01,PI/2);disque('#8fcbd8',EMAIL,0,.25,0,.17,.02)})
   }
   // Rond de combat : tatami cousu, corde et bornes.
   disque('#d8b06f',TISSU,0,.07,.52,1.5,.05,56);disque('#8d4a86',TISSU,0,.085,.52,1.34,.05,56);tore('#f3e3c0',TISSU,0,.108,.52,.86,.016,PI/2,0,0,PI*2,48);for(let q of [-1,1])pave('#f3e3c0',TISSU,q*.42,.111,.52,.05,.008,.62,0,0,0,.002)
   // Estrade du gardien et trophées.
   for(let i=0;i<2;i++){pave(nuance(NOYER,.95+.1*i),BOIS,0,.06+i*.12,-3.1-.16*i,2.5-.5*i,.12,1.7-.36*i,0,0,0,.02)}surface('#a03c46',TISSU,10,14,(u,v)=>{let z=-3.7+v*1.75,y=z<-2.6?.246:z<-2.25?.246-.12*(z+2.6)/.35:.126;return [(u-.5)*1.1,Math.max(y,z>-2.22?.02:0),z]},true,p=>Math.abs(Math.abs(p.x)-.48)<.04?1.5:1)
   place(0,1.95,-4.1,0,1,()=>{pave(NOYER,BOIS,0,0,0,2.2,.06,.32);for(let q of [-1,1])equerre(q*.9,-.03,-.01);for(let i=0;i<5;i++)trophee(-.86+i*.43,.03,0,i===2?1.3:.9,[ACIER,LAITON,'#e8bd55',LAITON,CUIVRE][i])})
  },
  7(t){ // Auberge
   lit(-4,.35,'#a8505f',{nu:true});lit(4,.35,'#4f7f69',{carre:true,motif:quilt(4),bande:'#f0d9a8'});comptoir('#9c4a55')
   for(let s of [-1,1]){chevet(s*5.35,-1.62,NOYER,y=>{s<0?bougie(.05,y,0,.13,1.1):lampeBureau(.05,y,0,'#8d3530',.95);plat(RELIURES[s>0?2:6],-.13,y,.08,.17,.04,.12,.3)});plante(s<0?'geranium':'fougere',s*5.2,0,-3.35,1.3,TERRE)
    place(s*4,0,2.52,0,1,()=>{for(let a of [-1,1]){pave(NOYER,PLANCHE,a*.55,.2,0,.05,.4,.38)}pave(CH,BOIS,0,.41,0,1.24,.05,.42,0,0,0,.015);s<0?valise(0,.436,0):serviette(-.2,.436,0,['#f6eedd','#c98b8f','#f6eedd'],.42,3);if(s>0)coussin('#c9943a',.36,.52,0,.36,.16,.34,.1,.3,0,LAITON)})}
   // Tableau des clés sur le mur du fond, avec numéros de laiton.
   place(0,1.78,-4.22,0,1,()=>{pave(NOYER,BOIS,0,0,.02,1.7,.5,.04,0,0,0,.015);for(let r=0;r<2;r++)for(let i=0;i<6;i++){let x=-.68+i*.27,y=.14-r*.24;disque(LAITON,METAL,x,y+.03,.05,.03,.01,14,PI/2);boule(LAITON,METAL,x,y-.03,.06,.022);if((i*5+r*3)%7>1){tore(ACIER,METAL,x,y-.055,.065,.022,.005);barre(ACIER,METAL,[x,y-.075,.065],[x,y-.14,.065],.006);pave(ACIER,METAL,x+.012,y-.13,.065,.025,.012,.006,0,0,0,.002);pave(ROUGE,TISSU,x-.02,y-.11,.07,.025,.06,.01,0,0,.2,.003)}}})
   // Accueil : sonnette, registre, bouquet, bougeoir.
   sonnette(1.05,DESSUS,-2.42);ouvert(.25,DESSUS,-2.55,.9);encrier(.72,DESSUS,-2.68);bouquet(-1.5,DESSUS,-2.68,1.05,['#f1a3b0','#fff3d2','#d8606a']);bougie(1.62,DESSUS,-2.68,.16,1.2);assiette(-.72,DESSUS,-2.56,.17,BLANC,LAITON);for(let i=0;i<4;i++)pomme(-.72+(i<3?.075*Math.sin(i*2.1):0),DESSUS+(i<3?.02:.12),-2.56+(i<3?.075*Math.cos(i*2.1):0),.125,i%2?'#d9a53a':ROUGE,i)
   crochets(-1,-2.75,3,(i,x)=>i===1?manteau(x):torchon(x,0,.09,i?'#e9dcc2':'#7f9c8a',.24,.5));mural(1,2.1,-2.95,()=>carteMurale(1));for(let s of [-1,1])suspension(s*1.54,-2.43,'#9c4a55')
  },
  8(t){ // Serre : établis de bois, chaque plante a sa forme.
   let l=['tomate','fougere','geranium','salade','orchidee','langue','cactus','buisson','semis','touffe','geranium','tomate'],n=0
   for(let s of [-1,1])for(let j=0;j<4;j++){let z=-2+j*1.38;place(s*4,0,z,0,1,()=>{
    for(let a of [-1,1])for(let b of [-1,1])pave(NOYER,PLANCHE,a*1.05,.33,b*.42,.08,.66,.08);for(let i=0;i<5;i++)pave(nuance(CH,.86+.07*(i%3)),BOIS,0,.68,-.42+i*.21,2.3,.045,.195);pave(NOYER,BOIS,0,.2,0,2.14,.04,.8);for(let b of [-1,1])pave(NOYER,BOIS,0,.62,b*.46,2.2,.09,.03)
    for(let i=0;i<4;i++)i%2?pot(-.8+i*.5,.22,.1,.7):i?sac(-.8+i*.5,.22,0,.7,'#7a5a3e',{marque:VIF}):rond(TERRE,PIERRE,-.8,.22,.1,[[0,0],[.1,0],[.15,.22],[0,.22]],16)
    if((j+(s>0?1:0))%3===2){pave('#6b4a30',BOIS,0,.74,0,2,.09,.76);for(let a=0;a<8;a++)for(let b=0;b<3;b++){pave('#3f2a1c',PIERRE,-.86+a*.245,.775,-.24+b*.24,.2,.04,.2);let X=-.86+a*.245,Z=-.24+b*.24;for(let q=0;q<4;q++)feuille((a+b)%3?'#8fd06a':VIF,X,.79,Z,q*1.57+a,.09+.02*(b%2),.05,.9,.6,3)}}
    else for(let i=-1;i<=1;i++){let k=l[n++%12];plante(k,i*.73,.703,.05*i,1.02,[TERRE,'#c98a5a','#8f9c86'][(n+j)%3],...(k==='geranium'?[['#d8485a','#f08a3c','#c86ab0'][n%3]]:k==='orchidee'&&n%2?['#f3e3b0']:[]))}
   })}
   // Au fond : l'établi de rempotage.
   place(0,0,-3.3,0,1,()=>{table(0,0,3.4,1,.92,CH);for(let i=0;i<4;i++)pot(-1.4+i*.16,.92,-.2+.12*(i%2),.55);arrosoir(-.62,.92,.05,.9,'#6f9c98');pave('#6b4a30',BOIS,.25,.98,0,.62,.12,.44);disque('#3f2a1c',PIERRE,.25,1.04,0,.2,.05,18);barre(CH,BOIS,[.42,1.07,.1],[.6,1.16,.16],.018);surface(ACIER,METAL,3,4,(u,v)=>[.42-.17*v,1.07-.03*Math.sin(v*PI)+.02*Math.abs(u-.5),.1-.05*v+(u-.5)*.09*(1-v*.5)],true);for(let i=0;i<4;i++)pave(['#e8c15a','#d8796a','#7fa9c9','#a8c97a'][i],UNI,.86+i*.13,.985,-.22,.11,.15,.012,-.25,0,0,.002);plante('salade',1.42,.92,0,.95);sac(-2.1,0,.1,1.2,'#7a5a3e',{ouvert:'#3f2a1c'});sac(2.12,0,.1,1.2,'#cdb78c',{marque:VERT})
    for(let i=0;i<5;i++)plante(['fougere','geranium','touffe','orchidee','buisson'][i],-1.4+i*.7,.1,0,.8,i%2?TERRE:'#c98a5a');pave(NOYER,BOIS,0,.08,0,3.1,.04,.7)})
   place(0,2.02,-4.2,0,1,()=>{pave(NOYER,BOIS,0,0,.02,2.6,.1,.04);for(let i=0;i<6;i++){let x=-1.1+i*.44;boule(LAITON,METAL,x,0,.06,.04);outil(x,-.05,.08,i)}})
  },
  9(t){ // Ferme de Lise
   lit(-4,.35,'#cf8a45',{carre:true,motif:quilt(-4),bande:'#fff0cf'});comptoir('#d9a25a');chevet(-5.35,-1.62,NOYER,y=>{lanterne(.04,y,0,.8)});for(let s of [-1,1])plante(s<0?'geranium':'buisson',s*5.2,0,-3.4,1.25,TERRE)
   // Bottes de foin carrées, ficelées et ébouriffées.
   let r=graine(431);for(let [x,y,z,ry] of [[3.35,0,-1,.03],[4.55,0,-.98,-.04],[3.4,0,.02,-.03],[4.6,0,.04,.05],[3.95,.62,-.75,.1],[3.38,0,1.05,.04],[4.62,0,1.1,-.03],[4,.62,.42,-.08]])place(x,y,z,ry,1,()=>{pave('#d9b350',PAILLE,0,.31,0,1.12,.6,.86,0,0,0,.05);for(let s of [-1,1])for(let q of [-1,1]){pave('#8a5a34',UNI,s*.27,.31,q*.436,.018,.6,.012);pave('#8a5a34',UNI,s*.27,.31+q*.305,0,.018,.012,.86)}for(let i=0;i<46;i++){let a=r(),b=r(),c=Math.floor(r()*3),q=r()<.5?-1:1,X=c===0?q*.55:(a-.5)*1.1,Y=c===1?.6:.05+b*.52,Z=c===2?q*.42:c===1?(b-.5)*.84:(a-.5)*.8;barre(i%2?'#ecca6a':'#c99c3c',UNI,[X,Y,Z],[X+(r()-.5)*.2+(c===0?q*.06:0),Y+(r()-.3)*.1,Z+(r()-.5)*.2+(c===2?q*.06:0)],.006,.003,3)}})
   // Comptoir de la ferme : œufs, lait, fromage, pommes, pain.
   panier(-1.5,DESSUS,-2.62,.25,.16,{anse:true,dedans(){for(let i=0;i<9;i++){let a=i*2.4,q=.055*Math.sqrt(i);oeuf(q*Math.sin(a),.11+.02*(i<3),q*Math.cos(a),.1,i%3?'#f2dcc0':'#d9a57c',.2,.1)}}})
   for(let i=0;i<2;i++){verre(()=>rond('#eef7f7',UNI,-.95+i*.2,DESSUS,-2.7,[[0,0],[.062,0],[.066,.01],[.066,.2],[.036,.28],[.036,.34],[.044,.35]],16));rond('#fffdf5',EMAIL,-.95+i*.2,DESSUS+.008,-2.7,[[0,0],[.058,0],[.06,.19-.05*i],[0,.19-.05*i]],16)}
   pave(CH,BOIS,-.2,DESSUS+.013,-2.56,.62,.026,.36);fromage(-.32,DESSUS+.026,-2.58,.16,.5);pain(.02,DESSUS+.026,-2.54,.34,1.1,.9)
   cagette(1.15,DESSUS,-2.6,.8,.16,.5,{dedans(){tas(.7,.42,.07,.15,(x,y,z,k)=>pomme(x,y,z,.145,k%4?ROUGE:'#9fbf4a',k),.04)}});potiron(1.78,DESSUS,-2.78,.34)
   // Bidons de lait, sacs de grain et fourche.
   for(let i=0;i<2;i++)rond(ACIER,METAL,-2.6+i*.46,0,-3.3+i*.12,[[0,0],[.17,0],[.18,.02],[.18,.46],[.11,.6],[.1,.7],[.13,.72],[.13,.76],[0,.79]],22);sac(2.65,0,-3.1,1.3,'#d8c49c',{ouvert:'#e0b24a'});sac(3.15,0,-3.45,1.2,'#cdb78c',{marque:'#b8573f'})
   for(let i=0;i<2;i++)place(5.35,0,-2.15+i*.4,-PI/2,1,()=>{barre(CH,PLANCHE,[0,.02,.0],[0,1.65,-.32],.02);if(i){pave(FER,METAL,0,1.66,-.32,.3,.03,.03);for(let q=-1;q<=1;q++)fil(FER,METAL,[[q*.13,1.66,-.32],[q*.14,1.85,-.32],[q*.12,2.1,-.38]],.012,8,6)}else{pave('#a8773c',PAILLE,0,1.78,-.34,.34,.3,.08);barre(ROUGE,TISSU,[-.17,1.72,-.33],[.17,1.72,-.33],.03)}})
   crochets(-1,-2.75,3,(i,x)=>i===1?chapeau(x):i?tresse(x):torchon(x,0,.09,'#cf8a6a'))
  },
  10(t){ // Chez Noé, le pêcheur
   lit(-4,.35,'#4f86a3',{motif:p=>Math.sin(p.z*15)>.55?1.5:1,bande:'#f6eedd'});comptoir('#5f97a8');chevet(-5.35,-1.62,NOYER,y=>lanterne(.02,y,0,.85));for(let s of [-1,1])plante('langue',s*5.2,0,-3.4,1.4,'#7f9ca6')
   aquarium(4,-.51)
   // Râtelier de cannes, près de l'aquarium.
   place(4.72,0,1.28,0,1,()=>{for(let y of [.18,1.06])pave(NOYER,BOIS,0,y,-.02,1.3,.07,.16);for(let q of [-1,1])pave(NOYER,PLANCHE,q*.62,.6,-.02,.06,1.2,.1);for(let i=0;i<4;i++){let x=-.42+i*.28;barre('#c9a36a',PIERRE,[x,.12,.05],[x,.5,.03],.022,.02);barre(['#8a4a2a','#3f5a48','#8a4a2a','#2f4a63'][i],VERNI,[x,.5,.03],[x+.05,2.95-.1*i,-.12],.014,.004);disque(LAITON,METAL,x+.03,.6,.08,.05,.05,16,0,0,PI/2);for(let j=1;j<5;j++)tore(ACIER,METAL,x+.012*j,.6+j*.5,.045-.033*j,.02,.004,PI/2);fil('#eef4f4',UNI,[[x+.03,.62,.09],[x+.03,1.7,.04],[x+.05,2.93-.1*i,-.1]],.002,8,3)}})
   // Établi : leurres, moulinet, maquette, poissons du jour sur la glace.
   maquette(-1.35,DESSUS,-2.68,.8);cagette(1.3,DESSUS,-2.6,.95,.13,.56,{dedans(){pave('#e6f4f8',PIERRE,0,.07,0,.9,.08,.5);for(let i=0;i<14;i++)pave('#ffffff',EMAIL,-.4+.062*i,.115,.18*Math.sin(i*2.4),.06,.045,.055,i,i*2,0,.01);for(let i=0;i<4;i++)poisson(-.3+i*.2,.15,.02*(i%2),.42,['#7fa3b8','#d98a6a','#8fae7a','#7fa3b8'][i],PI/2+.12*i)}})
   for(let i=0;i<4;i++){let x=-.5+i*.24;boule([ROUGE,'#e0b23f','#3f8f8a','#f3efe2'][i],EMAIL,x,DESSUS+.045,-2.45,.07,.09,.07);boule('#f6f2e6',EMAIL,x,DESSUS+.075,-2.45,.062,.05,.062);barre(SOMBRE,UNI,[x,DESSUS+.08,-2.45],[x,DESSUS+.14,-2.45],.006)}pave('#5a7a58',EMAIL,-.12,DESSUS+.07,-2.8,.56,.14,.28,0,0,0,.02);fil(FER,METAL,[[-.24,DESSUS+.14,-2.8],[-.24,DESSUS+.2,-2.8],[0,DESSUS+.2,-2.8],[0,DESSUS+.14,-2.8]],.01,12,6)
   // Filet, bouées et rames au mur ; cordage au sol.
   mural(-1,1.95,-2.9,()=>{for(let i=0;i<=9;i++){let u=(i-4.5)/4.5;fil('#c9b088',TISSU,[[u*.8,.6-.05*Math.cos(u*PI),.03],[u*.72,.1,.07],[u*.5,-.5+.1*u*u,.05]],.007,12,4);let y=.5-i*.11;fil('#c9b088',TISSU,[[-.78+.03*i,y,.04],[0,y-.12,.08],[.78-.03*i,y,.04]],.007,12,4)}for(let i=0;i<4;i++)boule(['#d8603f','#f3e3c0','#3f8f8a','#e0b23f'][i],EMAIL,-.6+i*.4,.56-.03*(i%2),.08,.15)})
   mural(1,2.1,-2.9,()=>{tore('#f6eedd',EMAIL,0,0,.09,.34,.085,0,0,0,PI*2,40);for(let i=0;i<4;i++)tore(ROUGE,EMAIL,0,0,.09,.34,.088,0,0,i*PI/2+.55,.5,10);tore('#c9b088',TISSU,0,0,.09,.45,.012,0,0,0,PI*2,36)})
   for(let i=0;i<4;i++)tore('#c9a870',PAILLE,2.75,.05+i*.06,-3.2,.24-.02*(i%2),.034,PI/2,0,0,PI*2,28);for(let q of [-1,1]){barre(CH,VERNI,[-2.75+q*.14,.02,-3.35],[-2.75-q*.18,1.9,-4.05],.024);dans(en(-2.75-q*.2,2.1,-4.1,-.36,0,q*.17),()=>pave(CH,VERNI,0,0,0,.2,.52,.03,0,0,0,.014))}
  }
 }

 // ---------- Pièces uniques
 function feuilleGrille(){pave('#fbf7ea',UNI,0,-.01,.012,.19,.25,.004,-.12,0,0,.001);for(let i=0;i<5;i++)pave(i%2?'#8d8273':'#5f93b0',UNI,-.02*(i%3),.07-i*.04,.016+.0045*(2-i)*-1,.14-.03*(i%3),.008,.003,-.12,0,0,.001);pave(ACIER,METAL,0,.14,.0,.08,.03,.02,-.12)}
 const quilt=x0=>p=>{let a=Math.floor((p.x-x0+9)*3.4),b=Math.floor((p.z+9)*3.4);return [1,.74,1.32,.9,1.12][((a*2+b*3)%5+5)%5]}
 function boutiqueRayons(){for(let s of [-1,1])rayonnage(s*3.48,(r,a,b,y,z)=>{
  let n=9,L=(b-a)/n;if(r===0){for(let i=0;i<4;i++)panier(a+.3+i*.62,y,z+.02,.23,.2,{dedans(){for(let k=0;k<8;k++){let q=k*2.4,e=.05*Math.sqrt(k);i%2?boule('#a8773c',FRUIT,e*Math.sin(q)*1.1,.17,e*Math.cos(q)*1.1,.09,.07,.08):baguette(-.12+k*.034,.2,0,.3,PI/2,0,.5)}}});return}
  for(let i=0;i<n;i++){let x=a+(i+.5)*L,q=(i*3+r*5+(s>0?2:0))%7;if(r===1)bocal(x,y,z+.03,['#a92f45','#d8892f','#7ba05a','#6a3b6e','#c9a24a'][q%5],{toile:['#c65a46','#5f8f7a','#d9b25a'][q%3],s:1.35,ry:.2*Math.sin(i*3)});else if(r===2){for(let j=0;j<(q%3?2:1);j++)conserve(x,y+j*.215,z+.02,['#b8573f','#3f7d78','#c99a3a','#5f7f45'][q%4],1.3)}else q%3?bouteille(x,y,z,['#5f7f45','#a8503c','#c9973f','#3f6a85'][q%4],{s:1.25}):bocal(x,y,z,'#e4cf9c',{lisse:true,s:1.3,bouchon:'#b98a5a'})}
 },NOYER,{rangs:4})}
 function caisse(x,z){place(x,DESSUS,z,0,1,()=>{pave(NOYER,VERNI,0,.07,0,.62,.14,.5,0,0,0,.02);pave(LAITON,METAL,0,.07,.255,.14,.03,.02);surface('#7a4b30',METAL,10,10,(u,v)=>{let q=v*PI*.5;return [(u-.5)*.56,.14+.34*Math.sin(q),.22-.34*(1-Math.cos(q))]},true);for(let s of [-1,1])pave('#6b3f28',METAL,s*.275,.27,-.03,.02,.27,.36);pave(LAITON,METAL,0,.55,-.12,.5,.16,.09,0,0,0,.03);pave('#f6efd8',UNI,0,.55,-.07,.4,.1,.012);for(let i=0;i<3;i++)pave(SOMBRE,UNI,-.1+i*.1,.55,-.062,.035,.06,.004,0,0,0,.001);for(let r=0;r<4;r++)for(let i=0;i<6;i++){let q=.3+r*.27;disque(i===5?ROUGE:CREME,EMAIL,-.2+i*.08,.15+.34*Math.sin(q)+.012,.225-.34*(1-Math.cos(q))+.012,.024,.02,10,.9-q*.4)}fil(LAITON,METAL,[[.29,.24,0],[.36,.24,0],[.37,.34,.06]],.014,10,6);boule(SOMBRE,VERNI,.37,.37,.07,.05,.07,.05)})}
 function balance(x,z){place(x,DESSUS,z,.1,1,()=>{pave(FER,METAL,0,.03,0,.3,.06,.2,0,0,0,.02);barre(LAITON,METAL,[0,.06,0],[0,.5,0],.022,.014);boule(LAITON,METAL,0,.52,0,.05);barre(LAITON,METAL,[-.3,.47,0],[.3,.45,0],.011);for(let s of [-1,1]){let X=s*.3,Y=s<0?.47:.45;for(let i=0;i<3;i++){let a=i*2.09;barre(LAITON,METAL,[X,Y,0],[X+.13*Math.sin(a),Y-.27,.13*Math.cos(a)],.003,.003,4)}rond(LAITON,METAL,X,Y-.31,0,[[0,0],[.08,.008],[.145,.045],[.14,.048],[.075,.018],[0,.01]],24);if(s<0)for(let i=0;i<3;i++)pomme(X+.045*Math.sin(i*2.1),Y-.3,.045*Math.cos(i*2.1),.085,ROUGE,i);else for(let i=0;i<2;i++)rond(FER,METAL,X-.04+i*.08,Y-.3,0,[[0,0],[.03,0],[.03,.05],[.012,.06],[.016,.08],[0,.085]],12)}})}
 function tresse(x){for(let i=0;i<7;i++)for(let s of [-1,1])rond('#ecdcc0',FRUIT,x+s*.05,-.12-i*.075,.12+.02*(i%2),[[0,0],[.035,.01],[.045,.035],[.02,.07],[0,.075]],9,0,0,s*.5);barre('#cdb27a',PAILLE,[x,.02,.11],[x,-.68,.1],.018,.01)}
 function machineCafe(x,z){place(x,DESSUS,z,0,1,()=>{pave('#8d3a2c',EMAIL,0,.05,0,.56,.1,.42,0,0,0,.02);pave('#8d3a2c',EMAIL,0,.33,-.12,.54,.48,.18,0,0,0,.03);poser2();pave(ACIER,METAL,0,.105,.06,.44,.012,.26);for(let i=0;i<9;i++)pave(FER,METAL,-.18+i*.045,.112,.06,.012,.006,.24,0,0,0,.001);for(let s of [-1,1]){disque(ACIER,METAL,s*.13,.36,.06,.05,.06);barre(SOMBRE,VERNI,[s*.13,.34,.08],[s*.13,.32,.24],.018,.022);tasse(s*.13,.112,.06,.8,BLANC,'#3a2114',false)}disque('#f6f2e6',EMAIL,0,.5,-.01,.05,.02,18,PI/2);barre(ROUGE,UNI,[0,.5,.003],[.025,.525,.003],.004);fil(ACIER,METAL,[[.27,.42,.0],[.32,.4,.06],[.31,.2,.1]],.01,10,6);rond(LAITON,METAL,0,.6,-.1,[[.2,0],[.16,.06],[.06,.1],[.02,.16],[0,.17]],24)})
  function poser2(){pave(LAITON,METAL,0,.575,-.06,.58,.03,.36,0,0,0,.01);pave('#8d3a2c',EMAIL,0,.46,.0,.54,.2,.26,0,0,0,.04)}}
 function globe(x,y,z,s){place(x,y,z,.4,s,()=>{rond(NOYER,VERNI,0,0,0,[[0,0],[.13,0],[.12,.03],[.04,.05],[.03,.12],[0,.12]],20);tore(LAITON,METAL,0,.32,0,.215,.012,0,0,.4,PI*1.25,28);let r=.19;boule('#7fb0bf',EMAIL,0,.32,0,r*2);let g=graine(77);for(let i=0;i<8;i++){let a=g()*6.28,b=(g()-.5)*2;for(let j=0;j<6;j++){let A=a+(g()-.5)*.8,B=b+(g()-.5)*.6,w=.07+.05*g(),M=en(0,.32,0,-B,A,0,1).multiply(en(0,0,r-.004));dans(M,()=>boule(j%2?'#8fae5a':'#b9a862',PIERRE,0,0,0,w,w*.8,.022))}}})}
 function carteMurale(n){let k=['#e6d3a4','#dfe7da','#e9dcc2'][Math.abs(n)%3];for(let q of [-1,1]){barre(NOYER,VERNI,[-.52,q*.5,.03],[.52,q*.5,.03],.024);for(let s of [-1,1])boule(LAITON,METAL,s*.53,q*.5,.03,.05)}surface(k,UNI,10,10,(u,v)=>[(u-.5)*.96,.49-.98*v,.02+.008*Math.sin(v*9)],false);let r=graine(n*31+99);if(n===2){for(let i=0;i<9;i++){let X=-.32+(i%3)*.32,Y=.3-Math.floor(i/3)*.3;disque(['#8fcb5e','#ef7a4a','#69bfe0','#e0b23f','#c98bc0','#8a96d0'][i%6],UNI,X,Y,.032,.075,.004,20,PI/2);pave('#8d8273',UNI,X,Y-.11,.032,.14,.014,.004,0,0,0,.001);if(i%3<2)pave(ROUGE,UNI,X+.16,Y,.032,.08,.01,.004,0,0,0,.001)}return}
  for(let i=0;i<26;i++){let a=i*2.4,q=.065*Math.sqrt(i);boule(i%4?'#9fba72':'#c2a86a',UNI,q*1.25*Math.sin(a),q*Math.cos(a),.026,.17+.06*r(),.13+.05*r(),.008)}fil('#5f9cc0',UNI,[[-.3,.38,.034],[-.1,.15,.036],[.05,-.05,.036],[-.02,-.38,.034]],.012,20,5);for(let i=0;i<6;i++){let X=(r()-.5)*.6,Y=(r()-.5)*.6;boule(ROUGE,UNI,X,Y,.036,.035,.035,.01);barre('#a8503c',UNI,[X,Y,.036],[X+.1,Y-.06,.036],.003)}disque(LAITON,METAL,.36,-.34,.03,.07,.006,20,PI/2);pave(ROUGE,UNI,.36,-.34,.036,.014,.12,.004,0,0,.3,.001)}
 function fiole(x,y,z,k,s=1){place(x,y,z,0,s,()=>{rond(k,EMAIL,0,.008,0,[[0,0],[.075,0],[.08,.012],[.045,.12],[0,.12]],16);verre(()=>rond('#e8f6f6',UNI,0,0,0,[[0,0],[.088,0],[.094,.014],[.028,.2],[.026,.28],[.036,.29]],16));barre('#b98a5a',PIERRE,[0,.27,0],[0,.32,0],.024,.028)})}
 function microscope(x,y,z){place(x,y,z,.5,1.1,()=>{pave('#2f3a42',METAL,0,.02,0,.2,.04,.26,0,0,0,.015);fil('#2f3a42',METAL,[[0,.03,-.09],[0,.2,-.13],[0,.34,-.1],[0,.4,-.02]],.026,16,10);pave(FER,METAL,0,.15,.02,.16,.014,.16);pave('#cfeaf0',EMAIL,0,.16,.02,.1,.006,.035);barre(LAITON,METAL,[0,.2,.03],[0,.42,-.02],.03);barre(LAITON,METAL,[0,.42,-.02],[0,.52,-.045],.022);barre('#22282d',EMAIL,[0,.52,-.045],[0,.55,-.052],.03);for(let s of [-1,1])disque(LAITON,METAL,s*.045,.24,-.12,.032,.024,16,0,0,PI/2)})}
 function portoir(x,y,z){pave(CH,BOIS,x,y+.015,z,.56,.03,.14);pave(CH,BOIS,x,y+.15,z,.56,.022,.14);for(let s of [-1,1])pave(CH,PLANCHE,x+s*.27,y+.09,z,.025,.17,.14);for(let i=0;i<6;i++){let X=x-.2+i*.08,k=['#d06a4e','#5fb3c8','#7cb35a','#e0b23f','#9a7ac0','#e58fb0'][i];rond(k,EMAIL,X,y+.035,z,[[0,0],[.016,.01],[.019,.03],[.019,.08+.015*(i%3)],[0,.08+.015*(i%3)]],10);verre(()=>rond('#e8f6f6',UNI,X,y+.03,z,[[0,0],[.02,.01],[.024,.03],[.024,.21],[.029,.215]],12))}}
 function alambic(x,y,z){place(x,y,z,0,1,()=>{for(let i=0;i<3;i++){let a=i*2.09;barre(FER,METAL,[-.25+.12*Math.sin(a),0,.12*Math.cos(a)],[-.25+.09*Math.sin(a),.16,.09*Math.cos(a)],.008)}tore(FER,METAL,-.25,.16,0,.09,.008,PI/2);boule('#ffb04a',LUEUR,-.25,.09,0,.04,.08,.04);disque(LAITON,METAL,-.25,.025,0,.06,.05);rond(CUIVRE,METAL,-.25,.16,0,[[0,0],[.1,.02],[.15,.1],[.14,.18],[.06,.26],[.045,.36],[.08,.42],[.05,.48],[0,.49]],24);fil(CUIVRE,METAL,[[-.25,.62,0],[-.12,.66,0],[.08,.5,0],[.18,.36,0]],.02,18,8);for(let i=0;i<5;i++)tore(CUIVRE,METAL,.24,.34-i*.04,0,.06,.011,PI/2);barre(CUIVRE,METAL,[.3,.18,0],[.36,.14,0],.012);verre(()=>rond('#e8f6f6',UNI,.38,0,0,[[0,0],[.06,0],[.07,.03],[.05,.09],[.026,.12],[.03,.15]],16));disque('#e0b23f',EMAIL,.38,.03,0,.058,.05,16)})}
 function trophee(x,y,z,s,k){place(x,y,z,0,s,()=>{pave(SOMBRE,VERNI,0,.03,0,.14,.06,.14);rond(k,METAL,0,.06,0,[[0,0],[.045,0],[.015,.03],[.015,.07],[.05,.1],[.085,.16],[.09,.22],[.08,.22],[.04,.11],[0,.1]],20);for(let q of [-1,1])tore(k,METAL,q*.088,.215,0,.035,.007,0,0,-PI/2,q*PI);pave(LAITON,METAL,0,.03,.072,.07,.025,.004)})}
 function sonnette(x,y,z){rond(NOYER,VERNI,x,y,z,[[0,0],[.1,0],[.1,.018],[0,.018]],22);rond(LAITON,METAL,x,y+.022,z,[[.085,0],[.082,.02],[.06,.06],[.03,.077],[0,.08]],24);barre(LAITON,METAL,[x,y+.1,z],[x,y+.125,z],.008);boule(LAITON,METAL,x,y+.13,z,.026,.018,.026)}
 function valise(x,y,z){place(x,y,z,.05,1,()=>{for(let i of [0,1])pave('#8a5230',TISSU,0,.075+i*.12,0,.74,.116,.36,0,0,0,.03);for(let s of [-1,1]){pave('#5c341e',TISSU,s*.22,.135,0,.05,.25,.372,0,0,0,.01);pave(LAITON,METAL,s*.22,.135,.19,.034,.045,.012);for(let q of [-1,1])boule(LAITON,METAL,s*.345,.135+q*.09,.17,.04)}fil('#5c341e',TISSU,[[-.08,.14,.185],[-.07,.13,.24],[.07,.13,.24],[.08,.14,.185]],.014,14,7);pave('#e0b23f',UNI,-.02,.258,.03,.13,.004,.09,0,.3,0,.001);pave('#7fa9c9',UNI,.08,.258,-.07,.1,.004,.1,0,-.2,0,.001)})}
 function manteau(x){surface('#5c6f5a',TISSU,22,14,(u,v)=>{let a=(u-.5)*PI*1.1,w=.09+.17*Math.min(1,v*3)+.05*v;return [x+w*Math.sin(a),-.02-.92*v,.06+.1*Math.cos(a)*(.5+.5*v)+.012*Math.sin(u*30)*v]},true);tore('#8d3a30',TISSU,x,-.1,.13,.1,.035,1.2);pave('#8d3a30',TISSU,x+.05,-.36,.17,.09,.42,.035,0,0,.05,.012)}
 function chapeau(x){disque('#ddb765',OSIER,x,-.06,.12,.24,.02,30,PI/2-.15);rond('#e2be6e',OSIER,x,-.06,.13,[[.13,0],[.125,.08],[.08,.12],[0,.125]],24,PI/2-.15);tore('#b8402f',TISSU,x,-.06,.145,.13,.014,-.15)}
 function arrosoir(x,y,z,s,k){place(x,y,z,.3,s,()=>{rond(k,METAL,0,0,0,[[0,0],[.15,0],[.15,.02],[.14,.26],[.13,.27],[.1,.27],[.1,.24]],24);fil(k,METAL,[[.13,.07,0],[.26,.18,0],[.36,.34,0]],.022,12,8);rond(LAITON,METAL,.37,.355,0,[[.022,0],[.055,.05],[0,.055]],16,0,0,-.75);fil(k,METAL,[[-.12,.24,0],[-.2,.34,0],[0,.42,0],[.09,.28,0]],.014,18,7);fil(k,METAL,[[-.14,.2,0],[-.24,.16,0],[-.14,.05,0]],.012,12,7)})}
 function outil(x,y,z,i){if(i===2||i===5)return torchon(x,y+.04,z-.03,i>2?'#d8c49c':'#7f9c8a',.24,.5);barre(CH,PLANCHE,[x,y+.02,z],[x,y-.26,z],.018,.02);barre(LAITON,METAL,[x,y-.24,z],[x,y-.32,z],.014);if(i===0)surface(ACIER,METAL,4,6,(u,v)=>[x+(u-.5)*.11*Math.sqrt(1-v*v*.96),y-.32-.2*v,z+.02*Math.abs(u-.5)],true);else if(i===1){for(let q=-1;q<=1;q++)fil(ACIER,METAL,[[x+q*.02,y-.31,z],[x+q*.05,y-.38,z],[x+q*.05,y-.5,z+.03]],.007,8,5)}else if(i===3)for(let q of [-1,1])fil(ACIER,METAL,[[x,y-.3,z],[x+q*.05,y-.4,z],[x+q*.005,y-.52,z]],.01,10,5);else pave(ACIER,METAL,x,y-.36,z+.06,.12,.02,.14,.4,0,0,.004)}
 function maquette(x,y,z,s){place(x,y,z,.3,s,()=>{for(let q of [-1,1])pave(NOYER,VERNI,q*.2,.05,0,.04,.1,.16);surface('#a8623a',VERNI,20,8,(u,v)=>{let X=(u-.5)*.95,e=Math.pow(Math.max(0,1-Math.pow(Math.abs(u*2-1),2.4)),.6),a=(v-.5)*PI;return [X+.06*(u-.5)*Math.abs(v-.5),.24+.05*Math.pow(Math.abs(u*2-1),2)-.15*Math.cos(a)*e,.14*Math.sin(a)*e]},true);boule(CH,VERNI,0,.235,0,.84,.03,.24);barre(NOYER,VERNI,[.02,.23,0],[.02,1,0],.012,.008);for(let q of [-1,1])surface('#f6eedd',TISSU,8,8,(u,v)=>{let w=(q>0?.38:.32)*(1-v*.94);return [.02+q*(.02+w*u),.36+.6*v,.07*Math.sin(u*PI)*(1-v)]},true);pave(ROUGE,TISSU,.07,.99,0,.1,.05,.005);barre(CH,VERNI,[.02,.35,0],[.42,.34,0],.008);fil('#c9b088',UNI,[[-.44,.3,0],[.02,.98,0],[.46,.3,0]].slice(0,2),.003,2,3)})}
 function aquarium(x,z){place(x,0,z,0,1,()=>{
  let w=2,d=1.16;pave(NOYER,BOIS,0,.6,0,w,1.06,d,0,0,0,.02);pave(SOMBRE,BOIS,0,.05,0,w-.1,.1,d-.1);for(let s of [-1,1]){pave('#5f97a8',PLANCHE,s*.48,.62,d/2+.012,.82,.84,.03);pave(vers(NOYER,MIEL,.3),PLANCHE,s*.48,.62,d/2+.024,.6,.62,.025);boule(LAITON,METAL,s*.12,.64,d/2+.05,.05)}pave(vers(NOYER,MIEL,.3),VERNI,0,1.17,0,w+.08,.07,d+.08,0,0,0,.02)
  pave('#e2cb96',PIERRE,0,1.25,0,w-.1,.1,d-.1,0,0,0,.03);let r=graine(515);for(let i=0;i<40;i++)boule(['#c9b48a','#9c8f7c','#f0e2bd'][i%3],PIERRE,(r()-.5)*1.8,1.3,(r()-.5)*.98,.05+.06*r(),.04,.05);for(let [X,Z,s] of [[-.62,-.2,.34],[.55,-.25,.42],[.72,.15,.22]]){boule('#7f8a86',PIERRE,X,1.33+s*.18,Z,s,s*.8,s*.8,.3,X*3,.2);boule('#6d9a5a',PIERRE,X,1.36+s*.42,Z,s*.6,s*.16,s*.5)}
  for(let [X,Z,n,k] of [[-.8,-.35,6,'#4f9a5a'],[-.2,-.4,7,'#6fb45a'],[.25,-.38,5,'#4f9a5a'],[.85,-.3,6,'#a8505f']])for(let i=0;i<n;i++){let a=i*2.4;surface(k,FRUIT,2,8,(u,v)=>[X+.07*Math.sin(a)+.05*Math.sin(v*5+i)+(u-.5)*.045*Math.sin(v*PI*.95+.1),1.29+v*(.5+.07*(i%4)),Z+.05*Math.cos(a)+.03*Math.cos(v*4+i)],true)}
  for(let i=0;i<4;i++){let X=-.55+i*.38,Y=1.62+.2*Math.sin(i*3),k=['#e98a3a','#d8503f','#e9c23f','#5f9ad0'][i];poisson(X,Y,.12*Math.cos(i*2),.3,k,i%2?PI:0);for(let j=1;j<3;j++)boule('#fff6e2',EMAIL,X+(i%2?-1:1)*(.05-.06*j)*.9,Y,.12*Math.cos(i*2),.012,.066,.05)}for(let i=0;i<9;i++)boule('#eaf8fa',EMAIL,.62+.02*Math.sin(i*2),1.42+i*.09,.3,.02+.006*(i%3))
  verre(()=>{pave('#4fb6c8',UNI,0,1.72,0,w-.09,.86,d-.09,0,0,0,.02)});verre(()=>{pave('#dff4f6',UNI,0,1.76,0,w-.03,1.1,d-.03,0,0,0,.015)});for(let a of [-1,1])for(let b of [-1,1])pave(FER,METAL,a*(w/2-.015),1.76,b*(d/2-.015),.035,1.12,.035);pave(FER,METAL,0,2.34,0,w+.02,.06,d+.02,0,0,0,.02);pave('#fff2c4',LUEUR,0,2.305,0,w-.3,.012,.2)})}

 // ---------- Tableaux peints, un par thème
 const toile=(()=>{let garde={};return n=>garde[n]??=(()=>{
  let W=320,H=240,c=document.createElement('canvas');c.width=W;c.height=H;let x=c.getContext('2d'),r=graine(n*97+11),k=n%6
  let ciel=(a,b)=>{let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H)},ov=(k,a,b,w,h,q=0)=>{x.fillStyle=k;x.beginPath();x.ellipse(a,b,w,h,q,0,7);x.fill()},col=(k,y,a,f,p)=>{x.fillStyle=k;x.beginPath();x.moveTo(0,H);for(let u=0;u<=W;u+=4)x.lineTo(u,y-a*Math.sin(u*f+p)-a*.4*Math.sin(u*f*2.7+p*2));x.lineTo(W,H);x.fill()}
  if(k===0){ciel('#5a4336','#8a6a4e');x.fillStyle='#7a5236';x.fillRect(0,165,W,75);x.fillStyle='#e9dcc2';x.beginPath();x.moveTo(40,175);x.lineTo(210,168);x.lineTo(240,225);x.lineTo(60,232);x.fill();ov('#4a7f86',92,130,26,46);ov('#4a7f86',92,82,11,22);for(let i=0;i<9;i++)ov(['#d8606a','#f0d9a8','#e8a04a'][i%3],92+38*Math.sin(i*2.4)*Math.sqrt(i/9),56+28*Math.cos(i*2.4)*Math.sqrt(i/9),13,12);for(let [a,b,c2] of [[160,182,'#c0392b'],[194,186,'#d9a53a'],[178,166,'#b8402f'],[228,190,'#7f9c3a']]){ov(c2,a,b,21,20);ov('#ffffff55',a-7,b-8,5,7)}}
  if(k===1){ciel('#8fc3d8','#f3dcae');ov('#fff4cf',232,70,20,20);x.fillStyle='#3f7f96';x.fillRect(0,140,W,100);for(let i=0;i<70;i++){x.fillStyle=i%3?'#6fb0be66':'#f6e3b688';x.fillRect(r()*W,144+r()*92,14+r()*30,2.5)}x.fillStyle='#7a4a2e';x.beginPath();x.moveTo(98,150);x.lineTo(214,150);x.quadraticCurveTo(200,178,160,178);x.quadraticCurveTo(112,178,98,150);x.fill();x.fillRect(154,52,4,100);x.fillStyle='#fbf2dc';x.beginPath();x.moveTo(162,56);x.quadraticCurveTo(222,104,208,142);x.lineTo(162,142);x.fill();x.beginPath();x.moveTo(150,66);x.quadraticCurveTo(116,110,112,142);x.lineTo(150,142);x.fill()}
  if(k===2){ciel('#f4ead2','#ecdcb8');x.strokeStyle='#5d8a48';x.lineWidth=4;for(let i=0;i<3;i++){let u=90+i*70;x.beginPath();x.moveTo(160,226);x.quadraticCurveTo(u,170,u,80+14*(i%2));x.stroke();for(let j=0;j<4;j++)ov(j%2?'#6f9f52':'#557f42',u+(j%2?16:-16),120+j*20,17,6,j%2?-.5:.5);for(let j=0;j<8;j++){let a=j*.785;ov(['#d8796a','#7f8fd0','#e0a83a'][i],u+15*Math.sin(a),78+14*(i%2)+15*Math.cos(a),9,9)}ov('#6b4226',u,78+14*(i%2),8,8)}}
  if(k===3){ciel('#6f9fc9','#f3d9b8');col('#8f9fc0',130,34,.018,1);x.fillStyle='#f6f3ee';for(let [a,b] of [[92,92],[204,86]]){x.beginPath();x.moveTo(a-26,b+22);x.lineTo(a,b-14);x.lineTo(a+28,b+22);x.lineTo(a+8,b+12);x.lineTo(a-6,b+24);x.fill()}col('#6f8f72',160,18,.026,2);col('#4f7a4c',192,13,.03,4);for(let i=0;i<16;i++){let u=r()*W,v=186+r()*40;x.fillStyle=i%2?'#33573a':'#466f45';x.beginPath();x.moveTo(u,v-34);x.lineTo(u-12,v);x.lineTo(u+12,v);x.fill()}}
  if(k===4){ciel('#b9824a','#6d4a34');ov('#8fc25a',160,150,62,56);ov('#f3e6c4',160,170,40,30);ov('#5f9a44',126,88,17,40,-.4);ov('#5f9a44',194,88,17,40,.4);for(let s of [-1,1]){ov('#2f241f',160+s*24,140,8,11);ov('#ffffff',158+s*24,136,3,4);ov('#f0938a',160+s*40,156,9,6)}x.strokeStyle='#5a3426';x.lineWidth=3;x.beginPath();x.arc(160,156,8,.3,2.8);x.stroke();ov('#e8a23a',160,96,12,12)}
  if(k===5){ciel('#28365f','#8a6f9a');ov('#fff3cf',226,62,24,24);for(let i=0;i<40;i++)ov('#fff6dc',r()*W,r()*120,1.4,1.4);col('#3f4f74',150,20,.02,1);col('#2c3f56',190,14,.03,3);x.fillStyle='#e8cfa0';x.fillRect(90,158,46,34);x.fillStyle='#8d4636';x.beginPath();x.moveTo(82,160);x.lineTo(113,132);x.lineTo(144,160);x.fill();x.fillStyle='#ffd36a';x.fillRect(100,168,10,11);x.fillRect(118,168,10,11)}
  for(let i=0;i<3200;i++){x.fillStyle=i%2?'#ffffff12':'#2010000f';x.fillRect(r()*W,r()*H,5+r()*10,1.6)}
  let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshStandardMaterial({map:t,roughness:.72})})()})()
 // Quatre cadres par pièce, sur les murs de côté.
 function tableaux(g,i){for(let s of [-1,1])for(let k of [0,1]){let z=k?1.25:-1.15,w=k?1.02:.8,h=k?.76:.62,p=new T.Group();p.position.set(s*5.8,k?2.32:2.2,z);p.rotation.y=-s*PI/2;g.add(p);mobilier144.creer(p,'cadre'+k,()=>cadre(w,h,NOYER));let m=new T.Mesh(new T.PlaneGeometry(w,h),toile((i*2+k*3+(s>0?1:0))%6+(k?6:0)));m.position.z=.03;m.receiveShadow=true;p.add(m)}}

 // ---------- Mise en place
 const RIDEAUX=['#c98a5a','#7fb8aa','#c98a4a','#a8452f','#3f6a55','#5f8fae','#7d4d8a','#9c4a55','#7fae78','#d09a4e','#4f8fa3']
 function garnir(a,i){
  let g=new T.Group();a.add(g)
  if(SALLES[i])mobilier144.creer(g,'salle'+i,()=>SALLES[i]())
  // Le lit de l’auberge où l’on dort : sa couverture s’ouvre.
  if(i===7){let q=new T.Group();q.position.set(-4,0,.35);g.add(q);let o=mobilier144.creer(q,'linge7',()=>mobilier144.F.literie(1.86,3.36,.74,'#a8505f',{carre:true,motif:quilt(0),bande:'#f0d9a8'}));o.userData={literie:true,k:'#a8505f',bande:'#f0d9a8'}}
  if(![2,4,5].includes(i))mobilier144.creer(g,'rideaux'+i,()=>{for(let s of [-1,1])tringle(s*3.46,RIDEAUX[i])})
  return g
 }
 return {garnir,tableaux,toile,suspension,quilt,outils:{fiole,globe,microscope,trophee,valise,maquette,arrosoir,ardoise,serviette,torchon}}
})()
