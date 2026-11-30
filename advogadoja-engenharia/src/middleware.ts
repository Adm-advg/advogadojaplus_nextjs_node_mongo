import {NextRequest,NextResponse} from 'next/server';
export function middleware(req:NextRequest){
 if(process.env.AJ_DEPLOY_MODE!=='homologacao'){
  if(process.env.NODE_ENV==='production'&&!(/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.get('host')||'')))return new NextResponse('Ambiente não configurado',{status:503});
  return NextResponse.next();
 }
 if(req.nextUrl.pathname==='/health')return NextResponse.json({ok:true});
 const user=process.env.AJ_GATE_USER,pass=process.env.AJ_GATE_PASSWORD;
 if(!user||!pass||pass.length<24||!/^[-\w.]+$/.test(user)||!/^[\x21-\x7e]+$/.test(pass))return new NextResponse('Acesso não configurado',{status:503});
 const expected='Basic '+btoa(user+':'+pass);
 if(req.headers.get('authorization')!==expected)return new NextResponse('Acesso reservado à homologação',{status:401,headers:{'WWW-Authenticate':'Basic realm="AdvogadoJa Homologacao", charset="UTF-8"','Cache-Control':'no-store'}});
 const response=NextResponse.next();response.headers.set('Cache-Control','private, no-store');return response;
}
export const config={matcher:['/((?!_next/static|_next/image).*)']};
