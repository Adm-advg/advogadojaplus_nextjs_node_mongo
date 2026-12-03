'use strict';
function panelFrameAncestors(env=process.env){
  const online=env.AJ_DEPLOY_MODE==='homologacao';
  const raw=env.MOCK_PANEL_FRAME_ORIGINS||(online?'https://advogadoja-front-hml.netlify.app':'http://localhost:3000 http://127.0.0.1:3000');
  const origins=raw.split(/[\s,]+/).filter(Boolean).map(s=>{
    const u=new URL(s);
    if(!/^[a-z0-9.-]+$/i.test(u.hostname)||u.origin!==s||u.username||u.password||!(online?u.protocol==='https:':u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error('MOCK_PANEL_FRAME_ORIGINS inválida: use origens exatas, sem barra final.');
    return u.origin;
  });
  return [...new Set(["'self'",...origins])].join(' ');
}
function frameAncestors(path,allowed){return path==='/painel'||path.startsWith('/painel/')?allowed:"'none'"}
module.exports={panelFrameAncestors,frameAncestors};
