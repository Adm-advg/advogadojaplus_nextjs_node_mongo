const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),cp=require('node:child_process');
const root=path.resolve(__dirname,'../..');
// Isolate generated assets from real build, even if tests run concurrently.
test('build unificado: index, cinco atalhos, Roadmap local e online sem seed privado',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'aj-unified-'));
 try{
 for(const x of ['Portal','Roadmap','deploy/demonstracoes.json','advogadoja-engenharia/public/workspace-legado','advogadoja-engenharia/dados','scripts/build-portal.cjs','advogadoja-frontend/next.config.mjs'])fs.cpSync(path.join(root,x),path.join(tmp,x),{recursive:true});
 const run=(online,key='sb_publishable_fake_test')=>cp.spawnSync(process.execPath,[path.join(tmp,'scripts/build-portal.cjs'),...(online?['--online']:[])],{encoding:'utf8',env:{...process.env,AJ_DEPLOY_MODE:'',NETLIFY:'',SUPABASE_URL:'https://example.invalid',SUPABASE_PUBLISHABLE_KEY:key}});
 const pub=path.join(tmp,'advogadoja-frontend/public');assert.equal(run(false).status,0);assert.ok(fs.existsSync(path.join(pub,'roadmap/documento.json')));
 assert.notEqual(run(true,'sb_secret_test').status,0);assert.equal(run(true).status,0);assert.ok(!fs.existsSync(path.join(pub,'roadmap/documento.json')));
 const html=fs.readFileSync(path.join(pub,'index.html'),'utf8');for(const url of ['/app','/backend','/mock','/engenharia','/roadmap'])assert.ok(html.includes('href="'+url+'"'));
 assert.doesNotMatch(html,/<script|<form|advogadoja-front-hml|advogadoja-portal-hml/);
 assert.match(fs.readFileSync(path.join(pub,'roadmap/cloud-config.js'),'utf8'),/sb_publishable_fake_test/);
 assert.equal(fs.readdirSync(path.join(pub,'roadmap')).sort().join(','),'cloud-config.js,cloud.js,demonstracao.json,estilo.css,index.html,motor.js');
 const redirects=cp.spawnSync(process.execPath,['--input-type=module','-e',`import config from './next.config.mjs'; console.log(JSON.stringify(await config.redirects()));`],{cwd:path.join(tmp,'advogadoja-frontend'),encoding:'utf8',env:{...process.env,AJ_DEPLOY_MODE:'homologacao'}});assert.equal(redirects.status,0,redirects.stderr);const list=JSON.parse(redirects.stdout);for(const source of ['/backend','/mock'])assert.match(list.find(x=>x.source===source).destination,/^https:\/\/.+\.onrender\.com\//);assert.equal(list.find(x=>x.source==='/roadmap').destination,'/roadmap/index.html');assert.equal(list.find(x=>x.source==='/engenharia').destination,'/engenharia/index.html');assert.deepEqual(JSON.parse(fs.readFileSync(path.join(pub,'engenharia/dados/analise_requisitos.json'))).history,[]);assert.ok(!list.some(x=>x.source==='/'));
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
});
