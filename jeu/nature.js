// Sol détaillé et herbe dense qui suit le vent et les pas.
const nature110=(()=>{
 const heros=()=>pos,grille=400,ETENDUE=50,temps={value:0},vent={value:1},pieds={value:[0,1,2,3].map(()=>new T.Vector4(0,0,0,0))},centre={value:new T.Vector2()}
 // Grain peint, répété : brins (R), terre et cailloux (V), grandes taches (B).
 function grain(){
  const N=512,c=document.createElement('canvas');c.width=c.height=N;let x=c.getContext('2d',{willReadFrequently:true}),s=77,r=(a=1,b)=>{s=s*48271%2147483647;let v=s/2147483647;return b===undefined?v*a:a+v*(b-a)}
  const couche=f=>{x.fillStyle='#808080';x.fillRect(0,0,N,N);f();return x.getImageData(0,0,N,N).data},partout=(u,v,m,f)=>{for(let a of [-N,0,N])for(let b of [-N,0,N])if(u+a>-m&&u+a<N+m&&v+b>-m&&v+b<N+m)f(u+a,v+b)}
  let R=couche(()=>{for(let i=0;i<5200;i++){let u=r(N),v=r(N),l=r(9,26),a=r(-.5,.5)-1.57,k=Math.round(r(60,205));x.strokeStyle='rgba('+k+','+k+','+k+','+r(.25,.6)+')';x.lineWidth=r(1.2,3.4);x.lineCap='round';partout(u,v,30,(p,q)=>{x.beginPath();x.moveTo(p,q);x.quadraticCurveTo(p+Math.cos(a+.3)*l*.6,q+Math.sin(a+.3)*l*.6,p+Math.cos(a)*l,q+Math.sin(a)*l);x.stroke()})}})
  let V=couche(()=>{for(let i=0;i<2600;i++){let u=r(N),v=r(N),q=r(2,13),k=Math.round(r(95,165));x.fillStyle='rgba('+k+','+k+','+k+',.35)';partout(u,v,20,(p,o)=>{x.beginPath();x.ellipse(p,o,q,q*r(.5,1),r(3),0,7);x.fill()})}for(let i=0;i<420;i++){let u=r(N),v=r(N),q=r(2.2,7),a=r(3),e=r(.6,1),k=Math.round(r(150,215));partout(u,v,12,(p,o)=>{x.fillStyle='rgba(40,40,40,.55)';x.beginPath();x.ellipse(p+1.6,o+2,q,q*e,a,0,7);x.fill();x.fillStyle='rgb('+k+','+k+','+k+')';x.beginPath();x.ellipse(p,o,q,q*e,a,0,7);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(p-q*.25,o-q*.3,q*.45,q*.3*e,a,0,7);x.fill()})}})
  let B=couche(()=>{for(let i=0;i<150;i++){let u=r(N),v=r(N),q=r(26,95),k=r()<.5?0:255;partout(u,v,96,(p,o)=>{let g=x.createRadialGradient(p,o,0,p,o,q);g.addColorStop(0,'rgba('+k+','+k+','+k+',.17)');g.addColorStop(1,'rgba('+k+','+k+','+k+',0)');x.fillStyle=g;x.fillRect(p-q,o-q,q*2,q*2)})}})
  let d=x.createImageData(N,N);for(let i=0;i<N*N*4;i+=4){d.data[i]=R[i];d.data[i+1]=V[i];d.data[i+2]=B[i];d.data[i+3]=255}x.putImageData(d,0,0)
  let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t
 }
 const detail={value:grain()}
 function sol(m){
  if(m.userData.sol110)return;m.userData.sol110=true;let avant=m.onBeforeCompile
  m.onBeforeCompile=(sh,r)=>{avant?.call(m,sh,r);sh.uniforms.detail110=detail
   sh.vertexShader='varying vec3 vSol;\n'+sh.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvSol=(modelMatrix*vec4(transformed,1.)).xyz;')
   sh.fragmentShader='varying vec3 vSol;uniform sampler2D detail110;\n'+sh.fragmentShader.replace('#include <map_fragment>',`
   vec4 gros110=texture2D(detail110,vSol.xz*.037),moy110=texture2D(detail110,vSol.xz*.21+.3),fin110=texture2D(detail110,mat2(.8,-.6,.6,.8)*vSol.xz*.62);
   vec4 base110=texture2D(map,vMapUv+(vec2(moy110.g,moy110.r)-.5)*.0052);
   float vert110=smoothstep(.0,.07,base110.g-max(base110.r*.98,base110.b*1.1)),neige110=smoothstep(.45,.62,min(base110.r,base110.b)),loin110=clamp(1.-length(vViewPosition)/34.,0.,1.);
   float herbe110=mix((moy110.r-.5)*.75,(moy110.r-.5)*.5+(fin110.r-.5)*.85,loin110),terre110=mix((moy110.g-.5)*.8,(moy110.g-.5)*.55+(fin110.g-.5)*.9,loin110);
   float relief110=texture2D(detail110,mat2(.8,-.6,.6,.8)*(vSol.xz+vec2(.012,-.01))*.62).g-fin110.g;
   base110.rgb*=1.+(gros110.b-.5)*mix(.5,.22,vert110);
   base110.rgb*=1.+mix(terre110-relief110*1.3*loin110,herbe110,vert110)*mix(1.,.35,neige110);
   base110.rgb=mix(base110.rgb,base110.rgb*vec3(.93,1.03,.86),vert110*smoothstep(.45,.62,gros110.b));
   diffuseColor*=base110;`)}
  m.customProgramCacheKey=()=>'sol110';m.needsUpdate=true
 }
 world.traverse(o=>{let c=o.isMesh&&o.material.map?.image;if(c&&(o.material.map===tex||c.width===768)&&o.receiveShadow)sol(o.material)})
 // Carte des hauteurs et des zones d'herbe.
 const donnees=new Float32Array(grille*grille*4),plan=new T.DataTexture(donnees,grille,grille,T.RGBAFormat,T.FloatType);plan.minFilter=plan.magFilter=T.LinearFilter
 const toile=document.createElement('canvas');toile.width=toile.height=1600;const teinte=new T.CanvasTexture(toile);teinte.colorSpace=T.SRGBColorSpace
 let ligne=0,source=null,saison=-1
 const givre={value:0};
 function peindreTeinte(base){givre.value=season()===3?1:0;let x=toile.getContext('2d',{willReadFrequently:true}),k=16;saison=season();x.fillStyle='#8a8f6a';x.fillRect(0,0,1600,1600);x.drawImage(base||ground,(ETENDUE-32)*k,(ETENDUE-32)*k,64*k,64*k);for(let o of world.children)if(o.isMesh&&o.material.map?.image?.width===768)x.drawImage(o.material.map.image,(o.position.x-13.5+ETENDUE)*k,(o.position.z-13.5+ETENDUE)*k,27*k,27*k);teinte.needsUpdate=true}
 function relever(ms){// quelques lignes par image, pour ne jamais bloquer
  if(!source){let c=document.createElement('canvas');c.width=c.height=grille;let x=c.getContext('2d',{willReadFrequently:true});peindreTeinte(seasonGround);x.drawImage(toile,0,0,grille,grille);source=x.getImageData(0,0,grille,grille).data;peindreTeinte()}
  let t=performance.now()
  while(ligne<grille&&performance.now()-t<ms){
   for(let i=0;i<grille;i++){let x=((i+.5)/grille*2-1)*ETENDUE,z=((ligne+.5)/grille*2-1)*ETENDUE,k=(ligne*grille+i)*4,r=source[k],g=source[k+1],b=source[k+2],v=clamp((g-Math.max(r*1.02,b*1.08))/13,0,1)
    if(v>0&&(Math.abs(x)<24&&Math.abs(z)<24?roofs(x,z,.12)||wet(x,z):blocks.some(b=>Math.abs(x-b[0])<b[2]&&Math.abs(z-b[1])<b[3])||wet(x,z)))v=0
    if(v>0&&(x>22.6&&x<37.2&&z>11.2&&z<20.6||Math.abs(x+19.475)<1.36&&Math.abs(z+12.93)<1.36||cottages48.some(([u,w])=>Math.abs(x-u)<.95&&z>w+2&&z<w+3.5)||[-2,2].some(u=>{let q=local(3,u,3.18);return dist(x,z,...q)<1.2})))v=0
    if(v>0&&(dans133(x,z,-.05)||dist(x,z,26,32)<8.7||dist(x,z,16,16)<4.9))v=0
    if(v>0&&typeof tour106!=='undefined'&&dist(x,z,18.5,-22.6)<2.6)v=0
    donnees[k]=groundY(x,z);donnees[k+1]=v;donnees[k+3]=1}
   ligne++}
  if(ligne>=grille){plan.needsUpdate=true;source=null;return true}
 }
 // Un carré d'herbe qui suit la caméra ; chaque brin garde sa place dans le monde.
 const COTE=30,NB=42000,seg=3,pts=[],idx=[]
 for(let j=0;j<=seg;j++){let y=j/seg,w=.5*(1-y**1.6);if(j===seg)pts.push(0,1,0);else pts.push(-w,y,0,w,y,0)}
 for(let j=0;j<seg-1;j++){let a=j*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}idx.push(seg*2-2,seg*2-1,seg*2)
 const geo=new T.InstancedBufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('normal',new T.Float32BufferAttribute(pts.map((_,i)=>i%3===1?1:0),3));geo.setIndex(idx)
 const al=new Float32Array(NB*4);for(let i=0;i<NB*4;i++)al[i]=Math.random();geo.setAttribute('brin',new T.InstancedBufferAttribute(al,4));geo.instanceCount=0
 const mat=new T.MeshStandardMaterial({roughness:.95,side:T.DoubleSide});mat.defines.FEUILLE110='';mat.defines.LISSE110=''
 mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,{givre110:givre,voile110:lumiere110.etat.voile,temps110:temps,vent110:vent,pieds110:pieds,centre110:centre,plan110:{value:plan},teinte110:{value:teinte}})
  sh.vertexShader=`attribute vec4 brin;uniform float temps110,vent110,givre110;uniform vec4 pieds110[4];uniform vec2 centre110;uniform sampler2D plan110,teinte110;varying vec3 vBrin;\n`+sh.vertexShader.replace('#include <begin_vertex>',`
  vec2 p110=brin.xy*${COTE}.;p110+=floor((centre110-p110)/${COTE}.+.5)*${COTE}.;
  vec2 u110=(p110+50.)/100.;vec4 d110=texture2D(plan110,u110);float t110=position.y,a110=brin.z*6.2831;
  float bord110=1.-smoothstep(${(COTE*.5-4).toFixed(1)},${(COTE*.5).toFixed(1)},length(p110-centre110)),pousse110=smoothstep(.25,.95,d110.y)*bord110*mix(1.,.7*step(.5,fract(brin.w*11.3)),givre110);
  if(max(abs(p110.x),abs(p110.y))>49.)pousse110=0.;
  float touffe110=.62+.75*smoothstep(-.4,.9,sin(p110.x*.83+1.3*sin(p110.y*.61))*sin(p110.y*.94+p110.x*.27)),h110=(.15+.2*brin.w)*touffe110*pousse110;
  float raf110=sin(p110.x*.42+p110.y*.31-temps110*1.7)+.5*sin(p110.x*.9-p110.y*.7-temps110*2.6),fr110=.5*sin(temps110*5.+brin.z*40.);
  vec2 dir110=vec2(cos(a110),sin(a110)),pli110=dir110*(.35+.45*brin.w)+vec2(.55,.3)*(raf110*.32+fr110*.1+.2)*vent110;
  for(int i=0;i<4;i++){vec2 e=p110-pieds110[i].xy;float l=length(e),f=(1.-smoothstep(0.,pieds110[i].z+.001,l))*step(.01,pieds110[i].z);pli110+=e/max(l,.05)*f*2.2;h110*=1.-.45*f;}
  float fl110=t110*t110;float large110=.062*step(.004,h110);vec3 transformed=vec3(p110.x+position.x*large110*(-dir110.y)+pli110.x*h110*fl110,d110.x+h110*t110*(1.-.16*dot(pli110,pli110)*t110*.5),p110.y+position.x*large110*dir110.x+pli110.y*h110*fl110);
  vec3 sol110=pow(texture2D(teinte110,vec2(u110.x,1.-u110.y)).rgb,vec3(1.));
  vBrin=sol110*mix(mix(.8,1.5,t110*t110*.6+t110*.4),1.04,.85*smoothstep(11.,27.,distance(cameraPosition,vec3(p110.x,d110.x,p110.y))))*(1.+.42*(fract(brin.w*7.3)-.5))*mix(vec3(1.),vec3(1.16,1.1,.72),step(.82,fract(brin.z*13.7))*t110)*mix(vec3(1.),vec3(1.12,1.08,.7),t110*smoothstep(.3,1.4,raf110)*.55);
  vBrin=mix(vBrin,mix(vec3(.34,.40,.30),vec3(.90,.95,1.),smoothstep(.15,.8,t110+.3*(brin.w-.5))),givre110);`)
  sh.fragmentShader='varying vec3 vBrin;uniform float voile110;\n'+sh.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=vBrin;').replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);').replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.a=voile110;')
 }
 mat.customProgramCacheKey=()=>'herbe110'
 const pre=new T.Mesh(geo,mat);pre.frustumCulled=false;pre.receiveShadow=true;pre.castShadow=false;pre.visible=false;world.add(pre)
 let pret=false
 boucles99.push(dt=>{
  if(!pret){if(lumiere110.etat.pret)pret=!!relever(intro?9:4);return}
  if(saison!==season()&&dernierSol76===season())peindreTeinte()
  let n=lumiere110.choisi(),ok=n>0&&first&&room<0&&!battle&&Math.abs(heros().x)<46&&Math.abs(heros().z)<46;pre.visible=ok;if(!ok)return
  temps.value=tick;vent.value=S.sky===2?1.7:1;geo.instanceCount=n>1?NB:NB*.38
  centre.value.set(heros().x+Math.sin(yaw)*(tp?6:9),heros().z-Math.cos(yaw)*(tp?6:9))
  let l=pieds.value,b=buddy;l[0].set(heros().x,heros().z,ride?1:.62,0);l[1].set(b.position.x,b.position.z,b.visible?.72:0,0);let k=2
  for(let w of walkers){if(k>3)break;if(w.obj.visible&&dist(w.x,w.z,heros().x,heros().z)<6)l[k++].set(w.obj.position.x,w.obj.position.z,.65,0)}while(k<4)l[k++].z=0
 })
 return {get active(){return pre.visible},pre,centre,detail,sol,get pret(){return pret}}
})()
// Bulles : taille confortable à toute distance, jamais collées à l'objectif.
{const v=new THREE.Vector3();boucles99.push(()=>{for(let b of bulles110)if(b.visible){b.getWorldPosition(v);let d=first&&room<0?v.distanceTo(eye.position):9,k=clamp(d/7.5,.26,1.15);b.scale.set(3.55*k,.7*k,1);b.material.opacity=clamp((d-1.1)/.8,0,1)*clamp((19-d)/4,0,1)}})}
// Poussière sous les pas quand on court, plus un petit nuage à la réception d'un saut.
{const N=26,m=new THREE.InstancedMesh(new THREE.SphereGeometry(.5,8,6),new THREE.MeshStandardMaterial({color:'#ead9b4',roughness:1,transparent:true,opacity:.62,depthWrite:false}),N),q=Array.from({length:N},()=>({t:9})),p=new THREE.Object3D();m.frustumCulled=false;m.castShadow=false;world.add(m);let i=0,der=null,cumul=0,saut=0
const nuage=(x,z,n,f)=>{for(let k=0;k<n;k++){let a=Math.random()*7,o=q[i++%N];Object.assign(o,{t:0,x:x+Math.cos(a)*.12,z:z+Math.sin(a)*.12,vx:Math.cos(a)*f,vz:Math.sin(a)*f,s:.1+Math.random()*.12})}}
boucles99.push(dt=>{let ok=room<0&&!battle&&!flight18&&!rowing48&&opts.fx!==false&&lumiere110.choisi()>0;m.visible=ok;let d=der?dist(pos.x,pos.z,...der):0;der=[pos.x,pos.z];pas110+=((dt>0&&d<1?d/dt:0)-pas110)*Math.min(1,dt*9);if(!ok)return
if(pas110>4.6&&!jy&&d<1&&(cumul+=d)>.62){cumul=0;nuage(pos.x,pos.z,2,.35)}if(saut&&!jy)nuage(pos.x,pos.z,7,1.1);saut=jy
q.forEach((o,k)=>{o.t+=dt;let u=o.t/.55;if(u<1){o.x+=o.vx*dt*(1-u);o.z+=o.vz*dt*(1-u);p.position.set(o.x,high(o.x,o.z)+.05+u*.22,o.z);p.scale.setScalar(o.s*(.5+1.5*u)*(1-u*u))}else p.scale.setScalar(0);p.updateMatrix();m.setMatrixAt(k,p.matrix)});m.instanceMatrix.needsUpdate=true})}
