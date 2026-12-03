# AJ-DEPLOY-001 — Plano de publicação
**Atualização Fase 04:** a execução e a política de acesso vigentes estão em [AJ-DEPLOY-004](DEPLOY_EXECUCAO.md). Este documento é o índice do plano; não há configuração de autenticação paralela.

| Plataforma | Serviços |
|---|---|
| Netlify | Um único projeto novo: index HTML, Roadmap estático e Front Next.js; atalhos para Render |
| Render | Back Express, Mock Node e Engenharia Next.js |
| Supabase | Persistência de JSONB e conta administrativa das ferramentas |

Portal abre direto em `/`. Front inicia no Splash em `/app` e preserva login Cliente/Advogado. Mock mostra resumos públicos; Engenharia e Roadmap mostram fontes aprovadas. Modo edição usa uma conta administrativa existente, sem Basic ou token digitado. Supabase remoto não substitui MongoDB comercial futuro. Local segue sem necessidade de contas externas. Manter Render, Supabase e GitHub existentes; criar um único projeto novo no Netlify, sem contratação não autorizada. Verificar cotas reais nos painéis.

Procedimento incremental, variáveis, testes, segurança e rollback: [DEPLOY_EXECUCAO.md](DEPLOY_EXECUCAO.md), [Supabase](../supabase/README.md). Os manifestos `netlify.toml` (único) e `render.yaml` são as configurações executáveis. Não publicar automaticamente sem autorização e homologação.
