const fs=require('node:fs/promises');const path=require('node:path');const {randomUUID}=require('node:crypto');const paths=require('../config/paths');
class Store{constructor(runtime,seeds){this.runtime=path.resolve(runtime);this.seeds=path.resolve(seeds);this.queues=new Map()}
file(key){if(!Object.hasOwn(paths,key))throw Error('Coleção inválida');return path.join(this.runtime,paths[key])}
async seed(key){try{return JSON.parse(await fs.readFile(path.join(this.seeds,paths[key]),'utf8'))}catch(e){if(e.code==='ENOENT')return [];throw e}}
async write(key,data){const file=this.file(key);await fs.mkdir(path.dirname(file),{recursive:true});const tmp=file+'.'+randomUUID()+'.tmp';try{await fs.writeFile(tmp,JSON.stringify(data,null,2)+'\n',{flag:'wx',mode:0o600});await fs.rename(tmp,file)}finally{await fs.rm(tmp,{force:true}).catch(()=>{})}}
async init(){for(const k of Object.keys(paths)){try{await this.read(k)}catch(e){if(e.code!=='ENOENT')throw e;await this.write(k,await this.seed(k))}}const done=await this.read('client_migrations');if(!done.includes('area-cliente-v1')){const seed=(await this.seed('solicitacoes')).filter(x=>x.schema==='client-v1');await this.change('solicitacoes',rows=>{for(const x of seed)if(!rows.some(r=>r.id===x.id))rows.push(x)});await this.change('client_migrations',rows=>{rows.push('area-cliente-v1')})}}
async read(key){return JSON.parse(await fs.readFile(this.file(key),'utf8'))}
change(key,fn){const task=(this.queues.get(key)||Promise.resolve()).then(async()=>{const data=await this.read(key);const result=await fn(data);await this.write(key,data);return result});this.queues.set(key,task.catch(()=>{}));return task}}
module.exports=Store;
