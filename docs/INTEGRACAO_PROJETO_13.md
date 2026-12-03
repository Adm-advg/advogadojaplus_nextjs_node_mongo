# Integração do painel central — Projeto 13

## Decisão
O index central substitui o Portal. Fontes em `projeto_13/`, não dentro da aplicação comercial. A rota `/` já usada pelo Portal passa a entregar seu HTML pelo Next existente. O Front (`/app`) e o dashboard Mock abrem em iframes independentes na área central; alternar menus não recria os frames. Back permanece sem item de menu. Não há nova aplicação nem novo serviço. Removidos `Portal/`, `Roadmap/`, `advogadoja-engenharia/` e seus mecanismos de build/seed; preservadas as migrations históricas e os três projetos comerciais. A política de frame é alterada apenas para `/painel` no Mock e aceita origens explícitas. Em homologação, configure a origem real do site em `MOCK_PANEL_FRAME_ORIGINS` caso seja diferente do endereço de exemplo. A autenticação administrativa e a persistência Mock/Supabase continuam inalteradas.

## Dados
Todos os módulos 1–8 e JSONs do Projeto 13 foram comparados byte a byte ao ZIP anterior. O estúdio não usa Supabase. Cada módulo mantém suas opções originais de edição e persistência local. Exporte os JSONs e substitua em `projeto_13/dados/`; reinicie/recompile para republicar. A fonte publicada é acessível a quem tenha acesso ao site; revise a proteção do site e os dados antes de publicar. Nenhum dado remoto foi alterado. Não houve deploy.

## Testes efetivamente executados
- 12 testes unitários Mock (incluindo dois testes de CSP/allowlist), 5 testes Back: passaram.
- check-next-architecture: 16 rotas Cliente e arquitetura preservadas.
- check-deploy: build estático local e online sem Supabase, origens e JSONs preservados.
- Sintaxe JS dos motores e do novo código.
- Chromium, DOM em memória: dez destinos em frames separados, alternância exclusiva e manutenção do destino do Mock.
- Seed Supabase em modo simulação apenas, sem chamadas remotas.

## Limites
O Chromium bloqueou HTTP local (`ERR_BLOCKED_BY_ADMINISTRATOR`). As dependências npm do Next não estão no cache (`ENOTCACHED` no npm ci offline), portanto não foi executado o build completo, typecheck nem a jornada integrada dos servidores reais. Verificar em ambiente local e no site publicado o login do Mock dentro do iframe, a navegação comercial, os módulos e a persistência. Não declarar homologação concluída.
