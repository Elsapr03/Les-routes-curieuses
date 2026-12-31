const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const equal=(a,b)=>{if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;};
async function sign(value,secret){const key=await crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);return hex(await crypto.subtle.sign('HMAC',key,enc.encode(value)));}
function configured(env){return typeof env.ADMIN_PASSWORD==='string'&&env.ADMIN_PASSWORD.length>=24&&typeof env.ADMIN_SESSION_SECRET==='string'&&env.ADMIN_SESSION_SECRET.length>=32&&env.ADMIN_PASSWORD!==env.ADMIN_SESSION_SECRET;}
export async function onRequest(ctx){
 const {request,env,next}=ctx;const url=new URL(request.url);const path=url.pathname;
 // Public visual preview only: no API, admin, production route, or form submission is opened.
 if(url.hostname==='test-avis-voyageurs.les-routes-curieuses.pages.dev'&&['GET','HEAD'].includes(request.method)&&(/^\/avis\/?$/.test(path)||path==='/images/IMG_20260515_191630.jpg')){
 const response=await next();const result=new Response(response.body,response);
 result.headers.set('X-Robots-Tag','noindex, nofollow');result.headers.set('Cache-Control','no-store');return result;
 }
 // Fail closed on production and unrecognized deployment hosts until explicitly opened.
 const previewHost=url.hostname==='test-bas-carbone.les-routes-curieuses.pages.dev';
 if(!previewHost&&env.SITE_PUBLIC!=='1'){
 const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','X-Content-Type-Options':'nosniff'};
 const password=env.SITE_PREVIEW_PASSWORD;
 if(typeof password!=='string'||password.length<24||!configured(env)||password===env.ADMIN_PASSWORD)return new Response('Site en préparation.',{status:503,headers});
 const auth=request.headers.get('Authorization')||'';let supplied='';
 try{if(auth.startsWith('Basic ')&&auth.length<4096){const decoded=new TextDecoder().decode(Uint8Array.from(atob(auth.slice(6)),c=>c.charCodeAt(0)));if(decoded.startsWith('preview:'))supplied=decoded.slice(8);}}catch{}
 if(!supplied||!equal(await sign(supplied,env.ADMIN_SESSION_SECRET),await sign(password,env.ADMIN_SESSION_SECRET)))return new Response('Site en préparation — accès privé.',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="Les Routes Curieuses - Preview", charset="UTF-8"'}});
 }

 if(/^\/(?:mentions-legales)(?:\/|\.html)?$/i.test(path)){
 const response=await next();if(!response.ok||!response.headers.get('Content-Type')?.includes('text/html'))return response;
 const rewriter=new HTMLRewriter();for(const [selector,value] of [['#legal-address',env.LEGAL_ADDRESS],['#legal-phone',env.LEGAL_PHONE]]){if(typeof value==='string'&&value.trim())rewriter.on(selector,{element(e){e.setInnerContent(value.trim());}});}const rewritten=rewriter.transform(response);const result=new Response(rewritten.body,rewritten);result.headers.set('Cache-Control','no-store');return result;
 }
 if(/^\/(?:gestion-privee|apercu-gestion|api\/admin-demandes|api\/demandes)(?:\/|\.html$|$)/i.test(path))return new Response('Cette ancienne interface a été retirée.',{status:410,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex','Content-Type':'text/plain; charset=utf-8'}});
 if(/^\/(?:mon-carnet|administration\/carnet|api\/carnet|api\/admin\/carnets)(?:\/|\.html$|$)/i.test(path))return new Response('Cet ancien outil de carnet a été retiré.',{status:410,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow','Content-Type':'text/plain; charset=utf-8'}});
 if(!/^\/(administration|api\/admin|espace-voyage)(\/|\.html$|$)/i.test(path)){const response=await next();if(previewHost&&response.headers.get('Content-Type')?.includes('text/html')){const result=new Response(response.body,response);result.headers.set('X-Robots-Tag','noindex, nofollow');return result;}return response;}
 const headers={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'};
 if(!configured(env)){
 const reason=typeof env.ADMIN_PASSWORD!=='string'?'P01':env.ADMIN_PASSWORD.length<24?'P02':typeof env.ADMIN_SESSION_SECRET!=='string'?'S01':env.ADMIN_SESSION_SECRET.length<32?'S02':'S03';
 return new Response('Administration privée : configuration requise. Code diagnostic : '+reason,{status:503,headers});
 }
 const cookie=request.headers.get('Cookie')?.match(/(?:^|;\s*)__Host-lrc=([^;]+)/)?.[1]||'';
 const [expiry,signature]=cookie.split('.');
 const valid=!!signature&&/^\d+$/.test(expiry)&&Number(expiry)>Date.now()&&equal(signature,await sign(expiry+'|'+url.host,env.ADMIN_SESSION_SECRET));
 if(path==='/administration/logout'&&request.method==='POST'&&request.headers.get('Origin')===url.origin)return new Response(null,{status:303,headers:{...headers,Location:'/administration/','Set-Cookie':'__Host-lrc=; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=0'}});
 if(path==='/administration/login'&&request.method==='POST'){
 if(request.headers.get('Origin')!==url.origin)return new Response('Origine interdite',{status:403,headers});
 if(Number(request.headers.get('Content-Length')||0)>4096)return new Response('Requête trop grande',{status:413,headers});
 if(!env.DB)return new Response('Connexion temporairement indisponible',{status:503,headers});
 const ip=request.headers.get('CF-Connecting-IP');
 if(!ip)return new Response('Connexion temporairement indisponible',{status:503,headers});
 const bucket=Math.floor(Date.now()/900000);
 const key=await sign('login-rate|'+ip,env.ADMIN_SESSION_SECRET);
 try{
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS admin_login_limits (id TEXT PRIMARY KEY, bucket INTEGER NOT NULL, attempts INTEGER NOT NULL)').run();
 await env.DB.prepare('DELETE FROM admin_login_limits WHERE bucket < ?').bind(bucket-1).run();
 const row=await env.DB.prepare('INSERT INTO admin_login_limits(id,bucket,attempts) VALUES(?,?,1) ON CONFLICT(id) DO UPDATE SET attempts=CASE WHEN bucket=excluded.bucket THEN attempts+1 ELSE 1 END,bucket=excluded.bucket RETURNING attempts').bind(key,bucket).first();
 if(row.attempts>5)return new Response('Trop de tentatives. Réessaie dans quelques minutes.',{status:429,headers:{...headers,'Retry-After':String(Math.ceil(((bucket+1)*900000-Date.now())/1000))}});
 }catch{return new Response('Connexion temporairement indisponible',{status:503,headers});}
 let password;try{password=(await request.formData()).get('password')}catch{return new Response('Requête invalide',{status:400,headers});}
 if(typeof password==='string'&&password.length<=512&&equal(await sign(password,env.ADMIN_SESSION_SECRET),await sign(env.ADMIN_PASSWORD,env.ADMIN_SESSION_SECRET))){
 const expiry=String(Date.now()+4*3600000);const token=expiry+'.'+await sign(expiry+'|'+url.host,env.ADMIN_SESSION_SECRET);
 return new Response(null,{status:303,headers:{...headers,Location:'/administration/','Set-Cookie':'__Host-lrc='+token+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=14400'}});
 }
 return new Response('Connexion refusée. Retourne à la page précédente.',{status:403,headers});
 }
 if(!valid){
 if(path.startsWith('/api/'))return Response.json({error:'Accès réservé'},{status:403,headers});
 return new Response('<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Les Routes Curieuses — Connexion</title><style>body{background:#faf6ef;color:#082e3d;font:17px system-ui;display:grid;place-items:center;min-height:90vh;margin:0}main{width:min(85%,380px)}input,button{box-sizing:border-box;width:100%;padding:14px;margin:12px 0;font:inherit}button{background:#082e3d;color:white;border:0;border-radius:6px}</style><main><h1>Les Routes Curieuses</h1><p>Mon espace professionnel</p><form method="post" action="/administration/login"><label for="password">Mot de passe privé</label><input id="password" name="password" type="password" autocomplete="current-password" required><button>Me connecter</button></form></main></html>',{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'"}});
 }
 ctx.data.adminAuthenticated=true;const response=await next();const result=new Response(response.body,response);result.headers.set('Cache-Control','no-store');return result;
}
