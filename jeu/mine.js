// La carrière des lucioles : un vrai petit monde de blocs à creuser, éclairer et bâtir.
const mine110=(()=>{
 const T=THREE,W=64,H=56,SOL=40,ID=(x,y,z)=>x+z*W+y*W*W,borne=(x,y,z)=>x>=0&&x<W&&z>=0&&z<W&&y>=0&&y<H
 // id : nom, dureté (s), teinte de la barre, lumière, son
 const BLOCS={1:['Grès',.75,'#c9935f',0,'pierre'],2:['Schiste',1.05,'#7d8296',0,'pierre'],3:['Basalte',1.5,'#4b4a63',0,'pierre'],4:['Cuivre',1.25,'#ff9055',0,'minerai'],5:['Fer',1.6,'#d6e7ea',0,'minerai'],6:['Or',2,'#ffcf33',0,'minerai'],7:['Jade',2.4,'#4dfaca',5,'minerai'],8:['Améthyste',3,'#d59aff',6,'minerai'],9:['Étoile bleue',3.8,'#62deff',9,'minerai'],10:['Socle',Infinity,'#2b2734',0,'pierre'],11:['Terre',.38,'#8a5a3a',0,'terre'],12:['Herbe',.45,'#76b84a',0,'terre'],13:['Bois',.85,'#8d5c34',0,'bois'],14:['Feuilles',.18,'#5fa845',0,'feuille'],15:['Planches',.7,'#c48d4e',0,'bois'],16:['Sable',.36,'#ecd596',0,'terre'],18:['Coffre',.9,'#b9742f',0,'bois'],19:['Torche',.05,'#ffc45c',14,'bois'],20:['Torche',.05,'#ffc45c',14,'bois'],21:['Torche',.05,'#ffc45c',14,'bois'],22:['Torche',.05,'#ffc45c',14,'bois'],23:['Torche',.05,'#ffc45c',14,'bois'],24:['Lanterne',.4,'#ffe08a',15,'bois'],25:['Dynamite',.2,'#d9483b',0,'bois'],26:['Briques',1.2,'#a85a48',0,'pierre'],27:['Verre',.25,'#bfeaf2',0,'verre']}
 const torche=b=>b>=19&&b<=23,clair=b=>!b||torche(b)||b===14||b===27,plein=b=>b&&!torche(b)
 // --- Textures : 32 pixels de côté, peintes ici
 const PXL=32,COUCHES=['gres','schiste','basalte','cuivre','fer','or','jade','amethyste','etoile','socle','terre','herbeDessus','herbeCote','boisDessus','bois','feuilles','planches','sable','coffreFace','coffreDessus','torche','lanterne','dynamite','dynamiteDessus','briques','verre'],L=Object.fromEntries(COUCHES.map((k,i)=>[k,i]))
 const toiles={}
 function peindre(k){
  let c=document.createElement('canvas');c.width=c.height=PXL;let x=c.getContext('2d'),s=7919+L[k]*1301,al=()=>(s=s*16807%2147483647)/2147483647,p=(u,v,w,h,f)=>{x.fillStyle=f;x.fillRect(u,v,w,h)},m=(a,b,t)=>'#'+new T.Color(a).lerp(new T.Color(b),t).getHexString()
  let grain=(a,b,n,t=2)=>{p(0,0,32,32,a);for(let i=0;i<n;i++)p(Math.floor(al()*32/t)*t,Math.floor(al()*32/t)*t,t+Math.floor(al()*3)*t,t,m(a,b,al()))}
  let roche=(a,b,c2)=>{grain(a,b,90);for(let i=0;i<7;i++){let u=Math.floor(al()*26),v=Math.floor(al()*28),w=4+Math.floor(al()*9);p(u,v,w,1,c2);p(u+w,v+1,1,3,c2);p(u,v-1,w,1,m(a,'#ffffff',.22))}}
  let gemme=(fond,a,b,h)=>{let q={g:['#c18c5a','#a8754a','#7d5232'],s:['#7a8095','#646a80','#454a5e'],b:['#4d4c66','#3e3d55','#292839']}[fond];roche(...q);for(let [u,v,r] of [[8,9,4],[21,6,3],[17,18,5],[7,23,3],[26,24,4],[27,14,2]]){for(let y=-r;y<=r;y++)for(let z=-r;z<=r;z++)if(Math.abs(y)+Math.abs(z)<=r){let e=Math.abs(y)+Math.abs(z)===r;p(u+z,v+y,1,1,e?m(b,'#1c1626',.55):z+y<-r*.25?h:z+y>r*.45?b:a)}}}
  if(k==='gres'){grain('#c0956a','#a57d58',80);for(let y of [7,15,23,31]){p(0,y,32,1,'#8f5f3a');p(0,(y+1)%32,32,1,'#dcae7c');for(let i=0;i<4;i++)p(Math.floor(al()*30),y-2,3,1,'#b57f50')}}
  if(k==='schiste')roche('#7d8296','#676c82','#4b5065');if(k==='basalte')roche('#4e4d66','#3f3e56','#2a293a')
  if(k==='cuivre')gemme('g','#ff9055','#c95b2b','#ffd0a8');if(k==='fer')gemme('s','#d6e7ea','#9fb6bf','#ffffff');if(k==='or')gemme('s','#ffcf33','#d18f12','#fff3a6');if(k==='jade')gemme('b','#4dfaca','#1aa98a','#d6fff2');if(k==='amethyste')gemme('b','#cf8cff','#8443c4','#f3dcff');if(k==='etoile')gemme('b','#62deff','#2486d6','#e6fbff')
  if(k==='socle'){grain('#322d3d','#17141f',140,3);for(let i=0;i<9;i++)p(Math.floor(al()*28),Math.floor(al()*28),4,3,'#4a4459')}
  if(k==='terre'||k==='herbeCote'){grain('#8f5f3d','#6f4529',110);for(let i=0;i<9;i++)p(Math.floor(al()*30),Math.floor(al()*30),2,2,i%2?'#b98a60':'#5a3720')}
  if(k==='herbeCote')for(let u=0;u<32;u++){let h=6+Math.floor(al()*6);for(let v=0;v<h;v++)p(u,v,1,1,v<2?'#93d058':m('#7cbc4b','#4f8f36',v/h+al()*.2))}
  if(k==='herbeDessus'){grain('#74b14a','#64a240',150);for(let i=0;i<44;i++)p(Math.floor(al()*32),Math.floor(al()*32),1,2,i%2?'#8cc45a':'#57943a')}
  if(k==='bois'){grain('#8a5a35','#6b4226',40);for(let u=0;u<32;u+=4){p(u,0,1,32,'#533018');p(u+1,0,1,32,'#a87446');for(let i=0;i<3;i++)p(u+1,Math.floor(al()*30),3,1,'#5d391e')}}
  if(k==='boisDessus'){p(0,0,32,32,'#6b4226');for(let r=14;r>0;r-=3){p(16-r,16-r,r*2,r*2,r%2?'#c79560':'#a87443')}p(14,14,4,4,'#7c4e2b')}
  if(k==='feuilles'){for(let u=0;u<32;u+=2)for(let v=0;v<32;v+=2){let r=al();if(r<.17)continue;p(u,v,2,2,r<.4?'#3f7f33':r<.72?'#5aa040':r<.93?'#77bd4f':'#a5de6c')}}
  if(k==='planches')for(let v=0;v<4;v++){let b=['#c99252','#bd8447','#d09b5b','#c18a4b'][v];p(0,v*8,32,8,b);for(let i=0;i<9;i++)p(Math.floor(al()*28),v*8+1+Math.floor(al()*6),4+Math.floor(al()*6),1,m(b,'#7c4d24',.4));p(0,v*8+7,32,1,'#74481f');p(0,v*8,32,1,'#e2b577');p(v%2?8:22,v*8,1,8,'#74481f');for(let e of [v%2?6:20,v%2?10:24])p(e,v*8+3,1,1,'#4d3018')}
  if(k==='sable'){grain('#ecd596','#d6b873',120);for(let i=0;i<30;i++)p(Math.floor(al()*32),Math.floor(al()*32),1,1,'#fff3c9')}
  if(k==='coffreFace'||k==='coffreDessus'){grain('#b9742f','#985a22',50);for(let i=0;i<4;i++)p(0,i*8+7,32,1,'#6d3e17');p(0,0,32,2,'#e6b34a');p(0,30,32,2,'#a9761f');p(0,0,2,32,'#e6b34a');p(30,0,2,32,'#a9761f');if(k==='coffreFace'){p(0,12,32,3,'#54300f');p(12,9,8,10,'#ffd45e');p(12,17,8,2,'#b57d18');p(15,12,2,4,'#54300f')}else p(13,13,6,6,'#ffd45e')}
  if(k==='torche'){p(0,0,32,32,'#8b5a30');for(let i=0;i<20;i++)p(Math.floor(al()*32),Math.floor(al()*32),2,4,'#6d4322');p(0,0,32,11,'#ffcf5a');p(0,0,32,5,'#fff6c8');p(0,11,32,3,'#e8812c')}
  if(k==='lanterne'){p(0,0,32,32,'#fff0b0');for(let i=0;i<60;i++)p(Math.floor(al()*30),Math.floor(al()*30),3,2,i%2?'#ffd968':'#fffbe0');for(let e of [0,29]){p(e,0,3,32,'#5b4430');p(0,e,32,3,'#5b4430')}p(15,0,2,32,'#7a5b3e');p(0,15,32,2,'#7a5b3e')}
  if(k==='dynamite'){p(0,0,32,32,'#cf4236');for(let u=0;u<32;u+=8){p(u,0,1,32,'#8e241d');p(u+1,0,2,32,'#ee6a58')}p(0,10,32,12,'#f7ead0');p(0,10,32,1,'#b7a684');p(0,21,32,1,'#b7a684');x.fillStyle='#4a2c1a';x.font='900 9px monospace';x.fillText('BOUM',4,19)}
  if(k==='dynamiteDessus'){p(0,0,32,32,'#8e241d');for(let u=0;u<4;u++)for(let v=0;v<4;v++){p(u*8+1,v*8+1,6,6,'#e25b4b');p(u*8+3,v*8+3,2,2,'#4a2c1a')}}
  if(k==='briques'){p(0,0,32,32,'#d9c3a8');for(let v=0;v<4;v++)for(let u=-1;u<3;u++){let a=u*16+(v%2?8:0),b=m('#a85a48','#8a4234',al());p(a,v*8,15,7,b);p(a,v*8,15,1,m(b,'#ffffff',.25))}}
  if(k==='verre'){for(let e of [0,31]){p(e,0,1,32,'#e8fbff');p(0,e,32,1,'#e8fbff')}for(let i=0;i<9;i++){p(5+i,14-i,1,1,'#ffffff');p(8+i,18-i,1,1,'#d8f6ff');p(18+i,28-i,1,1,'#ffffff')}}
  return c
 }
 for(let k of COUCHES)toiles[k]=peindre(k)
 const lumineux=new Set(['jade','amethyste','etoile','torche','lanterne'])
 const donnees=new Uint8Array(PXL*PXL*4*COUCHES.length);COUCHES.forEach((k,i)=>{let d=toiles[k].getContext('2d').getImageData(0,0,PXL,PXL).data;for(let v=0;v<PXL;v++)for(let u=0;u<PXL;u++){let a=(v*PXL+u)*4,b=((PXL-1-v)*PXL+u)*4+i*PXL*PXL*4;donnees.set(d.subarray(a,a+4),b);if(lumineux.has(k)&&d[a+3]>200){let q=Math.max(d[a],d[a+1],d[a+2]),e=q-Math.min(d[a],d[a+1],d[a+2]);donnees[b+3]=k==='torche'?(v<14?190:255):k==='lanterne'?(q>200?190:255):e>95||q>235?190:255}}})
 const atlas=new T.DataArrayTexture(donnees,PXL,PXL,COUCHES.length);atlas.format=T.RGBAFormat;atlas.magFilter=T.NearestFilter;atlas.minFilter=T.NearestMipmapLinearFilter;atlas.generateMipmaps=true;atlas.wrapS=atlas.wrapT=T.RepeatWrapping;atlas.anisotropy=4;atlas.needsUpdate=true
 // couche par face : [dessus, dessous, côté]
 const faces={1:[0,0,0],2:[1,1,1],3:[2,2,2],4:[3,3,3],5:[4,4,4],6:[5,5,5],7:[6,6,6],8:[7,7,7],9:[8,8,8],10:[9,9,9],11:[10,10,10],12:[L.herbeDessus,10,L.herbeCote],13:[L.boisDessus,L.boisDessus,L.bois],14:[15,15,15],15:[16,16,16],16:[17,17,17],18:[L.coffreDessus,L.coffreDessus,L.coffreFace],24:[21,21,21],25:[L.dynamiteDessus,L.dynamiteDessus,L.dynamite],26:[24,24,24],27:[25,25,25]};for(let b=19;b<24;b++)faces[b]=[20,20,20]
 // --- Matière
 const uni={atlas:{value:atlas},jour:{value:new T.Color('#ffffff')},ciel:{value:new T.Color('#aee1f2')},temps:{value:0},force:{value:new T.Vector4(0,0,0,1)},brume:{value:.02}}
 const VS='in vec3 uvc;in vec4 lum;out vec3 vUv3;out vec4 vLum;out vec3 vP;void main(){vUv3=uvc;vLum=lum;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}'
 const FS=`precision highp sampler2DArray;uniform sampler2DArray atlas;uniform vec3 jour,ciel;uniform float temps,brume;uniform vec4 force;in vec3 vUv3;in vec4 vLum;in vec3 vP;out vec4 sortie;
 void main(){vec4 t=texture(atlas,vUv3);if(t.a<.45)discard;vec3 c=pow(t.rgb,vec3(2.2));
 float s=mix(vLum.x,force.x,force.z),b=mix(vLum.y,force.y,force.z),d=length(vP);
 vec3 l=jour*pow(s,2.1)*1.18+vec3(1.62,1.02,.52)*pow(b,1.45)*(.94+.06*sin(temps*9.+vP.x*.6))+vec3(.030,.034,.058)+vec3(.5,.37,.22)*pow(max(0.,1.-d/7.5),2.)*(1.-s*.9)*.62;
 c*=l*vLum.z*vLum.w*force.w;
 float e=step(t.a,.9);c+=e*pow(t.rgb,vec3(2.2))*(.55+.2*sin(temps*1.7+vP.y));
 float f=1.-exp(-pow(d*brume,1.7));c=mix(c,ciel,f);sortie=vec4(c,1.);
 #include <colorspace_fragment>
 }`.replace('gl_FragColor','sortie')
 const matiere=u=>new T.ShaderMaterial({glslVersion:T.GLSL3,uniforms:u,vertexShader:VS,fragmentShader:FS.replace('#include <colorspace_fragment>','sortie=linearToOutputTexel(sortie);'),side:T.FrontSide})
 const mBloc=matiere(uni),mObjet=matiere({...uni,force:{value:new T.Vector4(1,1,1,1)}})
 // --- Monde
 const monde=new Uint8Array(W*W*H),soleil=new Uint8Array(W*W*H),feu=new Uint8Array(W*W*H),haut=new Int16Array(W*W),sc=new T.Scene(),eye=new T.PerspectiveCamera(72,1,.05,140)
 const etat=()=>{let d=S.mine46??={seed:Math.floor(dice()*999999),edits:{},stock:Array(9).fill(0),tier:0,depth:0,hits:0};d.sac??={19:8};d.blocs??={};d.but??=0;d.compte??={};return d}
 let graine=1;const h3=(x,y,z)=>{let n=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(z|0,2147483647)^graine;n=Math.imul(n^n>>>13,1274126177);n=Math.imul(n^n>>>15,2246822519);return((n^n>>>16)>>>0)/4294967296}
 const li=(a,b,t)=>a+(b-a)*t,ad=t=>t*t*(3-2*t)
 function n3(x,y,z){let a=Math.floor(x),b=Math.floor(y),c=Math.floor(z),u=ad(x-a),v=ad(y-b),w=ad(z-c);return li(li(li(h3(a,b,c),h3(a+1,b,c),u),li(h3(a,b+1,c),h3(a+1,b+1,c),u),v),li(li(h3(a,b,c+1),h3(a+1,b,c+1),u),li(h3(a,b+1,c+1),h3(a+1,b+1,c+1),u),v),w)}
 const C0=32,sol=(x,z)=>{let d=Math.hypot(x-C0,z-C0),bord=Math.max(0,Math.max(Math.abs(x-C0),Math.abs(z-C0))-23);return Math.min(H-5,Math.round(SOL-1+clamp((d-8)/9,0,1)*(n3(x/11,3,z/11)*5+n3(x/5,9,z/5)*2)+bord*.95))}
 function naitre(){
  let d=etat();graine=(d.seed*2654435761|0)+17;monde.fill(0)
  for(let x=0;x<W;x++)for(let z=0;z<W;z++){let h=sol(x,z),sab=n3(x/7,40,z/7)>.74;for(let y=0;y<=h;y++){let p=h-y,prof=SOL-y,b;if(y<2&&h3(x,y,z)<(y?.5:2)||x===0||z===0||x===W-1||z===W-1)b=10;else if(!p)b=sab?16:12;else if(p<4)b=sab?16:11;else b=prof+h3(x,y,z)*3<9?1:prof+h3(x,y,z)*4<23?2:3
   if(b!==10&&p>5){let a=Math.abs(n3(x/12,y/8,z/12)-.5),c=Math.abs(n3(x/12+50,y/9,z/12+50)-.5);if(a<.052&&c<.085||n3(x/13+9,y/8+9,z/13+9)>.775)b=0}
   monde[ID(x,y,z)]=b}}
  let s=d.seed%99991+7,al=()=>(s=s*48271%2147483647)/2147483647
  for(let [b,min,n,t] of [[4,2,120,6],[5,3,88,5],[6,8,56,5],[7,13,40,4],[8,19,28,4],[9,26,18,3]])for(let i=0;i<n;i++){let x=2+Math.floor(al()*60),z=2+Math.floor(al()*60),y=1+Math.floor(al()*(SOL-min));for(let k=0;k<t+al()*3;k++){let q=ID(x,y,z);if(borne(x,y,z)&&monde[q]>=1&&monde[q]<=3)monde[q]=b;[()=>x+=al()<.5?1:-1,()=>y+=al()<.5?1:-1,()=>z+=al()<.5?1:-1][Math.floor(al()*3)]()}}
  // Galerie d'entrée étayée, qui descend vers les grottes
  let gx=C0,gy=SOL-1;for(let k=0;k<34;k++){let z=C0-8-Math.min(k,18),x=k<19?gx:gx+(k-18);gy=SOL-1-Math.floor(k*.5);if(x>W-5||z<4)break;for(let u=-1;u<=1;u++)for(let v=0;v<3;v++){let a=k<19?x+u:x,c=k<19?z:z+u;if(borne(a,gy+v,c))monde[ID(a,gy+v,c)]=0}for(let u=-1;u<=1;u++){let a=k<19?x+u:x,c=k<19?z:z+u;if(!plein(monde[ID(a,gy-1,c)]))monde[ID(a,gy-1,c)]=15}
   if(k%5===1&&k>1)for(let u of [-2,2]){let a=k<19?x+u:x,c=k<19?z:z+u;for(let v=0;v<3;v++)monde[ID(a,gy+v,c)]=13;for(let e=-1;e<=1;e++)monde[ID(k<19?x+e:x,gy+3,k<19?z:z+e)]=15;if(u>0&&k<30)monde[ID(k<19?a-1:x,gy+2,k<19?z:c-1)]=k<19?20:22}}
  // Arbres
  for(let i=0,p=0;i<200&&p<34;i++){let x=4+Math.floor(al()*56),z=4+Math.floor(al()*56),y=sol(x,z);if(Math.hypot(x-C0,z-C0)<9||Math.abs(x-C0)<4&&z<C0||y>H-11||monde[ID(x,y,z)]!==12||monde[ID(x,y+1,z)])continue;p++;let h=4+Math.floor(al()*3);for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)for(let b=-2;b<=2;b++)if(a*a+c*c+b*b*1.3<6.3-al()*1.4&&borne(x+a,y+h+b,z+c)&&!monde[ID(x+a,y+h+b,z+c)])monde[ID(x+a,y+h+b,z+c)]=14;for(let v=1;v<=h;v++)monde[ID(x,y+v,z)]=13;monde[ID(x,y,z)]=11}
  // Coffres posés au sol des grottes
  for(let i=0,p=0;i<9000&&p<14;i++){let x=3+Math.floor(al()*58),z=3+Math.floor(al()*58),y=3+Math.floor(al()*(SOL-12));if(!monde[ID(x,y,z)]&&!monde[ID(x,y+1,z)]&&plein(monde[ID(x,y-1,z)])){monde[ID(x,y,z)]=18;p++;i+=200}}
  // Clairière de départ
  for(let [x,z] of [[C0-5,C0-5],[C0+5,C0-5],[C0-5,C0+5],[C0+5,C0+5]]){let y=sol(x,z);monde[ID(x,y+1,z)]=13;monde[ID(x,y+2,z)]=13;monde[ID(x,y+3,z)]=24}
  let cles=Object.keys(d.blocs);retenus=cles.length;for(let k of cles)monde[+k]=d.blocs[k];d.edits={}
  for(let x=0;x<W;x++)for(let z=0;z<W;z++)sommet(x,z)
  eclairer(0,0,0,W-1,H-1,W-1);for(let m of mailles.values()){sc.remove(m);m.geometry.dispose()}mailles.clear();sales.clear();for(let a=0;a<W/16;a++)for(let c=0;c<W/16;c++)for(let b=0;b<Math.ceil(H/16);b++)sales.add(a+b*8+c*64)
 }
 function sommet(x,z){let y=H-1;while(y>0&&clair(monde[ID(x,y,z)])&&monde[ID(x,y,z)]!==14)y--;haut[x+z*W]=y}
 // Lumière du ciel et des torches, propagée de bloc en bloc
 const file=new Int32Array(W*W*H*2)
 function eclairer(x0,y0,z0,x1,y1,z1){
  x0=Math.max(0,x0);y0=Math.max(0,y0);z0=Math.max(0,z0);x1=Math.min(W-1,x1);y1=Math.min(H-1,y1);z1=Math.min(W-1,z1)
  for(let [l,quoi] of [[soleil,0],[feu,1]]){let q=0,t=0
   for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){let i=ID(x,y,z),b=monde[i],v=quoi?BLOCS[b]?.[3]||0:y>haut[x+z*W]?15:0;l[i]=v;if(v>1)file[t++]=i}
   let bord=(x,y,z)=>{if(!borne(x,y,z))return;let i=ID(x,y,z);if(l[i]>1)file[t++]=i}
   for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++){bord(x0-1,y,z);bord(x1+1,y,z)}for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){bord(x,y,z0-1);bord(x,y,z1+1)}for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){bord(x,y0-1,z);bord(x,y1+1,z)}
   while(q<t){let i=file[q++],v=l[i]-1,x=i%W,z=Math.floor(i/W)%W,y=Math.floor(i/(W*W));if(v<1)continue
    for(let k=0;k<6;k++){let a=x+(k===0)-(k===1),b=y+(k===2)-(k===3),c=z+(k===4)-(k===5);if(a<x0||a>x1||b<y0||b>y1||c<z0||c>z1)continue;let j=ID(a,b,c),m=monde[j],e=m===14?v-1:v;if(!clair(m)||l[j]>=e)continue;l[j]=e;if(t<file.length)file[t++]=j}}}
 }
 // --- Maillage par morceaux de 16 blocs
 const mailles=new Map(),sales=new Set(),DIRS=[[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]],OMBRE=[1,.52,.68,.68,.84,.84]
 const COINS=[[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],UVS=[[0,0],[1,0],[1,1],[0,1]]
 const lire=(x,y,z)=>borne(x,y,z)?monde[ID(x,y,z)]:y>=H?0:10
 function geometrie(ecrire){let P=[],U=[],K=[],I=[],n=0,quad=(c,u,l,lum,inv)=>{for(let k=0;k<4;k++){P.push(...c[k]);U.push(u[k][0],u[k][1],l);K.push(...lum[k])}inv?I.push(n+1,n+2,n+3,n+1,n+3,n):I.push(n,n+1,n+2,n,n+2,n+3);n+=4};ecrire(quad);if(!n)return null
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uvc',new T.Float32BufferAttribute(U,3));g.setAttribute('lum',new T.BufferAttribute(new Uint8Array(K),4,true));g.setIndex(I);g.computeBoundingSphere();return g}
 function boite(quad,x0,y0,z0,x1,y1,z1,b,lum,v0=0,v1=1){for(let f=0;f<6;f++){let c=COINS[f].map(([x,y,z])=>[x?x1:x0,y?y1:y0,z?z1:z0]),l=faces[b][f===0?0:f===1?1:2];quad(c,UVS.map(([u,v])=>[u,torche(b)&&f===0?.9+.1*v:v0+(v1-v0)*v]),l,[0,1,2,3].map(()=>[lum[0],lum[1],255,OMBRE[f]*255]))}}
 function mailler(cle){
  let a=(cle%8)*16,b=(Math.floor(cle/8)%8)*16,c=Math.floor(cle/64)*16,vieux=mailles.get(cle)
  let g=geometrie(quad=>{for(let y=b;y<Math.min(H,b+16);y++)for(let z=c;z<c+16;z++)for(let x=a;x<a+16;x++){let i=ID(x,y,z),m=monde[i];if(!m)continue
   if(torche(m)){let [dx,dz]=[[0,0],[.36,0],[-.36,0],[0,.36],[0,-.36]][m-19],e=dx||dz?.18:0;boite(quad,x+.43+dx,y+e,z+.43+dz,x+.57+dx,y+.62+e,z+.57+dz,m,[soleil[i]*17,255]);continue}
   for(let f=0;f<6;f++){let [dx,dy,dz]=DIRS[f],v=lire(x+dx,y+dy,z+dz);if(!clair(v)||v===m&&m===27)continue
    let co=COINS[f],lum=[],u=dx?1:0,w=dz?1:dy?0:dx?2:0,ax=dy?[1,0,0]:dx?[0,0,1]:[1,0,0],ay=dy?[0,0,1]:[0,1,0]
    for(let k=0;k<4;k++){let q=co[k],s=(ax[0]?q[0]:q[2])?1:-1,t=(ay[1]?q[1]:q[2])?1:-1,X=x+dx,Y=y+dy,Z=z+dz,A=[X+ax[0]*s,Y,Z+ax[2]*s],B=[X,Y+ay[1]*t,Z+ay[2]*t],D=[A[0],B[1],ay[2]?B[2]:A[2]],oa=!clair(lire(...A)),ob=!clair(lire(...B)),od=!clair(lire(...D)),ao=oa&&ob?0:3-oa-ob-od,so=0,fe=0,nb=0
     for(let [e,bouche] of [[[X,Y,Z],0],[A,oa],[B,ob],[D,od||oa&&ob]])if(!bouche&&borne(...e)){let j=ID(...e);so+=soleil[j];fe+=feu[j];nb++}else if(!bouche&&e[1]>=H){so+=15;nb++}
     nb=Math.max(1,nb);lum.push([so/nb*17,Math.max(fe/nb,BLOCS[m][3]*.6)*17,[118,168,214,255][ao],OMBRE[f]*255])}
    quad(co.map(([p,q,r])=>[x+p,y+q,z+r]),UVS,faces[m][f===0?0:f===1?1:2],lum,lum[0][2]+lum[2][2]<lum[1][2]+lum[3][2])}}})
  if(vieux){vieux.geometry.dispose();if(!g){sc.remove(vieux);mailles.delete(cle);return}vieux.geometry=g;return}
  if(g){let m=new T.Mesh(g,mBloc);m.frustumCulled=true;sc.add(m);mailles.set(cle,m)}
 }
 function salir(x0,y0,z0,x1,y1,z1){for(let a=Math.max(0,x0>>4);a<=Math.min(3,x1>>4);a++)for(let c=Math.max(0,z0>>4);c<=Math.min(3,z1>>4);c++)for(let b=Math.max(0,y0>>4);b<=Math.min(Math.ceil(H/16)-1,y1>>4);b++)sales.add(a+b*8+c*64)}
 let retenus=0;function retenir(i,b){let o=etat().blocs;if(!(i in o)){if(retenus>=20000){if(retenus++===20000)annonce('Ce chantier est plein : change de chantier à l’atelier pour garder tes prochains blocs.',7);return}retenus++}o[i]=b}
 function change(x,y,z,b,garder=true){let i=ID(x,y,z);monde[i]=b;if(garder)retenir(i,b);let h=haut[x+z*W];sommet(x,z);let bas=Math.min(y,h,haut[x+z*W]);eclairer(x-15,bas-15,z-15,x+15,Math.max(y,h)+15,z+15);salir(x-8,bas-8,z-8,x+8,y+8,z+8);for(let k of [ [x,y,z],[x+1,y,z],[x-1,y,z],[x,y+1,z],[x,y-1,z],[x,y,z+1],[x,y,z-1]])if(borne(...k)){let c=(k[0]>>4)+(k[1]>>4)*8+(k[2]>>4)*64;mailler(c);sales.delete(c)}}
 // --- Ciel
 const nuages=new T.Group();sc.add(nuages);{let m=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.82,fog:false}),s=5,al=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<16;k++){let g=new T.Group();for(let e=0;e<4;e++){let b=new T.Mesh(box,m);b.scale.set(7+al()*9,1.6,5+al()*7);b.position.set(al()*9,0,al()*7);g.add(b)}g.position.set(al()*190-60,74+al()*5,al()*190-60);nuages.add(g)}}
 const astre=new T.Mesh(new T.PlaneGeometry(13,13),new T.MeshBasicMaterial({color:'#fff3b0',fog:false}));astre.position.set(80,86,-34);astre.lookAt(32,40,32);sc.add(astre)
 // --- Viseur, fissures, éclats, objets, lucioles
 const cadre=new T.LineSegments(new T.EdgesGeometry(box),new T.LineBasicMaterial({color:'#14101c',transparent:true,opacity:.65}));cadre.scale.setScalar(1.004);sc.add(cadre)
 const fissures=Array.from({length:8},(_,n)=>{let c=document.createElement('canvas');c.width=c.height=32;let x=c.getContext('2d'),s=77,al=()=>(s=s*16807%2147483647)/2147483647;for(let k=0;k<7;k++){let u=16,v=16,a=k*.9+al();for(let e=0;e<(n+1)*2.6;e++){a+=(al()-.5)*1.1;u+=Math.cos(a)*1.5;v+=Math.sin(a)*1.5;x.fillStyle='#120c18dd';x.fillRect(Math.floor(u),Math.floor(v),n>4?2:1,1);x.fillStyle='#ffffff3a';x.fillRect(Math.floor(u),Math.floor(v)+1,1,1)}}let t=new T.CanvasTexture(c);t.magFilter=T.NearestFilter;return t})
 const mFissure=new T.MeshBasicMaterial({map:fissures[0],transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:false}),fissure=new T.Mesh(box,mFissure);fissure.scale.setScalar(1.006);sc.add(fissure);fissure.visible=false
 const cubes=new Map(),cube=b=>{if(!cubes.has(b))cubes.set(b,geometrie(q=>torche(b)?boite(q,-.09,-.4,-.09,.09,.4,.09,b,[255,255]):boite(q,-.5,-.5,-.5,.5,.5,.5,b,[255,255])));return cubes.get(b)}
 const eclats=Array.from({length:70},()=>{let m=new T.Mesh(cube(1),mObjet);m.visible=false;sc.add(m);m.userData={v:new T.Vector3(),t:0};return m});let suivant=0
 function eclater(b,x,y,z,n,f=1,nor){for(let k=0;k<n;k++){let m=eclats[suivant++%eclats.length];m.geometry=cube(b);m.visible=true;m.scale.setScalar(.05+Math.random()*.07);if(nor)m.position.set(x+nor.x*.03+(Math.random()-.5)*.35*(nor.x?0:1),y+nor.y*.03+(Math.random()-.5)*.35*(nor.y?0:1),z+nor.z*.03+(Math.random()-.5)*.35*(nor.z?0:1));else m.position.set(x+Math.random()-.5,y+Math.random()-.5,z+Math.random()-.5);m.userData.v.set((Math.random()-.5)*3*f,1.2+Math.random()*2.6*f,(Math.random()-.5)*3*f);if(nor)m.userData.v.addScaledVector(nor,1.4);m.userData.t=.45+Math.random()*.4}}
 const chutes=[];function lacher(b,x,y,z){let m=new T.Mesh(cube(b),mObjet);m.scale.setScalar(.24);m.position.set(x,y,z);sc.add(m);chutes.push({m,b,v:new T.Vector3((Math.random()-.5)*2,2.6,(Math.random()-.5)*2),t:0})}
 const rond=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.25,'#aaa');q.addColorStop(.6,'#222');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
 const halos=Array.from({length:26},()=>{let s=new T.Sprite(new T.SpriteMaterial({map:rond,color:'#ffa844',transparent:true,opacity:.5,depthWrite:false,blending:T.AdditiveBlending,fog:false}));s.visible=false;sc.add(s);return s});let listeHalos=[],majHalos=0
 const luc=(()=>{let n=54,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));let p=new T.Points(g,new T.PointsMaterial({map:rond,color:'#d9ff7a',size:.1,transparent:true,opacity:.9,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.frustumCulled=false;p.userData.l=Array.from({length:n},()=>({x:0,y:-99,z:0,p:Math.random()*9}));sc.add(p);return p})()
 // --- La main : pioche en pixels extrudés
 const mains=new T.Scene(),focale=new T.PerspectiveCamera(58,1,.03,6),lueurM=new T.HemisphereLight('#fff6e6','#b58a70',2.2),soleilM=new T.DirectionalLight('#fff0d0',1.6);soleilM.position.set(-1,2,2);mains.add(lueurM,soleilM)
 const prise=new T.Group(),porte=new T.Group();mains.add(prise);prise.add(porte)
 const metaux=[['#aeb6c4','#7f8899','#565d6c'],['#f2fbfc','#b9d0d6','#7d979f'],['#fff0a0','#ffc933','#c58a14'],['#c9fff0','#43e6b8','#159277']]
 function pioche(n){let px=[],pose=(x,y,c)=>px.push([x,y,c]);for(let k=0;k<12;k++){pose(k+1,k+1,k%3?'#a56b3b':'#8a5630');pose(k+2,k+1,'#6d4123')}
  for(let a=-8;a<=98;a+=2.2)for(let r=10.4;r<=12.6;r+=.8){let t=a*Math.PI/180,x=Math.round(2.4+r*Math.cos(t)),y=Math.round(2.4+r*Math.sin(t)),fin=a<8||a>82;if(fin&&r>11.4)continue;if(!px.some(p=>p[0]===x&&p[1]===y&&p[3]))px.push([x,y,metaux[n][r>12?0:r>11.1?1:2],1])}
  pose(10,10,'#e2a93b');pose(11,10,'#b87e1f');pose(10,11,'#ffd36b');pose(11,11,'#e2a93b')
  let g=new Map();for(let [x,y,c] of px)g.set(x+','+y,c);let P=[],N=[],K=[],I=[],m=0,col=new T.Color(),u=1/16;for(let [k,c] of g){let [x,y]=k.split(',').map(Number);col.set(c);for(let f=0;f<6;f++){let [dx,dy,dz]=DIRS[f];if(!dz&&g.has((x+dx)+','+(y+dy)))continue;for(let [a,b,e] of COINS[f]){P.push((x+a-8)*u,(y+b-8)*u,(e-.5)*u*1.5);N.push(dx,dy,dz);K.push(col.r,col.g,col.b)}I.push(m,m+1,m+2,m,m+2,m+3);m+=4}}
  let q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('normal',new T.Float32BufferAttribute(N,3));q.setAttribute('color',new T.Float32BufferAttribute(K,3));q.setIndex(I);return new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:n?.45:.8,metalness:n?.25:0}))}
 // Le bras du héros, aux proportions de person() (monde.js) : moufle, poignet crème, manche bombée. La manche part de la main
 // et file toujours vers l'épaule, derrière la caméra : son bout n'entre jamais dans l'image.
 const bras=new T.Group(),EPAULE=new T.Vector3(.72,-.74,.12),PAUME=new T.Vector3(.02,-.03,.03);mains.add(bras)
 const [peauM,poignetM,mancheM]=['#ffca99','#fff3d6','#24977e'].map(color=>{let m=new T.MeshStandardMaterial({color,roughness:.92});m.defines.LISSE110='';return m})
 {let boule=new T.SphereGeometry(.5,28,20),o=(g,m,z,w,h,d)=>{let a=new T.Mesh(g,m);a.position.z=z;a.scale.set(w,h,d);bras.add(a)}
  let tour=l=>new T.LatheGeometry(l.map(([r,y])=>new T.Vector2(r,y)),36).rotateX(Math.PI/2)
  o(boule,peauM,0,.22,.22,.25);o(tour([[.09,-.032],[.112,-.028],[.121,-.014],[.121,.014],[.112,.028],[.09,.032]]),poignetM,.098,1,1,1)
  o(tour([[.09,.1],[.112,.122],[.127,.155],[.135,.2],[.138,.26],[.138,.34],[.142,.6],[.15,1.6]]),mancheM,0,1,1,1)}
 // La couleur de la peau, des gants et de la manche suit la garde-robe.
 function habiller(){let [c,,q]=garde99.allure();peauM.color.set(q.gants||q.peau);mancheM.color.set(q.manches||c)}
 let tenu=null,rangTenu='';const outils=[]
 function empoigner(){let d=etat(),s=barre[choix],cle=s.b?'b'+s.b:'p'+d.tier;if(cle===rangTenu)return;rangTenu=cle;if(tenu)porte.remove(tenu);if(s.b){tenu=new T.Mesh(cube(s.b),mObjet);tenu.scale.setScalar(torche(s.b)?.44:.25);tenu.rotation.set(.15,.72,0);tenu.position.set(.01,.2,-.05)}else{tenu=outils[d.tier]??=pioche(d.tier);tenu.scale.setScalar(.58);tenu.rotation.set(-.12,2.02,.2);tenu.position.set(-.05,.25,-.12)}porte.add(tenu)}
 // --- Sons
 let souffleB=null;function choc(genre,force=1){let sortie=sons99.sortie();if(!sortie)return;let c=audioCtx;if(!souffleB){souffleB=c.createBuffer(1,c.sampleRate*.4,c.sampleRate);let d=souffleB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  let [f,q,l,v]={pierre:[1500,1.1,.085,.55],minerai:[2100,1.6,.1,.5],terre:[520,.8,.11,.8],bois:[820,2.4,.09,.75],feuille:[3400,.7,.1,.3],verre:[4200,3,.16,.4],boum:[170,.6,.4,2.6]}[genre]||[900,1,.1,.5];let t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=souffleB;s.playbackRate.value=.85+Math.random()*.3;b.type='bandpass';b.frequency.value=f*(.9+Math.random()*.2);b.Q.value=q;g.gain.setValueAtTime(v*force*.32,t);g.gain.exponentialRampToValueAtTime(.0001,t+l);s.connect(b);b.connect(g);g.connect(sortie);s.start(t);s.stop(t+l+.02)}
 // --- Interface
 const p=document.createElement('div');p.id='mine110';p.hidden=true;document.body.append(p)
 const icone=b=>{let k='ic'+b;if(cubes.has(k))return cubes.get(k);let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d');x.imageSmoothingEnabled=false
  if(torche(b)){x.drawImage(toiles.torche,0,0,32,32,27,10,11,44)}else{let f=faces[b],face=(t,a,b2,c2,d,e,g,o)=>{x.save();x.setTransform(a,b2,c2,d,e,g);if(b===27){x.fillStyle='#bfeaf2aa';x.fillRect(0,0,32,32)}x.drawImage(toiles[COUCHES[t]],0,0);x.fillStyle='rgba(20,10,30,'+o+')';if(b!==14&&b!==27)x.fillRect(0,0,32,32);x.restore()},s=26/32;face(f[0],s,s/2,-s,s/2,32,5,0);face(f[2],s,s/2,0,.92*s,6,18,.2);face(f[2],s,-s/2,0,.92*s,32,31,.42)}
  let u=c.toDataURL();cubes.set(k,u);return u}
 const iconePioche=n=>{let k='pi'+n;if(cubes.has(k))return cubes.get(k);let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d'),m=pioche(n),g=m.geometry,P=g.attributes.position,N=g.attributes.normal,K=g.attributes.color;for(let i=0;i<P.count;i+=4)if(N.getZ(i)>.5){x.fillStyle='#'+new T.Color(K.getX(i),K.getY(i),K.getZ(i)).getHexString();x.fillRect(Math.round((P.getX(i)+.5)*64),Math.round(64-(P.getY(i)+.5)*64)-4,4,4)}let u=c.toDataURL();cubes.set(k,u);return u}
 const barre=[{},{b:19},{b:1},{b:2},{b:11},{b:13},{b:15},{b:24},{b:25}];let choix=0
 const nombre=b=>{let d=etat();return b<=9?d.stock[b-1]||0:d.sac[torche(b)?19:b]||0},ajoute=(b,n=1)=>{let d=etat();if(torche(b))b=19;if(b<=9)d.stock[b-1]=(d.stock[b-1]||0)+n;else d.sac[b]=(d.sac[b]||0)+n}
 const buts=[['Extrais 12 blocs avec ta pioche','blocs',12,30],['Pose 4 torches pour y voir clair','torches',4,30],['Trouve 6 cuivres','b4',6,50],['Fabrique des planches à l’atelier','planches',4,40],['Descends à 12 mètres','prof',12,60],['Forge la pioche de fer','tier',1,80],['Ouvre un coffre dans une grotte','coffres',1,80],['Récolte 8 ors','b6',8,120],['Descends à 26 mètres','prof',26,150],['Trouve 3 étoiles bleues','b9',3,300]]
 const avance=()=>{let d=etat(),q=buts[d.but];return q?[q,q[1]==='prof'?d.depth:q[1]==='tier'?d.tier:d.compte[q[1]]||0]:null},compter=(k,n=1)=>{let d=etat();d.compte[k]=(d.compte[k]||0)+n;verifier();conter(k,n)},conter=(k,n)=>{let t=typeof livre2==='undefined'?'':livre2.mine(k,n);if(t)annonce(t,4)}
 function verifier(){let a=avance();if(a&&a[1]>=a[0][2]){let d=etat();d.but++;S.money+=a[0][3];sons99.air('trouve');annonce('Objectif réussi ! +'+a[0][3]+' pièces',3.4);let b=buts[d.but];if(b&&!['prof','tier'].includes(b[1]))d.compte[b[1]]=0;save();hud(true)}}
 let texte='',finTexte=0,cleHud='';function annonce(t,s=2.2){let n=p.querySelector('.note110');if(n){n.textContent=t;n.hidden=false;n.style.animation='none';void n.offsetWidth;n.style.animation=''}finTexte=s}
 function hud(tout=false){let d=etat(),prof=Math.max(0,SOL-Math.round(pieds.y)),k=[prof,d.tier,choix,d.but,JSON.stringify(d.compte),...barre.map(s=>s.b?nombre(s.b):0),...d.stock].join();if(!tout&&k===cleHud)return;cleHud=k;if(prof>d.depth){d.depth=prof;verifier()}conter('prof',prof)
  p.querySelector('.prof110').innerHTML='<b>'+prof+' m</b><small>Record '+d.depth+' m</small>';let a=avance();p.querySelector('.but110').innerHTML=a?'<small>OBJECTIF '+(d.but+1)+' / '+buts.length+'</small><b>'+a[0][0]+'</b><i><u style="width:'+Math.min(100,a[1]/a[0][2]*100)+'%"></u></i><em>'+Math.min(a[1],a[0][2])+' / '+a[0][2]+' · '+a[0][3]+' pièces</em>':'<small>OBJECTIFS</small><b>Tous réussis, bravo !</b>'
  p.querySelector('.barre110').innerHTML=barre.map((s,i)=>'<button type="button" data-c="'+i+'" class="'+(i===choix?'ici110':'')+(s.b&&!nombre(s.b)?' vide110':'')+'"><kbd>'+(i+1)+'</kbd><img alt="" src="'+(s.b?icone(s.b):iconePioche(d.tier))+'">'+(s.b?'<b>'+nombre(s.b)+'</b>':'')+'</button>').join('')
  p.querySelector('.tresor110').innerHTML=[4,5,6,7,8,9].filter(b=>nombre(b)).map(b=>'<span><img alt="" src="'+icone(b)+'">'+nombre(b)+'</span>').join('');empoigner()}
 // --- Atelier
 const recettes=[[15,4,{13:1},'planches'],[19,3,{13:1}],[26,4,{2:4}],[27,2,{16:2}],[24,1,{5:2,19:1}],[25,2,{4:3,16:2}]],prix={4:2,5:4,6:11,7:22,8:41,9:90},forge=[[4,4],[5,6],[6,4]];let onglet=0,atelierOuvert=false
 function atelier(){
  atelierOuvert=true;liberer();let d=etat(),a=p.querySelector('.atelier110');a.hidden=false;let mise=(b,n)=>'<span class="'+(nombre(b)<n?'non110':'')+'"><img alt="" src="'+icone(b)+'">'+n+'</span>',h=''
  if(onglet===0)h='<div class="grille110">'+recettes.map(([b,n,q],i)=>{let ok=Object.entries(q).every(([k,v])=>nombre(+k)>=v);return '<article><img alt="" src="'+icone(b)+'"><div><b>'+BLOCS[b][0]+' × '+n+'</b><small>Tu en as '+nombre(b)+'</small><p>'+Object.entries(q).map(([k,v])=>mise(+k,v)).join('')+'</p></div><button data-a="f'+i+'" '+(ok?'':'disabled')+'>Fabriquer</button></article>'}).join('')+'</div>'
  if(onglet===1)h='<div class="grille110">'+Object.entries(prix).map(([b,v])=>'<article><img alt="" src="'+icone(+b)+'"><div><b>'+BLOCS[b][0]+'</b><small>'+v+' pièces l’unité · tu en as '+nombre(+b)+'</small></div><button data-a="v'+b+'" '+(nombre(+b)?'':'disabled')+'>Vendre 1</button><button data-a="t'+b+'" '+(nombre(+b)>1?'':'disabled')+'>Tout</button></article>').join('')+'</div>'
  if(onglet===2){let q=forge[d.tier];h='<div class="forge110"><img alt="" src="'+iconePioche(d.tier)+'"><div><small>TA PIOCHE</small><b>'+['Pioche de pierre','Pioche de fer','Pioche dorée','Pioche de jade'][d.tier]+'</b><p>Vitesse '+'★'.repeat(d.tier+1)+'☆'.repeat(3-d.tier)+'</p></div>'+(q?'<span>→</span><img alt="" src="'+iconePioche(d.tier+1)+'"><div><small>AMÉLIORATION</small><b>'+['Pioche de fer','Pioche dorée','Pioche de jade'][d.tier]+'</b><p>'+mise(q[0],q[1])+'</p><button data-a="p" '+(nombre(q[0])>=q[1]?'':'disabled')+'>Forger</button></div>':'<div><b>La meilleure pioche de la vallée !</b></div>')+'</div>'}
  if(onglet===3)h='<div class="chantier110"><p>'+(d.compte.total||d.hits||0)+' blocs extraits · record '+d.depth+' m</p><p>Un nouveau chantier crée un autre terrain, avec de nouvelles grottes et de nouveaux coffres. Tu gardes tes ressources, ta pioche et tes objectifs, mais tes constructions disparaissent.</p><button data-a="'+(onglet3?'neuf':'demande')+'">'+(onglet3?'Oui, changer de chantier':'Changer de chantier')+'</button></div>'
  a.innerHTML='<header><div><small>CARRIÈRE DES LUCIOLES</small><h2>Atelier du carrier</h2></div><strong>'+S.money+' pièces</strong><button data-a="x" aria-label="Fermer">×</button></header><nav>'+['Fabriquer','Vendre','Pioche','Chantier'].map((n,i)=>'<button data-a="o'+i+'" class="'+(i===onglet?'ici110':'')+'">'+n+'</button>').join('')+'</nav>'+h
 }
 let onglet3=false
 function agir(k){let d=etat()
  if(k==='x'){p.querySelector('.atelier110').hidden=true;atelierOuvert=false;onglet3=false;hud(true);capturer();return}
  if(k==='sortir')return fermer();if(k==='surface'){naissance();annonce('Retour à la clairière');capturer();return}if(k==='atelier')return atelier()
  if(k==='demande'){onglet3=true;return atelier()}if(k==='neuf'){onglet3=false;d.seed=Math.floor(dice()*999999);d.blocs={};naitre();naissance();save();agir('x');annonce('Nouveau chantier !');return}
  if(k[0]==='o'){onglet=+k[1];return atelier()}
  if(k[0]==='f'){let [b,n,q,c]=recettes[+k[1]];if(!Object.entries(q).every(([e,v])=>nombre(+e)>=v))return;for(let [e,v] of Object.entries(q))ajoute(+e,-v);ajoute(b,n);if(c)compter(c,n);note(660,.09,.05);setTimeout(()=>note(990,.12,.05),70)}
  if(k[0]==='v'||k[0]==='t'){let b=+k.slice(1),n=k[0]==='t'?nombre(b):Math.min(1,nombre(b));if(!n)return;ajoute(b,-n);S.money+=n*prix[b]}
  if(k==='p'){let q=forge[d.tier];if(!q||nombre(q[0])<q[1])return;ajoute(q[0],-q[1]);d.tier++;sons99.air('trouve');verifier()}
  save();atelier();hud(true)}
 // --- Joueur
 const pieds=new T.Vector3(),vit=new T.Vector3(),cle={};let yaw=0,pitch=0,auSol=false,balance=0,pasFait=0,choc0=0,coup=1,mine=false,visee=null,progres=0,rythme=0,equipe=0,secousse=0,poseT=0,luxS=1,luxF=0,tireur=0,visible=false,meche=[]
 function naissance(){let y=SOL+3;while(y>2&&!plein(lire(C0,y-1,C0)))y--;while(y<H-3&&(plein(lire(C0,y,C0))||plein(lire(C0,y+1,C0))))y++;pieds.set(C0+.5,y,C0+.5);vit.set(0,0,0);yaw=0;pitch=-.08;for(let k in cle)cle[k]=false;mine=false}
 const heurte=(x,y,z)=>{for(let a=Math.floor(x-.28);a<=Math.floor(x+.28);a++)for(let c=Math.floor(z-.28);c<=Math.floor(z+.28);c++)for(let b=Math.floor(y);b<=Math.floor(y+1.74);b++)if(plein(lire(a,b,c)))return true;return x<1.3||z<1.3||x>W-1.3||z>W-1.3}
 function marcher(dt){
  yaw+=((cle.arrowleft?1:0)-(cle.arrowright?1:0))*dt*2;pitch=clamp(pitch+((cle.arrowup?1:0)-(cle.arrowdown?1:0))*dt*1.6,-1.55,1.55)
  let f=(cle.z||cle.w?1:0)-(cle.s?1:0),s=(cle.d?1:0)-(cle.q||cle.a?1:0),n=Math.hypot(f,s)||1,cours=cle.shift&&f>0,v=cours?6.1:4.3,bx=(s*Math.cos(yaw)-f*Math.sin(yaw))/n*v,bz=(-s*Math.sin(yaw)-f*Math.cos(yaw))/n*v;if(!f&&!s)bx=bz=0
  let k=1-Math.exp(-dt*(auSol?13:4.5));vit.x+=(bx-vit.x)*k;vit.z+=(bz-vit.z)*k;if(cle[' ']&&auSol){vit.y=8.3;auSol=false}vit.y=Math.max(-30,vit.y-25*dt)
  let m=vit.y,pas=Math.ceil(Math.max(Math.abs(vit.x),Math.abs(vit.y),Math.abs(vit.z))*dt/.2)||1,q=dt/pas;auSol=false
  for(let i=0;i<pas;i++){if(!heurte(pieds.x+vit.x*q,pieds.y,pieds.z))pieds.x+=vit.x*q;else vit.x=0;if(!heurte(pieds.x,pieds.y,pieds.z+vit.z*q))pieds.z+=vit.z*q;else vit.z=0
   if(!heurte(pieds.x,pieds.y+vit.y*q,pieds.z))pieds.y+=vit.y*q;else{if(vit.y<0){pieds.y=Math.floor(pieds.y+vit.y*q)+1;auSol=true;if(heurte(pieds.x,pieds.y,pieds.z))pieds.y=Math.ceil(pieds.y);if(m<-7){secousse=Math.min(.3,-m*.016);let b=lire(Math.floor(pieds.x),Math.floor(pieds.y)-1,Math.floor(pieds.z));choc(BLOCS[b]?.[4]||'terre',1);if(plein(b))eclater(b,pieds.x,pieds.y+.1,pieds.z,8,.8)}}vit.y=0}}
  if(pieds.y<-6)naissance()
  let u=Math.hypot(vit.x,vit.z);if(auSol&&u>.6){balance+=u*dt*1.75;pasFait+=u*dt;if(pasFait>1.9){pasFait=0;let b=lire(Math.floor(pieds.x),Math.floor(pieds.y)-1,Math.floor(pieds.z));choc(BLOCS[b]?.[4]||'terre',.36)}}
  eye.fov+=((cours&&u>4.6?80:72)-eye.fov)*(1-Math.exp(-dt*7))
 }
 const VISE=new T.Vector3();function viser(){
  eye.getWorldDirection(VISE);let o=eye.position,x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),d=VISE,sx=Math.sign(d.x)||1,sy=Math.sign(d.y)||1,sz=Math.sign(d.z)||1,tx=((sx>0?x+1:x)-o.x)/(d.x||1e-9),ty=((sy>0?y+1:y)-o.y)/(d.y||1e-9),tz=((sz>0?z+1:z)-o.z)/(d.z||1e-9),dx=Math.abs(1/(d.x||1e-9)),dy=Math.abs(1/(d.y||1e-9)),dz=Math.abs(1/(d.z||1e-9)),t=0,n=new T.Vector3()
  for(let i=0;i<24;i++){let b=lire(x,y,z);if(b&&borne(x,y,z)&&i){return {x,y,z,b,n,t,p:o.clone().addScaledVector(d,t)}}if(tx<ty&&tx<tz){t=tx;tx+=dx;x+=sx;n.set(-sx,0,0)}else if(ty<tz){t=ty;ty+=dy;y+=sy;n.set(0,-sy,0)}else{t=tz;tz+=dz;z+=sz;n.set(0,0,-sz)}if(t>5.2)return null}return null}
 function casser(h){let d=etat(),{x,y,z,b}=h;if(b===18)return coffre(h);change(x,y,z,0);let g=b===12?11:b;if(b===14){if(Math.random()<.09)lacher(13,x+.5,y+.5,z+.5)}else if(b!==27)lacher(torche(b)?19:g,x+.5,y+.5,z+.5);eclater(b,x+.5,y+.5,z+.5,16);choc(BLOCS[b][4],1.5);if(b>=4&&b<=9){note(760+b*60,.2,.03,1300+b*60)}
  // Une torche tombe si son support disparaît.
  for(let [a,c,e] of DIRS){let i=lire(x+a,y+c,z+e);if(torche(i)){let [u,w]=[[0,0],[1,0],[-1,0],[0,1],[0,-1]][i-19],q=i===19?c===1:a===-u&&e===-w;if(q){change(x+a,y+c,z+e,0);lacher(19,x+a+.5,y+c+.5,z+e+.5)}}}
  d.hits++;d.compte.total=(d.compte.total||d.hits);d.compte.total++;atelier60.xp(2,2);compter('blocs');save()}
 function coffre(h){let {x,y,z}=h,d=etat(),l=[];change(x,y,z,0);let n=25+Math.floor(Math.random()*50);S.money+=n;l.push(n+' pièces');if(Math.random()<.6){S.bag.Cristal=(S.bag.Cristal||0)+2;l.push('2 cristaux')}else{S.bag.Cocon=(S.bag.Cocon||0)+2;l.push('2 cocons')}ajoute(19,4);l.push('4 torches');eclater(6,x+.5,y+.6,z+.5,26,1.3);choc('bois',1.5);sons99.air('trouve');annonce('Coffre ouvert : '+l.join(', '),4);compter('coffres');save();hud(true)}
 function poser(){let h=visee;if(!h||poseT>0)return;if(h.b===18)return coffre(h);let s=barre[choix];if(!s.b)return annonce('Choisis un bloc avec 2 à 9 ou la molette',1.6);if(!nombre(s.b))return annonce('Plus de '+BLOCS[s.b][0].toLowerCase()+' · fabrique ou creuse',1.8)
  let x=h.x+h.n.x,y=h.y+h.n.y,z=h.z+h.n.z,b=s.b;if(torche(h.b)){x=h.x;y=h.y;z=h.z;return}if(!borne(x,y,z)||x<1||z<1||x>W-2||z>W-2||y>H-3||plein(lire(x,y,z)))return
  if(b===19){if(h.n.y<0)return annonce('Pose la torche au sol ou contre un mur',1.6);if(h.n.x||h.n.z)b=h.n.x<0?20:h.n.x>0?21:h.n.z<0?22:23}
  let u=monde[ID(x,y,z)];monde[ID(x,y,z)]=b;if(plein(b)&&heurte(pieds.x,pieds.y,pieds.z)){monde[ID(x,y,z)]=u;return}
  change(x,y,z,b);ajoute(b,-1);choc(BLOCS[b][4],1.1);coup=0;poseT=.2;majHalos=0;if(torche(b))compter('torches');if(b===25){meche.push({x,y,z,t:2});note(520,.5,.03,1200)}save();hud()}
 function exploser({x,y,z}){choc('boum',1.4);note(74,.6,.13,28);secousse=.55;let vus=0;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){let X=x+a,Y=y+b,Z=z+c,q=Math.hypot(a,b,c);if(q>2.9+Math.random()*.4||!borne(X,Y,Z))continue;let m=lire(X,Y,Z);if(!m||m===10||m===18)continue;if(m===25&&q>.1){let e=meche.find(v=>v.x===X&&v.y===Y&&v.z===Z);if(e)e.t=Math.min(e.t,.18);else meche.push({x:X,y:Y,z:Z,t:.18});continue}let i=ID(X,Y,Z);monde[i]=0;retenir(i,0);if(m!==25){vus++;if(Math.random()<.8&&m!==14)ajoute(m===12?11:m)}if(Math.random()<.4)eclater(m,X+.5,Y+.5,Z+.5,2,2.2)}
  for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++)if(borne(x+a,y,z+c))sommet(x+a,z+c);eclairer(x-18,y-18,z-18,x+18,H-1,z+18);salir(x-11,y-11,z-11,x+11,y+11,z+11);for(let k of [...sales].slice(0,8)){mailler(k);sales.delete(k)}let d=Math.hypot(pieds.x-x,pieds.y-y,pieds.z-z);if(d<6)vit.set((pieds.x-x)/d*7,6,(pieds.z-z)/d*7);if(vus)compter('blocs',vus);let e=etat();e.hits+=vus;save();hud(true);majHalos=0}
 // --- Image
 function rendre(dt){
  let m=S.clock%1440/60,nuit=clamp(Math.max(6.6-m,m-18)/1.6,0,1);uni.temps.value=tick;let ex=Math.floor(eye.position.x),ey=Math.floor(eye.position.y),ez=Math.floor(eye.position.z),i=borne(ex,ey,ez)?ID(ex,ey,ez):-1,s=i<0?1:soleil[i]/15,f=i<0?0:feu[i]/15,q=1-Math.exp(-dt*4);luxS+=(s-luxS)*q;luxF+=(f-luxF)*q
  let jour=uni.jour.value.set('#fff6e4').lerp(new T.Color('#4c5f9e').multiplyScalar(.55),nuit);if(S.sky===2)jour.multiplyScalar(.72);let ciel=new T.Color(S.sky===2?'#9fb4bf':'#a6def5').lerp(new T.Color('#1a2348'),nuit);sc.background=ciel.clone().multiplyScalar(.04+.96*clamp(luxS*1.6,0,1));uni.ciel.value.copy(ciel).multiplyScalar(Math.pow(clamp(luxS*1.25,0,1),2)).add(new T.Color('#08070d'));uni.brume.value=.012+.024*(1-clamp(luxS*1.6,0,1))
  mObjet.uniforms.force.value.set(Math.max(.12,luxS),Math.max(.16,luxF),1,1);let lm=Math.max(.2,Math.pow(luxS,1.6)*(1-.72*nuit),luxF*.95);lueurM.intensity=2.1*lm+.12;soleilM.intensity=1.5*lm;lueurM.color.set('#fff6e6').lerp(new T.Color('#ffb870'),clamp(luxF-luxS,0,1));astre.visible=nuages.visible=luxS>.05;astre.material.color.set(nuit>.5?'#dfe8ff':'#fff3b0');nuages.position.x=(tick*.55)%60-30
  let n=0;if((majHalos-=dt)<0){majHalos=.5;listeHalos=[];for(let y=Math.max(0,ey-9);y<Math.min(H,ey+10);y++)for(let z=Math.max(0,ez-15);z<Math.min(W,ez+16);z++)for(let x=Math.max(0,ex-15);x<Math.min(W,ex+16);x++){let b=monde[ID(x,y,z)];if(torche(b)||b===24||b===9){let [a,c]=torche(b)?[[0,0],[.36,0],[-.36,0],[0,.36],[0,-.36]][b-19]:[0,0];listeHalos.push([x+.5+a,y+(torche(b)?.66+(a||c?.18:0):.5),z+.5+c,b])}}listeHalos.sort((a,b)=>dist(a[0],a[2],ex,ez)-dist(b[0],b[2],ex,ez))}
  halos.forEach((o,k)=>{let v=listeHalos[k];o.visible=!!v;if(!v)return;o.position.set(v[0],v[1],v[2]);let t=v[3]===24?2.5:v[3]===9?1.4:1.25;o.scale.setScalar(t*(1+.09*Math.sin(tick*11+k*2.3)));o.material.color.set(v[3]===9?'#3fb4ff':'#ffa23c');o.material.opacity=v[3]===9?.22:.5})
  let a=luc.geometry.attributes.position,l=luc.userData.l;l.forEach((e,k)=>{if(dist(e.x,e.z,eye.position.x,eye.position.z)>13||Math.abs(e.y-eye.position.y)>8){for(let t=0;t<4;t++){let x=eye.position.x+Math.random()*24-12,y=eye.position.y+Math.random()*10-5,z=eye.position.z+Math.random()*24-12,j=borne(Math.floor(x),Math.floor(y),Math.floor(z))?ID(Math.floor(x),Math.floor(y),Math.floor(z)):-1;if(j>=0&&!monde[j]&&(soleil[j]<9||nuit>.5)){e.x=x;e.y=y;e.z=z;break}else{e.y=-99}}}a.setXYZ(k,e.x+.5*Math.sin(tick*.7+e.p*3),e.y+.35*Math.sin(tick*.9+e.p),e.z+.5*Math.cos(tick*.6+e.p*2))});a.needsUpdate=true;luc.material.opacity=.55+.4*Math.sin(tick*2.1)
  eye.aspect=focale.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();focale.updateProjectionMatrix();lumiere110.rendre(R,sc,eye,{nuit:0,pluie:0});if(portails130.tenue)return;let au=R.autoClear;R.autoClear=false;R.clearDepth();R.render(mains,focale);R.autoClear=au
 }
 function frame(dt){
  if(!visible)return false
  if(sales.size){let c=[...sales].sort((a,b)=>{let d=k=>Math.hypot((k%8)*16+8-pieds.x,(Math.floor(k/8)%8)*16+8-pieds.y,Math.floor(k/64)*16+8-pieds.z);return d(a)-d(b)}).slice(0,3);for(let k of c){mailler(k);sales.delete(k)}}
  if(!atelierOuvert){
   marcher(Math.min(dt,.05));let u=Math.hypot(vit.x,vit.z),b=auSol?Math.min(1,u/4.3):0;secousse=Math.max(0,secousse-dt*1.5)
   eye.position.set(pieds.x+Math.cos(yaw)*Math.sin(balance)*.035*b,pieds.y+1.58+Math.abs(Math.cos(balance))*.055*b-secousse*.22*Math.abs(Math.sin(secousse*24)),pieds.z-Math.sin(yaw)*Math.sin(balance)*.035*b);eye.rotation.set(pitch+secousse*.05*Math.sin(tick*47),yaw+secousse*.05*Math.sin(tick*39),Math.sin(balance)*.0045*b,'YXZ');eye.updateMatrixWorld(true)
   let h=viser(),meme=visee&&h&&visee.x===h.x&&visee.y===h.y&&visee.z===h.z;if(!meme)progres=0;visee=h;poseT-=dt
   cadre.visible=!!h;if(h){let to=torche(h.b);cadre.position.set(h.x+.5,h.y+(to?.32:.5),h.z+.5);cadre.scale.set(to?.24:1.004,to?.66:1.004,to?.24:1.004)}
   if(mine){if(coup>=1){coup=0;rythme=0}}
   let avant=coup;if(coup<1)coup=Math.min(1,coup+dt/.29)
   if(mine&&h&&avant<.42&&coup>=.42){choc(BLOCS[h.b][4],.8);eclater(h.b,h.p.x,h.p.y,h.p.z,5,.7,h.n);if(h.b===10)annonce('Le socle est incassable',1.2)}
   if(mine&&h&&BLOCS[h.b][1]<Infinity){let v=(barre[choix].b?.55:1)*[1,1.65,2.5,3.6][etat().tier]*(1+atelier60.tier(2)*.08);progres+=dt*v/BLOCS[h.b][1];if(progres>=1){progres=0;casser(h);visee=null}}else progres=Math.max(0,progres-dt*1.5)
   fissure.visible=progres>.04&&!!visee&&!torche(visee.b);if(fissure.visible){fissure.position.set(visee.x+.5,visee.y+.5,visee.z+.5);mFissure.map=fissures[Math.min(7,Math.floor(progres*8))]}
   if(droit&&poseT<=0)poser()
   for(let m of meche){m.t-=dt;if(Math.random()<dt*22)eclater(24,m.x+.5,m.y+1.05,m.z+.5,1,.5)}for(let m of meche.filter(m=>m.t<=0))exploser(m);meche=meche.filter(m=>m.t>0)
   // La main : mouvement ample en arc, comme un vrai coup de pioche
   let e=Math.sqrt(coup),g1=Math.sin(e*Math.PI),g2=Math.sin(coup*coup*Math.PI),lent=.006*Math.sin(tick*1.9);equipe+=((rangTenu!==rangAvant?1:0)-equipe)*(1-Math.exp(-dt*14));if(equipe>.6)rangAvant=rangTenu;let bl=!!barre[choix].b
   prise.position.set(.5+Math.sin(balance)*.026*b-g1*(bl?.2:.34),-.345+Math.abs(Math.cos(balance))*.03*b+lent-equipe*.6+Math.sin(e*Math.PI*2)*.13-clamp(vit.y*.006,-.06,.06),-.86-Math.sin(coup*Math.PI)*.2);prise.rotation.set(-g1*(bl?.7:1.05),.12-g2*.42+g1*.22,g1*.34)
   porte.position.set(0,0,0);prise.updateMatrixWorld();bras.position.copy(PAUME).applyMatrix4(prise.matrixWorld);bras.lookAt(EPAULE)
  }
  for(let m of eclats)if(m.visible){let d=m.userData;d.v.y-=dt*13;let ny=m.position.y+d.v.y*dt;if(plein(lire(Math.floor(m.position.x),Math.floor(ny-.03),Math.floor(m.position.z)))){d.v.y*=-.25;d.v.x*=.6;d.v.z*=.6}else m.position.y=ny;m.position.x+=d.v.x*dt;m.position.z+=d.v.z*dt;m.rotation.x+=dt*7;m.rotation.y+=dt*5;if((d.t-=dt)<0)m.visible=false}
  for(let k=chutes.length-1;k>=0;k--){let c=chutes[k],q=c.m.position;c.t+=dt;let d=Math.hypot(q.x-pieds.x,q.y-pieds.y-.8,q.z-pieds.z);if(c.t>.32&&d<2.9){let v=dt*(6+c.t*6)/Math.max(d,.01);q.x+=(pieds.x-q.x)*v;q.y+=(pieds.y+.8-q.y)*v;q.z+=(pieds.z-q.z)*v}else{c.v.y-=dt*14;let ny=q.y+c.v.y*dt;if(plein(lire(Math.floor(q.x),Math.floor(ny-.14),Math.floor(q.z)))){c.v.set(c.v.x*.5,0,c.v.z*.5)}else q.y=ny;let a=q.x+c.v.x*dt,b=q.z+c.v.z*dt;if(!plein(lire(Math.floor(a),Math.floor(q.y),Math.floor(b)))){q.x=a;q.z=b}}c.m.rotation.y+=dt*2.6;if(c.t>.32&&d<.7||c.t>50){sc.remove(c.m);chutes.splice(k,1);ajoute(c.b);if(c.b<=9)compter('b'+c.b);note(620+Math.random()*180,.07,.035,1250);gain(c.b);hud()}}
  if((finTexte-=dt)<0){let n=p.querySelector('.note110');if(n&&!n.hidden)n.hidden=true}
  let v=p.querySelector('.vise110');v.style.setProperty('--p',progres.toFixed(3));let nom=visee?(visee.b===18?'Coffre · clic droit pour ouvrir':BLOCS[visee.b][0]):'';if(nom!==texte){texte=nom;p.querySelector('.nom110').textContent=nom}
  hud();rendre(dt);return true
 }
 let rangAvant='',droit=false;const gains=[]
 function gain(b){let l=p.querySelector('.gains110'),e=[...l.children].find(e=>e.dataset.b==b);if(!e){e=document.createElement('div');e.dataset.b=b;e.n=0;l.append(e)}e.n++;e.innerHTML='<img alt="" src="'+icone(b)+'">+'+e.n+' '+BLOCS[b][0];clearTimeout(e.t);e.t=setTimeout(()=>e.remove(),2200)}
 const prisS=()=>document.pointerLockElement===p;let libre=false
 function capturer(){if(!visible||atelierOuvert||prisS())return;try{let q=p.requestPointerLock?.();q?.catch?.(()=>{libre=true})}catch{libre=true}}
 function liberer(){libre=false;mine=droit=false;for(let k in cle)cle[k]=false;if(prisS())document.exitPointerLock()}
 document.addEventListener('pointerlockerror',()=>{if(visible)libre=true})
 document.addEventListener('pointerlockchange',()=>{if(!visible)return;p.classList.toggle('souris110',!prisS());if(prisS())libre=false;else{mine=droit=false;for(let k in cle)cle[k]=false;if(!atelierOuvert)annonce('Clique pour reprendre',99)}if(prisS()&&finTexte>50)finTexte=0})
 document.addEventListener('mousemove',e=>{if(!visible||atelierOuvert||!(prisS()||libre))return;if(Math.abs(e.movementX)>380||Math.abs(e.movementY)>380)return;yaw-=e.movementX*.0027*opts.sensitivity;pitch=clamp(pitch-e.movementY*.0027*opts.sensitivity,-1.55,1.55)})
 p.oncontextmenu=e=>e.preventDefault()
 p.onclick=e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.c!=null){choisir(+b.dataset.c);return}if(b.dataset.a)agir(b.dataset.a)}
 p.onmousedown=e=>{if(atelierOuvert||e.target.closest('button'))return;e.preventDefault();if(!prisS()&&!libre)return capturer();if(e.button===0)mine=true;if(e.button===2){droit=true;poseT=0;poser()}}
 window.addEventListener('mouseup',e=>{if(e.button===0)mine=false;if(e.button===2)droit=false});window.addEventListener('blur',()=>{if(visible)liberer()})
 p.addEventListener('wheel',e=>{if(atelierOuvert)return;e.preventDefault();choisir((choix+(e.deltaY>0?1:-1)+9)%9)},{passive:false})
 function choisir(i){if(i===choix)return;choix=i;progres=0;note(900,.03,.02);let s=barre[i];annonce(s.b?BLOCS[s.b][0]:['Pioche de pierre','Pioche de fer','Pioche dorée','Pioche de jade'][etat().tier],1.1);hud(true)}
 for(let t of ['keydown','keyup'])window.addEventListener(t,e=>{if(!visible)return;e.stopImmediatePropagation();let k=e.key.toLowerCase();if(!['f5','f11','f12'].includes(k))e.preventDefault();cle[k]=t==='keydown';if(k==='shift'||e.shiftKey!==undefined)cle.shift=e.shiftKey;if(t==='keyup'||e.repeat)return
  if(atelierOuvert){if(['escape','i','e'].includes(k))agir('x');return}let n=/^(Digit|Numpad)([1-9])$/.exec(e.code);if(n)return choisir(n[2]-1);if(k==='i'||k==='e')return atelier();if(k==='tab')return prisS()?liberer():capturer();if(k==='escape'&&!prisS())return fermer();if(k==='f'){droit=false;poseT=0;poser()}},true)
 function ouvrir(){
  if(visit33||battle||flight18||cast||hall21||run17||placing||room!==-1||dist(pos.x,pos.z,quarry47.x,quarry47.door)>1.75)return msg('Rejoins l’entrée de la carrière.')
  stand();target=null;show('','','quarry46',true);portails130.ouvrir(8);try{R.compile(mains,focale)}catch(e){console.warn(e)}
  p.innerHTML='<div class="haut110"><div class="prof110"></div><div class="but110"></div></div><div class="droite110"><button type="button" data-a="atelier">Atelier <kbd>E</kbd></button><button type="button" data-a="surface">Surface</button><button type="button" data-a="sortir">Sortir <kbd>Échap</kbd></button><div class="tresor110"></div></div><div class="vise110"></div><div class="nom110"></div><div class="note110" hidden></div><div class="gains110"></div><div class="barre110"></div><div class="aide110"><b>ZQSD</b> marcher <b>Maj</b> courir <b>Espace</b> sauter <b>Clic gauche</b> creuser <b>Clic droit</b> poser <b>1–9</b> choisir <b>E</b> atelier</div><section class="atelier110" hidden></section>'
  p.hidden=false;visible=true;atelierOuvert=false;let d=etat();if(ouvrir.monde!==d.seed){naitre();ouvrir.monde=d.seed}naissance();rangTenu='';rangAvant='x';habiller();hud(true);progres=0;visee=null;for(let k=0;k<14&&sales.size;k++){let c=sales.values().next().value;mailler(c);sales.delete(c)}
  annonce(d.hits?'Bon retour au chantier !':'Clique pour prendre la vue · descends dans la galerie',4);if(navigator.userActivation?.isActive)capturer();setTimeout(()=>p.querySelector('.aide110')?.classList.add('part110'),14000)
 }
 function fermer(){if(!visible)return;liberer();visible=false;p.hidden=true;save();closeUI();hero.rotation.y=0;portails130.ouvrir(8)}
 mine46.open=ouvrir;mine46.frame=frame
 return {ouvrir,fermer,frame,monde,lire,change,poser,atelier,get pieds(){return pieds},get visee(){return visee},vue(a,b){yaw=a;pitch=b},creuser(v){mine=v},choisir,get visible(){return visible},exploser,etat,soleil,feu,mailles}
})()
