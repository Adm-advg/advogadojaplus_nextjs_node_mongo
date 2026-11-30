const mock=require('../adapters/mock');const {HttpError}=require('../utils/http');
function provider(){if(process.env.DATABASE_PROVIDER!=='mock')throw new HttpError(503,'PROVIDER_NOT_READY','Área Cliente: provedor real ainda não homologado.');}
exports.area=async id=>{provider();return mock('database/area-cliente/'+encodeURIComponent(id));};
exports.action=async(id,cmd,body)=>{provider();return mock('database/area-cliente/'+encodeURIComponent(id)+'/acoes/'+encodeURIComponent(cmd),'POST',body);};
