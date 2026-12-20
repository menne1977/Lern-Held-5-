/* ===== Webseiten offline speichern: mehrere Seiten, später ohne Internet lesen (nur Funktionsdeklarationen) ===== */
function spDb(){return new Promise((ok,no)=>{const r=indexedDB.open('sh5pages',1);r.onupgradeneeded=()=>r.result.createObjectStore('p',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function spAll(){try{const d=await spDb();return await new Promise(ok=>{const q=d.transaction('p').objectStore('p').getAll();q.onsuccess=()=>ok((q.result||[]).sort((a,b)=>b.date-a.date));q.onerror=()=>ok([])})}catch(e){return[]}}
async function spGet(id){const d=await spDb();return new Promise(ok=>{const q=d.transaction('p').objectStore('p').get(id);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}
async function spPut(o){const d=await spDb();return new Promise((ok,no)=>{const t=d.transaction('p','readwrite');t.objectStore('p').put(o);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function spDel(id){const d=await spDb();return new Promise(ok=>{const t=d.transaction('p','readwrite');t.objectStore('p').delete(id);t.oncomplete=ok;t.onerror=ok})}
function spNative(){try{const C=window.Capacitor;return!!(C&&C.isNativePlatform&&C.isNativePlatform())}catch(e){return false}}
function spUrl(u){u=String(u).trim();if(!u)return'';if(!/^https?:\/\//i.test(u))u='https://'+u;try{return new URL(u).href}catch(e){return''}}
/* Holt die Seite. In der APK direkt (kein CORS), sonst über einen Lese-Dienst (r.jina.ai) */
async function spFetch(url){
  const to=(u,o)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);return fetch(u,Object.assign({signal:c.signal},o)).finally(()=>clearTimeout(t))};
  try{const r=await to(url);if(r.ok){const h=await r.text();if(h.length>200)return{kind:'html',text:h}}}catch(e){}
  const r=await to('https://r.jina.ai/'+url,{headers:{'X-Return-Format':'html'}});if(!r.ok)throw new Error('HTTP '+r.status);
  const h=await r.text();if(h.length<50)throw new Error('leer');return{kind:'html',text:h,via:1}}
function spAbs(u,base){try{return new URL(u,base).href}catch(e){return''}}
async function spImg(u){
  try{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000),r=await fetch(u,{signal:c.signal});clearTimeout(t);if(!r.ok)return'';const b=await r.blob();if(!/^image\//.test(b.type)||b.size>1500000)return'';
    return await new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=()=>ok('');f.readAsDataURL(b)})}catch(e){return''}}
/* Seite aufräumen: Hauptinhalt, ohne Skripte; Bilder (bis 25) werden mitgespeichert */
async function spClean(html,base,withImg){
  const doc=new DOMParser().parseFromString(html,'text/html');
  doc.querySelectorAll('script,style,noscript,iframe,form,nav,footer,aside,header,button,input,select,textarea,svg,video,audio,object,embed,link,meta,[hidden],[aria-hidden="true"]').forEach(e=>e.remove());
  const root=doc.querySelector('article')||doc.querySelector('main')||doc.querySelector('[role=main]')||doc.body||doc.documentElement;
  const title=((doc.querySelector('title')||{}).textContent||(root.querySelector('h1')||{}).textContent||base).replace(/\s+/g,' ').trim().slice(0,160);
  root.querySelectorAll('*').forEach(e=>{[...e.attributes].forEach(a=>{const n=a.name;if(n==='href'&&e.tagName==='A'){e.setAttribute('href',spAbs(a.value,base));e.setAttribute('target','_blank');e.setAttribute('rel','noopener')}
    else if(n==='src'&&e.tagName==='IMG'){}else if(n==='alt'||n==='colspan'||n==='rosppan'){}else e.removeAttribute(n)})});
  let n=0;const imgs=[...root.querySelectorAll('img')];
  for(const im of imgs){const raw=im.getAttribute('src')||'',u=spAbs(raw,base);if(!u||!withImg||n>=25){im.remove();continue}
    const d=/^data:/.test(raw)?raw:await spImg(u);if(d){im.setAttribute('src',d);im.removeAttribute('srcset');n++}else im.remove()}
  const text=root.textContent.replace(/\s+/g,' ').trim();
  return{title,html:root.innerHTML,text:text.slice(0,200000),images:n}}
async function spSave(url,withImg,tag){
  const f=await spFetch(url),c=await spClean(f.text,url,withImg);
  if(c.text.length<80)throw new Error('kein Text gefunden');
  const o={id:'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),url,title:c.title,html:c.html,text:c.text,images:c.images,tag:tag||'',date:Date.now(),read:0};
  await spPut(o);return o}

function spPage(){
  setNav('home');
  app().innerHTML=`<a class="back" href="#/">← Start</a><h1>🌐 Seiten offline lesen</h1><p class="lead">Webseiten speichern und später <b>ohne Internet</b> lesen. Du kannst <b>mehrere Adressen</b> auf einmal einfügen (eine pro Zeile).</p>
  <textarea id="spu" class="ans" rows="4" placeholder="https://de.wikipedia.org/wiki/Vulkan&#10;https://klexikon.zum.de/wiki/Hund" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
  <input id="spt" class="ans" placeholder="Ordner / Fach (optional), z. B. Biologie" autocomplete="off">
  <label class="chip" style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" id="spi" checked> 🖼️ Bilder mitspeichern (braucht mehr Platz)</label>
  <button class="go" id="spg">💾 Seiten speichern</button><div id="spm" class="hint"></div>
  <input id="spq" class="ans" placeholder="🔎 In gespeicherten Seiten suchen …" autocomplete="off"><div id="spl"></div>
  <p class="hint">${spNative()?'In der App werden Seiten direkt geladen.':'Im Brosper läuft das Laden über den Lese-Dienst r.jina.ai (die Adresse wird dorthin gesendet). In der APK geht es direkt.'} Seiten mit Anmeldung oder Bezahlschranke lassen sich meist nicht speichern. Bitte nur für den eigenen Gebrauch speichern.</p>`;
  const draw=async()=>{const q=vnorm($('#spq').value),all=(await spAll()).filter(p=>!q||vnorm(p.title+' '+p.tag+' '+p.text).includes(q)),by={};
    all.forEach(p=>(by[p.tag||'Ohne Ordner']=by[p.tag||'Ohne Ordner']||[]).push(p));
    $('#spl').innerHTML=all.length?Object.keys(by).map(k=>`<details class="chap" open><summary>📁 ${esc(k)}<small>${by[k].length}</small></summary>${by[k].map(p=>`<div class="vrow"><a href="#/seiten/${p.id}" style="flex:1"><b>${p.read?'':'🔵 '}${esc(p.title)}</b><small style="display:block">${esc(p.url.replace(/^https?:\/\//,'').slice(0,50))} · ${new Date(p.date).toLocaleDateString('de-DE')}</small></a><button class="vdel" data-d="${p.id}" aria-label="löschen">🗑️</button></div>`).join('')}</details>`).join(''):'<p class="lead">Noch nichts gespeichert.</p>';
    $('#spl').querySelectorAll('[data-d]').forEach(b=>b.onclick=async()=>{if(confirm('Diese Seite löschen?')){await spDel(b.dataset.d);draw()}})};
  $('#spq').oninput=draw;draw();
  $('#spg').onclick=async()=>{const urls=[...new Set($('#spu').value.split(/[\s,]+/).map(spUrl).filter(Boolean))];if(!urls.length){$('#spm').textContent='Bitte mindestens eine Adresse einfügen.';return}
    const btn=$('#spg');btn.disabled=true;let ok=0,bad=[];
    for(let i=0;i<urls.length;i++){$('#spm').textContent=`Lade ${i+1} von ${urls.length} …`;try{await spSave(urls[i],$('#spi').checked,$('#spt').value.trim());ok++}catch(e){bad.push(urls[i].replace(/^https?:\/\//,'').slice(0,40))}}
    btn.disabled=false;$('#spm').textContent=`✔ ${ok} gespeichert.`+(bad.length?` Nicht geklappt: ${bad.join(', ')}`:'');if(!bad.length)$('#spu').value='';draw()}}

async function spRead(id){
  setNav('home');const p=await spGet(id);if(!p)return go('#/seiten');
  if(!p.read){p.read=1;spPut(p)}
  let big=+(localStorage.getItem('sh5spz')||18);
  app().innerHTML=`<a class="back" href="#/seiten">← Meine Seiten</a><h1 style="font-size:1.25rem">${esc(p.title)}</h1><div class="chips"><button class="chip" id="spam">A−</button><button class="chip" id="spap">A+</button><button class="chip" id="spv">🔊 Vorlesen</button><a class="chip" target="_blank" rel="noopener" href="${esc(p.url)}">↗ Original</a></div>
  <div id="spb" class="spread" style="font-size:${big}px">${p.html}</div><p class="hint">Gespeichert am ${new Date(p.date).toLocaleDateString('de-DE')} von ${esc(p.url)}</p>`;
  const z=d=>{big=Math.max(12,Math.min(34,big+d));try{localStorage.setItem('sh5spz',big)}catch(e){}$('#spb').style.fontSize=big+'px'};
  $('#spam').onclick=()=>z(-2);$('#spap').onclick=()=>z(2);$('#spv').onclick=()=>speak(p.text.slice(0,3500),/[äöüß]|\b(der|die|das|und|ist)\b/i.test(p.text.slice(0,500))?'de-DE':'en-GB')}
