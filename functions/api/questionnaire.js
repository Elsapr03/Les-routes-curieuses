const json=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
export async function onRequest({request,env}){
 const hostname=new URL(request.url).hostname;
 const preview=hostname==='test-bas-carbone.les-routes-curieuses.pages.dev'||hostname==='test-espace-voyage.les-routes-curieuses.pages.dev';
 if(!preview&&env.PUBLIC_QUESTIONNAIRES!=='1')return json({error:'Les demandes ne sont pas encore ouvertes.'},503);
 if(!env.DB||!env.TURNSTILE_SECRET)return json({error:preview?'Configuration du test incomplète (base de données ou Turnstile).':'Service momentanément indisponible.'},503);
 if(request.method!=='POST'||request.headers.get('Origin')!==new URL(request.url).origin)return json({error:'Requête interdite'},403);
 if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Format invalide'},415);
 let d;try{const reader=request.body.getReader();let size=0,raw='';const decoder=new TextDecoder();while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>24000){await reader.cancel();return json({error:'Réponses trop longues'},413)}raw+=decoder.decode(value,{stream:true})}d=JSON.parse(raw+decoder.decode())}catch{return json({error:'Formulaire invalide'},400)}
 if(!['adaptation','sur-mesure'].includes(d?.offre)||!d.reponses||typeof d.reponses!=='object'||Array.isArray(d.reponses)||d.information!==true)return json({error:'Formulaire incomplet'},400);
 const a=d.reponses;
 if(Object.keys(a).length>100||Object.entries(a).some(([k,v])=>! /^[a-zA-Z0-9_-]{1,80}$/.test(k)||!(typeof v==='string'&&v.length<=3000||Array.isArray(v)&&v.length<=30&&v.every(x=>typeof x==='string'&&x.length<=300))))return json({error:'Réponses invalides'},400);
 if(typeof a.prenom!=='string'||!a.prenom.trim()||a.prenom.length>100||typeof a.email!=='string'||a.email.length>200||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a.email))return json({error:'Prénom et e-mail valides obligatoires'},400);
 if(preview&&(!a.email.toLowerCase().endsWith('@example.invalid')||!/^test\b/i.test(a.prenom.trim())))return json({error:'Site de test : utilise un prénom commençant par Test et une adresse @example.invalid.'},400);
 if(typeof d.token!=='string'||!d.token||d.token.length>2048)return json({error:'Vérification anti-spam requise'},400);
 try{const check=await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:d.token})});const result=await check.json();if(!result.success||result.hostname!==new URL(request.url).hostname||result.action!=='questionnaire')return json({error:'Vérification anti-spam échouée'},400);
 const id=(preview?'test-questionnaire-':'interet-')+crypto.randomUUID();const destination=typeof a.destination==='string'?a.destination.slice(0,200):'';
 await env.DB.prepare('INSERT INTO demandes (id,offre,prenom,email,destination,reponses) VALUES (?,?,?,?,?,?)').bind(id,d.offre,a.prenom.trim(),a.email.trim(),destination,JSON.stringify({...a,nature:preview?'Demande fictive de test sans engagement':'Manifestation d’intérêt sans engagement'})).run();
 return json({ok:true,id});}catch{return json({error:'Envoi indisponible, réessaie plus tard.'},503)}
}
