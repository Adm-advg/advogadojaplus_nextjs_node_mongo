# Supabase — ambiente dedicado de homologação
1. Crie um projeto dedicado. Desative cadastro público de usuários no Auth, habilite email/senha e crie o usuário proprietário (confirme o e-mail).
2. No SQL Editor, execute `migrations/001_documents.sql`. Não execute em um banco comercial existente.
3. Copie o UUID do usuário Auth criado. Execute no SQL Editor, substituindo o UUID: `insert into public.aj_members(user_id) values ('UUID_DO_USUARIO') on conflict do nothing;` Não autorize usuários desconhecidos.
4. Configure SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY (pública, apenas browser) e SUPABASE_SERVER_KEY (secret ou service_role, somente servidores). Use o painel ou ambiente de shell seguro, não Git.
5. Na raiz execute `node scripts/seed-supabase.cjs` para listar e depois, após verificar o projeto de destino, `node scripts/seed-supabase.cjs --apply`. O script usa somente fixtures versionadas e não substitui documentos existentes; não use runtime pessoal.
6. Confirme que anon não consegue ler documentos, usuário autenticado sem membership não lê nada, membro só lê roadmap/portal, não mock/engineering. Confirme que membro não consegue atualizar tabelas diretamente e que RPC com revisão antiga retorna 409. A credencial server é privilegiada e não deve sair dos serviços. Nunca use chave secreta no Portal.
7. Histórico de revisões é mantido por RPC transacional. Não excluir históricos sem backup e autorização. Monitorar espaço e cotas; os documentos de engenharia podem ser grandes. A restauração de engenharia cria nova revisão.
