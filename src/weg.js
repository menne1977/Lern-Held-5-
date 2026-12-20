/* ===== Rechenweg: einfach / ausführlich (schriftlich, halbschriftlich, Brüche, Prozent, Potenz, Wurzel) ===== */
function wegMode(){try{return localStorage.getItem('sh5weg')==='einfach'?'einfach':'voll'}catch(e){return'voll'}}
function wegSet(m){try{localStorage.setItem('sh5weg',m)}catch(e){}}
function wgcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1}
function wgFr(z,n){return `<span class="fr"><i>${z}</i><i>${n}</i></span>`}
function wgFrT(z,n){return z+'/'+n}
function wgPre(lines){return '<pre class="col">'+lines.join('\n')+'</pre>'}
function wgKurz(a,op,b){
  if(op==='+'||op==='-'){const sg=op==='+'?1:-1;let cur=a,tx=[];const d=String(b).split('');
    d.forEach((c,i)=>{const p=Number(c)*Math.pow(10,d.length-1-i);if(p>0){const nx=cur+sg*p;tx.push(`${fmt(cur)} ${op==='+'?'+':'−'} ${fmt(p)} = ${fmt(nx)}`);cur=nx}});return tx}
  if(op==='*'){const d=String(b).split(''),parts=d.map((c,i)=>Number(c)*Math.pow(10,d.length-1-i)).filter(x=>x>0);
    const tx=parts.map(p=>`${fmt(a)} · ${fmt(p)} = ${fmt(a*p)}`);if(parts.length>1)tx.push(`${parts.map(p=>fmt(a*p)).join(' + ')} = ${fmt(a*b)}`);return tx}
  if(op==='/'){let rest=a,tx=[];[1000000,100000,10000,1000,100,10,1].forEach(p=>{const k=Math.floor(rest/(b*p));if(k>0){tx.push(`${fmt(k*p)} · ${b} = ${fmt(k*p*b)}  (Rest ${fmt(rest-k*p*b)})`);rest-=k*p*b}});
    return tx}
  return[]}
function wgMulCol(a,b){
  const B=String(b).split(''),prod=B.map((c,k)=>String(a*Number(c))),W=String(a*b).length+1;
  if(B.length<2)return '';
  const head=(String(a)+' · '+String(b)),L=[head,'─'.repeat(Math.max(head.length,W))];
  const wd=Math.max(head.length,W);
  prod.forEach((p,k)=>{const sh=B.length-1-k;L.push((p+' '.repeat(sh)).padStart(wd))});
  L.push('─'.repeat(wd));L.push(String(a*b).padStart(wd));
  return `<p>So steht es untereinander (jede Zeile eine Ziffer der zweiten Zahl, immer eine Stelle weiter links):</p>`+wgPre(L)}
function wgDivCol(a,b,dec){
  const A=String(a).split('').map(Number),n=A.length;let rest=0,q='',started=false;const rows=[],tx=[];let k=0;
  A.forEach((d,i)=>{const cur=rest*10+d,qd=Math.floor(cur/b),r=cur-qd*b;
    if(!started&&qd===0&&i<n-1){tx.push(`Die Ziffer <b>${cur}</b> ist kleiner als ${b} → noch nichts schreiben, die nächste Ziffer (${A[i+1]}) dazunehmen.`);rest=cur;return}
    started=true;q+=qd;k++;
    tx.push(`<b>Schritt ${k}:</b> Wie oft passt ${b} in ${cur}? <b>${qd}-mal</b> (denn ${qd} · ${b} = ${qd*b}). Schreibe ${qd} ins Ergebnis.`);
    tx.push(`Schreibe ${qd*b} unter ${cur} und <b>ziehe ab</b>: ${cur} − ${qd*b} = <b>${r}</b> (das ist der Rest).`);
    rows.push({t:'−'+(qd*b),e:i});rows.push({t:'─'.repeat(String(qd*b).length+1),e:i});
    const more=i<n-1;if(more)tx.push(`<b>Hole die nächste Ziffer herunter:</b> ${r} und ${A[i+1]} ergibt ${r}${A[i+1]}.`);
    rows.push({t:more?String(r)+String(A[i+1]):String(r),e:more?i+1:i});rest=r});
  let col=n-1,dz='';
  if(dec&&rest>0){q+=',';tx.push(`Es bleibt Rest ${rest}. Weil du genau rechnen willst: setze im Ergebnis ein <b>Komma</b> und hänge <b>eine Null</b> an den Rest.`);
    for(let z=0;z<4&&rest>0;z++){col++;const cur=rest*10,qd=Math.floor(cur/b),r=cur-qd*b;q+=qd;
      tx.push(`Hänge 0 an: ${cur} : ${b} = <b>${qd}</b> (${qd} · ${b} = ${qd*b}), Rest ${cur} − ${qd*b} = ${r}.`);
      rows[rows.length-1].t=String(cur);rows[rows.length-1].e=col;
      rows.push({t:'−'+(qd*b),e:col});rows.push({t:'─'.repeat(String(qd*b).length+1),e:col});rows.push({t:String(r),e:col});rest=r}
    if(rest>0)tx.push(`Der Rest wird nie 0 – das ist eine <b>periodische Zahl</b> (die Ziffern wiederholen sich). Man rundet, z. B. auf drei Stellen.`)}
  const out=[' '+String(a)+' : '+b+' = '+(q||'0')];rows.forEach(r=>out.push(r.t.padStart(r.e+2)));
  return `<p>Schriftliche Division – so schreibst du es ins Heft:</p>`+wgPre(out)+`<p><b>Erklärung Schritt für Schritt:</b></p><ol><li>${tx.join('</li><li>')}</li></ol><div class="trick">📘 <b>Merke:</b> <b>D</b>ividieren – <b>M</b>ultiplizieren – <b>S</b>ubtrahieren – <b>R</b>unterholen. Das wiederholst du, bis keine Ziffer mehr übrig ist. Beim Dividieren heißt die erste Zahl <b>Dividend</b>, die zweite <b>Divisor</b>, das Ergebnis <b>Quotient</b>.</div>`}
