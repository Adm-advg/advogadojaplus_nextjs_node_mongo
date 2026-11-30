const fs=require('node:fs');const crypto=require('node:crypto');
if(fs.existsSync('.env')){console.log('.env já existe; preservado.');process.exit(0)}
let s=fs.readFileSync('.env.example','utf8');for(const k of ['MOCK_INTERNAL_TOKEN','MOCK_ADMIN_TOKEN'])s=s.replace(k+'=',k+'='+crypto.randomBytes(32).toString('hex'));fs.writeFileSync('.env',s,{flag:'wx',mode:0o600});console.log('Configuração local criada. Consulte .env para os tokens.');
