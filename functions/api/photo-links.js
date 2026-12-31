export async function onRequestGet({env,request}){
 try{
  const target=new URL(request.url).searchParams.get('target');
  if(!/^(itineraires|blog|pages)\/[a-z0-9-]{1,100}$/.test(target||''))return Response.json({});
  const r=await env.DB.prepare('SELECT cover,gallery FROM photo_links WHERE target=?').bind(target).first();
  if(!r)return Response.json({},{headers:{'Cache-Control':'no-store'}});
  const v=JSON.parse(r.gallery);
  const gallery=Array.isArray(v)?v:Array.isArray(v?.ids)?v.ids:[];
  return Response.json({cover:r.cover,gallery,framing:Array.isArray(v)?null:v?.framing||null,positions:Array.isArray(v)?{}:v?.positions||{},layouts:Array.isArray(v)?{}:v?.layouts||{}},{headers:{'Cache-Control':'no-store'}});
 }catch{return Response.json({},{headers:{'Cache-Control':'no-store'}})}
}
