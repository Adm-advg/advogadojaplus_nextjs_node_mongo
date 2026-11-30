# advogadoja-frontend

A execução integrada está no [README da raiz](../README.md). Siga [AGENTS.md](../AGENTS.md). O modo padrão é local com Mock; não use as instruções históricas de Atlas/SMTP.

Documentação histórica: [README anterior](docs/README_HISTORICO.md).


## Área Cliente
Layout nativo do App Router em `src/app/cliente/layout.tsx` com `ClientAreaProvider`, `ClientPageLayout`, proteção por perfil e menu compartilhado. Rotas em `src/app/utils/routes.ts`. As páginas usam TSX explícito, sem motor de interpretação de referências. Leia `../docs/AJ-NEXT-001.md`.
