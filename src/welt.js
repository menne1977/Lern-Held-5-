/* ===== Weltkugel, Atlas, Länder-Lexikon, Erdkunde-Quiz (offline; Mehr-Infos online) ===== */
var WT=null,WTB=null;
async function wtLoad(){
  if(WT)return WT;
  const r=await fetch('packs/welt.json');const D=await r.json();
  const W={c:D.c,fl:D.fl,cities:D.cities,dc:D.dc,peaks:D.peaks};
  W.f={};W.fl2={};GEO.feature(D.t,D.t.objects.c).features.forEach(f=>W.f[f.id]=f);
  GEO.feature(D.tl,D.tl.objects.c).features.forEach(f=>W.fl2[f.id]=f);
  W.bd=GEO.mesh(D.t,D.t.objects.c,(a,b)=>a!==b);W.bl=GEO.mesh(D.tl,D.tl.objects.c,(a,b)=>a!==b);
  W.coast=GEO.mesh(D.t,D.t.objects.c,(a,b)=>a===b);
  W.riv=GEO.feature(D.w,D.w.objects.r).features;W.lak=GEO.feature(D.w,D.w.objects.l);W.mt=GEO.feature(D.m,D.m.objects.g).features;
  W.bl16=GEO.feature(D.d,D.d.objects.b).features;W.driv=GEO.feature(D.d,D.d.objects.r).features;
  W.ids=Object.keys(W.c);W.st=W.ids.filter(i=>W.c[i].u===1);
  /* Farben: Nachbarn bekommen verschiedene */
  const pal=['#f7d08a','#a8d8a0','#f3a9a0','#c5b3e6','#9fd3d6','#f5c3dc','#d9e08c'];W.col={};
  W.ids.slice().sort((a,b)=>(W.c[b].a||0)-(W.c[a].a||0)).forEach((i,k)=>{const no=new Set((W.c[i].b||[]).map(b=>W.col[b]));const fr=pal.filter(p=>!no.has(p));W.col[i]=fr[k%fr.length]||pal[0]});W.col.AQ='#eef4f8';W.col.GL='#e3eef5';
  return WT=W}
async function wtBild(){if(WTB)return WTB;const r=await fetch('packs/erdbild.json'),d=await r.json();const im=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});WTB={tag:await im(d.tag),nacht:await im(d.nacht)};return WTB}
function wtZ(n,d){return Number(n).toLocaleString('de-DE',{maximumFractionDigits:d||0})}
function wtMio(p){return p>=1e9?wtZ(p/1e9,2)+' Milliarden':p>=1e6?wtZ(p/1e6,p<1e7?1:0)+' Millionen':p>=1e4?wtZ(Math.round(p/1e3)*1e3):wtZ(p)}
function wtFlag(i,w){const s=WT.fl[i];return s?`<span class="wlfl" style="width:${w||48}px">${s}</span>`:'<span class="wlfl wlno">🏳️</span>'}
function wtErr(e){app().innerHTML='<a class="back" href="#/">← Start</a><h1>Karte lädt nicht</h1><p class="lead">Die Kartendaten konnten nicht geladen werden. Bitte die App einmal schließen und neu öffnen.</p><p class="hint">'+esc(String(e&&e.message||e))+'</p>'}
function wtWait(t){app().innerHTML='<p class="lead" style="text-align:center;padding:60px 0;font-size:1.2rem">'+t+'</p>'}
/* ---- WebGL-Kugel: Satellitenbild, Tag/Nacht, Planeten ---- */
function glBall(cv){
  let gl=null;try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false})}catch(e){}if(!gl)return null;
  const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const fs=`precision highp float;uniform vec2 z;uniform float R;uniform vec2 c;uniform vec3 s;uniform int m;uniform sampler2D A;uniform sampler2D B;uniform float tilt;
  float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float fb(vec3 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+7.1;a*=.5;}return v;}
  float cr(vec3 p){float v=0.;for(int k=0;k<3;k++){vec3 i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int w=-1;w<=1;w++){vec3 g=vec3(float(x),float(y),float(w));vec3 o=vec3(h(i+g),h(i+g+31.),h(i+g+57.));d=min(d,length(g+o-f));}v+=(smoothstep(.12,.28,d)-1.)*.35+smoothstep(.28,.32,d)*(1.-smoothstep(.32,.42,d))*.18;p*=2.1;}return v;}
  void main(){vec2 p=(gl_FragCoord.xy-z*.5)/R;float ct=cos(tilt),st=sin(tilt);vec2 q=vec2(p.x*ct-p.y*st,p.x*st+p.y*ct);float r=length(p);
   float aa=1.5/R;vec4 bg=vec4(0.);
   if(m<2||m==5){float g=exp(-max(r-1.,0.)*(m==5?9.:14.))*.55*step(1.,r);bg=vec4(.45,.7,1.,g);}
   if(m==2){float g=exp(-max(r-1.,0.)*4.5)*.9;bg=vec4(1.,.72,.2,g);}
   if(r>1.+aa){gl_FragColor=bg;return;}
   float k=sqrt(max(0.,1.-r*r));vec3 v=vec3(q,k);float sp=k*sin(c.y)+q.y*cos(c.y);float la=asin(clamp(sp,-1.,1.));float lo=c.x+atan(q.x,k*cos(c.y)-q.y*sin(c.y));
   vec3 w=vec3(cos(la)*cos(lo),cos(la)*sin(lo),sin(la));vec2 uv=vec2(fract(lo/6.2831853+.5),.5-la/3.14159265);vec3 C;float li=1.;
   if(m==0){C=texture2D(A,uv).rgb*1.45+.03;li=.6+.4*k;C=mix(C,vec3(.55,.75,1.),pow(1.-k,3.)*.45);}
   else if(m==1){vec3 d=texture2D(A,uv).rgb*1.2+.02,e=texture2D(B,uv).rgb*1.25;float t=smoothstep(-.1,.14,dot(w,s));C=mix(e+d*.05,d,t);C+=vec3(.9,.45,.15)*.12*(1.-abs(t*2.-1.));C=mix(C,vec3(.55,.75,1.),pow(1.-k,3.)*.35*t);}
   else{float L=max(0.,dot(vec3(p,k),normalize(vec3(-.55,.35,.75))));li=.06+1.02*L;float y=sp;
    if(m==2){float f=fb(w*5.);C=mix(vec3(1.,.55,.05),vec3(1.,.93,.45),f*1.3);C=mix(C,vec3(.75,.25,.02),smoothstep(.70,.80,fb(w*3.+9.)));li=.75+.35*k;}
    else if(m==3){float f=fb(w*4.);C=mix(vec3(.42,.38,.35),vec3(.72,.67,.62),f)+cr(w*3.)*.5;}
    else if(m==4){float f=fb(vec3(w.xy*2.,y*7.)+fb(w*3.)*1.6);C=mix(vec3(.78,.55,.25),vec3(.98,.88,.62),f*1.2);}
    else if(m==5){C=texture2D(A,uv).rgb*1.3+.03;}
    else if(m==6){float f=fb(w*2.6),g=fb(w*7.);C=mix(vec3(.55,.24,.12),vec3(.88,.52,.30),f*1.1);C=mix(C,vec3(.36,.18,.13),smoothstep(.55,.68,fb(w*2.+4.))*.7);C*=.85+.3*g;C=mix(C,vec3(.96,.95,.93),smoothstep(.93,.96,abs(y)+.03*g));}
    else if(m==7){float t=y*11.+fb(vec3(w.xy*4.,y*14.))*1.5;float f=.5+.5*sin(t);C=mix(vec3(.70,.48,.33),vec3(.95,.87,.74),f);C=mix(C,vec3(.80,.62,.46),.5*fb(vec3(w.xy*5.,y*26.)));vec2 o=vec2(mod(lo-1.+3.14159,6.28318)-3.14159,la+.38);float e=length(o*vec2(1.,1.9));C=mix(vec3(.78,.32,.18),C,smoothstep(.17,.27,e));}
    else if(m==8){float f=.5+.5*sin(y*15.+fb(vec3(w.xy*2.,y*6.))*.8);C=mix(vec3(.82,.70,.48),vec3(.97,.90,.70),f);}
    else if(m==9){C=mix(vec3(.55,.82,.86),vec3(.72,.92,.94),.5+.5*y);}
    else if(m==10){float f=fb(vec3(w.xy*2.,y*7.));C=mix(vec3(.13,.28,.75),vec3(.35,.55,.95),f);vec2 o=vec2(mod(lo-.6+3.14159,6.28318)-3.14159,la+.3);C=mix(C*.55,C,smoothstep(.12,.22,length(o*vec2(1.,2.))));C=mix(vec3(.95),C,1.-.35*smoothstep(.62,.72,fb(vec3(w.xy*3.,y*18.))));}
    else {float f=fb(w*2.2);C=mix(vec3(.38,.38,.39),vec3(.80,.79,.77),smoothstep(.36,.6,f))+cr(w*3.5)*.45;}
   }
   C*=li;float al=1.-smoothstep(1.-aa,1.+aa,r);gl_FragColor=vec4(mix(bg.rgb,C,al),mix(bg.a,1.,al));}`;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
  let P;try{P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P)}catch(e){console.warn('GL',e);return null}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const U={};['z','R','c','s','m','A','B','tilt'].forEach(k=>U[k]=gl.getUniformLocation(P,k));
  const tex=(u,im)=>{gl.activeTexture(gl.TEXTURE0+u);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)};
  gl.uniform1i(U.A,0);gl.uniform1i(U.B,1);
  return{tex(b){tex(0,b.tag);tex(1,b.nacht)},draw(o){gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U.z,cv.width,cv.height);gl.uniform1f(U.R,o.R);gl.uniform2f(U.c,o.lon,o.lat);gl.uniform3f(U.s,...(o.s||[1,0,0]));gl.uniform1i(U.m,o.m);gl.uniform1f(U.tilt,o.tilt||0);gl.drawArrays(gl.TRIANGLES,0,3)}}}
