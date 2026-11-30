'use strict';
const fs=require('node:fs'),path=require('node:path'),{createRemote}=require('../deploy/shared/supabase-store.cjs');
const root=path.resolve(__dirname,'..');const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const domains={
 portal:{config:read('Portal/configuracao.json')},roadmap:{project:read('Roadmap/documento.json')},
 engineering:Object.fromEntries(require('../advogadoja-engenharia/src/app/lib/persistencia/store.cjs').ids.map(id=>[id,read('advogadoja-engenharia/dados/'+id+'.json')])),
 mock:Object.fromEntries(Object.entries(require('../advogadoja-mock/src/config/paths')).map(([id,file])=>{const name='advogadoja-mock/dados/seeds/'+file;return [id,fs.existsSync(path.join(root,name))?read(name):[]]}))};
for(const [id,d] of Object.entries(domains.engineering))require('../advogadoja-engenharia/src/app/lib/persistencia/store.cjs').validate(id,d);
(async()=>{const apply=process.argv.includes('--apply');for(const [domain,docs] of Object.entries(domains)){const remote=apply?createRemote(domain):null;for(const [key,data] of Object.entries(docs)){if(!apply){console.log('PREVISTO',domain,key,Buffer.byteLength(JSON.stringify(data))+' bytes');continue}try{await remote.read(key);console.log('PRESERVADO',domain,key)}catch(e){if(e.code!=='ENOENT')throw e;await remote.init(key,data);console.log('INICIALIZADO',domain,key)}}}if(!apply)console.log('Simulação: nenhum acesso remoto. Para inicializar use --apply com variáveis servidor. Nunca copia runtime local.')})().catch(e=>{console.error('Falha no seed:',e.message);process.exitCode=1});
