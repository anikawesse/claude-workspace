// Gelände-Anmeldeseiten-Splittest: Opt-ins pro Variante (fahrplan vs fels) aus Devine.
// Nutzung: node scripts/gelaende-split-auswertung.js [CUTOFF-ISO]
// CUTOFF default = Teststart 19.11.2026 16:37 CET (= 15:37 UTC). Seitenaufrufe pro Variante
// liefert Devine NICHT per API -> aus dem Splittest-Screen in Devine ablesen (KONTROLLE/VARIATION).
const fs=require('fs'), https=require('https');
const env={};
for(const line of fs.readFileSync(__dirname+'/.env','utf8').split(/\r?\n/)){const m=line.match(/^([A-Z0-9_]+)=(.*)$/);if(m)env[m[1]]=m[2];}
const TOKEN=env.DEVINE_TOKEN, LOCATION=env.DEVINE_LOCATION_ID;
const LP='nPThST9aGGUCGm9wJHqA', TEST='anikawesse@outlook.de';
const CUTOFF=process.argv[2]||'2026-11-19T15:37:00';
function req(method,path,body){return new Promise((res,rej)=>{const data=body?JSON.stringify(body):null;const r=https.request({host:'services.leadconnectorhq.com',path,method,headers:{Authorization:`Bearer ${TOKEN}`,Version:'2021-07-28',Accept:'application/json',...(data?{'Content-Type':'application/json'}:{})}},x=>{let b='';x.on('data',c=>b+=c);x.on('end',()=>{try{res(JSON.parse(b))}catch(e){rej(new Error(x.statusCode+': '+b.slice(0,200)))}})});r.on('error',rej);if(data)r.write(data);r.end();});}
function readLp(c){const cf=c.customFields||c.customField;if(!cf)return null;const h=cf.find(f=>f.id===LP);if(!h)return null;const v=h.value!==undefined?h.value:h.field_value;return (v==null)?'':String(v).toLowerCase();}
(async()=>{
  const all=[];let after,stop=false;
  for(let p=0;p<40&&!stop;p++){const body={locationId:LOCATION,pageLimit:100,sort:[{field:'dateAdded',direction:'desc'}]};if(after)body.searchAfter=after;const r=await req('POST','/contacts/search',body);const cs=r.contacts||[];if(!cs.length)break;for(const c of cs){if((c.dateAdded||'')<CUTOFF){stop=true;break;}all.push(c);}const l=cs[cs.length-1];after=l&&l.searchAfter;if(!after)break;}
  const tally={}, perDay={};
  for(const c of all){
    if((c.email||'').toLowerCase()===TEST)continue;
    let v=readLp(c); if(v===null){const full=await req('GET',`/contacts/${c.id}`,null);v=readLp(full.contact||full)||'';}
    const key=v||'(leer)', day=(c.dateAdded||'').slice(0,10);
    if(['fahrplan','fels','trainingsplan',''].includes(v)){perDay[day]=perDay[day]||{};perDay[day][key]=(perDay[day][key]||0)+1;}
    tally[key]=(tally[key]||0)+1;
  }
  console.log('Opt-ins seit',CUTOFF,'(Kontakte:',all.length+')');
  console.log('\n=== Pro lp_variante ===');
  Object.entries(tally).sort((a,b)=>b[1]-a[1]).forEach(([k,n])=>console.log(`  ${String(n).padStart(3)}  ${k}`));
  console.log('\n(leer = Videotraining-Ads, NICHT Workshop)');
  console.log('\n=== Pro Tag ===');
  Object.keys(perDay).sort().forEach(d=>console.log(`  ${d}:`,JSON.stringify(perDay[d])));
  console.log('\nQuote = Opt-ins / Seitenaufrufe (Aufrufe aus Devine-Splittest-Screen ablesen).');
})().catch(e=>console.error('FEHLER:',e.message));
