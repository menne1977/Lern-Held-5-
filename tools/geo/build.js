const fs=require('fs'),ts=require('topojson-server'),tc=require('topojson-client'),si=require('topojson-simplify');
const J=f=>JSON.parse(fs.readFileSync(f+'.json','utf8')).features, WC=require('world-countries');
const DN=new Intl.DisplayNames(['de'],{type:'region'}),LN=new Intl.DisplayNames(['de'],{type:'language'}),CN=new Intl.DisplayNames(['de'],{type:'currency'});
let F=J('ne_50m_admin_0_countries');
const by=a=>F.find(f=>f.properties.ADM0_A3===a);
const mp=f=>f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
// Krim: völkerrechtlich Ukraine
{const r=by('RUS'),k=r.geometry.coordinates.splice(100,1)[0];const u=by('UKR');u.geometry={type:'MultiPolygon',coordinates:mp(u).concat([k])}}
const id=f=>{const p=f.properties;return ({SOL:'SO',CYN:'CY',KAS:'IN',IOA:'ATC'})[p.ADM0_A3]||(p.ADM0_A3==='ATC'?'ATC':p.ISO_A2_EH)};
const G={};for(const f of F){const i=id(f);if(i==='ATC')continue;(G[i]=G[i]||[]).push(...mp(f))}
const feats=Object.entries(G).map(([i,c])=>({type:'Feature',id:i,properties:{},geometry:{type:'MultiPolygon',coordinates:c}}));
let T=ts.topology({c:{type:'FeatureCollection',features:feats}},1e5);
// Teile zusammenfügen (Krim/Ukraine, Somalia, Zypern, Indien)
T.objects.c.geometries=T.objects.c.geometries.map(g=>['UA','SO','CY','IN'].includes(g.id)?Object.assign(tc.mergeArcs(T,[g]),{id:g.id}):g);
function simp(T,area){T=si.presimplify(T);T=si.simplify(T,area);return T}
// kleine Inselstaaten behalten: kein Filter, nur Vereinfachung
T=simp(T,.0035);T=tc.quantize(T,3e4);
const npt=T.arcs.reduce((a,b)=>a+b.length,0);
// Fluesse
const RD={Nile:'Nil','Bahr el Jebel':'Weißer Nil','El Bahr el Abyad':'Weißer Nil','El Bahr el Azraq':'Blauer Nil',Amazonas:'Amazonas',Mississippi:'Mississippi',Missouri:'Missouri','Chang Jiang':'Jangtsekiang',Yangtze:'Jangtsekiang',Huang:'Gelber Fluss',Congo:'Kongo',Lena:'Lena',Ob:'Ob',Irtysh:'Irtysch',Yenisey:'Jenissei',Amur:'Amur',Mekong:'Mekong',Ganges:'Ganges',Indus:'Indus',Brahmaputra:'Brahmaputra',Niger:'Niger',Zambezi:'Sambesi',Volga:'Wolga',Danube:'Donau',Donau:'Donau',Rhein:'Rhein',Rhine:'Rhein',Rhin:'Rhein',Euphrates:'Euphrat',Tigris:'Tigris',Paraná:'Paraná',Orinoco:'Orinoco',Orange:'Oranje',Mackenzie:'Mackenzie',Yukon:'Yukon','Rio Grande':'Rio Grande','St. Lawrence':'Sankt-Lorenz-Strom',Murray:'Murray',Darling:'Darling',Dnipro:'Dnepr',Oder:'Oder',Elbe:'Elbe',Seine:'Seine',Columbia:'Columbia',Ural:'Ural',Loire:'Loire',Don:'Don',Labe:'Elbe',Thames:'Themse',Po:'Po',Ebro:'Ebro',Tajo:'Tajo',Vistula:'Weichsel',Wisla:'Weichsel'};
let rv=J('ne_50m_rivers_lake_centerlines').filter(f=>f.geometry&&f.properties.scalerank<=6).map(f=>({type:'Feature',properties:{n:RD[f.properties.name]||'',r:f.properties.scalerank},geometry:f.geometry}));
let lk=J('ne_50m_lakes').filter(f=>f.geometry&&f.properties.scalerank<=1).map(f=>({type:'Feature',properties:{},geometry:f.geometry}));
let W=ts.topology({r:{type:'FeatureCollection',features:rv},l:{type:'FeatureCollection',features:lk}},1e5);W=tc.quantize(simp(W,.004),2e4);
const fixN={'Hochland von Abessinien':'Hochland von Äthiopien','Neuseeländische Alpen':'Neuseeländische Alpen','Atacamawüste':'Atacama','Zāgros-Gebirge':'Zagros-Gebirge','MITUMBA-GEBIRGE':'','Rub al-Chali':'Rub al-Chali'};
const keep='Great Dividing Range|Alpen|Tian Shan|Ural|Kaukasus|Himalaya|Anden|Rocky Mountains|Gobi|Sahara|Transantarktisches Gebirge|Hochland von Abessinien|Zāgros-Gebirge|Altai|Hindukusch|Karakorum|Kunlun|Atlas|Appalachen|Alaskakette|Rub al-Chali|Kalahari|Drakensberge|Karpaten|Skandinavisches Gebirge|Pyrenäen|Namib|Thar|Karakum|Atacamawüste|Große Sandwüste|Große Victoria-Wüste|Sierra Nevada|Neuseeländische Alpen|Taklamakan|Westghats'.split('|');
let gb=J('ne_50m_geography_regions_polys').filter(f=>['Range/mtn','Desert'].includes(f.properties.FEATURECLA)&&keep.includes(f.properties.NAME_DE)).map(f=>({type:'Feature',properties:{n:fixN[f.properties.NAME_DE]??f.properties.NAME_DE,d:f.properties.FEATURECLA==='Desert'?1:0},geometry:f.geometry}));
let M=ts.topology({g:{type:'FeatureCollection',features:gb}},1e4);M=tc.quantize(simp(M,.15),4e3);
// Deutschland
let D1=J('ne_10m_admin_1_states_provinces').filter(f=>f.properties.adm0_a3==='DEU').map(f=>({type:'Feature',id:f.properties.iso_3166_2.slice(3),properties:{},geometry:f.geometry}));
const RG=['Rhein','Rhine','Rhin','Elbe','Labe','Donau','Danube','Weser','Main','Oder','Mosel','Moselle','Neckar','Ems','Spree','Isar','Inn','Saale','Fulda','Werra','Ruhr','Lippe','Havel','Neisse','Lahn','Lech','Aller','Leine'];
const RG2={Rhine:'Rhein',Rhin:'Rhein',Labe:'Elbe',Danube:'Donau',Moselle:'Mosel'};
let dr=[...J('ne_10m_rivers_lake_centerlines'),...J('ne_10m_rivers_europe')].filter(f=>f.geometry&&RG.includes(f.properties.name)).filter(f=>{const c=f.geometry.type==='LineString'?[f.geometry.coordinates]:f.geometry.coordinates;return c.some(l=>l.some(([x,y])=>x>5.5&&x<15.3&&y>47&&y<55.2))}).map(f=>({type:'Feature',properties:{n:RG2[f.properties.name]||f.properties.name},geometry:f.geometry}));
let D=ts.topology({b:{type:'FeatureCollection',features:D1},r:{type:'FeatureCollection',features:dr}},1e5);D=tc.quantize(simp(D,.0004),2e4);
console.error('Flüsse D',[...new Set(dr.map(f=>f.properties.n))].join());
// Orte
const P=J('ne_10m_populated_places');const cap={};
const capFix={GQ:['Ciudad de la Paz',10.82,1.59]};
for(const f of P){const p=f.properties;if(p.FEATURECLA==='Admin-0 capital'){let i=p.ISO_A2;if(p.ADM0_A3==='KOS')i='XK';if(p.ADM0_A3==='SOL'||p.ADM0_A3==='CYN')continue;(cap[i]=cap[i]||[]).push([p.NAME_DE||p.NAME,+p.LONGITUDE.toFixed(2),+p.LATITUDE.toFixed(2)])}}
Object.assign(cap,{GQ:[capFix.GQ]});
const cities=P.filter(f=>{const p=f.properties;return p.FEATURECLA!=='Admin-0 capital'&&(p.POP_MAX>3.2e6||p.SCALERANK<=1)}).map(f=>[f.properties.NAME_DE||f.properties.NAME,+f.properties.LONGITUDE.toFixed(2),+f.properties.LATITUDE.toFixed(2)]);
const dc=P.filter(f=>f.properties.ADM0_A3==='DEU').map(f=>[f.properties.NAME_DE,+f.properties.LONGITUDE.toFixed(2),+f.properties.LATITUDE.toFixed(2),f.properties.POP_MAX>5e5?1:0]);
const pk='Mount Everest|K2|Kilimandscharo|Vinson-Massiv|Elbrus|Denali|Mount Kosciuszko|Aconcagua|Mont Blanc|Carstensz-Pyramide|Chimborazo'.split('|');
const peaks=J('ne_50m_geography_regions_elevation_points').filter(f=>pk.includes(f.properties.name_de)).map(f=>[f.properties.name_de,...f.geometry.coordinates.map(x=>+x.toFixed(2)),f.properties.elevation]);peaks.push(['Zugspitze',10.99,47.42,2962]);
const sea=J('ne_50m_geography_marine_polys');
// Laenderdaten
const KON={Africa:'Afrika',Asia:'Asien',Europe:'Europa','North America':'Nordamerika','South America':'Südamerika',Oceania:'Australien und Ozeanien',Antarctica:'Antarktis','Seven seas (open ocean)':''};
const C={};const NM={US:'USA',CD:'Demokratische Republik Kongo',CG:'Republik Kongo',PS:'Palästinensische Gebiete',VA:'Vatikanstadt',HK:'Hongkong',MO:'Macau',MM:'Myanmar',CI:'Elfenbeinküste',GB:'Vereinigtes Königreich'};
for(const g of T.objects.c.geometries){const i=g.id,f=F.filter(x=>id(x)===i).sort((a,b)=>b.properties.POP_EST-a.properties.POP_EST)[0].properties,w=WC.find(x=>x.cca2===i)||{};
 const lang=Object.keys(w.languages||{}).map(l=>{let n=l;try{n=LN.of(l)}catch(e){}return n===l?w.languages[l]+'*':n});
 const cur=Object.keys(w.currencies||{}).map(l=>{try{return CN.of(l)}catch(e){return l}});
 C[i]={n:NM[i]||DN.of(i),o:w.translations?.deu?.official||'',k:KON[f.CONTINENT],h:cap[i]||[],a:w.area>0?w.area:0,p:f.POP_EST,y:f.POP_YEAR,s:lang,w:cur,b:(w.borders||[]).map(b=>WC.find(x=>x.cca3===b)?.cca2).filter(Boolean),u:w.independent||i==='XK'?1:0,x:+f.LABEL_X.toFixed(2),z:+f.LABEL_Y.toFixed(2),r:f.LABELRANK,sv:f.SOVEREIGNT,c3:w.cca3,wn:w.capital}}
fs.writeFileSync('raw.json',JSON.stringify({C,T,W,M,D,cities,dc,peaks}));
console.error('Punkte',npt,'T',JSON.stringify(T).length,'W',JSON.stringify(W).length,'M',JSON.stringify(M).length,'D',JSON.stringify(D).length,'Länder',Object.keys(C).length,'unabh',Object.values(C).filter(c=>c.u).length);
