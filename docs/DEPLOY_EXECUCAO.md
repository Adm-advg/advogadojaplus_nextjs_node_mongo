# Publicação — painel central Projeto 13

O único site Netlify existente continua com base `advogadoja-frontend` e `npm run build`. O prebuild `scripts/build-central.cjs` copia os módulos estáticos e dados de `projeto_13/` para `public/projeto_13/` e gera o HTML da raiz. Não move o código-fonte do painel para o Front comercial; `/app` e `/api` permanecem intactos. O Back e Mock mantêm os serviços Render existentes. Não há serviço adicional nem Supabase no Projeto 13.

## Configuração
- Local: `node scripts/setup-local.cjs` e os três comandos do README. Painel em `http://localhost:3000`, Mock em `http://localhost:3003/painel/`. Para Live Server separado, acrescente a origem exata ao `MOCK_PANEL_FRAME_ORIGINS` local.
- Online: `AJ_DEPLOY_MODE=homologacao` e as variáveis já existentes de proxy comercial (`AJ_BACKEND_URL`, `AJ_FRONT_ORIGIN`, `AJ_PROXY_TOKEN`). Se o Mock tiver URL diferente da original, defina `AJ_MOCK_PANEL_URL=https://host/painel/` no build/runtime do Front. No Mock, `MOCK_PANEL_FRAME_ORIGINS` deve listar a origem HTTPS exata do site Netlify (sem barra final). O manifesto usa o endereço conhecido `https://advogadoja-front-hml.netlify.app`; ajuste se seu site real for outro. Nenhum curinga. A CSP das demais rotas permanece `frame-ancestors 'none'`.
- Supabase: mantenha as variáveis do Mock/Back já existentes. `node scripts/seed-supabase.cjs` apenas simula seed do Mock; `--apply` inicia documentos ausentes, nunca substitui. Nenhuma exclusão de documentos remotos foi executada. Migrações antigas são histórico; não reexecute publicação do Roadmap/Engenharia.
- O site estático serve os JSONs a quem puder acessar o site. Revise os dados e a proteção de acesso do site antes de publicar; a persistência local não é controle de acesso. Não inclua dados pessoais reais, tokens ou segredos.

## Atualizar JSON
Edite `projeto_13/dados/modulo_N/` ou exporte do módulo e substitua seu arquivo correspondente. Reinicie o dev server ou rode novo build para copiar ao diretório publicado. Alterações locais dos módulos que oferecem persistência ficam no navegador/origem, não no servidor. Módulo 1: revisão/exportação conforme motor original; módulo 2: decisões locais; demais: persistência conforme cada motor. Exporte backups antes de trocar navegador ou origem.

## Homologar
Verifique painel, Front incorporado e navegação comercial, Mock incorporado (login administrativo online e operações de teste), oito módulos, exportações e recarga. Back continua acessível em /health, sem item no menu. Não publique até conferir as permissões e os dados. Documentos de fases anteriores são referências históricas.
