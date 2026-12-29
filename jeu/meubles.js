// Meubles, objets et décorations murales de la maison : catalogue, tailles, genres et formes (la pose et la vie de la maison sont dans foyer.js).
// Une déco posée est notée [modèle, x, z, quart de tour, teinte, hauteur, mur]. Hauteur et mur sont absents pour un meuble au sol.
const N140=designs.length
const neufs140=[
 // nom, prix, largeur, profondeur (ou hauteur pour un mur), genre
 ['Cuisine',0,3.5,.95,'sol'],['Grand lit',0,2.1,3.5,'sol'],['Buffet',0,2,1.05,'sol'],['Plante en pot',0,.62,.62,'sol'],['Coin café',20,1.15,.62,'sol'],['Table ronde',0,1.3,1.3,'sol'],
 ['Grand tapis',0,3,2,'tapis'],['Tapis rond',15,2.3,2.3,'tapis'],
 ['Lampe de table',0,.42,.42,'objet'],['Vase fleuri',0,.32,.32,'objet'],['Pile de livres',0,.42,.32,'objet'],['Bougies',8,.36,.3,'objet'],['Corbeille de fruits',10,.5,.5,'objet'],['Vieille radio',24,.56,.28,'objet'],
 ['Tableau de la vallée',0,1.3,.95,'mur'],['Étagère murale',0,1.4,.3,'mur'],['Miroir',14,.8,1.1,'mur'],['Pendule murale',0,.7,.7,'mur'],['Applique',12,.36,.55,'mur'],['Guirlande de lumières',18,2.7,.45,'mur'],['Fanions',0,2.5,.5,'mur'],['Suspension fleurie',10,.6,.8,'mur']
]
for(let [n,p,w,d,g] of neufs140){designs.push(n);stock33.push([n,p,w,d]);sizes.push([w,g==='mur'?.3:d])}
const CUISINE140=N140,LIT140=N140+1,BUFFET140=N140+2,PLANTE140=N140+3,CAFE140=N140+4,RONDE140=N140+5,LAMPE140=N140+8,RADIO140=N140+13,TABLEAU140=N140+14,ETAGERE140=N140+15,PENDULE140=N140+17,APPLIQUE140=N140+18,LUMIERES140=N140+19,FANIONS140=N140+20
const genre140=id=>id>=N140?neufs140[id-N140][4]:id===4||id>=start33-3&&id<start33?'objet':'sol'
const haut140=id=>id===ETAGERE140?.3:neufs140[id-N140][3]
const possede140=owned33;owned33=i=>i>=N140&&!stock33[i-start33][1]||possede140(i)

