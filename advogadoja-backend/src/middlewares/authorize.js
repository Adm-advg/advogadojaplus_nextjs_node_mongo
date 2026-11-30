const {HttpError}=require('../utils/http');module.exports=(...roles)=>(req,res,next)=>roles.includes(req.user?.accountType)?next():next(new HttpError(403,'FORBIDDEN','Acesso não permitido.'));
