const message=require('../../model/email/mensagens');module.exports=s=>({send:b=>s.change('mensagens',a=>{const m=message(b);a.push(m);return {id:m.id,status:m.status}})});