function wgProbe(a,op,b,res){
  const m={'+':`${fmt(res)} − ${fmt(b)} = ${fmt(a)}`,'-':`${fmt(res)} + ${fmt(b)} = ${fmt(a)}`,'*':`${fmt(res)} : ${fmt(b)} = ${fmt(a)}`,'/':`${fmt(Math.floor(res))} · ${fmt(b)}${a%b?' + '+(a%b):''} = ${fmt(a)}`};
  return `<p>🔎 <b>Probe</b> (Umkehraufgabe): ${m[op]} ✔</p>`}
function wgBruch(z1,n1,op,z2,n2,full){
  let h=`<h3>${wgFrT(z1,n1)} ${op==='*'?'·':op==='/'?':':op==='+'?'+':'−'} ${wgFrT(z2,n2)}</h3>`,Z,N,tx=[];
  if(!n1||!n2)return '<p>Der Nenner darf nicht 0 sein.</p>';
  if(op==='*'){Z=z1*z2;N=n1*n2;tx.push(`Zähler mal Zähler: ${z1} · ${z2} = ${Z}`,`Nenner mal Nenner: ${n1} · ${n2} = ${N}`)}
  else if(op==='/'){if(!z2)return '<p>Durch 0 darf man nicht teilen.</p>';Z=z1*n2;N=n1*z2;tx.push(`Durch einen Bruch teilen = mit dem <b>Kehrbruch</b> malnehmen: ${wgFrT(z1,n1)} · ${wgFrT(n2,z2)}`,`Zähler: ${z1} · ${n2} = ${Z}, Nenner: ${n1} · ${z2} = ${N}`)}
  else{const k=n1*n2/wgcd(n1,n2),a=z1*k/n1,b=z2*k/n2;tx.push(`<b>Hauptnenner</b> suchen (kleinstes gemeinsames Vielfaches von ${n1} und ${n2}): ${k}`,`Erweitern: ${wgFrT(z1,n1)} = ${wgFrT(a,k)} und ${wgFrT(z2,n2)} = ${wgFrT(b,k)}`,`Zähler ${op==='+'?'addieren':'subtrahieren'}: ${a} ${op==='+'?'+':'−'} ${b} = ${op==='+'?a+b:a-b}`);Z=op==='+'?a+b:a-b;N=k}
  const g=wgcd(Z,N);let res=wgFrT(Z,N);
  if(g>1){tx.push(`Kürzen mit ${g}: ${wgFrT(Z,N)} = ${wgFrT(Z/g,N/g)}`);res=wgFrT(Z/g,N/g);Z/=g;N/=g}
  const w=Math.floor(Math.abs(Z)/N),r=Math.abs(Z)%N;let gem=(w>0&&r>0&&N>1)?`  = ${Z<0?'−':''}${w} ${r}/${N} (gemischte Zahl)`:'';
  const kurz=`Ergebnis: <b>${N===1?Z:res}</b>${gem} ≈ ${fmt(Z/N)}`;
  return h+(full?'<ol><li>'+tx.join('</li><li>')+'</li></ol>':`<p>${tx[tx.length-1]}</p>`)+`<p>${kurz}</p>`}
