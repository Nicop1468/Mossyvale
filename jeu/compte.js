function rendezvous28(peers){
 const colors=['#aa3b77','#4766bf','#ad501c','#7440ac','#057f76','#82501e']
 const color=code=>colors[parseInt(code,16)%colors.length]
 const metres=p=>Math.round(dist(pos.x,pos.z,p.to.x,p.to.z))+' m'
 const far=p=>isle18(pos.x,pos.z)!==isle18(p.to.x,p.to.z)
 const zone=p=>isles18[isle18(p.to.x,p.to.z)]?.[2]||lands[region(p.to.x,p.to.z)]||'Village'
 let focusCode=''
 const status=p=>({quest:'En quête',battle:'En combat',trial:'En épreuve',fishing:'À la pêche'})[p.activity]||''
 function locate(code){
  const p=peers.get(code);if(!p)return msg('Position indisponible')
  map(code)
 }
 const hint=document.createElement('button');hint.id='trail28';hint.hidden=true
 $('hud').append(hint)
 function stop(text){
  if(target?.friend28)target=null
  hint.hidden=true;if(text)msg(text)
 }
 hint.onclick=()=>stop('Marche interrompue')
 function plan(code,p){
  let {x,z}=p.to
  if(status(p))return stop(p.name+' · '+status(p))
  if(far(p))return stop('Vol nécessaire · '+zone(p))
  if(dist(x,z,pos.x,pos.z)<1.55)return stop('Tu as rejoint '+p.name+' !')
  let route=pathTo(x,z,1.35,pos.x,pos.z)
  if(!route.length||dist(...route[0],x,z)>1.55)return stop('Aucun chemin à pied vers '+p.name)
  target={friend28:code,age:0,route,x,z,px:pos.x,pz:pos.z,stuck:0}
 }
 function join(code){
  let p=peers.get(code)
  if(!p||room>=0||flight18||battle||run17||cast)return msg('Balade indisponible')
  if(status(p))return msg(p.name+' · '+status(p))
  if(far(p))return msg('Vol nécessaire · '+zone(p))
  closeUI();stand();ride=bike.visible=false;keys={};plan(code,p)
 }
 function update(dt){
  let q=target
  if(!q?.friend28){hint.hidden=true;return}
  let p=peers.get(q.friend28)
  if(!p||room>=0||battle||flight18||run17||cast||ride)return stop('Balade interrompue')
  if(status(p))return stop(p.name+' · '+status(p))
  if(far(p))return stop('Vol nécessaire · '+zone(p))
  let {x,z}=p.to
  if(dist(x,z,pos.x,pos.z)<1.55)return stop('Tu as rejoint '+p.name+' !')
  if(dist(q.px,q.pz,pos.x,pos.z)>.1){q.px=pos.x;q.pz=pos.z;q.stuck=0}
  else if((q.stuck+=dt)>1.8)return stop('Passage bloqué · Essaie un autre chemin')
  hint.hidden=false
  hint.textContent='➤  '+p.name+'   ·   '+metres(p)+'     ×'
  if((q.age>.65&&dist(x,z,q.x,q.z)>.9)||q.age>40||!q.route.length||dist(pos.x,pos.z,...q.route[0])<.1)plan(q.friend28,p)
 }
 function radar(c){
  if(!peers.size)return
  c.save()
  if(target?.friend28){
   c.beginPath();c.moveTo(pos.x,pos.z)
   for(let [x,z] of target.route.slice().reverse())c.lineTo(x,z)
   c.strokeStyle='#205849';c.lineWidth=1.5;c.setLineDash([2,1.5]);c.stroke();c.setLineDash([])
  }
  for(let [code,p] of peers){
   let {x,z}=p.to,d=Math.hypot(x,z),scale=Math.min(1,54/(d||1));x*=scale;z*=scale
   if(dist(x,z,pos.x,pos.z)<7){let a=Math.atan2(z-pos.z,x-pos.x);x=pos.x+7*Math.cos(a);z=pos.z+7*Math.sin(a)}
   c.beginPath();c.arc(x,z,5.25,0,Math.PI*2);c.fillStyle=color(code);c.fill();c.strokeStyle='#fffbea';c.lineWidth=1.35;c.stroke()
   c.font='bold 6.7px system-ui';c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(Array.from(p.name)[0].toUpperCase(),x,z-.2,8)
  }
  c.restore()
 }
 function paint(){
  for(let row of document.querySelectorAll('[data-friend28]')){
   let code=row.dataset.friend28,p=peers.get(code),b=row.querySelector('.join28')
   row.classList.toggle('live28',!!p)
   row.querySelector('.where28').textContent=p?(status(p)?status(p)+' · ':'')+zone(p)+' · '+metres(p):'Indisponible'
   row.querySelector('.locate29').hidden=!p
   b.hidden=!p;b.disabled=!p||far(p)||!!status(p);b.textContent=p?(status(p)|| (far(p)?'Vol requis':'Rejoindre')):'Rejoindre'
  }
 }
 return {peers,status,zone,far,paint,join,locate,update,radar,color}
}

// Réactions en extérieur et portrait des amis 
function social32(peers,meet,online,wake,add,drop){
 const icons=['👋','💛','😄','😮','🎶','💧'],labels=['Coucou','Merci','Joie','Surprise','Danse','Oups'],ids=['wave','love','joy','wow','dance','sorry']
 const demo='D32000000001'
 let pending=null,legacy=false,selected='',self={model:hero},seen=new Map()
 const button=document.createElement('button')
 button.id='mood32';button.textContent=online?'☺  Émotions · R':'☺  Groupe · R';$('hud').append(button)
 const wheel=document.createElement('section')
 wheel.id='wheel32';wheel.hidden=true;wheel.setAttribute('aria-label','Émotions');$('hud').append(wheel)
 wheel.innerHTML='<div class="ring32"><div class="core32">Mon humeur<small>1 – 6</small></div></div><div class="tools32"></div>'
 const ring=wheel.firstChild,tools=wheel.lastChild
 function make(parent,text,action){
  let b=document.createElement('button');b.textContent=text;b.onclick=action;parent.append(b);return b
 }
 function inviteLilas(){
   let x=pos.x,z=pos.z
   for(let j=0;j<90;j++){let a=2.4*j,u=x+2.55*Math.cos(a),v=z+2.55*Math.sin(a);if(free(u,v)){x=u;z=v;break}}
   let p={code:demo,x,y:high(x,z),z,name:'Lilas · démo',angle:Math.atan2(pos.x-x,pos.z-z),buddy:{i:2},activity:'free'}
   let w=add(p);w.to.set(x,p.y,z);w.face=p.angle;w.activity=p.activity;w.model.rotation.y=w.face;update(w,p)
   react(w,0);say(w,'Coucou ! On se balade ?')
 }
 function allowed(){return !intro&&S.name&&room<0&&!run17&&!battle&&!flight18&&!cast&&!placing&&$('veil').hidden}
 function close(){wheel.hidden=true;selected=''}
 function menu(code=''){
  if(!allowed())return
  keys={};target=null;selected=code
  let q=peers.get(code)
  ring.querySelector('.core32').firstChild.textContent=q?q.name:'Mon humeur'
  tools.replaceChildren()
  if(!online&&!cloud25.walk?.group41?.connected)make(tools,peers.has(demo)?'Retirer Lilas · démo':'Tester avec Lilas · démo',()=>{
   close()
   if(peers.has(demo)){drop(demo);return}
   inviteLilas()
  })
  if(q&&online){
   make(tools,'Écrire en privé',()=>{close();if(peers.has(code))cloud25.walk.write32?.({code,name:q.name})})
   let b=make(tools,meet.status(q)||'Rejoindre',()=>{close();meet.join(code)});b.disabled=meet.far(q)||!!meet.status(q)
  }else if(online)tools.textContent=S.hidden29?'Position masquée · aperçu personnel':legacy?'Aperçu local · serveur 0.29':'Visible par tes amis en extérieur'
  if(!online)make(tools,'Groupe',()=>{close();cloud25.walk.group41.open(code)}).className='groupeBtn41'
  make(tools,'⚔ Duels',()=>{close();duels36()});make(tools,'Fermer',close)
  wheel.hidden=false
 }
 function toggle(){if(wheel.hidden)menu();else close()}
 button.onclick=toggle
 function choose(i){
  if(!allowed())return close()
  close();react(self,i)
  if(online&&!S.hidden29&&!legacy){pending=ids[i];wake()}
  let q=peers.get(demo)
  if(!online&&q){react(q,i===1?2:i);say(q,['Salut à toi !','Avec plaisir !','Haha, moi aussi !','Tu as vu ça ?','À toi de jouer !','Tout va bien !'][i])}
 }
 labels.forEach((s,i)=>{
  let b=make(ring,'',()=>choose(i)),a=i*Math.PI/3
  b.innerHTML='<span>'+icons[i]+'</span>'+s+'<small>'+(i+1)+'</small>'
  b.style.left=(50+39*Math.sin(a))+'%';b.style.top=(50-39*Math.cos(a))+'%'
 })
 window.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||!allowed())return
  if(e.key.toLowerCase()==='r'){if(!e.repeat)toggle()}
  else if(!wheel.hidden){if(e.key==='Escape')close();else if(/^[1-6]$/.test(e.key)){if(!e.repeat)choose(+e.key-1)}else return}
  else return
  e.preventDefault();e.stopImmediatePropagation()
 },true)
 wheel.addEventListener('click',e=>{if(e.target===wheel)close()})
 function sprite(q,id,w,h,draw){
  let v=q[id]
  if(!v){
   let c=document.createElement('canvas');c.width=w;c.height=h
   let map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
   v=q[id]=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,transparent:true,toneMapped:false}))
   q.model.add(v)
  }
  let ctx=v.material.map.image.getContext('2d');ctx.clearRect(0,0,w,h);ctx.textAlign='center';draw(ctx)
  v.material.map.needsUpdate=true;v.visible=true;return v
 }
 function say(q,text){
  let v=sprite(q,'bubble32',620,164,c=>{
   c.fillStyle='#fff9e9';c.strokeStyle='#836042';c.lineWidth=5;c.beginPath();c.roundRect(4,4,612,139,36);c.fill();c.stroke()
   c.beginPath();c.moveTo(290,140);c.lineTo(310,162);c.lineTo(330,140);c.fill()
   c.fillStyle='#3f3229';c.font='bold 34px Segoe UI'
   let rows=[''];for(let l of Array.from(String(text).replace(/\s+/g,' '))){
    if(c.measureText(rows.at(-1)+l).width>562){if(rows.length===3){rows[2]+='…';break}rows.push('')}
    rows[rows.length-1]+=l
   }
   rows.forEach((s,j)=>c.fillText(s,310,85+41*(j-(rows.length-1)/2),567))
  })
  v.scale.set(4.44,1.175,1);v.position.y=q.tag?3.02:2.41;q.talkUntil=performance.now()+8000
 }
 function react(q,i){
  if(i<0)return
  q.gesture=i;q.start=performance.now()
  sprite(q,'icon32',144,144,c=>{c.font='104px Segoe UI Emoji';c.fillText(icons[i],72,112)})
 }
 function removePet(q){
  if(q.pet32){q.pet32.removeFromParent();q.pet32.traverse(v=>{if(v.isInstancedMesh)v.dispose()});q.pet32=null}
 }
 function update(q,p){
  let b=p.buddy,valid=Number.isInteger(b?.i)&&b.i>=0&&b.i<names.length
  let key=valid?b.i+'-'+!!b.evo+'-'+!!b.rare:''
  if(key!==(q.key32||'')){
   removePet(q);q.key32=key
   if(valid){let v=q.pet32=pet(world,b.i,!!b.rare);grow(v,b);q.species=b.i;q.size=b.evo?.91:.78;v.position.copy(q.model.position);q.ready32=false}
  }
  if(p.look&&typeof p.look==='object'){let look=JSON.stringify(p.look);if(look!==q.look103){q.look103=look;try{garde99.ami(q.model,p.look)}catch(e){console.warn(e)}}}
  if(p.gesture&&q.stamp!==p.stamp){q.stamp=p.stamp;react(q,ids.indexOf(p.gesture))}
  if(p.letter&&seen.get(p.code)!==p.letter.id){seen.set(p.code,p.letter.id);say(q,p.letter.text)}
  let status=meet.status(q),name=p.name||'Voyageur'
  if(q.title32!==name+status){
   q.name=name;q.title32=name+status
   const c=q.tag.material.map.image.getContext('2d');c.clearRect(0,0,384,80)
   c.fillStyle='#183f3b';c.strokeStyle='#ffe2a1';c.lineWidth=4;c.beginPath();c.roundRect(3,3,378,74,37);c.fill();c.stroke()
   c.fillStyle=status?'#ffbf6a':'#76efa3';c.beginPath();c.arc(37,40,12,0,Math.PI*2);c.fill()
   c.fillStyle='#fff8e6';c.textAlign='center';c.font='bold 34px Segoe UI';c.fillText(name,205,status?36:51,288)
   if(status){c.font='bold 23px Segoe UI';c.fillStyle='#ffdb95';c.fillText(status,205,64,285)}
   q.tag.material.map.needsUpdate=true
  }
 }
 function pose(q,dt){
  let a=q.model,now=performance.now(),p=a.position
  if(q.pet32){
   const v=q.pet32
   let dx=p.x-v.position.x,dz=p.z-v.position.z,d=Math.hypot(dx,dz)
   if(!q.ready32||d>6){
    q.ready32=false
    for(let i=0;i<10;i++){let t=a.rotation.y+2.42+i*2.4,x=p.x+1.18*Math.sin(t),z=p.z+1.18*Math.cos(t)
     if(free(x,z)){v.position.set(x,high(x,z),z);q.ready32=true;break}}
   }else if(d>1.17){
    let k=Math.min(d-1.17,dt*(3+d))/d,x=v.position.x+dx*k,z=v.position.z+dz*k
    if(free(x,z)){v.position.x=x;v.position.z=z;turnTo(v,dx,dz,dt)}else if(d>2.5)q.ready32=false
   }
   v.visible=q.ready32&&a.visible
   v.position.y=high(v.position.x,v.position.z)
   motion(v,q.species,tick,q.size)
  }
  if(q.bubble32)q.bubble32.visible=now<q.talkUntil
  if(!q.icon32)return
  let t=(now-q.start)/1000,v=q.icon32
  if(t>3.5){v.visible=false;return}
  v.visible=true;v.position.set(q.bubble32?.visible?1.64:0,(q.tag?2.86:2.33)+(q.bubble32?.visible?.92:0)+.08*Math.sin(6*t),0)
  v.scale.setScalar(Math.max(.01,Math.min(1,t*7,(3.5-t)*4))*.95)
  if(q===self&&(sitting||ride||room>=0||battle))return
  let {a:body,limbs}=a.userData,k=Math.min(1,t*5,(3.5-t)*3),wave=Math.sin(t*10)
  for(let {s,arm} of limbs){
   let z=[s>0?2.38+.44*wave:.1,.25,2.4+.22*wave,1.66,1.41+s*wave,.18][q.gesture]
   arm.rotation.z+=k*(z*s-arm.rotation.z)
   arm.rotation.x+=k*([0,-1.28,-.38,-1.02,-.52,0][q.gesture]-arm.rotation.x)
  }
  if(q.gesture===4)body.rotation.z=.21*k*wave
  if(q.gesture===5)body.rotation.x=.45*k
 }
 function frame(dt){
  button.hidden=!allowed()
  if(button.hidden&&!wheel.hidden)close()
  pose(self,dt)
 }
 function pick(ray){
  if(!allowed())return false
  let nearest=Infinity,code=''
  for(let [key,q] of peers){
   if(!q.model.visible)continue
   let hit=ray.intersectObjects([q.tag,...q.model.children.filter(v=>v.isGroup)],true)[0]
   if(hit&&hit.distance<nearest){nearest=hit.distance;code=key}
  }
  if(code)menu(code)
  return !!code
 }
 return {inviteLilas,speak:say,update,frame,pose,pick,sent:text=>say(self,text),get legacy(){return legacy},fallback(){legacy=true;pending=null},get pending(){return pending},ack(id){if(id===pending)pending=null},
 dispose(q){removePet(q);q.model.traverse(v=>{if(v.isInstancedMesh)v.dispose();if(v.isSprite){v.material.map?.dispose();v.material.dispose()}});q.model.removeFromParent()},
 reset(){pending=null;self.start=-10000;self.talkUntil=0;close()}}
}

