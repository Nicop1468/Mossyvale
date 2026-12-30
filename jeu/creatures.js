// Les 55 créatures : corps commun, signes distinctifs des portraits peints, et matière de chaque pièce (dessinée dans pelage.js).
// Oreilles : 0 longues, 1 pointues, 2 nageoires, 3 rondes, 4 aucune.
const genre105=i=>i===7||i===16?3:i<18?i%3:[4,4,4,4,1,2,0,1,4,3,3,4,1,4,1,3,1,0,0,1,3,0,3,2,4,4,4,4,4,2,4,2,2,2,3,2,2][i-18]
// m : matière du corps · l : longueur du poil · mo : dessin (1 rayures, 2 taches, 3 étoiles, 4 points lumineux) et sa couleur t3 · ve : ventre (1 masque de renard, 2 baleine) · moust : moustaches
const robes147=(()=>{
 const poil=(o={})=>({m:'poil',l:.058,...o}),ras=(o={})=>({m:'poil',l:.024,...o}),peau=(o={})=>({m:'peau',...o}),ecaille=(o={})=>({m:'ecaille',...o}),plume=(o={})=>({m:'plume',l:.06,...o})
 return [
  poil(),poil({ve:1}),ecaille(),poil({l:.05}),poil({mo:1,t3:'#ffb632',l:.045,moust:1}),ras({mo:2,t3:'#2f9f96',moust:1}),poil(),poil({l:.05}),
  peau({ve:2,mo:2,t3:'#c3cdff'}),poil({m:'laine',l:.075}),poil({mo:3,t3:'#ffdf7a',l:.05}),ras({mo:2,t3:'#3f76c4',moust:1}),poil({l:.05}),poil({ve:1}),ras({moust:1}),poil({l:.04}),
  poil({l:.05}),ecaille({mo:2,t3:'#2b8d92'}),plume(),plume(),plume(),plume(),poil({ve:1}),peau({mo:2,t3:'#e8f8ff'}),poil({mo:2,t3:'#3f9a6c',l:.05}),
  poil({mo:1,t3:'#943e41',ve:1}),plume(),poil({mo:1,t3:'#47754c'}),poil({mo:1,t3:'#e07a2c'}),peau({mo:2,t3:'#eafffb'}),poil({moust:1}),poil({m:'laine',l:.05}),poil({l:.062}),poil({mo:2,t3:'#3f7c52'}),poil({ve:1,l:.05}),
  poil({mo:2,t3:'#6157a8'}),poil({mo:2,t3:'#fff3c8'}),poil({mo:1,t3:'#c8743c',l:.045}),poil({mo:1,t3:'#355f9c',moust:1}),poil({mo:2,t3:'#f0ffc8'}),
  poil({l:.045,moust:1}),ecaille(),peau({mo:2,t3:'#ffc3b2'}),peau({mo:2,t3:'#7d5bb8'}),poil({l:.045}),ecaille(),poil({l:.05}),peau({mo:1,t3:'#ffcf4a'}),poil({l:.045}),ecaille(),ras({moust:1,mo:2,t3:'#6d60bb'}),ecaille({mo:1,t3:'#2b8f98'}),ras(),peau({mo:4,t3:'#9ffcf0'}),peau()]
})()
const accents147=()=>[leaf,red,blue,'#d66e8f',gold,'#23779c','#7f6fc0','#eb7729','#5953a4','#ea6282','#ffac38','#426eaa','#a775de','#be5544','#8cb2ee','#de6086','#cd5b29','#3956a7','#368e68','#cc4339','#4769bc','#9658cd','#c45536','#5366bb','#38856a',"#943e41","#5b55a5","#47754c","#a25228","#40799f","#576934","#af4543","#657fd3","#296453","#97375b","#464884","#68568c","#bd5835","#355f9c","#48755c"]
function dessinerCreature147(i,rare){
 const T=THREE,R=robes147[i]||robes147[0],g=genre105(i),c=rare?'#ef80ee':colors[i],k=rare?'#7df6ee':accents147()[i]||species68[i-25][3],l=[]
 let m=null
 const S2=f=>{for(let s of [-1,1])f(s)},de=(matiere,f)=>{let a=m;m=matiere;let r=f();m=a;return r}
 const feux=new Set(['#ee5a26','#ffc640','#ff9a2e']),vertes=new Set([leaf,'#3f9a4c','#5cb554','#368e68'])
 function matiere(p){
  let e=Math.max(p.w,p.h,p.d)/Math.min(p.w,p.h,p.d)
  if(m)return m==='lisse'?'peau':m
  if(p.f==='gemme')return 'cristal'
  if(p.f==='cone')return feux.has(p.c)?'flamme':vertes.has(p.c)?'feuille':'lustre'
  if(p.c===gold){p.v??=1;return 'lustre'}
  if(vertes.has(p.c))return e>1.8?'feuille':'laine'
  if(p.c===white||p.c===cream)return 'lustre'
  if((p.c===c||p.c===k)&&p.f!=='tube')return R.m
  return 'peau'
 }
 const piece=(f,c,x,y,z,w,h,d,o)=>{let p={f,c,x,y,z,w,h,d,rotation:new T.Euler()};p.m=matiere(p);if(p.m==='feuille'&&f==='cone')p.f='boule';if(o)Object.assign(p,o);if(p.l===undefined&&(p.m==='poil'||p.m==='laine'||p.m==='plume'))p.l=(p.m==='laine'?.065:R.l||.05)*clamp(Math.max(p.w,p.h,p.d)/.5,.35,1);l.push(p);return p}
 const O=(...a)=>piece('boule',...a),K=(...a)=>piece('cone',...a),C=(...a)=>piece('tube',...a),B=(...a)=>piece('boite',...a)
 // Une mèche qui pointe dans une direction donnée.
 const meche=(col,x,y,z,dx,dy,dz,long,large,o={})=>{let q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(dx,dy,dz).normalize()),n=Math.hypot(dx,dy,dz),p=piece('boule',col,x+dx/n*long*.4,y+dy/n*long*.4,z+dz/n*long*.4,large,long,large,{m:'meche',...o});p.rotation.setFromQuaternion(q);return p}
 const feu=(x,y,z,h)=>de('flamme',()=>{K('#ee5a26',x,y+h*.1,z,h*.62,h*1.25,h*.62);K('#ffc640',x,y-h*.08,z+h*.12,h*.36,h*.72,h*.36)})
 const cris=(x,y,z,h,rx,rz,col='#a9d8ff')=>{piece('gemme',col,x,y,z,h*.3,h,h*.3).rotation.set(rx,0,rz)}
 const nuee=(y,col)=>de('laine',()=>{for(let [x,z,r] of [[0,0,.42],[-.23,.02,.34],[.23,.02,.34],[0,.17,.32],[0,-.18,.32]])O(col,x,y+(x||z?-.05:.04),z,r,r*.78,r)})
 const queue=(col,bout,n=4,o={})=>{for(let j=0;j<=n-1;j+=.5){let q=j>n-1.6,r=.27+.11*Math.sin(Math.PI*Math.min(1,(j+.6)/n));O(q?bout:col,.1+j*.05,.3+j*.145,-.5-.09*j+(j>2?.06*(j-2):0),r,r,r,{zone:4,m:R.m==='laine'?'poil':R.m,k:'tail',l:(R.l||0)*.9,...o})}if(i===7||i===16)for(let j=0;j<6;j++)meche(bout,.1+n*.05-.03,.2+n*.145,-.5-.075*n,Math.sin(j*1.05)*.45,1,Math.cos(j*1.05)*.45,.26,.16,{k:'tail'})}
 const eclair=(x,y,z,h,rx,ry=Math.PI/2)=>piece('eclair',gold,x,y,z,h*.62,h,h*.24,{m:'lustre',v:1}).rotation.set(rx,ry,0,'XYZ')
 const pompon=col=>O(col,0,.38,-.47,.4,.4,.36,{m:R.m==='poil'||R.m==='laine'?'poil':R.m,l:.085})
 const caudale=col=>de('nageoire',()=>S2(s=>O(col,0,.5+s*.17,-.62,.1,.46,.38).rotation.x=s*.7))
 const dorsale=(col,n=5,h=.34)=>de('nageoire',()=>{for(let j=0;j<n;j++)O(col,0,1.02-.09*Math.abs(j-1),.2-j*.17,.07,h+.04-.03*Math.abs(j-1),.26).rotation.x=-.25*j+.2})
 const fleur=(col,x,y,z,r,tour=0)=>de('feuille',()=>{for(let n=0;n<5;n++){let t=n*1.257,p=O(col,x+r*.62*Math.sin(t)*Math.cos(tour),y+r*.62*Math.cos(t),z-r*.62*Math.sin(t)*Math.sin(tour),r*1.05,r*1.25,r*.5,{fixe:1,forme:'petale',m:'feuille'});p.rotation.set(0,tour,-t,'YZX')}m='lustre';O(gold,x+.03*Math.sin(tour),y,z+.03,r*.55,r*.55,r*.4,{v:0})})
 const criniere=(cols,mat)=>{for(let r=0;r<2;r++)for(let j=0;j<15;j++){let t=(j+r*.5)*.4189,x=Math.sin(t),y=Math.cos(t);if(y<-.72)continue;let L=(r?.42:.37)*(y<-.3?.75:1)+(mat==='meche'?.05*(j%3):0);O(cols[(j+r)%cols.length],x*(.52+r*.05),.53+y*(.5+r*.05),-.05-r*.12,.25,L,.09,{m:mat,forme:'feuille',fixe:1,k:null}).rotation.set(0,0,-t)}}

 // Signes distinctifs, les mêmes que sur les portraits peints.
 if(i>=22||[2,8,16,17].includes(i))signes()
 else if(i>=18){
  S2(s=>{for(let r=0;r<2;r++)for(let j=0;j<5;j++)O(j===4&&!r?white:k,s*(.5+j*.075-r*.03),.62-j*.075-r*.03,-.1-j*.03+r*.05,.2,.52-j*.045-r*.14,.06,{m:'penne'}).rotation.z=-s*(.75+j*.24)})
  piece('truffe',i===20?'#5d86c2':'#ffb23a',0,.468,.5,.19,.26,.13,{m:'lustre',v:0,k:null,forme:'bec'}).rotation.x=1.65
  for(let j=-2;j<=2;j++)O(k,j*.09,.43+.02*Math.abs(j),-.6,.13,.06,.5,{m:'penne'}).rotation.set(.45,-j*.3,0)
  if(i===20){de('laine',()=>{for(let n=0;n<9;n++)O(white,.2*Math.sin(n*.7),.94,.03+.2*Math.cos(n*.7),.16,.12,.16,{l:.03})});for(let j=-2;j<=2;j++)cris(j*.1,1.12-.03*Math.abs(j),.04,.38-.07*Math.abs(j),0,-j*.2,'#a7e2f8')}
  else if(i===21){fleur('#f7a8d2',-.05,1.02,.17,.16);for(let j=0;j<9;j++){let t=-1.1+j*.32;O(gold,.2+.13*Math.cos(t),1.13+.13*Math.sin(t),0,.03+.035*Math.sin(j*.39),.07,.04)}}
  else if(i===19){for(let j=-2;j<=2;j++)feu(j*.09,1.05-.04*Math.abs(j),.05,.36-.07*Math.abs(j))}
  else for(let j=-1;j<=1;j++)O(leaf,j*.11,1.12-.05*Math.abs(j),.05,.17,.44-.06*Math.abs(j),.06,{m:'feuille'}).rotation.z=-j*.5
 }
 // Corps, museau et regard.
 let creme=i===54?white:cream
 O(c,0,.49,0,1.02,.92,.89,{forme:'corps',m:R.m,l:R.l,zone:1,v:(R.mo||0)*10+(R.ve||0),t2:creme,t3:R.t3,k:null})
 let iris=['#7a4526','#8a4a1e','#3d6ea0'][R.m==='ecaille'||R.m==='peau'?2:i%3===1?1:0]
 S2(s=>{
  O(dark,s*.206,.573,.398,.136,.166,.085,{m:'oeil',t2:iris,k:'eye'})
  O(k,s*.24,.12,.17,.29,.2,.32,{zone:3,m:R.m,l:R.l?.028:0,k:'paw'})
  if(g!==2)O(c,s*.411,.326,.124,.216,.247,.25,{l:R.l?.04:0,k:null})
 })
 piece('boule','#ac4751',0,.402,.439,.135,.13,.042,{m:'bouche',k:'smile',y:.409})
 if(![2,8,17,41,45,49,51,53,54,18,19,20,21,43,29].includes(i))piece('truffe',R.moust||i===22?'#3a2226':'#553636',0,.478,.458,.082,.05,.04,{m:'lustre',v:0,k:null})
 if(R.moust)piece('moustaches',i===4?'#ffe9c4':'#4c4653',0,.44,.4,1,1,1,{m:'lustre',v:0,k:null})
 // Oreilles et nageoires : l'intérieur rose est peint dans la matière.
 S2(s=>{
  if(g===0&&i!==15){
   if(i===0||i===6||i===9)O(k,s*.27,1.03,-.01,.34,.66,.1,{m:'feuille',k:'ear',fixe:1}).rotation.set(-.12,0,-s*.62)
   else if(i===12){for(let j=0;j<3;j++)O(j===1?'#f3e2ff':k,s*(.16+j*.06),1.04-j*.05,-.02-j*.03,.19,.5-j*.07,.06,{m:'penne',k:'ear',v:1,t2:gold}).rotation.z=-s*(.3+j*.32)}
   else O(k,s*.22,.98,0,.27,i===3?.9:.64,.17,{zone:2,l:i===3?.045:.035,t2:'#ffc2c4',k:'ear',m:'poil'}).rotation.z=-s*.55
  }
  if(g===1){piece('oreille',k,s*.312,.908,0,.38,.58,.22,{m:'poil',l:.036,zone:2,t2:'#ffc0ae',k:'ear'}).rotation.z=-s*.33;for(let j=0;j<3;j++)meche(cream,s*.285+s*j*.03,.84,.09,s*(.05+.3*j),1,.3-.1*j,.19-.03*j,.085,{k:'ear'})}
  if(g===2&&i!==47){{let f=R.m==='poil';O(k,s*(f?.52:.6),f?.45:.46,-.1,f?.2:.34,f?.1:.06,f?.56:.52,{m:f?'poil':'nageoire',l:.018,t2:'#dff6ff',k:'wing'}).rotation.set(0,-s*(f?.7:.9),-s*1.05,'YXZ')}}
  if(g===3)O(k,s*.34,.885,-.02,.35,.35,.2,{m:'poil',l:.035,zone:5,t2:'#ffd3b8',k:'ear'})
 })
 // Houppe.
 if((R.m==='poil'||R.m==='laine')&&[1,3,4,9,13,24,27,37].includes(i))for(let j=-1;j<=1;j++)meche(c,j*.05,.9,.12-.02*Math.abs(j),j*.4,1,.35,.19-.03*Math.abs(j),.11,{k:null})
 if(i===0||i===6){for(let j=0;j<5;j++){let t=j*1.257;O(j%2?'#ffd257':gold,.045*Math.sin(t),1.0,.08+.045*Math.cos(t),.13,.26,.06,{m:'feuille',v:0}).rotation.set(.22*Math.cos(t),t,-.22*Math.sin(t))}}
 if(i===0||i===3||i===6||i===9)O(i===0?c:cream,0,.39,-.44,.394,.39,.341,{l:.08,m:'poil',k:'tail'})
 if(i===1||i===4){queue(c,i===1?'#ffb347':gold);feu(.25,1.02,-.7,.42)}
 if(i===2||i===8)K(i===8?'#a06fd0':'#3f8fe0',0,1,.14,.17,.36,.17,{m:'coquille'}).rotation.x=.3
 if(i===2)O(k,0,1.0,-.18,.07,.4,.44,{m:'nageoire'}).rotation.x=-.5
 if(i===5)fleur('#35a9a0',.12,.98,.16,.24,.25),O(leaf,.34,.95,.1,.16,.3,.05,{m:'feuille'}).rotation.z=-1.1
 if(i===9)fleur('#ff9ab8',0,1.0,.2,.22),S2(s=>O(leaf,s*.24,.95,.12,.14,.3,.05,{m:'feuille'}).rotation.z=-s*1.1)
 if(i===15){piece('chapeau',k,0,1.0,0,1.4,.72,1.3,{m:'chapeau',t2:'#fff1da',k:null});for(let j=0;j<11;j++){let t=j*2.4,r=.13+.043*j;let y=1+.36*Math.sqrt(Math.max(0,1-(r/.7)**2));let q=O(white,r*Math.sin(t),y,r*.93*Math.cos(t),.17-.004*j,.05,.17-.004*j,{m:'peau',k:null});q.rotation.set(r*.93*Math.cos(t)*.95,0,-r*Math.sin(t)*.95)}}
 if(i===14)de('laine',()=>{for(let j=0;j<15;j++){let t=j*2.4,r=.085*Math.sqrt(j)*1.25;O(j%3?white:'#dceeff',r*Math.sin(t),.99-.42*r*r*1.6,.02+r*Math.cos(t)*.9-.06,.25,.2,.25,{k:null,l:.05})}})
 if(i===13)queue(k,cream,4,{l:.075})
 if(i===10){S2(s=>{O('#ffe58a',s*.58,.7,-.18,.36,.7,.05,{m:'aile'}).rotation.z=-s*.75;O('#ffe58a',s*.56,.42,-.18,.28,.5,.05,{m:'aile'}).rotation.z=-s*1.4});}
 if(i===11)de('laine',()=>{for(let [x,y,z,r] of [[0,1.02,0,.46],[-.25,.95,.05,.36],[.25,.95,.05,.36],[-.38,.88,0,.26],[.38,.88,0,.26],[0,.93,.2,.32],[0,.92,-.22,.34],[.1,1.17,0,.3]])O(white,x,y,z,r,r*.8,r,{k:null})})
 if(i===12)S2(s=>{for(let j=0;j<4;j++)O(j%2?'#f0dcff':k,s*(.52+.079*j),.44+.162*j,-.2-.02*j,.27,.66,.06,{m:'penne',v:1,t2:gold}).rotation.z=-s*(1.34-j*.26)})
 if(i===7){criniere(['#f28a1f','#e8701a','#ffab38'],'feuille');queue(c,'#e8701a',3)}
 return l
 function signes(){
 switch(i){
 case 2:caudale('#3fb0bd');dorsale('#3fb0bd',3,.3);break
 case 8:S2(s=>de('nageoire',()=>O('#5f73c9',s*.2,.72,-.72,.4,.1,.24).rotation.z=s*.4));for(let j=0;j<3;j++)O(c,0,.42+j*.11,-.46-j*.1,.34-j*.06,.3,.3);break
 case 16:criniere(['#e4532b','#ff9a2e','#c93a22'],'meche');queue(c,'#e4532b',4);break
 case 17:caudale('#3956a7');S2(s=>{m='peau';C('#ff9d8c',s*.15,1.06,0,.07,.34,.07).rotation.z=-s*.35;C('#ff9d8c',s*.27,1.15,0,.055,.22,.055).rotation.z=-s*1;C('#ff9d8c',s*.14,1.2,0,.055,.2,.055).rotation.z=s*.35;O('#ffc0b2',s*.36,1.2,0,.09,.09,.09);O('#ffc0b2',s*.11,1.3,0,.09,.09,.09);m=null});break
 case 22:queue(k,cream);m='feuille';for(let j=-1;j<=1;j++)O(['#f0b23c','#ee7a2c','#d8452f'][j+1],j*.1,1.02-Math.abs(j)*.03,.1,.13,.27,.06).rotation.z=-j*.5;m=null;break
 case 23:m='peau';S2(s=>{for(let j=0;j<3;j++){O('#8e78dc',s*.6,.6+j*.13,-.05,.4,.07,.07).rotation.z=s*(j-.6)*.5;for(let l=0;l<3;l++)O('#ff9ec6',s*(.55+l*.1),.6+j*.13+(j-.6)*(.05+l*.05),-.05,.09,.16,.08)}});m=null;O('#fff4fb',0,.93,.2,.14,.14,.14);caudale('#6e86e0');break
 case 24:pompon('#6fae5c');m='feuille';for(let j=0;j<9;j++){let t=(j-4)*.34;O(leaf,.42*Math.sin(t),.88,.34*Math.cos(t),.13,.24,.05).rotation.set(.5,t,j%2?.9:-.9)}m=null;for(let [x,col] of [[-.26,'#ff9fbd'],[0,white],[.26,'#f77fa8']]){fleur(col,x,.96-Math.abs(x)*.15,.35-Math.abs(x)*.3,.105,x*.9)}break
 case 25:queue(k,'#5a2430');feu(.27,.98,-.7,.36);feu(0,1.08,.1,.34);S2(s=>{feu(s*.13,1.03,.1,.24);});break
 case 26:S2(s=>{for(let j=0;j<3;j++){m='penne';O(['#5b55a5','#7c76c9','#a59fe6'][j],s*(.24+j*.07),1.02-j*.06,-.04,.12,.44-.05*j,.09).rotation.z=-s*(.42+j*.3);O(j===1?'#b9e8ff':k,s*(.52+j*.07),.46+j*.1,-.14,.2,.46,.16).rotation.z=-s*(1+j*.2)}});m=null;for(let j=0;j<7;j++){let t=(j-3)*.36;O('#fff6fb',.46*Math.sin(t),.3,.43*Math.cos(t)+.03,.08,.08,.08)}O('#c9b7ff',0,.9,.29,.12,.17,.08);break
 case 27:for(let j=0;j<16;j++){let t=j*.36,r=.3-.015*j;O(j%2?'#79b84c':'#4e8a45',0,.72+r*Math.sin(t-1.6),-.62-r*Math.cos(t-1.6),.15,.17-.004*j,.17-.004*j)}m='feuille';for(let j=-1;j<=1;j++)O(leaf,j*.09,1.04-Math.abs(j)*.03,.04,.11,.3,.06).rotation.z=-j*.5;m=null;break
 case 28:pompon(k);m='lustre';O('#b0622a',0,.83,-.01,.86,.36,.8);for(let j=0;j<8;j++){let t=j*.785;O('#b0622a',.41*Math.sin(t),.79-(j%3)*.05,.39*Math.cos(t),.17,.3,.14)}O('#e59a62',-.15,.98,.16,.17,.05,.1);m=null;break
 case 29:for(let j=0;j<8;j++){let t=j*.785;de('peau',()=>O(j%2?'#a9ecf6':'#e2fcff',.42*Math.sin(t),.16,.38*Math.cos(t),.25,.15,.25));C('#5a9cc8',.32*Math.sin(t),.03,.3*Math.cos(t),.05,.26,.05)}nuee(1.02,'#f7fbff');S2(s=>de('lustre',()=>O('#d9f9ff',s*.66,.86,.05,.12,.12,.12)));break
 case 30:m='poil';O('#5f8a3b',0,.62,-.58,.42,.78,.34);O('#b8d977',0,.7,-.44,.24,.5,.2);m='ecaille';O('#dcb67c',0,.9,.02,.74,.44,.7);m=null;C(wood,0,1.14,.02,.05,.12,.05);O(leaf,.09,1.19,.02,.2,.05,.11).rotation.z=.4;break
 case 31:S2(s=>{m='aile';O('#c94a3f',s*.68,.76,-.16,.62,.56,.07).fixe=O('#af4543',s*.62,.36,-.18,.42,.4,.07).fixe=1;m='lisse';O('#ffb13b',s*.75,.78,-.12,.28,.28,.06);O(dark,s*.75,.78,-.1,.17,.17,.06);O('#ffe9a8',s*.75,.78,-.08,.08,.08,.06);m=null;C(k,s*.2,1.1,.05,.04,.38,.04).rotation.z=-s*.5;feu(s*.31,1.32,.05,.16)});m='laine';for(let j=0;j<9;j++){let t=(j-4)*.34;O('#fff0d8',.45*Math.sin(t),.3,.42*Math.cos(t)+.03,.17,.15,.15)}m=null;break
 case 32:cris(0,1.1,.06,.42,0,0);S2(s=>cris(s*.15,1.02,.06,.27,0,-s*.35));for(let j=0;j<6;j++)cris((j%2?1:-1)*.12,.85-j*.12,-.4-.04*j+(j>3?.06:0),.3,-.9-j*.13,0,j%2?'#8fc4f2':'#c4ecff');break
 case 33:pompon('#4d8a63');for(let j=0;j<9;j++){let t=j*.698;de('laine',()=>O(j%2?'#4f9a55':'#6bb35c',.25*Math.sin(t),.94,.23*Math.cos(t),.21,.13,.2))}m='lisse';for(let [x,z,h,col] of [[-.12,.06,.2,'#e2583f'],[.12,.02,.15,'#f0a03c'],[.03,-.16,.12,'#e2583f']]){C(cream,x,.98+h/2,z,h*.35,h,h*.35);O(col,x,1+h,z,h*1.45,h*.95,h*1.45);for(let l=0;l<4;l++)O(white,x+h*.45*Math.sin(l*1.57),1+h*1.3,z+h*.45*Math.cos(l*1.57),h*.25,h*.16,h*.25)}m=null;break
 case 34:for(let r=0;r<3;r++)for(let j=0;j<5-r%2;j++){let x=(j-(4-r%2)/2)*.2;cris(x,.94-r*.21,-.24-r*.12,.4,-.75-r*.35,-x*1.5,['#d92b52','#ff6a83','#a81e4a'][(j+r)%3])}cris(0,1.02,.2,.27,.15,0,'#ff3e66');break
 case 35:nuee(1.07,'#dfe5f4');m='lustre';for(let [x,z] of [[-.3,.3],[.3,.3]])O('#6cc4ef',x,.86,z,.06,.11,.06);m=null;eclair(0,.58,-.68,.72,-.45);break
 case 36:pompon('#efe6ff');for(let j=0;j<9;j++){let t=-.3+j*.47;O(gold,.17*Math.cos(t),1.13+.17*Math.sin(t),.08,.045+.055*Math.sin(j*.39),.1,.06)}S2(s=>fleur(s<0?white:'#f3c8ff',s*.27,.9,.31,.1,s*.5));break
 case 37:queue(c,k);S2(s=>{K(k,s*.42,1.12,0,.2,.32,.15).rotation.z=-s*.35;meche('#fff3dc',s*.38,1.17,.0,-s*.1,1,.1,.2,.08)});for(let j=0;j<8;j++)O('#ff9d2e',.13*Math.sin(j*.785),.9+.12*Math.cos(j*.785),.29,.07,.07,.05);O(gold,0,.9,.3,.18,.18,.08);O('#35b3a4',0,.9,.34,.09,.09,.06);break
 case 38:C(k,0,.34,-.55,.07,.3,.07).rotation.x=-1.1;eclair(0,.72,-.78,.72,-.2);for(let j=-1;j<=1;j++)meche(k,j*.05,.95,.08,j*.45,1,-.1,.28,.11);break
 case 39:pompon(k);m='feuille';for(let j=0;j<4;j++){let t=j*1.571+.785;let p=O('#4f9f50',.14*Math.sin(t),1.06,.06+.14*Math.cos(t),.27,.06,.3);p.rotation.set(-.5,t,0,'YXZ')}m=null;for(let j=0;j<5;j++)K(gold,.05*Math.sin(j*1.257),1.09,.06+.05*Math.cos(j*1.257),.07,.1,.07);break
 case 40:queue(k,k,4);for(let j=0;j<9;j++){let t=j*.698,r=j?.24:0;O('#f4feff',r*Math.sin(t),j?.95:1.03,r*Math.cos(t),.25+.05*(j%3),.23,.25)}de('coquille',()=>O('#ffb99a',0,.23,.45,.27,.22,.13));break
 case 41:case 53:{let lum=i===41?'#fff3a0':'#b9fff2',col=i===41?'#f2843a':'#4a2f8c';caudale(col);de('nageoire',()=>O(col,0,1.0,-.16,.08,.44,.4).rotation.x=-.4);C(col,0,1.08,.14,.05,.36,.05).rotation.x=.25;C(col,0,1.27,.32,.045,.3,.045).rotation.x=1.2;de('lueur',()=>O(lum,0,1.27,.5,.19,.19,.19));if(i===53)S2(s=>{K(white,s*.045,.4,.5,.04,.08,.03).rotation.x=Math.PI});break}
 case 42:de('coquille',()=>O('#8a5f9c',0,.72,-.42,.86,.84,.7));for(let j=0;j<9;j++){let t=j*.6,r=.36-.034*j;O('#e9c8ef',.4,.72+r*Math.sin(t),-.42+r*.85*Math.cos(t),.08,.09,.09);O('#e9c8ef',-.4,.72+r*Math.sin(t),-.42+r*.85*Math.cos(t),.08,.09,.09)}for(let j=0;j<4;j++)K('#c9a2d6',0,1.17-j*.14,-.36-j*.2+(j>2?.04:0),.14,.24,.14).rotation.x=-.3-j*.5;m='lustre';S2(s=>{O('#e8664c',s*.55,.3,.3,.26,.24,.26);O('#e8664c',s*.6,.44,.38,.12,.22,.14).rotation.z=-s*.4;O('#e8664c',s*.49,.42,.42,.09,.17,.1).rotation.z=s*.3;C(k,s*.13,1.02,.16,.035,.22,.035)});m=null;break
 case 43:m='peau';for(let j=0;j<8;j++){let t=j*.785+.39,x=Math.sin(t),z=Math.cos(t);for(let n=0;n<8;n++){let r=.36+n*.066,q=.25-.022*n;O(c,(r)*x+.02*n*z*.4,.14-.07*Math.sin(n*.5)+(n>5?.05*(n-5):0),.95*r*z-.02*n*x*.4,q,q*.82,q)}for(let n=0;n<3;n++)O('#ffd3ea',(.55+.1*n)*x,.03+.005*n,(.53+.095*n)*z,.06,.04,.06)}m='fibre';O('#6f51a8',0,.93,-.03,.64,.4,.6);m=null;O(gold,.06,1.14,-.03,.11,.11,.11);break
 case 44:de('fibre',()=>O('#8a5a3a',0,.88,0,.86,.44,.82));m='feuille';C('#fff8e8',0,.79,0,.87,.055,.83);for(let j=0;j<7;j++){let t=j*.898;O(j%2?'#3f9a4c':'#5cb554',.2*Math.sin(t),1.18,.2*Math.cos(t),.13,.42,.06).rotation.set(.75*Math.cos(t),t,-.75*Math.sin(t)*.4)}S2(s=>{for(let j=0;j<2;j++)O('#d8f3a0',s*.66,.68-j*.27,-.16,.48-j*.1,.24,.06).rotation.z=s*(.45-j*.7)});m=null;break
 case 45:queue('#d8341f','#d8341f',4);feu(.25,.98,-.68,.28);S2(s=>{K('#c42a1c',s*.31,.97,.02,.15,.36,.15).rotation.z=-s*.5;K(white,s*.045,.4,.5,.04,.08,.03).rotation.x=Math.PI});m='feuille';for(let j=0;j<6;j++){let t=j*1.047;O('#2f8c7c',.15*Math.sin(t),.965,.15*Math.cos(t),.15,.05,.3).rotation.set(.35,t,0)}m='peau';C('#2f8c7c',0,1.05,0,.09,.2,.09);O('#2f8c7c',.06,1.17,0,.2,.1,.1).rotation.z=.5;m=null;break
 case 46:criniere(['#ffc23e','#f0823a','#ffb04a'],'feuille');m='peau';for(let j=0;j<5;j++){let t=j*1.257;K('#ff9a5a',.1*Math.sin(t),1+.1*Math.cos(t),.22,.11,.18,.09).rotation.z=-t}O('#ff9a5a',0,1,.22,.15,.15,.1);m=null;break
 case 47:S2(s=>{{let p=de('peau',()=>O('#3f74cc',s*.72,.52,-.05,.74,.12,.62));p.rotation.z=s*.3}for(let j=0;j<2;j++)O(gold,s*(.62+j*.16),.555+j*.05,.02,.13,.05,.05).rotation.y=s*.5;K('#2f5aa8',s*.2,1.02,.08,.09,.3,.09).rotation.z=-s*.4});for(let j=0;j<4;j++)C('#2f5aa8',0,.34+.03*j,-.55-j*.15,.07-.01*j,.18,.08-.01*j).rotation.x=-1.37;eclair(0,.56,-1.1,.36,-.3);eclair(0,1.1,.16,.32,0,0);break
 case 48:m='feuille';for(let j=0;j<16;j++){let t=j*2.4,q=.05+.012*j,h=.5-.012*j+.06*(j%3);O(['#3f8c5a','#6bb84f','#7a4f98'][j%3],q*1.35*Math.sin(t),.98+h*.36-q*.35,q*1.35*Math.cos(t)-.02,.11,h,.05,{k:'ear'}).rotation.set(q*1.6*Math.cos(t),t%1.2-.6,-q*1.9*Math.sin(t))}for(let j=0;j<5;j++)O(j%2?'#7a4f98':'#3f8c5a',(j-2)*.12,.56,-.57,.12,.62,.05).rotation.x=-.45;m=null;break
 case 49:caudale('#8fdcd0');for(let j=-2;j<=2;j++)cris(j*.13,1.08-Math.abs(j)*.06,.05,.38-.07*Math.abs(j),0,-j*.24,j?'#7fd4e0':'#d6fbff');break
 case 50:caudale('#54708c');nuee(1.02,'#eef1f8');S2(s=>{de('poil',()=>{let p=O('#fff2e8',s*.075,.39,.485,.17,.13,.12);p.l=.012;p.k=null});C('#fffaf0',s*.085,.25,.5,.045,.21,.045);K('#fffaf0',s*.085,.12,.5,.045,.07,.045).rotation.x=Math.PI});break
 case 51:m='ecaille';for(let j=0;j<9;j++){let t=j*.55,r=.24-.02*j;O('#2f9c9c',0,.16+r-r*Math.cos(t),-.52-r*Math.sin(t)-.04*(8-j)*.3,.2-.012*j,.2-.012*j,.2)}m=null;de('nageoire',()=>O('#f0763c',0,.62,-.56,.08,.44,.4));dorsale('#f0763c',4,.36);break
 case 52:for(let j=0;j<5;j++)cris((j%2?1:-1)*(.06+.05*j),.92-j*.12,-.38-.04*j,.56-.05*j,-.8-j*.16,(j%2?-1:1)*.3,['#f7b3d8','#d9a9f7','#fbe0f2'][j%3]);de('coquille',()=>O('#ffd9c4',0,.93,.04,.7,.42,.5));O(white,0,.83,.32,.11,.11,.1);break
 case 54:caudale('#2f5a5c');m='peau';O('#37686a',0,.6,-.09,1.05,.76,.8);S2(s=>O(white,s*.36,.72,.27,.16,.1,.1).rotation.z=s*.5);m='nageoire';O('#2f5a5c',0,1.02,-.12,.11,.5,.4).rotation.x=-.35;m=null;for(let j=0;j<7;j++){let t=-.2+j*.55;O(gold,.1*Math.cos(t),.92+.1*Math.sin(t),.27,.035+.03*Math.sin(j*.52),.06,.05)}break
 }

 }
}
function pet(p,i,rare=false){
 let a=new THREE.Group();p.add(a);let parts=pelage147.creer(a,i+(rare?'r':''),()=>dessinerCreature147(i,rare))
 a.userData.rig35={parts,phase:Math.random()*5,human:false};globalThis.fusion110pret?.(a);return a
}
// Forme évoluée : collerette de l'élément, cornes dorées et pierre au poitrail.
function grow(o,a){
 if(!a.evo)return
 let e=a.i%3;pelage147.creer(o,'evo'+e+(a.rare?'r':''),()=>{
  let l=[],P=(f,c,x,y,z,w,h,d,q)=>{let p={f,c,x,y,z,w,h,d,k:null,rotation:new THREE.Euler(),...q};l.push(p);return p}
  for(let s of [-1,1]){
   for(let r=0;r<2;r++)for(let k=0;k<4;k++)P('boule',[[leaf,'#79b957'],[red,'#f08a4a'],[blue,'#8fd6e4']][e][r],s*(.47+k*.06-r*.02),.46+.115*k,-.2-r*.05,.27,.66-r*.1,.08,{m:['feuille','penne','nageoire'][e],t2:e===2?'#dff6ff':gold}).rotation.z=-s*(.95-k*.17)
   P('cone',gold,s*.15,1.12,.14,.1,.25,.1,{m:'coquille'}).rotation.set(.15,0,-s*.25)
  }
  P('boule',a.rare?'#8affdf':'#ffc02e',0,.245,.455,.12,.12,.07,{m:'lustre',v:1,forme:'boule'});return l
 });o.userData.big=true
}

