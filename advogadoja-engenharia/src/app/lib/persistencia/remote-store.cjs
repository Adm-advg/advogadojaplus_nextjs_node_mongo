const {ids,validate}=require('./store.cjs'),{createRemote}=require('./supabase-store.cjs');
function createRemoteStore(remote=createRemote('engineering')){
 const check=id=>{if(!ids.includes(id))throw Object.assign(Error('Fonte desconhecida'),{status:404})};
 return {async read(id){check(id);const row=await remote.read(id);return {id,revisao:row.revision,dados:row.payload}},async write(id,expected,d){check(id);validate(id,d);if(Buffer.byteLength(JSON.stringify(d))>32*1024*1024)throw Object.assign(Error('Fonte muito grande'),{status:413});return {id,revisao:await remote.save(id,expected,d)}},async backups(id){check(id);return remote.backups(id)},async restore(id,name,expected){check(id);return this.write(id,expected,await remote.revision(id,name))}};
}
module.exports={createRemoteStore};