function walk27(db){
 const peers=new Map(),meet=rendezvous28(peers)
 let lastMode='',active=false,busy=false,next=0,epoch=0,last=0,warning=false
 const outside=()=>!ocean78.active&&!$('upgrade28')&&!$('conflict62')&&$('plot43')?.hidden!==false&&!document.hidden&&S.name&&!intro&&room<0&&!flight18&&!hall21
 const mode=()=>S.hidden29?'hidden':battle?'battle':run17?'trial':cast?'fishing':Object.values(S.quests).includes(1)?'quest':'free'
 function drop(key){let q=peers.get(key);if(q)social.dispose(q);peers.delete(key)}
 const social=social32(peers,meet,!!db,()=>{next=0},add,drop)
 const group41=db?null:groupe41(peers,add,drop,social,meet)
 function clear(){for(let k of peers.keys())drop(k)}
 function paint(){meet.paint();
  let b=$('walk27'),summary=$('list27')
  if(!b)return
  b.textContent=S.hidden29?'Afficher ma position':'Masquer ma position'
  b.setAttribute('aria-pressed',String(!S.hidden29))
  b.onclick=()=>{S.hidden29=!S.hidden29;next=0;save();sync();paint()}
  summary.textContent=room>=0?'Intérieur privé · Position masquée':warning?'Reconnexion…':S.hidden29?'Position masquée · Tu peux toujours voir tes amis.':mode()==='quest'?'En quête · Tes amis te voient sans pouvoir te rejoindre.':'Visible par tes amis · '+(peers.size===0?'Aucun ami en vue':peers.size===1?'1 ami sur la carte':peers.size+' amis sur la carte')
 }
 function add(p){
  let name=p.name||'Voyageur',model=person(world,['#ad608b','#5579b1','#c47546','#8459a1'][parseInt(p.code[0],16)%4],'#ffe7a3')
  // Un ami qui n’a rien choisi porte la tunique, dans une couleur à lui.
  try{garde99.ami(model,{teinte:[4,1,3,5][parseInt(p.code[0],16)%4]})}catch(e){console.warn(e)}
  let canvas=document.createElement('canvas');canvas.width=384;canvas.height=80
  let c=canvas.getContext('2d');c.font='bold 34px system-ui';c.textAlign='center'
  c.fillStyle='#194c43';c.beginPath();c.roundRect(2,2,380,76,38);c.fill();c.strokeStyle='#ffdf98';c.lineWidth=4;c.stroke()
  c.fillStyle='#fff9de';c.fillText('✦ '+name,192,52,342)
  let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  let tag=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}))
  tag.position.y=2.04;tag.scale.set(2.42,.51,1);model.add(tag)
  let q={name,model,tag,to:new T.Vector3(),face:0}
  model.position.set(p.x,p.y,p.z);peers.set(p.code,q);return q
 }
 function leave(){
  epoch++;social.reset();clear();warning=false;next=0
  if(active&&db)db.rpc('valley_walk',{px:null,py:null,pz:null,angle:null}).then(()=>{})
  active=false;paint()
 }
 async function sync(){if(!db)return;
  if(!outside()){if(active)leave();return}
  let state=mode();if(busy||state===lastMode&&performance.now()<next)return;lastMode=state
  const token=epoch;busy=active=true
  try{
   let base=state==='hidden'?{px:null,py:null,pz:null,angle:null,mode_in:state}:{px:pos.x,py:pos.y,pz:pos.z,angle:hero.rotation.y%(Math.PI*2),mode_in:state}
   let g=state==='hidden'?null:social.pending,a=S.team[0],args={...base,pet_in:state==='hidden'?null:{i:a.i,rare:!!a.rare,evo:!!a.evo},gesture_in:g}
   let res=social.legacy?null:await db.rpc('valley_live32',args).abortSignal(AbortSignal.timeout(5500))
   if(token!==epoch||!outside())return
   if(res?.error?.code==='PGRST202'||res?.status===404){social.fallback();res=null}
   let {data,error}=res||await db.rpc('valley_presence',base).abortSignal(AbortSignal.timeout(5500))
   if(token!==epoch||!outside())return
   if(error||!Array.isArray(data))throw Error()
   social.ack(g);last=performance.now();warning=false
   for(let [key,q] of peers)if(!data.some(p=>p.code===key))drop(key)
   for(let p of data){
    let q=peers.get(p.code)||add(p)
    q.to.set(p.x,p.y,p.z);q.face=p.angle;q.activity=p.activity||'free';social.update(q,p)
   }
  }catch{if(token===epoch)warning=true}
  finally{busy=false;if(token===epoch)next=performance.now()+(warning?2000:peers.size?320:1300);paint()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)leave()})
 window.addEventListener('pagehide',leave)
 if(db)setInterval(sync,100)
 return {async sea82(px,pz,angle,boat){return await db.rpc("valley_sea82",{px,pz,angle,boat}).abortSignal(AbortSignal.timeout(4200))},group41,meet,paint,leave,social,pause(){leave()},frame(dt){meet.update(dt);
  if(!outside()){if(active)leave();return}
  if(db&&performance.now()-last>7000&&peers.size){clear();paint()}
  for(let q of peers.values()){let {model,to,face}=q
   let d=model.position.distanceTo(to),a=face-model.rotation.y
   model.position.lerp(to,d>7?1:1-Math.exp(-7*dt))
   model.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(1-Math.exp(-9*dt))
   stride(model,dt,Math.min(5,d*6))
   model.visible=dist(pos.x,pos.z,to.x,to.z)>.4||!first;social.pose(q,dt)
  }
 }}
}

