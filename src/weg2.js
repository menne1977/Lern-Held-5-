/* ===== Rechenweg 2: Gleichungen, Geometrie, Funktionen, Ableiten, Integrieren, Trigonometrie, Logarithmus, Dreisatz, Einheiten, Statistik – mit Bildern (nur Funktionsdeklarationen) ===== */
function w2svg(inner,h){return `<svg class="bild" viewBox="0 0 320 ${h||200}" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="13">${inner}</svg>`}
function w2t(x,y,s,o){o=o||{};return `<text x="${x}" y="${y}" text-anchor="${o.a||'middle'}" fill="${o.c||'#334155'}"${o.b?' font-weight="bold"':''}${o.s?` font-size="${o.s}"`:''}>${s}</text>`}
function w2ln(x1,y1,x2,y2,c,w,d){return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||'#334155'}" stroke-width="${w||2}"${d?` stroke-dasharray="${d}"`:''}/>`}
function w2fig(h,svg){return `<figure style="margin:10px 0">${svg}${h?`<figcaption class="hint" style="text-align:center">${h}</figcaption>`:''}</figure>`}
function w2put(h,fig){const i=h.indexOf('</h3>');return i<0?fig+h:h.slice(0,i+5)+fig+h.slice(i+5)}
function w2n(x){return fmt(Math.round(x*1e4)/1e4)}
/* ---------- Polynome (Variable x, Grad bis 5) ---------- */
function w2poly(s){
  s=String(s).toLowerCase().replace(/\s+/g,'').replace(/[−–]/g,'-').replace(/[·*×]/g,'').replace(/,/g,'.').replace(/²/g,'^2').replace(/³/g,'^3');
  if(!s||/[^0-9x.+\-^]/.test(s))return null;if(s[0]!=='+'&&s[0]!=='-')s='+'+s;
  const re=/([+-])(\d*\.?\d*)(x(?:\^(\d+))?)?/y;let i=0;const P={};
  while(i<s.length){re.lastIndex=i;const m=re.exec(s);if(!m||!m[0].length)return null;
    const hasX=!!m[3];if(!hasX&&m[2]==='')return null;let c=m[2]===''?1:parseFloat(m[2]);if(isNaN(c))return null;if(m[1]==='-')c=-c;
    const k=hasX?(m[4]?+m[4]:1):0;if(k>5)return null;P[k]=(P[k]||0)+c;i+=m[0].length}
  return P}
function w2pc(P,k){return P[k]||0}
function w2pdeg(P){let d=-1;Object.keys(P).forEach(k=>{if(Math.abs(P[k])>1e-12&&+k>d)d=+k});return d}
function w2peval(P,x){return Object.keys(P).reduce((s,k)=>s+P[k]*Math.pow(x,+k),0)}
function w2psub(A,B){const R={};Object.keys(A).forEach(k=>R[k]=(R[k]||0)+A[k]);Object.keys(B).forEach(k=>R[k]=(R[k]||0)-B[k]);return R}
function w2ps(P,plain){const ks=Object.keys(P).map(Number).filter(k=>Math.abs(P[k])>1e-12).sort((a,b)=>b-a);if(!ks.length)return'0';
  return ks.map((k,i)=>{const c=P[k],a=Math.abs(c);let t=(a===1&&k>0)?'':w2n(a);if(k>0)t+='x'+(k>1?(plain?'²³⁴⁵'[k-2]:`<sup>${k}</sup>`):'');return(i?(c<0?' − ':' + '):(c<0?'−':''))+t}).join('')}
function w2pder(P){const R={};Object.keys(P).forEach(k=>{k=+k;if(k>0)R[k-1]=P[k]*k});return R}
function w2pint(P){const R={};Object.keys(P).forEach(k=>{k=+k;R[k+1]=P[k]/(k+1)});return R}
/* ---------- Schaubild ---------- */
function w2plot(curves,o){
  o=o||{};const x0=o.x0!=null?o.x0:-5,x1=o.x1!=null?o.x1:5,N=200;let ys=[];
  curves.forEach(c=>{for(let i=0;i<=N;i++){const y=c.f(x0+(x1-x0)*i/N);if(isFinite(y))ys.push(y)}});
  let y0=Math.min(0,...ys),y1=Math.max(0,...ys);y0=Math.max(y0,-12);y1=Math.min(y1,12);if(y1-y0<2){y0-=1;y1+=1}const pad=(y1-y0)*.08;y0-=pad;y1+=pad;
  const W=320,H=240,ml=28,mr=10,mt=10,mb=22,pw=W-ml-mr,ph=H-mt-mb,px=x=>ml+(x-x0)/(x1-x0)*pw,py=y=>mt+ph-(y-y0)/(y1-y0)*ph;
  let s='<rect x="0" y="0" width="320" height="240" fill="#fff"/>';
  const sx=Math.max(1,Math.ceil((x1-x0)/10)),sy=Math.max(1,Math.ceil((y1-y0)/8));
  for(let x=Math.ceil(x0/sx)*sx;x<=x1;x+=sx){s+=w2ln(px(x),mt,px(x),mt+ph,'#e2e8f0',1)+(x?w2t(px(x),H-8,x,{s:10}):'')}
  for(let y=Math.ceil(y0/sy)*sy;y<=y1;y+=sy){s+=w2ln(ml,py(y),ml+pw,py(y),'#e2e8f0',1)+(y?w2t(ml-4,py(y)+3,y,{a:'end',s:10}):'')}
  if(y0<0&&y1>0)s+=w2ln(ml,py(0),ml+pw,py(0),'#334155',1.5);if(x0<0&&x1>0)s+=w2ln(px(0),mt,px(0),mt+ph,'#334155',1.5);
  if(o.fill){const f=o.fill,pts=[];for(let i=0;i<=60;i++){const x=f.a+(f.b-f.a)*i/60;pts.push(px(x)+','+py(Math.max(y0,Math.min(y1,f.f(x)))))}s+=`<polygon points="${px(f.a)},${py(0)} ${pts.join(' ')} ${px(f.b)},${py(0)}" fill="#93c5fd" fill-opacity=".6" stroke="none"/>`}
  curves.forEach(c=>{let d='',pen=false;for(let i=0;i<=N;i++){const x=x0+(x1-x0)*i/N,y=c.f(x);if(!isFinite(y)||y<y0||y>y1){pen=false;continue}d+=(pen?'L':'M')+px(x).toFixed(1)+' '+py(y).toFixed(1);pen=true}s+=`<path d="${d}" fill="none" stroke="${c.c}" stroke-width="2.5"/>`});
  (o.pts||[]).forEach(p=>{if(p.x<x0||p.x>x1||p.y<y0||p.y>y1)return;s+=`<circle cx="${px(p.x)}" cy="${py(p.y)}" r="4.5" fill="${p.c||'#dc2626'}"/>`+(p.l?w2t(px(p.x)+6,py(p.y)-7,p.l,{a:'start',s:11,c:p.c||'#dc2626',b:1}):'')});
  if(o.extra)s+=o.extra(px,py);
  curves.forEach((c,i)=>{if(c.l)s+=w2t(ml+8,mt+14+i*15,c.l,{a:'start',c:c.c,b:1,s:12})});
  return w2svg(s,240)}
