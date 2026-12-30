// Les animaux de la vallée : corps, pelage et plumage (matières de pelage.js), squelette, démarche et petites habitudes.
// Un animal est une liste de pièces accrochées à des os. Chaque os tourne autour de son articulation ; les pièces suivent.
const animaux148=(()=>{
 const T=THREE,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs
 const entre=(v,a,b)=>Math.max(a,Math.min(b,v)),doux=t=>{t=entre(t,0,1);return t*t*(3-2*t)},ecart=a=>Math.atan2(sin(a),cos(a))
 const creme='#fff3d4',nuit='#382538',or='#ffd57f'

 // --- Assemblage.
 const q0=new T.Quaternion(),q1=new T.Quaternion(),axeY=new T.Vector3(0,1,0),e0=new T.Euler(0,0,0,'YXZ'),v0=new T.Vector3(),s0=new T.Vector3(),M0=new T.Matrix4()
 function monter(parent,cle,espece,...options){
  let g=new T.Group();parent.add(g)
  let d=espece(...options),parts=pelage147.creer(g,'animal'+cle,()=>d.pieces,d.taille),os={}
  for(let n in d.os){let [p,x=0,y=0,z=0]=d.os[n];os[n]={p:os[p]||null,x,y,z,rx:0,ry:0,rz:0,dx:0,dy:0,dz:0,sx:1,sy:1,sz:1,M:new T.Matrix4()}}
  for(let q of parts){let [n,sorte]=q.kind.split('.');q.os=os[n];q.oeil=sorte==='oeil'}
  g.userData.limbs=[];g.userData.squelette148={os,parts:parts.filter(q=>q.os),lots:[...new Set(parts.map(q=>q.m))],ouvert:1}
  poser(g);return g
 }
 function poser(g){
  let {os,parts,lots,ouvert}=g.userData.squelette148
  for(let n in os){let o=os[n];e0.set(o.rx,o.ry,o.rz);o.M.compose(v0.set(o.x+o.dx,o.y+o.dy,o.z+o.dz),q0.setFromEuler(e0),s0.set(o.sx,o.sy,o.sz))
   let e=o.M.elements;for(let i=0;i<3;i++)e[12+i]-=e[i]*o.x+e[4+i]*o.y+e[8+i]*o.z
   if(o.p)o.M.premultiply(o.p.M)}
  for(let q of parts){M0.multiplyMatrices(q.os.M,q.base);if(q.oeil&&ouvert<1){let e=M0.elements;for(let i=4;i<7;i++)e[i]*=ouvert}q.m.setMatrixAt(q.j,M0)}
  for(let m of lots)m.instanceMatrix.needsUpdate=true
 }
 // Liste de pièces : k os, m matière, f forme, c couleur, position, taille, puis les détails.
 function atelier(){
  const l=[],p=(k,m,f,c,x,y,z,w,h,d,o={})=>{let {rx=0,ry=0,rz=0,...r}=o,q={k,m,f,c,x,y,z,w,h,d,rotation:new T.Euler(rx,ry,rz,'YXZ'),fixe:true,...r};l.push(q);return q}
  // Plume qui part d'un point : cap 0 vers l'arrière, positif vers la gauche de l'animal ; pente vers le haut.
  const penne=(k,c,x,y,z,long,large,cap,pente,o={})=>{let e=new T.Euler().setFromQuaternion(q0.setFromEuler(e0.set(-PI/2+pente,-cap,0)).multiply(q1.setFromAxisAngle(axeY,o.roulis||0)),'YXZ'),d=new T.Vector3(0,1,0).applyEuler(e).multiplyScalar(long*.5);l.push({k,m:'penne',f:'boule',c,x:x+d.x,y:y+d.y,z:z+d.z,w:large,h:long,d:o.d||.035,rotation:e,fixe:true,v:o.v?1:0,t2:o.v})}
  // Œil posé à fleur d'une boule, tourné vers l'extérieur.
  const oeil=(k,C,R,u,v,w,h,iris='#7a4a26')=>{for(let s of [-1,1]){let a=u,b=v,n=Math.sqrt(Math.max(.05,1-a*a-b*b)),x=C[0]+s*a*R[0],y=C[1]+b*R[1],z=C[2]+n*R[2],N=new T.Vector3(s*a/R[0],b/R[1],n/R[2]).normalize();p(k+'.oeil','oeil','boule','#241318',x+N.x*w*.06,y+N.y*w*.06,z+N.z*w*.06,w,h,w*.6,{ry:Math.atan2(N.x,N.z),rx:-Math.asin(N.y)*.7,t2:iris})}}
  return {l,p,penne,oeil}
 }
 const lieu=(x,y,z)=>new T.Color(x,y,z)
 // Pattes d'un quadrupède : cuisse, canon et sabot.
 function membres(os,p,{x,zav,zar,hanche,genou,cuisse,canon,sabot,c,cs,m='poil',l=.02,ms='lustre',orteils=0}){
  for(let [n,s,z,ar] of [['avg',1,zav,0],['avd',-1,zav,0],['arg',1,zar,1],['ard',-1,zar,1]]){
   os[n]=[null,s*x,hanche,z];os[n+'2']=[n,s*x,genou,z]
   p(n,m,'boule',c,s*x,(hanche+genou)*.5+.04,z,cuisse*(ar?1.12:.98),hanche-genou+.34,cuisse*(ar?1.4:1.15),{l})
   p(n+'2',m,'boule',c,s*x,genou*.6+.02,z,canon,genou*1.35,canon,{l:l*.8})
   if(orteils)p(n+'2',m,'boule',cs,s*x,.045,z+.05,canon*1.35,.1,canon*1.9,{l:l*.5,zone:3})
   else p(n+'2',ms,'cone',cs,s*x,sabot*.5,z+.012,canon*1.32,sabot,canon*1.4)
  }
 }

 // --- Vache. Les taches suivent le relief du corps d'une pièce à l'autre.
 function vache(tache=nuit,graine=1){
  const {l,p,oeil}=atelier(),c='#fff0d8',os={corps:[null,0,.9,0],cou:['corps',0,1.0,.46],tete:['cou',0,1.1,.74],machoire:['tete',0,.92,1.0],og:['tete',.36,1.28,.76],od:['tete',-.36,1.28,.76],cloche:['cou',0,.74,.72],queue:['corps',0,1.18,-.74],queue2:['queue',0,.82,-.86]}
  const pie=(k,x,y,z,w,h,d,o={})=>p(k,'poil',o.f||'boule',c,x,y,z,w,h,d,{l:.03,zone:7,t2:lieu(x,y,z),t3:tache,v:graine,...o})
  membres(os,p,{x:.3,zav:.42,zar:-.45,hanche:.62,genou:.3,cuisse:.27,canon:.2,sabot:.13,c:'#f3dfc2',cs:'#4a3530',l:.022})
  pie('corps',0,.88,0,1.1,.98,1.52,{f:'corps'});pie('corps',0,.93,-.42,1.02,.9,.74);pie('corps',0,.88,.42,.94,.92,.62)
  p('corps','peau','boule','#f7a99a',0,.47,-.26,.4,.24,.42);for(let s of [-1,1])for(let j of [-1,1])p('corps','peau','bille','#ee8f84',s*.09,.36,-.26+j*.09,.05,.1,.05)
  pie('cou',0,.98,.5,.84,.9,.8)
  let C=[0,1.13,.84],R=[.44,.41,.38]
  p('tete','poil','corps',c,...C,.88,.82,.76,{l:.024,zone:7,t2:lieu(.3,1.13,.84),t3:tache,v:graine+10})
  for(let j=0;j<4;j++)p('tete','meche','boule',j%2?'#f3dcb8':c,(j-1.5)*.085,1.53,.93-abs(j-1.5)*.02,.13,.24,.1,{rx:2.2,ry:(j-1.5)*.35,rz:(j-1.5)*.2})
  p('tete','peau','boule','#f9b3a0',0,.98,1.13,.62,.36,.42);p('machoire','peau','boule','#f2a08f',0,.87,1.08,.46,.22,.36)
  for(let s of [-1,1]){p('tete','peau','bille','#7d3f3c',s*.15,1.02,1.325,.085,.06,.04,{ry:s*.5,rz:s*.5});p('tete','coquille','cone','#f4dfae',s*.27,1.56,.77,.13,.3,.13,{rz:-s*.5});
   p(s>0?'og':'od','poil','oreille',tache,s*.52,1.27,.76,.2,.36,.12,{rz:-s*1.75,l:.03,zone:2,t2:'#f6b7a6'})}
  p('machoire','peau','boule','#8a3f3e',0,.905,1.262,.24,.02,.03)
  oeil('tete',C,R,.62,.2,.1,.145)
  p('cou','lustre','boule','#c9473c',0,.85,.51,.9,.12,.86,{rx:.12,v:0});p('cloche','lustre','cone','#eab545',0,.62,.95,.19,.19,.17,{v:2});p('cloche','lustre','bille','#b98326',0,.515,.95,.07,.07,.07,{v:2});p('cloche','lustre','bille','#eab545',0,.72,.95,.12,.09,.12,{v:2})
  for(let j=0;j<4;j++)p('queue','poil','bille',c,0,1.14-j*.09,-.79-j*.025,.095-j*.008,.17,.095-j*.008,{l:.016})
  for(let j=0;j<2;j++)p('queue2','poil','bille',c,0,.79-j*.08,-.875,.07,.15,.07,{l:.016})
  p('queue2','poil','boule',tache,0,.6,-.875,.14,.26,.14,{l:.06});p('queue2','meche','boule',tache,0,.47,-.875,.11,.18,.1,{rx:PI})
  return {os,pieces:l}
 }

 // --- Mouton. Une grosse toison bouclée, la frimousse rase.
 function mouton(face='#9b6348',toison='#fff6e0'){
  const {l,p,oeil}=atelier(),os={corps:[null,0,.86,0],cou:['corps',0,1.0,.44],tete:['cou',0,1.12,.66],machoire:['tete',0,.9,.95],og:['tete',.31,1.2,.72],od:['tete',-.31,1.2,.72],cloche:['cou',0,.78,.66],queue:['corps',0,1.02,-.7]}
  membres(os,p,{x:.27,zav:.38,zar:-.4,hanche:.58,genou:.29,cuisse:.24,canon:.17,sabot:.11,c:face,cs:'#3d2a2a',l:.014})
  p('corps','laine','corps',toison,0,.9,-.03,1.06,.88,1.36,{l:.15,zone:6})
  for(let [x,y,z,w] of [[.24,1.05,-.3,.62],[-.24,1.05,-.3,.62],[.26,1.05,.18,.6],[-.26,1.05,.18,.6],[0,1.14,-.06,.66],[.3,.78,.3,.52],[-.3,.78,.3,.52],[.32,.76,-.34,.54],[-.32,.76,-.34,.54],[0,.82,.44,.62]])p('corps','laine','boule',toison,x,y,z,w,w*.92,w,{l:.13,zone:6})
  p('cou','laine','boule',toison,0,1.02,.54,.66,.68,.5,{l:.12,zone:6})
  let C=[0,1.1,.8],R=[.35,.36,.33]
  p('tete','poil','corps',face,...C,.7,.72,.66,{l:.012});p('tete','poil','boule','#c98f70',0,.98,1.02,.44,.32,.34,{l:.008});p('machoire','poil','boule','#c08465',0,.885,.98,.34,.18,.3,{l:.008})
  p('tete','peau','bille','#5a3230',0,1.045,1.185,.13,.075,.06);p('tete','peau','bille','#7a4640',0,.955,1.185,.15,.018,.03)
  for(let [x,y,z,w] of [[0,1.44,.76,.42],[.18,1.4,.72,.34],[-.18,1.4,.72,.34],[.09,1.43,.93,.27],[-.1,1.42,.92,.27]])p('tete','laine','boule',toison,x,y,z,w,w*.72,w,{l:.1,zone:6})
  for(let s of [-1,1])p(s>0?'og':'od','poil','oreille',face,s*.46,1.15,.72,.17,.34,.1,{rz:-s*1.95,l:.016,zone:2,t2:'#e9a693'})
  oeil('tete',C,R,.62,.22,.095,.135)
  p('cou','lustre','boule','#4b86a8',0,.86,.6,.7,.13,.56,{rx:.5});p('cloche','lustre','boule','#eab545',0,.72,.86,.13,.13,.13,{v:2})
  p('queue','laine','boule',toison,0,.93,-.78,.28,.34,.26,{l:.1,zone:6})
  return {os,pieces:l}
 }

 // --- Poule.
 function poule(c='#fff3d8',aile='#f1d8ac',bout='#c99a63'){
  const {l,p,penne,oeil}=atelier(),os={corps:[null,0,.5,0],cou:['corps',0,.7,.24],tete:['cou',0,1.0,.4],queue:['corps',0,.78,-.42],ag:['corps',.33,.76,.16],ad:['corps',-.33,.76,.16]}
  for(let [n,s] of [['pg',1],['pd',-1]]){os[n]=[null,s*.17,.42,-.02];os[n+'2']=[n,s*.17,.2,-.02]
   p(n,'plume','boule',c,s*.17,.38,-.03,.27,.32,.3,{l:.03});p(n+'2','peau','tube','#eda33a',s*.17,.13,-.02,.055,.22,.055)
   for(let j=-1;j<=1;j++)p(n+'2','peau','bille','#eda33a',s*.17+j*.05,.026,.065-abs(j)*.02,.048,.045,.19,{ry:j*.5});p(n+'2','peau','bille','#eda33a',s*.17,.026,-.085,.042,.04,.12)}
  p('corps','plume','corps',c,0,.6,-.05,.8,.74,1.02,{l:.06,rx:.16});p('corps','plume','boule',c,0,.58,.2,.66,.62,.58,{l:.06});p('corps','plume','boule',c,0,.72,-.36,.52,.48,.5,{l:.07})
  p('cou','plume','boule',c,0,.82,.31,.5,.58,.46,{l:.07,zone:6});p('cou','plume','boule',aile,0,.74,.29,.58,.34,.52,{l:.07,zone:6})
  let C=[0,1.06,.4],R=[.27,.27,.27];p('tete','plume','boule',c,...C,.54,.54,.54,{l:.035})
  p('tete','lustre','bec','#f6a531',0,1.035,.72,.15,.2,.12,{rx:PI/2});p('tete','lustre','bec','#e08d22',0,.985,.69,.11,.14,.07,{rx:PI/2+.12})
  for(let [z,h,r] of [[.56,.17,.35],[.45,.24,.1],[.32,.23,-.2],[.21,.17,-.5]])p('tete','peau','boule','#e2433c',0,1.31+h*.18,z,.075,h,.14,{rx:r})
  for(let s of [-1,1]){p('tete','peau','bille','#dd3f3a',s*.05,.9,.62,.075,.17,.07);p('tete','peau','bille','#ef7a63',s*.22,1.03,.5,.05,.13,.12)}
  oeil('tete',C,R,.66,.18,.075,.1,'#c9731f')
  for(let j=0;j<9;j++){let u=(j-4)/4;penne('queue',j%2?aile:bout,u*.13,.8,-.46,.6-.08*abs(u),.19,-u*.6,.95-.25*abs(u),{roulis:u*.7})}
  p('queue','plume','boule',c,0,.8,-.52,.34,.36,.3,{l:.08,zone:6})
  for(let s of [-1,1]){let k=s>0?'ag':'ad';p(k,'plume','boule',aile,s*.42,.68,.05,.17,.42,.46,{l:.03,rx:.2});for(let j=0;j<6;j++)penne(k,j<2?aile:j<4?c:bout,s*(.5-.008*j),.79-j*.055,.0-j*.03,.48-j*.025,.14,-s*.24,.04-j*.05,{roulis:s*1.35,d:.035})}
  return {os,pieces:l}
 }

 // --- Canard et caneton.
 function canard(petit=false){
  const {l,p,penne,oeil}=atelier(),c=petit?'#ffd766':'#ffd577',a=petit?'#f2bd4e':'#e6a94c',f=petit?.09:.045,os={corps:[null,0,.36,0],cou:['corps',0,.56,.32],tete:['cou',0,1.0,.42],queue:['corps',0,.52,-.5],ag:['corps',.33,.62,.14],ad:['corps',-.33,.62,.14],pg:['corps',.2,.2,-.12],pd:['corps',-.2,.2,-.12]}
  p('corps','plume','corps',c,0,.42,-.02,.86,.62,1.2,{l:f});p('corps','plume','boule',c,0,.44,.3,.68,.62,.56,{l:f});p('corps','plume','boule',c,0,.54,-.42,.5,.4,.5,{l:f*1.2})
  p('cou','plume','boule',c,0,.72,.36,petit?.44:.38,.62,.42,{l:f});if(!petit)p('cou','plume','boule','#fff6e2',0,.72,.36,.42,.12,.45,{l:.03})
  let C=[0,1.05,.44],R=petit?[.31,.3,.3]:[.28,.27,.28];p('tete','plume','boule',petit?c:'#ffcb58',...C,R[0]*2,R[1]*2,R[2]*2,{l:f*.8})
  p('tete','lustre','boule','#f5923a',0,1.0,.75,.26,.1,.36);p('tete','lustre','boule','#e27d28',0,.955,.72,.22,.06,.3);p('tete','lustre','boule','#f5923a',0,1.05,.66,.17,.13,.2);for(let s of [-1,1])p('tete','peau','bille','#8a4316',s*.05,1.065,.77,.025,.02,.04)
  oeil('tete',C,R,.64,.22,petit?.085:.075,petit?.115:.105,'#6b3f1c')
  for(let s of [-1,1]){let k=s>0?'ag':'ad';p(k,'plume','boule',a,s*.4,.56,-.04,petit?.13:.17,petit?.26:.38,petit?.42:.66,{l:f*.7,rx:.12})
   if(!petit)for(let j=0;j<4;j++)penne(k,j===1?'#4a8fb0':j?'#c98a3e':a,s*(.5-.01*j),.66-j*.055,-.1-j*.03,.46-j*.03,.13,-s*.22,.12-j*.04,{roulis:s*1.35,d:.03})
   let q=s>0?'pg':'pd';p(q,'peau','tube','#f08a30',s*.2,.12,-.12,.06,.18,.06);p(q,'peau','boule','#f08a30',s*.2,.03,-.05,.2,.035,.24)}
  if(petit)p('queue','plume','boule',a,0,.58,-.58,.2,.18,.2,{l:.09});else for(let j=0;j<5;j++){let u=(j-2)/2;penne('queue',j%2?c:a,u*.1,.56,-.52,.34-.05*abs(u),.15,-u*.4,.55,{roulis:u*.3})}
  return {os,pieces:l}
 }

 // --- Petits oiseaux : moineau, mésange bleue, oiseau blanc, mouette. Ailes à deux articulations.
 const ROBES=[['#4a7fc4','#fff3dc','#2f558c','#24406e','#f0a52a'],['#9a6844','#f3d3aa','#6e4630','#4b2f22','#e0953a'],['#f1f4f7','#ffffff','#b9c4d2','#6f7c90','#f0a52a'],['#fbfcfd','#ffffff','#b4c0cd','#3d4552','#f5b53a']]
 function oiseau(k){
  const {l,p,penne,oeil}=atelier(),[c,ventre,aile,bout,bec]=ROBES[k],os={corps:[null],tete:['corps',0,.06,.13],queue:['corps',0,.02,-.16],ag:['corps',.075,.045,.03],ad:['corps',-.075,.045,.03],bg:['ag',.3,.05,.02],bd:['ad',-.3,.05,.02],pg:['corps',.045,-.07,-.02],pd:['corps',-.045,-.07,-.02]}
  p('corps','plume','boule',c,0,0,-.01,.21,.2,.38,{l:.018,rx:-.1});p('corps','plume','boule',ventre,0,-.03,.05,.19,.17,.27,{l:.018});p('corps','plume','boule',c,0,.015,-.14,.14,.12,.18,{l:.018})
  let C=[0,.1,.17],R=[.09,.088,.09];p('tete','plume','boule',c,...C,.18,.176,.18,{l:.013});p('tete','plume','bille',ventre,0,.07,.205,.13,.09,.11,{l:.01})
  if(k<2)p('tete','plume','bille',k?'#6e4630':'#2f558c',0,.155,.165,.13,.07,.14,{l:.014})
  p('tete','lustre','bec',bec,0,.088,.285,k===3?.045:.05,k===3?.12:.075,.045,{rx:PI/2});oeil('tete',C,R,.72,.22,.032,.038,'#3a2418')
  for(let j=0;j<5;j++){let u=(j-2)/2;penne('queue',j%2?aile:bout,u*.03,.018-abs(u)*.004,-.15,.25-.03*abs(u),.062,-u*.2,.02,{d:.012})}
  for(let s of [-1,1]){let a=s>0?'ag':'ad',b=s>0?'bg':'bd',q=s>0?'pg':'pd'
   p(a,'plume','boule',c,s*.2,.05,.035,.3,.035,.13,{l:.012});p(b,'plume','boule',aile,s*.4,.05,.03,.24,.026,.085,{l:.008})
   for(let j=0;j<4;j++)penne(a,j%2?aile:c,s*(.11+j*.062),.046-j*.001,.03,.2,.085,s*.04*j,0,{d:.012})
   for(let j=0;j<6;j++)penne(b,j%2?aile:bout,s*(.32+j*.032),.047-j*.0015,.03,.21+j*.018,.066,s*(.18+j*.235),0,{d:.011})
   p(q,'peau','tube',k===3?'#f0a23a':'#a8643a',s*.045,-.1,-.02,.014,.07,.014);for(let j=-1;j<=1;j++)p(q,'peau','bille',k===3?'#f0a23a':'#a8643a',s*.045+j*.014,-.137,.005,.014,.012,.06,{ry:j*.45})}
  // Tout petits : des formes simples suffisent, et il y en a beaucoup dans le ciel.
  for(let q of l)if(q.m==='penne')q.forme='plumette';else if(q.f==='boule'&&q.m==='plume'&&Math.max(q.w,q.h,q.d)<.31&&q.c!==c)q.forme='bille'
  return {os,pieces:l,taille:.3}
 }

 // --- Lapin et écureuil.
 function rongeur(roux){
  const {l,p,oeil}=atelier(),c=roux?'#c46a38':'#f7e6c8',v=roux?'#fff0d6':'#fffaf0',f=roux?.035:.042,os={corps:[null,0,.12,-.16],tete:['corps',0,.38,.2],og:['tete',.11,.56,.2],od:['tete',-.11,.56,.2],queue:['corps',0,.22,-.3],queue2:['queue',0,.52,-.42],avg:['corps',.11,.2,.18],avd:['corps',-.11,.2,.18],arg:['corps',.17,.17,-.14],ard:['corps',-.17,.17,-.14],arg2:['arg',.19,.06,-.22],ard2:['ard',-.19,.06,-.22]}
  p('corps','poil','corps',c,0,.26,-.03,.46,.44,.64,{l:f,rx:-.1});p('corps','poil','boule',v,0,.22,.12,.34,.34,.34,{l:f});p('corps','poil','boule',c,0,.26,-.18,.48,.42,.42,{l:f})
  let C=[0,.45,.26],R=[.215,.195,.215];p('tete','poil','boule',c,...C,.43,.39,.43,{l:f*.7});for(let s of [-1,1])p('tete','poil','bille',v,s*.05,.395,.42,.14,.11,.12,{l:.014})
  p('tete','peau','bille',roux?'#5b332a':'#e98a8a',0,.435,.478,.05,.034,.03);p('tete','peau','moustaches','#fff8ea',0,.41,.42,.62,.62,.62)
  oeil('tete',C,R,.66,.2,.075,.095,'#5a3018')
  for(let s of [-1,1]){let g=s>0;p(g?'og':'od','poil','oreille',c,s*(roux?.13:.105),roux?.67:.79,.19,roux?.1:.12,roux?.17:.46,.07,{rz:-s*.16,l:roux?.02:.014,zone:2,t2:'#f2aaa0'});if(roux)p(g?'og':'od','meche','boule','#8f4420',s*.145,.78,.19,.05,.12,.05,{rz:-s*.16})
   p(g?'avg':'avd','poil','bille',c,s*.11,.14,.2,.1,.2,.11,{l:.016});p(g?'avg':'avd','poil','bille',v,s*.11,.045,.225,.1,.08,.15,{l:.012,zone:3})
   p(g?'arg':'ard','poil','boule',c,s*.18,.18,-.14,.2,.3,.34,{l:f*.8});p(g?'arg2':'ard2','poil','bille',v,s*.19,.045,-.06,.12,.085,.34,{l:.012,zone:3})}
  if(roux){p('queue','poil','boule',c,0,.3,-.38,.22,.36,.24,{l:.07,rx:.5,zone:6});p('queue2','poil','boule',c,0,.6,-.45,.28,.44,.28,{l:.09,zone:6});p('queue2','poil','boule','#e9a465',0,.83,-.38,.26,.28,.28,{l:.09,rx:-.5,zone:6})}
  else p('queue','poil','boule',v,0,.28,-.36,.2,.2,.2,{l:.07})
  return {os,pieces:l,taille:.6}
 }

 // --- Chat endormi dans son panier.
 function chat(){
  const {l,p,oeil}=atelier(),c='#ec9247',v='#fff3da',r='#c4682c',os={corps:[null,-.09,.05,0],tete:[null,.19,.33,.035],og:['tete',.34,.55,.03],od:['tete',.04,.55,.03]}
  const raye=(k,x,y,z,w,h,d,o={})=>p(k,'poil',o.f||'boule',c,x,y,z,w,h,d,{l:.035,zone:8,t2:lieu(x,y,z),t3:r,...o})
  raye('corps',-.09,.17,0,.84,.46,.58,{f:'corps'});raye('corps',-.3,.17,.02,.44,.42,.54);p('corps','poil','boule',v,.14,.13,.12,.4,.3,.36,{l:.035})
  for(let s of [-1,1])p('corps','poil','boule',v,.16+.13*s,.055,.27,.17,.12,.26,{l:.014,zone:3})
  let C=[.19,.41,.035],R=[.285,.25,.25];p('tete','poil','corps',v,...C,.57,.5,.5,{l:.026});p('tete','poil','boule',c,.095,.53,.005,.4,.32,.5,{l:.026});p('tete','poil','boule','#7d5648',.345,.565,-.01,.27,.25,.38,{l:.026})
  for(let s of [-1,1]){p('tete','poil','boule',v,.19+s*.06,.345,.25,.17,.13,.13,{l:.014});p(s>0?'og':'od','poil','oreille',c,.19+s*.165,.65,.03,.18,.25,.09,{rz:-s*.22,l:.016,zone:2,t2:'#f2a99b'})}
  p('tete','peau','bille','#b4574e',.19,.385,.315,.05,.034,.03);p('tete','peau','moustaches','#fff8ea',.19,.35,.24,.8,.8,.8);oeil('tete',C,R,.5,.14,.08,.098,'#6fae4a')
  let q='queue',n=9;os.q0=[null,-.36,.1,-.02];for(let j=1;j<n;j++)os['q'+j]=['q'+(j-1),-.36-.05*j,.1+.028*j,.02+.03*j]
  for(let j=0;j<n;j++)p('q'+j,'poil','bille',j>6?v:j%2?r:c,-.385-.05*j,.115+.028*j,.035+.03*j,.15-.006*j,.14-.006*j,.15-.006*j,{l:.03})
  return {os,pieces:l}
 }

 // --- Bord de mer.
 function tortue(){
  const {l,p,oeil}=atelier(),os={corps:[null],tete:['corps',0,.02,.42],avg:['corps',.3,-.02,.26],avd:['corps',-.3,-.02,.26],arg:['corps',.28,-.03,-.34],ard:['corps',-.28,-.03,-.34]}
  p('corps','ecaille','boule','#6f9a4b',0,.08,-.02,.82,.44,1.0);p('corps','peau','boule','#49804f',0,.01,-.02,.9,.2,1.06);p('corps','peau','boule','#e8dba4',0,-.05,0,.7,.2,.86)
  p('tete','peau','boule','#a8c978',0,.04,.6,.3,.27,.34);p('tete','peau','boule','#a8c978',0,.01,.46,.2,.19,.26);oeil('tete',[0,.04,.6],[.15,.135,.17],.72,.3,.055,.07,'#6b4a1c')
  for(let s of [-1,1]){p(s>0?'avg':'avd','nageoire','nageoire','#8dbb72',s*.58,-.02,.17,.27,.62,.09,{rx:-PI/2,ry:-s*1.05,t2:'#dcebb0'});p(s>0?'arg':'ard','nageoire','nageoire','#8dbb72',s*.36,-.03,-.52,.2,.34,.08,{rx:-PI/2,ry:-s*.45,t2:'#dcebb0'})}
  return {os,pieces:l}
 }
 function crabe(){
  const {l,p}=atelier(),c='#ec6f4c',os={corps:[null,0,.1,0],pg:['corps',.24,.16,.12],pd:['corps',-.24,.16,.12]}
  p('corps','lustre','boule',c,0,.15,0,.5,.22,.36,{t2:'#fff0d8'});p('corps','peau','boule','#ffdcb8',0,.1,.03,.42,.14,.3)
  for(let s of [-1,1]){let k=s>0?'pg':'pd';p('corps','peau','bille',c,s*.08,.27,.13,.03,.1,.03);p('corps','oeil','boule','#241318',s*.08,.33,.14,.07,.085,.06,{t2:'#5a3018'})
   p(k,'lustre','boule',c,s*.31,.18,.19,.1,.09,.16,{ry:s*.5});p(k,'lustre','boule',c,s*.33,.21,.33,.16,.13,.2);for(let j of [-1,1])p(k,'lustre','bec','#ffe3c4',s*.33+j*.04,.22,.45,.06,.14,.06,{rx:PI/2,ry:j*.25})
   for(let j=0;j<3;j++){let n=(s>0?'g':'d')+j;os[n]=['corps',s*.2,.13,.05-j*.1];p(n,'lustre','tube',c,s*.28,.15,.05-j*.11,.035,.2,.035,{rz:s*1.2});p(n,'lustre','bec',c,s*.39,.09,.05-j*.12,.035,.22,.035,{rz:-s*2.75})}}
  return {os,pieces:l}
 }
 function dauphin(){
  const {l,p,oeil}=atelier(),c='#6d9db8',os={corps:[null],tete:['corps',0,0,.5],dos:['corps',0,0,-.3],queue:['dos',0,0,-.72],ag:['corps',.22,-.1,.3],ad:['corps',-.22,-.1,.3]}
  p('corps','peau','corps',c,0,0,.1,.56,.54,1.3);p('dos','peau','boule',c,0,.0,-.38,.44,.42,1.15);p('corps','peau','corps','#f3f1e6',0,-.09,.22,.46,.38,1.0)
  p('tete','peau','boule',c,0,.0,.5,.47,.44,.66);p('tete','peau','boule',c,0,-.06,.84,.17,.11,.3);p('tete','peau','boule','#f3f1e6',0,-.095,.81,.145,.08,.28);oeil('tete',[0,.0,.5],[.235,.22,.33],.86,.1,.05,.055,'#2d4a58')
  p('corps','peau','nageoire','#4f7f9c',0,.36,-.02,.34,.36,.09).rotation.set(0,PI/2,-.55,'YXZ')
  for(let s of [-1,1]){p(s>0?'ag':'ad','peau','nageoire','#4f7f9c',s*.36,-.17,.18,.19,.42,.07,{rx:-PI/2,ry:-s*.75,rz:0});p('queue','peau','nageoire','#4f7f9c',s*.17,0,-.95,.24,.42,.07,{rx:-PI/2,ry:-s*.8})}
  return {os,pieces:l}
 }

 // --- Vie. Chaque animal choisit quoi faire, puis s'y tient quelques secondes.
 const MOEURS={
  vache:{pas:.62,vite:.42,virage:1.05,rx:.95,rz:.62,rayon:.95,faire:[['broute',.4,7,12],['rumine',.16,5,8],['regarde',.09,2.5,5],['marche',1]]},
  mouton:{pas:.5,vite:.46,virage:1.4,rx:.85,rz:.55,rayon:.8,faire:[['broute',.55,5,11],['rumine',.12,3,6],['regarde',.12,2,4],['marche',1]]},
  poule:{pas:.36,vite:.62,virage:4.5,rx:.95,rz:.6,rayon:.42,faire:[['picore',.42,2,5],['gratte',.14,1.6,2.4],['regarde',.16,1,2.6],['lisse',.08,2,3.4],['marche',1]]}
 }
 let numero=0
 function naitre(espece,g,x,z,taille=1,o={}){let n=numero++;return {espece,g,x0:x,z0:z,x,z,cap:hasard147(n+.3)*TAU,taille,n,pas:hasard147(n),v:0,elan:0,couche:0,etat:'regarde',debut:0,fin:hasard147(n+.7)*3,de:n*17,p:{},...MOEURS[espece],...o}}
 const des=m=>hasard147(++m.de+m.n*.37)
 // Approche douce d'une valeur, indépendante du nombre d'images.
 const vers=(m,k,but,vitesse,dt)=>{let v=m.p[k]??0;return m.p[k]=v+(but-v)*(1-Math.exp(-dt*vitesse))}
 function decider(m,t,o){
  let r=des(m),f=m.faire.find(f=>r<f[1]||(r-=f[1],false))||m.faire.at(-1);m.etat=f[0];m.debut=t
  if(m.etat==='marche'){
   for(let k=0;k<8;k++){let a=des(m)*TAU,d=Math.sqrt(.15+.85*des(m)),x=m.x0+m.rx*d*cos(a),z=m.z0+m.rz*d*sin(a);if(Math.hypot(x-m.x,z-m.z)>.4*m.taille&&o.libre(x,z,m)){m.tx=x;m.tz=z;m.fin=t+9;return}}
   m.etat='regarde';m.fin=t+1.5
  }else m.fin=t+f[2]+(f[3]-f[2])*des(m)
 }
 // o : libre(x,z,m), hero [x,z] ou null, attend (le héros vient vers lui), amour, nuit.
 function vivre(m,t,dt,o){
  let calme=o.attend||o.amour||o.nuit
  if(calme){if(m.etat==='marche'||m.etat==='gratte'){m.etat='regarde';m.fin=t+1}if(!o.nuit&&m.etat!=='regarde')m.etat='regarde'}
  else if(t>m.fin)decider(m,t,o)
  // Déplacement : l'animal avance toujours dans le sens de son corps.
  let but=0,tourne=0
  if(m.etat==='marche'&&m.couche<.05){
   let dx=m.tx-m.x,dz=m.tz-m.z,d=Math.hypot(dx,dz),e=ecart(Math.atan2(dx,dz)-m.cap)
   if(d<.07||t>m.fin){m.fin=0}else{tourne=entre(e*3,-m.virage,m.virage);but=m.vite*m.taille*(abs(e)>1.1?.18:cos(e))*Math.min(1,.35+d*1.8)}
  }else if(o.hero&&!o.nuit&&(o.attend||o.amour)){let e=ecart(Math.atan2(o.hero[0]-m.x,o.hero[1]-m.z)-m.cap);if(abs(e)>.95)tourne=entre(e-Math.sign(e)*.9,-m.virage,m.virage)*1.2}
  m.v+=(but-m.v)*(1-Math.exp(-dt*5));m.virer=(m.virer||0)+(tourne-(m.virer||0))*(1-Math.exp(-dt*7));m.cap+=m.virer*dt
  if(m.v>.002){let x=m.x+sin(m.cap)*m.v*dt,z=m.z+cos(m.cap)*m.v*dt;if(o.libre(x,z,m)){m.x=x;m.z=z}else{m.v=0;if(m.etat==='marche')m.fin=0}}
  let trajet=(m.v+abs(m.virer)*.2*m.taille)*dt;m.pas+=trajet/(m.pas_||(m.pas_=m.foulee??MOEURS[m.espece].pas*1.55))/m.taille
  let bouge=m.v>.03||abs(m.virer)>.12;m.elan+=((bouge?1:0)-m.elan)*(1-Math.exp(-dt*(bouge?9:5)))
  m.couche+=entre((o.nuit&&m.espece!=='poule'?1:0)-m.couche,-dt*.5,dt*.4)
  // Le regard suit le héros quand il est proche.
  let voir=0
  if(o.hero&&!o.nuit){let dx=o.hero[0]-m.x,dz=o.hero[1]-m.z;if(Math.hypot(dx,dz)<2.7||o.amour||o.attend){let e=ecart(Math.atan2(dx,dz)-m.cap);if(abs(e)<2)voir=entre(e,-.95,.95)}}
  if(m.espece==='poule')bouger_poule(m,t,dt,o,voir);else bouger_quadrupede(m,t,dt,o,voir)
  poser(m.g)
 }
 function cligner(m,t,ferme){let k=Math.floor((t+m.n*1.37)/3.6),u=(t+m.n*1.37)%3.6-2.6*hasard147(k+m.n),f=entre(1-abs(u-.09)/.09,0,1);m.ferme=(m.ferme||0)+((ferme||0)-(m.ferme||0))*.12;m.g.userData.squelette148.ouvert=1-.93*Math.max(f,m.ferme)}
 // Appui : le pied reste planté au sol pendant que le corps avance, puis il se lève et revient devant.
 function appui(phase,sol){let f=phase-Math.floor(phase);if(f<sol)return [.5-f/sol,0];let u=(f-sol)/(1-sol);return [-.5+doux(u),sin(u*PI)]}
 function bouger_quadrupede(m,t,dt,o,voir){
  let s=m.g.userData.squelette148.os,vache=m.espece==='vache',H=vache?.62:.58,L=MOEURS[m.espece].pas*1.55*.64,k=m.elan,c=doux(m.couche),n=m.n*2.39,u=t-m.debut
  for(let [nom,phase,ar] of [['arg',0,1],['avg',.25,0],['ard',.5,1],['avd',.75,0]]){
   let [z,lev]=appui(m.pas+phase,.64),h=s[nom],g=s[nom+'2'],pli=c*(ar?1:1);z*=L*k;lev*=k
   h.rx=-Math.asin(entre(z/H,-.8,.8))-(ar?.25:.5)*lev+pli*(ar?-1.25:-1.1);g.rx=(ar?.75:1.15)*lev+pli*(ar?1.1:2.35);h.dy=.02*lev-c*(vache?.36:.33);h.dz=pli*(ar?.1:0);h.rz=0;g.dy=0
  }
  let souffle=sin(t*(o.nuit?1.1:1.7)+n),b=s.corps
  b.sx=1+.011*souffle+.012*c;b.sy=1+.007*souffle;b.dy=-.014*cos(m.pas*TAU*2)*k-c*(vache?.37:.33);b.rz=.026*sin(m.pas*TAU)*k+.012*sin(t*.43+n)*(1-k);b.rx=.012*sin(m.pas*TAU*2+.6)*k
  // Tête : pâturer, ruminer, regarder, se faire caresser, dormir.
  let bas=m.etat==='broute'&&!o.amour&&!o.nuit?1:0,g=vers(m,'bas',bas,2.2,dt),gg=doux(g)
  let arrache=bas*g*Math.max(0,sin(t*3.1+n))**6,cherche=bas*g*.3*sin(t*.52+n*3)
  let but=o.nuit?.3:bas?(vache?1.02:1.0):m.etat==='marche'?.1:-.04
  s.cou.rx=vers(m,'cou',but,2.4,dt)-.09*arrache+.05*sin(m.pas*TAU*2)*k-(o.amour?.16:0)*vers(m,'amour',o.amour?1:0,6,dt);s.cou.ry=vers(m,'coucote',cherche+voir*.35,3,dt);s.cou.dy=-.1*gg;s.cou.dz=.1*gg
  s.tete.rx=.14*gg-.12*arrache+(o.nuit?.2:0);s.tete.ry=vers(m,'cote',voir*.65+(m.etat==='regarde'&&!voir?.5*Math.sign(sin(m.debut*7)):0)*(o.nuit?0:1),3.2,dt);s.tete.rz=vers(m,'penche',o.amour?.2*sin(t*3):m.etat==='regarde'?.07*sin(t*.8+n):0,4,dt)
  // Mâchoire : elle tourne en rond quand il mâche.
  let mache=m.etat==='rumine'||m.etat==='broute'?1:sin(t*.21+n)>.3&&!o.nuit?.8:0;mache=vers(m,'mache',mache,4,dt);s.machoire.dx=.028*sin(t*6.2+n)*mache;s.machoire.dy=-.02*(.5+.5*cos(t*6.2+n))*mache
  // Oreilles et queue : petits coups secs, chacun son tour.
  for(let [q,a] of [['og',1],['od',-1]]){let i=Math.max(0,sin(t*(a>0?1.13:.87)+n+a))**24;s[q].rz=a*(-.1*sin(t*.6+n)-.42*i*abs(sin(t*21))-(o.amour?.2:0)-(o.nuit?.25:0));s[q].ry=-a*(.25*i+voir*.2)}
  let coup=Math.max(0,sin(t*(vache?.71:.9)+n*2))**10
  if(vache){let w=.16*sin(t*1.25+n)*(1-.6*c);s.queue.rz=w+.75*coup*sin(t*5.5);s.queue.rx=.1+.12*coup+.1*k;s.queue2.rz=.2*sin(t*1.25+n-.8)+.8*coup*sin(t*5.5-1.1);s.queue2.rx=-.05}
  else s.queue.ry=(.45*coup+(o.amour?.5:0))*sin(t*19)
  s.cloche.rz=.12*sin(m.pas*TAU*2-.8)*k+.14*mache*sin(t*3.1)+(o.amour?.25*sin(t*9):0);s.cloche.rx=-s.cou.rx*.8
  cligner(m,t,o.nuit||o.amour?1:0)
  m.g.position.y=0
 }
 function bouger_poule(m,t,dt,o,voir){
  let s=m.g.userData.squelette148.os,k=m.elan,n=m.n*2.39,u=t-m.debut,L=.3,H=.4,b=s.corps,gratte=m.etat==='gratte'?1:0,nuit=o.nuit?1:0
  let G=vers(m,'gratte',gratte,9,dt),N=vers(m,'nid',nuit,1.4,dt)
  for(let [nom,phase,i] of [['pg',0,1],['pd',.5,-1]]){
   let [z,lev]=appui(m.pas+phase,.6),coup=0;z*=L*k;lev*=k
   if(G>.02){let w=(u*2.6)%2,moi=(w<1)===(i>0),f=w%1;if(moi){coup=G*sin(f*PI);z-=.26*coup*sin(f*TAU*2)-.02;lev+=.45*coup}}
   s[nom].rx=-Math.asin(entre(z/H,-.8,.8))-.55*lev;s[nom+'2'].rx=1.25*lev;s[nom].dy=.03*lev-.2*N;s[nom].sy=s[nom+'2'].sy=1;s[nom].rz=0
  }
  // Coups de bec : la tête descend vite, touche, remonte un peu, et le corps bascule avec elle.
  let P=vers(m,'picore',m.etat==='picore'||gratte&&u%2.4>1.7?1:0,7,dt),r=(t*1.9+n)%1,pause=sin(t*.9+n*3)>.72?1:0,bec=P*(1-pause)*(r<.55?sin(r/.55*PI)**2:0)
  let choc=cos(m.pas*TAU*2),lisse=vers(m,'lisse',m.etat==='lisse'?1:0,5,dt)
  b.dy=.016*choc*k-.2*N+(o.amour?.09*abs(sin(t*9)):0);b.rx=.42*P*(1-.35*pause)+.3*G+.04*k;b.rz=.055*sin(m.pas*TAU)*k;b.ry=.05*sin(m.pas*TAU)*k;b.sx=1+.012*sin(t*2.6+n)+.05*N
  // En marchant, la tête reste immobile dans l'espace, puis rattrape le corps d'un coup.
  let f=(m.pas*2+.1)%1,av=f<.68?.5-f/.68:-.5+doux((f-.68)/.32);s.cou.dz=.15*av*k;s.cou.dy=-.03*abs(av)*k-.1*bec-.12*N
  // Regards saccadés.
  if(!(t<m.saccade)){m.saccade=t+.35+1.3*des(m);m.oeil=(des(m)-.5)*1.7;m.incline=(des(m)-.5)*.5}
  let ry=voir&&hasard147(Math.floor(t*.6)+n)>.35?voir:(P>.4||k>.5?m.oeil*.25:m.oeil);s.tete.ry=vers(m,'cote',ry*(1-lisse)*(1-N)+lisse*1.5*(m.n%2?1:-1),16,dt);s.tete.rz=vers(m,'penche',m.incline*(1-P)*(1-N),14,dt)
  s.cou.rx=vers(m,'cou',P*.62+lisse*.25,10,dt)+.75*bec;s.cou.ry=lisse*1.35*(m.n%2?1:-1);s.tete.rx=.2*bec-.3*P*pause+lisse*(.55+.14*sin(t*13))+.45*N;s.cou.sy=1-.1*N
  // Ailes : elles se secouent de temps en temps.
  let a=(t+n*3)%11,bat=a<.9?sin(a/.9*PI):0;bat=Math.max(bat*(1-k),o.amour?.7:0);for(let [q,i] of [['ag',1],['ad',-1]]){s[q].rz=i*bat*(.55+.45*sin(t*24));s[q].rx=-.06*bat}
  s.queue.rx=-.5*P*.5+.05*sin(t*2+n)-.16*bec;s.queue.ry=.12*sin(m.pas*TAU)*k+.35*(a>1&&a<1.5?sin(t*38):0);b.dy+=.03*bat
  cligner(m,t,nuit||o.amour?1:0);m.g.position.y=0
 }

 // Une bête qui ne quitte pas sa place (enclos de la ferme).
 const SUR_PLACE=()=>false

 // --- Famille de canards : les petits suivent la trace de leur mère.
 const trace=[]
 function nager(l,t,dt,X,Z,niveau){
  let mere=l[0];mere.temps??=0;mere.allure??=1
  // Elle glisse, s'arrête, repart ; parfois elle bascule pour manger sous l'eau.
  let cycle=t%23,plonge=cycle>14&&cycle<18.2?doux((cycle-14)/.7)*doux((18.2-cycle)/.7):0,toilette=cycle>19.5&&cycle<21.3?1:0,but=plonge>.02||toilette?.0:.55+.45*sin(t*.37)
  mere.allure+=(but-mere.allure)*(1-Math.exp(-dt*1.6));mere.temps+=dt*.4*mere.allure
  let u=mere.temps,ox=mere.x,oz=mere.z;mere.x=X+1.42*cos(u)*(1-.12*cos(u*2.3));mere.z=Z+.95*sin(u)+.22*sin(u*1.7);let v=dt>0&&ox!==undefined?Math.hypot(mere.x-ox,mere.z-oz)/dt:0
  if(v>.03){let e=ecart(Math.atan2(mere.x-ox,mere.z-oz)-mere.cap);mere.cap+=e*(1-Math.exp(-dt*5))}
  if(!trace.length||Math.hypot(trace[0][0]-mere.x,trace[0][1]-mere.z)>.05){trace.unshift([mere.x,mere.z]);if(trace.length>90)trace.pop()}
  l.forEach((m,i)=>{
   let vit=v,s=m.g.userData.squelette148.os,n=i*2.1
   if(i){let j=Math.min(trace.length-1,Math.round((.62+.42*i+.12*sin(t*.8+i*2))/.05)),[tx,tz]=trace[j]||[mere.x,mere.z];tx+=.13*sin(t*.9+i*3);tz+=.11*cos(t*.7+i*2);if(m.x===undefined){m.x=tx;m.z=tz}
    let dx=tx-m.x,dz=tz-m.z,d=Math.hypot(dx,dz);if(d>2.5){m.x=tx;m.z=tz;d=0}vit=Math.min(1.1,d*1.9);if(d>.02){let e=ecart(Math.atan2(dx,dz)-m.cap);m.cap+=e*(1-Math.exp(-dt*6));m.x+=dx/d*vit*dt;m.z+=dz/d*vit*dt}}
   let pl=i?doux(((t*.9+i*3.7)%9-7.6)/.35)*doux((9-(t*.9+i*3.7)%9)/.35):plonge,to=i?0:toilette,k=entre(vit*1.7,0,1);m.nage=(m.nage||0)+dt*(3+vit*9)
   let R=m.racine||m.g;R.position.set(m.x,niveau-.2*m.taille+.014*sin(t*2.3+n)-.04*pl,m.z);R.rotation.y=m.cap
   s.corps.rx=1.12*pl-.03+.025*sin(t*2.3+n+1);s.corps.rz=.04*sin(m.nage)*k+.02*sin(t*1.7+n);s.corps.dy=-.05*pl
   s.cou.dz=.035*sin(m.nage*2)*k;s.cou.rx=1.0*pl+.06*k;s.cou.ry=to*1.3;s.tete.ry=to*1.2+(1-pl)*.4*sin(t*.7+n)*(sin(t*.31+n)>0?1:.3);s.tete.rx=.4*pl+to*(.4+.15*sin(t*14))
   for(let [q,a] of [['pg',1],['pd',-1]]){s[q].rx=.7*sin(m.nage*1.5+(a>0?0:PI))*(.35+.65*Math.max(k,pl))+.3}
   s.queue.ry=(.12+.5*Math.max(0,sin(t*.8+n))**14)*sin(t*(sin(t*.8+n)>.8?24:2));let a=!i&&cycle>18.3&&cycle<19.5?sin((cycle-18.3)/1.2*PI):0;for(let [q,j] of [['ag',1],['ad',-1]])s[q].rz=j*a*(.9+.6*sin(t*22));s.corps.rx-=.5*a
   cligner(m,t,0);poser(m.g)
  })
 }

 // --- Oiseaux. battre : ailes ouvertes, le bout de l'aile suit avec un temps de retard. replier : ailes contre le corps.
 function battre(g,v){let s=g.userData.squelette148.os,r=g.userData.retard148??=0;g.userData.retard148=r+=(v-r)*.42;for(let [a,b,i] of [['ag','bg',1],['ad','bd',-1]]){let A=s[a],B=s[b];A.rz=i*(v+.06);B.rz=i*(r-v*.35)*.9;A.ry=i*.1*Math.max(0,v-r);B.ry=i*(.12+.55*Math.max(0,v-r));A.rx=-.12*(v-r);A.sx=B.sx=A.sz=1}
  for(let q of ['pg','pd']){s[q].rx=1.25;s[q].dy=.03}s.corps.dy=-.035*v;s.corps.rx=0;s.tete.rx=-.02;s.queue.rx=.04*v;s.queue.sx=1.25;poser(g)}
 function replier(g){let s=g.userData.squelette148.os;for(let [a,b,i] of [['ag','bg',1],['ad','bd',-1]]){let A=s[a],B=s[b];A.rz=0;A.ry=i*1.5;A.rx=.62;A.sx=.74;A.sz=.55;B.ry=i*.12;B.rz=0;B.rx=0;B.sx=.8}for(let q of ['pg','pd']){s[q].rx=0;s[q].dy=0}s.queue.sx=.72}
 // Oiseau posé : il sautille, picore, regarde et gonfle ses plumes.
 function percher(g,t,i=0,{saute=0,picore=0}={}){
  let s=g.userData.squelette148.os,m=g.userData.vie148??={};replier(g)
  if(!(t<m.fin)){m.fin=t+.3+1.5*Math.random();m.ry=(Math.random()-.5)*2;m.rz=(Math.random()-.5)*.6}
  m.y=(m.y||0)+((picore?0:m.ry)-(m.y||0))*.35;m.z=(m.z||0)+((picore?0:m.rz)-(m.z||0))*.3
  s.tete.ry=m.y;s.tete.rz=m.z;s.tete.rx=.35*picore;s.corps.rx=-.2+1.0*picore-.22*saute;s.corps.dy=.012*sin(t*3+i)*(1-picore)+.012;let gonfle=Math.max(0,sin(t*.43+i*1.9))**20;s.corps.sx=1+.03*sin(t*4+i)+.16*gonfle;s.corps.sy=1+.1*gonfle;s.corps.rz=.05*gonfle*sin(t*36)
  s.queue.rx=.12*Math.max(0,sin(t*1.7+i*2))**8*sin(t*17)-.25*picore;s.queue.ry=0;for(let q of ['pg','pd']){s[q].rx=.2-1.0*picore+.5*saute;s[q].dy=0}
  g.userData.squelette148.ouvert=(t+i*1.7)%2.9<.1?.1:1;poser(g)
 }

 // --- Lapin et écureuil : h hauteur du bond, v avancée du bond (0 à 1), assis 0 à 1.
 function sauter(g,t,i,h,v,effroi){
  let s=g.userData.squelette148.os,m=g.userData.vie148??={},roux=g.userData.roux148,vol=h>0?1:0,elan=h>0?cos(v*PI):0
  m.assis=(m.assis||0)+((!vol&&!effroi&&sin(t*.5+i*2.3)>(roux?-.1:.55)?1:0)-(m.assis||0))*.09;m.e=(m.e||0)+(elan-(m.e||0))*.5;m.h=(m.h||0)+(vol-(m.h||0))*.4;let a=m.assis
  let mange=!vol&&!a?Math.max(0,sin(t*.7+i*1.7)):0
  s.corps.rx=-.36*m.e*m.h-a*.72+.02*sin(t*4+i);s.corps.sz=1+.1*m.h;s.corps.sy=1-.05*m.h+.012*sin(t*5+i);s.corps.dy=-.02*mange+.05*a;s.corps.dz=-.04*a
  s.tete.rx=.3*m.e*m.h+a*.66+mange*.42+(a&&roux?.08*abs(sin(t*9)):0);s.tete.ry=(1-m.h)*(1-mange)*.55*Math.sign(sin(t*.61+i))*doux(abs(sin(t*.61+i))*3-1);s.tete.rz=0
  for(let [q,j] of [['og',1],['od',-1]]){let c=Math.max(0,sin(t*(j>0?1.21:.93)+i+j))**18;s[q].rx=-.85*m.h-(roux?0:.12)+(effroi?.12:0)-.3*mange;s[q].ry=j*.6*c;s[q].rz=-j*(.05+.2*c)}
  for(let q of ['avg','avd'])s[q].rx=-1.05*m.e*m.h-a*(roux?1.15:.75)*1+(a&&roux?.1*sin(t*9):0)
  for(let q of ['arg','ard']){s[q].rx=.95*m.e*m.h+a*.72;s[q+'2'].rx=.7*Math.max(0,m.e)*m.h}
  if(roux){s.queue.rx=.18*sin(t*1.6+i)+.5*m.h*-m.e-a*.2-.3*m.h;s.queue.rz=.12*sin(t*1.1+i);s.queue2.rx=.22*sin(t*1.6+i-.9)-.25*m.h;s.queue2.rz=.16*sin(t*1.1+i-.8);let c=Math.max(0,sin(t*.8+i*3))**16;s.queue.rx+=c*.3*sin(t*16)}
  else{s.queue.rx=-.3*m.h;s.queue.rz=.3*Math.max(0,sin(t*.9+i))**14*sin(t*26)}
  g.userData.squelette148.ouvert=(t+i*1.9)%3.3<.11?.1:1;poser(g)
 }

 // --- Animaux du rivage.
 function maritime(g,j,t,i,marche){
  let s=g.userData.squelette148.os
  if(j===0){let w=t*1.5+i;for(let [q,a] of [['avg',1],['avd',-1]]){s[q].rz=a*(.5*sin(w)+.06);s[q].ry=a*.32*cos(w);s[q].rx=.35*cos(w)}for(let [q,a] of [['arg',1],['ard',-1]]){s[q].ry=a*.3*sin(w*.8+a);s[q].rz=a*.14*sin(w)}s.tete.rx=.1*sin(w*.5);s.tete.ry=.25*sin(t*.4+i);s.corps.rx=.05*sin(w-.7);s.corps.dy=.02*sin(w-.7)}
  else if(j===1){for(let [n,a] of [['g',1],['d',-1]])for(let k=0;k<3;k++){let w=t*13+k*2.1+(a>0?0:PI);s[n+k].rz=a*.32*Math.max(0,sin(w))*marche;s[n+k].ry=.32*cos(w)*marche}s.corps.dy=.012*sin(t*26)*marche;s.corps.rz=.04*sin(t*13)*marche;for(let [q,a] of [['pg',1],['pd',-1]]){let c=Math.max(0,sin(t*.9+i+a))**6;s[q].rx=-.5*c+.08*sin(t*2+a);s[q].ry=a*.3*c*sin(t*8)}}
  else if(j===2){let w=t*4.6+i;s.corps.rx=.05*sin(w);s.dos.rx=.2*sin(w-.7);s.queue.rx=.42*sin(w-1.5);s.tete.rx=-.05*sin(w);for(let [q,a] of [['ag',1],['ad',-1]])s[q].rz=-a*(.22+.12*sin(w*.5))}
  poser(g)
 }
 // --- Chat du marché : la tête et le regard viennent du jeu, la queue ondule jusqu'au bout.
 function ronronner(g,t,{ry,rx,y,ouvert,caresse}){
  let s=g.userData.squelette148.os;s.tete.ry=ry;s.tete.rx=rx;s.tete.rz=caresse?.16*sin(t*2.4):.03*sin(t*.9);s.tete.dy=y;let b=sin(t*(caresse?3.4:1.5));s.corps.sy=1+.022*b;s.corps.sx=1+.012*b
  for(let j=0;j<9;j++){s['q'+j].ry=(caresse?.16:.09)*sin(t*(caresse?3:1.2)-j*.55);s['q'+j].rz=-.1*(.5+.5*sin(t*(caresse?2.6:.9)-j*.5))}
  for(let [q,a] of [['og',1],['od',-1]]){let c=Math.max(0,sin(t*(a>0?.83:1.1)+a))**26;s[q].rz=-a*(.3*c+(caresse?.18:0));s[q].ry=a*.4*c}
  let o=g.userData.squelette148;o.ouvert+=(ouvert-o.ouvert)*.3;poser(g)
 }
 const ESPECES={vache,mouton,poule,canard,oiseau,rongeur,chat,tortue,crabe,dauphin}
 const creer=(parent,espece,...o)=>monter(parent,espece+o.join(),ESPECES[espece],...o)
 return {creer,naitre,vivre,nager,battre,percher,sauter,maritime,ronronner,poser,SUR_PLACE}
})()
