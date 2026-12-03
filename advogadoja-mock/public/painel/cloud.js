/* Same administrative account, optional sign-in; no technical tokens in browser. */
(function(){'use strict';const config=window.AJ_CLOUD_CONFIG||{mode:'local'},online=config.mode==='supabase',key='aj-admin-session-v2';let session=null,refreshing=null;
if(online)try{session=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
function store(s){session=s;if(s)sessionStorage.setItem(key,JSON.stringify(s));else sessionStorage.removeItem(key)}
async function req(path,options={},token=null){if(!online)throw Error('Modo remoto desativado');if(!config.url?.startsWith('https://')||!config.key?.startsWith('sb_publishable_'))throw Error('Configuração pública ausente');const r=await fetch(config.url+path,{...options,headers:{apikey:config.key,...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json',...options.headers},cache:'no-store',signal:AbortSignal.timeout(12000)});if(!r.ok){if(r.status===409)throw Error('Conflito de revisão. Exporte suas alterações e recarregue.');if(r.status===401||r.status===403)throw Error('Acesso não autorizado.');throw Error('Falha de comunicação HTTP '+r.status)}return r.status===204?null:r.json()}
function normalize(s){if(!s?.access_token||!s?.refresh_token)throw Error('Sessão inválida');return {...s,expires_at:Date.now()+1000*(s.expires_in||3600)}}
async function access(){if(!online||!session)return null;if(Date.now()<session.expires_at-60000)return session.access_token;if(!refreshing)refreshing=req('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:JSON.stringify({refresh_token:session.refresh_token})}).then(x=>{store(normalize(x));return session.access_token}).catch(()=>{store(null);return null}).finally(()=>{refreshing=null});return refreshing}
async function member(){if(!online)return true;const token=await access();if(!token)return false;try{const rows=await req('/rest/v1/aj_members?select=user_id',{},token);return rows?.length===1}catch{return false}}
async function login(email,password){store(normalize(await req('/auth/v1/token?grant_type=password',{method:'POST',body:JSON.stringify({email,password})})));if(!await member()){store(null);throw Error('Conta não autorizada para administração.')}}
async function logout(){try{const token=await access();if(token)await req('/auth/v1/logout',{method:'POST'},token)}finally{store(null)}}
async function headers(){const token=await access();return token?{Authorization:'Bearer '+token}:{}}
async function read(domain,key){const token=await access();const rows=await req('/rest/v1/aj_documents?domain=eq.'+encodeURIComponent(domain)+'&document_key=eq.'+encodeURIComponent(key)+'&select=payload,revision',{},token);if(!rows?.length && domain==='engineering' && key==='analise_requisitos'){
 const payload=await req('/rest/v1/rpc/aj_requisitos_demo',{method:'POST',body:'{}'},token);
 if(payload)return {payload,revision:null,publicView:true};
}
if(!rows?.length)throw Error('Documento ainda não publicado para visualização.');return rows[0]}
async function save(domain,key,expected,payload){const token=await access();if(!token)throw Error('Entre no modo edição.');return req('/rest/v1/rpc/aj_save_document',{method:'POST',body:JSON.stringify({p_domain:domain,p_key:key,p_expected:expected,p_payload:payload})},token)}
async function history(domain,key,revision) {
 const token=await access();
 if(!token) throw Error('Entre no modo edição.');
 const filter=new URLSearchParams({domain:'eq.'+domain,document_key:'eq.'+key});
 if(revision) filter.set('revision','eq.'+revision);
 filter.set('select',revision?'payload':'revision');
 filter.set('order','saved_at.desc');
 const rows=await req('/rest/v1/aj_document_revisions?'+filter,{},token);
 if(!revision) return rows.map(row=>row.revision);
 if(!rows.length) throw Error('Revisão indisponível.');
 return rows[0].payload;
}
async function loadDocument(domain,key,snapshot,validate) {
 if(online) {
   try {
     const row=await read(domain,key);
     if(!row.revision&&!row.publicView) throw Error('Revisão ausente');
     validate(row.payload);
     return row;
   } catch { /* A demonstração possui revisão independente e só permite consulta. */ }
 }
 const response=await fetch(snapshot,{cache:'no-store'});
 if(!response.ok) throw Error('Demonstração indisponível ou restrita.');
 const payload=await response.json();
 validate(payload);
 return {payload,revision:null};
}
// Explicit action only. A visitor never sees a login gate on initial navigation.
async function mount(button,{onLogin,onLogout}={}){if(!online){button.hidden=true;return true}const admin=await member();button.hidden=false;button.textContent=admin?'Sair da edição':'Modo edição';button.onclick=async()=>{if(admin){try{await logout();await onLogout?.()}finally{location.reload()}return}const d=document.createElement('dialog'),f=document.createElement('form'),title=document.createElement('h2'),email=document.createElement('input'),pass=document.createElement('input'),status=document.createElement('p'),ok=document.createElement('button'),cancel=document.createElement('button');d.className='aj-auth';title.textContent='Conta administrativa';email.type='email';email.placeholder='E-mail';email.setAttribute('aria-label','E-mail');email.autocomplete='username';email.required=true;pass.type='password';pass.placeholder='Senha';pass.setAttribute('aria-label','Senha');pass.autocomplete='current-password';pass.required=true;ok.textContent='Entrar';cancel.textContent='Cancelar';cancel.type='button';cancel.onclick=()=>d.close();status.setAttribute('role','status');f.append(title,email,pass,ok,cancel,status);d.append(f);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});f.onsubmit=async e=>{e.preventDefault();ok.disabled=true;try{await login(email.value,pass.value);await onLogin?.();location.reload()}catch(e){status.textContent=e.message;ok.disabled=false}finally{pass.value=''}};d.showModal()};return admin}
window.AJCloud={online,member,login,logout,headers,read,save,history,loadDocument,mount};})();