/* ---- Finger: ziehen, zwei Finger zoomen, tippen ---- */
function wtTouch(el,H){
  const p=new Map();let mv=0,t0=0,d0=0,last=null;
  const pos=e=>{const b=el.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  el.style.touchAction='none';
  el.onpointerdown=e=>{try{el.setPointerCapture(e.pointerId)}catch(x){}p.set(e.pointerId,pos(e));if(p.size===1){mv=0;t0=Date.now();last=pos(e);H.start&&H.start()}if(p.size===2){const a=[...p.values()];d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);mv=99}};
  el.onpointermove=e=>{if(!p.has(e.pointerId))return;const q=pos(e),o=p.get(e.pointerId);p.set(e.pointerId,q);
    if(p.size===1){const dx=q[0]-o[0],dy=q[1]-o[1];mv+=Math.abs(dx)+Math.abs(dy);if(mv>7)H.drag(dx,dy)}
    else if(p.size===2){const a=[...p.values()],d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(d0>0)H.zoom(d/d0,(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2);d0=d}};
  const up=e=>{if(!p.has(e.pointerId))return;const q=p.get(e.pointerId);p.delete(e.pointerId);if(p.size===0){H.end&&H.end();if(mv<=7&&Date.now()-t0<700&&e.type==='pointerup')H.tap(q[0],q[1])}};
  el.onpointerup=up;el.onpointercancel=up;
  el.onwheel=e=>{e.preventDefault();const q=pos(e);H.start&&H.start();H.zoom(Math.exp(-e.deltaY*.0015),q[0],q[1]);clearTimeout(el._w);el._w=setTimeout(()=>H.end&&H.end(),160)}}
/* ---- Sonnenstand (vereinfacht) ---- */
function wtSun(tag,utc){const dek=23.44*Math.sin(2*Math.PI*(tag-81)/365.25),lon=(12-utc)*15;return{lat:dek,lon:((lon+540)%360)-180}}
function wtTagLen(lat,dek){const r=Math.PI/180,x=-Math.tan(lat*r)*Math.tan(dek*r);return x>=1?0:x<=-1?24:2*Math.acos(x)/r/15}
function wtText(c,t,x,y,o){o=o||{};c.font=(o.b?'700 ':'600 ')+(o.s||12)+'px system-ui,Roboto,sans-serif';c.textAlign=o.al||'center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=o.lw||3;c.strokeStyle=o.h||'rgba(255,255,255,.85)';c.strokeText(t,x,y);c.fillStyle=o.c||'#1e293b';c.fillText(t,x,y)}
/* ---- Kugel ---- */
function wtGlobe(box,opt){
  box.innerHTML='<canvas class="wlg"></canvas><canvas class="wl2"></canvas>';
  const cg=box.children[0],cv=box.children[1],c=cv.getContext('2d'),D=Math.min(2,window.devicePixelRatio||1);
  const S={rot:[-10,-30],k:1,mode:'land',lay:{namen:1,staedte:0,fluesse:0,netz:0},sel:null,move:false,auto:true,tag:172,utc:12,marks:{},vx:0,vy:0,dirty:true};
  let gl=null,glTry=false,W=0,H=0,anim=null,fps=0;
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(w===W&&h===H)return;W=w;H=h;[cg,cv].forEach(x=>{x.width=w*D;x.height=h*D;x.style.width=w+'px';x.style.height=h+'px'});S.dirty=true};
  const R=()=>Math.min(W,H)/2*.93*S.k;
  const proj=()=>GEO.geoOrthographic().translate([W/2,H/2]).scale(R()).rotate(S.rot).clipAngle(90).precision(.6).clipExtent([[-5,-5],[W+5,H+5]]);
  const vis=(p,m)=>GEO.geoDistance(p,[-S.rot[0],-S.rot[1]])<(m||1.35);
  const sat=()=>S.mode!=='land'&&gl;
  function draw(){
    const lo=S.move&&S.k<4,P=proj(),pa=GEO.geoPath(P,c),r=R(),F=lo?WT.fl2:WT.f;c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
    if(sat()){cg.style.display='block';const su=wtSun(S.tag,S.utc),q=Math.PI/180;gl.draw({R:r*D,lon:-S.rot[0]*q,lat:-S.rot[1]*q,m:S.mode==='tn'?1:0,s:[Math.cos(su.lat*q)*Math.cos(su.lon*q),Math.cos(su.lat*q)*Math.sin(su.lon*q),Math.sin(su.lat*q)]})}
    else{cg.style.display='none';const g=c.createRadialGradient(W/2-r*.35,H/2-r*.35,r*.1,W/2,H/2,r);g.addColorStop(0,'#cfeafd');g.addColorStop(.7,'#8ec7ee');g.addColorStop(1,'#4d93c7');c.beginPath();c.arc(W/2,H/2,r,0,7);c.shadowColor='rgba(80,160,230,.6)';c.shadowBlur=18;c.fillStyle=g;c.fill();c.shadowBlur=0}
    if(!sat()){for(const i in F){if(i===S.sel)continue;c.beginPath();pa(F[i]);c.fillStyle=S.marks[i]||(opt&&opt.color?opt.color(i):WT.col[i]);c.fill()}
      c.beginPath();pa(lo?WT.bl:WT.bd);c.strokeStyle='rgba(90,70,50,.55)';c.lineWidth=.7;c.stroke();if(!lo){c.beginPath();pa(WT.coast);c.strokeStyle='rgba(30,80,120,.55)';c.lineWidth=.6;c.stroke()}
      if(!lo){c.beginPath();pa(WT.lak);c.fillStyle='#8ec7ee';c.fill()}}
    else{c.beginPath();pa(lo?WT.bl:WT.bd);c.strokeStyle=S.mode==='tn'?'rgba(255,255,255,.28)':'rgba(255,240,180,.55)';c.lineWidth=.7;c.stroke()}
    for(const i in S.marks)if(sat()&&F[i]){c.beginPath();pa(F[i]);c.fillStyle=S.marks[i];c.globalAlpha=.6;c.fill();c.globalAlpha=1}
    if(S.sel&&F[S.sel]){c.beginPath();pa(F[S.sel]);c.fillStyle=sat()?'rgba(255,140,0,.45)':'#ff9f1c';c.fill();c.strokeStyle='#c2410c';c.lineWidth=2;c.stroke()}
    if(S.lay.netz){c.beginPath();pa(GEO.geoGraticule10());c.strokeStyle='rgba(60,90,130,.35)';c.lineWidth=.6;c.stroke();[[0,'#dc2626','Äquator'],[23.44,'#ea580c','Nördl. Wendekreis'],[-23.44,'#ea580c','Südl. Wendekreis'],[66.56,'#2563eb','Nördl. Polarkreis'],[-66.56,'#2563eb','Südl. Polarkreis']].forEach(l=>{c.beginPath();pa({type:'LineString',coordinates:Array.from({length:73},(_,j)=>[-180+j*5,l[0]])});c.strokeStyle=l[1];c.lineWidth=l[0]?1.2:2;c.setLineDash(l[0]?[5,4]:[]);c.stroke();c.setLineDash([]);const at=[-S.rot[0]-28,l[0]];if(vis(at,1.2)){const q=P(at);if(q)wtText(c,l[2],q[0],q[1]-8,{s:11,c:l[1]})}});c.beginPath();pa({type:'LineString',coordinates:Array.from({length:35},(_,j)=>[0,-85+j*5])});c.strokeStyle='#7c3aed';c.lineWidth=1.6;c.stroke();if(vis([0,48],1.2)){const q=P([0,-20]);if(q&&vis([0,-20],1.3))wtText(c,'Nullmeridian',q[0],q[1],{s:11,c:'#7c3aed'})}}
    if(S.lay.fluesse&&!lo){c.strokeStyle=sat()?'#7cc4ff':'#2f7fc1';WT.riv.forEach(f=>{if(f.properties.r>3+S.k*1.2)return;c.beginPath();pa(f);c.lineWidth=f.properties.n?1.5:.8;c.stroke()});const seen={};WT.riv.forEach(f=>{const n=f.properties.n;if(!n||seen[n]||S.k<1.6)return;const g=f.geometry,l=g.type==='LineString'?g.coordinates:g.coordinates.reduce((a,b)=>b.length>a.length?b:a);const m=l[l.length>>1];if(vis(m,1.1)){const q=P(m);if(q){seen[n]=1;wtText(c,n,q[0],q[1]-6,{s:11,c:'#1d5f99'})}}})}
    if(S.lay.staedte&&!S.move){for(const i in WT.c){const x=WT.c[i];if(!x.hc||x.u===0)continue;if((x.a||0)<9e4/(S.k*S.k)&&S.k<8&&i!==S.sel)continue;if(!vis(x.hc,1.3))continue;const q=P(x.hc);if(!q)continue;c.beginPath();c.arc(q[0],q[1],3,0,7);c.fillStyle='#dc2626';c.fill();c.strokeStyle='#fff';c.lineWidth=1;c.stroke();if(S.k>1.7||(x.a||0)>1.5e6)wtText(c,x.h,q[0]+6,q[1],{s:10.5,al:'left',c:'#7f1d1d'})}}
    if(S.lay.namen){const us=[],ok=(t,q,s)=>{const w=t.length*s*.55+4,b=[q[0]-w/2,q[1]-s*.65,q[0]+w/2,q[1]+s*.65];if(us.some(u=>!(b[2]<u[0]||b[0]>u[2]||b[3]<u[1]||b[1]>u[3])))return false;us.push(b);return true};const od=WT._od||(WT._od=WT.ids.slice().sort((a,b)=>(WT.c[b].a||0)-(WT.c[a].a||0)));for(const i of (S.sel?[S.sel,...od]:od)){const x=WT.c[i];if(!vis([x.x,x.y],1.2)||(i===S.sel&&us.length))continue;const px=Math.sqrt(x.a||0)/6371*r,s=Math.max(10,Math.min(17,px/8));if(i!==S.sel&&px<Math.max(26,x.n.length*s*.42))continue;const q=P([x.x,x.y]);if(q&&ok(x.n,q,i===S.sel?14:s))wtText(c,x.n,q[0],q[1],{s:i===S.sel?14:s,b:i===S.sel,h:sat()?'rgba(0,0,0,.65)':undefined,c:sat()?'#fff':undefined})}
      if(S.k<2.4)[['Atlantischer Ozean',[-38,28]],['Atlantischer Ozean',[-15,-25]],['Pazifischer Ozean',[-150,10]],['Pazifischer Ozean',[-120,-30]],['Indischer Ozean',[78,-22]],['Arktischer Ozean',[-160,84]],['Südlicher Ozean',[60,-61]]].forEach(o=>{if(vis(o[1],.95)){const q=P(o[1]);if(q)wtText(c,o[0],q[0],q[1],{s:12,c:sat()?'#cfe8ff':'#1f5b8a',h:'rgba(255,255,255,0)'})}})}
    if(S.mode==='tn'){const su=wtSun(S.tag,S.utc);if(vis([su.lon,su.lat],1.45)){const q=P([su.lon,su.lat]);if(q){c.font='20px serif';c.textAlign='center';c.fillText('☀️',q[0],q[1])}}const de=[10.4,51];if(vis(de,1.4)){const q=P(de);c.beginPath();c.arc(q[0],q[1],4,0,7);c.fillStyle='#fde047';c.fill();wtText(c,'Deutschland',q[0]+7,q[1],{al:'left',s:11,c:'#fff',h:'rgba(0,0,0,.6)'})}}
  }
  let tl=0;function loop(t){if(!cv.isConnected)return;size();const dt=Math.min(50,t-tl);tl=t;
    if(anim){const u=Math.min(1,(t-anim.t)/anim.d),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,q=anim.i(e);S.rot=[-q[0],-q[1]];S.k=Math.exp(Math.log(anim.k0)*(1-e)+Math.log(anim.k1)*e);S.move=u<1;if(u>=1)anim=null;S.dirty=true}
    else if(S.auto){S.rot=[S.rot[0]+dt*.006,S.rot[1]];S.move=true;S.dirty=true}
    else if(!S.hold&&(Math.abs(S.vx)>.02||Math.abs(S.vy)>.02)){turn(S.vx*dt,S.vy*dt);S.vx*=.93;S.vy*=.93;if(Math.abs(S.vx)<=.02&&Math.abs(S.vy)<=.02){S.vx=S.vy=0;S.move=false}S.dirty=true}
    if(S.dirty){S.dirty=false;try{draw()}catch(e){console.error(e)}}
    requestAnimationFrame(loop)}
  const turn=(dx,dy)=>{const f=57.3/R();S.rot=[S.rot[0]+dx*f/Math.max(.35,Math.cos(S.rot[1]/57.3)),Math.max(-89,Math.min(89,S.rot[1]-dy*f))]};
  const stop=()=>{S.auto=false;anim=null;S.move=false;S.dirty=true};
  let lt=0;wtTouch(cv,{start(){stop();S.hold=true;S.vx=S.vy=0},drag(dx,dy){S.move=true;turn(dx,dy);const n=performance.now(),d=Math.max(8,n-lt);lt=n;S.vx=.6*S.vx+.4*dx/d;S.vy=.6*S.vy+.4*dy/d;S.dirty=true},zoom(f){S.move=true;S.k=Math.max(.8,Math.min(16,S.k*f));S.dirty=true},
    end(){S.hold=false;if(performance.now()-lt>80){S.vx=S.vy=0}if(!S.vx&&!S.vy)S.move=false;S.dirty=true},tap(x,y){const i=hit(x,y);opt&&opt.pick&&opt.pick(i)}});
  function hit(x,y){const P=proj();if(Math.hypot(x-W/2,y-H/2)>R())return null;let b=null,bd=16;for(const i in WT.c){const k=WT.c[i];if((k.a||0)>25000||!vis([k.x,k.y]))continue;const q=P([k.x,k.y]);if(!q)continue;const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;b=i}}
    const l=P.invert([x,y]);if(!l||isNaN(l[0]))return b;const h=wtAt(l);if(h&&(WT.c[h].a||0)<25000)return h;return b&&(!h||bd<9&&S.k>2.5)?b:h}
  const G={S,set(k,v){S[k]=v;S.dirty=true},redraw(){S.dirty=true},stop,
    async mode(m){S.mode=m;if(m!=='land'&&!gl&&!glTry){glTry=true;try{const b=await wtBild();gl=glBall(cg);if(gl)gl.tex(b)}catch(e){gl=null}}S.dirty=true;return m==='land'||!!gl},
    fly(p,k,d){S.auto=false;S.vx=S.vy=0;anim={t:performance.now(),d:d||900,i:GEO.geoInterpolate([-S.rot[0],-S.rot[1]],p),k0:S.k,k1:k||S.k}},
    go(i){const x=WT.c[i];S.sel=i;if(x)G.fly([x.x,Math.max(-75,Math.min(80,x.y))],Math.max(1.05,Math.min(9,2600/Math.sqrt((x.a||0)+60000)*1.1)))},
    zoom(f){stop();S.k=Math.max(.8,Math.min(16,S.k*f));S.dirty=true}};
  size();requestAnimationFrame(loop);return G}