/* ---------- Gleichungen ---------- */
function w2waage(L,R){return w2svg(`${w2ln(160,60,160,150,'#64748b',5)}<polygon points="130,160 190,160 160,140" fill="#64748b"/>${w2ln(60,60,260,60,'#334155',5)}${w2ln(60,60,45,100,'#94a3b8',2)}${w2ln(60,60,75,100,'#94a3b8',2)}${w2ln(260,60,245,100,'#94a3b8',2)}${w2ln(260,60,275,100,'#94a3b8',2)}<path d="M35 100 H85 Q80 125 60 125 Q40 125 35 100Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><path d="M235 100 H285 Q280 125 260 125 Q240 125 235 100Z" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>${w2t(60,148,L,{c:'#1d4ed8',b:1,s:14})}${w2t(260,148,R,{c:'#b91c1c',b:1,s:14})}${w2t(160,185,'beide Seiten gleich schwer (=)',{s:12})}`,200)}
function w2lin(P1,P2,raw){
  const a1=w2pc(P1,1),b1=w2pc(P1,0),a2=w2pc(P2,1),b2=w2pc(P2,0),L=w2ps(P1,1),R=w2ps(P2,1),eq=(A,B)=>w2ps(A)+' = '+w2ps(B);
  let h=`<h3>${eq(P1,P2)}</h3>`+w2fig('Eine Gleichung ist wie eine Waage: Was du links machst, musst du rechts auch machen.',w2waage(L,R));let st=[],A={0:b1,1:a1},B={0:b2,1:a2};
  st.push(`Gleichung: <b>${eq(A,B)}</b>. Gesucht ist die Zahl für <b>x</b>, bei der beide Seiten gleich sind.`);
  if(a2){st.push(`Die x-Terme sollen auf <b>eine</b> Seite. Rechne auf beiden Seiten <b>${a2>0?'−':'+'} ${w2n(Math.abs(a2))}x</b>:`);A={0:b1,1:a1-a2};B={0:b2,1:0};st.push(eq(A,B)+'  ✔')}
  const a=a1-a2;
  if(Math.abs(a)<1e-12){return h+'<ol><li>'+st.join('</li><li>')+'</li></ol>'+(Math.abs(b1-b2)<1e-12?'<p>Beide Seiten sind immer gleich: <b>unendlich viele Lösungen</b> (jede Zahl passt).</p>':`<p>Es bleibt ${w2n(b1)} = ${w2n(b2)} übrig – das ist falsch: <b>keine Lösung</b>.</p>`)}
  if(b1){st.push(`Die Zahlen ohne x sollen auf die andere Seite. Rechne auf beiden Seiten <b>${b1>0?'−':'+'} ${w2n(Math.abs(b1))}</b>:`);A={0:0,1:a};B={0:b2-b1,1:0};st.push(`${w2ps(A)} = ${w2n(b2-b1)}  ✔`)}
  const r=(b2-b1)/a;st.push(`Teile auf beiden Seiten durch <b>${w2n(a)}</b> (der Faktor vor dem x):`);st.push(`x = ${w2n(b2-b1)} : ${w2n(a)} = <b>${w2n(r)}</b>`);
  h+='<ol><li>'+st.join('</li><li>')+'</li></ol>';
  h+=`<p>🔎 <b>Probe:</b> Setze ${w2n(r)} für x ein.<br>Links: ${w2n(w2peval(P1,r))} · Rechts: ${w2n(w2peval(P2,r))} ${Math.abs(w2peval(P1,r)-w2peval(P2,r))<1e-9?'→ gleich ✔':'→ ungleich ✘'}</p>`;
  if(Number.isInteger(b2-b1)&&Number.isInteger(a)&&(b2-b1)%a)h+=`<p>Als Bruch: x = ${wgFrT(b2-b1,a)}${(b2-b1)/a<0&&a<0?'':''}</p>`;
  if(wegDeep())h+=wgBox('⚠️','<b>Typische Fehler:</b> Beim Umformen <b>nur auf einer Seite</b> rechnen · das Vorzeichen beim Verschieben vergessen (+5 wird zu −5) · durch den Faktor teilen, aber die Zahl auf der anderen Seite nicht mitteilen.');
  return h}
function w2quad(P,raw){
  const a=w2pc(P,2),b=w2pc(P,1),c=w2pc(P,0),D=b*b-4*a*c,f=x=>a*x*x+b*x+c;
  let h=`<h3>${w2ps(P)} = 0</h3>`,st=[];
  st.push(`Normalform <b>a·x² + b·x + c = 0</b> mit <b>a = ${w2n(a)}, b = ${w2n(b)}, c = ${w2n(c)}</b>`);
  st.push(`<b>Diskriminante</b> D = b² − 4·a·c = ${w2n(b)}² − 4 · ${w2n(a)} · ${w2n(c)} = ${w2n(b*b)} − ${w2n(4*a*c)} = <b>${w2n(D)}</b>`);
  const pts=[];let res='';
  if(D<-1e-12){st.push('D ist <b>negativ</b> → die Parabel schneidet die x-Achse nicht. <b>Keine (reelle) Lösung.</b>');res=''}
  else if(Math.abs(D)<1e-12){const x=-b/(2*a);st.push(`D = 0 → <b>eine Lösung</b> (die Parabel berührt die x-Achse): x = −b : (2a) = ${w2n(-b)} : ${w2n(2*a)} = <b>${w2n(x)}</b>`);pts.push({x,y:0,l:'x='+w2n(x)})}
  else{const s=Math.sqrt(D),x1=(-b+s)/(2*a),x2=(-b-s)/(2*a);st.push(`D &gt; 0 → <b>zwei Lösungen</b>. <b>Mitternachtsformel:</b> x = (−b ± √D) : (2a) = (${w2n(-b)} ± √${w2n(D)}) : ${w2n(2*a)}`);
    st.push(`x₁ = (${w2n(-b)} + ${w2n(s)}) : ${w2n(2*a)} = <b>${w2n(x1)}</b>`);st.push(`x₂ = (${w2n(-b)} − ${w2n(s)}) : ${w2n(2*a)} = <b>${w2n(x2)}</b>`);pts.push({x:x1,y:0,l:w2n(x1)},{x:x2,y:0,l:w2n(x2)});
    st.push(`🔎 Probe mit x₁: ${w2n(a)} · ${w2n(x1)}² + ${w2n(b)} · ${w2n(x1)} + ${w2n(c)} = ${w2n(f(x1))} ✔`)}
  const xs=-b/(2*a),ys=f(xs);pts.push({x:xs,y:ys,l:'S',c:'#16a34a'});
  let lo=Math.min(xs,...pts.map(p=>p.x))-2,hi=Math.max(xs,...pts.map(p=>p.x))+2;
  h+=w2fig('Parabel: Die Lösungen sind die Stellen, an denen sie die x-Achse schneidet. S = Scheitelpunkt.',w2plot([{f,c:'#2563eb',l:'y = '+w2ps(P,1)}],{x0:lo,x1:hi,pts}));
  h+='<ol><li>'+st.join('</li><li>')+'</li></ol>'+`<p><b>Scheitelpunkt:</b> S(${w2n(xs)} | ${w2n(ys)}) – die Parabel ist nach ${a>0?'oben':'unten'} geöffnet.</p>`;
  if(Math.abs(a-1)<1e-12&&D>=0)h+=`<p><b>p-q-Formel:</b> p = ${w2n(b)}, q = ${w2n(c)}: x = −p/2 ± √((p/2)² − q) = ${w2n(-b/2)} ± √${w2n(b*b/4-c)}. <b>Satz von Vieta:</b> x₁ + x₂ = ${w2n(-b)} und x₁ · x₂ = ${w2n(c)}.</p>`;
  if(wegDeep())h+=wgBox('⚠️','<b>Typischer Fehler:</b> Erst alles auf eine Seite bringen, sodass rechts <b>0</b> steht. Das Vorzeichen von b nicht vergessen: −b bedeutet das Gegenteil von b. Die Wurzel gilt für den <b>ganzen</b> Zähler, ± bedeutet zwei Rechnungen.');
  return h}
