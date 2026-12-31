import {schema,cleanBook,json,hash,newToken} from '../../_lib/carnets.js';
export async function onRequest({request,env,data}){
 if(data.adminAuthenticated!==true)return json({error:'Accès réservé'},403);
 if(!env.DB)return json({error:'Base non configurée'},503);
 const url=new URL(request.url),id=url.searchParams.get('id');
 if(!id||id.length>120)return json({error:'Dossier requis'},400);
 if(!['GET','POST'].includes(request.method))return json({error:'Méthode interdite'},405);
 if(request.method==='POST'&&request.headers.get('Origin')!==url.origin)return json({error:'Origine interdite'},403);
 try{
 const d=await env.DB.prepare('SELECT id,prenom,destination,reponses FROM demandes WHERE id=?').bind(id).first();
 if(!d)return json({error:'Dossier introuvable'},404);
 await env.DB.prepare(schema).run();
 const row=await env.DB.prepare('SELECT draft,published,updated_at FROM carnets WHERE id=?').bind(id).first();
 const test=id.startsWith('test-');
 if(request.method==='GET'){
 let a={};try{a=JSON.parse(d.reponses)||{}}catch{}
 return json({draft:row?JSON.parse(row.draft):cleanBook({title:d.destination||'Mon voyage',destination:d.destination,traveller:d.prenom,dates:[a.depart,a.retour].filter(v=>typeof v==='string'&&v).join(' — '),people:Math.max(1,Math.min(100,parseInt(a.nombre||a.voyageurs||a.adultes)||1)),test}),published:!!row?.published,updated:row?.updated_at||null});
 }
 if(Number(request.headers.get('Content-Length')||0)>750000)return json({error:'Carnet trop volumineux'},413);
 const raw=await request.text();if(new TextEncoder().encode(raw).length>750000)return json({error:'Carnet trop volumineux'},413);
 let input;try{input=JSON.parse(raw)}catch{return json({error:'Données invalides'},400)}
 if(input.action==='revoke'){await env.DB.prepare('UPDATE carnets SET published=NULL,token_hash=NULL WHERE id=?').bind(id).run();return json({ok:true,published:false});}
 if(!['save','publish'].includes(input.action))return json({error:'Action inconnue'},400);
 let b;try{b=cleanBook({...input.book,test})}catch(e){return json({error:e.message},400)}
 if(input.action==='publish'&&(!b.title||!b.traveller||!b.destination||!b.days.some(d=>d.title)))return json({error:'Complète le voyageur, la destination, le titre et au moins un jour avant de partager.'},400);
 const doc=JSON.stringify(b);
 if(input.action==='save'){await env.DB.prepare('INSERT INTO carnets(id,draft) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET draft=excluded.draft,updated_at=CURRENT_TIMESTAMP').bind(id,doc).run();return json({ok:true,published:!!row?.published});}
 const token=newToken();
 await env.DB.prepare('INSERT INTO carnets(id,draft,published,token_hash) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET draft=excluded.draft,published=excluded.published,token_hash=excluded.token_hash,updated_at=CURRENT_TIMESTAMP').bind(id,doc,doc,await hash(token)).run();
 return json({ok:true,published:true,link:url.origin+'/mon-carnet/#'+token});
 }catch(e){console.error('Carnet admin:',e?.name);return json({error:'Service carnet temporairement indisponible'},503)}
}
