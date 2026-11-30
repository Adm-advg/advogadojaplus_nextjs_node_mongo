const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const manifest=require('./legado-fase02.json');
const apply=process.argv.includes('--apply');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
let conflicts=0,obsolete=0;
for(const [relative,expected] of Object.entries(manifest)){
  if(!relative.startsWith('advogadoja-frontend/src/app/')||relative.includes('..'))throw Error('Caminho não permitido');
  const file=path.join(root,relative);
  if(!fs.existsSync(file))continue;
  if(!fs.lstatSync(file).isFile()||!fs.realpathSync(file).startsWith(root+path.sep)){console.error('Ignorado (não é arquivo regular local): '+relative);conflicts++;continue;}
  const bytes=fs.readFileSync(file),normalized=Buffer.from(bytes.toString('utf8').replace(/\r\n/g,'\n'));
  if(hash(bytes)!==expected&&hash(normalized)!==expected){console.error('Preservado (modificado localmente): '+relative);conflicts++;continue;}
  obsolete++;if(apply){fs.unlinkSync(file);console.log('Removido: '+relative);}else console.log('Removeria: '+relative);
}
console.log(`${obsolete} arquivo(s) obsoleto(s) ${apply?'removido(s)':'identificado(s)'}, ${conflicts} conflito(s).`);
if(!apply)console.log('Simulação. Revise a lista e execute novamente com --apply.');
if(conflicts){console.error('Compare os arquivos preservados com o Git e resolva antes do build.');process.exitCode=2;}