function club64(db,back){
 const el=id=>document.getElementById(id)
 let busy=false,page=0,last='',friends=[],version=0,stamp='',supported=true
 const labels={friend:'Cette amitié a pris fin.',closed:'Ce colis a déjà été traité.',busy:'Action indisponible. Vérifie ton groupe et le tour en cours.',full:'Plus de place disponible.',stock:'Cet objet manque dans ton sac.',stale:'Ta sauvegarde a changé. Reconnecte-toi.',item:'Choisis deux objets différents.',private:'Invitation expirée ou retirée.'}
 const goods=['Bois','Graine','Potion','Poisson','Carotte','Cristal','Cocon']
 async function call(op,args={}){
  const {data,error}=await db.rpc('valley_club64',{op,args}).abortSignal(AbortSignal.timeout(8500))
  if(error)throw error
  return data
 }
 function node(tag,text,cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
 function button(t,fn,cls=''){let b=node('button',t,cls);b.onclick=fn;return b}
 const active=()=>el('camp64')&&!el('veil').hidden
 function err(e){
  if(e.code==='PGRST202'||e.code==='42883')supported=false
  return !supported?'Le serveur de la vallée n’a pas encore reçu la 0.64. Les autres fonctions des amis restent disponibles.':labels[e.message]||'Connexion interrompue. Vérifie le courrier avant de réessayer.'
 }
 async function run(op,args={},stock=false){
  if(busy||!active())return
  busy=true;version++
  let root=el('camp64'),note=el('note64')
  note.textContent='Envoi…';root.inert=true
  try{
   if(stock)await cloud25.parcel64(rev=>call(op,{...args,rev}))
   else await call(op,args)
   if(root===el('camp64'))note.textContent=({offer:'Objet déposé dans le colis.',take:'Colis reçu.',claim:'Objet récupéré.',return:'Colis annulé et objet récupéré.',invite:'Invitation envoyée.'})[op]||''
  }catch(e){note.textContent=err(e)}
  finally{root.inert=false;busy=false;last='';refresh()}
 }
 function render(data){
  const box=el('list64');box.replaceChildren()
  function card(title,body){
   let a=node('div','','card64');a.append(node('b',title),node('p',body));box.append(a);return a
  }
  if(page===1){
   if(!data.parcels.length)card('Boîte vide','Les cadeaux et les propositions apparaîtront ici.')
   for(let p of data.parcels){
    let open=p.state==='open',from=p.fromMe,name=p.name||'Voyageur'
    if(p.pet){
     let a=card((from?'Pour ':'De ')+name,title(p.pet)+' · niv. '+p.pet.l+(open?p.want?' contre '+names[p.want]:' · cadeau':' · à récupérer'))
     if(from)a.append(button(open?'Annuler et récupérer':'Récupérer',()=>run(open?'return':'claim',{id:p.id},true)))
     else{
      if(p.want==null)a.append(button('Accueillir en réserve',()=>run('take',{id:p.id},true),'green'))
      else S.box.forEach((v,pet)=>{if(v.i==p.want){let label='Donner '+title(v)+' niv. '+v.l+' · réserve '+(pet+1);a.append(button(label,()=>{if(confirm(label+' contre '+title(p.pet)+' ?'))run('take',{id:p.id,pet},true)},'green'))}})
      if(!a.querySelector('button'))a.append(node('p','Espèce demandée absente de ta réserve.'))
      a.append(button('Refuser',()=>run('refuse',{id:p.id})))
     }
     continue
    }
    const a=card((from?'Pour ':'De ')+name,open?p.give+(p.want?' contre '+p.want:' · cadeau'):p.state==='paid'?'Échange accepté · '+p.want:p.give==='Cristal'?'Cristal à récupérer':'Colis refusé · '+p.give)
    const go=op=>()=>run(op,{id:p.id},op!=='refuse')
    if(from)a.append(button(open?'Annuler et récupérer':'Récupérer',go(open?'return':'claim')))
    else a.append(button(p.want?'Donner 1 '+p.want:'Accepter',go('take'),'green'),button('Refuser',go('refuse')))
   }
   return
  }
  let team=data.camps.find(g=>g.joined)
  if(team){
   let g=team
   const c=card(g.mine?'Ton groupe · '+g.count+'/4':'Groupe de '+g.name+' · '+g.count+'/4',(g.players||[]).join('  ·  '))
   if(g.boss){
    let fight=node('div','','boss64')
    fight.innerHTML=portrait({i:5},68)
    let stats=node('div','')
    stats.append(node('b',g.hp?'Gardien du bosquet':'Défaite du groupe'),node('p','Gardien '+g.boss+' PV · Équipe '+g.hp+'/12 PV'))
    let hp=node('progress','');hp.max=12;hp.value=g.hp;stats.append(hp)
    fight.append(stats);c.append(fight)
    if(g.hp){
     c.append(node('p',g.moves+'/'+g.count+' actions choisies · '+(g.acted?'En attente des autres joueurs':'À toi de jouer')))
     if(!g.acted)for(let [move,t] of [['hit','Attaque −3'],['heal','Soin +4']])c.append(button(t,()=>run('move',{turn:g.turn,move}),'green'))
    }
    if(g.mine)c.append(button('Arrêter le défi',()=>run('stop')))
   }else{
    if(g.hp)c.append(node('strong','Victoire collective !'))
    if(g.mine&&g.count>1)c.append(button('Défier le gardien',()=>run('start'),'green'))
   }
   c.append(button(g.mine?'Dissoudre':'Quitter',()=>run('leave')))
  }else if(!data.camps.length)card('Partir ensemble','Invite un à trois amis pour affronter le gardien du bosquet.')
  for(let g of data.camps.filter(g=>!g.joined)){
   let a=card(g.name+' t’invite',g.count+' sur 4 joueurs')
   if(!team)a.append(button('Rejoindre',()=>run('join',{code:g.host}),'green'))
   a.append(button('Refuser',()=>run('decline',{code:g.host})))
  }
  if(!team||team.mine&&!team.boss&&team.count<4){
   for(let f of friends){
    if(team?.codes?.includes(f.code))continue
    let row=node('div','','invite64');row.append(node('b',f.name||'Voyageur'),button(team?.sent?.includes(f.code)?'Relancer':'Inviter',()=>run('invite',{code:f.code})));box.append(row)
   }
  }
  box.append(node('small','Groupe privé pendant 30 min. Chaque tour, le gardien inflige 4 dégâts après vos actions. Victoire · un cristal par joueur à retirer dans Courrier.'))
 }
 async function refresh(){
  if(!active()||busy||document.hidden||page===2||!supported)return
  let k=++version
  try{
   let d=await call('list')
   if(!active()||k!==version)return
   let state=JSON.stringify(d)
   if(last!==state){last=state;render(d)}
  }catch(e){if(k===version&&active())el('note64').textContent=err(e)}
 }
 function compose(){
  let box=el('list64')
  if(!friends.length){box.textContent='Ajoute un ami pour préparer un colis.';return}
  function select(t,options){
   let l=node('label',t),s=node('select','')
   for(let [value,label] of options)s.add(new Option(label,value))
   l.append(s);box.append(l);return s
  }
  const who=select('Destinataire',friends.map(f=>[f.code,f.name||'Voyageur']))
  const give=select('Un objet à envoyer',goods.filter(g=>S.bag[g]>0).map(g=>[g,g+' × '+S.bag[g]]))
  const want=select('En retour',[['','Cadeau · rien en retour'],...goods.map(g=>[g,'1 '+g])])
  box.append(node('p','L’objet quitte ton sac à l’envoi. Tu peux le récupérer tant que le colis n’est pas accepté. Après un échange, récupère ta contrepartie dans Courrier.'))
  let b=button('Envoyer le colis',async()=>{
   if(!give.value||give.value===want.value){el('note64').textContent='Choisis un objet disponible et une contrepartie différente.';return}
   if(!confirm('Envoyer 1 '+give.value+' à '+who.selectedOptions[0].text+' '+(want.value?'contre 1 '+want.value:'en cadeau')+' ?'))return
   await run('offer',{code:who.value,give:give.value,want:want.value},true)
   if(active()&&page===2){box.replaceChildren();compose()}
  },'green');b.disabled=!give.value;box.append(b)
  box.append(node('h3','Échanger un compagnon'),node('p','Seule la réserve est disponible. La créature attend dans le courrier. Ses techniques seront réinitialisées.'))
  if(!S.box.length){box.append(node('p','Ta réserve est vide.'));return}
  let source=select('Compagnon',S.box.map((v,i)=>[i,title(v)+' · niv. '+v.l+' · '+(i+1)]))
  let dest=select('Espèce souhaitée',[['','Cadeau'],...names.map((n,i)=>[i,n])])
  box.append(button('Confier ce compagnon',async()=>{
   if(!confirm('Envoyer '+source.selectedOptions[0].text+' à '+who.selectedOptions[0].text+' · '+dest.selectedOptions[0].text+' ?'))return
   await run('offer',{code:who.value,pet:+source.value,species:dest.value},true)
   if(active()&&page===2){box.replaceChildren();compose()}
  },'green'))
 }
 function tab(i){
  if(busy)return
  version++;page=i;last='';el('note64').textContent='';el('list64').replaceChildren()
  ;[...el('tabs64').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  if(i===2)compose();else refresh()
 }
 async function open(){
  if(busy||!S.name||battle||run17||visit33||cast||flight18||room>=0||rowing48||tools59.busy)return msg('Reviens à pied dans la vallée.')
  show('Entre amis','<section id="camp64"><div id="tabs64"></div><div id="note64" role="status">Connexion…</div><div id="list64"></div></section>'+btn('‹ Mes amis',back))
  let root=el('camp64')
  version++;last='';page=2
  try{
   const [{data,error}]=await Promise.all([db.rpc('valley_post',{op:'list',code_in:'',body:''}),call('list')])
   if(error)throw error
   if(root!==el('camp64')||!active())return
   friends=data.contacts.filter(f=>f.kind==='friend')
   ;['Groupe','Courrier','Colis'].forEach((t,i)=>el('tabs64').append(button(t,()=>tab(i))))
   tab(0)
  }catch(e){if(root===el('camp64'))el('note64').textContent=err(e)}
 }
 setInterval(refresh,2600)
 setInterval(async()=>{
  if(!supported||document.hidden||!S.name||active()||intro||battle)return
  try{
   let d=await call('list'),k=JSON.stringify([d.camps.filter(g=>!g.joined).map(g=>g.host),d.parcels.filter(p=>!p.fromMe||p.state!=='open').map(p=>p.id)])
   if(k!==stamp&&k!=='[[],[]]')msg('Invitation ou colis · Amis → Entre amis')
   stamp=k
  }catch(e){err(e)}
 },15000)
 return {open,call}
}

function friends26(db){
 const get=id=>document.getElementById(id)
 let peer='',contacts=[],serial=0,busy=false,reading=false,cache='',seen={},listCache=''
 const club=club64(db,()=>open())
 const launch=document.createElement('button')
 launch.textContent='✉ Amis';launch.title='Carnet d’amis (T)'
 document.querySelector('#hud header').insertBefore(launch,get('sound'))
 const style=document.createElement('style')
 style.textContent=`
 #post26{text-align:left;color:#304e3e;font:600 15px system-ui}
 #post26 button{font:700 14px system-ui;padding:9px 13px;border-radius:15px;margin:0}
 #post26 .line26{display:flex;align-items:center;gap:7px;margin:10px 0;flex-wrap:wrap}
 #post26 input{margin:0;width:100px;min-width:80px;flex:1;padding:12px;border:1px solid #c8b688;border-radius:14px;background:#fffdf6;font:15px system-ui;color:#273d32;user-select:text}
 #post26 .card26{background:#e2ebcc;padding:12px;border-radius:18px}
 #post26 .grow26{flex:1;overflow-wrap:anywhere;white-space:pre-line}
 #post26 small{display:block;color:#726143;font:600 12px system-ui}
 #post26 #mine26{user-select:all;letter-spacing:1px}
 #post26 #log26{overflow:auto;max-height:40vh;min-height:145px;background:#eee3c5;border-radius:20px;padding:12px;scrollbar-width:thin}
 #post26 .bubble26{width:fit-content;max-width:85%;margin:6px 0;padding:9px 14px;border-radius:16px 16px 16px 3px;background:#fffaf0;overflow-wrap:anywhere;user-select:text}
 #post26 .own26{margin-left:auto;background:#285e4c;color:white;border-radius:16px 16px 3px}
 #post26 .own26 small{color:#d7e8bf}
 #post26 #err26{color:#a0402b;font-size:13px}
 #post26 .quiet26{background:transparent;color:#844c34;box-shadow:none;text-decoration:underline}
 #post26 .group26{margin-top:20px;text-transform:uppercase;letter-spacing:1px;font-size:12px;color:#86592b}
 @media(max-width:850px){#hud header #sound{display:none}#hud header .postLaunch{display:block!important;padding:7px;font-size:12px}}
 `
 launch.className='postLaunch'
 document.head.append(style)
 const fmt=c=>c.match(/.{1,4}/g).join('-')
 function node(tag,text,cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
 function button(label,fn,cls=''){let b=node('button',label,cls);b.onclick=fn;return b}
 const active=()=>get('post26')&&!get('veil').hidden
 async function rpc(op,code_in='',body=''){
  const {data,error}=await db.rpc('valley_post',{op,code_in,body})
  if(error)throw error
  return data
 }
 function stars(p){return p.latest&&seen[p.code]!==p.latest?' ●':''}
 function draw(data){
  const key=JSON.stringify(data)+JSON.stringify(seen)
  if(listCache===key)return
  listCache=key;contacts=data.contacts
  get('mine26').textContent=fmt(data.code)
  get('copy26').onclick=async()=>{try{await navigator.clipboard.writeText(fmt(data.code));get('copy26').textContent='Copié !'}catch{get('err26').textContent='Sélectionne ton ID pour le copier.'}}
  let box=get('people26');box.replaceChildren()
  if(!contacts.length)box.append(node('p','Partage ton ID avec un ami pour commencer.'))
  for(let [kind,title] of [['in','Invitations reçues'],['friend','Mes amis'],['out','En attente']]){
   let group=contacts.filter(p=>p.kind===kind);if(!group.length)continue
   box.append(node('div',title+' · '+group.length,'group26'))
   for(let p of group){
    let row=node('div','','line26'),info=node('div',(p.name||'Voyageur')+stars(p),'grow26')
    row.classList.add('friend28')
    let avatar=node('div','','avatar28')
    avatar.innerHTML=portrait({i:parseInt(p.code.slice(-3),16)%12},41)
    info.title=fmt(p.code);row.append(avatar,info)
    if(kind!=='friend')info.append(node('small',fmt(p.code)))
    if(kind==='friend'){
     let meet=cloud25.walk.meet
     row.dataset.friend28=p.code
     let dot=node('b','','face28');dot.style.background=meet.color(p.code);info.prepend(dot)
     info.append(node('small','Indisponible','where28'))
     row.append(button('Écrire',()=>open(p),'action28'),button('Localiser',()=>meet.locate(p.code),'action28 locate29'),button('Rejoindre',()=>meet.join(p.code),'join28'))
    }
    else{
     if(kind==='in')row.append(button('Accepter',()=>action('accept',p.code),'green'))
     row.append(button(kind==='in'?'Refuser':'Annuler',()=>action('remove',p.code)))
    }
    box.append(row)
   }
  }
  cloud25.walk.meet.paint()
 }
 function chat(rows){
  let box=get('log26'),bottom=box.scrollHeight-box.scrollTop-box.clientHeight<45
  let key=JSON.stringify(rows)
  if(cache===key)return
  if(!cache)bottom=true
  cache=key;box.replaceChildren()
  if(!rows.length)box.append(node('p','Envoie le premier message !'))
  for(let r of rows){
   let b=node('div',r.text,'bubble26'+(r.mine?' own26':''))
   b.append(node('small',new Date(r.time).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})))
   if(!r.mine)seen[peer]=r.id
   box.append(b)
  }
  if(bottom||rows.at(-1)?.mine)box.scrollTop=box.scrollHeight
 }
 async function action(op,who='',body=''){
  if(!active())return
  const read=op==='list'||op==='read'
  if(busy){if(!reading||read)return;serial++}
  const token=serial;busy=true;reading=read
  try{
   let data=await rpc(op,who,body)
   if(token!==serial||!active())return
   get('err26').textContent=''
   if(op==='list')draw(data)
   else if(op==='read'||op==='send'){
    if(op==='send'&&get('msg26').value.trim()===body)get('msg26').value=''
    chat(data);if(op==="send")cloud25.walk.social.sent(body)
   }else{if(peer){open();return}if(op==='invite')get('id26').value=''
    let list=await rpc('list');if(token===serial&&active())draw(list)}
  }catch(e){
   if(token===serial&&active())get('err26').textContent=({unknown_player:'ID introuvable. Vérifie le code de ton ami.',already:'Invitation ou amitié déjà présente.',slow_down:'Patiente un instant puis réessaie.',no_link:'Cette amitié a pris fin. Reviens à la liste.',limit_invites:'Tu as déjà 20 invitations en attente.'})[e.message]||'Connexion interrompue. Réessaie.'
  }finally{if(token===serial)busy=false}
 }
 function open(p){
  if(battle||intro||run17||flight18)return
  serial++;busy=false;peer=p?.code||'';cache=listCache=''
  show(peer?'Courrier privé':'Mes amis','<section id="post26">'+(peer?
   '<div class="line26"><button id="back26">‹ Amis</button><div class="grow26" id="who26"></div></div><div id="log26" role="log"></div><form class="line26"><input id="msg26" maxlength="400" placeholder="Ton message…" required autocomplete="off"><button class="green">Envoyer</button></form><small>Les 100 derniers messages sont conservés. Une bulle privée apparaît aussi en jeu pendant quelques secondes entre amis visibles.</small><button class="quiet26" id="remove26">Retirer cet ami</button>':
   '<div class="card26 line26"><div class="grow26"><small>MON ID JOUEUR</small><span id="mine26">…</span></div><button id="copy26">Copier</button></div><form class="line26"><input id="id26" maxlength="20" required placeholder="ID de ton ami" autocomplete="off"><button class="green">Inviter</button></form><div class="card26"><button class="green" id="walk27">Position entre amis</button><small id="list27" style="margin-top:7px"></small></div><div id="people26">Chargement…</div>')+'<div role="status" id="err26"></div></section>', 'social28')
  if(!peer){
   let scene=get('walk27').parentElement
   scene.className='scene28';scene.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 360 128" aria-hidden="true"><defs><g id="tree28"><path fill="#183f38" d="M-2 0v-12h-14l9-13h-5l8-13h-5l9-19 10 19H5l9 13H8l9 13H2V0z"/><path fill="#4a8960" d="M0-57v41l-16 4 9-13h-5l8-13h-5Z"/></g></defs><circle cx="277" cy="41" r="26" fill="#ffdb83"/><path fill="#d2eee2" d="M195 42q6-10 15-6 7-16 21 0 18-3 16 6M292 22q6-8 12-5 12-17 24 0 9-2 13 5"/><path fill="#539486" d="M92 110 194 43l50 39 83-47 40 56v37H92"/><path fill="#8aba77" d="M62 128Q187 35 360 90v38"/><path fill="#45845f" d="M140 128Q304 46 360 71v57"/><path fill="#f3cd86" d="M211 128Q305 104 260 95T283 76Q245 87 275 92T269 128"/><use href="#tree28" x="318" y="95"/><use href="#tree28" x="203" y="105"/><use href="#tree28" x="173" y="119"/><use href="#tree28" x="337" y="117"/><path fill="#23634f" d="M0 128Q146 76 215 128M270 128q60-43 100-31v31"/><path stroke="#fff1b1" stroke-width="4" stroke-linecap="round" d="M153 115h1m47 5h1m114-5h1m-15 5h1m-71-18h1"/></svg>')
   let tools=node('div','','tools28')
   get('post26').prepend(scene);scene.after(tools);tools.before(button('Entre amis · Groupe et colis',club.open,'green'));tools.before(button("⚔ Duels amicaux",duels36));tools.before(button('⌂  Visites et invitations',()=>cloud25.visitors33()))
   tools.append(get('mine26').closest('.card26'),get('id26').closest('form'))
  }
  get('post26').onkeydown=e=>{if(e.key!=='Escape')e.stopPropagation()}
  get('post26').querySelector('form').onsubmit=e=>{
   e.preventDefault();if(busy&&!reading)return
   if(peer){let v=get('msg26').value.trim();if(v)action('send',peer,v)}
   else{let code=get('id26').value.replace(/[-\s]/g,'').toUpperCase()
    if(!/^[A-F0-9]{12}$/.test(code)){get('err26').textContent='Saisis les 12 caractères de l’ID.';return}
    action('invite',code)}
  }

  if(peer){
   get('who26').textContent=p.name||'Voyageur';get('who26').append(node('small',fmt(peer)))
   get('back26').onclick=()=>open()
   get('remove26').onclick=()=>{if(confirm('Retirer cet ami et effacer la conversation pour vous deux ?'))action('remove',peer)}
   get('msg26').focus()
  }
  cloud25.walk.paint();refresh()
 }
 function refresh(){if(active()&&!document.hidden)action(peer?'read':'list',peer)}
 cloud25.walk.write32=open;launch.onclick=()=>open()
 window.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='t'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&get('veil').hidden&&!placing)open()})
 setInterval(refresh,3500)
 setInterval(async()=>{if(document.hidden||active()||!S.name)return
  try{const d=await rpc('list');launch.textContent='✉ Amis'+(d.contacts.some(p=>p.kind==='in'||stars(p))?' ●':'')}catch{}
 },30000)
}

