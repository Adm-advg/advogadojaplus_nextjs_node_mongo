const fs=require('node:fs'),path=require('node:path');const root=path.resolve(__dirname,'..'),out=path.join(root,'dist-portal');
const url=new URL(process.env.SUPABASE_URL||'');const key=process.env.SUPABASE_PUBLISHABLE_KEY||'';
if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||!key.startsWith('sb_publishable_'))throw Error('Configure SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY (somente chave pública)');
fs.rmSync(out, {recursive:true, force:true});
const portal = path.join(out, 'Portal');
const roadmap = path.join(out, 'Roadmap');
fs.mkdirSync(portal, {recursive:true});
fs.mkdirSync(roadmap, {recursive:true});

// Render the public links at build time. The browser needs only HTML and CSS.
let index = fs.readFileSync(path.join(root, 'Portal/index.html'), 'utf8');
for (const app of require('../Portal/configuracao.json').aplicacoes) {
  const localLink = 'href="' + app.local + '"';
  if (!index.includes(localLink)) throw Error('Link local ausente: ' + app.id);
  const destination = new URL(app.online, 'https://portal.invalid/Portal/');
  if (destination.protocol !== 'https:' || destination.username || destination.password ||
      /[<>"&]/.test(app.online) || !app.online) throw Error('Destino inválido: ' + app.id);
  index = index.replace(localLink, 'href="' + app.online + '"');
}
fs.copyFileSync(path.join(root, 'Portal/estilo.css'), path.join(portal, 'estilo.css'));
fs.writeFileSync(path.join(portal, 'index.html'), index);
fs.writeFileSync(path.join(out, 'index.html'), index.replace('href="estilo.css"', 'href="Portal/estilo.css"').replace('href="../Roadmap/', 'href="Roadmap/'));
for (const file of ['index.html', 'estilo.css', 'motor.js', 'cloud.js']) {
  fs.copyFileSync(path.join(root, 'Roadmap', file), path.join(roadmap, file));
}
fs.writeFileSync(path.join(roadmap, 'cloud-config.js'), 'window.AJ_CLOUD_CONFIG=' +
  JSON.stringify({mode:'supabase', url:url.origin, key}) + ';\n');
fs.writeFileSync(path.join(out,'_headers'),`/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: no-referrer\n  X-Frame-Options: DENY\n  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' ${url.origin}; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'\n`);console.log('Portal/Roadmap: somente interface pública, sem seeds nem referências privadas.');
