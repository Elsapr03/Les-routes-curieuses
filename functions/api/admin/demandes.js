const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
export async function onRequest({request,env,data}){
 if(data.adminAuthenticated!==true)return json({error:'Accès réservé'},403);
 if(!env.DB)return json({error:'Base non configurée'},503);
 if(request.method==='GET'&&new URL(request.url).searchParams.get('retention')==='1'){
 const row=await env.DB.prepare("SELECT COUNT(*) AS total FROM demandes WHERE id LIKE 'interet-%' AND statut='nouvelle' AND paiement='non-regle' AND montant_centimes IS NULL AND notes='' AND datetime(created_at)<=datetime('now','-6 months')").first();
 return json({total:row.total});
 }
 if(request.method==='GET'){
 const {results}=await env.DB.prepare('SELECT * FROM demandes ORDER BY created_at DESC LIMIT 200').all();
 return json(results);
 }
 if(['POST','DELETE'].includes(request.method)){
 if(request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Origine interdite'},403);
 if(request.method==='POST'){
 await env.DB.prepare("INSERT OR IGNORE INTO demandes (id,offre,prenom,email,destination,reponses,montant_centimes) VALUES (?,?,?,?,?,?,?)").bind('test-tallinn','adaptation','Camille Test','camille@example.invalid','Tallinn',JSON.stringify({test:true,duree:3,voyageurs:2}),4900).run();
 }else {
 if(new URL(request.url).searchParams.get('retention')==='1'){
 const result=await env.DB.prepare("DELETE FROM demandes WHERE id LIKE 'interet-%' AND statut='nouvelle' AND paiement='non-regle' AND montant_centimes IS NULL AND notes='' AND datetime(created_at)<=datetime('now','-6 months')").run();
 return json({ok:true,total:result.meta.changes});
 }
 const id=new URL(request.url).searchParams.get('id')||'test-tallinn';
 if(!/^(?:test-tallinn|(?:interet|test-questionnaire)-[0-9a-f-]{36})$/.test(id))return json({error:'Identifiant invalide'},400);
 await env.DB.prepare("DELETE FROM demandes WHERE id=?").bind(id).run();
 }
 return json({ok:true});
 }
 if(request.method==='PATCH'){
 if(request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Origine interdite'},403);
 let d;try{d=await request.json()}catch{return json({error:'Données invalides'},400)}
 if(typeof d.id!=='string'||!['nouvelle','contactee','devis','acceptee','en-cours','livree','cloturee'].includes(d.statut)||!['non-regle','acompte','regle'].includes(d.paiement)||typeof d.notes!=='string'||d.notes.length>5000||!(d.montant_centimes===null||Number.isSafeInteger(d.montant_centimes)&&d.montant_centimes>=0))return json({error:'Données invalides'},400);
 const updated=await env.DB.prepare('UPDATE demandes SET statut=?, paiement=?, montant_centimes=?, notes=? WHERE id=?').bind(d.statut,d.paiement,d.montant_centimes,d.notes,d.id).run();
 if(!updated.meta.changes)return json({error:'Dossier introuvable'},404);
 return json({ok:true});
 }
 return json({error:'Méthode interdite'},405);
}