function visitorBook33(db){
 async function ask(op,code_in=''){
  let {data,error}=await db.rpc('valley_home33',{op,code_in}).abortSignal(AbortSignal.timeout(7000))
  if(error)throw error
  return data
 }
 async function book(){
  if(!db||!cloud25.online||visit33||room>0||cast||flight18||battle||run17)return msg('Reviens dans la vallée pour ouvrir les visites.')
  show('Visites privées','<p>Ouvre ta maison seule, ou ta maison et ton jardin, pendant 30 minutes. Tu peux la retirer à tout moment.</p><div id="book33">Chargement…</div>'+btn('Visiter Lilas · démo',demoHouse33))
  let box=$('book33')
  try{
   let [list,{data,error}]=await Promise.all([ask('list'),db.rpc('valley_post',{op:'list',code_in:'',body:''})])
   if(error)throw error
   if($('book33')!==box||$('veil').hidden)return
   box.replaceChildren()
   for(let p of data.contacts.filter(p=>p.kind==='friend')){
    const row=document.createElement('div'),name=document.createElement('strong')
    row.className='line33';name.textContent=p.name||'Voyageur';row.append(name);box.append(row)
    function action(text,op){
     let b=document.createElement('button');b.textContent=text;row.append(b)
     b.onclick=async()=>{
      b.disabled=true
      try{
       if(op==='invite'||op==='gardenInvite'){save();if(!await cloud25.flush())throw Error()}
       async function garden(action){
        const {data,error}=await db.rpc('valley_club64',{op:action,args:{code:p.code}}).abortSignal(AbortSignal.timeout(7000))
        if(error)throw error
        return data
       }
       if(op==='gardenInvite'){await garden(op);if($('book33')===box&&!$('veil').hidden)book();return}
       if(op==='yard'){const data=await garden(op);if($('book33')===box&&!$('veil').hidden)yard43.garden64(data,()=>garden('gardenCheck'));return}
       let v=await ask(op,p.code)
       if($('book33')!==box||$('veil').hidden)return
       if(op==='visit')visitHouse33(v,p.code);else book()
      }catch(e){b.disabled=false;msg(e.message==='private'?'Jardin privé. Demande une invitation pour la maison et le jardin.':e.code==='PGRST202'?'Les jardins nécessitent le serveur 0.64.':'Invitation indisponible. Vérifie ta connexion et réessaie.')}
     }
    }
    let mine=list.find(v=>v.code===p.code&&v.mine)
    if(list.some(v=>v.code===p.code&&!v.mine)){action('Maison','visit');action('Jardin','yard')}
    action(mine?'Retirer l’invitation':'Maison seule',mine?'revoke':'invite');action('Inviter · Maison et jardin','gardenInvite')
   }
   if(!box.children.length)box.textContent='Ajoute un ami pour partager ta maison.'
  }catch(e){box.textContent=e.code==='PGRST202'?'Les visites entre comptes seront disponibles après la mise à jour du serveur.':'Visites indisponibles. Réessaie dans un instant.'}
 }
 return {book,check:code=>ask('check',code)}
}

// Illustration animée de la vallée. Les décors sont assemblés une fois, avant la connexion.
;(()=>{
 const door=document.getElementById('door25')
 let seed=413,r=()=>((seed=seed*16807%2147483647)/2147483647),many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const group=(x,y,k,body,more='')=>'<g transform="translate('+x+' '+y+') scale('+k+')" '+more+'>'+body+'</g>'
 const use=(id,x,y,s=1)=>group(x,y,s,'<use href="#'+id+'"/>')
 function grove(n,x,y,w,k){return many(n,i=>use(i%3?'fir41':'oak41',x+w*i/n,y+25*r(),(.36+r()*.73)*k))}
 function meadow(n,x,y,w,d,k){return many(n,i=>group(x+r()*w,y+r()*d,(.46+r())*k,'<g class="bend41" style="animation-delay:-'+r()*5+'s"><path d="M0 0Q-10 -5 -12 -15Q-2 -12 0 -3Q2 -17 12 -18Q10 -7 0 0" fill="#438258"/>'+(i%3?'<path d="M0 -3L1 -23" stroke="#477547" stroke-width="2"/><use href="#daisy41" y="-24" fill="'+['#fff4c9','#f8a280','#ffcd48','#fffde3'][i%4]+'"/>':'')+'</g>'))}
 function friend(i){
  let base=['#a2cd57','#fb9951','#7ed5df'][i],k=['#4b903f','#be5134','#2e829f'][i]
  return '<ellipse cy="2" rx="66" ry="12" fill="#2b5e45" opacity=".34"/><g class="pal41" style="animation-delay:-'+(i*.87)+'s">'+[-1,1].map(s=>'<g transform="scale('+s+' 1)"><ellipse cx="27" cy="-6" rx="19" ry="10" fill="'+k+'"/>'+(i===0?'<path fill="#327139" d="M14 -86Q2 -160 57 -151Q72 -99 14 -86"/><path fill="#91c543" d="M17 -91L52 -146Q52 -97 17 -91"/>':i===1?'<path fill="#b4492a" d="M12 -87Q45 -146 50 -116L53 -70"/><path fill="#ffdb88" d="M29 -92L43 -114L46 -82"/>':'<path d="M36 -71Q96 -88 67 -52Q93 -21 38 -34Z" fill="#469fb7"/>')+'</g>').join('')+'<ellipse cy="-53" rx="61" ry="55" fill="'+k+'"/><ellipse cy="-57" rx="59" ry="52" fill="'+base+'"/><ellipse cy="-34" rx="43" ry="29" fill="#fff2c4"/><path fill="#fff" opacity=".27" d="M-45 -77Q-26 -115 15 -102Q-18 -102 -45 -77"/>'+[-1,1].map(s=>'<g transform="scale('+s+' 1)"><ellipse cx="39" cy="-47" rx="10" ry="5" fill="#f58972"/><g class="blink41" style="animation-delay:-'+i*1.77+'s"><ellipse cx="25" cy="-60" rx="7" ry="10" fill="#422e27"/><circle cx="23" cy="-64" r="3" fill="white"/></g></g>').join('')+'<path d="M-7 -50Q0 -41 7 -50" stroke="#66372b" stroke-width="3" stroke-linecap="round" fill="none"/>'+(i===0?'<use href="#daisy41" transform="translate(2 -105) scale(1.65)" fill="#fff6bb"/>':i===2?'<path d="M-9 -105Q-13 -121 7 -133Q23 -103 -9 -105" fill="#3ba5c1"/>':'')+'</g>'
 }
 const scene=`<svg id="valley41" aria-hidden="true" viewBox="0 0 1440 850" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="sky41" x2="0" y2="1"><stop stop-color="#6ac3cf"/><stop offset=".39" stop-color="#ffebae"/><stop offset="1" stop-color="#ffe2a4"/></linearGradient>
 <linearGradient id="land41" x2=".15" y2="1"><stop stop-color="#b9d951"/><stop offset=".52" stop-color="#77b448"/><stop offset="1" stop-color="#256949"/></linearGradient>
 <radialGradient id="sun41"><stop stop-color="#fffddd"/><stop offset="1" stop-color="#fff7c0" stop-opacity="0"/></radialGradient>
 <g id="daisy41">${many(5,j=>'<ellipse cy="-5" rx="4" ry="5.6" transform="rotate('+j*72+')"/>')}<circle r="4" fill="#ed962e"/></g>
 <g id="fir41"><path d="M-4 0V-40H4V0" fill="#735032"/><path d="M0 -105L-20 -64H-13L-31 -38H-20L-38 -9Q0 3 38 -9L20 -38H31L13 -64H20Z" fill="#33785c"/><path d="M0 -105L-20 -64H-13L-31 -38H-20L-38 -9L0 -26Z" fill="#5a9b61"/></g>
 <g id="oak41"><path d="M-6 0L-3 -57H4L7 0" fill="#815839"/><circle cy="-52" r="42" fill="#49874b"/><circle cx="-10" cy="-60" r="35" fill="#76ad48"/><circle cx="-22" cy="-70" r="18" fill="#a0c84f"/></g>
 <g id="house41"><path d="M-61 -77H64V0H-61Z" fill="#fff1c8"/><path d="M-62 -72H63V-59H-62Z" fill="#e1ae78"/><path d="M28 -112H44V-72H28Z" fill="#90523a"/><path d="M-75 -65L-44 -114H43L75 -65Z" fill="#ab4b34"/><path d="M-77 -73L-44 -120H44L72 -73Z" fill="#e97446"/><path d="M-69 -83H65M-58 -98H54" stroke="#c45c36" stroke-width="4"/><path d="M-17 0V-33A17 17 0 0 1 17 -33V0" fill="#376b62"/>${[-42,42].map(x=>group(x,-39,1,'<rect x="-11" y="-15" width="22" height="28" fill="#ffcc55" stroke="#945a33" stroke-width="5"/><path d="M-10 0H10M0 -14V14" stroke="#945a33" stroke-width="3"/>')).join('')}</g>
 <g id="cloud41" fill="#fffbea"><rect x="-130" y="-17" width="260" height="37" rx="19"/><circle cx="-52" cy="-15" r="33"/><circle cy="-35" r="51"/><circle cx="55" cy="-12" r="29"/></g>
 </defs>
 <rect width="1440" height="850" fill="url(#sky41)"/><circle cx="674" cy="298" r="295" fill="url(#sun41)"/><circle cx="674" cy="298" r="64" fill="#fffbd0"/>
 <g class="drift41" opacity=".67">${use('cloud41',115,303,.92)+use('cloud41',590,95,.56)+use('cloud41',1165,174,1.52)+use('cloud41',921,328,.86)}</g>
 <path fill="#9fc6b4" d="M0 408L143 267L286 379L426 298L576 422L849 208L1048 409L1275 272L1440 367V706H0Z"/><path fill="#fff5d5" d="M771 269L849 208L911 270L865 254L848 271L823 248Z"/>
 <path fill="#6ba699" d="M0 436Q221 307 448 434T856 389T1440 416V717H0Z"/>
 <g transform="translate(759 160)"><g class="air41"><path d="M-38 22L-13 68M38 22L13 68" stroke="#885235" stroke-width="3"/><path fill="#97592f" d="M-17 64H17L13 84H-13Z"/><path d="M-15 69H15M-13 76H13" stroke="#d5944f" stroke-width="4"/><path fill="#df6643" d="M-17 45C-102 -40 -37 -82 0 -82S102 -40 17 45Z"/><path fill="#fff1c1" d="M-10 45C-66 -38 -27 -82 0 -82S66 -38 10 45Z"/><path fill="#f79736" d="M-4 45Q-28 -65 0 -82Q28 -65 4 45Z"/></g></g>
 <path fill="#a6c85f" d="M0 446Q300 406 608 491Q1135 307 1440 467V814H0Z"/>
 <g opacity=".8">${grove(25,0,490,930,.63)}</g>
 <path fill="#7fb756" d="M0 518Q258 391 619 492T1440 471V850H0Z"/>
 ${use('house41',445,504,.75)+use('house41',558,526,.55)+use('house41',335,547,1)}
 <g transform="translate(213 402)"><path fill="#fff0cc" d="M-32 -19H32L53 125H-53Z"/><path fill="#b85538" d="M-51 -16Q0 -106 51 -16Z"/><path d="M-15 125V96Q0 65 15 96V125" fill="#864928"/>
 <g class="vanes41">${many(4,i=>'<g transform="rotate('+90*i+')"><path fill="#a36136" d="M-4 -99H4V0H-4Z"/><path fill="#fff4d5" stroke="#a36c3d" stroke-width="3" d="M2 -98H24V-33H2Z"/><path d="M2 -76H24M2 -55H24" stroke="#c38a53" stroke-width="3"/></g>')}<circle r="12" fill="#804528"/><circle r="6" fill="#f8c857"/></g></g>
 ${grove(7,614,547,250,.95)}
 <path d="M0 552Q410 462 818 591T1440 490V850H0Z" fill="url(#land41)"/>
 <path d="M439 504C734 559 301 583 475 627S852 672 977 850H513C886 678 30 603 442 559Q570 546 439 504" fill="#f8d385"/>
 ${grove(6,-15,606,155,1.46)+grove(6,737,632,204,1.51)}
 <path d="M0 658Q314 544 777 710T1440 536V850H0Z" fill="url(#land41)"/>
 ${meadow(86,0,597,840,178,.65)}
 <g transform="translate(255 710) scale(1.03)">${friend(1)}</g><g transform="translate(559 712) scale(1.04)">${friend(2)}</g><g transform="translate(406 738) scale(1.4)">${friend(0)}</g>
 ${meadow(86,-20,764,919,105,1.1)+meadow(45,890,746,577,130,1.44)}
 <g fill="#ffeb98">${many(39,i=>'<circle class="dust41" style="animation-delay:-'+(r()*7)+'s" cx="'+r()*1440+'" cy="'+(r()*720+100)+'" r="'+(r()*3+1)+'"/>')}</g>
 </svg>`
 door.insertAdjacentHTML('afterbegin',scene+'<div id="brand41"><div class="twig41">❧</div><h1>Mossyvale</h1><p>Les Gardiens de la Vallée</p></div>')
 let form=document.getElementById('login25')
 form.insertAdjacentHTML('afterbegin','<div class="head41"><span>❦</span><strong>Bienvenue dans la vallée</strong></div>')
 door.insertAdjacentHTML('beforeend','<div id="arrival41" role="status" hidden><div>❧</div><b>En route pour Mossyvale…</b><i><u></u></i><small></small></div>')
})()