function wgProz(p,g,full){
  const w=g*p/100;let h=`<h3>${fmt(p)} % von ${fmt(g)}</h3>`;
  if(full)h+=`<ol><li>Rechne zuerst <b>1 %</b>: ${fmt(g)} : 100 = ${fmt(g/100)}</li><li>Dann mal ${fmt(p)}: ${fmt(g/100)} · ${fmt(p)} = <b>${fmt(w)}</b></li></ol><div class="trick">💡 <b>Leichte Prozente:</b> 50 % = die Hälfte · 25 % = ein Viertel · 10 % = durch 10 · 20 % = durch 5 · 75 % = drei Viertel.</div><p>Als Bruch: ${p}/100 von ${fmt(g)} → ${fmt(g)} · ${p} : 100 = ${fmt(w)}</p>`;
  else h+=`<p>1 % sind ${fmt(g/100)}, also ${fmt(p)} % = ${fmt(g/100)} · ${fmt(p)}.</p>`;
  return h+`<p>Ergebnis: <b>${fmt(w)}</b></p>`}
function wgPot(b,e,full){
  if(e>12||b>1e6)return '<p>Das ist zu groß für den Rechenweg.</p>';
  const f=Array(e).fill(b).join(' · ');let h=`<h3>${b}<sup>${e}</sup></h3>`;
  if(e===0)return h+'<p>Jede Zahl hoch 0 ist 1.</p><p>Ergebnis: <b>1</b></p>';
  if(full){let cur=b,tx=[];for(let i=2;i<=e;i++){tx.push(`${fmt(cur)} · ${b} = ${fmt(cur*b)}`);cur*=b}
    h+=`<p>Hochzahl ${e} heißt: die Basis ${b} wird <b>${e}-mal</b> mit sich selbst malgenommen:</p><p>${f}</p>`+(tx.length?'<ol><li>'+tx.join('</li><li>')+'</li></ol>':'')}
  return h+`<p>Ergebnis: <b>${fmt(Math.pow(b,e))}</b></p>`}
function wgWurzel(n,full){
  const r=Math.sqrt(n),ok=Number.isInteger(r);let h=`<h3>√${fmt(n)}</h3>`;
  if(full){h+=`<p>Gesucht ist die Zahl, die mit sich selbst mal genommen ${fmt(n)} ergibt.</p>`;
    const lo=Math.floor(r);h+=ok?`<p>Probiere: ${lo} · ${lo} = ${fmt(lo*lo)} ✔</p>`:`<p>${lo} · ${lo} = ${fmt(lo*lo)} (zu klein), ${lo+1} · ${lo+1} = ${fmt((lo+1)*(lo+1))} (zu groß) → die Wurzel liegt zwischen ${lo} und ${lo+1}.</p>`}
  return h+`<p>Ergebnis: <b>${ok?fmt(r):'≈ '+fmt(Math.round(r*1e4)/1e4)}</b></p>`}
