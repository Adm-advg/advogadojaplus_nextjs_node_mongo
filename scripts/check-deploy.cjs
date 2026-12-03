'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),exists=p=>fs.existsSync(path.join(root,p));
for(const [source,target] of Object.entries({'deploy/shared/supabase-store.cjs':'advogadoja-mock/src/utils/supabase-store.cjs','deploy/shared/browser-cloud.js':'advogadoja-mock/public/painel/cloud.js','deploy/shared/access.cjs':'advogadoja-mock/src/utils/access.cjs'}))assert.equal(read(target),read(source),'Cópia divergente: '+target);
for(const app of ['frontend','backend','mock'])assert.ok(exists('advogadoja-'+app+'/package-lock.json'));
for(const dir of ['Portal','Roadmap','advogadoja-engenharia'])assert.ok(!exists(dir),'Módulo antigo presente: '+dir);
for(let i=1;i<=8;i++){const d='projeto_13/modulo_'+i;assert.ok(exists(d+'/index.html'));assert.ok(exists(d+'/estilo.css'));assert.ok(fs.readdirSync(path.join(root,'projeto_13/dados/modulo_'+i)).some(f=>f.endsWith('.json')));}
assert.match(read('netlify.toml'),/base = "advogadoja-frontend"/);assert.match(read('netlify.toml'),/publish = ".next"/);
assert.match(read('advogadoja-frontend/src/app/route.ts'),/centralHtml/);assert.match(read('advogadoja-frontend/src/app/utils/routes.ts'),/"splash": "\/app"/);
assert.ok(!exists('advogadoja-frontend/src/app/page.tsx'));assert.ok(!exists('advogadoja-frontend/netlify.toml'));
assert.ok(read('advogadoja-backend/src/index.js').includes('x-aj-proxy-token'));
assert.match(read('advogadoja-mock/src/index.js'),/frameAncestors\(q.path,allowedFrames\)/);
assert.ok(read('supabase/migrations/001_documents.sql').includes('revoke insert,update on public.aj_documents from authenticated'));
const env={...process.env,AJ_DEPLOY_MODE:'homologacao',AJ_MOCK_PANEL_URL:'https://advogadoja-mock-hml.onrender.com/painel/',SUPABASE_URL:'',SUPABASE_PUBLISHABLE_KEY:''};
execFileSync(process.execPath,[path.join(root,'scripts/build-central.cjs'),'--online'],{env,stdio:'inherit'});
assert.match(read('advogadoja-frontend/public/projeto_13/configuracao.js'),/https:\/\/advogadoja-mock-hml\.onrender\.com\/painel\//);
assert.match(read('advogadoja-frontend/src/app/_generated/central-html.ts'),/frame-src 'self' https:\/\/advogadoja-mock-hml\.onrender\.com/);
const localEnv={...process.env,AJ_DEPLOY_MODE:'local',NETLIFY:'false',AJ_MOCK_PANEL_URL:'http://localhost:3003/painel/'};
execFileSync(process.execPath,[path.join(root,'scripts/build-central.cjs')],{env:localEnv,stdio:'inherit'});
for(let i=1;i<=8;i++)for(const f of fs.readdirSync(path.join(root,'projeto_13/dados/modulo_'+i))){const p='dados/modulo_'+i+'/'+f;assert.equal(read('projeto_13/'+p),read('advogadoja-frontend/public/projeto_13/'+p));}
console.log('OK: estrutura, build estático local/online sem Supabase, origens e JSONs preservados. Não substitui npm run build nem teste HTTP real.');