function wtAt(l){for(const i in WT.f){const f=WT.f[i];if(!f._b)f._b=GEO.geoBounds(f);const b=f._b;if(l[1]<b[0][1]-.1||l[1]>b[1][1]+.1)continue;if(b[0][0]<=b[1][0]?(l[0]<b[0][0]-.1||l[0]>b[1][0]+.1):(l[0]<b[0][0]-.1&&l[0]>b[1][0]+.1))continue;if(GEO.geoContains(f,l))return i}return null}
/* ---- Länderkarte (Text) ---- */
function wtWhat(i){const c=WT.c[i];return c.u===1?'':c.u===2?'Status umstritten':c.g?'gehört zu: '+c.g:i==='AQ'?'gehört keinem Staat':i==='EH'?'umstrittenes Gebiet':'Gebiet'}
function wtCard(i,o){o=o||{};const c=WT.c[i],de=WT.c.DE,x=(l,v,s)=>v?`<div><small>${l}</small><b>${v}</b>${s?`<i>${s}</i>`:''}</div>`:'';
  const r=c.a/de.a,vg=i==='DE'?'':r>=1.15?`etwa ${wtZ(r,r<10?1:0)}-mal so groß wie Deutschland`:r>=.87?'ungefähr so groß wie Deutschland':r>.004?`Deutschland ist etwa ${wtZ(1/r,1/r<10?1:0)}-mal so groß`:c.a>=1?'winzig klein':'';
  const kon=c.k+({RU:' und Asien',TR:' und Europa',KZ:' (kleiner Teil in Europa)',EG:' (Sinai in Asien)',CY:' (EU-Mitglied)'}[i]||'');
  return `<article class="wlcard"><header>${wtFlag(i,74)}<div><h2>${c.n}</h2><small>${[kon,wtWhat(i)].filter(Boolean).join(' · ')}${c.e?' · 🇪🇺 EU':''}</small></div></header>
  ${c.f?`<p class="wlf">💡 ${c.f}</p>`:''}
  <div class="wld">${x('Hauptstadt',c.h,c.hn)}${x('Fläche',c.a?wtZ(c.a,c.a<10?1:0)+' km²':'',vg)}${i==='AQ'?x('Einwohner','keine festen','nur Forschungsstationen'):x('Einwohner',wtMio(c.p),'etwa, Stand '+c.pj)}${i!=='AQ'&&c.a?x('Menschen je km²',wtZ(c.p/c.a,c.p/c.a<10?1:0),c.p/c.a<30?'dünn besiedelt':c.p/c.a>300?'sehr dicht besiedelt':''):''}${x('Sprachen',c.s)}${x('Geld',c.w)}</div>
  ${c.b?`<p class="wln"><small>Nachbarländer (${c.b.length})</small>${c.b.map(b=>WT.c[b]?`<button class="chip wlgo" data-i="${b}">${wtFlag(b,20)} ${WT.c[b].n}</button>`:`<span class="chip">${{GF:'Französisch-Guayana (Frankreich)',GI:'Gibraltar (britisch)'}[b]||b}</span>`).join('')}</p>`:i!=='AQ'?'<p class="wln"><small>Keine Landgrenze zu anderen Ländern</small></p>':''}
  <div class="row2"><button class="wlsp" data-i="${i}">🔊 Vorlesen</button><button class="wlon go" data-i="${i}">🌐 Mehr & Fotos</button>${o.globe?'':`<a class="btn" href="#/welt/${i}">🌍 Kugel</a>`}${o.atlas?'':`<a class="btn" href="#/atlas/welt/${i}">🗺️ Atlas</a>`}<a class="btn" href="#/laender/vergleich/${i==='DE'?'DE-FR':'DE-'+i}">⚖️ Vergleichen</a></div><div class="wlnet"></div></article>`}
function wtCardOn(el,go){
  el.querySelectorAll('.wlgo').forEach(b=>b.onclick=()=>go(b.dataset.i));
  const sp=el.querySelector('.wlsp');if(sp)sp.onclick=()=>{const c=WT.c[sp.dataset.i];speak(`${c.n}. ${c.h?'Hauptstadt: '+c.h+'. ':''}${c.p>1000?'Einwohner: etwa '+wtMio(c.p)+'. ':''}${c.f||''}`,'de-DE')};
  const on=el.querySelector('.wlon');if(on)on.onclick=()=>{on.disabled=true;wtOnline(WT.c[on.dataset.i].n,el.querySelector('.wlnet'),WT.c[on.dataset.i].h).then(()=>on.disabled=false)}}
/* ---- Online: Klexikon (kindgerecht), sonst Wikipedia, dazu Fotos ---- */
async function wtOnline(q,out,stadt){
  out.innerHTML='<p class="lead">Suche im Internet …</p>';const get=async(api,p)=>{const r=await fetch(api+'?format=json&origin=*&action=query&redirects=1&'+p);const j=await r.json();return Object.values((j.query&&j.query.pages)||{}).filter(x=>!('missing' in x))};
  const e=encodeURIComponent,K='https://klexikon.zum.de/api.php',W='https://de.wikipedia.org/w/api.php';let h='',ok=false;
  const im=async t=>{try{const p=await get(W,'titles='+e(t)+'&prop=pageimages&piprop=thumbnail&pithumbsize=640');return p[0]&&p[0].thumbnail&&!/\.svg|Flag|Flagge|Coat|Wappen/i.test(p[0].thumbnail.source)?p[0].thumbnail.source:''}catch(x){return''}};
  try{const p=await get(K,'titles='+e(q)+'&prop=extracts&exintro=1&explaintext=1&exchars=1100');if(p[0]&&(p[0].extract||'').length>80){ok=true;h+=`<article class="web"><h3>${esc(p[0].title)}</h3><p>${esc(p[0].extract)}</p><a target="_blank" rel="noopener" href="https://klexikon.zum.de/wiki/${e(p[0].title.replace(/ /g,'_'))}">Weiterlesen im Klexikon ↗</a></article>`}}catch(x){}
  if(!ok)try{const p=await get(W,'titles='+e(q)+'&prop=extracts&exintro=1&explaintext=1&exchars=800');if(p[0]&&(p[0].extract||'').length>40){ok=true;h+=`<article class="web"><h3>${esc(p[0].title)}</h3><p>${esc(p[0].extract)}</p><a target="_blank" rel="noopener" href="https://de.wikipedia.org/wiki/${e(p[0].title.replace(/ /g,'_'))}">Weiterlesen bei Wikipedia ↗</a></article>`}}catch(x){}
  const f=[];for(const t of [stadt,q].filter(Boolean)){const s=await im(t);if(s&&!f.some(y=>y[0]===s))f.push([s,t])}
  out.innerHTML=ok||f.length?`${f.length?`<div class="wlph">${f.map(y=>`<figure><img loading="lazy" src="${esc(y[0])}" alt="${esc(y[1])}"><figcaption>${esc(y[1])} · Foto: Wikipedia</figcaption></figure>`).join('')}</div>`:''}${h}<div class="row2"><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${e(q+' einfach erklärt für Kinder')}">🎬 Videos</a><a class="btn" target="_blank" rel="noopener" href="https://de.wikipedia.org/wiki/${e(q.replace(/ /g,'_'))}">Wikipedia ↗</a></div>`:'<p class="lead">Keine Verbindung zum Internet oder nichts gefunden. Alles andere geht auch offline.</p>'}
