// Shared index template: standalone Live Server and single Next/Netlify site.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),front=path.join(root,'advogadoja-frontend'),pub=path.join(front,'public');
const online=process.argv.includes('--online')||process.env.AJ_DEPLOY_MODE==='homologacao'||process.env.NETLIFY==='true';
let cloud={mode:'local'};
if(online){
 const url=new URL(process.env.SUPABASE_URL||''),key=process.env.SUPABASE_PUBLISHABLE_KEY||'';
 if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key))throw Error('Configure SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY (somente chave pública)');
 cloud={mode:'supabase',url:url.origin,key};
}
const portal=path.join(pub,'portal'),roadmap=path.join(pub,'roadmap'),generated=path.join(front,'src/app/_generated');
for(const dir of [portal,roadmap,generated]){fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true})}
let index=fs.readFileSync(path.join(root,'Portal/index.html'),'utf8');
for(const app of require('../Portal/configuracao.json').aplicacoes){
 const old='href="'+app.local+'"';if(!index.includes(old)||!/^\/[a-z]+$/.test(app.atalho))throw Error('Atalho inválido: '+app.id);
 index=index.replace(old,'href="'+app.atalho+'"');
}
index=index.replace('href="estilo.css"','href="/portal/estilo.css"').replace('src="logo.svg"','src="/portal/logo.svg"');
fs.writeFileSync(path.join(pub,'index.html'),index);
fs.writeFileSync(path.join(generated,'portal-html.ts'),'// Gerado automaticamente; não editar.\nexport const portalHtml = '+JSON.stringify(index)+';\n');
for(const file of ['estilo.css','logo.svg'])fs.copyFileSync(path.join(root,'Portal',file),path.join(portal,file));
for(const file of ['index.html','estilo.css','motor.js','cloud.js'])fs.copyFileSync(path.join(root,'Roadmap',file),path.join(roadmap,file));
const roadIndex=path.join(roadmap,'index.html');fs.writeFileSync(roadIndex,fs.readFileSync(roadIndex,'utf8').replace('../Portal/index.html','/'));
fs.writeFileSync(path.join(roadmap,'cloud-config.js'),'window.AJ_CLOUD_CONFIG='+JSON.stringify(cloud)+';\n');
if(!online)fs.copyFileSync(path.join(root,'Roadmap/documento.json'),path.join(roadmap,'documento.json'));
// Somente versões revisadas podem entrar no bundle público.
const crypto=require('node:crypto');
const approved=require('../deploy/demonstracoes.json');
const workspace='advogadoja-engenharia/public/workspace-legado/';
const sources='advogadoja-engenharia/dados/';
const engineering=path.join(pub,'engenharia');
fs.rmSync(engineering,{recursive:true,force:true});
for(const [source,expected] of Object.entries(approved)){
 const content=fs.readFileSync(path.join(root,source),'utf8').replace(/\r\n/g,'\n');
 if(online && crypto.createHash('sha256').update(content).digest('hex')!==expected)throw Error('Revisar demonstração alterada: '+source);
 let target;
 if(source.startsWith(workspace))target=path.join(engineering,source.slice(workspace.length));
 else if(source.startsWith(sources))target=path.join(engineering,'dados',path.basename(source));
 else if(source==='Roadmap/documento.json')target=path.join(roadmap,'demonstracao.json');
 else throw Error('Fonte inesperada: '+source);
 fs.mkdirSync(path.dirname(target),{recursive:true});
 if(online && source===sources+'analise_requisitos.json'){
   const snapshot=JSON.parse(content);
   snapshot.history=[];
   fs.writeFileSync(target,JSON.stringify(snapshot));
 }else fs.writeFileSync(target,content);
}
fs.copyFileSync(path.join(roadmap,'cloud-config.js'),path.join(engineering,'cloud-config.js'));
// Netlify static headers scoped to tools, not the commercial Next app.
fs.writeFileSync(path.join(pub,'_headers'),`/index.html
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Content-Security-Policy: default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'
/roadmap/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' ${online?cloud.url:''}; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'
`);
console.log('Index + Roadmap preparados no único Next:',online?'online (sem seeds/documentos privados)':'local');
