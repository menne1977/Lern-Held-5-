/* ===== Klassenarbeit zum Ausdrucken: Einstellungen, Gruppe A/B, Punkte, Lösungsblatt, eigene Aufgaben ===== */
function drOpt(o){return Object.assign({n:15,typ:'mix',platz:1,sol:1,weg:0,ab:0,fh:0,zeit:45,was:0},o.dr||{})}
function drPkt(k){return k==='choice'?1:2}
/* aus einer App-Frage eine Druck-Aufgabe machen */
function drTask(q,i){return{i,h:(q.big?`<div class="big">${esc(q.big)}</div>`:'')+q.q,o:q.kind==='choice'&&q.opts?shuffle(q.opts.map(String)):null,s:esc(ansText(q)),w:q.steps||'',p:drPkt(q.kind)}}
function drPasst(q,typ){if(!q||!q.q||q.auto||q.snd||q.aud||/h[oö]r(e|st)?\b|anh[oö]ren/i.test(strip(q.q)))return null;return typ==='tap'?qzTap(q):typ==='write'?qzWrite(q):q}
function drHol(ids,typ,n,seen){const src=ids.filter(i=>TOPICS[i]&&hasQ(TOPICS[i])).map(i=>[i,qSource(TOPICS[i])]),out=[];let g=0;
  while(src.length&&out.length<n&&g<n*30){const [i,f]=src[g++%src.length],q=drPasst(f(),typ);if(!q)continue;const t=drTask(q,i),k=strip(t.h);if(seen.has(k))continue;seen.add(k);out.push(t)}return out}
function drMach(o){
  const d=drOpt(o),ids=(o.dth&&o.dth.length?o.dth:kaTh(o)),seen=new Set(),n=Math.max(0,d.n-(o.eig||[]).length);let fh=[];
  if(d.fh)fh=shuffle(fhAll().filter(x=>x.f===o.f)).map(x=>drPasst(x,d.typ)).filter(Boolean).slice(0,Math.ceil(n/3)).map(q=>drTask(q,''));
  fh.forEach(t=>seen.add(strip(t.h)));o.blatt=fh.concat(drHol(ids,d.typ,n-fh.length,seen));kaSave(o)}
/* alle Aufgaben: erzeugte und eigene */
function drListe(o){return(o.blatt||[]).map((t,k)=>Object.assign({g:'b',k},t)).concat((o.eig||[]).map((e,k)=>({g:'e',k,h:esc(e.q).replace(/\n/g,'<br>'),o:e.o&&e.o.length?e.o:null,s:esc(e.s),w:'',p:e.p})))}
function drKaro(z){let s='';for(let y=0;y<=z;y++)s+=`M0 ${y*10+.5}H340`;for(let x=0;x<=34;x++)s+=`M${Math.min(339.5,x*10+.5)} 0V${z*10+1}`;return `<svg class="dr-karo" viewBox="0 0 340 ${z*10+1}"><path d="${s}" stroke="#b8c4d6" stroke-width=".6" fill="none"/></svg>`}
function drNoten(T){const a=[87,73,59,45,18].map(p=>Math.ceil(T*p/100));return `<table class="dr-note"><tr><th>Note</th>${[1,2,3,4,5,6].map(n=>`<th>${n}</th>`).join('')}</tr><tr><td>Punkte</td>${a.map(x=>`<td>ab ${x}</td>`).join('')}<td>unter ${a[4]}</td></tr></table>`}
function drBlatt(o,L,gr,knopf){
  const d=drOpt(o),s=kaSubj(o),T=L.reduce((a,t)=>a+t.p,0),ti=o.ti||s.name+'-Arbeit';
  const platz=()=>d.platz===2?drKaro(9):d.platz===1?'<div class="ws-line"></div><div class="ws-line"></div><div class="ws-line"></div>':'<div class="ws-line"></div>';
  return `<div class="dr-neu"><div class="ws-head"><b>${esc(ti)}</b><span>${esc(s.name)} · Klasse ${klasse()}${gr?' · Gruppe '+gr:''}</span></div>
  <div class="dr-kopf"><span>Name: ______________________</span><span>Datum: ${datText(o.dat)}</span>${d.zeit?`<span>Zeit: ${d.zeit} Minuten</span>`:''}<span>Punkte: ______ / ${T}</span><span>Note: ______</span></div>
  <ol class="ws-list">${L.map((t,i)=>`<li data-z="${i}"><span class="dr-p">___ / ${t.p} P.</span><div>${t.h}</div>${t.o?`<div class="ws-opts">${(gr==='B'?t.o.slice().reverse():t.o).map(x=>`<span>☐ ${esc(x)}</span>`).join('')}</div>`:platz()}${knopf?`<div class="dr-kn noprint"><button data-a="ed" data-g="${t.g}" data-k="${t.k}">✏️ Ändern</button>${t.g==='b'?`<button data-a="neu" data-g="b" data-k="${t.k}">🔄 Andere</button>`:''}<button data-a="weg" data-g="${t.g}" data-k="${t.k}">🗑️</button></div>`:''}</li>`).join('')}</ol><div class="dr-ende">${drNoten(T)}<div class="dr-kopf"><span>Unterschrift: ______________________</span></div></div></div>`}