/* ---- Suche nach Ländern ---- */
function wtFind(q){q=q.trim().toLowerCase();if(!q)return[];const N=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const n=N(q);return WT.ids.map(i=>{const c=WT.c[i],a=N(c.n),h=N(c.h||'');const s=a===n?0:a.startsWith(n)?1:h.startsWith(n)?2:a.includes(n)?3:h.includes(n)?4:9;return[s,i]}).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||WT.c[b[1]].p-WT.c[a[1]].p).slice(0,8).map(x=>x[1])}
function wtSearchBox(go){const q=$('#wlq'),r=$('#wlr');if(!q)return;q.oninput=()=>{const l=wtFind(q.value);r.innerHTML=l.map(i=>`<button class="chip" data-i="${i}">${wtFlag(i,20)} ${WT.c[i].n}${WT.c[i].h?` <small>${WT.c[i].h}</small>`:''}</button>`).join('');r.querySelectorAll('button').forEach(b=>b.onclick=()=>{r.innerHTML='';q.value='';q.blur();go(b.dataset.i)})};q.onkeydown=e=>{if(e.key==='Enter'){const l=wtFind(q.value);if(l[0]){r.innerHTML='';q.value='';q.blur();go(l[0])}}}}
/* ---- Seite: Weltkugel ---- */
async function weltPage(sel){
  setNav('home');wtWait('🌍 Weltkugel wird geladen …');try{await wtLoad()}catch(e){return wtErr(e)}if(location.hash.indexOf('#/welt')!==0||/^#\/weltquiz/.test(location.hash))return;
  const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
  app().innerHTML=`<a class="back" href="#/s/erdkunde">← Erdkunde</a><h1>🌍 Weltkugel</h1><div class="wlcols"><div>
  <input id="wlq" class="ans" type="search" placeholder="Land oder Hauptstadt suchen …" autocomplete="off"><div id="wlr" class="chips"></div>
  <div class="chips wlm"><button class="chip on" data-m="land">🗺️ Länder</button><button class="chip" data-m="sat">🛰️ Satellit</button><button class="chip" data-m="tn">🌗 Tag &amp; Nacht</button></div>
  <div class="wlbox" id="wlb"></div>
  <div class="wlzz"><button data-z="1.5">＋</button><button data-z=".67">－</button><button id="wlau">⏸️</button></div>
  <div id="wltn" hidden><label>📅 <b id="wld"></b><input id="wldt" type="range" min="1" max="365" value="172"></label><label>🕐 <b id="wlu"></b><input id="wlut" type="range" min="0" max="23.75" step=".25" value="12"></label><p id="wltx" class="tip"></p><div class="chips"><button class="chip wlj" data-d="80">Frühlingsanfang</button><button class="chip wlj" data-d="172">Sommeranfang</button><button class="chip wlj" data-d="266">Herbstanfang</button><button class="chip wlj" data-d="355">Winteranfang</button></div></div>
  <div class="chips wll">${[['namen','Aa Namen',1],['staedte','🔴 Hauptstädte'],['fluesse','🌊 Flüsse'],['netz','🌐 Gradnetz']].map(l=>`<button class="chip${l[2]?' on':''}" data-l="${l[0]}">${l[1]}</button>`).join('')}</div>
  </div><div id="wlc"><p class="lead">👆 <b>Tippe ein Land an!</b> Mit dem Finger drehst du die Kugel, mit zwei Fingern machst du sie größer.</p></div></div>
  <div class="acts"><a class="act" href="#/atlas">🗺️<b>Atlas</b><small>Karten mit Themen</small></a><a class="act" href="#/atlas/de">🇩🇪<b>Deutschland</b><small>16 Bundesländer</small></a><a class="act" href="#/laender">🏳️<b>Länder &amp; Flaggen</b><small>alle zum Nachschlagen</small></a><a class="act" href="#/weltquiz">🎯<b>Karten-Quiz</b><small>Länder, Flaggen, Städte</small></a><a class="act" href="#/planeten">🪐<b>Planeten</b><small>Sonnensystem</small></a></div>
  <p class="foot">Karten: Natural Earth · Satellitenbild: NASA · Einwohner: UN/Weltbank</p>`;
  const box=$('#wlb'),show=(i,fly)=>{if(!i||!WT.c[i])return;if(fly!==false)G.go(i);else G.set('sel',i);$('#wlc').innerHTML=wtCard(i,{globe:1});wtCardOn($('#wlc'),show)};
  const G=wtGlobe(box,{pick:i=>{if(i)show(i,false)}});window.__G=G;
  wtSearchBox(show);
  const au=$('#wlau');au.onclick=()=>{G.S.auto=!G.S.auto;if(!G.S.auto)G.stop();};const at=setInterval(()=>{if(!au.isConnected)return clearInterval(at);au.textContent=G.S.auto?'⏸️':'▶️'},300);
  document.querySelectorAll('.wlzz [data-z]').forEach(b=>b.onclick=()=>G.zoom(+b.dataset.z));
  document.querySelectorAll('.wll .chip').forEach(b=>b.onclick=()=>{G.S.lay[b.dataset.l]=G.S.lay[b.dataset.l]?0:1;b.classList.toggle('on',!!G.S.lay[b.dataset.l]);G.redraw()});
  const tn=()=>{const d=new Date(2026,0,+$('#wldt').value),u=+$('#wlut').value;G.S.tag=+$('#wldt').value;G.S.utc=u;const su=wtSun(G.S.tag,u),so=G.S.tag>86&&G.S.tag<299,lz=(u+(so?2:1))%24,len=wtTagLen(51,su.lat),mit=13+(so?1:0)-1+.33,hell=Math.abs(((lz-mit+36)%24)-12)<len/2;
    $('#wld').textContent=d.getDate()+'. '+MON[d.getMonth()];$('#wlu').textContent=`${Math.floor(lz)}:${String(Math.round(lz%1*60)).padStart(2,'0')} Uhr in Deutschland`;
    $('#wltx').innerHTML=`In Deutschland ist es gerade <b>${hell?'hell ☀️':'dunkel 🌙'}</b>. Der Tag hat hier ungefähr <b>${wtZ(len,1)} Stunden</b> Sonne. ${su.lat>8?'Die <b>Nordhalbkugel</b> ist zur Sonne geneigt: bei uns Sommerhalbjahr, in Australien Winter.':su.lat<-8?'Die <b>Südhalbkugel</b> ist zur Sonne geneigt: bei uns Winterhalbjahr, in Australien Sommer.':'Tag und Nacht sind jetzt fast überall gleich lang.'}`;G.redraw()};
  $('#wldt').oninput=tn;$('#wlut').oninput=tn;document.querySelectorAll('.wlj').forEach(b=>b.onclick=()=>{$('#wldt').value=b.dataset.d;tn()});
  document.querySelectorAll('.wlm .chip').forEach(b=>b.onclick=async()=>{document.querySelectorAll('.wlm .chip').forEach(x=>x.classList.toggle('on',x===b));$('#wltn').hidden=b.dataset.m!=='tn';if(b.dataset.m==='tn')tn();const ok=await G.mode(b.dataset.m);if(!ok&&$('#wlc'))$('#wlc').innerHTML='<p class="tip">Dieses Gerät kann das Satellitenbild nicht zeigen. Die Länderkarte funktioniert trotzdem.</p>'});
  if(sel&&WT.c[sel])show(sel)}
/* ---- Flache Karte ---- */
function wtFlat(box,opt){
  box.innerHTML='<canvas class="wl2"></canvas>';const cv=box.children[0],c=cv.getContext('2d'),D=Math.min(2,window.devicePixelRatio||1),de=opt.de,BW=1000,BH=de?1330:520;
  const P=de?GEO.geoConicConformal().parallels([48,54]).rotate([-10.4,0]).precision(.1).fitExtent([[40,40],[BW-40,BH-40]],{type:'FeatureCollection',features:WT.bl16}):GEO.geoNaturalEarth1().rotate([-11,0]).fitExtent([[4,4],[BW-4,BH-4]],{type:'Sphere'});
  const gp=GEO.geoPath(P),key=de?'_pd':'_pw';
  if(!WT[key]){const p={};if(de){WT.bl16.forEach(f=>p[f.id]=new Path2D(gp(f)));p._bg=new Path2D('DK,PL,CZ,AT,CH,FR,LU,BE,NL,SE,LI,IT'.split(',').map(i=>gp(WT.f[i])).join(''));p._r=WT.driv.map(f=>[f.properties.n,new Path2D(gp(f)),f])}
    else{for(const i in WT.f)p[i]=new Path2D(gp(WT.f[i])||'');p._lo={};for(const i in WT.fl2)p._lo[i]=new Path2D(gp(WT.fl2[i])||'');p._bd=new Path2D(gp(WT.bd));p._co=new Path2D(gp(WT.coast));p._sp=new Path2D(gp({type:'Sphere'}));p._gr=new Path2D(gp(GEO.geoGraticule10()));p._lk=new Path2D(gp(WT.lak));p._r=WT.riv.map(f=>[f.properties.n,new Path2D(gp(f)),f]);p._m=WT.mt.map(f=>[f.properties,new Path2D(gp(f)),gp.centroid(f)]);p._all=new Path2D();for(const i in WT.f)p._all.addPath(p[i])}WT[key]=p}
  const T=WT[key],ids=de?WT.bl16.map(f=>f.id):Object.keys(WT.f),S={k:1,x:0,y:0,lay:{namen:1,staedte:de?1:0,fluesse:0,netz:0,berge:0},thema:'staaten',sel:null,marks:{},move:false,dirty:true};let W=0,H=0,k0=1,anim=null;
  const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(w===W&&h===H)return;const f=!W;W=w;H=h;cv.width=w*D;cv.height=h*D;cv.style.width=w+'px';cv.style.height=h+'px';k0=Math.min(W/BW,H/BH);if(f||S.k<=k0*1.01)home();S.dirty=true};
  const home=()=>{S.k=k0;S.x=(W-BW*k0)/2;S.y=(H-BH*k0)/2;S.dirty=true};
  const clamp=()=>{S.k=Math.max(k0*.9,Math.min(k0*(de?14:45),S.k));const w=BW*S.k,h=BH*S.k,m=60;S.x=w<W?(W-w)/2:Math.min(m,Math.max(W-w-m,S.x));S.y=h<H?(H-h)/2:Math.min(m,Math.max(H-h-m,S.y))};
  const sc=p=>{const q=P(p);return q?[q[0]*S.k+S.x,q[1]*S.k+S.y]:null};
  const lonY=l=>P([11,l])[1];
  function fill(i){if(S.marks[i])return S.marks[i];if(opt.color)return opt.color(i);return wtThema(S.thema).col(i)}
  function draw(){const k=S.k,z=k/k0;c.setTransform(D,0,0,D,0,0);c.fillStyle=de?'#cfe6f5':(getComputedStyle(document.body).backgroundColor);c.fillRect(0,0,W,H);c.setTransform(D*k,0,0,D*k,D*S.x,D*S.y);
    if(de){c.fillStyle='#e7e5df';c.fill(T._bg);c.strokeStyle='#b8b3a6';c.lineWidth=1/k;c.stroke(T._bg)}
    else{c.fillStyle='#b9dcf3';c.fill(T._sp);if(S.lay.netz){c.strokeStyle='rgba(60,100,150,.35)';c.lineWidth=.6/k;c.stroke(T._gr)}}
    const lo=!de&&S.move&&z<3;
    if(!de&&S.thema==='klima'){c.save();c.clip(T._sp);wtKlima().forEach(b=>{[[b[0],b[1]],[-b[1],-b[0]]].forEach(q=>{c.fillStyle=b[2];c.globalAlpha=.28;const y=lonY(q[1]),h=lonY(q[0])-y;c.fillRect(0,y,BW,h)})});c.globalAlpha=1;c.clip(T._all);wtKlima().forEach(b=>{[[b[0],b[1]],[-b[1],-b[0]]].forEach(q=>{c.fillStyle=b[2];const y=lonY(q[1]),h=lonY(q[0])-y;c.fillRect(0,y,BW,h)})});c.restore()}
    else ids.forEach(i=>{c.fillStyle=i===S.sel?'#ff9f1c':fill(i);c.fill(lo?T._lo[i]:T[i])});
    if(!de&&S.thema==='natur'&&!lo){T._m.forEach(m=>{c.save();c.clip(T._all);c.fillStyle=m[0].d?'rgba(240,200,110,.85)':'rgba(150,105,70,.7)';c.fill(m[1]);c.restore()})}
    if(de){c.strokeStyle='#6b5b45';c.lineWidth=1.2/k;ids.forEach(i=>c.stroke(T[i]))}
    else if(!lo){c.strokeStyle='rgba(90,70,50,.6)';c.lineWidth=.7/k;c.stroke(T._bd);c.strokeStyle='rgba(30,80,120,.5)';c.lineWidth=.5/k;c.stroke(T._co);c.fillStyle='#9ccdee';c.fill(T._lk)}
    if(S.sel&&T[S.sel]){if(S.thema==='klima'){c.fillStyle='rgba(255,159,28,.6)';c.fill(T[S.sel])}c.strokeStyle='#c2410c';c.lineWidth=2.2/k;c.stroke(T[S.sel])}
    if((S.lay.fluesse||S.thema==='natur')&&!lo){c.strokeStyle='#2f7fc1';T._r.forEach(r=>{if(!de&&r[2].properties.r>3+z)return;c.lineWidth=(r[0]?1.6:.8)/k;c.stroke(r[1])})}
    if(!de&&S.lay.netz){[[0,'#dc2626'],[23.44,'#ea580c'],[-23.44,'#ea580c'],[66.56,'#2563eb'],[-66.56,'#2563eb']].forEach(l=>{const a=P([-168.9,l[0]]),b=P([190.9,l[0]]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.strokeStyle=l[1];c.lineWidth=(l[0]?1:1.8)/k;c.stroke()})}
    c.setTransform(D,0,0,D,0,0);const used=[];const put=(t,x,y,o)=>{if(x<-30||y<-10||x>W+30||y>H+10)return false;const s=o.s||12,w=t.length*s*.55+4,a=o.al==='left'?x:x-w/2,b=[a,y-s*.65,a+w,y+s*.65];if(!o.f&&used.some(u=>!(b[2]<u[0]||b[0]>u[2]||b[3]<u[1]||b[1]>u[3])))return false;used.push(b);wtText(c,t,x,y,o);return true};
    if(opt.quiz)return;if(opt.over){try{opt.over(c,sc,z,W,H,put)}catch(e){console.error(e)}if(opt.anim)S.dirty=true}
    if(S.sel){const x=de?wtBL()[S.sel]:WT.c[S.sel];if(x){const q=de?sc(GEO.geoCentroid(WT.bl16.find(f=>f.id===S.sel))):sc([x.x,x.y]);if(q)put(x.n,q[0],q[1],{s:15,b:1,f:1})}}
    if(S.lay.namen){if(de){const B=wtBL();ids.forEach(i=>{if(i===S.sel||S.lay.staedte&&B[i].h===B[i].n)return;const q=sc(B[i].l||GEO.geoCentroid(WT.bl16.find(f=>f.id===i)));put(z<1.5?(B[i].k||B[i].n):B[i].n,q[0],q[1],{s:12,b:1,f:1})});[['Nordsee',[7.2,54.5]],['Ostsee',[12.6,54.75]]].forEach(m=>{const q=sc(m[1]);put(m[0],q[0],q[1],{s:12,c:'#1f5b8a'})});[['Polen',[15.3,52.6]],['Tschechien',[14.2,50.1]],['Österreich',[13.2,47.45]],['Schweiz',[8,47.2]],['Frankreich',[6.2,48.4]],['Belgien',[5.6,50.4]],['Niederlande',[5.8,52.3]],['Dänemark',[9.2,55.2]],['Luxemburg',[6.1,49.75]]].forEach(m=>{const q=sc(m[1]);put(m[0],q[0],q[1],{s:10.5,c:'#78716c'})})}
      else if(S.thema==='kontinente'&&z<2.6)[['Europa',[22,52]],['Asien',[90,45]],['Afrika',[20,5]],['Nordamerika',[-102,45]],['Südamerika',[-60,-12]],['Australien und Ozeanien',[134,-25]],['Antarktis',[20,-80]]].forEach(m=>{const q=sc(m[1]);put(m[0],q[0],q[1],{s:13,b:1})});
      else if(S.thema==='natur'){T._m.map(m=>[m[0],m[2]]).forEach(m=>{if(!m[0].n)return;put(m[0].n,m[1][0]*k+S.x,m[1][1]*k+S.y,{s:11,b:1,c:m[0].d?'#92580c':'#5b3a1e'})})}
      else ids.slice().sort((a,b)=>(WT.c[b].a||0)-(WT.c[a].a||0)).forEach(i=>{if(i===S.sel)return;const x=WT.c[i],px=Math.sqrt(x.a||0)*k*.026;if(px<16)return;const s=Math.max(10,Math.min(16,px/7));if(px<x.n.length*s*.36)return;const q=sc([x.x,x.y]);q&&put(x.n,q[0],q[1],{s})});
      if(!de&&z<4)[['Atlantischer Ozean',[-38,30]],['Pazifischer Ozean',[-145,5]],['Indischer Ozean',[78,-20]],['Arktischer Ozean',[10,83]]].forEach(o=>{const q=sc(o[1]);put(o[0],q[0],q[1],{s:11.5,c:'#1f5b8a',h:'rgba(255,255,255,0)'})})}
    if(de&&S.lay.staedte){const ca=wtBL();for(const i in ca){const x=ca[i];const q=sc(x.c);c.beginPath();c.arc(q[0],q[1],4.5,0,7);c.fillStyle='#dc2626';c.fill();c.strokeStyle='#fff';c.lineWidth=1.3;c.stroke();put(x.h,q[0]+7,q[1]+(z<2?({HE:-7,RP:7,BB:9,BE:-4,HH:6}[i]||0):0),{al:'left',s:11,b:1,c:'#7f1d1d',f:1})}
      WT.dc.forEach(s=>{if(Object.values(ca).some(x=>x.h===s[0]))return;if(!s[3]&&z<1.8)return;const q=sc([s[1],s[2]]);if(put(s[0].replace(' im Breisgau',''),q[0]+5,q[1],{al:'left',s:10.5})){c.beginPath();c.arc(q[0],q[1],2.4,0,7);c.fillStyle='#334155';c.fill()}})}
    if(!de&&S.lay.staedte&&!S.move){for(const i in WT.c){const x=WT.c[i];if(!x.hc||x.u===0)continue;if(z<3&&(x.a||0)<3e5/z)continue;const q=sc(x.hc);if(put(x.h,q[0]+5,q[1],{al:'left',s:10.5,c:'#7f1d1d'})){c.beginPath();c.arc(q[0],q[1],2.8,0,7);c.fillStyle='#dc2626';c.fill()}}if(z>3)WT.cities.forEach(s=>{const q=sc([s[1],s[2]]);if(put(s[0],q[0]+5,q[1],{al:'left',s:10})){c.beginPath();c.arc(q[0],q[1],2,0,7);c.fillStyle='#334155';c.fill()}})}
    if(!de&&(S.lay.berge||S.thema==='natur')){WT.peaks.forEach(p=>{if(p[0]==='Zugspitze'&&z<4)return;const q=sc([p[1],p[2]]);c.beginPath();c.moveTo(q[0],q[1]-6);c.lineTo(q[0]+5,q[1]+3);c.lineTo(q[0]-5,q[1]+3);c.fillStyle='#44403c';c.fill();put(p[0]+' '+wtZ(p[3])+' m',q[0]+7,q[1]-3,{al:'left',s:10,f:z>3})})}
    if(S.lay.fluesse||S.thema==='natur'){const seen={};T._r.forEach(r=>{const n=r[0];if(!n||seen[n]||(!de&&z<2))return;const g=r[2].geometry,l=g.type==='LineString'?g.coordinates:g.coordinates.reduce((a,b)=>b.length>a.length?b:a);if(de&&l.length<4)return;for(const f of [.5,.3,.7]){const m=l[Math.floor(l.length*f)];if(de&&wtBLat(m)===null)continue;const q=sc(m);if(put(n,q[0],q[1]-6,{s:11,c:'#1d5f99'})){seen[n]=1;break}}})}}
  function loop(t){if(!cv.isConnected)return;size();if(anim){const u=Math.min(1,(t-anim.t)/700),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;S.k=Math.exp(Math.log(anim.a[0])*(1-e)+Math.log(anim.b[0])*e);const f=anim.b[0]===anim.a[0]?e:(S.k-anim.a[0])/(anim.b[0]-anim.a[0]);const cx=anim.a[1]*(1-e)+anim.b[1]*e,cy=anim.a[2]*(1-e)+anim.b[2]*e;S.x=W/2-cx*S.k;S.y=H/2-cy*S.k;S.move=u<1;if(u>=1){anim=null;clamp()}S.dirty=true}
    if(S.dirty){S.dirty=false;try{draw()}catch(e){console.error(e)}}requestAnimationFrame(loop)}
  function hit(x,y){const bx=(x-S.x)/S.k,by=(y-S.y)/S.k;let b=null,bd=13;if(!de)for(const i in WT.c){const k=WT.c[i];if((k.a||0)>25000)continue;const q=sc([k.x,k.y]);const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;b=i}}c.setTransform(1,0,0,1,0,0);let h=null;for(const i of (de?['BE','HB','HH',...ids]:ids))if(T[i]&&c.isPointInPath(T[i],bx,by)){h=i;break}if(de)return h;if(opt.quiz)return h||(opt.quiz==='kont'?null:b);if(h&&(WT.c[h].a||0)<25000)return h;return b&&(!h||bd<8&&S.k/k0>4)?b:h}
  wtTouch(cv,{start(){anim=null},drag(dx,dy){S.move=true;S.x+=dx;S.y+=dy;clamp();S.dirty=true},zoom(f,x,y){S.move=true;const o=S.k;S.k=Math.max(k0*.9,Math.min(k0*(de?14:45),S.k*f));const g=S.k/o;S.x=x-(x-S.x)*g;S.y=y-(y-S.y)*g;clamp();S.dirty=true},end(){S.move=false;S.dirty=true},tap(x,y){opt.pick&&opt.pick(hit(x,y))}});
  const to=(k,cx,cy)=>{anim={t:performance.now(),a:[S.k,(W/2-S.x)/S.k,(H/2-S.y)/S.k],b:[k,cx,cy]}};
  const G={S,redraw(){S.dirty=true},home(){to(k0,BW/2,BH/2)},zoom(f){to(Math.max(k0,Math.min(k0*(de?14:45),S.k*f)),(W/2-S.x)/S.k,(H/2-S.y)/S.k)},
    box(a){const q=[[a[0],a[1]],[a[2],a[1]],[a[0],a[3]],[a[2],a[3]],[(a[0]+a[2])/2,a[1]],[(a[0]+a[2])/2,a[3]]].map(p=>P(p)),xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);to(Math.min(W/(x1-x0),H/(y1-y0))*.95,(x0+x1)/2,(y0+y1)/2)},
    go(i){S.sel=i;S.dirty=true;if(de)return;const x=WT.c[i],q=P([x.x,x.y]);if(q)to(Math.max(k0,Math.min(k0*30,Math.min(W,H)/(Math.sqrt((x.a||0)+20000)*.026*2.6))),q[0],q[1])}};
  size();requestAnimationFrame(loop);return G}
