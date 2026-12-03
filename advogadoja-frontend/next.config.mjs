const online=process.env.AJ_DEPLOY_MODE==='homologacao'||process.env.NETLIFY==='true';
const mock=new URL(process.env.AJ_MOCK_PANEL_URL||(online?'https://advogadoja-mock-hml.onrender.com/painel/':'http://localhost:3003/painel/'));
if((online?mock.protocol!=='https:':!['http:','https:'].includes(mock.protocol))||mock.username||mock.password||mock.pathname!=='/painel/'||mock.search||mock.hash)throw Error('AJ_MOCK_PANEL_URL inválida');
export default {
  compiler: { styledComponents: true },
  async redirects(){return [
    {source:'/backend',destination:online?'https://advogadoja-backend-hml.onrender.com/health':'http://localhost:3002/health',permanent:false},
    {source:'/mock',destination:mock.href,permanent:false},
    {source:'/projeto_13',destination:'/projeto_13/index.html',permanent:false},
    {source:'/Portal',destination:'/',permanent:false},{source:'/Portal/index.html',destination:'/',permanent:false},
  ]},
};
