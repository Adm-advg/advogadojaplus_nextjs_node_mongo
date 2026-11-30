'use strict';
// Server-only. Generated copies in service roots keep independent deployment possible.
function createRemote(domain, env=process.env, transport=globalThis.fetch){
 if(!['mock','engineering','roadmap','portal'].includes(domain))throw Error('Domínio inválido');
 const url=new URL(env.SUPABASE_URL||'');const key=env.SUPABASE_SERVER_KEY;
 if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||!key||key.length<20||key.startsWith('sb_publishable_'))throw Error('Configuração Supabase servidor inválida');
 const err=(status,message,code)=>Object.assign(new Error(message),{status,code});
 async function request(path,method='GET',body){let r;try{r=await transport(new URL('/rest/v1/'+path,url),{method,headers:{apikey:key,...(key.startsWith('sb_secret_')?{}:{Authorization:'Bearer '+key}),'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(25000),cache:'no-store'});}catch{throw err(503,'Persistência remota indisponível','REMOTE_UNAVAILABLE')}
 if(!r.ok){if(r.status===409)throw err(409,'Conflito de revisão. Recarregue antes de tentar novamente.','REVISION_CONFLICT');throw err(503,'Persistência remota recusou a operação','REMOTE_ERROR')};return r.json()}
 const filters=k=>'domain=eq.'+domain+'&document_key=eq.'+encodeURIComponent(k);
 async function read(k){const rows=await request('aj_documents?'+filters(k)+'&select=payload,revision');if(!rows.length)throw err(404,'Documento não encontrado','ENOENT');return rows[0]}
 async function save(k,expected,payload){return request('rpc/aj_save_document','POST',{p_domain:domain,p_key:k,p_expected:expected,p_payload:payload})}
 async function init(k,payload){try{return await read(k)}catch(e){if(e.code!=='ENOENT')throw e;try{await save(k,null,payload)}catch(x){if(x.status!==409)throw x}return read(k)}}
 async function backups(k){const rows=await request('aj_document_revisions?'+filters(k)+'&select=revision&order=saved_at.desc');return rows.map(r=>r.revision)}
 async function revision(k,rev){if(!/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i.test(rev))throw err(400,'Revisão inválida');const rows=await request('aj_document_revisions?'+filters(k)+'&revision=eq.'+rev+'&select=payload');if(!rows.length)throw err(404,'Revisão inexistente','ENOENT');return rows[0].payload}
 return {read,save,init,backups,revision};
}
module.exports={createRemote};