function wtBLat(p){for(const f of WT.bl16)if(GEO.geoContains(f,p))return f.id;return null}
function wtKlima(){return[[0,23.44,'#f28b6b','Tropen','Zwischen den Wendekreisen: das ganze Jahr warm, viel Regen am Äquator (Regenwald), sonst Savanne.'],[23.44,40,'#f6c667','Subtropen','Heiße Sommer, milde Winter. Hier liegen viele Wüsten und der Mittelmeerraum.'],[40,66.56,'#8fcf8a','Gemäßigte Zone','Vier Jahreszeiten. Hier liegt Deutschland.'],[66.56,90,'#a9c9ee','Polarzone','Sehr kalt, im Winter wochenlang dunkel, im Sommer wochenlang hell.']]}
function wtThema(t){const st=(v,L)=>{for(let j=0;j<L.length;j++)if(v<L[j][0])return L[j][1];return L[L.length-1][1]};
  const den=[[10,'#fff3d6','unter 10'],[50,'#fdd99b','10–50'],[100,'#fbb466','50–100'],[200,'#ef8a47','100–200'],[500,'#d1552c','200–500'],[1e9,'#8c2d14','über 500']];
  const pop=[[1e6,'#eef6e6','unter 1 Mio.'],[1e7,'#cbe6bb','1–10 Mio.'],[5e7,'#96cc86','10–50 Mio.'],[1e8,'#58a95a','50–100 Mio.'],[5e8,'#24803f','100–500 Mio.'],[1e10,'#0b4d27','über 500 Mio.']];
  const kon={Europa:'#7fb2f0',Asien:'#f5cf6b',Afrika:'#f29c6b',Nordamerika:'#8fd19e',Südamerika:'#e58fb1','Australien und Ozeanien':'#b79be8',Antarktis:'#eef4f8'};
  return {staaten:{n:'🗺️ Staaten',col:i=>WT.col[i],leg:[],t:'Jedes Land hat eine Farbe. So erkennst du die Grenzen.'},
   kontinente:{n:'🧭 Kontinente',col:i=>kon[WT.c[i].k]||'#ddd',leg:Object.keys(kon).map(k=>[kon[k],k]),t:'Es gibt 7 Kontinente. Der größte ist Asien, der kleinste Australien. Russland und die Türkei liegen auf zwei Kontinenten.'},
   natur:{n:'⛰️ Gebirge & Wüsten',col:i=>i==='AQ'||i==='GL'?'#eef4f8':'#cfe3b8',leg:[['#a67c5b','Gebirge'],['#f0c86e','Wüste'],['#2f7fc1','Fluss'],['#44403c','▲ Berg']],t:'Große Gebirge entstehen meist dort, wo Erdplatten zusammenstoßen: Himalaya, Alpen, Anden.'},
   klima:{n:'🌡️ Klimazonen',col:()=>'#ccc',leg:wtKlima().map(k=>[k[2],k[3]]),t:'Vereinfacht nach Breitengraden: Am Äquator scheint die Sonne steil und es ist warm, an den Polen flach und es ist kalt. In Wirklichkeit spielen auch Höhe, Meer und Wind mit.'},
   dichte:{n:'👥 Bevölkerungsdichte',col:i=>i==='AQ'?'#f3f4f6':st(WT.c[i].p/(WT.c[i].a||1),den),leg:den.map(d=>[d[1],d[2]]),t:'Wie viele Menschen leben auf einem Quadratkilometer? Je dunkler, desto enger.'},
   einwohner:{n:'🧑‍🤝‍🧑 Einwohner',col:i=>i==='AQ'?'#f3f4f6':st(WT.c[i].p,pop),leg:pop.map(d=>[d[1],d[2]]),t:'Indien und China haben zusammen fast drei Milliarden Einwohner – mehr als ein Drittel aller Menschen.'},
   eu:{n:'🇪🇺 Europäische Union',col:i=>WT.c[i].e?'#3b6fd8':WT.c[i].k==='Europa'?'#dbe4f3':'#eceae4',leg:[['#3b6fd8','EU-Länder (27)'],['#dbe4f3','andere Länder in Europa']],t:'27 Länder arbeiten in der Europäischen Union zusammen. Das Vereinigte Königreich ist 2020 ausgetreten.'}}[t||'x']}