function wgStrip(h){return h}
function solveWeg(raw){
  const full=wegMode()!=='einfach',deep=wegDeep(),t=String(raw||'').trim().toLowerCase().replace(/,/g,'.');if(!t)return '';
  {const x2=solveWeg2(t,raw,full,deep);if(x2!==null)return x2}
  const FG=f=>full?f:'';
  let m=t.match(/^(\d+)\s*\/\s*(\d+)\s*([+\-−–·×x*:÷])\s*(\d+)\s*\/\s*(\d+)$/);
  if(m){const o=m[3],op=/[+]/.test(o)?'+':/[\-−–]/.test(o)?'-':/[:÷]/.test(o)?'/':'*';return w2put(wgBruch(+m[1],+m[2],op,+m[4],+m[5],full),FG(wgFracFig(+m[1],+m[2],op,+m[4],+m[5])))+(deep&&+m[2]&&+m[5]&&!(op==='/'&&!+m[4])?wgDeepBruch(+m[1],+m[2],op,+m[4],+m[5]):'')}
  m=t.match(/^(\d+(?:\.\d+)?)\s*%\s*(?:von)?\s*(\d+(?:\.\d+)?)$/);if(m)return w2put(wgProz(+m[1],+m[2],full),FG(wgProzFig(+m[1],+m[2])))+(deep?wgDeepProz(+m[1],+m[2]):'');
  m=t.match(/^(\d+)\s*\^\s*(\d+)$/);if(m)return w2put(wgPot(+m[1],+m[2],full),FG(wgPotFig(+m[1],+m[2])))+(deep&&+m[2]<=12&&+m[1]<=1e6?wgDeepPot(+m[1],+m[2]):'');
  m=t.match(/^(?:wurzel|√)\s*(?:aus)?\s*(\d+(?:\.\d+)?)$/);if(m)return w2put(wgWurzel(+m[1],full),FG(wgWurFig(+m[1])))+(deep?wgDeepWurzel(+m[1]):'');
  m=t.match(/^primfaktor(?:en|zerlegung)?\s*(?:von)?\s*(\d+)$/);if(m)return w2put(wgPrim(+m[1]),FG(wgPrimFig(+m[1])));
  m=t.match(/^(ggt|kgv)\s*(?:von)?\s*(\d+)\s*(?:,|und|u\.|\s)\s*(\d+)$/);if(m)return wgGgtKgv(+m[2],+m[3],m[1]==='kgv');
  m=t.match(/^k[üu]rze?n?\s*(\d+)\s*\/\s*(\d+)$/);if(m)return w2put(wgKuerz(+m[1],+m[2]),FG(wgKuerzFig(+m[1],+m[2],wgcd(+m[1],+m[2]))))+(deep&&+m[2]?wgDeepKuerz(+m[1],+m[2]):'');
  const s=t.replace(/[×x·]/g,'*').replace(/÷|:/g,'/').replace(/[−–]/g,'-').replace(/\s+/g,'');
  m=s.match(/^(\d+(?:\.\d+)?)([+\-*/])(\d+(?:\.\d+)?)$/);
  if(m&&(m[1].indexOf('.')>=0||m[3].indexOf('.')>=0)){const a=+m[1],op=m[2],b=+m[3],sym={'+':'+','-':'−','*':'·','/':':'}[op],res=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:a/b;
    if(op==='/'&&!b)return '<p>Durch 0 darf man nicht teilen.</p>';if(op==='-'&&b>a)return solveExpr(raw);
    let h=`<h3>${String(a).replace('.',',')} ${sym} ${String(b).replace('.',',')}</h3>`;
    if(!full)return h+`<p>Ergebnis: <b>${fmt(res)}</b></p><p class="hint">Tipp: Auf „📘 Ausführlich“ tippen für den Rechenweg mit Komma.</p>`;
    h+=wgBegriffe(op);
    if(op==='+'||op==='-')h+=wgCommaCol(a,sym,b,res);else if(op==='*')h+=wgDecMul(a,b);else h+=wgDecDiv(a,b);
    return h+`<p>Ergebnis: <b>${fmt(res)}</b></p>`+(deep?wgDeepRech(a,op,b,res):'')}
  m=s.match(/^(\d+)([+\-*/])(\d+)$/);
  if(m){const a=+m[1],op=m[2],b=+m[3];
    if(op==='/'&&!b)return '<p>Durch 0 darf man nicht teilen.</p>';
    if(op==='-'&&b>a)return solveExpr(raw);
    const res=op==='+'?a+b:op==='-'?a-b:op==='*'?a*b:a/b,sym={'+':'+','-':'−','*':'·','/':':'}[op];
    let h=`<h3>${fmt(a)} ${sym} ${fmt(b)}</h3>`+(full?(op==='+'||op==='-'?wgLineFig(a,op,b,res):op==='*'?wgMulFig(a,b):wgDivFig(a,b)):'');
    const kz=wgKurz(a,op,b),res2=op==='/'?`${fmt(Math.floor(a/b))}${a%b?' Rest '+(a%b):''}`:fmt(res);
    if(!full){h+=`<p><b>Kurz im Kopf / halbschriftlich:</b></p><p>${kz.join('<br>')||'—'}</p><p>Ergebnis: <b>${res2}</b></p>`;return h}
    h+=wgBegriffe(op)+`<p><b>1) Halbschriftlich</b> (in Schritten, gut im Kopf):</p><p>${kz.join('<br>')||'—'}</p><p><b>2) Schriftlich</b> (wie in der Schule):</p>`;
    if(op==='*')h+=(String(b).length>1?wgMulCol(a,b):stepsMul(a,b));else if(op==='/')h+=wgDivCol(a,b,a%b!==0)+`<p>Ergebnis: <b>${res2}</b>${a%b?` – oder als Dezimalzahl <b>${fmt(Math.round(a/b*1e4)/1e4)}</b>${(a/b*1e4)%1?' (gerundet)':''}`:''}</p>`;else h+=op==='+'?stepsAdd(a,b):stepsSub(a,b);
    h+=wgProbe(a,op,b,op==='/'?Math.floor(a/b):res);
    const tr=tricksFor(a,op,b);if(tr.length)h+='<div class="trick">💡 <b>Trick:</b><br>'+tr.join('<br>')+'</div>';
    return h+(deep?wgDeepRech(a,op,b,res):'')}
  const r=solveExpr(raw);return full?r:r.replace(/<p>Regeln:[^]*?<\/p>/,'')}
