/* ===== Rechenweg 3: Bilder zu den Grundaufgaben (Brüche, Prozent, Potenz, Wurzel, Plus/Minus, Mal, Geteilt, Kürzen, Primfaktoren) (nur Funktionsdeklarationen) ===== */
function w3cells(x,y,k,w,from,cnt,col,stroke){let s='';const cw=w/k;for(let i=0;i<k;i++)s+=`<rect x="${x+i*cw}" y="${y}" width="${cw}" height="18" fill="${i>=from&&i<from+cnt?col:'#fff'}" stroke="${stroke||'#64748b'}"/>`;return s}
function w3fracBars(rows,k){ /* rows: [label,count,color] */
  let s='',y=10;rows.forEach(r=>{s+=w2t(4,y+13,r[0],{a:'start',s:12,b:1,c:r[2]});const first=Math.min(r[1],k);s+=w3cells(96,y,k,214,0,first,r[3]||r[2]);y+=24;if(r[1]>k){s+=w3cells(96,y,k,214,0,r[1]-k,r[3]||r[2]);y+=24}y+=6});
  return w2svg(s,y+4)}
function wgFracFig(z1,n1,op,z2,n2){
  if(!n1||!n2||z1<0||z2<0)return'';
  if(op==='*'){if(z1>n1||z2>n2||n1>12||n2>12)return'';const cs=Math.min(200/n1,150/n2),x=(320-cs*n1)/2,y=14;let s='';
    for(let c=0;c<n1;c++)for(let r=0;r<n2;r++){const a=c<z1,b=r<z2;s+=`<rect x="${x+c*cs}" y="${y+r*cs}" width="${cs}" height="${cs}" fill="${a&&b?'#7c3aed':a?'#93c5fd':b?'#fca5a5':'#fff'}" stroke="#64748b"/>`}
    s+=w2t(160,y+n2*cs+18,`Blau: ${z1}/${n1} (Spalten) · Rot: ${z2}/${n2} (Zeilen)`,{s:11})+w2t(160,y+n2*cs+35,`Lila = Ergebnis: ${z1*z2} von ${n1*n2} Kästchen`,{s:12,b:1,c:'#7c3aed'});
    return w2fig('Flächenbild: Ein Quadrat wird in '+n1+' Spalten und '+n2+' Zeilen geteilt. Das Ergebnis ist der Teil, der beide Farben hat.',w2svg(s,y+n2*cs+44))}
  const g=wgcd(n1,n2),k=n1/g*n2;if(k>24)return'';const a=z1*k/n1,b=z2*k/n2;
  if(op==='+'){if(a>k||b>k||a+b>2*k)return'';return w2fig('Beide Brüche mit dem Hauptnenner '+k+' (alle Kästchen gleich groß): Zähle die blauen und roten Kästchen zusammen.',w3fracBars([[wgFrT(z1,n1)+' = '+wgFrT(a,k),a,'#2563eb'],[wgFrT(z2,n2)+' = '+wgFrT(b,k),b,'#dc2626'],['Summe '+wgFrT(a+b,k),a+b,'#16a34a']],k))}
  if(op==='-'){if(a>k||b>a)return'';return w2fig('Mit dem Hauptnenner '+k+': Vom ersten Bruch werden Kästchen weggenommen.',w3fracBars([[wgFrT(z1,n1)+' = '+wgFrT(a,k),a,'#2563eb'],['− '+wgFrT(z2,n2)+' = '+wgFrT(b,k),b,'#dc2626'],['Rest '+wgFrT(a-b,k),a-b,'#16a34a']],k))}
  if(op==='/'){if(a>k||!b)return'';let s=w2t(4,23,wgFrT(z1,n1),{a:'start',s:12,b:1,c:'#2563eb'})+w3cells(96,10,k,214,0,a,'#93c5fd','#64748b')+w2t(4,53,': '+wgFrT(z2,n2),{a:'start',s:12,b:1,c:'#dc2626'});let used=0,i=0;const cw=214/k;
    while(used<a){const c=Math.min(b,a-used);s+=`<rect x="${96+used*cw}" y="40" width="${c*cw}" height="18" fill="${i%2?'#fca5a5':'#fecaca'}" stroke="#dc2626"/>`;used+=c;i++}
    return w2fig(`Wie oft passt ${wgFrT(z2,n2)} in ${wgFrT(z1,n1)}? ${fmt(a/b)}-mal.`,w2svg(s,70))}
  return''}
function wgProzFig(p,g){if(p>100||!Number.isInteger(p))return'';let s='';for(let i=0;i<100;i++)s+=`<rect x="${60+(i%10)*20}" y="${8+Math.floor(i/10)*17}" width="20" height="17" fill="${i<p?'#2563eb':'#fff'}" stroke="#94a3b8"/>`;
  return w2fig(`Hunderterfeld: ${p} von 100 Kästchen sind blau = ${p} %. Das ganze Feld (100 %) ist ${fmt(g)}.`,w2svg(s,182))}
