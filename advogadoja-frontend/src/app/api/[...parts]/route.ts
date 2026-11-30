import {NextRequest,NextResponse} from 'next/server';
export const runtime='nodejs';export const dynamic='force-dynamic';
type Context={params:{parts:string[]}};
async function proxy(req:NextRequest,{params}:Context){
 const fail=(status:number,message:string)=>NextResponse.json({message},{status,headers:{'Cache-Control':'no-store'}});
 if(process.env.AJ_DEPLOY_MODE!=='homologacao')return fail(404,'Proxy desativado');
 const backend=process.env.AJ_BACKEND_URL,token=process.env.AJ_PROXY_TOKEN,origin=process.env.AJ_FRONT_ORIGIN;
 const user=process.env.AJ_GATE_USER,password=process.env.AJ_GATE_PASSWORD;
 if(!backend?.startsWith('https://')||!token||token.length<32||!origin?.startsWith('https://')||!user||!password||password.length<24)return fail(503,'Proxy não configurado');
 if(req.headers.get('authorization')!=='Basic '+Buffer.from(user+':'+password).toString('base64'))return fail(403,'Acesso negado');
 if(req.method!=='GET'&&req.headers.get('origin')!==origin)return fail(403,'Origem não autorizada');
 const path=params.parts.join('/');
 if(!/^(usuarios\/(cadastro|login|me|logout|esqueceu-senha|redefinir-senha)|cliente\/(area|acoes\/[a-z_]+))$/.test(path))return fail(404,'Rota não encontrada');
 try{const body=req.method==='GET'?undefined:await req.text();if(body&&Buffer.byteLength(body)>32768)return fail(413,'Payload excede limite');
 const response=await fetch(new URL('/api/'+path,backend),{method:req.method,headers:{'Content-Type':'application/json',Cookie:req.headers.get('cookie')||'',Origin:origin,'X-AJ-Proxy-Token':token},body,cache:'no-store',redirect:'error',signal:AbortSignal.timeout(25000)});
 const headers=new Headers({'Content-Type':response.headers.get('content-type')||'application/json','Cache-Control':'no-store'});const cookie=response.headers.get('set-cookie');if(cookie)headers.set('Set-Cookie',cookie);return new NextResponse(await response.text(),{status:response.status,headers});
 }catch{return fail(503,'API temporariamente indisponível');}
}
export const GET=proxy;export const POST=proxy;