// Groupe de test limité aux onglets invités de cette origine.
// Aucun message de ce module ne part sur le réseau ni dans une sauvegarde.
function groupe41(peers,add,drop,social,meet){
 const demo='D32000000001',id=crypto.randomUUID().replaceAll('-','').slice(0,12).toUpperCase()
 let ally=null,channel=null,roomCode='',friend='',last=0,pending=null,duel=null,guestPet=creature(2,3),demoBag={Cocon:4,Potion:3,Bois:2},history=[]
 const isDemo=()=>friend===demo
 const available=()=>S.name&&!intro&&room<0&&!flight18&&!run17&&!cast&&!placing&&!battle&&!document.body.classList.contains('taking39')
 const clean=s=>String(s).replace(/[&<>"']/g,v=>'&#'+v.charCodeAt(0)+';')
 const peer=()=>peers.get(friend)
 const inside=()=>!$('veil').hidden&&$('veil').classList.contains('group41')
 const token=()=>crypto.randomUUID()
 const send=(op,data={})=>channel?.postMessage({op,id,to:friend,...data})
 function data(){
  let bag={}
  for(let n of Object.keys(S.bag))if(supplies[n]&&S.bag[n]>0)bag[n]=S.bag[n]
  return {name:S.name,bag,buddy:{...S.team[0]},x:pos.x,y:pos.y,z:pos.z,activity:battle?'battle':Object.values(S.quests).includes(1)?'quest':'free',angle:hero.rotation.y}
 }
 function presence(){
  if(!channel)return
  if(!friend)return send('hello')
  if(room>=0||S.hidden29||flight18||!S.name)return send('away')
  send('here',{p:data()})
 }
 function stop(text){
  if(duel){removeAlly();duel=null;if(battle?.coop41)finish(text)}
  pending=null
  if(inside())closeUI()
  if(text)msg(text)
 }
 function leave(){
  send('bye');channel?.close();channel=null;roomCode=''
  if(friend)drop(friend)
  friend='';history=[];stop('')
 }
 function attach(code){
  if(!/^[A-F0-9]{6}$/.test(code))return msg('Le code comporte six caractères.')
  leave();if(peers.has(demo))drop(demo)
  try{channel=new BroadcastChannel('mossyvale-guest41-'+code)}catch{return msg('Ce navigateur ne permet pas les groupes locaux.')}
  roomCode=code;channel.onmessage=({data:m})=>receive(m);presence();panel()
 }
 function demoStart(){
  leave()
  if(!peers.has(demo))social.inviteLilas()
  friend=demo
  const p=peer();p.bag41=demoBag;p.buddy41=guestPet
  social.update(p,{name:p.name,buddy:guestPet});panel()
 }
 function panel(){
  if(!available())return
  handlers=[]
  const q=peer(),who=q?clean(q.name):'Groupe local'
  let html='<div class="topgroup41"><small>MODE INVITÉ　·　DUO</small><h2>'+who+'</h2></div>'
  if(!q){
   if(roomCode)html+='<p>Dans un autre onglet du même navigateur, ouvre cette version en invité, puis saisis ce code dans le menu Groupe.</p><strong class="code41">'+roomCode+'</strong><p>'+(friend?'Partenaire hors de la vallée':'En attente de ton partenaire…')+'</p>'+btn('Quitter le groupe',()=>{leave();panel()})
   else html+='<p>Explore la vallée à deux dans deux onglets du même navigateur. Les parties invitées sont temporaires.</p>'+btn('Créer un groupe',()=>attach(token().slice(0,6).toUpperCase()),'green')+'<div class="join41"><input id="code41" aria-label="Code du groupe" placeholder="Code à 6 caractères" maxlength="6">'+btn('Rejoindre',()=>attach($('code41').value.trim().toUpperCase()))+'</div><hr>'+btn('Jouer avec Lilas · démo',demoStart)
  }else{
   html+='<div class="duo41">'+portrait(S.team[0],76)+'<b>✦</b>'+portrait(q.buddy41,76)+'</div><div class="grid41">'+btn('Cadeau',()=>choose('gift'))+btn('Échanger un objet',()=>choose('swap'))+btn('Échanger les compagnons',()=>offer('pet'))+btn('Boss en duo',()=>offer('boss'),'green')+btn('Marcher vers toi',()=>{closeUI();meet.join(friend)})+btn('Photo ensemble',()=>{closeUI();$("camera39").click()})+'</div><div class="chat41" id="history41"></div><form id="say41"><input maxlength="90" autocomplete="off" placeholder="Dire quelque chose…" aria-label="Message au groupe" required><button>Envoyer</button></form><small>'+(roomCode?'Code '+roomCode:'Lilas est une partenaire simulée.')+'</small> '+btn('Quitter le groupe',leave)
  }
  show('',html,'group41')
  if($('say41')){
   drawHistory()
   $('say41').onsubmit=e=>{
    e.preventDefault();let t=e.target.firstChild.value.trim();if(!t)return
    social.sent(t);history.push('Moi · '+t);send('chat',{text:t});e.target.reset()
    if(isDemo()){social.speak(q,'On fait une photo ?');history.push('Lilas · On fait une photo ?')}
    drawHistory()
   }
  }
 }
 function drawHistory(){if($('history41')){$('history41').textContent=history.slice(-3).join('\n');$('history41').scrollTop=9999}}
 function choose(kind,give){
  if(!peer())return panel()
  handlers=[]
  let bag=give?peer().bag41:S.bag
  let opts=Object.keys(bag).filter(k=>supplies[k]&&bag[k]>0&&k!==give)
  show(give?'En échange de…':kind==='gift'?'Offrir un objet':'Que proposes-tu ?','<div class="choices41">'+opts.map(k=>btn(supply(k)+k+' × '+bag[k],()=>kind==='swap'&&!give?choose(kind,k):offer(kind,give||k,give?k:''))).join('')+'</div>'+(opts.length?'':'<p>Aucun objet disponible.</p>')+btn('Retour',panel),'group41')
 }
 function describe(t){
  if(t.kind==='boss')return 'Défier Sylvelours à deux avec une jauge de vie commune. Tes véritables PV restent intacts.'
  let a=t.kind==='pet'?title(t.a):t.give,b=t.kind==='pet'?title(t.b):t.take
  if(t.kind==='gift')return (t.mine?'Tu offres ':'Tu reçois ')+a+' × 1'
  return 'Tu donnes '+(t.mine?a:b)+' · Tu reçois '+(t.mine?b:a)
 }
 function offer(kind,give='',take=''){
  if(!peer()||pending)return
  let t={kind,give,take,a:{...S.team[0]},b:{...peer().buddy41},token:token(),mine:true,until:Date.now()+60000}
  pending=t;confirmPanel(t,'Proposer',()=>{
   if(isDemo())return approve(t)
   send('ask',{t});waiting(t)
  })
 }
 function confirmPanel(t,label,fn){
  handlers=[]
  show(t.kind==='boss'?'Le gardien du verger':t.kind==='gift'?'Cadeau':'Échange','<div class="duo41">'+portrait(t.a,76)+'<b>✦</b>'+portrait(t.b,76)+'</div><p>'+describe(t)+'</p>'+btn(label,()=>{if(pending===t)fn()},'green')+btn('Annuler',cancel),'group41',true)
 }
 function waiting(t){
  handlers=[];show('En attente…','<p>'+describe(t)+'</p>'+btn('Annuler',cancel),'group41',true)
 }
 function cancel(){if(pending)send('cancel',{token:pending.token});stop('Proposition annulée.')}
 function valid(t){
  return peer()&&available()&&Date.now()<t.until&&JSON.stringify(S.team[0])===JSON.stringify(t.mine?t.a:t.b)&&(!t.give||!!supplies[t.give])&&(!t.take||!!supplies[t.take])&&(!(t.mine?t.give:t.take)||S.bag[t.mine?t.give:t.take]>0)
 }
 function approve(t){
  confirmPanel(t,'Confirmer',()=>{
   if(!valid(t))return cancel()
   if(isDemo())return commit(t)
   t.sent=true;send('commit',{token:t.token});handlers=[];show('Validation…','<p>'+describe(t)+'</p>','group41',true)
  })
 }
 function commit(t){
  pending=null
  if(t.kind==='boss')return startBoss(t)
  if(t.kind==='pet'){
   let next={...(t.mine?t.b:t.a)}
   if(isDemo()){guestPet={...t.a};peer().buddy41=guestPet;social.update(peer(),{buddy:guestPet,name:peer().name})}
   S.team[0]=next;S.seen[next.i]=Math.max(S.seen[next.i]||0,next.rare?2:1);follow()
  }else{
   let out=t.mine?t.give:t.take,inc=t.mine?t.take:t.give
   if(out)S.bag[out]--;if(inc)S.bag[inc]=(S.bag[inc]||0)+1
   if(isDemo()){demoBag[out]=(demoBag[out]||0)+1;if(inc)demoBag[inc]--}
  }
  closeUI();presence();msg(t.kind==='gift'?'Cadeau remis !':'Échange terminé !')
 }
 function removeAlly(){
  if(ally){ally.removeFromParent();ally.traverse(o=>{if(o.isInstancedMesh)o.dispose()});ally=null}
 }
 function startBoss(t){
  closeUI();fight(0,false,true,null,true)
  duel={token:t.token,host:t.mine,a:t.a.i,b:t.b.i,step:0,hp:43,boss:81,cd:[0,0]}
  battle.coop41=true;battle.friendly=true;battle.zone='Verger · Duo';battle.log='Sylvelours garde le verger. À vous de jouer !'
  battle.e=creature(0,11);battle.e.evo=true;battle.e.hp=81
  renderBoss()
 }
 function renderBoss(){
  if(!duel)return
  let d=duel,j=d.step%2,b=battle
  removeAlly();ally=pet(scene,j?d.a:d.b);ally.position.set(-3.96,.14,-.46);ally.scale.setScalar(1.24);ally.rotation.y=.72
  b.a=creature(j?d.b:d.a,5);b.a.hp=d.hp;b.e.hp=d.boss;b.ready=d.host===(j===0)
  b.round=d.step+1;b.cd=d.cd[j];locked=false;lineup()
  b.log=(b.ready?'À toi':'À ton partenaire')+' · PV partagés · '+(d.step%3===2?'Attention, grosse attaque !':d.step?'Le gardien riposte.':'Défiez Sylvelours !')
  combat()
  if(isDemo()&&j)setTimeout(()=>{if(duel===d&&d.step%2)moveBoss(d.step%3===2?3:d.cd[1]?1:2,true)},1350)
 }
 function moveBoss(move,remote=false){
  if(!duel||locked||(!remote&&!battle.ready)||move<0||move>3)return
  let d=duel,j=d.step%2
  if(move===2&&d.cd[j])return
  if(!remote)send('move',{move,token:d.token,step:d.step})
  locked=true;combat()
  let hit=move===3?0:move===0?7:Math.round((move===2?17:11)*mult(battle.a,battle.e))
  d.cd[j]=move===2?2:Math.max(0,d.cd[j]-1)
  if(move===3)d.hp=Math.min(43,d.hp+5)
  anim36(battle,0,move,hit);d.boss=Math.max(0,d.boss-hit)
  let loss=move===3?1:d.step%3===2?15:5
  d.step++
  setTimeout(()=>{
   if(duel!==d)return
   if(!d.boss){removeAlly();duel=null;S.money+=20;return finish('Victoire en duo ! +20 pièces')}
   d.hp=Math.max(0,d.hp-loss);anim36(battle,1,1,loss)
   setTimeout(()=>{if(duel!==d)return;if(!d.hp){removeAlly();duel=null;finish('Le gardien a tenu bon.')}else renderBoss()},690)
  },710)
 }
 function receive(m){
  if(!m||m.id===id||m.to&&m.to!==id||friend&&m.id!==friend||!/^[A-F0-9]{12}$/.test(m.id))return
  if(!friend){if(!['hello','here'].includes(m.op))return;friend=m.id;presence()}
  last=Date.now()
  if(m.op==='hello')return presence()
  if(m.op==='bye'||m.op==='away'){
   if(peer())drop(friend)
   if(pending||duel)stop('Partenaire indisponible.')
   if(m.op==='bye')friend=''
   if(inside())panel()
   return
  }
  if(m.op==='here'){
   let p=m.p;if(!p||!names[p.buddy?.i]||![p.x,p.y,p.z].every(Number.isFinite))return
   let fresh=!peer(),q=peer()||add({...p,code:friend})
   q.to.set(p.x,p.y,p.z);q.face=p.angle;q.activity=p.activity||'free';q.buddy41=p.buddy;q.bag41=p.bag
   social.update(q,p);if(fresh&&inside()&&!pending)panel()
   return
  }
  if(m.op==='chat'&&peer()&&typeof m.text==='string'){
   let text=m.text.slice(0,90);history.push(peer().name+' · '+text);social.speak(peer(),text);drawHistory();return
  }
  if(m.op==='ask'){
   if(!['gift','swap','pet','boss'].includes(m.t?.kind)||!names[m.t.a?.i]||!names[m.t.b?.i])return
   let t={...m.t,mine:false}
   if(pending||!valid(t)||!$('veil').hidden&&!inside())return send('cancel',{token:t.token})
   pending=t;confirmPanel(t,'Accepter',()=>{t.accepted=true;send('accept',{token:t.token});waiting(t)})
  }
  if(pending&&pending.token===m.token){
   let t=pending
   if(m.op==='cancel')stop('Proposition annulée.')
   if(m.op==='accept'&&t.mine&&!t.sent)approve(t)
   if(m.op==='commit'&&t.accepted&&!t.mine){if(!valid(t))return cancel();send('done',{token:m.token});commit(t)}
   if(m.op==='done'&&t.mine&&t.sent)commit(t)
  }
  if(duel&&duel.token===m.token){
   if(m.op==='end')stop('Ton partenaire a quitté le défi.')
   else if(m.op==='move'&&m.step===duel.step&&!battle.ready&&Number.isInteger(m.move)){
    const d=duel
    function apply(){if(duel!==d||m.step!==d.step)return;if(locked)return setTimeout(apply,60);moveBoss(m.move,true)}
    apply()
   }
  }
 }
 setInterval(()=>{
  if(pending&&pending.until<Date.now())cancel()
  if(!channel)return
  if(friend&&Date.now()-last>25000){drop(friend);friend='';stop('Groupe déconnecté.')}
  presence()
 },350)
 window.addEventListener('pagehide',leave)
 window.addEventListener('keydown',e=>{
  if(inside()&&pending&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!pending.sent)cancel()}
  if(e.target.closest?.('#say41,#code41')&&e.key!=='Escape')e.stopImmediatePropagation()
 },true)
 return {get connected(){return !!(channel||friend&&peer())},open(code){if(code===demo&&!friend)return demoStart();if(friend===demo&&!peer())friend='';panel()},move:moveBoss,end(){send('end',{token:duel?.token});stop('Défi terminé.')}}
}


// Session conservée sur cet ordinateur, ou jusqu'à la fermeture de l'onglet si la case est décochée.
const memoire90=(()=>{
 const coffre=n=>{try{return window[n]}catch{return null}},essai=f=>{try{return f()}catch{return null}}
 let garder=true
 return {
  set garder(v){garder=v},
  getItem:k=>essai(()=>coffre('localStorage').getItem(k))??essai(()=>coffre('sessionStorage').getItem(k)),
  setItem(k,v){essai(()=>coffre(garder?'sessionStorage':'localStorage').removeItem(k));essai(()=>coffre(garder?'localStorage':'sessionStorage').setItem(k,v))},
  removeItem(k){for(let n of ['localStorage','sessionStorage'])essai(()=>coffre(n).removeItem(k))}
 }
})()
const cloud25=(()=>{
 const db=supabase.createClient('https://zohlnthawlumdaldlhiz.supabase.co','sb_publishable_hDrEKrjQGwPfvWVv32GKHg_QWKmKIdl',{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'implicit',storageKey:'mossy-session',storage:memoire90}})
 const el=id=>document.getElementById(id),form=el('login25'),hint=el('note25')
 let walk=null,register=false,busy=false,started=false,uid='',rev=0,loaded=null,last='',pending='',sending=null,conflict=false,retry=null,delay=null,closing=false
 const table=()=>db.from('mossyvale_saves')
 // Partie sans compte : gardée dans ce navigateur, puis reprise par le compte s'il est créé plus tard.
 const CLE='mossyvale_partie';let local='',ecrit='',minuterie=null,ecritureOk=true
 const saine=s=>!!(s?.name&&s.team?.length&&s.bag&&Number.isFinite(s.clock)&&!(s.saveFormat>89))
 function lireLocal(){try{let s=JSON.parse(localStorage.getItem(CLE));return saine(s)?s:null}catch{return null}}
 function garder110(){
  clearTimeout(minuterie);minuterie=null
  if(uid||closing||!local||local===ecrit)return ecritureOk
  try{localStorage.setItem(CLE,local);ecrit=local;ecritureOk=true}catch{ecritureOk=false}
  for(let id of ['cloudLabel','cloudTitle'])if(el(id))el(id).textContent=etat110()
  return ecritureOk
 }
 const etat110=()=>ecritureOk?'Partie gardée sur cet ordinateur':'Sauvegarde bloquée par le navigateur · crée un compte'
 function question110(texte,oui,non){return new Promise(ok=>{
  let d=document.createElement('dialog');d.id='question110';let p=document.createElement('p');p.textContent=texte;d.append(p)
  for(let [t,v] of [[oui,true],[non,false]]){let b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{d.close();d.remove();ok(v)};d.append(b)}
  d.oncancel=e=>e.preventDefault();d.addEventListener('keydown',e=>e.stopPropagation());document.body.append(d);d.showModal()
 })}
 function montrerCompte(v=true){el('compte110').hidden=!v;el('ouvrir110').setAttribute('aria-expanded',v)}
 el('ouvrir110').onclick=()=>{let v=el('compte110').hidden;montrerCompte(v);if(v){el('email25').focus();el('compte110').scrollIntoView({block:'nearest'})}}
 function titre110(){let s=lireLocal();el('guest25').textContent=s?'Reprendre ma partie':'Jouer tout de suite';el('neuf110').hidden=!s}
 el('neuf110').onclick=async()=>{if(busy||await question110('Recommencer à zéro ? Ta partie sans compte sur cet ordinateur sera effacée.','Garder ma partie','Recommencer')||busy)return;try{localStorage.removeItem(CLE)}catch{}titre110();el('guest25').click()}
 titre110();try{if(sessionStorage.getItem('mossyvale_inscription')){sessionStorage.removeItem('mossyvale_inscription');montrerCompte();tabs(true)}else if(localStorage.getItem('mossyvale_compte'))montrerCompte()}catch{}
 function tabs(join){
  register=join
  el('loginTab').setAttribute('aria-pressed',!join);el('joinTab').setAttribute('aria-pressed',join)
  el('submit25').textContent=join?'Créer mon compte':'Se connecter'
  el('confirm25').hidden=!join;el('again25').required=join
  el('pass25').autocomplete=join?'new-password':'current-password'
  hint.textContent=join?'Ton aventure sera enregistrée en ligne.':'Retrouve ta partie sur tous tes appareils en te connectant au même compte.'
 }
 el('loginTab').onclick=()=>tabs(false);el('joinTab').onclick=()=>tabs(true)
 async function boot(){
  if(started)return
  const depart110=performance.now();started=true;busy=true;form.reset();el('arrival41').hidden=false;form.inert=true
  await new Promise(resolve=>setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?20:60))
  mesure110.lance()
  const etapes=['On réveille la vallée…','Les maisons s’installent…','L’herbe pousse…','La lumière se lève…','C’est prêt !'],avancer=v=>{let a=el('arrival41');if(!a)return;a.querySelector('u').style.transform='scaleX('+v+')';a.querySelector('small').textContent=etapes[Math.min(4,Math.floor(v*4.4))]},souffler=()=>new Promise(ok=>{let t=setTimeout(ok,70);requestAnimationFrame(()=>{clearTimeout(t);setTimeout(ok,0)})});avancer(.04);await souffler();el('arrival41').querySelector('u').style.transition='transform 2.2s cubic-bezier(.2,.6,.3,1)';avancer(.42);await souffler();await souffler()
  try{let pages=[el('game25'),...document.querySelectorAll('link[data-suite]')],fait=0;for(let page of pages){await new Promise((ok,ko)=>{let script=document.createElement('script');script.src=page.href;script.onload=ok;script.onerror=ko;document.body.append(script)});fait++;el('arrival41').querySelector('u').style.transition='';avancer(.3+.2*fait/pages.length);if(fait%4===1)await souffler()}}
  catch{el('arrival41').hidden=false;el('arrival41').querySelector('b').textContent='Chargement interrompu. Vérifie ta connexion, puis recharge la page.';throw Error('chargement')}
  if(typeof S==='undefined')throw Error('chargement')
  try{globalThis.bilan110=fusion110.tout();globalThis.fusion110pret=a=>{fusion110.alleger(a);fusion110.dedoubler(a)};for(let w of walkers)fusion110.alleger(w.obj);fusion110.alleger(hero);fusion110.alleger(buddy);fusion110.dedoubler(scene)}catch(e){console.warn(e)}
  avancer(.55);await souffler();await lumiere110.prechauffer(R,scene,[eye,cam],v=>avancer(.55+.4*v))
  // Les premières images se dessinent derrière l'écran de chargement.
  for(let i=0,ok=0,d=performance.now();i<60&&ok<3&&performance.now()-d<4000;i++){let t=performance.now();await souffler();ok=performance.now()-t<75?ok+1:0}avancer(1);await souffler()
  mesure110.pret(performance.now()-depart110);walk=walk27(uid?db:null);if(uid)friends26(db);el('door25').remove();el('name')?.focus()
 }
 el('guest25').onclick=()=>{if(!busy){uid='';loaded=lireLocal();local=ecrit=loaded?JSON.stringify(loaded):'';boot()}}
 async function entrer90(user,saisie=false){
  let result=await table().select('revision,state').eq('player',user.id).maybeSingle()
  if(result.error)throw result.error
  let row=result.data
  if(row&&(!row.state?.name||!row.state.team?.length||!row.state.bag||!Number.isFinite(row.state.clock)))throw Error('save')
  if(row?.state?.saveFormat>89){hint.textContent='Partie plus récente. Actualise le jeu avant de continuer.';return}
  let invite=row?null:lireLocal()
  if(invite&&!await question110('Continuer dans ton compte la partie déjà commencée sur cet ordinateur ?','Oui, la continuer','Non, repartir de zéro'))invite=null
  uid=user.id;rev=row?.revision||0;loaded=row?.state||invite;last=row?.state?JSON.stringify(loaded):'';reprise110=!!invite
  try{localStorage.setItem('mossyvale_compte','1')}catch{}
  if(rev)status25('Enregistrée · révision '+rev)
  const autre=saisie&&row&&lireLocal()
  await boot()
  let bravo=false;try{bravo=!!sessionStorage.getItem('mossyvale_rattachee');sessionStorage.removeItem('mossyvale_rattachee')}catch{}
  const enjeu=f=>{let t=setInterval(()=>{if(!S.name||intro)return;clearInterval(t);setTimeout(f,900)},300)}
  if(bravo)enjeu(()=>fete92('Compte créé','Ta partie est à l’abri','<em>Retrouve-la sur tous tes appareils.</em>',4200))
  else if(autre)enjeu(()=>msg('Partie de ton compte ouverte. L’autre reste gardée sur cet ordinateur.'))
 }
 let reprise110=false
 // Depuis le jeu : créer un compte ou se connecter sans quitter la partie en cours.
 const erreurs122={invalid_credentials:'Adresse ou mot de passe incorrect.',over_email_send_rate_limit:'Envoi limité. Réessaie plus tard.',over_request_rate_limit:'Trop d’essais. Patiente quelques minutes.',email_address_not_authorized:'Inscription indisponible. Le service e-mail du jeu doit être configuré.',user_already_exists:'Essaie de te connecter avec ce compte.',weak_password:'Choisis un mot de passe plus fort.'}
 // Renvoie {etat:'pret'}, {etat:'mail'} quand l'adresse reste à confirmer, ou {etat:'erreur',texte}.
 async function identifier122(email,password,creer,relancer=true){
  try{
   const {data,error}=creer?await db.auth.signUp({email,password,options:{emailRedirectTo:site90}}):await db.auth.signInWithPassword({email,password})
   if(error?.code==='email_not_confirmed'){
    if(relancer)await db.auth.resend({type:'signup',email,options:{emailRedirectTo:site90}})
    return {etat:'mail'}
   }
   if(error)return {etat:'erreur',code:error.code,texte:erreurs122[error.code]||'Connexion impossible. Vérifie ton réseau ou réessaie plus tard.'}
   if(data.session)return {etat:'pret'}
   return data.user?.identities?.length===0?{etat:'erreur',code:'user_already_exists',texte:erreurs122.user_already_exists}:{etat:'mail'}
  }catch{return {etat:'erreur',texte:'Connexion impossible. Vérifie ton réseau ou réessaie plus tard.'}}
 }
 // Range la partie en cours dans le compte. Une partie déjà en ligne n'est jamais remplacée : seul un ajout est tenté.
 async function rattacher122(){
  if(uid||closing||!started||!S.name)return {etat:'erreur',texte:'Reviens dans la vallée, puis réessaie.'}
  const lire=user=>table().select('save_id').eq('player',user).abortSignal(AbortSignal.timeout(14000)).maybeSingle()
  try{
   const {data}=await db.auth.getSession(),user=data?.session?.user
   if(!user)return {etat:'erreur',texte:'Connexion interrompue. Connecte-toi de nouveau.'}
   let ligne=await lire(user.id);if(ligne.error)throw ligne.error
   if(ligne.data)return {etat:'deja'}
   save();garder110()
   const id=crypto.randomUUID()
   let envoi=null;try{envoi=await table().insert({revision:1,state:JSON.parse(local),save_id:id}).abortSignal(AbortSignal.timeout(14000))}catch{}
   if(!envoi||envoi.error){ligne=await lire(user.id);if(ligne.error)throw ligne.error;if(!ligne.data)throw Error('envoi');if(ligne.data.save_id!==id)return {etat:'deja'}}
   closing=true;clearTimeout(minuterie)
   try{localStorage.removeItem(CLE);localStorage.setItem('mossyvale_compte','1');sessionStorage.setItem('mossyvale_rattachee','1')}catch{}
   location.reload();return {etat:'fait'}
  }catch{return {etat:'erreur',texte:'Enregistrement impossible pour le moment. Ta partie reste gardée sur cet ordinateur. Réessaie.'}}
 }
 // Ouvre la partie en ligne du compte ; celle de cet ordinateur reste en place.
 function ouvrirCompte122(){save();if(!garder110())return false;closing=true;location.reload();return true}
 const oublier122=()=>db.auth.signOut({scope:'local'}).catch(()=>{})
 const site90='https://nicop1468.github.io/Mossyvale/'
 let recup90=false
 function occupe90(v){busy=v;el('arrival41').hidden=!v;form.inert=v;form.querySelectorAll('button').forEach(b=>b.disabled=v)}
 el('oubli90').onclick=async()=>{
  if(busy)return
  const email=el('email25').value.trim()
  if(!el('email25').checkValidity()){hint.textContent='Écris d’abord ton adresse e-mail, puis touche « Mot de passe oublié ».';el('email25').focus();return}
  busy=true;hint.textContent='Envoi du lien…'
  try{
   const {error}=await db.auth.resetPasswordForEmail(email,{redirectTo:site90})
   hint.textContent=error?({over_email_send_rate_limit:'Un lien vient déjà d’être envoyé. Patiente quelques minutes.',email_address_not_authorized:'L’envoi d’e-mails n’est pas encore disponible pour cette adresse.'})[error.code]||'Envoi impossible. Réessaie dans un instant.':'Si un compte existe pour cette adresse, un lien vient de partir. Pense aux indésirables.'
  }catch{hint.textContent='Envoi impossible. Vérifie ton réseau.'}
  finally{busy=false}
 }
 function recuperer90(){
  recup90=true;tabs(false);montrerCompte();el('jouer110').hidden=true
  form.querySelector('strong').textContent='Nouveau mot de passe'
  el('loginTab').parentElement.hidden=el('email25').parentElement.hidden=el('oubli90').hidden=true
  el('email25').required=false;el('confirm25').hidden=false;el('again25').required=true;el('pass25').autocomplete='new-password'
  el('submit25').textContent='Enregistrer et jouer';hint.textContent='Choisis ton nouveau mot de passe.'
 }
 db.auth.onAuthStateChange(evt=>{if(evt==='PASSWORD_RECOVERY'&&!started)recuperer90()})
 // Reprise automatique : après une mise à jour ou un rechargement, la partie s'ouvre toute seule.
 const lien90=location.hash
 ;(async()=>{
  try{
   if(/error_code=/.test(lien90)){montrerCompte();hint.textContent='Ce lien n’est plus valable. Demande-en un nouveau.';history.replaceState(null,'',location.pathname+location.search);return}
   const {data}=await db.auth.getSession()
   if(!data?.session||started||busy||recup90||/type=recovery/.test(lien90))return
   if(/type=signup/.test(lien90)&&!await question110('Adresse confirmée ! Si ta partie est ouverte ailleurs (itch.io, autre onglet ou autre appareil), retournes-y pour la ranger dans ton compte. Sinon, joue ici.','Jouer ici','Je retourne à ma partie')){
    await oublier122();hint.textContent='Ton adresse est confirmée. Tu peux fermer cet onglet et retourner à ta partie.';montrerCompte();return
   }
   occupe90(true)
   hint.textContent='Bon retour ! Ouverture de ta partie…'
   await entrer90(data.session.user)
  }catch{montrerCompte();hint.textContent='Reprise impossible pour le moment. Connecte-toi pour réessayer.'}
  finally{if(!started&&busy)occupe90(false)}
 })()
 form.onsubmit=async e=>{
  e.preventDefault();if(busy)return
  memoire90.garder=el('garde90').checked
  if(recup90){
   const mot=el('pass25').value
   if(mot!==el('again25').value){hint.textContent='Les mots de passe sont différents.';return}
   occupe90(true)
   try{
    const {data,error}=await db.auth.updateUser({password:mot})
    if(error){hint.textContent=({same_password:'Choisis un mot de passe différent de l’ancien.',weak_password:'Choisis un mot de passe plus fort.'})[error.code]||'Changement impossible. Demande un nouveau lien.';return}
    await entrer90(data.user)
   }catch{hint.textContent='Mot de passe changé, mais la partie ne s’ouvre pas. Recharge la page.'}
   finally{if(!started)occupe90(false)}
   return
  }
  const email=el('email25').value.trim(),password=el('pass25').value
  if(register&&password!==el('again25').value){hint.textContent='Les mots de passe sont différents.';return}
  busy=true;el('arrival41').hidden=false;form.inert=true;form.querySelectorAll('button').forEach(b=>b.disabled=true)
  hint.textContent='Connexion à la vallée…'
  try{
   const {data,error}=register?await db.auth.signUp({email,password,options:{emailRedirectTo:site90}}):await db.auth.signInWithPassword({email,password})
   // Compte jamais confirmé : on renvoie le lien, le premier e-mail s'est peut-être perdu.
   if(error?.code==='email_not_confirmed'){
    const envoi=await db.auth.resend({type:'signup',email,options:{emailRedirectTo:site90}})
    hint.textContent=envoi.error?'Confirme ton adresse e-mail avant de te connecter.':'Confirme d’abord ton adresse : un nouveau lien vient de partir. Pense aux indésirables.';return
   }
   if(error){hint.textContent=({invalid_credentials:'Adresse ou mot de passe incorrect.',over_email_send_rate_limit:'Envoi limité. Réessaie plus tard.',email_address_not_authorized:'Inscription indisponible. Le service e-mail du jeu doit être configuré.',user_already_exists:'Essaie de te connecter avec ce compte.',weak_password:'Choisis un mot de passe plus fort.'})[error.code]||'Connexion impossible. Vérifie ton réseau ou réessaie plus tard.';return}
   if(!data.session){tabs(false);hint.textContent=data.user?.identities?.length===0?'Essaie de te connecter avec ce compte.':'Vérifie tes e-mails pour confirmer ton compte, puis connecte-toi ici.';return}
   await entrer90(data.user,true)
  }catch{hint.textContent='Chargement impossible. Ta partie en ligne reste intacte. Réessaie.'}
  finally{if(!started){el('arrival41').hidden=true;form.inert=false}busy=false;form.querySelectorAll('button').forEach(b=>b.disabled=false)}
 }
 let status='Connecté · Sauvegarde en ligne'
 function status25(t,warn=false){
  status=t
  if(uid&&started)notice62(t,warn||!!retry||!navigator.onLine)
  for(let id of ['cloudLabel','cloudTitle'])if(el(id))el(id).textContent=t
  if(warn&&typeof msg==='function')msg(t)
 }
 function queue(state){
  if(!uid){if(state.name&&!closing){local=JSON.stringify({...state,saveFormat:89});if(!minuterie)minuterie=setTimeout(garder110,ecrit?2500:100)}return}
  if(!state.name||conflict||closing)return
  let value=JSON.stringify({...state,saveFormat:89})
  if(value===pending||!pending&&value===last)return
  pending=value
  if(!navigator.onLine)status25('Hors ligne · garde cet onglet ouvert')
  else if(!retry&&!sending)status25('Enregistrement…')
  if(!delay&&!sending)delay=setTimeout(flush,rev?2800:120)
 }
 async function push(){
  while(pending&&!conflict){
   let raw=pending
   if(!retry&&raw===last){pending='';status25('Enregistrée · révision '+rev);break}
   const id=retry?.id||crypto.randomUUID()
   if(retry)raw=retry.raw
   let row={revision:rev+1,state:JSON.parse(raw),save_id:id}
   status25('Enregistrement en ligne…')
   try{
    let request=rev?table().update(row).eq('player',uid).eq('revision',rev):table().insert(row)
    let {data,error}=await request.select('revision,save_id').abortSignal(AbortSignal.timeout(14000))
    if(error&&error.code!=='23505')throw error
    if(!data?.length){
     let check=await table().select('save_id,revision').eq('player',uid).abortSignal(AbortSignal.timeout(14000)).maybeSingle()
     if(check.error)throw check.error
     if(check.data?.save_id!==id){conflict=true;status25('Conflit · modification sur un autre appareil',true);resolve62(check.data?.revision);return false}
    }
    rev++;last=raw;retry=null;if(pending===raw)pending=''
    if(reprise110){reprise110=false;try{localStorage.removeItem(CLE)}catch{}}
    if(!pending)status25('Enregistrée · révision '+rev)
   }catch{
    const wait=Math.min(60000,(retry?.wait||2500)*2)
    status25(navigator.onLine?'Envoi en attente · nouvel essai automatique':'Hors ligne · garde cet onglet ouvert',true)
    retry={id,raw,wait};delay=setTimeout(flush,wait);return false
   }
  }
  return !conflict
 }
 function flush(){
  clearTimeout(delay);delay=null
  if(!uid||conflict)return Promise.resolve(false)
  if(!navigator.onLine){status25('Hors ligne · garde cet onglet ouvert');return Promise.resolve(false)}
  if(!sending)sending=push().finally(()=>{sending=null;if(pending&&!retry&&!conflict&&!delay)delay=setTimeout(flush,150)})
  return sending
 }
 async function copies90(){
  if(!uid||battle)return
  show('Copies de secours','<p>Une copie est gardée toutes les 10 minutes de jeu au plus, 10 au maximum.</p><div id="copies90" role="status">Chargement…</div>'+btn('‹ Paramètres',settings),'copies90')
  let boite=el('copies90')
  try{
   let {data,error}=await db.from('mossyvale_history').select('revision,saved_at,state').eq('player',uid).order('revision',{ascending:false}).limit(10)
   if(error)throw error
   if(el('copies90')!==boite)return
   boite.replaceChildren()
   if(!data.length)boite.textContent='Aucune copie pour l’instant. La première arrivera pendant ta partie.'
   for(let c of data){
    let l=document.createElement('div'),t=document.createElement('span'),b=document.createElement('button'),e=c.state||{}
    l.className='ligne90';t.textContent=new Date(c.saved_at).toLocaleString('fr-FR',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+' · jour '+(Math.floor((e.clock||0)/1440)+1)+' · '+(e.money||0)+' pièces · '+((e.team?.length||0)+(e.box?.length||0))+' compagnon(s)'
    b.textContent='Restaurer';b.onclick=()=>restaurer90(c,t.textContent);l.append(t,b);boite.append(l)
   }
  }catch{if(el('copies90')===boite)boite.textContent='Copies indisponibles. Vérifie ta connexion et réessaie.'}
 }
 async function restaurer90(c,nom){
  if(!confirm('Revenir à la copie « '+nom+' » ? Ta partie actuelle sera remplacée.'))return
  save();if(!await flush())return msg('Enregistrement impossible. La partie actuelle est gardée.')
  closing=true
  try{
   let {data,error}=await table().update({revision:rev+1,state:c.state,save_id:crypto.randomUUID()}).eq('player',uid).eq('revision',rev).select('revision')
   if(error||!data?.length)throw error||Error('stale')
   location.reload()
  }catch{closing=false;msg('Restauration impossible. Ta partie actuelle est intacte.')}
 }
 async function manual(){
  save();let ok=await flush()
  if(ok)msg('Partie enregistrée en ligne.')
  else msg(status)
 }
 async function logout(){
  if(closing||conflict)return
  if(!uid&&S.name){save();if(!garder110()&&!await question110('Ton navigateur bloque la sauvegarde. Si tu quittes, ta progression sera perdue.','Quitter quand même','Rester'))return}
  if(uid&&!conflict&&S.name){save();if(!await flush())return}

  if(!uid&&S.name)try{sessionStorage.setItem('mossyvale_inscription','1')}catch{}
  walk?.leave();closing=true
  try{await db.auth.signOut({scope:'local'})}finally{location.reload()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&started&&!uid&&typeof S!=='undefined'&&!battle&&!intro){save();garder110()}})
 window.addEventListener('pagehide',()=>{if(started&&!uid)garder110()})
 document.addEventListener('visibilitychange',()=>{if(!sending64&&document.hidden&&started&&uid&&!battle){save();flush()}})
 window.addEventListener('offline',()=>{if(uid&&!conflict)status25('Hors ligne · garde cet onglet ouvert')})
 window.addEventListener('online',()=>{if(!uid||conflict)return;if(pending)flush();else status25('Connecté · révision '+rev)})
 window.addEventListener('beforeunload',e=>{if(!closing&&uid&&(pending||sending||sending64)){e.preventDefault();e.returnValue=''}})
 let hide62
 function notice62(t,sticky){
  let b=el('notice62')
  if(!b){b=document.createElement('div');b.id='notice62';b.setAttribute('role','status');document.body.append(b)}
  b.textContent=t;b.hidden=false;b.classList.toggle('warn62',sticky)
  clearTimeout(hide62)
  if(!sticky)hide62=setTimeout(()=>b.hidden=true,1850)
 }
 function backup62(){
  if(!uid||!pending)return
  let a=document.createElement('a')
  let state=JSON.parse(pending)
  if(conflict&&typeof S!=='undefined'&&S.name&&!battle)state={...S,x:state.x,z:state.z,saveFormat:89}
  a.href=URL.createObjectURL(new Blob([JSON.stringify({revisionBase:rev,date:new Date().toISOString(),state})],{type:'application/json'}))
  a.download='Mossyvale-secours-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 function resolve62(remote){
  if(typeof battle!=='undefined'&&(battle||run17||jy||vy||tools59.busy||cast||flight18))return setTimeout(()=>resolve62(remote),300)
  let d=document.createElement('dialog');d.id='conflict62';d.setAttribute('aria-labelledby','ct62')
  d.innerHTML='<small>MOSSYVALE　·　CONFLIT</small><h2 id="ct62">Deux parties ouvertes</h2><p>Cette partie vient de la révision '+rev+'. '+(remote?'La révision '+remote+' est déjà en ligne.':'La sauvegarde en ligne a changé.')+' Les changements de cet onglet ne seront pas envoyés.</p><p>Garde une copie pour une récupération manuelle avant de te reconnecter. Les parties ne sont pas fusionnées.</p><button>Garder une copie de secours</button><button>Reprendre la partie en ligne</button>'
  d.oncancel=e=>e.preventDefault()
  d.querySelector('button').onclick=backup62
  d.lastElementChild.onclick=()=>{if(confirm('Quitter cet onglet et perdre ses changements non envoyés ?')){closing=true;location.reload()}}
  keys={};target=null;walk?.pause();document.body.append(d);d.showModal()
 }


 let sending64=false
 async function parcel64(request){
  if(!uid||conflict||sending64||closing)throw Error('busy')
  sending64=true
  let shield=document.createElement('dialog')
  shield.textContent='Vérification du sac…';shield.oncancel=e=>e.preventDefault()
  shield.style.cssText='background:#fff3d4;color:#21483e;padding:22px;border-radius:20px;border:2px solid #bf985c'
  document.body.append(shield);shield.showModal()
  try{
   save()
   if(!await flush()||pending)throw Error('busy')
   const old=rev
   let data=await request(old)
   if(!data.bag||data.revision!==old+1||old!==rev)throw Error('stale')
   rev=data.revision;Object.assign(S.bag,data.bag)
   let changes={bag:data.bag}
   if(data.box){changes.box=S.box=data.box;if(data.seen)changes.seen=S.seen=data.seen}
   let base=Object.assign(JSON.parse(last),changes);last=JSON.stringify(base)
   if(pending){let p=JSON.parse(pending);Object.assign(p,changes);pending=JSON.stringify(p)}
   status25('Enregistrée · révision '+rev)
  }finally{shield.remove();sending64=false}
 }


 const visitors=visitorBook33(db);async function duel36(op,code_in='',match_in=null,step_in=-1,move_in=-1){
 const {data,error}=await db.rpc('valley_duel36',{op,code_in,match_in,step_in,move_in}).abortSignal(AbortSignal.timeout(7000))
 if(error)throw error;return data
 }
 async function duelList36(){
 const list=await duel36('list'),{data,error}=await db.rpc('valley_post',{op:'list',code_in:'',body:''})
 if(error)throw error;return [list,data.contacts]
 }
 async function avis(genre,note,texte,contexte){
  let {data,error}=await db.rpc('mossyvale_donner_avis',{p_genre:genre,p_note:note||null,p_texte:texte,p_contexte:contexte}).abortSignal(AbortSignal.timeout(12000))
  if(error)throw error;return data
 }
 async function tableau110(essai=false){
  if(!uid)return null
  let {data,error}=await db.rpc('mossyvale_tableau',{p_test:essai}).abortSignal(AbortSignal.timeout(12000))
  if(error)throw error;return data
 }
 // Mesure anonyme : un numéro tiré au hasard et les étapes franchies, jamais le nom, l'adresse ou le compte. Se coupe dans les Paramètres.
 const mesure110=(()=>{
  const lire=k=>{try{return localStorage.getItem(k)}catch{return null}},ecrire=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}
  const lieu=/(^|\.)itch\.(zone|io)$/.test(location.hostname)?'itch':location.hostname==='nicop1468.github.io'?'site':globalThis.mesureEssai110?'site':''
  let faits=1,envoyes=0,dit=0,minutes=0,charge=null,ancien=false,secours=null
  const refus=()=>lire('mossyvale_mesure')==='non'||navigator.globalPrivacyControl===true
  function numero(){let n=lire('mossyvale_visite');if(!n){n=secours||crypto.randomUUID();secours=n;ecrire('mossyvale_visite',n)}return n}
  function envoyer(){
   if(!lieu||refus())return
   envoyes=faits;dit=Math.floor(minutes)
   db.rpc('mossyvale_pas',{p_visiteur:numero(),p_faits:faits,p_minutes:dit,p_ancien:ancien,p_source:lieu,p_langue:langue110.lang,p_charge:charge,p_ips:typeof avis110!=='undefined'&&dit>0?Math.round(avis110.ips())||null:null}).then(()=>{},()=>{})
  }
  function regarder(){
   if(typeof S==='undefined'||!S.name||typeof etape93!=='function')return
   if(!document.hidden)minutes+=.25
   if(!(faits&2)){if(loaded&&!lire('mossyvale_parti'))ancien=true;ecrire('mossyvale_parti','1')}
   let h=S.histoire100||0;faits|=2|(S.tuto93?4:0)|(S.guideLise?8:0)|(S.caught?16:0)|(S.wins?32:0)|(!S.guide&&S.caught?64:0)|(h>=1?128:0)|(h>=3?256:0)|(h>=99?512:0)
   if(faits!==envoyes||Math.floor(minutes)>=dit+(dit<3?1:3))envoyer()
  }
  setTimeout(envoyer,1500);setInterval(regarder,15000)
  return {lance(){faits|=1024;envoyer()},pret(ms){charge=Math.round(ms);faits|=3072;envoyer()},get actif(){return !refus()},choisir(v){ecrire('mossyvale_mesure',v?null:'non');if(!v){ecrire('mossyvale_visite',null);secours=null}else envoyer()}}
 })()
 return {identifier122,rattacher122,ouvrirCompte122,oublier122,mesure110,tableau110,avis,copies90,parcel64,backup62,get connecting(){return !!el("door25")&&busy},duel36,duelList36,visitors33:visitors.book,check33:visitors.check,get stale(){return conflict},get walk(){return walk},get initial(){return loaded},get online(){return !!uid},get db(){return uid?db:null},garder110,get status(){return uid?status:etat110()},queue,manual,flush,logout}
})()

