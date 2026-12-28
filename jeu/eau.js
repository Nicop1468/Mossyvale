// Embruns au pied de la cascade et petits poissons qui sautent.
const eau110=(()=>{
 const T=THREE,c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#fffffff0');q.addColorStop(.4,'#ffffff80');q.addColorStop(1,'#ffffff00');x.fillStyle=q;x.fillRect(0,0,64,64);const map=new T.CanvasTexture(c)
 const brume=group(world),nuees=Array.from({length:22},(_,i)=>{let s=new T.Sprite(new T.SpriteMaterial({map,color:'#f2ffff',transparent:true,opacity:.3,depthWrite:false}));brume.add(s);s.userData.p=i/22;return s})
 // Un poisson saute de temps en temps dans le lac ou l'étang.
 const poisson=group(world);O(poisson,'#f08a3c',0,0,0,.2,.22,.42);O(poisson,'#ffd9a0',0,-.05,.03,.15,.13,.33);K(poisson,'#e2603a',0,0,-.3,.24,.24,.09).rotation.x=Math.PI/2;for(let s of [-1,1])O(poisson,dark,s*.085,.04,.13,.04,.05,.05);poisson.visible=false
 const ronds=[0,1,2].map(()=>{let m=mesh(world,new T.RingGeometry(.42,.5,40),new T.MeshBasicMaterial({color:'#f4ffff',transparent:true,opacity:0,depthWrite:false}),0,.1,0,1,1,1);m.rotation.x=-Math.PI/2;m.castShadow=m.receiveShadow=false;m.visible=false;return m})
 // La mer : vagues qui roulent jusqu'au sable.
 {let m=new T.ShaderMaterial({vertexShader:waterMat.vertexShader,fragmentShader:waterMat.fragmentShader,uniforms:{...waterMat.uniforms,big50:{value:1},mer110:{value:1},boat50:{value:new T.Vector4()}},transparent:true,depthWrite:false}),g=new T.PlaneGeometry(9.6,26).rotateX(-Math.PI/2),o=new T.Mesh(g,m);o.position.set(48.4,.102,0);world.add(o);globalThis.mer110g=o;seaglass.visible=false}
 let saut=null,prochain=5,onde=null
 boucles99.push(dt=>{
  let ok=room<0&&!battle&&!intro&&opts.fx!==false,pres=ok&&dist(pos.x,pos.z,fxWater,-17)<26;brume.visible=pres
  if(pres)for(let s of nuees){let i=nuees.indexOf(s),t=(s.userData.p+tick*.34)%1,l=(i*.618%1)*2.1-1.05;s.position.set(fxWater+l*(1+t*.5),.12+t*(1+.5*(i%3)),-17.35+.55*Math.sin(i*2.1)+t*.75);let k=(.5+t*1.15)*(.8+.4*(i%2));s.scale.set(k,k,1);s.material.opacity=.36*Math.sin(Math.PI*Math.min(1,t*1.15))**1.3*(.35+.3*sun.intensity)}
  if(!ok){poisson.visible=false;return}
  if(!saut&&(prochain-=dt)<0){prochain=6+Math.random()*9;let grand=dist(pos.x,pos.z,26,32)<20,petit=dist(pos.x,pos.z,16,16)<16;if(grand||petit){let a=Math.random()*7,r=(grand?5.6:2.6)*Math.sqrt(Math.random());saut={x:(grand?26:16)+r*Math.cos(a),z:(grand?32:16)+r*Math.sin(a),a:Math.random()*7,t:0};onde={x:saut.x,z:saut.z,t:0}}}
  if(saut){saut.t+=dt/.85;let k=saut.t,d=(k-.5)*1.5;poisson.visible=k<1;poisson.position.set(saut.x+Math.sin(saut.a)*d,.05+1.05*Math.sin(Math.PI*clamp(k,0,1)),saut.z+Math.cos(saut.a)*d);poisson.rotation.set(-1.05*Math.cos(Math.PI*clamp(k,0,1)),saut.a,.25*Math.sin(k*20),'YXZ');if(k>=1){onde={x:saut.x+Math.sin(saut.a)*.75,z:saut.z+Math.cos(saut.a)*.75,t:0};saut=null}}
  if(onde){onde.t+=dt;ronds.forEach((m,i)=>{let t=(onde.t-i*.22)/1.5;m.visible=t>0&&t<1;if(m.visible){m.position.set(onde.x,.105,onde.z);m.scale.setScalar(.3+2.6*t);m.material.opacity=.55*(1-t)**1.5}});if(onde.t>2.2)onde=null}
 })
 return {get saut(){return saut}}
})()