function wtBL(){return{BW:{n:'Baden-Württemberg',k:'Baden-Württ.',h:'Stuttgart',c:[9.18,48.78],l:[9,48.35],a:35748,p:11.2,f:'Im Schwarzwald entspringen die Quellflüsse der Donau. In Stuttgart werden Autos gebaut.'},BY:{n:'Bayern',h:'München',c:[11.58,48.14],l:[11.6,49],a:70542,p:13.2,f:'Bayern ist das größte Bundesland nach Fläche. Hier steht die Zugspitze (2962 m).'},BE:{n:'Berlin',h:'Berlin',c:[13.4,52.52],l:[13.4,52.62],a:891,p:3.7,f:'Berlin ist Hauptstadt, Bundesland und die größte Stadt Deutschlands.'},BB:{n:'Brandenburg',h:'Potsdam',c:[13.06,52.4],l:[13.75,51.85],a:29654,p:2.6,f:'Brandenburg umschließt Berlin. Im Spreewald fährt man mit Kähnen durch die Kanäle.'},HB:{n:'Bremen',h:'Bremen',c:[8.8,53.08],l:[8.55,53.22],a:420,p:.7,f:'Bremen ist das kleinste Bundesland. Es besteht aus zwei Städten: Bremen und Bremerhaven.'},HH:{n:'Hamburg',h:'Hamburg',c:[9.99,53.55],l:[10.05,53.68],a:755,p:1.9,f:'Hamburg liegt an der Elbe und hat den größten Seehafen Deutschlands.'},HE:{n:'Hessen',h:'Wiesbaden',c:[8.24,50.08],l:[9,50.65],a:21116,p:6.3,f:'In Frankfurt am Main stehen viele Bankhochhäuser und der größte Flughafen Deutschlands.'},MV:{n:'Mecklenburg-Vorpommern',k:'Meckl.-Vorp.',h:'Schwerin',c:[11.41,53.63],l:[12.9,53.98],a:23295,p:1.6,f:'Hier liegen Rügen, die größte deutsche Insel, und die Müritz, der größte See ganz in Deutschland.'},NI:{n:'Niedersachsen',h:'Hannover',c:[9.73,52.37],l:[9,52.75],a:47710,p:8,f:'Niedersachsen reicht von der Nordsee bis zum Harz. In Wolfsburg werden Autos gebaut.'},NW:{n:'Nordrhein-Westfalen',k:'NRW',h:'Düsseldorf',c:[6.78,51.23],l:[7.7,51.55],a:34112,p:18,f:'In NRW leben die meisten Menschen. Das Ruhrgebiet mit Gelsenkirchen, Essen und Dortmund war früher das Zentrum des Bergbaus.'},RP:{n:'Rheinland-Pfalz',k:'Rheinl.-Pfalz',h:'Mainz',c:[8.27,50],l:[7.3,49.85],a:19858,p:4.1,f:'An Rhein und Mosel wird viel Wein angebaut. Trier ist eine der ältesten Städte Deutschlands.'},SL:{n:'Saarland',h:'Saarbrücken',c:[6.99,49.24],l:[6.9,49.42],a:2571,p:1,f:'Das Saarland ist das kleinste Flächenland und kam 1957 zur Bundesrepublik.'},SN:{n:'Sachsen',h:'Dresden',c:[13.74,51.05],l:[13.2,51.32],a:18450,p:4.1,f:'In der Sächsischen Schweiz ragen hohe Sandsteinfelsen auf. In Leipzig begannen 1989 die großen Montagsdemonstrationen.'},ST:{n:'Sachsen-Anhalt',h:'Magdeburg',c:[11.63,52.13],l:[11.7,51.6],a:20464,p:2.1,f:'Im Harz steht der Brocken (1141 m). In Wittenberg lebte Martin Luther.'},SH:{n:'Schleswig-Holstein',k:'Schlesw.-Holst.',h:'Kiel',c:[10.14,54.32],l:[9.55,54.08],a:15804,p:3,f:'Schleswig-Holstein liegt zwischen Nordsee und Ostsee. Der Nord-Ostsee-Kanal verbindet beide Meere.'},TH:{n:'Thüringen',h:'Erfurt',c:[11.03,50.98],l:[11,50.72],a:16202,p:2.1,f:'Durch Thüringen zieht sich der Thüringer Wald mit dem Wanderweg Rennsteig.'}}}
/* ---- Seite: Atlas ---- */
async function atlasPage(a,sel){
  setNav('home');wtWait('🗺️ Atlas wird geladen …');try{await wtLoad()}catch(e){return wtErr(e)}if(location.hash.indexOf('#/atlas')!==0)return;
  if(a==='de')return atlasDe();
  const RG=[['Welt',null],['Europa',[-12,35,42,71]],['Afrika',[-19,-35,52,38]],['Asien',[28,-10,146,68]],['Nordamerika',[-150,8,-55,70]],['Südamerika',[-84,-55,-33,13]],['Ozeanien',[112,-48,180,8]]];
  app().innerHTML=`<a class="back" href="#/s/erdkunde">← Erdkunde</a><h1>🗺️ Atlas</h1><div class="wlcols"><div>
  <input id="wlq" class="ans" type="search" placeholder="Land oder Hauptstadt suchen …" autocomplete="off"><div id="wlr" class="chips"></div>
  <div class="chips wlscr wlth">${['staaten','kontinente','natur','klima','dichte','einwohner','eu'].map((t,j)=>`<button class="chip${j?'':' on'}" data-t="${t}">${wtThema(t).n}</button>`).join('')}</div>
  <div class="wlbox wlflat" id="wlb"></div><div class="wlzz"><button data-z="1.7">＋</button><button data-z=".59">－</button><button id="wlh">🏠</button></div>
  <div id="wlleg" class="wlleg"></div>
  <div class="chips wlscr">${RG.map((r,j)=>`<button class="chip wlrg" data-r="${j}">${r[0]}</button>`).join('')}<a class="chip" href="#/atlas/de">🇩🇪 Deutschland</a></div>
  <div class="chips wll">${[['namen','Aa Namen',1],['staedte','🔴 Städte'],['fluesse','🌊 Flüsse'],['berge','▲ Berge'],['netz','🌐 Gradnetz']].map(l=>`<button class="chip${l[2]?' on':''}" data-l="${l[0]}">${l[1]}</button>`).join('')}</div>
  </div><div id="wlc"><p class="lead">👆 Tippe ein Land an. Oben wählst du aus, <b>was die Karte zeigen soll</b>.</p></div></div>
  <div class="acts"><a class="act" href="#/welt">🌍<b>Weltkugel</b><small>drehen &amp; zoomen</small></a><a class="act" href="#/laender">🏳️<b>Länder &amp; Flaggen</b><small>nachschlagen</small></a><a class="act" href="#/weltquiz">🎯<b>Karten-Quiz</b><small>üben</small></a></div><p class="foot">Karten: Natural Earth (gemeinfrei) · vereinfachte Grenzen</p>`;
  const show=(i,fly)=>{if(!i||!WT.c[i])return;if(fly===false){G.S.sel=i;G.redraw()}else G.go(i);$('#wlc').innerHTML=wtCard(i,{atlas:1});wtCardOn($('#wlc'),show);if(G.S.thema==='klima'){const l=Math.abs(WT.c[i].y),z=wtKlima().find(k=>l>=k[0]&&l<=k[1]);if(z)$('#wlc').insertAdjacentHTML('afterbegin',`<p class="tip">🌡️ Die Mitte von ${WT.c[i].n} liegt in: <b>${z[3]}</b>. ${z[4]}</p>`)}};
  const G=wtFlat($('#wlb'),{pick:i=>i&&show(i,false)});window.__G=G;wtSearchBox(show);
  const th=t=>{G.S.thema=t;const T=wtThema(t);$('#wlleg').innerHTML=(T.leg.length?`<div>${T.leg.map(l=>`<span><i style="background:${l[0]}"></i>${l[1]}</span>`).join('')}</div>`:'')+`<p>${T.t}</p>`;document.querySelectorAll('.wlth .chip').forEach(b=>b.classList.toggle('on',b.dataset.t===t));G.redraw()};th('staaten');
  document.querySelectorAll('.wlth .chip').forEach(b=>b.onclick=()=>th(b.dataset.t));
  document.querySelectorAll('.wlrg').forEach(b=>b.onclick=()=>{const r=RG[+b.dataset.r];r[1]?G.box(r[1]):G.home()});$('#wlh').onclick=()=>G.home();
  document.querySelectorAll('.wlzz [data-z]').forEach(b=>b.onclick=()=>G.zoom(+b.dataset.z));
  document.querySelectorAll('.wll .chip').forEach(b=>b.onclick=()=>{G.S.lay[b.dataset.l]=G.S.lay[b.dataset.l]?0:1;b.classList.toggle('on',!!G.S.lay[b.dataset.l]);G.redraw()});
  if(sel&&WT.c[sel])setTimeout(()=>show(sel),120)}
