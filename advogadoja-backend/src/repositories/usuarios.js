const mock=require('../adapters/mock');const local=()=>process.env.DATABASE_PROVIDER==='mock';const mongo=()=>require('../model/usuarios');const normalize=u=>u?{...u,_id:u.id}:null;
module.exports={
 async create(data){return local()?normalize(await mock('database/usuarios','POST',data)):mongo().create(data)},
 async byEmail(email){return local()?normalize(await mock('database/usuarios/lookup','POST',{email})):mongo().findOne({email}).select('+passwordHash +sessionVersion')},
 async byId(id){return local()?normalize(await mock('database/usuarios/lookup','POST',{id:String(id)})):mongo().findById(id).select('+sessionVersion')},
 async increment(id){return local()?mock(`database/usuarios/${id}/session/increment`,'POST',{}):mongo().updateOne({_id:id},{$inc:{sessionVersion:1}})},
 async setReset(id,hash,expiresAt){return local()?mock(`database/usuarios/${id}/reset`,'PUT',{hash,expiresAt}):mongo().updateOne({_id:id},{$set:{resetHash:hash,resetExpires:expiresAt}})},
 async clearReset(id,hash){return local()?mock(`database/usuarios/${id}/reset/clear`,'POST',{hash}):mongo().updateOne({_id:id,resetHash:hash},{$unset:{resetHash:1,resetExpires:1}})},
 async consume(hash,passwordHash,now){return local()?normalize(await mock('database/usuarios/reset/consume','POST',{hash,passwordHash,now})):mongo().findOneAndUpdate({resetHash:hash,resetExpires:{$gt:now}},{$set:{passwordHash},$unset:{resetHash:1,resetExpires:1},$inc:{sessionVersion:1}})}
};
