import {hash,json} from '../_lib/carnets.js';
export async function onRequest({request,env}){
 if(request.method!=='POST')return json({error:'Méthode interdite'},405);
 if(request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Origine interdite'},403);
 if(!env.DB)return json({error:'Service indisponible'},503);
 if(Number(request.headers.get('Content-Length')||0)>1024)return json({error:'Lien invalide'},400);
 let token;try{const raw=await request.text();if(raw.length>1024)throw Error();({token}=JSON.parse(raw))}catch{return json({error:'Lien invalide'},400)}
 if(typeof token!=='string'||! /^[a-f0-9]{64}$/.test(token))return json({error:'Lien invalide'},400);
 try{const row=await env.DB.prepare('SELECT c.published FROM carnets c JOIN demandes d ON d.id=c.id WHERE c.token_hash=? AND c.published IS NOT NULL').bind(await hash(token)).first();if(!row)return json({error:'Ce lien n’est plus actif. Demande un nouveau lien à Elsa.'},404);return json({book:JSON.parse(row.published)});}catch{return json({error:'Carnet indisponible'},404)}
}
