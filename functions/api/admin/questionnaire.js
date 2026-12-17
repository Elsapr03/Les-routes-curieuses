export async function onRequest({request,env,data}){
 const json=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
 if(data.adminAuthenticated!==true)return json({error:'Connexion administrateur requise'},403);
 if(request.method!=='POST'||request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Requête interdite'},403);
 if(!env.DB)return json({error:'Base indisponible'},503);
 let d;try{const raw=await request.text();if(raw.length>24000)return json({error:'Réponses trop longues'},413);d=JSON.parse(raw)}catch{return json({error:'Réponses invalides'},400)}
 if(!['adaptation','sur-mesure'].includes(d?.offre)||!d.reponses||typeof d.reponses!=='object'||Array.isArray(d.reponses))return json({error:'Formulaire invalide'},400);
 const a=d.reponses;
 if(typeof a.prenom!=='string'||!a.prenom.trim()||a.prenom.length>100||typeof a.email!=='string'||!/^.+@example\.invalid$/i.test(a.email)||a.email.length>200)return json({error:'Utilise un prénom fictif et une adresse @example.invalid'},400);
 const destination=typeof a.destination==='string'?a.destination.slice(0,200):'';
 const id='test-questionnaire-'+crypto.randomUUID();
 await env.DB.prepare('INSERT INTO demandes (id,offre,prenom,email,destination,reponses) VALUES (?,?,?,?,?,?)').bind(id,d.offre,'[TEST] '+a.prenom,a.email,destination,JSON.stringify(a)).run();
 return json({ok:true,id});
}