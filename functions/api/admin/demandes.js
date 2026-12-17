// Fail closed: verify Cloudflare Access JWT before any database access.
async function authorized(request,env){
 try {
 const token=request.headers.get('Cf-Access-Jwt-Assertion');
 if(!token||!env.ACCESS_TEAM_DOMAIN||!env.ACCESS_AUD||!env.ADMIN_EMAIL)return false;
 const [h,p,s]=token.split('.');
 const decode=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(x.length/4)*4,'=')),c=>c.charCodeAt(0));
 const parse=x=>JSON.parse(new TextDecoder().decode(decode(x)));
 const header=parse(h),claims=parse(p),issuer='https://'+env.ACCESS_TEAM_DOMAIN;
 if(header.alg!=='RS256'||claims.iss!==issuer||!Array.isArray(claims.aud)||!claims.aud.includes(env.ACCESS_AUD)||claims.exp<=Date.now()/1000||!Number.isFinite(claims.exp)||claims.email?.toLowerCase()!==env.ADMIN_EMAIL.toLowerCase())return false;
 const response=await fetch(issuer+'/cdn-cgi/access/certs');
 if(!response.ok)return false;
 const jwk=(await response.json()).keys.find(k=>k.kid===header.kid);
 if(!jwk)return false;
 const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
 return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),new TextEncoder().encode(h+'.'+p));
 }catch{return false;}
}
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function onRequest({request,env}){
 if(!await authorized(request,env))return json({error:'Accès réservé'},403);
 if(!env.DB)return json({error:'Base non configurée'},503);
 if(request.method==='GET'){
 const {results}=await env.DB.prepare('SELECT * FROM demandes ORDER BY created_at DESC LIMIT 200').all();
 return json(results);
 }
 if(request.method==='PATCH'){
 if(request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Origine interdite'},403);
 let d;try{d=await request.json()}catch{return json({error:'Données invalides'},400)}
 if(typeof d.id!=='string'||!['nouvelle','contactee','devis','acceptee','en-cours','livree','cloturee'].includes(d.statut)||!['non-regle','acompte','regle'].includes(d.paiement)||typeof d.notes!=='string'||d.notes.length>5000||!(d.montant_centimes===null||Number.isSafeInteger(d.montant_centimes)&&d.montant_centimes>=0))return json({error:'Données invalides'},400);
 await env.DB.prepare('UPDATE demandes SET statut=?, paiement=?, montant_centimes=?, notes=? WHERE id=?').bind(d.statut,d.paiement,d.montant_centimes,d.notes,d.id).run();
 return json({ok:true});
 }
 return json({error:'Méthode interdite'},405);
}
