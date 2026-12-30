import {json,active,sameOrigin,body,token,hash,clean} from '../../_lib/avis.js';
export async function onRequest({request,env,data}){
 if(data.adminAuthenticated!==true)return json({error:'Accès réservé'},403);
 if(!active(env,request))return json({error:'Avis non activés pour cet environnement.'},503);
 try{
  if(request.method==='GET'){
   const {results:dossiers}=await env.DB.prepare("SELECT d.id,d.prenom,d.destination FROM demandes d LEFT JOIN avis_voyageurs a ON a.dossier_id=d.id WHERE d.statut IN ('livree','cloturee') AND d.paiement='regle' AND d.id NOT LIKE 'test-%' AND a.id IS NULL ORDER BY d.created_at DESC LIMIT 200").all();
   const {results:avis}=await env.DB.prepare("SELECT a.id,a.statut,a.pseudo,a.destination,a.note,a.commentaire,a.experience_date,a.submitted_at,a.published_at,a.expires_at,a.motif,d.prenom AS client,d.email FROM avis_voyageurs a LEFT JOIN demandes d ON d.id=a.dossier_id ORDER BY a.created_at DESC").all();
   return json({dossiers,avis});
  }
  if(request.method!=='POST')return json({error:'Méthode interdite'},405);
  if(!sameOrigin(request))return json({error:'Origine interdite'},403);
  const b=await body(request);if(!b)return json({error:'Données invalides'},400);
  if(b.action==='inviter'){
   const id=clean(b.id,150);if(!id)return json({error:'Dossier invalide'},400);
   const raw=token(),digest=await hash(raw);
   const result=await env.DB.prepare("INSERT INTO avis_voyageurs(id,dossier_id,token_hash,expires_at) SELECT ?,id,?,datetime('now','+90 days') FROM demandes WHERE id=? AND statut IN ('livree','cloturee') AND paiement='regle' AND id NOT LIKE 'test-%' ON CONFLICT(dossier_id) DO NOTHING").bind(crypto.randomUUID(),digest,id).run();
   if(result.meta.changes!==1)return json({error:'Dossier non éligible ou lien déjà créé.'},409);
   return json({lien:new URL('/avis/#invitation='+raw,request.url).href});
  }
  if(b.action==='renouveler'){
   const id=clean(b.id,150);if(!id)return json({error:'Identifiant invalide'},400);
   const raw=token();const result=await env.DB.prepare("UPDATE avis_voyageurs SET token_hash=?,expires_at=datetime('now','+90 days') WHERE id=? AND statut='invite'").bind(await hash(raw),id).run();
   if(result.meta.changes!==1)return json({error:'Invitation indisponible'},409);
   return json({lien:new URL('/avis/#invitation='+raw,request.url).href});
  }
  if(b.action==='publier'||b.action==='refuser'){
   const id=clean(b.id,150),motif=clean(b.motif??'',500);
   if(!id||motif===null||(b.action==='refuser'&&!['Données personnelles ou confidentielles','Propos illicites ou injurieux','Avis sans rapport avec la prestation','Contenu frauduleux ou manifestement indésirable'].includes(motif)))return json({error:'Motif invalide'},400);
   const result=b.action==='publier'?await env.DB.prepare("UPDATE avis_voyageurs SET statut='publie',published_at=CURRENT_TIMESTAMP,motif=NULL WHERE id=? AND statut='attente'").bind(id).run():await env.DB.prepare("UPDATE avis_voyageurs SET statut='refuse',motif=? WHERE id=? AND statut='attente'").bind(motif,id).run();
   if(result.meta.changes!==1)return json({error:'Avis déjà traité ou introuvable'},409);
   return json({ok:true});
  }
  if(b.action==='effacer'){
   const id=clean(b.id,150);if(!id)return json({error:'Identifiant invalide'},400);
   await env.DB.prepare("DELETE FROM avis_voyageurs WHERE id=?").bind(id).run();return json({ok:true});
  }
  if(b.action==='purger'){
   const result=await env.DB.prepare("DELETE FROM avis_voyageurs WHERE (submitted_at IS NOT NULL AND datetime(submitted_at)<=datetime('now','-24 months')) OR (statut='invite' AND datetime(expires_at)<=CURRENT_TIMESTAMP)").run();return json({ok:true,total:result.meta.changes});
  }
  return json({error:'Action inconnue'},400);
 }catch{return json({error:'Service temporairement indisponible. Vérifie la migration de la base.'},503)}
}
