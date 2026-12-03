'use strict';
const engineering = (() => {
 const domain='engineering';
 const generated=location.pathname.startsWith('/engenharia/');
 const dataPath=generated?'./dados/':'../../dados/';
 function validate(id,value) {
   if(!value || Array.isArray(value) || typeof value!=='object') throw Error('Fonte inválida: '+id);
   const required={sql_nosql:'tabelas',telas_e_dados:'telas',analise_requisitos:'records',contrato_aplicacao:'pages',documentos_telas:'docs',editor_documentacao:'sections'};
   if(!Object.hasOwn(value,required[id])) throw Error('Formato incompatível com '+id);
 }
 let database;
 function open() {
   if(!database) database=new Promise((resolve,reject)=>{
     const request=indexedDB.open('advogadoja-engenharia',1);
     request.onupgradeneeded=()=>request.result.createObjectStore('documentos');
     request.onsuccess=()=>resolve(request.result);
     request.onerror=()=>reject(request.error);
   });
   return database;
 }
 async function transact(id,update) {
   const db=await open();
   return new Promise((resolve,reject)=>{
     const tx=db.transaction('documentos',update?'readwrite':'readonly');
     const store=tx.objectStore('documentos');
     const req=store.get(id);
     let result,error;
     req.onsuccess=()=>{
       try {result=update?update(req.result):req.result;if(update)store.put(result,id);}
       catch(e){error=e;tx.abort();}
     };
     tx.oncomplete=()=>resolve(result);
     tx.onabort=()=>reject(error||tx.error);
     tx.onerror=()=>reject(tx.error);
   });
 }
 async function read(id) {
   if(!AJCloud.online) {
     const current=await transact(id);
     if(current)return current;
   }
   const row=await AJCloud.loadDocument(domain,id,dataPath+encodeURIComponent(id)+'.json',v=>validate(id,v));
   if(AJCloud.online)return row;
   return transact(id,current=>current||{...row,revision:crypto.randomUUID(),history:[]});
 }
 async function save(id,expected,payload) {
   validate(id,payload);
   if(!expected)throw Error('Recarregue a fonte antes de salvar.');
   if(AJCloud.online)return AJCloud.save(domain,id,expected,payload);
   const row=await transact(id,current=>{
     if(current?.revision!==expected)throw Error('Conflito de revisão. Exporte e recarregue.');
     return {payload,revision:crypto.randomUUID(),history:[{payload:current.payload,revision:expected},...current.history]};
   });
   return row.revision;
 }
 async function history(id) {
   if(AJCloud.online)return AJCloud.history(domain,id);
   return (await transact(id)).history.map(r=>r.revision);
 }
 async function restore(id,expected,revision) {
   const payload=AJCloud.online?await AJCloud.history(domain,id,revision):(await transact(id)).history.find(r=>r.revision===revision)?.payload;
   return save(id,expected,payload);
 }
 return {read,save,history,restore};
})();
