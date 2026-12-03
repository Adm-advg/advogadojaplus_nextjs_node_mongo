// The index is plain HTML generated from Portal/index.html; no commercial session or login.
import { portalHtml } from './_generated/portal-html';
export const dynamic = 'force-static';
export function GET() {
  return new Response(portalHtml, {headers: {'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; style-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'"}});
}
