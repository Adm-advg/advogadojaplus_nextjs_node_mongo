# AJ-DEPLOY-004 — Correção da publicação unificada

**Fase:** 04 | **Status:** correção a executar pelo Codex

## 1. Objetivo

Corrigir o Projeto 11 e o Roadmap sem reconstruir o projeto. Este documento prevalece sobre instruções anteriores de deploy que sejam conflitantes. Não criar outra fase.

## 2. Arquitetura definitiva

| Destino | Hospedagem | Tecnologia |
|---|---|---|
| `/` | Netlify | Index HTML público, cinco cartões |
| `/app` | Mesmo Netlify | Next.js; Splash original |
| `/engenharia/` | Mesmo Netlify | Projeto 11: HTML/CSS/JS |
| `/roadmap/` | Mesmo Netlify | HTML/CSS/JS |
| `/backend` | Render existente | Atalho para Back-end Node/Express |
| `/mock` | Render existente | Atalho para painel Mock |
| Dados compartilhados | Supabase existente | JSONB, revisões e RLS |

Um projeto Netlify, dois serviços Render. Nenhum servidor exclusivo para Engenharia. Não alterar telas, autenticação comercial, contratos Front/Back/Mock ou MongoDB previsto para produção.

## 3. Projeto 11

- Reutilizar o workspace estático existente em `advogadoja-engenharia/public/workspace-legado/`, preservando módulos, motores, navegação, estilos e funções. Promovê-lo a fonte canônica, sem manter dois workspaces ativos.
- Substituir no motor as chamadas a `/api/dados/*`, `/api/backups/*` e `/api/session` pelo adapter de persistência compartilhado. Preservar edição, revisões, backups/restauração e importação/exportação; operações administrativas devem usar RPC autorizada, sem expor credenciais técnicas.
- Manter os seis documentos existentes em `advogadoja-engenharia/dados/`: `analise_requisitos`, `contrato_aplicacao`, `documentos_telas`, `editor_documentacao`, `sql_nosql`, `telas_e_dados`.
- Corrigir o HTTP 401 na inicialização (`/api/dados/sql_nosql`). A interface estática não deverá depender dessa API.
- Atualizar o cartão e o atalho `/engenharia` para o diretório estático. Garantir caminhos relativos dos módulos e recursos.

## 4. Roadmap e carregamento comum

O `scripts/build-portal.cjs` atualmente exclui `Roadmap/documento.json` no build online. O motor depende do documento remoto `roadmap/project`.

Para ambas as ferramentas:

1. Consultar o Supabase usando a chave pública e os documentos autorizados.
2. Usar a versão remota válida, quando disponível; ela é a fonte canônica online.
3. Em caso de falha, ausência de documento ou falta de permissão, mostrar o JSON demonstrativo previamente aprovado, com aviso de sincronização indisponível. Para conteúdo reservado, mostrar indicação de acesso restrito, nunca seus dados privados.
4. Carregar os módulos independentemente; uma fonte indisponível não pode deixar toda a interface vazia.
5. Nunca gravar automaticamente o fallback sobre dados remotos. Em fallback, impedir gravação remota até recuperar a revisão atual; manter exportação e edição local explicitamente separadas.

Preservar a hierarquia dinâmica do Roadmap, as marcações e a importação/exportação por aba e sub-aba. Usar um único adapter de acesso remoto, sem duplicar regras de persistência.

## 5. Supabase e segurança

- Reutilizar `aj_documents`, `aj_document_revisions`, `aj_members`, `aj_publication` e `aj_save_document`.
- Criar migration incremental e não destrutiva: a `002_public_view.sql` permite leitura direta pública apenas de Roadmap. Estender a leitura aos documentos de Engenharia explicitamente autorizados; ajustar RLS/RPC para edição e histórico por membros autorizados nos dois domínios.
- Conferir existência dos sete documentos (seis de Engenharia e um de Roadmap), revisões e permissões. Seed somente de documentos ausentes, nunca substituição dos existentes. Adaptar `scripts/seed-supabase.cjs` para não depender do servidor Engenharia removido.
- Não publicar documentos completos, catálogos ou JSONs auxiliares sem revisar o conteúdo. Usar somente snapshots demonstrativos autorizados no bundle estático. Não liberar dados do Mock, histórico privado ou gravação anônima.
- Sem login obrigatório para visualizar demonstrações. Reutilizar a conta Supabase existente no modo edição; não criar novas senhas. Chave privilegiada exclusivamente no servidor.

## 6. Implantação e limpeza

1. Fazer backup dos documentos remotos e preservar ENVs.
2. Aplicar a migration e verificar as permissões com usuário anônimo e administrador.
3. Atualizar `scripts/build-portal.cjs`, `Portal/configuracao.json`, rotas/atalhos Next e o único `netlify.toml` para incluir Engenharia e Roadmap estáticos. Corrigir CSP e referências absolutas, se necessário.
4. Atualizar `render.yaml`, scripts de setup, seed, validação, `AGENTS.md`, README e guias de deploy. Remover a dependência do serviço Engenharia e da porta 3004; preservar o modo local via Live Server.
5. Executar testes e build Next.js; publicar no único Netlify existente e validar os acessos.
6. Somente após homologar, desativar o serviço Engenharia antigo no Render e remover código de servidor obsoleto. Não excluir outros serviços, banco ou histórico. Não contratar planos pagos.

## 7. Critérios de aceite

- [ ] Index público e cinco cartões funcionando em navegador anônimo.
- [ ] Projeto 11 e Roadmap carregam conteúdo autorizado sem senha e sem tela vazia, inclusive com Supabase indisponível.
- [ ] Todos os módulos, abas, importações, exportações e backups previstos funcionam.
- [ ] Alteração autorizada persiste entre navegadores; conflito de revisão não sobrescreve dados; anônimo não grava nem lê dados reservados.
- [ ] Front comercial mantém Splash → Boas-vindas → Entrar → Home; Back-end e Mock funcionam.
- [ ] Um Netlify e dois serviços Render; nenhuma dependência ativa da antiga API Engenharia.

**Instrução ao Codex:** executar somente esta correção, reaproveitando o código e os serviços existentes. Não redesenhar interfaces nem criar mecanismos paralelos. Registrar testes, falhas reais e pendências no Roadmap; marcar concluído somente após evidência. Relatório final curto, com arquivos alterados, testes, URLs e pendências.