function wgPotFig(b,e){if(!Number.isInteger(b)||b<1)return'';
  if(e===2&&b<=12){const c=Math.min(18,200/b),x=(320-b*c)/2;let s='';for(let i=0;i<b;i++)for(let j=0;j<b;j++)s+=`<rect x="${x+i*c}" y="${8+j*c}" width="${c}" height="${c}" fill="#dbeafe" stroke="#2563eb"/>`;s+=w2t(160,8+b*c+16,b+' · '+b+' = '+b*b+' Kästchen',{b:1});return w2fig(b+'² ist die Fläche eines Quadrats mit der Seite '+b+'.',w2svg(s,8+b*c+26))}
  if(e>=2&&e<=6&&Math.pow(b,e)<1e8){let s='',cur=b;for(let i=0;i<e;i++){const x=10+i*50;s+=`<rect x="${x}" y="20" width="44" height="30" rx="7" fill="#dbeafe" stroke="#2563eb"/>${w2t(x+22,40,b,{b:1})}`+(i?w2t(x-3,14,'·',{b:1}):'')}
    s+=w2t(160,78,Array(e).fill(b).join(' · ')+' = '+fmt(Math.pow(b,e)),{b:1});return w2fig(b+' kommt '+e+'-mal als Faktor vor.',w2svg(s,90))}return''}
function wgWurFig(n){const r=Math.sqrt(n);if(n<1||n>1e6)return'';const sz=Math.min(150,60+r*4),x=(320-sz)/2;let s=`<rect x="${x}" y="8" width="${sz}" height="${sz}" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>`;
  if(Number.isInteger(r)&&r<=12){const c=sz/r;for(let i=1;i<r;i++)s+=w2ln(x+i*c,8,x+i*c,8+sz,'#86efac',1)+w2ln(x,8+i*c,x+sz,8+i*c,'#86efac',1)}
  s+=w2t(160,8+sz/2,'Fläche '+fmt(n),{b:1})+w2t(160,8+sz+18,'Seite = √'+fmt(n)+' = '+(Number.isInteger(r)?fmt(r):'≈ '+fmt(Math.round(r*1e3)/1e3)),{b:1,c:'#15803d'});return w2fig('Die Wurzel ist die Seitenlänge eines Quadrats mit dieser Fläche.',w2svg(s,sz+30))}
function wgLineFig(a,op,b,res){const lo=Math.min(a,res),hi=Math.max(a,res);if(!isFinite(res)||hi===lo||Math.abs(hi)>1e9)return'';const X=v=>24+(v-lo)/(hi-lo)*272,x1=X(a),x2=X(res),up=x2>x1;
  const mid=(x1+x2)/2,hh=Math.min(46,Math.abs(x2-x1)/2);
  return w2fig('Zahlenstrahl: Von '+fmt(a)+' '+(op==='+'?'nach rechts':'nach links')+' um '+fmt(b)+' zu '+fmt(res)+'.',w2svg(`${w2ln(14,80,306,80,'#334155',2)}<path d="M${x1} 80 Q${mid} ${80-hh*2} ${x2} 80" fill="none" stroke="${op==='+'?'#16a34a':'#dc2626'}" stroke-width="3"/>${w2ln(x1,74,x1,86)}${w2ln(x2,74,x2,86)}${w2t(x1,102,fmt(a),{b:1,c:'#1d4ed8'})}${w2t(x2,102,fmt(res),{b:1,c:'#15803d'})}${w2t(mid,80-hh-4,(op==='+'?'+ ':'− ')+fmt(b),{b:1})}`,115))}