function w2func(P,raw){
  const d=w2pdeg(P),f=x=>w2peval(P,x);let h=`<h3>f(x) = ${w2ps(P)}</h3>`,xs=[-2,-1,0,1,2];
  const tab=`<table class="wtab"><tr><th>x</th>${xs.map(x=>`<td>${x}</td>`).join('')}</tr><tr><th>f(x)</th>${xs.map(x=>`<td>${w2n(f(x))}</td>`).join('')}</tr></table>`;
  let extra=null,txt='';
  if(d<=1){const m=w2pc(P,1),b=w2pc(P,0);txt=`<p><b>Gerade:</b> y = m·x + b. <b>Steigung m = ${w2n(m)}</b> (bei 1 nach rechts geht es ${w2n(Math.abs(m))} ${m>=0?'hoch':'runter'}), <b>y-Achsenabschnitt b = ${w2n(b)}</b> (hier schneidet sie die y-Achse).${m?` <b>Nullstelle:</b> 0 = ${w2n(m)}·x + ${w2n(b)} → x = ${w2n(-b/m)}.`:''}</p>`;
    extra=(px,py)=>w2ln(px(0),py(b),px(1),py(b),'#16a34a',2,'4 3')+w2ln(px(1),py(b),px(1),py(b+m),'#16a34a',2,'4 3')+w2t(px(.5),py(b)+14,'1',{c:'#16a34a',b:1})+w2t(px(1)+8,py(b+m/2),w2n(m),{a:'start',c:'#16a34a',b:1})}
  else if(d===2)txt='<p><b>Parabel</b> (Grad 2). Die Nullstellen und den Scheitelpunkt findest du mit „löse x^2…=0“.</p>';else txt=`<p>Funktion vom Grad ${d}.</p>`;
  const pts=[{x:0,y:f(0),l:'(0|'+w2n(f(0))+')',c:'#16a34a'}];
  h+=w2fig('Schaubild',w2plot([{f,c:'#2563eb',l:'y = '+w2ps(P,1)}],{pts,extra}))+'<p><b>Wertetabelle</b> (setze für x Zahlen ein und rechne f(x) aus):</p>'+tab+txt;return h}
function w2deriv(P){
  const D=w2pder(P);let h=`<h3>Ableitung von f(x) = ${w2ps(P)}</h3>`,st=[];
  h+=wgBox('📘','<b>Potenzregel:</b> Aus <b>c·x<sup>n</sup></b> wird <b>c·n·x<sup>n−1</sup></b> (Hochzahl nach vorn holen und um 1 verkleinern). Eine Zahl allein (ohne x) wird zu 0. Die Ableitung gibt die <b>Steigung</b> der Kurve an.');
  Object.keys(P).map(Number).sort((a,b)=>b-a).forEach(k=>{const c=P[k];if(Math.abs(c)<1e-12)return;st.push(k===0?`${w2n(c)} → <b>0</b> (eine Zahl ohne x)`:`${w2n(c)}x${k>1?'<sup>'+k+'</sup>':''} → ${w2n(c)} · ${k} · x<sup>${k}−1</sup> = <b>${w2ps({[k-1]:c*k})}</b>`)});
  h+='<ol><li>'+st.join('</li><li>')+'</li></ol>'+`<p>Ergebnis: <b>f′(x) = ${w2ps(D)}</b></p>`;
  const x=1;h+=`<p>🔎 Beispiel: An der Stelle x = 1 ist die Steigung f′(1) = ${w2n(w2peval(D,1))} (f(1) = ${w2n(w2peval(P,1))}).</p>`;
  h+=w2fig('Blau: f(x) · Rot: Steigung f′(x). Wo f′ = 0 ist, hat f einen Hoch- oder Tiefpunkt.',w2plot([{f:z=>w2peval(P,z),c:'#2563eb',l:'f(x)'},{f:z=>w2peval(D,z),c:'#dc2626',l:'f′(x)'}]));return h}
function w2integ(P,a,b){
  const F=w2pint(P);let h=`<h3>∫ ${w2ps(P)} dx${a!=null?` von ${w2n(a)} bis ${w2n(b)}`:''}</h3>`,st=[];
  h+=wgBox('📘','<b>Stammfunktion:</b> Aus <b>c·x<sup>n</sup></b> wird <b>c : (n+1) · x<sup>n+1</sup></b> (Hochzahl um 1 größer, dann durch die neue Hochzahl teilen). Das ist die Umkehrung vom Ableiten.');
  Object.keys(P).map(Number).sort((x,y)=>y-x).forEach(k=>{const c=P[k];if(Math.abs(c)<1e-12)return;st.push(`${w2n(c)}${k?'x'+(k>1?'<sup>'+k+'</sup>':''):''} → ${w2n(c)} : ${k+1} · x<sup>${k+1}</sup> = <b>${w2ps({[k+1]:c/(k+1)})}</b>`)});
  h+='<ol><li>'+st.join('</li><li>')+'</li></ol>'+`<p>Stammfunktion: <b>F(x) = ${w2ps(F)} + C</b> (C = beliebige Zahl)</p>`;
  if(a!=null){const Fa=w2peval(F,a),Fb=w2peval(F,b);h+=`<p><b>Bestimmtes Integral:</b> F(${w2n(b)}) − F(${w2n(a)}) = ${w2n(Fb)} − ${w2n(Fa)} = <b>${w2n(Fb-Fa)}</b></p><p class="hint">Das ist die Fläche zwischen Kurve und x-Achse (Teile unter der Achse zählen negativ).</p>`;
    h+=w2fig('Blau gefüllt: die berechnete Fläche',w2plot([{f:z=>w2peval(P,z),c:'#2563eb',l:'f(x)'}],{x0:Math.min(a,-1)-1,x1:Math.max(b,1)+1,fill:{f:z=>w2peval(P,z),a,b}}))}
  else h+=w2fig('Kurve von f(x)',w2plot([{f:z=>w2peval(P,z),c:'#2563eb',l:'f(x)'},{f:z=>w2peval(F,z),c:'#16a34a',l:'F(x)'}]));
  return h}
