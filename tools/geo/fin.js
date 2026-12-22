const fs=require('fs');const R=JSON.parse(fs.readFileSync('raw.json'));const {C}=R;
const Wr={BG:['Euro'],CW:['Karibischer Gulden'],SX:['Karibischer Gulden'],SL:['Sierra-leonischer Leone'],ZW:['Simbabwe Gold (ZiG)','US-Dollar'],CU:['Kubanischer Peso'],FM:['US-Dollar'],SZ:['Lilangeni','Südafrikanischer Rand'],PS:['Israelischer Schekel'],BA:['Konvertible Mark'],IL:['Israelischer Schekel'],BY:['Belarussischer Rubel'],CN:['Renminbi (Yuan)'],EH:['Marokkanischer Dirham'],LS:['Loti','Südafrikanischer Rand'],GS:[],AF:['Afghani']};
const S={AT:'Deutsch',CH:'Deutsch, Französisch, Italienisch, Rätoromanisch',ZW:'Englisch, Shona, Ndebele und 13 weitere',ZA:'Englisch, Afrikaans, Zulu, Xhosa und weitere (12 Amtssprachen)',ES:'Spanisch (regional auch Katalanisch, Galicisch, Baskisch)',ME:'Montenegrinisch',ML:'Bambara und andere Landessprachen, Französisch',BF:'Mossi (Mooré), Dioula, Fulfulde, Französisch',NE:'Hausa, Französisch und weitere',MA:'Arabisch, Berberisch (Tamazight)',DZ:'Arabisch, Berberisch (Tamazight)',UZ:'Usbekisch',TM:'Turkmenisch',AZ:'Aserbaidschanisch',RW:'Kinyarwanda, Englisch, Französisch, Suaheli',CZ:'Tschechisch',IN:'Hindi, Englisch und 21 weitere',CN:'Chinesisch (Mandarin)',NA:'Englisch, Oshivambo, Afrikaans, Deutsch und weitere',NO:'Norwegisch, Samisch',IQ:'Arabisch, Kurdisch',KM:'Komorisch, Arabisch, Französisch',GW:'Portugiesisch, Kreol',BZ:'Englisch, Kreol, Spanisch',EH:'Arabisch (Hassania), Spanisch',NZ:'Englisch, Māori',US:'Englisch, Spanisch',NF:'Englisch, Norfuk',JE:'Englisch, Französisch',GG:'Englisch, Französisch',MP:'Englisch, Chamorro',AF:'Paschtu, Dari',BO:'Spanisch, Quechua, Aymara und weitere',PG:'Englisch, Tok Pisin, Hiri Motu',KZ:'Kasachisch, Russisch',CO:'Spanisch',PK:'Urdu, Englisch',BI:'Kirundi, Französisch, Englisch',BR:'Portugiesisch',AQ:''};
const H={KZ:'Astana',TZ:'Dodoma',BI:'Gitega',BJ:'Porto-Novo',LK:'Sri Jayawardenepura Kotte',CI:'Yamoussoukro',BO:'Sucre',MM:'Naypyidaw',ZA:'Pretoria',PW:'Ngerulmud',TM:'Aschgabat',US:'Washington, D.C.',KW:'Kuwait-Stadt',LU:'Luxemburg-Stadt',MN:'Ulan-Bator',SZ:'Mbabane',NR:'Yaren',PS:'Ramallah',EH:'El Aaiún',HK:'',HM:'',TF:'',GS:'',IO:'',PA:'Panama-Stadt',KI:'South Tarawa',SG:'Singapur',GD:'St. George’s',AG:'Saint John’s'};
const Hn={BO:'Regierungssitz: La Paz',ZA:'dazu Kapstadt (Parlament) und Bloemfontein (Gericht)',NL:'Regierungssitz: Den Haag',LK:'größte Stadt: Colombo',CI:'Regierungssitz noch meist Abidjan',BJ:'Regierungssitz: Cotonou',SZ:'Königssitz: Lobamba',IL:'als Hauptstadt international umstritten',PS:'Sitz der Verwaltung',NR:'Regierungssitz, keine offizielle Hauptstadt',EH:'umstrittenes Gebiet',GQ:'seit Januar 2026, vorher Malabo',UA:'ukrainisch: Kyjiw',TZ:'größte Stadt: Daressalam',BI:'größte Stadt: Bujumbura',MM:'größte Stadt: Rangun'};
const HC={TZ:[35.74,-6.17],BI:[29.92,-3.43],BJ:[2.62,6.5],LK:[79.89,6.89],CI:[-5.28,6.82],BO:[-65.26,-19.04],MM:[96.1,19.76],ZA:[28.23,-25.71],KZ:[71.43,51.17],PS:[35.2,31.9],GL:[-51.74,64.18],PW:[134.62,7.5],NR:[166.92,-.55],PR:[-66.11,18.44],FO:[-6.77,62.01],EH:[-13.2,27.15]};
const N={CV:'Kap Verde',TL:'Osttimor',BN:'Brunei',MD:'Moldau',AX:'Åland',MF:'Saint-Martin',BL:'Saint-Barthélemy',PM:'Saint-Pierre und Miquelon',KG:'Kirgisistan'};
const K={SC:'Afrika',MU:'Afrika',MV:'Asien',SH:'Afrika',IO:'Asien'};
const P={IN:1451,CN:1419,US:340,ID:283.5,PK:251.3,NG:232.7,BR:212,BD:173.6,RU:144.8,ET:132.1,MX:130.9,JP:123.8,EG:116.5,PH:115.8,CD:109.3,VN:101,IR:91.6,TR:85.7,DE:83.5,UA:37.9};
const EU='BE BG DK DE EE FI FR GR IE IT HR LV LT LU MT NL AT PL PT RO SE SK SI ES CZ HU CY'.split(' ');
const fx={};fs.readFileSync('facts.txt','utf8').trim().split('\n').forEach(l=>{const i=l.indexOf('|');fx[l.slice(0,i)]=l.slice(i+1)});
const out={};
for(const [i,c] of Object.entries(C)){const o={n:N[i]||c.n,k:K[i]??c.k,u:['TW','PS'].includes(i)?2:c.u,x:c.x,y:c.z,r:c.r};
 const h=H[i]??(c.h[0]?.[0]||(c.wn||[])[0]||'');if(h){o.h=h;const hc=HC[i]||(c.h[0]||[]).slice(1);if(hc.length)o.hc=hc}
 if(Hn[i])o.hn=Hn[i];if(c.a)o.a=c.a;o.p=P[i]?P[i]*1e6:c.p;o.pj=P[i]?2024:c.y;
 o.s=S[i]??c.s.filter(x=>!/\*/.test(x)).join(', ');o.w=(Wr[i]||c.w).filter(x=>!/^[A-Z]{3}$/.test(x)).join(', ');
 {const b=c.b.filter(x=>!(i==='LK'&&x==='IN'||i==='IN'&&x==='LK'));if(b.length)o.b=b}if(EU.includes(i))o.e=1;if(fx[i])o.f=fx[i];if(!c.u&&!['TW','PS','EH','AQ'].includes(i)&&c.sv)o.g=({'United Kingdom':'Vereinigtes Königreich','United States of America':'USA','New Zealand':'Neuseeland',Netherlands:'Niederlande',France:'Frankreich',Denmark:'Dänemark',Finland:'Finnland',China:'China',Australia:'Australien'})[c.sv]||'';
 out[i]=o}