function wgMulFig(a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1)return'';
  if(a<=12&&b<=12){const c=Math.min(20,230/a,150/b),x=(320-a*c)/2;let s='';for(let i=0;i<a;i++)for(let j=0;j<b;j++)s+=`<circle cx="${x+i*c+c/2}" cy="${10+j*c+c/2}" r="${c*.36}" fill="#2563eb"/>`;s+=w2t(160,10+b*c+18,a+' Spalten · '+b+' Zeilen = '+a*b+' Punkte',{b:1});return w2fig('Punktefeld: '+a+' · '+b,w2svg(s,10+b*c+28))}
  if(a<=999&&b<=99&&(a>=10||b>=10)){const sp=n=>{const d=String(n).split(''),o=[];d.forEach((c,i)=>{if(c!=='0')o.push(+c*Math.pow(10,d.length-1-i))});return o.length?o:[n]},pa=sp(a),pb=sp(b),W=230,H=150,tw=pa.reduce((s,v)=>s+v,0),th=pb.reduce((s,v)=>s+v,0),wd=pa.map(v=>Math.max(34,v/tw*W)),hd=pb.map(v=>Math.max(26,v/th*H)),sw=wd.reduce((s,v)=>s+v,0),sh=hd.reduce((s,v)=>s+v,0),cols=['#dbeafe','#fee2e2','#dcfce7','#fef9c3'];let s='',y=26,tot=[];
    let x0=(320-sw)/2+14;pa.forEach((v,i)=>{s+=w2t(x0+wd.slice(0,i).reduce((q,r)=>q+r,0)+wd[i]/2,18,fmt(v),{b:1,c:'#1d4ed8',s:12})});
    pb.forEach((q,j)=>{const yy=y+hd.slice(0,j).reduce((u,r)=>u+r,0);s+=w2t(x0-4,yy+hd[j]/2+4,fmt(q),{a:'end',b:1,c:'#b91c1c',s:12});pa.forEach((v,i)=>{const xx=x0+wd.slice(0,i).reduce((u,r)=>u+r,0);s+=`<rect x="${xx}" y="${yy}" width="${wd[i]}" height="${hd[j]}" fill="${cols[(i+j*2)%4]}" stroke="#64748b"/>`+w2t(xx+wd[i]/2,yy+hd[j]/2+4,fmt(v*q),{s:11});tot.push(v*q)})});
    s+=w2t(160,y+sh+18,tot.map(fmt).join(' + ')+' = '+fmt(a*b),{b:1});return w2fig('Flächenmodell: Die Zahlen werden in Hunderter, Zehner und Einer zerlegt – jedes Teilstück ist eine kleine Rechnung.',w2svg(s,y+sh+30))}
  return''}
function wgDivFig(a,b){if(!Number.isInteger(a)||!Number.isInteger(b)||b<2||b>8||a>64||a<b)return'';const q=Math.floor(a/b),r=a%b,gw=300/b;let s='';
  for(let g=0;g<b;g++){const x=10+g*gw;s+=`<rect x="${x}" y="10" width="${gw-8}" height="${14+Math.ceil(q/Math.max(1,Math.floor((gw-14)/14)))*14+8}" rx="8" fill="#f0fdf4" stroke="#16a34a"/>`;const per=Math.max(1,Math.floor((gw-14)/14));for(let i=0;i<q;i++)s+=`<circle cx="${x+10+(i%per)*14}" cy="${24+Math.floor(i/per)*14}" r="5" fill="#2563eb"/>`}
  const hgt=14+Math.ceil(q/Math.max(1,Math.floor((gw-14)/14)))*14+30;for(let i=0;i<r;i++)s+=`<circle cx="${20+i*14}" cy="${hgt+12}" r="5" fill="#dc2626"/>`;
  s+=w2t(160,hgt+r*0+(r?36:12),a+' Punkte auf '+b+' Gruppen: je '+q+(r?', Rest '+r+' (rot)':''),{b:1});return w2fig('Gerecht verteilen: '+a+' : '+b,w2svg(s,hgt+(r?46:22)))}
function wgKuerzFig(z,n,g){if(n>24||g<2)return'';const z2=z/g,n2=n/g;return w2fig('Der Bruch bleibt gleich groß – nur die Stücke werden größer.',w2svg(w2t(4,23,wgFrT(z,n),{a:'start',s:12,b:1,c:'#2563eb'})+w3cells(96,10,n,214,0,z,'#93c5fd')+w2t(4,57,'= '+wgFrT(z2,n2),{a:'start',s:12,b:1,c:'#16a34a'})+w3cells(96,44,n2,214,0,z2,'#86efac'),72))}
function wgPrimFig(n){if(n<4||n>99999)return'';let s='',m=n,p=2,x=160,y=20;const nodes=[];
  s+=`<circle cx="${x}" cy="${y}" r="16" fill="#dbeafe" stroke="#2563eb"/>${w2t(x,y+4,m,{b:1})}`;
  while(m>1&&p*p<=m){if(m%p===0){const nx=x+34,ny=y+40,lx=x-30;s+=w2ln(x-6,y+14,lx+4,ny-14,'#64748b',1.5)+w2ln(x+6,y+14,nx-4,ny-14,'#64748b',1.5)+`<circle cx="${lx}" cy="${ny}" r="14" fill="#dcfce7" stroke="#16a34a"/>${w2t(lx,ny+4,p,{b:1,c:'#15803d'})}`;m/=p;x=nx;y=ny;s+=`<circle cx="${x}" cy="${y}" r="16" fill="${m===1?'#dcfce7':'#dbeafe'}" stroke="${m===1?'#16a34a':'#2563eb'}"/>${w2t(x,y+4,m,{b:1})}`}else p++}
  if(y>260)return'';return w2fig('Faktorbaum: Links stehen die Primfaktoren (grün). Rechts bleibt der Rest, der weiter zerlegt wird.',w2svg(s,y+30))}