const toiles140=(()=>{
 const T=THREE,toile=(w,h,f)=>{let c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
 const m=(map,o={})=>new T.MeshStandardMaterial({map,roughness:.9,...o}),garde={}
 const une=(k,f)=>garde[k]??=f()
 return {
  // La vallée, le lac et le village, peints à l’huile.
  vallee:()=>une('v',()=>m(toile(512,360,(x,w,h)=>{
   let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#7cc3e6');g.addColorStop(.5,'#fbe7bd');x.fillStyle=g;x.fillRect(0,0,w,h)
   x.fillStyle='#fff3c4';x.beginPath();x.arc(390,86,34,0,7);x.fill()
   for(let [c,y,a,k] of [['#8fb7b4',170,34,.011],['#78a875',206,28,.016],['#558f58',246,20,.02]]){x.fillStyle=c;x.beginPath();x.moveTo(0,h);for(let u=0;u<=w;u+=6)x.lineTo(u,y-a*Math.sin(u*k+y));x.lineTo(w,h);x.fill()}
   x.fillStyle='#69b9cf';x.beginPath();x.ellipse(170,306,140,34,-.05,0,7);x.fill();x.fillStyle='#ffffff88';for(let k=0;k<9;k++)x.fillRect(70+k*22,292+k%3*11,26,3)
   for(let [u,v,c] of [[330,262,'#de6044'],[392,276,'#359f99'],[448,258,'#ffb632']]){x.fillStyle='#fff1cf';x.fillRect(u-20,v,40,28);x.fillStyle=c;x.beginPath();x.moveTo(u-27,v);x.lineTo(u,v-25);x.lineTo(u+27,v);x.fill();x.fillStyle='#6b3f28';x.fillRect(u-5,v+11,10,17)}
   for(let k=0;k<26;k++){let u=(k*97)%w,v=262+(k*43)%84;x.fillStyle=['#3f7a45','#6aa84f','#e07f95'][k%3];x.beginPath();x.arc(u,v,7+k%4*2,0,7);x.fill()}
   for(let k=0;k<2600;k++){x.fillStyle=k%2?'#ffffff10':'#40200010';x.fillRect((k*131)%w,(k*71)%h,9,2)}
  }))),
  cadran:()=>une('c',()=>m(toile(256,256,(x,w)=>{x.fillStyle='#fff6df';x.fillRect(0,0,w,w);x.translate(128,128);x.fillStyle='#5b3524';for(let k=0;k<12;k++){x.save();x.rotate(k*Math.PI/6);x.fillRect(-4,-108,8,k%3?14:26);x.restore()}}))),
  tapis:(t,rond)=>une('t'+t+rond,()=>m(toile(512,rond?512:342,(x,w,h)=>{
   x.fillStyle=t;x.fillRect(0,0,w,h);let cx=w/2,cy=h/2
   if(rond){for(let [r,c] of [[238,'#fff0cd'],[222,t],[180,'#fff0cd'],[168,'#ffffff22']]){x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}for(let k=0;k<16;k++){x.save();x.translate(cx,cy);x.rotate(k*Math.PI/8);x.fillStyle=k%2?'#fff0cd':'#00000026';x.beginPath();x.ellipse(0,-100,17,58,0,0,7);x.fill();x.restore()}}
   else{x.strokeStyle='#fff0cd';x.lineWidth=12;x.strokeRect(20,20,w-40,h-40);x.lineWidth=4;x.strokeRect(38,38,w-76,h-76);for(let u=0;u<5;u++)for(let v=0;v<3;v++){x.save();x.translate(86+u*85,86+v*85);x.rotate(.785);x.fillStyle=(u+v)%2?'#fff0cd':'#00000022';x.fillRect(-23,-23,46,46);x.fillStyle=t;x.fillRect(-9,-9,18,18);x.restore()}}
   for(let k=0;k<5000;k++){x.fillStyle=k%2?'#ffffff12':'#00000012';x.fillRect((k*137)%w,(k*59)%h,2,6)}
  }),{roughness:1})),
  miroir:()=>une('m',()=>m(toile(128,176,(x,w,h)=>{let g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#dff3f5');g.addColorStop(.45,'#a9ccd4');g.addColorStop(.5,'#eefafa');g.addColorStop(.6,'#b4d3d8');g.addColorStop(1,'#87aeb8');x.fillStyle=g;x.fillRect(0,0,w,h)}),{roughness:.25}))
 }
})()

const formes140=piece
piece=function(g,id,t){
 if(id<N140)return formes140(g,id,t)
 const b=(...v)=>B(g,...v),o=(...v)=>O(g,...v),c=(...v)=>C(g,...v),k=(...v)=>K(g,...v),n=id-N140,PI=Math.PI,clair='#d39450',lueur='#ffdb83',nuit='#4b5560'
 const fleur=(x,y,z,h)=>{for(let j=0;j<5;j++)o(h,x+.06*Math.sin(j*1.257),y+.06*Math.cos(j*1.257),z,.085,.085,.06);o(gold,x,y,z+.03,.06,.06,.05)}
 switch(n){
 case 0:{ // Cuisine : garde-manger, évier, plan de travail et fourneau sous sa hotte.
  b(wood,.42,.05,-.02,2.6,.1,.82);b(t,.05,.5,0,1.82,.82,.86);b(cream,.05,.95,.01,1.9,.1,.95)
  for(let s of [-1,0,1]){b('#fff0d8',.05+s*.6,.5,.44,.53,.68,.03);b(t,.05+s*.6,.5,.455,.41,.54,.02);o(gold,.05+s*.6+.17,.66,.48,.06,.06,.06)}
  c('#c9d6d8',-.42,.985,.06,.56,.04,.56);c('#7fc4d6',-.42,1,.06,.46,.03,.46);c(gold,-.42,1.17,-.24,.05,.36,.05);b(gold,-.42,1.34,-.12,.05,.05,.28);c(gold,-.42,1.29,0,.05,.1,.05)
  b(nuit,1.32,.5,0,.8,.86,.88);b('#363d47',1.32,.95,.01,.86,.1,.95);b('#20262d',1.32,.46,.45,.6,.4,.03);b('#ffb35c',1.32,.4,.465,.46,.16,.015);c(gold,1.32,.72,.49,.56,.035,.035).rotation.z=PI/2;for(let s of [-1,0,1])c(cream,1.32+s*.2,.84,.46,.08,.05,.08).rotation.x=PI/2
  for(let s of [-1,1])c('#15191e',1.32+s*.2,1.01,-.05,.34,.03,.34)
  c('#c0573f',1.52,1.13,-.05,.34,.22,.34);c('#d97a5e',1.52,1.25,-.05,.36,.03,.36);o(gold,1.52,1.3,-.05,.07,.07,.07)
  for(let y of [1.25,1.5])for(let j=0;j<8;j++)b((j+(y>1.3))%2?'#fff4dd':t,-.62+j*.3,y,-.46,.29,.24,.03)
  b(t,1.32,2.05,-.2,.95,.3,.56);k(cream,1.32,2.42,-.26,.8,.5,.5);b(gold,1.32,1.9,-.2,.99,.05,.6)
  b(clair,.05,1.84,-.33,1.7,.07,.3);for(let j=0;j<5;j++){let x=-.6+j*.32,q=['#c05a45','#7ba05a','#e0b34a','#8f6aa8','#cf8a4a'][j];c(q,x,2,-.33,.2,.25,.2);c(cream,x,2.14,-.33,.21,.05,.21)}
  b('#fbe6c0',-1.32,.92,0,.86,1.84,.9);b(t,-1.32,1.86,0,.94,.09,.96);for(let [y,h] of [[1.32,.86],[.46,.72]]){b(t,-1.32,y,.455,.72,h,.03);b('#fbe6c0',-1.32,y,.47,.56,h-.16,.02);c(gold,-1.03,y,.5,.035,.22,.035)}
  o('#fff6df',-1.45,2.02,0,.34,.24,.34);o(red,-1.14,2,.05,.17,.17,.17);o(gold,-1.02,1.99,-.1,.15,.15,.15)
  c('#e7edee',.35,1.02,.12,.3,.03,.3);c('#6a4a3a',.62,1.15,-.18,.22,.28,.22);c(gold,.62,1.3,-.18,.23,.03,.23);b(clair,.02,1.02,.16,.36,.04,.26);o('#d88943',.02,1.1,.16,.28,.15,.17);break}
 case 1:{ // Grand lit
  b(wood,0,.3,.08,2.08,.4,3.3);for(let s of [-1,1])for(let z of [-1.55,1.62])c(wood,s*.92,.1,z,.15,.2,.15)
  b(white,0,.6,.08,1.94,.26,3.14);b(t,0,.7,.62,2.02,.2,2.08);b(cream,0,.75,-.42,2.05,.14,.3);for(let s of [-1,1]){o('#fff9ea',s*.48,.82,-1.05,.86,.28,.58);o(gold,s*.7,.85,1.2,.1,.05,.1)}
  b(wood,0,.85,-1.63,2.12,1.3,.16);b(clair,0,1,-1.54,1.7,.7,.05);o(wood,0,1.5,-1.63,2.12,.42,.16);b(wood,0,.55,1.72,2.12,.6,.13);break}
 case 2: // Buffet
  b(wood,0,.52,0,1.94,.94,1);b(cream,0,1.03,0,2.04,.1,1.09);for(let s of [-1,1]){b(clair,s*.48,.5,.51,.84,.72,.04);b(t,s*.48,.5,.53,.62,.5,.03);o(gold,s*.12,.55,.56,.08,.08,.06)};break
 case 3: // Plante en pot
  c(t,0,.24,0,.54,.48,.54);c(cream,0,.45,0,.6,.1,.6);for(let j=0;j<9;j++){let a=j*2.4,r=.1+.018*j,f=o(j%2?leaf:'#4ea352',r*Math.cos(a),.8+.07*(j%4),r*Math.sin(a),.2,.72,.13);f.rotation.set(.5*Math.sin(a),-a,-.5*Math.cos(a))};break
 case 4: // Coin café
  for(let s of [-1,1])for(let z of [-.2,.2])c(wood,s*.46,.42,z,.08,.84,.08);b(clair,0,.3,0,1.05,.07,.54);b(clair,0,.87,0,1.14,.09,.62);b(t,0,.75,.29,1.02,.15,.03)
  b('#b44c3a',-.22,1.14,-.05,.4,.46,.34);b(nuit,-.22,1.39,-.05,.44,.08,.38);b(nuit,-.22,1.02,.16,.3,.05,.2);c(gold,-.22,1.2,.15,.1,.07,.1);c('#e8d3ad',-.22,1.09,.17,.13,.1,.13)
  for(let j=0;j<3;j++)c([white,t,cream][j],.2+j*.14,.98,.1-.12*(j%2),.13,.13,.13);c('#6a4a3a',.36,1.05,-.18,.2,.26,.2);for(let j=0;j<4;j++)b(j%2?cream:'#6a4a3a',-.34+j*.22,.42,0,.17,.18,.3);break
 case 5: // Table ronde
  c(wood,0,.06,0,.74,.1,.74);c(wood,0,.42,0,.2,.72,.2);c(clair,0,.8,0,1.3,.1,1.3);c(t,0,.86,0,.72,.02,.72);break
 case 6:{let m=new THREE.Mesh(box,toiles140.tapis(t,0));m.scale.set(3,.025,2);m.position.y=.045;m.receiveShadow=true;g.add(m);break}
 case 7:{let m=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,.025,48),toiles140.tapis(t,1));m.position.y=.045;m.receiveShadow=true;g.add(m);break}
 case 8: // Lampe de table
  c(wood,0,.03,0,.26,.06,.26);o(t,0,.18,0,.24,.28,.24);c(gold,0,.35,0,.05,.12,.05);k(cream,0,.52,0,.42,.3,.42);o(lueur,0,.42,0,.17,.14,.17);break
 case 9: // Vase
  o(t,0,.14,0,.24,.28,.24);c(t,0,.28,0,.13,.1,.13);for(let [x,h,q] of [[-.1,.55,'#ff9582'],[0,.66,'#fff3d2'],[.1,.53,'#c98bc0']]){c(leaf,x*.6,.28+h/3,0,.025,h*.62,.025).rotation.z=-x*1.6;fleur(x,h,0,q)};break
 case 10:[[t,.4,0],['#e0b34a',.36,.2],['#7c5aa0',.38,-.12]].forEach(([q,w,r],j)=>{b(q,0,.04+j*.075,0,w,.07,.28).rotation.y=r;b(cream,.02,.04+j*.075,.01,w-.02,.045,.27).rotation.y=r});break
 case 11: // Bougies
  c(gold,0,.02,0,.36,.03,.28);for(let [x,h,z] of [[-.09,.22,0],[.02,.32,-.04],[.1,.16,.05]]){c(cream,x,h/2+.03,z,.09,h,.09);let f=k('#ffd456',x,h+.08,z,.055,.11,.055);f.userData.flamme=1};break
 case 12: // Fruits
  c(clair,0,.07,0,.42,.13,.42);c(wood,0,.13,0,.46,.03,.46);for(let j=0;j<6;j++)o([red,gold,'#8cc75c','#ef8f4c'][j%4],.12*Math.cos(j*1.05),.19,.12*Math.sin(j*1.05),.16,.16,.16);o(red,0,.29,0,.16,.16,.16);break
 case 13: // Radio
  b(wood,0,.19,0,.54,.34,.24);o(wood,0,.35,0,.54,.14,.24);c(cream,-.12,.19,.125,.24,.03,.24).rotation.x=PI/2;c('#8a5a3a',-.12,.19,.13,.19,.03,.19).rotation.x=PI/2;b('#ffe3a0',.14,.25,.125,.17,.09,.02);for(let s of [-1,1])c(gold,.14+s*.06,.11,.13,.06,.03,.06).rotation.x=PI/2;break
 // Au mur : le dos en z = 0, le milieu à l’origine.
 case 14:{b(wood,0,0,.03,1.3,.95,.06);b(t,0,0,.05,1.2,.85,.05);let m=new THREE.Mesh(new THREE.PlaneGeometry(1.08,.74),toiles140.vallee());m.position.z=.08;g.add(m);break}
 case 15:b(clair,0,.05,.15,1.4,.07,.3);for(let s of [-1,1]){b(wood,s*.52,-.05,.05,.06,.18,.08);b(wood,s*.52,-.02,.13,.05,.06,.2)};break
 case 16:{c(wood,0,0,.03,.8,.06,1.1).rotation.x=PI/2;c(t,0,0,.05,.74,.05,1.04).rotation.x=PI/2;let m=new THREE.Mesh(new THREE.CircleGeometry(.5,40),toiles140.miroir());m.scale.set(.64,.94,1);m.position.z=.08;g.add(m);break}
 case 17:{c(wood,0,0,.04,.7,.08,.7).rotation.x=PI/2;c(t,0,0,.06,.62,.06,.62).rotation.x=PI/2;let m=new THREE.Mesh(new THREE.CircleGeometry(.27,36),toiles140.cadran());m.position.z=.095;g.add(m);for(let [w,l,d] of [[.035,.14,720],[.025,.21,60]]){let q=group(g,0,0,.11);b('#3b2420',0,0,0,.001,.001,.001);B(q,'#3b2420',0,l/2,0,w,l,.015);q.userData.aiguille=d};break}
 case 18:c(gold,0,-.05,.03,.2,.06,.28).rotation.x=PI/2;c(gold,0,-.05,.12,.05,.18,.05).rotation.x=PI/2;c(gold,0,-.02,.19,.14,.05,.14);k(t,0,.13,.19,.36,.28,.3);o(lueur,0,.03,.19,.17,.16,.17);break
 case 19:case 20:for(let j=0,m=n===19?12:9;j<=m;j++){let u=j/m,x=(u-.5)*(n===19?2.6:2.4),y=.18-.3*Math.sin(u*PI),v=(j+1)/m,X=(v-.5)*(n===19?2.6:2.4),Y=.18-.3*Math.sin(v*PI)
   if(j<m){let q=c(n===19?'#5b6b52':cream,(x+X)/2,(y+Y)/2,.05,.02,Math.hypot(X-x,Y-y),.02);q.rotation.z=-Math.atan2(X-x,Y-y)}
   if(n===19)o(j%2?lueur:'#ffdb83',x,y-.06,.06,.1,.12,.1);else if(j<m){let q=k([t,gold,'#83cbc0','#e58497',cream][j%5],(x+X)/2,(y+Y)/2-.12,.05,.2,.24,.03);q.rotation.z=PI}}break
 case 21:c(wood,0,.36,.05,.08,.06,.08);c(gold,0,.3,.16,.03,.24,.03).rotation.x=PI/2;c(cream,0,.12,.24,.02,.34,.02);c(t,0,-.1,.24,.34,.22,.34);for(let j=0;j<8;j++){let a=j*.785;o(j%2?leaf:'#7cc35a',.18*Math.cos(a),-.1-.09*(j%3),.24+.16*Math.sin(a),.18,.26,.16);if(j%2)fleur(.2*Math.cos(a),-.02-.05*(j%3),.26+.17*Math.sin(a),j%4===1?'#ff9582':'#fff3d2')}break
 }
}
