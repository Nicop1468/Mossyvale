const square48={name:'Marché des Deux Rives',x:29.5,z:16}
function inSquare48(x,z){return x>=22&&x<=37&&z>=11&&z<=21}
// Le même ruban de transition est peint sur les deux terrains et le papier de l’atlas.
function fringe48(g,a){
 const north=a.z<0,dir=north?-1:1,west=a.x<0,s=west?-1:1
 let soil=north?'#d6e8f4':'#d79d61',middle=north?'#afcbb2':'#c6b25e'
 g.save();g.translate(west?-9:15,0);g.scale(s,dir)
 for(let i=0;i<237;i++){
 let z=20.42+i*.093,blend=Math.min(1,Math.max(0,(z-20.4)/4.3)),u=blend*(.68*Math.sin(z*1.52)+.62*Math.sin(z*.77)+.31*Math.sin(z*3.8))
 let grad=g.createLinearGradient(u-3.39,0,u+4.05,0)
 grad.addColorStop(0,soil+'00');grad.addColorStop( .27,soil);grad.addColorStop(.51,middle);grad.addColorStop(.74,a.color);grad.addColorStop(1,a.color+'00')
 g.globalAlpha=blend;g.fillStyle=grad;g.fillRect(u-3.39,z,7.44,.124)
 }
 g.globalAlpha=1
 for(let i=0;i<446;i++){
 let v=24.6+i*7.37%17.55,u=2.12*Math.sin(i*17)+.56*Math.cos(i)
 oval48(g,u,v,.12+.17*Math.sin(i)**2,.18,i%3?'#fffbd02a':'#5c71491c')}
 g.restore()
}
function bazaar48(g,map=false){
 g.save();g.beginPath();g.rect(22,11,15.55,9.5);g.clip()
 let grad=g.createLinearGradient(0,11,0,20.52)
 for(let [p,k] of [[0,'#f3d996'],[.47,'#bcd37a'],[1,'#92ca61']])grad.addColorStop(p,k)
 g.fillStyle=grad;g.fillRect(22,11,16,10)
 for(let i=0;i<920;i++)oval48(g,22+i*3.821%16,11+i*5.227%10,.12,.072,i%2?'#fffbb933':'#65853925')
 let side=g.createLinearGradient(22,0,24.25,0);side.addColorStop(0,'#92ca61');side.addColorStop(1,'#92ca6100');g.fillStyle=side;g.fillRect(22,11,2.25,10)
 paintRoads49(g,22,11,15.55,9.5)
 g.beginPath();g.roundRect(23.62,13,10.64,6.39,1.48);g.fillStyle='#bc8b60';g.fill();g.clip()
 for(let j=0;j<15;j++)for(let i=-1;i<19;i++){
 let x=23.68+i*.596+j%2*.29,z=13.08+j*.45
 g.fillStyle=['#f5d399','#efc69b','#faddac','#ebbc83'][Math.abs(i*47+j*13)%4]
 g.beginPath();g.roundRect(x,z,.58,.433,.05);g.fill()}
 for(let d of [1.73,1.57,1.4,.74])oval48(g,29,17.26,d,d,d===1.73?'#c8805e':d===1.57?'#fff1c1':d===1.4?'#dda374':'#efbd76')
 for(let j=0;j<8;j++){let t=j*Math.PI/4;oval48(g,29+Math.sin(t)*.96,17.26+Math.cos(t)*.96,.14,.14,'#fff0c4')}
 oval48(g,29,17.26,.45,.45,'#fff1bc')
 if(map)for(let [x,k] of [[25.45,'#ce5347'],[29,'#c27a34'],[32.55,'#398868']]){
 g.fillStyle='#99542f';g.fillRect(x-1,13.89,2,1.35)
 for(let i=0;i<7;i++){g.fillStyle=i%2?'#ffebc4':k;g.fillRect(x-1.05+i*.3,13.55,.31,1.15)}}
 g.restore()
}
function buildMarket48(decor){
 let c=document.createElement('canvas');c.width=1024;c.height=640
 let ctx=c.getContext('2d');ctx.scale(1024/15.55,640/9.5);ctx.translate(-22,-11);bazaar48(ctx)
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 let floor=new T.Mesh(new T.PlaneGeometry(15.55,9.54),new T.MeshStandardMaterial({map:tex}))
 floor.rotation.x=-Math.PI/2;floor.position.set(29.775,.034,15.77);floor.receiveShadow=true;world.add(floor)
 B(decor,'#92705f',29.78,-.52,15.75,15.56,1,9.5)
 for(let [x,z] of [[24,12.96],[33.9,12.96],[24,19.1],[33.45,19.1]]){
 B(decor,wood,x,1.46,z,.14,2.88,.14);C(decor,gold,x,2.96,z,.25,.19,.25)
 B(decor,'#b56845',x,.26,z,.74,.5,.74);block(x,z,.75,.75)
 for(let n=0;n<9;n++){let u=x+.29*Math.sin(n*2),v=z+.29*Math.cos(n*2)
 O(decor,'#579746',u,.53,v,.36,.33,.36);O(decor,n%2?'#ff904a':'#ffe19f',u,.73,v,.2,.19,.2)}
 B(decor,'#ffdc84',x,2.52,z,.35,.41,.35);B(decor,wood,x,2.76,z,.4,.08,.4)}
 for(let j=0;j<=32;j++){
 let t=j/32,x=24+t*9.9,y=2.86-.43*Math.sin(Math.PI*t)
 B(decor,wood,x,y,12.96,.33,.044,.048)
 if(j%2)K(decor,['#ef7555','#ffce52','#439891'][j%3],x,y-.21,12.96,.36,.42,.094).rotation.z=Math.PI}
}
const portRoad48=[[35,11.3],[35,9.65],[35.8,7.8],[36.32,6.45],[36.44,4.2],[36.03,2.65],[35.8,.8]]

// Une seule empreinte des chemins, échantillonnée en coordonnées du monde.
// Les largeurs sont des demi-largeurs. Chaque entrée du hameau part du seuil.
const lanes49=[
 ['Col des lucioles',.74,[[-8.93,-19.5],[-10.4,-20.68],[-12.6,-21.76],[-15.1,-24.68],[-19.8,-27.25],[-22.65,-30.68],[-23,-32.2]]],
 ['Rue des Pommiers',.72,[[19,-19.6],[19.1,-21.44],[20.7,-23.02],[23.42,-23.48],[26,-23.13],[27.83,-23.52],[30.45,-22.86],[32.54,-22.51],[33.31,-22.75]]],
 ['Traverse du verger',.7,[[27.83,-23.52],[28.17,-25.34],[27.91,-28.64],[27.4,-31.06],[26.24,-32.46]]],
 ['Haut du hameau',.65,[[20,-34.06],[22.19,-33.16],[24.35,-33.2],[26.24,-32.46],[29.21,-32.12],[31,-32.72]]],
 ['Alba',.466,[[20,-35.51],[20,-34.62],[20.18,-33.94],[20.88,-33.54]]],
 ['Éloi',.466,[[31,-34.51],[31,-33.64],[30.92,-32.72],[30.38,-32.34]]],
 ['Iris',.49,[[24,-25.51],[24,-25.07],[23.92,-24.08],[23.42,-23.48]]],
 ['Robin',.47,[[34,-24.51],[34,-24.1],[33.83,-23.21],[33.31,-22.75]]],
 ['Bois des murmures',.69,[[-11.65,20],[-12.05,21.5],[-14.3,25.15],[-19.9,28.08],[-22,32],[-20.14,36.1],[-23.8,38.85],[-27,40]]],
 ['Géode ouest',.35,[[-19.9,28.08],[-22.2,26.8],[-24.5,26.22],[-27.96,28]]],
 ['Géode est',.35,[[-20.14,36.1],[-16.4,35.22],[-14.48,36.3],[-13,38]]],
 ['Rive nord',.74,[[21.09,19.4],[21,20.87],[22.52,21.98],[24.28,22.17],[25.83,22.83],[26,24.07]]],
 ['Promenade du lac',.63,[[21,20.87],[19.89,22.78],[18,26.6],[17.31,29.24],[16.93,32.62],[17.64,35.37],[19.62,38.25],[22,40.16],[25.08,40.94],[26,40.1]]],
 ['Marché sud',.74,[[25.83,22.83],[26.42,21.13],[26.2,19.71],[26.8,18.75],[28.63,17.26]]],
 ['Marché ouest',.8,[[21.64,15.28],[22.62,16.04],[24,16.9],[28.63,17.26]]],
 ['Port Corail',.81,[[28.63,17.26],[32.66,17.01],[34.86,16.18],[35.42,14.18],...portRoad48]],
 ...[29,34.73,40.46].map((x,i)=>['Quai '+(i+1),.59,[[x,-3.51],[x,-2.61],[x+(i===1?-.61:.3),-1.42],[x,[0,.36,1.32][i]]]])
]
let surface49
function splines49(){
 for(const lane of lanes49){
  if(lane.samples)continue
  let curve=new T.CatmullRomCurve3(lane[2].map(([x,z])=>new T.Vector3(x,0,z)))
  lane.samples=curve.getSpacedPoints(Math.ceil(curve.getLength()*9))
 }
 return lanes49
}
function verge49(x,z,r){
 return splines49().every(([,w],i)=>lanes49[i].samples.every(v=>(v.x-x)**2+(v.z-z)**2>(w+r)**2))
}
function roadTexture49(){
 // Distance à la bande la plus proche. Les jonctions sont fusionnées avant la coloration.
 const scale=24,side=100*scale,field=new Float32Array(side*side).fill(-1)
 function stamp(x,z,r){
  const u=(x+50)*scale,v=(z+50)*scale,R=r*scale,d=R+scale*.61
  for(let j=Math.max(0,Math.floor(v-d));j<=v+d&&j<side;j++){
   let base=j*side,dz=(j-v)**2
   for(let i=Math.max(0,Math.floor(u-d));i<=u+d&&i<side;i++){
    let f=(R-Math.sqrt((i-u)**2+dz))/scale
    if(field[base+i]<f)field[base+i]=f
   }
  }
 }
 for(let [x,z,r] of roads)stamp(x,z,r)
 for(let routes of lines20)for(let path of routes)for(let p of path)stamp(p.x,p.z,.94+.05*Math.sin(p.x*1.6+p.z))
 for(let lane of splines49())for(let [j,p] of lane.samples.entries()){
  let q=j/(lane.samples.length-1),taper=lane[0]==='Rue des Pommiers'?1-.31*smoothEnd(q):1
  stamp(p.x,p.z,lane[1]*taper)
 }
 function smoothEnd(q){return Math.max(0,(q-.89)/.11)}
 const sheet=document.createElement('canvas');sheet.width=sheet.height=side
 const ctx=sheet.getContext('2d'),im=ctx.createImageData(side,side),data=im.data
 let seed=4741,random=()=>((seed=seed*16807%2147483647)/2147483647),smooth=u=>u<=0?0:u>=1?1:u*u*(3-2*u)
 const earth=[239,198,135],snow=[164,201,218],sand=[231,180,112],pine=[205,173,128],ochre=[246,206,144]
 for(let j=8;j<side-8;j++)for(let i=8;i<side-8;i++){
  const n=j*side+i,d=field[n]
  if(d<-.48)continue
  let x=i/scale-50,z=j/scale-50
  let a=7*side,b=5*side
  const corner=(field[n-7]+field[n+7]+field[n-a]+field[n+a]+field[n-b-5]+field[n-b+5]+field[n+b-5]+field[n+b+5])/8
  let waviness=.058*Math.sin(x*3.1+z*2.7)+.031*Math.sin(z*6.8-x*4)+.036*Math.cos(x*1.8-z*3.9)
  let m=.32*d+.68*corner+waviness+random()*.065-.018
  if(m<-.34)continue
  let mix=smooth((m+.15)/.39),alpha=smooth((m+.29)/.37)
  let climate=earth,t=0
  if(x>=-9&&x<=15){climate=z<0?snow:ochre;t=smooth((Math.abs(z)-17)/9)}
  else if(Math.abs(z)<12){climate=x>0?sand:pine;t=smooth((Math.abs(x)-19)/10)}
  let noise=(random()-.5)*17+3.4*Math.sin(x*13+z*7)+4*Math.cos(x*5-z*8)
  for(let k=0;k<3;k++){
   let c=earth[k]+(climate[k]-earth[k])*t
   data[4*n+k]=c+noise-(1-mix)*(k===2?26:34)
  }
  data[4*n+3]=255*alpha
 }
 ctx.putImageData(im,0,0)
 // Graviers, mottes d'herbe et grains de sable déterministes, y compris au raccord des tuiles.
 for(let i=0;i<130000;i++){
  let x=random()*(side-2),z=random()*(side-2),d=field[Math.floor(z)*side+Math.floor(x)]
  if(d<-.44)continue
  let grass=d<-.17
  let k=grass?(random()<.5?'#5c923c70':'#b0c95499'):(random()<.5?'#fff5cc75':'#7c4e282b')
  let w=.54+random()**3*1.81
  ctx.beginPath();ctx.ellipse(x,z,w,w*(grass?.42:.72),random()*3.14,0,6.29);ctx.fillStyle=k;ctx.fill()
 }
 return sheet
}
// Petites touffes sur l'accotement. Écarter les autres chemins, les seuils et les obstacles.
function shoulders49(parent){
 let seed=81213,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let lane of splines49()){
  let [,w]=lane,points=lane.samples
  for(let i=5;i<points.length-3;i+=4+Math.floor(6*r())){
   let p=points[i],v=points[i+1],angle=Math.atan2(v.z-p.z,v.x-p.x)+(r()<.5?1:-1)*Math.PI/2
   let d=w+.31+.27*r(),x=p.x+d*Math.cos(angle),z=p.z+d*Math.sin(angle)
   if(!district48(x,z)||Math.abs(z)<21.46||!verge49(x,z,.26)||!free(x,z)||lakeBlock48(x,z))continue
   if(dist(x,z,26,32)<9.26||cottages48.some(([u,v])=>Math.abs(u-x)<3.05&&Math.abs(z-v)<3.13))continue
   let blossom=r()<.24
   for(let j=-1;j<2;j++){
    let u=x+j*.089,v=z+r()*.13,k=.106+r()*.15
    K(parent,j?'#739f42':'#a0bf4e',u,.02+k*.48,v,.087,k,.095).rotation.z=-j*.42
    if(blossom&&j!==0)O(parent,j>0?'#fff5cd':'#ffce4d',u+j*.04,k+.02,v,.115,.086,.117)
   }
  }
 }
 for(let [x,z] of cottages48){
  for(let i=0;i<3;i++){
   let a=x+.088*Math.sin(i*3+x),b=z+2.94+i*.43
   C(parent,i%2?'#e7b77d':'#d7aa74',a,.032,b,.61-.04*i,.038,.33).rotation.y=.12*Math.sin(i+x)
  }
 }
}
function paintRoads49(g,x,z,w,d){
 surface49??=roadTexture49()
 g.save();g.beginPath();g.rect(x,z,w,d);g.clip()
 g.drawImage(surface49,-50,-50,100,100)
 g.restore()
}

let rowing48=null,host48=null
const districts48=[
 {x:-20,z:-31.5,name:'Mont des lucioles',color:'#9ebe82'},
 {x:26,z:-31.5,name:'Hameaux des pommiers',color:'#a9ce69'},
 {x:-20,z:31.5,name:'Forêt des murmures',color:'#6db46a'},
 {x:26,z:31.5,name:'Lac des roseaux',color:'#a8d675'}]
function district48(x,z){if(inSquare48(x,z))return square48;return districts48.find(a=>Math.abs(x-a.x)<=11&&Math.abs(z-a.z)<=10.5)}
function lakeBlock48(x,z){return Math.hypot(x-26,z-32)<8.05&&!(Math.abs(x-26)<.95&&Math.abs(z-32)>=5.65)}
const cottages48=[[20,-38,'Alba',7,'Les truites se cachent sous le ponton sud.'],[31,-37,'Éloi',10,'Au pied du mont, cherche les lumières de la carrière.'],[24,-28,'Iris',10,'Dans la forêt, quitte le grand chemin au niveau des fleurs.'],[34,-27,'Robin',7,'Mes deux barques sont à toi. Appuie sur E pour rentrer.']]
const secret48=lanes49.filter(q=>q[0].startsWith('Géode')).map(q=>q[2])
function oval48(g,x,z,a,b,c){g.fillStyle=c;g.beginPath();g.ellipse(x,z,a,b,0,0,7);g.fill()}
function ground48(g,a){
 g.save();g.beginPath();g.rect(a.x-11.55,a.z-11.05,23.1,22.1);g.clip()
 g.fillStyle=a.color;g.fillRect(a.x-12,a.z-12,24,24)
 let seed=127,r=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<5800;i++)oval48(g,a.x-12+r()*24,a.z-12+r()*24,r()**5*.42+.025,r()*.12,i%2?'#ffed802e':'#22693818')
 g.save();g.scale(1,Math.sign(a.z));let edge=g.createLinearGradient(0,20.4,0,24.8);edge.addColorStop(0,'#92ca61');edge.addColorStop(1,'#92ca6100');g.fillStyle=edge;g.fillRect(a.x-11.6,20.4,23.2,4.4);g.restore();fringe48(g,a)
 if(a===districts48[3]){
 oval48(g,33.75,32,3.8,5.6,"#ffe0a2");beach50(g)}
 if(a===districts48[0]){for(let points of [[[-15,-24.6],[-16.4,-26],[-15.17,-27.4],[-15.67,-29.04]],[[-21,-28.6],[-24,-26.4],[-26,-24.9],[-29.35,-25.1]]]){let curve=new T.CatmullRomCurve3(points.map(([x,z])=>new T.Vector3(x,0,z)));curve.getSpacedPoints(90).forEach(({x,z},j)=>{oval48(g,x,z,.32,.29,'#cda76125');if(j%4===0)oval48(g,x+.12*Math.sin(j),z,.12,.08,'#f7dea0b0')})}}paintRoads49(g,a.x-11.55,a.z-11.05,23.1,22.1)
 for(let i=0;i<2400;i++)oval48(g,a.x-12+r()*24,a.z-12+r()*24,r()*.08,r()*.06,i%2?'#fffbd549':'#8856221b')
 g.restore()
}
function plaza48(g){
 g.save()
 for(let j=-5;j<=6;j++)for(let i=-9;i<=9;i++){
 let x=1.6+i*.49+(j%2)*.24,z=.45+j*.43
 if(((x-1.6)/4.7)**4+(z/2.95)**4>1)continue
 g.fillStyle=['#ecc396','#ffdda8','#efc796','#f5d2a4'][Math.abs(13*i+j)%4];g.beginPath();g.roundRect(x-.24,z-.21,.48,.42,.06);g.fill()}
 g.restore()
}
function paint48(g){
 for(let a of districts48){ground48(g,a);fringe48(g,a)}
 bazaar48(g,true)
 plaza48(g)
 for(let [x,z] of cottages48){g.fillStyle='#fff4bc';g.fillRect(x-1.7,z-1,3.4,2.4);g.fillStyle='#bd6246';g.fillRect(x-2,z-1.6,4,1.7)}
 for(let s of [-1,1]){g.fillStyle='#b57343';g.fillRect(25,32+7*s-1.6,2,3.2);oval48(g,28,32+s*6,.62,1.24,'#914630')}
 for(let i=0;i<8;i++){let x=-29+2.35*i;g.fillStyle='#766484';g.beginPath();g.moveTo(x-2,-36);g.lineTo(x,-40-i%3);g.lineTo(x+2,-36);g.fill()}
 for(let i=0;i<56;i++){let x=-30+i*7.31%20,z=22+i*3.1%19;if(clear48(x,z,1.52))oval48(g,x,z,.66,.9,'#257354')}
}
function clear48(x,z,r){return verge49(x,z,r-.55)}

const quarry47={x:-23,z:-35,door:-32.14,width:5.48,depth:3.72}
let paper30
function landscape30(){
 if(paper30)return paper30
 const sheet=document.createElement('canvas'),g=sheet.getContext('2d')
 sheet.width=sheet.height=2800;g.scale(25,25);g.translate(56,56)
 let seed=812,r=()=>((seed=seed*16807%2147483647)/2147483647)
 g.lineCap=g.lineJoin='round'
 function oval(x,y,w,h,k){g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fillStyle=k;g.fill()}
 function poly(k,...pts){g.beginPath();for(let i=0;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();g.fillStyle=k;g.fill()}
 function rect(x,y,w,h,k){g.fillStyle=k;g.fillRect(x,y,w,h)}
 function stroke(k,w,path){g.strokeStyle=k;g.lineWidth=w;path?g.stroke(path):g.stroke()}
 for(let j=0;j<320;j++){
  let x=r()*112-56,z=r()*112-56
  for(let k=0;k<4;k++)oval(x+r()*4,z+r()*1.7,r()*2.9+.6,1,'#fff9e943')
 }
 let coast=new Path2D()
 let outline=[[-22,-21],[-31,-21],[-31,-42],[-9,-42],[-9,-48],[15,-48],[15,-42],[37,-42],[37,-21],[22,-21],[22,-11],[48,-11],[48,11],[37,11],[37,42],[15,42],[15,48],[-9,48],[-9,42],[-31,42],[-31,21],[-22,21],[-22,11],[-48,11],[-48,-11],[-22,-11]]
 for(let i=0;i<outline.length;i++){
  let [x,z]=outline[i],[u,v]=outline[(i+1)%outline.length],n=Math.ceil(dist(x,z,u,v))
  for(let j=0;j<n;j++)coast.lineTo(x+(u-x)*j/n+r()*.65,z+(v-z)*j/n+r()*.65)
 }
 coast.closePath()
 for(let [x,z] of isles18){coast.moveTo(x+5.8,z);coast.arc(x,z,5.8,0,Math.PI*2);coast.closePath()}
 for(let [dy,k,w] of [[2,'#38789066',2],[1.2,'#926245',.9],[.6,'#cf9162',.9],[0,'#fff0bd',.65]]){
  g.save();g.translate(0,dy);stroke(k,w,coast);g.fillStyle=k;g.fill(coast);g.restore()
 }
 g.save();g.clip(coast)
 rect(-56,-56,112,112,'#abd478')
 for(let [x,z,k] of [[-46,40,'#83cfa4'],[46,-40,'#e5ac7b'],[46,40,'#a4a1d6']])rect(x-9,z-9,18,18,k)
 regions38(g,ground)
 paint48(g)
 for(let j=0;j<3400;j++)oval(r()*100-50,r()*100-50,r()*1.35,.2+r()*.5,j%2?'#fff5b128':'#1162410d')
 for(let j=0;j<160;j++){
  let x=r()*98-49,z=r()*98-49
  if(Math.abs(x)<22&&Math.abs(z)<21||district48(x,z)||Math.abs(z)>20&&(x < -7.5||x>13.5))continue
  if(lines20.some(routes=>routes.some(path=>path.some(p=>Math.abs(p.x-x)<2.65&&Math.abs(p.z-z)<2.85)))||dist(x,z,9,-21)<5)continue
  if(z< -21&&Math.abs(x)<16){
   poly('#90b8cc',x-2,z,x,z-3,x+2,z);poly('#719bb4',x,z-3,x+2,z,x,z)
   poly('#f5feff',x-1,z-1.5,x,z-3,x+1,z-1.5,x+.3,z-1.86,x-.1,z-1.4,x-.4,z-1.9)
  }else if(x>23&&Math.abs(z)<12){oval(x,z,.85,.57,'#dca565');oval(x,z-.2,.7,.5,'#fff1c6')}
  else tree(x,z,1.3+r(),z>21?'#b9653e':'#336e56',z>21?'#f7bf4e':'#70af62')
 }
 function tree(x,z,s,k='#427941',l='#87ba48'){
  g.save();g.translate(x,z);g.scale(s,s);oval(.24,.18,.7,.33,'#31543542')
  rect(-.09,-.63,.18,.9,'#784a30');oval(0,-.7,.65,.71,k);oval(-.08,-.92,.56,.58,l);oval(-.25,-1.15,.22,.17,'#ffffb863');g.restore()
 }

 for(let side of [-1,1])for(let i=0;i<22;i++){
  let z=-22-r()*22,x=3+side*(3+r()*6)
  if(dist(x,z,9,-21)<5||Math.abs(x-3)<3.5)continue
  oval(x,z,.62,.23,'#42678150');rect(x-.07,z-.45,.14,.53,'#79614c')
  for(let j=0;j<3;j++){
   let y=z-.18-j*.48,w=.74-j*.12
   poly('#48838a',x-w,y,x,y-1.28,x+w,y)
   poly('#f6ffff',x-w*.72,y-.38,x,y-1.28,x+w*.72,y-.38)
  }
 }
 for(let [x,z] of arbors)if(Math.abs(x)<22&&Math.abs(z)<21)tree(x,z,.68+r()*.55)
 g.beginPath();for(let z=-19;z<16;z+=.2)g.lineTo(stream(z),z)
 stroke('#fee7ac',2.93);stroke('#439dad',2.45);stroke('#79d5d4',2)
 source38(g,stream(-19))
 oval(16,16,5.05,4.48,'#ffe9b0');oval(16,16,4.8,4.26,'#42a5b7');oval(16,16.3,4.55,3.8,'#75d3d5')
 for(let j=0;j<32;j++){let z=r()*30-17;oval(stream(z)+r()-.5,z,.26,.055,'#d4f4dd')}
 for(let z of bridges){let x=stream(z);rect(x-1.95,z-.9,3.9,1.85,'#81502e');for(let i=0;i<10;i++)rect(x-1.87+i*.38,z-.72,.32,1.41,'#f3bd76')}
 rect(-21.6,-19.35,11.9,8.94,'#86b453');rect(-16.12,-16.1,.94,5.71,'#efca89');rect(-20.6,-14.22,2.35,2.32,'#925636');rect(-12.7,-14.34,1.9,1.7,'#eb954a');for(let j=0;j<15;j++){for(let s of [-1,1]){oval(-21.26,-19.08+j*.58,.38,.42,'#498550');oval(-10.11,-19.08+j*.58,.37,.45,'#498550');if(j<7)rect(-15.7+s*(1+j*.74),-10.83,.62,.22,'#fff0bf')}}
for(let s of [-1,1]){oval(-15.68+4*s,-18.05,.95,1,'#e49283');oval(-15.68+4*s,-18.28,.84,.83,'#ffb899')}
for(let i=0;i<9;i++)rect(-20.45+i%3*.74,-14.08+Math.floor(i/3)*.74,.61,.61,'#bf8252')
poly('#21746b',-13,-13.88,-11.78,-14.94,-10.51,-13.88);rect(-12.05,-13.2,.53,.57,'#814331')
g.save();g.translate(quarry47.x,quarry47.z);oval(0,0,2.7,1.96,'#736875');oval(0,.24,1.72,1.28,'#453047');rect(-1.9,-.84,3.8,.39,'#eea958');rect(-1.68,-.55,.37,2.04,'#eea958');rect(1.35,-.55,.37,2.04,'#eea958');g.restore();for(let [i,[x,z]] of coords.entries()){
  g.save();g.translate(x,z);g.rotate(-turns[i]*.5);oval(.26,.65,2.1,1,'#67452750')
  if(i>=11){
   oval(0,0,1.74,1.27,'#877375');oval(0,-.35,1.6,1.2,'#b4958d');oval(0,.2,.9,.82,'#523d59');oval(0,.28,.46,.52,'#9871b5')
  }else{
   let k=['#ba4c3b','#da7576','#249992','#d66784','#8c709f','#4181af','#a54c35','#b66938','#499975','#b75238','#ac7b46'][i]
   rect(-1.36,-.45,2.72,1.6,'#865136');rect(-1.26,-.38,2.52,1.39,'#ffe6b1');rect(-.27,.14,.56,.91,'#89512f')
   for(let a of [-.94,.56])rect(a,.12,.43,.48,'#59aab9')
   poly('#774631',-1.8,0,-1.14,-1.7,1.14,-1.7,1.8,0,1.8,.14,-1.8,.14)
   poly(k,-1.73,-.08,-1.09,-1.64,1.09,-1.64,1.73,-.08)
   rect(-1.15,-1.69,2.3,.22,'#fff0ac');rect(.75,-2,.34,.84,'#965033')
   if(i===1){rect(-.18,-1.41,.36,1.14,'white');rect(-.57,-1.03,1.14,.36,'white')}
  }
  g.restore()
 }
 for(let q of shrines){oval(q.x,q.z,2.1,2.1,'#70476d');oval(q.x,q.z,1.65,1.65,'#efc378');oval(q.x,q.z,1.35,1.35,'#9b69b4')}
 for(let [i,[x,z]] of isles18.entries()){
  for(let j=0;j<7;j++){
   let a=j*.91,u=x+3.46*Math.cos(a),v=z+2.55*Math.sin(a)
   if(i===1||i===3){
    poly(i===1?'#bc5542':'#664e97',u-1,v,u,v-2.7,u+1,v)
    poly(i===1?'#ffcd6d':'#e6c6ff',u,v-2.7,u+.97,v,u,v-.52)
   }else tree(u,v,1.3,i===2?'#23655f':'#468142',i===2?'#47b68e':'#c8dc5b')
  }
  oval(x,z,1.9,1.34,'#fff0bf');oval(x,z,1.57,1.08,'#53b8c2')
 }
 g.restore();paper30=sheet;return sheet
}



// 0.91 · Repères de la minimap : habitants, lieux utiles et prochain objectif.
function objectif91(){
 if(!S.name)return null
 let pnj=i=>walkers.find(w=>w.npc&&w.i===i),proche=f=>items.filter(f).sort((a,b)=>dist(a.x,a.z,pos.x,pos.z)-dist(b.x,b.z,pos.x,pos.z))[0]
 let sauvage=()=>sauvage93()?.obj.position
 if(S.guide){let n=etape93();return n===2?proche(q=>q.label.startsWith('Cueillir')&&!(q.rid&&S.cool[q.rid]>S.clock)):n===4?sauvage():n===1||n===3?pnj(0)?.obj.position:null}
 if(typeof hist100!=='undefined'&&!chapitre92()?.pret){let h=hist100.cible();if(h)return h}
 {let q=chapitre92();if(q&&!q.pret){if(q.i===1)return sauvage();let l=pas114(q)?.lieu||lieu93(q.c);if(l)return l}}
 for(let i=0;i<jobs.length;i++)if(S.quests[i]===1&&count27(jobs[i][1])>=jobs[i][2])return pnj(i)?.obj.position
 return null
}
let objet91=null
function reperes91(c,k){
 let ici=(x,z)=>[(x-pos.x)*k,(z-pos.z)*k],rond=(x,y,r,f)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill()}
 for(let [i,f,signe] of [[0,'#d9694a','maison'],[1,'#2a9d8f','soin'],[2,'#d99a2b','sac'],[6,'#8a5bb5','etoile']]){
  let [x,y]=ici(...coords[i]);if(Math.hypot(x,y)>150)continue
  y-=8;rond(x,y,14.5,'#fff8e2');rond(x,y,12,f);c.fillStyle='#fff';c.beginPath()
  if(signe==='soin'){c.rect(x-2.6,y-7.5,5.2,15);c.rect(x-7.5,y-2.6,15,5.2)}
  if(signe==='maison'){c.moveTo(x-8,y);c.lineTo(x,y-8);c.lineTo(x+8,y);c.closePath();c.rect(x-5,y-1,10,7)}
  if(signe==='sac'){rond(x,y,7.500,'#fff');rond(x,y,4.800,f);c.beginPath();c.fillStyle='#fff';c.rect(x-1.200,y-3.200,2.400,6.400)}
  if(signe==='etoile')for(let n=0;n<10;n++){let t=n*Math.PI/5-Math.PI/2,r=n%2?3.500:8;c[n?'lineTo':'moveTo'](x+r*Math.cos(t),y+r*Math.sin(t))}
  c.fill()
 }
 if(typeof tour106!=='undefined'){let [x,y]=ici(...tour106.entree.at48);if(Math.hypot(x,y)<150){y-=8;rond(x,y,14.5,'#fff8e2');rond(x,y,12,'#3d4f94');c.fillStyle='#fff';c.beginPath();c.rect(x-3.5,y-3,7,10);c.moveTo(x-6,y-3);c.lineTo(x,y-9);c.lineTo(x+6,y-3);c.fill()}}
 let noms=['lise','noe','mina','iris','leo'],habits=[red,blue,'#a579db',leaf,gold]
 for(let w of walkers){
  if(!w.npc||!w.obj.visible)continue
  let [x,y]=ici(w.obj.position.x,w.obj.position.z),q=allures91[noms[w.i]];if(!q||Math.hypot(x,y)>146)continue
  rond(x,y,12.500,'#fffdf0');rond(x,y,10.500,habits[w.i]);rond(x,y-1,7.500,q.cheveux);rond(x,y+1.500,6,q.peau);rond(x-2.300,y+1.500,1.100,'#3a2529');rond(x+2.300,y+1.500,1.100,'#3a2529')
  let etat=S.quests[w.i],pret=etat===1&&count27(jobs[w.i][1])>=jobs[w.i][2]
  if(!etat||pret){rond(x+10,y-10,7.500,'#fff');rond(x+10,y-10,6,pret?'#2fa35c':'#f0a020');c.fillStyle='#fff';c.font='900 11px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(pret?'✓':'!',x+10,y-9.500)}
 }
 if(objet91){
  let [x,y]=ici(objet91.x,objet91.z),d=Math.hypot(x,y),loin=d>128;if(loin){x*=128/d;y*=128/d}
  let b=1+.13*Math.sin(tick*4);c.save();c.translate(x,y);if(loin){c.save();c.rotate(Math.atan2(y,x));c.beginPath();c.moveTo(15,-8);c.lineTo(26,0);c.lineTo(15,8);c.fillStyle='#c4472f';c.fill();c.restore()}
  c.scale(b,b);c.beginPath();for(let n=0;n<10;n++){let t=n*Math.PI/5-Math.PI/2,r=n%2?6.500:15;c[n?'lineTo':'moveTo'](r*Math.cos(t),r*Math.sin(t))}c.closePath();c.lineJoin='round';c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.strokeStyle='#8a3a1f';c.lineWidth=3;c.stroke();c.fillStyle='#ffc93c';c.fill();c.restore()
 }
}
function mini30(c){
 const m=cloud25.walk?.meet,k=flight18?3.5:7.15
 c.setTransform(1,0,0,1,180,180);c.clearRect(-180,-180,360,360)
 function dot(x,y,r,k){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=k;c.fill()}
 dot(0,0,179,'#67472e');dot(0,0,174,'#efbb74');dot(0,0,167,'#fff5cd');dot(0,0,158,'#285948');dot(0,0,154,'#87cfdb')
 c.save();c.clip();c.lineCap='round'
 c.drawImage(landscape30(),(-56-pos.x)*k,(-56-pos.z)*k,112*k,112*k)
 plots38(c,(-17-pos.x)*k,(4-pos.z)*k,k,true)
 if(target?.route?.length){
  c.beginPath();c.moveTo(0,0)
  for(let [x,z] of target.route.slice().reverse())c.lineTo((x-pos.x)*k,(z-pos.z)*k)
  c.strokeStyle='#fffbdb';c.lineWidth=7;c.stroke();c.strokeStyle='#174d4e';c.lineWidth=4;c.setLineDash([6,8]);c.stroke();c.setLineDash([])
 }
 if(flight18)for(let [x,z] of winds18)dot((x-pos.x)*k,(z-pos.z)*k,7,'#138ebc')
 if(!flight18){reperes91(c,k);points96(c,k)}
 let used=[[0,0]]
 for(let [id,p] of m?.peers||[]){
  let x=(p.to.x-pos.x)*k,y=(p.to.z-pos.z)*k,a=Math.atan2(y,x),d=Math.hypot(x,y)
  let u,v
  for(let j=0;j<52;j++){
   let t=a+(j%2?1:-1)*Math.ceil(j/2)*.34,r=clamp(d,45,125)
   u=r*Math.cos(t);v=r*Math.sin(t)
   if(used.every(([l,h])=>dist(l,h,u,v)>39))break
  }
  used.push([u,v])
  let col=m.color(id)
  if(d>134){c.save();c.translate(u,v);c.rotate(Math.atan2(v,u));c.beginPath();c.moveTo(17,-10);c.lineTo(31,0);c.lineTo(17,10);c.fillStyle=col;c.fill();c.restore()}
  else{c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=3;c.stroke();dot(x,y,5,col)}
  dot(u,v,20,'#fffdeb');dot(u,v,16.5,col)
  c.font='900 22px system-ui';c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText(Array.from(p.name)[0].toUpperCase(),u,v,27)
  dot(u+13,v+12,7,'#fff');dot(u+13,v+12,5,m.status(p)?'#ef9d33':'#26b978')
 }
 c.restore();c.save();c.rotate(first?yaw:Math.atan2(Math.sin(hero.rotation.y),-Math.cos(hero.rotation.y)))
 c.beginPath();c.moveTo(0,-23);c.lineTo(16,16);c.lineTo(0,10);c.lineTo(-16,16);c.closePath();c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.fillStyle='#dd4c37';c.fill();c.restore()
 dot(0,-153,23,'#fff3c8');dot(0,-153,19,'#295742');c.font='bold 22px Georgia';c.fillStyle='white';c.textAlign='center';c.textBaseline='middle';c.fillText('N',0,-152)
}
function map(focus=''){
 $('toast').hidden=true
 const meet=cloud25.walk?.meet,peers=meet?.peers||new Map()
 const home=()=>room<0?[pos.x,pos.z]:[S.x,S.z]
 let [cx,cz]=home(),level=2.28,mode=cloud25.online?'friends':'sites',selected=focus,tracking=!!focus,point=null,drag=null,dirty=true,stamp=0,previous='',markKey=''
 const objs=[...places.slice(0,13),...['Potager','Ponton','Fontaine','Caresser Praline','Cascade','Carrière']].map((n,i)=>({name:n,q:i<13?items[i]:items.find(a=>a.label.startsWith(n)),at:coords[i]})).filter(o=>o.q)
 let quarry=objs.find(o=>o.name==='Carrière');if(quarry)quarry.at=[quarry47.x,quarry47.z];objs.push(...items.filter(q=>q.site48).map(q=>({q,name:q.label,at:q.at48})));
 const excavation65=guild65.book().dug?null:guild65.point()
 const pin65=excavation65?{name:'Fouille de la semaine',dig:true,q:{x:excavation65.x,z:excavation65.z,r:1.04}}:null
 const sites=[...objs,...shrines.map((q,i)=>({name:lands[i],q})),...walkers.filter(w=>w.npc).map(q=>({name:q.label,q,npc:true}))]
 const short=['Maison','Soins','Boutique','Café','Livres','Labo','Arène','Auberge','Serre','Ferme','Noé','Grotte','Donjon','Jardin','Ponton','Vœux','Pré','Cascade','Carrière']
 show('','<section id="chart30"><div id="view30"><canvas id="land30"></canvas><div id="pins30"></div><div class="dial30">N<br>✥</div><div class="zoom30"><button id="plus30" title="Zoom avant">+</button><button id="minus30" title="Zoom arrière">−</button><button id="here30" title="Ma position">◎</button></div><div class="switch30"><button id="wide30">Archipel</button><button id="town30">Village</button></div><div id="tip30">Choisis un chemin pour fixer ta destination</div></div><div id="side30"><small>MOSSYVALE</small><h2>Carte de la vallée</h2><div class="tabs30"><button id="friends30">Amis</button><button id="sites30">Lieux</button></div><div id="list30"></div><div id="card30"></div><div class="extra30"><button id="regions30">Portails</button><button id="fly30">Montgolfière</button></div></div></section>','atlas30')
 let view=$('view30'),sheet=$('land30'),pins=$('pins30'),list=$('list30'),card=$('card30'),g=sheet.getContext('2d')
 let w,h,k
 const loc=(x,z)=>[w/2+(x-cx)*k,h/2+(z-cz)*k]
 function make(parent,tag,cls,t,fn){
  let b=document.createElement(tag);b.className=cls;b.textContent=t;if(fn)b.onclick=fn;parent.append(b);return b
 }
 function icon(b,id,size){let a=make(b,'div','pf30','');a.innerHTML=portrait({i:parseInt(id.slice(-3),16)%12},size);a.style.borderColor=meet.color(id)}
 function redraw(){dirty=true;render()}
 function center(x,z,l){cx=x;cz=z;level=l;tracking=false;redraw()}
 function zoom(f,x=w/2,y=h/2){
  let l=clamp(level*f,1,6)
  center(cx+(x-w/2)/k*(1-level/l),cz+(y-h/2)/k*(1-level/l),l)
 }
 $('plus30').onclick=()=>zoom(1.33);$('minus30').onclick=()=>zoom(.75)
 $('here30').onclick=()=>center(...home(),2.55)
 $('wide30').onclick=()=>center(0,0,1)
 $('town30').onclick=()=>center(0,0,2.25)
 $('regions30').onclick=expeditions
 $('fly30').onclick=()=>{closeUI();if(room>=0)leave();travel18()}
 $('sites30').onclick=()=>{mode='sites';redraw()}
 $('friends30').onclick=()=>{mode='friends';redraw()}
 function pick(id){selected=id;point=null;mode='friends';tracking=true;level=Math.max(2.4,level);redraw()}
 function choose(o){tracking=false;selected='';point=o;let q=o.q;center(q.x,q.z,Math.max(2.45,level))}
 sheet.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.18:1/1.18,e.offsetX,e.offsetY)}
 sheet.onpointerdown=e=>{if(e.button)return;sheet.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,cx,cz,moved:false}}
 sheet.onpointermove=e=>{if(!drag)return
  let dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>4)drag.moved=true
  if(drag.moved)center(drag.cx-dx/k,drag.cz-dy/k,level)
 }
 sheet.onpointercancel=()=>drag=null
 sheet.onpointerup=e=>{
  if(drag&&!drag.moved){
   let x=cx+(e.offsetX-w/2)/k,z=cz+(e.offsetY-h/2)/k
   tracking=false;selected=''
   point={name:'Point de rendez-vous',q:{x,z},custom:true};redraw()
  }drag=null
 }
 const distance=(x,z)=>Math.round(dist(...home(),x,z))+' m'
 function side(){
  let key=mode+[...peers.keys()].join()
  $('friends30').textContent='Amis · '+peers.size
  $('friends30').classList.toggle('on30',mode==='friends');$('sites30').classList.toggle('on30',mode==='sites')
  if(key!==previous){
   previous=key;list.replaceChildren()
   if(mode==='friends'){
    if(!peers.size){
     make(list,'p','empty30',room>=0?'Sors pour retrouver tes amis.':cloud25.online&&meet?'Aucun ami visible pour le moment.':'Connecte-toi pour retrouver tes amis.')
     if(cloud25.online&&meet)make(list,'button','primary30','Mes amis',()=>$('hud').querySelector('.postLaunch')?.click())
     if(!cloud25.online)make(list,'button','primary30','Créer mon compte',()=>inscription122.ouvrir('amis'))
     make(list,'h3','','À découvrir')
     for(let i of [1,3,7,8,2])make(list,'button','site30',sites[i].name,()=>choose(sites[i]))
    }
    for(let [id,p] of peers){
     let b=make(list,'button','person30','',()=>pick(id));b.dataset.id=id;icon(b,id,38)
     let t=make(b,'div','','');make(t,'b','',p.name);make(t,'small','','');make(b,'em','','')
    }
   }else{
    if(pin65)make(list,'button','primary30',pin65.name,()=>choose(pin65))
    for(let [i,o] of sites.entries()){
     if([0,objs.length,objs.length+4].includes(i))make(list,'h3','',i===0?'Village':i===objs.length?'Sanctuaires':'Habitants')
     let b=make(list,'button','site30',o.name,()=>choose(o));make(b,'small','',o.npc&&!o.q.obj.visible?'Retour à 6 h':distance(o.q.x,o.q.z))
    }
   }
  }
  for(let b of list.querySelectorAll('.person30')){
   let p=peers.get(b.dataset.id);if(!p)continue
   b.classList.toggle('selected30',selected===b.dataset.id)
   b.querySelector('small').textContent=meet.status(p)||meet.zone(p)
   b.querySelector('em').textContent=distance(p.to.x,p.to.z)
  }
  let p=peers.get(selected)
  let block=p?meet.status(p)||(meet.far(p)?'Vol requis':''):point?isle18(...home())!==isle18(point.q.x,point.q.z)?'Vol requis':point.custom&&(!inside(point.q.x,point.q.z)&&isle18(point.q.x,point.q.z)<0||room<0&&!free(point.q.x,point.q.z))?'Zone inaccessible':'':''
  if(point?.custom&&point.path&&(!point.path.length||dist(...point.path[0],point.q.x,point.q.z)>1))block='Aucun chemin'
  if(point?.island!=null&&block==='Vol requis')block=S.cool['isle18'+point.island]?'':'Planeur requis'
  if(point?.npc&&!point.q.obj.visible)block='Chez soi · retour à 6 h'
  let flight=point?.island!=null&&isle18(...home())!==point.island
  let key2=selected+'|'+point?.name+'|'+block+'|'+!!p+'|'+point?.q.x
  if(key2!==markKey){
   markKey=key2;card.replaceChildren()
   if(p||point){
    make(card,'small','',p?'AMI SÉLECTIONNÉ':'DESTINATION')
    make(card,'b','',p?p.name:point.name)
    make(card,'div','detail30','')
    let b=make(card,'button','primary30',block||(flight?'Choisir un vol':p?'Rejoindre à pied':'Y aller à pied'),()=>{
     if(point?.dig)return guild65.guide()
     if(p)return meet.join(selected);if(flight)return $('fly30').click()
     let q=point.q;closeUI();if(room>=0)leave();if(point.custom&&!free(q.x,q.z))return msg('Choisis un chemin dégagé')
     go(q.x,q.z,point.custom?undefined:q)
    })
    b.disabled=!!block
   }else make(card,'div','empty30',selected?'Cet ami est désormais indisponible.':touch24?'Zoom avec + et − · Glisse pour explorer':'Molette pour zoomer · Glisse pour explorer')
  }
  if(p||point)card.querySelector('.detail30').textContent=p?meet.zone(p)+' · '+distance(p.to.x,p.to.z):distance(point.q.x,point.q.z)
 }
 function render(){
  let now=performance.now()
  if(!dirty&&w===view.clientWidth&&h===view.clientHeight&&!peers.size&&!selected&&!point?.npc&&previous===mode)return
  if(!dirty&&now-stamp<110)return
  stamp=now;dirty=false
  w=view.clientWidth;h=view.clientHeight;if(!w||!h)return
  let d=Math.min(devicePixelRatio,2)
  if(sheet.width!==Math.round(w*d)||sheet.height!==Math.round(h*d)){sheet.width=Math.round(w*d);sheet.height=Math.round(h*d)}
  let follow=peers.get(selected)
  if(tracking&&follow){cx=follow.to.x;cz=follow.to.z}
  k=Math.min(w,h)*level/106;cx=clamp(cx,-49,49);cz=clamp(cz,-49,49)
  g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
  g.drawImage(landscape30(),...loc(-56,-56),112*k,112*k)
  plots38(g,...loc(-17,4),k,false)
  if(point&&room<0&&isle18(...home())===isle18(point.q.x,point.q.z)&&(!point.custom||free(point.q.x,point.q.z))){
   if(!point.path||dist(point.ox,point.oz,point.q.x,point.q.z)>1){
    point.ox=point.q.x;point.oz=point.q.z
    point.path=pathTo(point.ox,point.oz,point.q.r||.36,...home())
   }
   g.beginPath();g.moveTo(...loc(...home()))
   for(let [x,z] of point.path.slice().reverse())g.lineTo(...loc(x,z))
   g.lineWidth=6;g.strokeStyle='#fffbda';g.stroke();g.lineWidth=3;g.strokeStyle='#ad4827';g.setLineDash([6,5]);g.stroke();g.setLineDash([])
  }
  g.textAlign='center';g.textBaseline='middle';g.lineJoin='round'
  function title(x,z,text,size){
   let [u,v]=loc(x,z);g.font='bold '+size+'px Georgia';g.strokeStyle='#fff9d8';g.lineWidth=4;g.strokeText(text,u,v);g.fillStyle='#294a3a';g.fillText(text,u,v)
  }
  for(let [i,[x,z]] of bases.entries())title(x,z,lands[i],15)
  
  if(level<1.6)title(0,-10,'Mossyvale',20)
  let keep=new Set()
  for(let [i,[x,z,n]] of isles18.entries()){
   let [u,v]=loc(x,z+4)
   if(u<0||u>w||v<0||v>h)continue
   let b=marker('island30_'+i,u,v,'isle30',n,()=>{point={name:n,island:i,q:{x,z}};selected='';center(x,z,3)})
   b.title=S.cool['isle18'+i]?'Île découverte':'À découvrir en planeur'
  }
  function marker(id,x,y,cls,label,fn){
   keep.add(id);let b=$(id)
   if(!b){b=make(pins,'button',cls,label,fn);b.id=id}
   b.style.left=x+'px';b.style.top=y+'px';return b
  }
  if(level>1.55)for(let [i,o] of objs.entries()){
   let [x,z]=o.at||[o.q.x,o.q.z],[u,v]=loc(x,z)
   if(u<0||u>w||v<0||v>h)continue
   let label=marker('place30_'+i,u,v+(o.name==='Potager'?Math.max(20,k*1.95):Math.min(26,k*1.65)),'place30',short[i]||o.name,()=>choose(o));label.hidden=false
  }
  for(let [i,q] of shrines.entries())marker('gate30_'+i,...loc(q.x,q.z),'gate30','✦',()=>choose(sites[objs.length+i])).title=q.label
  if(pin65)marker('dig65',...loc(pin65.q.x,pin65.q.z),'gate30','✦',()=>choose(pin65)).title=pin65.name
  let [mx,my]=loc(...home())
  marker('self30',mx,my,'self30','Moi',()=>$('here30').click())
  if(point){let [u,v]=loc(point.q.x,point.q.z);marker('dest30',u,v,'dest30','⚑',()=>{point=null;redraw()}).title='Effacer la destination'}
  let used=[[mx,my,32]]
  for(let [id,p] of [...peers].sort(([a],[b])=>Number(b===selected)-Number(a===selected))){
   let [x,y]=loc(p.to.x,p.to.z),off=x<46||x>w-46||y<30||y>h-46
   let u=clamp(x,54,w-54),v=clamp(y,34,h-58)
   for(let j=0;j<70;j++){
    if(used.every(([l,t,r])=>Math.abs(l-u)>r+49||Math.abs(t-v)>68))break
    let a=j*2.4,rad=72+Math.floor(j/7)*38
    u=clamp(clamp(x,54,w-54)+Math.cos(a)*rad,54,w-54);v=clamp(clamp(y,42,h-56)+Math.sin(a)*rad,42,h-56)
   }
   used.push([u,v,48])
   let col=meet.color(id)
   g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=2;g.strokeStyle=col;g.stroke()
   g.beginPath();g.arc(x,y,5,0,7);g.fillStyle=col;g.fill();g.strokeStyle='white';g.stroke()
   let b=marker('friend30_'+id,u,v,'friend30','',()=>pick(id))
   if(!b.children.length){icon(b,id,37);make(b,'b','','');b.style.setProperty('--pin',col)}
   b.classList.toggle('focus30',selected===id);b.classList.toggle('busy30',!!meet.status(p))
   b.querySelector('b').textContent=(off?['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(y-v,x-u)*4/Math.PI)+8)%8]+' ':'')+p.name
   b.title=p.name+' · '+(meet.status(p)||meet.zone(p))+' · '+distance(p.to.x,p.to.z)
  }
  for(let b of [...pins.children]){
   if(!keep.has(b.id)){b.remove();continue}
   if(b.classList.contains('place30')){
    let x=parseFloat(b.style.left),y=parseFloat(b.style.top)
    if(used.some(([u,v,r])=>Math.abs(u-x)<r+18&&Math.abs(v-y)<(r===32?27:42))){
     let alt=y-47
     if(used.every(([u,v,r])=>Math.abs(u-x)>r+18||Math.abs(v-alt)>41))b.style.top=alt+'px'
     else b.hidden=true
    }
   }
  }
  side()
 }
 function animate(){if($('veil').hidden||!view.isConnected)return;render();requestAnimationFrame(animate)}
 animate()
}

// Progression sur le calendrier de la vallée. Les missions ne demandent aucun combat.
const guild65=(()=>{
 const jobs=['Bûcheronnage','Fouilles','Extraction','Pêche','Jardinage']
 const badges=['Feuille d’ambre','Écaille de jade','Quartz rose','Étoile de givre']
 const colors=['#ffc463','#7fd9b2','#ff9e99','#99ccf5']
 const days=()=>Math.floor(day()/7)
 function book(){
  let b=S.guild65??={path:{},changed:{},friends:{},album:[]}
  if(b.week!==days()){b.week=days();b.done=false;b.craft=0;b.orders=0;b.dug=false}
  return b
 }
 function stamp(i,size=48){
  return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 64 64" aria-hidden="true"><path fill="#28705b" d="M17 29h30l6 33-21-9-21 9Z"/><circle cx="32" cy="27" r="24" fill="#995e37"/><circle cx="32" cy="26" r="21" fill="'+colors[i]+'" stroke="#ffe0a2" stroke-width="4"/><path fill="#fffbe0" stroke="#67472d" stroke-width="1.7" d="'+['M19 39Q13 12 45 12Q46 40 19 39L39 19Z','M12 27Q25 12 39 24L49 16V37L39 29Q23 40 12 27Z','M18 22L26 12H39L47 22L32 41Z M18 22H47 M26 12L32 41L39 12','M32 9L37 21L50 26L37 31L32 43L27 31L14 26L27 21Z'][i]+'"/></svg>'
 }
 function point(){return tools59.gates.find(g=>g.i===2+days()%3)||tools59.gates.find(g=>g.i>=2)}
 function isSite(i){return point()?.i===i&&!book().dug}
 function dig(i){if(isSite(i)){book().dug=true;return true}return false}
 function guide(){
  const p=point()
  if(!p||book().dug)return
  if(rowing48||flight18||visit33||run17||battle||tools59.busy)return msg('Reviens à pied dans la vallée.')
  if(room<0&&isle18(pos.x,pos.z)!==-1)return msg('Reviens sur l’île principale.')
  closeUI();if(room>=0)leave()
  if(ride)bicycle()
  tools59.equip(2)
  go(p.x,p.z,{x:p.x,z:p.z,r:1.04,name55:'Fouille de la semaine',fn(){msg('Croix dorée · utilise la pelle ici')}})
 }
 function claim(w){
  let b=book()
  if(w!==days()||b.done||!b.dug||b.craft<2||b.orders<2)return false
  b.done=true;S.money+=45
  if(!b.album.includes(w%4))b.album.push(w%4)
  atelier60.xp(1,12);save();barUpdate();return true
 }
 function weekly(){
  handlers=[]
  const b=book(),w=days(),i=w%4,p=point(),left=7-day()%7
  const line=(icon,title,sub,done,action)=>'<div class="line60"><i>'+icon+'</i><div><b>'+title+'</b><small>'+sub+'</small></div>'+(done?'<strong>✓ Fait</strong>':action)+'</div>'
  let body=line(tools59.icon(2),'La croix dorée',['Près des berges du sud-est','Au nord-est, vers les hauteurs','Dans le pré au sud-ouest'][p?.i-2]||'Sur la grande île',b.dug,btn('Me guider',guide,'go60'))
   +line(supply('Planche'),'Fabriquer à l’atelier',Math.min(b.craft,2)+' / 2 objets · recettes au choix',b.craft>=2,btn('Recettes',()=>atelier60.open(1)))
   +line(supply('Tisane'),'Livrer les commandes',Math.min(b.orders,2)+' / 2 commandes des Deux Rives',b.orders>=2,btn('Commandes',()=>atelier60.open()))
  const ready=b.dug&&b.craft>=2&&b.orders>=2
  body+='<div class="prize65">'+stamp(i,56)+'<div><b>'+badges[i]+'</b><br>45 pièces · 12 XP de fouilles</div>'+(b.done?'<strong>✓ Reçu</strong>':ready?btn('Récupérer',()=>{claim(w);weekly()},'green'):'')+'</div>'
  body+='<p>Collection des saisons · '+b.album.length+'/4</p><div class="album65">'+badges.map((n,j)=>'<div class="'+(b.album.includes(j)?'':'missing65')+'">'+stamp(j,44)+'<br>'+n+'</div>').join('')+'</div>'
  show('','<div class="banner60"><small>'+seasons[season()].toUpperCase()+' · SEMAINE '+(w+1)+'</small><h2>Les trésors de la vallée</h2><span>'+(left===1?'Dernier jour · avant minuit':left+' jours de jeu, aujourd’hui inclus')+'</span></div><p>Termine ces trois missions et récupère ton insigne avant le changement de saison. Les insignes reviennent chaque année.</p>'+body+'<div class="links65">'+btn('‹ Journal',()=>journal61())+btn('Métiers',()=>atelier60.open(2))+'</div>','atelier60 week65')
 }
 function bonus(job){return book().path[job]==='local'?6:0}
 function trade(k){
  const job=['Bois Planche','Amulette','Cristal','Poisson Brochette','Carotte Menthe Morille Tisane'].findIndex(s=>s.split(' ').includes(k))
  return job>=0&&book().path[job]==='trade'?1:0
 }
 function path(job,k){
  const b=book()
  if(!['trade','local'].includes(k)||!jobs[job]||atelier60.level(job)<2||b.changed[job]===days()||b.path[job]===k)return false
  b.changed[job]=days();b.path[job]=k;save();return true
 }
 function forge(){
  handlers=[]
  const b=book()
  let cards=jobs.map((n,j)=>{
   const lv=atelier60.level(j),fixed=b.changed[j]===days()
   const button=(key,t)=>b.path[j]===key?'<strong>✓ '+t+'</strong>':fixed?'':btn(t,()=>{path(j,key);forge()})
   return '<div class="line60"><i>'+tools59.icon(j+1)+'</i><div><b>'+n+' · niv. '+lv+'</b><small>'+['Bois et planches','Amulettes','Cristaux','Poissons et brochettes','Carottes, menthe, morilles et tisanes'][j]+'</small><div class="paths65">'+(lv<2?'Disponible au niveau 2':button('local','Entraide')+button('trade','Commerce'))+'</div></div></div>'
  }).join('')
  show('','<div class="banner60"><small>DEUX RIVES · SPÉCIALITÉS</small><h2>La forge de Maëlle</h2><span>★ '+atelier60.data().rep+' de réputation</span></div><p>Entraide rapporte 6 pièces par commande du métier. Commerce ajoute 1 pièce par objet vendu parmi ceux indiqués. Tu peux changer de spécialité une fois par semaine, pour chaque métier.</p>'+cards+'<div class="links65">'+btn('Améliorer mes outils',()=>atelier60.open(2),'green')+btn('Semaine',weekly)+'</div>','atelier60')
 }
 function rep(name){return book().friends[name]||0}
 function thanks(name){const b=book();b.friends[name]=rep(name)+1}
 return {book,bonus,trade,rep,thanks,weekly,forge,path,point,guide,claim,dig,isSite}
})()


// Décor de proximité. Générateurs indépendants des tirages de la partie.
function enclos66(x,z,mail,j){
 const g=group(world,x,.024,z),rail=['#9d5736','#805434','#996044','#85563f'][j],paint=['#ffe9b7','#e8f1db','#fae2ad','#f4e3bf'][j]
 const post=(u,v,tall)=>{
  let h=tall?.86:.64+.04*Math.cos(u*6+v)
  B(g,paint,u,h/2,v,.153,h,.145)
  B(g,rail,u,h-.04,v,.18,.077,.176)
  K(g,'#d49553',u,h+.063,v,.201,.154,.201)
  if(tall)O(g,'#ffcb71',u,.52,v+.081,.062,.062,.046)
 }
 for(let s of [-1,1]){
  const end=s===mail?2.36:2.9
  for(let n=0;n<5;n++)post(s*(1.28+n*(end-1.28)/4),2.67,!n||n===4)
  for(let h of [.26,.51])B(g,rail,s*(1.28+end)/2,h,2.589,end-1.2,.094,.084)
  // Les retours restent dans le prolongement de la façade. Chaque travée est vérifiée séparément.
  let u=x+s*3.04,v=z+2.24
  if(!clearLane30(u,v,.086,.32,.1)||!verge49(u,v,.38))continue
  post(u-x,2.25,true)
  for(let k=0;k<6;k++){
   let start=2.25-k*.78,mid=z+start-.39
   if(!clearLane30(u,mid,.096,.4,.15)||!verge49(u,mid,.56)||!free(u,mid)||world48.timber59.some(([a,b])=>Math.hypot(u-a,mid-b)<1.07)||tools59.gates.some(p=>dist(u,mid,p.x,p.z)<1.92))break
   post(u-x,start-.78,k%2===1)
   for(let h of [.25,.5])B(g,rail,u-x,h,start-.39,.099,.098,.81)
   block(u,mid,.16,.78)
   if(!(k%2)){
    L(g,'#487e48',u-x+s*.13,.26,start-.4,.42,.49,.62)
    for(let n=0;n<3;n++)O(g,n===0?'#ffe6a1':'#fff4d7',u-x+s*.24,.44+.06*Math.sin(n*3),start-.53+n*.153,.135,.12,.143)
   }
  }
 }
 batch(g)
}
function inside66(a,f,i,t){
 if(i<0||i>10)return
 const accents=['#d57957','#459877','#d99448','#b95031','#315848','#317786','#ae7551','#8d4a39','#478550','#b34b33','#427872']
 const ink=accents[i],brass='#d69a4e',darkWood='#72412d'
 // Aucune décoration ajoutée sur les surfaces de placement du joueur.
 if(i!==0){
  for(let s of [-1,1]){
   const x=s*5.57
   B(f,darkWood,x,1.51,-4.17,.23,3.04,.22)
   B(f,brass,x,2.89,-4.17,.31,.095,.34)
   for(let j=0;j<3;j++)B(f,ink,s*5.72,.35+.35*j,-1.34,.073,.064,5.52)
  }
  B(f,darkWood,0,3,-4.07,11.38,.175,.21)
 }
 if(![1,6,8].includes(i)){
  for(let s of [-1,1]){
   const x=s*1.72
   B(f,brass,x,.66,-2.16,.045,1.01,.04)
   B(f,darkWood,x,.2,-2.13,.14,.12,.13)
  }
  for(let h of [.21,1])B(f,brass,0,h,-2.146,3.5,.04,.05)
 }
 if([1,2,3,4,5,7].includes(i)){
  for(let s of [-1,1]){
   let x=s*1.54
   C(f,darkWood,x,2.96,-2.43,.033,.67,.033)
   K(f,ink,x,2.61,-2.43,.64,.317,.64)
   C(f,brass,x,2.47,-2.43,.65,.051,.65)
   O(f,'#fff6b8',x,2.435,-2.43,.31,.209,.31)
  }
 }
 if(i===3||i===7||i===2||i===4){
  const c=document.createElement('canvas');c.width=640;c.height=154
  let ctx=c.getContext('2d')
  ctx.fillStyle='#214942';ctx.fillRect(0,0,640,154)
  ctx.strokeStyle='#e7bb72';ctx.lineWidth=4;ctx.strokeRect(9,9,622,136)
  ctx.fillStyle='#fff4cc';ctx.font='bold 64px Georgia';ctx.textAlign='center'
  ctx.fillText(({2:'Épicerie',3:'Café du pré',4:'Bibliothèque',7:'Auberge'})[i],320,97)
  ctx.fillStyle='#ffd07e'
  for(let s of [-1,1]){ctx.save();ctx.translate(320+s*257,77);ctx.rotate(.785);ctx.fillRect(-13,-13,26,26);ctx.restore()}
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  B(f,darkWood,0,2.53,-4.14,3.82,.97,.16)
  const plaque=new T.Mesh(new T.PlaneGeometry(3.71,.89),new T.MeshBasicMaterial({map:tex}))
  plaque.position.set(0,2.53,-4.049);a.add(plaque)
 }
 if(i===3){
  for(let s of [-1,1]){
   if(s===1)for(let n=0;n<3;n++)C(f,'#ffe7b0',.86,1.336+n*.06,-2.57,.54,.057,.54)
   let x=s*3.91
   C(f,'#73a799',x-.39,1.28,.46,.21,.34,.21)
   for(let n=-1;n<=1;n++){
    stem50(f,'#58874b',[x-.39,1.39,.46],[x-.39+n*.15,1.69-.08*n*n,.46],.025)
    O(f,n?'#ffe6b5':'#f69177',x-.39+n*.15,1.69-.08*n*n,.46,.164,.158,.155)
   }
  }
  O(f,'#417974',1.45,1.55,-2.68,.56,.47,.54)
  C(f,brass,1.45,1.77,-2.68,.32,.073,.32)
  O(f,brass,1.45,1.84,-2.68,.103,.11,.103)
  stem50(f,'#417974',[1.61,1.52,-2.68],[1.92,1.74,-2.68],.123)
  const handle=new T.Mesh(new T.TorusGeometry(.148,.034,6,14),mats['#417974']);handle.position.set(1.165,1.562,-2.68);f.add(handle)
 }
}
function window66(f,x){
 const mat=new T.MeshBasicMaterial({color:'#fff8cf'})
 const c=document.createElement('canvas');c.width=256;c.height=208
 const g=c.getContext('2d'),tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;mat.map=tex
 let state=-1
 function paint(){
  let h=S.clock%1440/60,night=h<6||h>=19
  let key=season()*2+Number(night)
  if(state===key)return;state=key
  let sky=g.createLinearGradient(0,0,0,208)
  sky.addColorStop(0,night?'#19284b':'#7fcfe5');sky.addColorStop(1,night?'#716689':'#fff6d2')
  g.fillStyle=sky;g.fillRect(0,0,256,208)
  g.fillStyle='#fff0bb';g.beginPath();g.arc(x<0?65:182,48,20,0,7);g.fill()
  for(let n=0;n<3;n++){
   g.fillStyle=night?['#394565','#243956','#182f40'][n]:['#93bcad','#7fa451',['#46885c','#44816a','#be6938','#ddeaf5'][season()]][n]
   g.beginPath();g.moveTo(-2,210)
   for(let u=-2;u<260;u+=2)g.lineTo(u,106+n*34+23*Math.sin(u*.019+x+n*3))
   g.lineTo(259,210);g.fill()
  }
  for(let j=0;j<5;j++){
   let u=30+j*59,y=103+24*Math.sin(j+2*x)
   g.beginPath();g.moveTo(u,y);g.lineTo(u-27,190);g.lineTo(u+27,190);g.fill()
  }
  tex.needsUpdate=true
 }
 paint();const pane=new T.Mesh(new T.PlaneGeometry(2.31,1.94),mat)
 pane.position.set(x,1.88,-3.996);pane.onBeforeRender=paint;f.parent.add(pane)
 for(let s of [-1,1]){
  B(f,'#ffe5af',x+s*1.13,1.83,-3.708,.43,.115,.087)
  O(f,'#bb7842',x+s*1.13,1.83,-3.64,.11,.11,.08)
 }
 B(f,'#9b6244',x,.809,-3.932,2.73,.125,.51)
}

let haut76=false,grenier76=null
function decor76(){return haut76&&!visit33?(S.etage76??=[]):home33().decor}
function atelier76(){
 if(visit33||room!==0)return
 handlers=[]
 const rows=stock33.map(([nom,prix],j)=>{
  let id=start33+j,n=2+Math.floor(prix/8),cr=j%2?0:1,ok=owned33(id)
  return '<div class="card33">'+btn('<img src="'+render33(id)+'"><b>'+nom+'</b><small>'+(ok?'Placer':n+' bois'+(cr?' · 1 cristal':''))+'</small>',()=>{
   if(owned33(id))return startPlace33(id,-1)
   if(!(S.bag.Bois>=n)||cr&&!(S.bag.Cristal>=1))return msg('Il manque des matériaux.')
   S.bag.Bois-=n;if(cr)S.bag.Cristal--; (S.shop33??=[]).push(id);S.crafted=true;save();atelier76()
  },'piece33')+'</div>'
 }).join('')
 show('Ébénisterie','<p>Fabrique un modèle pour le placer à volonté sur tes deux niveaux.</p><b>'+S.bag.Bois+' bois · '+S.bag.Cristal+' cristaux</b><div class="grid33">'+rows+'</div>'+btn('Catalogue',()=>catalog33()),'studio33')
}
function chantier76(){
 if(visit33||room!==0)return
 if(S.etage76)return changer76(!haut76)
 handlers=[]
 if(!S.large)return show('Projet de combles','<p>Commence par agrandir la maison pour 90 pièces. Les combles demandent ensuite 8 bois et 2 cristaux.</p>'+btn('Agrandir · 90 pièces',enlarge,'green')+btn('Retour',()=>catalog33()))
 show('Aménager les combles','<p>Un étage privatif sous les poutres. Mobilier indépendant, réserve commune.</p><p>Bois '+S.bag.Bois+'/8 · Cristaux '+S.bag.Cristal+'/2</p>'+btn('Construire',()=>{
  if(S.etage76)return
  if(!(S.bag.Bois>=8&&S.bag.Cristal>=2))return msg('Il faut 8 bois et 2 cristaux.')
  S.bag.Bois-=8;S.bag.Cristal-=2;S.etage76=[];save();changer76(true)
 },'green')+btn('Retour',()=>catalog33()))
}
function combles76(){
 const root=group(scene),a=group(root),poutre='#724633'
 B(a,poutre,0,-.19,0,17,.31,9)
 for(let j=0;j<20;j++)B(a,['#d39861','#deaa76','#e9b880'][j%3],0,-.057,j*.45-4.25,16.9,.104,.438)
 B(a,'#87a694',0,1.68,-4.37,17,3.54,.22)
 for(let x of [-7.9,-4,0,4,7.9])B(a,poutre,x,1.68,-4.2,.22,3.59,.23)
 for(let y of [.23,3.17])B(a,poutre,0,y,-4.19,17,.21,.23)
 for(let x of [-6,-2,2,6]){
  B(a,cream,x,1.98,-4.14,2.13,1.91,.21)
  B(a,'#9bdbeb',x,1.98,-4,1.83,1.66,.08)
  B(a,cream,x,1.98,-3.93,.085,1.71,.12);B(a,cream,x,1.98,-3.92,1.83,.083,.12)
  B(a,poutre,x,.98,-4,2.27,.14,.46)
  for(let s of [-1,1])B(a,'#d77b53',x+s*1.14,1.94,-3.91,.42,2.1,.24).rotation.z=.08*s
 }
 for(let s of [-1,1]){
  B(a,'#bc7954',s*8.27,.48,0,.24,.98,8.9)
  B(a,poutre,s*8.27,1,0,.36,.15,8.9)
  for(let j=0;j<4;j++)B(a,poutre,s*7.65,1.8,2*j-3,.21,2.32,.19).rotation.z=s*.74
  for(let j=0;j<5;j++)B(a,poutre,s*.85,.35,3.31+j*.21,.092,.7,.095)
  B(a,gold,s*.85,.74,3.72,.13,.09,1.04)
 }
 for(let j=0;j<5;j++)B(a,j%2?'#724336':'#a66a49',0,.024,3.21+j*.23,1.6,.04,.22)
 C(a,'#34756a',0,.012,.35,3.6,.024,3.6);C(a,'#ffc471',0,.028,.35,3.14,.017,3.14);C(a,'#478576',0,.04,.35,2.94,.014,2.94)
 batch(a);texturize(a);return root
}
function changer76(haut,depart=false){
 if(room!==0||visit33||haut&&!S.etage76||haut===haut76)return
 if(placing)cancel33()
 stand();target=null;near=null;keys={};previous33=null;haut76=haut
 if(!grenier76)grenier76=combles76()
 rooms[0].visible=!haut;grenier76.visible=haut
 indoor=haut?grenier76:rooms[0];indoor.add(furnishings)
 pos.set(0,0,2.02);furniture();gridCache.clear();links.clear();follow()
 if(!depart){closeUI();barUpdate();msg(haut?'Les combles':'Rez-de-chaussée');note(580,.2)}
}
function coffre76(){
 if(visit33||room!==0)return
 const box=S.chest??={}
 handlers=[]
 function transfer(k,depart,arrive,n){
  const q=Math.min(n,depart[k]||0);if(q<1)return
  depart[k]-=q;arrive[k]=(arrive[k]||0)+q;save();barUpdate();coffre76()
 }
 const list=Object.keys(supplies).filter(k=>S.bag[k]||box[k]).map(k=>{
  const section=(a,b,l)=>a[k]?btn(l+' 1',()=>transfer(k,a,b,1))+(a[k]>1?btn('Tout',()=>transfer(k,a,b,Infinity)):''):''
  return '<div class="stock76">'+supply(k)+'<span><b>'+k+'</b><br>Sac '+(S.bag[k]||0)+' · Coffre '+(box[k]||0)+'</span><div>'+section(S.bag,box,'Déposer')+section(box,S.bag,'Prendre')+'</div></div>'
 }).join('')
 show('Mon coffre',list+btn('Retour',()=>catalog33()),'coffre76')
}
function jardin76(a,id){
 if(id===6){
  for(let j=-4;j<=4;j++)B(a,j%2?'#ae623d':'#cc8857',0,.07,j*.24,2.93,.14,.229)
  for(let s of [-1,1]){
   C(a,wood,s*1.32,1.02,-.94,.15,2.02,.15)
   for(let j=0;j<6;j++){let v=j/6;O(a,j%2?cream:gold,s*(1.32-v*1.32),1.96-.3*Math.sin(v*1.57),-.94,.14,.19,.14)}
   B(a,wood,s*.66,1.93,-.94,1.37,.043,.049).rotation.z=s*.21
  }
 }
 if(id===7){
  C(a,'#508c92',0,.086,0,2.31,.17,2.31)
  for(let j=0;j<15;j++){let q=j*Math.PI*2/15;L(a,j%2?'#887c72':'#a79986',1.14*Math.sin(q),.13,1.14*Math.cos(q),.52,.38,.49)}
  for(let j=0;j<3;j++){C(a,'#65aa61',.57-j*.42,.187,j*.34-.48,.55,.033,.5)}
  for(let j=0;j<6;j++)O(a,'#ffb3c8',.59+.098*Math.sin(j),.25,-.48+.098*Math.cos(j),.15,.095,.15)
 }
}

// Les duels partagés conservent les trois éléments connus du serveur.
// Symboles des huit éléments, dessinés pour rester lisibles à toute taille.
const glyphes110=['<path d="M20.500 3.500C10 3 3.500 8 4 16.500l-1.300 3.300 1.700.8 1.300-2.600C14 19.500 21 14 20.500 3.500ZM8 15.500q3-5 8-7.500-6 4-8 7.500Z" fill-rule="evenodd"/>','<path d="M13 2c.8 4-4.800 5.800-6.300 10.200C5.200 16.800 8.200 22 12.300 22c4.200 0 7.200-3.200 7.200-7.300 0-2.800-1.500-4.700-2.400-6.200-.5 1.500-1.200 2.300-2.300 2.800C15.600 7.600 15.300 4 13 2Zm-.7 18c-2 0-3.300-1.400-3.300-3.200 0-2 1.700-3 2.600-4.600 1.700 1.400 4 2.700 4 4.800 0 1.700-1.400 3-3.300 3Z" fill-rule="evenodd"/>','<path d="M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Zm-3.500 13.500c.2 2 1.500 3.200 3.300 3.400l-.2 1.400c-2.700-.2-4.500-2-4.600-4.700Z" fill-rule="evenodd"/>','<path d="M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9.500 3.500 12 6l2.500-2.500M9.500 20.500 12 18l2.500 2.500M3.500 10.500 7 9.200 6.200 5.500M20.500 13.500 17 14.800l.8 3.700M20.500 10.500 17 9.200l.8-3.700M3.500 13.500 7 14.800l-.8 3.700" fill="none" stroke="currentColor" stroke-width="2.100" stroke-linecap="round" stroke-linejoin="round"/>','<path d="M14 1.500 4.500 13.500h6L8.500 22.500 19.500 9.500h-6.300Z"/>','<path d="m7 4 9-1 6 8-4 9-10 1-6-8Zm1.700 2L5 12.500l4.500-.5L14.500 5.300Z" fill-rule="evenodd"/>','<path d="M20.500 14.500A9.200 9.200 0 0 1 9.300 3.300a9.300 9.300 0 1 0 11.200 11.200Z"/><path d="m17 3 .9 2.300 2.300.9-2.300.9L17 9.400l-.9-2.300-2.300-.9 2.300-.9Z"/>','<circle cx="12" cy="12" r="4.700"/><path d="M12 1.800v3M12 19.200v3M1.800 12h3M19.200 12h3M4.800 4.800l2.100 2.100M17.100 17.100l2.100 2.100M4.800 19.200l2.100-2.100M17.100 6.900l2.100-2.100" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round"/>'].map(p=>'<svg class="el110" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>')
const signes110={etoile:'<path d="M12 1.500 14.700 9.300 22.500 12l-7.800 2.700L12 22.500l-2.700-7.800L1.500 12l7.800-2.700Z"/>',bouclier:'<path d="M12 1.500 21 4.700V11c0 5.700-3.700 9.500-9 11.500C6.700 20.500 3 16.700 3 11V4.700Zm0 3.400L6 7v4c0 3.800 2.200 6.500 6 8.200Z" fill-rule="evenodd"/>',epees:'<path d="m3 2 10.500 10.500-2 2L2 5V2ZM21 2v3L9.800 16.200l2 2-1.700 1.700-2.400-2.400-3.600 3.700-1.900-1.900 3.700-3.600-2.400-2.400 1.700-1.700 2 2L18 2ZM14.200 14.800l1.700-1.700.9.900 2-2 1.700 1.700-2.400 2.400 3.700 3.600-1.900 1.900-3.600-3.700-2.400 2.400-1.700-1.700 2-2Z"/>',impact:'<path d="m12 0 2.300 6.600L20.500 3.500l-3.100 6.200L24 12l-6.600 2.300 3.100 6.200-6.200-3.100L12 24l-2.300-6.600-6.200 3.100 3.100-6.200L0 12l6.600-2.300-3.100-6.200 6.200 3.100Z"/>',comete:'<path d="M22 2 11 7.500A7.300 7.300 0 1 0 16.500 13ZM8.800 11.400a3.800 3.800 0 1 1 0 7.600 3.800 3.800 0 0 1 0-7.600Z" fill-rule="evenodd"/>',croix:'<path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z"/>',danger:'<path d="M12 1.500 23.500 22H.5ZM10.700 9l.5 6.500h1.600l.5-6.500ZM12 17a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3Z" fill-rule="evenodd"/>'};for(let k in signes110)signes110[k]='<svg class="el110" viewBox="0 0 24 24" aria-hidden="true">'+signes110[k]+'</svg>'
const arts74=(()=>{
 const noms=['Feuille','Feu','Eau','Glace','Foudre','Roche','Ombre','Lumière'],signes=glyphes110
 const ids=[0,1,2,7,1,2,0,7,2,0,6,2,7,1,3,6,4,2,0,1,3,7,1,2,0,1,7,0,5,2,0,1,3,6,5,4,6,5,4,6,2,7,5,2,0,1,7,4,0,3,6,2,5,6,7]
 const fort=[[2,5],[0,3],[1,5],[0,4],[2,6],[4,7],[3,1],[6,3]]
 const mal=['Poison','Brûlure','Sommeil','Gel','Paralysie'],eff=[0,1,2,3,4,4,0,2]
 const pass=['Sève · Garde rend 3 PV de plus','Fournaise · +3 sous la moitié des PV','Marée · Garde purge les altérations','Givre · immunité au gel','Étincelle · critique à 20 %','Carapace · −2 dégâts reçus','Voile · immunité au poison','Aurore · +1 PV par attaque']
 const listes=[
 ['Fouet-liane','Pollen vif','Dards verts','Valse des feuilles','Racines vives','Ronce royale','Forêt ancienne'],
 ['Braise','Flambée','Morsure ardente','Pluie de cendres','Lance de suie','Feu solaire','Éruption'],
 ['Bulle','Cascade','Écume','Rêve de pluie','Courant vif','Récif','Raz de marée'],
 ['Grelon','Bourrasque','Aiguille froide','Miroir polaire','Frimas','Avalanche','Blizzard'],
 ['Arc vif','Tonnerre','Éclair double','Champ statique','Étincelle bleue','Orbe chargé','Tempête ionique'],
 ['Galet','Éboulement','Frappe de silex','Prisme de jade','Marteau de quartz','Faille','Séisme'],
 ['Brume','Nuit noire','Griffe lunaire','Venin nocturne','Croc obscur','Crépuscule','Éclipse'],
 ['Rayon','Halo','Aube rose','Berceuse','Comète','Aurore boréale','Supernova']]
 const commun=['Charge','Élan','Coup de tête','Ruée']
 // 0.97 · Une technique signature par espèce : nom, force, effet.
 const dons={vol:'soigne',brise:'perce les défenses',fin:'+6 si PV ≤ ½',ecran:'bouclier',baume:'+6 PV',sort:'altération sûre',peur:'affaiblit',eveil:'critique fréquent',pur:'purifie',vif:'recharge rapide'}
 const signature=[
  ['Étreinte de ronces',12,'vol'],['Queue de comète',15,'eveil'],['Perle rebondie',12,'vif'],['Câlin éclatant',11,'baume'],['Mèche folle',13,'sort'],['Sieste de mousse',11,'sort'],['Trèfle chanceux',12,'eveil'],['Zénith',16,'brise'],['Écrin de nacre',12,'ecran'],['Mille épines',13,'fin'],
  ['Feu de lune',13,'peur'],['Averse surprise',12,'vif'],['Vœu d’étoile',12,'baume'],['Tapis de braises',12,'sort'],['Boule de neige',14,'fin'],['Spores rêveuses',12,'sort'],['Ambre foudroyant',15,'brise'],['Ressac',13,'vol'],['Plume de sève',12,'vif'],['Piqué ardent',15,'fin'],
  ['Aile de givre',12,'sort'],['Pollen doré',12,'pur'],['Feu follet',13,''],['Perle de soin',13,''],['Ronce douce',13,''],['Tison vengeur',14,'fin'],['Reflet d’opale',12,'ecran'],['Panache de fougère',12,'vif'],['Caramel brûlant',14,'peur'],['Bulle de brume',12,'pur'],
  ['Pluie de coques',14,'brise'],['Battement solaire',14,'eveil'],['Frisson pur',12,'sort'],['Patte feutrée',13,'peur'],['Éclat de rubis',15,'eveil'],['Coup d’orage',14,'brise'],['Berceuse lunaire',11,'sort'],['Tourbillon de sable',13,'peur'],['Onde bleue',13,'vif'],['Rosée de minuit',12,'vol'],
  ['Vague farceuse',12,'vif'],['Lanterne des flots',12,'baume'],['Coquille d’acier',12,'ecran'],['Huit bras',14,'eveil'],['Lait de coco',11,'baume'],['Nuage d’épices',13,'sort'],['Étoile du large',13,'pur'],['Dard électrique',13,'sort'],['Filet d’algues',12,'peur'],['Écume gelée',13,'brise'],
  ['Morsure des fonds',14,'vol'],['Galop marin',13,'vif'],['Cœur de quartz',13,'ecran'],['Chant des abysses',13,'peur'],['Présage doré',14,'eveil']]
 const type=a=>ids[a.i]??0
 function coef(a,b){let x=type(a),y=type(b);return fort[x].includes(y)?1.5:fort[y].includes(x)?.65:1}
 function liste(a){
  const t=type(a)
  return [...commun.map((nom,i)=>({nom,n:i+56,slot:0,lv:1+i*3,p:7+i,fx:-1})),...listes[t].map((nom,i)=>({nom,n:t*7+i,slot:i%2||i===6?2:1,lv:[1,1,3,4,6,8,11][i],p:[7,13,6,11,10,16,19][i],fx:[2,3,6].includes(i)?eff[t]:-1})),...(signature[a.i]?[{nom:signature[a.i][0],n:100+a.i,slot:2,lv:1,p:signature[a.i][1],fx:signature[a.i][2]==='sort'?eff[t]:-1,don:signature[a.i][2],signe:true}]:[])]
 }
 function choisi(a,j){
  let all=liste(a).filter(m=>m.slot===j&&a.l>=m.lv),m=all.find(m=>m.n===a.tech74?.[j])||all.find(m=>m.signe)||all[0]
  if(j===2&&m.n<56&&m.n%7===1&&[22,23,24].includes(a.i))m.nom=['Feu follet','Perle de soin','Ronce douce'][a.i-22]
  return m
 }
 function stage(a,retour){
  handlers=[];let t=type(a)
  let cards=[0,1,2].map(j=>'<h3>'+['Frappe neutre','Technique rapide','Technique puissante'][j]+'</h3><div class="choix74">'+liste(a).filter(m=>m.slot===j).map(m=>btn((m.signe?'★ ':'')+m.nom+'<small>'+(a.l<m.lv?'Niv. '+m.lv:'Force '+m.p+(m.fx>=0?' · '+mal[m.fx]:'')+(m.don?' · '+dons[m.don]:''))+'</small>',()=>{
   if(a.l<m.lv)return msg('Disponible au niveau '+m.lv)
   ;(a.tech74??=[])[j]=m.n;save();stage(a,retour)
  },a.l<m.lv?'gris74':choisi(a,j).n===m.n?'green':'')).join('')+'</div>').join('')
  show(title(a)+' · '+noms[t],'<p>'+pass[t]+'<br>Fort contre '+fort[t].map(i=>noms[i]).join(' et ')+' · Faible contre '+fort.flatMap((v,i)=>v.includes(t)?[noms[i]]:[]).join(', ')+'</p><small>Une technique par ligne. ★ Technique signature, propre à l’espèce. Garde reste disponible. Les altérations ont 45 % de chances de toucher, 25 % contre un gardien. Critique ×1,5.</small>'+cards+btn('Retour à l’équipe',retour,'green'),'arts74')
 }
 function degats(a,e,j){
  const m=choisi(a,j)
  return Math.max(1,Math.round(j?(m.p+a.l*.8)*(m.don==='brise'?Math.max(1,coef(a,e)):coef(a,e)):m.p)+(m.don==='fin'&&e.hp*2<=max(e)?6:0)+(a.evo?3:0)+(type(a)===1&&a.hp*2<max(a)?3:0)-(type(e)===5?2:0))
 }
 function statut(b,a){return b.etats?.get(a)}
 function applique(b,a,m,chance){
  if(m.fx<0||statut(b,a)||!a.hp||type(a)===3&&m.fx===3||type(a)===6&&m.fx===0||dice()>(chance??(b.boss&&a===b.e?.25:.45)))return ''
  ;(b.etats??=new Map()).set(a,{id:m.fx,duree:[3,3,1,1,3][m.fx]})
  return ' · '+mal[m.fx]
 }
 function avant(b,a){
  let q=statut(b,a);if(!q)return false
  let i=q.id,skip=i===2||i===3||i===4&&dice()<.4
  if(i<2)a.hp=Math.max(premiere93(b)&&a===b.e?1:0,a.hp-(i===0?3:2))
  if(!--q.duree)b.etats.delete(a)
  if(skip||!a.hp)b.log=title(a)+' · '+mal[i]+(!a.hp?' · K.O.':' · tour perdu')
  return skip||!a.hp
 }
 function coup(b,a,e,j){
  let m=choisi(a,j),crit=dice()<(m.don==='eveil'?.45:type(a)===4?.2:.09),n=degats(a,e,j)+(j===2?bonus38(b):0)
  if(statut(b,a)?.id===1)n=Math.max(1,n-2)
  if(type(a)===7)a.hp=Math.min(max(a),a.hp+1)
  let def=defense97(b,a,e,m,j),total=Math.max(1,Math.round(n*(crit?1.5:1)*def.k)),bonus=''
  if(m.don==='vol'){let v=Math.min(max(a)-a.hp,Math.round(Math.min(total,e.hp)*.4));a.hp+=v;if(v)bonus=' · +'+v+' PV'}
  if(m.don==='baume'){let v=Math.min(max(a)-a.hp,6);a.hp+=v;if(v)bonus=' · +'+v+' PV'}
  if(m.don==='pur'&&statut(b,a)){b.etats.delete(a);bonus=' · Purifié'}
  if(m.don==='ecran'){b.petal38=true;bonus=' · Bouclier'}
  if(m.don==='peur'){b.mou97=true;bonus=' · Affaibli'}
  b.nom74=m.nom+(crit?' · Critique !':'')+bonus+def.txt+applique(b,e,m,m.don==='sort'?(b.boss?.55:.9):undefined)
  return total
 }
 function skills(b){
  let {a,e,cd}=b,t=type(a)
  return [0,1,2].map(j=>{let m=choisi(a,j);return [j?signes[t]:signes110.impact,m.nom,j===2&&cd?'Recharge · '+cd:Math.round(degats(a,e,j)*(b.asc?.atk||1))+' PV'+(j&&coef(a,e)!==1?(coef(a,e)>1?' · fort':' · faible'):'')+(m.don==='sort'?' · '+mal[m.fx]+' sûr':m.fx>=0?' · '+mal[m.fx]:m.don?' · '+dons[m.don]:''),j?'type36-'+t:'neutral36']}).concat([[signes110.bouclier,'Garde','+'+(t===0?8:5)+' PV · bouclier','guard36']])
 }
 function tour(b,a,e,i){
  if(b.boss&&!b.phase74&&e.hp*2<=max(e)){b.phase74=true;b.etats?.delete(e);b.charging=true;if(e.i===14)b.armure97=true;b.log='Phase 2 · '+title(e)+' se libère. Utilise Garde !';return true}
  let skip=avant(b,e);if(b.boss&&!b.phase74&&e.hp*2<=max(e)){e.hp=Math.max(1,e.hp);return tour(b,a,e,i)}return skip
 }
 function tag(a,b){let s=statut(b,a);return noms[type(a)]+(s?' · '+mal[s.id]+' '+s.duree:'')}
 return {dons,mal,statut,fort,noms,signes,type,liste,choisi,coef,stage,coup,skills,tour,avant,applique,tag,pass}
})()

function pluie76(){
 // Grille stable en coordonnées du monde, sans calcul de matrice par goutte.
 const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1)),a=new Float32Array(112*112*3)
 let seed=48219,rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<a.length;i++)a[i]=rand()
 g.setAttribute('grain',new T.InstancedBufferAttribute(a,3));g.instanceCount=0
 const u={temps:{value:0},centre:{value:new T.Vector2()},pas:{value:1},taille:{value:1},cote:{value:56},neige:{value:0},force:{value:0}}
 let m=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,uniforms:u,vertexShader:`
 attribute vec3 grain;
 uniform vec2 centre;
 uniform float temps,pas,taille,cote,neige;
 varying float op;
 void main(){
 float id=float(gl_InstanceID);
 vec2 grid=vec2(mod(id,cote),floor(id/cote));
 vec2 xz=centre+mod((grid+grain.xy)*pas-centre+cote*pas*.5,cote*pas)-cote*pas*.5;
 float t=fract(grain.z+temps*mix(.83,.19,neige)*(.9+.21*grain.x));
 float y=11.8-12.*t;
 xz.x+=mix(t*.45,sin(temps+grain.y*38.)*.39,neige);
 vec4 mv=modelViewMatrix*vec4(xz.x,y,xz.y,1.);
 float h=mix(.32,.078,neige)*taille;
 mv.xy+=vec2(position.x*mix(.024,.077,neige)*taille-position.y*h*.13,position.y*h);
 op=(.29+.27*grain.y)*smoothstep(0.,.08,t)*smoothstep(1.,3.,-mv.z);
 gl_Position=projectionMatrix*mv;
 }`,fragmentShader:`varying float op;uniform float force,neige;void main(){gl_FragColor=vec4(mix(vec3(.79,.91,1.),vec3(1.),neige),op*force);}`})
 const v=new T.Mesh(g,m);v.frustumCulled=false;v.renderOrder=7;scene.add(v)
 let w=0,lastSky=-1
 v.update76=(dt)=>{
  let storm=S.sky===2
  if(lastSky!==S.sky){lastSky=S.sky;pause76=performance.now()+140}
  w+=((storm?1:0)-w)*(1-Math.exp(-dt*3.3))
  pluieMix76=w;v.visible=room<0
  if(!v.visible)return
  let radius=battle?15:first?38:Math.max(cam.right*.995+6,cam.top*1.63+13)
  let step=eco63()?1.65:1.19,side=Math.min(112,Math.ceil(radius*2/step))
  u.temps.value=tick;u.centre.value.set(battle?0:pos.x,battle?0:pos.z);u.cote.value=side;u.pas.value=Math.max(step,2*radius/side)
  u.taille.value=first?1:clamp(cam.top/7.6,1,3.8);u.neige.value=season()===3?1:0;u.force.value=battle?w*.53:w
  g.instanceCount=w>.004?side*side:1;pre76=true
 }
 return v
}
let couverture76=0,pluieMix76=0,pause76=0,pre76=false,dernierSol76=-1


const opts={focus34:.86,contact34:true,water:true,shadows:true,sensitivity:1,volume:.7,quality:1,musique99:.7};try{Object.assign(opts,JSON.parse(localStorage.getItem('mossy-pref')||'{}'))}catch{}
const coarse63=matchMedia('(pointer:coarse)').matches
let lent90=false,scale63=1,frames63=0,since63=0,slow63=0,fast63=0
function mode63(){return opts.profile63||'auto'}
function eco63(){return mode63()==='eco'}
function ratio63(){
 const d=Math.min(devicePixelRatio,1.5)
 return opts.quality*(eco63()?Math.min(1,d)*.85:mode63()==='auto'?(coarse63?Math.min(d,1.25):Math.min(d,1.5))*scale63:d)
}
function sample63(now){
 if(mode63()!=='auto'||intro||battle||!$('veil').hidden||document.hidden){since63=frames63=0;return}
 if(!since63){since63=now;return}
 frames63++
 if(now-since63<3000)return
 let fps=frames63*1000/(now-since63)
 slow63=fps<24?slow63+1:0;fast63=fps>49?fast63+1:0
 frames63=0;since63=now
 let next=slow63>=2?Math.max(.7,scale63-.15):fast63>=4?Math.min(1,scale63+.15):scale63
 if(slow63>=3&&scale63<=.7&&!lent90){lent90=true;msg('Le jeu rame ? Essaie Paramètres → Graphismes → Léger')}
 if(next!==scale63){scale63=next;fast63=slow63=0;resize()}
}
// Limite d'images par seconde (calme et silence du PC) et compteur facultatif.
let proche110=0,compte110=0,debut110=0
const limite110=()=>opts.limite110??(eco63()?30:0)
function trop110(now){let l=limite110();if(!l)return false;let p=1000/l;if(now<proche110-1.5)return true;proche110=Math.max(proche110+p,now-p);if(proche110<now)proche110=now+p*.5;return false}
function compteur110(now){let d=document.getElementById('ips110');if(!opts.ips110){if(d)d.remove();return}
 if(!d){d=document.createElement('div');d.id='ips110';d.style.cssText='position:fixed;left:168px;top:24px;z-index:3;background:#0f2a25c4;color:#fff4cf;font:700 12px system-ui;padding:3px 10px;border-radius:12px;pointer-events:none';document.body.append(d);debut110=now;compte110=0}
 compte110++;if(now-debut110>=500){d.textContent=Math.round(compte110*1000/(now-debut110))+' images/s';debut110=now;compte110=0}}
// Cinq niveaux de graphismes tout prêts.
const NIVEAUX110={
 auto:['Automatique','S’adapte à ton PC. Le meilleur choix pour commencer.',{profile63:'auto',finition:null,quality:1,shadows:true,water:true,mouvement:true,contact34:true,fx:true}],
 ultra:['Ultra','Tous les effets, tout le temps. Pour une bonne carte graphique.',{profile63:'detail',finition:2,quality:1,shadows:true,water:true,mouvement:true,contact34:true,fx:true}],
 haut:['Élevé','Presque la même image, un peu moins fine et sans flou de mouvement.',{profile63:'detail',finition:2,quality:.8,shadows:true,water:true,mouvement:false,contact34:true,fx:true}],
 moyen:['Moyen','Herbe et lumière allégées, sans reflets dans l’eau.',{profile63:'detail',finition:1,quality:.75,shadows:true,water:false,mouvement:false,contact34:true,fx:true}],
 leger:['Léger','Pour les vieux PC : sans ombres ni reflets, 30 images par seconde.',{profile63:'eco',finition:null,quality:.85,shadows:true,water:true,mouvement:false,contact34:true,fx:true}]}
const niveau110=()=>Object.keys(NIVEAUX110).find(k=>Object.entries(NIVEAUX110[k][2]).every(([a,b])=>(opts[a]??({mouvement:true,fx:true,profile63:'auto'})[a]??null)===b))
function choisirNiveau110(k){
 let n=NIVEAUX110[k][2];msg('Réglage des graphismes…')
 setTimeout(()=>{Object.assign(opts,n);delete opts.limite110;preference('profile63',n.profile63);if(k==='auto')lumiere110.etat.palier=globalThis.modeste110?1:2;fusion110.densite([.25,.5,1][lumiere110.choisi()]);resize();settings();msg('Graphismes : '+NIVEAUX110[k][0])},60)
}
function graph110(){
 let a=niveau110()
 return '<section id="profiles63" class="graph110"><b>Graphismes</b><div role="group" aria-label="Graphismes">'+Object.entries(NIVEAUX110).map(([k,[n]])=>btn(n,()=>choisirNiveau110(k),a===k?'green active63':'').replace('<button ','<button aria-pressed="'+(a===k)+'" ')).join('')+'</div><small>'+(a?NIVEAUX110[a][1]:'Réglages personnalisés.')+'</small></section>'+
 '<div class="row fin110">Images par seconde'+[[0,'Libre'],[60,'60'],[30,'30']].map(([v,n])=>btn(n,()=>{preference('limite110',v);settings()},limite110()===v?'green':'')).join('')+'</div>'+
 '<div class="row fin110">Compteur d’images'+['Non','Oui'].map((n,i)=>btn(n,()=>{preference('ips110',!!i);settings()},!!opts.ips110===!!i?'green':'')).join('')+'</div>'
}
function panel63(){
 const active=mode63()
 const labels={auto:'Auto',detail:'Détail',eco:'Éco'}
 return '<section id="profiles63"><b>Rendu du jeu</b><div role="group" aria-label="Rendu">'+Object.keys(labels).map(k=>btn(labels[k],()=>{preference('profile63',k);settings()},active===k?'green active63':'').replace('<button ','<button aria-pressed="'+(active===k)+'" ')).join('')+'</div><small>'+({auto:coarse63?'La résolution s’adapte toute seule à la fluidité.':'Résolution de l’écran selon le réglage choisi.',eco:'30 images/s maximum, résolution réduite, sans reflets ni ombres dynamiques.',detail:'Résolution stable et effets selon tes réglages.'}[active])+'</small></section>'+
 (touch24?'<div class="row stick63">Joystick'+btn(opts.float63===false?'Fixe':'Dynamique',()=>{preference('float63',opts.float63===false);settings()})+'</div><small>Glisse en bas à gauche pour marcher. Écarte deux doigts pour zoomer en vue de dessus ou à la troisième personne.</small>':'')
}


let intro=false,launch=false,returning=false

const T=THREE,$=s=>document.getElementById(s),R=new T.WebGLRenderer({antialias:true}),cam=new T.OrthographicCamera(-10,10,7,-7,.1,150),scene=new T.Scene(),world=new T.Group(),sun=new T.DirectionalLight(0xffedcd,2.1),sky=new T.HemisphereLight(0xfffaff,0xffddb5,1.8)
document.body.prepend(R.domElement);scene.add(world,sun,sky,sun.target);scene.background=new T.Color('#accfc0')
R.shadowMap.enabled=opts.shadows&&!eco63();R.shadowMap.type=T.PCFShadowMap;sun.shadow.radius=4.8;sun.shadow.normalBias=.027;sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:90});sun.shadow.normalBias=.035;sun.shadow.bias=-.0002
let seed=333,rand=()=>((seed=seed*16807%2147483647)/2147483647),pick=a=>a[Math.floor(rand()*a.length)],dice=Math.random,clamp=(n,a,b)=>Math.max(a,Math.min(n,b)),dist=(x,z,a,b)=>Math.hypot(x-a,z-b)
const box=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,18,12),low=new T.DodecahedronGeometry(.5,0),tube=new T.CylinderGeometry(.5,.5,1,26),cone=new T.CylinderGeometry(.09,.5,1,18),mats={},cream='#fff0c7',wood='#955636',dark='#553636',leaf='#519651',gold='#ffb632',red='#de6044',blue='#4da2ac',white='#fffcde'
function group(p,x=0,y=0,z=0){let a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
function mesh(p,g,c,x,y,z,w,h,d){let a=new T.Mesh(g,typeof c=='string'?mats[c]??=new T.MeshStandardMaterial({color:c,roughness:.92}):c);a.position.set(x,y,z);a.scale.set(w,h,d);p.add(a);a.castShadow=a.receiveShadow=true;return a}
const B=(p,...a)=>mesh(p,box,...a),mini91=new T.SphereGeometry(.5,9,6),O=(p,...a)=>mesh(p,Math.max(a[4],a[5],a[6])<.33?mini91:ball,...a),L=(p,...a)=>mesh(p,low,...a),C=(p,...a)=>mesh(p,tube,...a),K=(p,...a)=>mesh(p,cone,...a)
// Découpage spatial des objets statiques. Conserver les matériaux animés, saisonniers et lumineux.
function batch54(p,size){
 const dynamic=new Set([leaf,'#76b941','#4ea352','#9ac743','#f59883','#539840','#72aa47','#80b54a','#adc849','#377858','#459562','#73b457','#ffdb83'].map(c=>mats[c]))
 const plain=new Set(Object.values(mats).filter(m=>!dynamic.has(m)&&m.roughness===.92&&!m.map&&!m.transparent))
 const base=new T.MeshStandardMaterial({roughness:.92}),bins=new Map()
 p.updateWorldMatrix(true,true)
 const inv=p.matrixWorld.clone().invert()
 p.traverse(o=>{
  if(!o.isMesh)return
  const m=inv.clone().multiply(o.matrixWorld),v=m.elements
  const material=plain.has(o.material)?base:o.material
  const key=[Math.floor(v[12]/size),Math.floor(v[14]/size),o.geometry.id,material.id].join('/')
  if(!bins.has(key))bins.set(key,{geo:o.geometry,material,instances:[]})
  bins.get(key).instances.push([m,o.material.color,o.tree72])
 })
 p.clear()
 for(const {geo,material,instances} of bins.values()){
  const mesh=new T.InstancedMesh(geo,material,instances.length)
  instances.forEach(([m,color,tree],i)=>{if(tree){(mesh.tree72??=[])[i]=tree;tree.parts.push([mesh,i,m])}mesh.setMatrixAt(i,m);if(material===base)mesh.setColorAt(i,color)})
  mesh.castShadow=mesh.receiveShadow=true
  mesh.computeBoundingSphere()
  mesh.boundingSphere.radius+=.35
  p.add(mesh)
 }
}
// Personnages et créatures : mêmes formes, contours lisses.
const lisses110=new Map([[ball,new T.SphereGeometry(.5,22,16)],[mini91,new T.SphereGeometry(.5,14,10)],[tube,new T.CylinderGeometry(.5,.5,1,36)],[cone,new T.CylinderGeometry(.09,.5,1,26)]])
// Un personnage : une seule matière teintée par pièce, et des membres d'un seul bloc.
const blanc110=new T.MeshStandardMaterial({roughness:.92}),blancV110=new T.MeshStandardMaterial({roughness:.92,vertexColors:true}),lisse110=[blanc110,blancV110].map(m=>m.defines.LISSE110=''),sombres110=new Set(['26262d','553636','382538','1b1b22'])
function assembler110(p){
 p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),bins={}
 p.traverse(a=>{if(!a.isMesh)return;let m=a.material,h=m.color?.getHexString(),uni=m.isMeshStandardMaterial&&!m.map&&!m.transparent&&m.roughness===.92&&m.emissive.getHex()===0&&!sombres110.has(h);(bins[a.geometry.id+'-'+(uni?'u':m.id)]??={uni,l:[]}).l.push(a)})
 p.clear()
 for(let {uni,l} of Object.values(bins)){let a=l[0],m=new T.InstancedMesh(a.geometry,uni?blanc110:a.material,l.length);l.forEach((v,i)=>{m.setMatrixAt(i,inv.clone().multiply(v.matrixWorld));if(uni)m.setColorAt(i,v.material.color)});m.castShadow=m.receiveShadow=true;p.add(m)}
}
function membre110(g){
 let l=g.children.filter(o=>o.isMesh);if(l.length<2)return
 let P=[],N=[],K=[],I=[],b=0,v=new T.Vector3(),nm=new T.Matrix3()
 for(let o of l){o.updateMatrix();nm.getNormalMatrix(o.matrix);let a=o.geometry.attributes,c=o.material.color,ix=o.geometry.index
  for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i).applyMatrix4(o.matrix);P.push(v.x,v.y,v.z);v.fromBufferAttribute(a.normal,i).applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);K.push(c.r,c.g,c.b)}
  let n=ix?ix.count:a.position.count;for(let i=0;i<n;i++)I.push(b+(ix?ix.getX(i):i));b+=a.position.count;g.remove(o)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(N,3));geo.setAttribute('color',new T.Float32BufferAttribute(K,3));geo.setIndex(I)
 let m=new T.Mesh(geo,blancV110);m.castShadow=m.receiveShadow=true;g.add(m)
}
const oreille110=new T.SphereGeometry(.5,20,16);{let a=oreille110.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)+.5,k=1-.86*Math.pow(y,2.1)+.12*Math.sin(y*3.14);a.setX(i,a.getX(i)*k);a.setZ(i,a.getZ(i)*(.55+.45*k))}oreille110.computeVertexNormals()}
const sourire110=new T.TorusGeometry(.052,.013,8,14,Math.PI*.86).rotateZ(Math.PI*1.07)
function lisser110(p){p.traverse(a=>{let g=a.isMesh&&lisses110.get(a.geometry);if(g)a.geometry=g});return p}
function batch(p){p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert(),bins={}
p.traverse(a=>{if(a.isMesh)(bins[a.geometry.id+'-'+a.material.id]??=[]).push(a)})
p.clear();for(let list of Object.values(bins)){let a=list[0],m=new T.InstancedMesh(a.geometry,a.material,list.length);list.forEach((v,i)=>m.setMatrixAt(i,inv.clone().multiply(v.matrixWorld)));m.castShadow=m.receiveShadow=true;p.add(m)}}
const names=['Brindoux','Braisou','Gouttille','Pomponche','Flamèchette','Mousselin','Trèflin','Soléo','Nacrelle','Rosépine','Lucignis','Bruinette','Célestelle','Cendrine','Flocoton','Mycélou','Ambroux','Marélys','Plumousse','Flambec','Ondineige','Pistilune','Rousselin','Perlaxol','Florimousse',"Tisonnet","Perlume","Fougri","Caramèche","Nébulle","Pistachelle","Flammillon","Friselis","Moussinet","Rubichou","Pluvette","Lunaflore","Sablutin","Azurille","Tréflune"],types=['Feuille','Feu','Eau'],colors=['#98ce65','#fa8a45','#65c6ea','#f5b5c3','#ef6251','#6fdcc3','#c6b6ff','#ffd456','#8a96ec','#fff1d3','#654e92','#80b8ff','#f4e3ff','#e89867','#e5fbff','#ad84d8','#ffca54','#58caba','#a7df75','#ff9376','#8cdcff','#d8b4ff','#ffb54d','#91daf4','#92dcb0',"#ffac75","#93dcff","#bdd96b","#ffcb7a","#a3eede","#91db8a","#ff9588","#c1efff","#9bd7a6","#ff858e","#a496e8","#d3c4ff","#f7c67d","#69ceec","#a9dc90"]
function architecture(i,a){
let roof=[red,'#359f99',gold,'#d86871','#768bcc',blue,'#995686',red,leaf,red,'#7f99a5'][i]
if(i>=11)return
for(let s of [-1,1]){
maison70(a,i,s,roof);for(let j of [-.79,.79]){
B(a,wood,s*2.51,1.35,j,.13,2.52,.13)}
B(a,wood,s*2.53,1.52,0,.12,1.25,1.23)
B(a,'#ffdb83',s*2.61,1.52,0,.055,1.07,1.02)
B(a,wood,s*2.66,1.52,0,.05,.083,1.05);B(a,wood,s*2.66,1.52,0,.05,1.11,.083)
if(i==0){C(a,wood,s*.88,1.17,2.64,.15,2.3,.15);B(a,cream,s*.88,1.87,2.65,.23,.19,.23)
B(a,leaf,s*2.22,1.55,2.02,.27,1.27,.14)}
if(i==4){
let h=group(a,1.56*s,3.54,.12);B(h,cream,0,0,0,1.03,1.12,1.72);B(h,wood,0,.14,.91,.72,.68,.11);B(h,'#ffdb83',0,.15,.99,.54,.49,.11)
for(let d of [-1,1])B(h,roof,d*.32,.71,0,.84,.16,2.14).rotation.z=-d*.52}
if(i==4||i==9||i==7)B(a,wood,s*1.11,3.22,1.99,.11,1.38,.13).rotation.z=s*.74
if(i==3)for(let j=0;j<4;j++){let u=group(a,s*(.29+j*.56),2.13,2.93);O(u,j%2?gold:white,0,0,0,.16,.17,.16)}
}
if(i==0){B(a,'#9b4431',0,2.38,2.45,2.41,.2,1.65).rotation.x=.17;B(a,wood,0,2.22,3.22,2.46,.17,.16)
for(let j=0;j<5;j++)B(a,roof,j*.47-.94,2.49,2.44,.43,.089,1.62).rotation.x=.17}
if(i==1){B(a,'#359f99',0,2.43,2.33,4.87,.21,1.11);for(let n=-4;n<=4;n++)B(a,cream,n*.5,2.33,2.84,.17,.19,.15)}if(i==10){B(a,wood,0,2.42,2.35,4.78,.19,1.18);for(let n=-5;n<=5;n++)B(a,cream,n*.4,2.73,2.81,.08,.56,.08);B(a,wood,0,3.05,2.84,4.57,.14,.13)}
}
function detailPet(a,i,c,accent){let g=genre105(i)
for(let s of [-1,1]){
O(a,white,s*.211+.016,.541,.444,.021,.022,.021)
if(g==0&&i!==15)O(a,cream,s*.232,1.01,.082,.083,.38,.045).rotation.z=-s*.55
if(g==1&&i!=7)mesh(a,oreille110,'#ffb6a0',s*.312,.913,.07,.21,.37,.12).rotation.z=-s*.33
if(g==2)for(let j=0;j<3;j++)O(a,cream,s*(.322-j*.064),.597+.073*j,.284,.066,.047,.056)
if(g!=2)O(a,c,s*.411,.326,.124,.216,.247,.25)
if(i==0||i==6)O(a,accent,s*.135,.715,.378,.055,.14,.041).rotation.z=s*.85}
O(a,'#ac4751',0,.409,.461,.113,.086,.051);O(a,'#fa8d88',0,.395,.486,.072,.036,.023)
if(g==2)for(let s of [-1,1])O(a,accent,s*.15,.54,-.587,.25,.13,.57).rotation.y=-s*.69
else if(i==3||i==0||i==6||i==9)O(a,cream,0,.39,-.44,.394,.39,.341)
}
function outfit(a,c,q={}){
if(q.sac!==0){B(a,'#79422e',0,.686,-.418,.52,.201,.057);B(a,gold,0,.61,-.459,.124,.13,.057)}
C(a,'#ffd77c',0,.697,0,.565,.104,.503);O(a,red,.091,.66,.243,.149,.124,.094)
for(let s of [-1,1]){B(a,wood,.21*s,.566,.162,.065,.356,.072).rotation.x=-.28
O(a,white,.15*s+.01,1.03,.389,.023,.023,.021);O(a,q.cheveux&&q.cheveux!=='#b9b4ad'?q.cheveux:dark,.16*s,1.105,.368,.115,.03,.032).rotation.z=-s*.07;O(a,'#ffe7c9',.15*s-.021,1,.391,.02,.024,.016)
O(a,q.meche||'#714328',s*.124,1.256,.263,.31,.225,.224)}
mesh(a,sourire110,'#a04a44',0,.906,.388,1,1,1)
if(!q.coiffe||q.coiffe==='classique')for(let k=0;k<5;k++)O(a,white,.333+.069*Math.sin(k*1.257),1.472+.069*Math.cos(k*1.257),.295,.098,.097,.097)
if(!q.coiffe||q.coiffe==='classique')O(a,gold,.333,1.47,.36,.076,.076,.059)}


// 1.4 · Oreilles : 0 longues, 1 pointues, 2 nageoires, 3 rondes, 4 aucune.
const genre105=i=>i<18?i%3:[4,4,4,4,1,2,0,1,4,3,3,4,1,4,1,3,1,0,0,1,3,0,3,2,4,4,4,4,4,2,4,2,2,2,3,2,2][i-18]
// Signes distinctifs, les mêmes que sur les portraits peints.
function signe105(a,i,c,k){
 const S2=f=>{for(let s of [-1,1])f(s)}
 const feu=(x,y,z,h)=>{K(a,'#ee5a26',x,y,z,h*.5,h,h*.5);K(a,'#ffc640',x,y-h*.1,z+h*.09,h*.32,h*.68,h*.32)}
 const cris=(x,y,z,h,rx,rz,col='#a9d8ff')=>{let m=mesh(a,gem90,col,x,y,z,h*.3,h,h*.3);m.rotation.set(rx,0,rz)}
 const nuee=(y,col)=>{for(let [x,z,r] of [[0,0,.42],[-.23,.02,.34],[.23,.02,.34],[0,.17,.32],[0,-.18,.32]])O(a,col,x,y+(x||z?-.05:.04),z,r,r*.78,r)}
 const queue=(col,bout,n=4)=>{for(let j=0;j<n;j++)O(a,j===n-1?bout:col,.1+j*.05,.3+j*.145,-.5-.09*j+(j>2?.06:0),.3-.012*j,.3,.3)}
 const pompon=col=>O(a,col,0,.38,-.47,.4,.4,.36)
 const caudale=col=>S2(s=>O(a,col,0,.5+s*.17,-.62,.1,.42,.34).rotation.x=s*.7)
 const dorsale=(col,n=5,h=.34)=>{for(let j=0;j<n;j++)K(a,col,0,1.02-.09*Math.abs(j-1),.2-j*.17,.1,h-.03*Math.abs(j-1),.2).rotation.x=-.25*j+.2}
 const bois=(x,y,h,col)=>C(a,col,x,y,0,.05,h,.05)
 switch(i){
 case 2:caudale('#3fb0bd');dorsale('#3fb0bd',3,.3);break
 case 8:S2(s=>O(a,'#5f73c9',s*.2,.72,-.72,.4,.1,.24).rotation.z=s*.4);for(let j=0;j<3;j++)O(a,c,0,.42+j*.11,-.46-j*.1,.34-j*.06,.3,.3);break
 case 16:for(let j=0;j<13;j++){let t=j*.4833;O(a,j%2?'#e4532b':'#ff9a2e',.52*Math.sin(t),.54+.49*Math.cos(t),-.1,.26,.44,.16).rotation.z=-t;if(j%2)O(a,'#c93a22',.57*Math.sin(t),.54+.54*Math.cos(t),-.2,.26,.46,.14).rotation.z=-t}queue(c,'#e4532b',4);break
 case 17:caudale('#3956a7');S2(s=>{C(a,'#ff9d8c',s*.15,1.06,0,.07,.34,.07).rotation.z=-s*.35;C(a,'#ff9d8c',s*.27,1.15,0,.055,.22,.055).rotation.z=-s*1;C(a,'#ff9d8c',s*.14,1.2,0,.055,.2,.055).rotation.z=s*.35;O(a,'#ffc0b2',s*.36,1.2,0,.09,.09,.09);O(a,'#ffc0b2',s*.11,1.3,0,.09,.09,.09)});break
 case 22:queue(k,cream);for(let j=-1;j<=1;j++)O(a,['#f0b23c','#ee7a2c','#d8452f'][j+1],j*.1,1.02-Math.abs(j)*.03,.1,.13,.27,.06).rotation.z=-j*.5;break
 case 23:S2(s=>{for(let j=0;j<3;j++){O(a,'#8e78dc',s*.6,.6+j*.13,-.05,.4,.07,.07).rotation.z=s*(j-.6)*.5;for(let l=0;l<3;l++)O(a,'#ff9ec6',s*(.55+l*.1),.6+j*.13+(j-.6)*(.05+l*.05),-.05,.09,.16,.08)}});O(a,'#fff4fb',0,.93,.2,.14,.14,.14);caudale('#6e86e0');break
 case 24:pompon('#6fae5c');for(let j=0;j<7;j++){let t=(j-3)*.42;O(a,leaf,.4*Math.sin(t),.9,.32*Math.cos(t),.19,.13,.17)}for(let [x,col] of [[-.26,'#ff9fbd'],[0,white],[.26,'#f77fa8']]){for(let l=0;l<5;l++)O(a,col,x+.075*Math.sin(l*1.257),.96+.06*Math.cos(l*1.257)-Math.abs(x)*.15,.33-Math.abs(x)*.3,.1,.1,.06);O(a,gold,x,.96-Math.abs(x)*.15,.37-Math.abs(x)*.3,.07,.07,.06)}break
 case 25:queue(k,'#5a2430');feu(.27,.98,-.7,.36);feu(0,1.08,.1,.34);S2(s=>{feu(s*.13,1.03,.1,.24);for(let j=0;j<2;j++)O(a,k,s*.49,.5+j*.15,.06,.07,.05,.3)});break
 case 26:S2(s=>{for(let j=0;j<3;j++){O(a,['#5b55a5','#7c76c9','#a59fe6'][j],s*(.24+j*.07),1.02-j*.06,-.04,.12,.44-.05*j,.09).rotation.z=-s*(.42+j*.3);O(a,j===1?'#b9e8ff':k,s*(.52+j*.07),.46+j*.1,-.14,.2,.46,.16).rotation.z=-s*(1+j*.2)}});for(let j=0;j<7;j++){let t=(j-3)*.36;O(a,'#fff6fb',.46*Math.sin(t),.3,.43*Math.cos(t)+.03,.08,.08,.08)}O(a,'#c9b7ff',0,.9,.29,.12,.17,.08);break
 case 27:for(let j=0;j<11;j++){let t=j*.52,r=.3-.022*j;O(a,j%2?'#79b84c':'#4e8a45',0,.72+r*Math.sin(t-1.6),-.62-r*Math.cos(t-1.6),.13,.13-.005*j,.13)}for(let j=-1;j<=1;j++)O(a,leaf,j*.09,1.04-Math.abs(j)*.03,.04,.11,.3,.06).rotation.z=-j*.5;S2(s=>{for(let j=0;j<3;j++)O(a,k,s*.48,.44+j*.12,-.02-.03*j,.06,.05,.32)});break
 case 28:pompon(k);O(a,'#b0622a',0,.83,-.01,.86,.36,.8);for(let j=0;j<8;j++){let t=j*.785;O(a,'#b0622a',.41*Math.sin(t),.76-(j%3)*.045,.38*Math.cos(t),.17,.2,.15)}O(a,'#e59a62',-.15,.98,.16,.17,.05,.1);S2(s=>O(a,'#ff7a2a',s*.5,.42,.02,.04,.2,.1).rotation.x=.5);break
 case 29:for(let j=0;j<8;j++){let t=j*.785;O(a,j%2?'#a9ecf6':'#e2fcff',.42*Math.sin(t),.16,.38*Math.cos(t),.25,.15,.25);C(a,'#5a9cc8',.32*Math.sin(t),.03,.3*Math.cos(t),.05,.26,.05)}nuee(1.02,'#f7fbff');S2(s=>O(a,'#d9f9ff',s*.66,.86,.05,.12,.12,.12));break
 case 30:O(a,'#5f8a3b',0,.62,-.58,.42,.78,.34);O(a,'#b8d977',0,.7,-.44,.24,.5,.2);O(a,'#dcb67c',0,.9,.02,.74,.44,.7);for(let j=0;j<6;j++)O(a,'#b98f57',.3*Math.sin(j*1.047),.96,.02+.28*Math.cos(j*1.047),.035,.24,.035);C(a,wood,0,1.14,.02,.05,.12,.05);O(a,leaf,.09,1.19,.02,.2,.05,.11).rotation.z=.4;break
 case 31:S2(s=>{O(a,'#c94a3f',s*.68,.76,-.16,.62,.56,.07).rotation.z=s*.35;O(a,'#ffb13b',s*.75,.78,-.12,.28,.28,.06);O(a,dark,s*.75,.78,-.1,.17,.17,.06);O(a,'#ffe9a8',s*.75,.78,-.08,.08,.08,.06);O(a,'#af4543',s*.62,.36,-.18,.42,.4,.07);C(a,k,s*.2,1.1,.05,.04,.38,.04).rotation.z=-s*.5;feu(s*.31,1.32,.05,.16)});for(let j=0;j<9;j++){let t=(j-4)*.34;O(a,'#fff0d8',.45*Math.sin(t),.3,.42*Math.cos(t)+.03,.15,.13,.13)}break
 case 32:cris(0,1.1,.06,.42,0,0);S2(s=>cris(s*.15,1.02,.06,.27,0,-s*.35));for(let j=0;j<6;j++)cris((j%2?1:-1)*.12,.85-j*.12,-.4-.04*j+(j>3?.06:0),.3,-.9-j*.13,0,j%2?'#8fc4f2':'#c4ecff');break
 case 33:pompon('#4d8a63');for(let j=0;j<9;j++){let t=j*.698;O(a,j%2?'#4f9a55':'#6bb35c',.25*Math.sin(t),.94,.23*Math.cos(t),.21,.13,.2)}for(let [x,z,h,col] of [[-.12,.06,.2,'#e2583f'],[.12,.02,.15,'#f0a03c'],[.03,-.16,.12,'#e2583f']]){C(a,cream,x,.98+h/2,z,h*.35,h,h*.35);O(a,col,x,1+h,z,h*1.45,h*.95,h*1.45);for(let l=0;l<4;l++)O(a,white,x+h*.45*Math.sin(l*1.57),1+h*1.3,z+h*.45*Math.cos(l*1.57),h*.25,h*.16,h*.25)}break
 case 34:for(let r=0;r<3;r++)for(let j=0;j<5-r%2;j++){let x=(j-(4-r%2)/2)*.2;cris(x,.94-r*.21,-.24-r*.12,.4,-.75-r*.35,-x*1.5,['#d92b52','#ff6a83','#a81e4a'][(j+r)%3])}cris(0,1.02,.2,.27,.15,0,'#ff3e66');break
 case 35:nuee(1.07,'#dfe5f4');for(let [x,z] of [[-.3,.22],[.3,.24],[.02,.42]])O(a,'#6cc4ef',x,.88,z,.07,.12,.07);B(a,gold,0,.42,-.52,.12,.1,.3).rotation.x=.5;B(a,gold,0,.56,-.7,.12,.1,.32).rotation.x=-.6;B(a,gold,0,.72,-.82,.1,.08,.3).rotation.x=.6;break
 case 36:pompon('#efe6ff');for(let j=0;j<9;j++){let t=-.3+j*.47;O(a,gold,.17*Math.cos(t),1.13+.17*Math.sin(t),.08,.045+.055*Math.sin(j*.39),.1,.06)}S2(s=>{for(let l=0;l<5;l++)O(a,s<0?white:'#f3c8ff',s*.27+.07*Math.sin(l*1.257),.89+.05*Math.cos(l*1.257),.27,.09,.09,.06);O(a,gold,s*.27,.89,.3,.06,.06,.05)});break
 case 37:queue(c,k);S2(s=>{K(a,k,s*.42,1.12,0,.2,.32,.15).rotation.z=-s*.35;for(let j=0;j<3;j++)O(a,'#c8743c',s*.49,.36+j*.13,-.02,.05,.04,.32)});for(let j=0;j<8;j++)O(a,'#ff9d2e',.13*Math.sin(j*.785),.9+.12*Math.cos(j*.785),.29,.07,.07,.05);O(a,gold,0,.9,.3,.18,.18,.08);O(a,'#35b3a4',0,.9,.34,.09,.09,.06);break
 case 38:C(a,k,0,.34,-.55,.07,.3,.07).rotation.x=1.1;B(a,gold,0,.5,-.68,.09,.3,.12).rotation.x=.5;B(a,gold,0,.72,-.74,.09,.3,.12).rotation.x=-.6;B(a,gold,0,.95,-.8,.09,.3,.1).rotation.x=.5;for(let j=-1;j<=1;j++)O(a,k,j*.07,1-Math.abs(j)*.03,.06,.1,.24,.07).rotation.z=-j*.5;S2(s=>{for(let j=0;j<3;j++)O(a,k,s*.48,.36+j*.14,-.04,.06,.05,.32)});break
 case 39:pompon(k);for(let j=0;j<4;j++){let t=j*1.571+.785;O(a,'#4f9f50',.13*Math.sin(t),1.02,.06+.13*Math.cos(t),.24,.09,.24)}for(let j=0;j<5;j++)K(a,gold,.05*Math.sin(j*1.257),1.09,.06+.05*Math.cos(j*1.257),.07,.1,.07);break
 case 40:queue(k,k,4);for(let j=0;j<9;j++){let t=j*.698,r=j?.24:0;O(a,'#f4feff',r*Math.sin(t),j?.95:1.03,r*Math.cos(t),.25+.05*(j%3),.23,.25)}O(a,'#ffb99a',0,.22,.43,.25,.2,.09);for(let j=-1;j<=1;j++)O(a,cream,j*.07,.23,.475,.02,.14,.02).rotation.z=-j*.4;break
 case 41:case 53:{let lum=i===41?'#fff3a0':'#b9fff2',col=i===41?'#f2843a':'#4a2f8c';caudale(col);O(a,col,0,.98,-.16,.08,.4,.44).rotation.x=-.4;C(a,col,0,1.08,.14,.05,.36,.05).rotation.x=.25;C(a,col,0,1.27,.32,.045,.3,.045).rotation.x=1.2;O(a,lum,0,1.27,.5,.19,.19,.19);if(i===53)S2(s=>{for(let j=0;j<4;j++)O(a,'#9ffcf0',s*(.46+.02*(j%2)),.32+j*.12,.1-.09*j,.05,.05,.06);K(a,white,s*.045,.4,.5,.04,.08,.03).rotation.x=Math.PI});break}
 case 42:O(a,'#8a5f9c',0,.72,-.42,.86,.84,.7);for(let j=0;j<9;j++){let t=j*.6,r=.36-.034*j;O(a,'#e9c8ef',.4,.72+r*Math.sin(t),-.42+r*.85*Math.cos(t),.08,.09,.09);O(a,'#e9c8ef',-.4,.72+r*Math.sin(t),-.42+r*.85*Math.cos(t),.08,.09,.09)}for(let j=0;j<4;j++)K(a,'#c9a2d6',0,1.17-j*.14,-.36-j*.2+(j>2?.04:0),.14,.24,.14).rotation.x=-.3-j*.5;S2(s=>{O(a,'#e8664c',s*.55,.3,.3,.26,.24,.26);O(a,'#e8664c',s*.6,.44,.38,.12,.22,.14).rotation.z=-s*.4;O(a,'#e8664c',s*.49,.42,.42,.09,.17,.1).rotation.z=s*.3;C(a,k,s*.13,1.02,.16,.035,.22,.035)});break
 case 43:for(let j=0;j<8;j++){let t=j*.785+.39,x=Math.sin(t),z=Math.cos(t);O(a,c,.43*x,.13,.4*z,.25,.2,.25);O(a,c,.6*x,.07,.57*z,.19,.13,.19);O(a,c,.72*x,.13,.69*z,.13,.16,.13);O(a,'#ffd3ea',.67*x,.05,.64*z,.06,.05,.06)}O(a,'#6f51a8',0,.93,-.03,.64,.4,.6);O(a,gold,.06,1.14,-.03,.11,.11,.11);S2(s=>O(a,'#7d5bb8',s*.45,.68,.08,.08,.11,.13));break
 case 44:O(a,'#8a5a3a',0,.88,0,.86,.44,.82);C(a,'#fff8e8',0,.79,0,.87,.055,.83);for(let j=0;j<7;j++){let t=j*.898;O(a,j%2?'#3f9a4c':'#5cb554',.2*Math.sin(t),1.18,.2*Math.cos(t),.13,.42,.06).rotation.set(.75*Math.cos(t),t,-.75*Math.sin(t)*.4)}S2(s=>{for(let j=0;j<2;j++)O(a,'#d8f3a0',s*.66,.68-j*.27,-.16,.48-j*.1,.24,.06).rotation.z=s*(.45-j*.7)});break
 case 45:queue('#d8341f','#d8341f',4);feu(.25,.98,-.68,.28);S2(s=>{K(a,'#c42a1c',s*.31,.97,.02,.15,.36,.15).rotation.z=-s*.5;K(a,white,s*.045,.4,.5,.04,.08,.03).rotation.x=Math.PI});for(let j=0;j<6;j++)O(a,'#2f8c7c',.15*Math.sin(j*1.047),.96,.15*Math.cos(j*1.047),.2,.07,.2);C(a,'#2f8c7c',0,1.05,0,.09,.2,.09);O(a,'#2f8c7c',.06,1.17,0,.2,.1,.1).rotation.z=.5;break
 case 46:for(let j=0;j<12;j++){let t=j*.5236;O(a,j%2?'#ffc23e':'#f0823a',.54*Math.sin(t),.52+.5*Math.cos(t),-.12,.24,.33,.12).rotation.z=-t}for(let j=0;j<5;j++){let t=j*1.257;K(a,'#ff9a5a',.1*Math.sin(t),1+.1*Math.cos(t),.22,.11,.18,.09).rotation.z=-t}O(a,'#ff9a5a',0,1,.22,.15,.15,.1);break
 case 47:S2(s=>{O(a,'#3f74cc',s*.72,.52,-.05,.74,.12,.62).rotation.z=s*.3;for(let j=0;j<2;j++)O(a,gold,s*(.62+j*.16),.555+j*.05,.02,.13,.05,.05).rotation.y=s*.5;K(a,'#2f5aa8',s*.2,1.02,.08,.09,.3,.09).rotation.z=-s*.4});for(let j=0;j<4;j++)C(a,'#2f5aa8',0,.34+.03*j,-.55-j*.15,.07-.01*j,.18,.07-.01*j).rotation.x=1.5;B(a,gold,0,.55,-1.05,.08,.24,.1).rotation.x=.5;B(a,gold,0,1.03,.18,.07,.17,.07).rotation.z=.5;B(a,gold,.02,1.15,.18,.07,.17,.07).rotation.z=-.4;break
 case 48:for(let r=0;r<2;r++)for(let j=0;j<7;j++){let t=j*.898+r*.4,q=.2-.1*r;for(let l=0;l<3;l++)O(a,['#3f8c5a','#6bb84f','#7a4f98'][(j+r)%3],q*Math.sin(t)*(1+l*.3)+.04*Math.sin(l*2+j),.98+l*.13,q*Math.cos(t)*(1+l*.3),.11-l*.02,.2,.1-l*.02)}for(let j=0;j<4;j++)O(a,j%2?'#7a4f98':'#3f8c5a',(j-1.5)*.13,.55,-.56,.08,.6,.1).rotation.x=-.45;break
 case 49:caudale('#8fdcd0');for(let j=-2;j<=2;j++)cris(j*.13,1.08-Math.abs(j)*.06,.05,.38-.07*Math.abs(j),0,-j*.24,j?'#7fd4e0':'#d6fbff');break
 case 50:caudale('#54708c');nuee(1.02,'#eef1f8');S2(s=>{O(a,'#fff2e8',s*.075,.39,.485,.17,.13,.12);C(a,'#fffaf0',s*.085,.25,.5,.045,.21,.045);K(a,'#fffaf0',s*.085,.12,.5,.045,.07,.045).rotation.x=Math.PI});break
 case 51:for(let j=0;j<9;j++){let t=j*.55,r=.24-.02*j;O(a,'#2f9c9c',0,.16+r-r*Math.cos(t),-.52-r*Math.sin(t)-.04*(8-j)*.3,.2-.012*j,.2-.012*j,.2)}O(a,'#f0763c',0,.62,-.5,.08,.44,.4);dorsale('#f0763c',4,.36);break
 case 52:for(let j=0;j<5;j++)cris((j%2?1:-1)*(.06+.05*j),.92-j*.12,-.38-.04*j,.56-.05*j,-.8-j*.16,(j%2?-1:1)*.3,['#f7b3d8','#d9a9f7','#fbe0f2'][j%3]);O(a,'#ffe4d0',0,.92,.04,.7,.4,.5);for(let j=-3;j<=3;j++)O(a,'#e59aa6',j*.095,.97-Math.abs(j)*.02,.27-Math.abs(j)*.025,.024,.26-.03*Math.abs(j),.05).rotation.z=-j*.17;O(a,white,0,.83,.32,.11,.11,.1);break
 case 54:caudale('#2f5a5c');O(a,'#37686a',0,.6,-.09,1.05,.76,.8);O(a,'#2f5a5c',0,1.02,-.12,.11,.5,.4).rotation.x=-.35;S2(s=>O(a,white,s*.37,.72,.26,.16,.1,.1).rotation.z=s*.5);for(let j=0;j<7;j++){let t=-.2+j*.55;O(a,gold,.1*Math.cos(t),.92+.1*Math.sin(t),.27,.035+.03*Math.sin(j*.52),.06,.05)}break
 }
}
function pet(p,i,rare=false){let a=group(p),c=rare?'#ef80ee':colors[i],accent=rare?'#7df6ee':[leaf,red,blue,'#d66e8f',gold,'#23779c','#7f6fc0','#eb7729','#5953a4','#ea6282','#ffac38','#426eaa','#a775de','#be5544','#8cb2ee','#de6086','#cd5b29','#3956a7','#368e68','#cc4339','#4769bc','#9658cd','#c45536','#5366bb','#38856a',"#943e41","#5b55a5","#47754c","#a25228","#40799f","#576934","#af4543","#657fd3","#296453","#97375b","#464884","#68568c","#bd5835","#355f9c","#48755c"][i]||species68[i-25][3]
let g=genre105(i)
if(i>=22||[2,8,16,17].includes(i))signe105(a,i,c,accent)
else if(i>=18)for(let s of [-1,1]){
for(let j=0;j<4;j++)O(a,j===3?white:accent,s*(.5+j*.085),.6-j*.075,-.1-j*.03,.2,.56-j*.05,.17).rotation.z=-s*(.75+j*.28)
if(s>0){K(a,gold,0,.475,.53,.2,.24,.15).rotation.x=1.6;for(let j=-1;j<=1;j++)O(a,accent,j*.12,.42,-.55,.16,.12,.5).rotation.set(.45,-j*.35,0)}
O(a,accent,s*.13,1.03,.06,.13,.33,.09).rotation.z=-s*.45;if(s>0){if(i==20)for(let j=-1;j<=1;j++)mesh(a,gem90,'#a7e2f8',j*.1,1.1,.08,.1,.36-.08*Math.abs(j),.1);else if(i==21){for(let l=0;l<6;l++)O(a,'#f7a8d2',.1*Math.sin(l*1.047),1+.1*Math.cos(l*1.047),.16,.13,.13,.07);O(a,gold,0,1,.2,.1,.1,.07)}else K(a,i==19?'#ff9a2e':leaf,0,1.12,.08,.17,.42,.13)}}
detailPet(a,i,c,accent);O(a,c,0,.49,0,1.02,.92,.89);O(a,cream,0,.34,.287,.71,.55,.34)
for(let s of [-1,1]){O(a,accent,s*.24,.12,.17,.29,.2,.32);O(a,dark,s*.206,.57,.402,.101,.142,.08);O(a,white,s*.206-.01,.6,.44,.038,.045,.02);O(a,'#ff968b',s*.317,.462,.344,.128,.065,.07)
if(g==3){O(a,accent,s*.34,.885,-.02,.33,.33,.24);O(a,cream,s*.345,.885,.075,.19,.19,.1)}
if(g==0)O(a,accent,s*.22,.98,0,.26,i==3?.88:.59,.21).rotation.z=-s*.55
if(g==1)mesh(a,oreille110,accent,s*.312,.908,0,.37,.56,.24).rotation.z=-s*.33
if(g==2)O(a,accent,s*.49,.54,-.04,.28,.21,.56).rotation.z=s*.48}
O(a,dark,0,.47,.461,.09,.047,.03)
if(i==0||i==6)O(a,gold,0,.93,.12,.22,.21,.22)
if(i==1||i==4){for(let k=0;k<4;k++)O(a,k==3?cream:c,.2+k*.05,.26+k*.13,-.46-k*.075+(k>2?.05:0),[.3,.38,.38,.28][k],.34,[.3,.38,.38,.28][k]);K(a,'#ee5a26',.4,.92,-.62,.21,.4,.21);K(a,'#ffc640',.4,.88,-.6,.13,.27,.13)}
if(i==2||i==8)K(a,accent,0,.95,0,.24,.4,.36)
if(i==5||i==9)for(let k=0;k<5;k++)O(a,accent,.19*Math.sin(k*1.257),.957,.19*Math.cos(k*1.257),.25,.16,.25)
if(i==15){O(a,accent,0,1.03,0,1.37,.51,1.21);for(let j=0;j<6;j++)O(a,white,.43*Math.cos(j),1.21,.38*Math.sin(j),.17,.094,.17)}
if(i==14)for(let j=-2;j<=2;j++)O(a,white,j*.176,.847+.17*Math.cos(j),.11,.36,.33,.32)
if(i==13)for(let j of [-1,1])O(a,accent,j*.45,.45,-.26,.34,.67,.47).rotation.z=-j*.62
if(i==10)for(let s of [-1,1]){O(a,gold,s*.52,.55,-.14,.36,.77,.21).rotation.z=-s*.69;O(a,gold,0,1.04,0,.24,.25,.24)}
if(i==11)for(let j=-1;j<2;j++)O(a,white,j*.21,.92,0,.44,.32,.5)
if(i==12)for(let s of [-1,1])for(let j=0;j<4;j++)O(a,j%2?gold:accent,s*(.5+.079*j),.44+.162*j,-.22,.19,.56,.28).rotation.z=-s*(1.34-j*.26)
if(i==7)for(let k=0;k<12;k++)O(a,accent,.49*Math.sin(k*.524),.55+.49*Math.cos(k*.524),-.13,.37,.36,.31)
lisser110(a);assembler110(a);rig35(a,false);return a}
// 0.91 · Une allure par habitant : teint, coiffure, couvre-chef et accessoires.
const allures91={
 lise:{taille:[.93,.9],peau:'#ffcfa3',cheveux:'#c4632f',meche:'#d9783a',coiffe:'paille',nattes:1,tablier:'#fff3d6',fleur:'#e8574a'},
 noe:{taille:[1.1,1.07],peau:'#dfa071',cheveux:'#4a3128',meche:'#5b3c2e',coiffe:'casquette',barbe:1,tablier:'#8a5a35'},
 mina:{taille:[1.07,.98],peau:'#f6bd8d',cheveux:'#5a2f3e',meche:'#70394b',coiffe:'toque',chignon:1,tablier:'#ffffff'},
 iris:{taille:[.98,1.05],peau:'#b97a52',cheveux:'#3d2a35',meche:'#523746',coiffe:'couronne',longs:1,tablier:'#cfe6b0'},
 leo:{taille:[.95,.88],peau:'#ffd4ac',cheveux:'#b9b4ad',meche:'#d0cbc3',coiffe:'lunettes',moustache:1,tablier:'#6c5a8e'},
 soin:{taille:[.98,1],peau:'#ffd0a6',cheveux:'#e0a04a',meche:'#efb75f',coiffe:'soin',chignon:1,tablier:'#ffffff'},
 livre:{taille:[.97,.96],peau:'#e2a679',cheveux:'#6d3f2c',meche:'#824c34',coiffe:'nu',binocles:1,chignon:1,tablier:'#e9d9b0'},
 labo:{taille:[.94,1.03],peau:'#f3c298',cheveux:'#39506b',meche:'#48658a',coiffe:'lunettes',tablier:'#f4fbff'},
 hote:{taille:[1.13,1.06],peau:'#c98a5e',cheveux:'#2f2430',meche:'#43333f',coiffe:'nu',barbe:1,tablier:'#d8b06f'},
 mode1:{peau:'#ffd0a6',cheveux:'#8a4b9a',meche:'#a05fb2',coiffe:'beret',nattes:1},
 mode2:{peau:'#a86d49',cheveux:'#2d2226',meche:'#3f2f33',coiffe:'bonnet'},
 mode3:{peau:'#ffdbb8',cheveux:'#d9a441',meche:'#ecbd5d',coiffe:'nu',longs:1}
}
function coiffer91(a,c,hat,q){
 let k=q.cheveux,m=q.coiffe
 if(m==='paille'){C(a,hat,0,1.345,0,1.24,.07,1.2);O(a,hat,0,1.4,0,.84,.46,.82);C(a,q.fleur,0,1.42,0,.862,.1,.842);for(let n=0;n<7;n++)O(a,n%2?gold:q.fleur,.43*Math.sin(n*.9-2.7),1.45,.43*Math.cos(n*.9-2.7),.13,.12,.13)}
 if(m==='casquette'){O(a,c,0,1.33,-.02,.9,.52,.88);B(a,c,0,1.29,.45,.56,.06,.34).rotation.x=.16;O(a,gold,0,1.6,-.02,.1,.07,.1);C(a,dark,0,1.24,-.02,.905,.05,.885)}
 if(m==='toque'){C(a,'#fffdf4',0,1.4,-.03,.7,.26,.7);for(let n=0;n<7;n++)O(a,'#ffffff',.25*Math.sin(n*.898),1.62,-.03+.25*Math.cos(n*.898),.42,.4,.42);O(a,'#ffffff',0,1.74,-.03,.46,.32,.46);C(a,c,0,1.29,-.03,.73,.07,.73)}
 if(m==='couronne'){O(a,k,0,1.3,-.06,.86,.44,.82);for(let n=0;n<11;n++){let t=n*.571;O(a,['#fff6d8','#f08aa5','#ffcb4d','#b28ce8'][n%4],.42*Math.sin(t),1.38,-.03+.41*Math.cos(t),.18,.16,.18);O(a,leaf,.44*Math.sin(t+.28),1.35,-.03+.43*Math.cos(t+.28),.13,.08,.13)}}
 if(m==='lunettes'){O(a,k,0,1.3,-.06,.88,.46,.84);for(let n=0;n<5;n++)O(a,q.meche,(n-2)*.17,1.5-.03*Math.abs(n-2),.06,.24,.27,.3);C(a,'#6b4430',0,1.29,-.02,.93,.09,.91);for(let s of [-1,1]){C(a,gold,s*.17,1.34,.42,.25,.09,.25).rotation.x=1.4;C(a,'#8fdcec',s*.17,1.345,.45,.18,.09,.18).rotation.x=1.4}}
 if(m==='soin'){O(a,k,0,1.3,-.06,.88,.44,.84);B(a,'#ffffff',0,1.45,.2,.5,.21,.24).rotation.x=-.18;B(a,'#e2413f',0,1.46,.33,.15,.05,.03);B(a,'#e2413f',0,1.46,.33,.05,.15,.03)}
 if(m==='nu'){O(a,k,0,1.31,-.06,.9,.5,.86);for(let n=0;n<4;n++)O(a,q.meche,(n-1.5)*.2,1.42,.2,.3,.22,.3)}
 if(m==='beret'){O(a,c,.06,1.4,-.02,1,.31,.95).rotation.z=-.16;C(a,dark,0,1.29,0,.86,.06,.84);O(a,c,.1,1.57,-.02,.09,.12,.09)}
 if(m==='bonnet'){O(a,c,0,1.34,-.02,.9,.62,.88);C(a,cream,0,1.24,-.01,.95,.15,.93);O(a,cream,0,1.68,-.02,.24,.24,.24)}
 if(q.nattes)for(let s of [-1,1]){for(let n=0;n<4;n++)O(a,n%2?q.meche:k,s*(.4+.01*n),.98-n*.115,.1,.17-.012*n,.15,.17-.012*n);O(a,q.fleur||gold,s*.43,.555,.1,.11,.08,.11)}
 if(q.chignon){O(a,k,0,1.33,-.43,.36,.36,.32);O(a,gold,.12,1.42,-.5,.09,.09,.09)}
 if(q.longs)for(let n=-2;n<=2;n++)O(a,n%2?q.meche:k,n*.15,.86,-.36+.04*Math.abs(n),.27,.72,.2)
 if(q.barbe){O(a,k,0,.83,.24,.52,.3,.36);for(let s of [-1,1])O(a,q.meche,s*.1,.885,.385,.2,.085,.09)}
 if(q.moustache)for(let s of [-1,1])O(a,q.meche,s*.1,.885,.385,.22,.085,.09).rotation.z=s*.28
 if(q.binocles){for(let s of [-1,1])mesh(a,rond91,'#5a3524',s*.155,1,.405,1,1,1);B(a,'#5a3524',0,1.01,.42,.08,.022,.022)}
 if(q.tablier){B(a,q.tablier,0,.55,.27,.38,.38,.06).rotation.x=-.24;B(a,q.tablier,0,.73,.215,.28,.12,.06).rotation.x=-.2;B(a,c,0,.5,.335,.2,.1,.03).rotation.x=-.24;for(let s of [-1,1])O(a,gold,s*.12,.76,.245,.05,.05,.04)}
}
const rond91=new T.TorusGeometry(.098,.016,6,16)
function person(p,c,hat,nom){let root=group(p),a=group(root),q=typeof nom==='object'?nom:allures91[nom]||{},sac=!nom||nom.sac,paille=!q.coiffe||q.coiffe==='classique',peau=q.peau||'#ffca99',k=q.cheveux||dark
outfit(a,c,q);for(let s of [-1,1]){O(a,white,s*.15-.012,1.03,.389,.036,.04,.024);O(a,cream,s*.174,.515,.249,.062,.062,.051);if(sac)B(a,wood,s*.232,.636,-.257,.065,.37,.09);if(sac)O(a,gold,s*.23,.68,-.31,.068,.07,.044)};if(paille&&!allures91[nom])O(a,gold,.36,1.462,.337,.084,.085,.064);K(a,c,0,.56,0,.76,.76,.57);if(q.ourlet!==0){let c2='#'+new T.Color(c).lerp(new T.Color(q.ourlet||'#fff3d6'),q.ourlet?1:.55).getHexString();C(a,c2,0,.215,0,.735,.05,.552);C(a,c2,0,.3,0,.655,.022,.492)}O(a,peau,0,1,0,.82,.79,.78);O(a,k,0,1.12,-.08,.88,.79,.78);if(sac)B(a,wood,0,.65,-.27,.52,.52,.26)
for(let s of [-1,1]){O(a,dark,s*.15,1,.36,.088,.134,.062);O(a,'#f18977',s*.23,.91,.31,.112,.064,.06);O(a,k,s*.32,1.15,.187,.21,.33,.23)}
if(q.coiffe)coiffer91(a,c,hat,q);if(paille){C(a,hat,0,1.345,0,1.15,.071,1.11);O(a,hat,0,1.4,0,.84,.48,.82);C(a,c,0,1.422,0,.861,.101,.84);O(a,white,.36,1.45,.254,.19,.18,.18)}q.plus?.(a);lisser110(a);assembler110(a)
rig35(a,true);let ribbon35=scarf35(a);let limbs=[]
for(let s of [-1,1]){
let arm=group(root,s*.311,.735,0),leg=group(root,s*.15,.35,0)
O(arm,q.manches||c,0,-.087,0,.225,.245,.224);O(arm,q.gants||peau,0,-.241,.026,.186,.213,.197);C(arm,'#fff3d6',0,-.168,.006,.205,.052,.205)
C(leg,q.pantalon||'#54445b',0,-.115,0,.18,.234,.18);O(leg,q.bottes||dark,0,-.235,.046,.242,.226,.35);B(leg,'#c88a50',0,-.307,.053,.19,.051,.28)
limbs.push({s,arm,leg})}
root.userData={a,limbs,ribbon35,phase:0};for(let l of limbs){lisser110(l.arm);lisser110(l.leg);membre110(l.arm);membre110(l.leg)}if(q.taille)root.scale.set(q.taille[0],q.taille[1],q.taille[0]);return root}
function turnTo(a,x,z,dt){let r=Math.atan2(x,z)-a.rotation.y;a.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*Math.min(1,dt*14)}
function stride(root,dt,speed,cycle=false){step35(root,dt,speed,cycle)}

const places=['Chez moi','Centre de soins','Boutique','Café du pré','Bibliothèque','Laboratoire','Arène','Auberge','Serre','Ferme de Lise','Chez Noé','Grotte de jade','Donjon des racines']
const coords=[[-15.65,-17.35],[5.27,-5.35],[-9.65,4.62],[7.94,3.97],[-4.8,-5.32],[18.1,-5.51],[-.36,-18.48],[-5.87,-13.37],[-17.85,10.05],[-19.1,-4.08],[15.12,-14.4],[19,5],[-.65,16.9]]
let arbors=[],fronts=[],lamps=[];let fixed=group(world),blocks=[],items=[],walkers=[],outside=group(world),hero=person(scene,'#24977e','#ffcc64'),buddy,room=-1,target=null,near=null,battle=null,zoom=8
// Une guirlande a toujours une corde, tendue entre deux vrais points d'attache.
function guirlande110(p,a,b,creux,n,couleurs,taille=1){
 const pt=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-creux*4*t*(1-t),a[2]+(b[2]-a[2])*t],cap=Math.atan2(-(b[2]-a[2]),b[0]-a[0]),N=n*2
 for(let k=0;k<N;k++){let u=pt(k/N),v=pt((k+1)/N),l=Math.hypot(v[0]-u[0],v[1]-u[1],v[2]-u[2]),g=group(p,(u[0]+v[0])/2,(u[1]+v[1])/2,(u[2]+v[2])/2);g.rotation.y=cap;let c=B(g,'#6b4a2f',0,0,0,l*1.06,.028,.028);c.rotation.z=Math.atan2(v[1]-u[1],Math.hypot(v[0]-u[0],v[2]-u[2]));c.castShadow=false}
 for(let k=0;k<n;k++){let [x,y,z]=pt((k+.5)/n),g=group(p,x,y,z);g.rotation.y=cap;let f=K(g,couleurs[k%couleurs.length],0,-.16*taille,0,.27*taille,.33*taille,.035);f.rotation.z=Math.PI;B(g,cream,0,-.006,0,.27*taille,.045,.045)}
}
function block(x,z,w,d){blocks.push([x,z,w/2+.24,d/2+.24])}
function item(x,z,label,fn,obj,r=1.65){let q={x,z,label,fn,obj,r};items.push(q);if(obj)obj.userData.q=q;return q}
function tree(x,z,h=1){if(district48(x,z))return;if(reserve47(x,z,h*1.65)||roofs(x,z,h*1.67)||dist(x,z,-16,2.73)<3.15||dist(x,z,-3.93,3.55)<2.33||dist(x,z,3,.2)<3.1||Math.abs(z)>21&&Math.abs(x-3)<3.3||Math.abs(x)>22&&Math.abs(z)<3.3||wet(x,z,1.05)||x< -13&&z< -6&&z> -17||dist(x,z,fxWater,-19)<3.84)return;let a=group(fixed,x,0,z);C(a,wood,0,.85,0,.43,1.7,.43);let c=pick(['#76b941','#4ea352','#9ac743','#f59883','#539840'])
if(rand()<.32)for(let i=0;i<3;i++)K(a,i==0?'#377858':i==1?'#459562':'#73b457',0,1.45+i*.73,0,2.3-.45*i,1.72,2.3-.45*i)
else {for(let j=0;j<5;j++)L(a,c,.63*Math.sin(j*1.257),1.85+rand()*.45,.63*Math.cos(j*1.257),1.8,1.89,1.8);L(a,c,0,2.87,0,1.96,1.8,1.96);for(let k=0;k<6;k++)O(a,rand()<.5?red:gold,Math.sin(k*2)*1.32,2+rand()*.5,Math.cos(k*2)*1.32,.19,.21,.19)}
if(Math.abs(x)>=23&&Math.abs(z)<9||Math.abs(z)>=23&&Math.abs(x-3)<9)h=.27;if((Math.abs(x)>=23&&Math.abs(z)>14&&Math.abs(z)<22)||(Math.abs(z)>=23&&Math.abs(x)>15&&Math.abs(x)<23))h=.145;if(!clearLane30(x,z,.24*h,.24*h,.18)){fixed.remove(a);return}let pine50=a.children.length===4;branches50(a,0,0,3.54,pine50,c);canopy44(a,x,z,c,pine50);a.scale.setScalar(h);block(x,z,.71,.71);arbors.push([x,z,h])}
function blooms(x,y,z,n=6){for(let j=0;j<n;j++){let X=x+rand()*.94-.47,Z=z+rand()*.45-.22;L(fixed,leaf,X,y+.1,Z,.26,.32,.23);O(fixed,pick([gold,white,'#ff7892']),X,y+.26,Z,.17,.15,.17)}}
function fence(x,z,n){let edge=verge30(x+n/2,z,n/2+.1,.12,(u,v)=>dist(u,v,-4.95,3.15)>2.25+n/2);if(!edge)return;x=edge[0]-n/2;z=edge[1];for(let j=0;j<=n;j++){B(fixed,'#d39450',x+j,.38,z,.15,.79,.16);K(fixed,cream,x+j,.824,z,.23,.15,.23)}
for(let j=0;j<n;j++)for(let s of [-1,1])B(fixed,wood,x+j+.5,.43,z+s*.018,1.025,.066,.059).rotation.z=s*.308;for(let y of [.27,.57])B(fixed,'#efb96c',x+n/2,y,z,n,.146,.1);block(x+n/2,z,n,.13)}
function landmark(i,a){
function solid(u,v,w,d){block(...local(i,u,v),w,d);blocks.at(-1).push(Math.cos(turns[i]),Math.sin(turns[i]))}
for(let s of [-1,1]){if(i==2)solid(1.93*s,2.77,1.08,.82);if(i==3)solid(2*s,3.18,2.18,1.09);if(i==6)solid(2.52*s,1.36,1.45,1.41);if(i==8)solid(2.18*s,2.39,.58,.6)}
if(i==0){solid(-.66,1.98,.14,.14);solid(.66,1.98,.14,.14)}if(i==9)solid(-2.67,-.8,2,2)
if(i==8){for(let j=-3;j<=3;j++)B(a,cream,j*.72,1.34,1.918,.072,2.52,.11)
for(let s of [-1,1])for(let j=-2;j<=2;j++)B(a,cream,s*2.52,1.29,j*.82,.095,2.52,.088)
for(let s of [-1,1]){C(a,wood,s*2.19,.25,2.39,.55,.49,.55);for(let n=-1;n<=1;n++)O(a,leaf,s*2.19+.23*n,.82,2.39,.28,.97,.34).rotation.z=-n*.43}}
if(i==9){C(a,'#edc9a1',-2.67,1.99,-.8,2,4,2);K(a,'#61727a',-2.67,4.52,-.8,2.32,1.23,2.32)
for(let j=0;j<5;j++)C(a,'#986d54',-2.67,.62+j*.72,-.8,2.07,.086,2.07)
for(let s of [-1,1])B(a,cream,0,.98,2.21,.094,1.89,.06).rotation.z=s*.51}
if(i==5){C(a,'#435c62',.17,4.39,-.45,3.35,.49,3.35);O(a,'#8dcad8',.17,4.52,-.45,3.28,3.04,3.28)
let scope=group(a,.17,4.74,-.45);scope.rotation.z=-.94;C(scope,'#344e5c',0,1.6,0,.63,2.31,.63);C(scope,gold,0,2.65,0,.84,.27,.84);C(scope,blue,0,2.8,0,.67,.06,.67)}
if(i==6){for(let s of [-1,1]){C(a,'#e1ba95',2.52*s,1.77,1.36,1.43,3.54,1.43);K(a,'#8c5791',2.52*s,4.31,1.36,1.89,1.76,1.89);C(a,wood,2.52*s,5.61,1.36,.083,1.22,.083);B(a,gold,2.52*s+.39,5.91,1.36,.84,.55,.073);B(a,dark,2.52*s,2.21,2.081,.21,.69,.072)}}
if(i==7){for(let s of [-1,1]){B(a,cream,1.69*s,3.58,.41,1.23,1.13,1.57);B(a,wood,1.69*s,3.65,1.25,.78,.79,.16);B(a,'#ffdb83',1.69*s,3.65,1.35,.62,.62,.076);B(a,red,1.69*s,4.29,.41,1.52,.29,2.15)}}
if(i==2){for(let s of [-1,1]){B(a,wood,1.93*s,.27,2.76,1.06,.53,.78);for(let j=0;j<6;j++)O(a,s==1?gold:red,1.93*s-.34+j%3*.34,.57,2.57+Math.floor(j/3)*.33,.32,.32,.32)}}
}

function detail89(root,i){
  if(i===0||i===8||i>10)return
  for(let side of [-1,1]){
   for(let h=0;h<3;h++)B(root,h%2?'#9c745a':'#d1a47c',side*2.415,.145+.198*h,1.94,h%2?.28:.39,.178,.21)
   for(let n=0;n<3;n++)B(root,(n+i)%2?'#c28c65':'#cfa17b',side*(1.015+.51*n),.21,1.975,.48,.263,.071)
   if(i===2||i===3||i===7)for(let k=0;k<4;k++){
    let u=side*(1.19+k*.226)
    O(root,k%2?'#699e4f':'#88af51',u,.99,2.22,.31,.31,.29)
    O(root,['#ffb74e','#fee8af','#f17e73'][(k+i)%3],u,1.14,2.27,.15,.15,.15)
   }
  }
 }

function house(i,x,z){
let a=group(world,x,0,z);fronts.push(a);let c=[red,'#359f99',gold,'#d86871','#768bcc',blue,'#995686',red,'#a8e1cd',red,'#7f99a5'][i]
block(x,z,i===0?4.72:5.15,i===0?3.02:3.98);blocks.at(-1).push(Math.cos(turns[i]),Math.sin(turns[i]))
if(i>10){for(let k=0;k<16;k++)L(a,k%2?'#768889':'#97a49c',Math.sin(k)*1.75,1,Math.cos(k)*1.25,2,2+rand()*2.9,1.66);O(a,'#282337',0,.75,2,2.2,2.87,.52);for(let s of [-1,1])K(a,'#70e1ce',s*1.4,.51,2,.56,1.32,.55);return}
B(a,(['#fff1c8','#f4f6df','#f2bf75','#ffd7b1','#fde9c1','#cae2db','#e5bfa6','#fcdeb0','#afe8d6','#cc6644','#bad6cd'])[i],0,1.32,0,5,2.64,3.8);B(a,'#ac7752',0,.22,0,5.13,.44,3.94)
for(let s of [-1,1]){
B(a,wood,s*2.39,1.43,1.914,.18,2.81,.16)
if(i===3||i===5){B(a,wood,s*2.35,1.34,-1.85,.19,2.73,.19)}let r=group(a,s*1.43,3.43,0);r.rotation.z=-s*.59
B(r,c,0,0,0,3.53,.32,4.7);B(r,wood,0,-.106,2.35,3.59,.23,.135)
tiles51(i,r,c,s)
let u=s*1.54;B(a,wood,u,1.48,1.96,1.12,1.26,.14);B(a,'#ffdb83',u,1.49,2.043,.92,1.061,.05)
B(a,wood,u,1.49,2.1,.07,1.14,.07);B(a,wood,u,1.49,2.1,1,.07,.07);B(a,wood,u,.84,2.128,1.27,.23,.35);
}
for(let j=0;j<17;j++)B(a,cream,0,2.65+j*.094,0,4.89-j*.29,.115,3.8)
B(a,wood,0,2.55,1.951,5,.159,.14);B(a,wood,0,1,1.98,1.34,2.04,.21);B(a,'#3f2a2a',0,.94,2.087,1.09,1.87,.01)
let hinge=a.userData.porte83=new T.Group();hinge.position.set(-.54,0,2.14)
B(hinge,c,.54,.94,0,1.08,1.87,.096);O(hinge,gold,.89,.88,.094,.15,.15,.14)
for(let j of [.21,1.64])B(hinge,wood,.21,j,.056,.39,.066,.034)
batch(hinge)
C(a,wood,0,3.22,1.969,.86,.18,.86).rotation.x=1.571;C(a,'#ffde82',0,3.22,2.07,.63,.1,.63).rotation.x=1.571
if(i==1){B(a,red,0,3.23,2.19,.18,.61,.09);B(a,red,0,3.23,2.19,.61,.18,.09)}
if(i==2||i==3)for(let j=-4;j<=4;j++)B(a,j%2?white:c,j*.53,2.45,2.36,.54,.15,1.2).rotation.x=.29
if(![4,5,6,7,8].includes(i)){B(a,'#ad6245',1.64,3.99,-1,.62,1.77,.69);B(a,wood,1.64,4.89,-1,.8,.2,.85)}B(a,'#dab589',0,.08,2.35,1.68,.16,.74)
}
let ground=document.createElement('canvas');ground.width=ground.height=2048;let ctx=ground.getContext('2d');ctx.scale(32,32);ctx.translate(32,32);ctx.fillStyle='#92ca61';ctx.fillRect(-32,-32,64,64)
const turns=[0,-.24,-.06,.06,.18,-.21,-.04,.18,.17,.015,-.28,-.22,.13]
function local(i,u,v){let a=turns[i],c=Math.cos(a),s=Math.sin(a),[x,z]=coords[i];return [x+u*c+v*s,z+v*c-u*s]}
const peaks=[[-17,-14,1.28,8.2],[-7,-16,1.58,6.7],[-13,11,1.42,6.5],[1,-17,1.22,5.1],[-5,17,.86,5],[19,-11,.92,4.2],[0,-5,.47,3.8]]
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v)}
function rolling(x,z){
let h=0
for(let i=0;i<peaks.length;i++){let P=peaks[i],d=P[3],f=((x-P[0])**2+(z-P[1])**2)/(d*d);if(f<1.6)h+=P[2]*ease(1-f/1.6)}
return h*ease((22.32-Math.abs(x))/3.42)*ease((21.96-Math.abs(z))/3.5)}
let pads=coords.map(([x,z],i)=>[x,z,Math.cos(turns[i]),Math.sin(turns[i]),rolling(x,z)])
function groundY(x,z){if(Math.abs(x)>22.4||Math.abs(z)>22)return 0
let y=rolling(x,z)
for(let i=0,n=pads.length;i<n;i++){let P=pads[i],dx=x-P[0],dz=z-P[1];if(Math.abs(dx)>6||Math.abs(dz)>6)continue
let c=P[2],s=P[3],h=P[4]
let d=Math.max(Math.abs(dx*c-dz*s)-2.69,Math.abs(dz*c+dx*s)-2.48)
if(d<2.1)y+=(h-y)*(1-ease(d/2.1))}
return level47(x,z,y)}
function hillMesh(){
let g=new T.PlaneGeometry(64,64,256,256);g.rotateX(-Math.PI/2)
let a=g.attributes.position
for(let j=0;j<a.count;j++)a.setY(j,groundY(a.getX(j),a.getZ(j))-.009)
let idx=g.index.array,faces=[]
for(let j=0;j<idx.length;j+=3){let x=(a.getX(idx[j])+a.getX(idx[j+1])+a.getX(idx[j+2]))/3,z=(a.getZ(idx[j])+a.getZ(idx[j+1])+a.getZ(idx[j+2]))/3
if(Math.abs(x)<25&&Math.abs(z)<25)faces.push(idx[j],idx[j+1],idx[j+2])}
g.setIndex(faces);g.computeVertexNormals();let o=new T.Mesh(g,new T.MeshStandardMaterial({map:tex}));o.receiveShadow=true;world.add(o)}
function roofs(x,z,r){
if(Math.abs(x-quarry47.x)<quarry47.width/2+r&&Math.abs(z-quarry47.z)<quarry47.depth/2+r)return true;
return pads.some(([u,v,c,s],i)=>{let a=Math.max(0,Math.abs((x-u)*c-(z-v)*s)-(i===9?3.77:3.14)),b=Math.max(0,Math.abs((z-v)*c+(x-u)*s)-2.53);return a*a+b*b<r*r})||dist(x,z,6,17)<1.86+r||dist(x,z,6,18.43)<r+2.6}
function elevate(){
for(let [i,a] of fronts.entries())a.position.y=groundY(...coords[i])
for(let o of fixed.children)o.position.y+=groundY(o.position.x,o.position.z)
for(let a of lamps)a.position.y+=groundY(a.position.x,a.position.z)
for(let o of smoke.children)o.userData.h=groundY(o.position.x,o.position.z)}


const restSpots44=[];const lines20=[
 [[[-14,1],[-18,.73],[-21,1],[-25,-.6],[-29,-.92],[-33,.3],[-37,0],[-41,-.8],[-46,.47]],[[-33,.3],[-35,-.61],[-36,-2],[-36,-4.06]]],
 [[[4,-10.51],[4.29,-13.21],[4.67,-16.77],[3.68,-20.3],[2.5,-23.3],[3.5,-27.5],[3.41,-32],[2.31,-35],[3,-38.5],[3,-40.05]]],
 [[[13.59,-1.25],[15.65,-1.93],[17,-1.39],[20,-.26],[24,.71],[29,-.2],[32,-.79],[37,1],[43,1.42]],[[30,-.45],[31,1.57],[32,3.54],[32,4.65]]],
 [[[3.1,14.4],[3.32,17.4],[3.91,20],[2.49,24],[3.83,28],[3,32],[2.72,36],[3.32,38],[3,40.36]]]
].map(routes=>routes.map(coords=>new T.CatmullRomCurve3(coords.map(([x,z])=>new T.Vector3(x,0,z))).getSpacedPoints(325)))
let roads=[]
const connectors44=lines20.flat(2).filter((_,j)=>j%3===0)
function off44(x,z,w,d,m){return !connectors44.some(p=>Math.max(0,Math.abs(p.x-x)-w)**2+Math.max(0,Math.abs(p.z-z)-d)**2<(1.14+m)**2)}
function lane(w,...pts){let curve=new T.CatmullRomCurve3(pts.map(([x,z])=>new T.Vector3(x,0,z))),points=curve.getSpacedPoints(Math.ceil(curve.getLength()*3))
for(let [n,p] of points.entries()){let r=w*(.98+.055*Math.sin(n*.27));if(p.z>12&&p.z<15.5&&p.x>-1&&p.x<4)r*=1-.28*Math.exp(-((p.x-1.74)**2+(p.z-13.88)**2)/1.32);roads.push([p.x,p.z,r]);}}
let door=i=>local(i,0,3.15)
lane(1.13,door(9),[-14,1],[-9,-1.7],[-5,.62],[1,0],[4.62,.94],[7,.16],[9.78,-1.25],[11.52,-1.25],[13.59,-1.25],door(5))
lane(.89,door(8),local(8,0,4.03),[-14.28,13.33],[-13.43,10.43],[-10.25,9.86],[-7.55,9.58],[-5.37,8.65],[-4.5,6.6],[-1.8,3.2],[1,0],[1.14,-4.8],[.16,-9],[1,-12],door(6))
lane(.85,door(7),[-2,-10],[3,-10.5],[8.47,-9.75],[10.49,-9.75],[12.52,-9.75],door(10))
lane(.85,[-15.65,-10.64],[-15.34,-9.56],[-15.02,-7.87],[-15,-5.55],[-14.94,-2.09],[-14,1]);lane(.74,[-15.34,-9.56],[-12.56,-9.04],[-10.3,-9.07],[-8.37,-10.03],door(7));lane(.448,[-8.37,-10.03],[-8.85,-11.76],[-9.14,-13.63],[-9.23,-15.58],[-9.03,-17.55],[-8.93,-19.5]);lane(.65,[-9.03,-17.55],[-8.93,-19.5],[-10.4,-20.68],[-12.6,-21.76]);lane(.76,[15,-10],[19,-12],[19,-21]);lane(.75,[-10,13],[-11,18],[-11.65,20],[-12.05,21.5]);lane(.68,door(11),[20.71,10.48],[21.21,13.43],[21.64,15.28],[21.55,17.24],[21.09,19.4],[21,20.87])
lane(.82,[21.64,15.28],[22.62,16.04],[24,16.9]);lane(.9,door(1),[5.4,-2.16],[4.4,-1],[2,0])
lane(.77,door(4),[-3.72,-.34],[-1,.3],[1,0])
lane(.74,door(10),[15,-10],[14.23,-6.59],[14.27,-4.75],[13.59,-1.25],[12,-1.3])
lane(.72,door(2),[-9.47,9.8])
lane(.88,[-1.8,3.2],[.45,5.7],[4.45,8.86],[6.68,9.22],[9.1,9.56],[11.4,9],[13.3,9],[15.38,9],[16.18,9.43],door(11))
lane(.65,[16.18,9.43],[16.11,10.6],[16,11.55]);lane(.67,door(3),local(3,0,4.35),[8.29,9.47])
lane(.81,[.45,5.7],[-1.5,10],[.4,13.4],[3.1,14.4],[3.58,18.42],[6,19.5],[10.11,17.4],[10.49,14.18],[11.05,11.42],[11.4,9])
lane(.75,[-1.3,10],[-2.5,13],[-4.5,12.5],[-10,13],[-13.43,10.43])
lane(.63,[3.58,18.42],[2.43,19.48],[.94,19.94],door(12))
lane(.68,[-14,1],[-13.12,3.58],[-13.36,6.4],[-13.43,10.43])
lane(2.1,[.4,.4],[2.5,0],[3.56,.36])
coords.forEach(([x,z],i)=>{house(i,x,z);landmark(i,fronts[i]);architecture(i,fronts[i]);roof51(fronts[i],i);detail89(fronts[i],i);batch(fronts[i]);if(fronts[i].userData.porte83)fronts[i].add(fronts[i].userData.porte83);fronts[i].rotation.y=turns[i]
for(let u of [-1.52,1.52])if(i>0&&i<11){let [a,b]=local(i,u,2.18);blooms(a,.95,b)}
if(i!==0)lane(.625,local(i,0,2.59),door(i));item(...door(i),'Entrer · '+places[i],()=>enter(i))})
block(quarry47.x,quarry47.z,quarry47.width,quarry47.depth);block(-17,4,4.59,1.93);entrance47()
function dot(x,z,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,z,r,0,Math.PI*2);ctx.fill()}
for(let k=0;k<730;k++)dot(rand()*58-29,rand()*58-29,rand()*2.2,pick(['#639d3924','#c2e35939','#f2dc5532']))
paintRoads49(ctx,-25,-25,50,50)
for(let [x,z,r] of roads)if(rand()<.49)dot(x+(rand()-.5)*r*2,z+rand()-.5,.04+rand()*.07,pick(['#dbb477','#ffdfa0']))
// Grain de terre et lisières effilochées, sans modifier la graine du village.
{let n=619,roll=()=>((n=n*16807%2147483647)/2147483647)
for(let [x,z,r] of roads)for(let i=0;i<16;i++){
 let a=roll()*6.283,d=i<8?r+roll()*.42-.16:roll()*r,u=x+Math.sin(a)*d,v=z+Math.cos(a)*d
 dot(u,v,.018+roll()*.079,i<8?'#dca25740':i%2?'#fff5bf60':'#bc793e36')
 if(i<8&&clearLane30(u,v,0,0,.14))dot(u,v,.026+roll()*.087,'#739c4085')
}}
function clearLane30(x,z,rx,rz,margin=.31){
 return (Math.abs(x)<18&&Math.abs(z)<18||verge49(x,z,Math.max(rx,rz)+margin))&&off44(x,z,rx,rz,margin)&&!roads.some(([u,v,r])=>{
  let dx=Math.max(0,Math.abs(u-x)-rx),dz=Math.max(0,Math.abs(v-z)-rz)
  return dx*dx+dz*dz<(r+margin)**2
 })
}
function verge30(x,z,rx,rz,check=()=>true){
 for(let n=0;n<2800;n++){
  let a=n*2.399963,d=.19*Math.sqrt(n),u=x+d*Math.cos(a),v=z+d*Math.sin(a)
  if(Math.abs(u)>21.5-rx||Math.abs(v)>20.65-rz||!clearLane30(u,v,rx,rz))continue
  if(reserve47(u,v,rx+.22,rz+.22)||roofs(u,v,Math.min(rx,rz)+.2)||wet(u,v,rx+.45)||dist(u,v,16,16)<5.05+rx||dist(u,v,fxWater,-19)<3.05+rx)continue
  if(blocks.some(([bx,bz,w,h,c=1,t=0])=>Math.abs((u-bx)*c-(v-bz)*t)<w+rx+.1&&Math.abs((v-bz)*c+(u-bx)*t)<h+rz+.1))continue
  if(!check(u,v))continue
  return [u,v]
 }
 return null
}
function openField(x,z,pad=0){return !reserve47(x,z,pad+.33)&&!wet(x,z,pad+.44)&& dist(x,z,16,16)>5+pad&&!coords.some(([a,b])=>Math.abs(a-x)<3.15+pad&&Math.abs(b-z)<2.79+pad)&&!roads.some(([u,v,r])=>(x-u)**2+(z-v)**2<(r+pad+.21)**2)&&!(x< -13&&z>1&&z<4)&&!(z>13&&x<8&&x>-9)}


for(let j=0;j<32000;j++){ctx.fillStyle=pick(['#fff9aa44','#78462916','#ffefaa46']);ctx.fillRect(rand()*60-30,rand()*60-30,.05+rand()*.16,.07)}
const ponts72=[];function bal72(x,z){return opts.fx===false?0:(.013+.033*Math.max(0,1-Math.hypot(pos.x-x,pos.z-z)/2.4))*Math.sin(tick*3.1+z)}
const bridges=[-9.75,-1.25,9],riverColor='#4cbac8'
function stream(z){return 12.12+.166*z+.53*Math.sin(z*.64)}
function crossing(z){return bridges.some(b=>Math.abs(z-b)<.81)}
function wet(x,z,pad=0){return z>=-18.7&&z<13.45&&Math.abs(x-stream(z))<1.17+pad}
function deck(x,z){if(Math.abs(x-26)<1.07&&Math.abs(Math.abs(z-32)-7)<1.68)return .23;return crossing(z)&&Math.abs(x-stream(z))<1.96?.19+bal72(stream(bridges.find(b=>Math.abs(b-z)<.81)),bridges.find(b=>Math.abs(b-z)<.81)):0}
let brook=group(world)
for(let [r,c] of [[1.48,'#d7c58d'],[1.21,'#8bdac8'],[.99,riverColor]])for(let z=-19;z<13.7;z+=.075)dot(stream(z),z,r,c)
for(let b of bridges){
let x=stream(b);let susp=group(world);ponts72.push({g:susp,x,z:b});bridge51(susp,x,b)
for(let j=-6;j<=6;j++)B(susp,j%3?'#bd7341':'#d18b52',x+j*.316,.092,b,.298,.205,2.1)
for(let s of [-1,1]){
for(let j of [-1.76,0,1.76]){
C(susp,wood,x+j,.47,b+s,.19,.98,.19);C(susp,'#f3d09e',x+j,.96,b+s,.21,.068,.21)}
rope44(susp,x,b+s)
}batch(susp)}
let fxWater=stream(-18.5)
block(fxWater,-20.3,5.75,3.39)
for(let k=-3;k<=3;k++){
let h=3.9-.33*Math.abs(k);L(brook,k%2?'#88918a':'#708384',fxWater+k*.89,h*.38,-20.5,2.51,h*1.5,3.75)
L(brook,'#8abb56',fxWater+k*.89,h-.1,-20.57,2.31,.91,2.48)}
for(let s of [-1,1])for(let n=0;n<63;n++){let z=n*.48-18.2,x=stream(z)+s*(1.24+.12*Math.sin(n*39))
if(bridges.some(t=>Math.abs(z-t)<1.29))continue
if(n%3==0)L(brook,n%2?'#b8b695':'#9bad98',x,.098,z,.34+.21*Math.cos(n),.33,.58)
if(n%4==0)for(let k=0;k<4;k++)K(brook,'#74ad4b',x+s*.21,.19,z+k*.11,.12,.55+.19*Math.sin(n+k),.13).rotation.z=k*.22-.37}
L(brook,'#435f70',fxWater,2.77,-19.67,2.49,.98,1.26)
for(let j of [-3,-2,-1,1,2,3]){let u=fxWater+j*.78,y=3.79-.32*Math.abs(j),z=-20.42+.18*Math.cos(j*7);L(brook,'#deeff2',u,y,z,1.26,.32,1.3);stone50(brook,fxWater+Math.sign(j)*(1.05+Math.abs(j)*.42),y-.86,-19.22,.93,.89,1.23)}
batch(brook)
let waves=new T.InstancedMesh(low,new T.MeshBasicMaterial({color:'#d2fffa'}),162),wm=new T.Object3D()
waves.frustumCulled=false;world.add(waves)
function riverTime(t){
for(let j=0;j<162;j++){
if(j<86){let z=-18+(j*9.137+t*1.52)%31;wm.position.set(stream(z)+.81*Math.sin(j*137),.026,z);wm.scale.set(.043,.013,.18+.14*Math.sin(t*4+j))}
else if(j<108){let f=(j*.618+t*1.32)%1,u=.42*Math.sin(j*16);wm.position.set(fxWater+u*(1.58+f*f*.74)+.075*Math.sin(7*f),3.48-3.41*f*f,-19.405+2.16*f-.23*f*f+.095*Math.sin(17*u));wm.scale.set(.031,.102+.24*f,.043)}
else if(j<132){let f=(j*.618+t*1.56)%1;wm.position.set(fxWater+1.08*Math.cos(j*2.39),.058+.47*f*(1-f),-17.68+.21*Math.sin(j)+f*.51);wm.scale.set(.48-.24*f,.16+.08*Math.sin(f*3),.45-.24*f)}
else{wm.position.set(16+3.46*Math.cos(j*2.32+.17*t),.103,16+(j%3+.88)*Math.sin(j*2.32+.17*t));wm.scale.set(.35+.26*Math.cos(t*2+j),.02,.087)}
wm.updateMatrix();waves.setMatrixAt(j,wm.matrix)}
waves.instanceMatrix.needsUpdate=true}


plaza48(ctx);let tex=new T.CanvasTexture(ground);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;hillMesh()
for(let j=-25;j<=25;j+=2.45)for(let s of [-1,1]){tree(j,24*s+rand()*2,1.3);tree(24*s,j,1.35)}
for(let [x,z,h] of [[-8.8,-5,.93],[.08,-4,1.04],[3.32,-7.2,.83],[9.2,-2.62,.92],[5.3,4,.83],[-6.3,2.4,.74],[-12.6,4,.95],[-14,-12,1.17],[9,14,1.16],[20.7,16,.91],[-11,15,1.2]])tree(x,z,h)
for(let k=0;k<110;k++){let x=rand()*43-21.5,z=rand()*41-20.5;if(openField(x,z,1.13)&&!blocks.some(([a,b])=>dist(a,b,x,z)<2.33))tree(x,z,.72+rand()*.61)}
for(let [x,z,n] of [[-21,-8.84,3],[-7.9,-1.05,2],[-8,12.25,3],[13.8,-7.28,1]])fence(x,z,n)
const vergeStart30=fixed.children.length;for(let j=0;j<1750;j++){let x=rand()*44-22,z=rand()*43-22;if(!openField(x,z))continue
if(j%7==0)blooms(x,0,z,4)
else if(j%17==0){for(let k=0;k<3;k++)L(fixed,pick(['#529a50','#80b444','#619f43']),x+k*.36,.23,z+.18*Math.sin(k),.82,.54+rand()*.47,.88)}
else for(let k=-1;k<=1;k++)K(fixed,pick(['#72aa47','#80b54a','#adc849']),x+k*.095,.105,z,.1,.15+rand()*.29,.09).rotation.z=-k*.41}
for(let [x,z,r] of roads)if(rand()<.21){let angle=rand()*6.28,X=x+Math.sin(angle)*(r+.33),Z=z+Math.cos(angle)*(r+.33);if(openField(X,Z))blooms(X,0,Z,4)}
const vergePlants30=fixed.children.slice(vergeStart30)
for(let k=0;k<42;k++){let t=rand()*6.28,x=16+Math.sin(t)*4.7,z=16+Math.cos(t)*4.24;if(z<13&&Math.abs(x-16)<1.55)continue
L(fixed,'#a6a688',x,.13,z,.44,.38,.38)
for(let j=0;j<3;j++)K(fixed,leaf,x+j*.12,.32,z,.11,.44+rand()*.54,.13).rotation.z=j*.24-.19}
for(let j=0;j<11;j++){let x=16+Math.cos(j*2.39)*3.29,z=16+Math.sin(j*2.39)*2.74;if(z<14.5&&Math.abs(x-16)<1.55)continue;C(fixed,'#69ac75',x,.112,z,.58,.051,.51);O(fixed,'#ffbdbc',x,.22,z,.28,.21,.24)}
let spring=group(fixed,3.04,0,.2),spray=group(world,3.04,0,.2)
block(3.04,.2,2.14,2.14);fountain51(spring)
C(spring,'#988478',0,.23,0,2.57,.48,2.57);C(spring,'#74dadd',0,.51,0,2.38,.11,2.38)
for(let j=0;j<16;j++){let t=j*Math.PI/8;B(spring,j%2?'#e7c696':'#f3d9b3',1.22*Math.sin(t),.51,1.22*Math.cos(t),.476,.27,.25).rotation.y=t}
C(spring,'#f8deb4',0,.87,0,.34,.81,.34);C(spring,'#fff0c9',0,1.26,0,1.19,.24,1.19);O(spring,'#87e2ea',0,1.42,0,1.03,.28,1.03)
const water23=new T.MeshStandardMaterial({color:'#bfefff',transparent:true,opacity:.5,roughness:.3,depthWrite:false})
const gouttes110=new T.InstancedMesh(ball,water23,24),goutte110=new T.Object3D();gouttes110.castShadow=gouttes110.receiveShadow=true;gouttes110.frustumCulled=false;goutte110.scale.set(.042,.082,.042);spray.add(gouttes110)
let signs=[[-2.65,1.5],[-11,1.31],[9.77,9.43],[2.65,-9.12]].map(([x,z])=>verge30(x,z,.78,.12,(u,v)=>dist(u,v,-4.95,3.15)>2.08&&dist(u,v,3,4.3)>2.1)).filter(Boolean)
for(let [x,z] of signs){block(x,z,.24,.21);B(fixed,wood,x,.7,z,.14,1.52,.14);for(let s of [-1,1]){B(fixed,s==1?'#508375':'#b76945',x+s*.16,1.12+s*.2,z,1.33,.36,.15);for(let k of [-1,1])B(fixed,cream,x+s*.54,1.12+s*.2+k*.054,z+.085,.178,.057,.032).rotation.z=-k*s*.68}}
let smoke=group(world),puff=new T.MeshBasicMaterial({color:'#fffbed',transparent:true,opacity:.39,depthWrite:false})
for(let i of [0,2,3,9,10])for(let j=0;j<4;j++){let [x,z]=local(i,i?1.64:1.23,i?-1:-.75),o=L(smoke,puff,x,5,z,.24,.22,.21);o.castShadow=false;o.userData={x,z,j,home31:i}}
let motes=group(world),glint=new T.MeshBasicMaterial({color:'#fff18a'})
for(let i=0;i<80;i++){let a=mesh(motes,low,glint,rand()*36-18,1,rand()*36-18,.07,.07,.07);a.castShadow=false}


C(fixed,'#f3d09a',16,.008,16,10,.05,9);block(16,16,7.88,7.55)
for(let k=0;k<55;k++){let x=rand()*8-4,z=rand()*7-3.5;if(Math.hypot(x,z)<3.86)O(fixed,'#98e2e4',16+x,.08,16+z,.62,.016,.081)}
for(let j=0;j<7;j++)B(fixed,wood,16,.146,11.72+j*.35,2.3,.16,.33)

let mill=group(fixed,6,0,17),rotor=group(world,6,3.8,18.43)
block(6,17,2.4,2.4)
C(mill,cream,0,2,0,2.6,4,2.6);K(mill,red,0,4.82,0,3.45,2.15,3.45);B(mill,wood,0,.81,1.24,.91,1.62,.26)
for(let i=0;i<4;i++){let vane=group(rotor);vane.rotation.z=i*Math.PI/2;B(vane,wood,0,1.41,0,.13,2.86,.13);B(vane,cream,.32,1.83,0,.59,2,.08);for(let h=1;h<=3;h++)B(vane,wood,.31,h*.61+.6,.08,.61,.082,.08)}
O(rotor,gold,0,0,.07,.55,.55,.55);batch(rotor)
for(let j=0;j<10;j++)for(let k=0;k<8;k++){let x=-8+k*.67,z=14+j*.53;if(!clearLane30(x,z,.15,.15,.1)||roofs(x,z,.2))continue;C(fixed,'#c29b42',x,.34,z,.06,.65,.06);L(fixed,j%2?gold:'#f6c051',x,.72,z,.32,.71,.3)}
for(let j=0;j<3;j++){let x=-20+j*1.25,z=19.4;C(fixed,'#efb441',x,.58,z,1.12,1.18,1.12).rotation.z=1.57;for(let s of [-1,1])C(fixed,wood,x+s*.34,.58,z,1.16,.06,1.16).rotation.z=1.57}
for(let [x,z] of [[-3.68,1.42],[5.49,-1.23],[-10,1.71],[9.88,-1.25],[12.35,10.82],[-2.65,11.45],[-1.66,-8.01],[14.53,-8.75]].map(([x,z])=>verge30(x,z,.31,.31,(u,v)=>dist(u,v,-4.95,3.15)>2.15&&dist(u,v,3,4.3)>2.1&&signs.every(([a,b])=>dist(u,v,a,b)>1.4))).filter(Boolean)){
block(x,z,.28,.28);C(fixed,wood,x,.95,z,.145,1.96,.145);C(fixed,dark,x,.21,z,.29,.42,.29);B(fixed,new T.MeshBasicMaterial({color:'#fff19a'}),x,2.05,z,.39,.52,.39);K(fixed,'#31524d',x,2.49,z,.75,.41,.75)
let glow=new T.PointLight(0xffaf43,8,4);glow.position.set(x,1.52,z);world.add(glow);lamps.push(glow)}
let flutter=[]
for(let j=0;j<14;j++){let f=group(world);f.userData={x:rand()*24-12,z:rand()*23-12};flutter.push(f);for(let s of [-1,1])O(f,j%2?white:'#ff92cd',s*.088,0,0,.196,.059,.24)}


const lands=['Bois des lanternes','Pics de givre','Port Corail','Ruines du soleil'],bases=[[-36,0],[3,-36],[36,0],[3,36]],shrines=[],sanctuaries=['Crypte des spores','Mine de glace','Caverne des marées','Temple de l’aube'],guardians=[15,14,17,16],inks=['#cf97fc','#b6f5ff','#49d6e0','#ffc649']
function region(x,z){if(district48(x,z))return -1;return x< -22?0:z< -21?1:x>22?2:z>21?3:-1}
function inside(x,z){if(district48(x,z))return true;if(x>44.7&&Math.abs(z-1.42)>.92)return false;return Math.abs(x)<=22&&Math.abs(z)<=21||Math.abs(x)<=48&&Math.abs(z)<=11||Math.abs(x-3)<12&&Math.abs(z)<=48}
const seaglass=group(world)
function pine(p,x,z,h,snow){
C(p,wood,x,h*.21,z,.39,h*.42,.39);if(h>2.65&&!snow)branches50(p,x,z,h,true,null);for(let n=0;n<3;n++){let y=h*(.41+n*.2),w=h*(.6-n*.104);K(p,n?'#398779':'#326760',x,y,z,w,h*.48,w);if(snow)K(p,'#e4faff',x,y+h*.06,z,w*.9,h*.44,w*.9)}}
function mushroom(p,x,z,h,k){
C(p,'#ffecdb',x,h*.36,z,h*.32,h*.72,h*.32);O(p,k,x,h*.76,z,h*1.1,h*.61,h*1.1)
for(let j=0;j<5;j++)O(p,cream,x+h*.32*Math.cos(j*1.26),h*.99,z+h*.32*Math.sin(j*1.26),.165*h,.08*h,.165*h)}
function column(p,x,z,h){
B(p,'#b57b54',x,.26,z,1.18,.52,1.18);C(p,'#e2af7b',x,h*.5+.28,z,.85,h,.85);B(p,'#f3d09a',x,h+.29,z,1.27,.39,1.27)
for(let y of [.66,h-.12])C(p,wood,x,y,z,.95,.16,.95)}
// 0.20 • Arches des Gardiens
const gates20=[],pulse20={value:0}
function gate20(parent,i,x,z,scale=1,compact=false){
 const root=group(parent,x,0,z),p=group(root),prism=group(root),fx=group(root)
 root.scale.setScalar(scale)
 const [ash,mid,light,trim,gem,deep]=[
 ['#372846','#685378','#9f80a7','#dbad69','#f9a5ff','#572586'],
 ['#264464','#52789e','#98c4de','#ceeff5','#66f2ff','#1554a0'],
 ['#164456','#28777e','#65b7b0','#ecc17b','#51ffe4','#06556b'],
 ['#783737','#b85c35','#ed9752','#ffcf69','#ffdc5e','#b7331d']][i]
 const glow=new T.MeshBasicMaterial({color:gem}),hot=new T.MeshBasicMaterial({color:'#fff6c8'})
 function rod(g,c,a,b,r){
  let va=new T.Vector3(...a),vb=new T.Vector3(...b),dir=vb.clone().sub(va),o=C(g,c,...va.clone().lerp(vb,.5).toArray(),r,dir.length(),r)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return o
 }
 function ring(g,c,x,y,z,r,w){
  let m=new T.Mesh(new T.TorusGeometry(r,w,8,48),typeof c=='string'?mats[c]??=new T.MeshStandardMaterial({color:c}):c)
  m.position.set(x,y,z);g.add(m);return m
 }
 function jewel(g,x,y,z,h,c){
  let a=group(g,x,y,z)
  for(let side of [-1,1]){let m=K(a,side>0?c:mid,0,h*.239*side,0,h*.56,h*.48,h*.56);if(side<0)m.rotation.z=Math.PI}
  return a
 }
 const PI=Math.PI
 // A recessed, double-sided animated veil
 let mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:pulse20,tint:{value:new T.Color(gem)},depthTint:{value:new T.Color(deep)},openGate:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v;uniform float t,openGate;uniform vec3 tint,depthTint;
 void main(){
 vec2 a=vec2((v.x-.5)*2.87,v.y*3.79);float d=length(vec2(a.x,max(0.,a.y-2.28)));
 if(d>1.41)discard;
 vec2 p=(a-vec2(0.,1.89))*vec2(.73,.59);
 float r=length(p),ang=atan(p.y,p.x),w=ang*3.+r*7.-t*1.35;
 float f=sin(w+sin(t*.8+r*10.))*.5+.5;
 float wave=pow(.5+.5*sin(r*27.-t*2.7+sin(w)*1.6),5.);
 float rim=exp(-max(0.,1.36-d)*5.);
 vec3 col=depthTint*(.21+.53*f)+tint*(.045+r*.06+.15*wave*f+.76*rim);
 col+=tint*(.25+openGate*.35)*exp(-r*r*5.)+tint*.34*exp(-a.y*3.);
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})
 let veil=new T.Mesh(new T.PlaneGeometry(2.87,3.79),mat);veil.position.set(0,1.895,.11);root.add(veil)
 // voussoirs
 for(let j=0;j<15;j++){
  let a=(j+.5)*PI/15,s=Math.sin(a),c=Math.cos(a),r=1.79
  let v=group(p,c*r,2.28+s*r,0);v.rotation.z=a
  B(v,ash,0,0,0,1.14,.486,.93)
  B(v,j%2?mid:light,0,0,.26,.88,.376,.64)
  B(v,trim,-.348,0,.59,.117,.336,.11)
  B(v,mid,.39,0,.18,.16,.48,.84)
  if(j%2==1)B(v,glow,.08,0,.608,.15,.15,.06).rotation.z=PI/4
  if(i==1){
   O(v,'#f3fdff',.467,0,.12,.27,.68,.99)
   if(j%2==0)K(p,'#c7f5ff',c*1.34,2.24+s*1.35,.49,.136,.3+.36*Math.abs(c),.13).rotation.z=PI
  }
  if(i==0){L(v,'#5b9761',.47,0,.15,.39,.61,.92);if(j%3==0)mushroom(p,c*2.18,2.31+s*2.18,.27,.56,'#ec7ba7')}
  if(i==2){O(v,cream,.42,0,.55,.24,.21,.23);if(j%2==1)K(v,'#ff9877',.64,0,0,.34,.64,.41).rotation.z=-PI/2}
  if(i==3)K(v,gold,.75,0,0,.36,j%2?.91:.68,.33).rotation.z=-PI/2
 }
 for(let s of [-1,1]){
  let x=1.79*s
  B(p,ash,x,1.22,0,1.01,2.44,1.24)
  for(let j=0;j<4;j++)B(p,j%2?light:mid,x,.53+j*.49,.04,.89,.46,1.31)
  for(let [y,w,h,c] of [[.19,1.38,.38,ash],[.45,1.19,.14,trim],[2.12,1.16,.19,ash],[2.29,1.34,.16,trim]])B(p,c,x,y,0,w,h,1.47)
  B(p,trim,s*1.4,1.26,.644,.095,1.73,.14)
  B(p,glow,s*1.31,1.22,.56,.05,1.97,.071)
  B(p,ash,x,1.31,.72,.44,1.32,.11)
  for(let j=0;j<3;j++)B(p,j==1?glow:trim,x,.93+.37*j,.82,.22,.22,.09).rotation.z=.785
  for(let j=0;j<3;j++){
   let h=[1.43,2.26,1.15][j],u=s*(2.5+j*.43),v=j*.32-.48
   L(p,j==1?mid:ash,u,h*.34,v,1.32,h,1.46)
   if(i==1){O(p,'#f3fdff',u,h*.72,v,1.34,.42,1.22);jewel(p,u,h*.84,v+.51,h*.8,j%2?'#84e6fa':'#52ace0').rotation.z=-s*.26}
   if(i==0){L(p,'#639a57',u,h*.72,v,1.46,.56,1.44);mushroom(p,u,h*.78,v+.28,.62+j*.17,j==1?'#bf72ed':'#eb7993')}
   if(i==2)for(let l=-1;l<=1;l++)rod(p,l?'#fb795b':'#ffa391',[u,.31,v+.52],[u+.27*l,h*.76-.21*Math.abs(l),v+.5],.17)
   if(i==3){C(p,light,u,h*.55,v,.82,h*1.1,.82);B(p,trim,u,h*1.1,v,1.04,.2,1.04)}
  }
  for(let j=0;j<2&&!compact;j++){
   let a=s*(2.14+j*.41),b=1.36+j*2
   block(root.position.x+(i<2?a:-a),root.position.z+(i<2?b:-b),.54,.54);C(p,ash,a,.31,b,.68,.62,.68);C(p,trim,a,.61,b,.75,.104,.75)
   C(p,glow,a,.86,b,.389,.47,.389);K(p,mid,a,1.18,b,.74,.34,.74);O(p,trim,a,1.39,b,.14,.18,.14)
   for(let q of [-1,1])B(p,ash,a+.207*q,.86,b,.065,.51,.09)
  }
 }
 for(let j=0;j<3;j++){
  let r=2-j
  B(p,ash,0,.046+j*.078,.51+r*.49,3.62+r*.33,.132,.59)
  B(p,j%2?mid:light,0,.118+j*.078,.51+r*.49,3.7+r*.33,.073,.58)
  B(p,glow,0,.085+j*.078,.81+r*.49,2.61,.03,.044)
 }
 // Regional crest and floating seal
 C(p,ash,0,4.22,.65,1.25,.32,1.25).rotation.x=PI/2
 ring(prism,trim,0,4.22,.83,.538,.065)
 ring(prism,glow,0,1.94,.34,.65,.023)
 ring(prism,trim,0,1.94,.34,.746,.019)
 for(let j=0;j<12;j++){let a=j*PI/6;B(p,hot,.76*Math.sin(a),1.94+.76*Math.cos(a),.38,.062,.062,.036).rotation.z=a+.785}
 for(let [y,z,r] of [[4.22,.862,.398],[1.94,.39,.49]]){
 let face=group(p,0,y,z);face.scale.setScalar(r)
 if(i==1)for(let j=0;j<6;j++){let a=group(face);a.rotation.z=j*PI/3
 B(a,hot,0,.49,0,.101,.98,.088)
 for(let s of [-1,1])rod(a,glow,[0,.47,0],[.26*s,.754,0],.11)}
 if(i==0){O(face,hot,0,-.3,0,.45,1,.24);O(face,glow,0,.27,0,1.65,.97,.37);for(let n=-1;n<=1;n++)O(face,hot,.41*n,.47-.12*Math.abs(n),.17,.239,.21,.09)}
 if(i==2){O(face,glow,0,-.21,0,1.25,1.21,.38);K(face,glow,0,.39,0,1.14,1.16,.35);O(face,hot,-.21,-.37,.19,.22,.31,.06)}
 if(i==3){O(face,hot,0,0,0,1.08,1.08,.25);for(let j=0;j<10;j++){let a=group(face);a.rotation.z=j*PI/5;K(a,glow,0,.809,0,.24,.42,.15)}}
 }
 batch(p)
 if(!compact&&i>=2){let back=group(root);back.scale.set(.996,.996,-.996);back.add(p.clone(),prism.clone())}
 let motes=new T.InstancedMesh(low,glow,32);motes.frustumCulled=false;fx.add(motes)
 gates20.push({root,mat,motes,i,scale,x,z,compact,glow})
 return root
}
function animate20(){
 pulse20.value=tick
 for(let g of gates20){
 let done=!!unlocked17(g.i)
 if(g.done!==done){g.done=done;g.mat.uniforms.openGate.value=done?1:0;g.glow.color.set(done?'#ffeb83':inks[g.i])}
 if(g.compact&&!run17||!g.compact&&(room>=0||battle||dist(pos.x,pos.z,g.x,g.z)>30))continue
 for(let j=0;j<32;j++){
 let t=(j*.618+tick*.24)%1,b=.05+.035*Math.cos(tick*3+j)
 dummy.position.set((.38+1.63*Math.sin(j*89)**2)*Math.cos(j*2.4+tick*.4),.26+3.46*t,.68+.64*Math.cos(j+tick))
 dummy.scale.setScalar(b*Math.sin(t*3.14));dummy.updateMatrix();g.motes.setMatrixAt(j,dummy.matrix)}
 g.motes.instanceMatrix.needsUpdate=true
 }
}

function iris20(i){
 document.getElementById('cross20')?.remove()
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 document.getElementById('portalFlash')?.remove()
 let el=document.createElement('div'),c=inks[i-13]||'#93f8de'
 el.id='portalFlash';el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:340;background:radial-gradient(circle,#fffbdc 2%,'+c+' 16%,#201636 56%);display:grid;place-items:center'
 document.body.append(el)
 el.animate([{opacity:.95,transform:'scale(1)'},{opacity:.49,transform:'scale(2.2)',offset:.41},{opacity:0,transform:'scale(4)'}],{duration:760,easing:'ease-out'}).onfinish=()=>el.remove()
 note(244+i*13,.51,.047,822)
}

// Sentiers continus, peints en coordonnées monde
const soils20=['#759965','#d6e8f4','#f3d996','#d79d61']
function terrain20(c,i,main){
 const [x,z]=bases[i],axis=i%2,dir=i==0||i==1?-1:1
 let seed=23+i*441,ran=()=>((seed=seed*16807%2147483647)/2147483647)
 function dot20(u,v,w,h,k){c.fillStyle=k;c.beginPath();c.ellipse(u,v,w,h,0,0,Math.PI*2);c.fill()}
 c.save()
 if(main){
 c.save();if(axis)c.transform(0,dir,1,0,x,0);else c.transform(dir,0,0,1,0,z)
 let grad=c.createLinearGradient(18.9,0,24.5,0)
 grad.addColorStop(0,soils20[i]+'00');grad.addColorStop(.5,soils20[i]+'90');grad.addColorStop(1,soils20[i])
 c.fillStyle=grad;c.fillRect(18.9,-13.5,6.6,27)
 for(let j=0;j<390;j++){
 let b=27*ran()-13.5,a=21.4+ran()*3+Math.sin(b*1.35)*.66
 dot20(a,b,.15+ran()*.71,.17+ran()*.51,soils20[i]+'66')}
 c.restore()
 }else{
 c.fillStyle=soils20[i];c.fillRect(x-14,z-14,28,28)
 for(let j=0;j<590;j++)dot20(x+ran()*27-13.5,z+ran()*27-13.5,ran()*.9+.2,ran()*.56+.1,j%2?'#fffbd323':'#4622570c')}
 if(!main)paintRoads49(c,x-13.5,z-13.5,27,27)
 else if(axis)paintRoads49(c,-10,dir>0?18.9:-25,26,6.1)
 else paintRoads49(c,dir>0?18.9:-25,-13.5,6.1,27)
 c.restore()
}
function floors20(i){
 const [x,z]=bases[i],canvas=document.createElement('canvas');canvas.width=canvas.height=768
 let c=canvas.getContext('2d');c.scale(768/27,768/27);c.translate(13.5-x,13.5-z);terrain20(c,i,false);if(i%2)for(let a of districts48)if((a.z<0)===(i===1))fringe48(c,a)
 let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 let geo=new T.PlaneGeometry(27,27);geo.rotateX(-Math.PI/2)
 let a=geo.attributes.position,uv=geo.attributes.uv
 for(let j=0;j<a.count;j++){
 let key=i%2?'Z':'X',v=a['get'+key](j)
 if(v*(i<2?1:-1)>0){
 a['set'+key](j,Math.sign(v)*11.02)
 if(i%2)uv.setY(j,.5-Math.sign(v)*11.02/27);else uv.setX(j,.5+Math.sign(v)*11.02/27)
 }}
 let o=new T.Mesh(geo,new T.MeshStandardMaterial({map}));world.add(o);o.position.set(x,.002,z);o.receiveShadow=true
}
function wayside20(i){
 let g=group(world),r=i%2,sign=i<2?-1:1
 for(let side of [-1,1])for(let j=0;j<28;j++){
 let d=19.5+j*.41,b=side*(2.06+Math.sin(j*54+side)*.49+(j%3)*1.02),x=r?3+b:d*sign,z=r?d*sign:b
 let h=groundY(x,z)
 if(roofs(x,z,.65)||wet(x,z)||!verge49(x,z,.59)||!off44(x,z,.36,.36,.2)||!clearLane30(x,z,.43,.43))continue
 if(j==14||j==9){
 C(g,wood,x,h+.68,z,.162,1.36,.162)
 B(g,'#594239',x,h+1.24,z,.48,.12,.48)
 B(g,new T.MeshBasicMaterial({color:'#ffdc85'}),x,h+1.5,z,.36,.46,.36)
 K(g,'#475069',x,h+1.94,z,.77,.48,.77);O(g,gold,x,h+2.19,z,.14,.17,.14)
 }else if(i==1){L(g,'#869ba4',x,h+.11,z,.91,.46,.86);O(g,'#ecfbff',x,h+.26,z,.95,.27,.87);if(j%4==0)pine(g,x,z,1.8+j*.039,true)}
 else if(i==0){mushroom(g,x,z,.44+j%3*.28,j%2?'#dc81bd':'#ab86d0');L(g,leaf,x+.2,h+.11,z,.5,.49,.5)}
 else if(i==2){if(j%3==0)continue;for(let k=-1;k<=1;k++)O(g,'#75a860',x+.16*k,h+.24,z,.21,.76,.19).rotation.z=k*-.54;L(g,'#ffe7c0',x,h+.12,z+.31,.55,.3,.46)}
 else {L(g,'#bf7845',x,h+.13,z,.92,.6,.77);if(j%7==0)column(g,x,z,1.45)}
 }
 batch(g)
}
let oldRegion20=-1
function arrival20(){
 if(intro||room>=0||run17||battle||flight18)return
 let i=region(pos.x,pos.z)
 if(i==oldRegion20)return
 oldRegion20=i
 if(isle18(pos.x,pos.z)>=0)return
 let title=document.createElement('div')
 document.getElementById('cross20')?.remove()
 title.id='cross20';title.style.cssText='position:fixed;top:15%;left:50%;transform:translateX(-50%);z-index:12;pointer-events:none;color:#fff4d9;text-shadow:0 2px 6px #302230;text-align:center;padding:10px 56px;font: bold 24px Georgia;white-space:nowrap;background:linear-gradient(90deg,transparent,#24203e96,transparent)'
 title.textContent='✧　'+(lands[i]||'Mossyvale')+'　✧';document.body.append(title)
 title.animate([{opacity:0},{opacity:1,offset:.24},{opacity:1,offset:.7},{opacity:0}],{duration:2450}).onfinish=()=>title.remove()
 note([329,523,392,440][i]||294,.48,.034)
}


function buildLand(i){
let [x,z]=bases[i],p=group(world,x,0,z),k=inks[i],soil=['#709579','#d4e6f4','#f3d38c','#ce975b'][i]
B(p,soil,0,-.43,0,27,.77,27);floors20(i)
for(let j=0;j<360;j++){let u=rand()*26-13,v=rand()*26-13;L(p,i==1?'#e7fafd':i==2?'#ffe4ab':i==3?'#dfab67':'#82a678',u,.021,v,.12+rand()*.28,.033,.19)}
for(let j=-12;j<=12;j+=2.37)for(let s of [-1,1])for(let b of [0,1]){
let u=b?j:12.41*s,v=b?12.4*s:j
if(i==2&&u>8||Math.abs(j)<2.57&&(i==0&&u>12||i==2&&u< -12||i==1&&v>12||i==3&&v< -12))continue
let border=(i==0&&u>12||i==2&&u< -12||i==1&&v>12||i==3&&v< -12)
if(border&&Math.abs(j)<9){rand();continue}
if(i==1){let h=3+rand()*5;for(let s of [-1,1]){let dx=s*(1.17+.28*Math.sin(j+v)),dz=.74*Math.cos(j+u);L(p,s<0?"#789099":"#9dabb8",u+dx,h*.21,v+dz,2.77,h*.71,2.89).rotation.z=-s*.22;L(p,"#e7faff",u+dx*1.16,h*.51,v+dz,1.94,h*.27,2.22)}K(p,'#8397ac',u,h*.45,v,5.6,h,5.6);K(p,'#f7ffff',u,h*.78,v,3.35,h*.57,3.35)}
else if(i==0)pine(p,u,v,v>11&&u>1&&u<11?1.28+rand()*.82:3.6+rand()*2.9,false)
else{let h=rand();if(i===2&&v>11&&x+u<37.4||i===3&&Math.abs(u)>12&&j%5<3)continue;let low=v>12&&Math.abs(u+(i==2?4:0))<5.7;L(p,i==3?'#bc794e':'#d7ae77',u,low?.06:.52,v,2.51,low?.53+h*.43:1.55+h*1.52,2.68)}}
for(let s of [-1,1]){
if(i<2)for(let j=0;j<7;j++){let u=s*(5.68+rand()*4.82),v=-9+j*2.83;if(Math.abs(v)<1.55)continue;if(i===0&&reserve45(u,v)){rand();continue}if(i===0&&Math.abs(u+4.2)<3.65&&Math.abs(v-4.6)<2.78){rand();continue}pine(p,u,v,2.91+rand()*2,i==1);block(x+u,z+v,.53,.53)}
if(i==0)for(let j=0;j<15;j++){let u=s*(2+rand()*7),v=(j%2?1:-1)*(2.06+rand()*7.65);if(reserve45(u,v)){rand();continue}if(Math.abs(u+4.2)<3.1&&Math.abs(v-4.6)<2.35){rand();continue}mushroom(p,u,v,.77+rand()*1.46,j%2?'#cf69ae':'#8666b5')}
if(i==1)for(let j=0;j<12;j++){let u=s*(2.45+rand()*6.97),v=rand()*17-8;K(p,j%2?'#8dd9e7':'#91bdeb',u,.88,v,.81,2.04,.91)}
if(i==3)for(let j=0;j<6;j++){let u=s*(4+.74*Math.cos(j)),v=-8+3.36*j;column(p,u,v,1.2+rand()*2.78);block(x+u,z+v,.95,.95);L(p,'#ba7442',u+s*2,.68,v,2,1.61,1.52)}
}
if(i==2){
B(p,'#4dced6',13,-.04,0,8.35,.17,26);for(let j=0;j<50;j++)O(p,'#a4f5ea',9.01,.058,j*.52-13,1.24,.058,1.08)
for(let j=0;j<12;j++)B(p,wood,7.21+j*.42,.11,1.42,.39,.2,2.18)
for(let j=0;j<3;j++){let u=-7+j*5.73,v=-5.87;B(p,j%2?'#69babe':'#fff2c7',u,1.16,v,4.1,2.3,3.41);K(p,j==1?'#376885':'#e46e4e',u,3.21,v,5.89,2.13,5.69);B(p,wood,u,.93,v+1.74,1.14,1.86,.19)
for(let s of [-1,1]){B(p,'#4391a3',u+s*1.29,1.34,v+1.74,.81,.92,.17);B(p,white,u+s*1.29,1.38,v+1.86,.89,.091,.11)}
block(x+u,z+v,4.17,3.57);let q=item(x+u,z+v+2.64,['Étal du port','Taverne','Relais marin'][j],()=>enter(17+j));q.building=true}
for(let [u,v] of [[-8,4],[3.1,5.48],[6.62,-1.7],[5.3,8.29]]){
C(p,wood,u,1.45,v,.33,2.9,.33);for(let j=0;j<7;j++){let b=group(p,u,2.95,v);b.rotation.y=j*.898;O(b,j%2?'#5ea154':'#408648',.89,0,0,2.44,.37,.77).rotation.z=-.29}O(p,wood,u+.3,2.59,v,.44,.47,.44)}
item(x+8,1.41,'Pêcher en mer',fish)}
let u=i==2? -4:0,v=i==2?6.28:i==3?6:-5.68
let gate=gate20(world,i,x+u,z+v)
if(i>=2)gate.rotation.y=Math.PI
block(x+u,z+v,4.5,1.35)
let q=item(x+u,z+v+(i>=2?-1:1)*1.8,sanctuaries[i],()=>portal17(i),gate);q.building=true;shrines.push(q)
if(!i)forest45(p);restStop44(p,i,x,z);const chestZ=i==3?.94:2.56;item(x+2,z+chestZ,'Coffre de '+lands[i],()=>{let id='land'+i;if(S.cool[id])return msg('Coffre déjà ouvert');S.cool[id]=1;S.money+=20;S.bag.Cocon+=2;save();msg('20 pièces et deux cocons !')})
B(p,wood,2,.41,chestZ,1.05,.82,.74);B(p,gold,2,.59,chestZ,1.08,.12,.79);B(p,inks[i],2,.51,chestZ+.41,.18,.23,.08);for(let h of [-.38,.38])B(p,gold,2+h,.42,chestZ,.078,.86,.776)
batch(p)}
for(let i=0;i<4;i++){buildLand(i);wayside20(i)}
for(let j of [11,12]){
 let f=fronts[j],a=group(f,0,0,2.18),k=j==11?'#70efdf':'#cc9fff'
 for(let n=0;n<11;n++){let t=Math.PI*n/10;let m=B(a,n%2?'#5c5969':'#786d72',1.21*Math.cos(t),1.04+1.31*Math.sin(t),.11,.43,.45,.43);m.rotation.z=t}
 for(let s of [-1,1]){
 B(a,wood,1.19*s,.55,.13,.28,1.16,.41)
 B(a,gold,1.19*s,.75,.36,.33,.15,.13)
 K(a,k,s*1.65,.43,.46,.38,.99,.44).rotation.z=-s*.41}
 B(a,wood,0,2.42,.24,2.55,.29,.45)
 B(a,k,0,2.41,.57,.45,.45,.27).rotation.z=.785
 batch(a)
}
for(let j=0;j<35;j++)O(seaglass,'#d9ffff',45.8+rand()*3,.08,rand()*22-11,.62,.034,.096)
batch(seaglass)
function expeditions(){show('Les chemins de la vallée','<p>Rejoins un portail et saute de poteau en poteau pour ouvrir son sanctuaire. Tu peux aussi partir à pied par les quatre sorties du village.</p>'+shrines.map((q,i)=>btn(['← Ouest','↑ Nord','→ Est','↓ Sud'][i]+' · '+lands[i]+'<br><small>'+q.label+(unlocked17(i)?' · Ouvert':' · Parcours')+(S.cool['seal'+i]?'　★':'')+'</small>',()=>{closeUI();if(room>=0)leave();go(q.x,q.z,q)})).join('')+'<p>'+btn('Revenir à la fontaine',()=>{closeUI();if(room>=0)leave();let q=items.find(a=>a.label.startsWith('Fontaine'));go(q.x,q.z,q)})+'</p>')}
function ordeal(i){
 if(!hall21||hall21.j!=2||!solved21(i))return
 let done=S.cool['seal'+i],n=names[guardians[i]]
 show(sanctuaries[i],'<p>'+(done?'Insigne obtenu. Tu peux tenter une capture.':'Bats '+n+' pour gagner son insigne et deux cristaux.')+'</p>'+btn(done?'Rencontrer '+n:'Défier '+n,()=>done?fight(guardians[i]):fight(guardians[i],false,true),'green')+(done?btn('Sortir du sanctuaire',()=>{closeUI();leave()}):''))}


elevate()
function resize(){let a=innerWidth/innerHeight,w=zoom*Math.max(matchMedia("(pointer:coarse)").matches?.81:1.34,a);Object.assign(cam,{left:-w,right:w,top:w/a,bottom:-w/a});cam.updateProjectionMatrix();let d=ratio63();if(R.getPixelRatio()!==d)R.setPixelRatio(d);if(R.domElement.width!==Math.floor(innerWidth*d)||R.domElement.height!==Math.floor(innerHeight*d)||!R.domElement.style.width)R.setSize(innerWidth,innerHeight)}
onresize=resize;resize()
const eye=new T.PerspectiveCamera(72,innerWidth/innerHeight,.038,130),haze=new T.FogExp2('#cfedea',.038)
let first=false,tp=true,tpDist=4.4,jy=0,vy=0,yaw=-.73,pitch=.028,grab=null,dragged=false,eyeHeight=1.36
let dome=new T.Mesh(new T.SphereGeometry(102,48,30),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{sunset34:{value:0},morning34:{value:1},topTint:{value:new T.Color()},rim:{value:new T.Color()}},vertexShader:'varying vec3 dir; void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 dir; uniform vec3 topTint,rim;uniform float sunset34,morning34;
void main(){vec3 v=normalize(dir);float h=smoothstep(-.1,.69,v.y);vec3 col=mix(rim,topTint,h);float glow=pow(max(0.,dot(v,normalize(vec3(-.72,.41,-.5)))),86.);vec3 dir34=normalize(vec3(.18*morning34,.045+.15*sunset34,morning34));
 float d=distance(v,dir34);
 col=mix(col,mix(vec3(1.,.38,.14),vec3(.26,.26,.56),smoothstep(.01,.63,v.y)),sunset34*.77);
 col+=vec3(1.,.48,.13)*exp(-d*4.6)*sunset34;
 col=mix(col,vec3(1.,.94,.64),sunset34*(1.-smoothstep(.061,.067,d)));
 float w45=sin(v.x*12.+v.z*9.)*.02+v.y; float cloud45=.5+.5*sin(w45*87.+sin(v.x*22.)); col=mix(col, morning34<0.?vec3(1.,.58,.51):vec3(1.,.32,.19), .31*sunset34*cloud45*(1.-smoothstep(.0,.31,abs(w45-.19)))*smoothstep(.1,.24,d)); gl_FragColor=vec4(col+vec3(1.,.79,.45)*glow*.52*(1.-sunset34),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))
let clouds=group(scene),loft=group(scene)
scene.add(dome)
for(let i=0;i<13;i++)for(let j=-2;j<=2;j++)O(clouds,white,33*Math.cos(i*2.4)+j*1.76,9+4*Math.sin(i*1.37),33*Math.sin(i*2.4),5,3.55-Math.abs(j)*.83,4.7)
batch(clouds)
// Nuages : clairs dessus, ombrés dessous, et toujours accordés à l'heure et au temps qu'il fait.
const nuages110=new T.ShaderMaterial({uniforms:{clair:{value:new T.Color()},ombre:{value:new T.Color()},loin:{value:new T.Color()}},vertexShader:`varying vec3 n110,p110;
void main(){mat3 m=mat3(instanceMatrix);n110=mat3(modelMatrix)*(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);p110=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`varying vec3 n110,p110;uniform vec3 clair,ombre,loin;
void main(){vec3 n=normalize(n110),v=normalize(p110);float bord=1.-abs(dot(n,v));vec3 c=mix(ombre,clair,smoothstep(-.75,.55,n.y+bord*bord*.5));c=mix(c,loin,.18+.4*smoothstep(.3,.02,v.y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})
clouds.children.forEach(m=>{m.castShadow=false;m.receiveShadow=false;m.material=nuages110})
function teinter110(light){
 let u=nuages110.uniforms,cr=globalThis.dusk||0,gris=clamp(couverture76*.22+pluieMix76*.5,0,.9)*light
 u.clair.value.set('#3a4878').lerp(new T.Color('#ffffff'),light).lerp(new T.Color('#aab6bf'),gris).lerp(new T.Color('#ffd0a0'),cr*.75)
 u.ombre.value.set('#1d274d').lerp(new T.Color('#b4cbe4'),light).lerp(new T.Color('#74848f'),gris).lerp(new T.Color('#cf7f86'),cr*.7)
 u.loin.value.copy(dome.material.uniforms.rim.value)
}
for(let s of [-1,1]){B(loft,'#efd5a8',s*5.96,2.52,0,.2,2.1,9);B(loft,wood,s*5.82,3.28,0,.18,.21,9)}
B(loft,wood,0,3.32,-4.33,12,.56,.45);B(loft,'#f1d8b5',0,1.76,4.55,12,3.54,.18);B(loft,wood,0,1.23,4.4,1.95,2.47,.16);B(loft,'#558778',0,1.13,4.28,1.64,2.31,.1);O(loft,gold,-.51,1.12,4.17,.145,.145,.16)
B(loft,'#f7e4c4',0,3.6,0,12.1,.16,9.3)
for(let z of [-3,0,3])B(loft,wood,0,3.42,z,12,.21,.23)
batch(loft);loft.children.forEach(m=>m.castShadow=false)
function toggleView(){if(rowing48)return;pause76=performance.now()+170;
if(!first){first=true;tp=true}else if(tp)tp=false;else{first=false;tp=true}target=null;grab=null;keys={}
if(first){yaw=room<0?(Math.hypot(pos.x,pos.z)<2?-.72:Math.atan2(Math.sin(hero.rotation.y),-Math.cos(hero.rotation.y))):0;pitch=room<0?.035:-.09}
$('view').textContent=viewLabel();msg(!first?'Vue du dessus':touch24?tp?'3e personne':'1re personne':tp?'3e personne · la souris guide le regard, Tab rend le curseur':'1re personne · la souris guide le regard, Tab rend le curseur')}
function viewLabel(){return !first?'V · 3e personne':tp?'V · 1re personne':'V · Dessus'}
const canvas=R.domElement
canvas.onpointerdown=e=>{dragged=false;if(first&&!globalThis.regard120?.actif&&!battle&&$('veil').hidden){grab=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}}
canvas.onpointermove=e=>{if(!grab||!first||flight18?.dest)return;let x=e.clientX-grab[0],y=e.clientY-grab[1];if(!dragged&&Math.hypot(x,y)<3)return;dragged=true;grab=[e.clientX,e.clientY];let gain=e.pointerType==='touch'?clamp(470/Math.min(innerHeight,innerWidth),.9,1.55):1;yaw+=x*.005*gain*opts.sensitivity;pitch=clamp(pitch-y*.004*gain*opts.sensitivity,-1.23,1.04)}
canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>grab=null
// Les ombres restent calées sur une grille fixe : plus de contours qui grésillent en marchant.
const dir110=new T.Vector3(),dro110=new T.Vector3(),hau110=new T.Vector3()
function caler110(){
 let p=sun.position,t=sun.target.position,c=sun.shadow.camera,pas=(c.right-c.left)/sun.shadow.mapSize.x
 dir110.subVectors(p,t).normalize();dro110.set(0,1,0).cross(dir110).normalize();hau110.crossVectors(dir110,dro110)
 let a=t.dot(dro110),b=t.dot(hau110),da=Math.round(a/pas)*pas-a,db=Math.round(b/pas)*pas-b
 for(let v of [p,t])v.addScaledVector(dro110,da).addScaledVector(hau110,db)
}
function camera(x,z){
let fp=first&&!battle&&!placing&&!intro,open=fp&&room<0
hero.visible=!battle&&(!fp||tp);dome.visible=clouds.visible=open;loft.visible=fp&&!open&&!hall21&&!antre98();if(hall21)mood21()
$('aim').hidden=!fp||tp&&!globalThis.regard120?.vise||!$('veil').hidden;canvas.style.cursor=globalThis.regard120?.curseur||(fp?'grab':'default')
scene.fog=haze;if(!open)haze.density=0
let warm34=open||room<0&&!intro?globalThis.dusk||0:0;sun.position.set(x-12+warm34*14,23-14*warm34,z+9+warm34*(lens34&&S.clock%1440<720?-27:9));if(room>=0&&!hall21&&(room<11||room>=17))sun.position.set(x-6,13,z+6.5);sun.target.position.set(x,0,z);caler110()
if(!fp){if(battle){stage36.camera36();lumiere110.rendre(R,scene,cam,ambiance110());return}if(intro){let r=performance.now()/12500;cam.position.set(13*Math.sin(r),20+Math.cos(r)*2,26);cam.lookAt(-1.6,.64,0)}else{cam.position.set(x+4,26,z+31);cam.lookAt(x,0,z)}reflectWater(cam,x,z);if(lumiere110.etat.pret)lumiere110.rendre(R,scene,cam,ambiance110());return}let light=clamp((sun.intensity-.28)/1.86,0,1)
if(open){
haze.color.set('#202942').lerp(new T.Color('#e0f2ff'),light);haze.density=.021+.031*pluieMix76
dome.material.uniforms.rim.value.copy(haze.color);dome.material.uniforms.topTint.value.set('#142042').lerp(new T.Color(S.sky?'#88b4cb':'#69bbf6'),light)
dome.material.uniforms.rim.value.lerp(new T.Color('#ff8a55'),globalThis.dusk||0);haze.color.lerp(new T.Color('#f7a47c'),(globalThis.dusk||0)*.6);dome.position.copy(pos);clouds.position.copy(pos);clouds.rotation.y=tick*.004;teinter110(light)}
else loft.scale.x=room==0&&home33().large?1.45:1
eyeHeight+=((sitting?.97:ride?1.61:1.36)-eyeHeight)*.22
eye.position.set(pos.x,eyeHeight+(sitting?0:pos.y)+hero.userData.a.position.y*(tp?.17:.052),pos.z)
eye.rotation.set(pitch,-yaw,0,'YXZ')
if(flight18){airCam18()}else if(hall21&&tp){camera21()}else if(tp){let in_=room>=0,tall=tall24(),grotte98=antre98(),maison110=in_&&!grotte98&&!hall21,d=grotte98?4.7+tall*.5:maison110?4.7:in_?2.8+tall*.5:(tpDist+(globalThis.zoom110||0))*(1+tall*.4),at=k=>[pos.x-Math.sin(yaw)*k,pos.z+Math.cos(yaw)*k]
{let n=performance.now(),e=Math.min(.1,(n-camT110)/1000);camT110=n;if(!recul110||e>=.1)recul110=d;recul110+=(d-recul110)*(1-Math.exp(-e*(d<recul110?7:2.6)));if(!in_)d=recul110;else recul110=d;let v=pas110>5?1:0;large110+=(v-large110)*(1-Math.exp(-e*4))}
let [cx,cz]=at(d);if(grotte98){cx=clamp(cx,room===12?-2.75:-4.3,room===12?2.75:4.3);cz=clamp(cz,-3,5.9)}else if(maison110){let lx=room===0&&home33().large?8.1:5.55;cx=clamp(cx,-lx,lx);cz=clamp(cz,-3.9,6.9)}else if(in_){cx=clamp(cx,-5.5,5.5);cz=Math.min(cz,4.1)}
if(hall21){cx=clamp(cx,-5.43,5.43);cz=clamp(cz,-3.93,5.13);if(dist(cx,cz,pos.x,pos.z)<1.02)hero.visible=false}
let cy=pos.y+(in_?2.6:1.18+.322*d)-Math.sin(pitch)*d*.8;cy=grotte98?clamp(cy+.75,.8,4.1):maison110?clamp(2.75-Math.sin(pitch)*3.2,.7,3.7):in_?clamp(cy,.6,3.2):Math.max(cy,groundY(cx,cz)+.45)
eye.position.set(cx,cy,cz);globalThis.clearCam?.();if(maison110&&typeof interieur110!=='undefined')interieur110.facade.visible=cz<4.2;let avant98=grotte98?1.5:maison110?1.7:0;if(grotte98)sorties98[cle98()].visible=cz<4;eye.lookAt(pos.x+Math.sin(yaw)*avant98,pos.y+1.15+Math.sin(pitch)*1.5,pos.z-Math.cos(yaw)*avant98)}
eye.aspect=innerWidth/innerHeight;eye.fov=(tp?66:72)+tall24()*14+large110*5;globalThis.camFilm110?.();eye.updateProjectionMatrix();reflectWater(eye,pos.x,pos.z);lumiere110.rendre(R,scene,eye,ambiance110())}
const couleur110=new T.Color(),couleur111=new T.Color()
// Le ciel HDR suit l'heure, la météo et le lieu.
globalThis.ciel110=()=>{
 if(!lumiere110.ciel.actif)return;let m=typeof S==='undefined'?600:S.clock%1440,dedans=room>=0||!!battle,pl=!dedans&&S.sky===2,cr=dedans?0:globalThis.dusk||0,j=clamp(.65-.88*Math.cos(m/720*Math.PI),0,1)
 lumiere110.ciel.maj(R,scene,(room>=0?'in'+Math.round(j*3):battle?'co':Math.floor(m/36)+'-'+S.sky+'-'+season()),u=>{
  if(room>=0){u.haut.value.set('#d9b98f');u.bord.value.set('#b98d62');u.sol.value.set('#7d5434');u.astre.value.set('#ffd9a0').multiplyScalar(.35);u.dir.value.set(-.4,.7,-.5).normalize();u.force.value=.22+.2*j;return}
  u.haut.value.set('#101b46').lerp(couleur111.set(pl?'#8296a4':'#4f97de'),j);u.bord.value.set('#2b3560').lerp(couleur111.set(pl?'#b3bfc4':'#cfe8f2'),j).lerp(couleur111.set('#ff9a63'),cr*.75);u.sol.value.set('#141c22').lerp(couleur111.set(season()===3?'#b9c8d6':'#6f8a48'),j);u.astre.value.set('#8fa6ff').multiplyScalar(.12).lerp(couleur111.set(cr>.2?'#ffb070':'#fff0d0'),j);if(pl)u.astre.value.multiplyScalar(.08);u.dir.value.set(-.5+1*cr,.95-.6*cr,.38).normalize();u.force.value=.34+.12*j})}
function ambiance110(){let m=S.clock%1440,dehors=room<0&&!battle,cr=globalThis.dusk||0,ex=dehors&&!intro&&S.sky!==2;return {soleil:sun,rais:room>=0?0:battle?0:ex?.1+.45*cr:.04,couleur:couleur110.set('#fff0cf').lerp(couleur111.set('#ff9e5c'),cr*.8).multiplyScalar(clamp(sun.intensity/2,.08,1)),file:opts.mouvement!==false&&first&&dehors&&!intro&&!rowing48?.55:0,heros:tp?eye.position.distanceTo(pos):0,chaud:dehors?cr:room>=0?.35:0,nuit:room<0&&!battle?clamp((.55-sun.intensity/2.1)*2,0,1):0,pluie:room<0&&S.sky===2?1:0}}
function aimAt(ray,p){
if(room>=0){
if(p&&p.z>=3.29||ray.ray.direction.z>.6&&Math.abs(ray.ray.direction.x)<.54)return go(0,4,itemIn(0,4,'Sortir',leave,1.35))
if(ray.ray.direction.z<-.34)return go(0,-1,itemIn(0,-1,actions[room],service,2))
if(p&&free(p.x,p.z))go(p.x,p.z);return}
let best=Infinity,hit=null
function hitTest(obj,q){if(!obj?.visible)return;let n=ray.intersectObject(obj,true)[0]?.distance;if(n<best){best=n;hit=q}}
fronts.forEach((v,i)=>hitTest(v,items[i]))
for(let q of items)if(q.obj&&!(q.until>tick))hitTest(q.obj,q)
if(hit&&best<22)return go(hit.x,hit.z,hit)
let d=ray.ray.direction
for(let q of items){if(q.obj&&q.obj!==crops||q.until>tick)continue
let a=(q.x-pos.x)*d.x+(q.z-pos.z)*d.z
if(a<.1||a>10||a>=best)continue
let h=eye.position.y+a*d.y
if(h>2.42||h<-.26)continue
if(Math.abs((q.x-pos.x)*d.z-(q.z-pos.z)*d.x)<(q.building?1.55:.77)){hit=q;best=a}}
if(hit)return go(hit.x,hit.z,hit)
if(p&&dist(pos.x,pos.z,p.x,p.z)<17)go(p.x,p.z);else if(near)near.fn()}


let reflect89={x:NaN,z:NaN,yaw:NaN,pitch:NaN,first:null,zoom:0},mirrorTarget=Object.assign(new T.WebGLRenderTarget(512,320,{colorSpace:T.SRGBColorSpace}),{isXRRenderTarget:true}),mirrorVP=new T.Matrix4(),waterClock={value:0},reflectionOn={value:0},reflectionTime=-10,mirrorEye=eye.clone(),mirrorTop=cam.clone()
const waterMat=new T.ShaderMaterial({uniforms:{mirrorVP:{value:mirrorVP},surface:{value:mirrorTarget.texture},waterClock,reflectionOn,boat50:{value:new T.Vector4()},big50:{value:0},mer110:{value:0},brightness:{value:1},ducks34:{value:[new T.Vector4(),new T.Vector4(),new T.Vector4()]},flow34:{value:0},gold34:{value:0},rain34:{value:0},fx34:{value:1}},vertexShader:`
uniform mat4 mirrorVP;
varying vec4 ref;
varying vec3 wp;
void main(){wp=(modelMatrix*vec4(position,1.)).xyz;ref=mirrorVP*vec4(wp,1.);gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
varying vec4 ref;
varying vec3 wp;
uniform sampler2D surface;
uniform vec4 boat50;uniform float big50,mer110;
uniform float waterClock,reflectionOn,brightness,rain34,gold34,flow34,fx34;uniform vec4 ducks34[3];
float hash34(vec2 q){return fract(sin(dot(q,vec2(54.27,127.51)))*4375.13);}
float bruit110(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(hash34(i),hash34(i+vec2(1.,0.)),f.x),mix(hash34(i+vec2(0.,1.)),hash34(i+vec2(1.,1.)),f.x),f.y);}
float houle110(vec2 q,float t){return bruit110(q*1.15+vec2(.21,.34)*t)*.55+bruit110(mat2(.8,-.6,.6,.8)*q*2.5-vec2(.37,.22)*t)*.3+bruit110(mat2(.6,.8,-.8,.6)*q*5.6+vec2(.5,-.4)*t)*.15;}
float toile110(vec2 q,float t){vec2 i=floor(q),f=fract(q);float a=8.,b=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y));float h=hash34(i+g);vec2 o=g+.5+.38*vec2(sin(t+6.283*h),cos(t*.8+17.*h))-f;float d=dot(o,o);if(d<a){b=a;a=d;}else if(d<b)b=d;}return 1.-smoothstep(.0,.13,sqrt(b)-sqrt(a));}
void main(){
 vec2 p=wp.xz;
 float t=waterClock;
 float river=abs(p.x-(12.12+.166*p.y+.53*sin(p.y*.64)))/1.16;
 float shore=mix(length((p-16.)/vec2(4.675,4.24)),river,flow34);
 if(big50>.5){shore=mer110>.5?1.-(p.x-44.75+.2*sin(p.y*.8+1.)+.32*sin(t*.55+p.y*.24))/8.:length(p-vec2(26.,32.))/7.94;}
 vec2 q=p-vec2(.02,.84*flow34)*t;
 float oeil110=distance(cameraPosition,wp),fin110=1.-smoothstep(9.,34.,oeil110);
 float h0=houle110(q,t),hx=houle110(q+vec2(.06,0.),t),hz=houle110(q+vec2(0.,.06),t);
 vec2 slope=vec2(hx-h0,hz-h0)*(5.2*mix(.35,1.,fin110));
 float a=clamp((h0-.5)*4.4,-1.,1.),b=clamp((bruit110(q*2.1-t*.3)-.5)*2.4,-1.,1.),c=clamp((bruit110(q*3.3+t*.4)-.5)*2.4,-1.,1.);
 float ring=0.;
 if(rain34>.0){
  vec2 cell=p*2.35,id=floor(cell);
  float seed=hash34(id),age=fract(t*1.29+seed*7.);
  float d=distance(fract(cell),vec2(.32+.36*seed,.32+.36*hash34(id+3.1)));
  ring=(1.-smoothstep(.0,.038,abs(d-age*.32)))*(1.-age);
  slope+=ring*.62;
 }
 float wake=0.,bodyShade=0.;
 if(flow34<.5){
  for(int i=0;i<3;i++){
   vec2 delta=p-ducks34[i].xy;
   float size=ducks34[i].z;
   vec2 axis=vec2(sin(ducks34[i].w),cos(ducks34[i].w));
   float r=length(delta+axis*.22*size)/max(.1,size);
   float phase=fract(r*1.9-t*.94+.027*b);
   wake+=smoothstep(.76,.98,phase)*(1.-smoothstep(.47,1.4,r))*.6;
   bodyShade+=1.-smoothstep(.12,.67,length(delta)/max(.1,size));
  }
  slope+=wake*.61;
 }
 float rim=smoothstep(.57,1.04,shore+.036*a);
 vec3 vue110=normalize(cameraPosition-wp),nor110=normalize(vec3(-slope.x*.42,1.,-slope.y*.42));
 float glint=pow(max(dot(reflect(-vue110,nor110),normalize(vec3(-.38,.62,-.3))),0.),70.)*1.5+pow(max(dot(reflect(-vue110,nor110),normalize(vec3(.3,.7,.42))),0.),110.);
 vec3 water=mix(vec3(.016,.265,.334),vec3(.16,.635,.534),rim*.89+.12*a+.09*b+.13);
 float lightWeb=max(toile110(q*1.15+slope*.16,t*.9),.6*toile110(q*2.1+3.7-slope*.12,t*1.2))*(.25+.75*fin110);
 water*=.86+.3*h0;
 water+=vec3(.074,.10,.079)*lightWeb*(.23+rim)*fx34;
 vec2 uv=ref.xy/max(.001,ref.w)*.5+.5;
 float ok=smoothstep(.0,.04,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
 vec3 reflected=pow(texture2D(surface,clamp(uv+vec2(.016,.034)*slope,vec2(.002),vec2(.998))).rgb,vec3(2.2));
 float fresnel=pow(1.-clamp(normalize(cameraPosition-wp).y,0.,1.),3.);
 reflected=mix(vec3(.46,.76,.9)*brightness,reflected,reflectionOn*ok);
 float strength=.16+.13*reflectionOn*ok+.34*fresnel+.04*a;
if(flow34<.5 && big50<.5 && fx34>.5){
 for(int i=0;i<6;i++){
  float j=float(i),theta=t*(.34+.017*j)+1.08*j;
  vec2 aim=vec2(cos(theta),sin(theta));
  vec2 dv=p-vec2(16.,16.)-vec2(2.7+.66*sin(j*3.),2.29)*aim+slope*.023;
  float u=dot(dv,vec2(-aim.y,aim.x)),v=dot(dv,aim)+.055*sin(14.*u+7.*t+j);
  float mask=1.-smoothstep(.85,1.,length(vec2(u*2.7,v*6.4)));
  mask=max(mask,(1.-smoothstep(.08,.14,abs(v)))*step(-.52,u)*step(u,-.28));
  water=mix(water,mix(vec3(.016,.109,.131),vec3(.92,.44,.12),step(3.,j)),.78*mask);
 }
}
 float beach=0.;
 if(big50>.5){
   float edge=shore+.005*b+.009*a;
   if(edge>1.003)discard;
   float shallows=smoothstep(.35,1.,edge);
   water=mix(vec3(.012,.205,.317),vec3(.18,.777,.613),shallows);
   water+=vec3(.05,.12,.13)*lightWeb*(.24+shallows);
   beach=(1.-smoothstep(.0,.015,abs(edge-.976-.008*sin(t*2.+a))))*.57;
   float ripple=sin(edge*122.-t*3.+.54*b);
   water+=vec3(.16,.27,.25)*smoothstep(.68,1.,ripple)*smoothstep(.82,.99,edge);
   if(boat50.w>.1){
    vec2 d=p-boat50.xy;
    vec2 f=vec2(sin(boat50.z),cos(boat50.z));
    float aft=-dot(d,f),side=abs(dot(d,vec2(f.y,-f.x)));
    float trail=(1.-smoothstep(0.,.16,abs(side-.63-.39*aft+.04*a)))*smoothstep(-.35,.71,aft)*(1.-smoothstep(.7,3.3,aft));
    beach+=trail*min(1.,boat50.w*.32)*(.76+.22*b);
   }
   strength*=1.33;
 }
 vec3 colour=mix(water*brightness,reflected,strength)+vec3(.71,.95,.94)*beach*brightness;
 float column=exp(-pow(abs((p.x-16.7)+.39*slope.x)*.91,2.))*(1.-flow34);
 colour+=vec3(1.,.51,.145)*gold34*column*(.095+glint*1.36+.08*a);
 colour+=brightness*(.34*glint+.23*ring+.62*smoothstep(.47,.6,bruit110(p*4.6+vec2(sin(t*.5),t*.35))*.55+smoothstep(.86,1.02,shore+.022*sin(t*1.4+p.x*2.+p.y*1.3))*.62)*(1.-step(1.06,shore)))*vec3(.88,1.,1.);
 colour=colour*(1.-.49*min(1.,bodyShade))+vec3(.39,.55,.49)*wake*brightness*fx34;gl_FragColor=vec4(colour,big50>.5?.52+.24*rim:1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`})
let lakeSurface50;let lake=mesh(world,new T.CylinderGeometry(.5,.5,1,80),waterMat,16,.049,16,9.35,.055,8.48);lake.castShadow=false
const rain=pluie76();rain.visible=false;
function oblique110(m){
 let p=new T.Plane(new T.Vector3(0,1,0),-.078).applyMatrix4(m.matrixWorldInverse),e=m.projectionMatrix.elements,c=new T.Vector4(p.normal.x,p.normal.y,p.normal.z,p.constant)
 let q=new T.Vector4((Math.sign(c.x)+e[8])/e[0],(Math.sign(c.y)+e[9])/e[5],-1,(1+e[10])/e[14]);c.multiplyScalar(2/c.dot(q));e[2]=c.x;e[6]=c.y;e[10]=c.z+1;e[14]=c.w
}
function reflectWater(c,x,z){
if(!lumiere110.etat.pret)return
waterClock.value=performance.now()/1000;waterMat.uniforms.brightness.value=.25+sun.intensity*.35
let active=world.visible&&!eco63()&&opts.water&&(Math.hypot(x-26,z-32)<(first?30:zoom*2+10)||Math.hypot(x-16,z-16)<(first?24:zoom*2+9)||z<14&&z> -21&&Math.abs(x-stream(z))<(first?15:zoom*1.9))
if(performance.now()<pause76){reflectionOn.value=0;return}reflectionOn.value=active?1:0;if(!active)return
let still=reflect89.first===first&&reflect89.zoom===zoom&&Math.abs(reflect89.x-x)+Math.abs(reflect89.z-z)<.013&&(!first||Math.abs(yaw-reflect89.yaw)+Math.abs(pitch-reflect89.pitch)<.002)
if(waterClock.value-reflectionTime<(still?.26:first?.16:.125))return
Object.assign(reflect89,{x,z,yaw,pitch,first,zoom})
reflectionTime=waterClock.value
let m=c===eye?mirrorEye:mirrorTop,d=new T.Vector3();c.getWorldDirection(d);d.y=-d.y
m.projectionMatrix.copy(c.projectionMatrix);m.position.copy(c.position);m.position.y=.154-c.position.y;m.up.set(0,-1,0);m.lookAt(d.add(m.position));m.updateMatrixWorld();mirrorVP.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);if(m.isPerspectiveCamera)oblique110(m)
let prev=R.getRenderTarget(),auto=R.shadowMap.autoUpdate
if(lens34)lens34.current.visible=false;lake.visible=false;let mer110=globalThis.mer110g;if(mer110)mer110.visible=false;if(lakeSurface50)lakeSurface50.visible=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(mirrorTarget);let pluieVisible=rain.visible;rain.visible=false;let foule110=globalThis.foule110g,vu110=foule110?.visible;if(foule110)foule110.visible=false;R.render(scene,m);rain.visible=pluieVisible;if(foule110)foule110.visible=vu110;R.setRenderTarget(prev);R.shadowMap.autoUpdate=auto;lake.visible=true;if(mer110)mer110.visible=true;if(lakeSurface50)lakeSurface50.visible=true;if(lens34)lens34.current.visible=true}


function bar(){ $('time').textContent='☀️  09 h 20  ·  Soleil';$('coins').textContent='🪙  60';$('place').textContent='🌱 Brindoux   ·   Niv. 3'}
const icons=['M3 19V9a9 9 0 0 1 18 0v10q0 3-3 3H6q-3 0-3-3M7 21v-8h10v8M9 8h6','M12 12c-3 0-11 9-5 9l5-1 5 1c6 0-2-9-5-9M4 8a2 2 0 1 0 .1 0M10 3a2 2 0 1 0 .1 0M16 3a2 2 0 1 0 .1 0M21 8a2 2 0 1 0 .1 0','M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15','M5 4h14v18H5zM9 2h6v4H9zM8 13l3 3 5-6','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17','M6 12a5 5 0 1 0 .1 0M18 12a5 5 0 1 0 .1 0M6 17l4-9 4 9H6M18 17l-3-13h4M8 8h4']
$('nav').innerHTML=['Sac','Équipe','Atlas','Quêtes','Carte','Vélo'].map((n,i)=>'<button onclick="menu('+i+')"><svg viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg>'+n+'</button>').join('')
bar();buddy=pet(scene,0);buddy.position.set(-1.04,0,.62);hero.position.z=.42;camera(0,0)
const creature=(i,l=3,rare=false)=>({i,l,rare,hp:18+l*5,xp:0}),max=a=>Math.round((18+5*a.l+(a.evo?8:0))*(a.vig||1)),propre99=t=>String(t||'').replace(/[^\p{L}\p{N} '’-]/gu,'').trim().slice(0,14),title=a=>(a.rare?'✨ ':'')+(a.nom&&propre99(a.nom)||(a.evo?evolvedNames[a.i]:names[a.i])),jobs=[['Lise','Baies',4,'Ma confiture manque de fruits.'],['Noé','Bois',4,'Une latte du ponton a cédé.'],['Mina','Poisson',2,'Je prépare la soupe du café.'],['Alba','Carotte',3,'Mes lapins ont un appétit fou !'],['Léo','Cristal',2,'Je voudrais tailler un pendentif.']]
let S={food:100,name:'',team:[creature(0)],box:[],seen:{0:1},money:60,bag:{Cocon:6,Baies:3,Bois:1,Graine:3,Potion:2,Poisson:0,Carotte:0,Cristal:0},quests:{},wins:0,caught:0,grown:0,fished:0,medals:[],paint:0,rug:0,bike:false,clock:550,sky:0,plant:0,cool:{},x:0,z:.42}
if(cloud25.initial){const defaults65=S.bag;Object.assign(S,cloud25.initial);for(let k of Object.keys(defaults65))if(!Number.isFinite(S.bag[k])||S.bag[k]<0)S.bag[k]=0}
let flight18=null
const isles18=[[-46,-40,'Île des bourgeons'],[46,-40,'Île des braises'],[-46,40,'Île des embruns'],[46,40,'Île du clair de lune']]
function isle18(x,z){return isles18.findIndex(([u,v])=>dist(x,z,u,v)<=5.3)}
let pos=hero.position,keys={},tick=0,timer,locked=false,ride=false,indoor,station,actors=group(world),fx=group(scene),statusText='',weather=['Soleil','Nuages','Pluie'],lastWeather=Math.floor(S.clock/180)
pos.set(S.x,0,S.z);if(!free(pos.x,pos.z))pos.set(0,0,.42);pos.y=groundY(pos.x,pos.z)+deck(pos.x,pos.z)
function save(){if(room<0&&!flight18){let a=rowing48?rowing48.home:sitting?sitting.origin:(tools59.origin||pos);S.x=a.x;S.z=a.z}cloud25.queue(S)}
function msg(s){$('toast').hidden=false;$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2700)}
let handlers=[]
function btn(label,fn,cls=''){let i=handlers.push(fn)-1;return '<button class="'+cls+'" onclick="handlers['+i+']()">'+label+'</button>'}
function show(t,body,mode='',force=false){if(placing?.edit33)cancel33();placing=null;target=null;keys={};if($('veil').hidden){$('veil').dataset.neuf='1';clearTimeout(show.t);show.t=setTimeout(()=>delete $('veil').dataset.neuf,520)}$('veil').className=mode;$('veil').hidden=false;$('panel').innerHTML=(force?'':'<button id=close aria-label="Fermer" onclick="closeUI()">×</button>')+(t?'<h1>'+t+'</h1>':'')+body;$('panel').scrollTop=0}
function closeUI(){if(yard43.resume())return;if(!S.name||battle||intro)return;handlers=[];barUpdate();$('veil').hidden=true;save()}
function barUpdate(){
let m=Math.floor(S.clock%1440),a=S.team[0],txt=seasons[season()]+' '+(day()%7+1)+' · '+(m<360||m>=1140?'🌙 ':['☀️ ','☁️ ','🌧️ '][S.sky])+String(Math.floor(m/60)).padStart(2,'0')+' h '+String(m%60).padStart(2,'0')+' · '+(!S.sky&&(m<360||m>=1140)?'Clair':weather[S.sky])
if($('time').textContent!=txt)$('time').textContent=txt
$('coins').innerHTML=icones91.piece+Number(S.money);statusBars(a);$('zone').textContent=haut76?'Les combles':room===0?'Chez '+home33().name+(visit33?' · Visite':' · Privé'):room>=0?(room===11&&monde72.porte?monde72.porte.name:places[room]):isles18[isle18(pos.x,pos.z)]?.[2]||lands[region(pos.x,pos.z)]||''
}
function follow(){scene.remove(buddy);buddy=pet(scene,S.team[0].i,S.team[0].rare);grow(buddy,S.team[0]);buddy.position.copy(pos);for(let [x,z] of [[-1,0],[1,0],[0,1],[0,-1]])if(free(pos.x+x,pos.z+z)){buddy.position.set(pos.x+x,room<0?groundY(pos.x+x,pos.z+z):0,pos.z+z);break}buddy.visible=!battle}
follow()
function start(i){let champ=$('name'),n=champ.value.trim();if(!n){champ.focus();champ.animate?.([0,-7,6,-4,3,0].map(x=>({transform:'translateX('+x+'px)'})),360);return msg('Choisis ton prénom pour commencer')}intro=false;$('hud').hidden=false;S.name=n;S.team=[creature(i)];S.seen={[i]:1};S.guide=true;daily();follow();closeUI();audioStart();barUpdate();garde99.ouvrir(()=>{let f=()=>fete92('Bienvenue dans la vallée',$('name')?.value||S.name,'<div class="vedette92">'+portrait(S.team[0],112)+'</div><em>'+title(S.team[0])+' t’accompagne !</em>',3600);typeof film110==='undefined'?f():film110.ouverture(f)})}
function preference(k,v){opts[k]=v;try{localStorage.setItem('mossy-pref',JSON.stringify(opts))}catch{}
R.shadowMap.enabled=opts.shadows&&!eco63()
if(k==='profile63'){scale63=1;frames63=since63=slow63=fast63=0}
if(k=='quality'||k==='profile63')resize()}
function settings(){let line=(k,n,min,max,step)=>'<div class=row>'+n+'<b id="num'+k+'">'+Math.round(100*opts[k])+' %</b></div><input type=range aria-label="'+n+'" min='+min+' max='+max+' step='+step+' value="'+opts[k]+'" oninput="preference(\''+k+'\',Number(this.value));$(\'num'+k+'\').textContent=Math.round(100*this.value)+\' %\'">'
let toggle=(k,n)=>'<div class=row>'+n+btn(opts[k]?'Activés':'Désactivés',()=>{preference(k,!opts[k]);settings()})+'</div>'
if(!touch24&&innerWidth>=920)return settingsPC82(line,toggle)
show('Paramètres',panel63()+line('volume','Volume',0,1,.05)+line('sensitivity','Sensibilité de la caméra',.2,2,.1)+line('quality','Résolution du jeu',.5,1,.1)+(eco63()?toggle('contact34','Ombres de contact'):toggle('water','Reflets de l’eau')+toggle('contact34','Ombres de contact')+line('focus34','Flou miniature · vue du dessus',0,1.4,.05)+'<div class=row>Ombres douces'+btn(opts.shadows?'Activées':'Désactivées',()=>{preference('shadows',!opts.shadows);settings()})+'</div>')+'<p><b>Ma partie</b><br><span id="cloudLabel">'+cloud25.status+'</span></p>'+(cloud25.online&&S.name?btn('Enregistrer maintenant',cloud25.manual,'green'):'')+btn(cloud25.online?'Se déconnecter':'Créer un compte ou me connecter',cloud25.online||!S.name?cloud25.logout:()=>inscription122.ouvrir())+'<p><small>Pour gagner en fluidité, réduis la résolution et désactive les reflets.</small></p>'+btn(intro?'Retour au titre':'Reprendre',()=>intro?welcome():closeUI(),'green'),'settings',intro)}
function resume(){intro=false;$('hud').hidden=false;closeUI();barUpdate();audioStart()}
function welcome(){intro=true;$('hud').hidden=true
let main=S.name?'<div style="margin:22px auto 10px">'+portrait(S.team[0],110)+'</div><p id=returnName></p>'+btn('Reprendre la partie',resume,'green'):'<input id=name placeholder="Ton prénom" maxlength=16><b>Choisis ton premier compagnon</b><div class=starters>'+[0,1,2].map(i=>btn(portrait({i},86)+names[i]+'<small>'+types[i]+'</small>',()=>start(i))).join('')+'</div>'
show('Mossyvale','<div class=kicker>Les Gardiens de la Vallée</div>'+main+btn('⚙　Paramètres',settings)+'<p style="margin-bottom:0"><small>Version 2.7.11 · Matières et lumière · <span id="cloudTitle">'+cloud25.status+'</span></small></p>','title',true)
if(S.name)$('returnName').textContent=S.name+' et '+title(S.team[0])+' · Jour '+(day()+1)}
const pod=group(scene),glitter=group(scene)
O(pod,'#efb240',0,0,0,.96,1.14,.96);C(pod,cream,0,0,0,.987,.22,.987)
for(let s of [-1,1])O(pod,leaf,s*.21,.59,0,.56,.21,.23).rotation.z=s*.62
O(pod,white,0,0,.46,.25,.25,.11)
for(let i=0;i<26;i++)L(glitter,i%2?gold:white,0,0,0,.14,.19,.14)
pod.visible=glitter.visible=false
function capture(ok){pod.scale.setScalar(1);
battle.capturing={time:performance.now(),ok};pod.visible=true;note(420,.54,.07,972)
show('','<h2 style="margin:8px">Le cocon se referme…</h2>','fight',true)}
function podFrame(){
let b=battle,{time,ok}=b.capturing,t=(performance.now()-time)/1000,r=Math.min(t/.72,1),p=duo.children[1]
pod.position.set(-1.83+3.83*r,.79+3.2*r*(1-r)*2+.36*(1-r),.52-1.11*r)
pod.rotation.z=r<1?-r*Math.PI*2:.31*Math.sin((t-.72)*14)
if(t>.53)p.scale.multiplyScalar(clamp(1-(t-.53)*3.25,.001,1))
if(t>.76){glitter.visible=true;let k=clamp((t-.76)/.96,0,1)
glitter.children.forEach((v,j)=>{let a=j*2.39;v.position.set(2+(1.2+k*.8)*Math.cos(a),.84+k*1.5+Math.sin(j)*.41,-.59+Math.sin(a));v.scale.setScalar(Math.sin(Math.PI*k)*.21)})}
seal35(t,ok,p);if(t<2.44)return
pod.visible=glitter.visible=false;b.capturing=null
if(ok){note(1047,.68);win(true);return}
note(204,.25);b.log='Le cocon s’ouvre !';locked=false;enemyResponse(4,b,b.a,b.e)}


function help(){guide61()}
// 0.92 · L'aventure : un chapitre après l'autre, avec un but clair et une récompense.
const tous92=()=>[...S.team,...S.box],sceaux92=()=>[0,1,2,3].filter(i=>S.cool['seal'+i]).length
// Une espèce rencontrée compte comme observée, même sans capture.
function observees114(){return [...new Set([...Object.keys(S.seen),...Object.keys(S.vues114||{})])]}
const chapitres92=[
 ['Premiers pas','Termine ta première journée au village.',()=>[S.guide?0:1,1],{Cocon:3},20],
 ['Une petite équipe','Capture 2 créatures. Fais baisser leurs PV, puis lance un cocon.',()=>[S.caught,2],{Potion:3},30],
 ['La main verte','Au potager, sème et arrose 3 graines de carotte. Ferme le menu, attends quelques secondes, puis récolte-les.',()=>[S.grown,3],{Graine:6},30,'Potager'],
 ['On compte sur toi','Livre 3 commandes à l’atelier des Deux Rives, au sud-est du village.',()=>[S.atelier60?.rep||0,3],{Bois:6},50,'Atelier des Deux Rives'],
 ['Le défi de l’arène','Bats la championne de l’arène. Utilise Garde quand Soléo se concentre !',()=>[S.champ?1:0,1],{Potion:3,Cocon:4},80,6],
 ['Carnet de naturaliste','Observe 12 espèces différentes. Les rencontrer suffit, tu n’as pas besoin de les capturer.',()=>[observees114().length,12],{Cocon:6},80],
 ['Le premier sceau','Ouvre un sanctuaire au bout d’un portail et bats son gardien.',()=>[sceaux92(),1],{Cristal:4},120],
 ['Grandir ensemble','Fais évoluer un compagnon : niveau 5 et 40 d’affection.',()=>[tous92().some(a=>a.evo)?1:0,1],{Potion:4},100],
 ['L’appel des îles','Trouve le coffre d’une île du ciel, en planeur ou en ballon.',()=>[[0,1,2,3].filter(i=>S.cool['cache18'+i]).length,1],{Cristal:4},150],
 ['Les quatre sceaux','Réunis les insignes des quatre sanctuaires.',()=>[sceaux92(),4],{Cristal:8,Cocon:8},250],
 ['Un lien solide','Amène un compagnon au niveau 12.',()=>[Math.max(...tous92().map(a=>a.l)),12],{Potion:6},250],
 ['Gardien de la vallée','Observe 40 espèces. La vallée n’a plus de secret pour toi !',()=>[observees114().length,40],{Cristal:12,Cocon:12},600],
 ['La tour de l’horizon','Franchis 10 étages de la tour, au nord-est du village.',()=>[S.tour?.best||0,10],{Cristal:10,Cocon:10},400]
]
function chapitre92(){let i=S.chap92||0,c=chapitres92[i];if(!c)return null;let [v,t]=c[2]();return {i,c,v:Math.min(v||0,t),t,pret:(v||0)>=t}}
function recompense92(){
 let q=chapitre92();if(!q?.pret)return
 let [nom,,,objets,pieces]=q.c;S.money+=pieces;for(let [k,n] of Object.entries(objets))S.bag[k]=(S.bag[k]||0)+n
 S.chap92=q.i+1;save();barUpdate();closeUI()
 fete92('Chapitre '+(q.i+1)+' terminé',nom,'<div class="butin92">'+icones91.piece+'<b>+'+pieces+'</b>'+Object.entries(objets).map(([k,n])=>supply(k)+'<b>× '+n+'</b>').join('')+'</div>',4200)
}
let finFete92
function fete92(petit,titre,corps='',duree=3000){
 let d=$('fete92');if(!d){d=document.createElement('div');d.id='fete92';d.setAttribute('role','status');document.body.append(d)}
 d.innerHTML='<small>'+petit+'</small><strong>'+titre+'</strong>'+corps
 d.classList.remove('va92');void d.offsetWidth;d.hidden=false;d.classList.add('va92')
 if(opts.fx!==false)for(let n=0;n<18;n++){let c=document.createElement('i');c.style.cssText='--x:'+(Math.cos(n*.7)*(90+n*9)).toFixed(0)+'px;--y:'+(Math.sin(n*.7)*70-60).toFixed(0)+'px;--r:'+n*47+'deg;background:'+['#ffc93c','#ef6f5a','#5dbb7a','#5cb9d3','#c18be0'][n%5];d.append(c)}
 note(523,.16,.05);setTimeout(()=>note(659,.16,.05),130);setTimeout(()=>note(784,.34,.055),260)
 clearTimeout(finFete92);finFete92=setTimeout(()=>d.hidden=true,duree)
}
function award(){let tests=[['Nouvelle amitié',S.caught],['Pêche du jour',S.fished],['Main verte',S.grown],['Artisan',S.crafted],['Champion',S.champ],['Naturaliste',observees114().length>=10],['Équipe complète',S.team.length>=5],['Ami fidèle',Object.values(S.friends||{}).some(v=>v>=50)],['Pêcheur aguerri',S.fished>=20],['Dompteur',S.caught>=15],['Grand jardinier',S.grown>=25],['Duelliste',S.wins>=25],['Étoile filante',Object.values(S.seen).some(v=>v>=2)],['Métamorphose',tous92().some(a=>a.evo)],['Briseur de sceaux',sceaux92()>=4],['Livreur attitré',(S.atelier60?.rep||0)>=10],['Bas de laine',S.money>=1000],['Encyclopédiste',Object.keys(S.seen).length>=40]]
for(let [n,v] of tests)if(v&&!S.medals.includes(n)){S.medals.push(n);S.money+=20;msg('🏅 '+n+' · +20 pièces')}save();return tests}
const fruits27=['Baie Tise','Baie Pierre','Baie Thoven','Baie Lune','Baie Gonia','Baie Casse']
const tint27=['#e24f52','#5b88df','#ad58c5','#f8c243','#f77f51','#62c595']
function count27(k){return k==='Baies'?fruits27.reduce((v,f)=>v+S.bag[f],0):S.bag[k]}
for(let store of [S.bag,S.chest])if(store){
 for(let f of fruits27)store[f]??=0
 if(store.Baies){store[fruits27[0]]+=store.Baies}
 delete store.Baies
}
function use(k,n=1){
 if(k==='Baies'){
  if(count27(k)<n){msg('Il manque '+(n-count27(k))+' baie(s)');return false}
  for(let f of fruits27){let v=Math.min(n,S.bag[f]);S.bag[f]-=v;n-=v;if(!n)break}return true
 }if(!Number.isFinite(S.bag[k])||S.bag[k]<n){msg('Il manque '+(n-S.bag[k])+' × '+k);return false}S.bag[k]-=n;return true}
function menu(i){if(rowing48)return msg('E · Accoste d’abord');handlers=[];[bag,team,atlas,journal,map,bicycle][i]()}
// Une seule planche de 55 portraits peints, 8 par ligne.
function portrait(a,size=64){
 let i=names[a.i]?a.i:0
 return '<span class="portrait'+(size<=86?' mini110':'')+'" role="img" aria-label="'+names[i]+'" style="width:'+size+'px;height:'+size+'px;background-size:'+800+'% '+700+'%;background-position:'+(i%8/7*100)+'% '+(Math.floor(i/8)/6*100)+'%;'+(a.rare?'filter:hue-rotate(119deg) saturate(1.2)':'')+'"></span>'}
function meter(label,value,total,cls=''){let pct=clamp(value/total*100,0,100)
return '<div class=meterHead><b>'+label+'</b><span>'+Math.ceil(value)+' / '+total+'</span></div><div class="track '+cls+'"><b style="width:'+pct+'%"></b></div>'}
function badge(a){let i=arts74.type(a);return '<span class="type t'+i+'">'+arts74.noms[i]+'</span>'}
function statusBars(a){
$('place').innerHTML=portrait(a,52)+'<div style="flex:1"><div class=heroLine><b>'+title(a)+'</b><small>Niv. '+a.l+'</small></div>'+meter('♥ PV',a.hp,max(a))+meter('XP',a.xp,a.l*10,'xp')+'</div>'
$('fuel').innerHTML='<div class=heroLine><strong></strong><small class="manger91"><svg viewBox="0 0 64 64" style="stroke:none">'+icones91.objets['Baie Tise']+'</svg>Manger</small></div>'+meter('Faim',S.food,100,'hunger')
$('fuel').querySelector('strong').textContent=S.name
if(S.food<20)$('fuel').querySelector('.track b').style.background='#cf6041'}
// 0.91 · Famille d'icônes illustrées. Les dégradés vivent dans un seul SVG caché, partagé par toute la page.
const icones91=(()=>{
 const teintes={rouge:['#ff9a86','#e2413f','#a11f38'],bleu:['#a9cdff','#4b78d8','#27408f'],violet:['#dcabff','#9a4fc4','#5b2683'],jaune:['#fff2a6','#f8be3a','#c97a12'],orange:['#ffc78a','#f2743f','#b23c1d'],vert:['#d8f58d','#7cb83c','#3f7a2b'],feuille:['#b9e37a','#5d9f43','#2f6a3a'],bois:['#e0a566','#a9693a','#6e3d26'],creme:['#fffdf0','#f8e3b4','#d8b06f'],rose:['#ffc1d3','#ec5b87','#a8294f'],eau:['#cdf6fb','#5cb9d3','#256f92'],jade:['#d9fff2','#4fd1b4','#1a7f82'],acier:['#f4fbff','#a9bcc9','#5f7485'],or:['#fff3b0','#f6b93b','#b8730f'],verre:['#ffffff','#d9f1ee','#9cc9c9'],terre:['#c9996a','#8a5a38','#573420'],cuir:['#f3a45c','#b85f30','#74351d']}
 let defs=''
 for(let [n,[a,b,c]] of Object.entries(teintes))defs+='<radialGradient id="r91'+n+'" cx=".34" cy=".26" r=".85"><stop stop-color="'+a+'"/><stop offset=".48" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></radialGradient><linearGradient id="l91'+n+'" x1="0" y1="0" x2=".75" y2="1"><stop stop-color="'+a+'"/><stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>'
 document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute;pointer-events:none" aria-hidden="true"><defs>'+defs+'</defs></svg>')
 const R=n=>'url(#r91'+n+')',L=n=>'url(#l91'+n+')'
 const p=(f,d,x='')=>'<path fill="'+f+'" d="'+d+'" '+x+'/>',c=(f,x,y,r,k='')=>'<circle fill="'+f+'" cx="'+x+'" cy="'+y+'" r="'+r+'" '+k+'/>',e=(f,x,y,a,b,k='')=>'<ellipse fill="'+f+'" cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" '+k+'/>',t=(d,s,w,k='')=>'<path fill="none" stroke="'+s+'" stroke-width="'+w+'" d="'+d+'" '+k+'/>'
 const N='stroke="none"',ombre=(y=58,a=20)=>e('#3c241d',32,y,a,3.6,N+' opacity=".2"'),G=(b,w=2.2)=>'<g stroke="#4b2a28" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round">'+b+'</g>'
 const eclat=(x,y,a,b,r=-35)=>e('#fff',x,y,a,b,N+' opacity=".72" transform="rotate('+r+' '+x+' '+y+')"')
 const feuille=(x,y,r,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+p(L('feuille'),'M0 0C-9 -5 -9 -17 0 -24C9 -17 9 -5 0 0Z')+t('M0 -2V-17','#d9f2a2',1.5,'opacity=".8"')+'</g>'
 const baie=(n,x,y,r)=>c(R(n),x,y,r)+eclat(x-r*.36,y-r*.42,r*.27,r*.17)
 const objets={
  Cocon:ombre()+G(p(R('jaune'),'M32 8C17 8 9 30 11 42C13 54 22 58 32 58S51 54 53 42C55 30 47 8 32 8Z')+p(L('creme'),'M10.6 37Q21 43 32 38T53.4 36Q54 41 53 45Q42 50 32 46T11 45Q10.400 41 10.600 37Z')+t('M17 25Q31 31 47 23M21 17Q32 22 43 16M17 51Q31 55 47 51','#b66f1c',1.700,'opacity=".55"')+feuille(31,12,-58,.82)+feuille(33,12,56,.86)+c(R('orange'),32,42,6)+c(R('creme'),32,42,2.600,'stroke-width="1.400"'))+eclat(20,25,3,7,20),
  Bois:ombre(57,24)+G(p(L('bois'),'M13 21L46 9Q55 10 57 20L24 34Z')+p(L('bois'),'M17 40L49 26Q58 27 60 37L28 53Z')+c(R('creme'),17,28,9.500)+c(R('creme'),23,47,9.500)+t('M12.500 28a4.600 4.600 0 1 0 4.600-4.600M17 28h.1M18.500 47a4.600 4.600 0 1 0 4.600-4.600M23 47h.1','#a9693a',1.700)+t('M33 21l13-5M39 40l12-5M34 47l6-3','#6e3d26',1.600,'opacity=".7"')+feuille(50,12,38,.55)),
  Graine:ombre(57,17)+G(p(R('terre'),'M11 47Q20 37 33 38T54 47Q53 57 32 57T11 47Z')+t('M32 44Q30 30 32 20','#4d8a3a',4)+feuille(32,27,-62,.95)+feuille(32,23,54,1.050)+p(R('or'),'M18 49Q18 42 24 42Q28 47 23 52Q19 52 18 49ZM39 52Q38 45 44 44Q49 48 45 53Q41 55 39 52Z')),
  Potion:ombre(59,17)+G(p(R('verre'),'M25 15H39V25C52 29 55 40 53 47C51 56 42 59 32 59S13 56 11 47C9 40 12 29 25 25Z')+p(L('rose'),'M13.500 39Q22 34 32 39T51 38Q53 45 50 50Q45 56.500 32 56.500T14 50Q11.500 44 13.500 39Z','stroke-width="1.200"')+p(L('bois'),'M25 5H39L38 14H26Z')+p(L('creme'),'M22 13H42V19H22Z')+c('#fff',32,47,6.500,N+' opacity=".95"'))+p('#ec5b87','M30.400 42.500h3.200v3h3v3h-3v3h-3.200v-3h-3v-3h3Z')+c('#fff',21,46,1.700,'opacity=".6"')+c('#fff',43,43,2.200,'opacity=".6"')+eclat(18,34,2.200,6,28),
  Poisson:ombre(56,20)+G(p(L('orange'),'M27 16Q34 4 44 13L41 22ZM29 45Q34 57 41 49L38 42Z')+p(L('orange'),'M45 30L61 15Q58 31 62 47L45 36Z')+p(R('eau'),'M4 33Q14 13 31 14Q43 16 50 33Q42 49 29 50Q13 50 4 33Z')+p(L('creme'),'M6 35Q22 43 47 37Q40 49 29 50Q14 50 6 35Z','stroke="none" opacity=".75"')+t('M23 20Q30 32 22 45M31 25q5 4 0 8M38 27q5 4 0 8M32 36q5 3 0 6','#256f92',1.700,'opacity=".7"')+c('#fff',14.500,29,4.600)+c('#33232a',14,29.500,2.300,N))+c('#fff',13.200,28.300,.9)+eclat(25,19,5,1.600,-8),
  Carotte:ombre(58,14)+G(feuille(38,22,-30,.85)+feuille(41,22,14,1)+feuille(43,24,56,.85)+p(L('orange'),'M9 57Q12 34 27 20Q38 13 46 24Q50 35 40 42Q27 53 9 57Z')+t('M24 27l8 6M18 37l7 5M36 24l4 4M29 41l5 3M15 47l4 3','#a83f16',1.900,'opacity=".7"'))+eclat(25,29,2,7,38),
  Cristal:ombre(58,18)+G(p(L('eau'),'M12 35L19 23L26 34L23 56H15Z')+p(L('violet'),'M40 32L48 20L54 33L50 56H41Z')+p(L('jade'),'M22 19L33 4L44 19L40 57H26Z')+p('#ffffff','M22 19L33 4L31 21L30 57H26Z','stroke="none" opacity=".42"')+t('M22 19L31 22L44 19M31 22L30 57M12 35l7 3 7-4M40 32l8 4 6-3','#ffffff',1.300,'opacity=".75"'))+p('#fff','M52 5l1.600 4.400L58 11l-4.400 1.600L52 17l-1.600-4.400L46 11l4.400-1.600Z'),
  Morille:ombre(58,14)+G(p(L('creme'),'M25 36Q26 50 21 57Q32 61 43 57Q38 50 39 36Z')+p(R('terre'),'M13 33Q12 7 32 5Q52 7 51 33Q42 42 32 41Q22 42 13 33Z')+['22 17 4 5','33 13 4 5','43 19 4 5','18 28 3.600 5','28 27 4.400 5.500','39 30 4 5'].map(v=>{let q=v.split(' ');return e('#5a3420',...q,'stroke-width="1.200"')}).join('')),
  Menthe:ombre(58,14)+G(t('M32 58Q33 38 31 20','#3d7d3f',3.400)+feuille(32,48,-68,1.050)+feuille(32,48,66,1.050)+feuille(32,34,-46,1.050)+feuille(32,34,46,1.050)+feuille(31,24,0,.9)),
  'Baie Tise':ombre(58,17)+G(t('M32 22V11','#4d7a38',3)+feuille(32,16,-72,.95)+feuille(32,16,70,.95)+baie('rouge',21,33,11.500)+baie('rouge',43,33,11.500)+baie('rouge',32,46,12)),
  'Baie Pierre':ombre(58,17)+G(feuille(29,14,-50,.7)+feuille(37,14,44,.75)+p(R('bleu'),'M32 14Q49 13 54 29Q57 45 45 54Q32 61 18 53Q7 44 11 28Q16 14 32 14Z')+p('#27408f','M32 18L35 23L41 22L38 27L41 32L35 31L32 36L29 31L23 32L26 27L23 22L29 23Z','stroke-width="1.500"')+t('M16 41Q22 50 32 51M46 40q-1 5-5 8','#a9cdff',2,'opacity=".6"'))+eclat(19,26,2.700,5.500,28),
  'Baie Thoven':ombre(58,18)+G(t('M22 42V13L49 8V38','#4d7a38',3.600)+p(L('feuille'),'M22 12L49 7V15L22 20Z')+baie('violet',17,45,11.500)+baie('violet',44,41,11.500)),
  'Baie Lune':ombre(58,16)+G(p(L('jaune'),'M39 7C12 10 6 44 27 55C40 61 54 51 56 40C46 47 33 43 30 32C28 21 33 13 39 7Z')+t('M39 8Q43 5 48 6','#4d7a38',3)+feuille(43,8,78,.6)+c('#c97a12',21,34,2.200,N+' opacity=".5"')+c('#c97a12',29,48,2.800,N+' opacity=".5"')+c('#c97a12',24,22,1.600,N+' opacity=".5"'))+eclat(17,31,1.900,7,8)+p('#fff7c9','M50 20l1.300 3.700L55 25l-3.700 1.300L50 30l-1.300-3.700L45 25l3.700-1.300Z'),
  'Baie Gonia':ombre(59,14)+G(p(R('orange'),'M32 20Q53 19 52 34Q49 50 32 58Q15 50 12 34Q11 19 32 20Z')+[-72,-36,0,36,72].map(a=>'<g transform="rotate('+a+' 32 23)">'+p(L('rose'),'M32 23Q24 14 32 5Q40 14 32 23Z')+'</g>').join('')+c(R('or'),32,22,4.300)+['22 33','32 36','42 33','27 44','37 44','32 51'].map(v=>{let q=v.split(' ');return e('#ffe7a3',...q,1.400,2.200,N)}).join('')),
  'Baie Casse':ombre(58,17)+G(t('M32 14Q32 8 37 5','#6e4a2a',3.200)+feuille(33,13,-66,.72)+c(R('vert'),32,35,21)+t('M32 14Q17 34 32 56M32 14Q47 34 32 56','#e4f8a8',1.700,'opacity=".6"')+p('#fff6cf','M38 24L45 30L41 36L49 43L44 50Q54 42 52 30Q46 20 38 24Z','stroke-width="1.800"'))+eclat(20,27,2.700,5.500,28)
 }
 Object.assign(objets,{
  Planche:ombre(57,24)+G(p(L('bois'),'M4 30L44 8L60 17V34L21 57L4 47Z')+p(L('or'),'M4 30L44 8L60 17L20 40Z')+t('M20 40V57M12 34L52 12.500M4 38L20 48.500L60 25.500','#6e3d26',1.700)+t('M22 32l8-4M34 22l9-5','#a9693a',1.600)),
  Tisane:ombre(56,20)+G(t('M44 27Q62 22 55 38Q51 45 42 43','#4b2a28',7.500)+t('M44 27Q62 22 55 38Q51 45 42 43','#7fd0c0',3.600)+p(L('jade'),'M6 24H48Q49 54 27 56Q6 54 6 24Z')+e(R('or'),27,24,21,7)+feuille(29,26,38,.75)+feuille(27,26,-36,.6))+t('M18 13q4-4 0-8M30 12q4-4 0-8','#ffffff',2.600,'opacity=".85" stroke-linecap="round"'),
  Brochette:ombre(58,18)+G(t('M6 58L58 6','#4b2a28',5.500)+t('M6 58L58 6','#d9a05f',2.400)+p(L('orange'),'M10 38Q18 28 27 37Q36 46 26 54Q16 48 10 38Z')+p(R('terre'),'M23 27Q31 18 39 26Q46 34 37 41Q28 36 23 27Z')+p(L('orange'),'M35 14Q44 4 52 12Q61 21 51 29Q41 24 35 14Z')+t('M18 40l6 6M43 16l6 6','#fff3d0',1.900))+eclat(16,37,1.700,4,40),
  Amulette:ombre(60,13)+G(t('M9 5Q30 52 55 5','#4b2a28',5)+t('M9 5Q30 52 55 5','#e0a566',2.400)+p(L('or'),'M32 21L52 39L32 60L12 39Z')+p(L('jade'),'M32 27L45 39L32 53L19 39Z')+p('#ffffff','M32 27L19 39L30 39Z','stroke="none" opacity=".5"')+c(R('or'),32,21,4)),
  'Morille blonde':ombre(58,14)+G(p(L('creme'),'M25 36Q26 50 21 57Q32 61 43 57Q38 50 39 36Z')+p(R('jaune'),'M13 33Q12 7 32 5Q52 7 51 33Q42 42 32 41Q22 42 13 33Z')+['22 17 4 5','33 13 4 5','43 19 4 5','18 28 3.600 5','28 27 4.400 5.500','39 30 4 5'].map(v=>{let q=v.split(' ');return e('#b8730f',...q,'stroke-width="1.200"')}).join('')),
  'Menthe citron':ombre(58,14)+G(t('M32 58Q33 38 31 20','#7d9a2f',3.400)+['-68 48','66 48','-46 34','46 34','0 24'].map(v=>{let q=v.split(' ');return '<g transform="translate(32 '+q[1]+') rotate('+q[0]+') scale(1.050)">'+p(L('vert'),'M0 0C-9 -5 -9 -17 0 -24C9 -17 9 -5 0 0Z')+t('M0 -2V-17','#fff6b0',1.500)+'</g>'}).join(''))+c('#fff2a6',50,14,4,N+' opacity=".9"'),
  'Cèpe ambré':ombre(58,17)+G(p(L('creme'),'M23 34Q24 46 17 54Q32 62 47 54Q40 46 41 34Z')+p(R('orange'),'M7 36Q6 8 32 7T57 36Q46 42 32 41T7 36Z')+t('M12 35Q32 41 52 35','#fff0cf',2.200))+eclat(20,20,3,7,40),
  'Étoile de givre':ombre(59,15)+G(p(L('eau'),'M32 4L38.500 21L56 16L45 31L58 44L40.500 43L32 58L23.500 43L6 44L19 31L8 16L25.500 21Z')+p('#ffffff','M32 18L36 28L45 31L36 34L32 45L28 34L19 31L28 28Z','stroke="none" opacity=".75"'))+eclat(26,15,1.500,4,10)
 })
 objets.Baies=objets['Baie Tise']
 // Outils et repères du guide, en 80 × 80.
 const Z='stroke="none"',manche=(d)=>t(d,'#4b2a28',9.500)+t(d,'#b9773f',5.500)+t(d,'#e6b077',1.600,'opacity=".8"')
 const outils=[
  G(p(L('creme'),'M24 70Q15 57 11 42Q10 34 17 36L25 46V19Q26 12 32 18L34 36V13Q36 6 42 13L43 36L46 16Q50 10 54 17L52 39L56 27Q61 22 64 29Q62 52 53 70Z')+p(L('feuille'),'M23 64Q38 70 54 64L55 74H23Z')+t('M30 49Q40 45 47 52','#c98f5a',2.400),2.600),
  G(manche('M22 71L51 17')+p(L('acier'),'M39 10L58 20Q74 28 68 46Q55 45 47 36L34 29Z')+p('#ffffff','M58 20Q74 28 68 46Q64 45.500 61 44Q65 31 54 23Z',Z+' opacity=".6"')+p(L('cuir'),'M37 13L55 23L49 34L31 24Z'),2.600),
  G(manche('M54 12L36 44')+t('M46 8L62 17','#4b2a28',9.500)+t('M46 8L62 17','#b9773f',5.500)+p(L('acier'),'M27 37L47 48Q46 66 22 73Q13 54 27 37Z')+p('#ffffff','M27 37L33 40Q22 54 22 73Q13 54 27 37Z',Z+' opacity=".5"')+t('M37 46Q32 56 28 64','#5f7485',2.200),2.600),
  G(manche('M20 72L48 21')+p(L('acier'),'M8 27Q32 2 74 31Q52 23 44 26L38 24Q22 22 8 27Z')+p('#ffffff','M8 27Q32 2 74 31Q38 8 8 27Z',Z+' opacity=".45"')+p(L('or'),'M41 14L54 19L49 30L36 25Z'),2.600),
  G(t('M14 71Q32 26 63 10','#4b2a28',7.500)+t('M14 71Q32 26 63 10','#c98343',4.200)+t('M63 10Q71 30 66 49','#fff8e0',1.800)+c(R('or'),25,52,7.500)+c('#4b2a28',25,52,2,Z)+p(L('cuir'),'M9 66L17 69L14 77L6 74Z')+p(L('rouge'),'M60 49h12a6 7 0 0 1-12 0Z')+p(L('creme'),'M60 49a6 6 0 0 1 12 0Z')+t('M66 56q1 8-5 7','#4b2a28',2),2.600),
  G(p(L('eau'),'M19 34H53L57 68H15Z')+t('M22 33Q22 11 46 17Q53 20 52 33','#4b2a28',7.500)+t('M22 33Q22 11 46 17Q53 20 52 33','#7fd0e2',3.800)+p(L('eau'),'M54 45L68 27L74 31L57 58Z')+p(L('or'),'M63 22L79 31L75 37L61 28Z')+p('#ffffff','M23 38H30L28 64H20Z',Z+' opacity=".5"')+feuille(38,60,0,.85),2.600)
 ]
 const menu=[
  G(p(L('cuir'),'M12 15C12 1 28 1 28 15L24 15Q24 6 20 6T16 15Z')+p(R('cuir'),'M7 17Q8 11 14 11H26Q32 11 33 17L35 31Q35 37 29 37H11Q5 37 5 31Z')+p(L('cuir'),'M7 16Q20 28 33 16L34 23Q20 33 6 23Z')+p(L('creme'),'M13 27H27V34Q20 37 13 34Z')+c(R('or'),20,25.500,3)+feuille(29,14,38,.42),1.700),
  G(p(L('feuille'),'M12 15Q3 6 12 1Q19 5 18 14ZM28 15Q37 6 28 1Q21 5 22 14Z')+e(R('vert'),20,24,15.500,13.500)+e(R('creme'),20,30,8.500,6)+c('#38252a',13.500,22,2.200,Z)+c('#38252a',26.500,22,2.200,Z)+c('#fff',12.900,21.200,.8,Z)+c('#fff',25.900,21.200,.8,Z)+e('#ff9d8b',9.500,26,2.200,1.400,Z)+e('#ff9d8b',30.500,26,2.200,1.400,Z)+t('M18 26q2 2 4 0','#38252a',1.600),1.700),
  G(p('#fff6d9','M9 6H34V35H11Q6 35 6 31V9Z')+p(L('jade'),'M5 8Q5 4 9 4H32V31H10Q5 31 5 35Z')+p(L('creme'),'M8 32H32V35H9Q7 35 7 33.500Z','stroke-width="1.200"')+p(L('or'),'M20 9L22.500 14.500L28.500 15.300L24 19.300L25.200 25L20 22L14.800 25L16 19.300L11.500 15.300L17.500 14.500Z')+t('M9.500 8V29','#ffffff',1.400,'opacity=".6"'),1.700),
  G(p(L('bois'),'M6 7H34V37H6Z')+p('#fffaf0','M9 11H31V34H9Z','stroke-width="1.200"')+p(L('or'),'M14 4H26V11H14Z')+t('M18 18H28M18 24H28M18 30H25','#b7986c',2.200)+t('M11.500 18l1.600 1.700 2.700-3.400M11.500 24l1.600 1.700 2.700-3.400','#3a8a4b',2.200)+c('#d9c6a0',13.300,30,1.700,Z),1.700),
  G(p(L('creme'),'M4 9L14 5L26 9L36 5V31L26 35L14 31L4 35Z')+p('#a9d57c','M4 20Q10 15 14 19V31L4 35Z',Z+' opacity=".85"')+p('#8fd3e3','M26 9L36 5V20Q30 24 26 19Z',Z+' opacity=".85"')+t('M14 5V31M26 9V35','#b98d52',1.300)+t('M8 29Q15 22 20 26','#a24a2e',1.700,'stroke-dasharray="2.500 2.500"')+p(R('rouge'),'M24 27Q16 18 18 14A6 6 0 0 1 30 14Q32 18 24 27Z')+c('#fff',24,15.500,2.200,Z),1.700),
  G(c('#fff6e0',9,27,7.500)+c('#fff6e0',31,27,7.500)+c('none',9,27,3.500,'stroke="#a9bcc9" stroke-width="1.500"')+c('none',31,27,3.500,'stroke="#a9bcc9" stroke-width="1.500"')+t('M9 27L15 14H27L31 27M15 14L20 27L27 14M9 27H20','#4b2a28',5)+t('M9 27L15 14H27L31 27M15 14L20 27L27 14M9 27H20','#e8573f',2.500)+t('M27 14L25 8H30M12 13H18','#4b2a28',3)+c(R('or'),20,27,2.700),1.700)
 ]
 const piece='<svg class="piece91" viewBox="0 0 24 24" aria-hidden="true">'+G(c(R('or'),12,12,10)+c('none',12,12,6.700,'stroke="#fff0a8" stroke-width="1.300"')+p('#8f5a12','M12 7.500Q16 9 15.500 13.500Q11 15.500 8.500 12Q8.500 8.500 12 7.500Z',Z),1.600)+'</svg>'
 return {objets,outils,menu,piece}
})()

const supplies={
Cocon:['#dcebd4','Pour capturer une créature sauvage. Réduis ses PV avant de le lancer.','<path fill="#ecb970" d="M32 5C17 5 9 31 12 44Q14 57 32 59Q50 57 52 44C55 31 47 5 32 5Z"/><path fill="#ffefb0" d="M12 30Q31 36 51 24L53 40Q30 49 12 40Z"/><path fill="#75a95d" d="M32 19Q28 1 11 5Q15 20 32 19M32 19Q37 3 55 6Q49 22 32 19"/><circle fill="#fff5c9" cx="32" cy="36" r="6"/>'],
Baies:['#ffe6d4','Une collation pour toi ou un soin pour ton compagnon.','<path fill="#70af5c" d="M33 25Q9 22 8 6Q26 3 33 25Q37 1 57 7Q56 24 33 25Z"/><circle fill="#e24f52" cx="21" cy="32" r="14"/><circle fill="#f17461" cx="43" cy="32" r="14"/><circle fill="#cc3c50" cx="32" cy="45" r="14"/><path stroke="#fff3db" stroke-width="4" d="M14 30l3-4m10 17 3-4m9-10 3-3"/>'],
Bois:['#f5dfc2','Du bois pour façonner un cocon avec une baie.','<path fill="#b46b3c" d="M9 34L40 7Q50 4 54 17L22 45ZM21 45L51 20Q62 20 60 33L31 57Z"/><circle cx="16" cy="40" r="11" fill="#f2bc77"/><circle cx="28" cy="50" r="10" fill="#ffd28c"/><path d="M11 41q5-10 9 0M25 51q2-6 6 0M33 36l18-15M24 28l16-14"/>'],
Graine:['#e9ebc6','À semer dans le potager à l’ouest. Choisis ta culture sur place.','<path fill="#c69046" d="M31 33C3 23 5 65 34 55Q59 45 31 33Z"/><path stroke="#48773a" stroke-width="4" d="M29 42Q22 26 34 15"/><path fill="#87bc54" d="M27 29Q4 30 5 12Q25 12 27 29M31 22Q29 2 56 4Q51 25 31 22"/>'],
Potion:['#f5dce7','Redonne 20 PV au compagnon qui te suit. Également utilisable en combat.','<path fill="#e0f8f2" d="M24 12h16v12C68 41 47 59 32 59S-4 41 24 24Z"/><path fill="#e96b8b" d="M15 37q9-6 19-1t15-2Q57 54 32 55Q12 54 15 37Z"/><rect x="22" y="5" width="20" height="10" rx="3" fill="#b57b4a"/><rect x="20" y="13" width="24" height="7" rx="3" fill="#fff3c3"/><path stroke="white" stroke-width="4" d="M32 39v12M26 45h12"/>'],
Poisson:['#d4ecef','À cuisiner chez toi ou au café avec une baie ou une carotte.','<path fill="#61b2ca" d="M6 32Q20 4 45 26L60 15L56 32L60 49L45 38Q21 60 6 32Z"/><path fill="#a4d5da" d="M7 33Q26 43 45 35Q21 58 7 33Z"/><circle fill="#483336" cx="18" cy="28" r="3"/><path d="M26 21Q34 32 26 42M34 27l5 4-5 5"/>'],
Carotte:['#ffebc1','Une racine croquante à manger, à cuisiner ou à transformer en potion.','<path fill="#7fac45" d="M35 21Q26 0 42 5L43 14Q54-3 58 8L51 19Q68 18 57 29L39 30Z"/><path fill="#f99035" d="M9 56Q2 49 27 18Q38 11 48 29Q48 42 9 56Z"/><path d="M23 25l9 6m-15 4 5 4m8 6-4-4"/>'],
Cristal:['#d6eeeb','Pierre précieuse à vendre en boutique ou à offrir à Léo pour sa quête.','<path fill="#65c6ca" d="M11 34L32 4L53 34L32 60Z"/><path fill="#beeee1" d="M11 34L32 4L25 35L32 60Z"/><path fill="#4a95ad" d="M25 35L53 34L32 60Z"/><path stroke="white" d="M48 4v14M41 11h14"/>']}
fruits27.forEach((f,i)=>{
 let [bg,desc,art]=supplies.Baies
 supplies[f]=[tint27[i]+'33',['La préférée des farceurs.','Croquante comme un petit galet.','Un parfum de symphonie.','Dorée comme un croissant de lune.','Une douceur du verger.','Un fruit à picorer.'][i]+' '+desc,art.replace('#e24f52',tint27[i]).replace('#f17461',tint27[i]).replace('#cc3c50',tint27[i])]
})
function supply(k){let neuf=icones91.objets[k];return '<svg viewBox="0 0 64 64" aria-hidden="true"'+(neuf?' style="stroke:none"':'')+'>'+(neuf||supplies[k][2])+'</svg>'}
function eat(k){if(S.food>=99.96)return msg('Tu as déjà bien mangé.');if(!use(k))return;S.food=Math.min(100,S.food+(fruits27.includes(k)?22:36));save();barUpdate();note(610,.23);bag(k)}
function craft(out,a,b){if(!count27(a)||!count27(b))return msg('Ressources insuffisantes');use(a);use(b);S.bag[out]++;S.crafted=true;award();bag()}
function heal(k,h){let a=S.team[0];if(a.hp==max(a))return msg('Déjà en pleine forme');if(use(k)){a.hp=Math.min(max(a),a.hp+h);save();bag()}}

const spots=['Pré ouest','Village','Ponton','Ferme','Arène','Serre','Forêt du nord','Donjon','Grotte','Clairière du sud','Champs du sud · nuit','Rive ouest du lac · pluie','Cascade · nuit après l’arène et les deux portes du donjon','Ruines du soleil','Pics de givre','Bois des lanternes','Temple de l’aube · après le défi','Port Corail',...isles18.map(a=>a[2]),"Sud de l’arène","Rive du lac","Près du potager","Verger du nord · jour","Cascade · nuit","Sous-bois du sud-ouest","Ruines du soleil · jour","Lac · pluie","Potager · jour","Clairière du sud · nuit","Pics de givre","Bois des lanternes · pluie","Col de la carrière","Ferme · pluie","Bois des lanternes · nuit","Port Corail · jour","Port Corail","Sous-bois du sud-ouest · nuit"]

function renewQuests(){demain61()}
function journal(){journal61()}
// 0.93 · Dialogues : portrait en buste, demande lisible et une action principale.
let bustes93=null
function buste93(i){
 if(!bustes93){
  bustes93=[]
  try{
   let g=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});g.setSize(360,360)
   ;['lise','noe','mina','iris','leo'].forEach((nom,k)=>{
    let sc=new T.Scene(),m=person(sc,[red,blue,'#a579db',leaf,gold][k],k?cream:'#ffd77c',nom),l=new T.DirectionalLight('#fff1d6',2.3),c=new T.PerspectiveCamera(26,1,.1,20)
    m.rotation.y=.32;l.position.set(2,4,5);sc.add(l,new T.HemisphereLight('#ffffff','#d2b48c',1.9));c.position.set(0,1.28,3.9);c.lookAt(0,1.12,0)
    g.render(sc,c);bustes93[k]=g.domElement.toDataURL()
   })
   g.dispose();g.forceContextLoss()
  }catch(e){console.warn(e)}
 }
 return bustes93[i]?'<img src="'+bustes93[i]+'" alt="">':''
}
const metiers93=['Maraîchère','Charpentier','Cuisinière','Botaniste','Lapidaire'],pluriel93=(k,n)=>n+' '+(k==='Baies'?(n>1?'baies':'baie'):k.toLowerCase()+(n>1&&!/[sx]$/.test(k)&&k!=='Bois'?(k==='Cristal'?'':'s'):'')).replace('cristal',n>1?'cristaux':'cristal')
function parler93(i,texte,milieu,actions){
 let c=S.friends[i]||0
 show('','<div class="buste93" style="--ton:'+['#f2b49f','#9fcfd8','#cdb4ea','#b5d99a','#f6d58c'][i]+'">'+buste93(i)+'</div><div class="dit93"><div class="tete93"><h2>'+jobs[i][0]+'</h2><span>'+metiers93[i]+'</span><span class="coeur93" title="Amitié"><i style="width:'+c+'%"></i><b>♥ '+c+'</b></span></div><p class="mots93">'+texte+'</p>'+milieu+'<div class="choix93">'+actions+'</div></div>','parle93')
}
const boucles99=[]
// E ou Entrée choisit la réponse principale d'un habitant. Les scènes de l'histoire ont déjà les leurs.
window.addEventListener('keydown',e=>{
 let v=$('veil'),k=e.key.toLowerCase();if(e.repeat||v.hidden||!v.classList.contains('parle93')||v.classList.contains('scene100')||k!=='e'&&k!=='enter'||k==='enter'&&document.activeElement?.closest?.('#panel button'))return
 let b=$('panel').querySelector('.choix93 .green');if(b){e.preventDefault();e.stopImmediatePropagation();b.click()}
},true)
function talk(i){
 renewQuests();let [n,k,v,t]=jobs[i],q=S.quests[i],a=count27(k),pret=a>=v,gain=reward23(k,v)
 let accepter=()=>{S.quests[i]=1;note(660,.16,.05,880);msg('Demande acceptée · '+pluriel93(k,v)+' pour '+n);closeUI()}
 let donner=()=>{if(S.quests[i]!==1||!use(k,v))return;S.money+=gain;S.quests[i]=2;(S.qday??={})[i]=day();S.friends[i]=Math.min(100,(S.friends[i]||0)+25);barUpdate();closeUI();fete92('Demande accomplie',n+' te remercie !','<div class="butin92">'+icones91.piece+'<b>+'+gain+'</b><b>♥ +25</b></div>',2800)}
 let parle=S.bourg83?.jour?.[i]===day()
 parler93(i,q===2?(guild65.rep(n)?'Merci aussi pour tes livraisons aux Deux Rives ! ':'')+'Merci pour ton aide ! Repasse demain, j’aurai sûrement besoin de toi.':q===1?(pret?'Oh, tu as tout trouvé ! C’est pour moi ?':'Alors, ces recherches ? '+t):(S.friends[i]?'':'<span>Bonjour ! Moi, c’est '+n+'.</span> ')+t+' Tu pourrais m’apporter '+pluriel93(k,v)+' ?',
 q===2?'':'<div class="voeu93 '+(pret?'pret93b':'')+'"><span>'+supply(k==='Baies'?fruits27[0]:k)+'</span><div><b>'+pluriel93(k,v)+'</b><small>Dans ton sac : '+a+(pret?' ✓':' · '+pistes61[k])+'</small></div><em>'+icones91.piece+gain+'</em></div>',
 (q===2?'':q===1?(pret?btn('Donner '+pluriel93(k,v),donner,'green'):btn('J’y retourne',closeUI,'green')):btn('Avec plaisir !',accepter,'green'))+btn(parle?'Bavarder encore':'Bavarder · ♥',()=>bourg83.discuter(i),q===2?'green':'')+(S.guide?'':btn('Offrir une baie',()=>gift(i))+btn('Ses horaires',()=>timetable(i)))+btn('À plus tard',closeUI))
}
const bike=group(hero)
for(let z of [-.49,.49]){let tire=mesh(bike,new T.TorusGeometry(.31,.059,8,20),dark,0,.33,z,1,1,1);tire.rotation.y=1.57;B(bike,red,0,.51,z/2,.095,.1,.76).rotation.x=z}
B(bike,blue,0,.77,.45,.65,.06,.06);bike.visible=false
function bicycle(){if(rowing48)return msg('E · Accoste d’abord');if(target?.friend28)target=null;stand();if(room>=0)return msg('Le vélo reste dehors');if(!S.bike)return show('Petit vélo','<p>Double ta vitesse sur les chemins de la vallée.</p>'+btn('Acheter · 50 pièces',()=>{if(S.money<50)return msg('Pas assez de pièces');S.money-=50;S.bike=true;closeUI();bicycle()}));ride=!ride;bike.visible=ride;msg(ride?'En selle !':'À pied')}

const prix90={Cocon:8,Potion:6,Graine:2,Bois:4};for(let f of fruits27)prix90[f]=3
function shop(onglet='achat',dit=''){
 let vente=onglet==='vente',liste=vente?['Poisson','Carotte','Cristal','Bois',...fruits27].filter(k=>S.bag[k]>0):Object.keys(prix90)
 let achete=(k,n)=>{let c=prix90[k]*n;if(S.money<c)return shop('achat','Il te manque '+(c-S.money)+' pièces.');S.money-=c;S.bag[k]=(S.bag[k]||0)+n;note(660,.12,.05,880);save();barUpdate();shop('achat','+'+n+' × '+k)}
 let vend=(k,n)=>{n=Math.min(n,S.bag[k]);if(!(n>0))return;let v=atelier60.price(k)*n;S.bag[k]-=n;S.money+=v;note(520,.14,.05,760);save();barUpdate();shop('vente',n+' × '+k+' · +'+v+' pièces')}
 let cartes=liste.map(k=>{
  let p=vente?atelier60.price(k):prix90[k],q=S.bag[k]||0
  return '<div class="art90"><span class="pic90" style="background:'+supplies[k][0]+'">'+supply(k)+'<i title="Dans ton sac">'+q+'</i></span><div><b>'+k+'</b><small>'+supplies[k][1]+'</small></div><div class="act90"><em>'+p+' '+icones91.piece+'</em>'+(vente?btn('Vendre 1',()=>vend(k,1),'green')+(q>1?btn('Tout · +'+p*q,()=>vend(k,q)):''):btn('Acheter 1',()=>achete(k,1),S.money<p?'cher90':'green')+btn('× 5',()=>achete(k,5),S.money<p*5?'cher90':''))+'</div></div>'
 }).join('')
 show('','<div class="tete90"><div><small>BOUTIQUE DU VILLAGE</small><h2>'+(vente?'Que me rapportes-tu ?':'Bienvenue !')+'</h2></div><strong>'+icones91.piece+S.money+'</strong></div><div class="ong90">'+btn('Acheter',()=>shop('achat'),vente?'':'ici90')+btn('Vendre',()=>shop('vente'),vente?'ici90':'')+btn('Commandes et atelier',()=>atelier60.open())+'</div><p class="dit90" role="status">'+(dit||(vente?'Les prix changent chaque jour.':'Les cocons servent à capturer, les potions à soigner.'))+'</p><div class="etal90">'+(cartes||'<p>Rien à vendre pour le moment. Pêche, cultive ou ramasse des baies, puis reviens me voir !</p>')+'</div>','boutique90')
}
function rest(price=0,h=0){if(S.money<price)return msg('Pas assez de pièces');S.money-=price;S.clock+=h;for(let a of [...S.team,...S.box])a.hp=max(a);save();msg('Toute l’équipe est en forme !')}
// 0.94 · Un même modèle pour tous les lieux : bandeau, phrase d'accueil et actions expliquées.
const dessin94=k=>icones91.objets[k]?supply(k):k.startsWith('outil')?art61(+k.slice(5)):k.startsWith('menu')?'<svg viewBox="0 0 40 40" style="stroke:none">'+icones91.menu[+k.slice(4)]+'</svg>':k
function lieu94(titre,sur,texte,lignes,pied='',ton='#1d5144'){
 show('','<div class="tete90 tete94" style="--fond:'+ton+'"><div><small>'+sur+'</small><h2>'+titre+'</h2></div></div>'+(texte?'<p class="dit90">'+texte+'</p>':'')+'<div class="liste94">'+lignes.filter(Boolean).map(([ic,t,d,fn,cls='',bloque=''])=>btn('<span class="ic94">'+dessin94(ic)+'</span><span class="tx94"><b>'+t+'</b><small>'+(bloque||d)+'</small></span><span class="va94" aria-hidden="true">›</span>',bloque?()=>msg(bloque):fn,'ligne94 '+cls+(bloque?' ferme94':''))).join('')+'</div>'+pied,'boutique90 lieu94')
}
const tons94=['#5d9f43','#dc5a33','#3f8fc0','#5fb3c8','#d99a1f','#8a6a4c','#6b4a92','#e0a02a']
function profil94(a){msg(title(a)+' · '+(a.hp>=max(a)?'en pleine forme':'a besoin de soins'))}
function elements94(){
 lieu94('Le guide des éléments','BIBLIOTHÈQUE','Huit éléments se partagent la vallée. Un élément fort inflige 50 % de dégâts en plus ; un élément faible, 35 % de moins.',[],'<div class="types94">'+arts74.noms.map((n,i)=>{let tag=j=>'<i style="background:'+tons94[j]+'">'+arts74.signes[j]+' '+arts74.noms[j]+'</i>',faible=arts74.fort.flatMap((v,j)=>v.includes(i)?[j]:[]);return '<div><b style="color:'+tons94[i]+'">'+arts74.signes[i]+' '+n+'</b><small>Fort contre</small>'+arts74.fort[i].map(tag).join('')+'<small>Craint</small>'+(faible.map(tag).join('')||'—')+'</div>'}).join('')+'</div><p class="dit90"><b>En combat :</b> Garde amortit les coups et rend des PV. Utilise-la quand un gardien se charge.</p><div class="bas94">'+btn('Ouvrir l’Atlas',atlas,'green')+btn('Fermer',closeUI)+'</div>','#32558f')
}
function dungeon(){
 let n=S.depth||0
 if(n===2)return lieu94('Le sanctuaire solaire','DONJON DES RACINES','Les deux portes sont ouvertes. Soléo se repose au milieu des cristaux.',[[portrait(creature(7),44),'Approcher Soléo','Une créature rare. Prévois plusieurs cocons.',()=>fight(7),'fort94']],'','#6e3a2a')
 if(n)return lieu94('La porte gravée','DONJON DES RACINES · SALLE 2 SUR 3','Une inscription brille sur la pierre : « Quel élément éteint les flammes ? »',types.map((t,i)=>[['Menthe','Baie Gonia','Poisson'][i],t,'Poser la main sur ce symbole',()=>{if(i!=2)return msg('La porte reste fermée… Relis l’inscription.');S.depth=2;actions[12]='Approcher Soléo';S.bag.Cristal+=2;save();fete92('Énigme résolue','La porte s’ouvre','<div class="butin92">'+supply('Cristal')+'<b>× 2</b></div>');dungeon()}]),'','#6e3a2a')
 lieu94('Le gardien des racines','DONJON DES RACINES · SALLE 1 SUR 3','Un gardien bloque la première porte. Bats-le ou capture-le pour avancer.',[[portrait(creature(6),44),'Défier Trèflin','Élément '+arts74.noms[arts74.type(creature(6))]+'. Soigne ton équipe avant d’entrer.',()=>fight(6),'fort94']],'','#6e3a2a')
}
S.friends??={};S.decor??=[];S.gifts??={}
const day=()=>Math.floor(S.clock/1440),season=()=>Math.floor(day()/7)%4,seasons=['Printemps','Été','Automne','Hiver'],festivals=['Le bal des fleurs','La fête du lac','La grande récolte','La nuit des étoiles']
let lastDay=-1,placing=null,furnishings,seasonGround=document.createElement('canvas'),paint=seasonGround.getContext('2d')
seasonGround.width=seasonGround.height=2048;paint.drawImage(ground,0,0)
const [marketX,marketZ]=[29,14.4]
let fair=group(world,marketX,groundY(marketX,marketZ),marketZ);block(marketX,marketZ,2.52,1.18);let fairBlock=blocks.at(-1);fairBlock.active=day()%7===0
B(fair,wood,0,.52,0,2.52,1.04,1.13)
for(let s of [-1,1])C(fair,wood,s*1.13,1.22,0,.11,2.43,.11)
for(let j=-4;j<=4;j++){B(fair,j%2?white:'#e66d65',j*.302,2.27,0,.31,.16,1.48).rotation.x=.23;O(fair,j%2?gold:red,j*.237,1.19,.28,.26,.28,.33)}
batch(fair);item(marketX,marketZ+1.02,'Marché du lundi',calendar,fair)
function seasonView(){
if(lastDay===day())return
lastDay=day();fairBlock.active=fair.visible=day()%7===0;gridCache.clear();links.clear();if(room<0&&fair.visible&&Math.abs(pos.x-marketX)<1.53&&Math.abs(pos.z-marketZ)<.86)pos.z=marketZ+1.08
let s=season();if(dernierSol76===s)return;dernierSol76=s;let leaves=['#76b941','#4ea352','#9ac743','#f59883','#539840'],pal=[leaves,['#3d9d4f','#478d43','#80ae3b','#efa858','#428337'],['#dc7042','#db923f','#ecb64e','#cf5149','#b46837'],['#eefbff','#c6dfd7','#d6e8ed','#edcedd','#a2c2d0']][s]
leaves.forEach((c,j)=>mats[c]?.color.set(pal[j]))
let data=paint.getImageData(0,0,2048,2048),d=data.data
if(s)for(let k=0;k<d.length;k+=4){if(d[k+1]<=d[k]+4||d[k+2]>=d[k])continue;let v=d[k+1]-195
if(s==2){d[k]=210+v;d[k+1]=160+v;d[k+2]=72+v}
if(s==1){d[k]-=28;d[k+1]-=8}
if(s==3){d[k]=209+v;d[k+1]=227+v;d[k+2]=238+v}}
ctx.putImageData(data,0,0);for(let i=0;i<4;i++)terrain20(ctx,i,true);paper30=null;tex.needsUpdate=true
weather[2]=s==3?'Neige':'Pluie'}
function calendar(){
let d=day(),j=d%7,s=season(),offer=j==0?'<p>Marché du lundi · aux Deux Rives, au nord du lac</p>'+btn('Aller au marché',()=>{closeUI();if(room>=0)leave();let q=items.find(a=>a.obj===fair);go(q.x,q.z,q)},'green')+btn('3 cocons · 12 pièces',()=>{if(S.money<12)return msg('Il manque des pièces');S.money-=12;S.bag.Cocon+=3;save();calendar()})+btn('Vendre une carotte · 12 pièces',()=>{if(use('Carotte')){S.money+=12;save();calendar()}}):'<p>Prochain marché dans '+(7-j)+' jour(s).</p>'
show(seasons[s]+' · '+(j+1)+'/7','<p>Jour '+(d+1)+' · '+S.money+' pièces. Une saison dure une semaine.</p>'+offer+'<p>Samedi · '+festivals[s]+'</p>'+(j==5?(S.fete===d?'Fête réussie !':btn('Jouer · +50 pièces',festival,'green')):'<small>Retrouve le jeu de la fête ici le sixième jour.</small>')+btn('Marché fermier',()=>farm37(2))+'<p>Amis du village</p>'+jobs.map(([name],i)=>name+' ♥ '+(S.friends[i]||0)).join('　'))}
function festival(){let code=Array.from({length:4},()=>Math.floor(dice()*3)),n=0,icons=[['🌺','🌼','🌷'],['🐠','🦆','🐸'],['🌽','🥕','🍄'],['🌟','🌙','❄️']][season()]
function draw(){show(festivals[season()],'<p>Reproduis la suite de gauche à droite.</p><h1>'+code.map((v,k)=>k<n?'✓':icons[v]).join(' ')+'</h1>'+icons.map((v,k)=>btn(v,()=>{if(k!=code[n]){n=0;msg('Recommence au premier symbole.')}else n++;if(n==4){S.fete=day();S.money+=50;closeUI();msg('Fête réussie · +50 pièces');return}draw()})).join(''))}draw()}
$('time').style.cursor='pointer';$('time').onclick=()=>{if($('veil').hidden&&!battle&&!intro)jour96()};$('time').title='Aujourd’hui dans la vallée'
function gift(i){if(S.gifts[i]===day())return msg('Déjà un cadeau aujourd’hui')
if(!use('Baies'))return;S.gifts[i]=day();S.friends[i]=Math.min(100,(S.friends[i]||0)+20);if(S.friends[i]>=40){S.bag.Cocon+=3;msg('Un cadeau en retour · +3 cocons')}save();talk(i)}
function cook(){let recipes=[['Soupe du potager','Carotte','Baies',15],['Truite rôtie','Poisson','Carotte',35],['Bouillon du lac','Poisson','Baies',22]]
 bonds23.forEach((v,i)=>{if(S.bond?.[i])recipes.push(v.recipe)})
 lieu94('Aux fourneaux','CUISINE','Un repas te rassasie complètement et soigne toute l’équipe.',recipes.map(([n,k,l,v])=>[k==='Baies'?'Baie Tise':k,n,'1 '+(k==='Baies'?'baie':k.toLowerCase())+' + 1 '+(l==='Baies'?'baie':l.toLowerCase())+' · rend '+v+' PV',()=>{use(k);use(l);S.food=100;for(let a of S.team)a.hp=Math.min(max(a),a.hp+v);save();barUpdate();closeUI();note(613,.25);msg(n+' · Bon appétit !')},'fort94',!count27(k)||!count27(l)?'Il manque : '+[k,l].filter(x=>!count27(x)).map(x=>x==='Baies'?'une baie':x.toLowerCase()).join(' et '):'']),'','#a5522f')}
const designs=['Fauteuil','Table basse','Ficus','Lampe','Coussin','Canapé','Lit douillet','Bibliothèque','Chaise','Table dressée','Cheminée','Commode','Bureau','Aquarium','Coffre','Panier du compagnon','Horloge']
function furniture(){
if(!furnishings)furnishings=group(rooms[0]);furnishings.clear()
for(let [id,x,z] of S.decor){let a=group(furnishings,x,0,z)
if(id==0){B(a,'#c46349',0,.39,0,1.31,.76,1.13);B(a,'#de825d',0,.89,-.42,1.31,1,.32);O(a,cream,0,.84,0,.79,.53,.36)}
if(id==1){C(a,wood,0,.34,0,.29,.69,.29);C(a,'#e1aa6c',0,.69,0,1.35,.14,1.35)}
if(id==2){C(a,cream,0,.36,0,.78,.72,.78);C(a,wood,0,1,0,.14,.95,.14);for(let n=0;n<5;n++)O(a,leaf,.36*Math.sin(n*1.26),1.48,.36*Math.cos(n*1.26),.55,.97,.55)}
if(id==3){C(a,wood,0,.88,0,.097,1.77,.097);C(a,wood,0,.08,0,.54,.15,.54);K(a,gold,0,1.88,0,.98,.69,.98)}
if(id==4)O(a,'#da7791',0,.2,0,1.04,.39,.94)}
}
function layout(){
function place(id,index=-1){closeUI();placing={id,index};msg('Clique sur le sol · Échap pour annuler')}
show('Aménagement','<p>Choisis un meuble puis clique au sol. Laisse libres la porte et le centre du passage.</p>'+designs.map((v,i)=>btn(v,()=>place(i))).join('')+'<p>Meubles placés</p>'+S.decor.map(([id],j)=>'<div>'+btn('Déplacer · '+designs[id],()=>place(id,j))+btn('Ranger',()=>{S.decor.splice(j,1);furniture();save();layout()})+'</div>').join(''))}
function setPiece(x,z){
let {id,index}=placing
if(dist(x,z,pos.x,pos.z)<1.02||Math.abs(x)>(S.large?8:5.21)||Math.abs(x)<.94||z< -1.32||z>3.64||(Math.abs(Math.abs(x)-(S.large?5.8:4))<1.66&&z<2.31)||S.decor.some((v,j)=>j!=index&&dist(v[1],v[2],x,z)<1.17))return msg('Essaie un peu plus loin.')
S.decor[index<0?S.decor.length:index]=[id,x,z,placing.rot||0,placing.col||0];placing=null;furniture();save();msg('Meuble installé')}
function enlarge(){if(S.large)return;if(S.money<90)return msg('Il te faut 90 pièces')
previous33=null;S.money-=90;S.large=true;S.decor.forEach(v=>v[1]*=1.45);save();let old=rooms[0];scene.remove(old);sides.delete(old);rooms[0]=furnishings=null;closeUI();room=-1;pos.set(S.x,0,S.z);enter(0)}


function service(){if(haut76)return catalog33();if(host48&&room===10)return show(host48[2],"<p>"+host48[4]+"</p>"+btn("Merci !",closeUI));if(closed31(room))return hours31(room);if(in21())return door21();if(room==17)return shop();if(room==18)return cook();if(room==19)return rest();switch(room){
case 0:if(visit33)return show('Visite privée','<p>Tu peux explorer la maison et admirer la décoration.</p>'+btn('Quitter la maison',()=>{closeUI();leave()}));return lieu94('Chez moi','MA MAISON','Tes meubles, ton coffre et tes couleurs restent chez toi.',[
['menu4','Garde-robe','Coiffure, tenues et chapeaux · touche H',()=>garde99.ouvrir()],
 ['Menthe','Mon jardin','Décorer l’extérieur et relever le courrier',()=>yard43.open()],
 ['Planche','Meubles et décoration','Acheter, placer et déplacer tes meubles',()=>layout()],
 ['outil1',S.etage76?'Monter aux combles':'Construire un étage',S.etage76?'Ta pièce sous les toits':'Agrandis ta maison vers le haut',chantier76],
 ['menu0','Coffre','Ranger des objets à l’abri',coffre76],
 ['Tisane','Cuisiner','Préparer un repas pour l’équipe',cook],
 ['menu1','Visites et invitations','Ouvrir ta maison à un ami',visits33],
 S.large?null:['outil3','Agrandir la pièce','90 pièces · 45 % d’espace en plus',enlarge,'',S.money<90?'Il te manque '+(90-S.money)+' pièces':''],
 ['Baie Pierre','Murs et sols','Changer les couleurs et les revêtements',()=>catalog33(3)],
 ['Baie Lune','Dormir 8 heures','Soigne tout le monde et fait avancer la journée',()=>{rest(0,480);closeUI()},'fort94']],'','#7a4a2c')
case 1:return lieu94('Centre de soins','SOINS GRATUITS','Installe-toi, on s’occupe de toute l’équipe.',S.team.map(a=>[portrait(a,44),title(a)+' · niveau '+a.l,'<span class="pv94"><i style="width:'+100*a.hp/max(a)+'%"></i></span>'+a.hp+' / '+max(a)+' PV',()=>profil94(a)]).concat([['Potion','Soigner tout le monde','Gratuit, y compris les compagnons en réserve',()=>{rest();closeUI()},'fort94']]),'','#2a8577')
case 2:return shop()
case 3:return lieu94('Café du pré','LE COMPTOIR DE MINA','Ça sent bon le fruit chaud. Que puis-je te servir ?',[['Brochette','Cuisiner','Utiliser les fourneaux avec tes ingrédients',cook],['Baie Tise','Goûter maison','Contre une baie · rend 20 PV à '+title(S.team[0]),()=>{if(use('Baies')){S.team[0].hp=Math.min(max(S.team[0]),S.team[0].hp+20);save();barUpdate();closeUI();msg('Miam ! +20 PV')}},'fort94',S.team[0].hp>=max(S.team[0])?title(S.team[0])+' est déjà en pleine forme':!count27('Baies')?'Il te faut une baie':''],['menu1','Parler à Mina','Prendre des nouvelles et l’aider',()=>talk(2)]],'','#a5522f')
case 4:return lieu94('Bibliothèque','LIVRES ET CARNETS','',[['menu2','Le guide des éléments','Forces et faiblesses de chaque élément',elements94],['menu3','Le carnet d’Églantine','L’histoire des quatre sceaux',()=>hist100.carnet(),'fort94']],'','#4a5a96')
case 5:return lieu94('Laboratoire','LES NOTES DE LÉO','Une créature brillante apparaît environ une fois sur quarante. Les cocons marchent mieux quand les PV sont bas.',[['menu2','Consulter l’Atlas',observees114().length+' espèces observées sur '+names.length,atlas],['Cristal','Parler à Léo','Il cherche toujours de beaux cristaux',()=>talk(4)]],'','#3f6f9b')
case 6:return fight(7,false,true)
case 7:return rest(5,360)
case 8:return collect('serre','Graine',3)
case 9:return S.guide?talk(0):oeufs103.nurserie()
case 10:return talk(1)
case 11:if(monde72.porte)return monde72.service();return lieu94('Grotte de jade','AU CŒUR DE LA ROCHE','Des éclats turquoise palpitent entre les pierres.',[['Cristal','Extraire un cristal','Le filon se reforme en une minute et demie',()=>{closeUI();collect('jade','Cristal',1)},'fort94'],[portrait(creature(8),44),'Approcher Nacrelle','Élément '+arts74.noms[arts74.type(creature(8))]+' · une rencontre rare',()=>fight(8)]],'','#1f6f78')
case 12:return dungeon()
}}
const actions=['Décorer ou dormir','Soigner gratuitement','Acheter ou vendre','Commander','Lire un livre','Étudier les espèces','Défier la championne','Repos · 5 pièces','Prendre des graines','Parler à Lise','Parler à Noé','Explorer le filon','Explorer les salles']
places.push(...sanctuaries,'Étal du port','Taverne','Relais marin');actions.push(...sanctuaries.map(n=>'Explorer · '+n),'Marchander','Cuisiner','Soigner gratuitement')
let wall,rug
function decorate(){let palette=['#efaa78','#78bbae','#cba3d8','#ffce60'];wall.material.color.set(palette[S.paint]);rug.material.color.set(palette[(S.rug+1)%4])}
const rooms=[]
// 0.90 · Grotte de jade et Donjon des racines.
const sorties98={},lueurs90=[],vie90={11:[],12:[]}
function lueur90(k,force=1.1){let m=new T.MeshStandardMaterial({color:k,emissive:k,emissiveIntensity:force,roughness:.32});lueurs90.push([m,force,lueurs90.length]);return m}
const cle98=()=>room===11&&monde72.porte?'f'+monde72.porte.i:room,antre98=()=>(room===11||room===12)&&!!sorties98[cle98()]
const variantes98=[
 {cle:'f0',hote:32,vif:'#6fd6ff',force:.7,doux:'#d6b8ff',roc:['#4a5072','#3d4463','#5a6086','#343a57'],sol:['#646a86','#595f7b','#70769a'],eau:['#5a8fd0','#2b4f98'],nuit:'#161a30',feux:['#6fc8ff','#b79bff','#7ad6ff'],pous:'#dbe9ff'},
 {cle:'f1',hote:34,vif:'#ffb02e',force:1,doux:'#ff7a4a',roc:['#7a4f3f','#684236','#8c5f49','#57372f'],sol:['#96705a','#86624e','#a37d63'],eau:['#ffae2e','#e07a10'],nuit:'#28150f',feux:['#ffa534','#ff8a3a','#ffc45a'],pous:'#ffe0a0'}
]
function antre90(a,i,q=null){
 let cle=q?q.cle:i;vie90[cle]=[]
 let h=seed50(911+(q?q.hote:i)*37),f=group(a),jade=i===11,PI=Math.PI
 let roc=q?q.roc:jade?['#46586a','#3c4c5e','#55697a','#334252']:['#6a4b42','#5a3f3a','#7b5a4a','#4a3433'],sol=q?q.sol:jade?['#62727c','#586873','#6d7f86']:['#8a6d58','#7c604f','#967a62']
 let vif=lueur90(q?q.vif:jade?'#4ff0c0':'#ffa53c',q?q.force:jade?.75:1.2),doux=lueur90(q?q.doux:jade?'#8fb6ff':'#ffd26e',.7),un=t=>t[Math.floor(h()*t.length)]
 // Coque sombre : plus de ciel visible derrière les parois.
 let nuit=new T.MeshBasicMaterial({color:q?q.nuit:jade?'#16232e':'#231615',side:T.DoubleSide})
 for(let [x,y,z,w,t,d] of [[0,4,-6.4,26,16,.2],[-8.6,4,0,.2,16,26],[8.6,4,0,.2,16,26],[0,4,11,26,16,.2],[0,9,0,26,.2,26],[0,-.4,0,26,.1,26]]){let m=B(a,nuit,x,y,z,w,t,d);m.castShadow=m.receiveShadow=false}
 if(q)B(a,q.roc[1],0,-.06,.4,12.4,.1,10.6)
 // Dallage irrégulier.
 for(let x=-5;x<=5;x++)for(let z=-4;z<=4;z++){
  if(h()<.1)continue
  B(f,un(sol),x*1.06+(h()-.5)*.07,.012+h()*.02,z*1.03,.99,.07,.96).rotation.y=(h()-.5)*.06
 }
 for(let n=0;n<34;n++)L(f,un(roc),(h()-.5)*10.6,.05,(h()-.5)*8.2,.1+h()*.17,.09,.1+h()*.16)
 // Parois en strates.
 for(let n=0;n<17;n++){let x=n*.78-6.24;for(let k=0;k<3;k++)L(f,roc[(n+k)%4],x+(h()-.5)*.4,.7+k*1.7,-4.35-k*.16+(h()-.5)*.35,1.9,2.2+h()*.6,1.5)}
 for(let s of [-1,1])for(let n=0;n<9;n++)for(let k=0;k<3;k++)L(f,roc[(n*2+k)%4],s*(6-k*.05+(h()-.5)*.3),.5+k*1.65,n*1.05-4,1.5,2.2+h()*.5,1.7)
 for(let n=0;n<26;n++){let t=.5+h()*1.5,x=(h()-.5)*11,z=-3.9+h()*1.5;let m=K(f,un(roc),x,5.4-t/2,z,.4+h()*.35,t,.4+h()*.35);m.rotation.x=PI}
 function mousse(x,z,w){for(let n=0;n<5;n++)L(f,['#4d8a5a','#6aa862','#3f7552'][n%3],x+(h()-.5)*w,.06,z+(h()-.5)*w*.7,.5+h()*.4,.1,.42+h()*.3)}
 function champi(x,z,t,m){C(f,'#efe6cf',x,t*.32,z,t*.2,t*.64,t*.2);O(f,m,x,t*.68,z,t*.82,t*.44,t*.82);C(f,'#fff3d8',x,t*.6,z,t*.6,.03,t*.6)}
 function lanterne(x,y,z){C(f,dark,x,y+.42,z,.03,.5,.03);C(f,gold,x,y+.2,z,.27,.06,.27);B(f,doux,x,y,z,.19,.31,.19);C(f,gold,x,y-.18,z,.26,.06,.26)}
 if(jade){
  function gemme(x,y,z,t,m=vif){for(let n=0;n<6;n++){let u=n*1.05,l=t*(n?.42+h()*.42:1),d=n?t*.2:0;let c=mesh(f,gem90,n%4===3?doux:m,x+Math.cos(u)*d,y+l*.42,z+Math.sin(u)*d,t*.24,l,t*.24);c.rotation.set(n?Math.sin(u)*.42:0,u,n?-Math.cos(u)*.42:.05)}
   for(let n=0;n<5;n++)L(f,un(roc),x+Math.cos(n*1.26)*t*.4,y+.06,z+Math.sin(n*1.26)*t*.33,t*.36,t*.22,t*.32)}
  for(let [x,z,t] of [[-4.75,-2.9,1.9],[4.8,-2.8,2.1],[-5.05,.1,1.15],[5.05,.55,1.3],[-4.9,3,.95],[4.85,3.15,1],[-2.6,-3.65,1.25],[2.7,-3.7,1.4]])gemme(x,0,z,t)
  for(let [x,y,z,t] of [[-3.6,2.5,-3.75,.7],[3.5,2.9,-3.8,.8],[-1.2,3.4,-3.8,.6],[1.5,3.2,-3.8,.55],[-5.3,2.3,-1.4,.6],[5.3,2.5,-1.1,.65]])gemme(x,y,z,t)
  // Socle de Nacrelle.
  C(f,roc[2],0,.12,-2.6,2.5,.24,2.1);C(f,roc[0],0,.27,-2.6,2,.14,1.65);for(let n=0;n<12;n++){let t=n*PI/6;L(f,n%3?roc[1]:vif,1.17*Math.cos(t),.28,-2.6+.96*Math.sin(t),.2,.2,.2)}
  // Bassin lumineux.
  let eau=new T.MeshStandardMaterial({color:q?q.eau[0]:'#2a8f98',emissive:q?q.eau[1]:'#0f5f6a',emissiveIntensity:.4,roughness:.12,transparent:true,opacity:.86})
  let bassin=mesh(a,tube,eau,-3.35,.062,1.35,2.5,.03,2);bassin.castShadow=false;vie90[cle].push(t=>{eau.emissiveIntensity=.4+.13*Math.sin(t*1.3)})
  for(let n=0;n<17;n++){let t=n*PI*2/17;L(f,un(roc),-3.35+1.34*Math.cos(t),.08,1.35+1.08*Math.sin(t),.43,.28,.38)}
  for(let n=0;n<4;n++)C(f,'#5fae6a',-3.75+n*.31,.09,1.05+.5*Math.sin(n*2),.29,.02,.29)
  let brumes=q?.cle==='f0'
  if(brumes){
   // Bosquet de champignons géants.
   let chap=lueur90('#a98cff',.55),chap2=lueur90('#6fd8ff',.55)
   for(let [x,z,t,m] of [[4.2,1.5,2.5,chap],[3.35,2.5,1.5,chap2],[4.75,2.95,1.8,chap2],[-4.7,3.1,1.7,chap],[4.6,-.9,1.3,chap],[-2.9,-3.5,1.25,chap2]])champi(x,z,t,m)
   let voile=new T.SpriteMaterial({map:glowTex,color:'#c9d8ff',transparent:true,opacity:.2,depthWrite:false})
   for(let n=0;n<9;n++){let v=new T.Sprite(voile),x=(h()-.5)*9,z=(h()-.5)*6,p=h()*9;v.scale.set(4.4,1.5,1);a.add(v);vie90[cle].push(t=>v.position.set(x+.7*Math.sin(t*.22+p),.45,z+.4*Math.cos(t*.17+p)))}
  }else{
  // Wagonnet sur rails.
  for(let n=0;n<8;n++)B(f,wood,3.35,.07,n*.52-.6,1.05,.06,.17)
  for(let s of [-1,1])B(f,'#8d9aa6',3.35+s*.35,.13,1.2,.07,.08,4.2)
  B(f,'#7a4c33',3.35,.55,1.35,.92,.5,1.22);B(f,'#46525e',3.35,.82,1.35,1,.09,1.3);B(f,'#46525e',3.35,.34,1.35,.98,.08,1.28)
  for(let s of [-1,1])for(let q of [-1,1])C(f,'#38424c',3.35+s*.4,.25,1.35+q*.4,.31,.09,.31).rotation.z=PI/2
  for(let n=0;n<9;n++)mesh(f,gem90,n%3?vif:doux,3.35+(h()-.5)*.6,.92+h()*.12,1.35+(h()-.5)*.85,.17,.36,.17).rotation.set(h(),h(),h())
  // Étais de mine et lanternes.
  for(let z of [-1.7,2.6]){for(let s of [-1,1]){B(f,wood,s*5.05,1.95,z,.27,3.9,.27);B(f,'#7a4730',s*4.72,3.42,z,.17,1,.17).rotation.z=s*.75}B(f,'#a26440',0,3.95,z,10.6,.28,.3)}
  lanterne(-2.4,3.2,-1.7);lanterne(2.4,3.2,-1.7)
  }
  if(q?.cle==='f1'){
   // Coulées d'ambre le long des parois.
   for(let [x,z] of [[-4.6,-1.3],[4.7,-1.6],[-1.7,-3.75],[1.8,-3.75],[-4.8,2.1]]){for(let n=0;n<6;n++)O(f,vif,x+.05*Math.sin(n*1.7+x),3-n*.42,z,.42-n*.055,.95,.3-n*.03);O(f,vif,x,.1,z+.1,.95,.16,.7);O(f,doux,x+.09,2.6,z+.13,.1,.5,.08)}
   for(let n=0;n<14;n++)O(f,n%3?vif:doux,(h()-.5)*9.6,.12,2.2+h()*1.8,.2+h()*.16,.2,.2+h()*.16)
  }
  mousse(-1.9,2.9,1.6);mousse(4.4,-1.5,1.4);mousse(-4.3,-1.4,1.5);mousse(1.7,3.5,1.1)
  let bleu=lueur90('#6fd8ff',.5);for(let [x,z,t] of [[-1.9,3.2,.42],[-2.3,2.85,.3],[-4.5,-1.1,.5],[-4.05,-1.5,.33],[4.5,-1.2,.45],[1.95,3.6,.32]])champi(x,z,t,bleu)
 }else{
  // Racines géantes.
  function racine(pts,e){let c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));mesh(f,new T.TubeGeometry(c,16,e,7,false),['#7d5236','#8f6040','#6b442f'][Math.floor(h()*3)],0,0,0,1,1,1)}
  for(let s of [-1,1]){
   racine([[s*5.8,5.2,-3.6],[s*4.6,3.6,-3.3],[s*4.9,1.8,-2.9],[s*4.1,.4,-2.3],[s*3,.04,-1.9]],.24)
   racine([[s*5.9,4.6,-1],[s*5.1,2.9,-.6],[s*5.3,1.2,.1],[s*4.5,.15,.7],[s*3.5,.03,.6]],.19)
   racine([[s*5.9,3.8,2],[s*5.2,1.9,2.2],[s*4.7,.3,2.7],[s*3.8,.03,3.2]],.17)
   racine([[s*2.6,5.4,-3.9],[s*2.2,4.1,-3.5],[s*1.5,3.6,-3.45],[s*.5,3.9,-3.4],[0,4.3,-3.5]],.2)
  }
  // Colonnes, porte scellée et runes.
  for(let s of [-1,1])for(let z of [-3.2,.9]){let x=s*3.55;B(f,sol[2],x,.16,z,.98,.32,.98);C(f,sol[1],x,1.75,z,.62,2.9,.62);C(f,sol[2],x,.42,z,.79,.2,.79);C(f,sol[2],x,3.15,z,.79,.2,.79);B(f,sol[2],x,3.38,z,.98,.28,.98);for(let n=0;n<7;n++)O(f,n%2?'#5f9950':'#79b25c',x+.34*Math.cos(n*1.7),.6+n*.36,z+.34*Math.sin(n*1.7),.25,.19,.25)}
  B(f,'#3b2926',0,1.6,-3.85,2.5,3.2,.3);for(let n=0;n<11;n++){let t=PI*n/10;B(f,sol[n%3],1.42*Math.cos(t),1.75+1.55*Math.sin(t),-3.68,.52,.46,.5).rotation.z=t+PI/2}
  for(let s of [-1,1])for(let n=0;n<4;n++)B(f,sol[(n+1)%3],s*1.42,.25+n*.44,-3.68,.5,.42,.5)
  C(f,vif,0,1.75,-3.66,1.05,.07,1.05).rotation.x=PI/2;C(f,'#3b2926',0,1.75,-3.63,.85,.08,.85).rotation.x=PI/2
  for(let n=0;n<3;n++)O(f,vif,.18*Math.sin(n*2.09),1.75+.18*Math.cos(n*2.09),-3.57,.2,.36,.06).rotation.z=-n*2.09
  // Cercle du gardien.
  C(f,'#6e463c',0,.08,-1.35,3.7,.1,3);C(f,gold,0,.1,-1.35,3.45,.1,2.78);C(f,'#7c4a41',0,.12,-1.35,3.25,.1,2.6)
  for(let n=0;n<10;n++){let t=n*PI/5;O(f,vif,1.4*Math.cos(t),.18,-1.35+1.1*Math.sin(t),.19,.05,.19)}
  // Torches.
  let feu=lueur90('#ff8a2a',1.6),coeur=lueur90('#ffe27a',1.7)
  for(let [x,z] of [[-2.15,-3.3],[2.15,-3.3],[-4.85,-1.2],[4.85,-1.2],[-4.8,2.4],[4.8,2.4]]){
   C(f,dark,x,.62,z,.11,1.24,.11);C(f,'#5e6670',x,1.3,z,.36,.18,.36);C(f,dark,x,.05,z,.42,.1,.42)
   let g=group(a,x,1.55,z);K(g,feu,0,.06,0,.29,.5,.29);K(g,coeur,0,0,0,.17,.32,.17);g.traverse(o=>o.castShadow=false)
   let p=h()*9;vie90[cle].push(t=>{g.scale.set(1+.1*Math.sin(t*11+p),1+.2*Math.sin(t*8.3+p),1);g.rotation.z=.1*Math.sin(t*5+p)})
  }
  // Vie oubliée : jarres, champignons, coffre, tentures.
  for(let [x,z,t] of [[-4.6,3.5,.62],[-4.05,3.75,.45],[4.55,3.6,.55]]){O(f,'#b8683f',x,t*.5,z,t,t,t);C(f,'#d6895a',x,t*.98,z,t*.55,.1,t*.55);C(f,gold,x,t*.52,z,t*1.02,.06,t*1.02)}
  B(f,'#8b5434',4.3,.28,-2.35,.98,.55,.64);C(f,'#a76841',4.3,.56,-2.35,.62,.96,.62).rotation.z=PI/2;for(let s of [-1,1])B(f,gold,4.3+s*.33,.42,-2.35,.09,.72,.69);B(f,gold,4.3,.5,-2.01,.17,.2,.06)
  for(let s of [-1,1]){B(f,'#9c3f38',s*2.55,2.75,-3.52,.62,1.5,.05);B(f,gold,s*2.55,3.5,-3.5,.76,.09,.1);O(f,gold,s*2.55,2.8,-3.48,.27,.4,.05)}
  let rouge=lueur90('#ff8c5a',.35);for(let [x,z,t] of [[-3,-2.7,.4],[3,-2.65,.5],[2.6,3.5,.38],[-2.6,3.3,.45],[-2.95,3.6,.3]])champi(x,z,t,rouge)
  mousse(-2.7,3.4,1.5);mousse(2.8,3.4,1.4);mousse(-3,-2.5,1.2);mousse(4.4,.6,1.2)
 }
 // Paroi d'entrée : une ouverture sur la lumière du jour, masquée quand la caméra passe derrière.
 {let g=sorties98[cle]=group(a),jour=new T.MeshBasicMaterial({color:q?.cle==='f1'?'#fff0cf':jade?'#d9fbff':'#ffe9b8'})
  for(let n=0;n<15;n++){let x=n*.84-5.9;for(let k=0;k<3;k++){if(Math.abs(x)<1.35&&k<2)continue;L(g,roc[(n+k)%4],x+(h()-.5)*.3,.7+k*1.7,4.95+(h()-.5)*.3,1.8,2.2+h()*.5,1.3)}}
  for(let n=0;n<9;n++){let t=PI*n/8;L(g,roc[(n+1)%4],1.25*Math.cos(t),1.35+1.25*Math.sin(t),4.5,.75,.7,.7)}
  for(let q of [-1,1])for(let n=0;n<3;n++)L(g,roc[n%4],q*1.32,.25+n*.45,4.5,.7,.62,.7)
  if(jade)for(let q of [-1,1])mesh(g,gem90,vif,q*1.75,.4,4.2,.3,.9,.3).rotation.z=-q*.3
  else for(let q of [-1,1]){C(g,wood,q*1.72,1.2,4.15,.09,1,.09);O(g,vif,q*1.72,1.85,4.15,.24,.36,.24)}
  B(g,jour,0,1.25,4.85,2.2,2.6,.06);for(let n=0;n<4;n++)B(g,sol[n%3],0,.05+n*.01,4.5-n*.3,1.7-n*.12,.08,.26)
  batch(g);g.traverse(o=>{if(o.isMesh)o.castShadow=false})}
 let hote=pet(a,q?q.hote:jade?8:7);hote.position.set(0,jade?.34:.17,jade?-2.6:-1.9);vie90[cle].push(t=>{hote.position.y=(jade?.34:.17)+.035*Math.sin(t*2.1)})
 for(let [x,z,k,p] of q?[[-4,-2.2,q.feux[0],9],[4,-2,q.feux[1],9],[0,1.8,q.feux[2],6]]:jade?[[-4,-2.2,'#49ffd0',9],[4,-2,'#58e8ff',9],[-3.3,1.6,'#39e0d0',6]]:[[-3.6,-2.6,'#ff9a42',9],[3.6,-2.6,'#ff9a42',9],[0,2.6,'#ffb765',6]]){let l=new T.PointLight(k,p,8);l.position.set(x,1.8,z);a.add(l);vie90[cle].push(t=>{l.intensity=p*(jade?.86+.14*Math.sin(t*1.4+x):.85+.1*Math.sin(t*9+x)+.06*Math.sin(t*17))})}
 // Poussières lumineuses.
 let pm=new T.MeshBasicMaterial({color:q?q.pous:jade?'#b9ffe9':'#ffd58a',transparent:true,opacity:.8,depthWrite:false}),pts=[]
 let nuee=new T.InstancedMesh(ball,pm,46),o=new T.Object3D();nuee.frustumCulled=false;for(let n=0;n<46;n++)pts.push([(h()-.5)*10,h()*3.6,(h()-.5)*7.4,h()*9]);a.add(nuee)
 vie90[cle].push(t=>{pts.forEach(([x,y,z,p],n)=>{o.position.set(x+.3*Math.sin(t*.5+p),(y+t*(jade?.09:.24))%3.7+.15,z+.3*Math.cos(t*.4+p));o.scale.setScalar(.025+.017*Math.sin(t*2+p));o.updateMatrix();nuee.setMatrixAt(n,o.matrix)});nuee.instanceMatrix.needsUpdate=true})
 batch(f)
}
const gem90=new T.CylinderGeometry(0,.5,.34,6).translate(0,.33,0);{let bas=new T.CylinderGeometry(.5,.4,.66,6).translate(0,-.17,0),h=gem90.toNonIndexed(),b=bas.toNonIndexed();for(let k of ['position','normal','uv']){let u=h.attributes[k],v=b.attributes[k],t=new Float32Array(u.array.length+v.array.length);t.set(u.array);t.set(v.array,u.array.length);gem90.setAttribute(k,new T.BufferAttribute(t,u.itemSize))}gem90.setIndex([...Array(gem90.attributes.position.count).keys()]);gem90.clearGroups();gem90.computeVertexNormals()}
function souffle90(){
 if(!antre98()||battle||!indoor?.visible)return
 let t=opts.fx===false?0:tick;for(let f of vie90[cle98()])f(t)
 for(let [m,force,n] of lueurs90)m.emissiveIntensity=force*(1+.18*Math.sin(t*1.6+n))
}
function furnish(a,i,c){
let f=group(a),palette=['#dd9968','#83cbc0','#f4bd63','#c56548','#648a73','#679cc7','#a0619e','#bc6472','#8ecb94','#dfa25b','#69bbce'],t=palette[i]
function pot(x,y,z,k=leaf){C(f,red,x,y+.24,z,.54,.48,.54);C(f,'#ffb16e',x,y+.44,z,.61,.12,.61)
for(let j=-1;j<=1;j++)O(f,k,x+j*.19,y+.79,z,.29,.86,.37).rotation.z=-j*.56}
function bed(x,k){B(f,wood,x,.32,.35,2.1,.64,3.54);B(f,white,x,.718,.35,2,.26,3.41);B(f,k,x,.89,.82,2.02,.16,2.41);B(f,cream,x,.98,.17,2.04,.05,.22);O(f,cream,x,.97,-.74,1.64,.35,.74)}
function bottle(x,y,z,k){C(f,k,x,y+.21,z,.29,.42,.29);C(f,cream,x,y+.47,z,.16,.12,.16);C(f,wood,x,y+.56,z,.14,.08,.14)}
function shelf(x){B(f,wood,x,1.44,-4,2.72,2.88,.45)
for(let h=0;h<3;h++){B(f,'#ad7546',x,.26+h*.88,-3.69,2.75,.11,.58)
for(let j=0;j<7;j++){let u=x-1.11+j*.37,y=.32+h*.88,k=pick([blue,red,leaf,cream,gold]);if(i==2||i==5)bottle(u,y,-3.61,k);else{let l=.48+rand()*.28;B(f,k,u,y+l/2,-3.62,.29,l,.37);B(f,gold,u,y+.14,-3.42,.25,.04,.03)}}}}
function windowPane(x){window66(f,x);B(f,wood,x,1.88,-4.18,2.61,2.21,.2);B(f,'#b3e4ed',x,1.88,-4.06,2.4,1.99,.11);B(f,cream,x,1.88,-3.96,2.37,.09,.11);B(f,cream,x,1.88,-3.96,.1,2.02,.11)
for(let s of [-1,1])B(f,t,x+s*1.14,1.84,-3.83,.41,2.28,.19)}
if(i>=13){
let k=inks[i-13];C(f,k,0,.03,0,4,.09,4);C(f,'#504657',0,.088,0,3.54,.076,3.54)
for(let s of [-1,1])for(let n=0;n<5;n++){let x=s*4,z=-3+n*1.52
if(i==13)mushroom(f,x,z,1.24+rand()*1.23,k)
if(i==14)K(f,k,x,1,z,1.09,2.4+rand(),.93)
if(i==15){L(f,blue,x,.43,z,1.37,1.15,1.38);O(f,cream,x,1,z,.66,.68,.62)}
if(i==16)column(f,x,z,2.47)}
for(let j=-5;j<=5;j++)L(f,'#414057',j,1,-4,2.04,3.6+rand(),1.86)
let b=pet(a,guardians[i-13]);b.position.z=-2.17;b.scale.setScalar(1.63);batch(f);return}
if(i===11||i===12)return antre90(a,i);
if(i>=11){
for(let j=0;j<24;j++){let x=j/2-6;L(f,i==11?'#586477':'#5b4144',x,1,-4,2.4,rand()*4+2,2)
if(i==11)K(f,j%2?'#66ece1':'#abb3ef',x,1,-3.43,.57,rand()*3,.71);else C(f,wood,x,1.32,-3.51,.48,4,.48).rotation.z=Math.sin(j)*.41}
for(let s of [-1,1])for(let n=0;n<6;n++){L(f,'#605862',5.51*s,.43,n-2,1.63,2.11,1.65);K(f,i==11?'#85ffdb':'#efa052',4.98*s,.91,n-2,.67,1+rand(),.72)}
if(i==12){C(f,'#be854f',0,.055,0,4,.14,4);C(f,'#764044',0,.13,0,3.58,.08,3.58);for(let n=0;n<8;n++)O(f,gold,1.55*Math.cos(n*.785),.18,1.55*Math.sin(n*.785),.29,.1,.29)}
pet(a,i==11?8:7).position.z=-2.6;batch(f);return}
let back=B(a,new T.MeshStandardMaterial({color:t}),0,1.58,-4.4,12,3.2,.23)
for(let j=0;j<15;j++)B(f,'#b58056',0,.001,j*.6-4.2,12,.012,.02)
for(let s of [-1,1]){B(f,wood,s*5.91,.73,0,.2,1.46,9);B(f,cream,s*5.91,1.48,0,.24,.14,9)
if([2,4,5].includes(i))shelf(s*3.48);else windowPane(s*3.46)
if(![6,8].includes(i))pot(5.24*s,0,-2.61)}
inside66(a,f,i,t);let carpet=C(a,new T.MeshStandardMaterial({color:t}),0,.024,.52,i==6?7:4.7,.04,i==6?6:3.71)
if(!i){wall=back;rug=carpet;decorate()}
if([0,1,7,9,10].includes(i))bed(-4,i==1?white:t)
if(![6,8].includes(i)){B(f,i==1?white:wood,0,.6,-2.71,4,1.19,1);B(f,cream,0,1.22,-2.71,4.21,.18,1.26);B(f,t,0,.63,-2.2,3.65,.83,.052)}
if([1,2,3,4,5,7].includes(i)){let clerk=person(a,c,gold,{1:'soin',2:'mode2',3:'mina',4:'livre',5:'labo',7:'hote'}[i]);clerk.position.set(0,.58,-3.56);a.userData.clerk31=clerk}
switch(i){
case 0:pot(-1.43,1.32,-2.56);B(f,wood,4,.54,0,2,.99,1.09);B(f,cream,4,1.07,0,2.1,.11,1.17);C(f,wood,4,1.51,0,.1,.97,.1);K(f,gold,4,2.12,0,.98,.66,.98);break
case 1:for(let y of [0,.5]){B(f,red,0,2,-4.15,1.56-y*2.31,.41+y*2.31,.18);B(f,red,0,.62,-2.13,.77-y*1.16,.19+y*1.16,.06)}
bed(4,blue);pet(a,2).position.set(4,.98,.25);for(let j=0;j<3;j++)bottle(1.13+j*.33,1.31,-2.66,red);break
case 2:for(let s of [-1,1])for(let z of [-.51,1.03]){B(f,wood,4*s,.41,z,1.86,.8,1.32);for(let j=0;j<12;j++)O(f,s==1?gold:red,4*s-.64+j%4*.43,.87,z-.41+Math.floor(j/4)*.43,.41,.42,.42)}
B(f,dark,1.22,1.57,-2.65,.74,.52,.65);B(f,blue,1.22,1.61,-2.31,.52,.24,.052);break
case 3:for(let s of [-1,1]){let x=s*3.91;C(f,wood,x,.54,.48,.38,1,.38);C(f,'#edb974',x,1.04,.48,2,.15,2)
for(let u of [-1,1]){C(f,wood,x,.29,.48+u*1.29,.74,.58,.74);C(f,red,x,.62,.48+u*1.29,.81,.15,.81);C(f,white,x,1.27,.48+u*.53,.32,.34,.32);C(f,dark,x,1.45,.48+u*.53,.26,.02,.26)}
C(f,cream,x+.43,1.16,.48,.73,.11,.73);O(f,'#d68036',x+.43,1.28,.48,.49,.28,.34)}
for(let j=0;j<5;j++)O(f,'#d88943',-1.74+j*.35,1.45,-2.63,.32,.31,.59);break
case 4:for(let s of [-1,1]){B(f,wood,s*4,.43,0,2,.86,1.27);B(f,cream,s*4,.94,0,1.09,.12,.72);B(f,wood,s*4,1,0,.04,.07,.74);for(let j=0;j<5;j++)B(f,j%2?red:blue,s*4,.11+j*.17,1.48,1,.15,.66)}break
case 5:for(let s of [-1,1]){C(f,dark,s*4,.23,0,1.94,.46,1.94);C(f,'#a6efec',s*4,.49,0,1.64,.14,1.64);let v=pet(a,s==1?6:1);v.position.set(s*4,.55,0);C(f,new T.MeshStandardMaterial({color:'#a9e3ef',transparent:true,opacity:.23}),s*4,1.45,0,1.75,2,1.75);C(f,blue,s*4,2.48,0,1.94,.25,1.94)}break
case 6:for(let s of [-1,1]){B(f,gold,3.35*s,1.82,-3.64,1.11,3.21,.086);for(let j=0;j<3;j++)B(f,wood,(4.15+j*.51)*s,.3+j*.26,0,.54,.6+j*.52,6)}
C(f,gold,0,.061,.52,3,.04,3);C(f,t,0,.087,.52,2.71,.04,2.71);pet(a,7).position.z=-2.51;break
case 7:bed(4,'#649281');C(f,gold,1.31,1.41,-2.51,.36,.15,.36);O(f,gold,1.31,1.59,-2.51,.24,.24,.24);break
case 8:for(let s of [-1,1])for(let z=-2;z<3;z+=1.38){B(f,wood,s*4,.36,z,2.31,.71,1.06);for(let j=-1;j<=1;j++)pot(s*4+j*.73,.73,z,pick([leaf,leaf,'#e58497','#8cc75c']))}
for(let j=-2;j<=2;j++)pot(j*.88,0,-2.4);break
case 9:for(let j=0;j<6;j++){let x=3.31+j%2*1.18,z=Math.floor(j/2)-1;C(f,'#e9b948',x,.56,z,1.07,1.04,1.07).rotation.x=1.57;C(f,wood,x,.56,z,1.094,.11,1.094).rotation.x=1.57}
for(let j=0;j<5;j++)O(f,red,j*.51-1,1.47,-2.68,.37,.38,.38);break
case 10:B(f,wood,4,.62,-.51,2,1.24,1.26);B(f,'#72dfe0',4,1.78,-.51,1.98,1.08,1.24)
for(let j=0;j<4;j++)O(f,j%2?red:gold,3.36+j*.41,1.69+.22*Math.sin(j*3),.12,.34,.21,.15)
for(let j=0;j<3;j++)C(f,wood,4.46+j*.32,1.61,1.28,.081,3.4,.081).rotation.z=-.21;break}
batch(f)}


function fondu110(){let d=$('fondu110');if(!d){d=document.createElement('div');d.id='fondu110';document.body.append(d)}if(opts.fx===false)return;d.classList.remove('va110');void d.offsetWidth;d.classList.add('va110')}
function enter(i){if(!closed31(i))fondu110();gridCache.clear();links.clear();if(closed31(i))return hours31(i);if(i>=11&&i<=16)iris20(i);yaw=0;pitch=-.09;stand();save();room=i;cloud25.walk?.pause();target=null;world.visible=false;ride=bike.visible=false;zoom=5.8;resize();pos.set(0,0,2.1);follow()
if(in21())return change21(0)
if(i===11&&monde72.porte){indoor=monde72.salle();indoor.visible=true;return}
if(!rooms[i]){
let a=group(scene),c=[red,blue,gold,'#ca7466','#9382bd'][i%5],rock=i>10
rooms[i]=a;B(a,rock?'#6c686e':'#d99d66',0,-.17,0,12,.32,9)
furnish(a,i>=17?[2,3,7][i-17]:i,c)
B(a,gold,0,.05,4,2,.12,.91);if(i==0){if(home33().large)for(let child of a.children){if(child===floorMesh)continue;child.scale.x*=1.45;child.position.x*=1.45}furniture()}}
indoor=rooms[i];if(i==0&&home33().large){zoom=7.65;resize()}indoor.visible=true;msg(i===0?'Chez '+home33().name+(visit33?' · Visite':' · Intérieur privé'):places[i])}
function leave(){fondu110();if(haut76)changer76(false,true);let from72=room===11&&monde72.porte;if(host48){places[10]="Chez Noé";host48=null}if(placing?.edit33)cancel33();if(hall21){hall21=null;guide21.hidden=true;near=null;jy=vy=0;}if(room>=11&&room<=16)iris20(room);yaw=room==15||room==16?0:Math.PI;pitch=-.05;placing=null;indoor.visible=false;world.visible=true;room=-1;restore33();gridCache.clear();links.clear();pos.set(S.x,0,S.z);follow();if(from72)monde72.dehors();zoom=8;resize();target=null}
function collect(id,k,n){if(S.cool[id]>S.clock)return msg('Reviens dans '+Math.ceil((S.cool[id]-S.clock)/3)+' s');valley49.pick();S.cool[id]=S.clock+90;S.bag[k]+=n;save();msg('+'+n+' × '+k)}
let crops=group(world,-17,groundY(-17,4)+.012,4)

beds47()
item(-17,4,'Potager',()=>farm37(),crops,2.45)
let bite
function fish(){let delay=1200+dice()*2400;bite=performance.now()+delay;show('Pêche au ponton','<p id=line>Le bouchon flotte… attends une touche.</p>'+btn('Ferrer',()=>{let t=performance.now()-bite;closeUI();if(t>=0&&t<2500){S.bag.Poisson++;S.fished++;msg('Un poisson !');award()}else msg(t<0?'Trop tôt !':'Il a filé !')}));let line=$('line');setTimeout(()=>{if(line.isConnected&&!$('veil').hidden){line.textContent='Ça mord ! Ferre maintenant !';note(790,.36);setTimeout(()=>line.textContent='Le poisson a filé…',2500)}},delay)}
item(16,11.27,'Ponton',fish)
for(let [x,z] of signs)item(x,z,'Choisir une destination',()=>guide55.open())
item(3.04,.2,'Fontaine aux souhaits',()=>{let day=Math.floor(S.clock/1440);if(S.wish===day)return msg('Reviens demain pour un nouveau vœu.')
show('Fontaine aux souhaits','<p>Fais un vœu une fois par jour dans la vallée.</p>'+['Cocon','Potion','Graine'].map((k,i)=>btn(['Une rencontre','Un peu de force','Une belle récolte'][i],()=>{S.wish=day;S.bag[k]+=2;closeUI();msg('+2 × '+k);note(880,.81)})).join(''))},null,2.38)
let resources=[[-7,-18],[6,-15],[14,-18],[-12,-14],[19,-11],[-1.55,-6.29],[10.05,-4.04],[-13.73,-3.3],[15.5,1.15],[-5,3],[7,10],[-12,8],[1,8.35],[-9,11],[19,10.45],[-13,14],[-9.5,17],[2.5,16],[10,14],[18,-16]]
for(let [j,[x,z]] of resources.entries()){
let verge=verge30(x,z,.7,.56,(u,v)=>(Math.abs(u+17)>4.12||Math.abs(v-4)>2.94)&&!roofs(u,v,.78)&&arbors.every(([a,b])=>dist(a,b,u,v)>1.3)&&resources.slice(0,j).every(([a,b])=>dist(a,b,u,v)>1.66)&&items.slice(0,13).every(q=>dist(u,v,q.x,q.z)>1.58)&&dist(u,v,marketX,marketZ)>2.21&&dist(u,v,marketX,marketZ+1.41)>1.86&&dist(u,v,4.5,10)>1.65&&dist(u,v,3,4.25)>2.15&&dist(u,v,5.71,-16.31)>1.8)
if(!verge)continue
;[x,z]=verge
resources[j]=[x,z];let a=group(world,x,groundY(x,z),z),berry=j%3!=0,fruitIndex=(j-Math.floor(j/3)-1)%6
if(berry){L(a,leaf,0,.37,0,1.37,.91,1.1);for(let k=0;k<5;k++)O(a,tint27[fruitIndex],.41*Math.cos(k*2),.68,.37*Math.sin(k*2),.24,.24,.24)}
else C(a,wood,0,.24,0,.46,1.16,.46).rotation.z=1.46
item(x,z,berry?'Cueillir · '+fruits27[fruitIndex]:'Ramasser',()=>collect('r'+j,berry?fruits27[fruitIndex]:'Bois',2),a).rid='r'+j}
for(let [x,z] of [[-19,-7],[7,15],[-9,2.1],[20,-11]])item(x,z,'Fouiller l’herbe',()=>{let id='h'+x;if(S.cool[id])return msg('Déjà fouillé');S.cool[id]=1;S.money+=25;S.bag.Cocon+=2;msg('Trésor ! +25 pièces et 2 cocons');save()})
const animals=[],benches=[];let sitting=null
function animal(kind,x,z,size,name){
let root=group(world,x,0,z),a=group(root),h=group(root),sheep=kind==1,cow=kind==0,bird=kind>=2,duck=kind==3
let c=cow?'#ffeed7':sheep?'#fff5d5':duck?'#ffce60':'#fff3d4'
if(!bird){
O(a,c,0,.79,0,1.13,1.03,1.54)
for(let s of [-1,1])for(let t of [-1,1]){C(a,'#945e42',s*.31,.31,t*.43,.21,.56,.21);C(a,dark,s*.31,.114,t*.43,.24,.21,.24)}
if(sheep)for(let k=0;k<15;k++)O(a,c,.4*Math.sin(k*2.39),.92+.19*Math.cos(k*2),.53*Math.cos(k*2.39),.62,.68,.67)
else {for(let s of [-1,1]){O(a,dark,s*.457,.87,-.22,.25,.61,.65);O(a,dark,s*.48,.86,.27,.12,.32,.28)}O(a,dark,.15,1.16,-.31,.59,.29,.62)}
h.position.set(0,.94,.56)
O(h,sheep?'#9b6348':cream,0,.07,.17,.97,.88,.84)
for(let s of [-1,1]){O(h,dark,s*.46,.26,.1,.38,.2,.24).rotation.z=s*.32;O(h,'#382538',s*.211,.15,.54,.093,.132,.093);if(cow)K(h,'#ffd57f',s*.275,.54,.085,.19,.36,.19).rotation.z=-s*.32}
if(sheep)for(let k=-1;k<=1;k++)O(h,c,k*.21,.41,.25,.41,.36,.42)
O(h,cow?'#faad96':'#dca482',0,-.089,.53,.69,.38,.38)
for(let s of [-1,1])O(h,dark,s*.14,-.053,.706,.075,.09,.07)
B(a,red,0,.77,.59,.81,.145,.27);O(a,gold,0,.53,.72,.24,.26,.24)
}else{
O(a,c,0,.44,0,.88,.81,1.14);h.position.set(0,.63,.36);O(h,c,0,.15,0,.71,.74,.72);O(h,'#fb8b27',0,.087,.355,.34,.154,.31)
for(let s of [-1,1]){O(h,dark,s*.187,.199,.292,.075,.1,.076);O(a,duck?'#efab46':'#eab16e',s*.38,.44,0,.24,.48,.67);if(!duck)O(a,gold,s*.16,.081,.11,.21,.16,.34)}
if(!duck)for(let j=-1;j<=1;j++)O(h,red,0,.53,.15*j,.17,.239,.23)}
batch(a);batch(h);root.scale.setScalar(size)
let m={root,a,h,x,z,kind,phase:animals.length*2.39,name}
animals.push(m)
if(!duck)m.q=item(x,z,'Caresser '+name,()=>{m.love=tick+2;note(cow?123:sheep?294:580,.4,.06,cow?96:455);msg(name+' ♥')},root,2.1)}
function livestock(t){
for(let m of animals){let {root,a,h,x,z,kind,phase,q}=m,u=t*.39+phase,duck=kind==3
if(duck){root.position.set(x+1.57*Math.cos(u),.071-.18*root.scale.x+.019*Math.sin(t*3+phase),z+.85*Math.sin(u));root.rotation.y=Math.atan2(-1.57*Math.sin(u),.85*Math.cos(u))}
else{let love=m.love>t
if(target?.q!==q&&dist(pos.x,pos.z,q.x,q.z)>1.42){let tx=x+.71*Math.sin(u),tz=z+.43*Math.cos(u);if(free(tx,tz)){q.x=root.position.x=tx;q.z=root.position.z=tz}root.rotation.y=.83*Math.cos(u)}
h.rotation.x=love?-.24:.53*Math.pow(Math.max(0,Math.sin(t*1.27+phase)),3)
root.position.y=groundY(q.x,q.z)+(love?.13*Math.abs(Math.sin(t*8)):0)}
a.rotation.z=.034*Math.sin(t*4+phase);h.rotation.z=.085*Math.cos(t*2+phase)}}
animal(0,-18.2,15.13,1.13,'Praline');animal(0,-20,16.93,.82,'Moka')
animal(1,-15.67,16.43,.91,'Flocon');animal(1,-17.42,17.92,.82,'Nuage')
animal(2,-16,.34,.77,'Griotte');animal(2,-19.5,1.46,.63,'Noisette');animal(2,-20.28,3.41,.66,'Plume')
animal(3,16,16,.91);animal(3,16,16.9,.61);animal(3,16.1,17.4,.51)
function bench(x,z,facing=1,theme=-1){
 let spot=theme>=0?[x,z]:verge30(x,z,1.1,.38,(u,v)=>free(u,v+facing)&&resources.every(([a,b])=>dist(a,b,u,v)>1.94)&&Math.abs(groundY(u-1,v)-groundY(u+1,v))<.17&&dist(u,v,marketX,marketZ)>3)
 if(!spot)return
 ;[x,z]=spot;block(x,z,2.19,.7);
let a=group(world,x,groundY(x,z),z)
for(let s of [-1,1]){B(a,dark,s*.81,.27,0,.13,.54,.56);B(a,wood,s*.81,.73,-.29,.12,.99,.14)}
for(let j=0;j<3;j++)B(a,inks[theme]||'#cb874a',0,.54,j*.21-.21,2.19,.12,.19)
for(let j=0;j<2;j++)B(a,inks[theme]||'#ca8342',0,.88+j*.24,-.281,2.19,.207,.12)
batch(a);let angle=facing<0?Math.PI:0;a.rotation.y=angle
let q=item(x,z+.48*facing,'S’asseoir',()=>{yieldSeat31(q);q.origin=pos.clone();sitting=q;ride=bike.visible=false;target=null;hero.rotation.y=angle;pos.set(x,.31+groundY(x,z),z+.19*facing);stride(hero,0,0);hero.userData.limbs.forEach(l=>l.leg.rotation.x=-1.42);buddy.position.set(x-.77*facing,.61+groundY(x,z),z);buddy.rotation.y=angle+.3},a,1.78);benches.push(q)}
function stand(){if(!sitting)return;pos.copy(sitting.origin);buddy.position.copy(pos);stride(hero,0,0);sitting=null}
item(6.7,-17.25,"Cascade",()=>msg("La source de la vallée"))
bench(3.12,4.27,-1);bench(9.24,13.55);bench(5.71,-16.31);for(let args of restSpots44)bench(...args)
// Une fois le mobilier placé, dégager la végétation avant de fusionner les maillages.
function plantRoom30(x,z,r){
 return clearLane30(x,z,r,r,.04)&&!blocks.some(([a,b,w,h,c=1,s=0])=>Math.abs((x-a)*c-(z-b)*s)<w+r&&Math.abs((z-b)*c+(x-a)*s)<h+r)
}
for(const o of vergePlants30)if(!plantRoom30(o.position.x,o.position.z,Math.max(o.scale.x,o.scale.z)*.5))fixed.remove(o)
batch54(fixed,12)
let windTime={value:0}
for(let c of [leaf,'#76b941','#4ea352','#9ac743','#f59883','#539840','#72aa47','#80b54a','#adc849','#377858','#459562','#73b457']){
if(!mats[c])continue
mats[c].onBeforeCompile=shader=>{shader.uniforms.breeze=windTime;shader.vertexShader='uniform float breeze;\n'+shader.vertexShader.replace('#include <project_vertex>',`
#ifdef USE_INSTANCING
vec3 base=instanceMatrix[3].xyz;
float gust=sin(breeze*1.9+base.x*.71+base.z*.63)+.25*sin(3.2*breeze+base.z);
transformed.x+=gust*(.035+.035*position.y);
#endif
#include <project_vertex>`)}}



function spawn(i,x,z,npc=false){for(let j=0;j<90&&!free(x,z);j++){x+=Math.cos(j*2.39)*(.41+.035*j);z+=Math.sin(j*2.39)*(.41+.035*j)}let rare=dice()<.025,a=npc?person(actors,[red,blue,'#a579db',leaf,gold][i],['#ffd77c',cream,cream,cream,cream][i],['lise','noe','mina','iris','leo'][i]):pet(actors,i,rare)
a.position.set(x,groundY(x,z),z);if(!npc)a.visible=available(i);let w=item(x,z,npc?jobs[i][0]:'Rencontrer '+names[i],()=>npc?talk(i):fight(i,rare,false,w),a);Object.assign(w,{X:x,Z:z,npc,shiny:rare,i,phase:rand()*6});walkers.push(w)}
;[[-12,0],[5.65,1.87],[19.3,11.44],[-9,-9.34],[7,-11],[-15,11],[-9,-19],[0,14],[19,11],[-13,18]].forEach(([x,z],i)=>{if(i!=7&&i!=8)spawn(i,x,z)})
;[[-4,.42],[11,10],[3,6.6],[-11,1],[11,-9]].forEach(([x,z],i)=>spawn(i,x,z,true))

const evolvedNames=['Sylvelours','Brasieroux','Ondalune','Pommélia','Volcanin','Coralys','Trèflore','Hélior','Perlune','Églantine','Lumiflare','Pluvielle','Astralys','Cendralis','Givreloup','Mycélune','Fulgor','Océanis','Sylphrame','Phénilou','Nivala','Floréclipse','Flamboyant','Nacréole','Roséclat',"Braseloup","Opalune","Sylvécureuil","Caramagma","Nébéluga","Pistachêne","Soléoptère","Cristaline","Moussours","Rubisard","Oragelle","Lunaverne","Dunardent","Azurécif","Astréflore"]
function grow(o,a){if(!a.evo)return
for(let s of [-1,1]){for(let k=0;k<3;k++)O(o,[leaf,red,blue][a.i%3],s*(.49+k*.068),.52+.125*k,-.23,.25,.68,.29).rotation.z=-s*(.78-k*.17)
K(o,gold,s*.15,1.14,.14,.123,.23,.14)}
O(o,a.rare?'#8affdf':gold,0,.26,.464,.16,.17,.08);o.userData.big=true}
function care(){let a=S.team[0],aff=a.aff||0
function bond(n){a.aff=Math.min(100,(a.aff||0)+n);save();sons99.cri(a);companion35.start('love')}
show(title(a),'<p>Niv. '+a.l+' · '+arts74.noms[arts74.type(a)]+' · '+a.hp+'/'+max(a)+' PV</p>♥ Affection · '+aff+'/100<div class=bar><div style="width:'+aff+'%;background:#df8092"></div></div><p>Une caresse toutes les 30 secondes de jeu. Dès 50 points, ton ami gagne 25 % d’expérience en plus.</p>'+btn('Jouer à la balle',()=>companion35.start('play'),'green')+btn('Caresser',()=>{if(a.hug>S.clock)return msg('Encore '+Math.ceil((a.hug-S.clock)/3)+' s de promenade');a.hug=S.clock+90;bond(10)})+btn('Offrir une baie · '+count27('Baies'),()=>{if(aff==100&&a.hp==max(a))return msg('Ton ami est rassasié');if(use('Baies')){a.hp=Math.min(max(a),a.hp+8);bond(15)}})+(a.evo?'<p>Forme évoluée · +8 PV et +3 de puissance.</p>':'<p>Évolution en '+evolvedNames[a.i]+' au niveau 5 avec 40 points d’affection.</p>'+btn('Faire évoluer',()=>{if(a.l<5||aff<40)return msg('Niveau 5 et 40 points d’affection requis');evolution38(a)},'green'))+'<br>'+btn('Équipe',team))}
function available(i){if(i===vedette96id||i===S.promis96)return true;let h=S.clock%1440;if(i>=25){let n=species68[i-25][7];return !n||n===1&&h>=360&&h<1140||n===2&&(h<360||h>=1140)||n===3&&S.sky===2}return i==10?h>=1140||h<360:i==11?S.sky==2:i==12?(h>=1140||h<360)&&S.champ&&S.depth==2:true}
function motion(o,i,t,base=1){express35(o,t);
let u=t*(2.15+(i>=25?i%9:i)*.17)+i,wave=Math.sin(u),breathe=Math.cos(u)*.032
o.rotation.z=wave*(.032+i%4*.022);o.rotation.x=Math.sin(u*.71)*(.028+i%3*.037)
o.scale.set(base*(1-breathe*.62),base*(1+breathe),base)
if(i%3==2||i==12)o.position.y+=base*(.072+.07*wave)
if(i==1||i==3||i==6)o.position.y+=base*.1*Math.max(0,wave)**3}
const sparks=group(scene)
for(let j=0;j<39;j++)L(sparks,white,0,0,0,.11,.11,.11)
sparks.visible=false
function flash(from,element){sparks.visible=true;sparks.userData={from,element,start:performance.now()}}
function particles(){if(!sparks.visible)return
let {from,element,start}=sparks.userData,t=(performance.now()-start)/520
if(t>1){sparks.visible=false;return}
sparks.children.forEach((v,j)=>{let r=clamp(t*1.72-j*.012,0,1),p=r*Math.PI*2+j*2.39,k=.19+.56*r,side=from?-1:1
v.material=mats[[leaf,red,blue][element]]||mats[white];if(j%3==0)v.material=mats[element==1?gold:white]
v.position.set(side*(r*4-2)+k*Math.cos(p),1.24+k*Math.sin(p)+Math.sin(r*Math.PI)*.52,side*(.6-1.2*r)+.39*Math.cos(p*1.8))
v.scale.setScalar(.05+.18*Math.sin(t*3.14));if(element==0)v.scale.y*=1.83;v.rotation.z=p})}
spawn(13,1,33);spawn(14,6,-34);spawn(15,-38,3);spawn(17,38,1)
spawn(22,6,-6);spawn(23,11,15);spawn(24,-14,5)
spawn(10,-9,16.31);spawn(11,10.38,12.41);spawn(12,5.9,-18.54)
$('place').style.cursor='pointer';$('place').onclick=care


const attacks=[['Fouet-liane','Pollen vif'],['Braise','Flambée'],['Bulle','Vaguelette']]
function mult(a,b){return [1,.65,1.5][((b.i-a.i)%3+3)%3]}
let arena=group(scene),duo=group(scene)
arena.visible=false
C(arena,'#81bc61',0,-.17,0,45,.32,45)
for(let s of [-1,1]){C(arena,'#bfdb79',s*2,.03,-s*.59,3.8,.11,2.81);for(let j=0;j<12;j++){let x=s*(1+j*.68);L(arena,j%2?'#519551':'#77b957',x,.57,-4-rand(),2.4,1.6+rand(),2.11);for(let k=0;k<4;k++)O(arena,pick([white,gold,'#fd7295']),x+rand(),.12,-2.8+rand(),.17,.23,.17)}}
batch(arena)
let prep100=null
function fight(i,rare=dice()<.025,boss=false,w=null,copy36=false){companion35.reset();let neuve114=false;$('toast').hidden=true;
let a=copy36?creature(S.team[0].i,5):S.team.find(a=>a.hp>0);if(!a)return msg('Équipe épuisée · va au centre de soins')
battle={a,e:creature(i,boss?a.l+1:Math.max(1,a.l-1+(S.guide&&!S.caught?0:Math.floor(dice()*3))),rare),boss,w,log:boss?(hall21?'Défi de '+names[i]+' !':'Défi de l’arène !'):'Un '+names[i]+' sauvage apparaît !',cd:0}
if(!copy36&&!prep100&&!S.seen[i]&&!S.vues114?.[i]){(S.vues114??={})[i]=1;neuve114=true}
if(neuve114&&!boss&&!S.guide)battle.log='Nouvelle espèce observée : '+names[i]+' !'
if(prep100){let p=prep100;prep100=null;battle.suite=p.suite;battle.ombre=p.ombre;battle.asc=p.asc;battle.force=p.force;battle.tact=p.tact;Object.assign(battle.e,p.e);battle.e.hp=Math.round(max(battle.e)*(p.piege?.7:1));battle.log=p.log}
$('hud').hidden=true;hero.visible=buddy.visible=world.visible=false;if(indoor)indoor.visible=!!hall21;arena.visible=!hall21;zoom=3.78;stage36.prepare(battle);if(battle.asc)battle.zone='Tour · étage '+battle.asc.f;resize();lineup();combat();if(!copy36){sons99.cri(battle.e,false,.35);sons99.cri(battle.a,false,1)}}
function lineup(){duo.clear();for(let s of [-1,1]){let a=s<0?battle.a:battle.e,o=pet(duo,a.i,a.rare);grow(o,a);o.scale.setScalar(2.16);o.position.set(s*2,.11,-s*.59);o.rotation.y=-s*.85;if(s>0&&battle.ombre)o.traverse(m=>{if(!m.isMesh)return;m.material=m.material.clone();m.material.color?.lerp(new T.Color('#2e1c5c'),.78);if(m.material.emissive){m.material.emissive.set('#5a2fb0');m.material.emissiveIntensity=.32}})}}
function stat(a,side){return '<div class="stat pill" style="'+side+':9%">'+title(a)+' · Niv. '+a.l+'<div class=bar><div style="width:'+100*a.hp/max(a)+'%"></div></div><small>'+arts74.noms[arts74.type(a)]+'　'+a.hp+' / '+max(a)+' PV</small></div>'}
function finish(t){if(!battle||locked&&t=='Tu prends la fuite.')return;stage36.end(battle);let w=battle.w,suite100=battle.suite,gagne100=battle.gagne,w0asc=battle.asc;if(w){w.until=tick+(w.i==9?95:16);w.obj.visible=false}battle=null;sparks.visible=false;locked=false;arena.visible=false;duo.clear();world.visible=room<0;if(room>=0)indoor.visible=true;hero.visible=true;$('hud').hidden=false;zoom=room<0?8:hall21?6.75:5.8;resize();follow();closeUI();if(hall21)sync21();msg(t);award();ocean78.resume(t);if(suite100)setTimeout(()=>suite100(!!gagne100),w0asc?260:900)}
function win(capture){battle.gagne=true;if(room>=13&&room<=16&&battle.boss){S.cool['seal'+(room-13)]=1;S.bag.Cristal+=2;actions[room]='Insigne obtenu · Rencontrer le gardien'}if(room==12&&battle.e.i==6){S.depth=1;actions[12]='Lire l’inscription'}let {a,e,boss}=battle;let xp=Math.ceil((9+e.l*2)*(a.aff>=50?1.25:1));a.xp+=xp;let monte92=a.xp>=10*a.l,log=' +'+xp+' XP'
while(a.xp>=10*a.l){a.xp-=10*a.l;a.l++;a.hp=max(a);log+=' · Niveau '+a.l;let new74=arts74.liste(a).filter(m=>m.lv===a.l);if(new74.length)log+=' · Appris : '+new74.map(m=>m.nom).join(', ')}
if(capture){e.hp=max(e);(S.team.length<5?S.team:S.box).push(e);S.seen[e.i]=Math.max(S.seen[e.i]||0,e.rare?2:1);S.caught++}
else{S.wins++;if(boss&&room==6)S.champ=true;S.money+=boss?50:9;log+=' · +'+(boss?50:9)+' pièces'}
sons99.air(capture?'capture':'victoire');finish((capture?title(e)+' rejoint tes compagnons !':'Victoire !')+log);if(capture&&e.rare&&e.i===S.promis96){S.promis96=null;save()}if(capture)fete92(S.caught===1?'Première capture !':'Capture réussie',title(e),'<div class="vedette92">'+portrait(e,112)+'</div><em>Niveau '+e.l+' · '+arts74.noms[arts74.type(e)]+'</em>',3400);else if(monte92)fete92('Niveau supérieur',title(a)+' · niveau '+a.l,'<div class="vedette92">'+portrait(a,112)+'</div>',3000)}
function turn(i){if(locked||!battle||battle.friendly)return;let b=battle,{a,e}=b
if(i===4&&(b.boss||b.asc)||i===5&&b.asc)return
if(i==2&&b.cd)return msg('Attaque en recharge')
if(i<4&&arts74.avant(b,a)){locked=true;b.cd=Math.max(0,b.cd-1);if(!a.hp){locked=false;return S.team.some(v=>v.hp)?combat(true):finish('Défaite · centre de soins gratuit')}return enemyResponse(i,b,a,e)}
if(i==4&&!use('Cocon')||i==5&&!use('Potion'))return
b.cd=Math.max(0,b.cd-1);locked=true;note(430,.18);b.jump=tick
if(i<3){let damage=Math.round(arts74.coup(b,a,e,i)*(b.asc?.atk||1));if(b.boss&&!b.phase74)damage=Math.min(damage,Math.max(0,e.hp-Math.floor(max(e)*.5)));if(premiere93(b))damage=Math.min(damage,e.hp-1);if(i===2){if(special38(b)===1)a.hp=Math.min(max(a),a.hp+4);if(special38(b)===2)b.petal38=true}anim36(b,0,i,Math.min(e.hp,damage));e.hp=Math.max(0,e.hp-damage);b.log=b.nom74+' · −'+damage+' PV';if(i==2)b.cd=arts74.choisi(a,2).don==='vif'?1:2}
if(i==3||i==5){let regen=arts74.type(a)===0?8:5;if(i===3&&arts74.type(a)===2)b.etats?.delete(a);anim36(b,0,3,-Math.min(max(a)-a.hp,i==3?regen:20));a.hp=Math.min(max(a),a.hp+(i==3?regen:20));b.log=i==3?'Garde !':'Potion !'}
if(i==6)b.log=title(a)+' prend le relais.'
if(i==4)return capture(dice()<chance37(e))
enemyResponse(i,b,a,e)}
function enemyResponse(i,b,a,e){return counter36(i,b,a,e)}
let audioCtx,mute=false,mel=0
function note(hz,len,vol=.065,end=hz){if(!audioCtx||mute||!opts.volume)return;vol*=opts.volume;let t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.connect(g);g.connect(audioCtx.destination);o.frequency.value=hz;o.frequency.exponentialRampToValueAtTime(end,t+len);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.start();o.stop(t+len)}
function audioStart(){if(audioCtx)return;audioCtx=new AudioContext();sons99.battre();setInterval(()=>sons99.battre(),120)}
function audioToggle(){if(!audioCtx)audioStart();else mute=!mute;son61()}
addEventListener('pointerdown',()=>{audioStart();note(610,.083,.026)})
function free(x,z){if(in21()&&hall21)return Math.abs(x)<4.03&&z> -3.76&&z<4.64&&!hall21.solid.some(([a,b,r])=>dist(x,z,a,b)<r);if(room>=0){if(room>=11&&room<=16&&Math.abs(x)>2.98&&z<3.36)return false;if(room>=17&&Math.abs(x)>2.75&&z<2.6)return false;if(room===0&&haut76)return Math.abs(x)<7.79&&z<4.2&&z> -3.58;if(room==0){let k=home33().large?1.45:1;return Math.abs(x)<5.42*k&&z<4.2&&z> -1.65&&!(Math.abs(x+4*k)<1.17*k&&Math.abs(z-.34)<1.83)&&!(Math.abs(x-4*k)<1.32*k&&Math.abs(z)<.94)}if(room<11&&x>2.65&&z<([3,8].includes(room)?3:2.34))return false;if([2,3,4,5,6,8].includes(room)&&x< -2.63&&z<2.88)return false;if([0,1,7,9,10].includes(room)&&Math.abs(x+4)<1.17&&Math.abs(z-.34)<1.83)return false;if([2,3].includes(room)&&Math.abs(Math.abs(x)-4)<1.14&&Math.abs(z-.5)<1.16)return false;return Math.abs(x)<5.42&&z<4.2&&z> -1.65}
if(typeof isles18!=="undefined"&&isle18(x,z)>=0)return true;if(lakeBlock48(x,z)||wet(x,z)&&!crossing(z))return false;if(!inside(x,z))return false
for(let b of blocks){if(b.active===false)continue;let dx=x-b[0],dz=z-b[1];if(Math.abs(dx)>5||Math.abs(dz)>5)continue;let c=b[4]??1,t=b[5]||0;if(Math.abs(dx*c-dz*t)<b[2]&&Math.abs(dz*c+dx*t)<b[3])return false}return true}
function go(x,z,q,retries=0){if(rowing48)return msg('E · Accoste d’abord');if(room<0&&isle18(pos.x,pos.z)!=isle18(x,z))return msg('F · Planeur   ou   M · Montgolfière');stand()
let route=direct52(pos.x,pos.z,x,z)?[[x,z]]:pathTo(x,z,q?.r||.36,pos.x,pos.z)
if(!q&&route.length&&dist(...route[0],x,z)>.001&&direct52(...route[0],x,z))route.unshift([x,z])
target={route,q,age:0,x,z,retries,stall:0}}
function clearLine(x,z,u,v){
if(hall21){let n=Math.ceil(dist(x,z,u,v)*10);for(let i=1;i<=n;i++)if(!free(x+(u-x)*i/n,z+(v-z)*i/n))return false;return true}if(room>=0)return true
let dx=u-x,dz=v-z
for(let b of blocks){
if(b.active===false||b[0]+5<Math.min(x,u)||b[0]-5>Math.max(x,u)||b[1]+5<Math.min(z,v)||b[1]-5>Math.max(z,v))continue
let c=b[4]??1,t=b[5]||0,X=(x-b[0])*c-(z-b[1])*t,Z=(z-b[1])*c+(x-b[0])*t,U=dx*c-dz*t,V=dz*c+dx*t
let a=0,d=1
if(Math.abs(U)<1e-8){if(Math.abs(X)>=b[2])continue}else{let q=(-b[2]-X)/U,r=(b[2]-X)/U;a=Math.max(a,Math.min(q,r));d=Math.min(d,Math.max(q,r))}
if(Math.abs(V)<1e-8){if(Math.abs(Z)>=b[3])continue}else{let q=(-b[3]-Z)/V,r=(b[3]-Z)/V;a=Math.max(a,Math.min(q,r));d=Math.min(d,Math.max(q,r))}
if(a<d-1e-7)return false}
return true}
const links=new Map()
function edgeOK(x,z,u,v){if(hall21)return clearLine(x/2,z/2,u/2,v/2);if(room>=0)return true
let id=(x*256+z)*1e5+u*256+v;if(!links.has(id))links.set(id,clearLine(x*.5,z*.5,u*.5,v*.5));return links.get(id)}
const gridCache=new Map()
// Le point de grille le plus proche peut tomber dans un mur quand on le longe : on part alors des voisins vraiment accessibles.
function depart76(px,pz,sx,sz){
 let ok=(u,v)=>free(u/2,v/2)&&clearLine(px,pz,u/2,v/2),l=[];if(ok(sx,sz))return [[sx,sz,null]]
 for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(ok(sx+i,sz+j))l.push([sx+i,sz+j,null])
 return l.length?l.sort((a,b)=>dist(a[0]/2,a[1]/2,px,pz)-dist(b[0]/2,b[1]/2,px,pz)):[[sx,sz,null]]
}
function* trajet76(x,z,radius,px,pz){let debut=performance.now();function pass(u,v){if(room>=0)return free(u,v);let id=u*8000+v;if(!gridCache.has(id))gridCache.set(id,free(u,v));return gridCache.get(id)}let step=.5,sx=Math.round(px*2),sz=Math.round(pz*2),queue=depart76(px,pz,sx,sz),seen=new Set(),best,score=Infinity
for(let k=0;k<queue.length;k++){if(k%16===0&&performance.now()-debut>.65){yield;debut=performance.now()}let v=queue[k],[u,h]=v,id=u*256+h;if(seen.has(id))continue;seen.add(id);let d=dist(u/2,h/2,x,z);if(d<score){score=d;best=v}if(d<radius*.78)break
for(let [i,j] of [[0,1],[0,-1],[1,0],[-1,0]])if(!seen.has((u+i)*256+h+j)&&pass((u+i)/2,(h+j)/2)&&pass((u+i*.5)/2,(h+j*.5)/2)&&pass((u+i*.25)/2,(h+j*.25)/2)&&pass((u+i*.75)/2,(h+j*.75)/2)&&edgeOK(u,h,u+i,h+j))queue.push([u+i,h+j,v])}
let route=[];while(best){route.push([best[0]*step,best[1]*step]);best=best[2]}let x0=px,z0=pz,smooth=[]
while(route.length){let j=0
for(;j<route.length-1;j++){if(performance.now()-debut>.65){yield;debut=performance.now()}let [u,v]=route[j],n=Math.ceil(dist(x0,z0,u,v)*19),ok=true
for(let k=1;k<=n;k++){if(!free(x0+(u-x0)*k/n,z0+(v-z0)*k/n)){ok=false;break}}if(ok&&clearLine(x0,z0,u,v))break}
let step=route[j];smooth.unshift(step);[x0,z0]=step;route.length=j}
return smooth}
function pathTo(...args){let g=trajet76(...args),n=g.next();while(!n.done)n=g.next();return n.value}
function nearby(){if(rowing48){near={fn:world48.dock};$("prompt").hidden=false;$("prompt").textContent=rowing48.back?"Retour au ponton…":"ZQSD ou clic · E pour accoster";return}if(sitting){near={fn:stand};$("prompt").hidden=false;$("prompt").textContent="E　 Se lever";return}let d=Infinity;near=null;let list=hall21?hall21.points:room<0?items:[itemIn(0,3.8,haut76?'Redescendre':'Sortir',haut76?()=>changer76(false):leave,1.35),itemIn(0,-1.23,haut76?'Aménager les combles':visit33?'Visite privée':actions[room],service,2.38)]
for(let q of list){let n=dist(q.x,q.z,pos.x,pos.z);if(q.obj&&!q.obj.visible&&q.obj!==crops)continue;if(n<q.r&&n<d&&!(q.until>tick)){near=q;d=n}}
if(room<0&&!hall21&&objet91?.fn&&list.includes(objet91)&&!objet91.npc&&!(objet91.until>tick)&&dist(objet91.x,objet91.z,pos.x,pos.z)<objet91.r)near=objet91
if(room<0)near=tools59.pick(near);let el=$('prompt');el.hidden=!near;if(near)invite93(near.npc&&jobs.some(j=>j[0]===near.label)?'Parler à '+near.label:near.label)}
function invite93(t){let el=$('prompt');if(invite93.t===t&&el.firstChild?.tagName==='KBD')return;invite93.t=t;let k=document.createElement('kbd');k.textContent='E';el.replaceChildren(k,' '+t)}
function itemIn(x,z,label,fn,r){return {x,z,label,fn,r}}
$('prompt').style.cursor='pointer';$('prompt').onclick=()=>near?.fn()
function zqsd110(k){k=k.toLowerCase();return k==='w'?'z':k==='a'?'q':k} // claviers QWERTY : WASD = ZQSD
onkeydown=e=>{let k=zqsd110(e.key);if(rowing48&&$('veil').hidden){keys[k]=true;if(k==='e'||k==='escape')world48.dock();return}if(target?.friend28&&k==='escape'){target=null;msg('Marche interrompue');return}if(run17){keys[k]=true;e.preventDefault();if(!e.repeat){if(k=='escape')end17(false);if(k==' ')jump17()}return}if(!$('veil').hidden){if(k=='escape'){if(intro)welcome();else closeUI()}if(k=='enter'&&intro&&$('veil').className=='title'){if(S.name)resume();else if(document.activeElement===$('name')){e.preventDefault();if($('name').value.trim()){$('panel').querySelector('.starters button').focus();msg('Et maintenant, choisis ton compagnon')}else msg('Choisis ton prénom pour commencer')}}return}
if(flight18){keys[k]=true;e.preventDefault();if(!e.repeat){if(k=='f')land18();if(k=='escape')return18()}return}
if(tools59.busy)return;if(k=='f'||k=='m'){if(!e.repeat)(k=='f'?launch18:travel18)();return}
if(k=='v'&&!e.repeat&&!placing){toggleView();return}if(placing&&k=='escape'){placing=null;msg('Placement annulé');return}keys[k]=true;if(k==' '){e.preventDefault();if(!e.repeat&&!jy&&!sitting&&!ride&&!battle)vy=4.6}let n=/^(Digit|Numpad)([1-6])$/.exec(e.code);if(n&&!e.repeat&&!battle){menu(n[2]-1);return}if(k=='e'&&!e.repeat)near?.fn();if(k=='b'&&!e.repeat)bicycle();if(k=='i')menu(0)}
onkeyup=e=>keys[zqsd110(e.key)]=false;onblur=()=>{keys={};if(run17){run17.aim=null;run17.buffer=0}}
R.domElement.onwheel=e=>{if(!battle&&first&&tp)tpDist=clamp(tpDist+Math.sign(e.deltaY)*.4,2.4,7);if(!battle&&!first){zoom=clamp(zoom+Math.sign(e.deltaY)*.72,4,18);resize()}}
R.domElement.onclick=e=>{if(tools59.busy||flight18||!$('veil').hidden||dragged)return
let ray=new T.Raycaster();ray.setFromCamera(globalThis.regard120?.vise?new T.Vector2():new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),first&&!placing?eye:cam)
let p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());if(p&&!first&&room<0)for(let k=0;k<4;k++)ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-groundY(p.x,p.z)),p)
if(rowing48)return world48.steer(p);if(!placing&&!cast&&!intro&&!hall21&&buddy.visible&&ray.intersectObject(buddy,true).length){care();return}if(grab33(ray))return;if(cloud25.walk?.social.pick(ray))return;if(hall21)return click21(ray,p);if(first&&!placing)return aimAt(ray,p);if(!p)return;if(placing&&room==0)return setPiece(p.x,p.z);if(room>=0){if(p.z<-.6)return go(0,-1,itemIn(0,-1,actions[room],service,2));if(p.z>3.32)return go(0,4,itemIn(0,4,'Sortir',leave,1.35))}
else{
let found=items.filter(v=>v.obj?.visible&&!(v.until>tick)).find(v=>ray.intersectObject(v.obj,true).length)
if(found)return go(found.x,found.z,found);if(dist(p.x,p.z,3.04,.2)<1.53){let a=items.find(v=>v.label.startsWith('Fontaine'));return go(a.x,a.z,a)}
let entry=items.find(a=>a.building&&Math.abs(a.x-p.x)<2.13&&p.z>=a.z-6&&p.z<=a.z+.41);if(entry)return go(entry.x,entry.z,entry);let i=fronts.findIndex(o=>ray.intersectObject(o,true).length)
if(i>=0){let a=items[i];return go(a.x,a.z,a)}
let q=items.find(v=>(!v.obj||v.obj.visible||v.obj===crops)&&dist(v.x,v.z,p.x,p.z)<.87&&!(v.until>tick));if(q)return go(q.x,q.z,q)}
go(p.x,p.z)}
function move(dt){
let x=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.q||keys.arrowleft||keys.a)),z=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.z||keys.arrowup||keys.w))
const pad=mobile57.axis
if(pad.power){x=pad.x;z=pad.z}
if(first&&!placing){
yaw+=dt*1.96*((keys.arrowright?1:0)-(keys.arrowleft?1:0))
pitch=clamp(pitch+dt*((keys.pageup?1:0)-(keys.pagedown?1:0)),-1.23,1.04)
let side=pad.power?pad.x:(keys.d?1:0)-(keys.a||keys.q?1:0)
x=side*Math.cos(yaw)-z*Math.sin(yaw);z=side*Math.sin(yaw)+z*Math.cos(yaw)}
if(x||z){stand();target=null}else if(sitting)return
if(target){let {q,route}=target;target.age+=dt
if(q?.obj&&!q.obj.visible&&q.obj!==crops){target=null;return}if(q&&dist(q.x,q.z,pos.x,pos.z)<q.r*.92){target=null;q.fn();return}
while(route.length&&dist(...route.at(-1),pos.x,pos.z)<.002)route.pop()
if(!route.length||target.age>45||target.stall>.52){
 const old=target;target=null
 if(q&&dist(q.x,q.z,pos.x,pos.z)<q.r){q.fn();return}
 if((q||old.stall>.52)&&old.age<45&&(old.retries||0)<2&&Number.isFinite(q?.x??old.x)){
  go(q?.x??old.x,q?.z??old.z,q,(old.retries||0)+1);return
 }
 if(q||old.stall>.52||dist(pos.x,pos.z,old.x,old.z)>1.1)msg('Passage bloqué · Essaie un point plus proche')
 return
}
x=route.at(-1)[0]-pos.x;z=route.at(-1)[1]-pos.z}
let len=Math.hypot(x,z),speed=Math.min((ride?8:S.food<20?3.5:keys.shift||pad.power>.87?6:4)*(pad.power?.22+.78*pad.power:1)*dt,target?len:1)
if(first&&target&&len){let d=Math.atan2(x,-z)-yaw;d=Math.atan2(Math.sin(d),Math.cos(d));let t110=d*(1-Math.exp(-dt*2.6));yaw+=t110;globalThis.tourne110=(globalThis.tourne110||0)+t110}let beforeX=pos.x,beforeZ=pos.z;if(len){x*=speed/len;z*=speed/len;if(free(pos.x+x,pos.z+z)){pos.x+=x;pos.z+=z}else{if(free(pos.x+x,pos.z))pos.x+=x;if(free(pos.x,pos.z+z))pos.z+=z;}turnTo(hero,x,z,dt)}
if(target)target.stall=dist(pos.x,pos.z,beforeX,beforeZ)<.0001?(target.stall||0)+dt:0
stride(hero,dt,dist(pos.x,pos.z,beforeX,beforeZ)/Math.max(dt,.001),ride)
pos.y=room<0?deck(pos.x,pos.z)+groundY(pos.x,pos.z):0;let b=buddy.position,d=dist(b.x,b.z,pos.x,pos.z);if(d>1&&companion35.state!=='play'&&companion35.state!=='love'){buddy.rotation.y=Math.atan2(pos.x-b.x,pos.z-b.z);let k=Math.min(1,dt*6)*(d-1)/d,u=b.x+(pos.x-b.x)*k,v=b.z+(pos.z-b.z)*k;if(free(u,v)){b.x=u;b.z=v}else if(d>1.82){for(let j=0;j<12;j++){let t=hero.rotation.y+Math.PI+j*.524,U=pos.x+Math.sin(t),V=pos.z+Math.cos(t);if(free(U,V)){b.x=U;b.z=V;break}}}b.y=Math.abs(Math.sin(tick*10))*.16}else b.y=.028*Math.sin(tick*4);if(first&&!tp&&!battle&&!ride&&!sitting&&d<1.6&&companion35.state==='idle'){
 const sn=Math.sin(yaw),cs=Math.cos(yaw),a=(b.x-pos.x)*sn-(b.z-pos.z)*cs
 if(a>-.12){
  for(let s of [(b.x-pos.x)*cs+(b.z-pos.z)*sn>0?1:-1,0]){
   let u=pos.x+cs*s*.88-sn*.62,v=pos.z+sn*s*.88+cs*.62
   if(!free(u,v))continue
   b.x+=(u-b.x)*Math.min(.92,dt*7);b.z+=(v-b.z)*Math.min(.92,dt*7);break
  }
 }
}
if(room<0)b.y=groundY(b.x,b.z)+deck(b.x,b.z)+Math.max(0,b.y)
}
let dummy=new T.Object3D()
let last=performance.now(),next=0
const elan110=k=>k<.25?-.2*Math.sin(k/.25*3.14):Math.sin((k-.25)/.75*1.5708)**2
// Caméra : distance amortie, léger élargissement en courant.
let recul110=0,large110=0,camT110=0,foulee110=0
function eclairage110(dt){
let light=room>=0?1:clamp(.65-.88*Math.cos(S.clock/720*Math.PI),0,1)*(1-couverture76*.19)
let hr=S.clock%1440/60,dusk=room<0?Math.max(0,1-Math.abs(hr-6.5)/1.6,1-Math.abs(hr-18.7)/1.6)*(S.sky?.35:1):0;globalThis.dusk=dusk

for(let a of lamps)a.visible=light<.52;mats['#ffdb83'].emissive.set('#ff9b27').multiplyScalar((1-light)*1.7)
sun.color.set('#ffa375').lerp(new T.Color('#ffe6bc'),light)
sun.intensity=.32+1.84*light;sky.intensity=1.1+.65*light;sky.color.set('#737eef').lerp(new T.Color('#fffaff'),light);scene.background.set(room>=0?'#344d47':'#8fc5e9')
lens34.light(hr,dusk,light);trail45.frame(hr,dusk);rain.update76(dt);climat77(dt,hr,dusk);lumiere82(hr,light);bourg83.frame(dt,light);bois85.frame();patine89(dt,light)
if(lumiere110.ciel.actif){ciel110();sky.intensity*=.62;lumiere110.trouB.value[2]+=((room<0&&S.sky===2&&season()!==3?1:0)-lumiere110.trouB.value[2])*(dt?1-Math.exp(-dt*.5):0)}
}
// Un combat dehors garde l'heure de la vallée : la nuit y est bleutée, sans cacher les créatures.
function nuit110(){
 if(battle.asc)sun.color.set('#ffe6bc')
 if(room>=0||battle.asc||ocean78.active)return
 let k=1-clamp(.65-.88*Math.cos(S.clock/720*Math.PI),0,1);if(k<.02)return
 sun.intensity*=1-.62*k;sun.color.set('#ffe6bc').lerp(new T.Color('#a9b9ff'),k);sky.intensity*=1-.28*k;sky.color.lerp(new T.Color('#7f8df0'),k)
}
function loop(now){requestAnimationFrame(loop);if(document.hidden||!lumiere110.etat.pret||trop110(now))return;compteur110(now);mobile57.frame();sample63(now);if($('upgrade28')||$('conflict62'))return;let dt=Math.min(.09,(now-last)/1000);last=now;tick+=dt;valley49.sound();cloud25.walk?.frame(dt);if(ocean78.frame(dt)||mine46.frame(dt)||yard43.frame(dt)||journal39.frame(dt))return;decor44.frame();souffle90();guide93();vie96();for(let f of boucles99)f(dt);tri95(dt);scene21(dt);animate20();arrival20();skyUpdate18(dt);if(run17)return frame17(dt);breeze17()
if(battle){companion35.reset();lens34.hide();rain.update76(dt);sun.intensity=room<0&&S.sky===2?1.26:2;sky.intensity=room<0&&S.sky===2?1.42:1.75;sky.color.set('#fffaff');nuit110();duo.children.forEach((v,i)=>{v.position.y=.12+Math.sin(tick*4+i)*.053+Math.max(0,1-(tick-(i?battle.hit:battle.jump||-2)||3)*3)*.51;motion(v,i?battle.e.i:battle.a.i,tick,1.77)});stage36.frame();if(battle.capturing)podFrame();if(battle)camera(0,.31);return}
if($('veil').hidden){S.food=Math.max(0,S.food-dt*.119);S.clock+=dt*3;daily();if(rowing48)world48.row(dt);else if(flight18)fly18(dt);else if(!tools59.busy)move(dt);rig19(tick,dt);if(battle)return
if(Math.floor(S.clock/180)!=lastWeather){lastWeather=Math.floor(S.clock/180);S.sky=(S.sky+1)%3}
if(room<0)for(let w of walkers){if(!w.npc&&!available(w.i)){w.obj.visible=false;continue}if(w.until>tick)continue
let a=w.obj;if(!a.visible){a.visible=true;if(!w.npc){let rare=dice()<taux96(w.i);if(rare!==!!w.shiny){actors.remove(a);w.obj=a=pet(actors,w.i,rare)}w.rare=w.shiny=rare;w.fn=()=>fight(w.i,w.rare,false,w)}}
if(w.npc){routine(w,dt);continue}let r=tick*.54+w.phase,dx=w.X+Math.sin(r)*(w.npc?1.86:.82)-w.x,dz=w.Z+.43*Math.cos(r)-w.z
let d38=dist(w.x,w.z,pos.x,pos.z);if(w.i>=25&&d38>(eco63()?15:30)){if(!a.userData.far70){a.userData.far70=true;for(let m of a.children)m.visible=false}continue}if(a.userData.far70){for(let m of a.children)m.visible=true;a.userData.far70=false}if(wild38(w,a,r,d38))continue
if(habit45(w,a,d38,dt))continue;if(w.i===24&&d38<4&&d38>1.3){dx=pos.x-w.x;dz=pos.z-w.z}
if(w.i===22&&d38<2.8&&dist(w.x,w.z,w.X,w.Z)<2&&target?.q!==w){dx=w.x-pos.x;dz=w.z-pos.z}
let pair68=w.i>=25&&social68(w,d38);if(pair68)[dx,dz]=pair68;
if(target?.q===w||d38<1.22){dx=dz=0;turnTo(a,pos.x-w.x,pos.z-w.z,dt)}
let fact=Math.min(1,1.42*dt/Math.max(.0001,Math.hypot(dx,dz)));dx*=fact;dz*=fact
if(!free(w.x+dx,w.z+dz))dx=dz=0
w.x+=dx;w.z+=dz;a.position.set(w.x,groundY(w.x,w.z)+Math.abs(Math.sin(tick*5))*.064,w.z)
a.rotation.y=pair68?pair68[2]:Math.cos(r)*1.12;motion(a,w.i,tick)}
if(room>=0&&indoor?.userData.clerk31)indoor.userData.clerk31.visible=!closed31(room);if(!flight18)nearby();if(!sitting&&!flight18)motion(buddy,S.team[0].i,tick,S.team[0].evo?1.13:1)}
if(room<0){
couverture76+=(S.sky-couverture76)*(1-Math.exp(-dt*3));seasonView();village31(dt);seaglass.position.x=.33*Math.sin(tick);windTime.value=tick;riverTime(tick);livestock(tick);rotor.rotation.z=tick*.31
for(let j=0;j<24;j++){let t=(tick*1.1+j/24)%1,r=.42+.53*t;goutte110.position.set(r*Math.cos(j*2.4),1.42+.69*t-1.54*t*t,r*Math.sin(j*2.4));goutte110.updateMatrix();gouttes110.setMatrixAt(j,goutte110.matrix)}gouttes110.instanceMatrix.needsUpdate=true
smoke.visible=false
motes.visible=opts.fx!==false&&S.sky!==2&&season()!==3&&(S.clock%1440>1110||S.clock%1440<360)
life40.frame(dt)
for(let a of fronts)a.scale.y=a===fronts[0]?.75:1

}
companion35.frame(dt);houseFrame33();cloud25.walk?.social.frame(dt);fx08(dt);farmTick37();world48.frame();landscape50.frame();valley66.frame();valley49.frame(dt);street51.frame(dt);trail52.frame();guide55.frame();village56.frame();tools59.frame(dt);weather57.frame();ciel70.frame();monde72.frame();poche73.frame()
eclairage110(dt)
if(tick>next){next=tick+.35;barUpdate()}
let repos76=R.shadowMap.autoUpdate,frais110=performance.now()-(globalThis.ombre110||0)<26;if(!frais110)globalThis.ombre110=performance.now();globalThis.foule110g??=actors;if((frais110&&lumiere110.etat.palier<2&&room<0&&!battle||performance.now()<pause76||patine89.skip)&&room<0&&sun.shadow.map)R.shadowMap.autoUpdate=false;camera(room<0?pos.x:0,room<0?pos.z:0);R.shadowMap.autoUpdate=repos76}
// 0.8 : ambiance
const D=new T.Object3D(),flat=new T.CircleGeometry(.5,12).rotateX(-Math.PI/2)
const inst=(g,c,n,o=1)=>{let m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o==1,roughness:o<1?.15:.9}),n);m.frustumCulled=false;world.add(m);return m}
const put=(m,i,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0)=>{D.position.set(x,y,z);D.scale.set(sx,sy,sz);D.rotation.set(rx,ry,rz);D.updateMatrix();m.setMatrixAt(i,D.matrix);m.instanceMatrix.needsUpdate=true}
const spot=(pad,rng=Math.random)=>{for(let k=0;k<3440;k++){let x=k<80?rng()*42-21:(k-80)%84*.5-21,z=k<80?rng()*40-20:Math.floor((k-80)/84)*.5-20;if(openField(x,z,pad)&&free(x,z)&&!roofs(x,z,.6)&&plantRoom30(x,z,pad))return [x,z]}return [-24,-24]}
const high=(x,z)=>groundY(x,z)+deck(x,z)
const blade=new T.ConeGeometry(.045,.75,3).translate(0,.37,0),grass=inst(blade,'#69a943',1100),tufts=[]
for(let p=0;p<55;p++){let [cx,cz]=spot(.74);for(let k=0;k<20;k++){let x=cx+Math.random()*1.3-.65,z=cz+Math.random()*1.3-.65,h=.6+Math.random()*.6,y=high(x,z);put(grass,tufts.length,x,y,z,1,h,1);tufts.push({x,y,z,h,bent:false})}}
const puddles=inst(flat,'#8fc3dc',45,.55),wetSpots=[]
for(let i=0;i<45;i++){let [x,z]=spot(.3);let w=.7+Math.random(),d=.5+Math.random()*.7
 if(i%3===0){let road=roads[(i*89+11)%roads.length];if(road&&free(road[0],road[1])&&!deck(road[0],road[1]))[x,z]=road}
 wetSpots.push([x,z,w,d]);put(puddles,i,x,high(x,z)+.035,z,w,1,d)}
const splash=inst(new T.RingGeometry(.36,.5,12).rotateX(-Math.PI/2),'#e4f6ff',60,.7),drops=Array.from({length:60},()=>({t:Math.random(),x:0,z:0}))
const prints=inst(flat,'#8ea6bd',80,.75);for(let i=0;i<80;i++)put(prints,i,0,-9,0,0,0,0)
const falling=inst(ball,'#e8503a',14);falling.visible=false;let fall=null
function makeBird(k){let root=group(world),[body,belly,wing]=[['#3f6fb5','#f4f1e4','#284a80'],['#8a5a3b','#f0c9a0','#5c3a28'],['#e2e8ee','#ffffff','#8d9aa8']][k%3]
O(root,body,0,0,0,.22,.2,.4);O(root,belly,0,-.04,.04,.18,.15,.28);O(root,body,0,.1,.19,.17,.17,.17);K(root,'#f0a52a',0,.09,.32,.07,.12,.07).rotation.x=Math.PI/2
for(let s of [-1,1])O(root,'#1b1b22',s*.07,.13,.24,.03,.035,.03)
for(let s of [-1,0,1])B(root,wing,s*.05,.02,-.27,.045,.02,.24).rotation.y=-s*.3
let wings=[-1,1].map(s=>{let a=group(root,s*.09,.03,0),t=group(a,s*.3,0,0);O(a,body,s*.15,0,0,.34,.035,.22);O(t,wing,s*.14,0,-.03,.32,.025,.15);return [a,t,s]})
root.userData={wings};skin(root,'plume');return root}
function flap(b,v){for(let [a,t,s] of b.userData.wings){a.rotation.z=s*v;t.rotation.z=s*v*.7}}
arbors.forEach(([x,z,h],j)=>{if(!inside(x,z)||h<.2||items.some(q=>dist(x,z,q.x,q.z)<2.4))return;item(x,z,'Secouer l’arbre',()=>{let id='a'+j;if(S.cool[id]>S.clock)return msg('Plus de fruits pour le moment');S.cool[id]=S.clock+720;let fruit=fruits27[j%6];S.bag[fruit]+=2;S.shaken=(S.shaken||0)+1;fall={x,z,h,t:0};note(150,.25,.08,90);msg('+2 × '+fruit);save()},null,1.4)})
function stepSound(kind){if(!audioCtx||mute||!opts.volume)return
let [f,len,vol]={bois:[320,.07,.5],neige:[2600,.16,.22],eau:[1100,.18,.35],chemin:[1700,.06,.28],herbe:[650,.1,.22]}[kind],n=Math.floor(audioCtx.sampleRate*len),b=audioCtx.createBuffer(1,n,audioCtx.sampleRate),d=b.getChannelData(0)
for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2
let a=audioCtx.createBufferSource(),q=audioCtx.createBiquadFilter(),g=audioCtx.createGain();a.buffer=b;q.type='bandpass';q.frequency.value=f;g.gain.value=vol*opts.volume;a.connect(q).connect(g).connect(audioCtx.destination);a.start()}
let walked=0,px=0,pz=0,printN=0,soak=0
function fx08(dt){let playing=$('veil').hidden,out=room<0,winter=season()==3,rainy=out&&S.sky==2&&!winter
if(playing&&(vy||jy)){vy-=13*dt;jy=Math.max(0,jy+vy*dt);if(!jy)vy=0;pos.y=(out?high(pos.x,pos.z):0)+jy}
let moved=dist(pos.x,pos.z,px,pz);px=pos.x;pz=pos.z
if(!flight18&&!rowing48&&playing&&moved<1&&!jy&&!ride){walked+=moved;if(walked>.8){walked=0
let kind=!out||deck(pos.x,pos.z)?'bois':winter?'neige':soak>.4&&wetSpots.some(([x,z,w,d])=>((x-pos.x)/w)**2+((z-pos.z)/d)**2<.33)?'eau':(roads.some(([x,z,r])=>dist(x,z,pos.x,pos.z)<r*.6)||!verge49(pos.x,pos.z,0))?'chemin':'herbe';stepSound(kind);weather57.step(kind)
if(out&&winter&&opts.fx!==false&&!deck(pos.x,pos.z)){let a=hero.rotation.y,o=printN%2?.13:-.13,x=pos.x+Math.cos(a)*o,z=pos.z-Math.sin(a)*o;put(prints,printN++%80,x,high(x,z)+.04,z,.17,1,.3,0,a)}}}
prints.visible=out&&winter&&opts.fx!==false;grass.visible=out&&!winter&&!(typeof nature110!=='undefined'&&nature110.active)
tufts.forEach((t,i)=>{let dx=t.x-pos.x,dz=t.z-pos.z,d=Math.hypot(dx,dz),reach=ride?1.5:1.04,goal=out&&d<reach?1-d/reach:0;if(out&&buddy.visible){let bx=t.x-buddy.position.x,bz=t.z-buddy.position.z,bd=Math.hypot(bx,bz);if(bd<.67&&1-bd/.67>goal){dx=bx;dz=bz;d=bd;goal=1-d/.67}};let near82=out&&opts.fx!==false&&Math.abs(dx)<9&&Math.abs(dz)<9
if(!goal&&!t.bent&&!near82&&!t.wind82)return
let wind82=near82?.091*Math.sin(tick*2.26+t.x*.82+t.z)*(rainy?2:1):0;t.wind82=near82;let k=(t.bent||0)+(goal-(t.bent||0))*(1-Math.exp(-dt*(goal?19:5)));t.bent=k=k<.002?0:k;let n=d||1;put(grass,i,t.x,t.y,t.z,1,t.h*(t.h>1?1.33:1)*(1-.18*k),1,dz/n*k*1.3,0,-dx/n*k*1.3+wind82)})
soak=clamp(soak+dt*(rainy?.06:-.015),0,1);puddles.visible=out&&opts.fx!==false&&!winter&&soak>.02;puddles.material.opacity=.6*soak
splash.visible=rainy&&opts.fx!==false;if(splash.visible)drops.forEach((v,i)=>{v.t+=dt*2.4;if(v.t>1){v.t%=1;v.x=pos.x+Math.random()*14-7;v.z=pos.z+Math.random()*14-7}let k=.05+v.t*.35;put(splash,i,v.x,high(v.x,v.z)+.05,v.z,k,1,k)})
falling.visible=!!fall;if(fall){fall.t+=dt;for(let i=0;i<14;i++){let a=i*2.4,x=fall.x+Math.cos(a)*1.1,z=fall.z+Math.sin(a)*1.1;put(falling,i,x,Math.max(high(x,z)+.1,fall.h*(2+i%3*.2)-4.5*fall.t*fall.t),z,.17,.17,.17)}if(fall.t>1.8)fall=null}
let hr=S.clock%1440/60,day_=out&&hr>6&&hr<20&&S.sky<2
birds.forEach((v,i)=>{v.visible=day_;let row=Math.ceil(i/2),side=i%2?1:-1,a=tick*.17-row*.075,r=12+side*row*.55;v.position.set(Math.cos(a)*r,7.5+Math.sin(tick+i)*.25,Math.sin(a)*r);v.rotation.y=-a;v.scale.setScalar(1.3);flap(v,Math.sin(tick*.8+i*.3)>-.35?Math.sin(tick*9+i)*.7:.12)})
sparrows.forEach((q,i)=>{let v=q.m;v.visible=day_;if(!day_)return
if(!q.t&&dist(q.x,q.z,pos.x,pos.z)<2.6){q.t=.001;q.a=Math.atan2(q.x-pos.x,q.z-pos.z)+(i%3-1)*.4}
if(q.t){q.t+=dt;let d=q.t*4;v.position.set(q.x+Math.sin(q.a)*d,high(q.x,q.z)+.15+q.t*q.t*2.2,q.z+Math.cos(q.a)*d);v.rotation.set(-.35,q.a,0);flap(v,Math.sin(tick*26+i)*.9);if(q.t>2.6){v.visible=false;if(q.t>6&&!q.land31){[q.x,q.z]=spot(.4);q.land31=true}
if(q.land31){let k=Math.max(0,(9-q.t)/3);v.visible=true;v.position.set(q.x-Math.sin(q.a)*k*3,high(q.x,q.z)+.15+4*k*k,q.z-Math.cos(q.a)*k*3);v.rotation.x=.21;if(!k){q.t=0;q.land31=false}}}}
else{let c=(tick+i*1.7)%3;v.position.set(q.x,high(q.x,q.z)+.15+(c<.5?Math.abs(Math.sin(c*12.6))*.12:0),q.z);v.rotation.set(c>1.6&&c<2.4?Math.abs(Math.sin(c*11))*.6:0,i*2+Math.floor((tick+i*1.7)/3),0);flap(v,0);for(let [w,t,side] of v.userData.wings){w.rotation.y=side*1.25}}
if(q.t)for(let [w] of v.userData.wings)w.rotation.y=0})}
// 0.9 : textures calculées (sans images)
const noiseGLSL=`varying vec3 vW;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y);}`
const patterns={bois:`float u=vW.x+vW.z,pl=floor(vW.y*3.2);float g=vn(vec2(u*1.5+pl*7.,vW.y*34.+vn(vec2(u*3.,vW.y*4.))*3.));float knot=smoothstep(.78,.9,vn(vec2(u*3.5,vW.y*7.)));float grain34=vn(vec2(vW.x*2.,vW.z*36.+sin(vW.x*3.)*1.3));float t=.80+.25*g+.16*grain34-.17*knot-.19*smoothstep(.88,.96,fract(vW.y*3.2));`,
tuile:`float u=(vW.x+vW.z)*3.4,row=floor(vW.y*5.5+.35*abs(sin(u*3.14159)));float v=fract(vW.y*5.5+.35*abs(sin(u*3.14159)));float t=.70+.32*v+.16*h21(vec2(floor(u),row))-.15*step(.9,fract(u))+.12*vn(vec2(u*4.,v*9.));`,
brique:`float row=floor(vW.y*6.);vec2 q=vec2((vW.x+vW.z)*2.6+mod(row,2.)*.5,vW.y*6.);float m=max(step(.92,fract(q.x)),step(.86,fract(q.y)));float t=mix(.82+.3*h21(floor(q))+.1*vn(q*9.),1.35,m);`,
pierre:`vec2 q=vec2(vW.x+vW.z,vW.y)*2.2;float t=.72+.34*vn(q)+.2*vn(q*5.)-.25*(1.-smoothstep(0.,.05,abs(vn(q*2.3)-.5)));`,
mur:`vec2 q=vec2(vW.x+vW.z,vW.y);float t=.88+.12*vn(q*7.)+.08*vn(q*31.)+.05*h21(floor(q*60.))-.1*smoothstep(.7,0.,vW.y)*vn(q*5.);`,
feuille:`vec2 q=vec2(vW.x+vW.y*.6,vW.z-vW.y)*7.;float l=vn(q),m=vn(q*2.7+9.);float t=.8+.24*l+.16*smoothstep(.55,.75,m);`,
grain:`vec2 q=vW.xz+vW.y*.7;float blade=vn(vec2(q.x*38.+vn(q*4.)*5.,q.y*9.));float t=.8+.17*vn(q*1.3)+.1*vn(q*17.)+.14*blade;`}
const woods=[wood,dark,'#bd7341','#d18b52','#a85b32','#db924f','#cb874a','#ca8342','#d39450'],greens=[leaf,'#76b941','#4ea352','#9ac743','#539840','#377858','#459562','#73b457'],walls=[cream,white,'#f7e4c4','#f1d8b5','#efd5a8','#fff1c8','#f4f6df','#f2bf75','#ffd7b1','#fde9c1','#cae2db','#e5bfa6','#fcdeb0','#afe8d6','#bad6cd'],roofs9=[red,'#359f99',gold,'#d86871','#768bcc',blue,'#995686','#a8e1cd','#7f99a5']
const textured=new Set()
const texturize=root=>root.traverse(o=>{let m=o.material;if(!m?.isMeshStandardMaterial||m.transparent||textured.has(m))return;textured.add(m)
let c='#'+m.color.getHexString(),is=l=>l.some(v=>new T.Color(v).getHexString()==c.slice(1)),kind=is(woods)?'bois':is(roofs9)?'tuile':is(['#cc6644','#ac7752'])?'brique':is(['#768889','#97a49c'])?'pierre':is(walls)?'mur':is(greens)?'feuille':'grain',before=m.onBeforeCompile,key=m.customProgramCacheKey()
m.onBeforeCompile=(sh,r)=>{before.call(m,sh,r);if(sh.fragmentShader.includes('float h21('))return
sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
vec4 wp=vec4(transformed,1.);
#ifdef USE_INSTANCING
wp=instanceMatrix*wp;
#endif
vW=(modelMatrix*wp).xyz;`)
sh.fragmentShader=noiseGLSL+'\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{'+patterns[kind]+'diffuseColor.rgb*=t;}')}
m.customProgramCacheKey=()=>key+kind;m.needsUpdate=true})
texturize(world)
// 0.9 : effets de combat
let fought=null,hpA=0,hpE=0
function pop(text,x,color,size){let d=document.createElement('div');d.textContent=text;d.style.cssText=`position:fixed;left:${x}%;top:38%;z-index:20;pointer-events:none;font:900 ${size}px sans-serif;color:${color};text-shadow:0 2px 0 #203a30,0 0 8px #203a30;translate:-50%`;document.body.append(d);d.animate([{transform:'scale(.4)',opacity:1},{transform:'translateY(-25px) scale(1.25)',opacity:1,offset:.3},{transform:'translateY(-90px)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>d.remove()}
function burst(x,color,icon){for(let i=0;i<16;i++){let d=document.createElement('div'),a=i*.393,r=60+Math.random()*90;d.textContent=icon;d.style.cssText=`position:fixed;left:${x}%;top:50%;z-index:19;pointer-events:none;color:${color};font-size:${14+Math.random()*18}px`;document.body.append(d);d.animate([{transform:'translate(0,0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) rotate(${a*3}rad)`,opacity:0}],{duration:650,easing:'ease-out'}).onfinish=()=>d.remove()}}
// attaques par type : liane, boule de feu, jet d'eau
function orb(css,frames,time,delay=0){let d=document.createElement('div');d.style.cssText='position:fixed;left:0;top:0;z-index:18;pointer-events:none;opacity:0;'+css;document.body.append(d);d.animate(frames,{duration:time,delay,easing:'ease-in'}).onfinish=()=>d.remove()}
function castAttack(t,from,to){let W=innerWidth,H=innerHeight,x0=W*from/100,x1=W*to/100,y=H*.45
let path=(lift,size,spin=0)=>[0,.25,.5,.75,1].map(k=>({opacity:1,transform:`translate(${x0+(x1-x0)*k-size/2}px,${y-Math.sin(k*Math.PI)*lift-size/2}px) rotate(${spin*k}deg) scale(${.6+.6*k})`}))
if(t==0){let NS='http://www.w3.org/2000/svg',v=document.createElementNS(NS,'svg'),l=document.createElementNS(NS,'path'),m=x1-x0
v.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:18;pointer-events:none';l.setAttribute('d',`M${x0} ${y} C${x0+m*.3} ${y-150} ${x0+m*.6} ${y+120} ${x1} ${y}`)
for(let [k,val] of Object.entries({fill:'none',stroke:'#3f8f35','stroke-width':11,'stroke-linecap':'round',pathLength:1,'stroke-dasharray':1}))l.setAttribute(k,val)
v.append(l);document.body.append(v);l.animate([{strokeDashoffset:1},{strokeDashoffset:0,offset:.65},{strokeDashoffset:0}],{duration:650}).onfinish=()=>v.remove()
for(let i=0;i<7;i++)orb('width:24px;height:13px;border-radius:100% 0;background:#9be35a',path(40+i*13,24,720),380,i*25)}
else if(t==1){for(let i=0;i<10;i++){let z=64-i*5;orb(`width:${z}px;height:${z}px;border-radius:50%;background:radial-gradient(#fff6a8,#ff8a24 45%,#e8391c00 72%)`,path(100,z),420,i*22)}}
else for(let i=0;i<26;i++){let z=12+Math.random()*16;orb(`width:${z}px;height:${z}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#55c8ff 55%,#2677c9)`,path(35+Math.random()*30,z),360,i*11)}
note([520,130,900][t],.35,.09,[260,60,300][t])}
function hit(target,attacker,lost,x){if(lost<0)return pop('+'+-lost,x,'#8cff9b',38)
let t=attacker.i%3,color=['#9be35a','#ff7a2e','#55c8ff'][t],strong=lost>=max(target)*.25
pop('−'+lost,x,color,strong?58:40);burst(x,color,['❧','✦','●'][t])
let k=strong?16:7;R.domElement.animate([0,k,-k,k/2,0].map(v=>({transform:`translate(${v}px,${v/3}px)`})),{duration:320})
R.domElement.animate([{filter:'brightness(1.8)'},{filter:'none'}],{duration:220})}
function fxBattle(){let {a,e}=battle;if(fought!==e){fought=e;hpA=a.hp;hpE=e.hp}
if(a!==battle.lastA){battle.lastA=a;hpA=a.hp}
if(e.hp!=hpE){strike(e,a,hpE-e.hp,67,33);hpE=e.hp}
if(a.hp!=hpA){strike(a,e,hpA-a.hp,33,67);hpA=a.hp}}
function strike(target,attacker,lost,x,from){if(lost<0)return hit(target,attacker,lost,x);let b=battle;castAttack(attacker.i%3,from,x);setTimeout(()=>{if(battle===b)hit(target,attacker,lost,x)},420)}
// 0.11 : pelage, laine, plumes, tissu
const coats={pelage:`float f=vn(vec2(vO.x*55.+vn(vO.yz*9.)*4.,(vO.y+vO.z)*14.));float t=.84+.24*f+.08*vn(vO.xy*6.+vO.z*5.);`,
laine:`vec2 q=vec2(vO.x+vO.z*.8,vO.y+vO.z*.4)*19.;float t=.74+.38*vn(q)+.14*vn(q*3.);`,
plume:`float u=(vO.x+vO.z)*17.;float v=fract(vO.y*13.+vO.z*9.+.5*abs(sin(u*3.14159)));float t=.82+.26*v;`,
tissu:`vec2 q110=vec2(vO.x+vO.z,vO.y)*92.;float net110=clamp(1.2-fwidth(q110.y)*1.6,0.,1.);float t=.985+net110*(.05*sin(q110.x*3.14159)+.045*sin(q110.y*3.14159))+.05*(vn(vO.xy*7.+vO.z*5.)-.5);`}
const skins=new Map()
function skin(root,kind){root.traverse(o=>{let m=o.material;if(!m?.isMeshStandardMaterial||m.userData.coat)return
let k=kind+m.color.getHexString()+(m.vertexColors?'v':''),n=skins.get(k)
if(!n){n=m.clone();n.defines={...n.defines,LISSE110:''};n.userData={coat:kind}
if(!['26262d','553636','382538','1b1b22'].includes(m.color.getHexString())){n.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 vO;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvO=transformed*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));')
sh.fragmentShader=noiseGLSL.replace('varying vec3 vW;','varying vec3 vO;')+'\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n{'+coats[kind]+'diffuseColor.rgb*=t;}').replace('#include <opaque_fragment>','float bord110=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6);outgoingLight+=(diffuseColor.rgb*.75+vec3(.1,.085,.06))*bord110*.62*clamp(.35+.65*normal.y+.3,0.,1.);\n#include <opaque_fragment>')}
n.customProgramCacheKey=()=>'coat'+kind}skins.set(k,n)}o.material=n})}
const basePet=pet;pet=function(...args){let a=basePet(...args);skin(a,'pelage');globalThis.fusion110pret?.(a);return a}
skin(buddy,'pelage');walkers.forEach(w=>skin(w.obj,w.npc?'tissu':'pelage'));skin(hero,'tissu')
const tails=[]
for(let m of animals){skin(m.root,m.kind==1?'laine':m.kind==0?'pelage':'plume')
if(m.kind<2){let t=group(m.a,0,.98,-.74);if(m.kind==1)O(t,'#fff5d5',0,-.05,-.08,.34,.34,.34);else{C(t,'#ffeed7',0,-.25,-.06,.08,.52,.08).rotation.x=.25;O(t,dark,0,-.54,-.13,.17,.25,.17)}skin(t,m.kind==1?'laine':'pelage');tails.push(t)}}
const sparrows=Array.from({length:12},(_,i)=>{let [x,z]=spot(.4);return {m:makeBird(i%2),x,z,t:0}})
const birds=Array.from({length:9},()=>makeBird(2))
function alive(now){requestAnimationFrame(alive);let t=now/1000
bump()
if(room>=0&&!hall21){dressRoom(room);let g=sides.get(rooms[room]);if(g)g.visible=first;indoor.traverse(o=>{let u=o.userData;if(u.fish){let v=t*.7+u.fish*2;o.position.x=Math.sin(v)*.45;o.rotation.y=Math.cos(v)>0?0:Math.PI}else if(u.flame)o.scale.y=(u.flame==1?.62:.4)*(1+.18*Math.sin(t*11+u.flame*2))});if(room==0&&floorMesh?.parent!==rooms[0])decorate()}
tails.forEach((v,i)=>v.rotation.z=Math.sin(t*3+i*2)*.45)
let roots=animals.map(m=>m.h)
roots.forEach((r,i)=>{let eyes=r.userData.eyes;if(!eyes){eyes=r.userData.eyes=[];r.traverse(o=>{let c=o.material?.color?.getHexString();if(o.isMesh&&o.scale.x<.11&&o.scale.y<.16&&o.scale.y>.11&&['553636','382538'].includes(c))eyes.push([o,o.scale.y])})}
let shut=(t+i*1.37)%3.8<.13;for(let [o,y] of eyes)o.scale.y=shut?y*.12:y})}
requestAnimationFrame(alive)
// 0.12 : meubles et maison personnalisable
const tints=['#c46349','#4f8f86','#d9a13b','#8b6aa8','#d9728a','#5d7fb8','#6a9a55']
function piece(g,id,t){
const b=(c,x,y,z,w,h,d)=>B(g,c,x,y,z,w,h,d),o=(c,x,y,z,w,h,d)=>O(g,c,x,y,z,w,h,d),c_=(c,x,y,z,w,h,d)=>C(g,c,x,y,z,w,h,d)
const legs=(w,d,h,c=wood)=>{for(let i of [-1,1])for(let j of [-1,1])c_(c,i*w,h/2,j*d,.1,h,.1)}
if(id==0||id==5){let w=id?2.1:1.15;legs(w/2-.08,.4,.22);b(t,0,.36,0,w,.3,1);b(t,0,.85,-.42,w,.8,.24);o(t,0,1.24,-.42,w,.25,.28)
for(let s of [-1,1]){b(t,s*w/2,.62,.02,.22,.44,.98);o(t,s*w/2,.84,.02,.3,.22,1.02)}
for(let s of id?[-.5,.5]:[0])o(cream,s,.56,.06,.92,.22,.8);if(id)o(gold,-.7,.8,-.18,.45,.45,.2)}
if(id==1||id==9){let h=id==1?.55:.82,w=id==1?1.3:1.7;legs(w/2-.15,.35,h);b('#d39450',0,h+.05,0,w,.11,1)
if(id==1){b(t,-.25,h+.14,.05,.42,.08,.3);c_(white,.3,h+.2,0,.17,.2,.17)}else{for(let s of [-1,1]){c_(white,s*.5,h+.12,0,.46,.03,.46);o(s<0?red:gold,s*.5,h+.2,0,.22,.15,.22)}c_(t,0,h+.27,-.15,.2,.34,.2);o('#ff92cd',0,h+.55,-.15,.3,.24,.3)}}
if(id==2){c_('#c96f4a',0,.32,0,.68,.64,.68);c_(t,0,.62,0,.76,.1,.76);c_(wood,0,.95,0,.12,.7,.12);for(let n=0;n<11;n++)o(n%2?leaf:'#4ea352',.33*Math.sin(n*2.4),1.25+n*.07,.33*Math.cos(n*2.4),.46,.22,.46)}
if(id==3){c_(wood,0,.06,0,.55,.12,.55);c_(dark,0,.9,0,.08,1.7,.08);K(g,t,0,1.82,0,.85,.55,.85);o('#ffdb83',0,1.56,0,.3,.24,.3)}
if(id==4){o(t,0,.17,0,1,.34,.9);o(cream,0,.33,0,.16,.08,.16)}
if(id==6){legs(.6,.95,.25);b(wood,0,.33,0,1.4,.22,2.1);b(white,0,.52,0,1.3,.18,2);b(t,0,.64,.3,1.36,.12,1.42);b(cream,0,.71,-.36,1.37,.06,.2);o(cream,0,.7,-.7,.95,.24,.5);b(wood,0,.78,-1.06,1.46,1,.14);o(wood,0,1.28,-1.06,1.46,.3,.14)}
if(id==7){b(wood,0,1,-.2,1.5,2,.12);for(let s of [-1,1])b(wood,s*.72,1,0,.1,2,.48);for(let r=0;r<4;r++){b('#d39450',0,.08+r*.62,0,1.5,.09,.5);if(r<3)for(let k=0;k<8;k++)b(tints[(k+r*3)%7],-.55+k*.15,.34+r*.62-(k%3)*.025,.02,.11,.42-(k%3)*.05,.3)}}
if(id==8){legs(.28,.28,.46);b(t,0,.52,0,.72,.14,.72);for(let s of [-1,1])c_(wood,s*.28,.9,-.3,.09,.8,.09);b(wood,0,1.15,-.3,.7,.26,.09)}
if(id==10){b('#b96a52',0,.7,0,1.7,1.4,.55);b(dark,0,.52,.27,.95,.85,.06);b(wood,0,1.47,.05,1.95,.16,.75);b('#b96a52',0,2,-.05,1,.95,.4);for(let k=-1;k<=1;k++){c_(wood,k*.1,.2,.34,.12,.6,.12).rotation.z=1.4+k*.3;let f=K(g,k?'#ff8a2e':'#ffd456',k*.22,.48,.33,.3,k?.4:.62,.14);f.userData.flame=1+k}c_(t,.6,1.7,.05,.18,.3,.18);o(gold,-.6,1.66,.05,.24,.24,.12)}
if(id==11){legs(.55,.25,.18);b(t,0,.66,0,1.35,.95,.62);b(wood,0,1.18,0,1.45,.1,.72);for(let r=0;r<3;r++){b(cream,0,.37+r*.29,.32,1.2,.24,.04);o(gold,0,.37+r*.29,.37,.1,.1,.08)}c_(white,.4,1.38,0,.22,.3,.22);o(leaf,.4,1.65,0,.34,.36,.34)}
if(id==12){legs(.65,.3,.78);b('#d39450',0,.83,0,1.55,.1,.82);b(t,.45,.62,0,.5,.3,.7);b(white,-.1,.9,.08,.5,.03,.36);c_(dark,-.55,1.05,-.15,.05,.34,.05);K(g,t,-.55,1.28,-.15,.34,.22,.34);c_(wood,.45,.98,-.1,.16,.2,.16)}
if(id==13){legs(.6,.25,.55);b(wood,0,.6,0,1.45,.12,.65);let w=b('#7fd4e8',0,1.08,0,1.34,.85,.55);w.material=new T.MeshStandardMaterial({color:'#7fd4e8',transparent:true,opacity:.42});b('#e8c27a',0,.72,0,1.32,.12,.53);b(t,0,1.54,0,1.45,.1,.65)
for(let k=0;k<3;k++){let f=group(g,0,.92+k*.2,0);f.userData.fish=k+1;O(f,[gold,red,blue][k],0,0,0,.24,.14,.09);K(f,[gold,red,blue][k],-.15,0,0,.14,.14,.04).rotation.z=-Math.PI/2}}
if(id==14){b(wood,0,.35,0,1.2,.6,.7);c_(t,0,.65,0,.7,1.2,.7).rotation.z=Math.PI/2;for(let s of [-.4,.4])b(gold,s,.45,.02,.1,.85,.74);b(gold,0,.55,.37,.2,.24,.08)}
if(id==15){c_(wood,0,.14,0,1.3,.28,1);o(t,0,.3,0,1.1,.24,.85);o(cream,0,.4,0,.75,.14,.55)}
if(id==16){b(wood,0,.18,0,.7,.36,.45);b(wood,0,.95,0,.48,1.3,.32);b(t,0,1.9,0,.75,.7,.45);c_(white,0,1.9,.24,.52,.04,.52).rotation.x=Math.PI/2;b(dark,0,2,.28,.04,.22,.02);b(dark,.07,1.9,.28,.16,.04,.02);o(gold,0,.95,.19,.22,.22,.06)}}
furniture=function(){if(!rooms[0])return;if(!furnishings)furnishings=group(rooms[0]);furnishings.clear()
for(let [id,x,z,r=0,k=0] of decor76()){let a=group(furnishings,x,0,z);a.rotation.y=r*Math.PI/2;piece(a,id,tints[k%7])}texturize(furnishings)}
place=function(id,index=-1){closeUI();let v=S.decor[index];placing={id,index,rot:v?.[3]||0,col:v?.[4]||0};msg('Clique sur le sol · Échap pour annuler')}
layout=function(){let act=(j,fn)=>()=>{fn(S.decor[j]);furniture();save();layout()}
show('Mes meubles','<p>Choisis un meuble puis clique au sol. Laisse libres la porte et le passage central.</p>'+designs.map((v,i)=>btn(v,()=>place(i))).join('')+'<p>Meubles placés</p>'+S.decor.map(([id],j)=>'<div class=row><b>'+designs[id]+'</b><span>'+btn('Déplacer',()=>place(id,j))+btn('Tourner',act(j,v=>v[3]=((v[3]||0)+1)%4))+btn('Couleur',act(j,v=>v[4]=((v[4]||0)+1)%7))+btn('Ranger',act(j,()=>S.decor.splice(j,1)))+'</span></div>').join(''))}
const paints=['#efaa78','#78bbae','#cba3d8','#ffce60','#f3e6c8','#e58f9e','#8fb4e0','#a9c97e'],papers=['Uni','Rayures','Pois','Losanges'],floors=['Parquet','Carreaux','Damier','Moquette']
function tile(draw,rx,ry){let c=document.createElement('canvas');c.width=c.height=128;let x=c.getContext('2d');draw(x);let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.colorSpace=T.SRGBColorSpace;return t}
let floorMesh
decorate=function(){if(!rooms[0])return;const S=home33();let p=S.paper||0,fl=S.floor||0
if(!wall.userData.own){wall.userData.own=true;wall.material=wall.material.clone();rug.material=rug.material.clone()}
wall.material.color.set(paints[S.paint%8]);rug.material.color.set(paints[(S.rug+1)%8])
if(wall.userData.paper33)wall.userData.paper33.dispose();wall.material.map=p?tile(x=>{x.fillStyle='#fff';x.fillRect(0,0,128,128);x.fillStyle='#d8d0c8';if(p==1)for(let i=0;i<128;i+=32)x.fillRect(i,0,13,128);else for(let [u,v] of [[32,32],[96,96]]){x.beginPath();if(p==2)x.arc(u,v,13,0,7);else{x.moveTo(u,v-24);x.lineTo(u+16,v);x.lineTo(u,v+24);x.lineTo(u-16,v)}x.fill()}},7,2):null
wall.userData.paper33=wall.material.map;wall.material.needsUpdate=true
if(!floorMesh){floorMesh=new T.Mesh(new T.PlaneGeometry(12,9).rotateX(-Math.PI/2),new T.MeshStandardMaterial({roughness:.85}));floorMesh.position.y=-.005;floorMesh.receiveShadow=true;rooms[0].add(floorMesh)}
if(floorMesh.parent!==rooms[0])rooms[0].add(floorMesh);floorMesh.scale.x=S.large?1.45:1
floorMesh.material.map?.dispose();floorMesh.material.map=tile(x=>{let base=['#c98d55','#e8d3b0','#f2e6cc','#b9665c'][fl];x.fillStyle=base;x.fillRect(0,0,128,128)
if(fl==0)for(let r=0;r<4;r++){x.fillStyle=r%2?'#bd8049':'#d49a60';x.fillRect(0,r*32,128,30);x.fillStyle='#8c5a33';x.fillRect((r*47)%128,r*32,3,30)}
if(fl==1){x.strokeStyle='#a98f6e';x.lineWidth=4;for(let i=0;i<=128;i+=64){x.strokeRect(i,-2,0,132);x.strokeRect(-2,i,132,0)}}
if(fl==2){x.fillStyle='#6f9a8c';x.fillRect(0,0,64,64);x.fillRect(64,64,64,64)}
if(fl==3)for(let i=0;i<900;i++){x.fillStyle=i%2?'#c4746a':'#a95a51';x.fillRect(i*37%128,i*71%128,3,3)}},S.large?9:6,5);floorMesh.material.needsUpdate=true}
function style10(){let set=(k,n)=>()=>{S[k]=((S[k]||0)+1)%n;decorate();save();style10()}
show('Style de la maison','<div class=row>Couleur des murs'+btn('Changer',set('paint',8))+'</div><div class=row>Papier peint'+btn(papers[S.paper||0],set('paper',4))+'</div><div class=row>Sol'+btn(floors[S.floor||0],set('floor',4))+'</div><div class=row>Tapis'+btn('Changer',set('rug',8))+'</div>')}
addEventListener('keydown',e=>{if(placing&&e.key.toLowerCase()=='r'){placing.rot=(placing.rot+1)%4;msg('Meuble tourné d’un quart · clique au sol')}})
// autres bâtiments
const themes={1:[0,2],2:[11,7],3:[9,8],4:[7,0],5:[12,7],6:[14,16],7:[6,3],8:[2,14],9:[5,10],10:[10,16]},sides=new Map()
function dressRoom(i){let a=rooms[i];if(!a||sides.has(a))return;let g=group(a);sides.set(a,g)
if(i>0&&i<11){(themes[i]||[]).forEach((id,k)=>{let s=k?1:-1,p=group(a,s*5.2,0,1.9);p.rotation.y=-s*Math.PI/2;piece(p,id,tints[(i+k)%7])})
for(let s of [-1,1]){B(g,wood,s*5.82,1.02,0,.08,.12,8.6);for(let k of [-1,1]){let z=k*1.9-.6,c=tints[(i+k+s+9)%7];B(g,wood,s*5.82,2.25,z,.07,.9,1.15);B(g,cream,s*5.77,2.25,z,.05,.72,.97);O(g,c,s*5.74,2.15,z,.04,.38,.6);O(g,gold,s*5.73,2.45,z+.22,.04,.17,.17)}}}
texturize(a)}
// 0.13 : collisions
for(let o of items)if(o.rid)block(o.x,o.z,1.16,.71)
for(let [x,z] of signs)if(free(x,z))block(x,z,.2,.2)
for(let l of lamps)if(free(l.position.x,l.position.z))block(l.position.x,l.position.z,.12,.12)
const sizes=[[1.4,1.1],[1.3,1.3],[.8,.8],[.6,.6],[.9,.9],[2.3,1.1],[1.45,2.2],[1.6,.55],[.75,.75],[1.7,1],[1.9,.75],[1.45,.7],[1.55,.8],[1.45,.65],[1.3,.75],[1.3,1],[.75,.5]]
const solidAt=(x,z)=>{if(room<0)return null;let k=room==0&&S.large?1:1
let list=room==0?decor76():room<11?(themes[room]||[]).map((id,n)=>[id,n?5.2:-5.2,1.9,1]):[]
return list.find(([id,u,v,r=0])=>{if(id==4)return false;let [w,d]=sizes[id];if(r%2)[w,d]=[d,w];return Math.abs(x-u*k)<w/2+.18&&Math.abs(z-v)<d/2+.18})||null}
const baseFree=free;free=function(x,z){let q=solidAt(x,z);if(q&&(room===0?solidAt(pos.x,pos.z)!==q:solidAt(pos.x,pos.z)?.[1]!==q[1]))return false;return baseFree(x,z)}
const redo=furniture;furniture=function(){redo();gridCache.clear()}
gridCache.clear()
function bump(){if(room>=0||battle||$('veil').hidden==false)return
let others=[...walkers.filter(w=>w.obj.visible).map(w=>[w.obj.position,.62]),...animals.filter(m=>m.kind!=3).map(m=>[m.root.position,.7*m.root.scale.x+.15])]
for(let [p,r] of others){let dx=pos.x-p.x,dz=pos.z-p.z,d=Math.hypot(dx,dz);if(d<r&&d>.01){let x=p.x+dx/d*r,z=p.z+dz/d*r;if(free(x,z)){pos.x=x;pos.z=z}}}}
// extérieurs : fleurs, galets, roseaux, nénuphars, rochers
const petal=['#ff7fab','#fff6d8','#ffd24a','#a98bf0'].map(c=>inst(ball,c,110)),stems=inst(tube,'#4e9a45',440)
const stems31=[];let n9=0;for(let k=0;k<44;k++){let [cx,cz]=spot(.64),m=petal[k%4],j0=Math.floor(k/4)*10;for(let j=0;j<10;j++){let x=cx+Math.random()*1.1-.55,z=cz+Math.random()*1.1-.55,h=.14+Math.random()*.2,y=high(x,z);stems31.push({x,y,z,h,m,j:j0+j,k:0});put(stems,n9++,x,y+h/2,z,.025,h,.025);put(m,j0+j,x,y+h,z,.13,.08,.13)}}
const pebbles=inst(low,'#cbbfa8',420);for(let i=0;i<420;i++){let [x,z,r]=roads[Math.floor(Math.random()*roads.length)],a=Math.random()*7,d=r*(.55+Math.random()*.3),u=x+Math.cos(a)*d,v=z+Math.sin(a)*d,w=.07+Math.random()*.13;if(wet(u,v,.1)||bridges.some(b=>Math.abs(v-b)<1.17&&Math.abs(u-stream(b))<2.32)||Math.abs(u-16)<1.2&&v>11.45&&v<14)put(pebbles,i,0,-9,0,0,0,0);else put(pebbles,i,u,high(u,v)+.02,v,w,w*.4,w*.8,0,a)}
const reeds=inst(blade,'#7f9c46',300),heads=inst(tube,'#8a5530',100),lilies=inst(flat,'#4f9a58',36)
let headCount30=0;for(let i=0;i<300;i++){let k=Math.floor(i/3),z=-18+(k*.311)%31,side=k%2?1:-1,x=stream(z)+side*(1.12+Math.random()*.2)+Math.random()*.1,h=.8+Math.random()*.6;if(bridges.some(b=>Math.abs(b-z)<1.22)||z>11.2&&Math.abs(x-16)<1.46){put(reeds,i,0,-9,0,0,0,0);continue}let tilt=(Math.random()-.5)*.29;put(reeds,i,x,groundY(x,z),z,1,h,1,0,0,tilt);if(i%3==0)put(heads,headCount30++,x-.742*h*Math.sin(tilt),groundY(x,z)+.742*h*Math.cos(tilt),z,.09,.22,.09,0,0,tilt)}
heads.count=headCount30
for(let i=0;i<36;i++){let z=-17+i*.83,x=stream(z)+(Math.random()-.5)*1.2,w=crossing(z)?0:.3+Math.random()*.25;put(lilies,i,x,groundY(x,z)+.09,z,w,1,w,0,Math.random()*6)}
let rocksSeed61=6197
const rocks61=()=>((rocksSeed61=rocksSeed61*16807%2147483647)/2147483647)
for(let i=0;i<22;i++){let [x,z]=spot(1.1,rocks61);if(!clearLane30(x,z,.8,.58)||dist(x,z,0,.42)<1.5||dist(x,z,-22.48,-7.97)<2.35)continue;let w=.45+rocks61()*.6,a=group(world,x,high(x,z),z);L(a,'#97a49c',0,w*.22,0,w,w*.7,w*.85).rotation.y=i;L(a,'#768889',w*.45,w*.1,.1,w*.45,w*.35,w*.45);block(x,z,w*.8,w*.7);texturize(a)}
// quêtes : demandes variées, défis du jour, suivi à l'écran
const asks={Lise:[['Baies',4,'Ma confiture manque de fruits.'],['Carotte',2,'Je tente un gâteau aux carottes.'],['Poisson',1,'Mon chat réclame un festin.']],Noé:[['Bois',4,'Une latte du ponton a cédé.'],['Cristal',1,'Ma lanterne a perdu son éclat.'],['Bois',7,'Je construis une nouvelle barque.']],Mina:[['Poisson',2,'Je prépare la soupe du café.'],['Baies',6,'La tarte du jour attend ses fruits.']],Alba:[['Carotte',3,'Mes lapins ont un appétit fou !'],['Bois',5,'La clôture du potager penche.']],Léo:[['Cristal',2,'Je voudrais tailler un pendentif.'],['Poisson',3,'Je veux peindre des écailles.']]}
function variants(){S.qn??={};jobs.forEach((j,i)=>{let l=asks[j[0]],v=l[(S.qn[i]||0)%l.length];[j[1],j[2],j[3]]=v})}
const talk0=talk;talk=function(i){renewQuests();variants();talk0(i)}
const defis96=[['fished','Pêcher 2 poissons',2],['wins','Gagner 2 combats',2],['shaken','Secouer 3 arbres',3],['caught','Capturer 1 créature',1],['grown','Récolter 2 carottes',2],['trouves96','Trouver 3 trésors de saison',3]]
const goals=defis96.slice(0,3)
function daily(){let j96=day();if(goals.jour!==j96){goals.jour=j96;goals.splice(0,3,...[0,1,2].map(k=>defis96[(j96%2?[1,2,5]:[0,3,4]).map((v,n)=>(v+(Math.floor(j96/2)%2&&n===2?1:0))%6)[k]]))}if(S.daily?.day!==j96)S.daily={day:day(),done:{},base:{}};for(let [k] of goals)S.daily.base[k]??=S[k]||0;return S.daily}

const tracker=document.createElement('div');tracker.id='tracker38';tracker.style.cssText='position:fixed;left:12px;top:90px;max-width:240px;background:#fff9e9e8;color:#26483a;border-radius:14px;padding:8px 12px;font-size:13px;line-height:1.6;pointer-events:none';$('hud').append(tracker)
setInterval(()=>{if(!S.name)return;renewQuests();variants();let lines=[]
jobs.forEach(([n,k,v],i)=>{
if(S.quests[i]==1){let l=count27(k)>=v?'✓ Retourne voir '+n:n+' · '+k+' '+count27(k)+'/'+v;if(S.suivi73===i)lines.unshift('★ '+l);else lines.push(l)}})
let d=daily();for(let [k,n,t] of goals)if(!d.done[k])lines.push(n+' · '+Math.min(t,(S[k]||0)-d.base[k])+'/'+t)
tracker.hidden=true;aussi93=lines;},500)
// 0.14 : caméra sans traversée
const zones76=new Map();function index76(b,tree){b.tree76=tree;for(let i=Math.floor(b.min.x/6);i<=Math.floor(b.max.x/6);i++)for(let j=Math.floor(b.min.z/6);j<=Math.floor(b.max.z/6);j++){let k=i*1024+j;if(!zones76.has(k))zones76.set(k,[]);zones76.get(k).push(b)}}world.updateMatrixWorld(true)
{const skip=new Set([actors,buddy,...animals.map(m=>m.root),...birds,...sparrows.map(q=>q.m)]),M=new T.Matrix4()
const scan=o=>{if(skip.has(o))return;if(o.isMesh&&o.frustumCulled){o.geometry.computeBoundingBox();for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){if(o.isInstancedMesh){o.getMatrixAt(i,M);M.premultiply(o.matrixWorld)}else M.copy(o.matrixWorld)
let b=o.geometry.boundingBox.clone().applyMatrix4(M),v=b.getSize(new T.Vector3());if(Math.max(v.x,v.y,v.z)>.6&&Math.max(v.x,v.z)<14&&b.max.y>1.1){b.gros110=![low,cone,ball,mini91].includes(o.geometry)&&!o.tree72&&Math.max(v.x,v.z)>1.6&&v.y>1.1;index76(b,o.tree72?.[i])}}}o.children.forEach(scan)};scan(world)}
const ray3=new T.Ray(),hitP=new T.Vector3(),head=new T.Vector3();let camD=9
clearCam=()=>{if(room>=0)return;head.set(pos.x,pos.y+1.3,pos.z);let dir=eye.position.clone().sub(head),len=dir.length();ray3.set(head,dir.normalize());let free_=len
for(let i=Math.floor(Math.min(head.x,eye.position.x)/6);i<=Math.floor(Math.max(head.x,eye.position.x)/6);i++)for(let j=Math.floor(Math.min(head.z,eye.position.z)/6);j<=Math.floor(Math.max(head.z,eye.position.z)/6);j++)for(let b of zones76.get(i*1024+j)||[]){if(b.tree76?.scale||b.containsPoint(head))continue;if(ray3.intersectBox(b,hitP)){let d=hitP.distanceTo(head)-.25;if(d<free_)free_=d}}
for(let tree of world48.timber59){if(tree.tree?.scale)continue;
 let dx=tree[0]-head.x,dz=tree[1]-head.z,sq=dir.x*dir.x+dir.z*dir.z
 if(sq<.01)continue
 let t=(dx*dir.x+dz*dir.z)/sq
 if(t<0||t>len+.64)continue
 let h=head.y+dir.y*t,r=h>1.92?1.32:.49
 if(h<5.4&&Math.hypot(dx-dir.x*t,dz-dir.z*t)<r)free_=Math.min(free_,t-r*.82)
}
for(let f of world48.houses){
 let dx=f.position.x-pos.x,dz=f.position.z-pos.z
 if(Math.hypot(dx,dz)>len+4.4)continue
 for(let k=.32;k<free_;k+=.18)if(Math.abs(dx-dir.x*k)<2.78&&Math.abs(dz-dir.z*k)<2.32){free_=k-.22;break}
}
free_=Math.max(.44,free_);camD=free_<camD?free_:camD+(free_-camD)*.08;eye.position.copy(head).addScaledVector(dir,Math.min(camD,len));hero.visible=camD>1.16}
// meubles utilisables
function fade(text){let d=document.createElement('div');d.textContent=text;d.style.cssText='position:fixed;inset:0;z-index:30;background:#101a33;color:#fff5cf;display:grid;place-items:center;font:700 26px sans-serif';document.body.append(d);d.animate([{opacity:0},{opacity:1,offset:.3},{opacity:1,offset:.7},{opacity:0}],{duration:2400}).onfinish=()=>d.remove()}
function sit(x,z,r){sitting={origin:pos.clone()};target=null;pos.set(x,.3,z);hero.rotation.y=r*Math.PI/2;stride(hero,0,0)}
function chest(){S.chest??={};let move=(k,from,to,n)=>()=>{let q=Math.min(n,from[k]||0);from[k]-=q;to[k]=(to[k]||0)+q;save();chest()}
show('Mon coffre',Object.keys(S.bag).map(k=>'<div class=row>'+k+' · sac '+S.bag[k]+' · coffre '+(S.chest[k]||0)+'<span>'+(S.bag[k]?btn('Ranger',move(k,S.bag,S.chest,1e6)):'')+(S.chest[k]?btn('Prendre',move(k,S.chest,S.bag,1e6)):'')+'</span></div>').join(''))}
const uses={6:['Dormir dans le lit',()=>{fade('Bonne nuit…');setTimeout(()=>rest(0,480),900)}],14:['Ouvrir le coffre',coffre76],0:['S’asseoir',0],5:['S’asseoir sur le canapé',0],8:['S’asseoir',0]}
const nearby0=nearby;nearby=function(){nearby0();if(room!=0||sitting||visit33||placing)return;let q=decor76().map(v=>[v,dist(v[1],v[2],pos.x,pos.z)]).filter(([v,d])=>uses[v[0]]&&d<1.9).sort((a,b)=>a[1]-b[1])[0];if(!q)return
let [id,x,z,r=0]=q[0],[label,fn]=uses[id];near={label,fn:fn||(()=>sit(x,z,r))};$('prompt').hidden=false;invite93(label)}
// boss : attaque annoncée
const warn=document.createElement('div');warn.style.cssText='position:fixed;inset:0;z-index:17;pointer-events:none;box-shadow:inset 0 0 90px 25px #e3342f;display:none';document.body.append(warn)
setInterval(()=>{let on=!!battle?.charging;warn.style.display=on?'block':'none';if(on)warn.style.opacity=.4+.4*Math.abs(Math.sin(tick*5))},60)

// pêche : espèces et animation
const species=[['Gardon',40,'#aebfc8',.8,0,1.5],['Perche',28,'#8fae4a',1,3,1.3],['Truite',18,'#e59a78',1.1,8,1.1],['Carpe dorée',10,'#ffc62e',1.35,20,.9],['Poisson lune',4,'#b9a4ff',1.6,50,.75]]
const gear=group(scene),stick=C(gear,'#8a5a30',0,0,0,.05,1.5,.05),bob=group(gear);O(bob,'#e8412f',0,.05,0,.17,.17,.17);O(bob,white,0,-.03,0,.18,.11,.18)
const wire=new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:13},()=>new T.Vector3())),new T.LineBasicMaterial({color:'#f4fbff'}));wire.frustumCulled=false;gear.add(wire)
const rings=Array.from({length:3},()=>{let m=new T.Mesh(new T.RingGeometry(.4,.47,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#e9fbff',transparent:true}));gear.add(m);return m})
const catchFish=group(gear);let skinMat=null;const fb=O(catchFish,'#aebfc8',0,0,0,.5,.3,.18),ft=K(catchFish,'#aebfc8',-.32,0,0,.26,.24,.07);ft.rotation.z=-Math.PI/2;O(catchFish,'#1b1b22',.16,.05,.09,.05,.05,.03)
gear.visible=false;let cast=null
const reel=document.createElement('button');reel.style.cssText='position:fixed;left:50%;bottom:140px;translate:-50%;z-index:16;padding:14px 26px;border-radius:30px;border:3px solid #fff2ca;background:#236247;color:#fff;font:700 18px sans-serif;display:none';document.body.append(reel)
function endFishing(text){hero.userData.a.rotation.x=0;hero.userData.limbs[1].arm.rotation.x=0;$('prompt').style.visibility='';cast=null;gear.visible=false;reel.style.display='none';if(text)msg(text)}
function strike2(){if(!cast||cast.phase=='reel')return;if(cast.phase!='bite')return endFishing('Trop tôt !');cast.phase='reel';cast.t=0;reel.style.display='none';note(500,.5,.08,1000)}
reel.onclick=strike2
addEventListener('keydown',e=>{if(!cast)return;let k=e.key.toLowerCase();if(k=='e'||k==' '||k=='escape'){e.preventDefault();e.stopPropagation();if(e.repeat)return;k=='escape'?endFishing('Ligne remontée'):strike2()}},true)
function startFishing(q){if(cast)return;stand();target=null;keys={};let [ax,az]=q?.aim48||(pos.x>37?[47.7,1.41]:[16,15]),dx=ax-pos.x,dz=az-pos.z,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l
let sp=trail45.draw()
hero.rotation.y=Math.atan2(dx,dz);yaw=Math.atan2(dx,-dz)+.85;pitch=-.14
cast={phase:'cast',t:0,dx,dz,x:pos.x,z:pos.z,bx:ax,bz:az,wait:1.5+Math.random()*3,sp};gear.visible=true;$('prompt').style.visibility='hidden';reel.style.display='block';reel.textContent='Patiente… (E pour ferrer)';note(300,.4,.05,700)}
for(let q of items)if(q.label==='Ponton'||q.label==='Pêcher en mer')q.fn=()=>startFishing(q)
const up=new T.Vector3(0,1,0);let last9=performance.now()
function fishing(now){requestAnimationFrame(fishing);let dt=Math.min(.1,(now-last9)/1000);last9=now;let c=cast;if(!c)return
if(battle||room>=0||!$('veil').hidden||dist(pos.x,pos.z,c.x,c.z)>.4)return endFishing('Ligne remontée')
c.t+=dt;let t=c.t,base=groundY(c.bx,c.bz)+.12
let swing=c.phase=='cast'?(t<.35?-t/.35*1.1:-1.1+Math.min(1,(t-.35)/.25)*2.1):c.phase=='reel'?1-Math.min(1,t/.3)*1.4:1+(c.phase=='bite'?Math.sin(t*30)*.1:0)
let hand=new T.Vector3(pos.x+c.dx*.35-c.dz*.4,pos.y+.75,pos.z+c.dz*.35+c.dx*.4),dir=new T.Vector3(c.dx*Math.sin(swing),Math.cos(swing),c.dz*Math.sin(swing)),tip=hand.clone().addScaledVector(dir,1.5)
hero.userData.a.rotation.x=c.phase==='reel'?-.18:Math.sin(swing)*.11
hero.userData.limbs[1].arm.rotation.x=-1.52+swing*.54
stick.position.copy(hand).addScaledVector(dir,.75);stick.quaternion.setFromUnitVectors(up,dir)
let water=new T.Vector3(c.bx,base,c.bz),b=water.clone(),k=1;catchFish.visible=false
if(c.phase=='cast'){k=clamp((t-.45)/.55,0,1);b.lerpVectors(tip,water,k);b.y+=Math.sin(k*Math.PI)*1.3;if(t>1){c.phase='wait';c.t=0;note(200,.2,.08,80)}}
else if(c.phase=='wait'){b.y+=Math.sin(t*3)*.03;if(t>c.wait){c.phase='bite';c.t=0;note(880,.3);reel.textContent='Ça mord ! FERRE (E)'}}
else if(c.phase=='bite'){b.y-=.1+Math.abs(Math.sin(t*14))*.09;if(t>c.sp[5])return endFishing('Il a filé…')}
else{let q=Math.min(1,t/1.1);b.lerpVectors(water,new T.Vector3(pos.x+c.dx*.5,pos.y+1.5,pos.z+c.dz*.5),q);b.y+=Math.sin(q*Math.PI)*1.6;catchFish.visible=true;catchFish.position.copy(b);catchFish.scale.setScalar(c.sp[3]);catchFish.rotation.set(0,hero.rotation.y+Math.PI/2,Math.sin(t*22)*.5+(1-q))
skinMat??=fb.material.clone();skinMat.color.set(c.sp[2]);fb.material=ft.material=skinMat
if(t>1.8){let [n,,,,coins]=c.sp;endFishing(trail45.land(c.sp));return}}
bob.position.copy(b);bob.visible=c.phase!='reel'
let p=wire.geometry.attributes.position;for(let i=0;i<13;i++){let q=i/12,v=tip.clone().lerp(b,q);v.y-=Math.sin(q*Math.PI)*(c.phase=='wait'?.35:.05);p.setXYZ(i,v.x,v.y,v.z)}p.needsUpdate=true
rings.forEach((r,i)=>{r.visible=c.phase!='cast';let q=(t*(c.phase=='wait'?.45:1.6)+i/3)%1;r.position.set(c.bx,base-.05,c.bz);r.scale.setScalar(.3+q*(c.phase=='wait'?1.1:2.2));r.material.opacity=(1-q)*.8})}
requestAnimationFrame(fishing)

// 0.15 : graphismes
const glowTex=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffffaa');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
const cloud=(n,at,size,color)=>{let p=new T.Points(new T.BufferGeometry().setFromPoints(Array.from({length:n},(_,i)=>new T.Vector3(...at(i)))),new T.PointsMaterial({map:glowTex,color,size,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));p.frustumCulled=false;scene.add(p);return p}
const gfx=group(scene)
const stars=cloud(500,()=>{let a=Math.random()*7,h=.08+Math.random()*.9,r=Math.sqrt(1-h*h);return [90*r*Math.cos(a),90*h,90*r*Math.sin(a)]},.8,'#eef4ff')
const moon=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#fff6d0',fog:false,transparent:true}));moon.scale.setScalar(15);gfx.add(moon)
const flies=cloud(70,()=>[Math.random()*24-12,.3+Math.random()*1.8,Math.random()*24-12],.22,'#e6ff7a')
const halos=lamps.map(l=>{let h=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffb94f',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));h.position.copy(l.position);h.scale.setScalar(2.6);gfx.add(h);return h})
const glints=cloud(220,i=>{if(i%2){let a=Math.random()*7,r=Math.sqrt(Math.random())*4;return [16+r*Math.cos(a),.14,16+r*Math.sin(a)]}let z=-18+Math.random()*31;return [stream(z)+Math.random()*1.6-.8,groundY(stream(z),z)+.12,z]},.2,'#ffffff')
const horizon=group(scene),rock9=new T.MeshBasicMaterial({fog:false}),snow9=new T.MeshBasicMaterial({fog:false}),cone9=new T.ConeGeometry(1,1,7)
for(let i=0;i<30;i++){let a=i/30*Math.PI*2,r=78+(i%3)*5,h=13+(i*7%11),w=11+(i%4)*2,x=r*Math.cos(a),z=r*Math.sin(a);mesh(horizon,cone9,rock9,x,h/2-2,z,w,h,w);mesh(horizon,cone9,snow9,x,h-2-h*.11,z,w*.235,h*.23,w*.235)}
horizon.children.forEach(m=>m.castShadow=m.receiveShadow=false)
const petals=inst(ball,'#ffffff',90),seeds=Array.from({length:90},()=>[Math.random()*18-9,Math.random()*6,Math.random()*18-9,Math.random()*7])
let tinted=-1
const shade=document.createElement('div');shade.style.cssText='position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,#0000 55%,#1b25304d)';R.domElement.after(shade)
function beauty(now){requestAnimationFrame(beauty);let t=now/1000,on=opts.fx!==false,out=room<0&&!battle,sky_=out&&first&&!intro,night=1-clamp(.65-.88*Math.cos(S.clock/720*Math.PI),0,1),clear=S.sky==0
shade.style.display=on?'':'none';R.domElement.style.filter=on?'saturate(1.14) contrast(1.05)':''
gfx.visible=stars.visible=flies.visible=glints.visible=horizon.visible=petals.visible=false;if(!on||!out)return
gfx.visible=true;moon.visible=sky_&&night>.5;moon.position.set(pos.x-42,38,pos.z-55)
stars.visible=sky_&&night>.6&&clear;stars.position.copy(pos);stars.material.opacity=(night-.6)*2.5
halos.forEach(h=>{h.visible=night>.4;h.material.opacity=(night-.4)*1.1})
flies.visible=night>.6&&season()!=3&&S.sky!=2;flies.position.set(pos.x+Math.sin(t*.4)*.8,pos.y+Math.sin(t*1.3)*.25,pos.z+Math.cos(t*.3)*.8);flies.material.opacity=.6+.4*Math.sin(t*4)
glints.visible=season()!=3&&S.sky!==2;glints.material.opacity=(.14+.095*Math.sin(t*2.1))*(1-night*.6);glints.position.x=Math.sin(t*1.7)*.12
horizon.visible=false;rock9.color.copy(haze.color).lerp(new T.Color('#3f5f86'),.38);snow9.color.copy(haze.color).lerp(new T.Color('#ffffff'),.6*(1-night*.7))
let sn=pos.z< -22&&Math.abs(pos.x-3)<13?3:season();petals.visible=S.sky!=2;if(sn!=tinted){tinted=sn;petals.material.color.set(['#ffb3cf','#fff1a6','#e07a2c','#ffffff'][sn])}
if(petals.visible)seeds.forEach(([x,y,z,a],i)=>{let h=((y-t*(sn==3?.8:.5))%6+6)%6,u=pos.x+((x+t*.35-pos.x)%18+27)%18-9,v=pos.z+((z-pos.z)%18+27)%18-9,k=sn==3?.07:sn==1?.047:.13;put(petals,i,u+Math.sin(t+a)*.4,groundY(u,v)+h,v,k,sn==3||sn==1?k:.025,k*.7,Math.sin(t*2+a),a+t,Math.cos(t*1.6+a))})}
requestAnimationFrame(beauty)
Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15});sun.shadow.camera.updateProjectionMatrix()
const settings0=settings;settings=function(){settings0();if($('veil').classList.contains('desktop82'))return;$('panel').insertAdjacentHTML('beforeend','<div class=row>Effets graphiques'+btn(opts.fx!==false?'Activés':'Désactivés',()=>{preference('fx',opts.fx===false);settings()})+'</div>')}
// 0.16 : menus chaleureux (bois, parchemin, icônes illustrées)
const art=[
'<path d="M11 15q0-9 9-9t9 9" fill="none" stroke="#6b3f26" stroke-width="3"/><rect x="7" y="12" width="26" height="24" rx="9" fill="#d9763f"/><path d="M7 21q0-9 9-9h8q9 0 9 9l-6 4H13z" fill="#b95a32"/><rect x="12" y="25" width="16" height="9" rx="3" fill="#f2b45a"/><circle cx="20" cy="23" r="2.5" fill="#fff0c7"/>',
'<ellipse cx="20" cy="27" rx="10" ry="9" fill="#5b9c4c"/><g fill="#7fbd5c"><ellipse cx="7" cy="18" rx="4" ry="5"/><ellipse cx="15" cy="9" rx="4" ry="5.5"/><ellipse cx="25" cy="9" rx="4" ry="5.5"/><ellipse cx="33" cy="18" rx="4" ry="5"/></g><circle cx="17" cy="25" r="2" fill="#fff0c7"/>',
'<path d="M3 9q9-4 17 2 8-6 17-2v24q-9-3-17 2-8-5-17-2z" fill="#8e4f35"/><path d="M6 10q8-2 13 2v19q-6-3-13-2zM34 10q-8-2-13 2v19q6-3 13-2z" fill="#fff0c7"/><path d="M27 20q7-7 7 0-3 6-7 0" fill="#5b9c4c"/>',
'<rect x="9" y="6" width="23" height="29" rx="3" fill="#fff0c7" stroke="#8e4f35" stroke-width="2.5"/><g stroke="#b98a55" stroke-width="2.5" stroke-linecap="round"><path d="M15 15h11M15 21h11M15 27h6"/></g><circle cx="29" cy="30" r="7" fill="#d9533f"/><path d="M29 26v5M29 34v.5" stroke="#fff0c7" stroke-width="2.5" stroke-linecap="round"/>',
'<path d="M4 10l10-4 12 4 10-4v24l-10 4-12-4-10 4z" fill="#f3d99a" stroke="#8e4f35" stroke-width="2.5" stroke-linejoin="round"/><path d="M9 28q6-12 12-6t9-7" fill="none" stroke="#4f9fb4" stroke-width="3" stroke-dasharray="4 3"/><path d="M30 9a5 5 0 0 1 5 5q-1 4-5 8-4-4-5-8a5 5 0 0 1 5-5" fill="#d9533f"/>',
'<g fill="none" stroke="#6b3f26" stroke-width="3"><circle cx="9" cy="28" r="7"/><circle cx="31" cy="28" r="7"/></g><path d="M9 28l8-13h11l3 13M17 15l5 13H9M25 9h5l-2 6" fill="none" stroke="#d9763f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M13 13h8" stroke="#6b3f26" stroke-width="4" stroke-linecap="round"/>']
$('nav').querySelectorAll('button').forEach((b,i)=>{b.title='Touche '+(i+1);b.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true" style="stroke:none;overflow:visible">'+icones91.menu[i]+'</svg><span>'+b.textContent+'</span><kbd>'+(i+1)+'</kbd>'})
const css=document.createElement('style');css.textContent=`
:root{--wood:repeating-linear-gradient(178deg,#0000 0 9px,#5a2f1622 10px 11px),linear-gradient(#b9764a,#915531);--parch:radial-gradient(#b98a5518 1px,#0000 1.5px) 0 0/9px 9px,linear-gradient(#fff8e4,#fbeac4);--edge:#6b3f26}
body #nav#nav{background:var(--wood);border:3px solid var(--edge);border-radius:26px;padding:8px 10px;gap:7px;box-shadow:0 6px 0 #5a321c,0 12px 24px #2a170955,inset 0 2px 0 #e8b27e}
body #nav#nav button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--parch);color:#5a321c;border:2px solid var(--edge);border-radius:17px;box-shadow:0 4px 0 #6b3f26aa;font:700 13px Georgia,serif;transition:transform .12s}
body #nav#nav button:hover,body #nav#nav button:focus-visible{transform:translateY(-5px) rotate(-1.5deg);background:#fffdf0;outline:3px solid #ffd56a}
body #nav#nav button:active{transform:translateY(2px);box-shadow:0 1px 0 #6b3f26aa}
#nav svg{width:36px!important;height:36px!important;fill:initial;stroke:none}
#nav kbd{position:absolute;top:-7px;right:-4px;font:700 10px Georgia;background:#f2b45a;color:#4a2712;border:1.5px solid var(--edge);border-radius:8px;padding:0 5px}
body header .pill,body header button{background:var(--parch);border:2px solid var(--edge);color:#5a321c;box-shadow:0 3px 0 #6b3f2688;font-family:Georgia,serif}
body header #brand{background:var(--wood);color:#fff3d0;text-shadow:0 2px 0 #4a2712}
body #veil#veil article{background:var(--parch);border:8px solid #a5663d;border-radius:28px;color:#4f341f;box-shadow:0 0 0 3px var(--edge),0 22px 60px #2a170977,inset 0 0 0 2px #fffaf0,inset 0 0 34px #c9955333}
body #veil#veil article h1{font-family:Georgia,serif;color:#6b3a1f;text-align:center;text-shadow:0 2px 0 #fff}
body #veil#veil:not(.title) article h1::before{content:'❧ ';color:#5b9c4c}body #veil#veil.title article h1::before,body #veil#veil.title article h1::after{content:none!important}body #veil#veil article h1::after{content:' ☙';color:#5b9c4c}
body #veil#veil article button:not(#close):not(.green):not(.member):not(.tile){background:linear-gradient(#fffaf0,#f6dfb0);border:2px solid #9a6038;color:#54311b;border-radius:15px;box-shadow:0 3px 0 #9a603899}
body #veil#veil article button:hover{filter:brightness(1.06);transform:translateY(-1px)}
body #veil#veil button.green{background:linear-gradient(#6fae55,#478a3e);border:2px solid #2f5f2b;color:#fffbe8;box-shadow:0 3px 0 #2f5f2b}
body #veil#veil .row{background:#fffaf0b8;border:1.5px solid #d9b47c;border-radius:14px;padding:8px 12px;margin:6px 0}
body #veil#veil #close{background:#d9633f;color:#fff6dd;border:2px solid var(--edge);border-radius:50%;box-shadow:0 3px 0 #6b3f26}
body #place,body #fuel{background:var(--parch);border:3px solid #a5663d;box-shadow:0 4px 0 #6b3f26aa;color:#4f341f}
body #prompt#prompt,body #toast#toast{background:var(--wood);border:2px solid #ffe2a8;color:#fff6dd;text-shadow:0 1px 0 #4a2712;font-family:Georgia,serif}
@media(max-width:640px){body #nav#nav{gap:3px;padding:5px}#nav svg{width:26px!important;height:26px!important}#nav kbd{display:none}body #nav#nav button{font-size:10px;padding:5px 3px}}`
document.head.append(css);tracker.style.cssText+=';border:2px solid #9a6038;background:#fff4d9ee;color:#4f341f;font-family:Georgia,serif'
// Les îles suspendues
const cliffs=group(world),islets=group(world),mist17=group(world),falls17=group(world)
let seed17=913
function r17(){seed17=seed17*16807%2147483647;return seed17/2147483647}
function floatIsland(p,x,y,z,r,i){
 let g=group(p,x,y,z),k=['#8fbf64','#dcf5fe','#ffc787','#bcda70'][i]
 g.scale.setScalar(r)
 K(g,'#787595',0,-.99,0,1.96,1.76,1.96).rotation.z=Math.PI
 C(g,'#ac827a',0,-.21,0,1.99,.39,1.99)
 C(g,k,0,0,0,2.07,.15,2.07)
 for(let j=0;j<9;j++){let a=j*.698,u=Math.cos(a),v=Math.sin(a)
 L(g,j%2?'#8a7180':'#b28b84',u*.78,-.57,v*.78,.62,.69+r17()*.52,.61)
 L(g,k,u*.87,-.035,v*.87,.53,.19,.52)}
 for(let j=0;j<3;j++)pine(g,j*.52-.52,j==1?-.22:.17,.66+r17()*.95,i==1)
 if(i==2||i==3){C(g,cream,0,.49,.5,.5,.81,.5);K(g,red,0,1.08,.5,.79,.55,.79);B(g,wood,0,.27,.754,.21,.38,.04)}
}
function cloudBank(p,x,y,z,r){
 for(let j=-2;j<=2;j++)O(p,j%2?'#fff9ee':'#ebf3ff',x+j*r*.59,y+r17()*.48*r,z+r17()*r,1.58*r,(.78+r17()*.69)*r,1.52*r)}
function edge17(x,z,u,v,k){
 let n=Math.ceil(dist(x,z,u,v)/1.36)
 for(let j=0;j<=n;j++){
 let a=x+(u-x)*j/n,b=z+(v-z)*j/n,h=5+r17()*4
 let w=3.12+.54*Math.sin(j*78+x+v)
 C(cliffs,'#816c78',a,-h*.43-.32,b,1.92,h*.8,1.92)
 L(cliffs,j%2?'#886881':'#95737c',a,-h*.55,b,w,1.05*h,w).rotation.y=j*1.35
 L(cliffs,j%3?'#ac8174':'#c59474',a,-1.47,b,w+.29,3.1,w+.29)
 K(cliffs,'#756382',a,-h-.72,b,2.24,3+r17()*3,2.24).rotation.z=Math.PI
 L(cliffs,k,a,-.17,b,w+.53,.72+r17()*.4,w+.5)
 if(j%2===0){let s=Math.sin(j*13+x),r=Math.cos(j*13+x);L(cliffs,"#987276",a+s*1.32,-h*.35,b+r*1.32,1.81,h*.71,1.83).rotation.z=s*.21;L(cliffs,k,a+s*1.27,-.32,b+r*1.27,1.62,.63,1.71)}if(j%3==0)L(cliffs,k,a,.12,b,.9,.51+r17()*.72,1.16)
 if(j%4==0)for(let l=0;l<3;l++)O(cliffs,'#549570',a+1.65*Math.sin(l*2),-.4,b+1.65*Math.cos(l*2),.38,1+r17()*2.9,.38)
 }}
for(let s of [-1,1]){
 let a=s*25,b=s<0?-49:49,k=s<0?'#d9f4f8':'#da9a5e'
 for(let d of [-1,1]){
 let x=3+d*13
 let out=d<0?-32:38;edge17(x,s*43,x,b,k);edge17(x,s*43,out,s*43,'#91bf5f');edge17(out,s*43,out,s*20,'#91bf5f');if(d===1&&s===1){edge17(38,20,38,13,'#91bf5f');edge17(38,13,49,13,'#eabb77');continue}edge17(out,s*20,d*25,s*20,'#91bf5f')
 edge17(25*d,20*s,25*d,13*s,'#91bf5f');edge17(25*d,13*s,49*d,13*s,d==1?'#eabb77':'#7ba068')}
 edge17(-10,b,16,b,k)
}
edge17(-49,-13,-49,13,'#7ba068')
for(let d of [-1,1])edge17(49,d*13,52.4,d*13,'#6ddedd')
for(let j=0;j<40;j++){
 let z=j*.654-12.77
 B(cliffs,j%3?'#4cbbd6':'#81e0e2',53.1,-5,z,.31,10,.69)
 O(cliffs,'#ceffff',53.06,.02,z,.62,.23,.96)
 O(falls17,'#e1ffff',53.3,-r17()*8,z,.09,.8+r17(),.14)}
for(let j=0;j<22;j++){
 let a=j*2.4,r=62+12*r17()
 if(isles18.some(([x,z])=>Math.hypot(x-r*Math.cos(a),z-r*Math.sin(a))<13))r=76+2*(j%3)
 floatIsland(islets,r*Math.cos(a),r17()*6-3,r*Math.sin(a),1.4+r17()*2.2,j%4)}

for(let j=0;j<130;j++){let a=j*2.4,r=24+55*r17();cloudBank(mist17,r*Math.sin(a),-9-r17()*9,r*Math.cos(a),3+r17()*6)}
for(let p of [cliffs,islets,mist17]){batch(p);p.children.forEach(m=>m.castShadow=m.receiveShadow=false)}
function breeze17(){
 mist17.position.x=Math.sin(tick*.12)*3
 islets.position.y=.48*Math.sin(tick*.5)
 falls17.children.forEach((v,j)=>v.position.y=-1-(j*1.35+tick*5)%8)
}
// Parcours des quatre sanctuaires
let run17=null
const trails17=['Les souches du vent','Les piliers de givre','La danse des marées','Les marches du soleil']
function unlocked17(i){return S.cool['sky17_'+i]||S.cool['seal'+i]||S.cool['trial'+i]}
function portal17(i){
 let done=unlocked17(i)
 show(trails17[i],'<p>'+sanctuaries[i]+' · '+(4+i)+' sauts</p><p>Avance avec <b>ZQSD</b> ou les flèches et saute avec <b>Espace</b>. Tu peux ajuster ta direction en vol. Relâche les touches pour freiner avant le bord.</p><p>À la souris, maintiens le clic droit pour te déplacer vers le pointeur et clique à gauche pour sauter. Après une chute, tu repars du dernier poteau.</p>'+(done?btn('Entrer dans le sanctuaire',()=>{closeUI();enter(13+i)},'green'):'<p>Premier passage réussi · 30 pièces et accès permanent</p>')+btn(done?'Rejouer le parcours':'Commencer la traversée',()=>start17(i),done?'':'green'))
}
const board17=document.createElement('div')
board17.style.cssText='position:fixed;inset:0;z-index:300;text-align:center;font: bold 16px Georgia;color:#4e352c;cursor:pointer'
board17.hidden=true;document.body.append(board17)
const pane17='background:#fff5da;border:3px solid #995a38;box-shadow:0 4px #673c2c55;border-radius:22px;padding:12px 24px'
board17.innerHTML='<div style="position:absolute;top:4%;left:3%;'+pane17+'"><div id="trail17" style="font-size:22px"></div><div style="margin-top:7px;letter-spacing:5px" id="dots17"></div></div><button id="back17" style="position:absolute;right:3%;top:4%">Échap · Quitter</button><div style="position:absolute;bottom:5%;left:50%;transform:translateX(-50%);'+pane17+'" id="hint17"></div>'
const stages17=[];var stick24=null,touch24=false
function stage17(i){
 let scene=new T.Scene(),eye=new T.PerspectiveCamera(51,1,.1,95),sun=new T.DirectionalLight('#fff1d2',2.24),pads=[],k=inks[i],n=4+i
 scene.background=new T.Color(['#b9d1f6','#b0e4fe','#ffdbb0','#ffb695'][i]);scene.fog=new T.Fog(scene.background,11,45)
 sun.position.set(-5,12,6);scene.add(sun,new T.HemisphereLight('#fffaff','#e9c2c6',1.8))
 let bg=group(scene),fog=group(scene)
 for(let j=0;j<18;j++)floatIsland(bg,(j%2?1:-1)*(7+r17()*10),r17()*6-4,5-j*2.36,1.5+r17()*2.7,i)
 for(let j=0;j<65;j++)cloudBank(fog,r17()*40-20,-7-r17()*5,9-r17()*56,2+r17()*4)
 batch(bg);batch(fog)
 for(let j=0;j<=n;j++){
 let x=[[0,0,.75,-.25,0],[0,-.8,.47,1.08,-.42,0],[0,.91,-.45,-1.23,.29,1.36,0],[0,-1.15,.42,1.7,.1,-1.61,-.58,1.07]][i][j]
 let y=.15*j+(j>0?Math.sin(j*1.66)*i*.078:0),z=-j*(3.52+i*.065),g=group(scene,x,y,z),w=!j||j==n?3.5:2.86-i*.22
 C(g,'#88544b',0,-5,0,w*.76,9.78,w*.76)
 for(let l=0;l<8;l++)C(g,'#a56b48',Math.sin(l*.785)*w*.36,-4,Math.cos(l*.785)*w*.36,.19,7.53,.19)
 for(let h of [-.42,-.65,-2.62])C(g,'#ffb34e',0,h,0,w*.91,.15,w*.91)
 C(g,'#643e37',0,-.22,0,w,.32,w);C(g,k,0,-.09,0,w,.14,w);C(g,'#ffdfaa',0,-.03,0,w*.8,.06,w*.8)
 if(j==n){
 gate20(g,i,0,-.74,.61,true)
 }
 pads.push({x,y,z,g,w})
 }
 let actor=typeof garde99==='undefined'?person(scene,'#24977e','#ffcc64'):garde99.batir(scene)
 let shadow=C(scene,new T.MeshBasicMaterial({color:'#66372b',transparent:true,opacity:.43,depthWrite:false}),0,.01,0,.81,.023,.55)
 return {scene,eye,actor,shadow,pads,fog}
}
function start17(i){iris20(i+13);
 closeUI();keys={};target=null;jy=vy=0
 run17={...(stages17[i]??=stage17(i)),i,j:0,t:0,miss:0};reset22(run17)
 $('hud').hidden=tracker.hidden=true;board17.hidden=false
 $('trail17').textContent=trails17[i];frame17(0)
}
function end17(win){
 let {i,miss}=run17;run17=null;board17.hidden=true;$('hud').hidden=false;keys={}
 if(win){let fresh=!unlocked17(i);S.cool['sky17_'+i]=1;if(fresh)S.money+=30;save();note(880,.6)
 show('Portail ouvert','<p>'+trails17[i]+' · '+(miss?miss+' chute'+(miss>1?'s':''):'Sans faute !')+'</p><p>'+(fresh?'Tu gagnes 30 pièces. ':'')+'Le passage vers le sanctuaire reste ouvert.</p>'+btn('Entrer · '+sanctuaries[i],()=>{closeUI();enter(13+i)},'green')+btn('Retour dans la vallée',closeUI))}
}
$('back17').onclick=e=>{e.stopPropagation();end17(false)}
// 0.22 • Sauts libres sur les piliers
function reset22(r){
 const a=r.pads[r.j]
 r.actor.position.set(a.x,a.y,a.z);r.actor.rotation.set(0,Math.PI,0)
 Object.assign(r,{vx:0,vz:0,vy:0,stand:r.j,grace:0,buffer:0,fall:0,land:0,aim:null,camY:a.y})
 keys={}
}
function jump17(){
 if(run17&&!run17.fall)run17.buffer=.115
}
function mouse22(e){
 let r=run17;if(!r||r.fall)return
 const origin=r.actor.position.clone().project(r.eye)
 let x=e.clientX-innerWidth*(origin.x+1)/2,z=e.clientY-innerHeight*(1-origin.y)/2
 r.aim=Math.hypot(x,z)<13?null:[x,z*1.35]
}
board17.oncontextmenu=e=>e.preventDefault()
board17.onpointerdown=e=>{
 if(!run17||e.target.closest('button'))return
 
 if(e.button==2){board17.setPointerCapture(e.pointerId);mouse22(e)}
}
board17.onmousedown=e=>{if(e.button===0&&!e.target.closest('button'))jump17()}
board17.onpointermove=e=>{if(e.buttons&2)mouse22(e);else if(run17)run17.aim=null}
board17.onpointerup=board17.onpointercancel=board17.onlostpointercapture=()=>{if(run17)run17.aim=null}
function step22(r,h){
 r.t+=h
 if(r.fall){r.fall+=h;r.actor.position.y-=h*6;if(r.fall>.51)reset22(r);return}
 let {actor,pads}=r,p=actor.position
 let x=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.q||keys.a||keys.arrowleft))
 let z=Number(!!(keys.s||keys.arrowdown))-Number(!!(keys.z||keys.w||keys.arrowup))
 if(!x&&!z&&(stick24||r.aim))[x,z]=stick24||r.aim
 let len=Math.hypot(x,z),speed=5.28
 if(len){x*=speed/len;z*=speed/len;turnTo(actor,x,z,h)}
 let grounded=r.stand>=0
 if(grounded)r.grace=.085
 if(r.buffer>0&&r.grace>0){
  r.stand=-1;r.grace=0;r.buffer=0;r.vy=7.8;r.land=0
  note(294,.19,.05,580)
 }
 r.buffer=Math.max(0,r.buffer-h);r.grace=Math.max(0,r.grace-h)
 r.land=Math.max(0,r.land-h)
 let accel=grounded?(len?43:58):(len?24:16)
 let dv=Math.hypot(x-r.vx,z-r.vz),f=Math.min(1,accel*h/Math.max(.0001,dv))
 r.vx+=(x-r.vx)*f;r.vz+=(z-r.vz)*f
 let y0=p.y,px=p.x,pz=p.z
 p.x+=r.vx*h;p.z+=r.vz*h
 if(r.stand>=0){
  let a=pads[r.stand]
  if(dist(p.x,p.z,a.x,a.z)>a.w*.5)r.stand=-1
 }
 if(r.stand<0){
  p.y+=r.vy*h-9.3*h*h;r.vy-=18.6*h
  for(let [k,a] of pads.entries()){
   let radius=a.w*.5
   if(r.vy<=0&&y0>=a.y&&p.y<=a.y){
    let u=(y0-a.y)/Math.max(1e-8,y0-p.y)
    if(dist(px+(p.x-px)*u,pz+(p.z-pz)*u,a.x,a.z)<=radius){
     p.y=a.y;r.vy=0;r.stand=k;r.land=.2;r.j=k
     note(365+49*k,.21,.062,420+49*k)
     if(k==pads.length-1){end17(true);return}
     break
    }
   }
   if(p.y<a.y&&dist(p.x,p.z,a.x,a.z)<radius){
    let d=Math.atan2(p.z-a.z,p.x-a.x)
    p.x=a.x+(radius+.001)*Math.cos(d);p.z=a.z+(radius+.001)*Math.sin(d)
   }
  }
  if(p.y<pads[r.j].y-2.65){r.fall=.001;r.miss++;note(284,.38,.04,98)}
 }
 r.camY+=(pads[r.j].y-r.camY)*Math.min(1,h*7)
}
function frame17(dt){
 let r=run17,{actor,pads,eye,shadow}=r
 let n=Math.max(1,Math.ceil(dt*120))
 for(let a=0;a<n;a++){step22(r,dt/n);if(!run17)return}
 const p=actor.position,v=Math.hypot(r.vx,r.vz),air=r.stand<0
 stride(actor,dt,air?0:v)
 if(air){
  let rise=clamp(r.vy/7.8,-1,1)
  for(let {arm,leg,s} of actor.userData.limbs){
   arm.rotation.z=s*(1.12-.43*rise);arm.rotation.x=-.44*rise
   leg.rotation.x=s*.51+.22;leg.position.y+=s>0?.08:0
  }
  actor.userData.a.rotation.x=.1*rise
 }else if(r.land>0)actor.userData.a.position.y-=.091*Math.sin(Math.PI*r.land/.2)
 let below=pads.find(a=>dist(a.x,a.z,p.x,p.z)<=a.w*.5&&p.y+.01>=a.y)
 shadow.visible=!!below
 if(below){
  let d=dist(below.x,below.z,p.x,p.z),scale=clamp((below.w*.5-d)*3,.14,1)
  shadow.position.set(p.x,below.y+.016,p.z)
  shadow.scale.set(.76*scale,.019,.56*scale)
  shadow.material.opacity=.46-.16*clamp((p.y-below.y)/1.7,0,1)
 }
 r.fog.position.x=2*Math.sin(r.t*.21)
 let progress='◆'.repeat(r.j)+'◇'.repeat(pads.length-1-r.j)
 if($('dots17').textContent!==progress)$('dots17').textContent=progress
 let hint=r.fall?'Chute · Retour au dernier poteau': touch24?'Joystick · Se déplacer　 Bouton · Sauter':'ZQSD ou flèches · Se déplacer　 Espace ou clic · Sauter'
 if($('hint17').textContent!==hint)$('hint17').textContent=hint
 eye.aspect=innerWidth/innerHeight;eye.fov=eye.aspect<1?Math.min(82,2*Math.atan(.38/eye.aspect)*180/Math.PI):51;eye.updateProjectionMatrix()
 let floor=r.camY,up=Math.max(0,p.y-floor)*.3,z=p.z,x=p.x*.76
 eye.position.set(x,floor+7.3+up,z+5.85)
 eye.lookAt(x,floor+.62+up,z-1.82)
 R.render(r.scene,eye)
}



// 0.18 • Les routes du ciel
const winds18=[],skyPets18=[],land18Group=group(world),ropes18=[]
for(let [i,[x,z,name]] of isles18.entries()){
 let k=['#91cb66','#ffa776','#ceeefa','#c4a4ef'][i],g=group(land18Group,x,0,z)
 C(g,k,0,-.31,0,11.86,.62,11.86);K(g,'#816c82',0,-4,0,11.47,7.44,11.47).rotation.z=Math.PI
 for(let j=0;j<20;j++){
 let t=j*Math.PI/10,u=Math.sin(t),v=Math.cos(t)
 L(g,j%2?'#956d66':'#b28a79',u*4.86,-1.54,v*4.86,2.4,2.92,2.4)
 L(g,k,u*5.61,-.32,v*5.61,1.98,.65,2.13)
 if(j>2&&j<18){if(j%3==1)pine(g,u*5.87,v*5.87,2.3+r17()*2.2,i==2)
 else mushroom(g,u*5.68,v*5.68,.7+r17()*.9,i==3?'#9954c6':'#fb787b')}
 if(j%2)for(let l=0;l<6;l++){
 let a=u*(3.46+r17()*1.37)+r17()*.35,b=v*(3.46+r17()*1.37)+r17()*.35
 L(g,i==2?'#8edbd7':'#6aa657',a,.11,b,.28,.35,.3)
 O(g,l%2?white:gold,a,.28,b,.2,.17,.2)}
 if(j>2&&j<18&&j%3!=1&&i==2){
 K(g,'#6ac8ed',u*5.25,.78,v*5.25,.7,1.64,.7).rotation.z=u*.33}
 if(j%2==0&&i==1)O(g,'#ffec8a',u*3.87,.05,v*3.87,.53,.17,.57)
 }
 for(let a of [-1,1]){C(g,wood,.55*a,.44,5.25,.17,1.18,.17);O(g,gold,.55*a,1.03,5.25,.27,.25,.27)
 C(g,'#cb9546',.4*a,-1.58,6.53,.06,3.42,.06);B(g,wood,.4*a,.08,5.9,.13,.14,1.47)}
 for(let j=0;j<10;j++)B(g,cream,0,-.32*j-.14,6.53,.92,.09,.11)
 L(g,'#8f7888',0,-4.6,6.6,5.6,2.33,4.76);C(g,k,0,-3.39,6.58,4.32,.19,4.32)
 let box18=group(world,x-1.04,-3.28,z+7.02)
 B(box18,wood,0,.39,0,1.46,.78,.85);B(box18,gold,0,.73,0,1.53,.12,.92)
 for(let s of [-1,1])B(box18,gold,s*.53,.41,0,.1,.79,.91)
 B(box18,cream,0,.51,.472,.21,.23,.09)
 box18.visible=!S.cool['cache18'+i]
 let rope=item(x,z+4.94,'Inspecter la corde',()=>cache18(i,box18),null,1.93)
 ropes18.push(rope);spawn(i+18,x+1,z-.83)
 for(let f of [.59,.82]){
 let u=x*f,v=z*f,twist=group(world,u,0,v);winds18.push([u,v,twist])
 for(let l=0;l<3;l++){
 let pts=[];for(let j=0;j<=64;j++){let t=j*.157+l*2.094;pts.push(new T.Vector3(2.16*Math.cos(t),j*.189,2.16*Math.sin(t)))}
 twist.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),64,.042,4),new T.MeshBasicMaterial({color:l?'#8ff5fb':'#ffffff',transparent:true,opacity:.57,depthWrite:false})))}
 for(let j=0;j<9;j++)O(twist,'#efffff',Math.sin(j*2.4)*1.6,0,Math.cos(j*2.4)*1.6,.15,.37,.15)
 }
 for(let j=0;j<2;j++){let bird=group(world),a=pet(bird,i+18);a.position.y=-.42
 for(let s of [-1,1]){let w=group(bird,s*.33,0,0);for(let n=0;n<3;n++)O(w,n==2?cream:colors[i+18],s*(.55-.09*n),0,-n*.24,1.45-.18*n,.15,.36)}
 skyPets18.push(bird)}
}
batch(land18Group)
function cache18(i,box){
 if(!box.visible)return msg('La cache a déjà été ouverte.')
 let [x,z]=isles18[i];target=null;keys={}
 show('Sous la falaise','<p>La corde descend vers une petite corniche. Un coffre brille entre les rochers.</p>'+btn('Descendre et ouvrir le coffre',()=>{
 closeUI();begin18();flight18.rope={i,box,x,z};flight18.time=0
 },'green')+btn('Rester sur l’île',closeUI))
}
const sail18=group(world),balloon18=group(world)
sail18.visible=balloon18.visible=false
// 0.19 • Toiles tendues et fuseaux cousus
const rig19=(()=>{
 const tau=2*Math.PI,V=T.Vector3
 function fabric(air){
  const c=document.createElement('canvas'),n=air?16:12,w=128,h=1024
  c.width=n*w;c.height=h
  const p=c.getContext('2d')
  for(let j=0;j<n;j++){
   p.save();p.translate(j*w,0)
   let k=Math.min(j,n-1-j)
   p.fillStyle=air?['#c33f2a','#ff9650','#ffe6ab','#f36538'][j%4]:['#e79923','#fff0bc','#2cafa1','#118579','#147970','#08665f'][k]
   p.fillRect(0,0,w,h)
   function strip(y,a,b,col){
    p.beginPath()
    for(let i=0;i<=w;i++)p.lineTo(i,y+a*Math.sin(i*Math.PI/w))
    for(let i=w;i>=0;i--)p.lineTo(i,y+b+a*Math.sin(i*Math.PI/w))
    p.fillStyle=col;p.fill()
   }
   if(air){
    p.fillStyle='#135c59';p.fillRect(0,0,w,168);p.fillRect(0,938,w,86)
    strip(144,26,12,'#ffc554');strip(174,30,6,'#ffe9ae');strip(912,-26,10,'#ffc555')
    for(let y of [318,560,763]){p.fillStyle='#53271337';p.fillRect(0,y,w,3);p.fillStyle='#fff9df59';p.fillRect(0,y+3,w,2)}
   }else{
    p.fillStyle='#0c5552';p.fillRect(0,0,w,50);p.fillRect(0,949,w,75)
    strip(917,-30,18,'#ffb638');strip(942,-30,9,'#ffedb9')
    strip(59,12,10,'#ffcc6d')
   }
   if(air||k==2||k==3){
    p.save();p.translate(w/2,air?245:716);p.scale(1,air?.85:2.8)
    p.fillStyle=air&&j%4==2?'#e98434':'#fff3c8'
    p.beginPath();for(let i=0;i<8;i++){let r=i%2?7:24;p.lineTo(r*Math.sin(i*tau/8),r*1.6*Math.cos(i*tau/8))}p.fill();p.restore()
   }
   let grad=p.createLinearGradient(0,0,w,0)
   for(let [x,v] of [[0,'#32180760'],[.049,'#481c1122'],[.3,'#ffffff0d'],[.52,'#fff7da23'],[.89,'#46260c0d'],[1,'#48211363']])grad.addColorStop(x,v)
   p.fillStyle=grad;p.fillRect(0,0,w,h)
   p.fillStyle='#45221580';p.fillRect(0,0,2,h)
   p.fillStyle='#ffefd7aa';for(let y=0;y<h;y+=10){p.fillRect(4,y,1.5,6);p.fillRect(w-4,y,1.5,6)}
   p.restore()
  }
  if(!air){
   p.save();p.translate(c.width/2,494);p.scale(1,1.76)
   p.fillStyle='#ffd176';p.beginPath();p.arc(0,0,45,0,tau);p.fill()
   for(let j=0;j<16;j++){p.rotate(tau/16);p.beginPath();p.moveTo(-6,53);p.lineTo(0,j%2?71:92);p.lineTo(6,53);p.fill()}
   p.restore()
  }
  let im=p.getImageData(0,0,c.width,h),d=im.data,seed=711
  for(let y=0,l=0;y<h;y++)for(let x=0;x<c.width;x++,l+=4){
   seed=seed*16807%2147483647
   let b=1+(seed/2147483647-.5)*.084+((x%4==0||y%4==0)?-.046:.026)
   for(let i=0;i<3;i++)d[l+i]*=b
  }
  p.putImageData(im,0,0)
  let map=new T.CanvasTexture(c);map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
  return new T.MeshStandardMaterial({map,roughness:.96,side:T.DoubleSide,emissiveMap:map,emissive:0xffffff,emissiveIntensity:air?.12:.07})
 }
 function cloth(parent,w,h,material,sample){
  let g=new T.PlaneGeometry(1,1,w,h),a=g.attributes.position,uv=g.attributes.uv
  let m=new T.Mesh(g,material);parent.add(m);m.castShadow=true;m.receiveShadow=false
  for(let i=0;i<a.count;i++)uv.setY(i,1-uv.getY(i))
  a.setUsage(T.DynamicDrawUsage)
  function shape(t){
   for(let i=0;i<a.count;i++)sample(a,i,uv.getX(i),uv.getY(i),t)
   a.needsUpdate=true;g.computeVertexNormals()
  }
  shape(0);g.computeBoundingSphere();g.boundingSphere.radius+=.35
  shape.vertices=a;return shape
 }
 function line(p,c,r,...points){
  let path=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
  let m=new T.Mesh(new T.TubeGeometry(path,points.length==2?1:18,r,6,false),new T.MeshStandardMaterial({color:c,roughness:.88}))
  p.add(m);return m
 }
 function hoop(p,y,r,t,c){
  let m=new T.Mesh(new T.TorusGeometry(r,t,8,56),new T.MeshStandardMaterial({color:c}));m.rotation.x=Math.PI/2;m.position.y=y;p.add(m)
 }
 const shade=group(sail18),rig=group(balloon18),redwood='#743f26',flax='#e6bc7e'
 let airPressure=1
 const wing=cloth(shade,120,28,fabric(false),(a,i,u,v,t)=>{
  let x=(u-.5)*6.66,b=x/3.33,s=b*b,f=Math.sin(Math.PI*v),cell=Math.abs(Math.sin(u*12*Math.PI)),trailing=v**4
  let chord=2.31-1.42*s
  let z=1.48-2.26*s-chord*v-.087*cell*trailing
  let y=2.41-.72*s+.44*f*(1-.55*s)-.24*v+.096*cell*f+.034*cell*trailing
  y+=.016*Math.sin(u*84+v*5)*f+.011*Math.sin(u*190+v*19)*trailing
  y+=airPressure*trailing*(.047*Math.sin(t*7+x*5)+.02*Math.sin(t*12-x*9))+.07*s*Math.sin(t*3+b*2)
  a.setXYZ(i,x,y,z)
 })
 const ties=[],up=new V(0,1,0),dir=new V()
 function tie(s,col,r,column,row){
  let m=C(shade,col,0,0,0,r*2,1,r*2)
  ties.push({m,start:new V(s*.51,.9,.03),end:new V(),i:121*row+60+s*column})
 }
 for(let s of [-1,1]){
  tie(s,redwood,.032,20,13)
  tie(s,flax,.017,50,12)
  tie(s,redwood,.018,40,27)
  tie(s,flax,.016,0,0)
  O(shade,gold,s*.51,.9,.03,.13,.13,.13)
 }
 line(shade,redwood,.032,[-.54,.9,.03],[0,.7,-.38],[.54,.9,.03])
 const profile=new T.CatmullRomCurve3([[.53,2.65],[.74,3.15],[1.39,3.94],[2.12,4.87],[2.45,5.91],[2.36,6.83],[1.85,7.61],[1.08,8.05],[.45,8.17],[.01,8.19]].map(([x,y])=>new V(x,y,0)))
 let rows=Array.from({length:73},(_,j)=>profile.getPointAt(j/72))
 cloth(rig,192,72,fabric(true),(a,i,u,v)=>{
  let theta=u*tau,p=rows[Math.round(v*72)],cell=Math.abs(Math.sin(16*Math.PI*u))
  let r=p.x*(1-.043*(1-cell**.7))+.009*Math.sin(96*theta+v*21)*Math.sin(v*Math.PI)
  r+=.017*Math.sin(theta*52+v*9)*Math.exp(-v*15)
  a.setXYZ(i,r*Math.sin(theta),p.y,r*Math.cos(theta))
 })
 hoop(rig,2.65,.53,.052,redwood);hoop(rig,8.125,.61,.038,'#cf8032')
 const basket=group(balloon18)
 // Flanc sans couvercle, doublure intérieure et fond sous les bottes
 const wall=new T.CylinderGeometry(.913,.821,.79,56,1,true)
 mesh(basket,wall,new T.MeshStandardMaterial({color:'#66361c',side:T.DoubleSide}),0,.265,0,1,1,1)
 mesh(basket,new T.CylinderGeometry(.864,.78,.686,56,1,true),new T.MeshStandardMaterial({color:'#582c21',side:T.BackSide}),0,.333,0,1,1,1)
 for(let j=0;j<8;j++)hoop(basket,.039+j*.081,.78+.010*j,.016,j%2?'#80482a':'#6d3423')
 mesh(basket,new T.CylinderGeometry(.824,.81,.132,56),'#60301d',0,-.093,0,1,1,1)
 for(let j=-5;j<=5;j++){
  let x=j*.138,z=Math.sqrt(.78*.78-(Math.abs(x)+.063)**2)
  B(basket,j%2?'#ad693a':'#96532a',x,-.018,0,.132,.032,2*z)
 }
 hoop(basket,.022,.762,.043,redwood)
 hoop(basket,.655,.878,.035,'#8e4d27')
 for(let j=0;j<11;j++)hoop(basket,-.1+j*.071,.83+j*.009,.046,j%2?'#b96b33':'#d9974a')
 for(let j=0;j<28;j++){
  let a=j*tau/28,x=Math.sin(a),z=Math.cos(a)
  line(basket,j%7?'#8f4826':redwood,.023,[.858*x,-.13,.858*z],[.94*x,.65,.94*z])
 }
 hoop(basket,.68,.94,.068,redwood);hoop(basket,.62,.94,.024,flax);hoop(basket,-.13,.84,.052,redwood)
 for(let j=0;j<8;j++){
  let a=j*tau/8,x=Math.sin(a),z=Math.cos(a)
  line(basket,redwood,.022,[.94*x,.62,.94*z],[.52*x,2.68,.52*z])
  line(basket,flax,.014,[.94*x,.68,.94*z],[1.04*x,2.9,1.04*z],[1.99*x,4.78,1.99*z])
  if(j%2){O(basket,'#e1af68',.99*x,.3,.99*z,.3,.46,.3);O(basket,redwood,.99*x,.51,.99*z,.19,.09,.19)}
 }
 C(basket,'#584134',0,2,0,.4,.32,.4);hoop(basket,2.16,.22,.031,gold)
 const flame=O(basket,new T.MeshBasicMaterial({color:'#ffbe4a'}),0,2.43,0,.26,.7,.26)
 let roll=0
 return function(t,dt){
  if(balloon18.visible){
   balloon18.rotation.z=.022*Math.sin(t*1.8);rig.rotation.y=.045*Math.sin(t*.7)
   flame.scale.y=.61+.17*Math.sin(t*15)+.09*Math.sin(t*34);rig.children[0].material.emissiveIntensity=.1+flame.scale.y*.055
  }else if(sail18.visible){
   airPressure+=((flight18?.wind?1.85:keys.z?1.36:1)-airPressure)*Math.min(1,dt*4)
   wing(t)
   for(let {m,start,end,i} of ties){
    end.fromBufferAttribute(wing.vertices,i)
    m.position.lerpVectors(start,end,.5);dir.subVectors(end,start)
    m.scale.y=dir.length();m.quaternion.setFromUnitVectors(up,dir.normalize())
   }
   roll+=(hero.rotation.z-roll)*(1-Math.exp(-7*dt))
   shade.rotation.z=roll-hero.rotation.z+.023*Math.sin(t*2.7)
   shade.rotation.x=.021*Math.sin(t*3.8)
   for(let {s,arm,leg} of hero.userData.limbs){arm.rotation.set(-.1,0,s*2.26);leg.rotation.x=.39+s*.1*Math.sin(t*3)}
  }else roll=0
 }
})()

const rainbow18=group(world)
for(let [j,c] of ['#ff5268','#ffa54e','#ffeb5f','#61ed94','#6de9ff','#7480ff','#bc77ff'].entries()){
 let m=new T.Mesh(new T.RingGeometry(26-j*.59,26.61-j*.59,88,1,0,Math.PI),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide,fog:false}))
 rainbow18.add(m)}
rainbow18.visible=false
let prev18=S.sky
function skyUpdate18(dt){
 const day34=S.clock%1440>=360&&S.clock%1440<1140&&season()!==3
 if(day34&&prev18===2&&S.sky===0){S.arc18=S.clock+120;S.arcDir18=first?yaw:0;msg('Un arc-en-ciel apparaît après la pluie !')}
 prev18=S.sky;rainbow18.visible=day34&&S.arc18>S.clock&&!S.sky
 if(rainbow18.visible){let a=S.arcDir18||0;rainbow18.position.set(pos.x+Math.sin(a)*52,-2,pos.z-Math.cos(a)*52);rainbow18.rotation.y=-a}
 for(let [x,z,g] of winds18){
 g.visible=!!flight18;g.rotation.y=-tick*1.66
 g.children.slice(3).forEach((a,i)=>a.position.y=(tick*3+i*1.41)%12)}
 skyPets18.forEach((g,j)=>{
 g.visible=!!flight18||(!first?dist(pos.x,pos.z,-15,-10)>9:true)&&S.sky!==2&&S.clock%1440>375&&S.clock%1440<1160
 let a=tick*.27+j*2.4,r=j%2?13:29
 g.position.set(Math.sin(a)*r,7+Math.sin(2*a)*1.6+j*.4,Math.cos(a)*r)
 g.rotation.y=a+Math.PI/2;g.children[1].rotation.z=-Math.sin(tick*7+j)*.68;g.children[2].rotation.z=Math.sin(tick*7+j)*.68})
 radar18()
}
const stops18=[[0,.42,'Mossyvale'],...bases.map(([x,z],i)=>[x,z,lands[i]]),...isles18]
function travel18(){if(rowing48)return msg('E · Accoste d’abord');
 if(room>=0||cast||placing||run17||flight18||battle||intro)return msg('Rejoins le plein air.')
 stand();lieu94('Montgolfière','OÙ VA-T-ON ?','Les îles du ciel s’ajoutent ici après ton premier atterrissage en planeur. Découvertes : '+isles18.filter((_,i)=>S.cool['isle18'+i]).length+' sur 4.',[['Poisson','Les îles nacrées','Embarquer pour l’archipel, au large de Port Corail',()=>ocean78.open(),'fort94'],...stops18.map(([x,z,n],i)=>i<5||S.cool['isle18'+(i-5)]?[['menu4','Morille','Étoile de givre','Poisson','Baie Lune','Menthe','Baie Gonia','Baie Pierre','Cristal'][i]||'menu4',n,['Retour au village','Forêt, champignons et lanternes','Neige et grands sapins','Plage, palmiers et bateaux','Désert et vieilles pierres'][i]||'Île du ciel',()=>{closeUI();begin18();flight18.dest=[x,z,n];balloon18.visible=true;note(395,.43,.08,640)}]:null)],'','#b8573a')
}
function begin18(){
 $('toast').hidden=true;stand();save();target=null;keys={};ride=bike.visible=false;jy=vy=0
 flight18={origin:pos.clone(),time:0,first,tp,pitch,yaw}
 first=tp=true;pitch=-.33;buddy.visible=false;near=null;$('prompt').hidden=true;$('hud').hidden=true
}
function launch18(){if(rowing48)return msg('E · Accoste d’abord');
 if(room>=0||battle||intro||cast||run17||flight18||placing)return msg('Décolle depuis l’extérieur.')
 begin18();sail18.visible=true;note(285,.53,.06,720)
 let i=isle18(pos.x,pos.z)
 if(i>=0)yaw=Math.atan2(-pos.x,pos.z)
 else if(Math.abs(pos.x)<6&&Math.abs(pos.z)<6)yaw=Math.atan2(35-pos.x,32+pos.z)
}
function landing18(x,z){
 let i=isle18(x,z)
 if(i>=0){let [a,b]=isles18[i],r=dist(a,b,x,z);return r>4.22?[a+(x-a)*4.22/r,b+(z-b)*4.22/r]:[x,z]}
 if(!inside(x,z))return null
 for(let r=0;r<=2.4;r+=.4)for(let j=0;j<12;j++){
 let u=x+r*Math.sin(j*.524),v=z+r*Math.cos(j*.524)
 if(free(u,v)&&!roofs(u,v,.35)&&!arbors.some(([a,b,h])=>dist(a,b,u,v)<h*1.12))return [u,v]}
 return null
}
function land18(){
 let f=flight18;if(!f||f.dest||f.rope||f.drop)return
 let p=landing18(pos.x,pos.z)
 if(!p)return msg('Vise une zone dégagée ou appuie sur Échap pour revenir.')
 f.drop=[...p];f.start=pos.clone();f.time=0;note(580,.35,.04,315)
}
function return18(){if(!flight18)return;let {x,z}=flight18.origin;stop18(x,z,'Retour au point de départ')}
function stop18(x,z,n){
 let f=flight18;flight18=null;keys={};sail18.visible=balloon18.visible=false
 first=f.first;tp=f.tp;pitch=f.pitch;yaw=f.yaw;pos.set(x,high(x,z),z);hero.rotation.z=0;follow()
 let i=isle18(x,z);if(i>=0&&!S.cool['isle18'+i]){S.cool['isle18'+i]=1;n=isles18[i][2]+' découverte · montgolfière disponible !';note(790,.41)}
 $('hud').hidden=false;barUpdate();save();if(n)msg(n)
}
function fly18(dt){
 let f=flight18,t=f.time+=dt,o=f.origin
 if(f.rope){
 let {i,x,z,box}=f.rope,u=clamp(Math.min(t,4.8-t)/1.6,0,1)
 pos.set(x,-3.28*u,z+5.23+1.35*Math.min(1,u*7));hero.rotation.y=Math.PI
 if(t>2&&box.visible){box.visible=false;S.cool['cache18'+i]=1;S.money+=45;S.bag.Cristal+=2;note(745,.38);save();msg('Coffre · 45 pièces et 2 cristaux !')}
 if(t>=4.8)stop18(o.x,o.z)
 return}
 if(f.dest){
 let [x,z,n]=f.dest,u=Math.min(1,t/7),p=clamp((u-.17)/.66,0,1),v=p*p*(3-2*p),h=clamp(Math.min(u,1-u)*5,0,1)
 pos.set(o.x+(x-o.x)*v,14*Math.sin(h*Math.PI/2)+high(x,z)*(u>.5?1:0),o.z+(z-o.z)*v)
 balloon18.position.copy(pos);hero.rotation.y=Math.atan2(x-o.x,z-o.z)
 if(u>=1){let [a,b]=landing18(x,z)||[x,z];stop18(a,b,n)}
 return}
 if(f.drop){
 let [x,z]=f.drop,u=Math.min(1,t/1.26)
 pos.lerpVectors(f.start,new T.Vector3(x,high(x,z),z),u*u*(3-2*u))
 if(u>=1)return stop18(x,z,'Atterrissage réussi')
 }else{
 let steer=Number(!!(keys.d||keys.arrowright))-Number(!!(keys.q||keys.a||keys.arrowleft))
 if(mobile57.axis.power)steer=mobile57.axis.x; yaw+=steer*1.62*dt;pitch=clamp(pitch,-.84,.12)
 let v=mobile57.axis.power?6.4-4*mobile57.axis.z:keys.s||keys.arrowdown?1.5:keys.z||keys.w||keys.arrowup?10:6.4
 if(t<1.46)pos.y=o.y+11.5*Math.sin(t/1.46*Math.PI/2)
 else{
 pos.x+=dt*v*Math.sin(yaw);pos.z-=dt*v*Math.cos(yaw)
 let wind=winds18.some(([x,z])=>dist(pos.x,pos.z,x,z)<2.95)
 if(wind&&!f.wind)note(450,.51,.05,940);f.wind=wind
 pos.y=Math.min(18,pos.y+dt*(wind?7:-.83))
 if(Math.abs(pos.x)>55||Math.abs(pos.z)>52)return return18()
 if(pos.y<5&&landing18(pos.x,pos.z))land18()
 if(pos.y<.3)return return18()
 }
 hero.rotation.z=-steer*.16;hero.rotation.y=Math.PI-yaw
 }
 sail18.position.copy(pos);sail18.rotation.set(0,hero.rotation.y,hero.rotation.z,'YXZ')
}
function airCam18(){
 let f=flight18,x=pos.x,y=pos.y,z=pos.z
 if(f.dest){eye.position.set(x+7.25,y+5.65,z+9.25);eye.lookAt(x,y+3.89,z);return}
 if(f.rope){eye.position.set(x+3,y+1.95,z+4.6);eye.lookAt(x,y+.74,z);return}
 eye.position.set(x-6.1*Math.sin(yaw),y+3.46-pitch*4,z+6.1*Math.cos(yaw));eye.lookAt(x+2*Math.sin(yaw),y+1+pitch*3,z-2*Math.cos(yaw))
}
const nav18=document.createElement('div')
nav18.style.cssText='position:fixed;right:14px;top:82px;z-index:15;display:flex;flex-direction:column;align-items:center;gap:4px'
nav18.innerHTML='<canvas id="radar18" width=360 height=360 style="width:clamp(112px,21vh,178px);height:auto;filter:drop-shadow(0 3px 4px #47362544);cursor:pointer"></canvas><div id="airBtns18"><button id="sail18">F · Planeur</button> <button id="ride18">M · Ballon</button></div>'
nav18.id="map57";document.body.append(nav18)
const info18=document.createElement('div')
info18.style.cssText='position:fixed;bottom:5%;left:50%;transform:translateX(-50%);z-index:20;text-align:center;'+pane17+';color:#51372c;font:bold 16px Georgia;max-width:90%;line-height:1.55'
document.body.append(info18)
$('sail18').onclick=launch18;$('ride18').onclick=travel18;$('radar18').title='Ouvrir la carte · 5';$('radar18').onclick=()=>{if(!flight18)map()}
info18.onclick=()=>land18()
let drawn18=-1
function radar18(){
 let f=flight18,hide=room>=0||intro||battle||run17||!$('veil').hidden||!!cast
 nav18.style.display=hide?'none':'flex';info18.hidden=hide||!f
 if(hide)return
 $('airBtns18').hidden=!!f
 if(tick-drawn18<.06)return;drawn18=tick
 if(f){
 let i=isle18(pos.x,pos.z),p=landing18(pos.x,pos.z)
 info18.innerHTML=f.rope?'Corniche secrète':f.dest?'🎈 '+f.dest[2]+'　·　Échap pour revenir':f.drop?'Atterrissage…':(f.wind?'↑ Courant ascendant':'Altitude '+Math.round(pos.y)+' m')+'　·　'+(p?'F · Se poser '+(i>=0?'sur '+isles18[i][2]:''):'Vise une île')+'<br><small>Q / D · tourner　 Z / S · vitesse　 Échap · retour</small>'
 }
 let c=$('radar18').getContext('2d');if(!f||typeof carte110!=='undefined')return mini30(c)
 c.setTransform(1,0,0,1,180,180);c.clearRect(-180,-180,360,360)
 function dot(x,z,r,k){c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fillStyle=k;c.fill()}
 function label(x,z,t,k,size){c.fillStyle=k;c.font='bold '+size+'px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,z)}
 dot(0,0,178,'#71472d');dot(0,0,172,'#f1bd76');dot(0,0,166,'#fff4d6');dot(0,0,144,'#8dcfdc')
 for(let [x,z,t] of [[0,-154,'N'],[155,0,'E'],[0,155,'S'],[-155,0,'O']])label(x,z,t,t=='N'?'#ca4632':'#654329',22)
 c.save();c.scale(2.42,2.42)
 for(let [x,z,w,h,k] of [[0,0,50,50,'#a4cb6a'],[-36,0,27,27,'#559769'],[36,0,27,27,'#ffdb93'],[3,-36,27,27,'#f4fcff'],[3,36,27,27,'#e4a05f']]){
 c.fillStyle=k;c.fillRect(x-w/2,z-h/2,w,h)}
 for(let [x,z] of coords){c.fillStyle='#ab6848';c.fillRect(x-1.6,z-1.4,3.2,2.8)}
 for(let q of shrines)dot(q.x,q.z,2.3,'#893c93')
 for(let [i,[x,z]] of isles18.entries()){dot(x,z,6.6,'#fff7dd');dot(x,z,5.75,'#639650');label(x,z,S.cool['isle18'+i]?'★':'?','#fff',9)}
 for(let [x,z] of winds18){dot(x,z,3,'#128dc4');label(x,z,'↑','#fff',6)}
 cloud25.walk?.meet.radar(c);c.translate(pos.x,pos.z);c.rotate(first?yaw:Math.atan2(Math.sin(hero.rotation.y),-Math.cos(hero.rotation.y)))
 c.beginPath();c.moveTo(0,-6);c.lineTo(4.5,4);c.lineTo(0,2.5);c.lineTo(-4.5,4);c.closePath();c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke();c.fillStyle='#e33032';c.fill();c.restore()
}


// 0.21 • Les salles des Gardiens
var hall21=null
const chambers21=new Map(),palettes21=[
 ['#21182e','#46304e','#6b4c73','#956286','#f0a3ff','#a2ef8e'],
 ['#10263d','#234260','#456e92','#719bbb','#72ebff','#ddfffa'],
 ['#0e293a','#16475a','#2e696e','#599795','#59f7d8','#ff9273'],
 ['#3b1b2b','#673443','#974d42','#cf7850','#ffcc57','#fff1ac']]
const lore21=[
 ['La crypte des racines','Le chant des spores','Le jardin de Mycélou','La souche creuse'],
 ['Le seuil givré','Les prismes liés','Le trône de Flocoton','La géode oubliée'],
 ['Le quai englouti','Les vannes de la lune','Le lagon de Marélys','La cale des perles'],
 ['Le parvis des astres','Les miroirs du levant','Le palais d’Ambroux','Le trésor du crépuscule']]
const hints21=[
 'Fais chanter les champignons dans cet ordre. D’abord le plus petit, puis le plus grand, enfin celui de taille moyenne. Une fausse note fait taire le chœur.',
 'Illumine les trois cristaux. Chacun des grands cristaux inverse aussi la lumière du cristal central. Le petit cristal agit seul.',
 'Remplis quatre des cinq bassins. Les vannes ajoutent trois mesures, en retirent deux ou vident tout. La réserve ne peut dépasser cinq.',
 'Oriente les trois flèches vers le disque solaire du mur du fond. Chaque miroir pivote d’un quart de tour. Les trois rayons doivent converger.']
const instruments21=[['Grand champignon','Petit champignon','Champignon moyen'],['Prisme gauche','Cœur de glace','Prisme droit'],['Ajouter 3 mesures','Retirer 2 mesures','Tout vider'],['Miroir gauche','Miroir central','Miroir droit']]
function in21(){return room>=13&&room<=16}
function solved21(i){return !!(S.cool['trial'+i]||S.cool['seal'+i])}
function progress21(i){
 S.sanctuaires??={}
 return S.sanctuaires[i]??={value:0,secret:false,loot:false}
}
function action21(j){
 const {i}=hall21,p=progress21(i)
 if(solved21(i)&&!hall21.retry)return msg('La porte du gardien est ouverte.')
 let v=p.value,win=false,sound=330+j*111,txt=''
 if(i==0){let correct=j==[1,0,2][v];v=correct?v+1:0;win=v==3
 sound=correct?[440,554,659][v-1]:146;txt=correct?'La mélodie résonne… '+v+' / 3':'Fausse note… reprends au début.'}
 if(i==1){v^=[3,2,6][j];win=v==7;txt='Cristaux allumés · '+[1,2,4].filter(k=>v&k).length+' / 3'}
 if(i==2){let next=j==2?0:v+(j==0?3:-2);if(next<0||next>5)return msg(next<0?'Il manque de l’eau.':'La réserve déborderait.')
 v=next;win=v==4;txt='Niveau d’eau · '+v+' / 5'}
 if(i==3){let d=1<<(j*2);v=(v&~(3*d))|((((v/d|0)+1)%4)*d);win=v==57;txt='Rayons alignés · '+[1,2,3].filter((n,k)=>(v>>(k*2)&3)==n).length+' / 3'}
 p.value=v;note(sound,.38,.07,sound*1.1)
 if(win){hall21.retry=false;S.cool['trial'+i]=1;txt='Le sceau se brise ! Rejoins le gardien.';note(783,.83,.07,1046)}
 save();sync21();msg(txt)
}
function secret21(){
 let {i}=hall21,p=progress21(i)
 if(p.secret)return change21(3)
 p.secret=true;note(125,.7,.08,304);save();sync21();msg('La paroi s’écarte… un passage secret !')
}
function treasure21(){
 let {i}=hall21,p=progress21(i)
 if(p.loot)return msg('Tu as déjà emporté ce trésor.')
 p.loot=true;S.money+=55;S.bag.Cristal+=2;S.bag.Cocon+=3;save();barUpdate();sync21();note(552,.65,.1,1104);msg('Trésor · 55 pièces, 2 cristaux et 3 cocons !')
}
function clue21(){
 let {i}=hall21
 show(lore21[i][1],'<p>'+hints21[i]+'</p><p><small>La paroi étoilée près de l’entrée laisse passer un filet d’air.</small></p>'+btn('Reprendre',closeUI,'green'))
}
function door21(){
 let {i,j}=hall21
 if(j==0)return change21(1)
 if(j==1)return solved21(i)&&!hall21.retry?change21(2):clue21()
 if(j==2)return ordeal(i)
 treasure21()
}
function build21(i,j){
 let [deep,rock,tile,stone,light,flower]=palettes21[i],root=group(scene),p=group(root),walls=group(root),rear=group(root),points=[],solid=[],animated=[],controls=[],bars=group(root),secret=group(root),chest=group(root),guardian
 let glow=new T.MeshBasicMaterial({color:light}),warm=new T.MeshBasicMaterial({color:'#ffdd87'}),accent=new T.MeshBasicMaterial({color:flower})
 function spot(x,z,label,fn,r=1.6,obj=null,radius=0){
  let q={x,z,label,fn,r,obj};points.push(q);if(radius)solid.push([x,z,radius]);return q}
 function disc(g,c,x,y,z,r,h=.07){return C(g,c,x,y,z,2*r,h,2*r)}
 function hoop(g,c,x,y,z,r,w=.03,flat=false){
  let mat=typeof c=='string'?mats[c]??=new T.MeshStandardMaterial({color:c}):c
  let a=new T.Mesh(new T.TorusGeometry(r,w,6,56),mat);g.add(a);a.position.set(x,y,z);if(flat)a.rotation.x=Math.PI/2;return a}
 function beam(g,c,a,b,w=.055){let u=new T.Vector3(...a),v=new T.Vector3(...b),dir=v.clone().sub(u),m=C(g,c,...u.clone().lerp(v,.5).toArray(),w,dir.length(),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return m}
 function lamp(g,x,y,z){
  C(g,deep,x,y,z,.54,.23,.54);C(g,gold,x,y+.14,z,.45,.08,.45)
  O(g,warm,x,y+.41,z,.39,.61,.39);K(g,stone,x,y+.77,z,.64,.34,.64)
  for(let s of [-1,1])B(g,deep,x+s*.21,y+.42,z,.053,.51,.061)}
 function glyph(g,x,y,z,n,c=glow){let a=group(g,x,y,z);a.scale.setScalar(n)
  if(i==0){O(a,c,0,-.17,0,.33,.72,.24);O(a,c,0,.17,0,1.08,.56,.27);for(let l=-1;l<=1;l++)O(a,deep,l*.25,.23-Math.abs(l)*.1,.135,.126,.112,.04)}
  if(i==1)for(let k=0;k<6;k++){let b=group(a);b.rotation.z=k*Math.PI/3;B(b,c,0,.29,0,.066,.58,.047);for(let s of [-1,1])beam(b,c,[0,.27,0],[.16*s,.43,0],.065)}
  if(i==2){O(a,c,0,-.14,0,.81,.82,.22);K(a,c,0,.24,0,.75,.73,.19);O(a,white,-.17,-.23,.12,.1,.18,.04)}
  if(i==3){O(a,c,0,0,0,.62,.62,.13);for(let k=0;k<10;k++){let b=group(a);b.rotation.z=k*Math.PI/5;K(b,c,0,.47,0,.13,.25,.1)}}
 }
 function garden(g,x,z,h,k){
  if(i==0){mushroom(g,x,z,h,k%2?'#de6aab':'#b995ef');L(g,'#548457',x,.13,z,1.15,.49,.93);O(g,accent,x,h*.55,z+.07,.25,.16,.28)}
  if(i==1){K(g,k%2?'#76cbf1':'#94adff',x,h*.5,z,h*.39,h,h*.4).rotation.z=.22*Math.sin(k);L(g,'#edfaff',x,.1,z,.84,.42,.94)}
  if(i==2){for(let s of [-1,1]){beam(g,'#e88878',[x,0,z],[x+s*.21,h*.58,z],.17);beam(g,'#ffb888',[x+s*.21,h*.58,z],[x+s*.28,h*.82,z],.123);O(g,accent,x+s*.28,h*.84,z,.146,.19,.146)}
  O(g,'#499b8e',x+.31,h*.32,z+.16,.39,h*.85,.19).rotation.z=-.42}
  if(i==3){C(g,stone,x,h*.46,z,.56,h*.92,.56);B(g,'#ffbd68',x,h*.96,z,.64,.16,.65);K(g,warm,x,h+.33,z,.27,.68,.28)}
 }
 // Dalles, corniches et voûte
 B(p,deep,0,-.28,0,15,.53,12)
 for(let a=-5;a<=5;a++)for(let b=-4;b<=4;b++){
  let u=a*1.16,v=b*1.16
  B(p,(a*a+b*7)%4?rock:tile,u,-.091,v,1.144,.18,1.144)
  if(Math.abs(a)<=3&&Math.abs(b)<=3){
   for(let n=0;n<3;n++)L(p,(a*a+b*7)%4?tile:rock,u+.39*Math.sin(18*a+2*n),.003,v+.39*Math.cos(b+7*n),.07+n*.029,.009,.057)
   if(Math.abs(a)==3&&b%2==0)B(p,stone,u,.006,v,.3,.018,.3).rotation.y=.785
  }
  if(Math.abs(a)>3&&j!=3)B(p,i==2?'#217b8a':tile,u,.006,v,1.12,.025,1.12)}
 for(let s of [-1,1]){
  B(p,stone,s*4.04,.024,0,.16,.08,10.36)
  B(p,light,s*3.86,.015,0,.044,.038,10.21)
  for(let l=-4;l<=4;l++)B(p,stone,s*3.58,.023,l*1.12,.18,.033,.18).rotation.y=.785
  for(let k=0;k<8;k++){let z=-4.41+k*1.3,h=1.42+.73*Math.sin(1.7*k+s)
   if(!(j==0&&s==1&&Math.abs(z)<1.9))garden(p,5.08*s,z,h,k)
   L(p,tile,s*5.87,.24,z,1.39,.86,1.68)}
  for(let z of [-3.88,3.98]){B(p,stone,s*4.76,.41,z,1.16,.84,1.17);lamp(p,s*4.76,.92,z)}
  B(walls,deep,s*6.38,2.95,0,.41,6.6,12)
  for(let l=-2;l<3;l++){B(walls,rock,s*6.1,2.6,l*2.35,.49,5.83,2.15);B(walls,stone,s*5.89,2.51,l*2.35+1.14,.36,5.66,.26)}
 }
 B(walls,deep,0,6.16,0,14,.37,13)
 B(rear,rock,0,2.82,5.86,14,6.33,.47)
 B(rear,deep,0,1.63,5.55,3.04,3.53,.145)
 for(let s of [-1,1]){B(rear,stone,s*1.62,1.68,5.46,.33,3.53,.52);lamp(rear,2.05*s,1.51,5.31)}
 B(rear,stone,0,3.38,5.41,3.62,.36,.53)
 B(p,deep,0,2.76,-5.64,14,6.44,.68)
 for(let l=-5;l<=5;l++){
  let x=l*1.15
  for(let k=0;k<6;k++)B(p,(k+l)%4?rock:tile,x,k*.95+.46,-5.28,1.13,.91,.38)
  if(Math.abs(l)>1){K(p,tile,x,5.49,-4.75,.71,1.12+Math.sin(l)*.85,.79).rotation.z=Math.PI
   garden(p,x,-4.56,1.63+.82*Math.cos(l*4),Math.abs(l))}
 }
 for(let s of [-1,1]){
  let x=2.27*s
  B(p,deep,x,2.39,-4.85,.91,4.78,.93)
  for(let n=0;n<5;n++)B(p,n%2?stone:tile,x,.51+n*.83,-4.69,.75,.79,.88)
  for(let y of [.28,3.98,4.36])B(p,gold,x,y,-4.73,1.02,.12,1.09)
  lamp(p,x,1.64,-4.04)
  B(p,deep,s*3.56,2.78,-4.88,1.5,3.72,.22)
  B(p,stone,s*3.56,2.77,-4.74,1.28,3.5,.1)
  B(p,gold,s*3.56,4.57,-4.68,1.69,.11,.14)
  glyph(p,s*3.56,3.16,-4.63,.93)
  for(let l=-1;l<=1;l++)B(p,glow,s*3.56+l*.27,1.94,-4.64,.072,l?.41:.84,.05)
 }
 let portal=group(root,0,0,-4.58)
 B(portal,deep,0,1.26,0,3.36,2.51,.3)
 O(portal,deep,0,2.42,0,3.38,3.4,.31)
 for(let k=0;k<13;k++){let t=Math.PI*(k+.5)/13
  B(portal,k%2?tile:stone,1.83*Math.cos(t),2.37+1.83*Math.sin(t),.1,.46,.441,.78).rotation.z=t
  B(portal,k%2?warm:glow,1.85*Math.cos(t),2.37+1.85*Math.sin(t),.5,.108,.13,.06).rotation.z=t+.785}
 for(let s of [-1,1])B(portal,stone,s*1.8,1.19,.1,.35,2.42,.78)
 batch(portal)
 for(let k=-3;k<=3;k++)B(bars,stone,k*.441,1.34,-4.25,.126,2.73,.21)
 for(let y of [.63,2.26])B(bars,gold,0,y,-4.22,3.2,.12,.16)
 O(bars,rock,0,1.49,-4.08,1.25,1.25,.31);glyph(bars,0,1.48,-3.87,.84,warm)
 batch(bars)
 let whirl=group(root,0,2.03,-4.19)
 hoop(whirl,glow,0,0,0,1.24,.058);hoop(whirl,gold,0,0,0,1.41,.039)
 for(let k=0;k<12;k++){let a=k*Math.PI/6;B(whirl,k%3?glow:warm,1.39*Math.sin(a),1.39*Math.cos(a),.04,.15,.15,.09).rotation.z=.785-a}
 glyph(p,0,2.03,-4.22,1.24)
 for(let k=0;k<3;k++)for(let s of [-1,1])B(p,glow,s*.14,.028,3.86+.25*k,.08,.037,.39).rotation.y=-s*.94
 B(p,stone,0,.023,4.86,2.67,.08,.31)
 spot(0,4.31,j==0?'Sortir du sanctuaire':j==2?'Retour à l’épreuve':'Retour à l’entrée',()=>j==0?leave():change21(j==2?1:0,true),1.21)
 function base(g,r){disc(g,deep,0,.1,0,r,.2);disc(g,stone,0,.23,0,r*.91,.15);disc(g,gold,0,.31,0,r*.84,.054)}
 let door=spot(0,-3.47,'',door21,1.47,portal)
 let crack,mask
 if(j==0){
  let book=group(root,-2.87,0,-.84)
  base(book,.78);C(book,tile,0,.71,0,.77,.89,.77);B(book,gold,0,1.18,0,1.37,.11,.98)
  for(let s of [-1,1]){
   let page=group(book,s*.32,1.29,0);page.rotation.z=s*.19
   B(page,cream,0,0,0,.63,.1,.83)
   for(let l=-2;l<=2;l++)B(page,wood,0,.053,l*.121,.41,.026,.032)}
  glyph(book,0,1.99,0,.72);batch(book)
  spot(-2.87,-.84,'Lire le grimoire',clue21,1.74,book,1.02)
  let panel=group(root,4.65,0,-.14)
  B(panel,deep,.55,1.37,0,.72,2.72,2.5)
  for(let s of [-1,1])B(panel,tile,.26,1.23,s*1.19,.8,2.51,.36)
  B(panel,stone,.34,2.53,0,.8,.41,2.63)
  for(let n=0;n<3;n++)B(panel,glow,-.22,.056,n*.36-.36,.79,.06,.062)
  batch(panel)
  for(let n=0;n<3;n++)L(secret,stone,4.68,1.14,.72*n-.86,1.37,2.56,1.43)
  for(let n=0;n<4;n++)beam(secret,glow,[4.09,.22+n*.44,-.16+n%2*.31],[4.09,.66+n*.44,.15-n%2*.31],.058)
  for(let k=0;k<4;k++)B(secret,warm,3.96,2.3,-.13,.076,.57,.066).rotation.x=.785*k
  batch(secret)
  crack=spot(4.04,-.14,'',secret21,1.78,panel)
  let floor=group(root);hoop(floor,glow,0,.032,0,1.59,.033,true);hoop(floor,stone,0,.032,0,1.84,.063,true)
  for(let k=0;k<8;k++){let n=group(p);n.rotation.y=k*.785;B(n,stone,0,.028,1,.28,.036,.28).rotation.y=.785;B(n,light,0,.028,.62,.043,.039,.41)}
 }
 if(j==1){
  for(let k=0;k<3;k++){
   let x=(k-1)*2.87,z=k==1?.84:-.53,obj=group(root,x,0,z),device=group(obj)
   base(obj,.83)
   let halo=hoop(obj,glow,0,.044,0,.964,.042,true)
   if(i==0){mushroom(device,0,.32,0,[1.78,.85,1.32][k],['#bd71e5','#f18ab9','#f2a74f'][k])}
   if(i==1){for(let s of [-1,1])K(device,stone,s*.41,.71,0,.33,.83,.41).rotation.z=-s*.49
    let h=k==1?.73:1.28
    for(let s of [-1,1])K(device,k==1?'#8fbdff':'#58d8f6',0,1.34+s*h*.245,0,.92,h*.53,.92).rotation.z=s>0?0:Math.PI}
   if(i==2){
    C(device,stone,0,.89,0,.71,1.03,.66);hoop(device,k==2?red:gold,0,1.19,.33,.58,.075)
    for(let t=0;t<3;t++)B(device,gold,0,1.19,.33,.097,1.13,.072).rotation.z=t*1.047
    O(device,rock,0,1.19,.37,.31,.31,.14)
    for(let t=0;t<3-k;t++)O(device,glow,(t-1+k*.5)*.24,2.03,0,.16,.16,.16)
   }
   if(i==3){
    C(obj,stone,0,.78,0,.48,1,.48);O(obj,'#583244',0,1.43,0,1.32,1.32,.2)
    hoop(obj,gold,0,1.43,.1,.68,.061)
    device.position.set(0,1.43,.2)
    B(device,warm,0,-.11,0,.122,.69,.07);K(device,warm,0,.31,0,.451,.42,.096)
   }
   let lit=group(obj)
   for(let n=0;n<3;n++)O(lit,glow,(n-1)*.27,2.26+.2*(n%2),0,.097,.097,.097)
   if(i==3)beam(lit,warm,[0,1.55,0],[-x,3.95,-4.08-z],.055)
   controls.push({device,halo,lit})
   spot(x,z,instruments21[i][k],()=>action21(k),1.74,obj,1.05)
  }
  if(i==2)for(let k=0;k<5;k++){B(p,rock,(k-2)*.63,3.16,-3.99,.58,.68,.34);let pool=B(root,glow,(k-2)*.63,3.16,-3.78,.43,.53,.06);animated.push(pool)}
  if(i==3)O(p,warm,0,3.95,-4.03,.48,.48,.16)
 }
 if(j>=2){
  let floor=group(root)
  for(let r of [2.26,2.68,3.48])hoop(floor,r==2.68?glow:stone,0,.045,-.66,r,.04,true)
  for(let n=0;n<16;n++){let a=group(p,0,0,-.66);a.rotation.y=n*Math.PI/8
   B(a,n%2?stone:light,0,.03,3.05,.34,.058,.34).rotation.y=.785}
  for(let s of [-1,1])for(let n=0;n<3;n++)garden(p,s*(2.49+n*.47),-2.37+n*.66,1.29+n*.48,n)
  door.x=0;door.z=-1.24;door.r=2.42
  disc(p,deep,0,.071,-1.24,1.63,.142);disc(p,stone,0,.179,-1.24,1.49,.08);disc(p,rock,0,.24,-1.24,1.33,.06)
  hoop(floor,warm,0,.28,-1.24,1.36,.041,true)
  solid.push([0,-1.24,1.67])
  if(j==2){
   guardian=pet(root,guardians[i]);guardian.position.set(0,.29,-1.24);door.obj=guardian
  }else{
   chest.position.set(0,.28,-1.24);B(chest,wood,0,.49,0,1.86,.96,1.05);B(chest,gold,0,.81,0,1.92,.14,1.12)
   for(let s of [-1,1])B(chest,gold,s*.68,.5,0,.13,1.07,1.11)
   B(chest,glow,0,.61,.65,.34,.34,.19).rotation.z=.785
   mask=group(chest,0,.93,-.5);B(mask,wood,0,.126,.51,1.87,.31,1.07)
   for(let s of [-1,1])B(mask,gold,s*.68,.135,.51,.14,.33,1.12)
   for(let k=0;k<18;k++)O(chest,k%3?gold:light,.71*Math.sin(7*k),.99,.39*Math.cos(k),.22,.14,.21)
   door.obj=chest
  }
 }
 // Décors propres aux quatre sanctuaires
 for(let side of [-1,1]){
  if(i==0){
   for(let l=0;l<2;l++){
    let u=side*(4.41+l*.64),v=-3.85+l*.45
    beam(p,wood,[u,0,v],[u-side*.26,3.54,v],.44)
    beam(p,wood,[u-side*.26,3.5,v],[u-side*1.6,4.59,v-.38],.32)
    for(let n=0;n<6;n++){
     let x=u-side*.61*n+.22*l,h=4.81+.4*Math.sin(n+l)
     L(p,n%2?'#376557':'#508351',x,h,v,1.77,1.17,1.63)
     if(n%2==0){beam(p,leaf,[x,h,v],[x,h-1.28,v],.065)
      for(let d=0;d<3;d++)O(p,'#89cd65',x+(d%2?.1:-.1),h-.71-d*.29,v,.28,.41,.13).rotation.z=d%2?-.62:.62
      O(p,accent,x,h-1.44,v,.2,.26,.18)}
    }
   }
  }
  if(i==1)for(let l=0;l<5;l++){
   let x=side*(2.87+.62*l),v=-3.33-.58*Math.cos(l)
   K(p,l%2?'#79c8df':'#8dbde9',x,5.25,v,.54,1.77+Math.sin(l*7),.48).rotation.z=Math.PI
   L(p,'#d7f6fc',x,5.83,v,1.36,.62,1.32)
  }
  if(i==2){
   for(let k=0;k<8;k++){
    let x=side*(4.57+.35*Math.cos(k*11)),v=k*1.21-4.1
    O(p,'#268797',x,.031,v,1.03,.053,1.27)
    for(let l=0;l<3;l++)O(p,'#78dbdd',x+.19*l,.061,v+Math.sin(l*7+k)*.47,.36,.025,.073)
    if(k%2==1)for(let m=0;m<3;m++)O(p,cream,x+m*.18,.12,v+.21*m,.17,.17,.17)
   }
   for(let l=0;l<8;l++){
    let x=side*(1.26+l*.58),h=4.84+.24*Math.cos(l*.81)
    L(p,'#0e5c70',x,h,-4.13,1.35,.86,.54)
    O(p,'#52b2b5',x,h-.28,-4.06,.78,.28,.31)
    O(p,glow,x,h-.39,-3.96,.14,.14,.14)
   }
  }
  if(i==3)for(let l=0;l<4;l++){
   let x=side*5.38,z=-3.2+l*2.35
   C(p,'#bc6740',x,2.4,z,.75,4.8,.75)
   for(let y of [.39,.73,3.82,4.12])C(p,gold,x,y,z,.92,.16,.92)
   B(p,stone,x,4.52,z,1.37,.52,1.41)
   for(let n=0;n<3;n++)B(p,warm,x-side*.41,2.07+n*.44,z,.078,.22,.22).rotation.x=.785
  }
 }
 if(i==3)for(let n=0;n<17;n++){
  let a=group(p,0,2.41,-4.66);a.rotation.z=(n-8)*.16
  K(a,n%2?gold:warm,0,2.59,.01,.28,n%2?1.23:.82,.19)
 }

 batch(p);if(!eco63())try{fusion110.feuillages(p)}catch(e){console.warn(e)}batch(walls);batch(rear);for(let part of [...walls.children,...rear.children])part.castShadow=false
 let dust=new T.InstancedMesh(low,glow,55);dust.frustumCulled=false;root.add(dust)
 return {root,i,j,rear,points,solid,walls,door,bars,whirl,guardian,crack,secret,mask,controls,animated,dust}
}

const guide21=document.createElement('div')
guide21.style.cssText='position:fixed;top:86px;left:15px;z-index:13;max-width:min(235px,23vw);color:#fff3ce;background:#201931eb;border:2px solid #deb473;padding:13px 15px;border-radius:17px;font:15px/1.36 Georgia;box-shadow:0 4px 10px #0003'
guide21.hidden=true;document.body.append(guide21)
function sync21(){
 const {i,j,crack,door,controls,mask,animated}=hall21,p=progress21(i),v=p.value,done=solved21(i)&&!hall21.retry
 door.label=j==0?'Rejoindre l’épreuve':j==1?done?'Entrer chez le gardien':'Lire le sceau':j==2?'Approcher '+names[guardians[i]]:p.loot?'Coffre ouvert':'Ouvrir le coffre'
 if(crack)crack.label=p.secret?'Emprunter le passage':'Examiner la fissure'
 if(mask)mask.rotation.x=p.loot?-1.8:0
 for(let [k,{device,halo,lit}] of controls.entries()){
  let ok=done||(i==0?[1,0,2].indexOf(k)<v:i==1?v&1<<k:i==2?false:(v>>(2*k)&3)==k+1)
  lit.visible=halo.visible=!!ok
  if(i==3)device.rotation.z=((done?0:k+1-(v>>(2*k)&3))*Math.PI/2)+Math.atan2((k-1)*2.87,4)
 }
 animated.forEach((m,k)=>m.visible=k<(done?4:v))
 let hint=j==0?'L’épreuve est derrière la porte du fond. Le grimoire livre un indice.':j==1?(done?'La porte du gardien est ouverte.':['Petit → grand → moyen','Allume les trois cristaux.','Niveau '+v+' / 5 · vise 4 mesures.','Dirige les trois rayons vers le soleil.'][i]):j==2?(S.cool['seal'+i]?'Insigne obtenu ! Reparle au gardien pour le capturer ou sortir.':'Défie le gardien pour gagner son insigne.'):p.loot?'Trésor récupéré !':'Ouvre le coffre de la chambre secrète.'
 guide21.innerHTML='<small style="letter-spacing:2px;color:'+inks[i]+'">'+(j==3?'✧ SECRET':'SALLE '+(j+1)+' / 3')+'</small><br><b style="font-size:18px">'+lore21[i][j]+'</b><div style="margin:5px 0">'+hint+'</div><button id="hint21" style="padding:5px 10px;color:#51351f;background:#ffe5af;font-weight:bold">Indice</button> <button id="back21" style="padding:5px 10px;color:#51351f;background:#ffe5af;font-weight:bold">'+(j?'Retour':'Sortir')+'</button>'
 if(j==1&&solved21(i)){
 let retry=document.createElement('button');retry.style.cssText=$('hint21').style.cssText+';margin-top:5px'
 retry.textContent=hall21.retry?'Garder le passage ouvert':'Rejouer l’épreuve'
 retry.onclick=()=>{hall21.retry=!hall21.retry;if(hall21.retry)p.value=0;sync21()}
 guide21.append(retry)}
 $('hint21').onclick=clue21;$('back21').onclick=()=>hall21.points[0].fn()
}
function change21(j,back=false){
 let i=room-13,id=i*4+j
 if(hall21){hall21.root.visible=false;iris20(room)}$('toast').hidden=true
 if(!chambers21.has(id))chambers21.set(id,build21(i,j))
 hall21=chambers21.get(id);hall21.retry=false;indoor=hall21.root;indoor.visible=true;target=null;near=null;keys={};jy=vy=0
 yaw=0;pitch=-.04;zoom=6.75;resize();pos.set(0,0,back?-1.42:2.89)
 hero.rotation.y=back?0:Math.PI;follow();sync21();barUpdate();nearby();tracker.hidden=true
 hall21.bars.position.y=0;hall21.secret.position.y=progress21(i).secret?-3:0
 save()
}
function click21(ray,p){
 let q=null,best=Infinity
 for(let a of hall21.points){
  let d=a.obj&&ray.intersectObject(a.obj,true)[0]?.distance
  if(a===hall21.crack&&!progress21(hall21.i).secret)d=ray.intersectObject(hall21.secret,true)[0]?.distance??d
  if(d!=null&&d<best){q=a;best=d}
 }
 if(!q&&p)q=hall21.points.find(o=>dist(o.x,o.z,p.x,p.z)<1.17)
 if(q)return go(q.x,q.z,q)
 if(p&&free(p.x,p.z))go(p.x,p.z)
}
function scene21(dt){
 guide21.hidden=!hall21||!!battle||!$('veil').hidden
 if(!hall21)return
 let {i,j,bars,whirl,guardian,walls,secret,dust}=hall21,p=progress21(i)
 walls.visible=first&&!battle;hall21.rear.visible=walls.visible&&(!tp||Math.cos(yaw)<.45)
 let shut=j==1&&(!solved21(i)||hall21.retry)
 bars.position.y+=((shut?0:4.7)-bars.position.y)*Math.min(1,dt*4.6)
 bars.visible=j==1&&bars.position.y<4.2
 whirl.visible=!shut;whirl.rotation.z=tick*.27
 secret.position.y+=((p.secret?-3.2:0)-secret.position.y)*Math.min(1,dt*5)
 secret.visible=secret.position.y> -3
 if(guardian){guardian.visible=!battle;guardian.position.y=.35+.095*Math.sin(2*tick);guardian.rotation.y=.27*Math.sin(tick);motion(guardian,guardians[i],tick,1.93)}
 for(let n=0;n<55;n++){
 let t=(n*.683+tick*.103)%1
 dummy.position.set(5.2*Math.sin(n*2.85+tick*.13),.2+4.4*(i==1?1-t:t),4.3*Math.sin(n*1.72))
 dummy.scale.setScalar(.016+.064*Math.sin(t*Math.PI));dummy.updateMatrix();dust.setMatrixAt(n,dummy.matrix)}
 dust.instanceMatrix.needsUpdate=true
}
function mood21(){
 let i=hall21.i
 scene.background.set(palettes21[i][0])
 sun.color.set(['#ffce98','#f5fbff','#ffe4ab','#ffe4ae'][i]);sky.color.set(['#d0a6ff','#c4faff','#a3fff7','#ffd989'][i])
 sun.intensity=1.7;sky.intensity=1.9
}


function camera21(){
 let dx=Math.sin(yaw),dz=-Math.cos(yaw),d=clamp(tpDist,3.5,5)
 let x=clamp(pos.x-d*dx,-5.51,5.51),z=clamp(pos.z-d*dz,-3.87,dz<-.45?9.5:5.09)
 let near=dist(x,z,pos.x,pos.z)
 eye.position.set(x,clamp(1.63+.48*near-Math.sin(pitch)*1.85+pos.y,1.1,5.4),z)
 eye.lookAt(pos.x+dx*1.38,pos.y+1.53+Math.sin(pitch)*1.6,pos.z+dz*1.38)
 hero.visible=near>1.18
}

// 0.23 • première journée, carnet, récompenses et amitiés
const unit23={Baies:8,Bois:8,Poisson:18,Carotte:12,Cristal:30}
function reward23(k,n){return Math.max(20,Math.round(unit23[k]*n/5)*5)}
const bonds23=[
{recipe:['Tarte de Lise','Baies','Graine',30],piece:'Étagère à confitures',
a:['Tu as un moment ? Je viens de sortir les pots du feu.','Ma grand-mère disait qu’une confiture se réussit à deux. Tiens, je te confie sa recette de tarte.'],
b:['J’ai gardé le premier pot de chaque fournée où tu m’as aidé.','Ils sont à toi, avec l’étagère. Pense à moi au petit déjeuner !']},
{recipe:['Brochette du ponton','Poisson','Bois',30],piece:'Barque miniature',
a:['Assieds-toi, le lac est calme ce soir.','Quand je répare tard, je fais griller ça sur la berge. Je ne montre la recette à personne, d’habitude.'],
b:['J’ai taillé quelque chose dans les chutes de la nouvelle barque.','Elle ne flottera sur aucun lac, mais elle tiendra bien chez toi.']},
{recipe:['Velouté de Mina','Carotte','Graine',40],piece:'Présentoir à gâteaux',
a:['Chut… le café est fermé, on a la salle pour nous.','Goûte ce velouté. S’il te plaît, je te l’apprends.'],
b:['C’est le premier présentoir que j’ai acheté pour le café.','Il te revient : sans toi, plus d’une tarte aurait manqué de fruits.']},
{recipe:['Galette d’Alba','Baies','Bois',35],piece:'Lapin en peluche',
a:['Regarde, le petit dernier mange enfin dans la main.','Pour fêter ça, je t’apprends ma galette au feu de bois.'],
b:['J’ai cousu ça pendant les soirées d’hiver.','Il a les oreilles de travers, comme mon préféré. Prends-en soin !']},
{recipe:['Sirop de cristal','Cristal','Baies',99],piece:'Lanterne de cristal',
a:['Approche, regarde la lumière traverser cette pierre.','Les anciens en tiraient un sirop. Une cuillère remet tout le monde sur pied.'],
b:['J’ai enfin réussi à tailler une pierre qui garde la lumière.','Je voulais qu’elle soit chez quelqu’un qui compte. C’est chez toi.']}]
const base23=designs.length
designs.push(...bonds23.map(v=>v.piece))
const piece0=piece;piece=function(g,id,t){if(id<base23)return piece0(g,id,t)
const b=(c,x,y,z,w,h,d)=>B(g,c,x,y,z,w,h,d),o=(c,x,y,z,w,h,d)=>O(g,c,x,y,z,w,h,d),c=(k,x,y,z,w,h,d)=>C(g,k,x,y,z,w,h,d),n=id-base23
if(n==0){for(let s of [-1,1])b(wood,s*.48,.65,0,.1,1.3,.4);for(let y of [.3,.78,1.26]){b(wood,0,y,0,1.05,.08,.45);for(let k of [-1,0,1]){c(k?red:'#8a4fa0',k*.28,y+.17,0,.2,.26,.2);c(cream,k*.28,y+.32,0,.22,.06,.22)}}}
if(n==1){c(wood,0,.3,0,.12,.6,.12);b(wood,0,.06,0,.6,.1,.35);o('#b5713d',0,.7,0,1,.34,.46);b(cream,0,.86,0,.7,.04,.28);c(wood,0,1.17,0,.05,.65,.05);b(white,.17,1.22,0,.32,.4,.03);b(red,.09,1.47,0,.16,.09,.04)}
if(n==2){c(wood,0,.5,0,.1,1,.1);c(wood,0,.04,0,.5,.08,.5);for(let [y,w] of [[.55,.9],[.98,.62]]){c(white,0,y,0,w,.05,w);for(let k=0;k<4;k++){let a=k*1.57+y,r=w*.3;c('#f2c27b',r*Math.cos(a),y+.09,r*Math.sin(a),.18,.12,.18);o(red,r*Math.cos(a),y+.19,r*Math.sin(a),.09,.09,.09)}}}
if(n==3){o(cream,0,.36,0,.7,.7,.6);o(cream,0,.86,.04,.55,.5,.5);for(let s of [-1,1]){let e=o(cream,s*.16,1.27,0,.15,.52,.1);e.rotation.z=s<0?.12:-.55;o(cream,s*.22,.12,.25,.24,.18,.3);o(dark,s*.11,.91,.28,.06,.08,.05)}o('#f18977',0,.82,.29,.08,.06,.05);b(red,0,.63,.26,.3,.09,.08)}
if(n==4){c(wood,0,.08,0,.55,.14,.55);c(gold,0,.55,0,.08,.9,.08);c(gold,0,1.02,0,.45,.08,.45);o('#9ff1f4',0,1.34,0,.34,.58,.34);for(let s of [-1,1])for(let q of [-1,1])c(gold,s*.17,1.34,q*.17,.04,.6,.04);K(g,gold,0,1.8,0,.55,.3,.55)}}
layout=function(){let act=(j,fn)=>()=>{fn(S.decor[j]);furniture();save();layout()}
let owned=i=>i<base23||(S.bond?.[i-base23]||0)>1
show('Mes meubles','<p>Choisis un meuble puis clique au sol. Laisse libres la porte et le passage central.</p>'+designs.map((v,i)=>owned(i)?btn((i<base23?'':'♥ ')+v,()=>{let j=i<base23?-1:S.decor.findIndex(d=>d[0]==i);place(i,j)}):'').join('')+'<p>Meubles placés</p>'+S.decor.map(([id],j)=>'<div class=row><b>'+designs[id]+'</b><span>'+btn('Déplacer',()=>place(id,j))+btn('Tourner',act(j,v=>v[3]=((v[3]||0)+1)%4))+btn('Couleur',act(j,v=>v[4]=((v[4]||0)+1)%7))+btn('Ranger',act(j,()=>S.decor.splice(j,1)))+'</span></div>').join(''))}
const talk1=talk;talk=function(i){S.bond??={};let f=S.friends[i]||0,lvl=S.bond[i]||0
if(lvl<2&&f>=(lvl?100:50)){let v=bonds23[i];S.bond[i]=lvl+1;save();note(880,.6)
return show(jobs[i][0]+' · ♥ '+f,(lvl?v.b:v.a).map(t=>'<p>'+t+'</p>').join('')+'<p><b>'+(lvl?'Meuble reçu : '+v.piece+'</b><br><small>À installer depuis l’aménagement de ta maison.':'Recette apprise : '+v.recipe[0]+'</b><br><small>Disponible quand tu cuisines.')+'</small></p>'+btn('Merci !',()=>talk(i),'green'))}
talk1(i)
if(!S.guide)$('panel').insertAdjacentHTML('beforeend','<p><small>'+(lvl>1?'Vous êtes inséparables.':'À ♥ '+(lvl?'100 : un meuble unique':'50 : une recette')+'. Quête : +25 ♥ · baie offerte : +20 ♥.')+'</small></p>')}
// première journée
const guide23=['Va parler à Lise et accepte sa demande.','Cueille des baies dans les buissons à fruits rouges.','Rapporte les baies à Lise.','Va pêcher un poisson au ponton.']
function step23(){if(S.quests[0]==2)S.guideLise=true;if(!S.guideLise)return !S.quests[0]?0:count27(jobs[0][1])<jobs[0][2]?1:2;return S.fished?4:3}
function go23(n){if(n===0||n===2)return cherche61(0);let near_=l=>items.filter(q=>(q.label==l||l==='Cueillir'&&q.label.startsWith('Cueillir · '))&&!(q.rid&&S.cool[q.rid]>S.clock)).sort((a,b)=>dist(a.x,a.z,pos.x,pos.z)-dist(b.x,b.z,pos.x,pos.z))[0]
let q=near_(n==3?'Ponton':n==1?'Cueillir':jobs[0][0]);if(!q)return msg('Les buissons repoussent, patiente un instant.');if(room>=0)leave();go(q.x,q.z,q)}
const card23=document.createElement('div');card23.id='guide38';card23.style.cssText='position:fixed;left:12px;top:90px;max-width:min(230px,calc(100vw - 148px));background:#fff9e9f2;color:#26483a;border:2px solid #d9994e;border-radius:14px;padding:9px 12px;font-size:13px;line-height:1.5;display:none';$('hud').append(card23)
let shown23=''
card23.style.display='none'
// 0.95 · N'afficher que ce qui se voit : la brume cache le lointain, et un détail de quelques pixels n'apporte rien.
let vus95=null,pause95=0,tout95=true
function recense95(){
 vus95=[];let evite=new Set([actors,...animals.map(m=>m.root)]),M=new T.Matrix4(),sp=new T.Sphere(),e=new T.Vector3()
 let va=o=>{
  if(evite.has(o))return
  if(o.isMesh){
   if(o.isInstancedMesh){
    if(o.castShadow){let g=0;for(let i=0;i<o.count&&g<.24;i++){o.getMatrixAt(i,M);let m=M.elements;g=Math.max(g,Math.hypot(m[0],m[1],m[2]),Math.hypot(m[4],m[5],m[6]),Math.hypot(m[8],m[9],m[10]))}if(g<.24)o.castShadow=false}
   }
   if(o.frustumCulled){
    if(o.isInstancedMesh){if(!o.boundingSphere)o.computeBoundingSphere();sp.copy(o.boundingSphere)}else{if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();sp.copy(o.geometry.boundingSphere)}
    sp.applyMatrix4(o.matrixWorld);if(Number.isFinite(sp.radius)&&sp.radius<30)vus95.push({o,x:sp.center.x,y:sp.center.y,z:sp.center.z,r:sp.radius,on:true})
   }
  }
  for(let c of o.children)va(c)
 }
 world.updateMatrixWorld(true);va(world)
}
function tri95(dt){
 if((pause95-=dt)>0||intro||!S.name)return
 pause95=.22
 let actif=first&&room<0&&!battle&&!flight18&&!run17&&!hall21&&!document.body.classList.contains('taking39')
 if(!actif){if(!tout95){tout95=true;for(let v of vus95)if(!v.on){v.on=true;v.o.layers.enable(0)}}return}
 if(!vus95)recense95()
 tout95=false;let {x,y,z}=eye.position,loin=eco63()?40:54,seuil=eco63()?.013:.0075
 for(let v of vus95){
  let d=Math.max(.1,Math.hypot(v.x-x,v.y-y,v.z-z)),on=d-v.r<loin&&(v.r>d||v.r/d>seuil)
  if(on!==v.on){v.on=on;on?v.o.layers.enable(0):v.o.layers.disable(0)}
 }
}
// 0.93 · Un seul objectif à la fois, du tutoriel jusqu'au dernier chapitre.
let aussi93=[],depart93=null,vuBut93='',plie93=false
const etapes93=[
 ['Fais tes premiers pas','Avance avec <kbd>Z</kbd><kbd>Q</kbd><kbd>S</kbd><kbd>D</kbd> ou clique au sol. La souris tourne la vue, <kbd>Tab</kbd> rend le curseur.'],
 ['Rencontre Lise','Elle a besoin d’un coup de main. Suis la flèche dorée, puis appuie sur <kbd>E</kbd> pour lui parler.'],
 ['Cueille des baies','Il t’en faut quelques-unes de plus. Approche un buisson chargé de fruits et appuie sur <kbd>E</kbd>.'],
 ['Retourne voir Lise','Appuie sur <kbd>E</kbd> devant elle pour lui donner les baies.'],
 ['Capture une créature','Approche une créature sauvage et appuie sur <kbd>E</kbd>. Fatigue-la, puis lance un cocon.']
]
function etape93(){
 if(!S.tuto93)return 0
 if(S.quests[0]===2)S.guideLise=true
 if(!S.guideLise)return !S.quests[0]?1:count27(jobs[0][1])<jobs[0][2]?2:3
 return S.caught?5:4
}
// Première capture : la créature ne peut pas être mise K.O. par accident tant qu'il reste un cocon.
const premiere93=b=>S.guide&&!S.caught&&!b.boss&&!b.friendly&&S.bag.Cocon>0
// Pour les deux premières captures, une créature qui n'a pas l'avantage sur le compagnon passe devant.
function sauvage93(){
 let a=S.team[0],loin=w=>dist(w.x,w.z,pos.x,pos.z)+(S.caught<2&&mult(w,a)>1?15:0)
 return walkers.filter(w=>!w.npc&&w.obj.visible&&!(w.until>tick)).sort((u,v)=>loin(u)-loin(v))[0]
}
function vers93(){let w=sauvage93();return w?go(w.x,w.z,w):msg('Les créatures reviennent bientôt.')}
const lieu93=c=>typeof c[5]==='string'?items.find(q=>q.label===c[5]):items[c[5]]
// 2.7.9 · Le potager et les commandes changent d'étape en route : la carte dit toujours quoi faire maintenant.
const objet114=items=>items.sort((a,b)=>dist(a.x,a.z,pos.x,pos.z)-dist(b.x,b.z,pos.x,pos.z))[0]
// Endroit le plus proche où trouver une ressource, encore disponible aujourd'hui.
function source114(k){
 let jamais=n=>S.cool[n.daily||'wood59:'+n.x+':'+n.z]!==day()+1
 if(k==='Bois')return objet114(tools59.nodes.filter(n=>n.label==='Couper une branche'&&jamais(n)))
 if(k==='Morille'||k==='Menthe')return objet114(tools59.nodes.filter(n=>n.herbe89===k&&jamais(n)))
 if(k==='Cristal')return objet114(tools59.nodes.filter(n=>n.kind===3&&S.cool['mine59:'+n.mine114]!==day()+1))
 if(k==='Poisson')return objet114(items.filter(q=>q.label==='Ponton'))
 if(k==='Carotte')return items.find(q=>q.label==='Potager')
}
// Y va, avec le bon outil déjà en main.
function mener114(k){
 let q=source114(k);if(!q)return msg('Il n’y en a plus aujourd’hui. Reviens demain.')
 closeUI();if(room>=0)leave()
 if(k==='Bois')tools59.equip(1);else if(k==='Cristal')tools59.equip(3);else tools59.equip(0)
 go(q.x,q.z,{x:q.x,z:q.z,r:q.r-.12,label:q.label,fn:k==='Carotte'||k==='Poisson'?q.fn:()=>{}})
}
const ou114={
 Bois:'Équipe la hache avec <kbd>O</kbd>, puis coupe une branche sur un arbre avec <kbd>E</kbd>.',
 Morille:'Elles poussent au bord des chemins. Cueille-les avec <kbd>E</kbd>.',
 Carotte:'Sème, arrose et récolte au potager, à l’ouest du village.',
 Poisson:'Lance ta ligne depuis un ponton.'
}
// Entre dans un bâtiment, ou va au comptoir si on y est déjà.
function comptoir114(n){
 if(room===n)return go(0,-1,itemIn(0,-1,actions[n],service,2))
 if(room>=0)leave();let e=items[n];go(e.x,e.z,e)
}
const fatigue114=()=>{let t=S.team,v=t.reduce((n,a)=>n+a.hp,0),m=t.reduce((n,a)=>n+max(a),0);return v<m*.6}
const soin114=()=>({texte:room===1?'Avance jusqu’au comptoir pour soigner ton équipe.':'Ton équipe est fatiguée. Passe d’abord au centre de soins, c’est gratuit.',lieu:items[1],aller:()=>comptoir114(1)})
// Le sanctuaire déjà ouvert, sinon le parcours le plus court.
const sanctuaire114=()=>{let l=[0,1,2,3].filter(i=>!S.cool['seal'+i]);return l.find(solved21)??l.find(unlocked17)??l[0]}
function pas114(q){
 if(q.i===4){
  if(fatigue114())return soin114()
  return {texte:room===6?'Avance jusqu’au comptoir et défie la championne.':q.c[1],lieu:items[6],aller:()=>comptoir114(6)}
 }
 if(q.i===5){
  let vues=new Set(observees114().map(Number)),ile=isle18(pos.x,pos.z),d=w=>dist(w.x,w.z,pos.x,pos.z)
  let w=walkers.filter(w=>!w.npc&&w.obj.visible&&!(w.until>tick)&&!vues.has(w.i)&&isle18(w.x,w.z)===ile).sort((a,b)=>d(a)-d(b))[0]
  if(!w)return {texte:'Aucune espèce nouvelle dans les parages. D’autres sortent la nuit ou sous la pluie.'}
  return {texte:q.c[1],lieu:w.obj.position,aller:()=>{if(room>=0)leave();go(w.x,w.z,w)}}
 }
 if(q.i===6){
  let i=sanctuaire114(),e=shrines[i];if(!e)return null
  if(fatigue114())return soin114()
  return {texte:'<strong class="cmd114">'+sanctuaries[i]+'</strong> <span>'+(solved21(i)?'La porte du gardien est ouverte. Va le défier.':unlocked17(i)?'Le passage est ouvert. Entre, résous l’épreuve et bats le gardien.':'Rejoins son portail et saute de poteau en poteau pour ouvrir le passage.')+'</span>',lieu:e,aller:()=>{if(room>=0)leave();go(e.x,e.z,e)}}
 }
 if(q.i===2){
  let p=field37().plots.filter(p=>p&&!p.id),mur=p.filter(p=>p.end<=S.clock).length,sec=p.some(p=>p.end>S.clock&&!p.wet),reste=q.t-q.v
  if(mur)return {texte:'C’est mûr ! Ouvre le potager et récolte tes carottes.'}
  if(sec)return {texte:'Arrose tes semis, ils pousseront bien plus vite.'}
  if(p.length>=reste)return {texte:'Tes carottes poussent. Reste dans le coin, elles seront mûres dans quelques secondes.'}
  if(!S.bag.Graine)return {texte:'Il te faut des graines. L’onglet Marché du potager en vend.'}
  return {texte:p.length?'Sème encore des carottes pour en récolter trois.':q.v?'Continue : sème, arrose et récolte encore quelques carottes.':q.c[1]}
 }
 if(q.i===3){
  let faites=atelier60.data().done,l=atelier60.orders().filter((o,i)=>!faites.includes(i))
  if(!l.length)return {texte:'Tout est livré pour aujourd’hui. De nouvelles commandes arrivent demain matin.'}
  let prete=l.find(o=>(S.bag[o.k]||0)>=o.n)
  if(prete)return {texte:'<strong class="cmd114">'+prete.name+' · <span>'+prete.k+'</span> '+prete.n+' / '+prete.n+'</strong> <span>Tout y est ! Livre la commande à l’atelier.</span>'}
  let o=l.filter(o=>ou114[o.k]&&source114(o.k)).sort((a,b)=>dist(source114(a.k).x,source114(a.k).z,pos.x,pos.z)-dist(source114(b.k).x,source114(b.k).z,pos.x,pos.z))[0]
  if(!o)return null
  return {texte:'<strong class="cmd114">'+o.name+' · <span>'+o.k+'</span> '+(S.bag[o.k]||0)+' / '+o.n+'</strong> <span>'+(o.k==='Bois'&&tools59.outil===1?'Coupe une branche sur un arbre avec <kbd>E</kbd>.':ou114[o.k])+'</span>',lieu:source114(o.k),aller:()=>mener114(o.k)}
 }
}
function aller114(){
 let q=chapitre92();if(!q)return
 let pas=pas114(q);if(pas?.aller)return pas.aller()
 if(room>=0)leave();if(q.i===1)return vers93()
 let e=lieu93(q.c);if(e)go(e.x,e.z,e)
}
function but93(){
 if(S.guide){
  let n=etape93();if(n>4)return null
  let [titre,texte]=etapes93[n]
  if(n===4&&!S.bag.Cocon){titre='Refais le plein de cocons';texte='La boutique du village en vend. Suis le bouton ci-dessous.'}
  return {petit:'PREMIÈRE JOURNÉE · '+(n+1)+' / 5',titre,texte,v:n===2?count27(jobs[0][1]):0,t:n===2?jobs[0][2]:0,bouton:n?'M’y emmener':'',action:()=>{
   if(n===4){if(!S.bag.Cocon){let e=items[2];return go(e.x,e.z,e)}return vers93()}
   go23(n-1)}}
 }
 let h=typeof hist100==='undefined'?null:hist100.but();if(h&&!chapitre92()?.pret)return h
 let q=chapitre92();if(!q)return null
 let pas=q.pret?null:pas114(q)
 return {petit:'CHAPITRE '+(q.i+1)+' / '+chapitres92.length,titre:q.c[0],texte:q.pret?'Bravo, c’est réussi !':pas?.texte||q.c[1],v:q.v,t:q.t,pret:q.pret,bouton:q.pret?'Recevoir ma récompense':q.i===1||pas?.aller||lieu93(q.c)?'M’y emmener':'',action:()=>{if(q.pret)return recompense92();aller114()}}
}
const carte93=document.createElement('section');carte93.id='but93';carte93.setAttribute('aria-live','polite');carte93.hidden=true;$('hud').append(carte93)
const astuce93=document.createElement('div');astuce93.id='astuce93';astuce93.hidden=true;astuce93.setAttribute('role','status');document.body.append(astuce93)
let finAstuce93
function astuce(cle,texte){
 S.vus93??={};if(S.vus93[cle])return
 // Une astuce à la fois : la suivante attend que la première soit partie.
 if(!astuce93.hidden)return void setTimeout(()=>astuce(cle,texte),1500)
 S.vus93[cle]=1
 astuce93.innerHTML='<b>Astuce</b><span>'+texte+'</span>';astuce93.hidden=false;clearTimeout(finAstuce93);finAstuce93=setTimeout(()=>astuce93.hidden=true,8500)
}
const conseils93=[
 [/^Ponton/,'peche','Lance ta ligne avec <kbd>E</kbd>, puis appuie encore sur <kbd>E</kbd> dès que le bouchon plonge.'],
 [/[Pp]otager|Planter|Semis/,'potager','Sème une graine, arrose-la et reviens la récolter. La pluie arrose à ta place.'],
 [/^Coffre/,'coffre','Chaque région cache un coffre. Il ne s’ouvre qu’une seule fois.'],
 [/Centre de soins/,'soins','Les soins sont gratuits. Passe ici quand ton équipe est fatiguée.'],
 [/Crypte|Mine de glace|Caverne|Temple/,'sanctuaire','Réussis le parcours de poteaux pour ouvrir le sanctuaire. Son gardien est coriace !'],
 [/^Abattre/,'arbre','Équipe la hache avec <kbd>O</kbd>. L’arbre repoussera dans quelques jours.']
]
setInterval(()=>{
 if(!S.name||intro){carte93.hidden=true;document.body.classList.remove('debut93');return}
 document.body.classList.toggle('debut93',!!S.guide)
 depart93??=[pos.x,pos.z]
 if(S.guide&&!S.tuto93&&dist(...depart93,pos.x,pos.z)>2.5){S.tuto93=1;save()}
 if(S.guide&&etape93()>4&&!battle&&!cast&&$('veil').hidden&&($('fete92')?.hidden??true)){
  S.guide=false;S.chap92=0;recompense92()
  setTimeout(()=>astuce('hud','De nouveaux boutons sont là : en bas à gauche, tes outils et tes objets. Au bout de la barre, Voyager. <kbd>Échap</kbd> ouvre le menu.'),26000)
 }
 objet91=room<0&&!battle?objectif91():null
 if(astuce93.hidden&&room<0&&!battle&&$('veil').hidden&&($('fete92')?.hidden??true)){
  let a=S.team[0]
  if(S.guide&&S.tuto93&&!S.guideLise&&keys.z)astuce('courir','Maintiens <kbd>Maj</kbd> pour courir.')
  else if(!S.guide&&a.hp<max(a)*.5)astuce('fatigue','Ton compagnon est fatigué. Donne-lui une potion avec <kbd>7</kbd> ou passe au centre de soins, c’est gratuit.')
 }
 let q=but93();carte93.hidden=!q||!!hall21||!!run17||!!flight18
 if(near?.label&&!S.guide)for(let [m,k,t] of conseils93)if(m.test(near.label)){if(k!=='potager'||S.chap92>2)astuce(k,t);break}
 if(!q)return
 let cible=objet91&&room<0?Math.round(dist(objet91.x,objet91.z,pos.x,pos.z)):0
 let cle=JSON.stringify([q.petit,q.titre,q.texte,q.v,q.t,q.bouton,S.guide?0:aussi93.slice(0,4),plie93])
 if(cle!==vuBut93){
  vuBut93=cle
  carte93.innerHTML='<small>'+q.petit+'<em></em></small><b>'+q.titre+'</b><p>'+q.texte+'</p>'+(q.t>1?'<div class="jauge93"><i style="width:'+100*q.v/q.t+'%"></i></div><span class="compte93">'+q.v+' / '+q.t+'</span>':'')+(q.bouton?'<button type="button" class="aller93'+(q.pret?' pret93':'')+'"><span>'+q.bouton+'</span>'+(touch24?'':'<kbd>X</kbd>')+'</button>':'')+(!S.guide&&aussi93.length?'<button type="button" class="plus93" aria-expanded="'+!plie93+'">Aujourd’hui '+(plie93?'▸':'▾')+'</button>'+(plie93?'':'<ul>'+aussi93.slice(0,4).map(l=>'<li>'+l+'</li>').join('')+'</ul>'):'')
  let a=carte93.querySelector('.aller93'),p=carte93.querySelector('.plus93')
  if(a)a.onclick=()=>{if($('veil').hidden&&!battle)but93()?.action()}
  if(p)p.onclick=()=>{plie93=!plie93}
 }
 let em=carte93.querySelector('em'),d=cible>2&&!q.pret?cible+' m':'';if(em.textContent!==d)em.textContent=d
},250)
// La souris guide le regard : X fait la même chose que le bouton de la carte, sans reprendre le curseur.
addEventListener('keydown',e=>{
 if(e.key.toLowerCase()!=='x'||e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.matches?.('input,textarea,select,[contenteditable]'))return
 if(!S.name||intro||battle||cast||placing||rowing48||carte93.hidden||$('hud').hidden||!$('veil').hidden||tools59.busy||document.body.classList.contains('taking39'))return
 let q=but93();if(q?.bouton)q.action()
})
// Flèche dorée au-dessus de l'objectif.
const balise93=new T.Group();balise93.visible=false;scene.add(balise93)
{
 let or=new T.MeshStandardMaterial({color:'#ffc93c',emissive:'#ff9d1e',emissiveIntensity:.75,roughness:.35}),halo=new T.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:.75,depthWrite:false})
 let f=group(balise93);f.name='fleche';let c=mesh(f,new T.ConeGeometry(.5,1,4),or,0,.1,0,.62,.52,.62);c.rotation.x=Math.PI;c.castShadow=false
 let t=mesh(f,new T.BoxGeometry(),or,0,.52,0,.2,.42,.2);t.castShadow=false
 let a=mesh(balise93,new T.RingGeometry(.62,.8,40),halo,0,0,0,1,1,1);a.name='anneau';a.rotation.x=-Math.PI/2;a.castShadow=a.receiveShadow=false
}
function guide93(){
 let q=objet91,v=!!q&&S.name&&!intro&&room<0&&!battle&&!flight18&&!hall21&&!run17&&!cast&&!document.body.classList.contains('taking39')
 if(v){let d=dist(q.x,q.z,pos.x,pos.z);v=d>1.4&&d<70;let y=groundY(q.x,q.z),k=clamp(d/16,1,2.6)
  balise93.position.set(q.x,y,q.z);let [f,a]=balise93.children;f.position.y=2.35+.18*Math.sin(tick*3.4)+(k-1)*.7;f.rotation.y=tick*1.6;f.scale.setScalar(k)
  a.position.y=.13;let p=(tick*.7)%1;a.scale.setScalar(.7+p*.9);a.material.opacity=.75*(1-p)}
 balise93.visible=v
}
// 0.24 • mobile et sauvegarde
function tall24(){return clamp(innerHeight/innerWidth-1,0,1)}
// joystick et saut pour l'épreuve des poteaux
const pad24=document.createElement('button'),knob24=document.createElement('span'),leap24=document.createElement('button')
pad24.setAttribute('aria-label','Se déplacer');leap24.textContent='Sauter'
const round24='position:absolute;bottom:calc(28px + env(safe-area-inset-bottom));border-radius:50%;padding:0;margin:0;touch-action:none;-webkit-touch-callout:none;display:none;'
pad24.style.cssText=round24+'left:22px;width:132px;height:132px;background:#fff9e9b0;border:3px solid #fff'
knob24.style.cssText='position:absolute;left:36px;top:36px;width:54px;height:54px;border-radius:50%;background:#286147;pointer-events:none'
leap24.style.cssText=round24+'right:22px;width:104px;height:104px;background:#286147;color:#fff9de;border:3px solid #fff2ca;font-size:18px'
pad24.append(knob24);board17.append(pad24,leap24);board17.style.touchAction='none'
let grip24=null
function release24(){grip24=null;stick24=null;knob24.style.transform=''}
function steer24(e){if(e.pointerId!==grip24)return;e.stopPropagation()
let b=pad24.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,l=Math.hypot(x,y),k=l>40?40/l:1
knob24.style.transform='translate('+x*k+'px,'+y*k+'px)';stick24=l<10?null:[x,y]}
pad24.onpointerdown=e=>{e.preventDefault();e.stopPropagation();grip24=e.pointerId;pad24.setPointerCapture(e.pointerId);steer24(e)}
pad24.onpointermove=steer24
pad24.onpointerup=pad24.onpointercancel=pad24.onlostpointercapture=e=>{e.stopPropagation();if(e.pointerId===grip24)release24()}
leap24.onpointerdown=e=>{e.preventDefault();e.stopPropagation();jump17()}
function touchUI24(){touch24=true;pad24.style.display=leap24.style.display='block';let h=$('hint17').style;h.bottom='auto';h.top='108px';h.width='max-content';h.maxWidth='92vw'}
if(matchMedia('(pointer:coarse)').matches)touchUI24()
addEventListener('pointerdown',e=>{if(e.pointerType=='touch'&&!touch24)touchUI24()},true)
const start24=start17;start17=function(i){release24();start24(i)}
const end24=end17;end17=function(win){release24();end24(win)}
first=true;$('view').textContent=viewLabel()
welcome()
setInterval(()=>{if(!intro&&S.name&&!battle&&$('veil').hidden)save()},10000);
requestAnimationFrame(loop)














// 0.31 — La vie du bourg
const hoursBy31={2:[8,19],3:[7,22]}
function closed31(i){
 const h=S.clock%1440/60,range=hoursBy31[i]
 return !!range&&(h<range[0]||h>=range[1])
}
function hours31(i){
 const [a,b]=hoursBy31[i],delay=(1440+a*60-S.clock%1440)%1440
 show(places[i]+' · Fermé','<p>Ouvert tous les jours de '+a+' h à '+b+' h.</p>'+btn('Attendre '+a+' h · avancer le temps',()=>{
  closeUI();S.clock+=delay;barUpdate();save()
  if(room===i)service();else enter(i)
 },'green')+btn('Plus tard',closeUI))
}
const shifts31=[0,6,11,13,14,17,19,22]
const schedule31=[
 [9,13,15,16,8,2,9,9],
 [10,14,15,17,11,14,10,10],
 [7,3,3,2,2,16,3,7],
 [7,8,4,13,13,8,7,7],
 [7,5,6,18,6,5,7,7]
]
const residents31=walkers.filter(w=>w.npc)
function shift31(){return shifts31.findLastIndex(h=>h<=S.clock%1440/60)}
function timetable(i,fromJournal=false){
 const names=[...places.slice(0,13),'Jardinage au potager','Au ponton','Discussion à la fontaine','Banc de la fontaine','Banc du pré','Banc du nord']
 show('Journée de '+jobs[i][0],schedule31[i].map((p,j)=>'<div class=row style="'+(j===shift31()?'background:#e2efc4;color:#345533':'')+'">'+shifts31[j]+' h　'+(i===2&&day()%7===0&&j===1?'Marché des Deux Rives':(j===0||j===7)&&i===3?'Chez Alba':p===14?'Pêche au ponton':names[p])+(j===shift31()?'　●':'')+'</div>').join('')+btn('Retour',()=>fromJournal?journal61():talk(i)))
}
function canopy31(w){
 const g=group(w.obj),c=['#df6255','#3ba3be','#ac78cc','#e99a3f','#4da58c'][w.i]
 C(g,wood,.33,1.3,.28,.044,1.44,.044)
 const cap=group(g,.17,1.92,.1)
 cap.rotation.z=-.1
 const fabric=[c,cream].map(color=>new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:.89}))
 for(let j=0;j<10;j++){
  const verts=[],ix=[]
  for(let i=0;i<5;i++)for(let k=0;k<6;k++){
   let u=k/5,r=i/4,a=(j+u)*Math.PI/5,b=Math.sin(u*Math.PI)
   verts.push(Math.cos(a)*r*.85,.35-.37*r*r-.08*b*r**6,Math.sin(a)*r*.85)
   let n=i*6+k;if(i*k)ix.push(n-7,n-6,n,n-7,n,n-1)
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setIndex(ix);geo.computeVertexNormals()
  mesh(cap,geo,fabric[j%2],0,0,0,1,1,1)
  O(cap,gold,.85*Math.cos(j*Math.PI/5),-.02,.85*Math.sin(j*Math.PI/5),.055,.065,.055)
 }
 O(cap,gold,0,.37,0,.11,.14,.11);g.visible=false;return g
}
let pas110=0
const bulles110=[]
function bubble31(text){
 let c=document.createElement('canvas');c.width=512;c.height=100
 const x=c.getContext('2d');x.fillStyle='#fffae7';x.strokeStyle='#815237';x.lineWidth=5;x.beginPath();x.roundRect(4,4,504,78,36);x.fill();x.stroke()
 x.beginPath();x.moveTo(238,78);x.lineTo(256,99);x.lineTo(274,78);x.fill()
 x.fillStyle='#553323';x.font='bold 34px Segoe UI';x.textAlign='center';x.fillText(text,256,55,462)
 let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
 let a=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false}));a.scale.set(3.55,.7,1);a.visible=false;actors.add(a);bulles110.push(a);return a
}

function watering31(w){
 const g=group(w.obj,.37,.53,.52)
 C(g,'#479d93',0,0,0,.36,.33,.36);C(g,cream,0,.145,0,.38,.035,.38)
 C(g,'#469588',0,.015,.24,.085,.38,.085).rotation.x=.98
 C(g,cream,0,.126,.408,.15,.077,.15).rotation.x=.98
 mesh(g,new T.TorusGeometry(.165,.027,6,14),wood,0,.15,0,1,1,1).rotation.y=1.57
 g.visible=false
 w.drops31=Array.from({length:6},()=>O(w.obj,'#82daff',0,0,0,.045,.089,.045))
 return g
}
function yieldSeat31(q){
 for(const w of residents31)if(w.seat31===q){
  w.sit31=0;w.seat31=null;w.obj.position.set(w.x,high(w.x,w.z),w.z);stride(w.obj,0,0)
 }
}
function routine(w,dt){
 const slot=shift31(),shopping=day()%7===0&&w.i===2&&slot===1,p=shopping?19:schedule31[w.i][slot],a=w.obj,b=benches[p-16],wet=S.sky===2&&season()!==3
 if(!w.cover31){w.cover31=canopy31(w);w.can31=watering31(w)}
 let bedtime=slot===7||slot===0,homeAlba=bedtime&&w.i===3
 let key=day()*10+slot
 if(w.slot!==key){
  w.slot=key;w.seat31=null
  let dest=p<13?items[p]:items.find(q=>q.label===(p===13?'Potager':'Ponton'))
  let [x,z]=shopping?[marketX-.84,marketZ+1.01]:b?[b.x,b.z+(b===benches[0]?-.63:.63)]:p===15?[w.i?2.12:.45,2.1]:p===13?[-17,5.5]:[dest.x,dest.z]
  if(p<11){let side=w.i%2?1:-1;for(let off of [side*1.41,-side*1.41,side*.88,-side*.88]){let [u,v]=local(p,off,3.54);if(free(u,v)){x=u;z=v;break}}}
  if(homeAlba){x=20;z=-35}else if(bedtime){x=items[p].x;z=items[p].z}
  if(p===14){x=15.04;z=11.66}
  w.recherche76=trajet76(x,z,.56,w.x,w.z);w.plan=[]
 }
 if(w.recherche76){let r=w.recherche76.next();if(r.done){w.plan=r.value;w.recherche76=null}}
 const route=w.plan
 while(route.length&&dist(...route.at(-1),w.x,w.z)<.003)route.pop()
 const wait=target?.q===w,walking=!wait&&route.length>0,arrived=!w.recherche76&&!route.length&&!wait
 let garden=p===13&&arrived&&!wet&&season()!==3,chat=p===15&&arrived
 if(walking){
  let [x,z]=route.at(-1),dx=x-w.x,dz=z-w.z,k=Math.min(1,1.75*dt/Math.hypot(dx,dz))
  w.x+=k*dx;w.z+=k*dz;turnTo(a,dx,dz,dt)
 }else if(wait)turnTo(a,pos.x-w.x,pos.z-w.z,dt)
 else if(chat){let friend=residents31[1-w.i];turnTo(a,friend.x-w.x,friend.z-w.z,dt)}
 else if(shopping)turnTo(a,marketX-w.x,marketZ-w.z,dt)
 else if(b)turnTo(a,0,b===benches[0]?-1:1,dt)
 else turnTo(a,.28*Math.sin(tick*.64+w.i),garden?-1:1,dt)
 stride(a,dt,walking?1.75:0)
 a.position.set(w.x,high(w.x,w.z),w.z)
 w.seat31=b&&arrived&&sitting!==b&&target?.q!==b&&dist(b.x,b.z,w.x,w.z)<1.5&&dist(b.x,b.z,pos.x,pos.z)>1.95?b:null
 if(b){
  let k=w.sit31=clamp((w.sit31||0)+dt*(w.seat31?2.6:-3.8),0,1)
  if(k){a.position.lerp(b.obj.position,k);a.position.y+=.32*k+.15*Math.sin(k*Math.PI)
   turnTo(a,0,b===benches[0]?-1:1,dt)
   for(let {leg} of a.userData.limbs)leg.rotation.x=-1.42*k}
 }else w.sit31=0
 w.cover31.visible=wet;w.cover31.rotation.z=.023*Math.sin(tick*3+w.i)
 w.can31.visible=garden
 if(wet||garden)a.userData.limbs[1].arm.rotation.x=wet?-1.49:-1.16
 const pour=.5+.5*Math.sin(tick*2)
 if(garden){a.userData.a.rotation.x=.15+.19*pour;w.can31.rotation.x=pour*.86}
 w.drops31.forEach((v,i)=>{v.visible=garden&&pour>.42;if(v.visible){let t=(tick*2+i/6)%1;v.position.set(.37+.05*Math.sin(i),.37-.35*t*t,.88+.27*t)}})
 w.activity31=walking?'marche':shopping?'courses':chat?'discussion':garden?'jardinage':w.seat31?'banc':arrived&&p===14&&!wet?'pêche':arrived&&w.i===4&&p===5&&!wet?'étude':'pause'
 if(bedtime&&arrived){w.activity31='chez soi';a.visible=false}
}

const villageLights31=fronts.slice(0,11).map((a,i)=>{
 let lights=[-1,1].map(s=>{
 let v=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffb34e',depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
 a.add(v);v.position.set(s*1.54,1.51,2.25);v.scale.set(2.94,2.7,1);return v})
 let sign
 if(hoursBy31[i]){
  sign=group(a,0,1.42,2.22)
  B(sign,wood,0,0,0,.95,.42,.056)
  for(let n=0;n<2;n++){
   let c=document.createElement('canvas');c.width=256;c.height=100
   let x=c.getContext('2d');x.fillStyle=n?'#964332':'#27634f';x.fillRect(0,0,256,100);x.font='bold 54px Segoe UI';x.fillStyle=cream;x.textAlign='center';x.fillText(n?'FERMÉ':'OUVERT',128,70)
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   mesh(sign,new T.PlaneGeometry(.88,.345),new T.MeshBasicMaterial({map}),0,0,.03,1,1,1)
  }
 }
 let panes=[]
 if(sign)a.traverse(v=>{if(v.material===mats['#ffdb83']){v.material=v.material.clone();panes.push(v.material)}})
 return {lights,sign,panes}
})
const pollen31=cloud(90,()=>[Math.random()*18-9,Math.random()*3,Math.random()*16-8],.105,'#fff0a5')
world.add(pollen31)
const insects31=flutter.concat(Array.from({length:10},()=>{
 let a=group(world)
 for(let s of [-1,1])O(a,'#fff6dc',s*.081,.046,0,.13,.024,.15)
 O(a,'#54342a',0,0,0,.158,.138,.25)
 O(a,'#ffb22e',0,0,-.025,.17,.148,.11)
 O(a,gold,0,0,.088,.137,.116,.099)
 return a
}))
function village31(dt){
 const h=S.clock%1440/60,night=clamp(Math.max(6.7-h,h-17.8)/1.7,0,1),winter=season()===3,rainy=S.sky===2,fx=opts.fx!==false
 const active=fx&&!rainy&&!winter&&h>6&&h<19
 pollen31.visible=active
 if(active){pollen31.position.set(pos.x+Math.sin(tick*.38)*1.3,pos.y+.13*Math.cos(tick*.65),pos.z+.31*Math.cos(tick*.45));pollen31.material.opacity=.62+.2*Math.sin(tick*2)}

 villageLights31.forEach(({lights,sign,panes},i)=>{
  let shut=closed31(i)
  for(let v of lights){v.visible=fx&&!shut&&night>.01&&fronts[i].scale.y>.5;v.material.opacity=night*(.69+.043*Math.sin(tick*2+i))}
  if(sign){
   for(let m of panes){m.emissive.copy(mats["#ffdb83"].emissive);m.emissiveIntensity=shut?.025:1;m.color.set(shut?"#6e697c":"#ffdb83")}
   sign.children[1].visible=!shut;sign.children[2].visible=shut
   items[i].label=places[i]+(shut?' · Fermé jusqu’à '+hoursBy31[i][0]+' h':' · Entrer')
  }
 })
 puff.opacity=(.28+night*.22+(winter?.17:0))*(rainy?.7:1)
 for(let i=0;i<stems31.length;i++){
  const t=stems31[i],dx=t.x-pos.x,dz=t.z-pos.z,d=Math.sqrt(dx*dx+dz*dz),goal=Math.max(0,1-d/(ride?1.32:.98))
  if(!goal&&!t.k)continue
  t.k+=(goal-t.k)*(1-Math.exp(-dt*(goal?18:5)));if(t.k<.002)t.k=0
  let r=t.k*1.22,n=d||1,x=t.h*Math.sin(r)*dx/n,z=t.h*Math.sin(r)*dz/n,y=t.h*Math.cos(r)
  put(stems,i,t.x+x/2,t.y+y/2,t.z+z/2,.025,t.h,.025,Math.atan2(z,y),0,-Math.asin(x/t.h))
  put(t.m,t.j,t.x+x,t.y+y,t.z+z,.13,.08,.13)
 }
 insects31.forEach((f,i)=>{
  f.visible=active;if(!active)return
  let t=tick*(i<14?.85:1.31)+i*4.27,q=stems31[(i*171+3)%stems31.length],k=clamp((Math.sin(t*.78)+.35)*1.5,0,1)
  k=Math.max(k,clamp(2-dist(pos.x,pos.z,q.x,q.z),0,1))
  let r=i<14?.73:.43
  f.position.set(q.x+Math.cos(t)*r*k,q.y+q.h+.09+k*(.57+.22*Math.sin(3*t)),q.z+Math.sin(t)*k*r)
  f.rotation.y=-t;f.children[0].rotation.z=-.66+(.13+.51*k)*Math.cos(t*(i<14?19:37));f.children[1].rotation.z=-f.children[0].rotation.z
 })
}


// 0.33 · Atelier de la vallée
let visit33=null
const home33=()=>visit33||S
const start33=designs.length
const stock33=[['Banquette nuage',25,2.1,1.05],['Jardin de poche',12,1.38,.68],['Lampe amanite',16,.92,.92],['Desserte à thé',22,1.32,.82],['Maison de mousse',28,1.32,1.12],['Tournesols',14,.94,.9]]
sizes.push([1.1,.54],[1.14,.55],[1,.96],[.86,.8],[.59,.59])
sizes[0]=[1.46,1.14];sizes[2]=[1.13,1.13];sizes[3]=[.86,.86];sizes[5]=[2.41,1.14];sizes[10]=[1.95,.93]
for(let [n,c,w,d] of stock33){designs.push(n);sizes.push([w,d])}
uses[start33]=['S’asseoir sur la banquette',0]
const classic33=piece
piece=function(g,id,t){
 if(id<start33)return classic33(g,id,t)
 const b=(...v)=>B(g,...v),o=(...v)=>O(g,...v),c=(...v)=>C(g,...v),umber='#8c4937'
 switch(id-start33){
 case 0:
  for(let s of [-1,1])for(let j of [-1,1])c(wood,.79*s,.17,.34*j,.13,.34,.13)
  b(umber,0,.32,0,1.9,.16,.9);o(t,0,.56,0,2.06,.53,1.03)
  for(let k=-1;k<=1;k++){o(cream,k*.6,1.03-.14*Math.abs(k),-.32,.89,.92,.4);o(gold,k*.61,.96,-.113,.09,.09,.05)}
  for(let s of [-1,1])o(t,s*.84,.77,.03,.38,.55,.88);break
 case 1:
  b(t,0,.28,0,1.32,.52,.62);b(wood,0,.56,0,1.38,.1,.68)
  for(let i=-2;i<=2;i++){let x=i*.25;c(leaf,x,.81,0,.044,.55,.04);o(leaf,x+.08,.78,.03,.3,.11,.14).rotation.z=.39
   for(let j=0;j<5;j++)o(i%2?white:'#ff9582',x+.096*Math.sin(j*1.257),1.04+.095*Math.cos(j*1.257),.01,.14,.14,.11)
   o(gold,x,1.04,.07,.11,.11,.08)}break
 case 2:
  c(wood,0,.1,0,.58,.2,.58);o(cream,0,.55,0,.43,1.1,.43);o('#ffdb83',0,.86,0,.78,.21,.78);o(t,0,1,0,.92,.57,.92)
  for(let j=0;j<8;j++)o(cream,.35*Math.sin(j*.785),1.17,.35*Math.cos(j*.785),.135,.069,.135)
  o(white,0,1.28,0,.19,.055,.19);break
 case 3:
  for(let x of [-.54,.54])for(let z of [-.29,.29]){c(wood,x,.5,z,.08,.91,.08);o(dark,x,.106,z,.18,.2,.12)}
  for(let h of [.26,.91])b(t,0,h,0,1.3,.1,.8)
  o(cream,0,1.16,0,.43,.42,.42);c(gold,0,1.38,0,.21,.09,.21);c(cream,.23,1.22,0,.1,.32,.11).rotation.z=-.87
  for(let s of [-1,1]){c(white,s*.45,1.04,.12,.19,.19,.19);c(umber,s*.45,1.14,.12,.16,.02,.16);b(cream,s*.3,.42,0,.49,.2,.47)}break
 case 4:
  b(wood,0,.47,0,1.13,.91,.94);o(dark,0,.41,.474,.71,.83,.03)
  for(let s of [-1,1])b(t,s*.318,1.079,0,.869,.16,1.1).rotation.z=-s*.55
  o(cream,0,.12,.49,.71,.21,.4);o(gold,0,.91,.5,.18,.18,.09);break
 case 5:
  c(t,0,.35,0,.65,.7,.65);c(cream,0,.61,0,.7,.1,.7)
  for(let s of [-1,0,1]){let h=s?1.39:1.88,x=.27*s;c(leaf,x,h/2+.31,0,.055,h-.62,.055)
   for(let k=0;k<9;k++)o(gold,x+.155*Math.cos(k*.698),h+.155*Math.sin(k*.698),0,.15,.15,.1)
   o(umber,x,h,.053,.22,.22,.09);o(leaf,x+.094,h-.32,0,.31,.14,.15).rotation.z=.54}
 }
}
let renderer33
const images33=new Map()
function render33(id,color=0){
 let key=id+'-'+color
 if(images33.has(key))return images33.get(key)
 let r=renderer33??=new T.WebGLRenderer({antialias:true,alpha:true})
 r.setSize(236,156,false)
 let s=new T.Scene(),g=group(s),cam=new T.OrthographicCamera(-1.51,1.51,1,-1,.1,50)
 piece(g,id,tints[color]);let box=new T.Box3().setFromObject(g),size=box.getSize(new T.Vector3())
 g.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-1)
 let sun=new T.DirectionalLight('#fff0d6',2.45);sun.position.set(-4,7,5)
 s.add(new T.HemisphereLight('#fffef6','#ffe0d2',1.8),sun)
 cam.position.set(3.6,3.8,7);cam.lookAt(0,0,0);cam.zoom=Math.min(1.43,1.76/(size.y*.86+size.z*.49+size.x*.23),2.65/(size.x+.46*size.z));cam.updateProjectionMatrix()
 r.render(s,cam);let url=r.domElement.toDataURL();images33.set(key,url);return url
}
const owned33=i=>i<base23||(i<start33?(S.bond?.[i-base23]||0)>1:S.shop33?.includes(i))
let previous33=null
function commit33(){
 furniture();links.clear();save();near=null
 if(!free(buddy.position.x,buddy.position.z))follow()
}
function grab33(ray){
 if(room!==0||visit33||first||placing||!furnishings||sitting)return false
 let hit=ray.intersectObject(furnishings,true)[0]?.object
 if(!hit)return false
 while(hit.parent!==furnishings)hit=hit.parent
 const idx=furnishings.children.indexOf(hit)
 if(idx<0||!owned33(decor76()[idx][0]))return false
 startPlace33(decor76()[idx][0],idx);return true
}
function catalog33(tab=0){
 if(room!==0||visit33)return
 handlers=[];stand();$('toast').hidden=true
 let body='<div class="top33">'+(haut76?['Collection','Dans la pièce','Boutique']:['Collection','Dans la pièce','Boutique','Revêtements']).map((n,i)=>btn(n,()=>catalog33(i),i===tab?'active33':'')).join('')+'</div>'
 body+='<div class="line33"><span>'+['Choisis un meuble à installer.','Déplace ou range tes meubles.','Un achat débloque le modèle à volonté.','Personnalise ta maison.'][tab]+'</span><b>● '+S.money+' pièces</b></div>'
 if(tab===3){
  for(let [k,label,set] of [['paint','Murs',paints],['paper','Motif',papers],['floor','Sol',floors],['rug','Tapis',paints]]){
   body+='<div class="line33 sw33"><b>'+label+'</b><div>'+set.map((s,i)=>btn(s[0]==='#'?'<i style="background:'+set[(i+(k==='rug'?1:0))%8]+'"></i>':s,()=>{S[k]=i;decorate();save();catalog33(3)},(S[k]||0)===i?'active33':'')).join('')+'</div></div>'
  }
 }else{
  let list=tab===1?decor76():designs.map((n,id)=>[id]).filter(([id])=>tab===2?id>=start33:owned33(id))
  body+='<div class="grid33">'+list.map(([id,x,z,r,col],j)=>{
   let idx=tab===1?j:id>=base23&&id<start33?decor76().findIndex(v=>v[0]===id):-1
   let price=stock33[id-start33]?.[1]
   function choose(){
    if(!owned33(id)){
     if(S.money<price)return msg('Il te manque '+(price-S.money)+' pièces.')
     return show('Confirmer l’achat','<img width="180" src="'+render33(id)+'"><p>'+designs[id]+' · '+price+' pièces</p>'+btn('Acheter',()=>{if(!owned33(id)&&S.money>=price){S.money-=price;(S.shop33??=[]).push(id);save()}catalog33(2)},'green')+btn('Retour',()=>catalog33(2)))
    }
    startPlace33(id,idx)
   }
   return '<div class="card33">'+btn('<img src="'+render33(id,col)+'"><b>'+designs[id]+'</b><small>'+(!owned33(id)?price+' pièces':idx>=0?'Déplacer':tab===2?'Acquis · Placer':'Placer')+'</small>',choose,'piece33')+(tab===1?btn('Ranger',()=>{previous33=decor76().slice();decor76().splice(j,1);commit33();catalog33(1)},'store33'):'')+'</div>'
  }).join('')+'</div>'
  if(!list.length)body+='<p>Ta pièce est encore libre. Ouvre la collection pour commencer.</p>'
 }
 body+='<div class=foot33>'+btn(haut76?'Descendre':S.etage76?'Monter':'Construire un étage',chantier76,'green')+btn('Fabriquer',atelier76)+btn('Coffre',coffre76)+(haut76?'':btn('Ma maison',()=>service())+btn('Visites',visits33))+(previous33?btn('Annuler la dernière modification',()=>{decor76().splice(0,decor76().length,...previous33);previous33=null;if(solidAt(pos.x,pos.z))pos.set(0,0,2.1);commit33();catalog33(1)}):'')+'</div>'
 show(haut76?'Aménager les combles':'L’atelier du pré',body,'studio33')
}
layout=()=>catalog33()
const tool33=document.createElement('div'),homeBtn33=document.createElement('button')
tool33.id='tool33';homeBtn33.id='homeBtn33';tool33.hidden=homeBtn33.hidden=true
$('hud').append(tool33,homeBtn33)
homeBtn33.onclick=()=>visit33?leave():catalog33()
const ghost33=group(scene),model33=group(ghost33)
const foot33=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.57,depthWrite:false}))
ghost33.add(foot33);ghost33.visible=false
function bounds33([id,x,z,r=0]){
 let [w,d]=sizes[id];return r%2?[d/2,w/2]:[w/2,d/2]
}
function valid33(v,index){
 let [id,x,z]=v,[w,d]=bounds33(v),k=S.large?1.45:1
 if(Math.abs(x)+w>(haut76?7.04:5.66*k)||z+d>4.18||z-d<(haut76?-3.51:-1.86))return 'Trop près du mur ou du comptoir'
 if(Math.abs(x)-w<(haut76?1.02:.8))return 'Laisse le passage central libre'
 const touch=(u,v,a,b)=>Math.abs(x-u)<w+a+.06&&Math.abs(z-v)<d+b+.06
 if(!haut76&&(touch(-4*k,.34,1.14*k,1.76)||touch(4*k,0,1.13*k,.72)))return 'Mobilier fixe'
 if(touch(pos.x,pos.z,.31,.31))return 'Déplace ton personnage'
 if(decor76().some((q,i)=>i!==index&&touch(q[1],q[2],...bounds33(q))))return 'Meubles superposés'
 return ''
}
function refresh33(){
 let p=placing;if(!p?.edit33)return
 const v=[p.id,p.x,p.z,p.rot,p.col], [w,d]=bounds33(v)
 p.reason=valid33(v,p.index)
 ghost33.position.set(p.x,.025,p.z);foot33.scale.set(2*w,1,2*d)
 foot33.material.color.set(p.reason?'#ff533c':'#56eb93')
 model33.rotation.y=p.rot*Math.PI/2
 $('info33').textContent=p.reason||'Clic pour poser'
 $('info33').style.color=p.reason?'#ffbd99':'#b9ffd3'
}
function preview33(){model33.clear();piece(model33,placing.id,tints[placing.col]);refresh33()}
function cancel33(){
 if(placing?.edit33&&placing.index>=0&&furnishings?.children[placing.index])furnishings.children[placing.index].visible=true
 placing=null;ghost33.visible=false;tool33.hidden=true
}
function startPlace33(id,index){
 if(visit33||!owned33(id)||room!==0)return
 closeUI();$('toast').hidden=true;keys={};target=null
 let v=decor76()[index]
 placing={id,index,x:v?.[1]??1.8,z:v?.[2]??1.3,rot:v?.[3]||0,col:v?.[4]||0,edit33:true}
 if(v)furnishings.children[index].visible=false
 tool33.innerHTML='<b>'+designs[id]+'</b><span id="info33"></span><button>R · Tourner</button><button>C · Teinte</button><button>Échap · Annuler</button>'
 let [rotate,tint,cancel]=tool33.querySelectorAll('button')
 rotate.onclick=()=>{placing.rot=(placing.rot+1)%4;refresh33()};tint.onclick=()=>{placing.col=(placing.col+1)%7;preview33()};cancel.onclick=cancel33
 tool33.hidden=false;ghost33.visible=true;preview33()
}
function snap33(x,z){placing.x=Math.round(x*20)/20;placing.z=Math.round(z*20)/20;refresh33()}
canvas.addEventListener('pointermove',e=>{
 if(!placing?.edit33)return
 let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam)
 let p=ray.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),0),new T.Vector3());if(p)snap33(p.x,p.z)
})
window.addEventListener('keydown',e=>{
 if(!placing?.edit33||e.ctrlKey||e.altKey||e.metaKey)return
 e.preventDefault();e.stopImmediatePropagation()
 const n=['r','c','escape'].indexOf(e.key.toLowerCase());if(n>=0&&!e.repeat)tool33.querySelectorAll('button')[n].click()
},true)
setPiece=function(x,z){
 if(!placing?.edit33||visit33)return
 snap33(x,z);if(placing.reason)return msg(placing.reason)
 let p=placing;previous33=decor76().slice()
 decor76()[p.index<0?decor76().length:p.index]=[p.id,p.x,p.z,p.rot,p.col]
 cancel33();commit33();msg('Meuble installé')
}
function houseFrame33(){
 let active=room===0&&$('veil').hidden&&!placing&&!battle
 homeBtn33.hidden=!active
 if(active){let name=visit33?'Quitter · Chez '+visit33.name:'✦  Aménager';if(homeBtn33.textContent!==name)homeBtn33.textContent=name}
 if(!placing&&ghost33.visible)cancel33()
}
let oldHome33
function visitHouse33(data,code){
 if(!data||room>0||visit33||battle||run17||flight18||cast||intro)return
 if(haut76)changer76(false,true);let decor=(Array.isArray(data.decor)?data.decor:[]).slice(0,150).filter(v=>Array.isArray(v)&&Number.isInteger(v[0])&&sizes[v[0]]&&Number.isFinite(v[1])&&Number.isFinite(v[2])&&Math.abs(v[1])<9&&Math.abs(v[2])<5).map(([id,x,z,r,c])=>[id,x,z,(r>>>0)%4,(c>>>0)%7])
 closeUI();if(room===0)leave()
 oldHome33={house:rooms[0],wall,rug,floorMesh,furnishings}
 rooms[0]=floorMesh=furnishings=null
 visit33={name:String(data.name||'Voyageur').slice(0,24),code,decor,large:data.large===true,paint:(data.paint>>>0)%8,rug:(data.rug>>>0)%8,paper:(data.paper>>>0)%4,floor:(data.floor>>>0)%4}
 gridCache.clear();links.clear();enter(0);barUpdate()
}
function restore33(){
 if(!visit33)return
 sides.delete(rooms[0]);scene.remove(rooms[0])
 floorMesh?.material.map?.dispose();floorMesh?.material.dispose();floorMesh?.geometry.dispose()
 rooms[0]=oldHome33.house;({wall,rug,floorMesh,furnishings}=oldHome33)
 oldHome33=visit33=null;gridCache.clear();links.clear()
}
function demoHouse33(){visitHouse33({name:'Lilas · démo',paint:1,paper:1,rug:4,floor:2,large:true,decor:[[22,-3,0,0,4],[25,-2.7,1.57,0,1],[23,-5,3.54,0,1],[24,-1.34,.4,0,0],[26,5.9,2.52,0,6],[27,1.6,.6,0,0],[7,3,-1.4,0,1],[0,3.4,1.54,3,1],[13,-3.1,-1.39,0,0]]},'')}
function visits33(){
 show('Visites privées','<p>Seuls les amis que tu invites peuvent visiter ta maison pendant 30 minutes. Ils voient le dernier décor sauvegardé et ne peuvent rien modifier.</p>'+btn('Visiter Lilas · démo',demoHouse33,'green')+(cloud25.online?btn('Gérer mes invitations',()=>cloud25.visitors33()):btn('Créer un compte pour inviter un ami',()=>inscription122.ouvrir('amis'))))
}
setInterval(async()=>{
 let v=visit33;if(!v?.code)return
 try{await cloud25.check33(v.code)}catch{if(v===visit33){closeUI();leave();msg('Visite terminée · invitation expirée ou connexion perdue')}}
},10000)


// 0.34 · Lumière de la vallée
var lens34=(()=>{
 const river=new T.PlaneGeometry(2.32,31.8,8,224)
 river.rotateX(-Math.PI/2)
 const a=river.attributes.position
 for(let i=0;i<a.count;i++){
  const z=a.getZ(i)-2.69,x=a.getX(i)+stream(z)
  a.setXYZ(i,x,.017,z)
 }
 let riverMat=new T.ShaderMaterial({vertexShader:waterMat.vertexShader,fragmentShader:waterMat.fragmentShader,
  uniforms:{...waterMat.uniforms,flow34:{value:1}}})
 const current=new T.Mesh(river,riverMat);world.add(current)
 const gradient=document.createElement('canvas');gradient.width=gradient.height=96
 const g=gradient.getContext('2d'),fade=g.createRadialGradient(48,48,0,48,48,48)
 for(let [d,c] of [[0,.61],[.28,.47],[.62,.16],[1,0]])fade.addColorStop(d,'rgba(255,255,255,'+c+')')
 g.fillStyle=fade;g.fillRect(0,0,96,96)
 const decal=new T.MeshBasicMaterial({map:new T.CanvasTexture(gradient),transparent:true,opacity:.73,color:'#492e26',depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 const discs=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),decal,248)
 discs.frustumCulled=false;discs.renderOrder=-2;scene.add(discs)
 const transform=new T.Object3D()
 let count=0
 const appuis110=[]
 function foot(x,z,w,d,angle=0,y=null){
  if(count>=248)return
  let terrain=room<0&&y==null
  let h=terrain?high(x,z):y??.013,A=null
  if(terrain){A=appuis110[count]??=[NaN,0,0,0];if(A[0]!==x||A[1]!==z){A[0]=x;A[1]=z;A[2]=Math.atan((groundY(x,z-.15)-groundY(x,z+.15))/.3);A[3]=Math.atan((groundY(x+.15,z)-groundY(x-.15,z))/.3)}}
  transform.position.set(x,h+.014,z)
  transform.rotation.set(A?A[2]:0,angle,A?A[3]:0,'ZXY')
  transform.scale.set(w,1,d);transform.updateMatrix();discs.setMatrixAt(count++,transform.matrix)
 }
 function feet(){
  discs.visible=opts.shadows&&opts.contact34&&!battle&&!hall21&&!run17
  if(!discs.visible)return
  count=0
  function under(o,size){
   if(!o?.visible)return
   let {x,y,z}=o.position
   if(room<0&&(Math.abs(x)>22||Math.abs(z)>22||y-high(x,z)>1.9))return
   foot(x,z,size,size*.84)
  }
  if(!flight18&&!sitting)under(hero,1.56)
  under(buddy,1.29)
  if(room<0){
   for(let w of walkers)if(!w.seat31)under(w.obj,w.npc?1.38:1.26)
   for(let m of animals)if(m.kind!==3)under(m.root,1.72*m.root.scale.x)
   for(let q of cloud25.walk?.meet.peers.values()||[]){under(q.model,1.45);under(q.pet32,1.14)}
   for(let b of benches){let {x,z}=b.obj.position;foot(x,z,3.55,1.77);foot(x-.81,z,.68,.86);foot(x+.81,z,.68,.86)}
   for(let [x,z,r] of arbors)if(r>.3&&Math.abs(x-pos.x)<20&&Math.abs(z-pos.z)<20)foot(x,z,r*2.7,r*2.24)
   for(let l of lamps)foot(l.position.x,l.position.z,.88,.86)
   foot(3.04,.2,4.2,4.2)
   for(let i=0;i<11;i++){
    let [x,z]=local(i,0,1.87);foot(x,z,7.55,1.75,turns[i])
    for(let s of [-1,1]){let [u,v]=local(i,s*2.4,1.77);foot(u,v,1.65,1.61)}
   }
   if(fair.visible)foot(marketX,marketZ,4,2.4)
  }else if(room===0){
   for(let v of home33().decor){let [w,d]=bounds33(v);foot(v[1],v[2],w*3+.4,d*3+.42)}
   let k=home33().large?1.45:1;foot(-4*k,.35,3.4*k,5.1);foot(4*k,0,3.4*k,2.27)
  }
  discs.count=count;discs.instanceMatrix.needsUpdate=true
 }
 let rt
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,2),screen=new T.Scene(),res=new T.Vector2()
 const pass=new T.ShaderMaterial({depthWrite:false,depthTest:false,uniforms:{picture:{value:null},depthTex:{value:null},stepUV:{value:new T.Vector2()},focus:{value:0},range:{value:8},intensity:{value:1}},
 vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;uniform sampler2D picture,depthTex;uniform vec2 stepUV;uniform float focus,range,intensity;
 void main(){
  float z=texture2D(depthTex,v).x;
  float diff=abs(z-focus)*149.9/range;
  float blur=smoothstep(.35,1.33,diff)*intensity;
  vec3 c=texture2D(picture,v).rgb;
  if(blur>.025){
   vec3 sum=c*1.6;
   vec2 r=vec2(1.,0.);
   for(int i=0;i<14;i++){
    r=mat2(-.73737,.67549,-.67549,-.73737)*r;
    vec2 uv=v+r*sqrt((float(i)+1.)/14.)*stepUV*blur;
    sum+=texture2D(picture,uv).rgb;
   }
   c=mix(c,sum/15.6,smoothstep(.0,.32,blur));
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`})
 screen.add(new T.Mesh(new T.PlaneGeometry(2,2),pass))
 function render(camera){
  if(camera!==cam||room>=0||battle||intro||flight18||eco63()||!opts.focus34||opts.fx===false||!R.capabilities.isWebGL2){
   if(rt&&(eco63()||!opts.focus34||opts.fx===false)){rt.dispose();rt=null}
   return R.render(scene,camera)
  }
  R.getDrawingBufferSize(res)
  if(!rt)rt=new T.WebGLRenderTarget(res.x,res.y,{samples:Math.min(2,R.capabilities.maxSamples),depthTexture:new T.DepthTexture(res.x,res.y,T.UnsignedIntType)})
  if(rt.width!==res.x||rt.height!==res.y)rt.setSize(res.x,res.y)
  const p=pass.uniforms
  p.picture.value=rt.texture;p.depthTex.value=rt.depthTexture;p.range.value=zoom
  p.stepUV.value.set(.006*res.y/res.x,.006)
  p.intensity.value=opts.focus34
  p.focus.value=(new T.Vector3(pos.x,pos.y+.72,pos.z).project(cam).z+1)*.5
  R.setRenderTarget(rt);R.render(scene,cam);R.setRenderTarget(null);R.render(screen,ortho)
 }
 function light(hour,dusk,day){
  let out=room<0&&!battle
  let amount=out?dusk:0
  sun.color.lerp(new T.Color('#ff9a51'),amount*.84)
  sky.color.lerp(new T.Color('#ffc3a0'),amount*.42)
  scene.background.lerp(new T.Color('#ffa57d'),amount*.85)
  sun.intensity+=amount*.43
  if(out&&pluieMix76>.001){sun.intensity*=1-.32*pluieMix76;sky.color.lerp(new T.Color('#9ab7d6'),.38*pluieMix76)}
  dome.material.uniforms.sunset34.value=amount
  dome.material.uniforms.morning34.value=hour<12?-1:1
  const u=waterMat.uniforms
  let index=0
  for(let m of animals)if(m.kind===3&&index<3){let o=m.root;u.ducks34.value[index++].set(o.position.x,o.position.z,o.scale.x,o.rotation.y)}
  u.gold34.value=amount;u.rain34.value=out&&S.sky===2&&season()!==3&&opts.fx!==false?1:0;u.fx34.value=opts.fx===false?0:1
  feet()
 }
 return {light,render,current,hide(){discs.visible=false}}
})()


// 0.35 · Expressions des personnages et des familiers
// Les groupes conservent leurs maillages instanciés. Seules les pièces mobiles changent de matrice.
function rig35(a,human){
 const parts=[]
 for(const m of a.children){
  if(!m.isInstancedMesh)continue
  for(let j=0;j<m.count;j++){
   let base=new T.Matrix4();m.getMatrixAt(j,base)
   let e=base.elements,x=e[12],y=e[13],z=e[14],s=Math.sign(x)
   let near=(u,v)=>Math.abs(u-v)<.002
   let kind=human?
    z>.35&&(near(y,1)||near(y,1.03))?'eye':near(y,1.105)?'brow':near(y,1.15)||near(y,1.256)?'hair':near(y,.906)?'smile':null
    :z>.39&&(near(y,.57)||near(y,.6)||near(y,.541))?'eye':near(y,.12)&&near(z,.17)?'paw':near(y,.409)||near(y,.395)?'smile':
     near(y,.98)||near(y,1.01)||near(y,.908)||near(y,.913)?'ear':z<-.41?'tail':Math.abs(x)>.46&&z<0?'wing':null
   if(kind)parts.push({kind,m,j,base,x,y,z,s})
  }
 }
 a.userData.rig35={parts,phase:Math.random()*5,human}
}
function express35(root,t,mood=0,pace=0){
 const rig=root.userData.rig35
 if(!rig)return
 let time=t+rig.phase,closed=clamp(1-Math.abs((time%3.86)-.135)/.127,0,1)
 let blink=1-.91*Math.max(closed,mood===2?1:mood===1?.78:0)
 let motion=Math.sin(time*3.1),flick=Math.pow(Math.max(0,Math.sin(time*2.07)),20)
 let M=express35.m??=new T.Matrix4()
 for(let {kind,m,j,base,x,y,z,s} of rig.parts){
  M.copy(base)
  let e=M.elements
  switch(kind){
   case 'eye':{
    let y0=rig.human?1:.57
    e[13]=y0+(y-y0)*blink;e[5]*=blink;e[0]*=1+.2*(1-blink)
    if(y>y0+.005||y<y0-.005){e[14]-=.08*(1-blink)}
    if(mood===1&&Math.abs(y-y0)<.002){e[1]=s*.027;e[0]*=1.12}
    break}
   case 'brow':e[13]+=.009*motion+.018*pace;break
   case 'smile':e[0]*=mood===1?1.54:1;e[5]*=mood===1?1.42:mood===2?.34:1;break
   case 'hair':e[13]+=.022*pace*Math.sin(t*13+s)+.005*motion;e[14]-=.028*pace;break
   case 'paw':e[13]+=.116*pace*Math.max(0,s*Math.sin(t*15));e[14]+=.09*pace*s*Math.cos(t*15);break
   case 'ear':{
    let angle=s*(mood===2?.47:.054*motion+.17*flick+.13*pace*Math.sin(13*t))
    M.makeRotationZ(-angle).multiply(base);M.setPosition(x+.13*angle,y-.06*Math.abs(angle),z);break}
   case 'wing':e[13]+=.082*Math.sin(time*(mood===2?1:10))*Math.abs(x);break
   case 'tail':e[12]+=.105*Math.sin(time*(mood===1?13:4));e[13]+=.032*motion;break
  }
  m.setMatrixAt(j,M);m.instanceMatrix.needsUpdate=true
 }
}
function step35(root,dt,speed,cycle){
 let m=root.userData
 m.pace49=cycle||!dt?speed:(m.pace49||0)+(speed-(m.pace49||0))*(1-Math.exp(-dt*17))
 speed=m.pace49<.025?0:m.pace49
 let run=clamp((speed-3.8)*.45,0,1),w=Math.min(1,speed*1.7)
 m.phase+=dt*(cycle?speed*2.45:Math.min(16,speed*2.55+2.85*w))
 let v=Math.sin(m.phase)*w,f=Math.cos(m.phase)*w
 m.a.rotation.z=v*(.052+.026*run);m.a.rotation.x=cycle?.18:(.072+.22*run)*w+.024*Math.cos(m.phase*2)*w
 m.a.rotation.y=cycle?0:-.095*v+.032*Math.sin(tick*1.56)*(1-w)
 m.a.position.y=cycle?.14:(.058+.072*run)*v*v+.012*Math.sin(tick*3)
 for(let {s,arm,leg} of m.limbs){
  arm.rotation.x=cycle?-1.12:s*v*(.75+.39*run)-run*.16
  arm.rotation.z=s*(.096+.032*Math.sin(tick*3)*(1-w)+.082*Math.abs(f)+run*.12)
  leg.rotation.x=cycle?-.4-s*v*.64:-s*v*(.68+.26*run)
  leg.position.y=cycle?.46+s*f*.11:.35+Math.max(0,s*f)*(.085+.08*run)
  leg.position.z=cycle?.13:s*v*.058;leg.rotation.z=cycle?0:-.055*f;arm.rotation.y=cycle?0:s*run*.15
 }
 if(m.ribbon35){
  m.ribbon35.rotation.x=.14+w*.56+.145*Math.sin(tick*6+m.phase)
  m.ribbon35.rotation.z=.2*Math.sin(tick*4.6)+v*.2
 }
 express35(m.a,tick,0,w)
}
function scarf35(a){
 let ribbon=group(a,-.21,.72,-.3)
 B(ribbon,'#e77043',0,-.17,-.108,.14,.4,.045).rotation.x=.54
 B(ribbon,cream,0,-.283,-.178,.145,.045,.051).rotation.x=.54
 O(a,'#ffb853',-.21,.72,-.31,.19,.16,.17)
 return ribbon
}
const companion35=(()=>{
 let state='idle',idle=0,elapsed=0,friend=null,last=new T.Vector3(),destination=null
 const toy=group(scene)
 O(toy,'#e65b47',0,0,0,.395,.395,.395)
 C(toy,cream,0,0,0,.41,.105,.41)
 for(let s of [-1,1])O(toy,gold,0,s*.164,0,.23,.09,.23)
 function icon(text,color){
  let c=document.createElement('canvas');c.width=192;c.height=144
  let ctx=c.getContext('2d');ctx.font='bold 98px Segoe UI';ctx.textAlign='center';ctx.lineWidth=10;ctx.strokeStyle='#fff6df';ctx.strokeText(text,96,110);ctx.fillStyle=color;ctx.fillText(text,96,110)
  let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  let icon=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false,transparent:true}));scene.add(icon);return icon
 }
 const love=icon('♥','#ed5962'),dream=icon('Zz','#645897')
 function reset(){
  toy.visible=love.visible=dream.visible=false
  if(friend&&state!=='idle'){friend.rotation.x=friend.rotation.z=0;friend.scale.setScalar(S.team[0].evo?1.13:1)}
  state='idle';destination=null;idle=elapsed=0;friend=buddy;last.copy(pos)
 }
 reset()
 function start(which){
  if(battle||intro||flight18||run17||cast||placing||!buddy.visible)return
  closeUI();stand();target=null;keys={};reset()
  const b=buddy.position
  if(dist(pos.x,pos.z,b.x,b.z)<.88||dist(pos.x,pos.z,b.x,b.z)>2.6){
   for(let j=0;j<20;j++){let a=j*2.4,x=pos.x+1.52*Math.cos(a),z=pos.z+1.52*Math.sin(a)
    if(free(x,z)&&clearLine(pos.x,pos.z,x,z)){b.set(x,room<0?high(x,z):0,z);break}}
  }
  let angle=first?yaw:Math.atan2(b.x-pos.x,pos.z-b.z)
  const length=which==='play'?2.28:first&&!tp?1.52:1.04
  for(let n=0;n<21;n++){
   const a=angle+(n%2?1:-1)*Math.ceil(n/2)*.31
   let x=pos.x+Math.sin(a)*length,z=pos.z-Math.cos(a)*length
   if(!clearLine(pos.x,pos.z,x,z)||!clearLine(b.x,b.z,x,z))continue
   let ok=true
   for(let j=1;j<=12;j++){let k=j/12;if(!free(b.x+(x-b.x)*k,b.z+(z-b.z)*k)||!free(pos.x+(x-pos.x)*k,pos.z+(z-pos.z)*k)){ok=false;break}}
   if(ok){destination={x,z};break}
  }
  state=which
 }
 function frame(dt){
  toy.visible=love.visible=dream.visible=false
  if(friend!==buddy||battle||flight18||ride||sitting||placing||cast||intro||!buddy.visible||!$('veil').hidden){reset();return}
  let moved=Math.hypot(pos.x-last.x,pos.z-last.z)>.002;last.copy(pos)
  if(moved||target||keys[' ']){if(state!=='idle')reset();idle=0;express35(buddy,tick,0,1);return}
  idle+=dt;elapsed+=dt
  let b=buddy.position,t=elapsed
  if(state==='idle'&&idle>7){state='stretch';elapsed=t=0}
  if(state==='stretch'&&t>1.8){state='sleep';elapsed=t=0}
  if(state==='idle')return
  let play=state==='play',sleep=state==='sleep',stretch=state==='stretch'
  if(!sleep&&!stretch&&t>(play?3.97:2.1)){reset();return}
  if(!sleep&&!stretch){
   if(destination){
    let u=1-Math.exp(-dt*8)
    b.x+=(destination.x-b.x)*u;b.z+=(destination.z-b.z)*u
    b.y=room<0?high(b.x,b.z):0
   }
   turnTo(hero,b.x-pos.x,b.z-pos.z,dt);turnTo(buddy,pos.x-b.x,pos.z-b.z,dt)
   let k=Math.min(1,t*5),arm=hero.userData.limbs[1].arm
   arm.rotation.x=-k*(play?1.34+.59*Math.sin(t*6):1.21+.21*Math.sin(t*9))
   hero.userData.a.rotation.x=k*(play?.12:.29)
   express35(hero.userData.a,tick,1)
  }
  let hop=0
  if(play){
   let u=Math.min(3,Math.max(0,t-.24)/.95),f=u%1,h=4*f*(1-f),k=Math.floor(u)%2?1-f:f
   toy.visible=u>0&&u<3;toy.position.lerpVectors(pos,b,k);toy.position.y+=.97+.1*k+1.15*h
   toy.rotation.set(u*4,u*6,u*3)
   hop=.24*Math.max(0,1-Math.abs(u-1)*4,1-Math.abs(u-3)*4)
  }
  let size=S.team[0].evo?1.13:1,k=stretch?Math.sin(t*Math.PI/1.8):sleep?Math.min(1,t*1.6):0
  if(stretch||sleep){
   buddy.scale.set(size*(1+k*.11),size*(1-k*(sleep?.35:.26)+.025*Math.sin(t*3)),size*(1+k*.15))
   buddy.rotation.x=k*(stretch?.32:.12);buddy.rotation.z=sleep?.11*k:0
   if(sleep){dream.visible=true;dream.position.set(b.x+.36,b.y+1.24+.085*Math.sin(t*2),b.z);dream.scale.set(.55,.41,1)}
  }else{
   b.y+=hop
   if(!play||t>3.01){love.visible=true;love.position.set(b.x,b.y+1.67+.1*Math.sin(t*4),b.z);love.scale.set(.83,.62,1)}
  }
  express35(buddy,tick,sleep?2:stretch?0:1,play?.45:0)
 }
 return {start,reset,frame,get state(){return state}}
})()

const seal35=(()=>{
 const ring=new T.Mesh(new T.TorusGeometry(1,.027,6,56),new T.MeshBasicMaterial({color:'#fff2a1',transparent:true,depthWrite:false}))
 scene.add(ring);ring.visible=false
 const sparks=group(scene)
 for(let i=0;i<18;i++){
  const a=group(sparks),m=new T.MeshBasicMaterial({color:i%2?'#fffbd9':'#ffce58'})
  for(let n=0;n<2;n++){let star=O(a,m,0,0,0,.068,.29,.068);star.rotation.z=n*Math.PI/2;star.castShadow=false}
 }
 sparks.visible=false
 return function(t,ok,p){
  let k=clamp((t-.53)/.54,0,1),burst=clamp((t-1.6)/.83,0,1)
  ring.visible=t>.53&&t<1.07
  ring.position.set(2,1.22-.48*k,-.59);ring.scale.setScalar(1.54-.98*k);ring.rotation.x=1.08+.3*k;ring.material.opacity=Math.sin(k*Math.PI)
  if(t>.72){let u=t-.72;pod.position.y=.66+.13*Math.abs(Math.sin(u*11))*Math.exp(-u*2);pod.rotation.z=.39*Math.sin(u*15)*Math.max(0,1-u)}
  pod.scale.setScalar(1+.12*Math.sin(k*Math.PI))
  if(t>1.6&&!ok){p.scale.multiplyScalar(1+999*clamp(burst*2.7,0,1));pod.scale.setScalar(Math.max(.001,1-burst*3))}
  sparks.visible=burst>0&&burst<1
  if(sparks.visible)sparks.children.forEach((v,j)=>{
   let a=j*2.4,r=(.35+burst*1.72)*(.77+.21*Math.cos(j))
   v.position.set(2+Math.cos(a)*r,.87+Math.sin(a)*r*.59+burst*.8,-.59+Math.cos(j*2.13)*r*.45)
   v.rotation.z=a+burst*2;v.scale.setScalar(Math.sin(Math.PI*burst)*(ok?1.27:.66))
   v.children[0].material.color.set(ok?(j%2?'#ffdc62':'#fffcdd'):'#91e5ff')
  })
 }
})()


// 0.36 · Terrains et mouvements de combat
const stage36=(()=>{
 const palettes=[
 ['Pré des trèfles','#87ba65','#c9dd88','#508a55','#f6ad6b','#426b4c'],
 ['Bois des lanternes','#49765d','#9fcc73','#34765e','#ffbd5b','#204d4d'],
 ['Cirque de givre','#9bcdd4','#f0f9f1','#5d989b','#a1fcff','#637e97'],
 ['Rive de corail','#5ababa','#f8df99','#3f9f8b','#ff8066','#497380'],
 ['Ruines du soleil','#cf8857','#ffd796','#a05e50','#ffbd48','#794b4c'],
 ['Grotte de jade','#536880','#96c7b9','#386178','#66ffdb','#303954'],
 ['Jardin des duels','#659c87','#d8e498','#387460','#ffbe4f','#30565c'],
 ['La tour de l’horizon','#e2d6bb','#c9d8f0','#c9b596','#ffcf55','#3d4f94'],
 ['Pré des trèfles','#b3a34e','#e9c877','#b8662f','#f2b04a','#7d4a33']]
 const cache=new Map()
 function build(id){
  const [,soil,pad,pine,accent,deep]=palettes[id],root=group(scene),a=group(root)
  let seed=127+id,r=()=>((seed=seed*16807%2147483647)/2147483647)
  const glow=new T.MeshBasicMaterial({color:accent})
  if(id===7)terrasse110(a);else C(a,soil,0,-.22,0,45,.4,45)
  for(const s of [-1,1]){
   let z=-s*.59
   C(a,deep,s*2,.011,z,3.98,.08,3.29)
   C(a,cream,s*2,.052,z,3.89,.044,3.22)
   C(a,pad,s*2,.087,z,3.78,.045,3.11)
   for(let j=0;j<20;j++){
    let q=j*.314,h=1.84*Math.sin(q),k=1.5*Math.cos(q)
    if(j%5===0)B(a,cream,s*2+h,.117,z+k,.13,.025,.13).rotation.y=.785
   }
  }
  if(id!==7)for(let j=0;j<22;j++){
   let x=(j-10.5)*.81,z=-5.4-r()*1.7,y=r()*1.4
   L(a,deep,x,.26,z,2.4,1.8+y,2.15)
   if(id===5||id===4){
    for(let k=-1;k<=1;k++){let h=.7+r()*2;K(a,k===0?accent:pine,x+k*.31,h*.46,z+.95,.66,h,.63).rotation.z=-k*.22}
   }else if(id===3){
    L(a,pad,x,.45,z,2.6,1.71,2.4)
    if(j%3===0){C(a,wood,x,1.43,z,.31,2.94,.31);for(let n=0;n<7;n++){let q=n*.897;O(a,pine,x+.69*Math.sin(q),2.85,z+.69*Math.cos(q),.81,.31,2.15).rotation.y=q}}
   }else{
    C(a,wood,x,1,z,.31,2,.31)
    for(let k=0;k<3;k++){
     if(id===2)K(a,k%2?pine:pad,x,1.33+y+k*.63,z,2.34-k*.4,2.6,2.34-k*.4)
     else L(a,k%2?pine:deep,x+.32*Math.sin(k*2),1.34+y+k*.61,z,2.9-k*.34,2.38,2.51)
    }
   }
  }
  if(id!==7)for(let j=0;j<144;j++){
   let x=r()*17-8.5,z=-4.5+r()*8.9
   if(Math.abs(x)<4.4&&z> -2.52&&z<2.64)continue
   if(id===3){O(a,'#9fefde',x,.006,z,.22+r()*.71,.025,.047);continue}
   L(a,j%2?pine:deep,x,.035,z,.31,.16+r()*.26,.26)
   if(j%3){C(a,pine,x,.15,z,.05,.32,.05);for(let k=0;k<4;k++)O(a,j%2?cream:accent,x+.08*Math.cos(k*1.57),.3,z+.08*Math.sin(k*1.57),.14,.11,.14);O(a,gold,x,.36,z,.102,.09,.102)}
  }
  if(id!==7)for(let s of [-1,1])for(let n=0;n<3;n++){
   let x=s*(4.68+n*.91),z=-2.3+n*1.17
   L(a,deep,x,.18,z,1.31,.84,1.2);L(a,pine,x,.53,z,1.4,.84,1.41)
   C(a,wood,x,1,z,.16,2,.16);C(a,glow,x,2,z,.49,.59,.49)
   K(a,deep,x,2.41,z,.83,.44,.83);O(a,gold,x,2.66,z,.17,.17,.17)
   if(!n){B(a,accent,x-s*.49,1.27,z,.9,1.12,.08);B(a,cream,x-s*.49,1.32,z+.054,.38,.38,.05).rotation.z=.785}
  }
  if(id===6||id===4)for(let k=-2;k<=2;k++){
   let x=k*1.76
   C(a,cream,x,1.11,-4.24,.6,2.25,.6);C(a,gold,x,2.25,-4.24,.76,.17,.76);K(a,deep,x,2.62,-4.24,1.09,.73,1.09)
  }
  if(id!==7)terrain70(a,id,accent,deep,pad,glow);batch(a);if(!eco63())try{fusion110.feuillages(a)}catch(e){console.warn(e)}texturize(a);cache.set(id,root);root.visible=false;return root
 }
 // Le sommet de la tour : une terrasse de pierre au-dessus des nuages.
 function terrasse110(a){
  let ciel=C(a,'#8fc9ec',0,-6,0,70,.1,70);ciel.castShadow=false
  for(let j=0;j<34;j++){let x=((j*37)%34-16.5)*.85,z=-13+(j*53)%29;for(let k=-1;k<=1;k++)O(a,k?'#e6f1fb':'#ffffff',x+k*1.05,-4.6+Math.sin(j)*.4,z,2.3-Math.abs(k)*.6,.9,1.5)}
  C(a,'#a8926f',0,-1.35,0,14.2,2.4,11.2);C(a,'#c9b596',0,-.12,0,14.6,.2,11.6);C(a,'#e2d6bb',0,-.06,0,14,.16,11)
  C(a,'#4b67ad',0,.012,0,12.4,.03,9.5);C(a,'#d8caab',0,.02,0,12,.03,9.1)
  for(let j=0;j<24;j++){let t=j*Math.PI/12;B(a,j%2?'#cbbb98':'#e9dfc8',4.9*Math.sin(t),.03,3.6*Math.cos(t),1.05,.03,.62).rotation.y=t}
  for(let j=0;j<44;j++){let t=j*Math.PI/22,x=6.85*Math.sin(t),z=5.4*Math.cos(t);if(z>2.2)continue
   let g=group(a,x,0,z);g.rotation.y=Math.atan2(x/6.85**2,z/5.4**2);B(g,j%2?'#d9c9a6':'#cdbb97',0,.32,0,1.02,.72,.42);B(g,'#e9dcc3',0,.72,0,1.04,.13,.54);if(j%2)B(g,'#d9c9a6',0,1,0,.58,.5,.42)}
  for(let [x,z,c] of [[-5.9,-2.8,'#cf4f45'],[-3.2,-4.75,'#4b67ad'],[3.2,-4.75,'#4b67ad'],[5.9,-2.8,'#cf4f45']]){
   C(a,'#c9b596',x,.2,z,.98,.4,.98);C(a,'#e9dcc3',x,1.65,z,.6,2.7,.6);C(a,gold,x,3.02,z,.78,.16,.78);O(a,new T.MeshBasicMaterial({color:'#ffd873'}),x,3.42,z,.56,.66,.56);K(a,'#3d4f94',x,3.95,z,.86,.5,.86)
   B(a,c,x,1.85,z+.34,.5,1.35,.05);B(a,cream,x,2,z+.375,.24,.24,.03).rotation.z=.785}
 }
 function prepare(b){
  let regionId=region(pos.x,pos.z)
  let id=b.asc?7:ocean78.active?3:b.friendly||room===6?6:room>=11&&room<=16?5:regionId>=0?regionId+1:season()===3?2:pos.x>10&&pos.z>6?3:season()===2?8:pos.x< -10?1:0
  b.zone=hall21?sanctuaries[hall21.i]||'Sanctuaire':id===1&&regionId<0?'Lisière du village':palettes[id][0]
  if(room<0&&!ocean78.active)b.zone+=' · '+weather[S.sky];arena.visible=false
  if(!hall21){b.stage=cache.get(id)||build(id);b.stage.visible=true}
 }
 const trail=group(scene),cast37=spell37(trail)
 trail.visible=false
 const dot=(()=>{let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),r=g.createRadialGradient(32,32,1,32,32,31);r.addColorStop(0,'#2d211b98');r.addColorStop(1,'#2d211b00');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()
 const shade=[-1,1].map(s=>{let v=mesh(scene,new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:dot,transparent:true,depthWrite:false}),s*2,.119,-s*.59,2.77,1,1.72);v.castShadow=false;v.visible=false;return v})
 function fx(from,type,action){
  let b=battle;if(!b)return
  b.anim={from,type,action,dodge:b.guard36===1-from&&action!==3,start:performance.now()};b.guard36=action===3?from:null;note([532,224,740][type],.34,.08,[920,72,360][type])
 }
 function frame(){
  let b=battle,anim=b.anim,p=anim?clamp((performance.now()-anim.start)/740,0,1):1
  let k=Math.sin(p*Math.PI),impact=Math.sin(clamp((p-.46)*2.1,0,1)*Math.PI)
  let side=anim?.from?1:-1,t=anim?.type||0,guard=anim?.action===3
  for(let [i,o] of duo.children.entries()){
   let s=i?1:-1,attacking=s===side
   o.position.x=s*2-s*(attacking&&!guard?elan110(k)*1.75:guard?0:-.42*impact)
   o.position.z=-s*.59+(attacking||guard?0:guard?0:impact*(anim?.dodge?1.06:.33));if(!attacking&&anim?.dodge)o.position.y+=impact*.22
   o.rotation.y=-s*.85+(attacking?k*.36:guard?0:impact*(anim?.dodge?1.14:.4))*s
   o.rotation.z+=s*(attacking?.1*k:guard?0:.24*impact)
   if(opts.fx!==false){let q=attacking&&!guard?(k<.3?.16*Math.sin(k/.3*3.14):-.1*Math.sin((k-.3)/.7*3.14)):attacking?0:.17*impact;o.scale.y*=1-q;o.scale.x*=1+q*.5;o.scale.z*=1+q*.5}
   let shadow=shade[i];shadow.visible=!hall21&&(!b.capturing||i===0);shadow.position.x=o.position.x;shadow.position.z=o.position.z
   if(guard&&attacking)o.scale.y*=1-.14*k
   if(attacking&&!guard)o.position.y+=.23*k
  }
  cast37(anim,p)
 }
 function camera36(){
  let b=battle,p=b.anim?clamp((performance.now()-b.anim.start)/740,0,1):1
  let k=opts.fx===false?0:Math.sin(p*Math.PI),s=b.anim?.from?1:-1
  cam.zoom=1+.096*k;cam.updateProjectionMatrix()
  let offset=clamp(210/innerHeight,.18,.49)
  cam.position.set(4+s*k*3,23-k*3,32)
  cam.lookAt(-s*k*.44,.65-offset*.72,.51)
 }
 function end(b){if(b?.stage)b.stage.visible=false;trail.visible=false;for(let v of shade)v.visible=false;cam.zoom=1;cam.updateProjectionMatrix()}
 return {prepare,fx,frame,camera36,end}
})()
const icons36=arts74.signes
function stat36(a,left){
 let n=Math.max(0,Math.round(a.hp*100/max(a))),t=battle.friendly?a.i%3:arts74.type(a)
 return '<div class="vital36 type36-'+t+'">'+portrait(a,64)+'<div class="data36"><div><strong>'+title(a)+'</strong><span>Niv. '+a.l+'</span></div><div class="track36"><i style="width:'+n+'%;background:'+(n<=25?'#ed7352':n<50?'#f8bc54':'#75c37a')+'"></i></div><div><span>'+arts74.signes[t]+' '+(battle.friendly?types[t]:arts74.tag(a,battle))+'</span><b>'+a.hp+' / '+max(a)+' PV</b></div></div></div>'
}
function combat(switching=false){
 let b=battle,{a,e,boss,cd}=b,t=a.i%3
 handlers=[]
 const friendly=b.friendly,wait=locked||friendly&&!b.ready
 let html='<div class="row36">'+stat36(a,true)+'<div class="badge36">'+b.zone+'<small>'+(b.coop41?'BOSS EN DUO':friendly?'DUEL AMICAL':boss?(b.phase74?'PHASE 2':'PHASE 1'):'RENCONTRE')+' · '+(b.round||1)+'</small></div>'+stat36(e,false)+'</div>'+annonce97(b)
 html+=conseil97(b)
 html+='<div class="log36" role="status">'+b.log+'</div>'
 if(S.guide&&!friendly&&!boss&&!locked)html+='<div class="aide93">'+(!S.bag.Cocon?'Plus de cocon ! Tu peux fuir et en acheter à la boutique.':e.hp>max(e)*.6?'Choisis une attaque pour faire baisser ses PV.':'Il est fatigué : lance un cocon maintenant !')+'</div>'
 if(!friendly&&!locked&&(switching||!a.hp)){
  html+='<div class="reserve36">'+S.team.filter(v=>v!==a&&v.hp).map(v=>btn(portrait(v,38)+title(v)+' ♥ '+v.hp,()=>{if(locked||battle!==b)return;let free=!a.hp;b.a=v;lineup();if(free)combat();else turn(6)})).join('')+(a.hp?btn('Retour',()=>combat()):'')+'</div>'
 }else{
  let bonus=mult(a,e),power=n=>Math.round((n+a.l*.8)*bonus)+(a.evo?3:0)
  let sig=special38(b)
  let skills=[['✦','Charge',(a.evo?10:7)+' dégâts','neutral36'],[icons36[t],attacks[t][0],power(7)+' dégâts · × '+String(bonus).replace('.',','),'type36-'+t],[icons36[t],['Feu follet','Perle de soin','Ronce douce'][sig]||attacks[t][1],cd?'Recharge · '+cd:(power(13)+bonus38(b))+' dégâts · '+(['+5 si PV ≤ ½','+4 PV','bouclier 40 %'][sig]||'puissant'),'type36-'+t],['♢','Garde','+5 PV · bouclier','guard36']]
  if(!friendly)skills=arts74.skills(b)
  html+='<div class="moves36">'+skills.map(([ic,label,hint,cls],i)=>btn('<i>'+ic+'</i><span>'+label+'<small>'+hint+'</small></span>',()=>{if(battle!==b||wait||locked||i===2&&cd)return;b.coop41?cloud25.walk.group41.move(i):friendly?duelMove36(i):turn(i)},cls).replace('<button ',wait||i===2&&cd?'<button disabled ':'<button ')).join('')+'</div>'
  html+='<div class="kit36">'+(friendly?btn('Abandonner',()=>b.coop41?cloud25.walk.group41.end():stop36(b)):(!boss&&!b.asc?catch37(b,wait):'')+(b.asc?'':btn('⚗  Potion × '+S.bag.Potion,()=>turn(5)))+btn('⇄  Relève',()=>{if(!locked)combat(true)})+btn('Fuir',()=>finish('Tu prends la fuite.')))+'</div>'
 }
 show('',html,'fight battle36',true)
}
function anim36(b,side,move,loss){
 let unit=side?b.e:b.a;stage36.fx(side,unit.i%3,move);if(!b.friendly&&move<3){let m=arts74.choisi(unit,move);b.anim.art74=m.n>=100?arts74.type(unit)*7+[1,3,5,6][unit.i%4]:m.n;b.anim.element74=arts74.type(unit)}
 if(loss)setTimeout(()=>{if(b===battle)pop((loss>0?'−':'+')+Math.abs(loss),loss<0?(side?66:34):(side?34:66),loss<0?'#99ec89':'#fff3ba',43)},345)
}
// 0.97 · L'adversaire annonce ce qu'il va faire. À toi de choisir la bonne réponse.
const tactiques97={
 7:{nom:'Plein soleil',txt:'Il s’abrite, puis libère toute sa lumière. Garde-toi quand il se concentre.',cycle:['frappe','fort','abri','fort','charge']},
 15:{nom:'Jardin de spores',txt:'Ses sorts épuisent et il se soigne. Frappe fort pour couper ses soins.',cycle:['sort','fort','soin','fort','charge']},
 14:{nom:'Armure de givre',txt:'L’armure divise les dégâts par deux. Ta technique puissante la brise.',cycle:['frappe','fort','frappe','charge']},
 17:{nom:'Jeu des marées',txt:'Marée haute : il cogne. Marée basse : il craint tes coups.',cycle:['fort','fort','frappe','frappe']},
 16:{nom:'Accumulateur',txt:'À 3 charges, il foudroie. Ta technique puissante en retire une.',cycle:['frappe']},
 0:{nom:'Gardien',txt:'Il alterne coups et concentration. Garde-toi à temps.',cycle:['frappe','fort','charge']}
}
const tact97=b=>b.tact||(b.boss?tactiques97[b.e.i]||tactiques97[0]:null)
const haute97=b=>(b.turns||0)%4<2
function plan97(b){
 let {e}=b,des=dice(),elem=dice()<.75,force=dice(),t='frappe'
 if(b.charging)t='devaste'
 else if(b.boss){
  if(e.i===14&&b.armure97===undefined)b.armure97=true
  let c=tact97(b).cycle;t=c[(b.turns||0)%c.length]
  if(e.i===16){b.volts97=Math.min(3,(b.volts97||0)+1);if(b.volts97>=3)t='devaste'}
  if(t==='soin'&&e.hp>max(e)*.9)t='frappe'
 }else if(!S.guide&&(b.turns||0)>0){
  // Trois caractères : fonceur, prudent, malin.
  let [f,g,m]=[[.3,.05,.12],[.14,.2,.1],[.16,.08,.3]][e.i%3]
  if(des<f)t='fort';else if(des<f+g)t='garde';else if(des<f+g+m)t='sort';else if(des>.88&&e.hp<max(e)*.6)t='soin'
  if(t===b.dernier97&&t!=='frappe')t='frappe'
 }
 if(t==='abri')t='garde'
 b.dernier97=t
 return b.plan97={t,elem,force}
}
function degats97(b,a,e,p,guard=false){
 if(p.t==='devaste')return Math.max(1,Math.round((b.asc?.def||1)*max(a)*(guard?.1:.6)*(b.mou97?.6:1)*(b.petal38?.6:1)))
 let d=(b.asc?.def||b.force||1)*(4+p.force*3+e.l*.68)*(p.elem?arts74.coef(e,a):1)*({fort:1.55,sort:b.boss?.9:.6}[p.t]||1)*(guard?.26:1)*(b.phase74?1.18:1)
 if(b.boss&&e.i===17)d*=haute97(b)?1.3:.9;if(b.boss&&e.i===16)d*=.8
 return Math.max(1,Math.round((Math.round(d)-(arts74.type(a)===5?2:0))*(b.petal38?.6:1)*(b.mou97?.6:1)))
}
function defense97(b,a,e,m,j){
 let k=1,txt='',perce=m.don==='brise'
 if(b.friendly||a!==b.a)return {k,txt}
 if(b.plan97?.t==='garde'&&!perce){k*=.5;txt+=' · Paré'}
 if(b.boss&&e.i===14&&b.armure97){if(j===2||perce){b.armure97=false;txt+=' · Armure brisée !'}else{k*=.5;txt+=' · Armure'}}
 if(b.boss&&e.i===17&&!haute97(b)){k*=1.25;txt+=' · Marée basse'}
 if(b.boss&&e.i===16&&j===2&&b.volts97>0){b.volts97--;if(b.plan97?.t==='devaste'&&!b.charging)b.plan97={...b.plan97,t:'frappe'};txt+=' · −1 charge'}
 if(b.plan97?.t==='soin'&&(j===2||perce))b.coupe97=true
 return {k,txt}
}
const infos97={frappe:[signes110.epees,'Attaque'],fort:[signes110.impact,'Coup puissant'],sort:[signes110.comete,'Prépare un sort'],garde:[signes110.bouclier,'Se protège'],soin:[signes110.croix,'Va se soigner'],charge:['◎','Se concentre'],devaste:[signes110.danger,'Coup dévastateur']}
function annonce97(b){
 let {a,e}=b;if(b.friendly||!a.hp||!e.hp)return ''
 let p=b.plan97||(locked?null:plan97(b)),q=arts74.statut(b,e),t=tact97(b),html=''
 if(p){
  let [ic,nom]=infos97[p.t],d=['frappe','fort','sort','devaste'].includes(p.t)?'−'+degats97(b,a,e,p)+' PV':'',det=p.t==='garde'?'dégâts reçus ÷ 2':p.t==='soin'?'technique puissante = interrompu':p.t==='charge'?'gros coup au tour suivant':d
  if(p.t==='sort'){let m=arts74.liste(e).filter(m=>m.fx>=0&&m.lv<=e.l).at(-1);if(m)det+=' · '+arts74.mal[m.fx]}
  if(q&&(q.id===2||q.id===3)){ic='☾';nom=arts74.mal[q.id];det='perd son tour'}
  html='<div class="plan97 p97-'+p.t+'"><i>'+ic+'</i><div><small>VA FAIRE</small><b>'+nom+'</b><span>'+det+'</span></div></div>'
 }
 if(t){let etat=e.i===14?(b.armure97?'Armure active':'Armure brisée'):e.i===17?(haute97(b)?'Marée haute':'Marée basse'):e.i===16?'Charges '+'ϟ'.repeat(b.volts97||0)+'○'.repeat(3-(b.volts97||0)):'';html+='<div class="tact97"><b>'+t.nom+(etat?' · '+etat:'')+'</b><span>'+t.txt+'</span></div>'}
 return '<div class="cote97">'+html+'</div>'
}
function conseil97(b){
 if(locked||b.friendly||S.guide||(!b.boss&&S.wins+S.caught>7))return ''
 let p=b.plan97;if(!p)return ''
 let t={fort:'Gros coup annoncé : Garde l’amortit et te rend des PV.',devaste:'Coup dévastateur ! Utilise Garde maintenant.',garde:'Il se protège : profites-en pour te soigner ou lancer un cocon.',soin:'Il va se soigner : ta technique puissante peut l’en empêcher.',charge:'Il se concentre et n’attaque pas : frappe !'}[p.t]
 return t?'<div class="aide93">'+t+'</div>':''
}
function counter36(i,b,a,e){
 locked=true;combat()
 setTimeout(()=>{
  if(battle!==b)return
  if(!e.hp){sons99.cri(e,true);return win(false)}if(arts74.tour(b,a,e,i)){if(!e.hp)return win(false);locked=false;b.round=(b.round||1)+1;return combat()}
  let p=b.plan97||plan97(b),guard=i===3,coupe=b.coupe97;b.turns=(b.turns||0)+1;b.plan97=null;b.coupe97=false
  let passe=t=>{b.log=t;locked=false;b.round=(b.round||1)+1;combat()}
  if(p.t==='charge'){b.charging=true;note(90,.6,.1,220);return passe('⚠ '+title(e)+' concentre toute son énergie. Utilise Garde au prochain tour !')}
  if(p.t==='garde')return passe(b.log+' · '+title(e)+' reste sur ses gardes.')
  if(p.t==='soin'){
   if(coupe)return passe('Bien joué ! Ton coup a interrompu ses soins.')
   let v=Math.min(max(e)-e.hp,Math.round(max(e)*(b.boss?.1:.16)));if(b.boss&&!b.phase74)v=Math.min(v,max(e)-e.hp);e.hp+=v;anim36(b,1,3,-v);return passe(title(e)+' reprend '+v+' PV.')
  }
  let charged=p.t==='devaste';b.charging=false;if(e.i===16&&b.boss&&charged)b.volts97=0
  let crit74=!charged&&dice()<(arts74.type(e)===4?.20:.09),d=degats97(b,a,e,p,guard)
  d=Math.max(1,Math.round(d*(crit74?1.5:1)))
  let sort=p.t==='sort'?arts74.liste(e).filter(m=>m.fx>=0&&m.lv<=e.l).at(-1):null,impact74=sort&&!guard?arts74.applique(b,a,sort,.75):''
  b.petal38=false;b.mou97=false
  let loss=Math.min(a.hp,d)
  a.hp-=loss;b.log=(crit74?'Critique ! ':'')+(guard?'Coup amorti ! ':charged?'Coup dévastateur ! ':'')+title(a)+' perd '+loss+' PV.'+impact74
  anim36(b,1,1,loss);b.hit=tick;combat()
  setTimeout(()=>{if(b!==battle)return;locked=false;b.round=(b.round||1)+1;if(!S.team.some(v=>v.hp))finish('Défaite · le centre de soins est gratuit.');else combat()},752)
 },765)
}
// Duel sans mise. Les deux participants utilisent une copie de niveau 5.
function friendly36(remote=null,data=null){
 if(room>=0||flight18||cast||run17||battle||intro||placing)return msg('Reviens en plein air pour commencer.')
 closeUI();stand();target=null;locked=false
 const side=remote?data.side-1:0
 let id=remote?data.species[1-side]:(S.team[0].i+3)%18
 fight(id,false,false,null,true)
 if(!battle)return
 const b=battle
 stage36.end(b)
 Object.assign(b,{friendly:true,remote,side,a:creature(remote?data.species[side]:S.team[0].i,5),e:creature(id,5),ready:true,log:'Lilas te défie ! Les deux compagnons sont au niveau 5.',round:1})
 stage36.prepare(b);lineup()
 if(remote)sync36(b,data);else combat()
}
function end36(b,text){
 if(battle!==b)return
 clearTimeout(b.timer36);locked=false;finish(text)
}
function stop36(b){
 if(b!==battle)return
 if(b.remote)cloud25.duel36('stop',b.remote.code,b.remote.token).catch(()=>{})
 end36(b,'Duel terminé · ton équipe est intacte.')
}
function poll36(b){
 clearTimeout(b.timer36)
 b.timer36=setTimeout(async()=>{
  if(b!==battle||b.sending)return
  try{
   let d=await cloud25.duel36('poll',b.remote.code,b.remote.token)
   if(b!==battle||b.sending)return
   if(d.step>b.step||d.winner||b.log.startsWith('Connexion interrompue'))sync36(b,d)
   else poll36(b)
  }catch(e){if(b!==battle)return
   if(['expired','not_friends'].includes(e.message))return end36(b,'Le duel a expiré.')
   b.log='Connexion interrompue · nouvelle tentative…';combat();poll36(b)}
 },1600)
}
function sync36(b,d){
 if(b!==battle||d.step<b.step)return
 const side=b.side,first=b.step==null,other=1-side
 const delta=[b.a.hp-d.hp[side],b.e.hp-d.hp[other]]
 b.a.hp=d.hp[side];b.e.hp=d.hp[other];b.cd=d.cd[side];b.step=d.step;b.round=Math.floor(d.step/2)+1
 b.ready=false;locked=true
 const attacker=(d.step-1)%2===side?0:1,loss=delta[d.action===3?attacker:1-attacker]
 if(!first&&d.step>b.lastStep36&&d.action>=0)anim36(b,attacker,d.action,loss)
 b.lastStep36=d.step;b.log=d.winner?(d.winner===3?'Égalité !':d.winner===side+1?'Duel remporté !':'Ton adversaire remporte le duel.'):(d.step%2===side?'À toi de jouer !':'Au tour de ton ami…')
 if(!first&&loss&&!d.winner)b.log=(loss>0?'−':'+')+Math.abs(loss)+' PV · '+b.log
 combat()
 setTimeout(()=>{
  if(b!==battle)return
  if(d.winner)return end36(b,b.log)
  locked=false;b.ready=d.step%2===side;combat();poll36(b)
 },first?10:770)
}
async function duelMove36(i){
 const b=battle
 if(!b?.friendly||!b.ready||locked||i===2&&b.cd)return
 b.ready=false;locked=true
 if(b.remote){
  clearTimeout(b.timer36);b.sending=true;combat()
  try{const data=await cloud25.duel36('play',b.remote.code,b.remote.token,b.step,i);b.sending=false;sync36(b,data)}
  catch(e){if(battle!==b)return;b.sending=false;locked=false;b.ready=true;b.log='Action non confirmée. Réessaie.';combat();poll36(b)}
  return
 }
 function act(from,m){
  let a=from?b.e:b.a,e=from?b.a:b.e,guarded=b.last===3
  let key=from?'foeCd':'cd';b[key]=m===2?2:Math.max(0,(b[key]||0)-1)
  let loss=m===3?-Math.min(max(a)-a.hp,5):Math.min(e.hp,Math.max(1,Math.round((m===0?7:Math.round((m===1?11:17)*mult(a,e)))*(guarded?.26:1))))
  if(m===3)a.hp-=loss;else e.hp-=loss
  b.last=m;anim36(b,from,m,loss)
  b.log=title(a)+(m===3?' se protège.':' inflige '+loss+' dégâts.');combat()
 }
 act(0,i)
 setTimeout(()=>{if(battle!==b)return
  if(!b.e.hp)return end36(b,'Duel remporté contre Lilas !')
  act(1,b.round%4===0?3:!b.foeCd?2:b.round%2?1:0)
  setTimeout(()=>{if(battle!==b)return
   if(!b.a.hp)return end36(b,'Lilas remporte le duel !')
   b.round++;b.ready=true;locked=false;combat()
  },780)
 },780)
}
function duels36(){
 if(battle||intro||run17||cast||flight18||room>=0||placing)return msg('Les duels se jouent en plein air.')
 show('Duels amicaux','<p>Un contre un avec le premier compagnon de chaque équipe au niveau 5. Aucun objet, aucun gain ou perte de PV dans ta partie.</p>'+btn('Entraînement avec Lilas',()=>friendly36(),'green')+'<div id="list36"></div>'+(cloud25.online?'':btn('Créer un compte pour défier un ami',()=>inscription122.ouvrir('amis')))+btn('Retour',closeUI))
 if(!cloud25.online)return
 const box=$('list36')
 let busy=false,refreshTimer
 async function refresh(){
  clearTimeout(refreshTimer)
  if(!box.isConnected||$('veil').hidden||busy)return
  try{
   const [list,contacts]=await cloud25.duelList36()
   if(!box.isConnected||busy||$('veil').hidden)return
   box.replaceChildren()
   for(let p of contacts.filter(q=>q.kind==='friend')){
    const match=list.find(m=>m.code===p.code),row=document.createElement('div')
    row.className='line33';row.textContent=p.name||'Voyageur';box.append(row)
    function add(label,op){
     let el=document.createElement('button');el.textContent=label;row.append(el)
     el.onclick=async()=>{
      if(busy)return
      busy=true;el.disabled=true
      try{
       if(op==='invite'||op==='accept'){save();if(!await cloud25.flush())throw Error()}
       let d=await cloud25.duel36(op,p.code,match?.token)
       if(!box.isConnected||$('veil').hidden)return
       if(op!=='stop'&&d.step>=0)return friendly36({code:p.code,token:d.token},d)
       if(op==='invite')msg('Défi envoyé · ton ami peut accepter dans Duels.')
      }catch{msg('Défi indisponible. Actualise la liste.')}
      finally{el.disabled=false;busy=false}
      refresh()
     }
    }
    if(!match)add('Défier','invite')
    else{
     if(match.step>=0)add('Rejoindre le duel','poll')
     else if(match.mine)row.append(' · En attente')
     else add('Accepter','accept')
     add(match.mine?'Annuler':'Refuser','stop')
    }
   }
   if(!box.children.length)box.textContent='Ajoute un ami pour le défier.'
   if(box.isConnected)refreshTimer=setTimeout(refresh,3200)
  }catch{box.textContent='Duels entre comptes indisponibles sur cette version du serveur.'}
 }
 refresh()
}



function chance37(e){if(S.guide&&!S.caught&&e.hp<=max(e)*.6)return 1;return (.26+.72*(1-e.hp/max(e)))*(e.i>6?.79:1)}
function catch37(b,wait){
 let off=wait||!S.bag.Cocon
 return btn('<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true"><circle cx="26" cy="29" r="20" fill="#ffb041" stroke="#fff4ba" stroke-width="3"/><path d="M7 25Q24 35 45 25L45 31Q24 41 7 31Z" fill="#98502a"/><circle cx="26" cy="32" r="6" fill="#fff5c3" stroke="#88411c" stroke-width="3"/><path fill="#9cdb69" stroke="#28594b" stroke-width="2" d="M26 17Q7 17 9 4Q21 3 26 13Q28 1 43 2Q42 16 26 17Z"/></svg><span>Attraper '+title(b.e)+'<small>'+(S.bag.Cocon?'Cocon × '+S.bag.Cocon+'　·　'+Math.round(chance37(b.e)*100)+' % de chances':'Plus de cocons')+'</small></span>',()=>{if(!off&&battle===b)turn(4)},'catch36').replace('<button ',off?'<button disabled ':'<button ')
}
function spell37(root){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=96
 const ctx=canvas.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48)
 for(let [r,a] of [[0,1],[.24,.72],[.58,.22],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
 const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(canvas),blending:T.AdditiveBlending,depthWrite:false}))
 root.add(glow)
 const sphere=new T.SphereGeometry(1,16,12),gem=new T.OctahedronGeometry(1),ring=new T.TorusGeometry(1,.023,6,56)
 function part(geo,opacity=1){
  let v=new T.Mesh(geo,new T.MeshBasicMaterial({transparent:true,opacity,depthWrite:false,side:T.DoubleSide}))
  root.add(v);return v
 }
 const shell=part(new T.IcosahedronGeometry(1,1),.18),wire=part(shell.geometry,.45),core=part(sphere),rings=[part(ring),part(ring)]
 wire.material.wireframe=true
 const bits=Array.from({length:44},()=>part(gem))
 const ribbons=Array.from({length:3},()=>{
  let h=new T.BufferGeometry(),idx=[]
  h.setAttribute('position',new T.BufferAttribute(new Float32Array(26*6),3))
  for(let i=0;i<50;i+=2)idx.push(i,i+1,i+2,i+1,i+3,i+2)
  h.setIndex(idx);let v=part(h);v.frustumCulled=false;return v
 })
 const palettes=[['#6fdb44','#cdff53','#ffffc4'],['#ff4924','#ffac1d','#fff8a4'],['#238cff','#4aeaff','#eeffff'],['#ff9941','#ffdf67','#fffceb'],['#35e3c9','#86ffff','#faffff']]
 return (a,p)=>{
  root.visible=!!a&&p<1&&opts.fx!==false
  if(!root.visible)return
  let s=a.from?1:-1,t=a.action===3?4:a.action===0?3:a.type,c=palettes[t],power=a.action===2?1.32:1
  let key74=a.art74??0;if(a.element74>=3&&a.action!==0)c=[['#75e0fd','#a3eaff','#efffff'],['#ffac29','#ffe33e','#ffffcf'],['#b58054','#ffc477','#ffecad'],['#8e5de6','#d285fa','#ffdafa'],['#ffdb68','#fff899','#fff']][a.element74-3];power*=1+(key74%4)*.078;let travel=Math.min(1,p/.52),burst=Math.max(0,(p-.52)/.48),fade=Math.sin(Math.PI*p),hit=Math.sin(Math.PI*burst),shield=t===4
  function path(u,j){
   let wave=Math.sin(u*Math.PI),angle=j*2.094+u*(5+key74%11)+p*(2+key74%7),r=(t===3?.08:t===1?.17:.32)*wave*power
   return [s*(2-4*u),1.13+wave*(t===3?.2:.34+key74%6*.135)+Math.sin(u*Math.PI*(key74%5+1))*.13+Math.sin(angle)*r,s*(1.18*u-.59)+Math.cos(angle)*r]
  }
  let center=shield?[s*2,1,-s*.59]:path(travel,0)
  for(let o of [shell,wire,core,glow])o.position.set(...center)
  for(let o of [shell,wire]){
   o.visible=shield;o.scale.setScalar(1.43*Math.pow(fade,.35));o.rotation.y=p*2;o.material.color.set(c[1]);o.material.opacity=fade*(o===wire?.7:.16)
  }
  glow.material.color.set(c[0]);glow.scale.setScalar((shield?2:2.1+hit*2)*power*fade)
  core.visible=!shield;core.material.color.set(c[2]);core.scale.setScalar(power*.32*fade*(1-burst))
  rings.forEach((v,j)=>{
   v.position.set(...center);v.rotation.set(j?1.42:.24,j?0:s*.72,p)
   v.material.color.set(c[j+1]);v.material.opacity=shield?fade:hit*(1-burst)
   v.scale.setScalar(shield?1.36*fade:(.32+burst*(j?2.45:1.8))*power)
  })
  ribbons.forEach((v,j)=>{
   v.visible=!shield&&burst<.78
   if(!v.visible)return
   let attr=v.geometry.attributes.position
   for(let i=0;i<=25;i++){
    let f=i/25,u=clamp(p/.52-(1-f)*.74,0,1),[x,y,z]=path(u,j),w=(j===0?.135:.065)*power*f*(1-burst)
    attr.setXYZ(i*2,x,y+w,z);attr.setXYZ(i*2+1,x,y-w,z)
   }
   attr.needsUpdate=true;v.material.color.set(c[j]);v.material.opacity=.95*(1-burst)
  })
  bits.forEach((v,i)=>{
   let angle=i*2.4+p*2,r=(.17+i%8*.05+burst*1.6)*power,sz=(.03+i%6*.012)*fade*power
   let [x,y,z]=shield?center:path(Math.max(0,travel-i*.013*(1-burst)),i%3)
   if(shield){r=1.28;y=.16+(i/44+p)%1*2.18}
   v.position.set(x+r*Math.cos(angle),Math.max(.18,y+(shield?0:r*Math.sin(angle)+burst*.37)),z+(shield?r*Math.sin(angle):Math.sin(i*3.73)*r*.68))
   v.rotation.set(angle*.35,p*5,angle-1.57);v.geometry=(key74%3===0)?sphere:gem
   v.scale.set(sz,sz*(t===2?1.24:t===3?4:2.1),sz*(t===0?.28:1));v.material.color.set(c[i%3]);v.material.opacity=Math.min(1,fade*2)
  })
 }
}


const harvest37=[
 ['🥕','Carotte',75,3,7,'#ff8536'],['🍅','Tomate',120,4,9,'#ff513c'],['🎃','Courge',180,2,26,'#ffab21'],['🍎','Pommier',240,3,13,'#ea3546'],['🍐','Poirier',300,4,12,'#bed844'],['🥚','Œuf',150,2,11]
]
let seed37=0,lastFarm37='',lastMinute37=-1,owner37
function field37(){
 if(!S.farm37){
  S.farm37={plots:Array(9).fill(null),stock:[0,0,0,0,0,0],hens:[0]}
  if(S.plant){S.farm37.plots[4]={id:0,end:S.plant};S.plant=0}
 }
 return S.farm37
}
function water37(p,manual=false){
 if(p&&!p.wet&&p.end>S.clock){p.wet=true;p.end=S.clock+(p.end-S.clock)*(manual===true?.60-.15*atelier60.tier(4):.60);if(manual===true)atelier60.xp(4,2)}
}
const beds37=Array.from({length:9},(_,i)=>{
 const x=(i%3-1)*1.48,z=(Math.floor(i/3)-1)*.62,g=group(crops,x,.14,z)
 let soil=B(g,'#623d32',0,0,0,1.42,.022,.52),plant=group(g),tree=group(g)
 C(tree,'#894726',0,.35,0,.13,.73,.13)
 L(tree,'#739b38',0,.94,0,1.23,1.12,.96)
 L(tree,'#91ba49',.15,1.24,0,.84,.72,.74)
 let fruit=[],veg=[]
 for(let j=0;j<3;j++){
  let a=(j-1)*.43
  fruit.push(O(tree,'#ea3546',a,.95+(j%2)*.28,.39-Math.abs(a)*.34,.22,.24,.22))
  veg.push(O(plant,'#ff8536',a,.13,0,.37,.31,.36))
  for(let k of [-1,1])K(plant,leaf,a+.052*k,.36,0,.16,.29,.16).rotation.z=-k*.48
 }
 return {soil,tree,plant,fruit,veg}
})
function farmTick37(force=false){
 if(!S||!S.bag||(!force&&owner37===S&&lastMinute37===Math.floor(S.clock)))return
 owner37=S;lastMinute37=Math.floor(S.clock)
 let f=field37()
 if(S.sky===2)f.plots.forEach(water37)
 let key=f.plots.map(p=>p?p.id+':'+p.wet+':'+(p.end<=S.clock):'-').join('|')
 if(lastFarm37===key)return
 lastFarm37=key
 f.plots.forEach((p,i)=>{
  let {soil,plant,tree,fruit,veg}=beds37[i]
  soil.visible=!!p?.wet;plant.visible=!!p&&p.id<3;tree.visible=!!p&&p.id>=3
  if(!p)return
  let ready=p.end<=S.clock
  plant.scale.y=ready?1:.48
  for(let v of [...fruit,...veg]){
   v.visible=ready;let color=harvest37[p.id][5]
   v.material=mats[color]??=new T.MeshStandardMaterial({color})
  }
 })
}
function farm37(tab=0,info=''){
 farmTick37(true)
 let f=field37(),bag=S.bag
 handlers=[]
 const again=(text)=>{save();farm37(tab,text)}
 const timer=end=>Math.ceil((end-S.clock)/3)+' s'
 const tile=(icon,name,sub,fn,cls='')=>btn('<i>'+icon+'</i><span>'+name+'<small>'+sub+'</small></span>',fn,'farmTile '+cls)
 let html='<div class="farmHead"><strong>Les jardins de Mossyvale</strong><span>🌱 '+bag.Graine+'　🪙 '+S.money+'</span></div><div class="farmTabs">'+['Potager','Poules','Marché','Élevage','Atelier'].map((n,i)=>btn(n,()=>farm37(i),i===tab?'active37':'')).join('')+'</div>'
 const favori=[0,1,2,4][season()];if(tab===0){
  html+='<div class="seeds37">'+harvest37.slice(0,5).map(([ic,n,d],i)=>tile(ic,n,(i===favori?'☀ Saison · ':'')+Math.ceil(d*(i===favori?.7:1)/3)+' s',()=>{seed37=i;farm37()},i===seed37?'active37':'')).join('')+'</div><div class="plots37">'
  html+=f.plots.map((p,i)=>{
   if(!p)return tile('＋','Planter','1 graine',()=>{
    if(!bag.Graine)return farm37(0,'Achète des graines au marché.')
    bag.Graine--;f.plots[i]={id:seed37,end:S.clock+harvest37[seed37][2]*(seed37===favori?.7:1)};again('Semis en terre !')
   },'empty37')
   let [ic,n,d,count]=harvest37[p.id],ready=S.clock>=p.end
   return tile(ic,n,ready?'Récolter × '+count:(p.wet?'💧 ':'Arroser · ')+timer(p.end),()=>{
    if(!ready){if(!p.wet){water37(p,true);return again('Arrosé ! Temps restant réduit de '+(40+15*atelier60.tier(4))+' %.')}
     if(p.id>=3)return farm37(0,'Les fruits mûrissent pendant tes promenades.')
     return farm37(0,'Déjà arrosé. Reviens après une promenade.')}
    atelier60.xp(4);if(!p.id){bag.Carotte+=count;bag.Graine++;S.grown++;award()}else f.stock[p.id]+=count
    f.plots[i]=null
    if(p.id>=3)f.plots[i]={id:p.id,end:S.clock+d*(p.id===favori?.7:1)}
    again('Récolte ajoutée · +'+count+' '+ic)
   },ready?'ripe37':p.wet?'wet37':'')
  }).join('')+'</div>'
  html+=btn('💧 Tout arroser',()=>{f.plots.forEach(p=>water37(p,true));again('Les semis sont arrosés.')})
  if(f.plots.some(p=>p?.id>=3))html+=btn('Retirer un arbre',()=>show('Verger',f.plots.map((p,i)=>p?.id>=3?btn('Retirer '+harvest37[p.id][1]+' · case '+(i+1),()=>{f.plots[i]=null;again('Arbre retiré.')}):'').join('')+btn('Retour',()=>farm37())))
  info||='La pluie arrose aussi tes plantations. Quitte le menu pour les voir pousser.'
 }else if(tab===1){
  html+='<div class="plots37">'+['Griotte','Noisette','Plume'].map((n,i)=>{
   let end=f.hens[i]
   return tile('🐔',n,end==null?'Adopter · 35 pièces':!end?'Nourrir · 1 graine':end>S.clock?timer(end):'Ramasser 2 œufs',()=>{
    if(end==null){if(S.money<35)return farm37(1,'Il te faut 35 pièces.');S.money-=35;f.hens[i]=0;return again(n+' rejoint ton élevage !')}
    if(!end){if(!bag.Graine)return farm37(1,'Achète des graines au marché.');bag.Graine--;f.hens[i]=S.clock+150;return again(n+' a bien mangé.')}
    if(end<=S.clock){f.stock[5]+=2;f.hens[i]=0;return again('+2 œufs')}
   },end&&end<=S.clock?'ripe37':'')
  }).join('')+'</div>'
  info||='Chaque poule pond deux œufs en 50 secondes après son repas.'
 }else if(tab>=3){html+=prairie69(tab,tile,timer,again)}else{
  html+='<div class="plots37">'+harvest37.map(([ic,n,d,q,price],i)=>{
   if(!i)price=atelier60.price("Carotte");let stock=i?f.stock[i]:bag.Carotte
   return tile(ic,(['Carotte','Tomate','Courge','Pomme','Poire','Œuf'][i])+' × '+stock,'Vendre · '+price+' pièces',()=>{
    if(!stock)return farm37(2,'Stock épuisé.')
    if(i)f.stock[i]--;else bag.Carotte--
    S.money+=price;again('Vendu ! +'+price+' pièces')
   },stock?'ripe37':'')
  }).join('')+'</div>'+btn('🌱 Acheter 3 graines · 12 pièces',()=>{if(S.money<12)return farm37(2,'Il te faut 12 pièces.');S.money-=12;bag.Graine+=3;again('+3 graines')})
  info||='Clique sur un produit pour en vendre une unité.'
 }
 if(tab===2)html+=prairie69(2,tile,timer,again)
 show('',html+'<p role="status">'+info+'</p>'+btn('Retour dans la vallée',closeUI,'green'),'farm37')
}


// Le papier de l’atlas suit les courbes utilisées par le terrain 3D.
function regions38(g,ground){

 // Les quatre textures régionales rencontrent le sol central à la fin de son dégradé.
 g.save();g.beginPath();g.rect(-25,-25,50,50);g.clip();g.drawImage(ground,-32,-32,64,64);g.restore()
 for(let i=0;i<4;i++){
  const vertical=i%2,sign=i<2?-1:1,edge=24.5
  g.save();g.beginPath()
  if(vertical)g.rect(-10,sign<0?-50:edge,26,25.5)
  else g.rect(sign<0?-50:edge,-12,25.5,24)
  g.clip();terrain20(g,i,false);g.restore()
 }
}
function source38(g,x){
 g.save();g.translate(x,-19)
 function blob(x,y,a,b,k){g.fillStyle=k;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()}
 blob(0,-1.1,3.55,2.4,'#649684')
 for(let [u,v,h] of [[-1.7,-1.6,3],[1.6,-1.6,3.65],[0,-2.1,4.36]]){
  g.save();g.translate(u,v);g.scale(h/4,h/4)
  for(let [k,path] of [['#517993',[-2.8,1,0,-4,2.9,1]],['#92bace',[-2.8,1,0,-4,-.36,1]],['#fffefa',[-1.42,-1.46,0,-4,1.53,-1.35,.61,-1.93,.12,-1.4,-.48,-2.1]]]){
   g.beginPath();for(let j=0;j<path.length;j+=2)g.lineTo(path[j],path[j+1]);g.fillStyle=k;g.fill()
  }g.restore()
 }
 blob(0,.15,2.18,1.18,'#438e9f');blob(0,.23,1.95,1,'#73d3d5')
 blob(0,-1.74,1.21,.67,'#274f66')
 for(let j=-3;j<=3;j++){g.fillStyle=j%2?'#b9f4f3':'#6dc8dc';g.fillRect(j*.25-.12,-1.73,.26,1.92);blob(j*.33,.14+.14*Math.cos(j*2),.42,.23,'#f3ffff')}
 for(let s of [-1,1])for(let j=0;j<3;j++)blob(s*(1.56+j*.42),.63-j*.52,.45,.34,j%2?'#617984':'#98adb0')
 g.restore()
}
function plots38(c,x,y,unit,mini){
 if(!S?.bag)return
 let plots=field37().plots,sz=Math.max(4,unit*1.03)
 if(mini&&Math.hypot(x,y)>190)return
 c.save();c.translate(x,y)
 c.scale(sz,sz)
 function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
 rect(-1.67,-1.67,3.34,3.34,'#48382c');rect(-1.57,-1.57,3.14,3.14,'#ffe7aa')
 plots.forEach((p,i)=>{
  let a=i%3-1,b=Math.floor(i/3)-1,ready=p&&p.end<=S.clock
  rect(a-.45,b-.45,.9,.9,ready?'#457233':p?.wet?'#496d80':'#966041')
  if(!p){rect(a-.28,b-.08,.56,.14,'#c38b65');return}
  c.fillStyle=ready?['#ff9b37','#ff6453','#ffbd40','#ff5555','#d1ed57'][p.id]:'#b7ed76'
  c.beginPath();c.arc(a,b+.06,ready?.33:.21,0,7);c.fill()
  rect(a-.06,b-.36,.26,.18,'#e8fc83')
 })
 c.restore()
}


function wild38(w,a,r,d){
 let night=S.clock%1440<360||S.clock%1440>1140
 let sleep=night&&!(w.i>=25&&species68[w.i-25][7]===2)&&![10,12,22].includes(w.i)&&d>3
 if(sleep){
  express35(a,tick*.24,2)
  a.position.set(w.x,groundY(w.x,w.z),w.z)
  let t=Math.sin(tick*1.9+w.phase);a.scale.set(1.09,.61+.032*t,1.04);a.rotation.x=.43;a.rotation.z=.13+t*.025
  if(!a.userData.zz38){
   let cv=document.createElement('canvas');cv.width=cv.height=128
   let c=cv.getContext('2d');c.font='bold 54px Georgia';c.fillStyle='#fffbda';c.lineWidth=7;c.strokeStyle='#435480'
   for(let [x,y] of [[15,107],[68,53]]){c.strokeText('z',x,y);c.fillText('z',x,y)}
   let v=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),depthWrite:false}));a.add(v);a.userData.zz38=v
  }
  let v=a.userData.zz38;v.visible=true;v.position.set(.4,1.69+t*.11,-.44);v.scale.set(.55,.93,1);return true
 }
 if(a.userData.zz38)a.userData.zz38.visible=false
 return false
}
function special38(b){return !b.friendly&&b.a.i>=22?b.a.i-22:-1}
function bonus38(b){return special38(b)===0&&b.e.hp<=max(b.e)/2?5:0}
function evolution38(a){
 let before=title(a)
 a.evo=true;a.hp=max(a);follow();save()
 handlers=[]
 show('','<div class="ritual38"><small>✦　ÉVOLUTION　✦</small><div class="halo38"><canvas width="440" height="440"></canvas></div><strong>'+before+'</strong></div>'+btn('Continuer',closeUI,'green'),'evolution38',true)
 const card=$('panel').querySelector('.ritual38'),cv=card.querySelector('canvas'),ctx=cv.getContext('2d')
 const studio=new T.Scene(),eye38=new T.OrthographicCamera(-1.04,1.04,1.04,-1.04,.1,15)
 eye38.position.set(.8,1.5,4);eye38.lookAt(0,.68,0)
 let light=new T.DirectionalLight('#fff0d6',2.2);light.position.set(-2,4,3)
 studio.add(light,new T.HemisphereLight('#fffaff','#e9cfc5',2))
 const model=pet(studio,a.i,a.rare),rt=new T.WebGLRenderTarget(440,440),pixels=new Uint8Array(440*440*4)
 rt.texture.colorSpace=T.SRGBColorSpace
 function pose(){
  let prev=R.getRenderTarget(),alpha=R.getClearAlpha(),col=R.getClearColor(new T.Color())
  R.setRenderTarget(rt);R.setClearColor(0,0);R.render(studio,eye38);R.readRenderTargetPixels(rt,0,0,440,440,pixels)
  R.setRenderTarget(prev);R.setClearColor(col,alpha)
  ctx.putImageData(new ImageData(new Uint8ClampedArray(pixels.buffer),440,440),0,0)
 }
 pose()
 let delay=opts.fx===false||matchMedia('(prefers-reduced-motion: reduce)').matches?0:1500
 if(delay)cv.animate([{transform:'scaleY(-1) scale(.8)'},{transform:'scaleY(-1) scale(.63) rotateY(360deg)',filter:'brightness(4)',offset:.49},{transform:'scaleY(-1) scale(1.1) rotateY(720deg)',filter:'brightness(1.45)',offset:.68},{transform:'scaleY(-1)'}],{duration:delay*2})
 setTimeout(()=>{
  if(card.isConnected&&!$('veil').hidden){grow(model,a);pose();card.querySelector('strong').textContent=title(a);note(840,.32)}
  rt.dispose()
 },delay)
}

// 0.39 · Raccourcis flottants et appareil photo
const journal39=(()=>{
 const nav=$('nav'),labels=['Sac','Équipe','Atlas','Quêtes','Carte','Vélo']
 const emblems=[
 '<path fill="#8b472c" d="M12 14C12 2 28 2 28 14H24Q20 4 16 14Z"/><rect x="5" y="10" width="30" height="27" rx="10" fill="#b45632"/><rect x="7" y="9" width="26" height="25" rx="8" fill="#ef9851"/><path fill="#c86435" d="M8 16Q20 25 32 16V22Q20 30 8 22Z"/><rect x="11" y="24" width="18" height="10" rx="4" fill="#a94527"/><rect x="12" y="23" width="16" height="8" rx="3" fill="#fabc62"/><path fill="#ffe997" d="M17 17H23V24H17Z"/><path fill="#639346" d="M27 14Q23 3 35 4Q36 14 27 14"/>',
 '<path fill="#34725b" d="M4 23C4 11 15 11 20 11Q28 9 35 4L34 21Q39 36 20 37Q2 36 4 23"/><path fill="#81be69" d="M6 22Q6 10 2 6Q14 5 19 13Q28 7 34 6Q30 11 33 21Q36 33 20 34Q4 33 6 22"/><ellipse fill="#fff5c3" cx="20" cy="27" rx="9" ry="6"/><path fill="#397c47" d="M20 14Q10 1 24 2L22 11Q24 4 31 4Q30 13 20 14"/><g fill="#42342c"><circle cx="13" cy="21" r="2"/><circle cx="27" cy="21" r="2"/><path d="M17 25Q20 30 23 25Z"/></g><path stroke="#f59a81" stroke-width="2.5" d="M8 25h5m14 0h5"/>',
 '<rect fill="#684634" x="6" y="5" width="28" height="32" rx="4"/><rect x="8" y="6" width="25" height="28" rx="3" fill="#fff6cd"/><rect x="6" y="3" width="27" height="28" rx="4" fill="#428b83"/><path fill="#245955" d="M9 3H13V31H9Z"/><path fill="#f8d37e" d="M22 8L25 14L31 17L25 20L22 26L19 20L14 17L19 14Z"/><circle cx="22" cy="17" r="3" fill="#fff9cd"/><path fill="#d86641" d="M23 30H29V39L26 36L23 39Z"/>',
 '<rect x="6" y="6" width="28" height="31" rx="5" fill="#934827"/><rect x="8" y="6" width="24" height="28" rx="3" fill="#fff7d5"/><rect x="13" y="3" width="14" height="7" rx="3" fill="#d99537"/><path stroke="#b18659" stroke-width="2" d="M12 15H27M12 20H23M12 25H19"/><circle cx="29" cy="28" r="9" fill="#d8594c"/><path stroke="white" stroke-width="3" d="M25 28L28 31L34 24" fill="none"/>',
 art[4]+'<circle cx="28" cy="15" r="7" fill="#cf4f36"/><circle cx="28" cy="15" r="3" fill="#fff4cb"/>',
 art[5]+'<path d="M26 13H37L35 19H29Z" fill="#ca7945"/><path fill="#64984f" d="M32 13L27 6Q32 5 33 10Q35 4 39 5L35 13Z"/>'
 ]
 nav.querySelectorAll('button').forEach((b,i)=>{
  b.removeAttribute('title');b.setAttribute('aria-label',labels[i]);b.setAttribute('aria-keyshortcuts',i+1)
  b.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true" style="stroke:none;overflow:visible">'+icones91.menu[i]+'</svg><span>'+labels[i]+'</span><kbd>'+(i+1)+'</kbd>'
 })
 const btn39=document.createElement('button')
 btn39.id='camera39';btn39.title='Mode photo · P';btn39.setAttribute('aria-label','Mode photo')
 btn39.innerHTML='<svg width="20" height="18" viewBox="0 0 24 20"><path fill="currentColor" d="M2 4H6L8 1H16L18 4H22Q24 4 24 7V17Q24 19 22 19H2Q0 19 0 17V7Q0 4 2 4"/><circle cx="12" cy="11" r="5" stroke="#fff4c9" stroke-width="2" fill="none"/></svg>'
 $('view').after(btn39)
 const ui=document.createElement('div')
 ui.id='photo39';ui.hidden=true
 ui.innerHTML='<div class="top39">✦　Mode photo　·　ZQSD déplacer　·　Glisser pour tourner　·　Molette pour zoomer</div><div class="controls39"><button>Recentrer</button><button>Prendre la photo</button><button>Quitter · Échap</button></div>'
 document.body.append(ui)
 const [reset,snap,exit]=ui.querySelectorAll('button')
 const eye39=new T.PerspectiveCamera(54,1,.055,145),aim=new T.Vector3(),held=new Set()
 let a,h,r,drag,previous,photo=false,capture=false,x=0,z=0,moved=0,zone=''
 function center(){
  aim.set(pos.x,groundY(pos.x,pos.z)+.9,pos.z);a=.23;h=.41;r=5.8
 }
 function toggle(){
  if(!photo){
   if(!S.name||!$('veil').hidden||intro||battle||flight18||cast||placing||run17||room>=0||jy>.02)return msg('Pose-toi dehors pour prendre une photo.')
   keys={};target=null;center();held.clear();drag=null
   previous=[hero.visible,dome.visible,clouds.visible,scene.fog]
   lens34.hide()
   document.exitPointerLock?.()
  }else{
   ;[hero.visible,dome.visible,clouds.visible,scene.fog]=previous
   keys={};capture=false
  }
  photo=!photo;ui.hidden=!photo;document.body.classList.toggle('taking39',photo);if(typeof photo110!=='undefined')photo?photo110.entrer():photo110.sortir()
 }
 function download(toile110){
  capture=false;note(1400,.05,.05);setTimeout(()=>note(900,.06,.05),70)
  toile110.toBlob(blob=>{
   if(!blob)return
   const url=URL.createObjectURL(blob),link=document.createElement('a')
   link.href=url;link.download='Mossyvale-'+Date.now()+'.png';link.click()
   setTimeout(()=>URL.revokeObjectURL(url),12000)
   snap.textContent='Photo prise ✓';setTimeout(()=>snap.textContent='Prendre la photo',1250)
  },'image/png')
 }
 btn39.onclick=exit.onclick=toggle;reset.onclick=center;snap.onclick=()=>capture=true
 for(let type of ['keydown','keyup'])window.addEventListener(type,e=>{
  if(!photo&&(e.code!=='KeyP'||type!=='keydown'||!$('veil').hidden||e.target.matches?.('input,textarea,[contenteditable]')||e.ctrlKey||e.altKey||e.metaKey))return
  let k=zqsd110(e.key)
  e.stopImmediatePropagation();e.preventDefault()
  if(type==='keyup'){held.delete(k);return}
  if(e.repeat)return
  if(k==='p'||k==='escape')toggle()
  else if(k===' '||k==='enter')capture=true
  else held.add(k)
 },true)
 window.addEventListener('blur',()=>{held.clear();drag=null})
 ui.onpointerdown=e=>{if(e.target!==ui)return;ui.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]}
 ui.onpointermove=e=>{if(!drag)return;a-=(e.clientX-drag[0])*.007;h=clamp(h+(e.clientY-drag[1])*.006,-.08,1.48);drag=[e.clientX,e.clientY]}
 ui.onlostpointercapture=ui.onpointercancel=ui.onpointerup=()=>drag=null
 ui.onwheel=e=>{if(!e.target.closest('#studio110'))e.preventDefault();if(e.target.closest('#studio110'))return;r=clamp(r*Math.exp(clamp(e.deltaY*.001,-.5,.5)),1.25,18)}
 function frame(dt){
  if(photo){
   let u=(+held.has('d')-held.has('q'))*dt*4,v=(+held.has('s')-held.has('z'))*dt*4
   aim.x=clamp(aim.x+u*Math.cos(a)+v*Math.sin(a),pos.x-12,pos.x+12)
   aim.z=clamp(aim.z-u*Math.sin(a)+v*Math.cos(a),pos.z-12,pos.z+12)
   aim.y=groundY(aim.x,aim.z)+.9
   eye39.aspect=innerWidth/innerHeight;eye39.updateProjectionMatrix()
   eye39.position.set(aim.x+Math.sin(a)*r*Math.cos(h),Math.max(.55,aim.y+Math.sin(h)*r),aim.z+Math.cos(a)*r*Math.cos(h))
   eye39.lookAt(aim);dome.visible=clouds.visible=true;scene.fog=haze
   let img110=null;if(typeof photo110!=='undefined')img110=photo110.rendre(eye39,dt,capture);else R.render(scene,eye39);if(capture)download(img110||R.domElement)
   return true
  }
  if(dist(pos.x,pos.z,x,z)>.003)moved=tick
  x=pos.x;z=pos.z;nav.classList.toggle('moving39',tick-moved<.52)
  if(!intro&&S.name&&!battle&&$('veil').hidden&&!flight18&&!run17){
   let n=room>=0?(room===11&&monde72.porte?monde72.porte.name:places[room]):isles18[isle18(x,z)]?.[2]||district48(x,z)?.name||lands[region(x,z)]||'Mossyvale'
   if(n&&zone!==n){
    zone=n
    if(!document.getElementById('cross20')){
     let title=document.createElement('div');title.id='cross20';title.textContent='✧　'+n+'　✧';document.body.append(title)
     title.animate([{opacity:0},{opacity:1,offset:.18},{opacity:1,offset:.75},{opacity:0}],{duration:2200}).onfinish=()=>title.remove()
    }
   }
  }
  return false
 }
 return {frame}
})()

// Le carnet reprend les objets et les actions de la partie active.
function page39(tab,title39,left,right,summary=''){
 document.getElementById('cross20')?.remove();const previous=$('panel').querySelector('.scroll39'),top=previous?.dataset.tab==tab?previous.scrollTop:0
 let nav=['Sac','Équipe','Atlas','Profil'].map((n,i)=>btn(n,()=>[bag,team,atlas,profile39][i](),tab===i?'on39':'')).join('')
 show('','<div class="binding39"><div class="tabs39">'+nav+'</div><div class="pages39"><section><div class="heading39"><h2>'+title39+'</h2><small>'+summary+'</small></div><div class="scroll39" data-tab="'+tab+'">'+left+'</div></section><section class="detail39">'+right+'</section></div></div>','carnet39')
 $('panel').querySelector('.scroll39').scrollTop=top
}
function vignette39(body,t=0){
 return '<div class="scene39 biome'+t+'"><svg viewBox="0 0 360 152" preserveAspectRatio="none" aria-hidden="true"><circle cx="284" cy="39" r="22" fill="#fff5c3"/><path fill="#fffdf3" opacity=".8" d="M25 42q6-15 20-10q14-25 34 1q17-4 23 9ZM183 24q6-12 15-7q13-19 25 0q14-4 21 7Z"/><path fill="#426d65" opacity=".28" d="M0 94Q58 21 138 87T272 69Q314 34 360 65V152H0"/><path fill="var(--hill)" d="M0 100Q60 57 184 114Q285 50 360 96V152H0"/><path fill="#fff8d3" opacity=".34" d="M0 108Q65 78 191 119T360 100V152H0"/><ellipse cx="180" cy="132" rx="72" ry="9" fill="#345246" opacity=".19"/>'+[25,52,75,279,310,341].map((x,i)=>'<g transform="translate('+x+' '+(117+14*Math.sin(i))+')"><path d="M0 4V-9" stroke="#54805e" stroke-width="2"/><circle cy="-10" r="5" fill="'+(i%2?'#fff5cd':'#ffce76')+'"/></g>').join('')+'</svg><div>'+body+'</div></div>'
}
function bag(k,cat=0){
 handlers=[]
 let a=S.team[0],items=poche73.ordre(Object.keys(S.bag).filter(n=>Object.hasOwn(supplies,n))),foods=[...fruits27,'Carotte','Poisson']
 let filtered=items.filter(n=>!cat||cat===(foods.includes(n)?1:['Potion','Cocon'].includes(n)?2:3))
 if(!filtered.includes(k))k=filtered.find(n=>S.bag[n]>0&&fruits27.includes(n))||filtered.find(n=>S.bag[n])||filtered[0]
 let filters=['Tout','Vivres','Combat','Matériaux'].map((n,i)=>btn(n,()=>bag(null,i),cat===i?'on39':'')).join('')
 let grid=filtered.map(n=>btn('<div class="thing39" style="background:'+supplies[n][0]+'">'+supply(n)+'</div><strong>'+n+'</strong><em>'+S.bag[n]+'</em>',()=>bag(n,cat),'square39 '+(n===k?'sel39 ':'')+(!S.bag[n]?'emptyItem39':''))).join('')
 let left='<div class="out45">'+btn('Atelier',()=>atelier60.open())+btn('Outils',()=>{closeUI();tools59.wheel()})+btn(trail45.icon('camp')+'Bivouac',trail45.guide)+btn(trail45.icon('fish')+'Album de pêche',trail45.album)+'</div><div class="chips39">'+filters+'</div><div class="grid39">'+grid+'</div><div class="subtitle39">Atelier</div><div class="craft39">'+[['Cocon','Bois','Baies','1 bois + 1 baie'],['Potion','Baies','Carotte','1 baie + 1 carotte']].map(([n,b,c,recipe])=>btn(supply(n)+'<span>'+n+'<small>'+recipe+'</small></span>',()=>craft(n,b,c))).join('')+'</div>'
 const fruit=fruits27.includes(k)
 let actions=(['Tisane','Brochette'].includes(k)?btn('Consommer',()=>atelier60.consume(k),'primary39'):'')+(['Morille','Menthe'].includes(k)?btn('Poêlée · Morille + Menthe',tools59.cook,'primary39'):'')+(fruit||k==='Carotte'?btn('Manger · +'+(fruit?22:36),()=>eat(k),'primary39'):'')+(['Potion',...fruits27].includes(k)?btn('Soigner · +'+(fruit?6:20)+' PV',()=>heal(k,fruit?6:20)):'')
 let right='<div class="eyebrow39">Dans ta poche　·　× '+S.bag[k]+'</div><div class="itemArt39" style="--wash:'+supplies[k][0]+'">'+trail45.art(k)+'</div><h2>'+k+'</h2><p>'+supplies[k][1]+'</p>'+meter('Faim',S.food,100,'hunger')+meter(title(a)+' · PV',a.hp,max(a))+'<div class="actions39">'+(!S.bag[k]?'<small>Stock épuisé</small>':actions||'<small>À utiliser pendant tes aventures</small>')+'</div>'
 page39(0,'Mon sac',left,right,S.money+' pièces');poche73.bind(k,cat,filtered)
}
function team(idx=0,reserve=false){
 handlers=[]
 let list=reserve?S.box:S.team,a=list[idx]||list[0]
 if(!a)return team()
 idx=list.indexOf(a)
 function assign(){
  if(reserve){S.box.splice(idx,1);if(S.team.length>=5)S.box.push(S.team.pop());S.team.push(a);save();team(S.team.length-1)}
  else if(idx){S.team.unshift(...S.team.splice(idx,1));follow();save();barUpdate();team()}
  else care()
 }
 let left=(S.box.length?'<div class="chips39">'+btn('En balade',()=>team(),reserve?'':'on39')+btn('Réserve · '+S.box.length,()=>team(0,true),reserve?'on39':'')+'</div>':'')
 left+=list.map((v,j)=>btn(portrait(v,54)+'<div class="memberData39"><div><strong>'+title(v)+'</strong><small>Niv. '+v.l+'</small></div>'+meter('PV',v.hp,max(v))+'</div>'+(!reserve&&!j?'<b title="Compagnon">★</b>':''),()=>team(j,reserve),'row39 '+(idx===j?'sel39':''))).join('')
 if(!S.guide)left+=btn('Mes œufs · '+(S.oeufs?.length||0),()=>oeufs103.couveuse());if(!reserve)left+='<div class="free39">＋　Place libre</div>'.repeat(5-S.team.length)
 let right=vignette39('<canvas id="portrait39" width="360" height="360"></canvas>',a.i%3)+'<h2>'+title(a)+'</h2>'+badge(a)+'　Niveau '+a.l+meter('Points de vie',a.hp,max(a))+meter('Expérience',a.xp,a.l*10,'xp')+meter('Affection',a.aff||0,100,'love')+'<div class="hint73">'+(a.evo?'Forme évoluée':evolvedNames[a.i]+' · niveau 5 et 40 ♥')+'</div><p>'+arts74.pass[arts74.type(a)]+'</p>'+'<div class="actions39">'+btn(reserve?'Intégrer à l’équipe':idx?'Choisir comme compagnon':'Prendre soin',assign,'primary39')+btn('Techniques',()=>arts74.stage(a,()=>team(idx,reserve)))+btn('Fiche',()=>atlas(a.i))+'</div>'+(reserve&&S.team.length===5?'<small>Remplace '+title(S.team[4])+' dans la dernière place.</small>':'')
 page39(1,reserve?'Ma réserve':'Mon équipe',left,right,reserve?list.length+' amis':list.length+' / 5');draw39(a)
}
function atlas(index,filter=-1){
 handlers=[]
 let ids=names.map((_,i)=>i).filter(i=>filter===-1||arts74.type({i})===filter)
 if(!ids.includes(index))index=ids.find(i=>S.seen[i])??ids[0]
 let chips=['Tous',...arts74.noms].map((s,i)=>btn(s,()=>atlas(null,i-1),filter===i-1?'on39':'')).join('')
 function face(i,size){return '<div class="'+(!S.seen[i]?'mystery39':'')+'">'+portrait({i,rare:S.seen[i]===2},size)+'</div>'}
 let grid=ids.map(i=>btn('<small>№ '+String(i+1).padStart(2,'0')+'</small>'+face(i,61)+'<strong>'+(S.seen[i]?(S.seen[i]===2?'★ ':'')+names[i]:S.vues114?.[i]?names[i]:'? ? ?')+'</strong>',()=>atlas(i,filter),'square39 '+(index===i?'sel39':''))).join('')
 let left='<div class="chips39">'+chips+'</div><div class="grid39 atlasGrid39">'+grid+'</div>'
 let i=index,known=S.seen[i],vue114=S.vues114?.[i],sig='★ '+arts74.liste({i}).at(-1).nom
 let right='<div class="eyebrow39">Planche '+String(i+1).padStart(2,'0')+'　·　'+(known===2?'★ Variante rare':known?'Capturé':vue114?'Observé':'À découvrir')+'</div>'+vignette39('<canvas id="portrait39" width="360" height="360" class="'+(known?'':'mystery39')+'"></canvas>',i%3)+'<h2>'+(known||vue114?names[i]:'Espèce inconnue')+'</h2>'+badge({i})+'<div class="note39"><small>Où chercher</small>'+spots[i]+'</div>'+(known?'<p>'+arts74.liste({i})[4].nom+'　·　'+sig+'<br>Évolution en <b>'+evolvedNames[i]+'</b></p>':'<p>Capture cette espèce pour compléter sa fiche.</p>')+'<div class="actions39">'+[-1,1].map(n=>btn(n<0?'‹ Précédente':'Suivante ›',()=>atlas(ids[(ids.indexOf(i)+n+ids.length)%ids.length],filter))).join('')+'</div>'
 page39(2,'Mon atlas',left,right,Object.keys(S.seen).length+' / '+names.length)
 draw39({i,rare:known===2});let tile=$('panel').querySelector('.sel39'),sc=$('panel').querySelector('.scroll39')
 if(tile.getBoundingClientRect().top<sc.getBoundingClientRect().top||tile.getBoundingClientRect().bottom>sc.getBoundingClientRect().bottom)tile.scrollIntoView({block:'nearest'})
}
function profile39(){
 handlers=[]
 const a=S.team[0],found=Object.keys(S.seen).length
 const left=vignette39('<canvas id="portrait39" width="360" height="360"></canvas>')+'<h2 id="myName39"></h2><div class="eyebrow39">'+(S.champ?'Champion de la vallée':'Exploration de la vallée')+'</div><div class="note39">'+seasons[season()]+'　·　Jour '+(day()+1)+'　·　'+S.money+' pièces</div>'+meter('Faim',S.food,100,'hunger')+'<div class="actions39">'+btn('Mon sac',()=>bag(),'primary39')+btn('Mes quêtes',journal)+btn('Me changer',()=>garde99.ouvrir())+btn('Mon jardin',()=>yard43.open())+'</div>'
 const right='<div class="eyebrow39">Souvenirs de voyage</div><div class="counts39">'+[['Espèces',found+' / '+names.length],['Victoires',S.wins],['Captures',S.caught],['Pêches',S.fished],['Récoltes de carottes',S.grown],['Espèces rares',Object.values(S.seen).filter(x=>x===2).length]].map(([n,v])=>'<div><b>'+(v||0)+'</b><small>'+n+'</small></div>').join('')+'</div><div class="subtitle39">Compagnon de route</div>'+btn(portrait(a,55)+'<strong>'+title(a)+'</strong><small>Niv. '+a.l+'</small>',()=>team(),'row39')+(tableau110.createur?'<div class="subtitle39">Espace créateur</div>'+btn('<strong>📊 Joueurs inscrits</strong><small translate="no">'+(+tableau110.total)+'</small>',()=>tableau110.ouvrir(),'row39'):'')
 page39(3,'Mon profil',left,right,'Mossyvale')
 $('myName39').textContent=S.name
 draw39()
}
function draw39(a){
 const cache=draw39.images??=new Map(),key=a?[a.i,a.rare,a.evo].join("-"):"human"
 if(!cache.has(key)){
  const studio=new T.Scene(),eye=new T.OrthographicCamera(-1.04,1.04,1.04,-1.04,.1,15),sun=new T.DirectionalLight('#fff0d6',2.2)
  sun.position.set(-2,4,3);studio.add(sun,new T.HemisphereLight('#fffaff','#e9cfc5',2))
  if(a){let model=pet(studio,a.i,a.rare);grow(model,a);model.scale.setScalar(1.09)}else garde99.batir(studio);eye.position.set(1,1.65,4);eye.lookAt(0,a?.72:.78,0)
  let rt=new T.WebGLRenderTarget(360,360),pixels=new Uint8Array(360*360*4),prev=R.getRenderTarget(),alpha=R.getClearAlpha(),col=R.getClearColor(new T.Color())
  rt.texture.colorSpace=T.SRGBColorSpace
  try{R.setRenderTarget(rt);R.setClearColor(0,0);R.render(studio,eye);R.readRenderTargetPixels(rt,0,0,360,360,pixels);cache.set(key,new ImageData(new Uint8ClampedArray(pixels.buffer),360,360))}
  finally{R.setRenderTarget(prev);R.setClearColor(col,alpha);rt.dispose()}
 }
 $('portrait39').getContext('2d').putImageData(cache.get(key),0,0)
}
$('brand').onclick=()=>{if($('veil').hidden&&!battle&&!run17&&!cast&&!flight18)profile39()}
$('brand').title='Mon profil'

// Marché hebdomadaire. Le comptoir et la carriole utilisent les mêmes emplacements que leurs collisions.
const market40=(()=>{
 const counter=items.find(q=>q.obj===fair)
 const deals=[['Baie Tise',2,14,'Une confiture pour Lise'],['Poisson',1,22,'Le déjeuner de Noé'],['Carotte',2,29,'La soupe de Mina'],['Bois',3,20,'Un feu pour Alba']]
 const seasonal=['Fête des pousses','Soleil des vergers','Foire des récoltes','Veillée des neiges']
 function market(cart=false,notice=''){
  if(day()%7!==0)return calendar()
  handlers=[]
  const [k,n,pay,name]=deals[season()],done=S.order40===day(),stock=count27(k),fruit=fruits27[(day()/7+1)%fruits27.length]
  function again(t){save();barUpdate();market(cart,t)}
  function buy(cost,action){
   if(S.money<cost)return again('Il te manque '+(cost-S.money)+' pièces.')
   S.money-=cost;action();again('Merci pour ta visite !')
  }
  function card(icon,label,info,action,fn){
   return '<div class="lot40">'+(icon==='Galette'?'<svg viewBox="0 0 64 64"><ellipse cx="32" cy="38" rx="28" ry="19" fill="#fdf8e8"/><ellipse cx="32" cy="33" rx="23" ry="15" fill="#ab5422"/><ellipse cx="32" cy="29" rx="23" ry="15" fill="#edaa46"/><path fill="#ffd976" d="M16 26L39 37L49 25L27 21Z"/><rect x="25" y="21" width="14" height="10" rx="3" fill="#fff2b0"/></svg>':supply(icon))+'<b>'+label+'</b><small>'+info+'</small>'+btn(action,fn)+'</div>'
  }
  let html='<div class="awning40"></div><div class="body40"><small>LUNDI　·　'+seasonal[season()].toUpperCase()+'</small><h2>Le marché du moulin</h2><div class="tabs40">'+btn('Chez '+['Suzon','Jules','Éline','Nils'][season()],()=>market(false),cart?'':'on40')+btn('La carriole de Malo',()=>market(true),cart?'on40':'')+'</div><div class="lots40">'
  if(cart){
   html+=card('Cocon','3 cocons','Pour tes rencontres','12 pièces',()=>buy(12,()=>S.bag.Cocon+=3))
   html+=card('Potion','2 potions','Pour ton équipe','10 pièces',()=>buy(10,()=>S.bag.Potion+=2))
   html+=card('Bois','Bois flotté','3 morceaux de bois','9 pièces',()=>buy(9,()=>S.bag.Bois+=3))
  }else{
   html+=bourg83.offre();html+=card(fruit,fruit,'Panier de 3 baies','7 pièces',()=>buy(7,()=>S.bag[fruit]+=3))
   html+=card('Graine','Graines','Lot de 3 à semer','5 pièces',()=>buy(5,()=>S.bag.Graine+=3))
   html+=card('Galette','Galette chaude','Rend 35 de faim','6 pièces',()=>S.food>=100?again('Tu as déjà bien mangé.'):buy(6,()=>S.food=Math.min(100,S.food+35)))
  }
  html+='</div><div class="order40">'+supply(k)+'<div><b>'+name+'</b><small>'+k+' × '+n+'　·　Dans ton sac × '+stock+'</small></div>'+ (done?'<b>✓ Livré</b>':btn('Livrer · +'+pay,()=>{
   if(day()%7!==0||S.order40===day())return calendar()
   if(count27(k)<n)return again('Il te manque '+(n-count27(k))+' × '+k+'.')
   use(k,n);S.money+=pay;S.order40=day();note(715,.21);again('Commande livrée ! +'+pay+' pièces')
  },'green'))+'</div><p role="status">'+(notice||'Une nouvelle commande chaque lundi.')+'</p><div class="bottom40"><b>'+S.money+' pièces</b>'+btn('Vendre mes récoltes',()=>farm37(2))+btn('Calendrier',calendar)+'</div></div>'
  show('',html,'market40')
 }
 counter.fn=()=>market(false);counter.label='Marché du lundi · Suzon'
 fair.clear()
 const wood40='#854325',honey='#cc803e',light='#efb669',mint='#338671',rose='#cb5045'
 const props=group(fair)
 function crate(root,x,y,z,c){
  B(root,honey,x,y,z,.67,.13,.48)
  for(let s of [-1,1])B(root,light,x,y+.05,z+s*.23,.68,.12,.034)
  for(let j=0;j<6;j++){
   let u=x+(j%3-1)*.19,v=z+(j<3?-.1:.1)
   O(root,c,u,y+.15,v,.194,.2,.194)
   O(root,'#528743',u+.035,y+.25,v,.115,.045,.052).rotation.z=.39
  }
 }
 for(let s of [-1,1]){
  C(props,wood40,s*1.13,1.24,-.24,.108,2.58,.108)
  B(props,honey,s*1.13,.37,.45,.16,.75,.17)
 }
 for(let i=0;i<5;i++)B(props,i%2?honey:'#b96d35',0,.1+i*.142,.44,2.29,.135,.105)
 B(props,wood40,0,.76,.32,2.52,.12,.67)
 for(let j=-1;j<=1;j++)crate(props,j*.75,.866,.34,[rose,'#f3a322','#91b949'][j+1])
 // Toile bombée, ourlet festonné et faîtage en bois
 for(let j=-4;j<=4;j++){
  const color=j%2?'#fff1c8':'#da5345',x=j*.29
  for(let i=0;i<8;i++){
   let z=-.72+i*.2,y=2.58-.4*z*z
   B(props,color,x,y,z,.293,.051,.23).rotation.x=Math.atan(.8*z)
  }
  B(props,color,x,2.273,.77,.291,.16,.054)
  O(props,color,x,2.202,.768,.29,.164,.058)
 }
 C(props,wood40,0,2.617,0,.082,2.77,.082).rotation.z=Math.PI/2
 for(let s of [-1,1]){
  O(props,gold,s*1.39,2.61,0,.125,.125,.125)
  C(props,wood40,s*1.15,1.98,.43,.028,.89,.028)
  O(props,'#ffb938',s*1.15,1.55,.43,.23,.33,.23)
  for(let t of [1.4,1.71])C(props,wood40,s*1.15,t,.43,.145,.05,.145)
 }
 function plaque(root,text,w,y,z){
  const c=document.createElement('canvas');c.width=512;c.height=120
  const p=c.getContext('2d');p.fillStyle='#214d41';p.fillRect(0,0,512,120);p.strokeStyle='#ffdc96';p.lineWidth=6;p.strokeRect(5,5,502,110)
  p.font='bold 76px Georgia';p.textAlign='center';p.fillStyle='#fff4c9';p.fillText(text,256,86,465)
  let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  mesh(root,new T.PlaneGeometry(w,w*.235),new T.MeshBasicMaterial({map}),0,y,z,1,1,1)
 }
 batch(props);plaque(fair,'Marché',1.64,.43,.55)
 const visitors83=[mint,'#577ab9','#ad5548','#8863ab'].map((c,i)=>{
  let v=person(fair,c,[cream,'#afd6e0','#ffd579','#d2f3dd'][i],['mode3','mode2','mode1','hote'][i]);v.position.set(-.05,.21,-.12);v.visible=false;return v
 })
 let cart,cartBlock,cartItem
 const site=[35.6,18.16]
 if(site){
  let [x,z]=site
  cart=group(world,x,groundY(x,z),z)
  let m=group(cart)
  for(let s of [-1,1]){
   let wheel=group(m,s*.66,.32,0);wheel.rotation.z=1.57
   C(wheel,wood40,0,0,0,.67,.104,.67);C(wheel,light,0,0,0,.55,.124,.55);C(wheel,wood40,0,0,0,.17,.155,.17)
  }
  B(m,mint,0,.67,0,1.54,.35,.81);B(m,light,0,.858,0,1.6,.063,.87)
  C(m,wood40,0,1,-.28,.074,2,.074)
  for(let s of [-1,1])for(let j=0;j<3;j++){
   let u=s*(.21+j*.2)
   O(m,s<0?gold:'#a178ce',u,1,.08,.18,.23,.18)
   C(m,s<0?leaf:cream,u,1.122,.08,.075,.09,.075)
  }
  batch(m);plaque(cart,'Malo',1.02,.669,.424)
  const shade=canopy31({obj:cart,i:4});shade.visible=true;shade.position.set(-.17,-.37,-.34)
  shade.children[0].visible=false
  block(x,z,1.6,.86);cartBlock=blocks.at(-1)
  cartItem=item(x,z+1,'Carriole de Malo',()=>market(true),cart,1.45)
 }
 const voices=['Des baies bien mûres !','Des graines pour toi ?','Une galette chaude ?','On livre au moulin ?'].map(bubble31)
 const glow=[-1,1].map(s=>{let v=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffb54c',transparent:true,depthWrite:false,blending:T.AdditiveBlending}));fair.add(v);v.position.set(s*1.15,1.56,.54);v.scale.setScalar(1.11);return v})
 let active
 function frame(night){
  if(active!==fair.visible){
   active=fair.visible
   if(cart){
    cartBlock.active=cart.visible=active
    gridCache.clear();links.clear()
    if(active&&Math.abs(pos.x-cart.position.x)<cartBlock[2]&&Math.abs(pos.z-cart.position.z)<cartBlock[3])pos.z=cartItem.z
   }
  }
  for(let v of voices)v.visible=false
  if(!active)return
  let seller=visitors83[season()];for(let v of visitors83)v.visible=v===seller
  let d=dist(pos.x,pos.z,marketX,marketZ)
  seller.rotation.y=clamp(Math.atan2(pos.x-marketX,Math.max(1,pos.z-marketZ)),-.64,.64)
  seller.userData.limbs[1].arm.rotation.x=d<4?-2+.37*Math.sin(tick*6):-.42
  express35(seller,tick,1)
  if(d<4.2&&d>1.3&&tick%8<3.2&&!document.getElementById("cross20")&&$('veil').hidden){
   let v=voices[Math.floor(tick/8)%4];v.position.set(marketX,fair.position.y+3.33,marketZ);v.visible=true
  }
  for(let v of glow)v.material.opacity=night*(.78+.12*Math.sin(tick*4))
 }
 return {frame,cart,market,site}
})()

const life40=(()=>{
 // Effets groupés sur les arbres du village.
 const trees=arbors.filter(([x,z])=>Math.abs(x)<21&&Math.abs(z)<19)
 const leaves=inst(low,'#ffb4c6',88)
 const wings=['#ec8546','#bd89e7','#82bce7','#ffdb73']
 flutter.forEach((f,i)=>{
  for(let j=0;j<2;j++){
   let wing=f.children[j],s=j?1:-1
   wing.material=new T.MeshStandardMaterial({color:wings[i%4],roughness:.8})
   O(wing,cream,s*.11,.03,.19,.57,1.08,.41)
   O(wing,wings[i%4],-s*.04,0,-.52,.83,.94,.72)
  }
  O(f,'#54392a',0,.02,0,.048,.048,.26);f.scale.setScalar(1.34)
 })
 const lights=motes.children.map((o,i)=>{
  const v=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:i%3?'#ffe159':'#bfef83',depthWrite:false,blending:T.AdditiveBlending}))
  v.scale.setScalar(.68);motes.add(v);return {v,o,x:o.position.x,z:o.position.z}
 })
 // Trois moineaux se posent sur les dossiers des bancs.
 const perched=benches.map((b,i)=>({bird:makeBird(i%2),b,t:0}))
 const replies=[
  'Ça sent les galettes !','On passe au moulin ?',
  'Les pommiers sont en fleurs.','Je prépare les paniers !',
  'Baignade au lac ?','Je prends les serviettes.',
  'Les feuilles tourbillonnent !','Une soupe au café ?',
  'La neige craque sous les pas.','On rentre au chaud ?',
  'Une flaque ! Attention…','Mes bottes sont prêtes !'
 ].map(bubble31)
 const windows=villageLights31.map((entry,i)=>{
  const panes=[]
  if(!entry.sign)fronts[i].traverse(v=>{if(v.material===mats['#ffdb83']){v.material=v.material.clone();panes.push(v.material)}})
  return panes
 })
 const drops=inst(ball,'#93d8ff',residents31.length*6,.75)
 function frame(dt){
  let h=S.clock%1440/60,s=season(),rain=S.sky===2&&s!==3,daylight=h>=6&&h<19,fx=opts.fx!==false,night=clamp(Math.max(6.7-h,h-17.8)/1.7,0,1)
  market40.frame(night)
  leaves.visible=fx&&trees.length>0&&(s===0||s===2)
  if(leaves.visible){
   leaves.material.color.set(s===0?'#ffbad1':'#ff9b37')
   for(let i=0;i<leaves.count;i++){
    let [x,z,height]=trees[(i*71)%trees.length],u=(i*.618+tick*(.115+i%4*.015))%1
    let r=.13*Math.sin(u*Math.PI)**.45,t=tick+i*4
    put(leaves,i,x+1.4*Math.cos(t*.75)+u*1.6,high(x,z)+(1-u)*2.65*height+.1,z+1.18*Math.sin(t*.91),r,.022,r*(s?.56:.78),t*1.5,i,t*.61)
   }
  }
  if(motes.visible)lights.forEach(({o,v,x,z},i)=>{
   let t=tick*.84+i*2.39,b=.5+.5*Math.sin(t*2.42+.4*Math.cos(i))
   o.position.set(x+Math.sin(t)*.77,groundY(x,z)+.42+.83*(.5+.5*Math.cos(t*1.37)),z+.61*Math.cos(t*.77))
   v.position.copy(o.position);v.material.opacity=b*.9;o.scale.setScalar(.026+.071*b)
  })
  for(let v of replies)v.visible=false

  let [u,v]=residents31
  if(u.activity31==='discussion'&&v.activity31==='discussion'&&dist(u.x,u.z,v.x,v.z)<3){
   let j=Math.floor(tick/3.7)%2,w=residents31[j],n=rain?5:day()%7===0&&Math.floor(tick/7.4)%2===0?0:1+s
   let line=replies[n*2+j]
   line.visible=tick%3.7<3.26&&$('veil').hidden
   line.position.copy(w.obj.position);line.position.y+=rain?2.91:2.22
   if(!rain)w.obj.userData.limbs[j].arm.rotation.x=-.8+.28*Math.sin(tick*5)
  }
  drops.visible=rain&&fx
  residents31.forEach((w,i)=>{
   let a=w.obj
   if(w.seat31&&w.sit31>.91){
    let limbs=a.userData.limbs
    limbs.forEach(({leg},j)=>leg.rotation.x=-1.38+.17*Math.sin(tick*3.4+j*Math.PI+i))
    a.userData.a.rotation.z=.034*Math.sin(tick*1.6+i)
   }
   if(w.activity31==='courses'&&!rain){
    if(!w.basket40){
     let g=group(a,-.42,.37,.31)
     C(g,'#b6773a',0,0,0,.4,.22,.38)
     C(g,'#ebbd74',0,.106,0,.42,.045,.41)
     mesh(g,new T.TorusGeometry(.165,.021,5,16),wood,0,.107,0,1,1,1)
     for(let j=-1;j<2;j++)O(g,j?red:gold,.1*j,.16,.03,.13,.13,.13)
     w.basket40=g
    }
    w.basket40.visible=true;w.basket40.rotation.z=Math.sin(tick*2)*.1
    a.userData.limbs[0].arm.rotation.x=-.64
   }else if(w.basket40)w.basket40.visible=false
   if(!w.cover31?.visible)return
   w.cover31.rotation.x=-.06+.024*Math.sin(tick*2+i)
   if(fx&&rain)for(let j=0;j<6;j++){
    let t=(tick*1.65+j*.37+i)%1,theta=j*1.047+i
    put(drops,i*6+j,w.x+.16+.84*Math.cos(theta),a.position.y+1.86-t*t*1.81,w.z+.12+.85*Math.sin(theta),.027,.052+t*.087,.027)
   }
  })
  windows.forEach((panes,i)=>{
   if(!panes.length)return
   let bright=night*(h<5||h>=22+(i%4)*.43?.16:1)
   for(let m of panes){m.emissive.set('#ff9f3c');m.emissiveIntensity=bright*(1.72+.08*Math.sin(tick*2+i))}
   for(let l of villageLights31[i].lights)l.material.opacity=bright*.85
  })
  perched.forEach((q,i)=>{
   const {bird,b}=q,x=b.obj.position.x,z=b.obj.position.z+(i===0?.281:-.281),y=b.obj.position.y+1.315
   let danger=dist(x,z,pos.x,pos.z)<2.5||residents31.some(w=>w.seat31===b||dist(w.x,w.z,x,z)<1.9)
   bird.visible=daylight&&S.sky!==2&&fx
   if(!bird.visible){q.t=0;return}
   if(!q.t&&danger)q.t=.01
   if(q.t){
    q.t+=dt
    if(q.t>6&&danger)q.t=5.8
    let k=Math.min(1,q.t/1.65,(8-q.t)/1.9)
    if(q.t>8){q.t=0;k=0}
    bird.visible=k<1
    bird.position.set(x+.72+k*2.25,y+3*k+Math.sin(k*3.14)*.45,z-k*2)
    bird.rotation.set(-.24,q.t<4?2.3:-.84,0);flap(bird,Math.sin(tick*24)*.88)
   }else{
    bird.position.set(x+.72,y+.052*Math.max(0,Math.sin(tick*5+i))**6,z)
    bird.rotation.set(.09*Math.cos(tick*6+i),i+.38*Math.sin(tick*1.7+i),0)
    flap(bird,0);for(let [wing,t,side] of bird.userData.wings)wing.rotation.y=side*1.25
   }
  })
 }
 return {frame,leaves,perched,replies,windows,lights,drops}
})()

const yard43=(()=>{
const palette=[['#fff1c8','#f59b79','#b9dfcd','#ccd7fa'],[red,'#297572','#e6a544','#6a6196']]
const names=['Clôture','Cerisier','Dahlias','Banc','Guéridon','Lanterne','Terrasse','Bassin','Déplacer','Ranger'],icons=['🪵','🌸','🌷','🪑','☕','🏮','🪵','🪷','✥','↩']
const dims=[[.71,.14],[1.14,1.14],[.44,.38],[.91,.42],[.61,.61],[.28,.28],[1.16,.9],[1.11,1.11]]
const map=new T.Scene(),eye=new T.OrthographicCamera(-12,12,8,-8,.1,120),light=new T.DirectionalLight('#fff0cb',2.2),base=group(map),stuff=group(map),birds=group(map),ghost=group(map)
map.background=new T.Color('#bfe2dc');map.add(light,new T.HemisphereLight('#fffaff','#ffe1b3',1.85));light.position.set(-7,15,7);light.castShadow=true;light.shadow.mapSize.set(1536,1536);Object.assign(light.shadow.camera,{left:-14,right:14,top:14,bottom:-14});light.shadow.normalBias=.02
eye.position.set(1,24,24);eye.lookAt(0,.25,0)
const dome=document.createElement('section');dome.id='plot43';dome.hidden=true;document.body.appendChild(dome)
let guest64=null
function garden64(data,check){
 const raw=Array.isArray(data?.items)?data.items:default64().items
 const items=raw.slice(0,100).filter(a=>Array.isArray(a)&&a.length===4&&a.every(Number.isFinite)&&Number.isInteger(a[0])&&a[0]>=0&&a[0]<8&&Math.abs(a[1])<8&&Math.abs(a[2])<6)
 const plots=Array.from({length:9},(_,i)=>{let p=data?.plots?.[i];return Number.isInteger(p?.id)&&p.id>=0&&p.id<5?{id:p.id,wet:p.wet===true,end:p.ripe?0:Infinity}:null})
 let current=guest64={items,plots,hens:Array(Math.min(8,Math.max(0,Number.isInteger(data?.hens)?data.hens:0))).fill(0),large:data?.large===true,wall:[0,1,2,3].includes(data?.wall)?data.wall:0,roof:[0,1,2,3].includes(data?.roof)?data.roof:0}
 open()
 const timer=setInterval(async()=>{
  if(guest64!==current)return clearInterval(timer)
  try{await check()}catch{if(guest64===current){action('exit');msg('La visite privée est terminée.')}clearInterval(timer)}
 },5000)
}


const state=()=>guest64||(S.yard43??=default64())
const default64=()=>({wall:0,roof:0,items:[[1,-5.43,-4.29,0],[1,5.43,-4.2,0],[2,-4.15,-.59,0],[2,3.01,.22,0],[3,-4.2,-2.12,1],[5,2.29,5,0],[5,-2.29,5,0],[4,4.6,-2.27,0]]})
const skins=[[],[]]
fronts[0].traverse(m=>{if(!m.isMesh)return;let n=[mats['#fff1c8'],mats[red]].indexOf(m.material);if(n>=0){let old=m.material;m.material=old.clone();m.material.onBeforeCompile=old.onBeforeCompile;m.material.customProgramCacheKey=old.customProgramCacheKey;skins[n].push(m.material)}})
let last='',tool=-1,rot=0,moving=-1,back=false,history=[],cursor=null,home,tab=0
function tint(){let d=guest64||S.yard43,k=[d?.wall||0,d?.roof||0];if(last===k.join())return;last=k.join();skins.forEach((list,i)=>list.forEach(m=>m.color.set(palette[i][k[i]])))}
function prop(p,id,x,z,r){
let a=group(p,x,0,z);a.rotation.y=r*Math.PI/2
if(id===0){for(let j of [-.61,0,.61]){B(a,cream,j,.47,0,.14,.94,.18);K(a,wood,j,1,0,.24,.17,.24)}for(let y of [.29,.71])B(a,'#c18651',0,y,0,1.42,.14,.12)}
if(id===1){C(a,wood,0,1,0,.31,2,.31);for(let j=0;j<9;j++){let t=j*2.4;L(a,['#ffabab','#f38c99','#ffcfba'][j%3],.53*Math.cos(t),1.69+j*.121,.53*Math.sin(t),1.3,1.27,1.28);L(a,'#ffb2b2',Math.sin(j*23)*.92,.025,Math.cos(j*11)*.77,.16,.03,.13)}}
if(id===2)for(let j=0;j<7;j++){let u=.29*Math.sin(j*5),v=.23*Math.cos(j*5);L(a,leaf,u,.2,v,.3,.43,.3);O(a,[gold,'#f56970',white][j%3],u,.43+.085*Math.cos(j),v,.3,.28,.3)}
if(id===3){for(let j of [-.73,.73])B(a,wood,j,.44,-.15,.13,.92,.35);for(let k=0;k<3;k++)B(a,'#db924f',0,.49,.21*k-.21,1.81,.13,.2);B(a,'#d3763c',0,.91,-.29,1.8,.33,.13)}
if(id===4){C(a,wood,0,.41,0,.23,.82,.23);C(a,cream,0,.82,0,1.18,.13,1.18);C(a,blue,.2,1,.1,.23,.23,.23);O(a,red,-.21,.97,-.11,.26,.23,.26)}
if(id===5){C(a,dark,0,.86,0,.13,1.76,.13);B(a,dark,0,1.57,0,.43,.09,.43);O(a,'#ffdb68',0,1.86,0,.46,.54,.46);K(a,'#296963',0,2.2,0,.66,.36,.66);O(a,gold,0,2.41,0,.13,.17,.13)}
if(id>=6){jardin76(a,id);a.scale.setScalar(.78)};return a}
function clear(g){g.children.forEach(m=>{if(m.isInstancedMesh)m.dispose()});g.clear()}
function rebuild(){clear(stuff);birds.clear()
for(let v of state().items)prop(stuff,...v)
;(guest64||field37()).plots.forEach((p,i)=>{let x=-6.1+i%3,z=1.6+Math.floor(i/3)
B(stuff,p?.wet?dark:'#ad7042',x,.13,z,.92,.23,.92)
if(p){let a=group(stuff,x,.24,z);a.scale.setScalar(p.end>S.clock?.56:1);for(let s of [-1,1])L(a,leaf,s*.17,.25,0,.23,.62,.44).rotation.z=-s*.55;O(a,harvest37[p.id][5],0,.25,.16,.42,.45,.43)}})
;(guest64||field37()).hens.forEach(()=>{let a=group(birds);O(a,white,0,.29,0,.57,.53,.73);O(a,white,0,.56,.23,.4,.42,.41);O(a,red,0,.78,.23,.12,.17,.26);K(a,gold,0,.56,.47,.14,.18,.14).rotation.x=1.57;for(let s of [-1,1])O(a,dark,s*.13,.6,.36,.064,.076,.065)})
if(!guest64)troupeau69(stuff);batch(stuff);home.scale.x=(guest64?guest64.large:S.large)?1.26:1}
function build(){
for(let s of [-1,1])for(let i=0;i<11;i++){let x=s*(7.04+.18*Math.sin(i)),z=i-5;L(base,i%3?'#619b43':'#7eb546',x,.26,z,.79,.78,.85);O(base,i%2?white:gold,x,.58,z,.18,.16,.18)}
B(base,'#956b49',0,-.8,0,16,1.4,12);B(base,'#9cc957',0,-.17,0,16.14,.33,12.12)
for(let i=0;i<460;i++){let x=Math.sin(75*i)*7.86,z=Math.cos(37*i)*5.89;L(base,i%3?'#a9d05d':'#89b951',x,0,z,.23+i%4*.13,.035,.28)}
for(let j=0;j<10;j++)L(base,j%2?'#f4d197':'#ecc187',.11*Math.sin(j*4),.02,-.91+j*.72,1.66,.08,.92)
for(let j=-5;j<=5;j++){prop(base,0,j*1.41,-5.75,0);if(Math.abs(j)>1)prop(base,0,j*1.41,5.75,0)}
for(let s of [-1,1])for(let j=-3;j<=3;j++){prop(base,0,7.77*s,j*1.42,1);L(base,'#5f9e48',s*7.85,.35,j*1.43,1,1.25,1.6)}
for(let j of [-1,1]){B(base,wood,-5.1+j*1.54,.18,2.6,.12,.36,3.2);B(base,wood,-5.1,.18,2.6+j*1.54,3.12,.36,.12)}
let coop=group(base,5.3,0,1.28)
for(let s of [-1,1]){B(coop,wood,s*.88,.4,0,.19,.82,1.42);B(coop,'#337d72',s*.62,1.98,0,1.52,.19,2.17).rotation.z=-s*.5}
B(coop,'#ed984e',0,1.1,0,2.17,1.4,1.65);B(coop,dark,0,.97,.85,.67,.91,.08);B(coop,wood,0,.26,1.38,.79,.13,1.27).rotation.x=.39;O(coop,white,0,1.66,.86,.27,.39,.09)
let mail=group(base,-1.97,0,3.4);C(mail,wood,0,.62,0,.15,1.24,.15);B(mail,red,0,1.3,0,.76,.53,.62);B(mail,white,0,1.3,.32,.54,.32,.04);B(mail,dark,0,1.39,.35,.41,.057,.04);B(mail,gold,.4,1.67,0,.05,.47,.11)
batch(base);home=fronts[0].clone();home.scale.set(1,1,1);home.position.set(0,0,-3.29);home.rotation.set(0,0,0);map.add(home)}
function rect([id,x,z,r]){let [w,d]=dims[id];return r%2?[x,z,d,w]:[x,z,w,d]}
function valid(v){let [x,z,w,d]=rect(v),hit=([u,t,a,b])=>Math.abs(x-u)<w+a-.001&&Math.abs(z-t)<d+b-.001
return Math.abs(x)+w<6.65&&Math.abs(z)+d<5.47&&![[0,-3.2,3.68,2.54],[0,2.5,.94,4],[0,5.13,1.77,.67],[-5.1,2.6,1.75,1.75],[5.3,2.47,1.88,2.52],[-1.97,3.4,.54,.49]].some(hit)&&!state().items.some((a,i)=>i!==moving&&hit(rect(a)))}
function reset(){ghost.clear();moving=-1;tool=-1;rot=0;cursor=null}
function edit(){history.push(JSON.stringify(state().items));if(history.length>25)history.shift()}
function info(t){$('info43').textContent=t}
function render(){
if(guest64){dome.innerHTML='<header><strong>Jardin privé · Visite</strong><button data-k=exit>Retour ×</button></header>';return}
let d=state(),b=(i,n,sel=false)=>'<button data-k="'+i+'" class="'+(sel?'chosen':'')+'">'+n+'</button>'
dome.innerHTML='<header><strong>Mon jardin</strong>'+['Aménager','Maison','Ferme'].map((n,i)=>b('tab'+i,n,i===tab)).join('')+b('exit','Terminer ×')+'</header><footer><span id="info43"></span><nav>'+(tab===0?names.map((n,i)=>b(i,'<i>'+icons[i]+'</i>'+n,i===tool)).join('')+b('spin','<i>⟳</i>Tourner · R')+b('undo','<i>↶</i>Annuler'):tab===1?palette.map((row,i)=>'<div>'+['Façade','Toiture'][i]+row.map((c,j)=>b('c'+i+j,'<i style="background:'+c+'">'+(d[i?'roof':'wall']===j?'✓':'')+'</i>')).join('')+'</div>').join('')+(S.large?'Maison agrandie':b('grow','Agrandir · 90 pièces')):b('crop','🌱 Potager')+b('hen','🐔 Poulailler')+b('mail',d.mail===day()?'💌 Lettre lue':'✉ Courrier du jour •'))+'</nav></footer>'
info(tab===1?'Les couleurs se voient aussi au village · '+S.money+' pièces':tab===2?'Ta ferme · '+field37().hens.length+' poule(s)':moving>=0?'Choisis un nouvel emplacement':tool>=8?'Clique sur un objet du jardin':tool>=0?'Clique sur l’herbe pour poser · Échap pour désélectionner':'Choisis un objet ou clique sur la maison, la boîte aux lettres ou la ferme')}
function action(k){
if(guest64){if(k!=='exit')return;guest64=null;signature47='';last='';rebuild()}
let d=state()
if(k==='exit'){dome.hidden=true;reset();closeUI();return}
if(k==='spin'){rot=(rot+1)%4;preview();return}
reset()
if(k.startsWith('tab'))tab=+k[3]
else if(k==='undo'){if(history.length){d.items=JSON.parse(history.pop());rebuild()}}
else if(/^c[01][0-3]$/.test(k)){d[+k[1]?'roof':'wall']=+k[2];tint()}
else if(k==='mail'){if(d.mail!==day()){d.mail=day();S.money+=5;save();render();info('Lilas • Merci pour ton aide au village ! Je te laisse 5 pièces.')}else info('Lilas • Merci pour ton aide au village ! Prochain courrier demain.');return}
else if(k==='crop'||k==='hen'){back=true;dome.hidden=true;farm37(k==='hen'?1:0);return}
else if(k==='grow'){if(S.large||S.money<90)return info('Il te manque '+(90-S.money)+' pièces.')
if(room===0) {dome.hidden=true;enlarge();return}
S.money-=90;S.large=true;S.decor.forEach(v=>v[1]*=1.45);if(rooms[0]){scene.remove(rooms[0]);sides.delete(rooms[0]);rooms[0]=furnishings=null}previous33=null;rebuild()}
else tool=+k
save();render()}
function preview(){ghost.clear();if(!cursor||tool<0||tool>=8)return
let v=[tool,...cursor,rot],a=prop(ghost,...v),ok=valid(v),[x,z,w,h]=rect(v);B(ghost,ok?'#64eeae':'#ff4656',x,.062,z,2*w,.05,2*h);a.position.y=.12
info(ok?'Clique pour poser · R pour tourner':'Emplacement bloqué')}
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0)
function point(e){ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),eye);let p=ray.ray.intersectPlane(plane,new T.Vector3());cursor=[p.x,p.z]}
dome.onpointermove=e=>{if(guest64)return;if(e.target!==dome){ghost.clear();return}point(e);preview()}
dome.onclick=e=>{if(guest64){if(e.target.closest('button'))action('exit');return}
let k=e.target.closest('button')?.dataset.k;if(k!==undefined)return action(k)
if(e.target!==dome)return
point(e);let [x,z]=cursor,d=state()
if(tool<0){if(x< -3&&z>.66&&z<4.4)return action('crop');if(x>3.32&&z>-1.2&&z<4.98)return action('hen');if(dist(x,z,-1.97,3.2)<1)return action('mail');if((z<0&&Math.abs(x)<3.6)||ray.intersectObject(home,true).length)return action('tab1');return}
if(tool>=8){let i=d.items.findIndex(v=>{let [u,t,w,h]=rect(v);return Math.abs(x-u)<w+.12&&z<t+h+.1&&z>t-h-(v[0]===1?2:.58)})
if(i<0)return info('Vise le pied de l’objet')
if(tool===8){moving=i;tool=d.items[i][0];rot=d.items[i][3];render();return}
edit();d.items.splice(i,1)
}else{let v=[tool,x,z,rot];if(!valid(v))return info('Emplacement bloqué')
if(d.items.length>=90&&moving<0)return info('90 objets maximum')
edit();if(moving>=0){d.items[moving]=v;reset()}else d.items.push(v)}
save();rebuild();ghost.clear();render()}
window.addEventListener('keydown',e=>{if(dome.hidden)return;e.stopImmediatePropagation();if(e.key==='Escape'){if(tool<0)action('exit');else{reset();render()}}if(e.key.toLowerCase()==='r')action('spin')},true)
function open(){if(visit33||battle)return msg('Reviens chez toi pour ouvrir ton jardin.')
tab=0;history=[];if(!home)build();map.add(base,stuff,birds);reset();show('','','yard43',true);dome.hidden=false;rebuild();render()}
const outside47=group(world,-15.65,.878,-14.8825)
outside47.scale.setScalar(.75)
let signature47='',blocks47=[]
function exterior47(){
if(!home)build()
for(let obj of [base,stuff,birds])if(obj.parent!==outside47)outside47.add(obj)
let d=state(),f=field37(),key=JSON.stringify([d.items,S.large,ferme69().bêtes.map(v=>v!=null),f.hens.length,f.plots.map(p=>p&&[p.id,p.wet,p.end<=S.clock])])
if(key!==signature47){
signature47=key;rebuild();fronts[0].scale.set(S.large?.945:.75,.75,.75)
for(let b of blocks47){let j=blocks.indexOf(b);if(j>=0)blocks.splice(j,1)}
blocks47=[]
function fence(x,z,w,h){block(-15.65+x*.75,-14.8825+z*.75,w*.75,h*.75);blocks47.push(blocks.at(-1))}
for(let s of [-1,1]){fence(s*7.58,0,.68,11.38);fence(s*4.935,5.75,5.64,.16)}
fence(0,-5.75,15.48,.16);fence(-5.1,2.6,3.18,3.18);fence(5.3,1.28,2.22,1.74);fence(5.3,2.66,.81,1.11);fence(-1.97,3.4,.74,.57)
for(let v of d.items){let [x,z,w,h]=rect(v);if(v[0]===6){let t=v[3]*Math.PI/2;for(let s of [-1,1])fence(x+s*1.03*Math.cos(t)-.73*Math.sin(t),z-.73*Math.cos(t)-s*1.03*Math.sin(t),.11,.11)}else if(v[0]!==2)fence(x,z,v[0]===1?.4:w*2,v[0]===1?.4:h*2)}
gridCache.clear();links.clear()
if(room<0&&!intro&&!flight18&&dist(pos.x,pos.z,-15.65,-14.88)<7.8&&!free(pos.x,pos.z))pos.set(-15.65,.86,-11.99)
}
}
item(-18.02,-12.84,'Potager de la maison',()=>farm37(),null,1.53)
item(-13.02,-12.63,'Poulailler',()=>farm37(1),null,1.26)
item(-16.94,-11.99,'Boîte aux lettres',()=>{open();action('tab2');action('mail')},null,1.04)
item(-14.69,-11.13,'Aménager mon jardin',open,null,.92)


function frame(){tint();birds.children.forEach((b,i)=>{let t=tick*.71+i*2.1;b.position.set(5.24+Math.cos(t)*1.08,.04+.06*Math.abs(Math.sin(t*7)),4.10+.47*Math.sin(t));b.rotation.y=-t})
if(dome.hidden){if(!intro&&S.name&&room<0)exterior47();return false}
let a=innerWidth/innerHeight,h=Math.max(8.84,10.4/a,8.84*768/Math.max(675,innerHeight));Object.assign(eye,{left:-a*h,right:a*h,top:h,bottom:-h});eye.updateProjectionMatrix()

R.render(map,eye);return true}
return {garden64,open,frame,valid,resume(){if(!back)return false;back=false;open();tab=2;render();return true}}
})()


function canopy44(a,x,z,c,pine){
for(let j=0;j<5;j++){
let t=x+z*2+j*2.4,s=Math.sin(t),q=Math.cos(t)
L(a,wood,s*.25,.15,q*.25,.24,.31,.64).rotation.y=t
if(pine){K(a,j%2?'#459562':'#377858',.63*s,1.4+j*.17,.63*q,.89,1.14,.89).rotation.z=-s*.18}
else{L(a,c,s*.98,2.38+.53*Math.cos(t*2),q*.98,.92,.89,.83)
L(a,c,s*.66,3.28+.17*s,q*.65,.75,.66,.72)}
}}
function rope44(p,x,z){
for(let h of [.84,.54])for(let s of [-1,1]){
let pt=n=>new T.Vector3(x+s*1.76*n,h-.19*Math.sin(Math.PI*n),z)
for(let j=0;j<8;j++){let v=pt(j/8),w=pt((j+1)/8),mid=v.clone().lerp(w,.5)
let m=C(p,'#e1b572',mid.x,mid.y,z,.073,v.distanceTo(w)+.018,.073);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),w.sub(v).normalize())}
for(let n of [0,1])C(p,'#ffdea4',pt(n).x,h,z,.226,.103,.226)
}}
const decor44=(()=>{
let wind={value:0},amp={value:0}
grass.material.onBeforeCompile=shader=>{
Object.assign(shader.uniforms,{wind44:wind,amp44:amp})
shader.vertexShader='uniform float wind44,amp44;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat a44=instanceMatrix[3].x*1.8+instanceMatrix[3].z*.56; transformed.x+=amp44*position.y*position.y*(.42+sin(a44+wind44)+.31*cos(wind44*2.2-a44));')}
let g=group(world)
for(let s of [-1,1])for(let j=0;j<16;j++){
let z=-17.62+j*1.86,x=stream(z)+s*1.13
if(bridges.some(b=>Math.abs(b-z)<1.76))continue
for(let k=0;k<3;k++){
let u=x+.19*Math.sin(j*11+k),v=z+k*.24,h=.24+.21*Math.cos(k*11+j),y=groundY(u,v)
L(g,k%2?'#738584':'#899792',u,y+h*.15,v,.68,h+.18,.59)
L(g,k%2?'#8fbd50':'#669747',u,y+h*.59+.05,v,.52,.15,.45)
}}
for(let s of [-1,1])for(let i=0;i<6;i++){
let x=fxWater+s*(1.34+.31*(i%3)),z=-18.7+.38*(i%3),y=.37+Math.floor(i/3)*.52
L(g,'#6e8080',x,y,z,1.14,1.16,1.02)
L(g,'#7baa4a',x,y+.5,z,1.03,.37,.87)}
batch(g)
let foam=inst(ball,'#edffff',72,.86)
function frame(){if(room>=0)return
wind.value=tick*2.35;amp.value=S.sky===2?.37:.19
foam.visible=dist(pos.x,pos.z,fxWater,-18)<20
if(foam.visible)for(let j=0;j<72;j++){
let t=(j*.618+tick*(j<26?.7:1.13))%1,x=fxWater+1.09*Math.sin(j*94),r=.13*Math.sin(t*3.14)
if(j<26)put(foam,j,x,3.49-3.42*t*t,-18.99+1.72*t-.23*t*t,.056,.12+t*.47,.055)
else put(foam,j,x,.16+Math.sin(t*3.14)*(.2+.21*Math.cos(j)),-17.82+t*.87,r*1.8,r,r*1.7)
}}
return {frame}
})()
function restStop44(p,i,x,z){
const clutter=p.children.filter(o=>o.position.y>.1||o.isGroup)
for(let d of [3.6,4.6,5.6,6.6,7.6,8.6,9.3,4,5,6,7,8,9])for(let sign of [-1,1])for(let a of [-2.7,2.7,-4.7,4.7,-6.7,6.7,-8.7,8.7,-3.3,3.3,-4,4,-5.7,5.7,-7.5,7.5,-8,8,-9.4,9.4]){
let u=i%2?d*sign:a,v=i%2?a:d*sign,X=u+x,Z=v+z,f=v>0?-1:1
if(Math.abs(u)<3||!off44(X,Z,2.19,1,.4)||dist(u,v,2,i===3?.94:2.56)<3.7||i===2&&u>5)continue
if(clutter.some(o=>Math.abs(o.position.x-u-.5)<2.5&&Math.abs(o.position.z-v)<1.55))continue
if(blocks.some(([b,c,w,h])=>Math.abs(b-X)<w+2.52&&Math.abs(c-Z)<h+1.6))continue
restSpots44.push([X,Z,f,i])
let b=group(p,u+1.79,0,v)
C(b,wood,0,.81,0,.16,1.62,.16)
B(b,'#714830',0,1.38,0,1.21,.56,.14)
B(b,inks[i],0,1.38,0,1.09,.42,.18)
for(let s of [-1,1])B(b,dark,0,1.38+s*.072,0,.28,.072,.21).rotation.z=s*Math.sign(u)*.6
if(i===0)mushroom(b,.29,.26,.7,'#eb7993')
if(i===1){L(b,white,0,1.71,0,1.41,.2,.34);for(let n=0;n<3;n++)K(b,inks[i],n*.18,.36,0,.27,.68+n*.18,.27)}
if(i===2){C(b,white,.28,.34,0,.43,.68,.43);for(let y of [.22,.49])C(b,red,.28,y,0,.45,.16,.45)}
if(i===3){column(b,.32,.13,.8);O(b,gold,0,1.84,0,.41,.42,.25)}
block(X+1.79,Z,.7,.5);item(X+1.79,Z+f*.41,'Panneau · '+lands[i],()=>msg(lands[i]+' • '+sanctuaries[i]))
return
}}



function clearings45(){return [[-43.1,-6.8,'Le creux des lucioles'],[-30,6.6,'La prairie des astres']]}
function reserve45(u,v){return clearings45().some(([x,z])=>dist(u-36,v,x,z)<4.35)}
function forest45(p){
for(let [x,z] of clearings45()){
let u=x+36
C(p,'#86aa62',u,.009,z,6.8,.012,6.72)
for(let j=0;j<64;j++){
let t=j*2.4,r=2.19+(j%9)*.159,a=u+r*Math.cos(t),b=z+r*Math.sin(t)
L(p,j%2?'#91b763':'#a7c875',a,.025,b,.54,.035,.43)
if(j%3){O(p,leaf,a,.14,b,.22,.33,.15);O(p,j%4?cream:'#ffad58',a,.31,b,.17,.16,.17)}
}}
for(let j=0;j<94;j++){
let a=Math.sin(j*139)*10,b=Math.cos(j*47)*9.44,x=a-36
if(Math.abs(a)>9.7||!off44(x,b,.62,.62,.43)||reserve45(a,b)||dist(a,b,0,-5.68)<4.4||dist(a,b,2,2.56)<2.4||dist(a,b,-4.2,4.6)<3.7||blocks.some(([u,v,w,h])=>Math.abs(u-x)<w+1.6&&Math.abs(v-b)<h+1.6))continue
let h=2.2+(j%5)*.49
if(j%2)pine(p,a,b,h,false)
else{C(p,wood,a,.91,b,.44,1.82,.44);for(let n=0;n<6;n++)L(p,['#38735a','#488961','#669949'][n%3],a+.6*Math.sin(n*4),1.53+h*n*.086,b+.6*Math.cos(n*4),1.67,1.9,1.62)}
block(x,b,.55,.55)
}}
function habit45(w,a,d,dt){
if(w.i>=22||d>15)return false
let kind=w.i%4,t=tick+w.phase,r=dist(w.x,w.z,w.X,w.Z),dx=w.X-w.x,dz=w.Z-w.z,mode='retour'
if(target?.q===w||d<1.15){dx=dz=0;mode='observe'}
else if(r<3.6&&kind===0&&d<3.9){dx=pos.x-w.x;dz=pos.z-w.z;mode='curieux'}
else if(r<3&&kind===1&&d<3.4){dx=w.x-pos.x;dz=w.z-pos.z;mode='fuite'}
else if(r<3&&kind===2&&t%10<6){
let mate=walkers.find(v=>v!==w&&!v.npc&&v.obj.visible&&dist(v.x,v.z,w.x,w.z)<4)
if(mate){dx=mate.x-w.x;dz=mate.z-w.z;if(Math.hypot(dx,dz)<1.42)dx=dz=0;mode='groupe'}
else{dx+=Math.sin(t*.6)*1.6;dz+=Math.cos(t*.6)*1.6;mode='ronde'}}
else if(kind===3&&t%9<3){dx=dz=0;mode='fouille'}
else{dx+=1.17*Math.sin(Math.floor(t/4)*24+w.phase);dz+=1.24*Math.cos(Math.floor(t/4)*9+w.phase);mode='balade'}
let len=Math.hypot(dx,dz),step=Math.min(1,dt*(mode==='fuite'?2.37:.87)/Math.max(len,.001))
if(len>.11){let x=w.x+step*dx,z=w.z+step*dz
if(free(x,z)&&!walkers.some(v=>v!==w&&v.obj.visible&&dist(x,z,v.x,v.z)<.83)){w.x=x;w.z=z}
turnTo(a,dx,dz,dt)}
else if(mode==='observe')turnTo(a,pos.x-w.x,pos.z-w.z,dt)
w.mood45=mode;motion(a,w.i,tick)
if(mode==='fouille')a.rotation.x=.52+.19*Math.sin(t*7)
a.position.set(w.x,groundY(w.x,w.z)+(len>.11?.083*Math.abs(Math.sin(t*8)):0),w.z)
return true}
const trail45=(()=>{
const camps=[],trees=group(world)
for(let [i,[x,z,name]] of clearings45().entries()){
let g=group(world,x,0,z),tent=group(g,-1.23,0,-1.1),col=i?'#3e9994':'#e58045'
for(let s of [-1,1]){
B(tent,col,s*.61,1,0,.1,2.42,2.82).rotation.z=s*.55
for(let n of [-1,1])C(tent,wood,s*.61,1,n*1.41,.093,2.72,.093).rotation.z=s*.55
B(tent,cream,s*.61,1,1.24,.125,2.4,.15).rotation.z=s*.55}
let triangle=new T.BufferGeometry();triangle.setAttribute('position',new T.Float32BufferAttribute([-1.2,0,0,1.2,0,0,0,2,0],3))
mesh(tent,triangle,new T.MeshBasicMaterial({color:'#663537',side:T.DoubleSide}),0,0,1.32,1,1,1)
B(tent,cream,0,.1,1.38,1.88,.12,.87);B(tent,'#b34637',0,.19,1.54,1.31,.08,.54)
C(tent,wood,0,2.04,0,.11,3.24,.11).rotation.x=1.57
for(let q of [-1,1]){C(tent,wood,q*1.42,1.02,1.72,.085,2.04,.085);O(tent,gold,q*1.42,2.08,1.72,.13,.13,.13);C(tent,'#8a5a30',q*1.42,.06,1.72,.2,.12,.2)}
guirlande110(tent,[-1.42,1.96,1.72],[1.42,1.96,1.72],.3,8,[gold,'#f57856',cream,'#3e9994'])
block(x-1.23,z-1.1,2.35,2.8)
let fire=group(g,1.03,0,.85)
for(let n=0;n<11;n++)L(fire,n%2?'#858775':'#606e65',.64*Math.sin(n*.571),.17,.64*Math.cos(n*.571),.39,.33,.36)
for(let n=0;n<4;n++)B(fire,wood,0,.18+n*.072,0,1.09,.16,.2).rotation.y=n*1.37
let log=C(g,wood,1.24,.32,-.87,.56,1.97,.56);log.rotation.z=1.57
for(let s of [-1,1])C(g,'#ffc980',1.24+s,.32,-.87,.46,.03,.46).rotation.z=1.57
block(x+1.24,z-.87,1.97,.56);block(x+1.03,z+.85,1.28,1.28)
batch(g)
let flame=group(g,1.03,.21,.85),lamp=new T.PointLight(0xff8331,5,6);lamp.position.set(0,.96,0)
for(let j=0;j<8;j++){let m=new T.MeshBasicMaterial({color:j%2?'#ff8b29':'#ffce45'});K(flame,m,.27*Math.sin(j*4),.37,.27*Math.cos(j*4),.49,.95,.48)}
flame.add(lamp)
let q=item(x-.16,z+2.01,'Bivouac · '+name,()=>camp(i),g,2.1)
camps.push({q,name,flame,lamp,x,z})}
const motes=inst(ball,'#fff285',58,.92);motes.material.emissive.set('#ffda50')
function log(){return S.trail45??={found:[false,false],until:[0,0],best:{}}}
function frame(hr,dusk){
if(room>=0||intro){motes.visible=false;return}
sky.color.lerp(new T.Color(hr<12?'#ffc8d3':'#ef9fac'),dusk*.56)
sun.color.lerp(new T.Color(hr<12?'#ffd99e':'#ff8946'),dusk*.56)
let near=false
camps.forEach(({x,z,flame,lamp},i)=>{
let d=dist(x,z,pos.x,pos.z)
if(d<4&&!log().found[i]){log().found[i]=true;S.money+=12;msg(camps[i].name+' découverte · +12 pièces');save()}
near||=d<12
flame.visible=S.clock<(S.trail45?.until[i]||0)&&d<19
if(flame.visible){lamp.intensity=6+Math.sin(tick*9);for(let j=0;j<8;j++){let f=flame.children[j];f.scale.y=.73+.34*Math.sin(tick*8+j*4);f.position.y=.23+f.scale.y*.38;f.rotation.z=Math.cos(j+tick*5)*.28}}
})
motes.visible=near&&(hr<7.5||hr>17)&&opts.fx!==false
if(motes.visible)for(let j=0;j<58;j++){let {x,z}=camps[j%2],t=tick*.6+j*2.41,r=.054+.036*Math.cos(t*3);put(motes,j,x+3.46*Math.cos(t*.37+j),1.15+.81*Math.sin(t),z+3.25*Math.sin(t*.64),r,r,r)}
}
function guide(){
handlers=[]
let rows=camps.map(({q,name,x,z},i)=>'<div class="hut45">'+icon('camp')+'<strong>'+(log().found[i]?name:['Au nord-ouest du bois','Au sud-est du bois'][i])+'</strong>'+btn('Rejoindre',()=>{if(room>=0||flight18||cast||isle18(pos.x,pos.z)>=0)return msg('Reviens sur les sentiers de la vallée.');closeUI();go(q.x,q.z,q)},'green')+'</div>').join('')
show('Les bivouacs',btn(S.bivouac85?'Mon bivouac':'Installer ici · 1 bois',bois85.poser,'green')+btn('Mes recettes',()=>show('Carnet de cuisine',bourg83.livre(false)+btn('Retour',guide),'camp85'))+'<p>Deux clairières se cachent dans le Bois des lanternes. Emporte du bois et un poisson pour ton dîner.</p>'+rows+btn('Retour au sac',()=>bag()))}
function camp(i){
let data=log(),lit=data.until[i]>S.clock
handlers=[]
show(camps[i].name,'<div class="camp45">'+icon('camp')+'<b>'+(lit?'Feu allumé · '+Math.ceil(data.until[i]-S.clock)+' min':'Foyer éteint')+'</b><p>'+S.bag.Bois+' bois　·　'+S.bag.Poisson+' poisson(s)</p></div>'+
(!lit?btn('Allumer · 1 bois',()=>{if(!S.bag.Bois)return msg('Ramasse une bûche dans la vallée.');S.bag.Bois--;data.until[i]=S.clock+240;save();closeUI();msg('Feu allumé pour 4 h · E pour cuisiner')},'green'):btn('Griller un poisson · +45 faim',()=>{if(!S.bag.Poisson||S.food>=99.96)return msg(S.bag.Poisson?'Tu as déjà bien mangé.':'Va pêcher au ponton.');S.bag.Poisson--;S.food=Math.min(100,S.food+45);save();camp(i)},'green'))+
[6.5,18.7].map((h,j)=>btn(j?'Attendre le crépuscule':'Dormir jusqu’à l’aube',()=>{let t=(1440+h*60-S.clock%1440)%1440||1440;data.until[i]=0;rest(0,t);closeUI();msg('Feu éteint · Équipe reposée')})).join('')+btn('Retour',closeUI))}

const extra=[['Corail rieur',26,'#f77a50',.96,6,1.3],['Raie de soie',14,'#6789d4',1.22,16,1.1],['Voile boréale',5,'#67dfca',1.46,38,.96],['Comète rose',3,'#ea77ac',1.33,55,.88],['Dragon des brumes',2,'#ac89d8',1.65,75,.84]]
const all=[...species,...extra],rarity=[0,0,1,2,3,0,1,2,3,3],grades=['Commun','Peu commun','Rare','Légendaire']
function draw(){
let sea=pos.x>37,night=S.clock%1440>=1140||S.clock%1440<360
let pool=all.map((s,i)=>[s,((sea?[25,0,0,0,6,36,21,9,0,0]:[40,28,18,10,4,0,0,0,0,0])[i]+(i===8&&night?6:0)+(i===9&&S.sky===2?5:0))*(rarity[i]>1&&(night||S.sky===2)?1.35:1)])
let roll=dice()*pool.reduce((a,b)=>a+b[1],0)
return pool.find(([s,n])=>(roll-=n)<0)[0]}
function land(sp){
let [name,,,size,coins]=sp,b=log().best,cm=Math.round(size*(18+dice()*32)),record=cm>(b[name]||0)
S.fishlog??={};S.fishlog[name]=(S.fishlog[name]||0)+1
if(record)b[name]=cm
atelier60.xp(3,8);coins+=3*atelier60.tier(3);S.bag.Poisson++;S.fished++;S.money+=coins
award();save()
return (S.fishlog[name]===1?'Découverte ! ':record?'Record ! ':'')+name+' · '+cm+' cm'+(coins?' · +'+coins+' pièces':'')}
function fishArt(i){
if(i===6)return '<svg viewBox="0 0 160 110"><path fill="none" stroke="#354468" stroke-width="4" d="M75 53 Q52 80 25 68 T6 94"/><path fill="#8599ed" stroke="#384673" stroke-width="3" d="M46 51 Q83 44 108 7 Q122 33 141 49 Q150 63 104 69 Q85 70 72 102 Q63 78 46 51Z"/><path fill="#cef3ed" d="M58 54Q89 55 102 29 Q92 50 126 60Q91 57 74 87Z"/><circle cx="122" cy="48" r="5" fill="#273e52"/></svg>';let col=all[i][2],f=['#ed7957','#ffd771','#ac534c','#db7c21','#8371dd','#d3464f','#375b94','#299689','#a93978','#623694'][i]
return '<svg viewBox="0 0 160 110" aria-hidden="true"><g transform="rotate(-8 80 55)" stroke="#443c54" stroke-width="2.6" stroke-linejoin="round"><path fill="'+f+'" d="M56 42Q63 10 101 '+(i===6?0:22)+'L113 42M56 70Q73 '+(i===6?119:99)+' 99 78L88 58M51 53Q22 26 10 30Q25 55 9 77Q32 78 51 59Z"/><path fill="'+col+'" d="M33 54Q76 '+(i===4?-12:2)+' 126 36Q162 61 119 76Q81 96 33 60Z"/><path stroke="none" fill="#fff5c8" d="M52 65Q90 82 139 57Q112 102 52 65Z"/><path fill="'+f+'" d="M91 59Q57 54 62 72Q76 76 91 59Z"/><path stroke-opacity=".46" fill="none" d="M109 39Q97 55 109 66"/><circle fill="#fff" cx="121" cy="48" r="8"/><circle fill="#332e41" cx="123" cy="49" r="4"/><path d="M129 59q4 5 10 0" fill="none"/>'+Array.from({length:5},(_,k)=>'<circle stroke="none" fill="'+(k%2?f:'#fff7d9')+'" cx="'+(55+k*10)+'" cy="'+(46+6*Math.cos(k*3+i))+'" r="'+(i%3+2)+'"/>').join('')+(i===9?'<path fill="none" d="M132 62Q160 81 153 43M130 64Q152 91 133 96"/>':'')+'</g></svg>'}
function icon(k){return k==='fish'?fishArt(3):'<svg viewBox="0 0 80 62"><ellipse cx="39" cy="50" rx="38" ry="9" fill="#94ad56"/><path stroke="#794e33" stroke-width="3" stroke-linejoin="round" fill="#efa253" d="M5 49L24 12H54L74 49Z"/><path fill="#734334" d="M24 13L12 49H41Z"/><path stroke="#68412d" stroke-width="4" d="M3 52L29 5M19 5L46 53"/><path stroke="#de6044" stroke-width="4" d="M53 21H58L70 45H65Z"/></svg>'}
fruits27.forEach((key,i)=>{
if(!i)return
let path=['','M12 38L17 23L35 17L51 25L55 43L41 56H21Z','M25 14Q20 29 30 37C8 28 3 55 21 55Q36 55 35 38L33 24L48 19L50 31C33 26 32 49 46 49Q57 49 56 34L53 8Z','M44 13C12 4 2 49 33 56Q48 59 56 43Q29 46 44 13Z','M35 17Q21 8 11 28C6 40 22 62 32 54C50 66 64 28 46 18Q41 15 35 17Z','M17 25Q9 35 23 43Q21 57 32 59Q43 57 42 45Q60 34 47 21Q33 15 17 25Z'][i]
supplies[key][2]='<path fill="#79b963" stroke="#435138" stroke-width="2" d="M32 23Q12 23 12 6Q30 5 32 18Q41 2 55 9Q48 22 32 23Z"/><path stroke="#643e49" stroke-width="2.6" stroke-linejoin="round" fill="'+tint27[i]+'" d="'+path+'"/><ellipse fill="#ffffff99" cx="'+(i===2?18:24)+'" cy="'+(i===2?42:30)+'" rx="3" ry="5"/>'
})
function art(k){return '<div class="token45">'+supply(k)+'<span>✦</span><i>✧</i></div>'}
function album(idx=all.findIndex(([n])=>S.fishlog?.[n])){
handlers=[]
if(idx<0)idx=0
let got=i=>S.fishlog?.[all[i][0]]||0,n=all.filter((s,i)=>got(i)).length
let left='<div class="school45">'+all.map(([name],i)=>btn(fishArt(i)+'<b>'+(got(i)?name:'? ? ?')+'</b><small>'+grades[rarity[i]]+'</small>',()=>album(i),(i===idx?'sel39 ':'')+(got(i)?'':'unknown45'))).join('')+'</div>'
let [name,,,,coins]=all[idx],loc=idx===9?'Sous la pluie':idx===8?'De nuit, après 19 h':idx===0||idx===4?'Lac et Port Corail':idx<5?'Ponton du lac':'Port Corail'
let right='<div class="eyebrow39">N° '+String(idx+1).padStart(2,'0')+'　·　'+grades[rarity[idx]]+'</div><div class="tank45 '+(got(idx)?'':'unknown45')+'">'+fishArt(idx)+'</div><h2>'+(got(idx)?name:'Espèce inconnue')+'</h2><p>'+loc+'　·　'+coins+' pièces</p><div class="tally45">Prises　<b>'+got(idx)+'</b>　　 Record　<b>'+(log().best[name]?log().best[name]+' cm':'—')+'</b></div><p>Les records restent dans l’album même après avoir cuisiné tes poissons.</p>'+btn('Retour au sac',()=>bag(),'primary39')
page39(4,'Album de pêche',left,right,n+' / '+all.length+' espèces')}
return {frame,album,art,icon,guide,land,draw,camps}
})()

const mine46=(()=>{
const ores=[
 ['Grès','#bc8963',0,.39,0],['Schiste','#747788',0,.55,0],['Basalte','#444461',0,.74,0],
 ['Cuivre','#ff9055',0,.7,2],['Fer','#d6e7ea',2,.88,4],['Or','#ffcf33',6,1.08,11],
 ['Jade','#4dfaca',10,1.32,22],['Améthyste','#d59aff',15,1.68,41],['Étoile bleue','#62deff',20,2.1,90],['Socle','#302937',0,Infinity,0]]
const sc=new T.Scene(),eye=new T.PerspectiveCamera(69,1,.04,110),rock=group(sc),props=group(sc),lamp=new T.PointLight('#ffdea0',4,7),hemi=new T.HemisphereLight('#fff9ee','#ffc7a6',1.72),sun46=new T.DirectionalLight('#fff2ce',1.54)
sc.background=new T.Color('#aee1f2');sc.fog=new T.Fog('#f7d8b8',11,32);sun46.position.set(-5,9,3);sc.add(eye,lamp,hemi,sun46)
const panel=document.createElement('div');panel.id='mine46';panel.hidden=true;document.body.appendChild(panel)
const field=new Map(),index=(x,y,z)=>x+10+(z+10)*21+(y+25)*441,ray=new T.Raycaster(),outline=new T.LineSegments(new T.EdgesGeometry(box),new T.LineBasicMaterial({color:'#fff8b6'}))
ray.far=6.4;outline.scale.setScalar(1.012);sc.add(outline)
let yaw=0,pitch=-.155,vy=0,feet=new T.Vector3(),held={},drag=null,mouse=new T.Vector2(),swing=false,progress=0,focus=null,work=false,flash=0,previous='',tool,hands=new T.Scene(),lens=new T.PerspectiveCamera(69,1,.04,5),grip=group(hands)
const state=()=>S.mine46??={seed:Math.floor(dice()*999999),edits:{},stock:Array(9).fill(0),tier:0,depth:0,hits:0}
function noise(x,y,z,s=0){let a=Math.sin(x*3.746+y*69.42+z*79.65+s*13.97+state().seed)*19384.92;return a-Math.floor(a)}
function build(){
 field.clear()
 for(let x=-9;x<=9;x++)for(let z=-9;z<=9;z++){
 let level=Math.max(Math.abs(x),Math.abs(z)),top=level>=8?2+Math.floor(noise(x,2,z)*2):level>=6?1:level>=4?1:-1
 for(let y=-25;y<=top;y++){
 let id=index(x,y,z),d=-y,r=noise(x,y,z),v=d<3?0:d<12?1:2
 if(y===-25||level===9||Math.abs(x-.5)===3.5&&(z===-6||z===5)||x===-2&&z===2&&y===-1)v=9
 else if((d===8||d===9||d===10)&&Math.hypot(x-2,z+2)<3.15||(d===18||d===19||d===20)&&Math.hypot(x+3,z-1)<3.24)continue
 else{
 for(let k=8;k>=3;k--)if(d>=ores[k][2]&&r<[0,0,0,.091,.065,.037,.022,.012,.007][k]+.038*noise(Math.floor(x/2),Math.floor(y/2),Math.floor(z/2),k)**12){v=k;break}
 if(x===-3&&z===-3&&y===-20)v=8;else if(x===4&&z===-5&&y===-10)v=6;else if((x===0||x===1)&&z===-4&&y===0||x===0&&z===-2&&y===-1)v=3
 }
 field.set(id,v)
 }}
for(let [id,v] of Object.entries(state().edits))if(v<0)field.delete(+id);else field.set(+id,v)
rebuild()}
function texture(k){
let c=document.createElement('canvas');c.width=c.height=64
let g=c.getContext('2d'),seed=901+k*621,roll=()=>((seed=seed*16807%2147483647)/2147483647)
g.fillStyle=ores[k<3||k===9?k:k<5?1:2][1];g.fillRect(0,0,64,64)
for(let i=0;i<75;i++){g.fillStyle=i%2?'#341e3c18':'#ffe6c41d';g.fillRect(4*Math.floor(roll()*16),4*Math.floor(roll()*16),4+4*Math.floor(roll()*4),4+4*Math.floor(roll()*2))}
g.fillStyle='#ffefd827';g.fillRect(0,0,64,2);g.fillRect(0,0,2,64);g.fillStyle='#36223f4b';g.fillRect(0,61,64,3);g.fillRect(62,0,2,64)
if(k>2&&k<9)for(let [x,y,a] of [[12,16,8],[33,11,6],[24,32,12],[51,23,8],[10,48,5],[42,47,10],[54,55,4]]){
g.save();g.translate(x,y);g.rotate(roll());g.fillStyle='#2d203a';g.fillRect(-a,-a,a*2,a*2)
g.fillStyle=ores[k][1];g.fillRect(1-a,1-a,a*2-2,a*2-3);g.fillStyle='#fff9';g.fillRect(2-a,2-a,a*1.3,3);g.fillStyle='#48316355';g.fillRect(0,0,a-1,a-2);g.restore()}
let map=new T.CanvasTexture(c);map.magFilter=T.NearestFilter;map.colorSpace=T.SRGBColorSpace
return new T.MeshLambertMaterial({map,emissive:k>=3&&k<9?ores[k][1]:0,emissiveIntensity:.09})}
const materials=ores.map((v,k)=>texture(k))
function rebuild(){
for(let m of rock.children)m.dispose();rock.clear()
let sets=ores.map(()=>[])
for(let [id,k] of field){let x=id%21-10,y=Math.floor(id/441)-25,z=Math.floor(id/21)%21-10
if([1,-1,21,-21,441,-441].some(j=>!field.has(id+j)))sets[k].push([x,y,z])}
sets.forEach((list,k)=>{if(!list.length)return
let m=new T.InstancedMesh(box,materials[k],list.length);m.userData={list,k};let mat=new T.Matrix4()
list.forEach(([x,y,z],i)=>m.setMatrixAt(i,mat.makeTranslation(x+.5,y+.5,z+.5)));rock.add(m)})
rock.updateMatrixWorld(true)}
for(let j=-9;j<=9;j++)for(let s of [-1,1]){
let a=group(props,j+.5,3,s*10+.5);C(a,wood,0,1.15,0,.51,3,.51);for(let n=0;n<3;n++)K(a,['#377764','#509563','#7fb558'][n],0,2+n,0,3.8-.6*n,3.57,3.8-.6*n)
L(props,'#89ae4e',j+.5,3.98,s*9+.5,2.44,1.3,2.1)}
for(let z of [-5.45,5.45])for(let s of [-1,1]){
let x=s*3.46+.5;B(props,wood,x,2.65,z,.36,3.62,.36);B(props,dark,x,4.27,z,1.19,.25,.41)
let lampX=x-s*.49;C(props,dark,lampX,3.93,z,.047,.59,.047);B(props,new T.MeshBasicMaterial({color:'#ffdc73'}),lampX,3.48,z,.37,.49,.37);K(props,dark,lampX,3.81,z,.68,.26,.68)}
for(let z of [-5.45,5.45])for(let j=-8;j<=8;j++)B(props,j%2?'#905435':'#9a6139',.5+j*.43,4.36,z,.44,.28,.46)
batch(props)
hands.add(new T.HemisphereLight(0xfffaf0,0xffcbac,2.38));let handle=group(grip);handle.rotation.z=-.52
B(handle,wood,0,0,0,.064,.61,.067);B(handle,dark,0,-.17,0,.079,.17,.078)
tool=group(handle,0,.27,0);B(tool,'#78869a',0,0,0,.41,.097,.109);B(tool,gold,0,0,0,.108,.13,.115)
for(let s of [-1,1])B(tool,'#bcd8d7',s*.238,-.043,0,.148,.063,.086).rotation.z=-s*.53
function spawn(){contacts70.clear();stick70.x=stick70.y=0;feet.set(field.has(index(0,-1,2))?.5:-1.5,0,2.45);yaw=0;pitch=-.155;vy=0;reset();stickView70()}
function reset(){pending47=false;stroke47=false;phase47=0;cracks47.visible=false;swing=false;held={};drag=null;progress=0;focus=null;mouse.set(0,0)}
function tell(t){$('note46').textContent=t;flash=2.1}
function open(){
if(visit33||battle||flight18||cast||hall21||run17||placing||room!==-1||dist(pos.x,pos.z,quarry47.x,quarry47.door)>1.75)return msg('Rejoins l’entrée de la carrière.')
stand();target=null;show('','','quarry46',true)
panel.hidden=false;work=false;previous=''
panel.innerHTML='<div class="top46"><div><small>CARRIÈRE DES LUCIOLES</small><strong id="level46"></strong></div><div><button data-a="up">↑ Surface</button><button data-a="shop">Atelier · I</button><button data-a="exit">Sortir ×</button></div></div><div id="aim46"></div><div id="stick70"><span></span></div><div class="touch70"><button data-a="jump">Saut</button><button data-a="place">Poser</button><button data-a="dig">Miner</button></div><div id="note46"></div><div class="low46"><div id="bar46"></div><div id="pouch46"></div><small>ZQSD · marcher　 Espace · sauter　 Clic ou maintien · creuser　 Souris · regarder　 Tab · curseur　 F · poser une pierre</small></div><section id="shop46" hidden></section>'
build();spawn();update();tell(touch70?'Glisse pour viser · Maintiens Miner':'Clique pour prendre la vue · Tab pour les menus');if(!touch70&&navigator.userActivation?.isActive)lock70()}
function update(){
let d=state(),depth=Math.max(0,Math.floor(-feet.y+.01)),key=[...d.stock,depth,d.tier,d.hits].join()
if(key===previous)return;previous=key;d.depth=Math.max(d.depth,depth)
$('level46').textContent='Profondeur '+depth+' m　·　'+['Pioche de pierre','Pioche de fer','Pioche dorée','Pioche de jade'][d.tier]
$('pouch46').innerHTML=ores.slice(2,9).map(([name,col],j)=>'<span><i style="background:'+col+'"></i>'+(j?name:'Pierre')+' <b>'+(j?d.stock[j+2]:d.stock[0]+d.stock[1]+d.stock[2])+'</b></span>').join('')
tool.children[0].material=mats[['#78869a','#d6e7ea','#ffcf33','#4dfaca'][d.tier]]??=new T.MeshStandardMaterial({color:ores[d.tier+3][1]})}
function shop(){
unlock70();reset();work=true;let d=state(),el=$('shop46'),req=[[3,4],[4,6],[5,4]][d.tier]
el.hidden=false;el.innerHTML='<small>'+d.hits+(d.hits===1?' bloc extrait':' blocs extraits')+'　 •　 Record '+d.depth+' m　 •　 '+S.money+' pièces</small><h2>Atelier du carrier</h2>'+ores.slice(3,9).map(([name,col,depth,t,price],j)=>'<div><i style="background:'+col+'"></i><strong>'+name+' × '+d.stock[j+3]+'</strong><span>Dès '+depth+' m</span><button data-a="sell'+(j+3)+'" '+(d.stock[j+3]?'':'disabled')+'>Vendre 1 · '+price+' pièces</button></div>').join('')+'<p>Améliore ta pioche pour creuser plus vite. Les minerais se trouvent aussi dans les parois des cavernes.</p>'+(req?'<button data-a="better" '+(d.stock[req[0]]<req[1]?'disabled':'')+'>Pioche '+['de fer','dorée','de jade'][d.tier]+' · '+req[1]+' '+ores[req[0]][0]+'</button>':'Pioche au maximum')+(d.hits>=80?' <button data-a="renew">Nouveau filon</button>':'')+' <button data-a="resume">Retour</button>'}
function action(k){if(k==='place')return place();if(k==='jump'||k==='dig')return;
let d=state()
if(k==='exit'){if(panel.hidden)return;unlock70();reset();panel.hidden=true;closeUI();hero.rotation.y=0;return}
if(k==='up'){if(work)action('resume');spawn();tell('Retour au point de départ');return}
if(k==='shop')return shop()
if(k==='renew'){if(d.hits<80)return
$('shop46').innerHTML='<h2>Nouveau filon ?</h2><p>Les galeries de ce chantier seront remplacées. Tu gardes tes ressources, ta pioche et ton record.</p><button data-a="shop">Annuler</button> <button data-a="confirm">Changer de chantier</button>';return}
if(k==='confirm'&&d.hits>=80){d.seed=Math.floor(dice()*999999);d.edits={};d.hits=0;build();spawn();save();action('resume');return}
if(k==='resume'){work=false;$('shop46').hidden=true;if(!touch70)lock70();return}
if(k.startsWith('sell')){let m=+k.slice(4);if(d.stock[m]){d.stock[m]--;S.money+=ores[m][4]}}
if(k==='better'){let req=[[3,4],[4,6],[5,4]][d.tier];if(req&&d.stock[req[0]]>=req[1]){d.stock[req[0]]-=req[1];d.tier++}}
save();update();shop()}
function solid(x,y,z){return y< -25||Math.abs(x)>9||Math.abs(z)>9||field.has(index(x,y,z))}
function intersects(x,y,z){if(y+1.72>1&&y<4.64&&(Math.abs(z-5.45)<.47||Math.abs(z+5.45)<.47)&&(Math.abs(Math.abs(x-.5)-3.46)<.47||y+1.72>4.22&&Math.abs(x-.5)<3.92))return true;for(let a of [-.26,.26])for(let b of [-.26,.26])for(let h of [.001,.86,1.72])if(solid(Math.floor(x+a),Math.floor(y+h),Math.floor(z+b)))return true;return false}
function walk(dt){
let f=+(held.z||held.w||false)-+(held.s||false),s=+(held.d||false)-+(held.q||held.a||false)
f+=stick70.y;s+=stick70.x;yaw+=((held.arrowleft?1:0)-(held.arrowright?1:0))*dt*1.8
pitch=clamp(pitch+((held.arrowup?1:0)-(held.arrowdown?1:0))*dt*1.5,-1.56,1.5)
let v=dt*3.85/Math.max(1,Math.hypot(f,s)),dx=v*(s*Math.cos(yaw)-f*Math.sin(yaw)),dz=-v*(s*Math.sin(yaw)+f*Math.cos(yaw))
if(!intersects(feet.x+dx,feet.y,feet.z))feet.x+=dx
if(!intersects(feet.x,feet.y,feet.z+dz))feet.z+=dz
if(held[' ']&&intersects(feet.x,feet.y-.024,feet.z))vy=7.6
vy=Math.max(-17,vy-21*dt)
let y=feet.y+vy*dt
if(intersects(feet.x,y,feet.z)){if(vy<0)feet.y=Math.round(feet.y);vy=0}else feet.y=y}
function pickBlock(){
ray.setFromCamera(mouse,eye)
let h=ray.intersectObjects(rock.children,false)[0];if(!h)return null
let {list,k}=h.object.userData,[x,y,z]=list[h.instanceId]
return {id:index(x,y,z),x,y,z,k,point:h.point,normal:h.face.normal}}
function place(){
if(!focus||swing||drag)return
let d=state(),k=d.stock.slice(0,3).findIndex(n=>n>0);if(k<0)return tell('Extrais de la pierre pour construire')
let {x,y,z,normal:n}=focus;x+=n.x;y+=n.y;z+=n.z
let id=index(x,y,z)
if(Math.abs(z-5.45)<1&&y>=1&&y<=4&&Math.abs(x)<=4||Math.abs(z+5.45)<1&&y>=1&&y<=4&&Math.abs(x)<=4)return tell('Charpente de la carrière')
if(Math.abs(x)>=9||Math.abs(z)>=9||y>4||field.has(id)||(x===0||x===-2)&&z===2&&y>=0)return tell('Emplacement réservé')
field.set(id,k)
if(intersects(feet.x,feet.y,feet.z)){field.delete(id);return tell('Recule un peu')}
d.stock[k]--;d.edits[id]=k;rebuild();focus=null;progress=0;save()}
const chips=Array.from({length:14},()=>{let m=B(sc,wood,0,0,0,.068,.071,.061);m.visible=false;return m})
function burst(h){
chips.forEach((m,i)=>{m.visible=true;m.material=materials[h.k];m.position.copy(h.point).addScaledVector(h.normal,.026);m.rotation.set(i,0,i);m.userData.v=new T.Vector3(Math.cos(i*17)*1.3,1.3+i%4*.55,Math.sin(i*17)*1.3);m.userData.v.addScaledVector(h.normal,.87);m.userData.t=.32})
}
let pending47=false,phase47=0,impact47=0,stroke47=false,stored47=null,hit47=false
const pickTip47=new T.Vector3(-.302,.186,0).applyAxisAngle(new T.Vector3(0,0,1),-.52)
const target47=new T.Vector3(),offset47=new T.Vector3(),start47=new T.Vector3(),normal47=new T.Vector3(0,0,1)
let arm47=group(grip,.02,-.04,.024)
B(arm47,'#703f30',0,-.041,.025,.134,.178,.14).rotation.z=-.49
B(arm47,'#f3bf80',-.024,-.017,.041,.115,.12,.12).rotation.z=-.49
for(let j=0;j<3;j++)B(arm47,'#c08347',-.043-j*.017,.028-j*.032,.083,.061,.031,.067).rotation.z=-.49
C(arm47,'#257d70',-.015,-.169,.091,.164,.25,.16).rotation.x=-.58
let cracks47=new T.Group();sc.add(cracks47)
for(let k=0;k<8;k++){
let t=k*2.39,pts=[new T.Vector3(0,0,0)]
for(let j=1;j<=4;j++){let a=t+.31*Math.cos(k*11+j*5);pts.push(new T.Vector3(Math.cos(a)*j*.091,Math.sin(a)*j*.091,0))}
let line=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:'#302434'}))
cracks47.add(line)}
function draw47(dt,h){
let active=(swing||pending47)&&h&&h.k!==9,rate=1+state().tier*.16+atelier60.tier(2)*.11
if(!h||h.k===9)pending47=false;if(active&&!stroke47){pending47=false;stroke47=true;phase47=0;hit47=false;stored47=h.id}
let contact=false
if(stroke47){
phase47=Math.min(1,phase47+dt*rate/.54)
if(!hit47&&phase47>=.57){
 phase47=.57;hit47=true
 if(h&&stored47===h.id){contact=true;impact47=1;burst(h)
 note(115+h.k*6,.087,.08,43);if(h.k>=3)note(760+h.k*47,.19,.021,550)}
}
if(phase47===1)stroke47=false}
let t=phase47,wind=ease(t/.36)*(1-ease((t-.36)/.21)),drive=ease((t-.36)/.21)*(1-ease((t-.57)/.43))
let bob=(held.z||held.w||held.q||held.a||held.s||held.d)?.026*Math.sin(tick*9):.006*Math.sin(tick*2.5)
grip.scale.setScalar(.81)
grip.rotation.set(-.26+wind*.67-drive*.32,.1-.23*wind+.12*drive,.33+wind*.97-drive*.57+.11*impact47)
let height=Math.tan(eye.fov*Math.PI/360)
offset47.copy(pickTip47).multiplyScalar(.81).applyQuaternion(grip.quaternion)
let z=.87-offset47.z
target47.set(mouse.x*height*z*eye.aspect,mouse.y*height*z,-z).sub(offset47)
start47.set(.52+wind*.044,-.36+bob+wind*.215,-.85+.165*wind)
grip.position.copy(start47).lerp(target47,drive)
grip.position.y+=.018*impact47;impact47=Math.max(0,impact47-dt*7)
cracks47.visible=!!(h&&progress)
if(cracks47.visible){
cracks47.position.copy(outline.position).addScaledVector(h.normal,.502)
cracks47.quaternion.setFromUnitVectors(normal47,h.normal)
cracks47.scale.setScalar(.41+progress*.67)
cracks47.children.forEach((v,i)=>v.visible=i<2+progress*7)}
return contact}


function frame(dt){
if(panel.hidden)return false
if(!work){for(let m of chips)if(m.visible){m.position.addScaledVector(m.userData.v,dt);m.userData.v.y-=dt*12;m.rotation.x+=dt*8;m.visible=(m.userData.t-=dt)>0}
for(let i=0;i<5;i++)walk(dt/5)
eye.aspect=innerWidth/innerHeight;eye.updateProjectionMatrix();eye.position.copy(feet);eye.position.y+=1.51;eye.rotation.set(pitch,yaw,0,'YXZ');eye.updateMatrixWorld(true)
lamp.position.copy(eye.position);let deep=clamp(-feet.y/8,0,1);hemi.intensity=1.73-deep;sun46.intensity=1.51-deep*1.13
let h=pickBlock()
if(focus?.id!==h?.id)progress=0
focus=h;outline.visible=!!h;if(h)outline.position.set(h.x+.5,h.y+.5,h.z+.5);let contact47=draw47(dt,h)
if(h){
outline.position.set(h.x+.5,h.y+.5,h.z+.5)
let [label,,depth,t]=ores[h.k]
if(contact47)progress+=1/Math.max(1,Math.ceil(t/(.45+state().tier*.133)))
$('bar46').textContent=h.k===9?'Socle incassable':label+(progress?' · '+Math.min(100,Math.floor(progress*100))+' %':'')
$('bar46').style.setProperty('--break',progress*100+'%')
if(progress>=.9999){
cracks47.visible=false;let d=state();d.stock[h.k]++;d.edits[h.id]=-1;d.hits++;atelier60.xp(2,2);field.delete(h.id);rebuild();progress=0;focus=null
note(h.k>2?850:128,.09);tell('+1 '+label);save()}}
else { $('bar46').style.setProperty('--break','0%');$('bar46').textContent='Hors de portée'}

$('aim46').style.left=((mouse.x+1)*50)+'%';$('aim46').style.top=((1-mouse.y)*50)+'%'
flash-=dt;$('note46').hidden=flash<=0;update()}
R.render(sc,eye);lens.aspect=eye.aspect;lens.updateProjectionMatrix();let auto=R.autoClear;R.autoClear=false;R.clearDepth();R.render(hands,lens);R.autoClear=auto;return true}
panel.oncontextmenu=e=>e.preventDefault()
panel.onclick=e=>{let b=e.target.closest('button');if(b)action(b.dataset.a)}

const touch70=matchMedia('(pointer:coarse)').matches,stick70={x:0,y:0},contacts70=new Map()
let free70=false,request70=false
function locked70(){return document.pointerLockElement===panel}
function release70(){reset();contacts70.clear();stick70.x=stick70.y=0;stickView70()}
function unlock70(){free70=false;if(locked70())document.exitPointerLock();release70()}
function fallback70(){request70=false;if(!panel.hidden&&!work&&!locked70()){free70=true;tell('Souris libre · Tab pour retrouver le curseur')}}
function lock70(){
 if(work||panel.hidden||locked70()||request70)return
 if(!panel.requestPointerLock)return fallback70()
 request70=true
 try{panel.requestPointerLock()?.catch(fallback70)}catch{fallback70()}
}
document.addEventListener('pointerlockerror',()=>{if(request70)fallback70()})
document.addEventListener('pointerlockchange',()=>{
 request70=false
 if(locked70()){if(panel.hidden||work)return unlock70();free70=false;tell('Clic gauche · miner　 Tab · libérer la souris')}
 else if(!panel.hidden&&!work){release70();tell('Clique pour reprendre la vue')}
})
function stickView70(){let v=panel.querySelector("#stick70 span");if(v)v.style.transform="translate("+stick70.x*24+"px,"+-stick70.y*24+"px)"}
function turn70(dx,dy){yaw-=dx*.0031*opts.sensitivity;pitch=clamp(pitch-dy*.0031*opts.sensitivity,-1.56,1.5)}
document.addEventListener('mousemove',e=>{if(!panel.hidden&&!work&&(locked70()||free70))turn70(e.movementX,e.movementY)})
panel.onpointerdown=e=>{
 if(work||e.button!==0)return
 let b=e.target.closest('button'),mode=b?.dataset.a
 if(b&&!['dig','jump'].includes(mode))return
 if(e.pointerType==='touch'||mode){
  panel.setPointerCapture(e.pointerId)
  mode??=e.clientX<innerWidth*.38?'walk':'look'
  contacts70.set(e.pointerId,{mode,x:e.clientX,y:e.clientY})
  if(mode==='jump')held[' ']=true
  if(mode!=='dig')return
 }else if(!locked70()&&!free70)return lock70()
 pending47=true;swing=true
}
panel.onpointermove=e=>{
 const a=contacts70.get(e.pointerId);if(!a)return
 let x=e.clientX-a.x,y=e.clientY-a.y
 if(a.mode==='walk'){let r=Math.max(42,Math.hypot(x,y));stick70.x=x/r;stick70.y=-y/r;stickView70()}
 if(a.mode==='look'){turn70(x*1.65,y*1.65);a.x=e.clientX;a.y=e.clientY}
}
panel.onpointerup=panel.onpointercancel=e=>{
 let a=contacts70.get(e.pointerId);contacts70.delete(e.pointerId)
 if(a?.mode==='walk'){stick70.x=stick70.y=0;stickView70()}
 if(a?.mode==='jump')held[' ']=false
 if(!a||a.mode==='dig')swing=false
}
window.addEventListener('blur',()=>{if(!panel.hidden)unlock70()})

for(let type of ['keydown','keyup'])window.addEventListener(type,e=>{
if(panel.hidden)return
e.stopImmediatePropagation();e.preventDefault();let k=e.key.toLowerCase();held[k]=type==='keydown'
if(type==='keyup'||e.repeat)return
if(k==='tab'&&!work){if(locked70()||free70)unlock70();else lock70();return}if(k==='escape'&&(locked70()||free70)){unlock70();return}if(k==='escape')action(work?'resume':'exit')
else if(k==='i')action(work?'resume':'shop')
else if(k==='f'&&!work)place()
},true)
return {frame,open}
})()


function reserve47(x,z,r=0,d=r){
return [[-15.65,-14.88,6.21,4.75],[quarry47.x,quarry47.z,2.88,2.14],[-15.04,-6.2,1.27,4.36],[-17,4,2.55,1.22],[-17.8,16,3.3,2.76],[-5.65,16.3,2.65,2.68],[6,17,1.54,1.54],[3.04,.2,1.34,1.34]].some(([u,v,w,h])=>Math.abs(x-u)<w+r&&Math.abs(z-v)<h+d)}
var zones47
function level47(x,z,y){
zones47??=[[-15.65,-14.88,6.35,4.9,.86,2.04],[quarry47.x,quarry47.z,2.86,2.21,.23,1.48],[-17,4,2.59,1.32,.12,1.17]]
for(let i=0;i<3;i++){let Z=zones47[i],u=Z[0],v=Z[1],w=Z[2],h=Z[3],k=Z[4],s=Z[5]
let d=Math.max(Math.abs(x-u)-w,Math.abs(z-v)-h)
if(d<s)y+=(k-y)*(1-ease(d/s))}
if(x< -2&&z<0)for(let i=7;i<10;i+=2){let P=pads[i],u=P[0],v=P[1],c=P[2],s=P[3],h=P[4],dx=x-u,dz=z-v,d=Math.max(Math.abs(dx*c-dz*s)-2.65,Math.abs(dz*c+dx*s)-2.1);if(d<.74)y+=(h-y)*(1-ease(d/.74))}
return y}
function entrance47(){
let {x,z}=quarry47,g=group(world,x,groundY(x,z),z)
for(let j=-3;j<=3;j++){
let h=3.96-Math.abs(j)*.42
L(g,j%2?'#736275':'#918182',j*.60,h*.42,-.08,1.48,h*1.25,3.08).rotation.y=j*.044
L(g,j%2?'#7fb447':'#65924b',j*.60,h-.02,-.16,1.48,.54,2.35)}
B(g,'#312537',0,1.27,1.35,3.31,2.54,.18)
for(let s of [-1,1]){
B(g,wood,s*1.52,1.33,1.54,.34,2.66,.35)
B(g,dark,s*1.52,.23,1.54,.5,.46,.54)
B(g,wood,s*1.18,2.17,1.68,.22,1.28,.19).rotation.z=-s*.78
B(g,dark,s*1.53,2.13,1.93,.36,.48,.28)
B(g,new T.MeshBasicMaterial({color:'#ffdf77'}),s*1.53,2.11,1.96,.28,.31,.29)
for(let j=0;j<3;j++)K(g,j===1?'#7fc4ea':'#67ebce',s*(1.97+j*.27),.41,1.26,.51,.92+j*.22,.54).rotation.z=-s*j*.21
B(g,'#71767f',s*.43,.118,2.33,.092,.093,1.87)}
for(let j=0;j<5;j++)B(g,wood,0,.056,1.59+j*.39,1.43,.107,.18)
B(g,'#ad6535',0,2.66,1.6,3.97,.41,.53)
B(g,'#613c31',0,2.75,1.9,2.63,.69,.12)
let cv=document.createElement('canvas');cv.width=512;cv.height=128
let c=cv.getContext('2d');c.font='bold 76px Georgia';c.fillStyle='#ffecb3';c.textAlign='center';c.fillText('Carrière',256,91)
let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace
mesh(g,new T.PlaneGeometry(2.58,.65),new T.MeshBasicMaterial({map:tex,transparent:true}),0,2.75,1.975,1,1,1)
batch(g)
let q=item(x,quarry47.door,'Carrière des lucioles',()=>mine46.open(),g,1.62);q.building=true
}
function beds47(){
for(let j=-1;j<=1;j++){
B(crops,'#8c5238',0,.078,j*.62,4.49,.14,.56)
for(let k of [-1,1])B(crops,'#b87845',k*.746,.124,j*.62,.056,.117,.59)}
for(let s of [-1,1]){
B(crops,'#bb7848',s*2.28,.105,0,.12,.27,2.04)
for(let k=0;k<2;k++)B(crops,'#d7985d',0,.106,s*(.314+.62*k),4.56,.22,.077)
for(let d of [-1,1]){B(crops,wood,s*2.28,.175,d*.96,.17,.36,.18);B(crops,cream,s*2.28,.37,d*.96,.2,.05,.22)}}
}



const world48=(()=>{
 const bois72=[],filons72=[],timber59=[],decor=group(world),boats=[],houses=[],gleams=[]
 let seed=753,r=()=>((seed=seed*16807%2147483647)/2147483647)
 function site(q,at=[q.x,q.z]){q.site48=true;q.at48=at;return q}
 for(let a of districts48){
 let c=document.createElement('canvas');c.width=c.height=1024
 let g=c.getContext('2d');g.scale(1024/23,1024/22);g.translate(11.5-a.x,11-a.z);ground48(g,a)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 B(decor,'#8e775f',a.x,-.52,a.z,23,1,22)
 let floor=new T.Mesh(new T.PlaneGeometry(23,22),new T.MeshStandardMaterial({map:t}))
 floor.rotation.x=-Math.PI/2;floor.position.set(a.x,.024,a.z);floor.receiveShadow=true;world.add(floor)
 }
 function flowers(x,z,k){
 for(let j=0;j<7;j++){let u=x+r()*.94-.47,v=z+r()*.65-.32
 O(decor,'#499553',u,.14,v,.32,.32,.33);O(decor,k,u,.29,v,.15,.13,.15)}}
 function oak(x,z,h){timber59.push([x,z]);
 h*=1+.105*Math.sin(x*11+z);branches50(decor,x,z,h,false,null)
 C(decor,'#875533',x,h*.23,z,.43,h*.5,.43)
 for(let j=0;j<4;j++)L(decor,['#39835d','#51934e','#75af4c','#96c74c'][j],x+Math.cos(j*2+x)*.58,h*(.53+j*.105),z+Math.sin(j*2+x)*.59,2.39,2.09,2.34)
 block(x,z,.51,.51)}
 for(let j=0;j<9;j++){
 let x=-29+2.18*j,z=-39.7+r(),h=5+r()*6
 K(decor,j%2?'#766b86':'#878096',x,h*.4,z,6,h,5.5)
 K(decor,'#fff6ee',x,h*.756,z,1.81,h*.3,1.68)
 block(x,z,2.7,4.7)}
 for(let [x,z] of [[-28,-35],[-29,-31],[-18,-35],[-14,-36],[-26.8,-34],[-17,-33]]){
 L(decor,'#807387',x,1.06,z,3.8,3+r()*3,3.6);block(x,z,3.1,3)
 const [u,v]=filon61(x,z),g=group(world);filons72.push({g,key:'mine59:'+x});L(g,'#787082',u,.24,v,.95,.62,.74);for(let i=0;i<4;i++)K(g,'#92eadb',u+r()-.5,.62,v,.39,1+r(),.44).rotation.z=r()-.5;batch(g)}
 for(let [x,z] of [[-27.55,-27.1],[-25,-29],[-12.82,-25.1],[-12,-31],[-21,-23],[-27,-23],[-14,-27],[17.45,39.92],[33,23],[34.8,39],[35,25]]){
 pine(decor,x,z,3+r()*2,false);block(x,z,.56,.56)}
 for(let a of cottages48){
 let [x,z,n,i]=a,f=group(world,x,.024,z);houses.push(f)
 for(let child of fronts[i].children){let o=child.clone();o.traverse(v=>{if(v.material)v.material=v.material.clone()});f.add(o)}
 garden51(f,cottages48.indexOf(a));block(x,z,5.2,4.02)
 site(item(x,z+3,'Chez '+n,()=>{host48=a;places[10]='Chez '+n;enter(10)},f),[x,z])
 const j=cottages48.indexOf(a),mail=j%2?1:-1
 for(let side of [-1,1]){
  const end=side===mail?2.36:2.9,start=1.28,mid=x+side*(end+start)/2
  block(mid,z+2.64,end-start+.15,.205)
  if(side===mail)block(x+side*2.79,z+2.59,.48,.39)
  // Préserver le tirage des arbres et de la forêt, même en changeant les massifs.
  for(let k=0;k<7;k++){
   let u=x+side*(1.29+r()*.99),v=z+2.18+r()*.25
   if(side!==mail)continue
   O(decor,'#499553',u,.14,v,.24,.31,.22)
   O(decor,['#fff4b7','#f68484','#fcab65','#cdbafb'][j],u,.32,v,.133,.138,.134)
  }
 }
 for(let k=0;k<3;k++){
  const y=z+2.49+k*.329
  B(decor,k===1?'#cc9966':'#dfa96e',x,.056,y,1.44,.061,.306)
  for(let side of [-1,1])C(decor,wood,x+side*.61,.091,y,.046,.014,.046)
 }
 }
 for(let [x,z] of [[25,-39],[35,-34],[18.1,-30],[30.4,-28.65],[35,-41],[18.4,-41],[18.54,-26.4],[31,-41]]){
 oak(x,z,3.7);for(let j=0;j<8;j++)O(decor,'#ff7357',x+Math.sin(j)*1.3,2.36+r(),z+Math.cos(j)*1.3,.28,.31,.28)}
 for(let x=-30;x<-10;x+=1.85)for(let z=22.8;z<42;z+=1.93){
 let u=x+r(),v=z+r();if(!clear48(u,v,1.62))continue
 let first72=decor.children.length;if(r()<.48)oak(u,v,3+r()*2.2);else{timber59.push([u,v]);pine(decor,u,v,3.2+r()*3,false);block(u,v,.54,.54)}
 let tree={x:u,z:v,id:bois72.length,parts:[],scale:0};bois72.push(tree);timber59.at(-1).tree=tree;for(let obj of decor.children.slice(first72))obj.traverse(m=>{m.tree72=tree});if(r()<.42)flowers(u+.4,v+.7,'#ffdf79')}
 for(let p of secret48){
 let [x,z]=p.at(-1),g=group(world,x,0,z)
 C(g,'#94734e',0,.25,0,.92,.44,.92);L(g,'#a4ffea',0,.83,0,.56,.85,.56)
 for(let j=0;j<9;j++)flowers(x+1.5*Math.sin(j),z+1.5*Math.cos(j),'#e3b2ff')
 item(x,z,'Géode secrète',()=>{let id='geode'+x;if(S[id]===day()+1)return msg('Reviens demain !')
 S[id]=day()+1;S.bag.Cristal=(S.bag.Cristal||0)+1;save();msg('Éclat de forêt · +1 cristal')},g)}
 for(let [x,z,k,label,fn] of [[25.45,14.4,'#da5542','Épicerie',shop],[32.55,14.4,'#359f86','Cuisine de rue',cook]]){
 let g=group(world,x,groundY(x,z),z)
 for(let s of [-1,1])B(g,wood,s,1,0,.1,2,.1)
 B(g,'#ac6339',0,.42,0,2.1,.84,.83)
 for(let i=0;i<9;i++){
 let u=(i-4)*.26,c=i%2?k:'#fff3cd'
 B(g,c,u,1.94,0,.265,.14,1.45).rotation.x=.17
 O(g,c,u,1.79,.7,.27,.25,.13)
 for(let j=0;j<3;j++)O(g,['#ffc039','#eb6751','#88bb48'][i%3],u,.91,.23*j-.2,.23,.24,.23)}
 batch(g);block(x,z,2.12,.84);let q=item(x,z+.79,label,fn,g,1.24);if(fn===shop){site(q,[29,16.6]);q.label=square48.name}}

 buildMarket48(decor)
 // Plage des parasols
 for(let [x,z,k] of [[35.25,29.3,'#ea6452'],[35.42,33.45,'#249f98']]){
 C(decor,wood,x,1,z,.078,2,.078);block(x,z,.13,.13)
 K(decor,k,x,1.98,z,2.43,.68,2.43)
 for(let i=0;i<12;i++){
 let a=i*Math.PI/6
 O(decor,i%2?k:'#fff1bc',x+.94*Math.sin(a),1.69,z+.94*Math.cos(a),.58,.22,.58)}
 O(decor,'#ffd164',x,2.34,z,.15,.15,.15)
 let mat=group(decor,x-.25,.045,z+1.12);mat.rotation.y=.35
 B(mat,k,0,0,0,1.81,.024,.81)
 for(let u of [-.7,-.59,.59,.7])B(mat,cream,u,.017,0,.045,.01,.8)
 }
 for(let a of [.58,2.46,3.63,4.25,5.2,5.52]){
 let x=26+7.86*Math.sin(a),z=32+7.86*Math.cos(a)
 for(let i=0;i<12;i++){
 let u=x+r()*.65-.32,v=z+r()*.65-.32,h=.36+r()*.56
 K(decor,i%2?'#6da44e':'#8aba42',u,h*.5,v,.09,h,.1).rotation.z=r()*.4-.2
 if(i%3===0)C(decor,'#a85e38',u,h,v,.08,.28,.08)}
 for(let i=0;i<4;i++){let u=x-.79*Math.sin(a)+r()-.5,v=z-.79*Math.cos(a)+r()-.5
 C(decor,'#51ac72',u,.101+i*.006,v,.48,.034,.46)
 if(i===2)O(decor,'#ffb9cf',u,.19,v,.25,.16,.25)}}
 shoulders49(decor);batch54(decor,11)
 let water=group(world,26,.06,32)
 let surface=mesh(water,new T.CircleGeometry(.5,128),lakeMaterial50(),0,.017,0,16.16,16.16,1);surface.rotation.x=-Math.PI/2;surface.castShadow=false;lakeSurface50=surface
 for(let s of [-1,1]){
 let z=32+s*7,g=group(world,26,0,z)
 for(let i=-5;i<=5;i++)B(g,i%2?'#c88048':'#df9f5d',0,.145,i*.305,2.12,.17,.29)
 for(let u of [-.97,.97])for(let v of [-1.46,1.46]){
 C(g,wood,u,.27,v,.2,.77,.2);C(g,cream,u,.52,v,.22,.11,.22)}
 batch(g)
 let q=site(item(25.63,32+s*5.94,s<0?'Ponton nord':'Ponton sud',()=>startFishing(q),g,1.18))
 q.aim48=[25.55,32+s*2.6]
 let hull=group(world,28,.14,32+s*5.9),oars=[],k=s<0?'#b74a3c':'#237578'
 for(let i=-8;i<=8;i++){
 let w=1.48-.017*i*i,y=.0025*i*i
 B(hull,'#ae6c40',0,y,i*.166,w,.12,.17)
 for(let side of [-1,1]){
 B(hull,k,side*w*.5,y+.17,i*.166,.105,.36,.19)
 B(hull,'#ffdf96',side*w*.5,y+.37,i*.166,.14,.08,.19)}}
 for(let v of [-.78,0,.78])B(hull,'#efae65',0,.29,v,v?1.13:1.42,.09,.24)
 batch(hull)
 for(let u of [-1,1]){
 let a=group(hull,u*.7,.43,.13);oars.push(a)
 B(a,wood,u*.36,0,0,1.74,.073,.075);B(a,'#ffb759',u*1.15,0,0,.62,.094,.28);a.rotation.z=-u*.28}
 let boat={hull,oars,s,home:{x:26.57,z:32+s*6.66}}
 boats.push(boat)
 item(boat.home.x,boat.home.z,'Embarquer · '+(s<0?'Coquelicot':'Lagune'),()=>board(boat),hull,1.18)
 }
 function board(b){
 if(cast||rowing48||room>=0)return
 stand();ride=bike.visible=false;b.view=[first,tp];first=false;tp=true;$('view').textContent=viewLabel()
 keys={};target=null;jy=vy=0;rowing48=b;b.back=false;b.goal=null;b.v=0
 pos.copy(b.hull.position);cloud25.walk?.pause();nearby()}
 function dock(){if(rowing48)rowing48.back=true}
 function steer(p){if(p&&rowing48&&!rowing48.back)rowing48.goal=p}
 function row(dt){
 let b=rowing48,s=b.s,dx=+(!!(keys.d||keys.arrowright))-+(!!(keys.q||keys.a||keys.arrowleft)),dz=+(!!(keys.s||keys.arrowdown))-+(!!(keys.z||keys.w||keys.arrowup))
 if(mobile57.axis.power){dx=mobile57.axis.x;dz=mobile57.axis.z}
 if(dx||dz)b.goal=null
 if(b.back){
 if(!b.approach&&Math.hypot(pos.x-28,pos.z-32-s*3.5)<.2)b.approach=true
 b.goal=Math.abs(pos.z-32)>4.12&&pos.x<26?{x:pos.x,z:32}:{x:28,z:32+s*(b.approach?5.9:3.5)}}
 if(b.goal){dx=b.goal.x-pos.x;dz=b.goal.z-pos.z;if(Math.hypot(dx,dz)<.12){
 if(b.back&&b.approach){
 b.hull.position.set(28,.14,32+s*5.9);b.hull.rotation.y=0;b.approach=false;rowing48=null;keys={}
 pos.set(b.home.x,.23,b.home.z);[first,tp]=b.view;$('view').textContent=viewLabel();stride(hero,0,0);follow();nearby();save();return}
 b.goal=null;dx=dz=0}}
 let l=Math.hypot(dx,dz),a=b.hull.rotation
 b.v+=((l?3.55:0)-b.v)*Math.min(1,dt*4)
 if(l){let diff=Math.atan2(dx,dz)-a.y;a.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*8)}
 let step=Math.min(b.v*dt,b.goal?l:1),x=pos.x+(l?dx/l:Math.sin(a.y))*step,z=pos.z+(l?dz/l:Math.cos(a.y))*step
 if(b.back||Math.hypot(x-26,z-32)<6.5&&!(Math.abs(z-32)>4.12&&Math.abs(x-26)<1.88)&&Math.hypot(x-28,z-32+s*5.9)>2.8){
 pos.x=x;pos.z=z}else b.goal=null
 b.hull.position.x=pos.x;b.hull.position.z=pos.z
 hero.rotation.y=a.y;stride(hero,dt,0);nearby()}
 function frame(){
 for(let [i,m] of gleams.entries())m.scale.x=.32+.29*Math.sin(tick*2+i)
 for(let f of houses){let fade=false;if(f.fade!==fade){f.fade=fade;for(let o of f.children){if(o.isSprite){o.material.transparent=true;o.material.depthWrite=false;o.material.needsUpdate=true;if(fade)o.visible=false;continue}if(!o.material){o.visible=!fade;continue}o.material.transparent=fade;o.material.opacity=fade?.18:1;o.material.depthWrite=!fade;o.material.needsUpdate=true}}}
 for(let b of boats){
 let a=b.hull;a.position.y=.12+.03*Math.sin(tick*2+b.s);a.rotation.z=.025*Math.sin(tick*2.1)
 let t=b===rowing48?b.v*.12:0
 for(let o of b.oars){o.rotation.y=Math.sign(o.position.x)*(.42+t*Math.sin(tick*5));o.rotation.z=-Math.sign(o.position.x)*(.28+t*.36*Math.cos(tick*5))}
 if(b===rowing48){pos.y=a.position.y-.015
 for(let {s,arm,leg} of hero.userData.limbs){
 leg.rotation.x=-1.24;arm.rotation.set(-.65+t*Math.sin(tick*5),0,s*.56)}
 buddy.position.set(pos.x+Math.sin(a.rotation.y)*.86,pos.y,pos.z+Math.cos(a.rotation.y)*.86);buddy.rotation.y=a.rotation.y}}
 }
 gridCache.clear();links.clear()
 return {row,frame,dock,steer,boats,houses,decor,surface,bois72,filons72,timber59}
})()




// 0.49 · Les animaux suivent le relief. Les bancs de poissons restent sous le film d'eau.
const valley49=(()=>{
 const tau=Math.PI*2,sin=Math.sin,cos=Math.cos,near=(x,z,d=18)=>dist(x,z,pos.x,pos.z)<d
 const shoal=group(world),fish=[]
 for(let i=0;i<18;i++){
  const a=group(shoal),k=['#ffae46','#156175','#fff0ad','#ec7142','#206481'][i%5]
  O(a,k,0,0,0,.32,.009,.73);O(a,'#ffffce',0,.006,.056,.16,.003,.29)
  O(a,'#123c48',0,.006,.232,.059,.004,.061)
  for(let s of [-1,1])O(a,k,s*.15,0,-.05,.098,.005,.26).rotation.y=-s*.69
  const tail=group(a,0,0,-.26)
  for(let s of [-1,1])O(tail,k,s*.073,0,-.111,.108,.007,.32).rotation.y=-s*.52
  a.scale.setScalar(.68+i%4*.11);fish.push({a,tail,i,escape:0})
 }
 function swim(dt,t){
  shoal.visible=near(26,32,21)
  if(!shoal.visible)return
  for(let q of fish){
   let {i,a,tail}=q,side=i%2?1:-1,r=2.2+i%5*.81,u=t*(.18+i%3*.03)*side+Math.floor(i/3)*1.13+i%3*.21
   let x=26+cos(u)*r,z=32+sin(u)*r*.83+.37*sin(t*.71+i)
   let startled=rowing48&&dist(pos.x,pos.z,x,z)<2.05
   q.escape+=((startled?1:0)-q.escape)*Math.min(1,dt*(startled?5:1.55))
   let e=q.escape*(i%3===0?-.95:1.12)
   a.position.set(x+cos(u)*e,.048+i*.0007,z+sin(u)*e)
   a.rotation.y=Math.atan2(-sin(u)*side,.83*cos(u)*side)+.13*sin(t*4+i)
   tail.rotation.y=.62*sin(t*(5+i%3)+i+q.escape*6)
  }
 }
// Garde les arbres du premier plan en filigrane sur la ligne de vue du joueur.
 const forest=[]
 for(let mesh of world48.decor.children){
  let list=[]
  for(let i=0;i<mesh.count;i++){
   let M=new T.Matrix4();mesh.getMatrixAt(i,M)
   let [x,y,z]=M.elements.slice(12,15)
   if(x<-9&&z>21&&y>.52)list.push({i,M,x,y,z,tree:mesh.tree72?.[i]})
  }
  if(!list.length)continue
  let material=mesh.material.clone()
  material.transparent=true;material.opacity=.052;material.depthWrite=false
  let faint=new T.InstancedMesh(mesh.geometry,material,list.length)
  faint.frustumCulled=false;world.add(faint);faint.visible=false
  forest.push({mesh,list,faint})
 }
 const zero=new T.Matrix4().makeScale(0,0,0)
 function uncover(){
  for(let {mesh,list,faint} of forest){
   let n=0
   for(let q of list){
    if(q.tree?.scale){q.hidden=null;continue}let dz=q.z-pos.z,dx=q.x-pos.x
    let cover=first&&!tp&&!flight18&&Math.hypot(dx,dz)<.97&&q.y>1.05&&q.y<3.6
    if(cover!==q.hidden){
     mesh.setMatrixAt(q.i,cover?zero:q.M);mesh.instanceMatrix.needsUpdate=true;q.hidden=cover
    }
    if(cover){
     if(mesh.instanceColor){
      if(!q.tint){q.tint=new T.Color();mesh.getColorAt(q.i,q.tint)}
      faint.setColorAt(n,q.tint)
     }
     faint.setMatrixAt(n++,q.M)
    }
   }
   faint.visible=n>0;faint.count=n;if(n){faint.instanceMatrix.needsUpdate=true;if(faint.instanceColor)faint.instanceColor.needsUpdate=true}
  }
 }
 const critters=[]
 for(let [x,z,brown] of [[-18,27,0],[-21,34,1],[-25,27,1],[-13,24,0],[22,-33,0],[29,-25,1],[19,25,0],[-16,-26,1],[-33,3,1],[31,-31,0]]){
  if(!free(x,z)){for(let j=0;j<20;j++){let u=x+1.25*cos(j),v=z+1.25*sin(j);if(free(u,v)){x=u;z=v;break}}}
  if(!free(x,z))continue
  let root=group(world),a=group(root),head=group(root,0,.42,.23),k=brown?'#bb6435':'#fff3d4',tail=group(root,0,.27,-.28)
  O(a,k,0,.25,0,.5,.46,.66);O(head,k,0,0,0,.49,.42,.46);O(head,cream,0,-.075,.18,.28,.16,.14)
  O(head,'#6d4033',0,-.028,.25,.079,.06,.04)
  O(tail,brown?'#a9532e':white,0,brown?.21:0,-.07,brown?.35:.23,brown?.68:.22,brown?.39:.22)
  if(brown)O(tail,'#ffdea4',0,.456,-.09,.29,.26,.31)
  for(let s of [-1,1]){
   let h=brown?.19:.45
   O(head,k,.115*s,.134+h*.48,0,.135,h,.114).rotation.z=-s*.2
   O(head,'#ef9790',.115*s,.134+h*.48,.044,.069,h*.72,.049).rotation.z=-s*.2
   O(head,dark,.124*s,.035,.191,.069,.083,.05);O(head,white,.124*s,.051,.215,.024,.024,.012)
   for(let v of [-.16,.19])O(a,cream,.15*s,.082,v,.15,.12,.246)
  }
  batch(head);batch(a);batch(tail);root.position.set(x,high(x,z),z)
  critters.push({x,z,root,head,tail,brown,next:0})
 }
 function hop(q,t,i){
  const {root:a,x,z,head,tail}=q,b=a.position,scared=near(b.x,b.z,ride?4.5:3.14)
  if(!q.jump&&t>q.next){
   let dir=scared?Math.atan2(b.x-pos.x,b.z-pos.z):t*1.72+i*4
   if(!scared&&dist(x,z,b.x,b.z)>1.65)dir=Math.atan2(x-b.x,z-b.z)
   for(let j=0;j<10;j++){
    let u=dir+(j%2?1:-1)*j*.45,d=scared?1.31:.68,X=b.x+d*sin(u),Z=b.z+d*cos(u)
    if(scared&&dist(X,Z,pos.x,pos.z)<=dist(b.x,b.z,pos.x,pos.z)||!free(X,Z)||!clearLine(b.x,b.z,X,Z)||dist(x,z,X,Z)>3.6||lakeBlock48(X,Z))continue
    q.jump={t,x:b.x,z:b.z,X,Z,duration:scared?.31:.46};a.rotation.y=u;break
   }
   q.next=t+.3
  }
  let h=0
  if(q.jump){
   let p=q.jump,v=clamp((t-p.t)/p.duration,0,1);h=sin(v*Math.PI)
   b.x=p.x+(p.X-p.x)*v;b.z=p.z+(p.Z-p.z)*v
   if(v>=1){q.jump=null;q.next=t+(scared?.045:1.5+sin(i+t))}
  }
  b.y=high(b.x,b.z)+.025+h*.29;a.scale.y=1+.09*h+.032*sin(t*4)
  tail.rotation.x=-.42+.27*sin(t*4+i);head.rotation.x=.15+.19*sin(t*3+i)-.39*h;head.rotation.y=.31*sin(t*1.9+i)
 }
 const flowers=[],birds=[]
 for(let [x,z] of [[-22,31],[26,-31],[29,17],[26,32],[-22,-29],[-34,0]]){
  for(let j=0;j<2;j++){let b=makeBird(j);b.scale.setScalar(1.38);birds.push({x,z,b,j})}
 }
 for(let [x,z] of [[22.2,-35.6],[30,-34.6],[25.7,-25.5],[32.4,-24.66],[24,19.1],[33.45,19.1],[-28,28],[-13,38],[20,25],[31,40]]){
  for(let bee of [0,1]){
   let insect=insects31[bee?15:3].clone();insect.scale.multiplyScalar(1.36);world.add(insect);flowers.push({x,z,insect,bee})
  }
 }
 const dust=inst(mini91,'#fff5b4',94,.8),leaves=inst(low,'#eec754',48),lightflies=inst(mini91,'#ffff82',58)
 lightflies.material.emissive.set('#fff161').multiplyScalar(1.8)
 const halo=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:glowTex,transparent:true,color:'#f9ed61',depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),58)
 halo.frustumCulled=false;world.add(halo)
 const groves=[[-20,28],[-22,34],[-15,36],[23,-34],[30,-30],[23,23],[32,37],[-33,0]]
 function air(t,day,fine,winter){
  const fx=opts.fx!==false,night=!day
  birds.forEach(({x,z,b,j},i)=>{
   b.visible=day&&fine&&near(x,z,21);if(!b.visible)return
   let v=t*.48+i*.13+j*.1
   b.position.set(x+5*sin(v),4.6+.64*sin(v*2)+j*.34,z+4*cos(v));b.rotation.y=v+Math.PI/2;flap(b,.77*sin(t*16+i))
  })
  flowers.forEach(({x,z,insect:a,bee},i)=>{
   a.visible=day&&fine&&!winter&&near(x,z,13);if(!a.visible)return
   let v=t*(bee?1.94:1.16)+i,h=.5+.5*sin(v*.87),r=.15+h*(bee?.49:1.08)
   a.position.set(x+r*cos(v),.83+h*.63+.12*sin(v*4),z+r*sin(v));a.rotation.y=-v
   a.children[0].rotation.z=-.66+.64*sin(v*16);a.children[1].rotation.z=-a.children[0].rotation.z
  })
  dust.visible=fx&&fine&&day&&!winter
  if(dust.visible)for(let i=0;i<dust.count;i++){
   let a=i*7.91+t*.34,b=i*5.86+.44*sin(i+t*.39)
   let x=a+Math.round((pos.x-a)/18)*18,z=b+Math.round((pos.z-b)/18)*18
   let r=.039*clamp((9-dist(x,z,pos.x,pos.z))/3,0,1)
   put(dust,i,x,1.66+sin(i+t*.66)*1.29,z,r,r,r)
  }
  lightflies.visible=halo.visible=fx&&night&&fine&&!winter
  leaves.visible=fx&&!winter;leaves.material.color.set(['#ffbad1','#b2cf54','#ef882d','#ffffff'][season()])
  for(let i=0;i<58;i++){
   let [x,z]=groves[i%groves.length],v=t+i*3.47
   if(lightflies.visible){
    let u=x+sin(v*.78)*3.95,y=.88+.61*sin(v*1.4),w=z+cos(v*.47)*3.77,r=.042+.033*sin(t*2.7+i)
    put(lightflies,i,u,y,w,r,r,r);put(halo,i,u,y,w,r*11,r*11,1,-.63)
   }
   if(leaves.visible&&i<48){
    let f=(t*.19+i*.672)%1,r=.16*sin(f*Math.PI)
    put(leaves,i,x+sin(v)*3+f,4.2*(1-f),z+cos(v*.79)*3,r,.025,r*.61,v,2*v,v*.66)
   }
  }
 }

 // Les volets pivotent vers l’extérieur et suivent les façades quand la caméra les efface.
 const facades=[],flues=[]
 for(let [f,i] of [...[0,1,2,3,7,9,10].map(i=>[fronts[i],i]),...world48.houses.map((f,j)=>[f,cottages48[j][3]])]){
  const extra=world48.houses.includes(f),panes=[],shutters=[]
  if(extra)for(let child of f.children){
   if(child.material?.color?.getHexString()==='ffdb83'){child.material.emissive.set('#ffb145');panes.push(child.material)}
  }
  for(let w of [-1,1])for(let s of [-1,1]){
   let a=group(f,1.54*w+.51*s,1.51,2.17),k=i===9?'#446f63':i===7?'#874936':'#367d73'
   for(let j=0;j<3;j++)B(a,k,s*(.082+.158*j),0,0,.148,1.04,.073)
   for(let v of [-1,1])B(a,'#915631',s*.224,.34*v,.05,.48,.073,.052)
   O(a,gold,s*.37,.03,.063,.071,.071,.055);batch(a);shutters.push({a,s})
  }
  if(i!==7)flues.push({f,i})
  facades.push({f,i,panes,shutters,extra})
 }
 const vapor=inst(ball,'#fff2dc',flues.length*8,.235)
 vapor.material.depthWrite=false
 function homes(t,h,night,dt){
  vapor.visible=opts.fx!==false
  facades.forEach(({f,i,shutters,panes,extra},j)=>{
   if(extra)for(let child of f.children)if(child.isSprite){child.visible=night>.01&&opts.fx!==false&&!f.fade;child.material.opacity=.52*night}
   let closed=closed31(i)||h>=20.5+.25*(j%5)||h<6.2
   let angle=closed?2.67:.11
   for(let {a,s} of shutters){a.rotation.y+=(-s*angle-a.rotation.y)*(1-Math.exp(-dt*5))}
   for(let m of panes)m.emissiveIntensity=night*(h<5||h>=23?.27:1.55)
  })
  if(vapor.visible)flues.forEach(({i,f},j)=>{
   let origin=f.localToWorld(new T.Vector3(1.64,4.99,-1))
   let lit=near(origin.x,origin.z,22)&&f.visible&&f.scale.y>.48&&!closed31(i)&&(i===3||h<10||h>=16||season()===3)
   for(let a=0;a<8;a++){
    let u=(t*.225+a/8+j*.174)%1,r=lit?(.17+u*.88)*(1-u**4):0
    put(vapor,8*j+a,origin.x+u*u*(1.15+.37*sin(t*.58+j)),origin.y+u*2.9,origin.z+.31*u*sin(t+u*5+j),r,r*.83,r)
   }
  })
 }
 // Canne de Noé et flotteur indépendants de ceux du joueur.
 const kit=group(world),pole=C(kit,'#ad6932',0,0,0,.049,1,.049),float=O(kit,'#ff5539',0,0,0,.133,.154,.133)
 const line=new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:10},()=>new T.Vector3())),new T.LineBasicMaterial({color:'#fff8ca'}))
 kit.add(line);line.frustumCulled=false;kit.visible=false
 const marker=O(kit,cream,0,0,0,.151,.048,.151)
 function angler(w){
  let t=tick%10,casting=clamp((t-.35)/.8,0,1),reeling=clamp((t-8.6)/1.3,0,1),v=casting-reeling
  let a=w.obj,angle=.21+1.02*v+.035*sin(tick*3)-.47*sin(Math.PI*reeling)
  a.rotation.y=-.12;a.userData.limbs[1].arm.rotation.x=-1.05-.33*(1-v)
  let hand=new T.Vector3(w.x+.31,a.position.y+.66,w.z+.22),dir=new T.Vector3(-.12,cos(angle),sin(angle)).normalize()
  pole.position.copy(hand).addScaledVector(dir,1.05);pole.scale.y=2.1;pole.quaternion.setFromUnitVectors(up,dir)
  let tip=hand.clone().addScaledVector(dir,2.1)
  float.position.copy(tip).lerp(new T.Vector3(15.21,.122+.022*sin(tick*5),15.05),v)
  float.position.y+=1.07*sin(v*Math.PI);marker.position.copy(float.position);marker.position.y+=.015
  let attr=line.geometry.attributes.position
  for(let i=0;i<10;i++){let p=i/9,b=tip.clone().lerp(float.position,p);attr.setXYZ(i,b.x,b.y-.17*sin(Math.PI*p),b.z)}
  attr.needsUpdate=true
 }
 const ledger=group(world)
 for(let s of [-1,1]){
  let half=group(ledger);half.rotation.z=.24*s
  B(half,'#765340',s*.16,0,0,.32,.05,.34);B(half,cream,s*.16,.033,0,.31,.05,.31)
  for(let i=-1;i<=1;i++)B(half,'#9b7955',s*.16,.061,i*.064,.19,.007,.012)}
 batch(ledger);ledger.visible=false
 function activities(){
  let w=residents31[1];kit.visible=w.obj.visible&&w.activity31==='pêche'
  if(kit.visible)angler(w)
  let v=residents31[4];ledger.visible=v.obj.visible&&v.activity31==='étude'
  if(ledger.visible){
   v.obj.rotation.y=0;ledger.position.set(v.x,v.obj.position.y+.73+.022*sin(tick*3),v.z+.36)
   ledger.rotation.x=.39;v.obj.userData.a.rotation.x=.17
   for(let {arm,s} of v.obj.userData.limbs)arm.rotation.x=-1.46+s*.095*sin(tick*3)
  }
 }
 let reach=0
 function pick(){reach=.66}
 function interact(dt){
  if(!reach)return
  reach=Math.max(0,reach-dt)
  if(ride||cast||sitting||rowing48||flight18||!$('veil').hidden){reach=0;return}
  let v=sin(Math.PI*reach/.66),m=hero.userData
  m.a.rotation.x+=.51*v;m.a.position.y-=.14*v;m.limbs[1].arm.rotation.x-=1.24*v
 }
 // Le vent, les vaguelettes et les grillons partagent le réglage de volume du jeu.
 let bed=null,nextCall=0
 function sound(){
  if(!audioCtx)return
  const ctx=audioCtx,t=ctx.currentTime,quiet=mute||!opts.volume||room>=0||battle||intro||document.hidden||!$('veil').hidden
  if(quiet){if(bed)bed.g.gain.setTargetAtTime(0,t,.045);return}
  if(!bed){
   let buf=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate),d=buf.getChannelData(0)
   for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
   let source=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),g=ctx.createGain()
   source.buffer=buf;source.loop=true;bp.type='bandpass';g.gain.value=0
   source.connect(bp);bp.connect(g);g.connect(ctx.destination);source.start()
   bed={bp,g,zone:''}
  }
  let x=pos.x,z=pos.z,i=region(x,z),a=district48(x,z)
  let zone=a===square48?'marché':a===districts48[0]?'roche':a===districts48[1]?'verger':a===districts48[2]?'bois':a===districts48[3]||near(16,16,6)?'lac':(['futaie','givre','port','ruines'][i]||'pré')
  let night=S.clock%1440<360||S.clock%1440>1140
  let [freq,level,call,end,period]={
   'marché':[690,.029,610,820,5],roche:[230,.052,295,250,6],verger:[950,.025,1920,2780,3.8],
   bois:[570,.044,710,460,5],lac:[740,.041,600,920,4.1],futaie:[455,.049,1080,745,4],
   givre:[330,.055,1650,1710,7],port:[390,.062,1120,680,5.2],ruines:[250,.047,510,330,6.7],'pré':[1060,.024,1760,2860,4.6]
  }[zone]
  let rain=S.sky===2
  if(bed.zone!==zone){bed.zone=zone;nextCall=t+.4}
  bed.bp.frequency.setTargetAtTime((rain?1630:freq)*(1+.17*sin(t*.79)),t,.34)
  bed.bp.Q.value=zone==='givre'?3.5:.78
  bed.g.gain.setTargetAtTime(opts.volume*(rain?.044:level)*(.76+.23*sin(t*(zone==='port'?1.42:.75))),t,.17)
  if(t>nextCall&&!rain){
   nextCall=t+period+Math.random()*2
   if(night&&!['givre','port','roche'].includes(zone)){call=zone==='bois'?439:3260;end=call*.93}
   let duration=zone==='port'||zone==='bois'?.43:.155
   note(call,duration,.018,end)
   if(['verger','pré','bois','futaie','lac'].includes(zone))setTimeout(()=>{if(!document.hidden&&bed.zone===zone&&room<0&&!battle)note(call*.91,duration,.012,end*.89)},duration*1180)
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&bed)bed.g.gain.setTargetAtTime(0,audioCtx.currentTime,.04)})
 function frame(dt){
  if(room>=0||battle)return
  let t=tick,h=S.clock%1440/60,day=h>=6&&h<19,fine=S.sky!==2
  let night=clamp(Math.max(6.7-h,h-17.8)/1.7,0,1)
  uncover();air(t,day,fine,season()===3);homes(t,h,night,dt);swim(dt,t);activities()
  if($('veil').hidden)interact(dt)
  critters.forEach((q,i)=>{
   q.root.visible=near(q.x,q.z,16)&&fine&&(day||h<21&&h>5)
   if(q.root.visible&&$('veil').hidden)hop(q,t,i)
  })
 }
 return {frame,pick,sound,critters,fish,kit,facades,lightflies,flowers,ledger,vapor,get zone(){return bed?.zone},get volume(){return bed?.g.gain.value}}
})()

// 0.50 • Végétation et rives. Hasard indépendant de la sauvegarde et des rencontres.
function seed50(n){return ()=>((n=n*16807%2147483647)/2147483647)}
function stem50(g,k,a,b,r){
 const v=new T.Vector3(...a),d=new T.Vector3(...b).sub(v)
 let m=C(g,k,...v.addScaledVector(d,.5).toArray(),r,d.length(),r)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m
}
function branches50(g,x,z,h,pine,shade){
 let r=seed50(103+Math.abs(Math.floor(987*x+1907*z)))
 for(let j=0;j<7;j++){
  let a=j*2.4+r()*.4,s=Math.sin(a),c=Math.cos(a),level=j%3,w=pine?(.24-level*.041)*h:.93+r()*.42
  let y=h*(.41+level*.154+r()*.042)
  stem50(g,wood,[x,y-h*.13,z],[x+s*w*.94,y,z+c*w*.94],.145)
  if(pine){
   K(g,level===2?'#529c70':'#307865',x+s*w*.76,y,z+c*w*.76,h*.25,h*.3,h*.24).rotation.z=-s*.27
  }else{
   let k=shade||['#458954','#6ba94d','#93bd4d'][level]
   L(g,k,x+s*w,y+.28,z+c*w,.96+r()*.39,.86+r()*.46,1.14).rotation.y=a
   for(let j=0;j<3;j++)L(g,k,x+s*(w+.36)+r()*.45-.23,y+.55+r()*.24,z+c*(w+.35),.47,.38,.54)
  }
 }
}
function stone50(g,x,y,z,w,h,d){
 let r=seed50(11+Math.abs(Math.round(x*1661+z*443)))
 L(g,r()>.5?'#738083':'#8c9290',x,y+h*.32,z,w,h,d).rotation.y=r()*.55
 L(g,'#819d49',x,y+h*.69,z,w*.82,h*.34,d*.82)
 for(let j=0;j<6;j++){
  let a=j*2.39
  L(g,j%2?'#96b850':'#729e43',x+w*.31*Math.sin(a),y+h*(.68+r()*.09),z+d*.32*Math.cos(a),w*.32,h*.27,d*.33)
 }
}
function beach50(g){
 let r=seed50(720),grad=g.createRadialGradient(26,32,1,26,32,9.52)
 for(let [d,k] of [[0,'#1c8195'],[.46,'#279da7'],[.72,'#51bfba'],[.815,'#9bdbbd'],[.83,'#ffecb6'],[.91,'#f2cd88'],[1,'#e4d07b00']])grad.addColorStop(d,k)
 g.fillStyle=grad;g.fillRect(16.48,22.48,19.04,19.04)
 for(let i=0;i<1500;i++){
  let t=r()*6.283,d=7.94+r()*1.34
  oval48(g,26+Math.sin(t)*d,32+Math.cos(t)*d,.018+r()*.052,.024+r()*.032,i%2?'#e0955b66':'#fffad580')
 }
}
function cascade50(){
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{clock:waterClock,bright:waterMat.uniforms.brightness},
 vertexShader:'varying vec2 v;uniform float clock;void main(){v=uv;vec3 p=position;p.z+=.038*sin(p.x*11.+clock*3.+uv.y*4.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
 fragmentShader:`varying vec2 v;uniform float clock,bright;
 float hz(vec2 q){return fract(sin(dot(q,vec2(54.27,127.51)))*4375.13);}
 float br(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}
 void main(){float chute=pow(1.-v.y,.6)*3.2+0.*v.x;vec2 q=vec2(v.x*17.+.5*sin(v.y*6.),v.y*3.4+clock*1.9);
 float filets=br(q)*.6+br(q*vec2(2.3,1.7)+7.)*.4,fin=br(vec2(v.x*46.,v.y*5.+clock*3.2));
 float ecume=smoothstep(.0,.34,.34-v.y+.2*(br(vec2(v.x*12.,v.y*8.+clock*2.6))-.5))+smoothstep(.9,1.,v.y)*.7+smoothstep(.41,.5,abs(v.x-.5)+.05*filets)*.6;
 vec3 c=mix(vec3(.03,.36,.47),vec3(.17,.68,.76),filets);c=mix(c,vec3(.86,1.,1.),smoothstep(.56,.82,filets*.72+fin*.36));c=mix(c,vec3(1.),clamp(ecume,0.,1.)*.86);
 gl_FragColor=vec4(c*bright,1.);
 #include <colorspace_fragment>
 }`})
 const geo=new T.PlaneGeometry(1,1,34,32),p=geo.attributes.position
 for(let i=0;i<p.count;i++){
  const u=p.getX(i),v=.5-p.getY(i)
  p.setXYZ(i,fxWater+u*(1.58+v*v*.74+.05*Math.sin(13*v))+.075*Math.sin(7*v),3.48-3.41*v*v,-19.49+2.16*v-.23*v*v+.095*Math.sin(17*u))
 }
 const fall=new T.Mesh(geo,m);world.add(fall)
}
function lakeMaterial50(){
 let m=new T.ShaderMaterial({vertexShader:waterMat.vertexShader,fragmentShader:waterMat.fragmentShader,
  uniforms:{...waterMat.uniforms,big50:{value:1}},transparent:true,depthWrite:false})
 return m
}
const landscape50=(()=>{
 let r=seed50(78416),detail=group(world)
 cascade50()
 for(let s of [-1,1]){
  for(let j=0;j<4;j++)stone50(detail,fxWater+s*(.94+.28*j),2.72-.11*j,-19.06+j*.19,.68+.13*j,.96,.89)
  for(let n=0;n<6;n++){
   let x=fxWater+s*(1.3+r()*1.12),z=-18.67+n*.27
   stone50(detail,x,0,z,.55+r()*.5,.34+r()*.5,.64)
  }
  for(let n=0;n<12;n++){
   let z=-16.6+2.6*n,x=stream(z)+s*1.22
   if(bridges.some(k=>Math.abs(k-z)<1.86)||z>11.8)continue
   stone50(detail,x,0,z,.45+r()*.35,.27+r()*.27,.54)
  }
 }
 for(let a of [.75,1,2.77,3.54,4.87,5.02,5.7]){
  let x=26+Math.sin(a)*7.94,z=32+Math.cos(a)*7.94
  for(let j=-1;j<2;j++)stone50(detail,x+.39*j,.018,z+.29*j,.43+r()*.38,.25+r()*.42,.63)
 }
 for(let [x,z] of [[-28,-35],[-29,-31],[-18,-35],[-14,-36],[-26.8,-34],[-17,-33],[-29,33],[-16,29],[-25,39],[34,-32]]){
  for(let i=0;i<4;i++){
   let u=x+r()*3-1.5,v=z+r()*1.5
   if(verge49(u,v,.82)&&!roofs(u,v,.66))stone50(detail,u,.02,v,.66+r()*.8,.43+r()*.56,.8)
  }
 }
 batch54(detail,12)
 // Touffes cintrées, rendues en une passe avec une couleur propre à chaque instance.
 const pts=[],col=[]
 for(let i=0;i<5;i++){
  let t=i*2.4,bx=.16*Math.sin(t),bz=.16*Math.cos(t),h=.67+r()*.47
  function blade(y,s){
   pts.push(bx*(1+1.7*y*y)+s*.103*Math.cos(t),y*h,bz*(1+1.7*y*y)-s*.103*Math.sin(t))
   col.push(.48+y*.52,.6+y*.4,.47+y*.53)
  }
  for(let [y,s] of [[0,-1],[0,1],[.55,.65],[0,-1],[.55,.65],[.55,-.65],[.55,-.65],[.55,.65],[1,0]])blade(y,s)
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals()
 let mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})
 let wind={value:0},gust={value:0},feet57={value:new T.Vector2()}
 mat.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,{wind50:wind,gust50:gust,feet57})
  shader.vertexShader='uniform vec2 feet57;uniform float wind50,gust50;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec2 loc=instanceMatrix[3].xz;float wave=sin(loc.x*.96+loc.y*.65-wind50)+.4*sin(loc.y*1.7-wind50*1.44);transformed.xz+=position.y*position.y*vec2(.31,.14)*(wave+.7)*gust50;vec2 away=loc-feet57;float press=1.-smoothstep(.12,.87,length(away));transformed.xz+=away*press*position.y*.91;transformed.y*=1.-press*.49;')
 }
 const blades=new T.InstancedMesh(geo,mat,10500),M=new T.Matrix4(),C0=new T.Color()
 let n=0,petals=group(world)
 for(let i=0;i<3900&&n<10490;i++){
  let x=r()*69-31,z=r()*84-42
  let a=district48(x,z),central=Math.abs(x)<21.5&&Math.abs(z)<20.8
  if(!a&&!central||a===square48||!free(x,z)||wet(x,z,.81)||dist(x,z,16,16)<5.35||dist(x,z,26,32)<9.48||roofs(x,z,.4)||reserve47(x,z,.76)||!clearLane30(x,z,.32,.32,.08)||!verge49(x,z,.38))continue
  if(dist(x,z,2,.52)<4.4||cottages48.some(([u,v])=>Math.abs(x-u)<3&&Math.abs(z-v)<3.15))continue
  let k=r(),bloom=i%8===0
  for(let j=0;j<6;j++){
   let u=x+r()*.63-.31,v=z+r()*.63-.31,h=.13+.22*r(),y=a?.021:groundY(u,v)-.012
   M.makeRotationY(r()*6.28).scale(new T.Vector3(.29,h,.29)).setPosition(u,y,v)
   blades.setMatrixAt(n,M);blades.setColorAt(n++,C0.set(['#86bc48','#60994b','#aacc54','#78b649'][Math.floor(r()*4)]))
   if(bloom&&j<3){
    C(petals,'#5e9141',u,y+h*.48,v,.021,h,.021)
    for(let b=0;b<5;b++)L(petals,k<.5?'#fff7dd':k<.82?'#ffcd57':'#ef989e',u+.048*Math.sin(b*1.257),y+h,v+.048*Math.cos(b*1.257),.086,.049,.086)
    L(petals,'#ffaa44',u,y+h+.021,v,.068,.056,.068)
   }
  }
 }
 blades.count=n;blades.receiveShadow=true;world.add(blades);batch54(petals,12);for(let o of petals.children)o.castShadow=false
 const wake=waterMat.uniforms.boat50.value
 function frame(){
  if(opts.fx===false||flight18||rowing48||jy>.25)feet57.value.set(99.,99.);else feet57.value.set(pos.x,pos.z);wind.value=tick*2.22;gust.value=opts.fx===false?0:S.sky===2?1.32:.78
  blades.visible=petals.visible=season()!==3
  if(rowing48)wake.set(pos.x,pos.z,rowing48.hull.rotation.y,rowing48.v)
  else wake.set(0,0,0,0)
 }
 return {frame,blades}
})()

// 0.51 • Atelier des artisans de la vallée
function tiles51(i,r,c,s){
 if(i===8){
  for(let j=-4;j<=4;j++)B(r,'#fcf1cb',0,.19,j*.54,3.55,.105,.068)
  for(let j=-3;j<=3;j++)B(r,'#fcf1cb',j*.56,.18,0,.068,.103,4.76)
  for(let j=-2;j<=2;j++)B(r,'#ddffff',.19,.175,j*.84,.97,.019,.052).rotation.y=-.63
  return
 }
 const colors=[.82,.94,1.05,1.14].map(l=>{
  let m=new T.MeshStandardMaterial({color:new T.Color(c).multiplyScalar(l),roughness:.82});m.userData.tile51=l;return m
 })
 for(let j=0;j<7;j++){
  let u=(j-3)*.51*s
  for(let k=0;k<10+j%2;k++){
   let edge=j%2&&(k===0||k===10),d=edge?.235:.47,v=-2.35+.47*(k+.5-j%2*.5)+(edge?(k===0?.1175:-.1175):0)
   let tile=B(r,colors[(i+j*7+k*11+j*k)%4],u,.197,v,.552,.086,d-.009)
   tile.rotation.z=.078*s
  }
 }
}
function planter51(p,x,y,z,w,petal){
 B(p,'#945034',x,y,z,w,.24,.31)
 B(p,'#d58b51',x,y+.086,z+.154,w+.06,.07,.058)
 for(let j=0;j<7;j++){
  let u=x+(j-3)*w*.131,v=z+.07*Math.sin(j*4)
  L(p,j%2?'#689546':'#447144',u,y+.19,v,.29,.26,.34)
  O(p,j%3?petal:cream,u,y+.29,v+.094,.163,.161,.161)
  O(p,gold,u,y+.306,v+.162,.066,.061,.05)
 }
}
function lantern51(p,x,y,z){
 C(p,'#5f4338',x,y+.32,z,.055,.32,.055)
 C(p,'#ffdb83',x,y,z,.222,.327,.222)
 for(let v of [-1,1])C(p,'#80543a',x,y+.166*v,z,.277,.062,.277)
 K(p,'#555352',x,y+.248,z,.36,.15,.36)
}
function board51(a,i){
 const title=['','SOINS','ÉPICERIE','CAFÉ DU PRÉ','LIVRES','LABO','ARÈNE','AUBERGE','SERRE','FERME'][i]
 if(!title)return
 const hue=['','#176953','#994c23','#9e3e39','#344971','#255467','#744472','#85412b','#286552','#994328'][i]
 let cv=document.createElement('canvas');cv.width=640;cv.height=248
 let g=cv.getContext('2d')
 function rect(x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
 function disc(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
 function path(d,c,stroke){let p=new Path2D(d);g.fillStyle=c;g.fill(p);if(stroke){g.strokeStyle=stroke;g.lineWidth=7;g.stroke(p)}}
 rect(0,0,640,248,52,'#572e23');rect(9,9,622,230,43,'#c88340');rect(17,17,606,214,36,'#ffe7a4');rect(24,24,592,200,30,hue)
 for(let n=0;n<21;n++)rect(36,31+n*9,569,1.5,1,'#ffdc9922')
 disc(135,124,91,'#5e3225');disc(135,124,86,'#fff0c1')
 for(let x of [44,594])for(let y of [51,196])disc(x,y,7,'#ffd680')
 let green='#368155',red='#cd4c39',brown='#76371e',honey='#efac25'
 if(i===1){rect(116,65,38,116,7,red);rect(77,104,116,38,7,red)}
 if(i===2){path('M134 102 Q138 59 176 69 Q180 99 134 102',green);disc(119,134,41,red);disc(151,134,41,red);disc(104,121,10,'#ffb494')}
 if(i===3){disc(172,129,28,brown);disc(173,129,15,'#fff0c1');path('M80 111 H169 Q169 177 126 177 Q86 177 80 111',brown);rect(73,177,106,7,3,brown);for(let j of [100,125,150]){g.fillStyle='#b57342';g.beginPath();g.ellipse(j,84,6,18,.3,0,7);g.fill()}}
 if(i===4){path('M71 88 Q105 73 135 99 Q165 73 199 88 V170 Q165 161 135 178 Q105 161 71 170 Z M135 99 V178','#f5bd4b',brown)}
 if(i===5){path('M114 65 H156 L154 102 L193 163 Q196 181 180 181 H90 Q74 181 77 163 L116 102 Z','#7bd8c2',hue);disc(139,145,14,'#ffffe4');disc(111,157,8,'#ffffe4')}
 if(i===6){path('M87 71 H183 Q181 146 146 149 V171 H174 V183 H96 V171 H124 V149 Q89 146 87 71',honey,brown);disc(135,105,14,cream)}
 if(i===7){path('M69 121 L134 60 L201 121 H182 V179 H88 V121 Z',red);rect(117,134,36,45,6,cream)}
 if(i===8||i===9){path('M133 174 Q117 90 193 68 Q197 149 133 174',green);path('M127 166 Q80 162 76 101 Q132 111 127 166',i===9?honey:'#86bb49');rect(126,149,10,39,4,green)}
 g.fillStyle='#fff4cf';g.textAlign='center';g.textBaseline='middle';g.font='bold 83px Georgia';g.fillText(title,406,128,337)
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 let m=new T.MeshBasicMaterial({map:tex,alphaTest:.45})
 let z=i===7?2.54:2.55
 B(a,wood,0,3.24,z-.19,1.89,.57,.35)
 mesh(a,new T.PlaneGeometry(1,1),m,0,3.24,z+.075,2.38,.925,1).rotation.x=-.17
}
function cafe51(a){
 for(let s of [-1,1]){
  const t=group(a,2*s,0,3.18)
  for(let j=-4;j<=4;j++)B(t,j%2?'#b66f4c':'#cf875b',j*.245,.052,0,.238,.094,1.26)
  C(t,'#734433',0,.46,0,.143,.79,.143)
  C(t,'#f4c483',0,.82,0,.946,.1,.946)
  C(t,cream,0,.89,0,.39,.042,.39);C(t,'#ef8c63',0,.997,0,.237,.179,.237)
  C(t,'#733825',0,1.091,0,.18,.012,.18)
  mesh(t,new T.TorusGeometry(.081,.022,6,14),cream,.131,.996,0,1,1,1)
  for(let v of [-1,1]){
   let chair=group(t,v*.761,0,0)
   for(let q of [-1,1])for(let r of [-1,1])B(chair,wood,q*.159,.268,r*.153,.062,.386,.062)
   C(chair,'#478a79',0,.505,0,.471,.106,.471)
   for(let q of [-1,1])B(chair,wood,v*.19,.68,q*.17,.054,.43,.063)
   B(chair,'#367462',v*.19,.84,0,.07,.178,.42)
  }
  if(s<0){
   C(t,wood,-.26,1.25,-.28,.071,2.42,.071)
   for(let j=0;j<12;j++){
    let k=j%2?'#fff0be':'#e68145',ang=j*Math.PI/6
    mesh(t,new T.CylinderGeometry(.025,1.13,.53,3,1,true,ang,Math.PI/6),new T.MeshStandardMaterial({side:T.DoubleSide,color:k}),-.26,2.42,-.28,1,1,1)
    O(t,k,-.26+1.073*Math.sin(ang+.262),2.139,-.28+1.073*Math.cos(ang+.262),.585,.23,.147).rotation.y=ang+.262
   }
   O(t,gold,-.26,2.73,-.28,.158,.18,.158)
  }
 }
}
function roof51(a,i){
 if(i>=11)return
 let rim=i===8?'#fbf8dc':'#6d4032',brass='#d19b54',pipe='#636657'
 for(let s of [-1,1]){
  let x=2.943*s
  C(a,pipe,x,2.475,0,.139,4.79,.139).rotation.x=Math.PI/2
  for(let z of [-2.27,-1,0,1,2.27])C(a,brass,x,2.475,z,.183,.072,.183).rotation.x=Math.PI/2
  stem50(a,pipe,[x,2.475,-1.62],[s*2.59,2.11,-1.62],.126)
  C(a,pipe,s*2.59,1.212,-1.62,.135,1.826,.135)
  for(let y of [.42,1.67])C(a,brass,s*2.59,y,-1.62,.177,.106,.177)
  B(a,rim,s*1.43,3.39,2.461,3.63,.151,.117).rotation.z=-s*.59
  for(let j=0;j<4;j++)B(a,rim,s*(.42+.5*j),3.83-.34*j,2.378,.1,.35,.15).rotation.z=-s*.59
  if(i!==8){
   B(a,wood,2.4*s,1.29,-1.952,.16,2.4,.15)
   for(let z of [-1.46,1.46])B(a,rim,2.546*s,.98,z,.085,1.57,.108).rotation.x=z<0?-.63:.63
   for(let j=0;j<5;j++)B(a,j%2?'#b48461':'#91634a',s*2.512,.204,j*.73-1.46,.096,.292,.707)
  }
  if([0,2,3,7,10].includes(i))lantern51(a,.745*s,1.81,2.245)
  if([0,4,7,9,10].includes(i))planter51(a,s*1.54,.793,2.185,1.16,i%2?'#ff8b6a':'#ffe259')
 }
 for(let j=-5;j<=5;j++)C(a,i===8?cream:rim,0,4.592,j*.449,.258,.437,.258).rotation.x=1.57
 if(![4,5,6,7,8].includes(i)){
  for(let n=0;n<4;n++)B(a,'#cb8059',1.64,4.18+n*.17,-1,.645,.043,.718)
  B(a,'#432d28',1.64,5.003,-1,.512,.036,.543)
  for(let s of [-1,1]){B(a,'#cb7752',1.64+s*.32,5.04,-1,.126,.159,.77);B(a,'#cb7752',1.64,5.04,-1+s*.33,.521,.159,.115)}
 }
 if(i===3)cafe51(a)
 if(i===2||i===3)for(let k=-4;k<=4;k++)O(a,k%2?white:i===2?gold:'#d86871',k*.53,2.231,2.9,.538,.289,.125)
 if(i===1||i===4){
  const k=i===1?'#338979':'#46537c',z=i===1?-.82:.36
  B(a,cream,0,4.88,z,1.22,1.39,1.19);B(a,rim,0,5.55,z,1.4,.145,1.38)
  K(a,k,0,6.021,z,2.02,1.03,2.02);O(a,gold,0,6.59,z,.241,.261,.241)
  if(i===1){
   for(let v of [-1,1]){B(a,red,0,5.028,z+v*.621,.191,.729,.076);B(a,red,0,5.028,z+v*.621,.729,.191,.076)}
  }else{
   C(a,rim,0,5,z+.631,.928,.15,.928).rotation.x=1.571;C(a,cream,0,5,z+.719,.803,.066,.803).rotation.x=1.571
   for(let j=0;j<12;j++)O(a,rim,.328*Math.sin(j*.524),5+.328*Math.cos(j*.524),z+.762,.056,.055,.035)
   stem50(a,rim,[0,5,z+.791],[.149,5.198,z+.791],.047);stem50(a,rim,[0,5,z+.791],[-.197,5.02,z+.791],.055)
  }
 }
 if(i===5){
  for(let j=0;j<4;j++)mesh(a,new T.TorusGeometry(1.62,.044,6,52),brass,.17,4.52,-.45,1,.931,1).rotation.y=j*.785
  for(let j=0;j<14;j++){let v=j*.449;O(a,gold,.17+1.68*Math.sin(v),4.45,-.45+1.68*Math.cos(v),.138,.138,.138)}
 }
 if(i===6)for(let s of [-1,1]){
  for(let h of [.48,2.99,3.42])C(a,brass,s*2.52,h,1.36,1.51,.128,1.51)
  B(a,'#824775',s*1.51,2,2.22,.72,1.287,.09);O(a,gold,s*1.51,2.03,2.31,.39,.45,.07)
 }
 if(i===7){
  B(a,wood,0,2.74,2.21,4.96,.171,1.11)
  for(let s of [-1,1]){
   for(let j=0;j<4;j++)B(a,'#b36a42',s*(1.22+.36*j),3.09,2.679,.085,.671,.09)
   B(a,wood,s*1.842,3.43,2.68,1.33,.115,.118);planter51(a,s*1.825,2.94,2.859,1.02,'#ffa27e')
  }
 }
 if(i===8)for(let w of [-1,1]){
  for(let j=0;j<3;j++){
   let u=w*(1+j*.556)
   L(a,'#54965b',u,.692,2.09,.46,1.037,.42);O(a,j%2?gold:'#e88ca9',u,1.193,2.14,.28,.32,.29)
  }
 }
 if(i===9){
  C(a,wood,0,5.123,0,.086,1.223,.086);O(a,gold,0,5.72,0,.152,.151,.152)
  B(a,brass,0,5.48,0,1.323,.076,.067);K(a,gold,.664,5.48,0,.337,.421,.247).rotation.z=-1.571
 }
}

function bridge51(p,x,z){
 for(let side of [-1,1]){
  let v=z+side
  B(p,'#764126',x,.067,v,4.14,.271,.133)
  for(let j=-6;j<=6;j++)C(p,'#643c32',x+.316*j,.204,v-side*.175,.061,.018,.062)
  for(let u of [x-1.76,x+1.76]){
   C(p,'#8e5535',u,.34,v,.245,.37,.247)
   for(let h of [.48,.54,.88])C(p,'#f3c680',u,h,v,.237,.042,.237)
   lantern51(p,u,1.24,v)
  }
  for(let s of [-1,1])for(let i=1;i<=3;i++){
   let t=i/4,h=.19*Math.sin(Math.PI*t)
   B(p,'#ae6e45',x+s*t*1.76,.42-h/2,v,.093,.71-h,.085)
  }
  for(let n=0;n<3;n++)B(p,n%2?'#ad8d75':'#b99c80',x+side*2.013,-.012,z-.73+n*.73,.36,.25,.71)
 }
}
function fountain51(a){
 for(let i=0;i<16;i++){
  let t=i*Math.PI/8
  let v=B(a,i%2?'#ad8664':'#c3976c',1.239*Math.sin(t),.27,1.239*Math.cos(t),.453,.262,.15)
  v.rotation.y=t
 }
 for(let s of [-1,1]){
  L(a,'#499579',.174*s,1.743,0,.256,.58,.23).rotation.z=-s*.56
  O(a,'#ffe294',.246*s,1.903,.025,.089,.147,.092)
 }
 C(a,'#bd8b45',0,1.653,0,.124,.474,.124)
 O(a,gold,0,2.025,0,.318,.347,.319)
 for(let i=0;i<8;i++){
  let t=i*.785
  let pts=Array.from({length:11},(_,j)=>{
   let r=j/10,d=.47+.524*r
   return new T.Vector3(d*Math.sin(t),1.38+.51*r-1.33*r*r,d*Math.cos(t))
  })
  mesh(a,new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,.024,5,false),'#b2f6f1',0,0,0,1,1,1)
  O(a,'#c6fff7',.994*Math.sin(t),.589,.994*Math.cos(t),.186,.066,.186)
 }
}
function garden51(f,j){
 const hue=['#b25139','#456788','#517865','#b56842'][j],p=group(f)
 let s=j%2?1:-1
 for(let child of f.children){
  if(child.material?.userData.tile51)child.material.color.set(hue).multiplyScalar(child.material.userData.tile51)
 }
 let letter=group(p,s*2.79,0,2.59)
 B(letter,wood,0,.62,0,.109,1.14,.113);B(letter,hue,0,1.17,0,.436,.297,.337)
 for(let k of [-1,1])B(letter,'#854936',.102*k,1.37,0,.278,.074,.406).rotation.z=-k*.48
 B(letter,cream,0,1.18,.182,.264,.141,.032)
 B(letter,wood,0,1.22,.205,.211,.024,.021)
 for(let k=0;k<4;k++){
  let x=-s*(1.42+.37*k)
  L(p,'#499958',x,.31,2.31,.54,.618,.38)
  for(let h=0;h<3;h++)O(p,['#fff8c9','#f7a3a0','#ffe586','#be9af3'][j],x+.16*Math.sin(h*2),.55+.08*Math.cos(k+h),2.311+.078*Math.cos(h*2),.168,.181,.17)
 }
 if(j===0||j===3){
  for(let k=-1;k<=1;k++){let x=s*(2.415+.077*Math.sin(k))
   stem50(p,'#49754b',[x,.67,2.155],[x+.07,1.573+k*.35,2.14],.053)
   for(let n=0;n<4;n++)O(p,'#6ba341',x+.113*Math.sin(n*2+k),1.02+.235*n+k*.15,2.108,.198,.223,.122)
  }
 }
 batch(p)
}
const street51=(()=>{
 for(let i=1;i<=9;i++)board51(fronts[i],i)

 // Les chaises suivent la rotation de la façade. L'allée médiane reste libre.
 const cafe=fronts[3],angle=turns[3]
 const terrace=(x,z)=>cafe.localToWorld(new T.Vector3(x,0,z))
 for(const side of [-1,1]){
  // Le mobilier est déjà couvert par les deux volumes de landmark(3).
  for(const seat of [-1,1]){
   const x=side*2+seat*.761,chair=terrace(x,3.18),access=terrace(x,4.01)
   const q=item(access.x,access.z,'S’asseoir en terrasse',()=>{
    if(sitting||room>=0||!free(access.x,access.z))return
    q.origin=pos.clone();target=null;ride=bike.visible=false;sitting=q
    pos.copy(chair);pos.y+=.36;hero.rotation.y=angle-seat*Math.PI/2
    stride(hero,0,0);hero.userData.limbs.forEach(l=>l.leg.rotation.x=-1.42)
    buddy.position.copy(access);buddy.position.y+=.62;buddy.rotation.y=angle+Math.PI
   },null,.92)
   q.seat51=true
  }
 }
 let site=null
 for(let i=0;i<2200;i++){
  let x=-11.72+.31*Math.sqrt(i)*Math.cos(i*2.4),z=-4.44+.31*Math.sqrt(i)*Math.sin(i*2.4)
  if(i===0){x=-22.48;z=-7.97}
  if(!clearLane30(x,z,1.09,.92,.35)||!free(x,z)||!free(x,z+1.35)||!free(x,z+1.72)||roofs(x,z,1.14)||reserve47(x,z,1.17))continue
  if(items.some(q=>dist(x,z,q.x,q.z)<1.9)||blocks.some(([u,v,w,h])=>Math.abs(u-x)<w+1.04&&Math.abs(v-z)<h+1.05))continue
  if(Math.abs(groundY(x-.7,z)-groundY(x+.7,z))>.18)continue
  site=[x,z];break
 }
 if(!site)return {frame(){},site}
 const [x,z]=site,well=group(world,x,groundY(x,z),z),base=group(well)
 for(let j=0;j<3;j++)for(let n=0;n<12;n++){
  let t=(n+.5*(j%2))*Math.PI/6
  B(base,['#afa192','#d9be98','#c6ab8e'][(j+n*5)%3],.703*Math.sin(t),.108+j*.255,.703*Math.cos(t),.366,.247,.233).rotation.y=t
 }
 C(base,'#449caa',0,.46,0,1.21,.073,1.21)
 for(let s of [-1,1]){
  B(base,wood,.73*s,1.46,0,.149,1.92,.17)
  B(base,'#41807a',.477*s,2.398,0,1.216,.143,1.716).rotation.z=-s*.51
  B(base,wood,.477*s,2.343,.865,1.25,.126,.095).rotation.z=-s*.51
  for(let j=-2;j<=2;j++)B(base,'#58978b',.508*s,2.47,.33*j,1.196,.069,.29).rotation.z=-s*.51
 }
 C(base,wood,0,1.78,0,.14,2.04,.14).rotation.z=1.57
 for(let i=-3;i<=3;i++)C(base,'#e1ba76',.061*i,1.78,0,.25,.055,.25).rotation.z=1.57
 B(base,wood,.96,1.604,0,.077,.405,.089);C(base,gold,1.07,1.439,0,.111,.25,.111).rotation.z=1.57
 batch(base)
 const bucket=group(well),cord=C(well,'#e5bf7d',0,1.44,0,.033,1,.033)
 C(bucket,'#b67346',0,0,0,.392,.318,.391)
 for(let h of [-.118,.117])C(bucket,'#556267',0,h,0,.407,.056,.407)
 C(bucket,'#6edae2',0,.16,0,.359,.018,.359);batch(bucket)
 let t=0;block(x,z,1.67,1.56)
 const q=item(x,z+1.18,'Puiser de l’eau',()=>{if(t>0)return;t=2.66;valley49.pick();note(470,.18,.033,315)},well,1.49)
 q.site48=true;q.at48=site
 function frame(dt){
  if(t>0&&room<0){t=Math.max(0,t-dt);if(!t){msg('Une gorgée d’eau fraîche !');note(720,.17,.035,900)}}
  let y=1.133-.59*Math.sin(t/2.66*Math.PI)
  bucket.position.y=y;cord.position.y=(1.78+y)/2;cord.scale.y=1.78-y
 }
 gridCache.clear();links.clear()
 return {site,frame}
})()

const letters53=cottages48.map(([x,z,name],i)=>{
 const texts=[
 'Dans le verger, suis le chemin qui descend entre les pommiers. La rue du bas te ramènera au village.',
 'Pour retrouver Alba, longe les pommiers vers l’ouest. Sa maison a un toit rouge.',
 'Si tu cherches Robin, suis la rue des Pommiers vers l’est. Sa boîte aux lettres est à droite du portail.',
 'Pour rejoindre Éloi, remonte la traverse du verger. Tu reconnaîtras sa maison à son toit bleu.'
 ]
 let q=item(x+(i%2?1:-1)*2.79,z+3.33,'Lire le mot de '+name,()=>{
  show('Un mot de '+name,'<p>'+texts[i]+'</p>'+btn('Replier le mot',closeUI))
 },null,1.08)
 return q
})

// Balises au sol. Un seul lot de points et un anneau réutilisés pour tous les trajets.
function direct52(x,z,u,v){
 if(!free(u,v)||!clearLine(x,z,u,v))return false
 let n=Math.ceil(Math.hypot(u-x,v-z)*19)
 for(let i=1;i<n;i++)if(!free(x+(u-x)*i/n,z+(v-z)*i/n))return false
 return true
}
const trail52=(()=>{

 function mark(radius,outline){
  const c=document.createElement('canvas');c.width=c.height=128
  const g=c.getContext('2d')
  for(const [color,width] of [['#195745',outline?30:114],['#fff2af',outline?14:72]]){
   g.beginPath();g.arc(64,64,outline?47:width/2,0,Math.PI*2)
   if(outline){g.strokeStyle=color;g.lineWidth=width;g.stroke()}else{g.fillStyle=color;g.fill()}
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return [new T.PlaneGeometry(radius*2,radius*2).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map,transparent:true,opacity:.94,depthWrite:false,side:T.DoubleSide})]
 }
 const dots=new T.InstancedMesh(...mark(.107,false),28)
 const ring=new T.Mesh(...mark(.39,true))
 dots.frustumCulled=false;dots.visible=ring.visible=false;world.add(dots,ring)
 const m=new T.Matrix4(),y=(x,z)=>groundY(x,z)+deck(x,z)+.078
 function frame(){
  let path=target?.route
  dots.visible=ring.visible=false
  if(room>=0||!path?.length||rowing48||sitting)return
  let [u,v]=path[0]
  ring.position.set(u,y(u,v),v);ring.scale.setScalar(1+.12*Math.sin(performance.now()*.005));ring.visible=true
  let x=pos.x,z=pos.z,k=0,next=.65
  for(let i=path.length-1;i>=0&&k<28;i--){
   let [a,b]=path[i],d=Math.hypot(a-x,b-z)
   while(next<d&&k<28){
    let xx=x+(a-x)*next/d,zz=z+(b-z)*next/d
    if(i||d-next>.36)dots.setMatrixAt(k++,m.makeTranslation(xx,y(xx,zz),zz))
    next+=.47
   }
   next-=d;x=a;z=b
  }
  dots.count=k;dots.visible=k>0;dots.instanceMatrix.needsUpdate=true
 }
 return {frame}
})()

const guide55=(()=>{
 const style=document.createElement('style')
 style.textContent=`
 .guide55 #panel{width:min(740px,94vw);padding:24px;background:#fff6de;color:#604122}
 .guide55 #panel h1{margin:0 0 6px;font: bold 29px Georgia}
 .guide55 p{margin:5px 0 17px;font-size:14px}
 .routes55{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px;margin:12px 0 17px}
 .routes55 button{display:block;background:#fffdf3;color:#214f41;text-align:left;padding:0 0 11px;margin:0;overflow:hidden;border:2px solid #e8cf99;border-radius:17px;box-shadow:0 3px #d8b27f}
 .routes55 button:hover,.routes55 button:focus-visible{border-color:#26846a;transform:translateY(-2px)}
 .routes55 img{display:block;width:100%;height:clamp(72px,14vh,117px);object-fit:cover;margin:0 0 10px}
 .routes55 b,.routes55 small{display:block;margin:0 10px}
 .routes55 small{font-size:12px;margin-top:3px;color:#785b3e;font-weight:600}
 #route55{position:fixed;left:50%;transform:translateX(-50%);top:56px;z-index:16;background:#194c40;color:#fff4d6;box-shadow:0 3px 8px #33251236;border:2px solid #fff3c8;border-radius:24px;padding:8px 15px;font:bold 14px system-ui;cursor:pointer}
 #route55[hidden]{display:none}
 @media(max-width:620px){.routes55{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `
 document.head.append(style)
 const chip=document.createElement('button')
 chip.hidden=true;chip.id='route55';chip.title='Arrêter la marche';document.body.append(chip)
 const destinations=[
 ['Place du village','Fontaine aux souhaits','Bourg54',1.8,.2],
 ['Café du pré','Terrasse et pâtisseries','Cafe51',3],
 ['Centre de soins','Soigner son équipe','Pont51',1],
 ['Serre botanique','Plantes et cultures','Serre51',8],
 ['Hameau','Chez Iris','Logis54','Chez Iris'],
 ['Lac des roseaux','Ponton nord','Berge54','Ponton nord']]
 function point(d){
  const k=d[3]
  if(d.length===5)return [k,d[4]]
  let q=typeof k==='number'?items[k]:items.find(o=>o.label===k)
  return [q.x,q.z]
 }
 function start(d){
  closeUI()
  const [x,z]=point(d)
  const q={x,z,r:.78,fn(){msg('Arrivée · '+d[0])},name55:d[0]}
  go(x,z,q);frame()
 }
 function open(){
  show('Les chemins de la vallée','<p>Choisis une étape pour y aller à pied. Utilise ZQSD pour reprendre la main.</p><div class="routes55">'+destinations.map(d=>btn('<img alt="" src="data:image/jpeg;base64,'+pictures55[d[2]]+'"><b>'+d[0]+'</b><small>'+d[1]+'</small>',()=>start(d))).join('')+'</div>'+btn('Ouvrir la carte complète',()=>map(),'green'),'guide55')
 }
 function frame(){
  const name=target?.q?.name55
  chip.hidden=!name||!$('veil').hidden||room>=0||!!battle
  if(chip.hidden)return
  let u=pos.x,v=pos.z,length=0
  for(let i=target.route.length-1;i>=0;i--){
   let [x,z]=target.route[i];length+=Math.hypot(x-u,z-v);u=x;v=z
  }
  const label=name+'  ·  '+Math.ceil(length)+' m   ×'
  if(chip.textContent!==label)chip.textContent=label
 }
 chip.onpointerdown=e=>e.stopPropagation()
 chip.onclick=e=>{e.stopPropagation();if(target?.q?.name55)target=null;frame()}
 return {open,frame,destinations,point,start}
})()

// Le goûter de Romane. Aucun objet du décor n'est créé dans la boucle d'animation.
const village56=(()=>{
 const seats=items.filter(q=>q.seat51),chair=seats[3],sit=chair.fn
 const guest=person(world,'#a54465','#ffc98d','mode1')
 guest.position.copy(fronts[3].localToWorld(new T.Vector3(2.761,.36,3.18)))
 guest.rotation.y=turns[3]-Math.PI/2
 for(let l of guest.userData.limbs)l.leg.rotation.x=-1.42
 guest.visible=false
 const vendors=[1,-1].map(s=>{
  const x=s>0?27.12:30.88,z=14.4
  const p=person(world,s>0?'#377966':'#ac4b36',s>0?'#ffcd68':'#ffead2',s>0?'mode3':'mode2')
  p.position.set(x,.04,z)
  block(x,z,.71,.67)
  const hand=p.userData.limbs[s>0?0:1].arm
  const fruit=group(hand,0,-.34,.075)
  O(fruit,s>0?'#f57847':'#ffa529',0,0,0,.24,.25,.23)
  O(fruit,'#67ad50',.04,0,.126,.14,.074,.082)
  return {p,s,hand}
 })
 const bx=23.23,bz=14.21,basket=group(world,bx,.04,bz)
 for(let j=0;j<5;j++)C(basket,j%2?'#ca8244':'#e5a854',0,.055+j*.067,0,1.22+j*.054,.073,.83+j*.048)
 O(basket,'#bb6251',0,.34,0,1.37,.19,.95)
 batch(basket);block(bx,bz,1.35,.92)
 const cat=group(world,bx,.435,bz),head=group(cat,.19,.41,.035),tail=group(cat,-.36,.16,-.02)
 const fur='#e68a40',milk='#fff2ce',ink='#442e32'
 O(cat,fur,-.09,.16,0,.82,.49,.59)
 for(let s of [-1,1]){
  O(cat,milk,.14+.14*s,.076,.24,.19,.13,.22)
  K(head,fur,s*.186,.239,0,.238,.286,.203).rotation.z=-s*.18
  K(head,'#e99386',s*.19,.237,.051,.15,.169,.13).rotation.z=-s*.18
 }
 O(head,milk,0,0,0,.627,.54,.555)
 O(head,fur,-.105,.121,-.029,.405,.31,.51)
 O(head,'#77534a',.159,.163,-.045,.26,.226,.36)
 O(head,'#a85e54',0,-.048,.274,.087,.055,.05)
 for(let s of [-1,1])for(let n of [-1,1])B(head,ink,s*.217,-.082+n*.034,.229,.149,.013,.012).rotation.z=s*n*.15
 const eyes=[-1,1].map(s=>O(head,ink,s*.127,.019,.25,.063,.085,.039))
 for(let i=0;i<6;i++)O(tail,i>3?milk:i%2?fur:'#ac5c38',-.117*Math.sin(i*.53),.09*i,-.023*i,.149,.155,.145)
 batch(tail)
 let pet=0,announced=-1
 const catItem=item(bx,bz+.99,'Caresser Biscotte',()=>{
  pet=2.3;valley49.pick();note(610,.14,.025,740)
  if(S.search56===day()&&S.treat56!==day()&&S.clock%1440<1320){
   S.found56=day();save()
   show('Biscotte ronronne','<p>Tout va bien ! Romane t’attend au café jusqu’à 22 h.</p>'+btn('Revenir en terrasse',()=>{closeUI();go(chair.x,chair.z)},'green')+btn('Rester au marché',closeUI))
  }else msg('Biscotte se tourne pour une autre caresse…')
 },cat,1.16)
 function chat(){
  const d=day()
  if(S.treat56===d)return show('Romane','<p>Merci pour Biscotte ! On se retrouve demain à 15 h ?</p>'+btn('À demain',closeUI))
  if(S.found56===d)return show('Romane','<p>Il a encore choisi le panier des marchands ! Tiens, je t’ai gardé une part de tarte aux baies.</p>'+btn('Prendre le goûter · +25 satiété',()=>{
   if(day()!==d||S.treat56===d)return closeUI()
   S.treat56=d;S.food=Math.min(100,S.food+25);closeUI();msg('Goûter partagé avec Romane')
  },'green'))
  show('Romane','<p>Mon chat Biscotte aime dormir à gauche de l’étal rouge du marché des Deux Rives, au nord du lac. Tu veux bien vérifier qu’il va bien ?</p>'+btn('Aller au marché',()=>{
   S.search56=d;closeUI();go(catItem.x,catItem.z)
  },'green')+btn('Je vais le chercher',()=>{S.search56=d;closeUI()})+btn('Une autre fois',closeUI))
 }
 chair.fn=()=>guest.visible?chat():sit()
 function frame(){
  if(room>=0||!S.name)return
  const t=tick,h=S.clock%1440/60,d=day()
  const tea=h>=15&&h<17,ongoing=S.search56===d&&S.treat56!==d
  guest.visible=sitting!==chair&&(tea||ongoing&&h>=15&&h<22)
  chair.label=guest.visible?'Parler à Romane':'S’asseoir en terrasse'
  if(guest.visible){
   guest.userData.a.rotation.x=.076+.051*Math.sin(t*2.7)
   guest.userData.limbs[1].arm.rotation.x=-.96+.21*Math.cos(t*2.1)
   if(tea&&announced!==d&&$('veil').hidden&&!target&&!sitting&&dist(pos.x,pos.z,chair.x,chair.z)<8){
    announced=d;msg('Pause goûter · Romane t’attend en terrasse jusqu’à 17 h')
   }
  }
  for(const {p,s,hand} of vendors){
   p.visible=dist(pos.x,pos.z,p.position.x,p.position.z)<31
   if(!p.visible)continue
   const wave=dist(pos.x,pos.z,p.position.x,p.position.z)<4.4
   p.rotation.y=wave?Math.atan2(pos.x-p.position.x,Math.max(.7,pos.z-p.position.z)):-s*.54
   p.userData.a.rotation.x=.057*Math.sin(t*2+s)
   hand.rotation.x=-1.34+.35*Math.sin(t*2+s)
   const arm=p.userData.limbs[s>0?1:0].arm
   arm.rotation.z=wave?s*(2.14+.27*Math.sin(t*7)):s*.14
  }
  cat.visible=dist(pos.x,pos.z,bx,bz)<32
  if(!cat.visible)return
  pet=Math.max(0,pet-Math.max(0,t-(cat.userData.last56??t)));cat.userData.last56=t
  const awake=pet>0||dist(pos.x,pos.z,bx,bz)<3.3
  head.rotation.y=awake?clamp((pos.x-bx)*.48,-.78,.78):.37
  head.rotation.x=pet>0?-.24:.12
  head.position.y=(awake?.47:.33)+.019*Math.sin(t*3)
  for(const eye of eyes)eye.scale.y=awake&&pet===0&&t%4>.15?.085:.014
  tail.rotation.z=.43+.42*Math.sin(t*(pet>0?6:1.55))
 }
 gridCache.clear();links.clear()
 return {frame,guest,chair,catItem,vendors}
})()

// Commandes du monde libre. Les épreuves de plateformes gardent leur propre joystick.
const mobile57=(()=>{
 const root=document.createElement('section')
 root.id='touch57'
 root.innerHTML='<button id="pad57" aria-label="Joystick de marche"><i></i></button><button id="jump57" aria-label="Sauter">↑<small>Saut</small></button><button id="more57" aria-expanded="false">☰ Menu</button>'
 $('hud').append(root)
 const pad=$('pad57'),knob=pad.firstChild,menu=$('more57'),jump=$('jump57')
 const axis={x:0,z:0,power:0}
 let finger=null,open=false
 const touches=new Map()
 let floating=null,pinch=null,look=null,blockClick=0,base=null
 function release63(){
  touches.clear();floating=pinch=look=base=null;grab=null
  pad.style.transform='';pad.classList.remove('moving63')
 }
 function distance63(){let [a,b]=touches.values();return Math.max(12,Math.hypot(a.x-b.x,a.y-b.y))}
 function take63(e){
  e.stopImmediatePropagation()
  if(e.cancelable)e.preventDefault()
  dragged=true;blockClick=performance.now()+240
 }
 canvas.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch'||!enabled()||open||flight18?.dest)return
  const x=e.clientX,y=e.clientY,id=e.pointerId
  canvas.setPointerCapture(id)
  if(opts.float63!==false&&finger===null&&!floating&&!touches.size&&x<innerWidth*.45&&y>innerHeight*.54){
   floating={id,x,y};dragged=false;e.stopImmediatePropagation();return
  }
  touches.set(id,{x,y})
  if(touches.size===2&&(!first||tp)){
   pinch={start:distance63(),value:first?tpDist:zoom}
   look=null;grab=null;take63(e);return
  }
  if(touches.size>1){take63(e);return}
  look=id
 },true)
 canvas.addEventListener('pointermove',e=>{
  const id=e.pointerId,x=e.clientX,y=e.clientY
  if(floating?.id===id){
   if(finger===null){
    if(Math.hypot(x-floating.x,y-floating.y)<8){e.stopImmediatePropagation();return}
    const r=pad.getBoundingClientRect()
    base=floating;finger=id;target=null
    pad.style.transform='translate('+(clamp(base.x,r.width*.4,innerWidth-r.width/2)-r.left-r.width/2)+'px,'+(clamp(base.y,r.height/2,innerHeight-r.height*.4)-r.top-r.height/2)+'px)'
    pad.classList.add('moving63')
   }
   take63(e);steer(e);return
  }
  if(!touches.has(id))return
  touches.set(id,{x,y})
  if(pinch&&touches.size>=2){
   take63(e)
   let k=pinch.value*pinch.start/distance63()
   if(first)tpDist=clamp(k,2.4,7)
   else {zoom=clamp(k,4,18);resize()}
  }else if(look!==id)take63(e)
 },true)
 function end63(e){
  const id=e.pointerId
  if(floating?.id===id){
   if(id===finger){take63(e);reset()}
   floating=null;e.stopImmediatePropagation();return
  }
  if(!touches.delete(id))return
  if(pinch||look!==id)take63(e)
  if(touches.size<2)pinch=null
  if(look===id){look=null;grab=null}
 }
 for(let name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,end63,true)
 canvas.addEventListener('click',e=>{if(performance.now()<blockClick&&e.pointerType!=='mouse')e.stopImmediatePropagation()},true)
 function cancel63(){reset();release63()}
 addEventListener('blur',cancel63);addEventListener('resize',cancel63)
 document.addEventListener('visibilitychange',cancel63)


 function reset(){
  base=null;floating=null;pad.style.transform="";pad.classList.remove("moving63")
  finger=null;axis.x=axis.z=axis.power=0
  knob.style.transform='';pad.classList.remove('fast57')
 }
 function drawer(v){
  cancel63();open=v;
  if(v){
   $('sail18').textContent='Planeur'
   $('ride18').textContent='Ballon'
   const mood=$('mood32')
   if(mood&&!mood.children.length)mood.textContent=mood.textContent.replace(' · R','')
  }
document.body.classList.toggle('more57',v)
  menu.textContent=v?'× Fermer':'☰ Menu';menu.setAttribute('aria-expanded',String(v))
 }
 function enabled(){return touch24&&!battle&&!intro&&!run17&&$('veil').hidden&&!$('hud').hidden&&!placing&&!document.querySelector('#photo39:not([hidden])')}
 function steer(e){
  if(e.pointerId!==finger)return
  const r=pad.getBoundingClientRect(),dx=e.clientX-(base?.x??r.left+r.width/2),dz=e.clientY-(base?.y??r.top+r.height/2)
  const length=Math.hypot(dx,dz),limit=r.width*.335,scale=Math.min(1,limit/Math.max(1,length))
  knob.style.transform='translate('+dx*scale+'px,'+dz*scale+'px)'
  axis.power=clamp((length/limit-.14)/.86,0,1)
  axis.x=axis.power?dx/length:0;axis.z=axis.power?dz/length:0
  pad.classList.toggle('fast57',axis.power>.87)
 }
 pad.onpointerdown=e=>{
  if(floating||finger!==null||!enabled())return
  e.preventDefault();e.stopPropagation();finger=e.pointerId;pad.setPointerCapture(finger);steer(e)
 }
 pad.onpointermove=steer
 pad.onlostpointercapture=pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===finger)reset()}
 jump.onpointerdown=e=>{
  e.preventDefault();e.stopPropagation()
  if(enabled()&&!tools59.busy&&!jy&&!vy&&!sitting&&!ride&&!rowing48&&!flight18)vy=4.6
 }
 menu.onclick=()=>drawer(!open)
 
 
 document.addEventListener('pointerdown',e=>{
  if(open&&!menu.contains(e.target)&&!e.target.closest('header,#poche73,#nav,#place,#fuel,#mood32,#airBtns18')){
   drawer(false)
   if(e.target===canvas){e.stopPropagation();dragged=true}
  }
 },true)
 function frame(){
  const show=enabled()
  if(!show&&(open||finger!==null||floating||touches.size))drawer(false)
  document.body.classList.toggle('mobile57',!!show)
  if(!show)return
  jump.hidden=!!(ride||sitting||rowing48||flight18)
  if($('view').textContent.startsWith("V · "))$('view').textContent=viewLabel().slice(4)
  const prompt=$('prompt')
  if(!prompt.hidden){
   const label=rowing48?(rowing48.back?'Retour au ponton…':'Accoster'):prompt.textContent.replace(/^E\s+/,'')
   if(prompt.textContent!==label)prompt.textContent=label
  }
 }
 return {axis,frame,reset}
})()

const weather57=(()=>{
 const mud=inst(flat,'#73422a',48,.48)
 const ripples=inst(new T.RingGeometry(.39,.46,22).rotateX(-Math.PI/2),'#dbffff',6,.78)
 const beads=inst(low,'#c6f6ff',30,.85)
 const steps=[]
 let side=-1
 function step(kind){
  if(opts.fx===false||room>=0||soak<.15||kind==='bois'||kind==='neige')return
  const a=hero.rotation.y
  steps.push({x:pos.x+side*.126*Math.cos(a),z:pos.z-side*.126*Math.sin(a),a,t:tick,splash:kind==='eau'})
  side=-side
  if(steps.length>24)steps.shift()
 }
 function frame(){
  while(steps.length&&tick-steps[0].t>5.5)steps.shift()
  let n=0,r=0,b=0
  if(opts.fx!==false&&room<0)for(const p of steps){
   const {x,z,a}=p,age=tick-p.t,y=high(x,z)+.048
   if(p.splash){
    if(age>.42||r>=6)continue
    let k=age/.42
    put(ripples,r++,x,y+.01,z,.12+k*.93,1,.12+k*.93)
    for(let i=0;i<5;i++){
     let angle=i*1.257+a,l=.05*(1-k)
     put(beads,b++,x+.39*k*Math.cos(angle),y+k*(1-k)*1.18,z+.39*k*Math.sin(angle),l,l*1.6,l)
    }
   }else{
    let f=Math.min(1,(5.5-age)*.55)
    put(mud,n++,x,y,z,.171*f,1,.21*f,0,a)
    put(mud,n++,x-.153*Math.sin(a),y,z-.153*Math.cos(a),.128*f,1,.105*f,0,a)
   }
  }
  mud.count=n;ripples.count=r;beads.count=b
  mud.visible=n>0;beads.visible=ripples.visible=r>0
  if(touch24&&!$('prompt').hidden){
   let el=$('prompt'),label=rowing48?(rowing48.back?'Retour au ponton…':'Accoster'):el.textContent.replace(/^E\s+/,'')
   if(el.textContent!==label)el.textContent=label
  }
  for(const light of lamps)if(light.visible)light.intensity=8.6+.24*Math.sin(tick*3.1+light.position.x)+.11*Math.sin(tick*7)
 }
 return {step,frame,mud,ripples}
})()

const tools59=(()=>{
 const labels=['Mains','Hache','Pelle','Pioche','Canne','Arrosoir']
 const hints=['Cueille les plantes et les champignons. Au pied d’un arbre, repose-toi.','En forêt, abats un arbre puis replante une graine. Ailleurs, récolte une branche par jour.','Cherche les buttes marquées d’une croix dorée, près des sentiers.','Extrais les cristaux des rochers près de la carrière ou entre dans la mine.','Rejoins un ponton pour lancer la ligne.','Approche le potager du village pour arroser les semis.']
 const icon=art61
 let selected=0,job=null
 const chip=document.createElement('button');chip.id='kit59';chip.title='Roue des outils · O';chip.hidden=true;$('hud').append(chip)
 function equip(i){
  selected=i;chip.innerHTML=icon(i)+(i?labels[i]:'Outils')
  chip.setAttribute('aria-label','Outils · '+labels[i])
 }
 equip(0)
 function wheel(){
  if(!available()||job||sitting)return
  handlers=[]
  roue61(selected,labels,hints,equip)
 }
 function available(){return S.name&&room<0&&!intro&&!battle&&!placing&&!flight18&&!rowing48&&!cast&&!ride&&!run17&&$('veil').hidden&&!$('hud').hidden}
 chip.onclick=wheel
 addEventListener('keydown',e=>{if(e.key.toLowerCase()==='o'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches?.('input,textarea,[contenteditable]'))wheel()})
 const arm=hero.userData.limbs[1].arm,grip=group(arm,0,-.262,.055)
 const tools=labels.map((n,i)=>{
  const g=group(grip),steel='#8eafbe',oak='#bf7c41'
  if(i>0&&i<5)C(g,oak,0,i===4?.54:.27,0,.065,i===4?1.53:.96,.065)
  if(i===1){B(g,steel,0,.67,.085,.133,.22,.33);B(g,'#d9edec',0,.67,.263,.165,.31,.069)}
  if(i===2){C(g,steel,0,.79,0,.35,.066,.46).rotation.z=1.57;B(g,gold,0,-.19,0,.27,.078,.09)}
  if(i===3){for(let s of [-1,1])K(g,steel,0,.655,s*.195,.072,.46,.217).rotation.x=s*1.83;B(g,dark,0,.69,0,.15,.16,.17)}
  if(i===4){C(g,gold,.04,.05,0,.173,.07,.17).rotation.z=1.57;O(g,red,0,1.3,0,.076,.085,.079)}
  if(i===5){
   C(g,'#399f8c',0,-.12,.15,.39,.33,.39)
   C(g,cream,0,.046,.15,.408,.043,.408)
   C(g,'#439e94',0,-.057,.466,.083,.46,.083).rotation.x=.99
   C(g,gold,0,.072,.66,.16,.05,.16).rotation.x=.99
   mesh(g,new T.TorusGeometry(.144,.024,6,16),gold,0,-.068,-.074,1,1,1).rotation.y=1.57
  }
  if(i)batch(g);g.visible=false;return g
 })
 const drops=inst(low,'#8bdff2',9,.85);drops.visible=false
 const particles=inst(box,'#e3ac63',8);particles.visible=false
 const nodes=[]
 
 function node(x,z,kind,label,fn,obj,r=1.55){nodes.push({x,z,kind,label,fn,obj,r})}
 const gained=(k,n=1)=>{S.bag[k]=(S.bag[k]||0)+n;save();barUpdate();msg('+'+n+' · '+k)}
 function act(x,z,fn){
  if(job||!available()||sitting||jy)return
  keys={};mobile57.reset();target=null;hero.rotation.y=Math.atan2(x-pos.x,z-pos.z)
  job={i:selected,t:0,x,z,fn};stride(hero,0,0)
 }
 function once(id,x,z,fn){
  if(S.cool[id]===day()+1)return msg('Reviens demain.')
  act(x,z,()=>{S.cool[id]=day()+1;fn()})
 }
 const trees=world48.timber59.concat(arbors.filter(a=>a[2]>.4&&Math.abs(a[0])<22))
 for(const point of trees){let [x,z]=point,t=point.tree;if(t){node(x,z,1,'Abattre l’arbre',()=>{let e=monde72.boisActif(t);if(e?.bois)return bois85.ramasser(t);if(e?.pousse)return msg('Croissance · '+Math.ceil((e.pousse-S.clock)/60)+' h de jeu');act(x,z,()=>e?monde72.planter(t):monde72.tomber(t))},null,1.64);nodes.at(-1).arbre=t}else
  node(x,z,1,'Couper une branche',()=>once('wood59:'+x+':'+z,x,z,()=>{atelier60.xp(0);gained('Bois',2+atelier60.tier(0))}),null,1.64)
  node(x,z,0,'Se reposer sous l’arbre',()=>{
   sitting={origin:pos.clone()};target=null;hero.rotation.y=Math.atan2(pos.x-x,pos.z-z)
   stride(hero,0,0);for(let l of hero.userData.limbs)l.leg.rotation.x=-1.42
   hero.position.y-=.265
  },null,1.32);if(t)nodes.at(-1).repos=t
 }
 for(const q of items){
  if(/^(Ponton|Pêcher en mer)/.test(q.label))node(q.x,q.z,4,'Lancer la ligne',()=>q.fn(),null,q.r)
  if(q.label==='Potager')node(q.x,q.z,5,'Arroser les semis',()=>{
   const plots=field37().plots.filter(p=>p&&!p.wet&&p.end>S.clock)
   if(!plots.length)return farm37()
   act(q.x,q.z,()=>{plots.forEach(p=>water37(p,true));save();msg('Semis arrosés · '+plots.length)})
  },null,3.35)
 }


 const herbs=['Morille','Menthe']
 supplies.Morille=['#ffe2ac','Une morille de la vallée. À cuisiner avec de la menthe.','<path fill="#d5aa67" d="M25 25h13l5 32H21Z"/><ellipse fill="#884f31" cx="32" cy="22" rx="18" ry="20"/><path stroke="#e0a961" stroke-width="4" fill="none" d="M17 13 43 34M30 4 48 21M16 23 34 40M21 34 44 12M15 23 35 4"/>']
 supplies.Menthe=['#cde9c2','Des feuilles fraîches pour la poêlée forestière.','<path fill="#349354" d="M29 56Q2 54 7 11Q43 18 29 56M31 39Q27 6 59 7Q56 43 31 39"/><path stroke="#c6e983" stroke-width="3" d="M30 59 14 25M31 40 51 18"/>']
 function cook(){
  if(!S.bag.Morille||!S.bag.Menthe)return msg('Il faut une morille et une feuille de menthe.')
  if(S.food>=99.96)return msg('Tu as déjà bien mangé.')
  S.bag.Morille--;S.bag.Menthe--;S.food=Math.min(100,S.food+35);save();barUpdate();bag();msg('Poêlée forestière · +35 satiété')
 }
 // Choisir des bas-côtés accessibles, suffisamment plats et dégagés.
 const sites=[]
 function site(x,z){
  for(let i=0;i<500;i++){
   let a=i*2.4,r=Math.sqrt(i)*.18,u=x+r*Math.cos(a),v=z+r*Math.sin(a)
   if(!clearLane30(u,v,.42,.36,.19)||!free(u,v)||wet(u,v)||roofs(u,v,.52)||!free(u,v+.64)||!free(u-.38,v)||!free(u+.38,v)||Math.abs(high(u,v)-high(u,v+.43))>.13)continue
   if(items.some(q=>dist(u,v,q.x,q.z)<1.9)||sites.some(([a,b])=>dist(u,v,a,b)<2.1))continue
   sites.push([u,v]);return [u,v]
  }
 }
 for(const [j,l] of lanes49.entries()){
  if(j>12||j===9||j===10)continue
  for(const f of [.28,.71]){
   const p=l.samples[Math.floor(l.samples.length*f)],s=site(p.x,p.z)
   if(!s)continue
   const [x,z]=s,g=group(world,x,high(x,z),z),k=herbs[sites.length%2]
   for(let h=-1;h<=1;h++){
    if(k==='Morille'){
     C(g,cream,h*.185,.135,.12*Math.cos(h*3),.113,.27,.11)
     O(g,h?'#ac5b2b':'#da8242',h*.185,.295,.12*Math.cos(h*3),.258,.28,.244)
     for(let m=-1;m<=1;m++)O(g,'#ffdea4',h*.185+m*.067,.34,.12*Math.cos(h*3)+.092,.043,.039,.037)
    }else{
     C(g,'#458845',h*.145,.235,0,.033,.47,.033)
     for(let n=0;n<5;n++)O(g,n%2?'#55b875':'#97d358',h*.145+.065*Math.sin(n*2),.12+n*.082,.074*Math.cos(n*2),.145,.2,.08).rotation.z=Math.sin(n*2)
     O(g,'#cfa0f4',h*.145,.53,0,.09,.16,.093)
    }
   }
   batch(g)
   const id='plant59:'+j+f
   node(x,z,-1,'Cueillir · '+k,()=>once(id,x,z,()=>{g.visible=false;atelier60.xp(4,3);gained(k);cueillette89(g)}),g,1.14)
   nodes.at(-1).daily=id;nodes.at(-1).herbe89=k
  }
 }
 const gates=[]
 for(const [i,p] of [[0,[-20,28]],[1,[-20,-26]],[2,[18,26]],[3,[36,-32]],[4,[-16.1,16.9]]]){
  const s=site(...p);if(!s)continue
  const [x,z]=s,g=group(world,x,high(x,z),z),soil=group(g),hole=group(g)
  O(soil,'#a26645',0,.046,0,.96,.29,.8)
  for(const r of [-1,1])B(soil,'#ffdf84',0,.195,0,.516,.045,.089).rotation.y=r*.79
  batch(soil)
  C(hole,'#433046',0,.045,0,.9,.09,.85)
  for(let n=0;n<10;n++)L(hole,n%2?'#977964':'#c09568',.419*Math.sin(.63*n),.12,.4*Math.cos(.63*n),.25,.25,.25)
  if(i<2)for(let k=-1;k<=1;k++)B(hole,'#efb865',0,.115,k*.16,.41,.057,.063)
  batch(hole);hole.visible=false
  const glint=group(g,0,1.14,0)
  for(const off of [-1,1]){
   let k=K(glint,'#ffd168',0,.112*off,0,.32,.25,.32)
   if(off<0)k.rotation.z=Math.PI
  }
  O(glint,cream,0,0,.14,.12,.12,.12);batch(glint);glint.visible=false
  const id='dig59:'+i,gate={x,z,id,hole,soil,i,glint}
  gates.push(gate)
  node(x,z,2,'Déterrer le trésor',()=>act(x,z,()=>{
   const weekly=guild65.dig(i);if(S[id]&&!weekly)return
   S[id]=true;atelier60.xp(1,15);const reward=20+10*atelier60.tier(1);S.money+=reward;gained('Cristal',1);msg((weekly?'Fouille de la semaine !':i<2?'Passage secret découvert !':'Trésor')+' +'+reward+' pièces et 1 cristal')
  }),soil)
  if(i<2)node(x,z,-1,i?'Passage vers la forêt':'Passage vers la carrière',()=>{
   const to=gates.find(v=>v.i===1-i);if(!to)return
   S[to.id+'open']=true;target=null;keys={};mobile57.reset()
   pos.set(to.x,high(to.x,to.z+.64),to.z+.64);buddy.position.copy(pos)
   save();canvas.animate([{opacity:0},{opacity:1}],{duration:760});msg('Le passage débouche dans '+(i?'la forêt.':'les montagnes.'))
  },hole)
 }
 // Deux voies d'escalade sur les parois du col. La prise de départ reste sur un sol accessible.
 for(let i=0;i<2;i++){
  const x=i?-14.76:-19.22,z=i?-36:-35,y=high(x,z+2.25),g=group(world,x,y,z+1.86)
  const h=i?3.15:2.87
  B(g,'#807387',0,h*.5,-.51,1.29,h,.94)
  B(g,'#a99d9b',0,h,-.51,1.48,.13,1.22)
  for(let j=0;j<9;j++){
   if(!i)B(g,'#ebaa61',0,.24+j*.32,.094,.87,.1,.132)
   else L(g,j%2?'#d89b62':'#eed499',(j%2?1:-1)*.233,.2+j*.345,.059,.43,.196,.24)
  }
  if(!i)for(let s of [-1,1])B(g,wood,s*.382,h*.5,.087,.104,h+.48,.14)
  batch(g)
  const crystal=group(g,.39,h+.41,-.43)
  L(crystal,'#70edd9',0,0,0,.39,.73,.43)
  block(x,z+1.42,1.36,1.16)
  const id='peak59:'+i
  node(x,z+2.45,-1,i?'Escalader la paroi':'Monter à l’échelle',()=>{
   if(job||jy||sitting)return
   target=null;keys={};mobile57.reset()
   job={climb:true,t:0,x,z:z+2.25,h,y,origin:pos.clone(),id,crystal}
  },null,1.27)
  nodes.at(-1).peak={crystal,id}
 }
 gridCache.clear();links.clear()
 for(const [x,z] of [[-28,-35],[-29,-31],[-18,-35],[-14,-36],[-26.8,-34],[-17,-33]]){
  const [u,v]=filon61(x,z);node(u,v+.17,3,'Briser le filon',()=>once('mine59:'+x,u,v,()=>{atelier60.xp(2);gained('Cristal',1+atelier60.tier(2))}),world48.filons72.find(t=>t.key==='mine59:'+x).g,1.34);nodes.at(-1).mine114=x
 }
 function pick(q){
  if(!available()||job||sitting)return q
  if(q?.log85||q?.label==='Mon bivouac')return q
  let best=null,score=Infinity
  for(const n of nodes){
   if(n.repos&&monde72.boisActif(n.repos))continue;if(n.arbre){let e=monde72.boisActif(n.arbre);n.label=!e?'Abattre l’arbre':e.bois?'Ramasser le bois':e.pousse?'Observer la pousse':'Replanter · 1 graine'}if(n.kind!==-1&&n.kind!==selected||n.obj&&!n.obj.visible)continue
   let d=dist(pos.x,pos.z,n.x,n.z)
   if(d>=n.r)continue
   if(n.kind===0&&(q||best?.kind===-1))continue
   if(n.kind===selected&&selected!==0)d-=1.1;if(n.kind===0)d+=2;if(d<score){score=d;best=n}
  }
  return best||q
 }


 function frame(dt){
  const on=!!available()
  chip.hidden=!on||!!job||!!sitting||document.body.classList.contains('more57')||!$('photo39')?.hidden&&!!$('photo39')
  if(!S.name)return
  for(const n of nodes){
   if(n.daily)n.obj.visible=S.cool[n.daily]!==day()+1
   if(n.peak){n.peak.crystal.visible=S.cool[n.peak.id]!==day()+1;n.peak.crystal.rotation.y=tick}
  }
  const dig65=guild65.book().dug?null:guild65.point()
  for(const a of gates){
   const weekly=dig65===a
   a.glint.visible=weekly||selected===2&&!S[a.id]
   if(a.glint.visible){a.glint.position.y=(weekly?1.5:1.04)+.11*Math.sin(tick*3);a.glint.rotation.y=tick*1.72}
   a.soil.visible=!S[a.id]||weekly;a.hole.visible=!weekly&&(!!S[a.id]||!!S[a.id+'open']);a.soil.position.x=a.hole.visible&&a.soil.visible?.66:0;a.soil.scale.setScalar(weekly?1.12:1)
  }
  if(on&&!sitting&&buddy.visible&&companion35.state==='idle'){
   const b=buddy.position
   for(const a of gates){
    if(dist(a.x,a.z,b.x,b.z)>.94||dist(a.x,a.z,pos.x,pos.z)>2.35)continue
    for(const angle of [1.32,-1.32,2.1,-2.1,0,3.14]){
     let t=Math.atan2(pos.x-a.x,pos.z-a.z)+angle
     let x=pos.x+Math.sin(t),z=pos.z+Math.cos(t)
     if(!free(x,z)||dist(x,z,a.x,a.z)<1.02||!direct52(b.x,b.z,x,z))continue
     let k=Math.min(1,dt*10)
     b.x+=(x-b.x)*k;b.z+=(z-b.z)*k;b.y=high(b.x,b.z)+.05
     break
    }
   }
  }
  grip.visible=on&&!sitting&&selected>0&&!job?.climb
  tools.forEach((g,i)=>g.visible=i===selected)
  if(first&&!tp){
   if(grip.parent!==scene)scene.add(grip)
   grip.position.set(.22,-.215,-.46).applyQuaternion(eye.quaternion).add(eye.position)
   grip.quaternion.copy(eye.quaternion);grip.rotateY(Math.PI);grip.scale.setScalar(.43)
  }else{
   if(grip.parent!==arm)arm.add(grip)
   grip.position.set(0,-.262,.055);grip.rotation.set(0,0,0);grip.scale.setScalar(1)
  }
  if(grip.visible){
   if(grip.parent===arm){grip.position.z=.107;grip.position.x=.056}
   grip.rotateX(selected===5?.12:selected===4?.57:.94)
  }
  particles.visible=drops.visible=false
  if(!job)return
  if(!on){cancel();return}
  let j=job;j.t+=dt
  if(j.climb){
   let u=clamp((j.t-.34)/1.69,0,1)-clamp((j.t-2.85)/1.45,0,1)
   const f=Math.min(1,j.t/.34,Math.max(0,(4.64-j.t)/.34))
   pos.copy(j.origin).lerp(new T.Vector3(j.x,j.y+j.h*u,j.z-.59*Math.max(0,u*6-5)),f)
   hero.rotation.y=Math.PI
   for(const l of hero.userData.limbs){
    l.arm.rotation.x=-2.24+.61*l.s*Math.sin(j.t*12)
    l.leg.rotation.x=-.52-.49*l.s*Math.sin(j.t*12)
   }
   if(j.t>=2.1&&S.cool[j.id]!==day()+1){S.cool[j.id]=day()+1;gained('Cristal');note(720,.23)}
   if(j.t>=4.64)cancel()
   return
  }
  const t=clamp(j.t/([.74,.94,1.08,.88,.94,1.34][j.i]||.89),0,1)
  const k=Math.sin(Math.PI*t),body=hero.userData.a,helper=hero.userData.limbs[0].arm
  const ease=(a,b)=>{let u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)}
  const wind=ease(0,.35),hit=ease(.35,.56),recover=ease(.61,1),reach=wind-recover,impact=hit-recover
  let lean=0,twist=0,lift=0,roll=0
  if(j.i===5){
   const pour=ease(0,.25)-ease(.77,1)
   lean=.145*pour;twist=-.185*pour;lift=1.27*pour;roll=-.87*pour
   drops.visible=t>.24&&t<.84
   for(let i=0;i<9;i++){
    let f=(j.t*1.94+i/9)%1
    put(drops,i,pos.x+(j.x-pos.x)*(.25+.48*f)+Math.sin(i)*.18,pos.y+.93*(1-f*f),pos.z+(j.z-pos.z)*(.25+.48*f)+Math.cos(i)*.18,.065,.132,.065)
   }
  }else if(j.i===1){
   // Coupe latérale, transfert du poids puis retour de la hache.
   twist=-.57*reach+1.01*impact;lean=.185*impact
   lift=1.96*reach-1.11*impact;roll=.52*reach-.77*impact
   arm.rotation.z=k*.85
  }else if(j.i===2){
   let scoop=ease(.53,.76)-ease(.77,1)
   lean=.65*reach-.38*scoop;lift=.94*reach-.5*impact+.91*scoop
   twist=-.21*reach+.62*scoop;roll=-.49*reach-.53*scoop
  }else if(j.i===3){
   lean=-.18*reach+.64*impact;lift=2.61*reach-2.21*impact;roll=-.28*reach
   arm.rotation.z=-.29*k
  }else{lean=.6*k;lift=.52*k;twist=.14*k}
  body.rotation.x=lean;body.rotation.y=twist
  arm.rotation.x=-lift;helper.rotation.x=j.i===2||j.i===3?-lift*.87:.29*k
  grip.rotateZ(roll)
  grip.rotateX(j.i===5?0:lift*.6)
  if(first&&!tp){
   let delta=new T.Vector3(-.14*impact+.04*twist,.06*lift-.13*impact,-.15*impact).applyQuaternion(eye.quaternion)
   grip.position.add(delta)
  }
  particles.visible=t>.54&&t<.94&&j.i>=1&&j.i<=3
  if(particles.visible){
   particles.material.color.set(['#ffcc6d','#deb37a','#9f6b40','#9be6ef'][j.i])
   for(let i=0;i<8;i++){
    let f=(t-.54)*2.5
    put(particles,i,j.x+Math.sin(i*2.4)*f*.66,high(j.x,j.z)+(j.i===1?.93:.22)+2.36*f*(1-f),j.z+Math.cos(i*2.4)*f*.61,.084,.063,.078,f*8,i)
   }
  }

  if(!j.hit&&t>=.56){j.hit=true;j.fn();note([540,165,240,680,510,390][j.i],.12,.03)}
  if(t===1)cancel()
 }
 function cancel(){
  if(job?.climb&&room<0)pos.copy(job.origin)
  job=null;stride(hero,0,0);arm.rotation.z=0;arm.rotation.x=0;hero.userData.limbs[0].arm.rotation.x=0;hero.userData.a.rotation.y=0;hero.userData.a.rotation.x=0;particles.visible=drops.visible=false
 }
 return {icon,frame,pick,wheel,nodes,equip,cook,gates,cancel,get outil(){return selected},get busy(){return !!job},get origin(){return job?.origin}}
})()

// Atelier des Deux Rives. Les prix et les demandes dépendent du jour de jeu.
const atelier60=(()=>{
 const jobs=['Bûcheronnage','Fouilles','Extraction','Pêche','Jardinage']
 const names=['Hache','Pelle','Pioche','Canne','Arrosoir']
 const thresholds=[0,20,60,130,220]
 const recipes=[
  ['Planche',{Bois:2},0],['Tisane',{Menthe:2},4],['Brochette',{Poisson:1,Morille:1},3],
  ['Amulette',{Cristal:2,Planche:1},1],['Potion',{Menthe:1,Carotte:1},4],['Cocon',{Planche:1,Cristal:1},2]
 ]
 Object.assign(supplies,{
  Planche:['#ffe0ab','Bois raboté pour les outils et les commandes.','<path fill="#ad6537" d="M4 28 44 6 59 16V35L20 58 4 47Z"/><path fill="#edb467" d="M4 28 44 6 59 16 19 39Z"/><path stroke="#79442d" stroke-width="3" d="M8 37 20 46 58 24M17 29 44 14"/>'],
  Tisane:['#d6edce','Infusion de menthe · +20 satiété. À vendre ou à boire.','<path fill="none" stroke="#438270" stroke-width="6" d="M42 25Q65 19 54 39L42 42"/><path fill="#59a18f" d="M6 20H48V44Q26 65 6 43Z"/><ellipse fill="#f3c665" cx="27" cy="21" rx="21" ry="7"/><path fill="#44854b" d="M29 22Q27 3 48 3Q44 20 29 22"/>'],
  Brochette:['#ffd4ae','Poisson aux morilles · +45 satiété.','<path stroke="#955637" stroke-width="5" d="M7 56 56 6"/><path stroke="#f4975b" stroke-width="16" d="M14 31 33 49M31 13 51 31"/><circle fill="#789443" cx="32" cy="31" r="8"/>'],
  Amulette:['#e1ddfa','Un bijou de cristal à livrer ou à vendre.','<path fill="none" stroke="#a97031" stroke-width="5" d="M8 5Q30 66 56 5"/><path fill="#1d9688" stroke="#edb250" stroke-width="4" d="M32 19 49 37 32 59 15 37Z"/><path fill="#c6fff7" d="M32 24 20 36 32 47Z"/>']
 })
 const base={Bois:2,Carotte:6,Poisson:9,Cristal:12,Menthe:4,Morille:5,Planche:6,Tisane:13,Brochette:21,Amulette:43}
 const requests=[
  ['Lise','Bois',4,0,'Des tuteurs pour mes tomates.'],['Noé','Poisson',2,3,'Pour le repas des pêcheurs.'],['Romane','Tisane',1,4,'Une infusion pour la terrasse.'],
  ['Éloi','Planche',2,0,'La barrière du verger a cédé.'],['Iris','Carotte',3,4,'Pour mes lapins du hameau.'],['Alba','Cristal',2,2,'Je décore une lanterne.'],
  ['Robin','Amulette',1,1,'Un cadeau pour ma sœur.'],['Malo','Brochette',1,3,'Le plat du jour au café.'],['Suzon','Morille',2,4,'Pour ma poêlée du soir.']
 ]
 function data(){
  const v=S.atelier60??={xp:[0,0,0,0,0],tier:[0,0,0,0,0],rep:0}
  if(v.day!==day()){v.day=day();v.done=[];v.debut=v.rep<3} // les trois premières livraisons ne demandent que des récoltes
  return v
 }
 function level(i){return thresholds.filter(x=>data().xp[i]>=x).length}
 function tier(i){return S.atelier60?.tier?.[i]||0}
 function xp(i,n=5){let l=level(i);data().xp[i]=Math.min(220,data().xp[i]+n);if(level(i)>l)note(820,.16,.03)}
 function price(k,date=day()){
  if(!Object.hasOwn(base,k))return fruits27.includes(k)?2:0
  let i=Object.keys(base).indexOf(k)
  return Math.round(base[k]*[1.2,.9,1,1.1,.8][(date+i*3)%5])+guild65.trade(k)
 }
 function orders(){
  const debut=data().debut
  return [0,1,2].map((j)=>{let [name,k,n,job,why]=requests[((debut?0:day()*2)+j*4)%requests.length]
   return {name,k,n,job,why,pay:price(k)*n+10+guild65.bonus(job)+Math.min(15,Math.floor(data().rep/3)*3)}
  })
 }
 function enough(cost){return Object.entries(cost).every(([k,n])=>(S.bag[k]||0)>=n)}
 function spend(cost){for(const [k,n] of Object.entries(cost))S.bag[k]-=n}
 function finish(text){save();barUpdate();return text}
 function deliver(i,d){
  if(day()!==d)return 'Une nouvelle journée commence.'
  const v=data(),o=orders()[i]
  if(v.done.includes(i))return 'Commande déjà livrée.'
  if(!enough({[o.k]:o.n}))return 'Il manque des ressources.'
  S.bag[o.k]-=o.n;v.done.push(i);v.rep++;bench60.mark65();guild65.book().orders++;guild65.thanks(o.name);S.money+=o.pay;xp(o.job,10)
  return finish(o.name+' · +'+o.pay+' pièces, +1 réputation, +10 XP')
 }
 function make(i){
  let [k,c,j]=recipes[i]
  if(!enough(c))return 'Il manque des ingrédients.'
  spend(c);guild65.book().craft++;S.bag[k]=(S.bag[k]||0)+1;S.crafted=true;xp(j,4);award()
  return finish(k+' fabriqué · +4 XP')
 }
 function improve(i){
  const t=tier(i),cost=parts(t)
  if(t>=3||t===2&&data().rep<6||level(i)<t+2||!enough(cost)||S.money<fee(t))return 'Conditions non remplies.'
  S.money-=fee(t);spend(cost);data().tier[i]++
  return finish(names[i]+' · rang '+(t+2)+' débloqué')
 }
 const parts=t=>({Planche:t+1,Cristal:t+1}),fee=t=>20+30*t
 function sell(k,d){
  if(d!==day())return 'Les cours ont changé.'
  if(!base[k]||!(S.bag[k]>0))return 'Stock épuisé.'
  S.bag[k]--;S.money+=price(k)
  return finish(k+' vendu · +'+price(k)+' pièces')
 }
 function consume(k){
  if(!['Tisane','Brochette'].includes(k)||!S.bag[k]||S.food>=100)return msg('Impossible pour le moment.')
  S.food=Math.min(100,S.food+(k==='Tisane'?20:45));S.bag[k]--;save();barUpdate();bag(k)
 }
 const detail=(i,t)=>['+'+t+' bois par coupe','+'+t*10+' pièces par trésor','+'+t+' cristal par filon · carrière plus rapide','+'+t*3+' pièces par prise','Croissance restante réduite de '+(40+15*t)+' %'][i]
 function open(tab=0,feedback=''){
  handlers=[]
  const v=data(),d=day()
  const button=(label,fn,ok=true)=>ok?btn(label,()=>{const scroll=$('panel').scrollTop;open(tab,fn());$('panel').scrollTop=scroll},'go60'):'<button disabled>'+label+'</button>'
  const row=(icon,title,sub,action)=>'<div class="line60"><i>'+icon+'</i><div><b>'+title+'</b><small>'+sub+'</small></div>'+action+'</div>'
  const need=c=>Object.entries(c).map(([k,n])=>k+' '+(S.bag[k]||0)+'/'+n).join(' · ')
  let content=''
  if(!tab)content=orders().map(({name,k,n,job,pay,why},i)=>row(supply(k),name+' · '+k+' × '+n+' <em>♥ '+guild65.rep(name)+'</em>',why+'<br>'+jobs[job]+' · En sac '+(S.bag[k]||0)+'/'+n+(v.done.includes(i)||enough({[k]:n})?'':' · '+pay+' 🪙'),v.done.includes(i)?'<strong>✓ Livrée</strong>':enough({[k]:n})?button('Livrer · '+pay+' 🪙',()=>deliver(i,d)):recipes.some(r=>r[0]===k)?btn('Fabriquer',()=>open(1),'aller114'):btn('En trouver',()=>mener114(k),'aller114'))).join('')
  if(tab===1)content=recipes.map(([k,c,j],i)=>row(supply(k),k+' <em>× '+(S.bag[k]||0)+'</em>',need(c)+'<br>'+jobs[j],button('Fabriquer',()=>make(i),enough(c)))).join('')
  if(tab===2)content=jobs.map((name,i)=>{
   let l=level(i),t=tier(i),next=thresholds[l]||220,start=thresholds[l-1]
   let bar='<progress max="'+Math.max(1,next-start)+'" value="'+(l===5?1:v.xp[i]-start)+'"></progress>'
   let info=t===3?'Rang maximal':(t===2?'Réputation '+v.rep+'/6 · ':'')+'Prochain rang · niv. '+(t+2)+' · '+need(parts(t))+'<br>'+detail(i,t+1)
   return row(tools59.icon(i+1),name+' · niv. '+l+' <em>'+v.xp[i]+'/'+next+' XP</em>',bar+names[i]+' · rang '+(t+1)+'<br>'+info,t===3?'<strong>★</strong>':button('Forger · '+fee(t)+' 🪙',()=>improve(i),l>=t+2&&(t<2||v.rep>=6)&&enough(parts(t))&&S.money>=fee(t)))
  }).join('')
  if(tab===3)content=Object.keys(base).map(k=>row(supply(k),k+' <em>× '+(S.bag[k]||0)+'</em>',(price(k)>base[k]?'▲ Forte demande':price(k)<base[k]?'▼ Prix bas':'Prix habituel')+' · Demain '+price(k,d+1)+' pièces',button('Vendre · '+price(k)+' 🪙',()=>sell(k,d),S.bag[k]>0))).join('')
  const tabs=['Commandes','Fabriquer','Métiers','Vendre'].map((n,i)=>btn(n,()=>open(i),i===tab?'sel60':'')).join('')
  show('','<div class="banner60"><i aria-hidden="true">'+tools59.icon(3)+'</i><small>DEUX RIVES　·　JOUR '+(d+1)+'</small><h2>Atelier de la vallée</h2><span>🪙 '+S.money+' pièces　 ★ Réputation '+v.rep+'</span></div><div class="tabs60">'+tabs+'</div><div class="links65">'+btn('Semaine',guild65.weekly)+btn('Forge de Maëlle',guild65.forge)+'</div><p role="status">'+(feedback||['Trois commandes par jour. Chaque livraison augmente ta réputation.','Les ingrédients sont prélevés dans ton sac.','Le rang IV demande le niveau 4 et 6 de réputation. Les médaillons de l’étal apparaissent à 3, 6 et 12 livraisons.','Les prix changent chaque matin, comme à la boutique.'][tab])+'</p>'+content,'atelier60')
 }
 return {open,tier,data,level,xp,make,sell,deliver,orders,improve,price,consume}
})()


// Établi sur le côté sud de la place, à l'écart de la liaison vers le lac.
const bench60=(()=>{
 const x=30.91,z=18.86,g=group(world,x,.045,z)
 for(let s of [-1,1]){
  for(let k of [-1,1])B(g,wood,s*.9,.42,k*.35,.142,.87,.15)
  B(g,wood,s*.97,1.14,-.38,.114,2.25,.134)
  B(g,'#e6b066',0,.85,s*.229,2.18,.16,.454)
  B(g,'#976041',0,.37,s*.36,1.92,.152,.09)
 }
 for(let j=0;j<4;j++)B(g,j%2?'#b27344':'#cd8c54',0,1.19+j*.24,-.41,2.01,.22,.102)
 for(let j=0;j<9;j++){
  const u=(j-4)*.26,c=j%2?'#ffcd68':'#216a5c'
  B(g,c,u,2.27,-.23,.264,.14,.93).rotation.x=.17
  O(g,c,u,2.12,.22,.279,.24,.14)
 }
 for(let s of [-1,1]){
  B(g,'#efbf7b',s*.54,1.52,-.27,.086,.81,.076).rotation.z=s*.31
  B(g,'#536474',s*.43,1.86,-.26,.48,.175,.11).rotation.z=s*.31
 }
 for(let j=0;j<3;j++)B(g,'#a86634',-.63,.987+j*.083,.08,.56,.076,.31).rotation.y=.14*j
 B(g,'#fef4d4',.02,.951,.11,.52,.039,.41)
 for(let j=0;j<3;j++)B(g,'#745231',.02,.979,j*.066,.34,.01,.017)
 C(g,'#546171',.67,1.06,.08,.44,.28,.44);B(g,'#75848d',.67,1.248,.08,.61,.144,.29)
 batch(g);block(x,z,2.12,.9);gridCache.clear();links.clear()
 const stars65=[-1,0,1].map((s,i)=>{
  let med=group(g,.51*s,2.056,.368)
  C(med,'#996238',0,0,0,.334,.066,.334).rotation.x=1.57
  C(med,'#ffde87',0,0,.047,.273,.048,.273).rotation.x=1.57
  B(med,'#8e4d27',0,0,.078,.117,.117,.027).rotation.z=.785
  batch(med);med.visible=false;return med
 })
 function mark65(){let n=S.atelier60?.rep||0;stars65.forEach((g,i)=>g.visible=n>=[3,6,12][i])}
 mark65()
 const q=item(x,z+1,'Atelier des Deux Rives',()=>atelier60.open(),g,1.34)
 q.mark65=mark65;q.site48=true;q.at48=[x,z]
 return q
})()

// Illustrations vectorielles utilisées aussi par l'atelier.
function art61(i){
 if(icones91.outils[i])return '<svg viewBox="0 0 80 80" aria-hidden="true" style="stroke:none">'+icones91.outils[i]+'</svg>'
 const wood='<path stroke="#63391f" stroke-width="10" d="M29 19V68"/><path stroke="#ce8140" stroke-width="6" d="M29 19V68"/><path stroke="#f8be68" stroke-width="2" d="M27 27V55"/><path stroke="#79442c" stroke-width="7" d="M29 59V67"/>'
 const images=[
 '<path fill="#edab6c" d="M28 64Q16 56 10 39Q8 31 16 32L23 40V18Q24 10 31 14L33 32V10Q39 2 43 12V32L46 14Q50 9 55 15L54 35 59 23Q68 19 67 29L62 50Q59 60 51 65Z"/><path d="M28 46Q39 42 45 49M24 39L31 43" fill="none" stroke="#ba6740"/><path fill="#32856c" d="M25 58 56 60 54 72 26 70Z"/><path stroke="#f2d077" d="M29 64 51 65"/><path fill="#74a753" d="M10 26Q3 13 13 8Q22 21 10 26Z"/>',
 '<g transform="rotate(32 40 40)">'+wood+'<path fill="#65929a" d="M13 15 34 14Q50 14 57 7L65 32Q53 42 40 34L34 28 13 27Z"/><path fill="#d4eeee" d="M55 10 64 32Q56 38 47 36L41 31Q56 31 55 10Z"/><path fill="#edb04d" d="M24 12H35V31H24Z"/><circle fill="#fff1ba" cx="29" cy="21" r="2"/></g>',
 '<g transform="translate(9 -1) rotate(34 30 40)">'+wood+'<path fill="#ec9942" d="M15 7H43L41 19 33 26H25L17 19Z"/><path fill="#fff2c7" d="M22 13H36L33 18H25Z"/><path fill="#5c8e90" d="M13 43H45V54Q45 67 29 74Q13 67 13 54Z"/><path fill="#bce2db" d="M14 48Q17 64 29 64Q41 64 44 48V55Q43 66 29 74Q14 66 14 55Z"/><path stroke="#3b6874" d="M29 46V59"/></g>',
 '<g transform="translate(10 1) rotate(38 30 40)">'+wood+'<path fill="#5a899c" d="M-5 34Q-1 7 28 9Q56 7 64 34Q41 19 28 23Q11 19 -5 34Z"/><path fill="none" stroke="#bce4e5" d="M3 23Q26 4 54 22"/><rect fill="#e4a247" x="22" y="7" width="13" height="19" rx="3"/></g>',
 '<path fill="none" stroke="#87633f" d="M48 9Q71 5 64 54"/><path stroke="#995130" stroke-width="7" d="M11 68 48 10"/><path stroke="#ffcd69" stroke-width="3" d="M18 57 48 10"/><path stroke="#3b615a" stroke-width="9" d="M10 68 21 52"/><circle fill="#439185" cx="31" cy="52" r="10"/><circle fill="#ffdc84" cx="31" cy="52" r="5"/><path d="M64 37V70"/><ellipse fill="#fff2d6" cx="64" cy="53" rx="7" ry="11"/><path fill="#e4593f" d="M57 53Q59 32 71 50L71 53Z"/>',
 '<path fill="none" stroke="#246054" stroke-width="8" d="M21 57Q-3 50 9 33Q12 30 21 32M21 32Q19 3 35 8Q47 11 45 32"/><path fill="#489d88" d="M18 25H48V44L64 25 72 32 47 59V66H18Z"/><path fill="#a2d8af" d="M19 26H47V32H19Z"/><path stroke="#e8e7a9" d="M24 37V59"/><path fill="#f3ae4c" d="M58 25 66 17 78 28 70 36Z"/><path fill="#fae39a" d="M30 46 36 39 42 46 36 54Z"/>']
 return '<svg viewBox="0 0 80 80" aria-hidden="true"><g stroke="#443c2e" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+images[i]+'</g></svg>'
}
function roue61(selected,labels,hints,equip){
 const rank=i=>i?'Rang '+(1+atelier60.tier(i-1)):'Sans outil'
 const dial=labels.map((n,i)=>{
  const angle=i*Math.PI/3
  return '<button data-tool="'+i+'" style="--x:'+(50+35.5*Math.sin(angle))+'%;--y:'+(50-35.5*Math.cos(angle))+'%" aria-pressed="'+(i===selected)+'" aria-label="'+n+' · '+rank(i)+'">'+art61(i)+'<span>'+n+'</span>'+(i===selected?'<b>✓</b>':'')+'</button>'
 }).join('')
 let studs='<svg class="rim61" viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="143" fill="none" stroke="#ae7742" stroke-width="18"/><circle cx="200" cy="200" r="143" fill="none" stroke="#ffce78" stroke-width="12"/><circle cx="200" cy="200" r="143" fill="none" stroke="#885836" stroke-width="5"/>'
 for(let i=0;i<6;i++)studs+='<g transform="rotate('+(i*60+30)+' 200 200)"><path fill="#acd794" d="M200 45Q180 42 180 24Q198 26 200 45M202 45Q201 27 218 30Q217 42 202 45Z"/><path fill="#ffde88" stroke="#946335" stroke-width="2" d="M200 44 210 57 200 70 190 57Z"/></g>'
 show('','<section id="dial59">'+studs+'</svg><div class="hub61"><small id="rank61"></small><b id="name61"></b></div>'+dial+'</section><section class="desc61"><small>ÉQUIPEMENT</small><h2>Mes outils</h2><p id="tip59"></p><div>Choisis un outil, puis approche-toi de ta cible.</div></section>','ring59')
 const buttons=Array.from($('dial59').querySelectorAll('button'))
 function preview(i){$('rank61').textContent=rank(i);$('name61').textContent=labels[i];$('tip59').textContent=hints[i]}
 buttons.forEach((b,i)=>{
  b.onfocus=b.onmouseenter=()=>preview(i)
  b.onclick=()=>{equip(i);closeUI();msg(hints[i]);nearby()}
  b.onkeydown=e=>{
   let d=['ArrowRight','ArrowDown'].includes(e.key)?1:['ArrowLeft','ArrowUp'].includes(e.key)?-1:0
   if(d){e.preventDefault();buttons[(i+6+d)%6].focus()}
  }
 })
 $('dial59').onmouseleave=()=>preview(selected)
 $('close').setAttribute('aria-label','Fermer les outils')
 buttons[selected].focus({preventScroll:true})
}


// Journal, cycle des demandes et reprise des sauvegardes de la vallée.
const pistes61={
 Baies:'Cherche les buissons à fruits ou secoue un arbre. Toutes les variétés de baies comptent.',
 Bois:'Avec la hache, coupe des branches au verger ou abats un arbre dans la Forêt des murmures. Tu peux aussi ramasser les bûches.',
 Poisson:'Lance ta ligne sur le ponton du village ou sur un ponton du lac. Ferre quand le bouchon plonge.',
 Carotte:'Sème une graine de carotte au potager à l’ouest du village. Arrose-la pour accélérer la pousse.',
 Cristal:'Utilise la pioche sur les filons colorés autour de la carrière, au nord-ouest.'
}
function demain61(){
 S.qday??={};S.qn??={}
 for(let i in S.quests){
  if(S.quests[i]!==2||S.qday[i]===day())continue
  if(+i===0&&S.guide)S.guideLise=true
  S.qn[i]=(S.qn[i]||0)+1
  delete S.quests[i];delete S.qday[i]
 }
 delete S.qstate
}
function cherche61(i){
 let w=residents31.find(v=>v.i===i)
 if(!w||!w.obj.visible)return msg(jobs[i][0]+' est chez soi. Reviens à partir de 6 h.')
 closeUI();if(room>=0)leave();go(w.x,w.z,w)
}
function journal61(tab=S.guide?0:3){
 handlers=[];renewQuests();variants()
 const d=daily(),guide=step23()
 const tabs=[['Aventure',3],['Habitants',0],['Défis',1],['Succès',2]].map(([l,i])=>btn(l+(i===3&&chapitre92()?.pret?' ●':''),()=>journal61(i),i===tab?'sel60':'')).join('')
 const line=(art,title,detail,cta)=>'<div class="line60"><i>'+art+'</i><div><b>'+title+'</b><small>'+detail+'</small></div>'+cta+'</div>'
 let body=''
 if(tab===3){
  let q=chapitre92()
  body=chapitres92.map(([nom,but,,objets,pieces,lieu],i)=>{
   let fait=!q||i<q.i,ici=q?.i===i
   if(!fait&&!ici&&i>(q?.i||0)+2)return ''
   let gain=pieces+' pièces · '+Object.entries(objets).map(([k,n])=>n+' × '+k).join(' · ')
   return '<div class="chap92 '+(fait?'fait92':ici?'ici92':'')+'"><i>'+(fait?'✓':i+1)+'</i><div><b>'+(fait||ici?nom:'Chapitre à venir')+'</b>'+(ici?'<small>'+but+'</small><progress value="'+q.v+'" max="'+q.t+'"></progress><small>'+q.v+' / '+q.t+' · Récompense : '+gain+'</small>':fait?'':'<small>Termine le chapitre en cours pour le découvrir.</small>')+'</div>'+(ici?(q.pret?btn('Recevoir',recompense92,'green'):lieu!=null||i===1||i===5||i===6?btn('Y aller',()=>{closeUI();aller114()},'go60'):''):'')+'</div>'
  }).join('')+(q?'':'<p>Tu as terminé toute l’aventure. La vallée te doit beaucoup, gardien !</p>')
 }else if(!tab){
  if(S.guide&&etape93()<5)body+=line(tools59.icon(0),'Première journée · '+(etape93()+1)+' / 5',etapes93[etape93()][1],btn('M’y emmener',()=>{closeUI();but93()?.action()},'go60'))
  if(S.search56===day()&&S.treat56!==day()&&S.clock%1440<1320){
   const found=S.found56===day(),q=found?village56.chair:village56.catItem
   body+=line(supply('Menthe'),'Le goûter de Romane',found?'Retourne au café avant 22 h.':'Cherche Biscotte à gauche de l’étal rouge avant 22 h.',btn('Y aller',()=>{closeUI();if(room>=0)leave();go(q.x,q.z)},'go60'))
  }
  const priority=i=>S.quests[i]===1?(S.suivi73===i?-1:0):S.quests[i]===2?2:1
  for(const i of jobs.map((j,i)=>i).sort((a,b)=>priority(a)-priority(b))){
   const [name,k,n,txt]=jobs[i],q=S.quests[i],owns=count27(k),sleep=!residents31.find(w=>w.i===i)?.obj.visible
   let state=q===2?'Merci pour ton aide ! Nouvelle demande demain.':(q?'En cours · ':'')+k+' '+Math.min(owns,n)+'/'+n+' · '+reward23(k,n)+' pièces<br>'+txt
   if(q===1)state+='<br>'+(owns>=n?'✓ Tout est prêt pour la livraison.':pistes61[k])
   if(q!==2)state+='<progress class="quest73" aria-label="Quantité réunie" value="'+Math.min(owns,n)+'" max="'+n+'"></progress>'
   if(q===1)state+=btn(S.suivi73===i?'★ Suivie · détacher':'☆ Épingler',()=>{S.suivi73=S.suivi73===i?null:i;save();journal61()},'suivre73 '+(S.suivi73===i?'suivie73':''))
   const action=q===2?'<strong>✓ Fait</strong>':sleep?btn('Horaires',()=>timetable(i,true)):btn(q===1&&owns>=n?'Aller livrer':'Y aller',()=>cherche61(i),'go60')
   body+=line(supply(k==='Baies'?fruits27[0]:k),name+' <em>♥ '+(S.friends[i]||0)+'</em>',state+(sleep&&q!==2?'<br>Chez soi jusqu’à 6 h.':''),action)
  }
 }else if(tab===1){
  if(S.guide)body='<p>Termine ta première journée pour ouvrir les défis. Tes progrès sont déjà comptés.</p>'
  else body=goals.map(([k,n,t],j)=>{
   let v=clamp((S[k]||0)-d.base[k],0,t)
   return line({fished:tools59.icon(4),wins:portrait(S.team[0],38),shaken:supply(fruits27[0]),caught:supply('Cocon'),grown:supply('Carotte'),trouves96:embleme96(season())}[k],n,v+' / '+t+' · 30 pièces<progress value="'+v+'" max="'+t+'"></progress>',d.done[k]?'<strong>✓ Reçu</strong>':v<t?'':btn('Récupérer',()=>{
    if(d.day===day()&&!d.done[k]&&S[k]-d.base[k]>=t){d.done[k]=1;S.money+=30;save();barUpdate()}
    journal61(1)
   },'go60'))
  }).join('')
 }else{
  const tips=['Capture une créature avec un cocon','Attrape un poisson','Récolte une carotte','Fabrique un objet','Remporte le défi du champion','Observe 10 espèces différentes','Réunis 5 compagnons dans ton équipe','Atteins 50 d’amitié avec un habitant','Pêche 20 poissons','Capture 15 créatures','Récolte 25 carottes','Gagne 25 combats','Capture une créature brillante ✨','Fais évoluer un compagnon','Bats les quatre gardiens de sanctuaire','Livre 10 commandes','Possède 1 000 pièces','Observe 40 espèces']
  body=award().map(([n,v],i)=>line('<span class="star61">'+(v?'★':'☆')+'</span>',n,tips[i],v?'<strong>✓ Reçu</strong>':'20 🪙')).join('')
 }
 show('','<div class="banner60"><small>JOUR '+(day()+1)+'　·　'+seasons[season()].toUpperCase()+'</small><h2>Carnet de quêtes</h2><span>'+jobs.filter((_,i)=>S.quests[i]===1).length+' en cours　·　'+jobs.filter((_,i)=>S.quests[i]===2).length+' terminées aujourd’hui</span></div><div class="tabs60 tabs61">'+tabs+'</div><div class="sub61">'+btn('Semaine',guild65.weekly)+btn('Commandes',()=>atelier60.open())+btn('Album de pêche',trail45.album)+'</div>'+(cloud25.online&&!S.hidden29&&S.quests&&Object.values(S.quests).includes(1)?'<p>Les amis pourront te rejoindre après la livraison de tes quêtes en cours.</p>':'')+body,'atelier60 journal61')
}
journal=journal61
// Les anciennes parties peuvent reprendre sur un élément ajouté depuis la dernière visite.
function reposition61(){
 if(!S.name||room>=0||free(pos.x,pos.z))return
 for(let j=1;j<=640;j++){
  const r=.18*Math.sqrt(j),x=pos.x+Math.cos(j*2.4)*r,z=pos.z+Math.sin(j*2.4)*r
  if(free(x,z)&&isle18(x,z)===isle18(pos.x,pos.z)){
   pos.set(x,high(x,z),z);buddy.position.copy(pos);return
  }
 }
}
reposition61()

function filon61(x,z){
 if(x===-28)return [-29.83,-29.44]
 if(x===-18)return [-17.79,-31.45]
 return [x+.54,z+1.53]
}
function glyph61(el,title,path){
 el.title=title;el.classList.add('glyph61');el.setAttribute('aria-label',title)
 el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>'
}
function son61(){glyph61($('sound'),mute?'Activer le son':'Couper le son','<path d="M3 9H7L12 5V19L7 15H3Z"/>'+(mute?'<path d="M16 9L22 15M22 9L16 15"/>':'<path d="M16 8Q20 12 16 16M19 5Q26 12 19 19"/>'))}
son61()
glyph61(document.querySelector('header [onclick="settings()"]'),'Paramètres','<path d="M3 6H8M13 6H21M3 17H13M18 17H21"/><circle cx="10" cy="6" r="2.6"/><circle cx="16" cy="17" r="2.6"/>')
glyph61(document.querySelector('header [onclick="help()"]'),'Aide','<circle cx="12" cy="12" r="10"/><path d="M9 9C9 4 18 6 14 11L12 13V14M12 17v.2"/>')
$('prompt').setAttribute('role','button');$('prompt').tabIndex=0
$('prompt').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();$('prompt').click()}}
$('toast').setAttribute('role','status')


function guide61(){
 const touch=touch24
 handlers=[]
 const tips=[
 [0,'En balade',touch?'Pousse le joystick pour avancer, davantage pour courir. Dans les vues rapprochées, glisse un deuxième doigt pour tourner la caméra. Touche le nom de l’action pour interagir.':'Déplace-toi avec ZQSD ou clique au sol. Maintiens Maj pour courir. E pour interagir, Espace pour sauter, V pour changer de vue.'],
 [1,'Tes premiers outils',(touch?'Touche Outils':'Appuie sur O')+' pour choisir un outil. Coupe une branche dans le verger, fouille une butte dorée ou arrose le potager à l’ouest.'],
 [4,'Pour commencer','Parle à Lise. Les baies de toutes les couleurs comptent pour sa confiture. Va ensuite pêcher sur le ponton du village. Le carnet de quêtes te guide.'],
 [3,'Le marché','Au nord du grand lac, l’atelier des Deux Rives propose trois commandes par jour. Tu peux aussi l’ouvrir depuis le sac.'],
 [2,'Les créatures','Approche une créature, affaiblis-la et lance un cocon. Au centre de soins, tu peux remettre ton équipe sur pied.'],
 [5,'Partir plus loin',touch?'Ouvre Menu pour accéder au sac, à la carte et au planeur. Touche la mini-carte pour choisir une destination.':'Les touches 1 à 5 ouvrent tes menus, la même touche les referme. 6 réunit vélo, planeur et montgolfière. Échap ouvre le menu du jeu : photo, vue, émotions, son et paramètres.']
 ]
 show('','<div class="banner60"><small>GUIDE DE LA VALLÉE</small><h2 id="hello"></h2></div>'+tips.map(([i,t,l],j)=>'<details class="tip61" '+(j===0?'open':'')+'><summary>'+art61(i)+t+'</summary><p>'+l+'</p></details>').join('')+'<div class="explore61">'+btn('Explorer',closeUI,'green')+btn('💬 Donner mon avis',()=>avis110.ouvrir())+'</div>','atelier60 guide61')
 $('hello').textContent='Bienvenue, '+S.name+' !'
}

const valley66=(()=>{
 const r=seed50(666144),plants=group(world),banks=group(world),lamps=group(world)
 const glass=new T.MeshBasicMaterial({color:'#fff4bb'})
 const lights=[],pools=[],slope=new T.Vector3(),spots=[]
 const glow=document.createElement('canvas');glow.width=glow.height=128
 const ctx=glow.getContext('2d'),g=ctx.createRadialGradient(64,64,1,64,64,64)
 for(let [d,c] of [[0,'#ffecacff'],[.2,'#ffd486c9'],[.57,'#ffb54d50'],[1,'#ffbd6500']])g.addColorStop(d,c)
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(glow);tex.colorSpace=T.SRGBColorSpace
 const side=new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending})
 const pool=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-1})
 function lantern(x,y,z,rz,scale=1){
  const u=group(lamps,x,y,z);u.rotation.y=rz;u.scale.setScalar(scale)
  B(u,'#4e3935',0,.17,-.135,.078,.426,.073);B(u,'#4e3935',0,.34,-.03,.095,.073,.29)
  C(u,glass,0,0,.06,.244,.344,.244)
  for(let sign of [-1,1]){
   C(u,'#533d34',0,sign*.182,.06,.315,.063,.315)
   B(u,'#67473b',sign*.106,0,.131,.027,.325,.035)
  }
  K(u,'#385451',0,.248,.06,.414,.145,.414)
  let a=new T.Sprite(side);a.position.set(x+Math.sin(rz)*.21,y,z+Math.cos(rz)*.21);a.scale.setScalar(1.42*scale);world.add(a);lights.push(a)
 }
 function porch(root,i){
  const a=group(lamps);a.position.copy(root.position);a.rotation.copy(root.rotation)
  const sign=i===0?-1:1,angle=root.rotation.y
  let v=new T.Vector3(.897*sign,1.93,2.184).applyAxisAngle(new T.Vector3(0,1,0),angle).add(root.position)
  if(i!==0&&i!==8)lantern(v.x,v.y,v.z,angle,.93)
  if(i!==8&&i!==0){
   for(let s of [-1,1]){
    B(a,'#865237',.687*s,1.04,1.996,.099,1.99,.138)
    B(a,'#c89556',.69*s,.249,2.015,.169,.38,.195)
   }
   B(a,'#865237',0,2.015,1.982,1.54,.133,.154)
   B(a,'#694137',0,.173,2.311,1.21,.022,.437)
   for(let k=-3;k<=3;k++)B(a,'#f1bc72',k*.145,.188,2.311,.038,.015,.331)
  }
  let light=new T.Mesh(new T.PlaneGeometry(3.35,2.29,8,6),pool)
  let points=light.geometry.attributes.position
  for(let j=0;j<points.count;j++){
   let x=points.getX(j),z=-points.getY(j)+2.96
   let u=a.position.x+Math.cos(angle)*x+Math.sin(angle)*z,w=a.position.z+Math.cos(angle)*z-Math.sin(angle)*x
   points.setXYZ(j,u,Math.max(a.position.y-.012,high(u,w))+.047,w)
  }
  world.add(light);pools.push(light)
 }
 for(let [j,[x,z]] of cottages48.entries()){
  enclos66(x,z,j%2?1:-1,j)
  porch(world48.houses[j],j+11)
 }
 fronts.slice(0,11).forEach(porch)
 gridCache.clear();links.clear()
 // Des couronnes de fougères basses laissent libres les petits sentiers.
 function fern(p,x,y,z,h){
  const phase=r()*6
  for(let i=0;i<7;i++){
   let a=phase+i*.899,w=h*(.52+.4*r())
   let b=L(p,i%3===0?'#99c95b':i%2?'#50844a':'#357958',x+.31*w*Math.sin(a),y+.24*w,z+.31*w*Math.cos(a),.21*w,.101*w,.973*w)
   b.rotation.order='YXZ';b.rotation.y=a;b.rotation.x=.39+.36*r()
  }
 }
 for(let [x,z] of world48.timber59){
  if(x>=-9||z<=21)continue
  for(let j=0;j<5;j++){
   let a=j*1.257+x,u=Math.sin(a),v=Math.cos(a)
   const root=L(plants,'#805136',x+.25*u,.132,z+.25*v,.224,.24,.714)
   root.rotation.y=a
   if(j%2===0)L(plants,'#6a993d',x+u*.323,.216,z+v*.323,.244,.123,.295)
  }
 }
 let count=0
 for(let j=0;j<660;j++){
  const x=-30+20*r(),z=22.7+18*r()
  if(!free(x,z)||!verge49(x,z,.49)||!clearLane30(x,z,.36,.33,.13)||tools59.nodes.some(n=>dist(n.x,n.z,x,z)<.86)||items.some(a=>dist(a.x,a.z,x,z)<1.17))continue
  count++
  if(j%4===0){
   L(plants,'#687976',x,.162,z,.835,.42,.624)
   L(plants,'#75a543',x-.03,.317,z,.719,.206,.541)
   if(j%8===0)fern(plants,x+.22,.31,z,.43)
  }else if(j%4===1){
   for(let n=0;n<3;n++){
    let h=.17+r()*.21,u=x+.13*n,v=z+n%2*.18
    C(plants,'#ffedd2',u,.043+h/2,v,.093,h,.095)
    O(plants,n===1?'#e8994e':'#c75036',u,h+.044,v,.31,.215,.296)
    for(let k=0;k<3;k++)L(plants,'#ffecd0',u+.075*Math.sin(k*2),h+.131,v+.076*Math.cos(k*2),.047,.031,.048)
   }
  }else fern(plants,x,.03,z,.55+r()*.34)
 }
 for(let s of [-1,1])for(let n=0;n<95;n++){
  let z=-16.95+r()*29.04
  if(bridges.some(k=>Math.abs(k-z)<1.72))continue
  let x=stream(z)+s*(1.015+.31*r()),w=.097+.28*r()
  L(banks,n%3?'#98ab90':'#c2af93',x,.02,z,w,w*.69,w*1.25)
  if(n%7===0)fern(banks,x+s*.21,groundY(x+s*.21,z),z,.43)
 }
 for(let s of [-1,1])for(let n=0;n<15;n++){
  let x=fxWater+s*(1.28+.58*r()),y=1.7+r()*1.55,z=-18.56+r()*.37
  for(let j=0;j<4;j++)L(banks,j%2?'#578e45':'#83b753',x+.049*Math.sin(j),y-.143*j,z,.156,.226,.139)
 }
 for(let n=0;n<48;n++){
  const z=-16+r()*27
  if(bridges.some(k=>Math.abs(k-z)<1.5))continue
  const x=stream(z)+(n%2?1:-1)*(.78+.14*r())
  spots.push([x,z])
 }
 batch54(plants,12);batch54(banks,14);batch(lamps)
 for(let m of [...plants.children,...banks.children])m.castShadow=false
 let rings=new T.InstancedMesh(new T.RingGeometry(.83,1,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,opacity:.58,color:'#e2ffff',depthWrite:false}),spots.length+8)
 const M=new T.Matrix4();rings.frustumCulled=false;world.add(rings)
 function frame(){
  let h=(S.clock%1440)/60,night=clamp(Math.max(6.7-h,h-17.5)/1.69,0,1)
  let far=first?24:Math.max(14,zoom*2)
  let light=night>.01&&opts.fx!==false
  glass.color.set(night>.15?'#fff09a':'#ffc566')
  pool.opacity=.57*night;side.opacity=.51*night
  for(let a of lights)a.visible=light&&dist(a.position.x,a.position.z,pos.x,pos.z)<far
  for(let i=0;i<pools.length;i++){
   let u=i<4?world48.houses[i]:fronts[i-4]
   pools[i].visible=light&&dist(u.position.x,u.position.z,pos.x,pos.z)<far
  }
  let n=0
  rings.visible=!eco63()&&opts.fx!==false&&Math.abs(pos.x-stream(pos.z))<far
  if(rings.visible){
   for(let i=0;i<spots.length+8;i++){
    let near=i<8,[x,z]=near?[fxWater+Math.sin(i*12)*.97,-17.32+.25*Math.cos(i*13)]:spots[i-8]
    if(dist(x,z,pos.x,pos.z)>far)continue
    let t=(tick*(near?.79:.48)+i*.719)%1,k=(near?.23:.09)+t*(near?.57:.21)
    if(t>.85||t<.08)continue
    M.makeScale(k,1,k*(near?.58:1)).setPosition(x,.047,z+t*.42)
    rings.setMatrixAt(n++,M)
   }
   rings.count=n;rings.instanceMatrix.needsUpdate=true
  }
 }
 return {frame,count,lights,plants}
})()

// Nom, évolution, robe, marques, habitat, x, z, condition.
function list68(){return [
 ['Tisonnet','Braseloup','#ffac75','#943e41','Verger du nord · jour',-11,-9,1],
 ['Perlume','Opalune','#93dcff','#5b55a5','Cascade · nuit',7,-13,2],
 ['Fougri','Sylvécureuil','#bdd96b','#47754c','Sous-bois du sud-ouest',-19,28,0],
 ['Caramèche','Caramagma','#ffcb7a','#a25228','Ruines du soleil · jour',3,31,1],
 ['Nébulle','Nébéluga','#a3eede','#40799f','Lac · pluie',18,24,3],
 ['Pistachelle','Pistachêne','#91db8a','#576934','Potager · jour',-14,6,1],
 ['Flammillon','Soléoptère','#ff9588','#af4543','Clairière du sud · nuit',-13,19,2],
 ['Friselis','Cristaline','#c1efff','#657fd3','Pics de givre',-3,-32,0],
 ['Moussinet','Moussours','#9bd7a6','#296453','Bois des lanternes · pluie',-36,4,3],
 ['Rubichou','Rubisard','#ff858e','#97375b','Col de la carrière',-24,-26,0],
 ['Pluvette','Oragelle','#a496e8','#464884','Ferme · pluie',-16,9,3],
 ['Lunaflore','Lunaverne','#d3c4ff','#68568c','Bois des lanternes · nuit',-35,3,2],
 ['Sablutin','Dunardent','#f7c67d','#bd5835','Port Corail · jour',37,2,1],
 ['Azurille','Azurécif','#69ceec','#355f9c','Port Corail',38,3,0],
 ['Tréflune','Astréflore','#a9dc90','#48755c','Sous-bois du sud-ouest · nuit',-18,29,2]
]}
function social68(w,d){
 if(d<2||Math.sin(tick*.53+Math.floor(w.X/6))<.15)return null
 let v=walkers.find(v=>v!==w&&!v.npc&&v.obj.visible&&dist(v.x,v.z,w.x,w.z)<2.9)
 if(!v)return null
 let x=v.x-w.x,z=v.z-w.z,l=Math.hypot(x,z),k=l>1.46?.62:l<1.12?-.32:0
 return [x*k,z*k,Math.atan2(x,z)]
}

const species68=list68();species68.forEach((v,j)=>spawn(j+25,v[5],v[6]))

function ferme69(){return field37().pre69??={bêtes:[null,null,null,null],stock:Array(7).fill(0)}}
function prairie69(tab,tile,timer,again){
 const f=ferme69(),a=f.bêtes,q=f.stock
 const produits=['Lait','Laine','Duvet','Miel','Fromage','Confiture','Écharpe'],icons=['🥛','🧶','🪶','🍯','🧀','🫙','🧣']
 if(tab===3)return '<div class="ferme69">'+['Vache','Mouton','Lapin','Ruche'].map((n,i)=>{
  let cost=[48,38,22,32][i],end=a[i],ready=end&&S.clock>=end,food=i===2?'Carotte':'Graine'
  return tile(['🐄','🐑','🐇','🐝'][i],n+' · '+produits[i],end==null?(i===3?'Installer':'Adopter')+' · '+cost+' pièces':!end?(i===3?'Semer des fleurs':'Nourrir')+' · 1 '+food:ready?'Collecter × 2':timer(end),()=>{
   if(end==null){if(S.money<cost)return farm37(tab,'Il manque '+(cost-S.money)+' pièces.');S.money-=cost;a[i]=0;return again(n+' à la ferme !')}
   if(!end){if(!S.bag[food])return farm37(tab,'Il te faut une '+food.toLowerCase()+'.');S.bag[food]--;a[i]=S.clock+[210,195,120,240][i];return again('Production lancée. Reviens après une promenade.')}
   if(S.clock<end)return farm37(tab)
   a[i]=0;q[i]+=2;atelier60.xp(4);again('+2 · '+produits[i])
  },ready?'ripe37':'')
 }).join('')+'</div><small>Les animaux et la ruche se trouvent près du poulailler de ta maison.</small>'
 const fruits=field37().stock,recettes=['2 laits','2 fruits du verger + 1 miel','1 laine + 1 duvet']
 let html=tab===4?'<div class="plots37">'+recettes.map((label,j)=>tile(icons[j+4],produits[j+4],label,()=>{
  if([q[0]<2,fruits[3]+fruits[4]<2||!q[3],!q[1]||!q[2]][j])return farm37(tab,'Ingrédients manquants · '+label)
  if(j===0)q[0]-=2
  if(j===1){q[3]--;for(let k=0;k<2;k++)fruits[fruits[3]?3:4]--}
  if(j===2){q[1]--;q[2]--}
  q[j+4]++;atelier60.xp(4);again(produits[j+4]+' · fabrication terminée')
 })).join('')+'</div><small>Fruits du verger · '+(fruits[3]+fruits[4])+'</small>':''
 return html+'<div class="plots37">'+produits.map((n,j)=>{
  let prix=[10,11,8,16,32,55,33][j]
  return tile(icons[j],n+' × '+q[j],tab===2?'Vendre · '+prix+' pièces':'Au marché →',()=>{
   if(tab!==2)return farm37(2)
   if(!q[j])return farm37(2,'Stock épuisé.')
   q[j]--;S.money+=prix;again(n+' vendu · +'+prix+' pièces')
  },q[j]?'ripe37':'')
 }).join('')+'</div>'
}
function troupeau69(p){
 ferme69().bêtes.forEach((v,j)=>{
 if(v==null)return
 let a=group(p,...[[3.89,.01,2.55],[6.18,.01,2.63],[3.86,.01,1.31],[3.88,.01,.34]][j])
 a.rotation.y=j%2?-.23:-.16
 if(j===3){for(let i=0;i<5;i++)B(a,i%2?gold:'#d58139',0,.17+i*.15,0,.62,.155,.61)
 B(a,dark,0,.27,.31,.29,.12,.02);K(a,'#386e66',0,.98,0,.96,.32,.96);return}
 let c=['#fff3d4','#fffcf1','#c78c66'][j],k=['#693b2c','#6a5050','#ffe2d9'][j]
 a.scale.setScalar([.82,.70,.53][j])
 O(a,c,0,.6,0,.95,.86,1.3);O(a,j===1?k:c,0,.91,.56,.78,.76,.67)
 for(let s of [-1,1]){
 for(let l of [-1,1])C(a,k,s*.25,.24,l*.35,.19,.46,.19)
 O(a,k,s*.32,1.16,.5,.21,j===2?.8:.32,.22).rotation.z=-s*.49
 O(a,dark,s*.17,.97,.85,.091,.119,.079)
 if(j===0){O(a,k,s*.41,.69,-.02,.16,.51,.46);K(a,cream,s*.23,1.31,.53,.17,.36,.15)}
 if(j===1)for(let l=0;l<3;l++)O(a,c,s*.31,.77,l*.32-.4,.55,.57,.53)
 }
 O(a,'#eea38d',0,.79,.875,j?.19:.54,j?.13:.31,.16)
 })
}

// Accumulation sur les touffes existantes et impacts de pluie sur les flaques.
const ciel70=(()=>{
 const neige=inst(low,'#effaff',220),ondes=inst(new T.RingGeometry(.435,.5,20).rotateX(-Math.PI/2),'#defaff',32,.59)
 let hiver=false
 function frame(){
  let actif=opts.fx!==false&&room<0&&!intro
  neige.visible=actif&&season()===3
  if(neige.visible&&!hiver){
   let i=0
   for(let j=0;j<tufts.length;j+=5){
    let {x,y,z}=tufts[j]
    if(!free(x,z)||Math.abs(high(x+.23,z)-y)>.11)continue
    put(neige,i++,x,y+.018,z,.61+j%7*.09,.109,.42+j%3*.15,0,j)
   }
   neige.count=i;hiver=true
  }
  ondes.visible=actif&&puddles.visible&&S.sky===2
  if(!ondes.visible)return
  let i=0
  for(let [x,z,w,h] of wetSpots){
   if(dist(x,z,pos.x,pos.z)>(eco63()?6:14))continue
   let f=(tick*1.67+i*.317)%1,r=.075+.5*f
   put(ondes,i++,x+w*.1*Math.sin(i),high(x,z)+.049,z+h*.11*Math.cos(i),w*r,1,h*r)
   if(i>=32)break
  }
  ondes.count=i
 }
 return {frame}
})()
function maison70(a,i,s,roof){
 // Encadrements différents pour les boutiques, logements et bâtiments publics.
 for(let v of [-1,1])B(a,wood,s*2.675,1.52,v*.57,.10,1.35,.098)
 B(a,wood,s*2.68,.91,0,.24,.14,1.34)
 if([0,2,3,7,9,10].includes(i)){
  B(a,'#9b5836',s*2.75,.98,0,.34,.25,1.23)
  for(let n=-2;n<=2;n++){
   O(a,leaf,s*2.81,1.12,n*.225,.26,.26,.28)
   O(a,n%2?gold:cream,s*2.91,1.2,n*.225,.144,.16,.16)
  }
 }else{
  B(a,roof,s*2.78,2.25,0,.54,.11,1.57).rotation.z=-s*.23
  for(let n of [-1,1])B(a,wood,s*2.74,2.105,n*.54,.36,.076,.085).rotation.z=s*.56
 }
}
function terrain70(a,id,accent,deep,pad,glow){
 for(let s of [-1,1]){
  for(let j=0;j<24;j++){
   let t=j*Math.PI/12
   B(a,j%6?deep:accent,2*s+1.67*Math.sin(t),.118,-s*.59+1.36*Math.cos(t),j%6?.155:.24,.024,j%6?.043:.16).rotation.y=t+.785*(j%6===0)
  }
  for(let j=0;j<3;j++){
   let x=s*(2.8+j*.9),z=-4.92-j*.21
   if(id===2||id===5){
    K(a,j===1?glow:pad,x,1.37,z,1.06,3.8+j*.43,1.02).rotation.z=-s*.29
   }else{
    C(a,deep,x,1.85,z,.135,3.7,.135)
    K(a,accent,x,3.92,z,.39,.53,.39)
    B(a,j%2?pad:accent,x,2.88,z,.63,1.46,.085)
    B(a,cream,x,2.96,z+.06,.35,.35,.05).rotation.z=.785
   }
  }
 }
 if(id!==2&&id!==5)for(let j=-10;j<=10;j++){
  let x=j*.28,y=3.09+.62*(j/10)**2
  B(a,deep,x,y,-4.9,.31,.05,.05).rotation.z=.044*j
  if(j%2===0){C(a,deep,x,y-.14,-4.9,.047,.29,.047);O(a,j%4?glow:cream,x,y-.34,-4.9,.24,.31,.24)}
 }
}

// Les souches gardent la collision du tronc et le même identifiant à chaque chargement.
const monde72=(()=>{
 const bois=world48.bois72,filons=world48.filons72,arches=[],zero=new T.Matrix4().makeScale(0,0,0)
 let porte=null
 const etat=()=>S.coupes72??={}
 function coupe(id){return etat()[id]}
 function boisActif(t){
  let e=coupe(t.id)
  if(e&&!e.bois&&!e.pousse&&S.clock>=((e.jour??day())+2)*1440)e.pousse=((e.jour??day())+2)*1440+720
  if(e?.pousse&&e.pousse<=S.clock){delete etat()[t.id];e=null}
  return e
 }
 function tomber(t){
  if(boisActif(t))return
  t.debut=tick
  let e=etat()[t.id]={jour:day(),a:bois85.chute(t),len:t.long85,bois:3+atelier60.tier(0)}
  bois85.spawn(t,e);atelier60.xp(0);save();msg('Arbre abattu · Ramasse les bûches avec E')
 }
 function planter(t){
  if(!coupe(t.id)||coupe(t.id).pousse||coupe(t.id).bois)return
  if(!S.bag.Graine)return msg('Il te faut une graine du marché fermier.')
  S.bag.Graine--;etat()[t.id].pousse=S.clock+720;save();barUpdate();msg('Jeune pousse · adulte dans 12 h de jeu')
 }
 const souches=inst(low,'#805335',bois.length),coeurs=inst(low,'#e4b979',bois.length),jeunes=inst(low,'#89cb59',bois.length)
 function foret(){
  let i=0,k=0
  for(let t of bois){
   let e=boisActif(t),f=e?clamp((tick-(t.debut??-100))/1.26,0,1):0
   if(e){
    if(e.bois)bois85.spawn(t,e)
    put(souches,i,t.x,.14,t.z,.55,.31,.54);put(coeurs,i++,t.x,.28,t.z,.48,.052,.48)
    if(e.pousse){
     let h=.26+.85*clamp(1-(e.pousse-S.clock)/720,0,1)
     put(jeunes,k++,t.x,.25+h*.44,t.z,h*.9,h,h*.91)
    }
   }
   if(t.scale===f)continue
   t.scale=f
   let a=e?.a||0,h=clamp(f/.86,0,1),theta=1.5*h*h,shrink=1-ease((f-.72)/.28)
   let move=new T.Matrix4().makeTranslation(t.x,.12,t.z)
    .multiply(new T.Matrix4().makeRotationAxis(new T.Vector3(Math.cos(a),0,-Math.sin(a)),theta))
    .multiply(new T.Matrix4().makeScale(shrink,shrink*(1-(1-Math.min(1,(e?.len||1)/4.3))*h*h),shrink))
    .multiply(new T.Matrix4().makeTranslation(-t.x,-.12,-t.z))
   for(let [m,j,base] of t.parts){m.setMatrixAt(j,f===1?zero:f?move.clone().multiply(base):base);m.instanceMatrix.needsUpdate=true}
  }
  souches.count=coeurs.count=i;jeunes.count=k
  for(let f of filons)f.g.visible=S.cool[f.key]!==day()+1
 }
 function tunnel(x,z,i){
  let name=i?'Grotte de l’ambre':'Grotte des brumes',color=i?'#ffa859':'#6de7dc',g=group(world,x,0,z)
  for(let s of [-1,1]){
   for(let j=0;j<4;j++)L(g,j%2?'#626076':'#787884',s*(1.17-.045*j*j),.37+j*.61,0,1.04,1.19,1.48)
   for(let j=0;j<3;j++)K(g,color,s*(1.13+j*.16),.31,.61,.23,.7-j*.14,.25).rotation.z=-s*j*.23
   block(x+s*1.25,z,.72,1.05)
  }
  L(g,'#34334b',0,1.04,-.38,2.38,2.73,.65);L(g,'#191931',0,.86,-.11,1.91,2.39,.49)
  L(g,'#719653',0,2.61,0,2.01,.44,1.12);block(x,z-.26,2.34,.46);batch(g)
  let a={x,z,i,name,color};arches.push(a)
  item(x,z+.94,name,()=>entrer(a),g,1.15)
 }
 function entrer(a){
  if(room>=0||flight18||battle||tools59.busy||!$('veil').hidden)return
  porte=a;keys={};enter(11)
 }
 function salle(){
  if(!porte)return null
  let a=porte
  if(a.room)return a.room
  {let root=group(scene);antre90(root,11,variantes98[a.i]);return a.room=root}
 }
 function service(){
  const p=porte,key='grotte72:'+p.i,i=p.i?34:32
  handlers=[];lieu94(p.name,'UN FILON CACHÉ',p.i?'L’ambre coule comme du miel le long des parois.':'La brume étouffe tes pas. Quelque chose scintille.',[['Cristal','Récolter un cristal','Le filon se reforme en une minute et demie',()=>{closeUI();collect(key,'Cristal',1)},'fort94'],[portrait(creature(i),44),'Rencontrer '+names[i],'Élément '+arts74.noms[arts74.type(creature(i))]+' · veille sur ce filon',()=>{closeUI();fight(i)}]],'',p.i?'#a5622a':'#4a4f86')
 }
 function dehors(){
  if(!porte)return
  let {x,z}=porte;porte=null;pos.set(x,0,z+1.53);S.x=x;S.z=z+1.53;keys={};follow();save()
 }
 tunnel(-15.67,-29.95,0);tunnel(-29.35,-25.9,1)
 function frame(){
  if(!S.name||intro)return
  if(room<0){
   foret()
   for(let b of ponts72)b.g.position.y=bal72(b.x,b.z)
   if(!battle&&!flight18&&!jy&&!sitting&&!ride&&$('veil').hidden)for(let a of arches){
    let d=dist(pos.x,pos.z,a.x,a.z+.58)
    if(d<.46&&pos.z>a.z){entrer(a);break}
   }
  }
 }
 return {foret,bois,filons,arches,frame,tomber,planter,boisActif,salle,service,dehors,get porte(){return porte}}
})()

const poche73=(()=>{
 const dock=document.createElement('div')
 dock.id='poche73';dock.hidden=true;dock.setAttribute('aria-label','Raccourcis du sac');$('hud').append(dock)
 let prev=''
 const val=k=>typeof k==='string'&&Object.hasOwn(supplies,k)&&Object.hasOwn(S.bag,k)
 const slots=()=>Array.from({length:4},(_,j)=>{let k=(S.poche73||['Potion',fruits27[0],'Carotte','Cocon'])[j];return val(k)?k:null})
 function ordre(list){let first=(Array.isArray(S.ordre73)?S.ordre73:[]).filter(n=>list.includes(n));return [...new Set(first.concat(list))]}
 function range(from,to){
  if(from===to||!val(from)||!val(to))return
  let a=ordre(Object.keys(S.bag).filter(val)),j=a.indexOf(to),i=a.indexOf(from)
  ;[a[j],a[i]]=[a[i],a[j]];S.ordre73=a;save()
 }
 function pin(k,j){
  if(!val(k))return
  let a=slots(),i=a.indexOf(k)
  if(i>=0)a[i]=a[j]
  a[j]=i===j?null:k;S.poche73=a;save();note(694,.13)
 }
 function shortcuts(edit=false){
  return slots().map((k,j)=>'<button type="button" class="slot73" data-slot="'+j+'" title="'+(k||'Emplacement libre')+'" aria-label="Raccourci '+(j+7)%10+' · '+(k||'libre')+'"><small>'+(j+7)%10+'</small>'+(k?supply(k)+'<b>'+S.bag[k]+'</b>':'＋')+'</button>').join('')
 }
 function bind(k,cat,items){
  let panel=$('panel'),box=panel.querySelector('.scroll39'),grid=box.querySelector('.grid39')
  
  let shelf=document.createElement('div');shelf.className='racc73'
  shelf.innerHTML='<div><b>Accès rapide</b><small>Glisse un objet ou sélectionne-le puis touche une case.</small></div><div class="slots73">'+shortcuts(true)+'</div>'
  box.before(shelf)
  function attach(el,key){
   el.dataset.obj73=key||''
   if(!key)return
   el.ondragstart=e=>e.preventDefault()
   let down,copy,hover,ignore=false
   el.addEventListener('click',e=>{if(ignore){ignore=false;e.preventDefault();e.stopImmediatePropagation()}},true)
   el.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return
    ignore=false;down={id:e.pointerId,x:e.clientX,y:e.clientY}
    el.setPointerCapture(e.pointerId)
   }
   function recipient(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-obj73]')}
   el.onpointermove=e=>{
    if(down?.id!==e.pointerId)return
    if(!copy){
     if(Math.hypot(e.clientX-down.x,e.clientY-down.y)<6)return
     copy=document.createElement('div');copy.className='fantome73';copy.innerHTML=supply(key);document.body.append(copy)
    }
    copy.style.left=e.clientX+'px';copy.style.top=e.clientY+'px'
    hover?.classList.remove('drop73');hover=recipient(e);hover?.classList.add('drop73')
   }
   function end(e){
    if(down?.id!==e.pointerId)return
    down=null;if(!copy)return
    ignore=true;copy.remove();copy=null;hover?.classList.remove('drop73')
    let dest=recipient(e)
    if(e.type!=='pointerup'||!dest||dest===el)return
    if(dest.hasAttribute('data-slot')){if(dest.dataset.obj73!==key)pin(key,+dest.dataset.slot)}
    else range(key,dest.dataset.obj73)
    bag(key,cat)
   }
   el.onlostpointercapture=el.onpointercancel=el.onpointerup=end
  }
  ;[...grid.children].forEach((el,j)=>attach(el,items[j]))
  shelf.querySelectorAll('button').forEach((el,j)=>{attach(el,slots()[j]);el.onclick=()=>{pin(k,j);bag(k,cat)}})
  const detail=panel.querySelector('.detail39'),hint=document.createElement('div');hint.className='hint73'
  hint.textContent=['Cocon','Potion'].includes(k)?'Combat · '+(k==='Cocon'?'capture':'soin'):(fruits27.includes(k)||['Poisson','Carotte','Tisane','Brochette'].includes(k))?'Provisions':'Ressource'
  detail.querySelector('h2').after(hint)
  shelf.querySelectorAll('button').forEach(el=>el.classList.toggle('actif73',el.dataset.obj73===k))
 }
 function useSlot(j){
  if(!ok()||$('hud').hidden)return
  let k=slots()[j]
  if(!k)return bag()
  if(!S.bag[k])return msg(k+' · stock épuisé')
  if(k==='Potion'){let a=S.team[0],gain=Math.min(20,max(a)-a.hp);if(!gain)return msg('Déjà en pleine forme');a.hp+=gain;S.bag[k]--;msg(title(a)+' · +'+gain+' PV')}
  else if(fruits27.includes(k)||k==='Carotte'||k==='Poisson'){
   let gain=Math.min(100-S.food,fruits27.includes(k)?22:36)
   if(gain<=.04)return msg('Tu as déjà bien mangé.')
   S.food+=gain;S.bag[k]--;msg(k+' · +'+Math.round(gain)+' satiété')
  }else if(['Tisane','Brochette'].includes(k))return atelier60.consume(k)
  else return bag(k)
  barUpdate();save();note(612,.16)
 }
 function ok(){return S.name&&!intro&&!battle&&$('veil').hidden&&!run17&&!hall21&&!flight18&&!cast&&!sitting&&!rowing48&&!placing&&!tools59.busy&&!visit33&&!jy&&!vy&&$('mine46').hidden&&$('photo39')?.hidden!==false}
 function frame(){
  let mobile=document.body.classList.contains('mobile57')
  dock.hidden=!ok()||(mobile?!document.body.classList.contains('more57'):innerHeight<560)
  if(dock.hidden)return
  let key=slots().map(k=>k+':'+S.bag[k]).join('|')
  if(key!==prev){prev=key;dock.innerHTML=shortcuts()}
 }
 dock.onclick=e=>{let b=e.target.closest('button');if(b)useSlot(+b.dataset.slot)}
 window.addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,textarea,[contenteditable=true]'))return
 let m=/^(?:Digit|Numpad)([7890])$/.exec(e.code);if(m&&ok()){e.preventDefault();useSlot((+m[1]+3)%10)}},true)
 return {frame,bind,ordre,slots}
})()

// Même profil pour le relief, les obstacles, la carte et l'écume.
function rive82(r,a,i){
 return r+(.52+.28*Math.sin(a*5+i)+.17*Math.sin(a*9+2*i)+.09*Math.sin(16*a))*Math.min(1,Math.abs(Math.cos(a))*4)
}
function plage82(g,r,i){
 const p=[],co=[],idx=[],n=112
 for(let [k,[offset,h,color]] of [[-r-2,.435,'#ffecb6'],[-.9,.435,'#ffdfa0'],[-.18,.434,'#f8cf82'],[0,.21,'#efbc76'],[.16,-.02,'#f8d59b'],[1,-.38,'#f3d9ae']].entries()){
  for(let j=0;j<n;j++){
   let t=j*Math.PI*2/n,d=Math.max(.001,rive82(r,t,i)+offset)
   p.push(d*Math.cos(t),h,d*Math.sin(t));co.push(...new T.Color(color).toArray())
   let a=k*n+j,b=k*n+(j+1)%n
   if(k)idx.push(a-n,b-n,a,a,b-n,b)
  }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(co,3));geo.setIndex(idx);geo.computeVertexNormals()
 g.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
}
function mer82(terrain,islands,ship){
 let geo=new T.PlaneGeometry(125,110,336,300).rotateX(-Math.PI/2),p=geo.attributes.position,depth=[]
 for(let j=0;j<p.count;j++){
  let x=p.getX(j),z=p.getZ(j),d=100
  islands.forEach(([u,v,r],i)=>{if(Math.abs(x-u)<r+10&&Math.abs(z-v)<r+10)d=Math.min(d,Math.hypot(x-u,z-v)-rive82(r,Math.atan2(z-v,x-u),i))})
  depth.push(Math.min(d,8))
 }
 geo.setAttribute('rivage',new T.Float32BufferAttribute(depth,1))
 let mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0}},vertexShader:`
 attribute float rivage;
 varying vec2 uv82;varying float d;
 void main(){uv82=position.xz;d=rivage;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 uv82;varying float d;uniform float t;
 void main(){
 vec2 p=uv82;
 float f=sin(p.x*.9+t*.62+sin(p.y*1.6))+sin(p.y*1.8-t*.8+sin(p.x));
 float wave=sin(p.y*8.+sin(p.x*3.+t)+f+t*1.7)*.5+.5;
 float m=d+.16*f;
 vec3 c=mix(vec3(.54,.91,.79),vec3(.08,.70,.70),smoothstep(.0,3.8,m));
 c=mix(c,vec3(.075,.39,.56),smoothstep(2.,9.,m+f*.42));
 float band=.42+.17*sin(t*1.4+p.x*.42+p.y*.36)+.1*f;
 float foam=(1.-smoothstep(.01,.13,abs(d-band)))*(.6+.4*wave);
 foam+=.27*(1.-smoothstep(.03,.13,abs(m-.97-.28*sin(t*1.2))));
 float shine=smoothstep(.85,1.,wave)*smoothstep(1.1,1.92,sin(p.x*6.+t*.4)+cos(p.y*4.+t*.3));
 c+=.012*f+.03*wave;
 gl_FragColor=vec4(mix(c,vec3(.97,1.,.92),clamp(foam+shine*.62,0.,1.)),clamp(.38+.069*d+foam+shine,.35,.96));
 }`})
 let ocean=new T.Mesh(geo,mat);ocean.position.y=.045;terrain.add(ocean)
 let bed=group(terrain)
 B(bed,'#63b4ac',0,-.76,0,125,.09,110)
 for(let i=0;i<122;i++){
  let [u,v,r]=islands[i%5],t=i*2.39+Math.cos(i*7)*.34,d=r+1.25+(i*19%31)*.105,x=u+d*Math.cos(t),z=v+d*Math.sin(t)
  if(Math.abs(x-u)<1.5&&z>v)continue;L(bed,i%2?'#4a9297':'#6aa993',x,-.55,z,.6,.51,.67)
  for(let j=-1;j<2;j++)L(bed,i%3?'#3b9384':'#ff9679',x+j*.1,-.4,z,.18,.51,.19).rotation.z=-j*.46
 }
 batch(bed)
 let oars=[],animals=[],trail=[],prints=[],peep=[],ripple=group(terrain)
 for(let s of [-1,1]){
  let o=group(ship,s*.63,.68,0);oars.push([o,s])
  B(o,wood,s*.52,0,0,1.76,.077,.081);O(o,'#d58a48',s*1.34,0,0,.65,.1,.29)
 }
 for(let i=0;i<32;i++){
  let o=O(ripple,'#d5fff3',0,0,0,.25,.03,.18);o.visible=false;trail.push(o)
  let a=O(ripple,'#d59d58',0,0,0,.13,.01,.23);a.visible=false;prints.push(a)
 }
 for(let i=0;i<25;i++){
  let a=group(terrain),j=i%5
  if(j===0){
   O(a,'#49905b',0,0,0,.85,.39,.98);L(a,'#7fae57',0,.12,0,.74,.36,.91);O(a,'#acce7e',0,0,.54,.32,.29,.35)
   for(let s of [-1,1])for(let t of [-1,1])O(a,'#87b76e',s*.43,0,t*.24,.44,.12,.19).rotation.y=-t*s*.5
  }else if(j===1){
   O(a,'#e56a49',0,.08,0,.47,.29,.32)
   for(let s of [-1,1]){O(a,'#fe8256',s*.29,.17,.1,.17,.21,.17);O(a,dark,s*.09,.24,.1,.07,.09,.07)}
  }else if(j===2){
   O(a,'#6497ad',0,0,0,.59,.56,1.84);O(a,cream,0,-.13,.37,.45,.32,1.18);K(a,'#54889a',0,.31,0,.35,.58,.52).rotation.x=-.37
   for(let s of [-1,1])O(a,'#56839b',s*.23,0,-.9,.62,.14,.29).rotation.y=-s*.47
  }else{
   O(a,white,0,0,0,.24,.24,.5);K(a,gold,0,0,.29,.12,.19,.12).rotation.x=1.57
   for(let s of [-1,1])O(a,white,s*.31,0,0,.66,.08,.23)
  }
  batch(a);animals.push(a)
 }
 let index=0,foot=0,travel=0
 return function(dt,x,z,sail,moving,walker){
  let t=tick;mat.uniforms.t.value=opts.fx===false?0:t
  for(let [o,s] of oars){o.rotation.z=-s*(moving?.42+.145*Math.sin(t*7):.19);o.rotation.y=s*(moving?.57*Math.cos(t*7):.8)}
  if(moving&&opts.fx!==false){
   travel+=dt
   if(travel>(sail?.044:.12)){
    travel=0;let a=walker.rotation.y,h=Math.sin(a),k=Math.cos(a)
    if(sail)for(let s of [-1,1]){
     let o=trail[index++%32];o.visible=true;o.position.set(x+s*k*.6-h*.67,.108,z-s*h*.6-k*.67);o.userData={t,vx:s*k-h*.42,vz:-s*h-k*.42}
    }else if(islands.some(([u,v,r],i)=>Math.hypot(x-u,z-v)<rive82(r,Math.atan2(z-v,x-u),i)-.27)){
     let o=prints[foot++%32],s=foot%2?.13:-.13;o.visible=true;o.position.set(x+s*k,.45,z-s*h);o.rotation.y=a;o.userData.t=t
    }
   }
  }
  for(let o of trail)if(o.visible){let k=1-(t-o.userData.t)*1.6;o.visible=k>0;o.position.x+=o.userData.vx*dt;o.position.z+=o.userData.vz*dt;o.scale.set(.39*k,.035,.23*k)}
  for(let o of prints)if(o.visible){let k=1-(t-o.userData.t)/6;o.visible=k>0;o.scale.set(.13*k,.01,.22*k)}
  animals.forEach((a,i)=>{
   let j=i%5,[u,v,r]=islands[Math.floor(i/5)],b=i+t*[.17,.085,.23,.22,.28][j],d=r+[1.8,-.25,4,3.1,2.4][j],y=j===0?.08:j===1?.46:j===2?-.49+1.29*Math.max(0,Math.sin(t*1.44+i))**5:4.7+.23*Math.sin(t*4+i)
   a.position.set(u+Math.cos(b)*d,y,v+Math.sin(b)*d);a.rotation.set(j===2?-.56*Math.cos(t*1.44+i):0,-b,j>2?.31*Math.sin(t*3+i):0)
   a.visible=j>2||![[-11,2],[9,-9],[6,14]].some(([x,z])=>Math.hypot(a.position.x-x,a.position.z-z)<2.7)&&(j===1&&Math.sin(b)>.2&&Math.abs(Math.cos(b))>.24||j!==1&&!islands.some(([X,Z,R])=>Math.hypot(X-a.position.x,Z-a.position.z)<R+1||Math.abs(X-a.position.x)<1.9&&a.position.z>Z&&a.position.z<Z+R+3.3))
  })
 }
}

const ocean78=(()=>{
 const islands=[[0,0,8,'Port de Corail'],[-18,-12,5,'Île Cannelle'],[16,-13,5,'Anse des perles'],[18,12,5,'Atoll des songes'],[-16,14,5,'Écueil des sirènes']]
 let fauna=['Écumille','Lumarin','Bernacroc','Poulpin','Cocofée','Pimentin','Soléane','Raivolt','Algon','Givroie','Brumorse','Hippociel','Coquartz','Abyssette','Orcalune']
 fauna.forEach((name,j)=>{
  let region=islands[Math.floor(j/3)],k='#'+['267994','ba5844','725283','724694','449353'][j%5],c='#'+['65dcea','ffdd80','ff9786','c1a6ff','94e7a5','ff8055','ffe8af','69aef7','80ce9a','b9f4ff','978bd9','57ced9','fdb298','938eff','fcf5bb'][j]
  names.push(name);colors.push(c);evolvedNames.push(['Écumeur','Lumiflot','Bernaroc','Poulpacha','Cocorée','Brasépice','Soléastre','Fulguraie','Algéant','Givrécume','Morsombre','Hippocéan','Quartzîle','Abyssâme','Oracéane'][j])
  let desc='Archipel · '+region[3]+(j>=12?' · récif englouti':'')
  spots.push(desc);species68.push([name,evolvedNames.at(-1),c,k,desc,0,0,0])
 })
 let ui=document.createElement('div');ui.id='mer78';ui.hidden=true
 ui.innerHTML='<aside><b></b><small></small></aside><canvas width="300" height="300"></canvas><p hidden></p><footer><button id="do78"></button><button id="mode78"></button><button id="exit78">Vallée</button></footer>'
 document.body.append(ui)
 const radar=ui.querySelector('canvas').getContext('2d'),hint=ui.querySelector('small'),toast=ui.querySelector('p'),use=$('do78'),mode=$('mode78')
 let active=false,paused=false,sea,camera78,ship,walker,terrain,inside,beacon,beasts=[],tide,pins=[],obstacles=[],land=0,x=0,z=3,where='',goal,held={},until=0,success=0,foe=-1,stage=0,zoom78=1,current,alt,drag=false
 const white78='#fff6d8',reef='#398b92',coral='#e57058',teal='#227878'
 function build(){
  sea=new T.Scene();sea.background=new T.Color('#4cb7c0')
  camera78=new T.OrthographicCamera(-12,12,8,-8,.1,140)
  sea.add(new T.HemisphereLight(0xfff9df,0xe5b2a1,1.71))
  let sun=new T.DirectionalLight(0xffedc4,2.04);sun.position.set(-7,12,4);sea.add(sun)
  terrain=group(sea);let g=group(terrain)
  const disc=(p,c,x,y,z,r,h=.04)=>C(p,c,x,y,z,r*2,h,r*2)
  function shadow(p,x,z,r){O(p,'#d7ad72',x+.19,.438,z-.09,r*2,.03,r*1.35)}
  function palm(p,x,z,ang){
   let a=group(p,x,.45,z);a.rotation.y=ang;shadow(p,x,z,1.05)
   for(let j=0;j<8;j++)C(a,j%2?'#bc7a46':'#d99b58',j*j*.008,.18+j*.32,0,.37-j*.014,.35,.37-j*.014).rotation.z=-j*.046
   for(let j=0;j<9;j++){let v=group(a,.48,2.51,0);v.rotation.y=j*2.4;L(v,['#419550','#83bd54','#51ae6c'][j%3],.84,.12*Math.sin(j),0,2.22,.31,.74).rotation.z=.34*Math.sin(j)-.19}
   for(let s of [-1,1])O(a,wood,.44+s*.18,2.19,.15,.41,.42,.42)
   obstacles.push([p.position.x+x,p.position.z+z,.59])
  }
  let seed=873,rand=()=>((seed=seed*16807%2147483647)/2147483647)
  
  islands.forEach(([u,v,r],i)=>{
   let a=group(g,u,0,v)
   for(let j=0;j<90;j++){
    let t=j*2.399,d=r*(.19+.78*rand()),w=.17+rand()*.28
    O(a,j%2?'#f8d492':'#ffe6b4',Math.sin(t)*d,.439,Math.cos(t)*d,w*2,.008,w)
   }
   plage82(group(terrain,u,0,v),r,i)
   for(let n=0;n<65;n++){
    let t=n*2.4,d=r*(.33+.65*rand()),w=.03+rand()*.1
    O(a,n%3?'#edbf78':white78,Math.cos(t)*d,.444,Math.sin(t)*d,w*2,.022,w)
    if(n%4===0&&Math.abs(Math.cos(t))>.28)L(a,n%3?reef:'#f79d79',Math.cos(t)*(r+1.2),.06,Math.sin(t)*(r+1.2),.49,.33,.41)
   }
   for(let n=0;n<(i?4:5);n++){
    let t=i?3.14+n*.94:[3.15,3.8,4.12,5.86,6.42][n]
    palm(a,Math.cos(t)*(r-1),Math.sin(t)*(r-1),t)
   }
   let dock=group(a,0,0,r)
   for(let j=0;j<10;j++)B(dock,j%2?'#c98650':'#da9a5c',0,.49,-.8+j*.36,2.03,.14,.33)
   for(let s of [-1,1])for(let j of [0,1.2,2.4]){
    C(dock,wood,s*.98,.4,j,.2,1.07,.2);C(dock,cream,s*.98,.79,j,.22,.11,.22)
   }
   if(i===4){
    for(let s of [-1,1]){L(a,'#46536b',s*1.53,1.14,-1.7,2.25,3,2.25);K(a,'#f67976',s*1.49,2.36,-1.26,.66,1.52,.68)}
    L(a,'#687799',0,2.66,-1.75,4.36,1.42,2.23);O(a,'#1d334a',0,1.32,-1.82,2.66,2.8,1.46)
    pins.push([u,v-.18,'Plonger au récif',()=>enter('Récif englouti')]);obstacles.push([u,v-1.94,1.77])
   }else for(let j=0;j<3;j++){
    let X=u+(i?(j-1)*2.27:[-4.9,4.9,2.62][j]),Z=v+(i?(j===1?-1:1.27):[1.45,2,5.31][j])
    let index=40+i*3+j,obj=pet(terrain,index);obj.position.set(X,.47,Z);obj.scale.setScalar(1.19);beasts.push(obj)
    pins.push([X,Z,'Rencontrer '+names[index],()=>meet(index)])
   }
  })
  for(let n=0;n<2;n++){
   let x=n?-1.38:-4.65,z=-2.2,a=group(g,x,.45,z),color=n?teal:coral
   shadow(g,x,z,2);B(a,cream,0,1,0,2.86,2,2.44)
   for(let s of [-1,1]){
    B(a,color,s*.74,2.36,0,1.93,.21,3.03).rotation.z=-s*.56
    B(a,wood,s*1.32,1,1.24,.13,2,.15)
    B(a,'#4e8c99',s*.91,1.12,1.25,.56,.67,.12);B(a,cream,s*.91,1.12,1.33,.06,.67,.08)
   }
   for(let j=-4;j<=4;j++)for(let side of [-1,1]){
    B(a,n?'#248b84':'#ec8153',side*.74,2.46,j*.34,1.91,.05,.054).rotation.z=-side*.56
   }
   B(a,wood,0,2.92,0,.17,.15,3.17)
   for(let j=0;j<8;j++)B(a,cream,0,2+j*.103,0,2.72-j*.34,.13,2.43)
   B(a,wood,0,.67,1.25,.86,1.4,.15);O(a,gold,.26,.7,1.37,.12,.12,.12)
   obstacles.push([x,z,1.73]);pins.push([x,z+.0+1.93,n?'Soigner l’équipe':'Acheter 1 cocon · 12 pièces',()=>n?heal():buy()])
  }
  for(let [u,v] of [[-5.62,-.52],[-2.96,-.49],[-.42,-.49],[4.62,-1.34],[2.22,-1.34],[-4.48,5.62]]){
   C(g,'#ae6944',u,.68,v,.59,.48,.59);C(g,coral,u,.92,v,.67,.13,.67)
   for(let i=0;i<7;i++){
    let X=u+Math.cos(i)*.24,Z=v+Math.sin(i)*.21
    L(g,'#67ac54',X,1.04,Z,.39,.45,.37)
    O(g,i%2?white78:gold,X,1.26,Z,.17,.14,.17)
   }
   obstacles.push([u,v,.48])
  }
  let tower=group(g,3.42,.45,-2.62)
  shadow(g,3.4,-2.6,1.78);obstacles.push([3.42,-2.62,1.51])
  for(let j=0;j<5;j++)C(tower,j%2?coral:white78,0,.43+j*.86,0,2.57-j*.17,.87,2.57-j*.17)
  C(tower,'#344e5a',0,4.33,0,2.55,.21,2.55);C(tower,'#ffd561',0,5,0,1.46,1.23,1.46)
  for(let j=0;j<8;j++)B(tower,dark,.78*Math.cos(j*.785),5,.78*Math.sin(j*.785),.1,1.32,.1)
  K(tower,coral,0,6.02,0,2.63,1.12,2.63);O(tower,gold,0,6.65,0,.35,.35,.35);B(tower,teal,0,.71,1.26,.82,1.45,.17)
  O(tower,gold,.24,.68,1.38,.14,.14,.14)
  for(let j=0;j<3;j++){O(tower,wood,0,1.88+j*.81,1.1-.08*j,.57,.57,.16);O(tower,'#96e7da',0,1.88+j*.81,1.16-.08*j,.39,.39,.17)}
  pins.push([3.42,-.75,'Visiter le phare',()=>enter('Phare des embruns')])
  beacon=group(terrain,3.42,5.45,-2.62)
  let halo=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffe798',transparent:true,opacity:.8,depthWrite:false}));halo.scale.set(3.6,3.6,1);halo.position.z=1;beacon.add(halo)
  let stall=group(g,-3,.44,4.61)
  B(stall,wood,0,.48,0,2.72,.94,.98)
  for(let i=0;i<9;i++){
   B(stall,i%2?white78:coral,(i-4)*.33,2.09,0,.34,.16,1.67).rotation.x=.23
   O(stall,i%2?'#65adc1':'#9edace',(i-4)*.26,1,0,.21,.23,.69)
  }
  for(let s of [-1,1])B(stall,wood,s*1.32,1,0,.12,2,.12)
  obstacles.push([-3,4.61,1.38]);pins.push([-3,5.85,'Vendre 1 poisson · 8 pièces',sell],[-3,3.42,'Vendre 1 poisson · 8 pièces',sell])
  for(let [u,v] of [[-11,2],[9,-9],[6,14]]){
   let a=group(g,u,0,v);a.rotation.z=.21;O(a,wood,0,-.17,0,1.66,.68,3.3);B(a,dark,0,.04,-1.49,1.6,.47,.21)
   for(let s of [-1,1])B(a,wood,s*.73,.04,0,.17,.89,3.2);for(let k=-3;k<=3;k++)B(a,k%2?wood:'#b47549',0,.12,k*.38,1.35,.15,.35)
   B(a,dark,0,.95,0,.16,3.41,.2);B(a,wood,0,1.96,0,2.16,.16,.17)
   for(let j=0;j<5;j++)B(a,cream,(j-2)*.34,1.54,0,.35,.9-rand()*.55,.08)
   pins.push([u,v,'Fouiller l’épave',()=>loot('wreck'+u,12),true])
  }
  for(let j=0;j<2;j++){
   let x=j?2.83:-5.22,z=j?3.21:4.5,m=person(terrain,j?'#467e98':'#c36a49',cream)
   m.position.set(x,.45,z);m.rotation.y=j?-.72:.42;obstacles.push([x,z,.56])
   pins.push([x,z,j?'Parler à Marin':'Parler à Rose',()=>tell(typeof livre2!=='undefined'&&livre2.cotier(j)||(j?'L’entrée du récif se trouve sur l’île au sud-ouest.':'La criée reprend chaque poisson pour 8 pièces.'))])
  }
  if(typeof livre2!=='undefined')allume=livre2.archipel(terrain,pins,obstacles)
  for(let i=0;i<3;i++){
   let a=group(g,(i-1)*1.66,-.05,-5.83+Math.abs(i-1)*.29)
   B(a,i===1?'#f6d29a':'#ffe6c0',0,1.31,0,1.04,1.64,1.5)
   for(let s of [-1,1])B(a,[teal,coral,gold][i],s*.34,2.38,0,.87,.15,1.74).rotation.z=-s*.65
   B(a,wood,0,1.1,.76,.54,1.16,.11)
   B(a,cream,0,1.86,.8,1.07,.16,.19);B(a,teal,0,2.12,0,1.04,.27,1.47)
   obstacles.push([a.position.x,a.position.z,1.08])
   pins.push([a.position.x,a.position.z+1.23,['Cabane de Rose','Atelier des voiles','Cabane de Marin'][i],()=>tell(['Rose est partie à la criée.','Les voiles sèchent au soleil.','Marin est au ponton.'][i])])
  }
  batch(g)
  ship=group(sea)
  O(ship,wood,0,.2,0,1.57,.82,2.94);O(ship,'#f3bf7e',0,.42,0,1.51,.49,2.77)
  for(let s of [-1,1]){
   B(ship,wood,0,.63,s*.53,1.23,.12,.21)
   O(ship,white78,s*.71,.5,0,.14,.17,1.69)
  }
  B(ship,wood,0,1.28,-.87,.083,2.49,.083)
  for(let j=0;j<8;j++)B(ship,j%2?white78:coral,.062*j,2.29-j*.16,-.87-.2*Math.sin(j*.4),.15+.124*j,.174,.059)
  batch(ship);tide=mer82(terrain,islands,ship)
  cork=group(sea)
  O(cork,coral,0,.1,0,.32,.49,.32);C(cork,white78,0,.12,0,.33,.13,.33)
  for(let i=0;i<18;i++)O(cork,white78,.41*Math.sin(i*.35),.014,.41*Math.cos(i*.35),.12,.025,.09)
  bubbles=group(sea)
  for(let i=0;i<24;i++)O(bubbles,'#9bfff2',0,0,0,.1,.11,.1)
  walker=typeof garde99==='undefined'?(setTimeout(()=>typeof garde99!=='undefined'&&garde99.suivre(walker),4000),person(sea,'#24977e','#ffcc64')):garde99.suivre(garde99.batir(sea))
  inside=group(sea);inside.visible=false
 }

 const distance=(X,Z)=>Math.hypot(X-x,Z-z)
 function tell(t){toast.textContent=t;toast.hidden=false;until=tick+3;note(650,.13,.04,830)}
 function heal(){for(let a of S.team)a.hp=max(a);tell('L’équipe est en pleine forme !');save()}
 function buy(){if(S.money<12)return tell('Il te manque des pièces.');S.money-=12;S.bag.Cocon++;tell('+1 cocon');save()}
 function sell(){if(!S.bag.Poisson)return tell('Pêche en mer, loin de la côte.');S.money+=8;S.bag.Poisson--;tell('+8 pièces');save()}
 function loot(key,n){
  if(S.cool[key])return tell('Ce trésor est déjà à toi.')
  S.cool[key]=1;S.money+=n;S.bag.Cristal++;save();tell('+1 cristal et '+n+' pièces')
 }
 let hook=0,cork,bubbles,fige=false,allume=()=>true
 function fish(){
  if(!hook){hook=tick+1.4+Math.random()*2.2;goal=null;return tell('Surveille le flotteur…')}
  if(tick>=hook&&tick<hook+1.8){S.bag.Poisson++;S.fished++;award();save();tell('Belle prise ! +1 poisson')}
  else tell('Le poisson a filé !')
  hook=0
 }
 function meet(i){
  if(!S.team.some(a=>a.hp>0))return tell('Passe à la maison turquoise du port pour te soigner.')
  success=S.caught+S.wins;foe=i;reset();off82();paused=true;ui.hidden=true;closeUI();fight(i)
 }
 // Combats et scènes de l'histoire : la mer reste visible derrière les dialogues.
 function duel(p){
  if(!S.team.some(a=>a.hp>0))return tell('Passe à la maison turquoise du port pour te soigner.')
  foe=-1;reset();off82();fige=false;paused=true;ui.hidden=true;closeUI();hist100.duel(p)
 }
 function figer(){reset();fige=true;ui.hidden=true}
 function resume(t){
  if(!paused)return
  paused=false;display()
  if(foe>=52&&S.caught+S.wins>success){stage++;inside.children[0].visible=false;enter(where);if(stage===3)t='Le coffre du récif est déverrouillé !'}
  tell(t)
 }
 function reset(){toast.hidden=true;until=0;hook=0;goal=null;drag=false;held={};keys={}}
 let back,rooms78={},pearls={},unlocked=0
 const titles82=['Jardin de corail','Galerie de cristal','Temple des marées','Trésor des abysses']
 function enter(n){off82();
  reset()
  if(!where)back=[x,z]
  if(pearls[stage])pearls[stage].visible=unlocked<stage
  sea.background.set(land===4?['#103c55','#272052','#153754','#15555b'][stage]:'#5ec7ce');where=n;terrain.visible=false;inside.visible=true;x=0;z=2.7
  let cave=land===4,key=cave?stage:'tower'
  inside.clear()
  if(rooms78[key]){inside.add(rooms78[key]);rooms78[key].visible=true;return}
  let a=rooms78[key]=group(inside)
  C(a,cave?'#337888':'#b26b49',0,.21,0,10,.43,10)
  C(a,cave?['#519c9d','#7974a9','#35778a','#4eaca5'][stage]:'#edb974',0,.42,0,9.5,.04,9.5)
  if(cave){
   let decor=group(a)
   for(let s of [-1,1]){
    let p=group(decor,s*2.85,.45,-1.47)
    if(stage===1){
     for(let j=0;j<6;j++)K(p,j%2?'#b9a2ff':'#8deaff',Math.sin(j)*.41,.63,Math.cos(j)*.37,.59,1.4+Math.sin(j*3.1),.6).rotation.z=Math.sin(j)*.31
    }else if(stage>=2){
     C(p,'#42788a',0,1.16,0,.76,2.4,.76)
     for(let n=0;n<3;n++)C(p,n===1?gold:'#a9d8bd',0,.17+1.08*n,0,.95,.21,.95)
     O(p,'#f8cb6a',0,2.67,0,.63,.63,.63)
    }else for(let j=0;j<4;j++)L(p,'#66bf9a',.26*j-.42,.56,0,.33,1.64,.34).rotation.z=.21*Math.sin(j)
   }
   if(stage===1||stage===2){
    let pad=group(a,stage===1?-2.36:2.36,.46,1.19)
    C(pad,teal,0,.04,0,1.12,.08,1.12)
    C(pad,gold,0,.091,0,.91,.06,.91)
    O(pad,'#fffad3',0,.34,0,.49,.5,.49)
    pearls[stage]=pad
   }
   for(let j=0;j<105;j++){

    let t=j*2.4,r=1.3+3.25*(j%19)/19
    O(decor,['#6ab6ac','#61aba1','#418f94'][j%3],r*Math.cos(t),.447,r*Math.sin(t),.33,.012,.16)
   }
   for(let i=0;i<12;i++){
    let b=group(decor,3.31*Math.sin(i*.52),.47,3.31*Math.cos(i*.52))
    for(let j=0;j<5;j++)L(b,i%2?'#fa9866':'#ffe698',.13*Math.sin(j*1.257),0,.13*Math.cos(j*1.257),.13,.089,.37).rotation.y=j*1.257
   }
   batch(decor)
  }
  for(let i=0;i<27;i++){
   let t=(i-13)*.173,b=group(a,4.7*Math.sin(t),.45,-4.7*Math.cos(t));b.rotation.y=-t
   if(cave){
    L(b,i%2?'#28516a':'#39637e',0,.44,0,1.35,1.4+Math.cos(i)*.78,1.2)
    for(let k=-1;k<=1;k++)K(b,i%3?'#fe8378':'#94efcc',.23*k,1.21,-.12,.29,1.23-k*.35,.27).rotation.z=-k*.32
   }else{
    B(b,cream,0,.62,0,.9,1.24,.32);B(b,wood,0,1.26,0,.9,.13,.43)
    // Rambarde posée sur le muret, avec une boule dorée à chaque bout.
    if(i%3===1||i===0||i===26){C(b,teal,0,1.72,0,.15,.86,.15);O(b,gold,0,2.24,0,.27,.27,.27)}
    B(b,teal,0,2.08,0,.86,.13,.17);B(b,teal,0,1.7,0,.86,.07,.09)
   }
  }
  if(!cave){
   C(a,teal,0,1,-1.7,1.9,1.18,1.9)
   for(let j=0;j<7;j++)C(a,j%2?gold:'#fff1ab',0,1.68+j*.2,-1.7,1.48,.21,1.48)
   K(a,coral,0,3.39,-1.7,2.2,.82,2.2)
   for(let j=0;j<6;j++)B(a,wood,-3.3+j*.24,.54+j*.16,-j*.49,1.44,.24,.55)
  }else if(stage===3){B(a,wood,0,.84,-1.7,1.7,.78,1.02);C(a,'#b0673a',0,1.23,-1.7,1.02,1.7,1.02).rotation.z=Math.PI/2;for(let s of [-1,0,1]){let u=C(a,gold,s*.74,1.23,-1.7,1.09,s?.16:.2,1.09);u.rotation.z=Math.PI/2;B(a,gold,s*.74,.84,-1.18,s?.16:.2,.8,.05)}B(a,gold,0,1.22,-1.17,1.74,.12,.05);B(a,'#fff1ab',0,1.12,-1.13,.34,.38,.08);O(a,teal,0,1.12,-1.08,.13,.18,.05)}
  else{let m=pet(a,52+stage);m.position.set(0,.45,-1.7);m.scale.setScalar(1.86)}
 }
 function leaveRoom(){sea.background.set('#4cb7c0');where='';terrain.visible=true;inside.visible=false;[x,z]=back;reset()}
 function display(){
  show('','','mer78',true);$('map57').style.display='none';$('hud').hidden=true;$('toast').hidden=true;ui.hidden=false;reset()
 }
 function open(){
  if(active||battle||room>=0||flight18||intro)return
  if(!sea)build();sea.background.set('#4cb7c0')
  closeUI();stand();active=true;land=0;where='';stage=0;unlocked=0;terrain.visible=true;inside.visible=false;x=0;z=2.4;zoom78=1;display()
  
 }
 function exit(){off82();
  active=false;ui.hidden=true;reset();$('hud').hidden=false;closeUI();save()
 }
 function home(){reset();land=0;x=0;z=2.4}
 function actions(){
  let d=99,nearest=-1
  islands.forEach(([u,v,r],i)=>{let l=distance(u,v)-rive82(r,Math.atan2(z-v,x-u),i);if(l<d){nearest=i;d=l}})
  let [u,v,r]=islands[nearest],pin=pins.filter(a=>!!a[4]===(land<0)&&(!a[5]||a[5]())&&distance(a[0],a[1])<(a[4]?3.65:2.12)).sort((a,b)=>distance(...a)-distance(...b))[0]
  if(where){
   let cave=land===4
   current=distance(0,-1.7)<2.82?cave?stage<3?['Défier '+names[52+stage],()=>meet(52+stage)]:['Ouvrir le coffre',()=>livre2.recif()||loot('reef78',80)]:['Allumer la lanterne',()=>livre2.phare()||loot('lamp78',20)]:['Approcher',()=>goal=[0,0]]
   if(cave&&stage>0&&stage<3&&unlocked<stage){
    let u=stage===1?-2.36:2.36
    current=distance(u,1.19)<1.17?['Éveiller la perle',()=>{unlocked=stage;pearls[stage].visible=false;tell('Le gardien est réveillé !')}]:['Aller à la perle',()=>goal=[u,1.19]]
   }
   alt=['Sortir',leaveRoom]
  }else if(land<0){
   current=pin?pin.slice(2):d<2.45?['Accoster',()=>{reset();land=nearest;x=u;z=v+r-.48}]:[hook?tick>=hook?'Ferre vite !':'Patiente…':'Pêcher',fish]
   alt=['Retour au port',home]
  }else{
   let [X,Z,R]=islands[land],dock=distance(X,Z+R)<2.55
   current=pin?pin.slice(2):dock?['Embarquer',()=>{reset();land=-1;x=X;z=Z+R+4.41}]:['Vers le ponton',()=>goal=[X,Z+R]]
   alt=land?['Retour au port',home]:['Marché',()=>goal=[-3,3.31]]
  }
  use.textContent=(coarse63?'':'E · ')+current[0];mode.textContent=alt[0]
  ui.querySelector('b').textContent=(where&&land===4?titles82[stage]:where)||(land<0?'Au large · '+islands[nearest][3]:islands[land][3])
  hint.textContent=where?(land===4?stage+'/3 gardiens · '+(stage===3?'ouvre le coffre':unlocked<stage?'trouve la perle dorée':'approche du centre'):'Le cœur du phare est au nord'):(coarse63?'Glisse pour avancer':'ZQSD ou clic')+' · '+S.money+' pièces · '+S.bag.Poisson+(S.bag.Poisson>1?' poissons':' poisson')
 }
 function action(){goal=null;actions();current[1]()}
 use.onclick=action;mode.onclick=()=>{actions();alt[1]()};$('exit78').onclick=exit
 function point(e){
  let p=new T.Vector3(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,0).unproject(camera78),dir=camera78.getWorldDirection(new T.Vector3())
  p.addScaledVector(dir,((land<0?0:.46)-p.y)/dir.y);goal=[p.x,p.z]
 }
 ui.onwheel=e=>{e.preventDefault();zoom78=clamp(zoom78*Math.exp(e.deltaY*.001),.64,1.55)}
 ui.onpointerdown=e=>{if(e.target!==ui||e.button!==0)return;drag=true;ui.setPointerCapture(e.pointerId);point(e)}
 ui.onpointermove=e=>{if(drag)point(e)};ui.onpointerup=ui.onpointercancel=()=>drag=false
 for(let k of ['keydown','keyup'])window.addEventListener(k,e=>{
  if(!active||paused||fige||$('conflict62')||$('upgrade28'))return
  let v=zqsd110(e.key);if(e.ctrlKey||e.altKey||e.metaKey)return
  e.stopImmediatePropagation();e.preventDefault();held[v]=k==='keydown'
  if(k==='keyup'||e.repeat)return
  if(v==='r')zoom78=1; if(v==='escape')where?leaveRoom():exit()
  if(v==='e'||v===' ')action()
 },true)
 window.addEventListener('blur',reset)
 function can(X,Z){
  if(where)return Math.hypot(X,Z)<3.88&&Math.hypot(X,Z+1.7)>1.12&&(land!==4||Math.hypot(Math.abs(X)-2.85,Z+1.47)>.94)
  if(land<0)return !pins.some(([a,b,,,wreck])=>wreck&&Math.hypot((X-a)*1.3,Z-b)<2.64)&&Math.abs(X)<28&&Math.abs(Z)<26&&!islands.some(([a,b,r],i)=>Math.hypot(X-a,Z-b)<rive82(r,Math.atan2(Z-b,X-a),i)+.85||Math.abs(X-a)<1.42&&Z>b&&Z<b+r+4.06)
  let [u,v,r]=islands[land]
  return (Math.hypot(X-u,Z-v)<rive82(r,Math.atan2(Z-v,X-u),land)-.27||Math.abs(X-u)<.73&&Z>v&&Z<v+r+2.36)&&!obstacles.some(([a,b,l])=>Math.hypot(X-a,Z-b)<l)
 }
 function map(){
  let c=radar;c.clearRect(0,0,300,300)
  function dot(X,Z,r,col){c.fillStyle=col;c.beginPath();c.arc(150+X*5,150+Z*5,r,0,Math.PI*2);c.fill()}
  if(!where){
   islands.forEach(([a,b,r],i)=>{
    c.beginPath()
    for(let j=0;j<90;j++){let t=j*Math.PI/45,R=rive82(r,t,i)*5;c.lineTo(150+a*5+Math.cos(t)*R,150+b*5+Math.sin(t)*R)}
    c.closePath();c.fillStyle='#ffdea2';c.fill();c.strokeStyle='#89e2dc';c.lineWidth=3;c.stroke();dot(a,b,r*4,'#8dc77b');dot(a,b+r,5,white78)
   })
   c.fillStyle='#fff4c9';c.font='bold 20px system-ui';c.textAlign='center';c.fillText('N',150,23)
   for(let [a,b,,,wreck,si] of pins)if(!si||si())dot(a,b,wreck?6:4,wreck?'#e59e61':teal)
  }else{dot(0,0,118,'#88c2ae');dot(0,-8,17,gold)}
  for(let {model} of marins.values()){dot(model.position.x,model.position.z,13,white78);dot(model.position.x,model.position.z,9,'#744ccc')}
  dot(x*(where?5:1),z*(where?5:1),15,white78);for(let {model} of marins.values()){dot(model.position.x,model.position.z,13,white78);dot(model.position.x,model.position.z,9,'#744ccc')}
  dot(x*(where?5:1),z*(where?5:1),10,'#da4348')
 }
 const marins=new Map()
 let wait82=0,busy82=false,on82=false,version82=0,last82=0,no82=false
 function forget82(code){
  let a=marins.get(code);a.model.removeFromParent();a.hull.removeFromParent()
  a.model.traverse(v=>{if(v.isInstancedMesh)v.dispose();if(v.isSprite){v.material.map.dispose();v.material.dispose()}})
  marins.delete(code)
 }
 function off82(){
  for(let key of marins.keys())forget82(key)
  if(on82){on82=false;version82++;wait82=0;cloud25.walk?.sea82?.(null,null,null,null).catch(()=>{})}
 }
 async function ping82(){
  if(!active||where||paused||S.hidden29||document.hidden||!cloud25.online||no82){off82();return}
  if(busy82||performance.now()<wait82)return
  let ver=version82;busy82=on82=true
  try{
   let {data,error}=await cloud25.walk.sea82(x,z,walker.rotation.y%(Math.PI*2),land<0)
   if(ver!==version82||!active||where||paused||S.hidden29)return
   if(error?.code==='PGRST202'||error?.code==='42883'){no82=true;tell('Navigation solo · synchronisation maritime indisponible.');return}
   if(error||!Array.isArray(data))return
   last82=performance.now()
   for(let code of marins.keys())if(!data.some(v=>v.code===code))forget82(code)
   for(let v of data){
    let a=marins.get(v.code)
    if(!a){
     let model=person(terrain,'#995188',cream),hull=group(terrain)
     O(hull,wood,0,.2,0,1.57,.82,2.94);O(hull,'#f3bf7e',0,.42,0,1.51,.49,2.77)
     let canvas=document.createElement('canvas');canvas.width=384;canvas.height=80
     let c=canvas.getContext('2d');c.fillStyle='#153f38';c.beginPath();c.roundRect(2,2,380,76,38);c.fill();c.fillStyle='#ffe0a2';c.font='bold 34px system-ui';c.textAlign='center';c.fillText(v.name||'Voyageur',192,53,354)
     let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
     let label=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,transparent:true}));model.add(label);label.position.y=2.24;label.scale.set(2.84,.6,1)
     model.position.set(v.x,.46,v.z);marins.set(v.code,a={model,hull})
    }
    a.target=v
   }
  }catch{}finally{busy82=false;wait82=performance.now()+(marins.size?310:1300)}
 }
 function crew82(dt){
  ping82()
  if(performance.now()-last82>7200)for(let k of marins.keys())forget82(k)
  for(let {model,hull,target:v} of marins.values()){
   let p=model.position,d=Math.hypot(p.x-v.x,p.z-v.z),k=d>6?1:1-Math.exp(-dt*7)
   p.x+=(v.x-p.x)*k;p.z+=(v.z-p.z)*k;p.y=v.sail?.58:.46
   turnTo(model,Math.sin(v.angle),Math.cos(v.angle),dt);stride(model,dt,v.sail?0:Math.min(4,d*6))
   hull.visible=v.sail;hull.position.set(p.x,0,p.z);hull.rotation.y=model.rotation.y
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)off82()})
 window.addEventListener('pagehide',off82)

 function frame(dt){
  if(!active||paused)return false
  if(fige&&$('veil').hidden){fige=false;display()}
  let down=(...k)=>+k.some(v=>held[v]),dx=down('d','arrowright')-down('q','a','arrowleft'),dz=down('s','arrowdown')-down('z','w','arrowup')
  if(dx||dz)goal=null
  if(goal){dx=goal[0]-x;dz=goal[1]-z;if(Math.hypot(dx,dz)<.14){goal=null;dx=dz=0}}
  let sail=land<0,speed=sail?6.6:4.15,l=Math.hypot(dx,dz),oldX=x,oldZ=z
  if(l){
   hook=0;let k=Math.min(dt*speed,l)/l
   if(can(x+dx*k,z))x+=dx*k
   if(can(x,z+dz*k))z+=dz*k
   turnTo(walker,dx,dz,dt)
  }
  if(hook&&tick>hook+1.8){hook=0;tell('Le poisson a filé…')}
  let moving=x!==oldX||z!==oldZ;if(!moving&&!drag)goal=null
  let y=sail?.53+Math.sin(tick*3)*.07:.46
  if(!where&&!sail&&z>islands[land][1]+islands[land][2]-1.02&&Math.abs(x-islands[land][0])<1)y=.58
  walker.position.set(x,y,z);stride(walker,dt,moving&&!sail?speed:0)
  ship.visible=sail;ship.position.set(x,y-.53,z);ship.rotation.set(.036*Math.sin(tick*3),walker.rotation.y,.04*Math.sin(tick*2))
  cork.visible=!!hook
  if(hook)cork.position.set(x+2,(tick>hook?.15:.08)+Math.sin(tick*(tick>hook?22:4))*(tick>hook?.13:.03),z+.21)
  bubbles.visible=!!where&&land===4
  if(bubbles.visible)bubbles.children.forEach((v,i)=>v.position.set(Math.sin(i*2.35)*4,(tick*.64+i*.71)%4,-Math.cos(i*2.35)*3.66))
  beacon.visible=allume();beacon.rotation.y=tick;beasts.forEach((v,i)=>{v.rotation.y=Math.sin(tick*.78+i)*.68;v.position.y=.48+.08*Math.sin(tick*2+i)})
  if(!where)tide(dt,x,z,sail,moving,walker)
  if(tick>until)toast.hidden=true
  crew82(dt);actions();map()
  let aspect=innerWidth/innerHeight,h=where?Math.max(5.8,4.1/aspect):sail?Math.max(12,7/aspect):Math.max(9.4,5.25/aspect),X=where?0:x,Z=where?0:z
  h*=zoom78;Object.assign(camera78,{left:-h*aspect,right:h*aspect,top:h,bottom:-h})
  camera78.position.set(X,25,Z+19);camera78.lookAt(X,.6,Z);camera78.updateProjectionMatrix()
  R.render(sea,camera78);return true
 }
 return {open,frame,resume,duel,figer,dire:tell,get active(){return active}}
})()

if(matchMedia('(pointer:fine)').matches){
 const b=document.createElement('button')
 b.id='focus82';b.textContent='F8';b.title='Réduire l’interface · F8';b.setAttribute('aria-label','Réduire l’interface');b.setAttribute('aria-pressed','false')
 document.querySelector('#hud header').append(b)
 b.onclick=()=>{let on=document.body.classList.toggle('zen82');b.setAttribute('aria-pressed',String(on));b.title=on?'Rétablir l’interface · F8':'Réduire l’interface · F8';b.textContent=on?'HUD · F8':'F8';b.blur()}
 window.addEventListener('keydown',e=>{if(e.key==='F8'&&!e.repeat&&!$('hud').hidden&&$('veil').hidden&&innerWidth>=920){e.stopImmediatePropagation();e.preventDefault();b.click()}},true)
 let tip=document.createElement('div');tip.className='tip82';tip.textContent='Molette  ·  Zoom     /     R  ·  Réinitialiser';$('mer78').append(tip)
}

// Ombres de feuillage et lumière diffuse. Aucun éclairage dynamique supplémentaire.
const lumiere82=(()=>{
 let shafts=[],lit=[],lastWet=-1
 const shaftMat=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,uniforms:{alpha:{value:0}},vertexShader:`
 varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;uniform float alpha;void main(){
 float u=abs(v.x-.5)*2.;
 float a=pow(max(0.,1.-u),1.85)*sin(3.14159*v.y);
 gl_FragColor=vec4(1.,.84,.5,alpha*a);}
 `})
 let g=new T.PlaneGeometry(1,1)
 for(let j=0;j<20;j++){
  let b=new T.Mesh(g,shaftMat);world.add(b);b.visible=false;shafts.push(b)
 }
 const aura=new T.MeshBasicMaterial({map:glowTex,transparent:true,blending:T.AdditiveBlending,color:'#ffb552',depthWrite:false})
 for(let l of lamps){
  let a=new T.Mesh(g,aura),p=l.position;a.position.set(p.x,high(p.x,p.z)+.037,p.z);a.scale.set(4.5,4.5,1);a.rotation.x=-Math.PI/2;world.add(a);lit.push(a)
 }
 let rings=inst(new T.RingGeometry(.4,.45,18).rotateX(-Math.PI/2),'#ecfffc',wetSpots.length,.43)
 rings.castShadow=false
 let next=0
 return (hr,light)=>{
  let visible=room<0&&opts.fx!==false,night=visible&&light<.64
  for(let a of lit)a.visible=night
  aura.opacity=Math.max(0,.64-light)*.9
  let active=visible&&S.sky===0&&hr>5.6&&hr<18.8&&opts.quality!==0
  shaftMat.uniforms.alpha.value=(.047+.056*Math.abs(hr-12)/7)*Math.min(1,(hr-5.6)*1.5,(18.8-hr)*1.5)
  if(!active){for(let b of shafts)b.visible=false;next=0}
  else if(tick>next){
   next=tick+.4;let n=0
   for(let j=0;j<arbors.length&&n<shafts.length;j+=2){
    let [x,z,s]=arbors[j]
    if(s<.6||Math.hypot(pos.x-x,pos.z-z)>22||roofs(x,z,.1))continue
    for(let i=0;i<2;i++){
     let b=shafts[n++];b.visible=true;b.scale.set(i?.63:1.9,6.6*s,1);b.position.set(x+1.04+i*.87,high(x,z)+2.62*s,z+.96);b.rotation.z=-.49
    }
   }
   for(;n<shafts.length;n++)shafts[n].visible=false
  }
  rings.visible=visible&&puddles.visible&&S.sky===2
  if(rings.visible){
   for(let i=0;i<wetSpots.length;i++){
    let [x,z,w,d]=wetSpots[i],q=(tick*1.6+i*.29)%1,k=(.09+.7*q)*(q>.83?(1-q)*5.88:1)
    put(rings,i,x,high(x,z)+.046,z,k*w,1,k*d)
   }
  }
 }
})()

async function changerLangue110(l){
 if(l===langue110.lang)return
 if(S.name){
  if(cloud25.online){save();if(!await cloud25.flush())return msg('Enregistrement impossible pour le moment. La langue n’a pas été changée.')}
  else{save();if(!cloud25.garder110())return msg('Ton navigateur bloque la sauvegarde. La langue n’a pas été changée.')}
 }
 langue110.changer(l);location.reload()
}
function settingsPC82(line,toggle){
 let back=intro?'Retour au titre':'Reprendre'
 handlers=[]
 show('Paramètres',`<div class="prefs82"><section><h2>Graphismes</h2>`+graph110()+'<details class="plus110"'+(globalThis.plus110?' open':'')+' ontoggle="plus110=this.open"><summary>Réglages détaillés</summary>'+line('quality','Résolution',.5,1,.1)+(eco63()?'':'<div class="row fin110">Lumière et herbe'+['Auto','Légère','Complète'].map((n,i)=>btn(n,()=>{preference('finition',[null,1,2][i]);if(!i)lumiere110.etat.palier=2;fusion110.densite(i===1?.5:1);settings()},(opts.finition??null)===[null,1,2][i]?'green':'')).join('')+'</div>')+'<div class="row fin110">Flou de mouvement'+['Non','Oui'].map((n,i)=>btn(n,()=>{preference('mouvement',!!i);settings()},(opts.mouvement!==false)===!!i?'green':'')).join('')+'</div><div class="row fin110">Caméra qui suit le héros'+['Libre','Automatique'].map((n,i)=>btn(n,()=>{preference('camAuto',!!i);settings()},(opts.camAuto!==false)===!!i?'green':'')).join('')+'</div>'+
 (eco63()?'':line('focus34','Flou miniature',0,1.4,.05)+toggle('water','Reflets de l’eau')+
 '<div class=row>Ombres douces'+btn(opts.shadows?'Activées':'Désactivées',()=>{preference('shadows',!opts.shadows);settings()})+'</div>')+
 toggle('contact34','Ombres de contact')+'</details></section><section><h2>Son et commandes</h2>'+
 line('volume','Volume général',0,1,.05)+line('musique99','Musique',0,1,.05)+line('sensitivity','Sensibilité de la caméra',.2,2,.1)+
 '<div class=row>Effets d’ambiance'+btn(opts.fx===false?'Désactivés':'Activés',()=>{preference('fx',opts.fx===false);settings()})+'</div>'+
 '<div class="keys82"><kbd>Échap</kbd> Menu du jeu<br><kbd>F8</kbd> Masquer l’interface<br><kbd>V</kbd> Changer de vue</div>'+btn('💬 Donner mon avis',()=>avis110.ouvrir(),'avis110')+btn('💛 Soutenir le jeu',()=>avis110.soutenir(),'avis110')+(tableau110.createur?btn('📊 Tableau de bord',()=>tableau110.ouvrir(),'avis110'):'')+
 '<div class=row>Statistiques anonymes'+btn(cloud25.mesure110.actif?'Activées':'Désactivées',()=>{cloud25.mesure110.choisir(!cloud25.mesure110.actif);settings()})+'</div>'+
 '<div class=row>Langue<span translate="no">'+[['fr','Français'],['en','English']].map(([l,n])=>btn(n,()=>changerLangue110(l),langue110.lang===l?'green':'')).join('')+'</span></div>'+
 '<h2>Ma partie</h2><p id="cloudLabel">'+cloud25.status+'</p>'+
 (cloud25.online&&S.name?btn('Enregistrer',cloud25.manual,'green'):'')+(cloud25.online&&S.name?btn('Copies de secours',cloud25.copies90):'')+btn(cloud25.online?'Se déconnecter':'Créer un compte ou me connecter',cloud25.online||!S.name?cloud25.logout:()=>inscription122.ouvrir())+
 '</section></div><div class="back82">'+btn(back,()=>intro?welcome():closeUI(),'green')+'</div>','settings desktop82',intro)
}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key)||$('veil').hidden||!$('veil').classList.contains('carnet39')||e.target.matches('input,textarea,select'))return
 let grid=$('panel').querySelector('.grid39')
 if(!grid)return
 let cells=[...grid.querySelectorAll('button.square39')];if(!cells.length)return
 let i=cells.findIndex(c=>c===document.activeElement)
 if(i<0)i=Math.max(0,cells.findIndex(c=>c.classList.contains('sel39')))
 let cols=cells.filter(c=>c.offsetTop===cells[0].offsetTop).length
 let n=clamp(({ArrowDown:i+cols,ArrowUp:i-cols,ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:cells.length-1})[e.key],0,cells.length-1)
 e.stopImmediatePropagation();e.preventDefault()
 cells[n].focus();cells[n].scrollIntoView({block:'nearest'})
},true)


// Carnets et scènes de vie du village.
const bourg83=(()=>{
 const gens=[
 ['Maraîchère','Ce matin, les merles ont gagné la course aux fraises.','Tu leur en laisses ?','Quelques-unes sur le dernier rang. Ils chassent les limaces pour moi.','Tu cultives quoi en ce moment ?','Des carottes douces. Rôties avec des baies, elles font un merveilleux goûter.'],
 ['Charpentier','Au lever du jour, le ponton chante sous mes bottes.','Une planche desserrée ?','Un peu. Je marque les plus vieilles à la craie pour les changer en automne.','Tu y pêches aussi ?','Souvent. Une branche de menthe dans la papillote, c’est mon secret.'],
 ['Cuisinière','J’ai gardé le premier bol de soupe pour le facteur.','Il passe tôt ?','Avant même que les tasses soient sur les tables.','Je peux goûter ?','Attends que la morille ait bien parfumé le bouillon !'],
 ['Botaniste','Les abeilles boudent la serre depuis ce matin.','Et si on ouvrait une fenêtre ?','Bonne idée. Les fleurs du pré leur montreront le chemin.','Tu connais leurs fleurs préférées ?','La menthe en été. On partage la récolte.'],
 ['Lapidaire','J’ai trouvé une pierre qui ressemble à un petit ciel étoilé.','Tu vas la tailler ?','Non, je veux garder cette drôle de forme.','Où l’as-tu trouvée ?','Au pied de la roche, en cherchant des morilles pour le dîner.']
 ]
 const recettes=[
 ['Carottes confites',{Carotte:1,Baies:2},36,0],
 ['Papillote du lac',{Poisson:1,Menthe:1},46,4],
 ['Velouté de Mina',{Carotte:1,Morille:1},39,7],
 ['Infusion des prés',{Menthe:2,Baies:1},22,12],
 ['Marmite du mineur',{Poisson:1,Morille:1,Carotte:1},60,15]
 ]
 const journal=()=>S.bourg83??={jour:{},livre:{}}
 function discuter(i,choix=-1){
  const [metier,intro,a,b,c,d]=gens[i],n=jobs[i][0],j=journal()
  let gain=0,appris=false
  if(choix>=0&&j.jour[i]!==day()){
   j.jour[i]=day();gain=Math.min(5,100-(S.friends[i]||0));S.friends[i]=(S.friends[i]||0)+gain
   if(!j.livre[i]){j.livre[i]=true;appris=true}
   save()
  }
  handlers=[]
  let coeur=S.friends[i]||0
  parler93(i,choix<0?intro:choix?d:b,(appris?'<div class="voeu93 pret93b"><span>'+supply('Morille')+'</span><div><b>Nouvelle recette : '+recettes[i][0]+'</b><small>À cuisiner autour d’un feu de camp</small></div></div>':'')+(gain?'<p class="gain93">♥ +'+gain+' en amitié</p>':''),
   (choix<0?btn(a,()=>discuter(i,0),'green')+btn(c,()=>discuter(i,1),'green'):'')+btn('Revenir',()=>talk(i))+btn('Au revoir',closeUI))
 }
 function recette(i){
  if(i<5&&!journal().livre[i])return
  const [nom,besoin,faim,pv]=i>=5?special(i-5):recettes[i],a=S.team[0]
  if(S.food>=99.96&&(!pv||a.hp>=max(a)))return msg('Ton équipe et toi êtes déjà en forme.')
  for(let [k,n] of Object.entries(besoin))if((k==='Baies'?count27(k):S.bag[k]||0)<n)return msg('Il manque un ingrédient.')
  for(let [k,n] of Object.entries(besoin))use(k,n)
  S.food=Math.min(100,S.food+faim);a.hp=Math.min(max(a),a.hp+pv)
  save();barUpdate();closeUI();note(613,.25);msg(nom+' · Bon appétit !')
 }
 function special(i){return [['Morille à la braise','Thé vert glacé','Cèpe en croûte','Tisane des neiges'][i],{[rare89[i]]:1},38,10]}
 function livre(lit){
  return recettes.concat(rare89.map((n,i)=>special(i))).map(([n,besoin,faim,pv],i)=>{
   if(i>=5&&!S.bag[rare89[i-5]])return ''
   if(i<5&&!journal().livre[i])return '<p>Recette à découvrir avec '+jobs[i][0]+'</p>'
   let ok=lit&&Object.entries(besoin).every(([k,v])=>(k==='Baies'?count27(k):S.bag[k]||0)>=v)
   return '<div class="plat83"><b>'+n+'</b><small>'+Object.entries(besoin).map(([k,v])=>v+' × '+k).join(' · ')+'<br>+'+faim+' satiété'+(pv?' · +'+pv+' PV':'')+'</small>'+(ok?btn('Cuisiner',()=>recette(i),'green'):'<small>'+(lit?'Ingrédients manquants':'Feu éteint')+'</small>')+'</div>'
  }).join('')
 }
 // Petites scènes derrière les croisillons. Une seule texture par métier.
 function vitrine(i){
  let c=document.createElement('canvas');c.width=192;c.height=224
  const a=c.getContext('2d'),rect=(x,y,w,h,k)=>{a.fillStyle=k;a.fillRect(x,y,w,h)}
  const grad=a.createLinearGradient(0,0,180,224)
  grad.addColorStop(0,'#614043');grad.addColorStop(.57,'#d39252');grad.addColorStop(1,'#674035')
  rect(0,0,192,224,grad)
  for(let x=0;x<192;x+=31)rect(x,0,3,224,'#563c362d')
  for(let y of [81,166]){
   rect(8,y,176,12,'#75422c');rect(8,y,176,3,'#ecad60')
   for(let j=0;j<6;j++){
    let x=16+26*j,k=['#94b98c','#db6351','#fdcd87','#7997b6','#b8694d'][(i+j+y)%5]
    if(i===4||i===5){let h=26+Math.sin(j*4)*14;rect(x,y-h,20,h,k);rect(x+3,y-h+5,14,4,cream)}
    else if(i===1||i===2||i===3){rect(x+2,y-23,19,23,k);rect(x+6,y-30,11,9,cream);rect(x+4,y-15,15,6,'#ffe6b5')}
    else{rect(x,y-19,18,19,'#c45b33');for(let s of [-1,1]){a.fillStyle=s>0?'#84ae63':'#546f48';a.beginPath();a.ellipse(x+9+s*5,y-30,7,18,s*.51,0,7);a.fill()}}
   }
  }
  for(let s of [0,1]){
   a.fillStyle=['#a6423c','#34796a','#975a6a'][i%3]
   a.beginPath();a.moveTo(s*192,0);a.lineTo(s?120:72,0);a.quadraticCurveTo(s?154:38,103,s?179:13,140);a.lineTo(s*192,224);a.fill()
  }
  rect(0,0,192,11,'#ffdea4');rect(0,196,192,28,'#98634c')
  let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  return new T.MeshBasicMaterial({map})
 }
 let panes=[],hinges=[],plane=new T.PlaneGeometry(.906,1.04)
 for(let [i,a] of fronts.slice(0,11).entries()){
  let hinge=a.userData.porte83
  if(hinge){
   let sign=villageLights31[i].sign
   if(sign)hinge.attach(sign)
   hinges.push({hinge,i,k:0})
  }
  let m=vitrine(i);panes.push(m)
  for(let s of [-1,1]){
   let v=new T.Mesh(plane,m);a.add(v);v.position.set(s*1.54,1.49,2.073)
  }
 }
 const marchands=['Suzon des vergers','Jules du quai','Éline des bois','Nils des sommets']
 function offre(){
  let num=Math.floor(day()/7)%4,k=['Menthe','Poisson','Morille','Cristal'][num],prix=[3,6,9,15][num]
  return '<div class="lot40">'+supply(k)+'<b>'+marchands[num]+'</b><small>'+k+' · une fois ce lundi</small>'+(S.offre83===day()?'Épuisé':btn(prix+' pièces',()=>{
   if(day()%7||S.offre83===day()||Math.floor(day()/7)%4!==num)return
   if(S.money<prix)return msg('Il manque des pièces.')
   S.offre83=day();S.money-=prix;S.bag[k]=(S.bag[k]||0)+1;save();barUpdate();market40.market(false,'Bonne route !')
  }))+'</div>'
 }
 let clock=-1
 function frame(dt,light){
  if(room>=0||intro)return
  if(clock!==Math.floor(S.clock)){
   clock=Math.floor(S.clock)
   panes.forEach((m,i)=>m.color.setScalar(closed31(i)?.17:.79+(1-light)*.47))
  }
  for(let h of hinges){
   let q=items[h.i],d=dist(pos.x,pos.z,q.x,q.z),open=!closed31(h.i)&&!flight18&&(d<1.38||residents31.some(v=>v.obj.visible&&dist(v.x,v.z,q.x,q.z)<.88))
   if(h.k===+open)continue
   h.k+=(+open-h.k)*(1-Math.exp(-dt*9));if(Math.abs(h.k-+open)<.001)h.k=+open
   h.hinge.rotation.y=-1.24*ease(h.k)
  }
  for(let w of residents31){
   if(!w.obj.visible||w.activity31!=='banc'||w.sit31<.9)continue
   let eat=Math.max(0,Math.sin(tick*1.78+w.i))**3
   if(!w.fruit83){let hand=w.obj.userData.limbs[1].arm;w.fruit83=O(hand,'#f28a43',0,-.34,.1,.18,.18,.18)}
   w.obj.userData.limbs[1].arm.rotation.x=-.83-eat*1.16
   w.fruit83.visible=true
  }
  for(let w of residents31)if(w.fruit83&&w.activity31!=='banc')w.fruit83.visible=false
 }
 return {discuter,livre,recette,offre,frame,hinges}
})()

// Le bivouac transportable et les récoltes sont enregistrés avec la partie.
const bois85=(()=>{
 const bundles=new Map(),foyer=group(world),feu=group(foyer),stat=group(foyer),ash=group(foyer)
 foyer.visible=false
 for(let j=0;j<10;j++){
  let a=j*.628
  L(stat,j%2?'#887775':'#afa599',.43*Math.sin(a),.105,.43*Math.cos(a),.29,.21,.27)
 }
 for(let s of [-1,1]){
  C(stat,wood,0,.126,.11*s,.14,.72,.14).rotation.set(.23*s,0,1.52)
  C(stat,dark,.53*s,.51,0,.066,.98,.066).rotation.z=s*.1
  K(feu,s===1?'#ff8b38':'#ffb63f',s*.095,.47,.03,.35,.76,.32).rotation.z=-s*.2
 }
 C(stat,wood,0,1,0,.074,1.01,.074).rotation.z=1.57
 C(stat,dark,0,.79,0,.046,.42,.046)
 O(stat,'#414450',0,.58,.02,.57,.45,.57);C(stat,'#e5af6a',0,.714,.02,.5,.055,.5)
 C(stat,'#714835',0,.745,.02,.15,.092,.15)
 batch(stat)
 let halo=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ff944a',opacity:.68,depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
 halo.scale.set(2.46,2.46,1);halo.position.y=.38;feu.add(halo)
 for(let j=0;j<6;j++)O(ash,cream,0,0,0,.05,.05,.05)
 let q=null,collision=null
 const brins=[],flat85=new T.Matrix4().makeScale(0,0,0)
 function degager(x,z){
  const m=new T.Matrix4()
  for(let o of fixed.children){
   if(!o.isInstancedMesh||![cone,ball,low].includes(o.geometry))continue
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,m);let p=m.elements
    if(Math.abs(p[12]-x)>.85||Math.abs(p[14]-z)>.85||Math.abs(p[13]-high(x,z))>.84||Math.abs(p[5])>1.08||Math.abs(p[0])>1)continue
    brins.push([o,i,m.clone()]);o.setMatrixAt(i,flat85);o.instanceMatrix.needsUpdate=true
   }
  }
 }
 function redresser(){
  for(let [o,i,m] of brins){o.setMatrixAt(i,m);o.instanceMatrix.needsUpdate=true}
  brins.length=0
 }
 function remove(it){let j=items.indexOf(it);if(j>=0)items.splice(j,1)}
 function retirer(){
  redresser();remove(q);q=null;if(collision)collision.active=false;gridCache.clear();links.clear();foyer.visible=false;delete S.bivouac85;save();closeUI();msg('Bivouac rangé.')
 }
 function installer(){
  let c=S.bivouac85
  if(!c||q)return
  degager(c.x,c.z);foyer.visible=true;foyer.position.set(c.x,high(c.x,c.z),c.z)
  if(!collision){block(c.x,c.z,.86,.75);collision=blocks.at(-1)}
  collision[0]=c.x;collision[1]=c.z;collision.active=true;gridCache.clear();links.clear()
  q=item(c.x,c.z,'Mon bivouac',menu,foyer,1.69)
 }
 function clair(x,z){
  if(x> -11&&x< -3&&z>13&&z<20)return false // Cultures du sud
  if(stems31.some(s=>dist(s.x,s.z,x,z)<.71)||tufts.some(s=>dist(s.x,s.z,x,z)<.68)||!plantRoom30(x,z,.58)||isle18(x,z)>=0||!clearLane30(x,z,.57,.57,.34)||!verge49(x,z,1.02)||inSquare48(x,z)||wet(x,z)||deck(x,z)||roofs(x,z,.99)||!free(x,z))return false
  if(items.some(a=>a!==q&&dist(a.x,a.z,x,z)<1.9)||tools59.nodes.some(a=>dist(a.x,a.z,x,z)<1.21)||walkers.some(w=>dist(w.x,w.z,x,z)<1.4))return false
  for(let n=0;n<10;n++){
   let a=n*.628,u=x+.62*Math.sin(a),v=z+.62*Math.cos(a)
   if(!free(u,v)||wet(u,v)||Math.abs(high(u,v)-high(x,z))>.1)return false
  }
  return true
 }
 function poser(){
  if(S.bivouac85)return menu()
  if(room>=0||battle||intro||flight18||cast||ride||rowing48||jy||sitting||run17||placing||tools59.busy||isle18(pos.x,pos.z)>=0)return msg('Descends à pied dans la vallée.')
  if(!S.bag.Bois)return msg('Prévois un morceau de bois.')
  for(let i=0;i<36;i++){
   let a=hero.rotation.y+(i%2?1:-1)*Math.ceil(i/2)*.34,r=i<18?1.24:1.55,x=pos.x+Math.sin(a)*r,z=pos.z+Math.cos(a)*r
   if(!clair(x,z))continue
   S.bag.Bois--;S.bivouac85={x,z,fin:S.clock+240};installer();save();closeUI();nearby();msg('Feu allumé pour 4 heures · E pour cuisiner');return
  }
  msg('Choisis une prairie plane à l’écart des chemins.')
 }
 function menu(){
  let c=S.bivouac85
  if(!c)return
  $('toast').hidden=true
  let lit=c.fin>S.clock,proche=room<0&&dist(pos.x,pos.z,c.x,c.z)<1.9&&!flight18&&!rowing48
  handlers=[]
  show('Mon bivouac','<p>'+(lit?'Braises pour '+Math.ceil(c.fin-S.clock)+' min de jeu':'Le foyer est éteint.')+'</p>'+
   (proche?(lit?'':btn('Rallumer · 1 bois',()=>{if(!S.bag.Bois)return msg('Il manque du bois.');S.bag.Bois--;c.fin=S.clock+240;save();menu()},'green'))+
    btn('Se reposer jusqu’à l’aube',()=>{c.fin=0;rest(0,(1830-S.clock%1440)%1440||1440);closeUI()})+
    (lit?btn('Griller 1 poisson',()=>{if(!S.bag.Poisson||S.food>=99.96)return msg('Il faut un poisson et un peu d’appétit.');S.bag.Poisson--;S.food=Math.min(100,S.food+45);save();closeUI();msg('Poisson grillé · +45 satiété')},'green'):''):
   btn('Rejoindre',()=>{if(room>=0||flight18||rowing48||!q)return msg('Retourne en plein air.');closeUI();go(c.x,c.z,q)},'green'))+
   btn('Ranger le camp',retirer)+'<h2>Carnet de cuisine</h2>'+bourg83.livre(proche&&lit)+btn('Retour',closeUI),'camp85')
 }
 function ramasser(t){
  let e=S.coupes72?.[t.id],b=bundles.get(t.id)
  if(!b||!e?.bois||tick<(b.ready||0)||(dist(pos.x,pos.z,b.x,b.z)>1.95&&dist(pos.x,pos.z,t.x,t.z)>1.66))return
  S.bag.Bois=(S.bag.Bois||0)+e.bois;let n=e.bois;delete e.bois
  b.obj.visible=false;remove(b);bundles.delete(t.id)
  for(let v of b.obj.children){if(v.isInstancedMesh)v.dispose();else if(v.isSprite)v.material.dispose()}
  b.obj.removeFromParent()
  save();barUpdate();note(530,.14);msg('+'+n+' bois · Replante une graine ou laisse la forêt repousser.')
 }
 function chute(t){
  let best=-1,dir=0
  for(let j=0;j<16;j++){
   let a=j*.392699,dx=Math.sin(a),dz=Math.cos(a),score=0
   for(let n=1;n<10;n++){
    let u=t.x+dx*.42*n,v=t.z+dz*.42*n
    if(!free(u,v)||dist(pos.x,pos.z,u,v)<.7||wet(u,v))break
    score++
   }
   if(score>best){best=score;dir=a}
  }
  t.angle85=dir;t.long85=best*.42
  return dir
 }
 function spawn(t,e){
  if(!e.bois||bundles.has(t.id))return
  let a=e.a||0,len=clamp((e.len||1.25)*.46,.65,1.28)
  let x=t.x+Math.sin(a)*len,z=t.z+Math.cos(a)*len
  if(!free(x,z)){x=t.x;z=t.z+.31}
  let g=group(world,x,high(x,z),z);g.rotation.y=a
  for(let j=-1;j<=1;j++){
   let y=j?.12:.29
   C(g,j?'#8f5331':'#a5693b',j*.13,y,0,.233,.82,.233).rotation.x=1.571
   for(let s of [-1,1])C(g,'#f1bd76',j*.13,y,s*.415,.19,.018,.19).rotation.x=1.571
  }
  for(let k of [-1,1])B(g,'#dbad62',0,.26,k*.23,.49,.055,.055)
  batch(g)
  let spark=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#ffd65d',depthWrite:false,transparent:true,opacity:.63,blending:T.AdditiveBlending}))
  spark.position.y=.53;spark.scale.setScalar(1.02);g.add(spark)
  let b=item(x,z,'Ramasser · '+e.bois+' bois',()=>ramasser(t),g,1.72)
  b.ready=(t.debut??-100)+1.08;b.obj.visible=false;b.log85=true;bundles.set(t.id,b)
 }
 function frame(){
  if(room>=0||intro)return
  if(S.bivouac85){
   installer()
   ash.visible=feu.visible=S.bivouac85.fin>S.clock
   if(feu.visible){
    feu.scale.y=.94+.13*Math.sin(tick*9)
    ash.children.forEach((v,i)=>{let p=(tick*.48+i/6)%1;v.position.set(.13*Math.sin(i+tick)+.2*p,.89+p,.085*Math.sin(5*p+i));v.scale.setScalar(.03+p*.12)})
   }
  }
  for(let b of bundles.values()){
   let k=tick-b.ready
   b.obj.visible=k>=0;b.obj.position.y=high(b.x,b.z)+(k>0&&k<.42?.24*Math.sin(k*7.48):0)
  }
 }
 return {menu,poser,frame,chute,spawn,ramasser,bundles,clair}
})()

const rare89=['Morille blonde','Menthe citron','Cèpe ambré','Étoile de givre']
const rareColors89=['#e6ab55','#90d667','#c55230','#89cdeb']
rare89.forEach((nom,i)=>{
 let c=rareColors89[i]
 supplies[nom]=['#fff2d6','Récolte rare · '+seasons[i]+'. À préparer au bivouac.',i%2?
 '<path fill="'+c+'" d="M32 54Q26 17 58 9Q56 42 32 54M27 48Q6 42 6 16Q25 16 27 48"/><path stroke="#43825d" stroke-width="3" d="M31 59L45 25M32 57L17 30"/>':
 '<path fill="#edc891" d="M26 26H38L43 54H20Z"/><path fill="'+c+'" d="M6 36Q8 5 31 5T58 36Z"/><circle fill="#fff1bc" cx="26" cy="21" r="6"/>']
 S.bag[nom]??=0
})
function cueillette89(g){
 if(!g.userData.rare89)return
 const k=rare89[season()]
 S.bag[k]=(S.bag[k]||0)+1;save();barUpdate();msg('Trouvaille de saison · +1 '+k)
}
const patine89=(()=>{
 const plantes=tools59.nodes.filter(n=>n.herbe89)
 let last=-1,previous=0,next=0,from=room
 const plane=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 const contact=new T.InstancedMesh(plane,new T.MeshBasicMaterial({map:glowTex,color:'#432b26',depthWrite:false,transparent:true,opacity:.43,polygonOffset:true,polygonOffsetFactor:-1}),arbors.length+80)
 const proxy=new T.Object3D();let j=0
 function ombre(x,y,z,w,d){
  proxy.position.set(x,y+.052,z);proxy.scale.set(w,1,d)
  let dx=(high(x+.3,z)-high(x-.3,z))/.6,dz=(high(x,z+.3)-high(x,z-.3))/.6
  proxy.rotation.set(-Math.atan(dz),0,Math.atan(dx));proxy.updateMatrix();contact.setMatrixAt(j++,proxy.matrix)
 }
 for(let [x,z,r] of arbors)if(r>.38)ombre(x,high(x,z),z,r*2.7,r*2.2)
 for(let i=0;i<11;i++)for(let s of [-1,0,1]){
  let [x,z]=local(i,s*1.78,1.96);ombre(x,high(x,z),z,2.85,1.41)
 }
 contact.count=j;contact.renderOrder=1;world.add(contact)
 // Pierres de fondation, ferronneries, joints d’angle et suspensions.
 // Le fondu se superpose au rendu, sans interrompre les commandes.
 let veil=document.createElement('div');veil.id='fade89';document.body.append(veil)
 for(let n of plantes){
  let rare=n.rare89=group(n.obj,.34,0,.03)
  C(rare,cream,0,.185,0,.09,.38,.09)
  O(rare,'#ffd582',0,.35,0,.32,.28,.33)
  let v=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:'#fff6ac',depthWrite:false,transparent:true,blending:T.AdditiveBlending}))
  rare.add(v);v.position.y=.36;v.scale.setScalar(.91)
 }
 let pane=-1
 function update(dt,light){
  if(from!==room){
   from=room
   if(!intro&&opts.fx!==false&&!matchMedia('(prefers-reduced-motion: reduce)').matches)veil.animate([{opacity:.55},{opacity:0}],{duration:285,easing:'ease-out'})
  }
  let now=performance.now()
  update.skip=now-previous<(eco63()?68:first?34:49)
  if(!update.skip)previous=now
  if(room>=0||intro)return
  contact.visible=opts.contact34!==false&&!eco63()
  if(last!==day()){
   last=day()
   plantes.forEach((n,i)=>{
    const rare=n.obj.userData.rare89=(i+day()*3)%5===0
    n.rare89.visible=rare
    n.rare89.children[1].material=mats[rareColors89[season()]]??=new T.MeshStandardMaterial({color:rareColors89[season()]})
    n.label='Cueillir · '+n.herbe89+(rare?' et '+rare89[season()]:'')
   })
  }
  if(now>next){
   next=now+100
   for(let n of plantes)if(n.rare89.visible)n.rare89.children[2].material.opacity=.51+.29*Math.sin(tick*3+n.x)
  }
 }
 return update
})()

const climat77=(()=>{
 const brume=group(world),voile=new T.SpriteMaterial({map:glowTex,color:'#ffeed4',depthWrite:false,transparent:true})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),peach=new T.Color('#ff9a6e'),snow=[]
 for(let i=0;i<24;i++){
  let s=new T.Sprite(voile);s.scale.set(10+i%6,1.3+i%3*.45,1);brume.add(s)
 }
 for(let a of fronts.slice(0,11))for(let side of [-1,1]){
  let r=group(a,side*1.43,3.43,0);r.rotation.z=-side*.59
  let cap=B(r,'#f1faff',0,.19,0,3.55,.14,4.76)
  cap.castShadow=false;snow.push(cap)
 }
 let next=0,pulse=0,level=0
 function rumble(){
  if(!audioCtx||mute||!opts.volume||S.sky!==2||room>=0||battle)return
  let ctx=audioCtx,b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0)
  for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  let a=ctx.createBufferSource(),f=ctx.createBiquadFilter(),v=ctx.createGain(),t=ctx.currentTime
  f.type='lowpass';f.frequency.value=170;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.42*opts.volume,t+.14);v.gain.exponentialRampToValueAtTime(.0001,t+1.94)
  a.buffer=b;a.connect(f).connect(v).connect(ctx.destination);a.start()
 }
 return(dt,h,dusk)=>{
  let out=room<0,win=season()===3,wet=S.sky===2
  level=win?clamp(level+dt*(wet?.066:-.006),.12,1):0
  for(let a of snow){a.visible=level>0;if(level){a.scale.y=.035+.17*level;a.position.y=.2+a.scale.y*.5}}
  brume.visible=out&&h>4.6&&h<8.6
  if(brume.visible){
   voile.opacity=.21*Math.sin((h-4.6)*Math.PI/4)
   brume.children.forEach((s,i)=>{let x=(i*17.77+tick*.38)%48-24,z=(i*13.4)%37-18;s.position.set(x,groundY(x,z)+.58,z)})
  }
  if(!out)return
  sun.color.lerp(peach,dusk*.65);scene.background.lerp(peach,dusk*.42)
  if(!wet||win){next=tick+5;pulse=0}
  else if(tick>next){next=tick+19+Math.random()*29;pulse=reduced.matches||opts.fx===false?0:.68;setTimeout(rumble,850+Math.random()*1300)}
  if(pulse>.001){pulse*=Math.exp(-dt*5);sky.intensity+=pulse;sun.intensity+=pulse*.8;scene.background.lerp(new T.Color('#f3f5ff'),pulse)}
 }
})()

// 0.96 · Chaque jour une surprise : cadeau, vedette, trésors de saison et créatures du moment.
var vedette96id=-1
function taux96(i){return i===S.promis96?1:i===vedette96id?.125:.025}
const date96=()=>new Date().toLocaleDateString('sv')
const natif96=new Set(items.filter(q=>q.obj?!walkers.includes(q):true)),bases96=[...natif96].filter(q=>Math.abs(q.x)<20.5&&Math.abs(q.z)<19.5)
const proches96=[...new Set(walkers.filter(w=>!w.npc&&Math.abs(w.X)<22&&Math.abs(w.Z)<21&&![7,8,12,16].includes(w.i)).map(w=>w.i))].sort((a,b)=>a-b)
const cond96=i=>i===10?2:i===11?3:i>=25?species68[i-25][7]:0
const groupes96=[2,3,1].map(c=>[c,names.map((_,i)=>i).filter(i=>cond96(i)===c)])
const cadeaux96=[[{Cocon:3},0],[{Potion:2,Graine:2},0],[{},60],[{Graine:5,Carotte:2},0],[{Cristal:2},0],[{Cocon:5},40],[{},0]]
const saison96=[['fleurs de printemps','Couronne de fleurs'],['coquillages d’été','Ruban de plage'],['feuilles d’automne','Feuilles dorées'],['flocons d’hiver','Cristaux de neige']]
const BUT96=12,PARJOUR96=5
function embleme96(k){
 let t=(d,f,x='')=>'<path fill="'+f+'" d="'+d+'" '+x+'/>',g=[
  [0,72,144,216,288].map(a=>'<ellipse cx="32" cy="17" rx="9" ry="12" fill="#ff9ec4" transform="rotate('+a+' 32 32)"/>').join('')+'<circle cx="32" cy="32" r="8" fill="#ffd24a"/>',
  t('M32 56L8 28Q12 10 32 9Q52 10 56 28Z','#ffc9a3')+t('M32 55L20 13M32 55V10M32 55L44 13','none','stroke-width="2"')+t('M23 53h18l-3 6H26Z','#ef9a78'),
  t('M32 5L38 18L50 12L47 26L59 29L48 38L51 47L36 45L32 50L28 45L13 47L16 38L5 29L17 26L14 12L26 18Z','#ee8434')+t('M32 22V60','none','stroke-width="3"'),
  [0,60,120].map(a=>'<g transform="rotate('+a+' 32 32)"><path fill="none" stroke="#4d8fb8" stroke-width="8" d="M32 6V58"/><path fill="none" stroke="#dff6ff" stroke-width="4" d="M32 6V58M25 12L32 19L39 12M25 52L32 45L39 52"/></g>').join('')
 ][k]
 return '<svg viewBox="0 0 64 64" aria-hidden="true" style="stroke:none"><g stroke="#4b2a28" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+g+'</g></svg>'
}
function tresor96(){let t=S.tresor96;if(!t||!Array.isArray(t.n))t=S.tresor96={jour:-1,pris:[],n:[0,0,0,0]};if(t.jour!==day()){t.jour=day();t.pris=[]}return t}
// Objets lumineux posés près des chemins, à ramasser en marchant dessus.
const nid96=new T.Group();nid96.visible=false;scene.add(nid96)
let places96=[],jourPose96=-1
function poser96(){
 let d=day(),k=season(),g=d*7919+17,al=()=>((g=(g*16807+11)%2147483647)/2147483647);for(let n=0;n<5;n++)al()
 jourPose96=d;places96=[];nid96.clear()
 for(let n=0;n<240&&places96.length<PARJOUR96;n++){
  let q=bases96[Math.floor(al()*bases96.length)],a=al()*7,x=q.x+Math.cos(a)*2.1,z=q.z+Math.sin(a)*2.1
  if(!free(x,z)||!free(x+.45,z)||!free(x-.45,z)||!free(x,z+.45)||!free(x,z-.45)||dist(x,z,0,0)<4||places96.some(p=>dist(p.x,p.z,x,z)<6))continue
  let o=group(nid96,x,groundY(x,z),z),f=group(o,0,.62,0),c=['#ff5fa2','#ff9a5c','#f0701c','#7fd2ff'][k];f.scale.setScalar(1.15)
  let m=new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.5,roughness:.5})
  if(k===0){for(let j=0;j<5;j++)O(f,m,.17*Math.sin(j*1.257),.17*Math.cos(j*1.257),0,.25,.25,.1);O(f,gold,0,0,.03,.19,.19,.12)}
  if(k===1){for(let j=-2;j<=2;j++){let e=O(f,j%2?cream:m,j*.085,.03-.02*Math.abs(j),0,.14,.42,.13);e.rotation.z=-j*.32}O(f,m,0,-.19,0,.2,.11,.13)}
  if(k===2){for(let j=-1;j<=1;j++){let e=O(f,m,j*.13,.05-.05*Math.abs(j),0,.2,.42,.07);e.rotation.z=-j*.75}C(f,wood,0,-.25,0,.04,.26,.04)}
  if(k===3)for(let j=0;j<3;j++){let e=B(f,m,0,0,0,.08,.56,.08);e.rotation.z=j*Math.PI/3}
  let rai=mesh(o,new T.CylinderGeometry(.3,.4,2.6,24,1,true),new T.MeshBasicMaterial({color:c,map:rayon110(),forceSinglePass:true,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}),0,1.3,0,1,1,1);rai.castShadow=rai.receiveShadow=false
  places96.push({x,z,o,f,id:places96.length})
 }
}
function vie96(){
 let ok=S.name&&!intro&&room<0&&!battle&&!hall21&&!run17
 nid96.visible=!!ok;if(!ok)return
 if(jourPose96!==day())poser96()
 let t=tresor96()
 for(let p of places96){
  let pris=t.pris.includes(p.id);p.o.visible=!pris;if(pris)continue
  p.f.rotation.y=tick*1.5+p.id;p.f.position.y=.78+.09*Math.sin(tick*2.4+p.id)
  if(!flight18&&!cast&&dist(p.x,p.z,pos.x,pos.z)<1.05)ramasser96(p)
 }
}
function ramasser96(p){
 let t=tresor96(),k=season();if(t.pris.includes(p.id))return
 t.pris.push(p.id);t.n[k]++;S.trouves96=(S.trouves96||0)+1;S.money+=3;note(880,.12,.05,1320);save();barUpdate()
 if(t.n[k]===BUT96){S.parure96=k;habiller96();save();fete92('Collection terminée',saison96[k][1],'<div class="vedette92 embleme96">'+embleme96(k)+'</div><em>Nouvelle parure pour ton chapeau !</em>',4200)}
 else msg('Trésor de saison · '+(t.n[k]<BUT96?t.n[k]+' / '+BUT96+' · ':'')+'+3 pièces')
}
// Rayon de lumière qui s'éteint en montant, sans bord visible.
function rayon110(){if(rayon110.t)return rayon110.t;let c=document.createElement('canvas');c.width=8;c.height=128;let x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'#000');g.addColorStop(.45,'#2c2c2c');g.addColorStop(1,'#cfcfcf');x.fillStyle=g;x.fillRect(0,0,8,128);rayon110.t=new T.CanvasTexture(c);rayon110.t.colorSpace=T.SRGBColorSpace;return rayon110.t}
function points96(c,k){
 if(!nid96.visible)return
 let t=tresor96()
 for(let p of places96){if(t.pris.includes(p.id))continue
  let x=(p.x-pos.x)*k,y=(p.z-pos.z)*k;if(Math.hypot(x,y)>146)continue
  c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle='#fff';c.fillRect(-7,-7,14,14);c.fillStyle=['#ef5f9a','#f08a55','#d9691c','#4aa6d6'][season()];c.fillRect(-4.500,-4.500,9,9);c.restore()}
}
// Parures : décorations posées sur le chapeau.
const parure96=group(hero.userData.a);let mise96=null
function habiller96(){
 let k=S.parure96??null;if(k===mise96)return
 mise96=k;parure96.clear();if(k===null||!saison96[k])return
 let tour=(n,f,a0=0)=>{for(let j=0;j<n;j++){let a=a0+j*Math.PI*2/n;f(.46*Math.sin(a),.46*Math.cos(a),a,j)}}
 if(k===0)tour(9,(x,z,a,j)=>{let c=['#ff9ec4','#fff3d6','#b28ce8'][j%3];for(let n=0;n<4;n++)O(parure96,c,x+.06*Math.cos(n*1.57),1.43,z+.06*Math.sin(n*1.57),.1,.07,.1);O(parure96,gold,x,1.465,z,.07,.06,.07)})
 if(k===1){C(parure96,'#5cb9d3',0,1.43,0,.875,.11,.855);tour(7,(x,z,a,j)=>{for(let n=-1;n<=1;n++)O(parure96,j%2?'#ffb98a':'#fff3e0',x*1.02+Math.cos(a)*n*.04,1.45,z*1.02-Math.sin(a)*n*.04,.07,.13,.07)})}
 if(k===2)tour(11,(x,z,a,j)=>{let e=O(parure96,['#e2622d','#f2a53a','#b5432e'][j%3],x,1.43,z,.2,.07,.13);e.rotation.y=a+.6})
 if(k===3)tour(8,(x,z,a,j)=>{let e=mesh(parure96,gem90,j%2?'#dff6ff':'#8fd0f0',x,1.46,z,.1,j%2?.22:.3,.1);e.rotation.set(Math.cos(a)*.35,0,-Math.sin(a)*.35)})
}
const duree96=u=>{let m=Math.max(1,Math.round(u/180));return 'dans '+m+' min'}
function quand96(c){
 let m=S.clock%1440,nuit=m<360||m>=1140
 if(c===2)return nuit?[true,'Dehors jusqu’au lever du jour']:[false,'À la tombée de la nuit, '+duree96(1140-m)]
 if(c===1)return !nuit?[true,'Dehors jusqu’à la nuit']:[false,'Au lever du jour, '+duree96((1800-m)%1440)]
 return S.sky===2?[true,season()===3?'Dehors tant qu’il neige':'Dehors tant qu’il pleut']:[false,season()===3?'À la prochaine neige':'À la prochaine pluie']
}
function carnet96(){
 return '<div class="moment96">'+groupes96.map(([c,ids])=>{let [ici,txt]=quand96(c);return '<section class="'+(ici?'ici96':'')+'"><b>'+['','☀️ Créatures du jour','🌙 Créatures de la nuit',season()===3?'❄️ Créatures de la neige':'🌧️ Créatures de la pluie'][c]+'</b><small>'+(ici?'● ':'')+txt+'</small><div>'+ids.map(i=>'<span class="'+(S.seen[i]?'':'mystery39')+'" title="'+(S.seen[i]?names[i]+' · ':'Espèce à découvrir · ')+spots[i].split(' · ')[0]+'">'+portrait({i,rare:S.seen[i]===2},46)+'</span>').join('')+'</div></section>'}).join('')+'</div>'
}
function jour96(){
 let t=tresor96(),k=season(),j=day()%7,v=vedette96id,lieu=v>=0?spots[v].split(' · ')[0]:'',d=daily(),faits=goals.filter(([q])=>d.done[q]).length,cad=S.cadeau96
 let parures=saison96.map((p,i)=>t.n[i]>=BUT96?btn(embleme96(i)+'<span>'+p[1]+'</span>',()=>{S.parure96=S.parure96===i?null:i;habiller96();save();jour96()},'parure96 '+(S.parure96===i?'mise96':'')):'').join('')
 lieu94('Aujourd’hui dans la vallée',seasons[k].toUpperCase()+' · JOUR '+(j+1)+' SUR 7','',[
  v>=0?[portrait({i:v,rare:S.promis96===v},46),'La vedette : '+(S.seen[v]?names[v]:'une espèce à découvrir'),S.promis96===v?'Elle t’attend dans sa robe brillante !':lieu+' · 5 fois plus de chances d’être brillante',()=>{closeUI();if(room>=0)leave();let w=walkers.find(w=>!w.npc&&w.i===v&&!(w.until>tick));w?go(w.x,w.z,w):msg('Elle revient dans un instant.')},'fort94']:null,
  [embleme96(k),'Trésors : '+saison96[k][0],Math.min(t.n[k],BUT96)+' / '+BUT96+' pour la parure · '+(PARJOUR96-t.pris.length?'encore '+(PARJOUR96-t.pris.length)+' à trouver aujourd’hui':'tous trouvés aujourd’hui'),()=>{closeUI();msg('Cherche les losanges colorés sur la minicarte.')}],
  ['menu3','Défis du jour',S.guide?'Après ta première journée':faits+' sur 3 terminés · 30 pièces chacun',()=>journal61(1)],
  j===0?['menu0','Marché du lundi','Il est ouvert aux Deux Rives',calendar,'fort94']:j===5?['Baie Lune',festivals[k],S.fete===day()?'Fête réussie !':'C’est aujourd’hui · 50 pièces à gagner',calendar,S.fete===day()?'':'fort94']:['menu4','Calendrier',j<5?festivals[k]+' dans '+(5-j)+' jour'+(5-j>1?'s':''):'Marché dans '+(7-j)+' jour',calendar],
  typeof tour106==='undefined'||S.guide?null:['Cristal','La tour de l’horizon','Record : étage '+(S.tour?.best||0)+' · nouveaux adversaires chaque semaine',tour106.aller],
  typeof oeufs103==='undefined'||S.guide?null:[oeufs103.dessin(S.oeufs?.[0]||{i:0},36),'Nids du jour',oeufs103.reste().length?'À trouver : '+oeufs103.reste().map(v=>oeufs103.region103[v.r]).join(' et '):'Tous trouvés. De nouveaux œufs demain.',oeufs103.couveuse],
  cad?.date===date96()?['Potion','Cadeau du jour','Déjà reçu. Le prochain t’attend demain.',cadeau96]:null
 ],carnet96()+(parures?'<p class="dit90">Tes parures de chapeau</p><div class="parures96">'+parures+'</div>':''),['#b4527c','#2a8a94','#a8562a','#47719c'][k])
}
// Cadeau quotidien : une journée manquée ne fait rien perdre.
const pret96=()=>!S.guide&&date96()>(S.cadeau96?.date||'')
function cadeau96(){
 let n=(S.cadeau96?.n||0),libre=pret96(),pos7=libre?n%7:(n+6)%7
 show('','<div class="tete90 tete94" style="--fond:#b4527c"><div><small>CADEAU DU JOUR</small><h2>'+(libre?'Un cadeau pour toi !':'À demain !')+'</h2></div></div><p class="dit90">'+(libre?'Un cadeau par jour. Si tu manques une journée, ta place est gardée.':'Le prochain cadeau t’attend demain.')+'</p><div class="semaine96">'+cadeaux96.map(([o,p],i)=>'<div class="'+(i<pos7||!libre&&i===pos7?'fait96':libre&&i===pos7?'auj96':'')+'"><small>'+(i===6?'Le grand jour':'Jour '+(i+1))+'</small>'+(i===6?portrait({i:vedette96id<0?0:vedette96id,rare:true},50)+'<b>Rencontre brillante</b>':(Object.keys(o).map(k=>supply(k)).join('')||icones91.piece)+'<b>'+[...Object.entries(o).map(([k,v])=>'+'+v),...(p?['+'+p+(Object.keys(o).length?' pièces':'')]:[])].join(' · ')+'</b>')+'</div>').join('')+'</div><div class="bas94">'+(libre?btn('Ouvrir mon cadeau',ouvrir96,'green'):btn('Fermer',closeUI))+'</div>','boutique90 lieu94')
}
function ouvrir96(){
 if(!pret96())return closeUI()
 let n=S.cadeau96?.n||0,[o,p]=cadeaux96[n%7]
 S.cadeau96={date:date96(),n:n+1};S.money+=p;for(let [k,v] of Object.entries(o))S.bag[k]=(S.bag[k]||0)+v
 let grand=n%7===6&&vedette96id>=0
 if(grand){S.promis96=vedette96id;relance96()}
 save();barUpdate();closeUI()
 fete92('Cadeau du jour',grand?'Une rencontre brillante':'Bonne journée !',grand?'<div class="vedette92">'+portrait({i:vedette96id,rare:true},112)+'</div><em>Elle t’attend : '+spots[vedette96id].split(' · ')[0]+'</em>':'<div class="butin92">'+(p?icones91.piece+'<b>+'+p+'</b>':'')+Object.entries(o).map(([k,v])=>supply(k)+'<b>× '+v+'</b>').join('')+'</div>',4000)
}
function relance96(){for(let w of walkers)if(!w.npc&&(w.i===vedette96id||w.i===S.promis96)&&!(w.until>tick))w.obj.visible=false}
let dateVue96='',calme96=0,moment96=''
setInterval(()=>{
 if(!S.name||intro)return
 habiller96()
 let libre=$('veil').hidden&&!battle&&!cast&&!flight18&&!run17&&!hall21&&!$('fete92')?.classList.contains('va92')|| $('veil').hidden&&!battle&&!cast&&!flight18&&!run17&&!hall21&&$('fete92')?.hidden
 calme96=libre?calme96+1:0
 if(!battle&&dateVue96!==date96()){
  dateVue96=date96();let n=Math.floor(Date.parse(dateVue96+'T12:00:00Z')/864e5);vedette96id=proches96.length?proches96[n*7%proches96.length]:-1;relance96()
 }
 $('time').classList.toggle('neuf96',pret96())
 if(calme96>=(S.cadeau96?3:12)&&(S.cadeau96||S.histoire100>0||(S.chap92||0)>2)&&pret96()&&room<0){calme96=0;return cadeau96()}
 if(S.guide||calme96<2||room>=0)return
 let m=S.clock%1440,etat=m<360||m>=1140?'nuit':S.sky===2?'pluie':''
 if(etat!==moment96){moment96=etat;if(etat)astuce(etat+'96',etat==='nuit'?'La nuit, d’autres créatures se montrent. Clique sur la date, en haut, pour voir lesquelles.':'Certaines créatures n’aiment que la '+(season()===3?'neige':'pluie')+'. Clique sur la date, en haut, pour les découvrir.')}
},1000)