function wgDec(x){const t=String(x);return t.indexOf('.')<0?0:t.split('.')[1].length}
function wgCommaCol(a,op,b,res){ /* Komma unter Komma */
  const da=wgDec(a),db=wgDec(b),d=Math.max(da,db),f=v=>(+v).toFixed(d).replace('.',','),R=(+res).toFixed(d).replace('.',',');
  const w=Math.max(f(a).length,f(b).length+2,R.length)+1,L=[' '+f(a).padStart(w-1),op+f(b).padStart(w-1),'─'.repeat(w),R.padStart(w)];
  return `<p>Schreibe die Zahlen so untereinander, dass <b>Komma unter Komma</b> steht (fehlende Stellen mit 0 auffüllen):</p>`+wgPre(L)+`<p>Rechne dann wie bei ganzen Zahlen von rechts nach links und setze das Komma an dieselbe Stelle.</p>`}
function wgDecMul(a,b){
  const da=wgDec(a),db=wgDec(b),ia=Math.round(a*Math.pow(10,da)),ib=Math.round(b*Math.pow(10,db)),p=ia*ib,tot=da+db;
  let h=`<p><b>1)</b> Lass die Kommas weg und rechne mit ganzen Zahlen: ${fmt(ia)} · ${fmt(ib)} = ${fmt(p)}</p>`;
  if(String(ib).length>1)h+=wgMulCol(ia,ib);
  h+=`<p><b>2)</b> Zähle die Nachkommastellen: ${String(a).replace('.',',')} hat ${da}, ${String(b).replace('.',',')} hat ${db} → zusammen <b>${tot}</b>.</p><p><b>3)</b> Setze im Ergebnis das Komma so, dass <b>${tot} Stelle(n)</b> hinter dem Komma stehen: <b>${fmt(a*b)}</b></p>`;return h}
function wgDecDiv(a,b){
  const k=Math.max(wgDec(a),wgDec(b)),A=Math.round(a*Math.pow(10,k)),B=Math.round(b*Math.pow(10,k));
  return `<p><b>1)</b> Der Divisor (${String(b).replace('.',',')}) soll eine ganze Zahl sein. Verschiebe bei <b>beiden</b> Zahlen das Komma um ${k} Stelle(n) nach rechts: ${String(a).replace('.',',')} : ${String(b).replace('.',',')} wird zu <b>${fmt(A)} : ${fmt(B)}</b>.</p><p><b>2)</b> Jetzt dividierst du schriftlich:</p>`+wgDivCol(A,B,true)}
function wgPrim(n){
  if(n<2)return '<p>Primfaktoren gibt es erst ab 2.</p>';let m=n,p=2,f=[],tx=[];
  while(m>1&&p<=m){if(m%p===0){tx.push(`${m} : ${p} = ${m/p}`);f.push(p);m/=p}else p++}
  const cnt={};f.forEach(x=>cnt[x]=(cnt[x]||0)+1);const pot=Object.keys(cnt).map(k=>cnt[k]>1?`${k}<sup>${cnt[k]}</sup>`:k).join(' · ');
  return `<h3>Primfaktorzerlegung von ${n}</h3><p>Teile immer durch die <b>kleinste Primzahl</b>, die aufgeht (2, 3, 5, 7, 11 …), bis 1 übrig bleibt:</p><ol><li>${tx.join('</li><li>')}</li></ol><p>${n} = ${f.join(' · ')}${pot!==f.join(' · ')?' = '+pot:''}</p>`+(f.length===1?`<p>${n} ist eine <b>Primzahl</b>.</p>`:'')}
function wgGgtKgv(a,b,kgv){
  if(a<b)[a,b]=[b,a];const g=wgcd(a,b),l=a/g*b;let tx=[],x=a,y=b;while(y){tx.push(`${x} : ${y} = ${Math.floor(x/y)} Rest ${x%y}`);[x,y]=[y,x%y]}
  return `<h3>${kgv?'kgV':'ggT'} von ${a} und ${b}</h3><p><b>Euklidischer Algorithmus</b> (teile immer die größere durch die kleinere Zahl, dann die kleinere durch den Rest, bis der Rest 0 ist):</p><ol><li>${tx.join('</li><li>')}</li></ol><p>Der letzte Rest vor 0 ist der <b>ggT = ${g}</b> (größter gemeinsamer Teiler).</p>`+(kgv?`<p>kgV = ${a} · ${b} : ggT = ${fmt(a*b)} : ${g} = <b>${fmt(l)}</b> (kleinstes gemeinsames Vielfaches)</p>`:`<p>Probe: ${a} = ${a/g} · ${g} und ${b} = ${b/g} · ${g}.</p>`)}