function drLoes(o,L,gr){const d=drOpt(o);return `<div class="dr-neu"><div class="ws-head"><b>Lösungen</b><span>${esc(o.ti||kaSubj(o).name+'-Arbeit')}${gr?' · Gruppe '+gr:''}</span></div><ol class="ws-list">${L.map(t=>`<li><span class="dr-p">${t.p} P.</span><b>${t.s||'…'}</b>${d.weg&&t.w?`<div class="steps">${t.w}</div>`:''}</li>`).join('')}</ol></div>`}
function drHtml(o){const d=drOpt(o),L=drListe(o),G=d.ab?[['A',L],['B',L.slice().reverse()]]:[['',L]];
  return `<div class="ws dr">${d.was!==2?G.map(([g,l],i)=>drBlatt(o,l,g,!i)).join(''):''}${d.sol||d.was===2?G.map(([g,l])=>drLoes(o,l,g)).join(''):''}</div>`}
function kaDruck(o){
  const s=kaSubj(o);if(!o.blatt)drMach(o);const d=drOpt(o),L=drListe(o),all=kaTh(o),th=o.dth&&o.dth.length?o.dth:all,auf=kaDruck.auf;
  const chip=(k,v,l)=>`<button class="chip dro${String(d[k])===String(v)?' on':''}" data-k="${k}" data-v="${v}">${l}</button>`,reihe=(t,h)=>`<h3>${t}</h3><div class="chips">${h}</div>`;
  app().innerHTML=`<div class="noprint"><a class="back" href="#/arbeit/${o.id}">← ${esc(o.ti||s.name+'-Arbeit')}</a><h1>🖨️ Zum Ausdrucken</h1><button class="go" id="drp" style="width:100%">🖨️ Drucken</button>
  <details class="chap" id="dre" style="--c:${s.color}"${auf?' open':''}><summary>⚙️ Einstellungen</summary><div style="padding:4px 12px 12px">
  ${reihe('Wie viele Aufgaben?',[5,10,15,20,30].map(n=>chip('n',n,n)).join(''))}
  ${reihe('Art',chip('typ','mix','🔀 Gemischt')+chip('typ','tap','☐ Ankreuzen')+chip('typ','write','✍️ Schreiben'))}
  ${reihe('Platz für die Antwort',chip('platz',0,'1 Zeile')+chip('platz',1,'3 Zeilen')+chip('platz',2,'Kästchen'))}
  ${reihe('Gruppen',chip('ab',0,'eine')+chip('ab',1,'A und B'))}
  ${reihe('Zeit auf dem Blatt',[0,20,30,45,60].map(n=>chip('zeit',n,n?n+' Min.':'keine')).join(''))}
  ${reihe('Lösungen',chip('sol',1,'mit Lösungsblatt')+chip('sol',0,'ohne')+chip('weg',d.weg?0:1,(d.weg?'✅ ':'')+'mit Rechenweg'))}
  ${reihe('Was drucken?',chip('was',0,'Arbeit')+chip('was',2,'nur Lösungen'))}
  ${reihe('Fehlerheft',chip('fh',d.fh?0:1,(d.fh?'✅ ':'➕ ')+'alte Fehler dazunehmen'))}
  <h3>Themen</h3>${all.map(i=>`<label class="rfc"><input type="checkbox" class="drt" value="${esc(i)}"${th.includes(i)?' checked':''}><span>${esc(kaName(i))}</span></label>`).join('')}</div></details>
  <details class="chap" style="--c:${s.color}"><summary>➕ Eigene Aufgabe</summary><div class="dr-ed" style="padding:4px 12px 12px"><textarea id="drq" class="ans" rows="3" placeholder="Die Aufgabe, z. B. aus dem Heft oder Buch"></textarea><input id="drs" class="ans" placeholder="Lösung (für das Lösungsblatt)"><input id="dro" class="ans" placeholder="Zum Ankreuzen (freiwillig): Antworten mit ; trennen"><div class="chips">${[1,2,3,4,5,6].map(n=>`<button class="chip drpk${n===2?' on':''}" data-p="${n}">${n} P.</button>`).join('')}</div><button class="go" id="dra">Dazu nehmen</button></div></details>
  <button class="lnk" id="drn">🔀 Alle Aufgaben neu mischen</button><p class="hint">${L.length} Aufgaben · ${L.reduce((a,t)=>a+t.p,0)} Punkte${L.length<d.n?' · mehr verschiedene gibt es zu diesen Themen nicht':''}. Unter jeder Aufgabe kannst du sie ändern, tauschen oder löschen.</p></div>
  <div id="drout">${L.length?drHtml(o):'<p class="hint">Noch keine Aufgaben. Wähle ein Thema oder schreib eine eigene Aufgabe.</p>'}</div>`;
  const neu=()=>{const y=window.scrollY;kaDruck(o);window.scrollTo(0,y)};
  $('#drp').onclick=()=>doPrint((o.ti||s.name+'-Arbeit')+(d.was===2?' Lösungen':''));
  $('#dre').ontoggle=e=>{kaDruck.auf=e.target.open};
  document.querySelectorAll('.dro').forEach(b=>b.onclick=()=>{const k=b.dataset.k;o.dr=Object.assign(drOpt(o),{[k]:k==='typ'?b.dataset.v:+b.dataset.v});if(k==='n'||k==='typ'||k==='fh')drMach(o);else kaSave(o);neu()});
  document.querySelectorAll('.drt').forEach(c=>c.onchange=()=>{const l=[...document.querySelectorAll('.drt:checked')].map(x=>x.value);if(!l.length){c.checked=true;return}o.dth=l;drMach(o);neu()});
  $('#drn').onclick=()=>{drMach(o);neu()};
  let p=2;document.querySelectorAll('.drpk').forEach(b=>b.onclick=()=>{p=+b.dataset.p;document.querySelectorAll('.drpk').forEach(x=>x.classList.toggle('on',x===b))});
  $('#dra').onclick=()=>{const q=$('#drq').value.trim();if(!q)return $('#drq').focus();o.eig=(o.eig||[]).concat({q,s:$('#drs').value.trim(),o:$('#dro').value.split(';').map(x=>x.trim()).filter(Boolean),p});kaSave(o);neu()};
  document.querySelectorAll('.dr-kn button').forEach(b=>b.onclick=()=>{const g=b.dataset.g,k=+b.dataset.k,a=b.dataset.a,l=g==='b'?o.blatt:o.eig,t=l[k];
    if(a==='weg'){if(!b.dataset.z){b.dataset.z=1;b.textContent='🗑️ Wirklich?';return}l.splice(k,1);kaSave(o);return neu()}
    if(a==='neu'){const ids=TOPICS[t.i]?[t.i]:th,n=drHol(ids,d.typ,1,new Set(o.blatt.map(x=>strip(x.h))))[0];if(!n){b.textContent='keine andere da';return}l[k]=n;kaSave(o);return neu()}
    const roh=h=>{const e=document.createElement('div');e.innerHTML=String(h).replace(/<br>|<\/div>/g,'\n');return e.textContent.trim()},q0=g==='b'?roh(t.h):t.q,s0=g==='b'?roh(t.s):t.s,box=b.closest('.dr-kn');
    box.innerHTML=`<div class="dr-ed" style="width:100%"><textarea class="ans" rows="3">${esc(q0)}</textarea><input class="ans" value="${esc(s0)}" placeholder="Lösung"><label>Punkte <input type="number" min="0" max="50" value="${t.p}" style="width:5em"></label><div class="dr-kn"><button>✅ Speichern</button></div></div>`;
    box.querySelector('button').onclick=()=>{const q=box.querySelector('textarea').value.trim(),sn=box.querySelectorAll('input')[0].value.trim();t.p=Math.max(0,Math.min(50,+box.querySelectorAll('input')[1].value||0));
      if(g==='e'){if(q)t.q=q;t.s=sn}else{if(q&&q!==q0){t.h=esc(q).replace(/\n/g,'<br>');t.w=''}if(sn!==s0){t.s=esc(sn);t.w=''}}kaSave(o);neu()}})}
