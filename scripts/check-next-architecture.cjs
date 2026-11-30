const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const app=path.join(root,'advogadoja-frontend','src','app');
const read=p=>fs.readFileSync(path.join(app,p),'utf8');
const routeText=read('utils/routes.ts');
const routes=JSON.parse(routeText.slice(routeText.indexOf('{'),routeText.indexOf('} as const')+1));
const clientRoutes=Object.values(routes).filter(x=>x.startsWith('/cliente/'));
assert.equal(clientRoutes.length,16);
assert.equal(new Set(Object.values(routes)).size,Object.values(routes).length,'Rotas duplicadas');
for(const [key,url] of Object.entries(routes)){
  const file=url==='/'?'page.tsx':url.slice(1)+'/page.tsx';
  assert.ok(fs.existsSync(path.join(app,file)),`Rota ausente: ${key} → ${url}`);
  if(url.startsWith('/cliente/')){
    const page=read(file);assert.match(page,/components\/AreaCliente\/screens\//);assert.doesNotMatch(page,/withRoleAuth|ClientPageLayout|AppHeader|MenuDrawer|useClientScreen/);
  }
}
const layout=read('cliente/layout.tsx');assert.match(layout,/withRoleAuth\(Layout,\s*\['cliente'\]\)/);assert.match(layout,/<ClientAreaProvider>/);assert.match(layout,/<ClientPageLayout>/);
const composition=read('components/AreaCliente/ClientPageLayout.tsx');assert.match(composition,/<AppHeader/);assert.match(composition,/<MenuDrawer/);
for(const file of Object.keys(require('./legado-fase02.json')))assert.ok(!fs.existsSync(path.join(root,file)),`Arquivo obsoleto presente: ${file}. Leia docs/ATUALIZACAO_LOCAL.md.`);
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);}
for(const f of walk(app).filter(x=>/\.(ts|tsx)$/.test(x))){const s=fs.readFileSync(f,'utf8');assert.doesNotMatch(s,/useClientScreen|area-cliente\/(?:expressions|behavior\.json|components\.json|routes\.json|menu\.json)|components\/Headers\/AuthHeader|react-router(?:-dom)?|s\.attrs\(/,`Padrão obsoleto: ${f}`);}
console.log('OK: 16 rotas Cliente, mapa único, layout/Provider/guard compartilhados, nenhuma referência ao interpretador removido.');
console.log('Esta verificação é estrutural; execute typecheck, lint, build e testes em navegador.');