;(()=>{
 const current=document.querySelector('meta[name="mossy-build"]').content
 if(!/^https?:$/.test(location.protocol))return
 let checking=false,locked=false
 const sleep=ms=>new Promise(r=>setTimeout(r,ms))
 async function upgrade(build){
  locked=true
  let toast=document.createElement('div')
  toast.id='wait62';toast.setAttribute('role','status')
  while(cloud25.connecting||(typeof S!=='undefined'&&(battle||run17||jy||vy||cast||flight18||tools59.busy||(!intro&&!document.getElementById('veil').hidden)))){
   if(cloud25.stale)return toast.remove()
   toast.textContent='Mise à jour dispo ! '+(typeof battle!=='undefined'&&battle?'Termine ton combat.':document.getElementById('close')?'Ferme le menu pour continuer.':'Dès la fin de ton action…')
   if(!toast.isConnected)document.body.append(toast)
   await sleep(250)
  }
  toast.remove()
  if(cloud25.stale)return

  let modal=document.createElement('dialog')
  modal.id='upgrade28'
  modal.innerHTML='<div class="sprout28">❧</div><small>MOSSYVALE</small><h1>Mise à jour dispo !</h1><p role="status">Préparation de la nouvelle version…</p><progress aria-label="Mise à jour"></progress>'
  document.body.append(modal)
  modal.oncancel=e=>e.preventDefault()
  modal.showModal()
  for(let event of ['keydown','keyup','wheel','pointerdown','touchstart'])window.addEventListener(event,e=>{if(e.target.closest?.('#conflict62,#backup62'))return;e.preventDefault();e.stopImmediatePropagation()},{capture:true,passive:false})
  const label=modal.querySelector('p')
  if(typeof S!=='undefined'){
   keys={};target=null
   cloud25.walk?.pause()
   if(cloud25.online&&S.name){
    label.textContent='Sauvegarde de ta partie…'
    save()
    let backup=document.createElement('button')
    backup.id='backup62';backup.textContent='Télécharger une copie de secours';backup.onclick=cloud25.backup62;backup.hidden=true;modal.append(backup)
    while(!await cloud25.flush()&&!cloud25.stale){
     backup.hidden=false
     label.textContent='Envoi en attente. Garde cet onglet ouvert, nouvel essai automatique…'
     await sleep(5000)
    }
    if(cloud25.stale){modal.remove();return}
    backup.remove()
    label.textContent='Partie enregistrée. Reconnecte-toi après le chargement.'
   }else if(!cloud25.online){if(S.name&&!intro)save();cloud25.garder110();label.textContent='Ta partie est gardée sur cet ordinateur.'}
  }
  await sleep(3500)
  let url=new URL(location.href)
  url.searchParams.set('v',build)
  location.replace(url.href)
 }
 async function check(){
  if(locked||checking||document.hidden)return
  checking=true
  try{
   const url=new URL(location.pathname,location.origin)
   url.searchParams.set('mv-check',Math.floor(Date.now()/60000))
   const res=await fetch(url,{headers:{Range:'bytes=0-511'},cache:'no-store',signal:AbortSignal.timeout(9000)})
   if(!res.ok)return
   const reader=res.body.getReader(),decoder=new TextDecoder()
   let text=''
   while(text.length<512){const {done,value}=await reader.read();if(done)break;text+=decoder.decode(value.subarray(0,512))}
   reader.cancel().catch(()=>{})
   const build=text.match(/<meta name="mossy-build" content="([a-f0-9]{16})">/)?.[1]
   if(build&&build!==current)await upgrade(build)
  }catch{}finally{checking=false}
 }
 setInterval(check,60000)
 document.addEventListener('visibilitychange',check)
 window.addEventListener('pageshow',e=>{if(e.persisted)check()})
})()

