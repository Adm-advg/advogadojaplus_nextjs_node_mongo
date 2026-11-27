const fs=require('node:fs');
module.exports=function legal(){try{const terms=fs.readFileSync(process.env.LEGAL_TERMS_FILE,'utf8'),privacy=fs.readFileSync(process.env.LEGAL_PRIVACY_FILE,'utf8');if(!terms.trim()||!privacy.trim()||!process.env.LEGAL_VERSION)throw Error();return {configured:true,version:process.env.LEGAL_VERSION,terms,privacy};}catch{return {configured:false};}};
