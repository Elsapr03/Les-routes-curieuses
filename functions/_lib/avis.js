export const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export const active=(env,request)=>env.AVIS_OUVERTS==='1'&&env.AVIS_ORIGINE===new URL(request.url).origin&&!!env.DB;
export const sameOrigin=request=>request.headers.get('Origin')===new URL(request.url).origin;
export const tokenFormat=/^[0-9a-f]{64}$/;
export function token(){return Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('')}
export async function hash(t){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))),x=>x.toString(16).padStart(2,'0')).join('')}
export async function body(request){if(!request.headers.get('Content-Type')?.includes('application/json'))return null;const txt=await request.text();if(txt.length>9000)return null;try{const b=JSON.parse(txt);return b&&typeof b==='object'&&!Array.isArray(b)?b:null}catch{return null}}
export const clean=(v,max)=>typeof v==='string'&&v.trim().length<=max?v.trim():null;
export function validate(b){
 const pseudo=clean(b.pseudo,50),destination=clean(b.destination,80),commentaire=clean(b.commentaire,2000),experience_date=clean(b.experience_date,10);
 const parsed=experience_date&&new Date(experience_date+'T00:00:00Z');
 if(!pseudo||destination===null||!commentaire||commentaire.length<10||!Number.isInteger(b.note)||b.note<1||b.note>5||!experience_date||!/^\d{4}-\d{2}-\d{2}$/.test(experience_date)||!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==experience_date||parsed>Date.now()||b.consent!==true)return null;
 return {pseudo,destination,commentaire,experience_date,note:b.note};
}
