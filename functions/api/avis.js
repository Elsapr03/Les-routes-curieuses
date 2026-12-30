import {json,active,sameOrigin,body,hash,tokenFormat,validate} from '../_lib/avis.js';
export async function onRequest({request,env}){
 if(!active(env,request))return json({error:'Les avis ne sont pas encore ouverts.'},503);
 try{
  if(request.method==='GET'){
   const page=Math.min(10000,Math.max(1,Number.parseInt(new URL(request.url).searchParams.get('page')||'1',10)||1));
   const {results}=await env.DB.prepare("SELECT id,pseudo,destination,note,commentaire,experience_date,published_at FROM avis_voyageurs WHERE statut='publie' AND datetime(submitted_at)>datetime('now','-24 months') ORDER BY published_at DESC,id DESC LIMIT 21 OFFSET ?").bind((page-1)*20).all();
   return json({avis:results.slice(0,20),suite:results.length>20});
  }
  if(request.method!=='POST')return json({error:'Méthode interdite'},405);
  if(!sameOrigin(request))return json({error:'Origine interdite'},403);
  const b=await body(request);if(!b||typeof b.token!=='string'||!tokenFormat.test(b.token))return json({error:'Lien ou données invalides.'},400);
  const v=validate(b);if(!v)return json({error:'Vérifie les champs et ton accord de publication.'},400);
  const result=await env.DB.prepare("UPDATE avis_voyageurs SET statut='attente',pseudo=?,destination=?,note=?,commentaire=?,experience_date=?,submitted_at=CURRENT_TIMESTAMP WHERE token_hash=? AND statut='invite' AND datetime(expires_at)>CURRENT_TIMESTAMP").bind(v.pseudo,v.destination,v.note,v.commentaire,v.experience_date,await hash(b.token)).run();
  if(result.meta.changes!==1)return json({error:'Ce lien est expiré, invalide ou déjà utilisé.'},409);
  return json({ok:true},201);
 }catch{return json({error:'Service temporairement indisponible.'},503)}
}
