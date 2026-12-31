export const schema = "CREATE TABLE IF NOT EXISTS carnets (id TEXT PRIMARY KEY REFERENCES demandes(id) ON DELETE CASCADE, draft TEXT NOT NULL, published TEXT, token_hash TEXT UNIQUE, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)";
export const groups=['days','stops','transport','lodging','addresses','budget','practical','checklist'];
const fields={
 days:['date','title','description','morning','afternoon','evening','tip','alternative','cost','map','booking','website','photo'],
 stops:['title','description','map','website'],
 transport:['date','title','departure','arrival','duration','reference','description','cost','map','booking','website'],
 lodging:['date','title','address','description','cost','map','booking','website','photo'],
 addresses:['title','address','description','cost','map','booking','website','photo'],
 budget:['title','amount','description'],
 practical:['title','description','website'],
 checklist:['title']
};
const urlFields=new Set(['map','booking','website']);
export function cleanBook(b){
 if(!b||typeof b!=='object'||Array.isArray(b))throw Error('Carnet invalide');
 const str=(v,max=6000)=>{if(v==null)return '';if(typeof v!=='string'||v.length>max)throw Error('Champ trop long ou invalide');return v.trim()};
 const link=v=>{v=str(v,2048);if(!v)return '';let u;try{u=new URL(v)}catch{throw Error('Lien invalide : utilise une adresse https:// complète')};if(u.protocol!=='https:'||u.username||u.password)throw Error('Seuls les liens HTTPS sont autorisés');return u.href};
 const photo=v=>{v=str(v,300000);if(!v)return '';if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(v))throw Error('Photo invalide : importe une image depuis ton appareil');return v};
 const o={};for(const k of ['title','destination','traveller','dates','intro','contact','budgetNote'])o[k]=str(b[k],k==='intro'||k==='budgetNote'?6000:300);
 o.cover=photo(b.cover);o.people=Number(b.people||1);if(!Number.isInteger(o.people)||o.people<1||o.people>100)throw Error('Nombre de voyageurs invalide');
 o.test=b.test===true;
 for(const g of groups){const a=b[g]||[];if(!Array.isArray(a)||a.length>80)throw Error('Trop de fiches');o[g]=a.map(r=>{if(!r||typeof r!=='object')throw Error('Fiche invalide');const out={};for(const k of fields[g])out[k]=urlFields.has(k)?link(r[k]):k==='photo'?photo(r[k]):str(r[k],k==='amount'?20:6000);if(g!=='budget'&&g!=='checklist'){out.extraLinks=str(r.extraLinks,12000).split('\n').filter(Boolean).map(line=>{const at=line.indexOf('|');if(at<1)throw Error('Lien complémentaire : Nom | https://…');return str(line.slice(0,at),160)+' | '+link(line.slice(at+1).trim())}).join('\n');}if(g==='budget'&&out.amount!==''&&(!/^\d{1,8}(?:\.\d{1,2})?$/.test(out.amount)||!Number.isFinite(Number(out.amount))))throw Error('Montant du budget invalide');return out});}
 if(new TextEncoder().encode(JSON.stringify(o)).length>650000)throw Error('Carnet trop volumineux : réduis les photos.');
 return o;
}
export const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'}});
export const hash=async t=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),b=>b.toString(16).padStart(2,'0')).join('');
export const newToken=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
