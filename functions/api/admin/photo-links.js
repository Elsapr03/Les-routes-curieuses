const layoutChoices=new Set(['left','right','full','duo']);
function unpack(raw){
 const value=JSON.parse(raw);
 if(Array.isArray(value))return {gallery:value,framing:null,positions:{},layouts:{}};
 return {gallery:Array.isArray(value?.ids)?value.ids:[],framing:value?.framing||null,positions:value?.positions||{},layouts:value?.layouts||{}};
}
function cleanLayouts(ids,layouts){return Object.fromEntries(ids.filter(id=>layoutChoices.has(layouts?.[id])).map(id=>[id,layouts[id]]));}
export async function onRequest({request,env,data}){
 const out=(v,s=200)=>Response.json(v,{status:s,headers:{'Cache-Control':'no-store'}});
 if(!data.adminAuthenticated)return out({error:'Connexion requise'},401);
 try{
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS photo_links (target TEXT PRIMARY KEY, cover TEXT NOT NULL, gallery TEXT NOT NULL)").run();
  if(request.method==='GET'){
   const {results}=await env.DB.prepare('SELECT * FROM photo_links').all();
   return out({links:results.map(r=>({...r,...unpack(r.gallery)}))});
  }
  if(request.method!=='POST'||request.headers.get('Origin')!==new URL(request.url).origin)return out({error:'Action interdite'},403);
  const {target,cover,gallery,positions={},framing=null,layouts}=await request.json();
  if(typeof target!=='string'||!/^(itineraires|blog|pages)\/[a-z0-9-]{1,100}$/.test(target)||typeof cover!=='string'||!Array.isArray(gallery)||gallery.length>30)return out({error:'Sélection invalide'},400);
  const ids=[...new Set(gallery)].filter(id=>id!==cover);
  for(const id of new Set([cover,...ids].filter(Boolean))){
   if(typeof id!=='string'||!/^[a-f0-9-]{36}$/.test(id)||!await env.DB.prepare('SELECT id FROM photos WHERE id=?').bind(id).first())return out({error:'Photo inconnue'},400);
  }
  if(ids.some(id=>!id))return out({error:'Sélection invalide'},400);
  let storedLayouts=layouts;
  if(target.startsWith('blog/')&&layouts===undefined){
   const previous=await env.DB.prepare('SELECT gallery FROM photo_links WHERE target=?').bind(target).first();
   storedLayouts=previous?unpack(previous.gallery).layouts:{};
  }
  const cleanFraming=framing&&typeof framing==='object'?{x:Math.max(0,Math.min(100,Number(framing.x)||0)),y:Math.max(0,Math.min(100,Number(framing.y)||0)),zoom:Math.max(1,Math.min(2.5,Number(framing.zoom)||1)),fit:framing.fit==='contain'?'contain':'cover'}:null;
  const cleanPositions=Object.fromEntries(ids.filter(id=>Number.isInteger(positions?.[id])&&positions[id]>=0&&positions[id]<100).map(id=>[id,positions[id]]));
  const saved={framing:cleanFraming,ids,positions:cleanPositions,layouts:target.startsWith('blog/')?cleanLayouts(ids,storedLayouts):{}};
  await env.DB.prepare('INSERT INTO photo_links(target,cover,gallery) VALUES(?,?,?) ON CONFLICT(target) DO UPDATE SET cover=excluded.cover,gallery=excluded.gallery').bind(target,cover,JSON.stringify(saved)).run();
  return out({ok:true});
 }catch{return out({error:'Enregistrement impossible'},500)}
}
