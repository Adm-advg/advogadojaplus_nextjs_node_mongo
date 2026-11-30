# AJ-CLIENTE-001 — Área Cliente, fase 02
Status: implementação candidata à homologação local.

## Contrato canônico
Leia `area-cliente/analise-integrada.md` e `area-cliente/rotas-canonicas.json`. Os arquivos de referência não são runtime. O componente `AppHeader` tem variantes routes, board e home; `src/app/cliente/layout.tsx` monta o `ClientAreaProvider` e `ClientPageLayout` uma vez por área, com o guard existente. `MenuDrawer` usa `lib/area-cliente/menu.ts` (design e itens da Home); cada página possui conteúdo JSX nativo, e o título é derivado da rota no layout. O mapa canônico de rotas fica em `src/app/utils/routes.ts`; a cópia em docs é registro, não fonte de execução. O interpretador de expressões e eventos foi removido. `AuthHeader` anterior foi removido e consumidores migrados. Onboarding e Home Advogado não implementados nesta fase.

## API
- GET `/api/cliente/area`: snapshot do cliente autenticado (profile, professionals, requests, notifications, contactPreferences, consentPreferences, tickets, accountDeletionRequested, plano).
- POST `/api/cliente/acoes/:action`: body por ação; responde area atualizada, requestId quando aplicável, message. Ações: request_send, request_cancel, confirm_close, submit_review, mark_read, open_notification, save_profile, confirm_delete, save_contacts, save_consents, create_ticket. Origem e sessão exigidas.
- Adapter: Back → repository → Mock interno autenticado. A área real não homologada retorna 503.

## Homologação local
1. Instalar dependências pelos lockfiles e executar test, typecheck, build, lint. Iniciar Mock, Back, Front e Engenharia conforme README.
2. Validar login Cliente e Advogado em sessões separadas, rotas protegidas, logout e recuperação.
3. Conferir Home e todas as 15 rotas, header/menu único, Plus e título; validar responsividade, filtros e correspondência lista/mapa.
4. Criar solicitação para profissional livre. Usar painel do Mock para aceitar ou recusar; validar polling, contato liberado, notificações, cancelamento permitido, encerramento e avaliação única. Testar rota sem ID, ID inválido, sessão cruzada e persistência após reinício.
5. Conferir perfil, preferências, leitura de notificações, documentos, suporte e chamados; ações externas somente simuladas.
6. Conferir cadastro e login após migração do header. Conferir Roadmap via Live Server e Projeto 11 independente; não sobrescrever dados locais.

## Verificação efetuada nesta revisão
10 testes unitários Mock e 5 testes Back passaram novamente. A verificação estrutural do App Router, a sintaxe TypeScript/TSX por transpileModule e o Node --check são verificações estáticas, não um build. Instalação offline falhou ENOTCACHED; resolução DNS do registro npm indisponível. Build/typecheck real, testes HTTP e navegador não executados. Alguns conteúdos internos foram recompostos usando componentes e classes compartilhados; comparar a fidelidade visual das 16 páginas com as referências. Não marcar homologação como concluída.
