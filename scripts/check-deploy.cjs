const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');const root=path.resolve(__dirname,'..');const file=p=>fs.readFileSync(path.join(root,p),'utf8');
for(const [source,targets] of Object.entries({'deploy/shared/supabase-store.cjs':['advogadoja-mock/src/utils/supabase-store.cjs','advogadoja-engenharia/src/app/lib/persistencia/supabase-store.cjs'],'deploy/shared/browser-cloud.js':['Roadmap/cloud.js','Portal/cloud.js'],'deploy/shared/middleware.ts':['advogadoja-frontend/src/middleware.ts','advogadoja-engenharia/src/middleware.ts']}))for(const t of targets)assert.equal(file(t),file(source),'Cópia divergente: '+t);
for(const app of ['frontend','backend','mock','engenharia'])assert.ok(fs.existsSync(path.join(root,'advogadoja-'+app,'package-lock.json')));
assert.ok(file('supabase/migrations/001_documents.sql').includes('revoke insert,update on public.aj_documents from authenticated'));
assert.ok(file('Roadmap/motor.js').includes("cloud.save('roadmap','project'"));
assert.ok(file('advogadoja-backend/src/index.js').includes('X-AJ-PROXY-TOKEN'.toLowerCase()));
console.log('Estrutura de deploy e cópias geradas: OK');