function atlasDe(){
  app().innerHTML=`<a class="back" href="#/atlas">← Atlas</a><h1>🇩🇪 Deutschland</h1><div class="wlcols"><div><div class="wlbox wlde" id="wlb"></div><div class="wlzz"><button data-z="1.6">＋</button><button data-z=".62">－</button><button id="wlh">🏠</button></div>
  <div class="chips wll">${[['namen','Aa Namen',1],['staedte','🔴 Städte',1],['fluesse','🌊 Flüsse']].map(l=>`<button class="chip${l[2]?' on':''}" data-l="${l[0]}">${l[1]}</button>`).join('')}</div></div><div id="wlc"><p class="lead">👆 Tippe ein <b>Bundesland</b> an. Rote Punkte sind die Landeshauptstädte.</p></div></div>
  <div class="acts"><a class="act" href="#/weltquiz/bl">🎯<b>Bundesländer finden</b><small>auf der Karte</small></a><a class="act" href="#/weltquiz/blh">🏛️<b>Landeshauptstädte</b><small>Quiz</small></a><a class="act" href="#/welt/DE">🌍<b>Deutschland</b><small>auf der Weltkugel</small></a></div>
  <h2>Alle 16 Bundesländer</h2><table class="wtab wlt wtk"><tr><th>Land</th><th>Hauptstadt</th><th>km²</th><th>Mio. Einw.</th></tr>${Object.entries(wtBL()).sort((a,b)=>a[1].n.localeCompare(b[1].n,'de')).map(([i,x])=>`<tr data-i="${i}"><td><b>${x.n}</b></td><td>${x.h}</td><td>${wtZ(x.a)}</td><td>${wtZ(x.p,1)}</td></tr>`).join('')}</table><p class="foot">Einwohner gerundet (nach Zensus 2022)</p>`;
  const show=i=>{if(!i)return;const x=wtBL()[i];G.go(i);const L=Object.values(wtBL()),ra=L.filter(y=>y.a>x.a).length+1,rp=L.filter(y=>y.p>x.p).length+1;$('#wlc').innerHTML=`<article class="wlcard"><header><div><h2>${x.n}</h2><small>Bundesland${['BE','HB','HH'].includes(i)?' und Stadtstaat':''}</small></div></header><p class="wlf">💡 ${x.f}</p><div class="wld"><div><small>Landeshauptstadt</small><b>${x.h}</b></div><div><small>Fläche</small><b>${wtZ(x.a)} km²</b><i>Platz ${ra} von 16</i></div><div><small>Einwohner</small><b>${wtZ(x.p,1)} Millionen</b><i>Platz ${rp} von 16</i></div></div><div class="row2"><button class="wlsp">🔊 Vorlesen</button><button class="wlon go">🌐 Mehr &amp; Fotos</button></div><div class="wlnet"></div></article>`;const el=$('#wlc');el.querySelector('.wlsp').onclick=()=>speak(`${x.n}. Hauptstadt: ${x.h}. ${x.f}`,'de-DE');const on=el.querySelector('.wlon');on.onclick=()=>{on.disabled=true;wtOnline(x.n,el.querySelector('.wlnet'),x.h).then(()=>on.disabled=false)}};
  const G=wtFlat($('#wlb'),{de:1,pick:show,color:i=>({BW:'#f7d08a',BY:'#a8d8a0',BE:'#f3a9a0',BB:'#c5b3e6',HB:'#f3a9a0',HH:'#f5c3dc',HE:'#f3a9a0',MV:'#f7d08a',NI:'#9fd3d6',NW:'#a8d8a0',RP:'#c5b3e6',SL:'#f5c3dc',SN:'#a8d8a0',ST:'#f5c3dc',SH:'#a8d8a0',TH:'#f7d08a'})[i]});window.__G=G;
  $('#wlh').onclick=()=>G.home();document.querySelectorAll('.wlzz [data-z]').forEach(b=>b.onclick=()=>G.zoom(+b.dataset.z));
  document.querySelectorAll('.wll .chip').forEach(b=>b.onclick=()=>{G.S.lay[b.dataset.l]=G.S.lay[b.dataset.l]?0:1;b.classList.toggle('on',!!G.S.lay[b.dataset.l]);G.redraw()});
  document.querySelectorAll('.wlt tr[data-i]').forEach(r=>r.onclick=()=>{show(r.dataset.i);window.scrollTo({top:0,behavior:'smooth'})})}
/* ---- Länder-Lexikon + Vergleich ---- */
async function laenderPage(a,b){
  setNav('home');wtWait('🏳️ Länder werden geladen …');try{await wtLoad()}catch(e){return wtErr(e)}if(location.hash.indexOf('#/laender')!==0)return;
  if(a==='vergleich')return wtVergleich(b);
  const KO=['Alle','Europa','Asien','Afrika','Nordamerika','Südamerika','Australien und Ozeanien'];let k='Alle',so='name',q='';
  app().innerHTML=`<a class="back" href="#/s/erdkunde">← Erdkunde</a><h1>🏳️ Länder &amp; Flaggen</h1><input id="lq" class="ans" type="search" placeholder="Suchen …" autocomplete="off"><div class="chips wlscr">${KO.map(x=>`<button class="chip lk${x==='Alle'?' on':''}" data-k="${x}">${x}</button>`).join('')}</div><div class="chips"><button class="chip ls on" data-s="name">A–Z</button><button class="chip ls" data-s="a">größte Fläche</button><button class="chip ls" data-s="p">meiste Einwohner</button><a class="chip" href="#/laender/vergleich/DE-FR">⚖️ Zwei Länder vergleichen</a></div><p class="hint" id="ln"></p><div id="ll" class="wllist"></div>`;
  const N=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const draw=()=>{let l=WT.ids.filter(i=>WT.c[i].u&&(k==='Alle'||WT.c[i].k===k)&&(!q||N(WT.c[i].n+' '+(WT.c[i].h||'')).includes(N(q))));l.sort((x,y)=>so==='name'?WT.c[x].n.localeCompare(WT.c[y].n,'de'):WT.c[y][so]-WT.c[x][so]);$('#ln').textContent=l.length+' Länder';$('#ll').innerHTML=l.map((i,j)=>`<a href="#/welt/${i}">${wtFlag(i,58)}<span><b>${so==='name'?'':(j+1)+'. '}${WT.c[i].n}</b><small>${so==='a'?wtZ(WT.c[i].a)+' km²':so==='p'?wtMio(WT.c[i].p):WT.c[i].h||''}</small></span></a>`).join('')};
  $('#lq').oninput=e=>{q=e.target.value.trim();draw()};document.querySelectorAll('.lk').forEach(b=>b.onclick=()=>{k=b.dataset.k;document.querySelectorAll('.lk').forEach(x=>x.classList.toggle('on',x===b));draw()});document.querySelectorAll('.ls').forEach(b=>b.onclick=()=>{so=b.dataset.s;document.querySelectorAll('.ls').forEach(x=>x.classList.toggle('on',x===b));draw()});draw()}
function wtVergleich(p){
  let [a,b]=String(p||'DE-FR').split('-');if(!WT.c[a])a='DE';if(!WT.c[b])b='FR';const L=WT.ids.filter(i=>WT.c[i].u||WT.c[i].a>1e5).sort((x,y)=>WT.c[x].n.localeCompare(WT.c[y].n,'de'));const sel=(id,v)=>`<select id="${id}" class="ans">${L.map(i=>`<option value="${i}"${i===v?' selected':''}>${WT.c[i].n}</option>`).join('')}</select>`;
  const A=WT.c[a],B=WT.c[b],bar=(t,x,y,f)=>{const m=Math.max(x,y)||1;return `<div class="wlv"><b>${t}</b>${[[A,x,'#2563eb'],[B,y,'#ea580c']].map(z=>`<div><i style="width:${Math.max(1,z[1]/m*100)}%;background:${z[2]}"></i><span>${z[0].n}: ${f(z[1])}</span></div>`).join('')}</div>`};
  app().innerHTML=`<a class="back" href="#/laender">← Länder</a><h1>⚖️ Länder vergleichen</h1><div class="wl2c">${sel('va',a)}${sel('vb',b)}</div><canvas id="vc" class="wlvc"></canvas><p class="hint">Beide Länder im <b>gleichen Maßstab</b></p>
  <div class="wl2c"><div style="text-align:center">${wtFlag(a,110)}</div><div style="text-align:center">${wtFlag(b,110)}</div></div>
  ${bar('Fläche',A.a,B.a,v=>wtZ(v)+' km²')}${bar('Einwohner',A.p,B.p,wtMio)}${bar('Menschen je km²',A.p/A.a,B.p/B.a,v=>wtZ(v,v<10?1:0))}
  <table class="wtab wtk wtf"><tr><th></th><th>${A.n}</th><th>${B.n}</th></tr><tr><td>Hauptstadt</td><td>${A.h||'–'}</td><td>${B.h||'–'}</td></tr><tr><td>Kontinent</td><td>${A.k}</td><td>${B.k}</td></tr><tr><td>Sprachen</td><td>${A.s||'–'}</td><td>${B.s||'–'}</td></tr><tr><td>Geld</td><td>${A.w||'–'}</td><td>${B.w||'–'}</td></tr></table>`;
  const go2=()=>go('#/laender/vergleich/'+$('#va').value+'-'+$('#vb').value);$('#va').onchange=go2;$('#vb').onchange=go2;
  const cv=$('#vc'),W=cv.clientWidth,H=Math.round(W*.5),D=Math.min(2,devicePixelRatio||1),c=cv.getContext('2d');cv.width=W*D;cv.height=H*D;cv.style.height=H+'px';c.scale(D,D);
  const pr=i=>GEO.geoOrthographic().rotate([-WT.c[i].x,-WT.c[i].y]).clipAngle(90).precision(.3).translate([0,0]).scale(1000);const bb=i=>GEO.geoPath(pr(i)).bounds(WT.f[i]);const Q=[bb(a),bb(b)],mw=Math.max(...Q.map(q=>q[1][0]-q[0][0])),mh=Math.max(...Q.map(q=>q[1][1]-q[0][1])),s=Math.min((W/2-16)/mw,(H-16)/mh);
  [[a,'#2563eb'],[b,'#ea580c']].forEach((z,j)=>{const q=Q[j],P=pr(z[0]).scale(1000*s).translate([W*(j?.75:.25)-(q[0][0]+q[1][0])/2*s,H/2-(q[0][1]+q[1][1])/2*s]);c.beginPath();GEO.geoPath(P,c)(WT.f[z[0]]);c.fillStyle=z[1];c.globalAlpha=.85;c.fill();c.globalAlpha=1})}
