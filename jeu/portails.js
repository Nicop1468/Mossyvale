// Portails et passages : un cadre sculpté par lieu, un vrai monde en profondeur derrière le voile, et des traversées animées.
const portails130=(()=>{
 const T=THREE,PI=Math.PI,V=(x,y,z=0)=>new T.Vector3(x,y,z),temps={value:0},brume={value:0},ciel=haze.color,hauteur={value:600}
 // ---------- Atelier : tout un cadre tient dans une seule forme, donc un seul dessin par portail.
 function atelier(){
  const P=[],N=[],C=[],a=new T.Color(),b=new T.Color(),c=new T.Color(),v=new T.Vector3(),n=new T.Vector3(),nm=new T.Matrix3()
  // teinte : une couleur, ou [bas, haut] pour un dégradé.
  function pose(geo,teinte,m,net=false){
   let g=geo.index?geo.toNonIndexed():geo.clone();if(net){g.deleteAttribute('normal');g.computeVertexNormals()}
   let p=g.attributes.position,q=g.attributes.normal,k=g.attributes.color,bas=1e9,haut=-1e9,deux=Array.isArray(teinte);a.set(deux?teinte[0]:teinte||'#fff');if(deux){b.set(teinte[1]);for(let i=0;i<p.count;i++){let y=p.getY(i);bas=Math.min(bas,y);haut=Math.max(haut,y)}}
   nm.getNormalMatrix(m)
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i);if(k)c.fromBufferAttribute(k,i);else{c.copy(a);if(deux)c.lerp(b,(v.y-bas)/(haut-bas||1))}
    n.fromBufferAttribute(q,i).applyMatrix3(nm).normalize();v.applyMatrix4(m);P.push(v.x,v.y,v.z);N.push(n.x,n.y,n.z);C.push(c.r,c.g,c.b)}
   g.dispose();return o
  }
  const o={pose,get vide(){return !P.length},fin(){let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.computeBoundingSphere();return g}}
  return o
 }
 const E_=new T.Euler(),Q_=new T.Quaternion()
 const M=(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx)=>new T.Matrix4().compose(V(x,y,z),Q_.setFromEuler(E_.set(rx,ry,rz)).clone(),V(sx,sy,sz))
 // Place une forme debout sur un point, tournée vers une direction.
 const vers=(p,d,sx=1,sy=sx,sz=sx,tour=0)=>new T.Matrix4().compose(p,new T.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),tour)),V(sx,sy,sz))
 const h=n=>{let s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)}
 const boule=new T.SphereGeometry(.5,14,10),petite=new T.SphereGeometry(.5,8,6),ico=new T.IcosahedronGeometry(.5,1),boite=new T.BoxGeometry(1,1,1),fut=new T.CylinderGeometry(.5,.5,1,14),pointe=new T.ConeGeometry(.5,1,8),losange=new T.OctahedronGeometry(.5)
 const cristal=new T.LatheGeometry([[0,0],[.34,0],[.5,.5],[.4,.74],[0,1]].map(([x,y])=>new T.Vector2(x,y)),6)
 const chapeau=new T.LatheGeometry([[0,-.02],[.5,-.05],[.86,-.02],[1,.07],[.97,.2],[.8,.42],[.5,.6],[.2,.69],[0,.7]].map(([x,y])=>new T.Vector2(x,y)),26)
 function galet(g){let k=ico.clone(),p=k.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=.8+.42*h(Math.round(x*50)*3+Math.round(y*50)*7+Math.round(z*50)*13+g*31);p.setXYZ(i,x*r,y*r,z*r)}return k}
 const galets=[1,2,3,4].map(galet)
 // Tuyau dont l'épaisseur et la couleur varient de bout en bout.
 function tube(pts,rayon,teintes,seg=26,rad=8){
  let courbe=new T.CatmullRomCurve3(pts.map(p=>Array.isArray(p)?V(...p):p)),g=new T.TubeGeometry(courbe,seg,1,rad),p=g.attributes.position,col=new Float32Array(p.count*3),l=teintes.map(t=>new T.Color(t)),c=new T.Color()
  for(let i=0;i<=seg;i++){let u=i/seg,o=courbe.getPointAt(u),r=typeof rayon==='function'?rayon(u):rayon,k=u*(l.length-1),j=Math.min(l.length-2,Math.floor(k));if(l.length>1)c.copy(l[j]).lerp(l[j+1],k-j);else c.copy(l[0])
   for(let q=0;q<=rad;q++){let n=i*(rad+1)+q;p.setXYZ(n,o.x+(p.getX(n)-o.x)*r,o.y+(p.getY(n)-o.y)*r,o.z+(p.getZ(n)-o.z)*r);col.set([c.r,c.g,c.b],n*3)}}
  g.setAttribute('color',new T.BufferAttribute(col,3));return g
 }
 const ID=new T.Matrix4()
 const champignon=(S_,F,x,y,z,t,k,penche=0,tache='#fff3dc')=>{
  let m=M(x,y,z,penche*.4,x*3,-penche,t);S_.pose(tube([[0,0,0],[.05,.3,0],[0,.72,0]],u=>.17-.07*u,['#e9d3c4','#fff4e4'],6,8),null,m)
  S_.pose(chapeau,k,m.clone().multiply(M(0,.68,0,0,0,0,.62)));for(let j=0;j<6;j++){let a=j*2.4,r=.17+.33*h(j+t);S_.pose(petite,tache,m.clone().multiply(M(r*Math.cos(a),.68+.43*Math.sqrt(Math.max(0,1-(r/.62)**2)),r*Math.sin(a),0,0,0,.13,.05,.13)))}
  F?.pose(new T.TorusGeometry(.5,.035,5,18),'#ff9df2',m.clone().multiply(M(0,.655,0,PI/2)))}
 // ---------- Emblèmes lumineux
 function embleme(F,i,m,chaud='#fff6da',vif){
  let p=(g,k,...a)=>F.pose(g,k,m.clone().multiply(M(...a)))
  if(i===0){p(boule,chaud,0,-.24,0,0,0,0,.34,.62,.2);p(chapeau,vif,0,-.02,0,0,0,0,.52,.66,.24);for(let n=-1;n<=1;n++)p(petite,chaud,.25*n,.2-.08*Math.abs(n),.1,0,0,0,.14,.12,.09)}
  if(i===1)for(let j=0;j<6;j++){let a=j*PI/3,s=m.clone().multiply(M(0,0,0,0,0,a));F.pose(boite,chaud,s.clone().multiply(M(0,.27,0,0,0,0,.07,.54,.07)));for(let [y,l] of [[.24,.17],[.4,.22]])for(let q of [-1,1])F.pose(boite,vif,s.clone().multiply(M(q*l*.38,y+l*.38,0,0,0,-q*.8,.055,l,.06)))}
  if(i===2){p(boule,vif,0,-.12,0,0,0,0,.72,.72,.24);p(pointe,vif,0,.29,0,0,0,0,.6,.62,.2);p(boule,chaud,-.13,-.2,.1,0,0,.4,.13,.24,.08)}
  if(i===3){p(boule,chaud,0,0,0,0,0,0,.56,.56,.2);for(let j=0;j<12;j++){let a=j*PI/6;p(pointe,vif,-.47*Math.sin(a),.47*Math.cos(a),0,0,0,a,.13,j%2?.2:.34,.1)}}
  if(i===4){p(losange,vif,0,0,0,0,0,0,.6,.95,.3);p(losange,chaud,0,.05,.09,0,0,0,.26,.5,.2)}
  if(i===5){p(new T.TorusGeometry(.4,.055,6,22,PI*1.25),vif,0,0,0,0,0,PI*.38);p(losange,chaud,.02,.02,0,0,0,0,.36,.56,.2)}
 }
 // ---------- Ouvertures : chaque lieu a sa propre découpe.
 const arc=(w,bas,haut,n=30)=>{let l=[];for(let k=0;k<=8;k++)l.push([-w,bas*k/8]);for(let k=1;k<n;k++){let a=PI*(1-k/n);l.push([w*Math.cos(a),bas+haut*Math.sin(a)])}for(let k=8;k>=0;k--)l.push([w,bas*k/8]);return l}
 const lisse=(p,n)=>new T.CatmullRomCurve3(p.map(([x,y])=>V(x,y))).getPoints(n).map(q=>[q.x,q.y]),droit=(p,n)=>{let l=[];for(let i=0;i<p.length-1;i++)for(let k=0;k<n;k++)l.push([p[i][0]+(p[i+1][0]-p[i][0])*k/n,p[i][1]+(p[i+1][1]-p[i][1])*k/n]);l.push(p.at(-1));return l}
 const rond=(()=>{let l=[],a0=-PI*.36;for(let k=0;k<=56;k++){let a=PI-a0-(PI-2*a0)*k/56;l.push([1.78*Math.cos(a),1.72+1.78*Math.sin(a)])}return l})()
 const contours=[lisse([[-1.16,0],[-1.46,1],[-1.42,2.1],[-.98,3.05],[0,3.62],[.98,3.05],[1.42,2.1],[1.46,1],[1.16,0]],56),droit([[-1.32,0],[-1.52,1.9],[-1.02,3.05],[0,3.95],[1.02,3.05],[1.52,1.9],[1.32,0]],9),rond,arc(1.38,2.3,1.38),arc(.98,1.12,1.1),droit([[-1.42,0],[-1.42,1.95],[-1.1,2.42],[1.1,2.42],[1.42,1.95],[1.42,0]],9),arc(.47,1.55,.46,18)]
 const normale=(l,i)=>{let a=l[Math.max(0,i-1)],b=l[Math.min(l.length-1,i+1)],x=b[0]-a[0],y=b[1]-a[1],n=Math.hypot(x,y)||1;return [-y/n,x/n]}
 // Point et normale n'importe où sur le contour, sans à-coups.
 const sur=(l,u)=>{let k=clamp(u,0,1)*(l.length-1),i=Math.min(l.length-2,Math.floor(k)),t=k-i,a=normale(l,i),b=normale(l,i+1);return [l[i][0]+(l[i+1][0]-l[i][0])*t,l[i][1]+(l[i+1][1]-l[i][1])*t,a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
 // Le voile : un éventail depuis le centre, qui connaît sa distance au bord.
 function toile(l){
  let cy=(Math.max(...l.map(p=>p[1]))+Math.min(...l.map(p=>p[1])))/2,P=[],B=[],I=[],R=5,n=l.length;for(let r=0;r<=R;r++)for(let [x,y] of l){P.push(x*r/R,cy+(y-cy)*r/R,0);B.push(r/R)}
  // Le bas de l'ouverture touche le sol : pas de liseré à cet endroit.
  for(let r=0;r<R;r++)for(let k=0;k<n-1;k++){let a=r*n+k,b=a+n;I.push(a,b,a+1,b,b+1,a+1)}
  for(let r=0;r<R;r++){let a=r*n+n-1,b=a+n,c=r*n,d=c+n;I.push(a,b,c,b,d,c)}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('bord',new T.Float32BufferAttribute(B,1));g.setIndex(I);g.computeVertexNormals();return g
 }
 // ---------- Ce qu'on voit derrière chaque voile
 const TRONC=`
 vec2 P,s;
 float h1(float n){return fract(sin(n*127.1)*43758.5453);}
 float h2(vec2 n){return fract(sin(dot(n,vec2(127.1,311.7)))*43758.5453);}
 float br(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 vec2 par(float D){return P+s*D;}
 float pts(vec2 q,float r){vec2 i=floor(q),f=fract(q)-.5;float a=h2(i);vec2 o=vec2(h2(i+3.1),h2(i+7.7))*.6-.3;return smoothstep(r,0.,length(f-o))*(.3+.7*sin(t*(1.+a*2.)+a*40.)*sin(t*.7+a*9.))*step(.42,a);}
 `
 const MONDES={
  0:`vec3 monde(){
   vec2 q=par(11.);vec3 c=mix(c1*1.25,c0*.8,clamp(q.y/6.5,0.,1.));c+=c2*.6*exp(-length((q-vec2(.4,2.4))*vec2(.6,1.))*.8);c=mix(c,c1*1.6+c2*.15,.35*br(q*vec2(.35,.9)+t*.05));
   for(int k=0;k<4;k++){float K=float(k);q=par(8.-K*2.2);float L=1.7,v=q.x/L+K*.37,n=floor(v),a=h1(n+K*17.),g=h1(n*3.+K*5.),H=.9+1.7*a,w=.34+.36*g,x=(fract(v)-.5)*L-(g-.5)*.5;
    vec3 loin=mix(c1*1.15+c2*.12,c0*.7,K/3.2);float sol=.05+.3*br(vec2(q.x*1.4,K*9.));
    float tg=step(abs(x+.06*sin(q.y*2.+a*9.)),.06+.035*(1.-q.y/H))*step(q.y,H);if(tg>0.||q.y<sol)c=mix(loin,loin*.55,clamp(sol*2.-q.y,0.,1.));
    vec2 e=vec2(x/w,(q.y-H)/(w*.78));if(length(e)<1.&&e.y>-.1){vec3 ch=mix(c2,vec3(.85,.16,.42),step(.5,g));c=mix(loin,ch,.22+.14*K)*(.45+.65*max(0.,e.y+.25-.35*e.x));c+=c3*.22*step(length(fract(e*1.6+a)-.5),.17)*(.3+.2*K);c+=c2*(.25+.2*K)*smoothstep(.1,-.1,e.y);}}
   c+=c3*(pts(par(5.)*1.3+vec2(sin(t*.4)*.2,-t*.22),.09)+pts(par(2.5)*1.7+vec2(3.,-t*.3),.1)+.7*pts(par(.8)*2.3+vec2(7.,-t*.36),.1))*1.5;return c;}`,
  1:`float pic(vec2 q,float L,float K,out float f,out float a){float v=q.x/L+K*.41,n=floor(v);a=h1(n+K*13.);float x=(fract(v)-.5)*L,H=1.1+2.1*a,pl=(h1(n*7.+K)-.5)*.42;x+=pl*(q.y);float w=L*(.3+.2*a),y=q.y/H;f=x/w;return step(abs(x)/w+max(0.,y-.55)/.45*.98,1.)*step(y,1.);}
  vec3 monde(){
   vec2 q=par(13.);vec3 c=mix(c1,c0*.6,clamp(q.y/7.,0.,1.));for(int k=0;k<3;k++){float K=float(k),y=q.y-3.2-K*.9-.7*sin(q.x*.45+K*2.+t*.23)-.25*sin(q.x*1.3-t*.3);c+=mix(c2,c3,K*.45)*.75*smoothstep(0.,.12,y)*exp(-max(0.,y)*1.25)*(.55+.45*br(vec2(q.x*2.3+K*8.,t*.3)));}
   c+=vec3(.9)*pts(q*.9,.05);
   for(int k=0;k<4;k++){float K=float(k),f,a;q=par(8.5-K*2.3);vec3 loin=mix(c1*1.25+c2*.18,c0*.75,K/3.3);
    if(pic(q,1.25,K,f,a)>0.){c=loin*(f<.12*sin(a*20.)?1.55:.75)+c2*.16*smoothstep(1.,.0,abs(f-.1))*(.5+a);c+=c3*.5*smoothstep(.08,0.,abs(f-.12*sin(a*20.)));}
    vec2 z=vec2(q.x+3.3,5.-q.y+K*.12);if(pic(z*vec2(1.6,1.45),1.05,K+5.,f,a)>0.)c=loin*(f<0.?1.2:.6)+c2*.1;
    float neige=.12+.24*br(vec2(q.x*1.1,K*7.));if(q.y<neige)c=mix(loin*1.6+c3*.16,c3*.75,K*.16+.12);}
   c+=c3*(pts(par(4.)*1.5+vec2(t*.1,t*.34),.07)+pts(par(1.6)*2.1+vec2(t*.16,t*.45),.075))*1.6;return c;}`,
  2:`vec3 monde(){
   vec2 q=par(12.);vec3 c=mix(c0*.55,c1*1.35,clamp(q.y/5.5,0.,1.));float r=0.;for(int k=0;k<3;k++){float K=float(k);r+=pow(br(vec2(q.x*(.7+K*.35)+q.y*.38+K*9.,t*.22+K*4.)),4.);}c+=(c2*.8+c3*.35)*r*smoothstep(-.5,5.5,q.y)*1.5;
   q=par(9.);{vec2 e=vec2(q.x*.55,q.y);for(int k=0;k<3;k++){float K=float(k);vec2 m=vec2(mod(t*(.32+K*.09)+K*3.7,9.)-4.5,1.7+K*1.05+.18*sin(t*1.3+K*3.));vec2 f=(q-m)*vec2(1.,1.9);float co=step(length(f/vec2(.42,.36)),1.),qu=step(abs(f.y),(-f.x-.34)*.9)*step(-.72,f.x);if(co+qu>0.)c=mix(c1*1.5,K<1.?vec3(1.,.42,.2):c3,.6)*(.6+.5*f.y+.2*step(.0,sin(f.x*19.)));}}
   for(int k=0;k<4;k++){float K=float(k);q=par(8.-K*2.2);float L=.62+.1*K,v=q.x/L+K*.31,n=floor(v),a=h1(n+K*11.);vec3 loin=mix(c1*1.05,c0*.6,K/3.1);
    float H=.8+2.7*a*a+.4*a,x=(fract(v)-.5)*L+.13*sin(q.y*2.2+t*1.1+a*20.)*q.y*.45;if(a>.3&&abs(x)<.105*(1.-q.y/H)+.03*sin(q.y*11.)&&q.y<H)c=mix(loin*1.15,c2*.4,.12+.35*smoothstep(0.,.1,x));
    float sol=.12+.42*br(vec2(q.x*1.2,K*5.));if(q.y<sol)c=mix(loin,mix(vec3(1.,.38,.28),c3,h1(floor(q.x*2.5)+K))*.55,.4*step(.55,br(q*vec2(5.,7.)))*step(1.,K));}
   for(int k=0;k<2;k++){vec2 b2=par(4.-3.*float(k))*1.5+vec2(sin(t+float(k))*.08,-t*.55),i=floor(b2),f=fract(b2)-.5;float a=h2(i+float(k)*5.),l=length(f-vec2(a-.5,h2(i+2.)-.5)*.5),R=.07+.09*a;c+=step(.62,a)*c3*(smoothstep(.035,0.,abs(l-R))*.8+step(length(f-vec2(a-.5,h2(i+2.)-.5)*.5-vec2(-.3,.3)*R),R*.25));}
   return c;}`,
  3:`vec3 monde(){
   vec2 q=par(16.),o=q-vec2(0.,3.3);float r=length(o),a=atan(o.x,o.y);vec3 c=mix(c1*1.2+c2*.25,c0*1.1,clamp(q.y/9.,0.,1.));
   float ray=.5+.5*sin(a*14.+t*.22);c+=c2*(.14+.42*ray)*exp(-r*.36)*.7;c=mix(c,mix(c2*1.15,c3*1.05,smoothstep(2.3,.6,r)),smoothstep(2.35,2.25,r));c+=c3*smoothstep(.13,0.,abs(r-2.75-.12*step(0.,sin(a*24.))))*.55;
   for(int k=0;k<2;k++){float K=float(k),y=q.y-4.8-K*1.5+.25*br(vec2(q.x*.9+t*.05+K*9.,K));c=mix(c,c3*.9+c2*.2,.45*smoothstep(.28,0.,abs(y))*br(vec2(q.x*.5-t*.04,K*3.)));}
   if(s.y<-.012){float D=-P.y/s.y;if(D<16.){vec2 g=vec2(P.x+s.x*D,D);float j=min(smoothstep(.0,.05,abs(fract(g.x*.9)-.5)),smoothstep(.0,.05,abs(fract(g.y*.7)-.5)));c=mix(c0*.9,c1*1.15,j*(.55+.45*step(.5,h2(floor(vec2(g.x*.9+.5,g.y*.7+.5))))));c+=c2*.7*exp(-abs(g.x)*1.7)*(.35+D*.05);c=mix(c,c1*1.3+c2*.4,clamp(D/17.,0.,1.));}}
   for(int k=0;k<4;k++){float K=float(k),D=11.5-K*3.1;q=par(D);float x=abs(q.x)-2.15+K*.12,H=4.4;vec3 loin=mix(c1*1.35+c2*.3,c0*.75,K/3.4);
    float fu=step(abs(x),.27),ch=step(abs(x),.42)*step(H-.35,q.y)*step(q.y,H),ba=step(abs(x),.4)*step(q.y,.3);if(q.y>0.&&q.y<H&&fu+ch+ba>0.){c=loin*(.72+.5*step(0.,sin(x*46.)))+c2*.55*smoothstep(-.12,-.3,x);if(ch+ba>0.)c=mix(loin*1.3,c2,.32);}
    if(q.y>H&&q.y<H+.4+.1*step(.5,fract(q.x*1.5))&&abs(q.x)<3.1)c=loin*1.1+c2*.07;}
   c+=c3*(pts(par(6.)*1.1+vec2(t*.07,-t*.12),.06)+pts(par(2.)*1.8+vec2(-t*.05,-t*.16),.07))*1.3;return c;}`,
  // Galeries : les murs, le sol et la voûte sont calculés en vraie perspective.
  4:`vec3 monde(){
   float X=1.55,H=2.75,D=11.;int f=3;float a=(s.x>0.?X-P.x:-X-P.x)/(abs(s.x)<1e-4?1e-4:s.x);if(a<D){D=a;f=0;}a=(s.y>0.?H-P.y:-P.y)/(abs(s.y)<1e-4?1e-4:s.y);if(a<D){D=a;f=s.y>0.?1:2;}
   vec3 W=vec3(P+s*D,D);vec2 uv=f==0?vec2(D,W.y+step(0.,s.x)*9.):f==3?W.xy:vec2(W.x+(f==1?20.:0.),D);vec3 c;
  #if G==0
   float n=br(uv*1.6)*.6+br(uv*4.3)*.4;c=mix(c0*.35,c1*.8,smoothstep(.2,.8,n))*(f==2?1.1:.85);
   vec2 g=uv*vec2(1.25,1.4),i=floor(g),e=fract(g)-.5;float k=h2(i),l=abs(e.x+e.y*(k-.5))*2.6+abs(e.y)*1.25;if(k>.58&&l<.42)c=mix(c2,c3,step(e.x,0.)*.55)*(.75+.35*sin(t*1.4+k*30.));c+=c2*.22*step(.58,k)*exp(-l*2.4);
   if(f==2)c=mix(c,c2*.45+c3*.12*pow(br(uv*3.+t*.3),3.),smoothstep(.75,.35,abs(W.x+.25*sin(D*1.3))));
  #elif G==1
   vec2 g=uv*vec2(1.5,2.4);g.x+=.5*mod(floor(g.y),2.);vec2 e=fract(g);float k=h2(floor(g)),j=smoothstep(0.,.06,e.x)*smoothstep(0.,.1,e.y);c=mix(c0*.25,mix(c0*.75,c1*.75,k),j);if(f==1)c*=.5;
   float ra=smoothstep(.62,.8,br(vec2(uv.x*3.+sin(uv.y*3.)*.4,uv.y*.35+5.)));if(f!=2)c=mix(c,vec3(.13,.055,.03),ra*.85);
   for(int q=0;q<3;q++){float z=1.3+float(q)*2.7;float cote=mod(float(q),2.)*2.-1.;float fl=.85+.15*sin(t*11.+float(q)*3.)*sin(t*7.3);vec3 L=vec3(cote*(X-.15),1.75,z);c+=c2*.95*fl*exp(-length(W-L)*1.25);vec2 z2=par(z)-L.xy;z2.y-=.08;float fm=length(z2*vec2(1.6,.8+.2*sin(t*9.)));if(D>z-.05){c=mix(c,c3*1.6,smoothstep(.15,.06,fm));if(abs(z2.x)<.045&&z2.y<-.12&&z2.y>-.55)c=c0*.3;}}
  #else
   float n=br(uv*2.)*.6+br(uv*5.)*.4;c=mix(c0*.3,c1*.55,n);if(f==2){float tr=step(fract(D*1.6),.38)*step(abs(W.x),.62);c=mix(c,vec3(.17,.075,.035),tr);if(abs(abs(W.x)-.4)<.045)c=vec3(.3,.33,.4)*(.6+.4*sin(D*2.));}
   float fr=fract(D/2.1);if(f!=2&&fr<.16)c=vec3(.3,.135,.055)*(.5+.6*br(uv*vec2(9.,1.5)))*(fr<.03?.6:1.);
   for(int q=0;q<4;q++){float z=1.2+float(q)*2.1;vec3 L=vec3(.55*(mod(float(q),2.)*2.-1.),2.15+.03*sin(t*1.7+float(q)),z);c+=c2*.62*exp(-length(W-L)*1.15);vec2 m=par(z)-L.xy;if(D>z){c=mix(c,c3*1.8,smoothstep(.13,.07,max(abs(m.x)*1.15,abs(m.y))));if(abs(m.x)<.012&&m.y>0.)c=c0*.2;}}
  #endif
   float loin=1.-exp(-D*D*.014);c=mix(c,c1*(G==2?.2:.4)+c2*(G==2?.1:.4),loin*.8);
  #if G!=1
   c+=c3*(pts(par(3.)*2.+vec2(sin(t*.5)*.4,-t*.12),.07)+pts(par(1.)*2.7+vec2(4.,-t*.17),.06))*1.4;
  #else
   c+=c2*pts(par(1.5)*2.4+vec2(sin(t)*.1,-t*.5),.05)*1.5;
  #endif
   return c;}`,
  6:`float seg(vec2 q,vec2 a,vec2 b){vec2 u=q-a,v=b-a;return length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.));}
  vec3 monde(){
   vec2 q=par(9.);vec3 c=mix(c1*1.1,c0*.5,clamp(q.y/6.,0.,1.));c+=c1*1.3*pow(br(q*vec2(.5,.9)+vec2(t*.03,q.x*.3)),3.);c+=vec3(1.)*(pts(q*1.2,.07)+pts(q*2.3+5.,.09)+pts(par(5.)*2.+9.,.06))*1.5;
   q=par(6.);{float d1=min(min(seg(q,vec2(-1.7,1.6),vec2(-.8,2.6)),seg(q,vec2(-.8,2.6),vec2(.3,2.2))),min(seg(q,vec2(.3,2.2),vec2(.9,3.2)),seg(q,vec2(.3,2.2),vec2(1.6,1.5))));c+=c2*.5*smoothstep(.035,.0,d1);for(int k=0;k<5;k++){vec2 e=k==0?vec2(-1.7,1.6):k==1?vec2(-.8,2.6):k==2?vec2(.3,2.2):k==3?vec2(.9,3.2):vec2(1.6,1.5);c+=c3*.05/(length(q-e)*6.+.03)*(.7+.3*sin(t*2.+float(k)*2.))*.5;}}
   for(int k=7;k>=0;k--){float K=float(k);vec2 e=par(.4+K*.62)-vec2(sin(K*.85+.4)*.62,.12+K*.36+.02*sin(t+K));vec2 m=abs(e)/vec2(.42,.055);if(max(m.x,m.y)<1.)c=mix(c1*.9,c2,e.y>.02?.85:.12+.08*K);c+=c2*.14*exp(-length(e*vec2(1.4,5.))*3.);}
   return c;}`}
 const VS=`attribute float bord;varying vec2 pp;varying float b;varying vec3 d;varying float loin;
 void main(){pp=position.xy;b=bord;vec4 w=modelMatrix*vec4(position,1.);d=transpose(mat3(modelMatrix))*(w.xyz-cameraPosition);vec4 m=viewMatrix*w;loin=-m.z;gl_Position=projectionMatrix*m;}`
 const FS=`varying vec2 pp;varying float b;varying vec3 d;varying float loin;uniform float t,ouvert,eveil,brume,voile,doux;uniform vec3 c0,c1,c2,c3,ciel;uniform vec2 heros;`+TRONC+`//MONDE
 void main(){
  vec3 v=normalize(d);s=v.xy/max(abs(v.z),.34);
  P=pp;float f=br(pp*2.2+vec2(t*.15,-t*.3))*.6+br(pp*5.-vec2(t*.2,t*.5))*.4;
  float rh=length(pp-heros),on=eveil*sin(rh*11.-t*5.)*exp(-rh*1.15);P+=voile*((f-.5)*.05+on*.03);
  vec3 c=monde();
  if(voile>.5){
   vec2 q=(pp-vec2(0.,1.9))*vec2(.73,.6);float r=length(q),w=atan(q.y,q.x)*3.+r*7.-t*1.1,sp=pow(.5+.5*sin(r*24.-t*2.2+sin(w)*1.6),4.);
   vec3 sc=mix(c0*.8,c1,.3+.55*f)+c2*(.26*sp*f+.2*exp(-r*r*5.));c=mix(mix(c*.4,sc,.8),c,ouvert);
   float bo=smoothstep(.62,1.03,b+(f-.5)*.34);c+=c2*(bo*.5+pow(b,18.)*.8)*(.6+.5*eveil+.12*sin(t*1.6));c+=c2*(.07*f+.22*max(0.,on))*(.6+eveil);
  }else c*=(1.-.72*pow(b,5.))*(.82+.3*eveil);
  c*=doux;c=mix(c,ciel,1.-exp(-brume*brume*loin*loin));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
 }`
 // Couleurs : ombre, milieu, lumière, éclat.
 const palettes=[['#2a1145','#7a3aa8','#e98bff','#ffe3ff'],['#0d2f66','#2f7fc4','#78e6ff','#f2fdff'],['#05384f','#128a94','#5cf5dd','#fff3d8'],['#8c2f35','#e0703a','#ffb53f','#fff1b8'],['#12343f','#1f6f74','#4ff0c0','#d9fff0'],['#2b1712','#7a4a2c','#ff9a3d','#ffe2a0'],['#16203f','#3d5a94','#6fc8ff','#e6e0ff'],['#33170f','#8a4a22','#ffae35','#ffedb0'],['#1d1622','#6b4a3a','#ffc45a','#fff2c0'],['#0f1440','#3a3f9a','#ffd87a','#fff8dc']]
 const genre=i=>i<4?i:i<8?4:i===8?5:6 // ambiance de traversée
 const forme=[0,1,2,3,4,4,4,4,5,6],decor=[0,1,2,3,4,4,4,4,4,6],defini=i=>'#define G '+(i===5?1:i===8?2:0)+'\n'
 function voile(i,sceau){
  let p=palettes[i].map(k=>({value:new T.Color(k)}))
  return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{t:temps,ouvert:{value:sceau?0:1},eveil:{value:0},brume,ciel:{value:ciel},doux:{value:1},voile:{value:i<4?1:0},heros:{value:new T.Vector2(0,1)},c0:p[0],c1:p[1],c2:p[2],c3:p[3]},vertexShader:VS,fragmentShader:defini(i)+FS.replace('//MONDE',MONDES[decor[i]])})
 }
 // ---------- Poussières : la carte graphique les anime toute seule.
 const semis=(()=>{let g=new T.BufferGeometry(),l=[],n=54;for(let i=0;i<n*4;i++)l.push(h(i*1.7+3));g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3));g.setAttribute('g',new T.Float32BufferAttribute(l,4));g.boundingSphere=new T.Sphere(V(0,2,1),4);return g})()
 function poussieres(i){
  return new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:temps,h:hauteur,eveil:{value:0},force:{value:1},genre:{value:i<4?i:4},k:{value:new T.Color(palettes[i][2])},k2:{value:new T.Color(palettes[i][3])}},vertexShader:`attribute vec4 g;uniform float t,h,eveil,genre;varying float a;varying float q;
  void main(){float u=fract(g.x+t*(.05+.07*g.y)*(1.+.6*eveil)),A=g.z*6.283+t*.25*(g.w-.4);vec3 p;q=g.w;
   if(genre<.5)p=vec3((1.1+1.7*g.y)*cos(A),.15+3.9*u,.55+1.4*g.w+.4*sin(A));
   else if(genre<1.5)p=vec3((.5+2.3*g.y)*cos(A+u*3.),4.4*(1.-u),.5+1.7*g.w+.6*sin(A+u*3.));
   else if(genre<2.5)p=vec3((g.z-.5)*3.6+.13*sin(t*2.+g.x*40.),.1+4.*u,.35+1.5*g.w);
   else if(genre<3.5){float R=1.7+1.8*u;p=vec3(R*cos(A),1.9+R*sin(A)*.95,.35+.5*g.w);}
   else p=vec3((g.z-.5)*2.1+.2*sin(t+g.x*30.),.15+2.4*u,.1+1.2*g.w);
   // À l'approche, une partie des grains est aspirée vers le voile.
   float as=eveil*step(.55,g.w)*smoothstep(.35,1.,u);p=mix(p,vec3(0.,1.8,.05),as*.85);
   a=sin(u*3.1416)*(.45+.55*sin(t*(1.5+3.*g.y)+g.x*50.)*.5+.3);vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float e=length(modelMatrix[0].xyz);gl_PointSize=min(36.,(.045+(genre>3.5?.05:.1)*g.y*g.y)*e*h*projectionMatrix[1][1]*.5/max(.6,-m.z));}`,
  fragmentShader:`uniform float genre,force;uniform vec3 k,k2;varying float a,q;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p),f=exp(-r*r*4.5)*.8+smoothstep(.34,.18,r);
   if(genre>.5&&genre<1.5){float z=atan(p.y,p.x);f=smoothstep(.16,.0,abs(sin(z*3.))*r)*smoothstep(1.,.2,r)+exp(-r*r*9.);}
   else if(genre>1.5&&genre<2.5)f=smoothstep(.16,.02,abs(r-.68))*.9+smoothstep(.2,.05,length(p-vec2(-.28,-.3)));
   else if(genre>2.5&&genre<3.5)f=.09/(abs(p.x)*abs(p.y)*22.+.09)*smoothstep(1.,.1,r)+exp(-r*r*8.);
   if(f*a<.01)discard;gl_FragColor=vec4(mix(k,k2,q)*f*a*force,1.);
   #include <colorspace_fragment>
  }`})
 }
 // ---------- Cercle de runes au sol, qui s'allume quand on arrive.
 const disque=new T.CircleGeometry(1,48).rotateX(-PI/2)
 const runes=i=>new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{t:temps,eveil:{value:0},nuit:{value:0},n:{value:[7,6,9,12][i]},c:{value:new T.Color(palettes[i][2])},f:{value:new T.Color(palettes[i][0])}},vertexShader:'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 p;uniform float t,eveil,n,nuit;uniform vec3 c,f;float tr(float x,float w){return smoothstep(w,w*.35,abs(x));}
  void main(){float r=length(p);if(r>1.)discard;float a=atan(p.x,p.y),g=0.;g+=tr(r-.94,.018)+tr(r-.7,.012)+tr(r-.36,.012);
   float s=fract((a+t*.12)*n*2./6.2832)-.5,k=floor((a+t*.12)*n*2./6.2832);g+=step(.72,r)*step(r,.92)*max(tr(s,.05)*step(mod(k,2.),.5),tr(length(vec2(s*.5,(r-.82)*1.6))-.1,.03)*step(.5,mod(k,2.)));
   float z=abs(mod(a-t*.2,6.2832/n)-3.1416/n);g+=tr(r*cos(z)-.36-.16*(1.-z*n/3.1416)*2.,.02)*step(.36,r)*step(r,.7);g+=tr(r-.2-.1*cos((a+t*.3)*n),.016)*step(r,.34)+smoothstep(.06,.04,r);
   float o=exp(-pow((r-fract(t*.45)*1.1)*9.,2.))*eveil;float v=(.24+.2*nuit+.76*eveil);g=min(g,1.);float al=g*v+.28*o*(1.-r)+.16*eveil*(1.-r)+.13*(1.-smoothstep(.5,1.,r));gl_FragColor=vec4(mix(f,c*(1.05+.5*eveil),clamp(g*v*1.3+o+eveil*.5,0.,1.)),al);
   #include <colorspace_fragment>
  }`})
 // Flammes : trois langues peintes du blanc à l'orange, qui dansent.
 const langue=(()=>{let A=atelier();for(let k=0;k<4;k++){let a=k*1.7,r=k?.13:0,L=k?.62:1;A.pose(new T.LatheGeometry([[.05,0],[.2,.14],[.23,.32],[.15,.58],[.05,.84],[0,1]].map(p=>new T.Vector2(...p)),9),['#fff1a8','#ff6a1a'],M(r*Math.cos(a),0,r*Math.sin(a),0,0,0,k?.75:1.05,L,k?.75:1.05))}return A.fin()})()
 const flamme=(x,y,z,t,g)=>({g:langue,feu:true,p:[x,y,z],f:(o,e,k)=>{let v=tick*7+g*2.3;o.scale.set(t*(1+.07*Math.sin(v*1.7)),t*(1.05+.14*Math.sin(v)+.09*Math.sin(v*2.3)+.2*k),t);o.rotation.set(.07*Math.sin(v*.9),tick*1.3+g,.07*Math.cos(v*.7))}})
 // ---------- Les cadres
 const matiere=new T.MeshStandardMaterial({vertexColors:true,roughness:.86,side:T.DoubleSide}),lueur=()=>new T.MeshBasicMaterial({vertexColors:true})
 function longer(l,pas,f){for(let i=0;i<l.length;i+=pas){let n=normale(l,i);f(l[i][0],l[i][1],n[0],n[1],i/(l.length-1),i)}}
 const bordure=(l,e,z)=>l.map((p,i)=>{let n=normale(l,i);return V(p[0]+n[0]*e,p[1]+n[1]*e,z)})
 const LAMPES=[[-2.14,1.36],[2.14,1.36],[-2.55,3.36],[2.55,3.36]]
 function medaillon(S_,F,i,x,y,z,r,or,fond,pal=i){S_.pose(fut,fond,M(x,y,z-.02,PI/2,0,0,r*2.05,.16,r*2.05));S_.pose(new T.TorusGeometry(r,r*.13,8,30),or,M(x,y,z+.07));for(let k=0;k<8;k++){let a=k*PI/4+.39;S_.pose(petite,or,M(x+r*Math.cos(a),y+r*Math.sin(a),z+.13,0,0,0,r*.24))}embleme(F,i,M(x,y,z+.12,0,0,0,r*1.35),palettes[pal][3],palettes[pal][2])}
 const batisseurs=[
  // Crypte : deux troncs qui s'enlacent sous un champignon géant.
  (S_,F,X)=>{
   let l=contours[0],or='#e0a95c'
   for(let s of [-1,1])for(let k=0;k<4;k++){let pts=[],n=15;for(let j=0;j<=n;j++){let u=j/n*.56,[x,y,q,w]=sur(l,u),a=u*13+k*PI/2,e=.36-.1*u,R=.3-.16*u;pts.push(V(s*-(x+q*(e+R*Math.cos(a))),y+w*(e+R*Math.cos(a)),R*1.15*Math.sin(a)))}
    pts[0].x+=s*(.25+.2*Math.cos(k*2));pts[0].z+=.3*Math.sin(k*1.6+.6);pts[0].y=-.1;S_.pose(tube(pts,u=>.27-.13*u+.02*Math.sin(u*40+k),['#4a2b48','#7d5670','#8d6a78','#5f7f52'],40,8),null,ID)}
   // Racines étalées au sol
   for(let s of [-1,1])for(let k=0;k<5;k++){let a=-.9+k*.62,L=.85+.5*h(k+s);S_.pose(tube([[s*1.55,.62,0],[s*(1.65+.35*L*Math.cos(a)),.3,.5*L*Math.sin(a)],[s*(1.6+.8*L*Math.cos(a)),.07,L*Math.sin(a)],[s*(1.62+1.15*L*Math.cos(a)),-.08,1.35*L*Math.sin(a)]],u=>.2-.15*u,['#6b4660','#4a2b48'],12,7),null,ID)}
   // Grand chapeau, lamelles lumineuses et cordons de spores
   let cap=M(.06,3.72,-.12,.1,0,-.05,2.55,1.95,1.75);S_.pose(chapeau,['#a63d95','#e86fc0'],cap);for(let k=0;k<17;k++){let a=k*2.4,r=.28+.6*Math.sqrt(h(k*3+1)),y=.7*Math.sqrt(Math.max(0,1-Math.pow(r,2.4)));S_.pose(boule,'#ffeeda',cap.clone().multiply(M(r*Math.cos(a),y,r*Math.sin(a),0,0,0,.1+.09*h(k),.055,(.13+.1*h(k))*1.1)))}
   for(let k=0;k<30;k++){let a=k*PI/15;F.pose(boite,k%2?'#d86cf0':'#a848cf',cap.clone().multiply(M(.62*Math.cos(a),-.055,.62*Math.sin(a),0,-a,0,.6,.025,.022)))}
   for(let k=0;k<9;k++){let a=.35+k*.305,x=2.33*Math.cos(a),z=1.5*Math.sin(a)-.1,L=.5+.75*h(k*5+2);if(Math.abs(x)<.95)L*=.35;S_.pose(tube([[x,3.62,z],[x+.05,3.6-L*.5,z+.03],[x,3.6-L,z]],.018,['#5d8a52','#86b765'],8,5),null,ID);F.pose(petite,'#ffd9ff',M(x,3.55-L,z,0,0,0,.15,.2,.15));for(let q of [-1,1])S_.pose(petite,'#7db25f',M(x+q*.07,3.72-L,z,0,0,q*.7,.13,.06,.09))}
   // Champignons, mousse et fougères au pied
   for(let s of [-1,1]){for(let [x,z,t,k] of [[2.3,.25,1.5,['#7a3fb0','#b06ae0']],[2.85,-.25,1.05,['#b53d8b','#f07ab8']],[1.92,.72,.72,['#b53d8b','#ff9ac4']],[2.62,.75,.55,['#7a3fb0','#c08aee']]])champignon(S_,F,s*x,-.03,z,t,k,s*(.1+.12*h(t)));for(let k=0;k<7;k++)S_.pose(galets[k%4],k%2?'#5c9a55':'#497f4c',M(s*(1.35+.24*k),.06+.07*h(k),.45-.17*(k%4),0,k,0,.62,.3,.5),true);for(let k=0;k<4;k++)S_.pose(galets[k],k%2?'#6fae5c':'#558c50',M(s*(1.72+.05*k),.95+k*.62,.18*(k%2?1:-1),0,k,s*.3,.42,.5,.62),true)}
   for(let [i,[x,z]] of LAMPES.entries()){champignon(S_,null,x,0,z,1.18-.12*(i>1),['#8e44c0','#c987f2'],.04*(i%2?1:-1));F.pose(petite,'#ffc8ff',M(x,.72,z,0,0,0,.5,.16,.5));for(let k=0;k<3;k++)champignon(S_,F,x+.36*Math.cos(k*2.1+i),0,z+.36*Math.sin(k*2.1+i),.32+.1*k,['#b53d8b','#ff9ac4'],.2)}
   medaillon(S_,F,0,0,3.78,1.6,.4,or,'#3a1a4c');for(let q of [-1,1])S_.pose(tube([[q*.3,4.02,1.5],[q*.24,4.3,1.42],[q*.12,4.62,1.12]],.03,['#7db25f','#5c9a55'],8,5),null,ID)
  },
  // Mine de glace : une couronne d'éclats jaillit autour d'une ouverture taillée.
  (S_,F,X)=>{
   let l=contours[1]
   S_.pose(tube(bordure(l,.1,.32),.13,['#eafcff','#bfeeff','#eafcff'],60,4),null,ID);S_.pose(tube(bordure(l,.18,-.02),.27,['#2a66a8','#5fb0e0','#2a66a8'],60,5),null,ID)
   longer(l,2,(x,y,a,b,u,i)=>{let H=.55+1.45*Math.pow(Math.abs(Math.sin(u*PI*3.5+.2)),2)+(Math.abs(u-.5)<.05?1:0);if(y<.4)H*=.55
    for(let k=0;k<3;k++){let r=h(i*7+k),L=H*[1,.7,.46][k]*(.8+.45*r),z=[-.3,-.02,.26][k]+.12*(h(i+k*9)-.5),d=V(a+.55*(h(i*3+k)-.5),b+.32*(r-.3)+.12,z*1.05+.25*(h(i*5+k)-.5));if(k===2&&i%4)continue;let vif=(i+k*3)%9===4;(vif?F:S_).pose(cristal,vif?['#39c6f0','#d8fbff']:[['#1e57a0','#a9ecff'],['#3178bd','#d6f8ff'],['#58a9dd','#f4feff']][k],vers(V(x+a*.12,y+b*.12,z),d,.3+.2*r*Math.min(1,H),L,.3+.18*r,r*6),true)}})
   for(let k=0;k<9;k++){let i=14+k*3,n=normale(l,i);S_.pose(pointe,['#f4feff','#9fdcf5'],M(l[i][0]-n[0]*.02,l[i][1]-.16-.12*h(k),.3,PI,0,0,.13,.3+.3*h(k*3),.13),true)}
   for(let s of [-1,1]){for(let k=0;k<6;k++)S_.pose(galets[k%4],k%3?'#f4fbff':'#dcefff',M(s*(1.5+.33*k),.02,.42*Math.cos(k*1.9)+.1,0,k,0,1.05-.06*k,.5+.15*h(k),.95),false);for(let k=0;k<4;k++)S_.pose(cristal,['#2c78c4','#c7f6ff'],M(s*(2.35+.3*k),-.05,.35*Math.sin(k*2),.12*Math.sin(k),k,-s*(.18+.13*k),.42-.05*k,1.45-.3*k,.42-.05*k),true)}
   for(let [i,[x,z]] of LAMPES.entries()){S_.pose(galets[i],'#eef9ff',M(x,.02,z,0,i,0,.92,.44,.86));F.pose(cristal,['#35bdf0','#eaffff'],M(x,.06,z,0,i,0,.34,1.18,.34),true);for(let k=0;k<4;k++){let a=k*1.57+i;S_.pose(cristal,['#2b6fb5','#c9f6ff'],M(x+.2*Math.cos(a),.02,z+.2*Math.sin(a),.4*Math.sin(a),0,-.4*Math.cos(a),.22,.55+.2*h(k+i),.22),true)}}
   medaillon(S_,F,1,0,4.12,.72,.42,'#dff6ff','#174a86')
   // Le grand flocon tourne lentement au sommet.
   X.push({g:(()=>{let A=atelier();for(let j=0;j<6;j++){let m=M(0,0,0,0,0,j*PI/3);A.pose(cristal,['#48c8f2','#f2ffff'],m.clone().multiply(M(0,.42,0,0,0,0,.16,1.05,.1)),true);for(let q of [-1,1])for(let [y,L] of [[.72,.42],[1.02,.3]])A.pose(cristal,['#7fe0f8','#ffffff'],m.clone().multiply(M(0,y,0,0,0,-q*.95,.09,L,.07)),true)}return A.fin()})(),feu:true,p:[0,4.12,.62],f:(o,e,k)=>{o.rotation.z=tick*.13*(1+k)}})
  },
  // Caverne : une porte-lune de nacre devant une coquille géante.
  (S_,F,X)=>{
   let l=contours[2],cy=1.72
   // Coquille en éventail, cannelée
   {let nA=132,nR=10,P=[],C=[],I=[],c=new T.Color(),tons=['#ff7f78','#ffd0ac','#ff9f86','#ffeccd','#ff8f7f','#ffd9b0','#ff8a7c'].map(k=>new T.Color(k));for(let r=0;r<=nR;r++)for(let a=0;a<=nA;a++){let u=r/nR,A=PI*(.04+.92*a/nA),co=2*Math.abs(Math.cos(a/nA*PI*11))-1,R=(.35+4.15*u)*(1+.05*(2*Math.abs(Math.cos(a/nA*PI*11))-1)*u)*(1-.16*Math.pow(Math.abs(Math.cos(A)),3));P.push(R*Math.cos(A)*.98,.75+R*Math.sin(A),-.42-.55*Math.sin(u*2.1)+.13*co*u+.42*u*u);let k=u*(tons.length-1),j=Math.min(tons.length-2,Math.floor(k));c.copy(tons[j]).lerp(tons[j+1],k-j).multiplyScalar(.86+.16*co);C.push(c.r,c.g,c.b)}
    for(let r=0;r<nR;r++)for(let a=0;a<nA;a++){let q=r*(nA+1)+a,z=q+nA+1;I.push(q,q+1,z,z,q+1,z+1)}
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();S_.pose(g,null,ID)
    for(let k=0;k<=11;k++){let A=PI*(.04+.92*k/11),R=4.62*(1-.16*Math.pow(Math.abs(Math.cos(A)),3));S_.pose(boule,'#fff4df',M(R*Math.cos(A)*.98,.75+R*Math.sin(A),-.34,0,0,0,.24))}}
   // Anneau torsadé
   S_.pose(tube(bordure(l,.24,0),.25,['#1f7f86','#5cc4ba','#3aa3a2','#5cc4ba','#1f7f86'],70,10),null,ID)
   for(let q=0;q<2;q++){let pts=[],n=150;for(let j=0;j<=n;j++){let [x,y,p,w]=sur(l,j/n),a=j/n*48+q*PI,e=.24+.27*Math.cos(a);pts.push(V(x+p*e,y+w*e,.27*Math.sin(a)))}S_.pose(tube(pts,.055,q?['#f2c777','#ffe6a8','#f2c777']:['#8be0d0','#d8fff0','#8be0d0'],190,5),null,ID)}
   for(let k=0;k<13;k++){let i=Math.round((k+.5)/13*(l.length-1)),n=normale(l,i);F.pose(boule,k%2?'#fff4e2':'#c9fff2',M(l[i][0]+n[0]*.27,l[i][1]+n[1]*.27,.33,0,0,0,k%2?.2:.14))}
   // Coraux ramifiés
   const corail=(x,z,t,k,g,sens)=>{let br=(p,d,L,r,n)=>{let q=p.clone().addScaledVector(d,L);S_.pose(tube([p,p.clone().lerp(q,.5).add(V(.05*Math.sin(n*9+g),0,.05*Math.cos(n*7))),q],u=>r*(1-.35*u),[k[0],k[1]],5,6),null,ID);S_.pose(petite,k[2],M(q.x,q.y,q.z,0,0,0,r*1.7));if(n)for(let s of [-1,1]){let e=d.clone().applyAxisAngle(V(0,0,1),s*(.42+.2*h(n+g))).applyAxisAngle(V(1,0,0),.35*(h(n*3+g+s)-.5)).normalize();br(q,e,L*(.68+.15*h(n+s+g)),r*.7,n-1)}};br(V(x,-.05,z),V(sens*.12,1,.06).normalize(),t*.46,t*.1,3)}
   for(let s of [-1,1]){corail(s*2.15,.42,1.5,['#d8434f','#ff7a68','#ffc0a0'],s+2,s);corail(s*2.85,.05,1.12,['#b8489a','#ef7cc0','#ffd0ea'],s*3+7,s);corail(s*1.72,.86,.62,['#f08a3c','#ffc061','#fff0c0'],s+5,s)
    for(let k=0;k<7;k++)S_.pose(galets[k%4],['#2e6f78','#3f8c8c','#e8cfa2'][k%3],M(s*(1.35+.32*k),.05,.38*Math.sin(k*2.1),0,k,0,.8,.55+.2*h(k),.75),true)
    for(let k=0;k<4;k++)S_.pose(tube([[s*(2.45+.24*k),0,-.35],[s*(2.6+.2*k),.7,-.3],[s*(2.4+.28*k),1.3+.3*h(k),-.36],[s*(2.62+.2*k),1.75+.6*h(k*2),-.3]],u=>.11*(1-u)+.012,['#1f7a5c','#63cf8c'],14,5),null,ID)
    {let m=M(s*1.62,.52,.72,-.5,0,s*.4);for(let k=0;k<5;k++)S_.pose(boule,'#ff9a4a',m.clone().multiply(M(.17*Math.sin(k*1.257),.17*Math.cos(k*1.257),0,0,0,-k*1.257,.13,.36,.1)));S_.pose(petite,'#ffd28a',m.clone().multiply(M(0,0,.04,0,0,0,.14,.14,.1)))}}
   for(let [i,[x,z]] of LAMPES.entries()){S_.pose(galets[i],'#2e7a80',M(x,.12,z,0,i,0,.85,.6,.85),true);for(let k=0;k<5;k++){let a=k*1.257+i;S_.pose(tube([[x,.3,z],[x+.2*Math.cos(a),.5,z+.2*Math.sin(a)],[x+.25*Math.cos(a),.82,z+.25*Math.sin(a)]],u=>.075-.03*u,['#d8586a','#ff9c86'],8,6),null,ID)}F.pose(boule,'#d8fff4',M(x,.86,z,0,0,0,.44))}
   medaillon(S_,F,2,0,4.02,.3,.4,'#f7d48c','#0c4a5c')
  },
  // Temple : un pylône solaire à gradins, couronné d'un disque qui tourne.
  (S_,F,X)=>{
   let l=contours[3],or='#ffc549',sh=new T.Shape(),cote=[[2.55,0],[2.55,.42],[2.36,.42],[2.24,3.3],[2.42,3.3],[2.42,3.66],[1.95,3.66],[1.95,4.12],[1.42,4.12],[1.42,4.5],[.8,4.5]];sh.moveTo(-1.38,0);for(let [x,y] of cote)sh.lineTo(-x,y);for(let [x,y] of cote.slice().reverse())sh.lineTo(x,y);sh.lineTo(1.38,0);for(let [x,y] of l.slice().reverse().slice(1))sh.lineTo(x,y)
   S_.pose(new T.ExtrudeGeometry(sh,{depth:1.05,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2,steps:1}),['#b5583a','#f0a964'],M(0,0,-.55))
   // Assises et colonnes engagées
   for(let s of [-1,1]){for(let k=0;k<7;k++)for(let q=0;q<2;q++){if(h(k*3+q+s)>.8)continue;S_.pose(boite,['#c9693f','#dd8350','#eaa062'][(k+q)%3],M(s*(1.68+q*.4+(k%2)*.07),.66+k*.4,.56,0,0,0,.36,.34,.09))}
    S_.pose(fut,['#e08a50','#ffc27a'],M(s*2.72,1.75,.15,0,0,0,.62,3.5,.62));for(let k=0;k<9;k++){let a=k*.7;S_.pose(fut,'#c56c40',M(s*2.72+.31*Math.cos(a),1.7,.15+.31*Math.sin(a),0,0,0,.09,2.9,.09))}
    for(let y of [.2,.34,3.02,3.2])S_.pose(fut,or,M(s*2.72,y,.15,0,0,0,y<1?.86:.78,.1,y<1?.86:.78));S_.pose(boite,'#ffd28a',M(s*2.72,3.62,.15,0,0,0,1.02,.24,1.02));S_.pose(new T.ConeGeometry(.5,1,4),['#e8a24e','#ffd97a'],M(s*2.72,4.32,.15,0,PI/4,0,.86,1.2,.86),true);F.pose(losange,'#fff0b0',M(s*2.72,5.02,.15,0,0,0,.2,.34,.2))
    for(let k=0;k<4;k++)F.pose(losange,k%2?'#ffb53f':'#ffe79a',M(s*1.72,1+k*.62,.63,0,0,0,.17,.3,.06))}
   for(let [y,w] of [[3.48,4.95],[3.9,4],[4.31,2.92]])S_.pose(boite,or,M(0,y,.02,0,0,0,w,.1,1.2))
   S_.pose(tube(bordure(l,.07,.52),.085,[or,'#ffe28a',or],60,8),null,ID);S_.pose(tube(bordure(l,.24,.5),.045,['#a8442f','#d8703f','#a8442f'],60,6),null,ID)
   for(let k=1;k<12;k++){let a=PI*k/12;S_.pose(boite,k%2?'#ffd98c':'#d8703f',M(1.6*Math.cos(a),2.3+1.6*Math.sin(a),.54,0,0,a,.22,.13,.12))}
   for(let k=0;k<3;k++)S_.pose(boite,['#b5583a','#cf7546','#e59a5c'][k],M(0,.05+k*.07,.95-k*.2,0,0,0,3.6-k*.25,.09,.5))
   for(let [i,[x,z]] of LAMPES.entries()){S_.pose(boite,'#b5583a',M(x,.14,z,0,.78,0,.66,.28,.66));S_.pose(fut,['#d27a48','#f2b06c'],M(x,.52,z,0,0,0,.34,.6,.34));S_.pose(new T.LatheGeometry([[.1,0],[.34,.12],[.42,.3],[.36,.3],[.24,.14]].map(p=>new T.Vector2(...p)),14),or,M(x,.76,z));X.push(flamme(x,1,z,.62,i))}
   medaillon(S_,F,3,0,4.06,.62,.38,or,'#7c2a2c')
   X.push({g:(()=>{let A=atelier();A.pose(new T.TorusGeometry(1.02,.09,8,40),or,ID);A.pose(new T.TorusGeometry(.72,.05,6,36),'#ffe28a',ID);for(let k=0;k<20;k++){let a=k*PI/10,L=k%2?.62:1.05;A.pose(new T.ConeGeometry(.5,1,4),k%2?['#ffd45e','#fff0a8']:['#f0932f','#ffd45e'],M(-(1.08+L/2)*Math.sin(a),(1.08+L/2)*Math.cos(a),0,0,0,a,k%2?.17:.25,L,.12),true)}return A.fin()})(),p:[0,4.5,-.28],f:(o,e,k)=>{o.rotation.z=-tick*.1*(1+1.5*k)}},
    {g:(()=>{let A=atelier();A.pose(new T.CircleGeometry(.95,36),['#ff9d2e','#fff2b0'],ID);return A.fin()})(),feu:true,p:[0,4.5,-.3]})
   for(let s of [-1,1])X.push({g:(()=>{let A=atelier();A.pose(losange,['#d8703f','#ffd98c'],M(0,0,0,0,0,0,.42,.7,.42),true);A.pose(new T.TorusGeometry(.42,.025,5,28),or,M(0,0,0,1.3));return A.fin()})(),p:[s*3.45,2.6,.2],f:(o,e)=>{o.position.y=2.6+.18*Math.sin(tick*1.1+s*2);o.rotation.y=tick*.5*s}})
  }]
 // Entrées de grotte : roche, cristaux propres au lieu, racines et torches pour le donjon.
 const grottes={
  4:{roc:['#76868f','#5d6f7e','#8d9c9e'],cri:['#1f8f78','#8dffda'],vif:['#3fe0b0','#e2fff4'],n:15,mousse:'#6fa84f'},
  5:{roc:['#7b5a4a','#5f443c','#93705a'],cri:['#8a4a2c','#d08a4a'],vif:['#ff8a2a','#ffe08a'],n:0,mousse:'#7f9a45',racines:true,torches:true},
  6:{roc:['#7a80a0','#626889','#949bb8'],cri:['#3d7fc0','#c6efff'],vif:['#6fc8ff','#f0f6ff'],n:11,mousse:'#6f9f86',brumes:true},
  7:{roc:['#97664f','#7d5142','#b08063'],cri:['#c86a14','#ffd070'],vif:['#ff9d2a','#fff0b4'],n:9,mousse:'#8a9a48',miel:true}}
 function grotte(S_,F,i,X){
  let l=contours[4],o=grottes[i]
  for(let k=0;k<17;k++){let j=Math.round(k/16*(l.length-1)),[x,y]=l[j],n=normale(l,j),t=.62+.26*h(k*3+i),z=.02+.16*(h(k+i*5)-.5);S_.pose(galets[k%4],o.roc[(k+i)%3],M(x+n[0]*t*.42,y+n[1]*t*.42,z,h(k)*.6,k*1.3,h(k*2)*2,t,t*1.05,.95),true)}
  for(let k=0;k<9;k++){let j=Math.round((k+.5)/9*(l.length-1)),n=normale(l,j),t=.75+.35*h(k*7+i);S_.pose(galets[(k+1)%4],o.roc[(k+1)%3],M(l[j][0]+n[0]*.72,l[j][1]+n[1]*.6,-.28,0,k,k,t,t,.9),true)}
  for(let k=0;k<11;k++){let j=Math.round((.2+.6*k/10)*(l.length-1)),n=normale(l,j);S_.pose(galets[k%4],k%2?o.mousse:'#86b85a',M(l[j][0]+n[0]*.78,l[j][1]+n[1]*.8+.05,-.1+.22*Math.sin(k*2),0,k,-n[0]*.8,.66,.24,.72),true);if(k%2)S_.pose(tube([[l[j][0]+n[0]*.62,l[j][1]+n[1]*.7,.42],[l[j][0]+n[0]*.5,l[j][1]+n[1]*.5-.25,.52],[l[j][0]+n[0]*.45,l[j][1]+n[1]*.4-.5-.3*h(k),.5]],u=>.022*(1-u)+.007,['#4f8a45','#8fc05c'],7,4),null,ID)}
  for(let k=0;k<o.n;k++){let j=Math.round((k+.5)/o.n*(l.length-1)),[x,y]=l[j],n=normale(l,j),r=h(k*5+i),L=.4+.62*r,vif=k%3===1;(vif?F:S_).pose(cristal,vif?o.vif:o.cri,vers(V(x+n[0]*.34,y+n[1]*.34,.3),V(n[0]+.5*(h(k)-.5),n[1]+.25,.75),.2+.12*r,L,.2+.12*r,r*6),true)}
  for(let s of [-1,1])for(let k=0;k<4;k++){if(o.racines&&k>1)continue;let vif=k===1;(vif?F:S_).pose(cristal,vif?o.vif:o.cri,M(s*(1.42+.2*k),-.04,.55-.13*k,.15,k,-s*(.12+.2*k),.3-.04*k,.95-.17*k,.3-.04*k),true)}
  if(o.racines){for(let s of [-1,1])for(let k=0;k<3;k++)S_.pose(tube([[s*(1.75+.3*k),-.1,.5-.3*k],[s*(1.38+.12*k),.8,.42-.12*k],[s*(1.22-.1*k),1.75+.1*k,.46],[s*(.62-.25*k),2.42+.12*k,.42-.1*k],[-s*(.15+.2*k),2.62+.16*k,.3]],u=>.19-.13*u+.015*Math.sin(u*30),['#5d3a26','#8d5f3c','#6f8a48'],26,7),null,ID)
   for(let k=0;k<5;k++){let x=-.62+.31*k;S_.pose(tube([[x,2.35,.4],[x+.06,2.1,.45],[x,1.95-.18*h(k),.42]],u=>.04*(1-u)+.008,['#8d5f3c','#5d3a26'],7,5),null,ID)}}
  if(o.torches)for(let s of [-1,1]){S_.pose(fut,'#4a2f22',M(s*1.42,1.32,.62,.35,0,-s*.12,.09,.7,.09));S_.pose(fut,'#c98f45',M(s*1.46,1.62,.72,.35,0,-s*.12,.2,.12,.2));X.push(flamme(s*1.48,1.66,.78,.52,s))}
  if(o.miel)for(let k=0;k<7;k++){let x=-.75+.25*k,y=1.12+1.1*Math.sqrt(1-(x/.98)**2)+.05,L=.16+.32*h(k*3);F.pose(tube([[x,y,.36],[x,y-L*.6,.4],[x,y-L,.4]],u=>.05*(1-.5*u),['#e8871a','#ffc44a'],6,6),null,ID);F.pose(petite,'#ffdc7a',M(x,y-L-.02,.4,0,0,0,.12,.17,.12))}
  medaillon(S_,F,4,0,2.62,.5,.24,o.racines?'#d9a04c':'#e8dcc0',palettes[i][0],i)
 }
 function carriere(S_,F){
  // Guirlande de lanternes et wagonnet rempli de minerai lumineux
  for(let k=0;k<5;k++){let x=-1.1+.55*k,y=2.34-.22*(1-Math.pow(x/1.3,2));S_.pose(boite,'#4b3326',M(x,y-.02,.42,0,0,0,.17,.05,.17));F.pose(boite,'#ffd76a',M(x,y-.13,.42,0,0,0,.12,.17,.12));S_.pose(boite,'#4b3326',M(x,y-.24,.42,0,0,0,.15,.04,.15))}
  S_.pose(tube([[-1.42,2.4,.42],[-.7,2.2,.42],[0,2.14,.42],[.7,2.2,.42],[1.42,2.4,.42]],.018,['#3a2a20'],20,5),null,ID)
  let m=M(2.55,0,1.05,0,-.5);S_.pose(new T.CylinderGeometry(.62,.44,.55,4,1),['#5b6470','#8f9aa6'],m.clone().multiply(M(0,.55,0,0,PI/4,0,1.15,1,.86)),true);for(let q of [-1,1])for(let r of [-1,1])S_.pose(fut,'#3a3f48',m.clone().multiply(M(q*.3,.17,r*.34,PI/2,0,0,.32,.08,.32)));S_.pose(boite,'#b9763f',m.clone().multiply(M(0,.84,0,0,0,0,1.06,.07,.82)))
  for(let k=0;k<9;k++){let v=k%3;(v?S_:F).pose(v===1?galets[k%4]:cristal,v?['#7c7488','#a59db0']:['#4fd8b0','#d8fff0'],m.clone().multiply(M(.3*Math.cos(k*2.4),.88,.2*Math.sin(k*2.4),0,k,.3*Math.cos(k),v===1?.32:.2,v===1?.28:.42,v===1?.3:.2)),true)}
 }
 function tour(S_,F,X){
  let l=contours[6],or='#ffcf5c';S_.pose(tube(bordure(l,.09,.06),.075,[or,'#fff0b0',or],40,8),null,ID);S_.pose(tube(bordure(l,.25,.02),.05,['#33468f','#5f7cc8','#33468f'],40,6),null,ID)
  for(let k=0;k<9;k++){let i=Math.round((.12+.76*k/8)*(l.length-1)),n=normale(l,i);F.pose(losange,k%2?'#fff6d0':'#ffd35e',M(l[i][0]+n[0]*.25,l[i][1]+n[1]*.25,.1,0,0,Math.atan2(-n[0],n[1]),.1,.2,.08))}
  S_.pose(fut,'#26336f',M(0,2.44,.1,PI/2,0,0,.62,.12,.62));S_.pose(new T.TorusGeometry(.3,.04,8,26),or,M(0,2.44,.17));embleme(F,5,M(0,2.44,.2,0,0,0,.5),'#fff8dc','#ffd35e')
  X.push({g:(()=>{let A=atelier();A.pose(new T.TorusGeometry(.62,.016,5,44),'#ffe9a8',ID);for(let k=0;k<6;k++){let a=k*PI/3;A.pose(losange,k%2?'#fff':'#ffd35e',M(.62*Math.cos(a),.62*Math.sin(a),0,0,0,a,k%2?.09:.14))}return A.fin()})(),feu:true,p:[0,2.44,.16],f:(o,e,k)=>{o.rotation.z=tick*.25*(1+k)}})
 }
 // ---------- Assemblage
 const formes=new Map(),liste=[]
 function forger(i){
  if(formes.has(i))return formes.get(i)
  let S_=atelier(),F=atelier(),X=[];if(i<4)batisseurs[i](S_,F,X);else if(i<8)grotte(S_,F,i,X);else if(i===8)carriere(S_,F);else tour(S_,F,X)
  let r={cadre:S_.fin(),feu:F.fin(),toile:toile(contours[forme[i]]),X,sceau:null}
  if(i<4){let A=atelier();A.pose(new T.TorusGeometry(.86,.028,6,54),palettes[i][3],ID);A.pose(new T.TorusGeometry(.7,.016,5,48),palettes[i][2],ID);for(let k=0;k<16;k++){let a=k*PI/8;A.pose(losange,k%2?palettes[i][2]:palettes[i][3],M(.86*Math.cos(a),.86*Math.sin(a),.02,0,0,a,k%2?.08:.15,k%2?.08:.15,.05))}for(let k=0;k<24;k++){let a=k*PI/12;A.pose(boite,palettes[i][2],M(.78*Math.cos(a),.78*Math.sin(a),0,0,0,a,.07,k%3?.018:.05,.02))}let B=atelier();embleme(B,i,M(0,0,.05,0,0,0,.9),palettes[i][3],palettes[i][2]);r.sceau=[A.fin(),B.fin()]}
  formes.set(i,r);return r
 }
 const piece=(p,g,m,ombre)=>{let o=new T.Mesh(g,m);p.add(o);o.castShadow=o.receiveShadow=!!ombre;return o}
 // racine : groupe tourné vers l'arrivant. rec.ouvert() dit si le passage est libre.
 function habiller(racine,i,o={}){
  let f=forger(i),g=group(racine,o.x||0,o.y||0,o.z||0),m=voile(i,o.ouvert&&!o.ouvert()),feu=lueur(),r={i,g,m,feu,o,eveil:0,mobiles:[],p:new T.Vector3(),ici:new T.Vector3()}
  r.voile=piece(g,f.toile,m);r.voile.position.z=o.fond??.02;if(i<8||i===9)piece(g,f.cadre,matiere,!o.petit);else piece(g,f.cadre,matiere,true);piece(g,f.feu,feu)
  for(let x of f.X){let q=piece(g,x.g,x.feu?feu:matiere,!x.feu&&!o.petit);q.position.set(...x.p);if(x.f)r.mobiles.push([q,x.f])}
  if(f.sceau){r.sceau=group(g,0,1.9,.3);r.anneau=piece(r.sceau,f.sceau[0],feu);r.marque=piece(r.sceau,f.sceau[1],feu);r.libre=!!o.ouvert?.();r.sceau.scale.setScalar(r.libre?0:1);m.uniforms.ouvert.value=r.libre?1:0}
  let pm=poussieres(i);r.grains=new T.Points(semis,pm);if(!o.petit)g.add(r.grains)
  if(i<4&&!o.petit){r.sol=piece(g,disque,runes(i));r.sol.position.set(0,.035,2.25);r.sol.scale.setScalar(1.75)}
  liste.push(r);return r
 }
 // Salles des gardiens : les portes noires s'ouvrent maintenant sur le lieu suivant.
 const rondes=toile((()=>{let l=[];for(let k=0;k<=8;k++)l.push([-1.6,2.45*k/8]);for(let k=1;k<30;k++){let a=PI*(1-k/30);l.push([1.6*Math.cos(a),2.45+1.6*Math.sin(a)])}for(let k=8;k>=0;k--)l.push([1.6,2.45*k/8]);return l})()),voilesSalle=[]
 function salle(){
  let q=hall21;if(!q||q.voile130)return;let m=voilesSalle[q.i];if(!m){m=voilesSalle[q.i]=voile(q.i);m.uniforms.doux.value=q.i===3?.5:.72}q.voile130=piece(q.root,rondes,m);q.voile130.position.set(0,0,-4.262);q.voile130.renderOrder=-1
 }
 // Courants ascendants : de vraies colonnes d'air, avec des filets qui montent.
 const vent=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,uniforms:{t:temps},vertexShader:'varying vec2 q;varying float l;void main(){q=uv;vec4 m=modelViewMatrix*vec4(position,1.);l=-m.z;gl_Position=projectionMatrix*m;}',
  fragmentShader:TRONC.replace('uniform','uniform').replace(/ vec2 par[^\n]*\n| vec2 P,s;\n/g,'').replace(/ float pts[^\n]*\n/,'').replace(/^/,'uniform float t;varying vec2 q;varying float l;')+`void main(){float x=q.x*6.2832,y=q.y*12.;float f=0.;for(int k=0;k<3;k++){float K=float(k),z=x*(1.+K)-y*(.55+.12*K)+t*(1.6+.5*K)+K*2.1;f+=pow(.5+.5*sin(z),26.-6.*K)*(.45+.55*br(vec2(x*2.+K*7.,y*.5-t*2.2)));}
   float a=(f*.75+.1*br(vec2(x*3.,y*.8-t*3.)))*smoothstep(0.,.12,q.y)*smoothstep(1.,.62,q.y)*smoothstep(1.2,5.,l);gl_FragColor=vec4(mix(vec3(.25,.75,.85),vec3(.9,1.,1.),clamp(f,0.,1.)),min(.55,a*.6));
   #include <colorspace_fragment>
  }`}),colonnes=[new T.CylinderGeometry(2.5,1.75,12,40,1,true).translate(0,6,0),new T.CylinderGeometry(1.5,1.1,12,30,1,true).translate(0,6,0)]
 for(let [,,g] of winds18)for(let k=0;k<3;k++){let o=g.children[k];o.geometry.dispose();if(k<2){o.geometry=colonnes[k];o.material=vent}else{o.geometry=new T.TorusGeometry(2.5,.035,5,60).rotateX(PI/2).translate(0,11.6,0);o.material=new T.MeshBasicMaterial({color:'#dffcff',transparent:true,opacity:.5,depthWrite:false})}o.castShadow=o.receiveShadow=false}
 // ---------- Vie des portails
 const doux=(a,b,dt,v)=>a+(b-a)*(1-Math.exp(-dt*v))
 function vivre(dt){
  temps.value=tick%3600;brume.value=run17||room>=0?0:haze.density;hauteur.value=R.domElement.height
  salle();if(hall21?.voile130){let u=voilesSalle[hall21.i].uniforms;u.ouvert.value=doux(u.ouvert.value,hall21.whirl.visible?1:0,dt,2);u.eveil.value=hall21.whirl.visible?clamp(1.3-dist(pos.x,pos.z,0,-3)/4,0,1):0}
  let nuit=clamp(1-(sun.intensity-.32)/1.84,0,1)
  for(let r of liste){
   let {o}=r;if(o.petit?!run17:room>=0||battle)continue
   r.g.getWorldPosition(r.p);let ou=o.petit?run17.actor.position:pos,d=o.petit?dist(r.p.x,r.p.z,ou.x,ou.z)*1.6:dist(r.p.x,r.p.z,ou.x,ou.z)
   let pres=d<34;r.grains.visible=pres&&opts.fx!==false;if(r.sol)r.sol.visible=pres;if(d>70)continue
   let e=r.traverse?1:clamp((r.i<4?6.5:4.5)-d,0,2.5)/2.5;r.eveil=doux(r.eveil,e,dt,2.6)
   let u=r.m.uniforms,k=r.eveil;u.eveil.value=k;r.grains.material.uniforms.eveil.value=k;r.grains.material.uniforms.force.value=.75+.6*k+.5*nuit
   r.g.worldToLocal(r.ici.copy(ou));u.heros.value.set(clamp(r.ici.x,-1.6,1.6),1)
   r.feu.color.setScalar(1.02+.1*Math.sin(tick*1.9+r.i)+.3*k)
   if(r.sol){r.sol.material.uniforms.eveil.value=k;r.sol.material.uniforms.nuit.value=nuit}
   for(let [q,f] of r.mobiles)f(q,dt,k)
   if(r.sceau){let l=o.ouvert?.()?1:0;u.ouvert.value=doux(u.ouvert.value,l,dt,1.4);let z=doux(r.sceau.scale.x,l?0:1+.05*Math.sin(tick*1.7)+.08*k,dt,3);r.sceau.scale.setScalar(z);r.sceau.visible=z>.02;r.anneau.rotation.z=-tick*(.25+.5*k)+(l?tick*2:0);r.marque.rotation.y=.32*Math.sin(tick*.9)}
  }
 }
 // ---------- Traversées : l'écran se ferme et se rouvre avec la matière du lieu.
 const film=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{f:{value:0},sens:{value:0},t:{value:0},genre:{value:0},a:{value:1.6},c0:{value:new T.Color()},c1:{value:new T.Color()},c2:{value:new T.Color()},c3:{value:new T.Color()}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy*2.,0.,1.);}',
  fragmentShader:`varying vec2 q;uniform float f,sens,t,a,genre;uniform vec3 c0,c1,c2,c3;
  vec2 h22(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
  float h2(vec2 n){return h22(n).x;}
  float br(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  vec2 vd;
  vec4 vor(vec2 x){vec2 n=floor(x),o=fract(x),id=vec2(0.);float A=9.,B=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),r=g+h22(n+g)*.8+.1-o;float d=dot(r,r);if(d<A){B=A;A=d;id=n+g;vd=r;}else if(d<B)B=d;}return vec4(sqrt(A),sqrt(B)-sqrt(A),h22(id));}
  void main(){
   vec2 p=(q-.5)*vec2(a,1.);float R=length(vec2(a,1.))*.5,r=length(p)/R,z=atan(p.y,p.x),s,b=.05;vec3 c;float cote=1.-r;
   if(genre<.5){vec4 v=vor(p*7.+vec2(0.,-t*.5)),w=vor(p*3.2-vec2(0.,t*.3));s=cote*.72+.28*w.x;c=mix(c0,c1,.55*(1.-r)+.45*br(p*3.+t*.3));c+=c2*.55*smoothstep(.34,.1,w.x)*w.z+c3*.8*smoothstep(.1+.1*v.z,.02,v.x)*step(.55,v.w);b=.09;}
   else if(genre<1.5){vec2 e=p*4.4+p/(length(p)+.05)*1.3;vec4 v=vor(e+br(p*5.)*.35);vec2 g1=vd;vec4 w=vor(p*9.);vec2 g2=vd;s=cote*.6+.27*v.z+.13*w.z;float o=dot(g1,vec2(cos(v.w*6.28),sin(v.w*6.28)));c=mix(c0*1.3,c2,clamp(.38+.55*o+.22*v.z+.25*(r-.4),0.,1.));c=mix(c,c3,.28*max(0.,dot(g2,vec2(.6,.8)))+.55*smoothstep(.045,0.,v.y)+.35*smoothstep(.55,1.05,r));float n=abs(sin(z*3.+t*.1));c+=c3*.12*pow(n,30.);c+=c3*smoothstep(.05,0.,w.x)*step(.7,w.z)*(.6+.4*sin(t*7.+w.w*20.));b=.05;}
   else if(genre<2.5){float y=mix(q.y,1.-q.y,sens),o=.045*sin(p.x*7.+t*5.)+.03*sin(p.x*15.-t*7.)+.05*br(vec2(p.x*4.,t*2.));s=y*.86+.07+o;vec2 m=p+vec2(br(p*3.+t*.6),br(p*3.+7.-t*.5))*.3;float e=pow(max(0.,1.-vor(m*4.+vec2(t*.3,-t*.8)).y),7.)*.7+pow(max(0.,1.-vor(m*7.-vec2(t*.4,t*.9)).y),9.)*.4;c=mix(c1*1.1,c0*.9,y)+c2*.5*e*(1.15-.6*y);vec4 v=vor(p*6.+vec2(0.,-t*2.));c+=c3*.8*smoothstep(.05,.0,length(vd-vec2(.05*v.z)*-1.)-.0)*step(.5,v.w)*.4;c+=c3*.55*smoothstep(.05,0.,abs(v.x-.16*v.z-.06))*step(.5,v.w);b=.06;}
   else if(genre<3.5){float g=pow(.5+.5*cos(z*12.+t*1.1),2.);float o=r*.8+.2*(1.-g);s=mix(o,1.-o,sens);c=mix(c2,c1,clamp(r*1.1,0.,1.))+c3*.55*exp(-r*3.)+c2*.35*g*(1.-r);b=.1;}
   else if(genre<4.5){vec4 v=vor(p*4.2+br(p*7.)*.12);vec2 g1=vd;s=cote*.6+.4*v.z;float o=dot(g1,vec2(-.5,.85)),k=.45+.4*v.w-.75*o;c=mix(c0*.4,c1*.85,clamp(k,0.,1.))*(.6+.4*br(p*22.))*(.4+.6*smoothstep(0.,.07,v.y));c+=c2*.16*smoothstep(.09,.0,v.y)*smoothstep(.0,.05,v.y);vec4 w=vor(p*6.+5.);float A=w.w*3.1416;vec2 g=mat2(cos(A),sin(A),-sin(A),cos(A))*vd;float d=abs(g.x)*3.1+abs(g.y)*1.35,q2=step(.62,w.z);c=mix(c,mix(c2*.75,c3,step(g.x,0.)*.6+.25*step(0.,g.y)),q2*smoothstep(.36,.34,d));c+=c2*.35*q2*exp(-d*3.2)*(.7+.3*sin(t*5.+w.w*9.));b=.035;}
   else if(genre<5.5){s=cote+.05*sin(z*9.+t*3.)+.05*br(p*6.);vec4 v=vor(p*4.+vec2(sin(t)*.2,-t*.35));c=mix(c0*.45,c1*.5,br(p*3.))+c2*(smoothstep(.16,0.,v.x)*.9+.16*smoothstep(.34,.05,v.x))*step(.4,v.z);c+=c3*smoothstep(.05,.0,v.x)*step(.4,v.z);b=.16;}
   else{float e=length(p)/R*(1.+.42*pow(abs(cos(z*2.5+1.5708+t*.5)),1.6));s=1.-e/1.42;vec4 v=vor(p*8.);float et=.012/(abs(vd.x*vd.y)*30.+.02)*smoothstep(.42,.0,v.x);vec4 v2=vor(p*17.+3.);c=mix(c1*.7,c0*.7,q.y)+mix(c3,c2,v.w)*et*step(.6,v.z)*(.6+.4*sin(t*4.+v.w*20.))*1.7+c3*.5*smoothstep(.1,.03,v2.x)*step(.55,v2.z)+c1*.5*pow(br(p*2.5+t*.1),3.);b=.05;}
   float e=f*1.3-.12-s;float al=smoothstep(0.,.012,e);if(f>.995)al=1.;float l=exp(-max(0.,e)/b),h=exp(min(0.,e)/(b*1.2))*(1.-al)*.55*smoothstep(0.,.1,f)*smoothstep(1.,.9,f);
   c+=(c2+c3*.6)*l*.9*(1.-smoothstep(.9,1.,f));al=max(al,h);if(al<.004)discard;gl_FragColor=vec4(mix(c2*1.1,c,smoothstep(0.,.012,e)),al);
   #include <colorspace_fragment>
  }`})
 const ecran=new T.Scene(),face=new T.Mesh(new T.PlaneGeometry(1,1),film),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);face.frustumCulled=false;ecran.add(face)
 let scene_=null,avant=0
 const calme=()=>opts.fx===false||opts.mouvement===false||matchMedia('(prefers-reduced-motion: reduce)').matches||!lumiere110.etat.pret
 function sonner(g,quoi){try{if(typeof sons99!=='undefined'&&sons99.passage)return sons99.passage(g,quoi)}catch(e){console.warn(e)}quoi==='entre'?note([196,392,262,330,165,147,440][g]||220,.6,.045,[392,784,523,660,330,294,880][g]||440):note([392,784,523,660,330,294,880][g]||440,.5,.04,[294,587,392,494,247,220,660][g]||330)}
 function teindre(i){let u=film.uniforms;u.genre.value=genre(i);palettes[i].forEach((k,n)=>u['c'+n].value.set(k))}
 const mer=['#0b3f63','#1c86b4','#7fe6ff','#ffffff']
 // Ferme l'écran, exécute l'action, puis rouvre. Sans effets, l'action part tout de suite.
 function fermer(i,action,o={}){
  if(scene_&&!scene_.fait)return
  if(calme()){fondu110();return action()}
  teindre(i);if(o.mer)mer.forEach((k,n)=>film.uniforms['c'+n].value.set(k));keys={};target=null
  let s=scene_={i,t:0,sens:0,duree:o.duree||.6,retard:o.retard||0,action,rec:o.rec,fait:false,images:0};sonner(film.uniforms.genre.value,'entre')
  // Filet de sécurité : si l'image ne tourne pas, le passage se fait quand même.
  s.secours=setTimeout(()=>agir(s),2600+1e3*s.retard);return s
 }
 function agir(s){
  if(s.fait)return;s.fait=true;clearTimeout(s.secours);if(s.rec)s.rec.traverse=false;keys={}
  try{s.action?.()}catch(e){console.warn(e)}
  if(scene_===s)lever(s.i,s)
 }
 function lever(i,s){scene_={i,t:0,sens:1,duree:.85,fait:true,images:0};film.uniforms.t.value=s?film.uniforms.t.value:0;sonner(film.uniforms.genre.value,'sort')}
 // Appelé quand on change déjà de lieu : l'écran part fermé et se rouvre.
 function ouvrir(i,o={}){if(calme())return fondu110();if(scene_&&!scene_.sens)return;teindre(i);if(o.mer)mer.forEach((k,n)=>film.uniforms['c'+n].value.set(k));lever(i)}
 // Traversée complète : le héros avance, la caméra plonge dans le voile.
 function traverser(rec,action){
  if(scene_&&!scene_.fait)return
  if(!rec||calme()||!first||!tp)return fermer(rec?rec.i:4,action)
  rec.traverse=true;let s=fermer(rec.i,action,{rec,duree:.62,retard:.42});if(s){s.dep=eye.position.clone();rec.g.getWorldPosition(rec.p);let a=Math.atan2(rec.p.x-pos.x,rec.p.z-pos.z);hero.rotation.y=a}
 }
 const cible=new T.Vector3(),place=new T.Vector3(),mat=new T.Matrix4(),quat=new T.Quaternion(),haut=new T.Vector3(0,1,0),camera0=globalThis.camFilm110
 globalThis.camFilm110=()=>{
  camera0?.();let s=scene_;if(!s?.rec||s.fait||room>=0)return
  // Le héros n'avance qu'à l'image : sa vraie place est rendue juste après le dessin.
  place.copy(hero.position);s.deplace=true;let av=Math.min(1.6,s.t*1.9);hero.position.x+=av*Math.sin(hero.rotation.y);hero.position.z+=av*Math.cos(hero.rotation.y);hero.updateMatrixWorld(true)
  let u=clamp(s.t/(s.retard+s.duree),0,1),k=u*u*(3-2*u),g=s.rec.g,y=s.rec.i<4?1.85:s.rec.i===9?1.1:1.3
  g.localToWorld(cible.set(0,y,-1.5));mat.lookAt(eye.position,cible,haut);quat.setFromRotationMatrix(mat);eye.quaternion.slerp(quat,Math.min(1,k*1.5))
  g.localToWorld(cible.set(0,y,.75));eye.position.lerp(cible,k*.92);eye.fov+=16*k;lumiere110.trou.value[3]=0;if(eye.position.distanceTo(hero.position)<1.5)hero.visible=false
 }
 function dessiner(){
  let s=scene_,n=performance.now(),dt=Math.min(.05,(n-avant)/1000);avant=n;if(!s)return
  let u=film.uniforms;u.a.value=innerWidth/innerHeight;u.t.value+=dt;s.images++
  if(!s.sens){s.t+=dt;let k=clamp((s.t-s.retard)/s.duree,0,1);u.f.value=k*k*(3-2*k);u.sens.value=0
   if(s.rec){stride(hero,dt,4);if(s.deplace){hero.position.copy(place);s.deplace=false}}
   if(k>=1&&!s.lance){s.lance=true;setTimeout(()=>agir(s),0)}
  }else{if(tenue)s.images=0;if(s.images>3)s.t+=dt;let k=clamp(s.t/s.duree,0,1);u.f.value=1-(1-Math.pow(1-k,2.2));u.sens.value=1;if(k>=1){scene_=null;return}}
  if(u.f.value<=0)return
  let auto=R.autoClear,om=R.shadowMap.autoUpdate;R.autoClear=false;R.shadowMap.autoUpdate=false;R.setRenderTarget(null);R.render(ecran,oeil);R.autoClear=auto;R.shadowMap.autoUpdate=om
 }
 // Première visite d'un lieu : l'écran reste fermé, mais animé, le temps que la carte graphique prépare le décor.
 const prets=new WeakSet([world]);let tenue=null
 function retenir(R,sc,cam){
  let racine=sc===scene?room>=0?indoor:world:sc,d=$('fondu110');if(!racine||prets.has(racine)||!lumiere110.etat.pret){if(tenue){tenue=null;if(d)d.style.animationPlayState=''}return false}
  if(tenue?.racine!==racine)tenue={racine,pret:lumiere110.preparerLieu(R,racine,sc,cam)}
  let pret=tenue.pret();if(d)d.style.animationPlayState=pret?'':'paused'
  if(pret){prets.add(racine);tenue=null;return false}
  return true
 }
 const rendre0=lumiere110.rendre;lumiere110.rendre=function(...a){if(!retenir(...a))rendre0.apply(this,a);dessiner()}
 // Pendant la fermeture, les commandes attendent.
 for(let e of ['keydown','pointerdown','click'])window.addEventListener(e,v=>{if(scene_&&!scene_.fait&&!/^F\d+$/.test(v.key||'')){v.stopImmediatePropagation();v.preventDefault()}},true)
 try{R.compile(ecran,oeil)}catch(e){console.warn(e)}
 // ---------- Mise en place
 const parPorte={}
 for(let g of gates20)parPorte[g.i]=habiller(g.root,g.i,{ouvert:()=>!!unlocked17(g.i)})
 const petit=g=>habiller(g.root,g.i,{petit:true,ouvert:()=>true})
 for(let j of [11,12])parPorte['s'+j]=habiller(fronts[j],j===11?4:5,{z:2.62,fond:.05})
 for(let a of monde72.arches)parPorte['f'+a.i]=a.portail130=habiller(a.g,6+a.i,{fond:.02})
 {let g=items.find(q=>q.fn&&q.label==='Carrière des lucioles')?.obj;if(g)parPorte.mine=habiller(g,8,{z:1.46,fond:.01})}
 parPorte.tour=habiller(world,9,{x:tour106.entree.x,y:groundY(tour106.entree.x,tour106.entree.z-2.75)+.48,z:tour106.entree.z-2.75+1.7,fond:.01})
 const entrer=(q,rec)=>{if(!q||!rec)return;let f=q.fn;q.fn=()=>{if(room>=0||battle||flight18||!$('veil').hidden)return f();traverser(rec,f)}}
 entrer(items[11],parPorte.s11);entrer(items[12],parPorte.s12)
 for(let a of monde72.arches)entrer(a.item,a.portail130)
 // La carrière ne se traverse pas comme un portail : on y descend en wagonnet (jeu/wagonnet.js).
 boucles99.push(vivre)
 return {habiller,petit,dessiner,retenir,get tenue(){return !!tenue},traverser,fermer,ouvrir,liste,parPorte,palettes,
  sanctuaire(i,action){let r=parPorte[i];r&&room<0&&dist(pos.x,pos.z,r.p.x,r.p.z)<9?traverser(r,action):fermer(i,action)},
  // Lieu quitté ou rejoint, d'après le numéro de la pièce.
  lieu(n){ouvrir(n>=13?n-13:n===12?5:n===11&&monde72.porte?6+monde72.porte.i:4)},
  // En sortant, la caméra se place face au passage : dans l'autre sens, elle finirait derrière le voile et cacherait le héros.
  devant(k){let r=parPorte[k];if(!r)return;r.g.getWorldPosition(r.p);let x=pos.x-r.p.x,z=pos.z-r.p.z;if(Math.hypot(x,z)<9)yaw=Math.atan2(x,z)},
  film:film.uniforms,get scene(){return scene_},get actif(){return !!scene_}}
})()
