// Musiques et cris de Mossyvale. Tout est synthétisé dans le navigateur, sans fichier audio.
const sons99=(()=>{
 // Mélodies en degrés de la gamme, une croche par signe : « . » silence, « - » note tenue, 8 mesures.
 // m et a : première partie et ses accords. m2 et a2 : seconde partie. n : niveau, réglé pour que tous les airs sonnent aussi fort.
 const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],LYD=[0,2,4,6,7,9,11],ORI=[0,1,4,5,7,8,10],HAR=[0,2,3,5,7,8,11]
 const themes={
  village:{n:0.9,t:104,r:67,g:MAJ,a:[0,3,5,4,0,3,4,0],v:'flute',w:'pince',f:'balade',p:.5,m:'4 . 2 4 7 - 6 4 5 - 4 2 4 - - . 2 . 4 5 4 - 2 1 1 - 2 - 1 - - . 4 . 2 4 7 - 8 9 10 - 9 7 5 - - . 5 . 4 2 4 - 2 1 0 - - - . . . .',a2:[3,4,2,5,3,4,0,0],m2:'5 . 7 . 10 - 9 7 8 . 6 . 4 - . 6 4 . 6 . 9 - 8 6 7 . 5 . 2 - . . 3 . 5 7 10 - 9 10 11 - 9 8 6 . 4 . 7 - - 4 2 - 4 - 0 - - - . . . .'},
  foret:{n:0.85,t:84,r:62,g:DOR,a:[0,3,0,6,0,3,4,0],v:'flute',w:'marimba',f:'calme',p:.7,m:'0 - 2 - 4 - 3 2 3 - - - 5 - 3 - 4 - 2 - 0 - -1 0 1 - - - - . . . 0 - 2 - 4 - 6 4 5 - 7 - 5 - 3 - 4 - 3 1 2 - 1 - 0 - - - - . . .',a2:[3,0,6,2,3,0,4,0],m2:'3 - 5 - 7 - 5 3 4 - 2 - 0 - - . 1 - 3 - 6 - 3 1 2 - - - . . 4 5 7 - 5 - 3 - 5 7 9 - 7 - 4 - 2 . 1 - 4 - 6 - 4 1 0 - - - - . . .'},
  givre:{n:1.9,t:78,r:69,g:LYD,a:[0,1,0,4,5,3,1,0],v:'cloche',w:'cloche',f:'calme',p:.8,m:'7 . . 4 . . 2 . 8 . . 5 . . 3 . 7 . . 9 . . 11 . 8 - - - . . . . 9 . . 7 . . 5 . 7 . . 5 . . 3 . 5 . . 8 . . 6 . 7 - - - . . . .',a2:[5,4,5,1,5,4,1,0],m2:'9 . . 7 . . 5 . 8 . . 6 . . 4 . 7 . . 9 . . 12 . 10 - - - . . . . 12 . . 9 . . 7 . 11 . . 8 . . 6 . 5 . . 3 . . 8 . 7 - - - . . . .'},
  port:{n:1.6,t:116,r:60,g:MAJ,a:[0,0,3,0,4,3,0,4],v:'marimba',w:'pince',f:'soleil',p:.35,m:'4 . 4 5 . 4 2 . 0 . 2 . 4 - - . 5 . 5 7 . 5 3 . 4 - 2 - 0 - - . 6 . 6 8 . 6 4 . 5 . 7 . 5 3 . . 4 . 2 4 . 2 1 0 1 - - - . . . .',a2:[5,3,0,4,5,3,4,0],m2:'7 . 7 9 . 7 5 . 5 . 3 . 5 - - . 4 . 4 7 . 4 2 . 1 . 4 . 6 - - . 9 . 9 7 . 5 7 . 10 . 7 . 5 - 3 . 4 6 . 8 . 6 4 . 7 - - - . . . .'},
  ruines:{n:1.9,t:92,r:64,g:ORI,a:[0,1,0,6,0,1,6,0],v:'pince',w:'pince',f:'desert',p:.5,m:'0 - 1 2 1 - 0 . 1 - 2 3 2 - 1 . 2 - 3 4 3 2 1 2 6 - 4 - 3 - - . 7 - 6 4 5 - 4 . 3 - 4 3 2 - 1 . 1 2 1 -1 1 - - . 0 - - - . . . .',a2:[3,3,0,0,1,6,1,0],m2:'3 - 5 4 3 - 5 . 7 - 5 . 3 - - . 4 - 2 1 0 - 2 . 4 5 4 2 4 - - . 5 - 3 2 1 - 3 . 6 - 8 6 3 - 1 . 1 2 3 5 3 - 1 . 0 - - - . . . .'},
  nuit:{n:1.6,t:66,r:65,g:MAJ,a:[0,5,3,4,0,5,1,0],v:'cloche',w:'pince',f:'calme',p:1,m:'4 - - - 2 - 4 - 7 - - - 5 - - - 5 - - 4 3 - - - 4 - - - . . . . 2 - - - 4 - 7 - 9 - - - 7 - - - 8 - - 5 3 - - - 4 - - - . . . .',a2:[3,0,1,4,3,0,4,0],m2:'5 - - - 7 - - - 4 - - - . . 2 - 3 - - - 5 - - - 1 - - - . . 4 - 5 - - - 10 - - - 9 - - 7 4 - - - 8 - - 6 4 - - - 7 - - - - - . .'},
  maison:{n:1.7,t:88,r:60,g:MAJ,a:[0,5,1,4,0,5,3,0],v:'cloche',w:'marimba',f:'calme',p:.5,m:'2 . 4 . 7 . 6 . 5 . 4 . 2 . . . 3 . 5 . 8 . 7 . 6 . 4 . 1 . . . 2 . 4 . 7 . 9 . 7 . 5 . 4 . . . 5 . 3 . 5 . 6 . 7 - - - . . . .',a2:[3,4,2,5,1,4,0,0],m2:'5 . 7 . 10 . 7 . 8 . 6 . 4 . . . 6 . 4 . 9 . 6 . 7 . 5 . 2 . . . 3 . 5 . 8 . 5 . 6 . 4 . 1 . 4 . 2 . 4 . 7 - - - . . . . . . . .'},
  grotte:{n:1.6,t:62,r:60,g:MIN,a:[0,0,5,6,0,0,3,0],v:'cloche',w:'marimba',f:'vide',p:1,m:'7 . . . . . 4 . . . . . 3 . . . 5 . . . . . 7 . 6 . . . . . . . 7 . . . . . 9 . . . . . 9 . . . 7 . . . 5 . 3 . 4 - - - . . . .',a2:[5,5,3,3,6,6,4,0],m2:'7 . . . . . 5 . . . . . 9 . . . 10 . . . . . 7 . . . . . 5 . . . 8 . . . . . 6 . . . . . 10 . . . 8 . . . 6 . . . 7 - - - . . . .'},
  combat:{n:1.3,t:148,r:57,g:MIN,a:[0,0,5,6,0,0,3,4],v:'cuivre',w:'pince',f:'combat',p:.25,m:'0 . 0 2 . 4 . 2 3 2 0 . -1 . 0 . 5 . 5 4 . 2 . 4 6 . 5 . 4 . 3 . 7 . 7 6 . 4 . 2 4 3 2 . 0 . 2 . 3 . 5 . 7 . 5 . 4 . 6 . 8 . . .',a2:[3,3,0,0,5,6,4,4],m2:'7 . 5 . 3 . 5 7 10 . 10 9 7 . 5 . 4 . 2 . 0 . 2 4 7 . 7 6 4 . 2 . 9 . 7 . 5 . 7 9 10 . 8 . 6 . 8 10 11 - - 10 8 . 6 . 8 . 6 . 4 . . .'},
  gardien:{n:1.3,t:138,r:62,g:HAR,a:[0,5,3,4,0,5,1,4],v:'cuivre',w:'marimba',f:'combat',p:.6,m:'7 - - 6 7 - 4 - 5 - - 4 2 - 0 - 3 - 4 5 7 - 5 - 4 - - - 6 - - - 7 - - 8 9 - 7 - 9 - - 8 7 - 5 - 8 7 5 3 1 - 3 - 4 - 6 - 8 - - -',a2:[3,3,0,0,5,1,4,4],m2:'10 - - 9 10 - 7 - 5 - - 4 3 - 5 - 7 - - 6 7 - 4 - 2 - - 1 0 - 2 - 5 - 7 - 9 - 7 5 8 - 7 - 5 - 3 1 4 - 6 - 8 - 10 8 11 - - - 6 - 4 -'},
  // Un air à soi pour chaque sorte de lieu.
  soin:{n:1.7,t:80,r:65,g:MAJ,a:[0,4,5,3,0,4,3,0],v:'cloche',w:'pince',f:'calme',p:.8,m:'2 - 4 - 7 - 4 - 6 - 4 - 1 - - . 7 - 5 - 2 - 5 - 3 - 5 - 7 - - . 9 - 7 - 4 - 7 - 8 - 6 - 4 - - . 5 - 3 - 7 - 5 - 4 - - - . . . .',a2:[3,4,2,5,3,4,0,0],m2:'10 - 7 - 5 - 7 - 8 - 6 - 4 - - . 6 - 4 - 9 - 6 - 7 - 5 - 2 - - . 5 - 7 - 10 - 9 - 8 - 6 - 8 - 6 4 7 - - - 4 - 2 - 0 - - - . . . .'},
  boutique:{n:1.7,t:112,r:65,g:MAJ,a:[0,5,1,4,0,5,4,0],v:'pince',w:'marimba',f:'balade',p:.35,m:'4 . 2 4 7 . 4 . 5 . 7 5 2 . . . 3 . 1 3 5 . 8 . 6 . 4 3 1 . . . 4 . 7 4 9 . 7 . 7 . 5 7 9 . . . 8 . 6 4 6 . 8 . 7 . 4 . 0 . . .',a2:[3,0,3,0,1,5,1,4],m2:'5 . 3 5 7 . 5 . 4 . 2 4 0 . . . 7 . 5 7 10 . 7 . 9 . 7 4 2 . . . 3 . 5 8 5 . 3 . 2 . 5 7 5 . . . 3 . 5 . 8 . 5 . 6 . 8 . 4 . . .'},
  savoir:{n:1.9,t:72,r:62,g:LYD,a:[0,1,0,5,0,1,4,0],v:'cloche',w:'marimba',f:'calme',p:.7,m:'4 . 6 . 7 . . . 5 . 3 . 8 . . . 7 . 6 . 4 . 2 . 5 . . . 2 . . . 4 . 6 . 9 . . . 10 . 8 . 5 . . . 8 . 6 . 4 . 1 . 2 - - - . . . .',a2:[5,4,1,0,5,4,1,4],m2:'7 . 5 . 9 . . . 8 . 6 . 4 . . . 3 . 5 . 8 . . . 7 . 4 . 2 . . . 9 . 7 . 5 . . . 6 . 8 . 11 . . . 10 . 8 . 5 . 3 . 4 - - - . . . .'},
  arene:{n:1.7,t:120,r:60,g:MAJ,a:[0,0,3,4,0,5,4,0],v:'cuivre',w:'pince',f:'marche',p:.4,m:'0 . 0 . 4 - 2 4 7 - 4 - 2 - . . 5 . 5 . 7 - 5 3 4 - 6 - 8 - . . 7 . 7 . 4 - 7 9 9 - 7 - 5 - . . 8 . 6 . 4 - 6 8 7 - - - . . . .',a2:[3,3,0,0,1,1,4,4],m2:'10 - 7 . 5 - 7 . 3 - 5 . 7 - . . 9 - 7 . 4 - 7 . 2 - 4 . 7 - . . 8 - 5 . 3 - 5 . 5 - 3 . 1 - . . 4 . 6 . 8 . 6 . 8 - - - 6 - 4 -'},
  sanctuaire:{n:.8,t:70,r:57,g:HAR,a:[0,3,0,4,5,3,4,0],v:'flute',w:'cloche',f:'vide',p:1.1,m:'0 - - 2 4 - - - 3 - - 5 3 - - - 4 - - 2 0 - - - 1 - - - -1 - - - 5 - - 7 9 - - - 7 - - 5 3 - - - 4 - - 6 4 - 1 - 0 - - - - - . .',a2:[5,0,3,0,5,3,4,4],m2:'9 - - - 7 - 5 - 4 - - - 7 - - - 10 - - - 7 - 5 - 4 - - - 2 - - - 5 - - - 9 - 7 - 5 - - - 3 - - - 6 - - - 8 - - - 4 - - - . . . .'},
  mine:{n:1.6,t:96,r:57,g:DOR,a:[0,0,3,0,6,3,4,0],v:'marimba',w:'pince',f:'mine',p:.5,m:'0 . 2 . 4 . . 3 2 . 0 . -3 . . . 3 . 5 . 7 . . 5 4 . 2 . 0 . . . 6 . 8 . 3 . . 1 5 . 3 . 0 . . . 4 . 6 . 8 . 6 . 7 . . . 0 . . .',a2:[2,6,3,0,2,6,4,0],m2:'6 . 4 . 2 . 4 . 3 . 1 . 6 . . . 5 . 7 . 10 . 7 . 9 . 7 . 4 . . . 2 . 4 . 6 . 9 . 8 . 6 . 3 . . . 4 . . 6 8 . . 6 7 . . . . . . .'},
  large:{n:.78,t:96,r:62,g:MAJ,a:[0,4,5,3,0,4,3,4],v:'flute',w:'pince',f:'balade',p:.7,m:'0 - 4 - 7 - - 8 6 - 4 - 1 - - . 7 - 5 - 9 - - 10 10 - 7 - 5 - - . 11 - 9 - 7 - 4 - 8 - 6 - 8 - - . 7 - 5 - 3 - 5 - 4 - - - 6 - 8 -',a2:[5,2,3,0,5,2,3,0],m2:'9 - - 7 5 - 7 - 6 - - 4 2 - - . 5 - - 7 10 - 9 - 7 - - - 4 - . . 9 - - 12 14 - 12 - 11 - - 9 6 - - . 10 - 7 - 5 - 3 - 0 - - - - - . .'},
  ciel:{n:.75,t:88,r:65,g:LYD,a:[0,1,0,1,5,1,4,0],v:'flute',w:'cloche',f:'calme',p:1,m:'4 - - - 7 - 9 - 8 - - - 5 - - - 7 - - - 11 - 9 - 10 - - - 8 - - - 9 - - 7 5 - 7 - 8 - 5 - 3 - 5 - 6 - - - 8 - 6 - 7 - - - - - . .',a2:[5,4,1,0,5,4,1,1],m2:'12 - - - 9 - 7 - 11 - - - 8 - - - 10 - - 8 5 - 8 - 9 - - - 7 - - - 7 - 9 - 12 - - - 11 - 8 - 6 - - - 5 - 8 - 10 - 8 - 8 - - - . . . .'},
  tour:{n:1.3,t:142,r:59,g:DOR,a:[0,0,3,3,0,6,3,4],v:'cuivre',w:'marimba',f:'combat',p:.4,m:'0 . 2 . 4 . 7 . 7 6 4 . 2 . 4 . 5 . 7 . 10 . 7 . 7 5 3 . 5 . 7 . 9 . 7 . 4 . 7 . 8 . 6 . 3 . 6 . 7 . 5 . 3 . 5 . 6 . 8 . 11 . . .',a2:[2,6,3,0,2,6,4,4],m2:'9 - 6 . 4 . 6 . 8 - 6 . 3 . 1 . 10 - 7 . 5 . 7 . 9 - 7 . 4 . 2 . 6 - 4 . 2 . 4 . 6 - 8 . 10 . 8 . 11 . 11 10 8 . 6 . 8 . 6 . 4 . . .'}
 }
 for(let k in themes){for(let q of ['m','m2']){let t=themes[k];t[q]=t[q].split(' ').map(v=>v==='.'||v==='-'?v:+v);if(t[q].length!==64)throw Error('theme '+k+' '+q+' '+t[q].length)}}
 const hz=n=>440*2**((n-69)/12),note99=(t,d)=>t.r+t.g[((d%7)+7)%7]+12*Math.floor(d/7)
 let bruit=null
 function souffle(ctx){if(bruit?.ctx===ctx)return bruit.b;let b=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;bruit={ctx,b};return b}
 function env(ctx,out,t,a,v,d){let g=ctx.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(out);return g}
 function osc(ctx,g,type,f,t,l,det=0){let o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=det;o.connect(g);o.start(t);o.stop(t+l);return o}
 const instruments={
  pince(c,o,t,f,l,v){let g=env(c,o,t,.006,v*.55,.55+l*.4);osc(c,g,'triangle',f,t,1.4);let h=env(c,o,t,.004,v*.16,.2);osc(c,h,'sine',f*2,t,.4)},
  marimba(c,o,t,f,l,v){let g=env(c,o,t,.004,v*.8,.42);osc(c,g,'sine',f,t,.6);let h=env(c,o,t,.003,v*.22,.07);osc(c,h,'sine',f*3.93,t,.15)},
  cloche(c,o,t,f,l,v){let g=env(c,o,t,.005,v*.5,1.5+l*.5);osc(c,g,'sine',f,t,2.6);let h=env(c,o,t,.004,v*.16,.7);osc(c,h,'sine',f*2.76,t,1);let k=env(c,o,t,.004,v*.1,.3);osc(c,k,'sine',f*5.4,t,.5)},
  flute(c,o,t,f,l,v){
   let g=c.createGain(),d=Math.max(.18,l);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*.62,t+.06);g.gain.setValueAtTime(v*.55,t+d*.75);g.gain.linearRampToValueAtTime(.0001,t+d+.12);g.connect(o)
   let a=osc(c,g,'sine',f,t,d+.2),vib=c.createOscillator(),q=c.createGain();vib.frequency.value=5.1;q.gain.setValueAtTime(0,t);q.gain.linearRampToValueAtTime(f*.007,t+Math.min(.5,d));vib.connect(q);q.connect(a.frequency);vib.start(t);vib.stop(t+d+.2)
   let h=c.createGain();h.gain.value=.13;h.connect(g);osc(c,h,'triangle',f*2,t,d+.2)
  },
  cuivre(c,o,t,f,l,v){let q=c.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(500,t);q.frequency.linearRampToValueAtTime(2100,t+.05);q.frequency.exponentialRampToValueAtTime(700,t+.3+l*.5);q.connect(o);let g=env(c,q,t,.018,v*.3,.22+l*.75);osc(c,g,'sawtooth',f,t,l+.7,-5);osc(c,g,'sawtooth',f,t,l+.7,6)},
  nappe(c,o,t,f,l,v){let q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=780;q.connect(o);let g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+l*.35);g.gain.linearRampToValueAtTime(.0001,t+l*1.15);g.connect(q);osc(c,g,'sawtooth',f,t,l*1.2,-7);osc(c,g,'sawtooth',f,t,l*1.2,7)},
  basse(c,o,t,f,l,v){let g=env(c,o,t,.012,v,.25+l);osc(c,g,'triangle',f,t,l+.6);let h=env(c,o,t,.01,v*.35,.18);osc(c,h,'sine',f*2,t,.4)},
  caisse(c,o,t,f,l,v){let s=c.createBufferSource(),q=c.createBiquadFilter();s.buffer=souffle(c);q.type='bandpass';q.frequency.value=f;q.Q.value=.7;let g=env(c,o,t,.002,v,l);s.connect(q);q.connect(g);s.start(t,Math.random()*.5);s.stop(t+l+.1)},
  grosse(c,o,t,f,l,v){let g=env(c,o,t,.003,v,.2),a=osc(c,g,'sine',130,t,.35);a.frequency.setValueAtTime(130,t);a.frequency.exponentialRampToValueAtTime(46,t+.13)}
 }
 // Une croche de musique : mélodie, accompagnement, basse, nappe et percussions.
 function croche(c,o,th,n,t){
  // Quatre passages avant de reprendre : première partie, seconde, première variée, puis accompagnement seul (en combat, la seconde encore).
  let F=th.f,passage=Math.floor(n/64)%4,vif=F==='combat'||F==='marche',deux=passage===1||vif&&passage===3,tour=[0,0,1,vif?1:2][passage],air=deux?th.m2:th.m
  let l=30/th.t,pas=n%64,mes=Math.floor(pas/8),k=pas%8,ac=(deux?th.a2:th.a)[mes],I=instruments
  if(k%2)t+=F==='balade'?l*.12:0
  let v=air[pas]
  if(typeof v==='number'&&tour<2){let d=1;while(pas+d<64&&air[pas+d]==='-')d++;I[tour===1&&th.v==='flute'?'pince':th.v](c,o,t,hz(note99(th,v)+(tour===1&&!vif&&F!=='vide'?(th.r>65?0:12):0)),d*l,.17);if(tour===1&&d>=4&&!vif)I[th.w](c,o,t+l*2,hz(note99(th,v+2)),l*2,.07)}
  let arp={balade:[0,2,4,2,7,4,2,4],calme:[0,null,4,null,7,null,4,null],soleil:[0,4,null,7,4,null,7,4],desert:[0,null,4,4,7,null,4,null],vide:[0,null,null,null,null,null,4,null],combat:[0,7,4,7,0,7,4,7],marche:[0,null,4,4,7,null,4,null],mine:[0,null,null,4,null,null,7,null]}[F][k]
  if(arp!=null)I[th.w](c,o,t,hz(note99(th,ac+arp)-(th.r>63?12:0)),l,F==='combat'?.055:tour===2?.1:.066)
  if({balade:[0,4],calme:[0],soleil:[0,3,6],desert:[0,3,4],vide:[0],combat:[0,1,2,3,4,5,6,7],marche:[0,4],mine:[0,3,6]}[F].includes(k))I.basse(c,o,t,hz(note99(th,ac+(k===4&&F==='balade'?4:F==='combat'&&k%4===3?4:0))-(th.r>63?24:12)),l*(F==='vide'?6:F==='combat'?.6:2),F==='combat'?.13:.12)
  if(k===0)for(let d of [0,2,4])I.nappe(c,o,t,hz(note99(th,ac+d)-(th.r>66?12:0)),l*8,.016*th.p)
  if(F==='combat'){if(k%4===0)I.grosse(c,o,t,0,0,.3);if(k%4===2)I.caisse(c,o,t,1900,.12,.12);I.caisse(c,o,t,7500,.03,k%2?.03:.05)}
  if(F==='soleil'){if(k===0||k===5)I.grosse(c,o,t,0,0,.12);I.caisse(c,o,t,6500,.04,k%2?.035:.018)}
  if(F==='desert'&&[0,3,6].includes(k))I.caisse(c,o,t,k?900:320,.09,.09)
  if(F==='marche'){if(k%4===0)I.grosse(c,o,t,0,0,.2);if(k%2||k===6)I.caisse(c,o,t,2300,.05,k===6?.07:.03)}
  if(F==='mine'){if(k===0)I.grosse(c,o,t,0,0,.14);if(k===4)I.caisse(c,o,t,3400,.05,.05)}
  if(F==='balade'&&k%4===2)I.caisse(c,o,t,5200,.04,.022)
 }
 function salle(c,duree){let n=Math.floor(c.sampleRate*duree),b=c.createBuffer(2,n,c.sampleRate);for(let j=0;j<2;j++){let d=b.getChannelData(j);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**2.6}let v=c.createConvolver();v.buffer=b;return v}
 // Console : chaque famille de sons a son niveau, un écho commun, un limiteur, puis le volume général.
 function console99(c){
  let g=(v=1)=>{let n=c.createGain();n.gain.value=v;return n},lim=c.createDynamicsCompressor(),echo=salle(c,2.2),eg=g(.3),gen=g(),baisse=g(),mus=g(),eff=g(),amb=g(),menus=g(),loin=g(.35)
  lim.threshold.value=-14;lim.ratio.value=5
  mus.connect(baisse);for(let n of [baisse,eff,amb,menus])n.connect(lim);baisse.connect(echo);eff.connect(echo);amb.connect(loin);loin.connect(echo)
  echo.connect(eg);eg.connect(lim);lim.connect(gen);gen.connect(c.destination);return {mus,eff,amb,menus,baisse,gen,eg}
 }
 let table=null,actuel=null,piste=null,n=0,quand=0,candidat=null,depuis=0,lieu=null,silence=0
 const memoire={}
 const calme=()=>{if(mute||!opts.volume||audioCtx?.state==='closed')return true}
 // Où brancher un bruitage : null quand le son est coupé, ou avant que le jeu soit chargé.
 function sortie(voie='eff'){if(typeof audioCtx==='undefined'||!audioCtx||calme())return null;table??=console99(audioCtx);return table[voie]}
 function choisir(){
  if(battle)return battle.boss||battle.coop41?'gardien':battle.asc?'tour':'combat'
  if(intro)return 'village'
  if(typeof mine110!=='undefined'&&mine110.visible)return 'mine'
  if(hall21||room>=13&&room<=16)return 'sanctuaire'
  if(room===11||room===12)return 'grotte'
  if(room>=0)return {1:'soin',2:'boutique',3:'boutique',4:'savoir',5:'savoir',6:'arene',7:'boutique',17:'boutique',18:'boutique'}[room]||'maison'
  if(ocean78.active){let o=ocean78.etat;return o.recif?'grotte':o.voile?'large':'port'}
  if(run17||flight18||isle18(pos.x,pos.z)>=0)return 'ciel'
  let m=S.clock%1440;if(m<345||m>=1155)return 'nuit'
  return ['foret','givre','port','ruines'][region(pos.x,pos.z)]||'village'
 }
 function battre(){
  if(!audioCtx||document.hidden)return
  let c=audioCtx,t=c.currentTime;table??=console99(c)
  let fort=mute||!opts.volume?0:opts.musique99??.7
  table.gen.gain.setTargetAtTime(mute?0:opts.volume,t,.05);table.mus.gain.setTargetAtTime(fort,t,.25)
  table.amb.gain.setTargetAtTime(1.6*(opts.ambiance123??.8),t,.1);table.menus.gain.setTargetAtTime(opts.menus123??.7,t,.05)
  let voulu=choisir(),ici=battle?'combat':room+'/'+intro
  // En marchant sur une frontière, l’air ne change qu’une fois le nouveau lieu vraiment rejoint.
  if(voulu!==candidat){candidat=voulu;depuis=t}
  if(voulu!==actuel&&(!actuel||ici!==lieu||t-depuis>1.3)){
   let sort=lieu==='combat'&&!battle
   if(piste){let p=piste;p.gain.setTargetAtTime(0,t,battle?.12:sort?.25:.7);setTimeout(()=>p.disconnect(),5000);memoire[actuel]={n:n-n%8,t}}
   actuel=voulu;piste=c.createGain();piste.gain.setValueAtTime(0,t);piste.gain.setTargetAtTime(themes[actuel].n,t+(sort?1:0),battle?.05:.9);piste.connect(table.mus)
   // De retour peu après, l’air reprend où il en était au lieu de recommencer.
   let m=memoire[actuel];n=!battle&&m&&t-m.t<150?m.n:0;quand=t+(battle?.1:sort?1.2:.7)
  }
  lieu=ici
  if(!fort){quand=Math.max(quand,t+.1);return}
  if(quand<t-.3)quand=t+.05
  let th=themes[actuel];while(quand<t+.45){croche(c,piste,th,n++,quand);quand+=30/th.t}
 }
 // La musique s’efface un instant derrière une phrase importante, puis revient.
 function effacer(d,fond=.35){if(!table)return;let g=table.baisse.gain,t=audioCtx.currentTime;silence=Math.max(silence,t+d);g.cancelScheduledValues(t);g.setTargetAtTime(fond,t,.06);g.setTargetAtTime(1,silence,.5)}
 // Cri : timbre selon l'élément, hauteur et rythme propres à l'espèce.
 function crier(c,o,i,type,t,grand=false,ko=false){
  let g=i*7919+31,al=()=>((g=(g*16807+7)%2147483647)/2147483647);al();al()
  let base=(330+al()*420)*(grand?.68:1),nb=ko?1:2+Math.floor(al()*2.6),forme=['triangle','sawtooth','sine','sine','square','sawtooth','triangle','sine'][type]
  for(let k=0;k<nb;k++){
   let d=ko?.55:.08+al()*.13,f=base*[1,1.26,.84,1.5,1.12][Math.floor(al()*5)],fin=ko?f*.42:f*(.72+al()*.85),q=c.createBiquadFilter(),e=env(c,o,t,.012,forme==='square'||forme==='sawtooth'?.09:.19,d)
   q.type='bandpass';q.frequency.setValueAtTime(f*2,t);q.frequency.linearRampToValueAtTime(fin*2.6,t+d);q.Q.value=1.1;q.connect(e)
   let a=osc(c,q,forme,f,t,d+.12);a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(fin,t+d)
   let b=osc(c,q,'sine',f*1.5,t,d+.12);b.frequency.setValueAtTime(f*1.5,t);b.frequency.exponentialRampToValueAtTime(fin*1.5,t+d)
   t+=d*.75+.03+al()*.05
  }
 }
 function cri(a,ko=false,retard=0){if(!a||!sortie())return;crier(audioCtx,table.eff,a.i,arts74.type(a),audioCtx.currentTime+.02+retard,!!a.evo,ko)}
 // Petites phrases : départ, note, durée, instrument, force.
 const airs={
  victoire:[[0,67,.1,'cuivre'],[.13,67,.1,'cuivre'],[.26,67,.1,'cuivre'],[.39,72,.5,'cuivre'],[.39,64,.5,'cuivre'],[.39,48,.4,'basse',.14],[.39,84,.5,'cloche',.09]],
  gardien:[[0,67,.1,'cuivre'],[.13,67,.1,'cuivre'],[.26,67,.1,'cuivre'],[.39,72,.45,'cuivre'],[.39,64,.45,'cuivre'],[.39,48,.4,'basse',.16],[.95,69,.2,'cuivre'],[.95,77,.2,'cuivre'],[1.2,71,.2,'cuivre'],[1.2,79,.2,'cuivre'],[1.45,72,1.2,'cuivre'],[1.45,76,1.2,'cuivre'],[1.45,84,1.2,'cuivre',.14],[1.45,36,1,'basse',.2],[1.45,88,1.2,'cloche',.1],[1.6,91,1,'cloche',.08],[1.75,96,1,'cloche',.07]],
  defaite:[[0,64,.3,'flute',.17],[.34,62,.3,'flute',.17],[.68,60,.3,'flute',.17],[1.02,55,1.1,'flute',.17],[0,48,.9,'nappe',.05],[1.02,43,1.4,'nappe',.05],[1.02,59,1.4,'nappe',.04]],
  niveau:[[0,67,.1],[.08,71,.1],[.16,74,.1],[.24,79,.6],[.24,83,.6,'cloche',.12],[.24,55,.5,'basse',.1],[.42,91,.5,'cloche',.07]],
  medaille:[[0,72,.1,'cuivre'],[.12,76,.1,'cuivre'],[.24,79,.5,'cuivre'],[.24,60,.5,'cuivre'],[.24,88,.5,'cloche',.12]],
  capture:[[0,72,.1],[.1,76,.1],[.2,79,.1],[.32,84,.6],[.32,76,.6,'cloche',.1],[.32,60,.5,'basse',.1],[.5,91,.5,'cloche',.06]],
  evolution:[[0,60,.2,'pince',.12],[.18,62,.2,'pince',.13],[.36,64,.2,'pince',.14],[.54,67,.2,'pince',.15],[.72,69,.2,'pince',.16],[.88,72,.2,'pince',.17],[1.02,74,.2,'pince',.18],[1.15,76,.2,'pince',.19],[1.27,79,.2,'pince',.2],[0,48,1.5,'nappe',.05],[0,55,1.5,'nappe',.05]],
  evolue:[[0,72,1],[0,76,1],[0,79,1],[.1,84,1.2],[0,48,1,'basse',.16],[.25,88,.9,'cloche',.1],[.4,96,.8,'cloche',.07]],
  soin:[[0,72,.2,'cloche',.14],[.16,76,.2,'cloche',.14],[.32,79,.2,'cloche',.14],[.52,84,.7,'cloche',.16],[.52,60,.8,'nappe',.05],[.52,67,.8,'nappe',.05]],
  fete:[[0,72,.12,'pince'],[.13,76,.12,'pince'],[.26,79,.34,'pince'],[.26,84,.4,'cloche',.12]],
  trouve:[[0,79,.1],[.09,84,.4]],histoire:[[0,57,1],[.35,64,1],[.7,69,1],[1.05,71,1.4]]
 }
 // Deux phrases ne se recouvrent jamais : la suivante attend la fin de l’autre, ou se tait si l’attente est trop longue.
 let joue={nom:'',de:0,fin:0}
 function air(nom,discret=false){
  let l=airs[nom],o=l&&sortie();if(!o)return
  let c=audioCtx,m=c.currentTime,libre=m>=joue.fin;if(!libre&&(discret||joue.nom===nom||joue.fin-m>2.6))return
  let t=Math.max(m+.03,joue.fin),d=Math.max(...l.map(a=>a[0]+Math.min(a[2],.5)))+.1;joue={nom,de:t,fin:t+d}
  if(nom!=='trouve')effacer(t-m+d)
  for(let [q,h,e,ins='cloche',v=.2] of l)instruments[ins](c,o,t+q,hz(h),e,v)
 }
 return {themes,airs,instruments,croche,console99,crier,battre,cri,air,sortie,effacer,choisir,souffle,get actuel(){return actuel}}
})()
