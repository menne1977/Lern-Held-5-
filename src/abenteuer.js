/* ===== Vokabel-Abenteuer: Entdecken, Buchstaben-Puzzle, Suchsel, Bild-Quiz – mit Fotos aus dem Klexikon (nur Funktionsdeklarationen) ===== */
function abClean(w){return String(w).replace(/\s*\([^)]*\)/g,'').split(' / ')[0].replace(/[…?!.]/g,'').trim()}
/* Bei Sprachen steht das deutsche Wort in der Bedeutung, bei Sachfächern ist der Begriff selbst deutsch */
function abKey(w){const f=vfs().id;return f==='englisch'||vforeign(f)?w.de:w.en}
function abEmo(w){return vforeign(vfs().id)?'':vemoji(w.en)}
/* Suchbegriff für das Foto: nur deutsche Hauptwörter (großgeschrieben) */
function abTerm(de){const t=String(de).replace(/\s*\([^)]*\)/g,'').split(/[;,\/]/)[0].replace(/^(der|die|das|ein|eine)\s+/i,'').trim();return/^[A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]{2,}$/.test(t)?t:''}
function abCache(){if(!window._abc){try{window._abc=JSON.parse(localStorage.getItem('sh5img2')||'{}')}catch(e){window._abc={}}}return window._abc}
async function abImgUrl(term){
  const c=abCache();if(term in c)return c[term];let u='',src='';
  for(const [name,base] of [['Klexikon','https://klexikon.zum.de'],['Wikipedia','https://de.wikipedia.org/w']]){
    const r=await fetch(base+'/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&pithumbsize=330&titles='+encodeURIComponent(term));
    const j=await r.json();if(!j.query)return'';
    const p=Object.values(j.query.pages||{})[0];if(p&&p.thumbnail){u=p.thumbnail.source;src=name;break}}
  const v=u?[u,src]:'';c[term]=v;try{localStorage.setItem('sh5img2',JSON.stringify(c))}catch(e){}return v}
function abScene(w){const e=abEmo(w);return`<div class="abscene"><div class="abpic${e?'':' abtxt'}">${e||(w.de.length<=40?esc(w.de):'❓')}</div></div><div class="hint abq"></div>`}
/* ersetzt das Bildchen durch ein Foto, falls es online eines gibt */
async function abPhoto(w){
  const box=document.querySelector('.abscene'),t=abTerm(abKey(w));if(!box||!t)return;
  try{const v=await abImgUrl(t);if(!v||!box.isConnected)return;const im=new Image();im.alt=w.de;im.className='abphoto';
    im.onload=()=>{if(!box.isConnected)return;box.innerHTML='';box.appendChild(im);const q=box.nextElementSibling;if(q)q.innerHTML=`Foto: <a target="_blank" rel="noopener" href="${v[1]==='Klexikon'?'https://klexikon.zum.de/wiki/':'https://de.wikipedia.org/wiki/'}${encodeURIComponent(t)}">${v[1]} / Wikimedia</a>`};im.src=v[0]}catch(e){}}
function abHead(t){return`<a class="back" href="#/vocab">← Ende</a><div class="vprog">${t}</div>`}
function abPartyOn(){try{return localStorage.getItem('sh5party')==='1'}catch(e){return false}}
function abParty(){if(!abPartyOn())return;for(let i=0;i<14;i++){const d=document.createElement('div');d.className='abconf';d.textContent=['⭐','🎉','✨','🎈'][i%4];d.style.left=Math.random()*92+'vw';d.style.animationDelay=Math.random()*.3+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}}
function abEnd(mode,n){app().innerHTML=`<h1>🏆 Geschafft!</h1><div class="qcard"><div class="q">Du hast ${n} Wörter geübt.</div></div><button class="go" id="abag">Nochmal</button><a class="back" href="#/vocab">← Zurück zum Vokabel-Trainer</a>`;abParty();$('#abag').onclick=()=>vocRoute(mode)}
function abNone(t){app().innerHTML=`<a class="back" href="#/vocab">← Vokabel-Trainer</a><p class="lead">${t}</p>`}

