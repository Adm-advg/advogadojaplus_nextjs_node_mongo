'use strict';
// A single Supabase membership policy for all internal tools. No privileged key here.
function publicConfig(env=process.env){
 if(env.AJ_DEPLOY_MODE!=='homologacao')return {mode:'local'};
 const url=new URL(env.SUPABASE_URL||'');const key=env.SUPABASE_PUBLISHABLE_KEY||'';
 if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||!key.startsWith('sb_publishable_'))throw Error('Configuração pública Supabase inválida');
 return {mode:'supabase',url:url.origin,key};
}
const deny=()=>Object.assign(Error('Entre com a conta administrativa para esta operação.'),{status:401,code:'UNAUTHORIZED'});
async function member(authorization,env=process.env,transport=globalThis.fetch){
 if(typeof authorization!=='string'||!/^Bearer [A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(authorization)||authorization.length>8192)return false;
 const c=publicConfig(env);if(c.mode!=='supabase')return false;
 const r=await transport(c.url+'/rest/v1/aj_members?select=user_id',{headers:{apikey:c.key,Authorization:authorization},cache:'no-store',signal:AbortSignal.timeout(10000)});
 if(!r.ok)return false;const rows=await r.json();return Array.isArray(rows)&&rows.length===1;
}
async function published(domain,key,env=process.env,transport=globalThis.fetch){
 if(!['roadmap','engineering'].includes(domain))return false;
 const c=publicConfig(env);if(c.mode!=='supabase')return false;
 const r=await transport(c.url+'/rest/v1/rpc/aj_is_published',{method:'POST',headers:{apikey:c.key,'Content-Type':'application/json'},body:JSON.stringify({p_domain:domain,p_key:key}),cache:'no-store',signal:AbortSignal.timeout(10000)});
 return r.ok&&(await r.json())===true;
}
function script(env=process.env){return 'window.AJ_CLOUD_CONFIG='+JSON.stringify(publicConfig(env)).replace(/</g,'\\u003c')+';\n'}
module.exports={publicConfig,member,published,deny,script};