function wgKuerz(z,n){const g=wgcd(z,n);return `<h3>${z}/${n} kürzen</h3><p>Finde die größte Zahl, durch die Zähler und Nenner teilbar sind (ggT von ${z} und ${n} = <b>${g}</b>).</p>`+(g>1?`<p>${z} : ${g} = ${z/g} und ${n} : ${g} = ${n/g} → <b>${z/g}/${n/g}</b></p>`:`<p>Der ggT ist 1 – der Bruch lässt sich nicht weiter kürzen.</p>`)}
function wgBegriffe(op){const m={'+':'<b>Summand</b> + <b>Summand</b> = <b>Summe</b>','-':'<b>Minuend</b> − <b>Subtrahend</b> = <b>Differenz</b>','*':'<b>Faktor</b> · <b>Faktor</b> = <b>Produkt</b>','/':'<b>Dividend</b> : <b>Divisor</b> = <b>Quotient</b>'};return `<div class="trick">📘 <b>Fachwörter:</b> ${m[op]}</div>`}
function wegModeBar(){const c=(v,l)=>`<button class="chip wgm${wegMode()===v?' on':''}" data-v="${v}">${l}</button>`;return `<div class="chips">${c('einfach','⚡ Einfach')}${c('voll','📘 Ausführlich')}${c('sehr','🔍 Sehr ausführlich')}</div>`}

/* ===== Sehr ausführlich: Erklärungen zum Verstehen, Überschlag, Probe, typische Fehler ===== */
function wegDeep(){try{return localStorage.getItem('sh5weg')==='sehr'}catch(e){return false}}
function wgBar(z,n){if(n>16||n<1||z<0)return'';z=Math.min(z,n*3);let o='';const full=Math.floor(z/n),r=z%n;for(let k=0;k<full;k++)o+='🟦'.repeat(n)+' ';o+='🟦'.repeat(r)+'⬜'.repeat(n-r);return `<p style="font-size:1.4rem;letter-spacing:2px">${o}</p><p class="hint">Jedes Kästchen ist 1/${n}. Blau = ${z} von ${n}.</p>`}
function wgBox(t,h){return `<div class="trick">${t} ${h}</div>`}
function wgRund(x){const s=String(Math.round(Math.abs(x)));if(s.length<2)return x;const p=Math.pow(10,s.length-1);return Math.round(x/p)*p}
function wgStellen(n){const s=String(n).split('').reverse(),nm=['Einer','Zehner','Hunderter','Tausender','Zehntausender','Hunderttausender','Millionen'];return s.map((c,i)=>c!=='0'?`${c} ${nm[i]||'…'}`:null).filter(Boolean).reverse().join(' + ')}
function wgDeepBruch(z1,n1,op,z2,n2){
  let h='<h3>🔍 Genau erklärt</h3>';
  h+=wgBox('🍕','<b>Was ist ein Bruch?</b> Der <b>Nenner</b> (unten) sagt, in wie viele gleich große Stücke etwas geteilt wird. Der <b>Zähler</b> (oben) sagt, wie viele Stücke du davon hast. '+wgFrT(z1,n1)+' heißt: in '+n1+' gleiche Stücke geteilt, '+z1+' davon genommen.');
  h+=wgBar(z1,n1);
  if(op==='+'||op==='-')h+=wgBox('❓','<b>Warum braucht man einen Hauptnenner?</b> Man kann nur Stücke von <b>gleicher Größe</b> zusammenzählen, so wie man 3 Äpfel und 2 Äpfel zusammenzählt, aber nicht 3 Äpfel und 2 Birnen. Darum macht man die Stücke erst gleich groß: Erweitern heißt, Zähler und Nenner mit derselben Zahl malnehmen. Der Wert ändert sich dabei nicht (jedes Stück wird in mehrere kleinere geteilt).')+wgBox('⚠️','<b>Typischer Fehler:</b> Die <b>Nenner werden nicht zusammengezählt</b>! Nur die Zähler werden addiert oder subtrahiert. Der Nenner bleibt der Hauptnenner. Falsch wäre: '+wgFrT(z1,n1)+' + '+wgFrT(z2,n2)+' = '+wgFrT(z1+z2,n1+n2)+'.');
  if(op==='*')h+=wgBox('❓','<b>Warum Zähler mal Zähler?</b> '+wgFrT(z1,n1)+' · '+wgFrT(z2,n2)+' bedeutet „'+wgFrT(z2,n2)+' von '+wgFrT(z1,n1)+'“. Du teilst ein Stück noch einmal in kleinere Stücke, darum werden die Nenner mal genommen (mehr, kleinere Stücke). Tipp: <b>Vor dem Rechnen kürzen</b> (über Kreuz) macht die Zahlen klein.');
  if(op==='/')h+=wgBox('❓','<b>Warum der Kehrbruch?</b> Durch '+wgFrT(z2,n2)+' teilen heißt: Wie oft passt '+wgFrT(z2,n2)+' hinein? Das ist dasselbe wie mit '+wgFrT(n2,z2)+' malnehmen. Beispiel: Durch ½ teilen = „wie viele Hälften sind in der Zahl?“ = mal 2.')+wgBox('⚠️','<b>Typischer Fehler:</b> Nur den <b>zweiten</b> Bruch umdrehen, nicht den ersten, und danach das Zeichen von : auf · ändern.');
  const r=(op==='+'?z1/n1+z2/n2:op==='-'?z1/n1-z2/n2:op==='*'?z1/n1*z2/n2:z1/n1/(z2/n2));
  h+=`<p>🔎 <b>Kontrolle mit Dezimalzahlen:</b> ${wgFrT(z1,n1)} = ${fmt(Math.round(z1/n1*1e4)/1e4)} und ${wgFrT(z2,n2)} = ${fmt(Math.round(z2/n2*1e4)/1e4)}. Das Ergebnis muss ungefähr <b>${fmt(Math.round(r*1e4)/1e4)}</b> sein.</p>`;
  return h}
