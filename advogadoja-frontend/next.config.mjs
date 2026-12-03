import { readFileSync } from 'node:fs';
const apps=JSON.parse(readFileSync(new URL('../Portal/configuracao.json',import.meta.url),'utf8')).aplicacoes;
const online=process.env.AJ_DEPLOY_MODE==='homologacao'||process.env.NETLIFY==='true';
export default {
  compiler: { styledComponents: true },
  async redirects(){
    const links=apps.filter(a=>['backend','mock'].includes(a.id)).map(a=>{
      const destination=online?a.online:a.local;
      const url=new URL(destination);
      if((online?url.protocol!=='https:':!['http:','https:'].includes(url.protocol))||url.username||url.password)throw new Error('Destino inválido: '+a.id);
      return {source:a.atalho,destination,permanent:false};
    });
    return [...links,{source:'/engenharia',destination:'/engenharia/index.html',permanent:false},{source:'/roadmap',destination:'/roadmap/index.html',permanent:false},{source:'/Portal',destination:'/',permanent:false},{source:'/Portal/index.html',destination:'/',permanent:false}];
  },
};