// --- Vie des créatures : la foulée suit la distance vraiment parcourue ; à l'arrêt, elles respirent, penchent la tête et s'ébrouent.
const hasard147=n=>{let v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)}
const bosse147=(t,d)=>t<=0||t>=d?0:Math.sin(t/d*Math.PI)**2
function motion(o,i,t,base=1){
 let v=o.userData.vie147??={x:o.position.x,z:o.position.z,t,v:0,pas:i*1.3,elan:0},dt=clamp(t-v.t,0,.1),d=Math.hypot(o.position.x-v.x,o.position.z-v.z);v.x=o.position.x;v.z=o.position.z;v.t=t
 let vite=dt>0&&d<1.5?d/dt:v.v;v.v+=(vite-v.v)*(1-Math.exp(-dt*12))
 let court=clamp(v.v/3.4,0,1),bouge=v.v>.12,vole=i%3===2||i===12,avant=Math.floor(v.pas/Math.PI)
 // Un bond commencé se termine toujours : on ne se fige pas en l'air.
 if(bouge||Math.sin(v.pas%Math.PI)>.08)v.pas+=dt*(5.4+Math.min(5,v.v*1.7));if(!bouge&&Math.floor(v.pas/Math.PI)>avant)v.pas=Math.floor(v.pas/Math.PI)*Math.PI
 v.elan+=((bouge||Math.sin(v.pas%Math.PI)>.08?1:0)-v.elan)*(1-Math.exp(-dt*10))
 let m=v.elan,p=v.pas%Math.PI,haut=Math.sin(p),calme=1-m,n=i*7.3+(o.userData.rig35?.phase||0)
 express35(o,t,0,m)
 let souffle=Math.sin(t*1.9+n),sy=1+.016*souffle*calme,sx=1-.009*souffle*calme,rx=0,rz=.02*Math.sin(t*.63+n)*calme
 if(vole){
  o.position.y+=base*(.075+.032*Math.sin(t*1.55+n)+.02*m*Math.sin(t*5.2+n));rx=.13*m+.03*Math.sin(t*1.1+n);rz+=.045*Math.sin(t*(1.3+3.4*m)+n)
 }else{
  let choc=(1-haut)**3;o.position.y+=base*m*haut*(.055+.13*court);sy+=m*(.055*haut-.085*choc);sx+=m*(.05*choc-.025*haut);rx=-m*(.09+.07*court)*Math.cos(p)+.05*court;rz+=m*.035*(Math.floor(v.pas/Math.PI)%2?1:-1)*haut
 }
 // Petits gestes, à des moments différents pour chacun.
 let tour=6.4+hasard147(i)*2.6,k=Math.floor((t+n)/tour),u=(t+n)%tour,geste=hasard147(k*3.1+i)
 if(calme>.5){
  if(geste<.42)rz+=(geste<.21?1:-1)*.15*bosse147(u,1.7)*calme
  else if(geste<.62){let e=bosse147(u,1.9);rx+=calme*.16*e*(1+.35*Math.sin(u*9))}
  else if(geste<.76&&!vole){let e=bosse147(u,.75);rz+=.085*e*Math.sin(u*44)*calme;sx+=.025*e*calme}
  else if(geste<.9&&!vole){let e=u<.9?Math.abs(Math.sin(u/.45*Math.PI)):0;o.position.y+=base*.09*e*calme;sy+=(.05*e-(u<.9?.035*(1-e):0))*calme}
 }
 o.rotation.z=rz;o.rotation.x=rx;o.scale.set(base*sx,base*sy,base*sx)
}
// Traits et membres. humeur : 0 calme, 1 joie, 2 sommeil ; allure : 0 à l'arrêt, 1 en marche.
const M147=new THREE.Matrix4(),R147=new THREE.Matrix4()
function expression147(root,t,humeur=0,allure=0){
 let rig=root.userData.rig35,n=rig.phase,time=t+n,vie=root.userData.vie147
 // Clignements irréguliers, parfois doubles.
 let k=Math.floor(time/3.1),u=time%3.1-hasard147(k+n)*1.9,oeil=w=>clamp(1-Math.abs(w-.09)/.085,0,1),ferme=Math.max(oeil(u),hasard147(k*1.7+n)<.24?oeil(u-.27):0)
 let ouvert=1-.92*Math.max(ferme,humeur===2?1:humeur===1?.72:0)
 let p=vie&&allure?vie.pas%Math.PI:0,haut=Math.sin(p),elan=Math.cos(p),dort=humeur===2,joie=humeur===1
 let vague=joie?9.5:dort?1:allure>.3?6.2:2.7,ample=joie?.42:dort?.04:allure>.3?.2:.15+.1*Math.sin(time*.37)
 for(let {kind,m,j,base,x,y,z,s} of rig.parts){
  M147.copy(base);let e=M147.elements
  if(kind==='eye'){e[5]*=ouvert;e[0]*=1+.16*(1-ouvert);e[14]-=.05*(1-ouvert);if(joie)e[13]+=.012}
  else if(kind==='smile'){e[0]*=joie?1.35:1+.05*Math.sin(time*.8);e[5]*=joie?1.35:dort?.3:1+.1*Math.max(0,Math.sin(time*1.9))}
  else if(kind==='paw'){e[13]+=allure*(.05*haut+.035*Math.max(0,s*elan));e[14]+=allure*(.1*elan-.03);if(joie)e[13]+=.03*Math.max(0,s*Math.sin(t*11))}
  else{
   let ax,ay,az,a
   if(kind==='ear'){// Chaque oreille a sa vie ; elles se couchent quand la créature s'élance.
    let c=Math.max(0,Math.sin(time*(s<0?1.31:1.07)+s))**26,g=s||1;ax=x*.72;ay=.74;az=z;a=-g*(dort?.42:.03*Math.sin(time*1.4+s)+.2*c+(joie?.09*Math.sin(t*9):0)+allure*(.12-.15*elan))
    R147.makeRotationZ(a)
   }else if(kind==='wing'){ax=s*.42;ay=.55;az=z;a=s*(dort?.05*Math.sin(time):allure>.3?.34*Math.sin(t*13):joie?.36*Math.sin(t*15):.09*Math.sin(time*2.1)+.2*Math.max(0,Math.sin(time*.9))**14*Math.sin(t*17));R147.makeRotationZ(a)}
   else{// La queue part de sa base et ondule jusqu'au bout.
    let l=Math.hypot(x,y-.35,z+.42);ax=0;ay=.35;az=-.42;a=ample*Math.sin(time*vague-l*1.5)*(.45+l);R147.makeRotationY(a)}
   M147.setPosition(e[12]-ax,e[13]-ay,e[14]-az);M147.premultiply(R147);e[12]+=ax;e[13]+=ay+(kind==='tail'?(dort?-.02:.02*Math.sin(time*1.7)):0);e[14]+=az
  }
  m.setMatrixAt(j,M147);m.instanceMatrix.needsUpdate=true
 }
}
// Promenade : aller quelque part, s'arrêter, regarder autour, repartir.
function flaner147(w,t){
 let f=w.flane147??={x:w.x,z:w.z,pause:t+hasard147(w.i)*4,n:w.i*11,fin:0}
 if(t<f.pause)return [0,0]
 let dx=f.x-w.x,dz=f.z-w.z
 if(Math.hypot(dx,dz)<.09||t>f.fin){let a=hasard147(++f.n)*6.283,r=.35+.85*hasard147(f.n+.5);f.x=w.X+Math.cos(a)*r;f.z=w.Z+Math.sin(a)*r;if(f.fin)f.pause=t+1.4+4.5*hasard147(f.n+.25);f.fin=f.pause+5;if(f.fin<t)f.fin=t+5;return [0,0]}
 return [dx,dz]
}
