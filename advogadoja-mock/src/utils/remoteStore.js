const Store=require('./jsonStore'),paths=require('../config/paths'),{createRemote}=require('./supabase-store.cjs');
class RemoteStore extends Store {
 constructor(runtime,seeds,remote=createRemote('mock')){super(runtime,seeds);this.remote=remote}
 async init(){for(const k of Object.keys(paths))await this.remote.init(k,await this.seed(k));const done=await this.read('client_migrations');if(!done.includes('area-cliente-v1')){const seed=(await this.seed('solicitacoes')).filter(x=>x.schema==='client-v1');await this.change('solicitacoes',rows=>{for(const x of seed)if(!rows.some(r=>r.id===x.id))rows.push(x)});await this.change('client_migrations',rows=>{if(!rows.includes('area-cliente-v1'))rows.push('area-cliente-v1')})}}
 async read(k){this.file(k);return (await this.remote.read(k)).payload}
 async write(){throw Error('Use change para gravação remota')}
 change(k,fn){this.file(k);const task=(this.queues.get(k)||Promise.resolve()).then(async()=>{const row=await this.remote.read(k);const result=await fn(row.payload);await this.remote.save(k,row.revision,row.payload);return result});this.queues.set(k,task.catch(()=>{}));return task}
}
module.exports=RemoteStore;