function wgDeepProz(p,g){return '<h3>🔍 Genau erklärt</h3>'+wgBox('📘','<b>Fachwörter:</b> <b>Grundwert</b> = das Ganze ('+fmt(g)+'), <b>Prozentsatz</b> = die Zahl mit dem %-Zeichen ('+fmt(p)+' %), <b>Prozentwert</b> = der gesuchte Teil.')+`<p><b>Was heißt Prozent?</b> „Pro-Cent“ = von hundert. ${fmt(p)} % sind ${fmt(p)} von 100 gleichen Teilen. Das ist der Bruch ${p}/100 oder die Dezimalzahl ${fmt(p/100)}.</p><p><b>Dreisatz:</b><br>100 % ≙ ${fmt(g)}<br>1 % ≙ ${fmt(g)} : 100 = ${fmt(g/100)}<br>${fmt(p)} % ≙ ${fmt(g/100)} · ${fmt(p)} = ${fmt(g*p/100)}</p><p>🔎 <b>Überschlag:</b> ${p>=50?'Mehr als die Hälfte':'Weniger als die Hälfte'} von ${fmt(g)} → das Ergebnis muss ${p>=50?'größer':'kleiner'} als ${fmt(g/2)} sein${p===100?' (genau das Ganze)':''}.</p>`+wgBox('⚠️','<b>Typischer Fehler:</b> Prozentwert und Grundwert verwechseln. Das Ganze (Grundwert) steht bei „von“.')}
function wgDeepPot(b,e){return '<h3>🔍 Genau erklärt</h3>'+wgBox('📘','<b>Fachwörter:</b> <b>Basis</b> = '+b+' (die Zahl, die vervielfacht wird), <b>Exponent</b> = '+e+' (so oft kommt die Basis als Faktor vor), das Ergebnis heißt <b>Potenz</b>.')+wgBox('⚠️','<b>Typischer Fehler:</b> '+b+'<sup>'+e+'</sup> ist <b>nicht</b> '+b+' · '+e+' = '+fmt(b*e)+'. Hochzahl heißt: '+b+' kommt '+e+'-mal als Faktor vor.')+`<p><b>Gut zu wissen:</b> Quadrat: <sup>2</sup> (Fläche eines Quadrats mit Seite ${b}: ${b} · ${b} = ${b*b} Kästchen), Kubik: <sup>3</sup> (Würfel). Zehnerpotenzen: 10<sup>3</sup> = 1000 (so viele Nullen wie der Exponent).</p>`}
function wgDeepWurzel(n){const r=Math.sqrt(n),sq=[];for(let k=1;k<=15;k++)sq.push(`${k}² = ${k*k}`);return '<h3>🔍 Genau erklärt</h3>'+wgBox('📘','<b>Wurzel</b> ist die Umkehrung vom Quadrieren: Wenn 7 · 7 = 49, dann ist √49 = 7. Gesucht ist die Seitenlänge eines Quadrats mit der Fläche '+fmt(n)+'.')+`<p><b>Quadratzahlen zum Merken:</b><br>${sq.join(' · ')}</p>`+(Number.isInteger(r)?`<p>🔎 <b>Probe:</b> ${fmt(r)} · ${fmt(r)} = ${fmt(n)} ✔</p>`:`<p>🔎 <b>Annäherung:</b> Probiere Nachkommastellen: ${(Math.floor(r*10)/10).toFixed(1).replace('.',',')}² = ${fmt(Math.round(Math.pow(Math.floor(r*10)/10,2)*1e4)/1e4)} (zu klein), ${(Math.floor(r*10)/10+.1).toFixed(1).replace('.',',')}² = ${fmt(Math.round(Math.pow(Math.floor(r*10)/10+.1,2)*1e4)/1e4)} (zu groß). So kommst du Stelle für Stelle näher.</p>`)}
function wgDeepRech(a,op,b,res){
  let h='<h3>🔍 Genau erklärt</h3>';
  if(Number.isInteger(a)&&Number.isInteger(b)&&a<1e7&&b<1e7){
    h+=`<p><b>Stellenwerte:</b><br>${fmt(a)} = ${wgStellen(a)}<br>${fmt(b)} = ${wgStellen(b)}</p>`;
    if(op==='+')h+='<p><b>Idee:</b> Zähle Einer zu Einern, Zehner zu Zehnern, Hunderter zu Hundertern. Wenn eine Stelle mehr als 9 hat, schreibst du die Einer hin und <b>übertragst</b> den Zehner in die nächste Stelle links (der kleine „Merk-Übertrag“).</p>';
    if(op==='-')h+='<p><b>Idee:</b> Ziehe Stelle für Stelle von rechts ab. Ist die obere Ziffer zu klein, <b>borgst du dir einen Zehner</b> von der Stelle links (die wird dann um 1 kleiner) und die aktuelle Stelle wird um 10 größer. Beispiel: 3 − 8 geht nicht → 13 − 8 = 5, links 1 weniger.</p>';
    if(op==='*')h+='<p><b>Idee:</b> Das Malnehmen verteilst du: '+fmt(a)+' · '+fmt(b)+' = '+fmt(a)+' · ('+wgStellen(b).replace(/ (Einer|Zehner|Hunderter|Tausender|Zehntausender|Hunderttausender|Millionen)/g,'')+' …). Jede Ziffer von '+fmt(b)+' hat einen Stellenwert, darum rückst du jede Zeile eine Stelle nach links (hängst eine 0 an).</p>';
    if(op==='/')h+='<p><b>Idee:</b> Dividieren heißt <b>gerecht verteilen</b>: '+fmt(a)+' Dinge auf '+fmt(b)+' Gruppen. Jede Gruppe bekommt '+fmt(Math.floor(a/b))+(a%b?', und es bleiben '+(a%b)+' übrig (der Rest).':'.')+'</p>'}
  const ra=wgRund(a),rb=wgRund(b),ov=op==='+'?ra+rb:op==='-'?ra-rb:op==='*'?ra*rb:rb?ra/rb:0;
  h+=`<p>🔎 <b>Überschlag</b> (gerundet, im Kopf): ${fmt(ra)} ${{'+':'+','-':'−','*':'·','/':':'}[op]} ${fmt(rb)} ≈ <b>${fmt(Math.round(ov*100)/100)}</b>. Dein Ergebnis <b>${fmt(Math.round(res*1e4)/1e4)}</b> muss in der Nähe liegen. Wenn nicht, hast du dich verrechnet.</p>`;
  const f={'+':'Stellen nicht untereinander geschrieben (Einer unter Zehner) oder Übertrag vergessen.','-':'Immer die <b>kleinere Zahl von der größeren</b> abziehen und den geborgten Zehner vergessen.','*':'Die Null beim Verschieben vergessen oder beim Addieren der Zeilen verrutscht.','/':'Die Null im Ergebnis vergessen (wenn eine Ziffer nicht passt, schreibe 0 hin) oder den Rest falsch abgezogen.'}[op];
  return h+wgBox('⚠️','<b>Typische Fehler:</b> '+f)}
function wgDeepKuerz(z,n){return '<h3>🔍 Genau erklärt</h3>'+wgBox('📘','<b>Kürzen</b> = Zähler und Nenner durch dieselbe Zahl teilen. Der Wert bleibt gleich, nur die Stücke werden größer und weniger. '+z+'/'+n+' und '+(z/wgcd(z,n))+'/'+(n/wgcd(z,n))+' sind <b>gleich viel</b>.')+'<p><b>Teilbarkeitsregeln zum Finden:</b> durch 2: letzte Ziffer gerade · durch 3: Quersumme durch 3 teilbar · durch 5: endet auf 0 oder 5 · durch 9: Quersumme durch 9 teilbar · durch 10: endet auf 0.</p>'+wgBar(z/wgcd(z,n),n/wgcd(z,n))}
