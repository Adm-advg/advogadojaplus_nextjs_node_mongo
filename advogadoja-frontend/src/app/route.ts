// Index central do Projeto 13. A aplicação comercial continua em /app.
import { centralHtml, centralCsp } from './_generated/central-html';
export const dynamic = 'force-static';
export function GET() {
  return new Response(centralHtml, {headers: {'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': centralCsp}});
}
