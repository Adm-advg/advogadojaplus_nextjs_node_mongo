const jwt=require('jsonwebtoken');const options={httpOnly:true,secure:process.env.NODE_ENV==='production'||process.env.AJ_DEPLOY_MODE==='homologacao',sameSite:'lax',path:'/'};
function issue(res,user){const token=jwt.sign({sub:String(user._id),v:user.sessionVersion||0},process.env.AUTH_JWT,{algorithm:'HS256',expiresIn:'1h',issuer:'advogadoja',audience:'advogadoja-web'});res.cookie('aj_session',token,{...options,maxAge:3600000})}
function clear(res){res.clearCookie('aj_session',options)}
function tokenFrom(req){return (req.headers.cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith('aj_session='))?.slice(11)}
function verify(token){return jwt.verify(token,process.env.AUTH_JWT,{algorithms:['HS256'],issuer:'advogadoja',audience:'advogadoja-web'})}
module.exports={issue,clear,tokenFrom,verify};