/* ---------- Geometrie ---------- */
function w2fit(pts,W,H,m){let x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0])),y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]));const s=Math.min((W-2*m)/((x1-x0)||1),(H-2*m)/((y1-y0)||1));return{s,x:x=>m+(x-x0)*s+((W-2*m)-(x1-x0)*s)/2,y:y=>m+(y-y0)*s+((H-2*m)-(y1-y0)*s)/2}}
function w2rect(a,b){const k=w2fit([[0,0],[a,b]],320,190,34),x=k.x(0),y=k.y(0),w=a*k.s,hh=b*k.s;let g='';if(a<=12&&b<=12&&Number.isInteger(a)&&Number.isInteger(b)){for(let i=1;i<a;i++)g+=w2ln(x+i*k.s,y,x+i*k.s,y+hh,'#93c5fd',1);for(let j=1;j<b;j++)g+=w2ln(x,y+j*k.s,x+w,y+j*k.s,'#93c5fd',1)}
  return w2svg(`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#dbeafe" stroke="#2563eb" stroke-width="2.5"/>${g}${w2t(x+w/2,y+hh+20,'a = '+w2n(a),{c:'#1d4ed8',b:1})}${w2t(x+w+6,y+hh/2+4,'b = '+w2n(b),{a:'start',c:'#b91c1c',b:1})}${w2t(x+w/2,y+hh/2+5,'A = '+w2n(a*b),{b:1,s:15})}`,190)}
function w2tri(g,h,s){const k=w2fit([[0,0],[Math.max(g,g*.7),h]],320,190,34),x=k.x(0),yb=k.y(0)+h*k.s,w=g*k.s,hh=h*k.s,tx=x+w*.7;
  return w2svg(`<polygon points="${x},${yb} ${x+w},${yb} ${tx},${yb-hh}" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>${w2ln(tx,yb-hh,tx,yb,'#dc2626',2,'5 4')}<rect x="${tx-9}" y="${yb-9}" width="9" height="9" fill="none" stroke="#dc2626"/>${w2t(x+w/2,yb+20,'g = '+w2n(g),{c:'#15803d',b:1})}${w2t(tx+6,yb-hh/2,'h = '+w2n(h),{a:'start',c:'#b91c1c',b:1})}${w2t(x+w*.4,yb-hh*.28,'A = '+w2n(s),{b:1,s:14})}`,190)}
