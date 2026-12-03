import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  if (process.env.AJ_DEPLOY_MODE !== 'homologacao') {
    const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(req.headers.get('host') || '');
    if (process.env.NODE_ENV === 'production' && !local) {
      return new NextResponse('Ambiente não configurado', { status: 503 });
    }
    return NextResponse.next();
  }

  if (req.nextUrl.pathname === '/health') return NextResponse.json({ ok: true });

  const response = NextResponse.next();
  response.headers.set('Cache-Control', 'private, no-store');
  return response;
}

export const config = { matcher: ['/((?!_next/static|_next/image).*)'] };
