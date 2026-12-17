const types={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'};
export async function onRequest({request,env,data}) {
 const reply=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
 if(!data.adminAuthenticated)return reply({error:'Connexion requise'},401);
 if(!env.DB)return reply({error:'Base indisponible'},503);
 try{
 await env.DB.prepare('CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, destination TEXT NOT NULL, nom TEXT NOT NULL, mime TEXT NOT NULL, image BLOB NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP)').run();
 if(request.method==='GET'){const {results}=await env.DB.prepare('SELECT id,destination,nom,mime FROM photos ORDER BY created_at DESC LIMIT 500').all();return reply({photos:results});}
 if(request.method!=='POST')return reply({error:'Méthode interdite'},405);
 if(request.headers.get('Origin')!==new URL(request.url).origin)return reply({error:'Origine interdite'},403);
 const mime=request.headers.get('Content-Type'), destination=request.headers.get('X-Destination')||'',nom=decodeURIComponent(request.headers.get('X-Filename')||'photo');
 if(!types[mime]||! /^[a-z0-9-]{1,60}$/.test(destination)||nom.length>200)return reply({error:'Format invalide'},400);
 const reader=request.body.getReader();let size=0,chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>900000){await reader.cancel();return reply({error:'Image trop grande'},413);}chunks.push(value);}
 const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length;}
 if(!(mime==='image/webp'&&size>12&&String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP'||mime==='image/jpeg'&&bytes[0]===255&&bytes[1]===216||mime==='image/png'&&bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71))return reply({error:'Image invalide'},400);
 const id=crypto.randomUUID();await env.DB.prepare('INSERT INTO photos(id,destination,nom,mime,image) VALUES(?,?,?,?,?)').bind(id,destination,nom,mime,bytes.buffer).run();return reply({id});
 }catch(e){return reply({error:'Erreur de stockage'},500);}
}