for(const i in fx)if(!out[i])console.error('fehlt',i);
if(EU.length!==27)throw 1;
// Flaggen
const fl={};for(const i in out){const f='node_modules/country-flag-icons/3x2/'+i+'.svg';if(fs.existsSync(f))fl[i]=fs.readFileSync(f,'utf8').replace(/<\?xml[^>]*>|<!--[\s\S]*?-->/g,'').replace(/\n\s*/g,'').trim();else console.error('ohne Flagge',i,out[i].n)}
const cities=R.cities.filter(c=>!'Hechi,Zhangzhou,Howrah,Neu-Taipeh,Shenzhen,Dongguan,Guiyang,Amaravati,Pune,Surat,Phoenix,Nagoya,Harbin,Nanjing,Tianjin,Shenyang,Hongkong,Guadalajara,Medellín,Genf,Ahmedabad'.split(',').includes(c[0])).map(c=>[c[0].replace('Ōsaka','Osaka').replace('New York City','New York').replace('Salvador da Bahía','Salvador'),c[1],c[2]]);
// grobe Version fürs Drehen
const si=require('topojson-simplify'),tc=require('topojson-client');
let L=JSON.parse(JSON.stringify(R.T));const ft=tc.feature(L,L.objects.c);
let TL=require('topojson-server').topology({c:ft},1e5);TL=si.presimplify(TL);TL=tc.quantize(si.simplify(TL,.12),4e3);
const pk=R.peaks.map(p=>p[0]==='Aconcagua'?[p[0],p[1],p[2],6961]:p[0]==='Mont Blanc'?[p[0],p[1],p[2],4806]:p[0]==='Mount Everest'?[p[0],p[1],p[2],8849]:p[0]==='Denali'?[p[0],p[1],p[2],6190]:p);
fs.writeFileSync('../lern-held-5-/packs/welt.json',JSON.stringify({c:out,fl,t:R.T,tl:TL,w:R.W,m:R.M,d:R.D,cities,dc:R.dc,peaks:pk}));
const b=f=>'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64');
fs.writeFileSync('../lern-held-5-/packs/erdbild.json',JSON.stringify({tag:b('tag.jpg'),nacht:b('nacht.jpg')}));
console.error('TL',JSON.stringify(TL).length,TL.arcs.reduce((a,x)=>a+x.length,0),'Pack',fs.statSync('../lern-held-5-/packs/welt.json').size,fs.statSync('../lern-held-5-/packs/erdbild.json').size);
