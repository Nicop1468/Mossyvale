// Flammes vivantes : langues peintes qui montent, se tordent et lâchent des étincelles.
// Une seule matière et un simple plan tourné vers l'œil pour tous les feux du jeu.
const flammes141=(()=>{
 const T=THREE,forme=new T.PlaneGeometry(1.7,1.9).translate(0,.55,0),temps={value:0};forme.computeBoundingSphere()
 const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,premultipliedAlpha:true,uniforms:{temps,graine:{value:0}},vertexShader:`varying vec2 p;
  void main(){
   mat4 M=modelMatrix;
   #ifdef USE_INSTANCING
   M=modelMatrix*instanceMatrix;
   #endif
   p=position.xy;float l=length(M[0].xyz),h=length(M[1].xyz);
   // Le plan suit le regard, mais la flamme garde l'inclinaison de son support.
   vec3 haut=normalize(mix(M[1].xyz/max(h,.0001),vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),.3)),d=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
   d=normalize(d-haut*dot(d,haut));
   vec4 q=viewMatrix*vec4(M[3].xyz+d*p.x*l+haut*p.y*h,1.);q.z+=.12*l;gl_Position=projectionMatrix*q;
  }`,fragmentShader:`varying vec2 p;uniform float temps,graine;
  float hz(vec2 q){return fract(sin(dot(q,vec2(41.31,289.17)))*4517.53);}
  float br(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hz(i),hz(i+vec2(1.,0.)),f.x),mix(hz(i+vec2(0.,1.)),hz(i+vec2(1.,1.)),f.x),f.y);}
  float langue(vec2 q,float h,float l){float y=clamp(q.y/h,0.,1.);return l*smoothstep(-.07,.2*h,q.y)*pow(1.-y,.72)*(1.+.25*y)-abs(q.x);}
  void main(){
   float t=temps+graine*37.,y=max(p.y,0.),b1=br(vec2(p.x*2.6+graine*9.,p.y*2.3-t*2.1))-.5,b2=br(vec2(p.x*6.5-graine*5.,p.y*4.6-t*3.7))-.5;
   vec2 q=p;q.x+=b1*.62*y+b2*.2*y+.05*sin(t*2.3)*y;
   float d=langue(q,.92+.13*sin(t*3.1)+.09*sin(t*7.3),.25);
   d=max(d,langue(q-vec2(-.15-.05*y,0.),.52+.12*sin(t*4.3+1.),.15));
   d=max(d,langue(q-vec2(.16+.05*y,0.),.58+.13*sin(t*3.7+2.6),.15));
   float e=d/.25+b2*.22-.3*y,k=smoothstep(0.,.045,d);
   vec3 c=mix(vec3(1.1,.19,.03),vec3(1.28,.43,.045),smoothstep(.04,.2,e));c=mix(c,vec3(1.36,.8,.11),smoothstep(.3,.42,e));c=mix(c,vec3(1.45,1.24,.55),smoothstep(.6,.74,e));
   for(int i=0;i<5;i++){float n=float(i),a=t*(.42+.07*n)+n*.37,v=fract(a),s=hz(vec2(n,floor(a)));vec2 o=vec2((s-.5)*.3+(.1+.16*v)*sin(v*6.+s*9.),.35+v*.95);float g=smoothstep(1.,.35,length(p-o)/(.026*(1.-v*.75)))*(1.-v*v);c=mix(c,vec3(1.4,.6,.12),g*(1.-k));k=max(k,g);}
   gl_FragColor=vec4(c,1.);
   #include <colorspace_fragment>
   vec2 r=vec2(p.x/.85,(p.y-.38)/.76);float aura=max(0.,1.-dot(r,r));aura*=aura*smoothstep(-.12,.35,p.y)*(.34+.04*sin(t*9.)+.03*sin(t*5.3));
   gl_FragColor=vec4(gl_FragColor.rgb*k+vec3(1.,.5,.16)*aura*(1.-k),k);
  }`})
 let n=0
 function avantDessin(){matiere.uniforms.graine.value=this.userData.graine;matiere.uniformsNeedUpdate=true;if(typeof opts==='undefined'||opts.fx!==false)temps.value=performance.now()/1000%3600}
 // La base est posée en (x,y,z) ; t est la hauteur, l la largeur si elle diffère.
 function creer(p,x,y,z,t,l=t){let o=new T.Mesh(forme,matiere);o.position.set(x,y,z);o.scale.set(l,t,l);o.userData.graine=(++n*.618)%1;o.onBeforeRender=avantDessin;o.raycast=()=>{};o.renderOrder=1;p.add(o);return o}
 return {creer,matiere,forme}
})()