/* 🎬 Entdecken */
function abLearn(){
  const q=vocQueue(10);if(!q.length)return go('#/vocab');let i=0;
  const show=()=>{if(i>=q.length)return abEnd('entdecken',q.length);const w=q[i],f=vfs().id;
    app().innerHTML=abHead(`${i+1} / ${q.length}`)+`<div class="qcard">${abScene(w)}<div class="abword">${[...w.en].map((c,k)=>`<span style="animation-delay:${Math.min(k,20)*.06}s">${esc(c)}</span>`).join('')}</div><div class="q" style="text-align:center">${esc(w.de)}</div>
    <div class="row2"><button id="abs">🔊 Anhören</button><button id="abb">🔤 Buchstabieren</button></div><p class="hint">🧠 Augen zu, stell dir das Bild vor und sag das Wort dreimal laut.</p>
    <a class="back" id="abv" href="#/videos/${f}">🎬 Videos zu diesem Wort suchen (online, mit Eltern)</a></div><button class="go" id="abn">Weiter ▶</button>`;
    abPhoto(w);vsay(w.en);$('#abs').onclick=()=>vsay(w.en);$('#abb').onclick=()=>vsay([...abClean(w.en).replace(/\s/g,'')].join(', '));
    $('#abv').onclick=()=>{window._vq=abClean(w.en)};$('#abn').onclick=()=>{i++;show()}};
  show()}

/* 🧩 Buchstaben-Puzzle */
function abLetters(w){return[...abClean(w)].filter(c=>/\p{L}/u.test(c))}
function abPuzzle(){
  const q=shuffle(vocPool().filter(w=>{const n=abLetters(w.en).length;return n>=3&&n<=12})).sort((a,b)=>(a.box||0)-(b.box||0)).slice(0,8);
  if(!q.length)return abNone('Für das Puzzle fehlen passende Wörter (3 bis 12 Buchstaben).');let i=0;
  const show=()=>{if(i>=q.length)return abEnd('puzzle',q.length);const w=q[i],word=abClean(w.en),need=abLetters(w.en).map(c=>c.toLowerCase());
    const extra=Array.from({length:Math.max(4,14-need.length)},()=>pick([...'abcdefghijklmnopqrstuvwxyz'])),tiles=shuffle(need.concat(extra));
    let typed=[],helped=false,solved=false;
    app().innerHTML=abHead(`${i+1} / ${q.length}`)+`<div class="qcard">${abScene(w)}<div class="q" style="text-align:center"><b>${esc(w.de)}</b></div><div class="abslots" id="absl"></div><div class="abtiles">${tiles.map((c,k)=>`<button class="abtile" data-k="${k}">${esc(c)}</button>`).join('')}</div><div id="abfb"></div>
    <div class="row2"><button id="abdel">⌫ Zurück</button><button id="abtip">💡 Tipp</button><button id="abs">🔊 Hören</button></div></div><button class="go" id="abn">Weiter ▶</button>`;
    abPhoto(w);
    const btn=k=>document.querySelector(`.abtile[data-k="${k}"]`);
    const draw=()=>{let n=0;$('#absl').innerHTML=word.split(' ').map(p=>'<span class="abwd">'+[...p].map(c=>{if(!/\p{L}/u.test(c))return`<span class="abfix">${esc(c)}</span>`;const k=typed[n++];let x=k===undefined?'':tiles[k];if(c!==c.toLowerCase())x=x.toUpperCase();return`<span class="abslot">${esc(x)}</span>`}).join('')+'</span>').join('')};
    const add=k=>{if(solved||k<0||typed.length>=need.length)return;typed.push(k);btn(k).disabled=true;draw();if(typed.length<need.length)return;
      if(typed.map(x=>tiles[x]).join('')===need.join('')){solved=true;if(!helped){vocMark(w.id,true);abParty()}$('#abfb').innerHTML=`<div class="fb ok"><b>${pick(PRAISE)}</b> ${esc(w.en)}</div>`;vsay(w.en)}
      else $('#abfb').innerHTML='<div class="fb no">Noch nicht – tippe auf ⌫</div>'};
    document.querySelectorAll('.abtile').forEach(b=>b.onclick=()=>add(+b.dataset.k));
    $('#abdel').onclick=()=>{if(solved||!typed.length)return;btn(typed.pop()).disabled=false;$('#abfb').innerHTML='';draw()};
    $('#abtip').onclick=()=>{if(solved)return;helped=true;let g=0;while(g<typed.length&&tiles[typed[g]]===need[g])g++;while(typed.length>g)btn(typed.pop()).disabled=false;add(tiles.findIndex((c,k)=>c===need[g]&&!typed.includes(k)))};
    $('#abs').onclick=()=>vsay(w.en);$('#abn').onclick=()=>{if(!solved)vocMark(w.id,false);i++;show()};draw()};
  show()}