function w2circ(r){const cx=160,cy=62,R=44,u=2*Math.PI*R;let t='';for(let i=0;i<6;i++)t+=w2ln(34+i*R,142,34+(i+1)*R,142,i%2?'#f59e0b':'#2563eb',5);t+=w2ln(34+6*R,142,34+u,142,'#2563eb',5);
  return w2svg(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>${w2ln(cx,cy,cx+R,cy,'#dc2626',2.5)}<circle cx="${cx}" cy="${cy}" r="3" fill="#334155"/>${w2t(cx+R/2,cy-6,'r = '+w2n(r),{c:'#b91c1c',b:1,s:12})}${t}${w2t(160,166,'Der Umfang ist gut <tspan font-weight="bold">3 · d</tspan> lang (genau π · d ≈ 3,14 · d)',{s:11})}${w2t(160,184,'abgerollt: u = '+w2n(2*Math.PI*r),{b:1,c:'#1d4ed8'})}`,195)}
function w2para(g,h){const k=w2fit([[0,0],[g+g*.4,h]],320,190,34),x=k.x(0),yb=k.y(0)+h*k.s,w=g*k.s,hh=h*k.s,sk=g*.3*k.s;
  return w2svg(`<polygon points="${x},${yb} ${x+w},${yb} ${x+w+sk},${yb-hh} ${x+sk},${yb-hh}" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.5"/>${w2ln(x+sk,yb-hh,x+sk,yb,'#dc2626',2,'5 4')}${w2t(x+w/2,yb+20,'g = '+w2n(g),{c:'#6d28d9',b:1})}${w2t(x+sk+6,yb-hh/2,'h = '+w2n(h),{a:'start',c:'#b91c1c',b:1})}${w2t(x+w/2+sk/2,yb-hh/2+4,'A = g · h',{b:1})}`,190)}
function w2trap(a,c,h){const m=Math.max(a,c),k=w2fit([[0,0],[m,h]],320,190,34),x=k.x(0),yb=k.y(0)+h*k.s,wa=a*k.s,wc=c*k.s,off=(wa-wc)/2;
  return w2svg(`<polygon points="${x},${yb} ${x+wa},${yb} ${x+off+wc},${yb-h*k.s} ${x+off},${yb-h*k.s}" fill="#ffedd5" stroke="#ea580c" stroke-width="2.5"/>${w2ln(x+off,yb-h*k.s,x+off,yb,'#dc2626',2,'5 4')}${w2t(x+wa/2,yb+20,'a = '+w2n(a),{c:'#c2410c',b:1})}${w2t(x+off+wc/2,yb-h*k.s-8,'c = '+w2n(c),{c:'#c2410c',b:1})}${w2t(x+off+6,yb-h*k.s/2,'h = '+w2n(h),{a:'start',c:'#b91c1c',b:1})}`,190)}
function w2box(a,b,c){const k=w2fit([[0,0],[a+c*.5,b+c*.5]],320,190,30),s=k.s,x=k.x(0),y=k.y(0)+c*.5*s,w=a*s,hh=b*s,dx=c*.5*s,dy=c*.5*s;
  return w2svg(`<polygon points="${x},${y} ${x+dx},${y-dy} ${x+w+dx},${y-dy} ${x+w},${y}" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><polygon points="${x+w},${y} ${x+w+dx},${y-dy} ${x+w+dx},${y+hh-dy} ${x+w},${y+hh}" fill="#93c5fd" stroke="#2563eb" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>${w2t(x+w/2,y+hh+18,'a = '+w2n(a),{c:'#1d4ed8',b:1})}${w2t(x-6,y+hh/2+4,'b = '+w2n(b),{a:'end',c:'#b91c1c',b:1})}${w2t(x+w+dx/2+10,y-dy/2+hh*.15,'c = '+w2n(c),{a:'start',c:'#15803d',b:1})}`,190)}
function w2cyl(r,h){const rx=60,ry=18,cx=160,y0=40,hp=90;
  return w2svg(`<path d="M${cx-rx} ${y0} V${y0+hp} A${rx} ${ry} 0 0 0 ${cx+rx} ${y0+hp} V${y0}" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/><ellipse cx="${cx}" cy="${y0}" rx="${rx}" ry="${ry}" fill="#bbf7d0" stroke="#16a34a" stroke-width="2.5"/>${w2ln(cx,y0,cx+rx,y0,'#dc2626',2)}${w2t(cx+rx/2,y0-5,'r = '+w2n(r),{c:'#b91c1c',b:1,s:12})}${w2t(cx+rx+8,y0+hp/2,'h = '+w2n(h),{a:'start',c:'#1d4ed8',b:1})}`,175)}
function w2kugel(r){return w2svg(`<circle cx="160" cy="85" r="60" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/><ellipse cx="160" cy="85" rx="60" ry="16" fill="none" stroke="#0284c7" stroke-dasharray="5 4"/>${w2ln(160,85,220,85,'#dc2626',2.5)}${w2t(190,78,'r = '+w2n(r),{c:'#b91c1c',b:1,s:12})}`,170)}
function w2pyth(a,b,c){const A=[[0,0],[a,0],[0,-b],[0,a],[-b,0],[-b,-b],[a,a]],bx=b/c,ax=a/c;const Bp=[a,0],Cp=[0,-b],n=[b,-a],pts=[[0,0],[a,0],[0,-b],[a,a],[0,a],[-b,0],[-b,-b],[a+n[0],n[1]],[n[0],-b+n[1]]],k=w2fit(pts,320,230,14),X=p=>k.x(p[0]),Y=p=>k.y(p[1]),P=(...q)=>q.map(p=>X(p)+','+Y(p)).join(' ');
  return w2svg(`<polygon points="${P([0,0],[a,0],[a,a],[0,a])}" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><polygon points="${P([0,0],[-b,0],[-b,-b],[0,-b])}" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><polygon points="${P([a,0],[0,-b],[n[0],-b+n[1]],[a+n[0],n[1]])}" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><polygon points="${P([0,0],[a,0],[0,-b])}" fill="#fff" stroke="#334155" stroke-width="2.5"/>${w2t(X([a/2,a/2]),Y([a/2,a/2])+4,'a² = '+w2n(a*a),{c:'#1d4ed8',b:1})}${w2t(X([-b/2,-b/2]),Y([-b/2,-b/2])+4,'b² = '+w2n(b*b),{c:'#b91c1c',b:1})}${w2t(X([a/2+n[0]/2,n[1]/2-b/2]),Y([a/2+n[0]/2,n[1]/2-b/2])+4,'c² = '+w2n(c*c),{c:'#15803d',b:1})}`,230)}
function w2geo(kind,v){
  const f=x=>w2n(x),pi=Math.PI;let h='',st=[],fig='',res='';
  if(kind==='rechteck'&&v.length>=2){const[a,b]=v;h=`<h3>Rechteck a = ${f(a)}, b = ${f(b)}</h3>`;fig=w2rect(a,b);st=[`<b>Fläche</b> A = a · b = ${f(a)} · ${f(b)} = <b>${f(a*b)}</b> (Einheit²)`,`<b>Umfang</b> u = 2 · (a + b) = 2 · (${f(a)} + ${f(b)}) = <b>${f(2*(a+b))}</b>`,`Diagonale d = √(a² + b²) = √${f(a*a+b*b)} = <b>${f(Math.sqrt(a*a+b*b))}</b>`]}
  else if(kind==='quadrat'&&v.length>=1){const a=v[0];h=`<h3>Quadrat a = ${f(a)}</h3>`;fig=w2rect(a,a);st=[`<b>Fläche</b> A = a · a = ${f(a)} · ${f(a)} = <b>${f(a*a)}</b>`,`<b>Umfang</b> u = 4 · a = 4 · ${f(a)} = <b>${f(4*a)}</b>`,`Diagonale d = a · √2 = <b>${f(a*Math.SQRT2)}</b>`]}
  else if(kind==='dreieck'&&v.length>=2){const[g,hh]=v;h=`<h3>Dreieck g = ${f(g)}, h = ${f(hh)}</h3>`;fig=w2tri(g,hh,g*hh/2);st=[`<b>Fläche</b> A = g · h : 2 = ${f(g)} · ${f(hh)} : 2 = ${f(g*hh)} : 2 = <b>${f(g*hh/2)}</b>`,`Warum durch 2? Zwei gleiche Dreiecke ergeben ein Rechteck mit g · h.`]}
  else if(kind==='kreis'&&v.length>=1){const r=v[0];h=`<h3>Kreis r = ${f(r)}</h3>`;fig=w2circ(r);st=[`<b>Durchmesser</b> d = 2 · r = <b>${f(2*r)}</b>`,`<b>Umfang</b> u = 2 · π · r = 2 · 3,1416 · ${f(r)} = <b>${f(2*pi*r)}</b>`,`<b>Fläche</b> A = π · r² = 3,1416 · ${f(r)}² = 3,1416 · ${f(r*r)} = <b>${f(pi*r*r)}</b>`]}
  else if(kind==='parallelogramm'&&v.length>=2){const[g,hh]=v;h=`<h3>Parallelogramm g = ${f(g)}, h = ${f(hh)}</h3>`;fig=w2para(g,hh);st=[`<b>Fläche</b> A = g · h = ${f(g)} · ${f(hh)} = <b>${f(g*hh)}</b>`,`Die Höhe steht <b>senkrecht</b> auf der Grundseite (nicht die schräge Seite!).`]}
  else if(kind==='trapez'&&v.length>=3){const[a,c,hh]=v;h=`<h3>Trapez a = ${f(a)}, c = ${f(c)}, h = ${f(hh)}</h3>`;fig=w2trap(a,c,hh);st=[`<b>Fläche</b> A = (a + c) : 2 · h = (${f(a)} + ${f(c)}) : 2 · ${f(hh)} = ${f((a+c)/2)} · ${f(hh)} = <b>${f((a+c)/2*hh)}</b>`,`Merke: Mittelwert der parallelen Seiten mal Höhe.`]}
  else if((kind==='würfel'||kind==='wuerfel')&&v.length>=1){const a=v[0];h=`<h3>Würfel a = ${f(a)}</h3>`;fig=w2box(a,a,a);st=[`<b>Volumen</b> V = a · a · a = ${f(a)}³ = <b>${f(a*a*a)}</b> (Einheit³)`,`<b>Oberfläche</b> O = 6 · a² = 6 · ${f(a*a)} = <b>${f(6*a*a)}</b> (6 gleiche Quadrate)`]}
  else if(kind==='quader'&&v.length>=3){const[a,b,c]=v;h=`<h3>Quader a = ${f(a)}, b = ${f(b)}, c = ${f(c)}</h3>`;fig=w2box(a,b,c);st=[`<b>Volumen</b> V = a · b · c = ${f(a)} · ${f(b)} · ${f(c)} = <b>${f(a*b*c)}</b>`,`<b>Oberfläche</b> O = 2 · (a·b + a·c + b·c) = 2 · (${f(a*b)} + ${f(a*c)} + ${f(b*c)}) = <b>${f(2*(a*b+a*c+b*c))}</b>`]}
  else if(kind==='zylinder'&&v.length>=2){const[r,hh]=v;h=`<h3>Zylinder r = ${f(r)}, h = ${f(hh)}</h3>`;fig=w2cyl(r,hh);st=[`<b>Grundfläche</b> G = π · r² = ${f(pi*r*r)}`,`<b>Volumen</b> V = G · h = ${f(pi*r*r)} · ${f(hh)} = <b>${f(pi*r*r*hh)}</b>`,`<b>Mantel</b> M = 2 · π · r · h = <b>${f(2*pi*r*hh)}</b> · <b>Oberfläche</b> O = 2 · G + M = <b>${f(2*pi*r*r+2*pi*r*hh)}</b>`]}
  else if(kind==='kugel'&&v.length>=1){const r=v[0];h=`<h3>Kugel r = ${f(r)}</h3>`;fig=w2kugel(r);st=[`<b>Volumen</b> V = 4/3 · π · r³ = 4/3 · 3,1416 · ${f(r*r*r)} = <b>${f(4/3*pi*r*r*r)}</b>`,`<b>Oberfläche</b> O = 4 · π · r² = <b>${f(4*pi*r*r)}</b>`]}
  else return null;
  return h+w2fig('',fig)+'<ol><li>'+st.join('</li><li>')+'</li></ol>'+(wegDeep()?wgBox('⚠️','<b>Typische Fehler:</b> Flächen haben die Einheit <b>²</b> (cm²), Volumen <b>³</b> (cm³), Umfang nur die einfache Einheit. Alle Längen müssen in <b>derselben</b> Einheit stehen. Bei Kreisen nicht Radius und Durchmesser verwechseln (d = 2 · r).'):'')}
function w2pythag(t){
  const nm={};let m,re=/([abc])\s*=?\s*(\d+(?:\.\d+)?)/g;while((m=re.exec(t)))nm[m[1]]=+m[2];let a,b,c;
  if(Object.keys(nm).length>=2){a=nm.a;b=nm.b;c=nm.c}else{const nums=(t.match(/\d+(?:\.\d+)?/g)||[]).map(Number);if(nums.length<2)return null;a=nums[0];b=nums[1]}
  let st=[],h='<h3>Satz des Pythagoras</h3>';
  if(c===undefined||(a!==undefined&&b!==undefined)){if(a===undefined||b===undefined)return null;c=Math.sqrt(a*a+b*b);st=[`Im <b>rechtwinkligen</b> Dreieck gilt: <b>a² + b² = c²</b> (c = längste Seite, gegenüber vom rechten Winkel).`,`a² + b² = ${w2n(a)}² + ${w2n(b)}² = ${w2n(a*a)} + ${w2n(b*b)} = ${w2n(a*a+b*b)}`,`c = √${w2n(a*a+b*b)} = <b>${w2n(c)}</b>`]}
  else{if(a===undefined&&b===undefined)return null;const known=a!==undefined?['a',a]:['b',b],other=known[0]==='a'?'b':'a';if(c<=known[1])return h+'<p>Die Hypotenuse c muss die längste Seite sein.</p>';const x=Math.sqrt(c*c-known[1]*known[1]);if(a===undefined)a=x;else b=x;
    st=[`Es gilt <b>a² + b² = c²</b>. Gesucht ist die Kathete ${other}: <b>${other}² = c² − ${known[0]}²</b>`,`${other}² = ${w2n(c)}² − ${w2n(known[1])}² = ${w2n(c*c)} − ${w2n(known[1]*known[1])} = ${w2n(c*c-known[1]*known[1])}`,`${other} = √${w2n(c*c-known[1]*known[1])} = <b>${w2n(x)}</b>`]}
  return h+w2fig('Die Quadrate über den Katheten (blau, rot) sind zusammen so groß wie das Quadrat über der Hypotenuse (grün).',w2pyth(a,b,c))+'<ol><li>'+st.join('</li><li>')+'</li></ol>'+`<p>🔎 <b>Probe:</b> ${w2n(a)}² + ${w2n(b)}² = ${w2n(a*a+b*b)} und ${w2n(c)}² = ${w2n(c*c)} ✔</p>`}
/* ---------- Trigonometrie ---------- */
function w2trig(fn,deg){
  const r=deg*Math.PI/180,v=fn==='sin'?Math.sin(r):fn==='cos'?Math.cos(r):Math.tan(r);if(fn==='tan'&&Math.abs(Math.cos(r))<1e-9)return `<h3>tan ${deg}°</h3><p>Hier ist tan nicht definiert.</p>`;
  const L=110,x0=50,y0=150,cx=x0+L*Math.cos(r)*1.6,cy=y0-L*Math.sin(r)*1.6;
  let h=`<h3>${fn} ${w2n(deg)}°</h3>`;
  const svg=w2svg(`<polygon points="${x0},${y0} ${cx},${y0} ${cx},${cy}" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/><rect x="${cx-9}" y="${y0-9}" width="9" height="9" fill="none" stroke="#334155"/>${w2t(x0+(cx-x0)/2,y0+18,'Ankathete (am Winkel)',{c:'#1d4ed8',s:11})}${w2t(cx+6,y0-(y0-cy)/2,'Gegen-',{a:'start',c:'#b91c1c',s:11})}${w2t(cx+6,y0-(y0-cy)/2+13,'kathete',{a:'start',c:'#b91c1c',s:11})}${w2t((x0+cx)/2-6,(y0+cy)/2-6,'Hypotenuse',{a:'end',c:'#15803d',s:11})}<path d="M${x0+26} ${y0} A26 26 0 0 0 ${x0+26*Math.cos(r)} ${y0-26*Math.sin(r)}" fill="none" stroke="#334155"/>${w2t(x0+36,y0-6,'α = '+w2n(deg)+'°',{a:'start',b:1,s:12})}`,185);
  if(deg>0&&deg<90)h+=w2fig('Rechtwinkliges Dreieck mit dem Winkel α',svg);
  h+=wgBox('📘','<b>SOH – CAH – TOA</b><br><b>sin α</b> = Gegenkathete : Hypotenuse<br><b>cos α</b> = Ankathete : Hypotenuse<br><b>tan α</b> = Gegenkathete : Ankathete');
  h+=`<p>Mit dem Taschenrechner (Einstellung <b>DEG</b> = Grad!): ${fn}(${w2n(deg)}°) = <b>${w2n(v)}</b></p>`;
  h+=`<p>Das heißt: Ist die Hypotenuse 10 lang, dann ist ${fn==='sin'?'die Gegenkathete':fn==='cos'?'die Ankathete':'bei Ankathete 10 die Gegenkathete'} ${w2n(v*10)}.</p>`;
  h+=`<p><b>Besondere Werte:</b> sin 30° = 0,5 · sin 45° ≈ 0,7071 · sin 60° ≈ 0,8660 · cos 60° = 0,5 · tan 45° = 1</p>`;return h}
function w2log(base,x){
  const y=Math.log(x)/Math.log(base);let h=`<h3>log<sub>${w2n(base)}</sub>(${w2n(x)})</h3>`;
  h+=wgBox('📘','<b>Logarithmus:</b> log<sub>b</sub>(x) = y heißt: <b>b hoch y ergibt x</b>. Gesucht ist also die <b>Hochzahl</b>. Die Frage lautet: „'+w2n(base)+' hoch wie viel ergibt '+w2n(x)+'?“');
  const yr=Math.round(y);
  if(Math.abs(y-yr)<1e-9&&yr>=0&&yr<=8){let s='',cur=1,box=(n,i)=>`<rect x="${10+i*72}" y="30" width="60" height="34" rx="8" fill="#dbeafe" stroke="#2563eb"/>${w2t(40+i*72,52,w2n(n),{b:1})}`;s+=box(1,0);for(let i=1;i<=yr;i++){cur*=base;s+=box(cur,i)+w2ln(70+(i-1)*72,47,82+(i-1)*72,47,'#334155',2)+w2t(76+(i-1)*72,24,'·'+w2n(base),{s:10})}
    h+=w2fig(`Du musst ${yr}-mal mit ${w2n(base)} malnehmen, um von 1 zu ${w2n(x)} zu kommen.`,w2svg(s,80))+`<p>${w2n(base)}<sup>${yr}</sup> = ${w2n(x)} → <b>log<sub>${w2n(base)}</sub>(${w2n(x)}) = ${yr}</b></p>`}
  else h+=`<p>Das ist keine ganze Zahl. Mit dem Taschenrechner (log-Taste): log(${w2n(x)}) : log(${w2n(base)}) = <b>${w2n(y)}</b></p><p>🔎 Probe: ${w2n(base)}<sup>${w2n(y)}</sup> ≈ ${w2n(Math.pow(base,y))}</p>`;
  return h}
function w2dreisatz(inv,a,b,c){
  const r=inv?a*b/c:b/a*c;let h=`<h3>Dreisatz${inv?' (umgekehrt)':''}</h3><p><b>${w2n(a)}</b> gehören zu <b>${w2n(b)}</b>. Wie viel gehört zu <b>${w2n(c)}</b>?</p>`;
  const s=`<rect x="20" y="20" width="90" height="34" rx="8" fill="#dbeafe" stroke="#2563eb"/>${w2t(65,42,w2n(a),{b:1})}<rect x="210" y="20" width="90" height="34" rx="8" fill="#dbeafe" stroke="#2563eb"/>${w2t(255,42,w2n(b),{b:1})}${w2ln(110,37,210,37,'#334155',2)}<rect x="20" y="100" width="90" height="34" rx="8" fill="#fef9c3" stroke="#a16207"/>${w2t(65,122,w2n(1),{b:1})}<rect x="210" y="100" width="90" height="34" rx="8" fill="#fef9c3" stroke="#a16207"/>${w2t(255,122,w2n(inv?a*b:b/a),{b:1})}${w2ln(110,117,210,117,'#334155',2)}<rect x="20" y="180" width="90" height="34" rx="8" fill="#dcfce7" stroke="#16a34a"/>${w2t(65,202,w2n(c),{b:1})}<rect x="210" y="180" width="90" height="34" rx="8" fill="#dcfce7" stroke="#16a34a"/>${w2t(255,202,w2n(r),{b:1,c:'#15803d'})}${w2ln(110,197,210,197,'#334155',2)}${w2t(8,82,inv?'· '+w2n(a):': '+w2n(a),{a:'start',c:'#b91c1c',s:12})}${w2t(8,162,'· '+w2n(c),{a:'start',c:'#b91c1c',s:12})}${w2t(312,82,inv?': '+w2n(a):': '+w2n(a),{a:'end',c:'#b91c1c',s:12})}${w2t(312,162,inv?': '+w2n(c):'· '+w2n(c),{a:'end',c:'#b91c1c',s:12})}`;
  h+=w2fig('',w2svg(s,230));
  h+='<ol>'+(inv?`<li>Auf <b>1</b> schließen: Bei umgekehrten Zuordnungen (mehr → weniger) <b>malnehmen</b>: ${w2n(a)} · ${w2n(b)} = <b>${w2n(a*b)}</b></li><li>Auf ${w2n(c)}: <b>teilen</b>: ${w2n(a*b)} : ${w2n(c)} = <b>${w2n(r)}</b></li>`:`<li>Auf <b>1</b> schließen: ${w2n(b)} : ${w2n(a)} = <b>${w2n(b/a)}</b></li><li>Auf ${w2n(c)} hochrechnen: ${w2n(b/a)} · ${w2n(c)} = <b>${w2n(r)}</b></li>`)+'</ol>';
  h+=wgBox('💡',inv?'<b>Umgekehrt (antiproportional):</b> Je mehr Arbeiter, desto <b>weniger</b> Zeit. Das Produkt bleibt gleich.':'<b>Proportional:</b> Doppelt so viel Menge kostet doppelt so viel. Der Quotient bleibt gleich.');return h}
function w2units(v,from,to){
  const T={len:{mm:.001,cm:.01,dm:.1,m:1,km:1000},mass:{mg:1e-6,g:.001,kg:1,t:1000},time:{s:1,min:60,h:3600,d:86400},vol:{ml:.001,l:1,hl:100},area:{'mm²':1e-6,'cm²':1e-4,'dm²':.01,'m²':1,a:100,ha:1e4,'km²':1e6}};
  const fix=u=>({mm2:'mm²',cm2:'cm²',dm2:'dm²',m2:'m²',km2:'km²',sek:'s',std:'h',stunde:'h',stunden:'h',minute:'min',minuten:'min',tag:'d',tage:'d',liter:'l'}[u]||u);from=fix(from);to=fix(to);
  for(const k in T){if(T[k][from]!==undefined&&T[k][to]!==undefined){const f=T[k][from]/T[k][to],r=v*f;let h=`<h3>${w2n(v)} ${from} in ${to}</h3>`;
    const sw=f>=1?'größere → kleinere Einheit: <b>mal nehmen</b>':'kleinere → größere Einheit: <b>teilen</b>';
    h+=w2fig('',w2svg(`<rect x="20" y="30" width="90" height="40" rx="8" fill="#dbeafe" stroke="#2563eb"/>${w2t(65,56,w2n(v)+' '+from,{b:1})}<rect x="210" y="30" width="90" height="40" rx="8" fill="#dcfce7" stroke="#16a34a"/>${w2t(255,56,w2n(r)+' '+to,{b:1})}${w2ln(112,50,208,50,'#334155',2.5)}${w2t(160,42,(f>=1?'· ':': ')+w2n(f>=1?f:1/f),{c:'#b91c1c',b:1})}`,95));
    h+=`<ol><li>1 ${from} = ${w2n(f)} ${to}${f<1?` (also 1 ${to} = ${w2n(1/f)} ${from})`:''}</li><li>${sw}: ${w2n(v)} ${f>=1?'·':':'} ${w2n(f>=1?f:1/f)} = <b>${w2n(r)} ${to}</b></li></ol>`;
    if(k==='len'||k==='mass')h+=`<p class="hint">Merke Länge: mm → cm → dm → m: immer <b>10</b>, m → km: <b>1000</b>. Masse: g → kg: 1000, kg → t: 1000.</p>`;if(k==='area')h+=`<p class="hint">Flächen: bei m², dm², cm², mm² immer <b>100</b> (weil zwei Richtungen); a = 100 m², ha = 100 a.</p>`;return h}}
  return null}
function w2stat(kind,nums){
  const n=nums.length;if(!n)return null;const s=nums.slice().sort((a,b)=>a-b),sum=nums.reduce((x,y)=>x+y,0),mean=sum/n,med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2,cnt={};nums.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Math.max(...Object.values(cnt)),modes=Object.keys(cnt).filter(k=>cnt[k]===mx).map(Number),range=s[n-1]-s[0];
  let h=`<h3>Statistik: ${nums.map(w2n).join(', ')}</h3>`;
  const W=300/n,mxv=Math.max(...nums,1),bars=nums.map((x,i)=>`<rect x="${10+i*W}" y="${150-x/mxv*120}" width="${Math.max(6,W-6)}" height="${x/mxv*120}" fill="#93c5fd" stroke="#2563eb"/>${w2t(10+i*W+(W-6)/2,146-x/mxv*120,w2n(x),{s:10})}`).join('');
  h+=w2fig('Säulen: jede Zahl der Liste. Rot: Mittelwert',w2svg(bars+w2ln(6,150-mean/mxv*120,314,150-mean/mxv*120,'#dc2626',2,'5 4')+w2ln(6,150,314,150,'#334155',1.5),165));
  h+=`<ol><li><b>Sortiert:</b> ${s.map(w2n).join(', ')}</li><li><b>Mittelwert</b> = Summe : Anzahl = ${w2n(sum)} : ${n} = <b>${w2n(mean)}</b></li><li><b>Median</b> (Zahl in der Mitte der sortierten Liste${n%2?'':', bei gerader Anzahl Mittelwert der zwei mittleren'}) = <b>${w2n(med)}</b></li><li><b>Modus</b> (häufigster Wert) = <b>${mx>1?modes.map(w2n).join(' und '):'keiner (alle nur einmal)'}</b></li><li><b>Spannweite</b> = größter − kleinster Wert = ${w2n(s[n-1])} − ${w2n(s[0])} = <b>${w2n(range)}</b></li></ol>`;return h}
function w2choose(n,k){if(k>n||n>30)return null;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;let h=`<h3>${n} über ${k}</h3>`;
  h+=wgBox('📘','<b>Binomialkoeffizient</b> „n über k“ = Anzahl der Möglichkeiten, aus <b>n</b> Dingen <b>k</b> auszuwählen (Reihenfolge egal), z. B. Lotto: 6 aus 49.');
  h+=`<p>(${n} über ${k}) = ${n}! : (${k}! · ${n-k}!) – kürzer: ${Array.from({length:k},(_,i)=>n-i).join(' · ')} : ${Array.from({length:k},(_,i)=>i+1).join(' · ')}</p><p>Ergebnis: <b>${fmt(Math.round(r))}</b></p>`;return h}
function w2wahr(z,n){if(!n||z>n)return null;const p=z/n;let s='',cols=Math.min(n,20);for(let i=0;i<n&&i<60;i++){const cx=22+(i%cols)*14,cy=26+Math.floor(i/cols)*16;s+=`<circle cx="${cx}" cy="${cy}" r="6" fill="${i<z?'#2563eb':'#e2e8f0'}" stroke="#334155"/>`}
  return `<h3>Wahrscheinlichkeit ${z} von ${n}</h3>`+w2fig(z+' günstige Fälle (blau) von '+n+' möglichen',w2svg(s,Math.min(n,60)>cols?80:50))+`<p>P = günstige : mögliche = ${z} : ${n} = <b>${w2n(p)}</b> = <b>${w2n(p*100)} %</b>${wgcd(z,n)>1?' = '+wgFrT(z/wgcd(z,n),n/wgcd(z,n)):''}</p><p class="hint">Eine Wahrscheinlichkeit liegt immer zwischen 0 (unmöglich) und 1 (sicher).</p>`}
/* ---------- Verteiler ---------- */
function solveWeg2(t,raw,full,deep){
  let m;const L=(t.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);
  if((m=t.match(/^(rechteck|quadrat|dreieck|kreis|parallelogramm|trapez|würfel|wuerfel|quader|zylinder|kugel)\s*(.*)$/))){const r=w2geo(m[1],(m[2].match(/\d+(?:\.\d+)?/g)||[]).map(Number));return r||`<p>Bitte Zahlen dazuschreiben, zum Beispiel: <b>rechteck 5 3</b> · quadrat 4 · dreieck 6 4 (Grundseite, Höhe) · kreis 5 (Radius) · parallelogramm 6 4 · trapez 7 3 4 (a, c, h) · würfel 3 · quader 2 3 4 · zylinder 3 5 (r, h) · kugel 3</p>`}
  if((m=t.match(/^pythagoras\s*(.*)$/))){const r=w2pythag(m[1]);return r||'<p>Beispiel: <b>pythagoras 3 4</b> (beide Katheten → c) oder <b>pythagoras c=5 a=3</b> (fehlende Kathete).</p>'}
  if((m=t.match(/^(sin|cos|tan)\s*\(?\s*(-?\d+(?:\.\d+)?)\s*°?\s*\)?$/)))return w2trig(m[1],+m[2]);
  if((m=t.match(/^log\s*(\d+)?\s+(?:von\s+)?(\d+(?:\.\d+)?)$/))){const b=m[1]?+m[1]:10,x=+m[2];if(b<=0||b===1||x<=0)return '<p>Basis muss größer als 0 (und nicht 1) sein, die Zahl größer als 0.</p>';return w2log(b,x)}
  if((m=t.match(/^dreisatz\s*(umgekehrt)?\s*(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)\s+(\d+(?:\.\d+)?)$/))){if(!+m[2]||(m[1]&&!+m[4]))return '<p>Durch 0 geht nicht.</p>';return w2dreisatz(!!m[1],+m[2],+m[3],+m[4])}
  if(/^dreisatz/.test(t))return '<p>Beispiel: <b>dreisatz 3 12 5</b> (3 gehören zu 12, wie viel zu 5?) oder <b>dreisatz umgekehrt 4 6 3</b> (4 Arbeiter brauchen 6 Tage, wie lange brauchen 3?)</p>';
  if((m=t.match(/^(\d+(?:\.\d+)?)\s*([a-zäöüµ²]+2?)\s*(?:in|nach|zu|=|->|→)\s*([a-zäöüµ²]+2?)$/))){const r=w2units(+m[1],m[2],m[3]);if(r)return r}
  if((m=t.match(/^(mittelwert|durchschnitt|median|modus|spannweite|statistik)\s*(.*)$/))){const nums=String(raw).toLowerCase().replace(/^[a-zäöü]+/,'').split(/[\s;]+/).map(x=>parseFloat(x.replace(',','.'))).filter(x=>!isNaN(x));return w2stat(m[1],nums)||'<p>Beispiel: <b>mittelwert 3 5 7 8 8</b></p>'}
  if((m=t.match(/^(\d+)\s*(?:über|ueber|choose)\s*(\d+)$/))){const r=w2choose(+m[1],+m[2]);if(r)return r}
  if((m=t.match(/^wahrscheinlichkeit\s*(\d+)\s*(?:von|aus|\/)\s*(\d+)$/))){const r=w2wahr(+m[1],+m[2]);if(r)return r}
  if((m=t.match(/^(?:ableitung|ableiten|abl)\s*(?:von)?\s*(.+)$/))||(m=t.match(/^f'\(x\)\s*(?:von)?\s*(?:f\(x\)\s*=)?\s*(.+)$/))){const P=w2poly(m[1].replace(/^f\(x\)\s*=/,''));if(P&&w2pdeg(P)>=0)return w2deriv(P);return '<p>Beispiel: <b>ableitung x^3 + 2x</b> (Variable x, Hochzahl mit ^)</p>'}
  if((m=t.match(/^(?:integral|integrieren|stammfunktion)\s*(?:von)?\s*(.+?)(?:\s+von\s+(-?\d+(?:\.\d+)?)\s+bis\s+(-?\d+(?:\.\d+)?))?$/))){const P=w2poly(m[1]);if(P)return w2integ(P,m[2]!=null?+m[2]:null,m[3]!=null?+m[3]:null);return '<p>Beispiel: <b>integral x^2 + 1 von 0 bis 3</b> oder <b>integral 3x^2</b></p>'}
  if((m=t.match(/^(?:f\(x\)|y|gerade|parabel|funktion)\s*=?\s*(.+)$/))&&!/[=]/.test(m[1])){const P=w2poly(m[1]);if(P&&w2pdeg(P)>=0&&w2pdeg(P)<=5&&(/x/.test(m[1])||/^(f\(x\)|y\s*=)/.test(t)))return w2func(P,raw)}
  if(t.indexOf('=')>0&&/x/.test(t)){const[l,r]=t.split('=');if(r!==undefined&&t.split('=').length===2){const A=w2poly(l),B=w2poly(r);if(A&&B){const D=w2psub(A,B),d=w2pdeg(D);if(d===1)return w2lin(A,B,raw);if(d===2)return w2quad(D,raw);if(d<=0)return w2lin(A,B,raw);return '<p>Gleichungen ab Grad 3 kann ich noch nicht Schritt für Schritt lösen. Bis Grad 2 geht es (z. B. x^2 − 5x + 6 = 0).</p>'}}}
  return null}
