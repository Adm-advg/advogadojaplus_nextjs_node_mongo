# Supabase — homologação, Fase 04
Reutilize o projeto e usuário administrativo existentes. Não apague tabelas ou dados. Se projeto novo, desative cadastro público, crie e confirme usuário Auth, aplique `migrations/001_documents.sql`, associe seu UUID com `insert into public.aj_members(user_id) values ('UUID_DO_USUARIO') on conflict do nothing;`. Se projeto existente, confira a migration 001 e faça backup antes de aplicar `migrations/002_public_view.sql`.

Configure `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` e `SUPABASE_SERVER_KEY` em ambientes seguros. A chave publicável pode ser enviada ao navegador; a chave servidor não. Execute seed dry-run e `--apply` apenas após conferir destino; não substitui dados. Portal não usa documentos remotos.

A publicação de documentos é explícita: `publicar-demonstracao.sql` após revisão do conteúdo real, fontes e estáticos. Publica documentos inteiros atuais e alterações futuras. Revogue antes de inserir dados privados. Não publique dados reais nem o Mock. A aprovação não permite escrita anônima. Roadmap lê diretamente via RLS; Engenharia consulta aprovação no servidor. Modo edição usa o mesmo usuário membro para Roadmap, Mock e Engenharia. Não criar senhas extras.

Testes obrigatórios no Supabase real:
- Anônimo ou autenticado não membro só lê Roadmap se documento publicado; não lê `aj_members`, históricos, Mock, Engenharia direta ou outros documentos. (O membro vê seu próprio registro.) `aj_publication` não é acessível diretamente. Nenhum anônimo grava ou executa `aj_save_document`.
- Membro lê/escreve Roadmap via RPC; não altera tabela diretamente. Engenharia/Mock autorizam o membro por consulta RLS ao próprio vínculo e gravam com chave servidor. Usuário não membro não pode gravar nem ler registros administrativos.
- `aj_is_published` retorna true somente para fonte aprovada; false para Mock e chaves não aprovadas. Revogação bloqueia novas leituras.
- Revisão incorreta devolve 409; revisão anterior arquivada. Seed repetido preserva os documentos. Não reiniciar banco para testar.

Consulte `../docs/DEPLOY_EXECUCAO.md`. Sem serviços externos configurados nesta entrega.

## Correção da Fase 04

A migration 003_static_tools.sql acrescenta a leitura direta das fontes de Engenharia aprovadas, acesso ao histórico por membros e gravação com revisão esperada pela RPC existente. Preserve o histórico interno de analise_requisitos em acesso restrito quando houver registros privados. O snapshot público dessa fonte omite history. Faça backup antes da migração e revise os payloads atuais antes de habilitar aj_publication.