/* ---- Karten-Quiz ---- */
function wqArten(){return{land:['📍','Land finden','Tippe das Land auf der Karte an'],flagge:['🏳️','Flaggen','Welches Land hat diese Flagge?'],stadt:['🏛️','Hauptstädte','Wie heißt die Hauptstadt?'],umriss:['✂️','Umrisse','Welches Land sieht so aus?'],kont:['🧭','Kontinente & Ozeane','Tippe sie auf der Karte an'],bl:['🇩🇪','Bundesländer finden','Tippe sie auf der Karte an'],blh:['🏛️','Landeshauptstädte','Welche Stadt gehört zum Land?']}}
function wqPool(k){const e='DE FR IT ES PT PL AT CH NL BE DK SE NO FI GB IE GR TR RU UA US CA MX BR AR CL PE CO EG MA DZ KE NG ZA ET MG CN IN JP AU NZ ID TH VN SA IR KR MN KZ PK IS CZ HU RO CU'.split(' ');return k==='leicht'?e:k==='alle'?WT.st:WT.st.filter(i=>WT.c[i].k===k)}
async function weltQuiz(art,raum){
  setNav('home');wtWait('🎯 Quiz wird geladen …');try{await wtLoad()}catch(e){return wtErr(e)}if(location.hash.indexOf('#/weltquiz')!==0)return;const AR=wqArten();
  if(!AR[art]){app().innerHTML=`<a class="back" href="#/s/erdkunde">← Erdkunde</a><h1>🎯 Karten-Quiz</h1><div class="acts">${Object.entries(AR).map(([i,x])=>`<a class="act" href="#/weltquiz/${i}">${x[0]}<b>${x[1]}</b><small>${x[2]}</small>${(P['wq_'+i]||{}).n?`<small>⭐ ${P['wq_'+i].r} von ${P['wq_'+i].n} richtig</small>`:''}</a>`).join('')}</div>`;return}
  const wahl=['land','flagge','stadt','umriss'].includes(art);
  if(wahl&&!raum){app().innerHTML=`<a class="back" href="#/weltquiz">← Karten-Quiz</a><h1>${AR[art][0]} ${AR[art][1]}</h1><p class="lead">Womit möchtest du üben?</p><div class="acts">${[['leicht','🙂','Bekannte Länder'],['Europa','🏰','Europa'],['Asien','🐼','Asien'],['Afrika','🦁','Afrika'],['Nordamerika','🗽','Nordamerika'],['Südamerika','🦙','Südamerika'],['Australien und Ozeanien','🦘','Ozeanien'],['alle','🌍','Alle Länder (schwer)']].map(x=>`<a class="act" href="#/weltquiz/${art}/${encodeURIComponent(x[0])}">${x[1]}<b>${x[2]}</b></a>`).join('')}</div>`;return}
  raum=decodeURIComponent(raum||'');const Z={n:0,ok:0};let queue=[],last=null,G=null;
  const pool=()=>{let l=wqPool(raum);if(art==='umriss')l=l.filter(i=>(WT.c[i].a||0)>2000);if(art==='land')l=l.filter(i=>(WT.c[i].a||0)>(raum==='alle'||raum==='Australien und Ozeanien'?600:2000));if(art==='stadt')l=l.filter(i=>WT.c[i].h&&WT.c[i].h.replace('-Stadt','')!==WT.c[i].n);return l};
  const src=art==='bl'||art==='blh'?Object.keys(wtBL()):art==='kont'?['Europa','Asien','Afrika','Nordamerika','Südamerika','Australien','Antarktis','Atlantischer Ozean','Pazifischer Ozean','Indischer Ozean']:pool();
  const nx=()=>{if(!queue.length)queue=shuffle(src).filter(x=>x!==last||src.length<2);return last=queue.shift()};
  const map=art==='land'||art==='kont'||art==='bl',back=wahl?'#/weltquiz/'+art:'#/weltquiz';
  const score=ok=>{Z.n++;if(ok)Z.ok++;const r=P['wq_'+art]||(P['wq_'+art]={n:0,r:0});r.n++;if(ok)r.r++;save();const s=$('#wqs');if(s)s.textContent=`⭐ ${Z.ok}/${Z.n}`};
  const fb=(ok,h)=>{$('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${ok?pick(PRAISE):'Nicht ganz.'}</b> ${h}</div>${Z.n%10===0?`<div class="round">🎉 ${Z.n} Fragen geschafft – ${Z.ok} richtig!</div>`:''}<button id="nxt" class="go">Weiter ▶</button>`;$('#nxt').onclick=frage;$('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})};
  const facts=i=>WT.c[i].f?`<br>💡 ${WT.c[i].f}`:'';
  app().innerHTML=`<div class="stop"><a href="${back}">✕ Ende</a><b style="flex:1;text-align:center">${AR[art][0]} ${AR[art][1]}</b><span id="wqs">⭐ 0/0</span></div><div class="wlq" id="wqq"></div>${map?`<div class="wlbox ${art==='bl'?'wlde':'wlflat'}" id="wlb"></div><div class="wlzz"><button data-z="1.7">＋</button><button data-z=".59">－</button><button id="wlh">🏠</button></div>`:'<div id="wqo"></div>'}<div id="fb"></div>`;
  let cur=null,done=false;const BOX={Europa:[-12,35,42,71],Afrika:[-19,-35,52,38],Asien:[28,-10,146,68],Nordamerika:[-120,8,-55,62],Südamerika:[-84,-55,-33,13],'Australien und Ozeanien':[112,-48,180,8]};
  if(map){G=wtFlat($('#wlb'),{quiz:art,de:art==='bl',pick:tap,color:i=>art==='bl'?'#d9e6cf':art==='kont'?wtThema('kontinente').col(i):(raum&&BOX[raum]&&WT.c[i].k!==raum?'#e5e2da':'#d9e6cf')});window.__G=G;$('#wlh').onclick=()=>BOX[raum]?G.box(BOX[raum]):G.home();document.querySelectorAll('.wlzz [data-z]').forEach(b=>b.onclick=()=>G.zoom(+b.dataset.z));if(BOX[raum])setTimeout(()=>G.box(BOX[raum]),80)}
  function tap(i){if(done)return;
    if(art==='kont'){const zi=cur;let ist='';if(i)ist=WT.c[i].k==='Australien und Ozeanien'?'Australien':WT.c[i].k;else{const s=G.S,P0=GEO.geoNaturalEarth1().rotate([-11,0]).fitExtent([[4,4],[996,516]],{type:'Sphere'});const l=P0.invert([(tap.x-s.x)/s.k,(tap.y-s.y)/s.k]);if(l){const x=l[0],y=l[1];ist=y<-60?'Südlicher Ozean':y>68?'Arktischer Ozean':(x>-70&&x<20&&!(y>0&&x<-70)&&!(y>9&&x<-83))||(y>9&&x>-98&&x<=-70)?'Atlantischer Ozean':x>=20&&x<(y<-10?146:98)&&y<30?'Indischer Ozean':x>=98||x<=-70?'Pazifischer Ozean':''}}if(!ist)return;done=true;const ok=ist===zi;if(zi.includes('Ozean')===false)WT.ids.forEach(j=>{const k=WT.c[j].k;if(k===zi||zi==='Australien'&&k==='Australien und Ozeanien')G.S.marks[j]='#22c55e';else if(!ok&&i&&k===WT.c[i].k)G.S.marks[j]='#f87171'});G.redraw();score(ok);return fb(ok,ok?`Das ist ${zi}.`:`Das war: <b>${ist}</b>.${zi.includes('Ozean')?'':' '+zi+' ist grün.'}`)}
    if(!i)return;done=true;const ok=i===cur;G.S.marks[cur]='#22c55e';if(!ok)G.S.marks[i]='#f87171';G.redraw();score(ok);
    if(art==='bl'){const B=wtBL();return fb(ok,ok?`${B[cur].n} – Hauptstadt: ${B[cur].h}.`:`Das ist ${B[i].n}. <b>${B[cur].n}</b> ist grün.`)}
    if(!ok){const x=WT.c[cur];G.box([Math.max(-168,x.x-22),Math.max(-60,x.y-14),Math.min(188,x.x+22),Math.min(80,x.y+14)])}fb(ok,(ok?'':`Das ist ${WT.c[i].n}. <b>${WT.c[cur].n}</b> ist grün.`)+facts(cur))}
  if(G){const cv=$('#wlb canvas'),o=cv.onpointerup;cv.onpointerup=e=>{const b=cv.getBoundingClientRect();tap.x=e.clientX-b.left;tap.y=e.clientY-b.top;o(e)}}
  function frage(){cur=nx();done=false;$('#fb').innerHTML='';
    if(map){G.S.marks={};if(Z.n&&!BOX[raum])G.home();else if(Z.n)G.box(BOX[raum]);G.redraw();$('#wqq').innerHTML=`Wo ${art==='kont'?'ist':'liegt'} <b>${art==='bl'?wtBL()[cur].n:art==='kont'?cur:WT.c[cur].n}</b>?`+(art==='land'?' '+wtFlag(cur,34):'');window.scrollTo(0,0);return}
    let opts,a,q,n;if(art==='blh'){const B=wtBL();a=B[cur].h;q=`Hauptstadt von <b>${B[cur].n}</b>?`;opts=shuffle(Object.keys(B).filter(i=>i!==cur)).slice(0,3).map(i=>B[i].h);n=`${B[cur].n}: ${a}. ${B[cur].f}`}
    else{const c=WT.c[cur],nah=shuffle(pool().filter(i=>i!==cur&&WT.c[i].k===c.k)).concat(shuffle(pool().filter(i=>i!==cur&&WT.c[i].k!==c.k))).slice(0,3);if(art==='stadt'){a=c.h;q=`Wie heißt die Hauptstadt? <b>${c.n}</b> ${wtFlag(cur,40)}`;opts=nah.map(i=>WT.c[i].h)}else{a=c.n;q=art==='flagge'?`Welches Land hat diese Flagge?<div>${wtFlag(cur,190)}</div>`:'Welches Land hat diesen Umriss?<div><canvas id="wqc" width="520" height="400" class="wlum"></canvas></div>';opts=nah.map(i=>WT.c[i].n)}n=`${c.n}${c.h?' – Hauptstadt: '+c.h:''}.${facts(cur)}`}
    opts=shuffle([a,...opts]);$('#wqq').innerHTML=q;$('#wqo').innerHTML=`<div class="opts">${opts.map(o=>`<button class="opt">${o}</button>`).join('')}</div>`;
    if(art==='umriss'){const cx=$('#wqc').getContext('2d'),P=GEO.geoOrthographic().rotate([-WT.c[cur].x,-WT.c[cur].y]).fitExtent([[16,16],[504,384]],WT.f[cur]);cx.beginPath();GEO.geoPath(P,cx)(WT.f[cur]);cx.fillStyle='#15803d';cx.fill()}
    document.querySelectorAll('#wqo .opt').forEach(b=>b.onclick=()=>{if(done)return;done=true;const ok=b.textContent===a;document.querySelectorAll('#wqo .opt').forEach(x=>{x.disabled=true;if(x.textContent===a)x.classList.add('good')});if(!ok){b.classList.add('bad');if(art!=='umriss')fhAdd(Q(q,a,{kind:'choice',opts,steps:n}),'erdkunde',AR[art][1])}score(ok);fb(ok,n)});window.scrollTo(0,0)}
  frage()}