/* 🔍 Suchsel: ersten und letzten Buchstaben antippen */
function abSearch(){
  const N=10,g=Array(N*N).fill(''),placed=[];
  for(const w of shuffle(vocPool()).sort((a,b)=>(a.box||0)-(b.box||0))){if(placed.length>=5)break;const t=(vforeign(vfs().id)?langStrip(abClean(w.en)):abClean(w.en)).toUpperCase();
    if(!/^\p{L}{3,10}$/u.test(t)||placed.some(p=>p.t.includes(t)||t.includes(p.t)))continue;
    for(let k=0;k<200;k++){const down=Math.random()<.5,r=Math.floor(Math.random()*(down?N-t.length+1:N)),c=Math.floor(Math.random()*(down?N:N-t.length+1));
      const cells=[...t].map((_,n)=>(r+(down?n:0))*N+c+(down?0:n));if(cells.every((x,n)=>!g[x]||g[x]===t[n])){cells.forEach((x,n)=>g[x]=t[n]);placed.push({w,t,cells});break}}}
  if(placed.length<2)return abNone('Für das Suchsel braucht es mindestens 2 einzelne Wörter mit 3 bis 10 Buchstaben.');
  for(let x=0;x<N*N;x++)if(!g[x])g[x]=pick([...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']);
  let first=null,found=0;
  app().innerHTML=abHead('🔍 Suchsel')+`<p class="lead">Tippe den <b>ersten</b> und dann den <b>letzten</b> Buchstaben. Die Wörter stehen ➡️ oder ⬇️.</p><div class="abgrid">${g.map((c,k)=>`<button data-k="${k}">${c}</button>`).join('')}</div><div id="abfb" class="q"></div>${placed.map((p,n)=>`<div class="vrow" id="abc${n}"><span>${abEmo(p.w)||'❓'} <b>${esc(p.w.de)}</b></span><button class="vsp2" data-tip="${n}" aria-label="Tipp">💡</button></div>`).join('')}<button class="go" id="abnew">Neues Suchsel</button>`;
  const cell=k=>document.querySelector(`.abgrid [data-k="${k}"]`);$('#abnew').onclick=abSearch;
  document.querySelectorAll('[data-tip]').forEach(b=>b.onclick=()=>{const p=placed[+b.dataset.tip];p.tip=true;$('#abfb').textContent='💡 Gesucht: '+p.t;vsay(p.w.en)});
  document.querySelectorAll('.abgrid button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;
    if(first===null){first=k;b.classList.add('sel');return}
    const a=Math.min(first,k),z=Math.max(first,k);cell(first).classList.remove('sel');first=null;
    const n=placed.findIndex(p=>!p.done&&p.cells[0]===a&&p.cells[p.cells.length-1]===z);
    if(n<0){$('#abfb').textContent='Das war noch kein gesuchtes Wort.';return}
    const p=placed[n];p.done=true;found++;p.cells.forEach(x=>cell(x).classList.add('hit'));if(!p.tip)vocMark(p.w.id,true);vsay(p.w.en);
    $('#abc'+n+' span').innerHTML=`✅ <b>${esc(p.w.en)}</b> = ${esc(p.w.de)}`;$('#abfb').textContent=found===placed.length?'🏆 Alle gefunden!':'✅ '+p.t;if(found===placed.length)abParty()})}

/* 🖼️ Bild-Quiz */
function abQuiz(){
  const q=vocQueue(10),all=vfAll();if(!q.length||all.length<2)return go('#/vocab');let i=0;
  const show=()=>{if(i>=q.length)return abEnd('bildquiz',q.length);const w=q[i],seen=new Set([w.de]),o=[w];
    for(const x of shuffle(all.slice())){if(o.length<4&&!seen.has(x.de)){seen.add(x.de);o.push(x)}}const opts=shuffle(o);
    app().innerHTML=abHead(`${i+1} / ${q.length}`)+`<div class="qcard"><div class="q">Höre zu: Was bedeutet das Wort?</div><button class="vsp" id="abs">🔊 Anhören</button><div class="vopts">${opts.map((x,k)=>`<button class="vopt" data-k="${k}">${abEmo(x)?`<div class="vemo">${abEmo(x)}</div>`:''}${esc(x.de)}</button>`).join('')}</div><div id="abfb"></div></div>`;
    $('#abs').onclick=()=>vsay(w.en);vsay(w.en);let done=false;
    document.querySelectorAll('.vopt').forEach(b=>b.onclick=()=>{if(done)return;done=true;const ok=opts[+b.dataset.k]===w;b.classList.add(ok?'ok':'no');document.querySelector(`.vopt[data-k="${opts.indexOf(w)}"]`).classList.add('ok');vocMark(w.id,ok);if(ok)abParty();
      $('#abfb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><b>${esc(w.en)}</b> = ${esc(w.de)}</div>${abScene(w)}<button class="go" id="abn">Weiter ▶</button>`;abPhoto(w);$('#abn').onclick=()=>{i++;show()}})};
  show()}
