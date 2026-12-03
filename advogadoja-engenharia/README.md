# AdvogadoJá Plus — Central de Engenharia (Projeto 11)

Quarta aplicação independente. Next.js com workspace HTML original hospedado na mesma origem, preservando navegação e motores. Porta 3004. Não exige Back-end, Mock Server ou Atlas.

## Executar no Windows

Node.js 20 ou superior. Na raiz desta pasta:

```powershell
Copy-Item .env.example .env.local # somente se .env.local não existir
npm install
npm test
npm run typecheck
npm run build
npm run dev
```

Abra http://127.0.0.1:3004. Não execute o iniciar.bat original. As dependências npm são necessárias apenas para instalar/rodar Next. Use npm ci nas próximas instalações com lockfile.

## Dados e persistência

`dados/` contém os seis JSONs canônicos, copiados sem alterações do ZIP 8. O motor consulta a API e grava por fonte com revisão SHA-256, fila local, backup e substituição de arquivo. O botão Backups consulta e restaura revisões. Exportar fontes permite salvar dados em memória inclusive após conflito. Em conflito, exporte, compare e recarregue antes de nova importação. Não faça gravações simultâneas via Codex e painel; a revisão detecta conflitos conhecidos, mas não é lock entre processos. Operações envolvendo várias fontes não são transações atômicas.

Antes de abrir a nova origem, exporte as alterações não salvas no navegador do Projeto 11 antigo; elas não são migradas automaticamente. Não importe HTML ou JSON de fontes não confiáveis. Não exponha a aplicação à rede.

## Estado da migração

E1: Next.js hospeda todos os motores legados. E3: persistência física inicial implementada; validação estrutural básica, não validação semântica completa. Redesenho amplo do shell React, migração de módulos e homologação das sete telas novas ficam pendentes. Os catálogos locais dos contratos são preservados em public/workspace-legado/modulos. As referências históricas estão em legado/ e docs/.

## API local

GET /api/modulos, GET /api/dados/:id, PUT /api/dados/:id, POST /api/dados/:id/importar, GET /api/backups/:id, POST /api/backups/:id/restaurar, GET /api/exportar. Escritas exigem revisão esperada, Origin local e X-ENG-Write: 1. Exportação consolidada via API é JSON com manifesto de fontes e revisões.

Leia AGENTS.md e docs/AJ-ENG-001.md. A especificação normativa não é declaração de implementação integral.

## Validação local no Windows

Instalação, build, testes e verificação no navegador concluídos. Consulte o [registro de instalação e validação](docs/VALIDACAO-LOCAL.md) para resultados, correções, limites e comandos de operação.

## Homologação online — Fase 04
A entrada não exige HTTP Basic. As fontes aprovadas em aj_publication são legíveis sem login. O botão Modo edição usa a mesma conta administrativa Supabase das demais ferramentas, com sessão nesta origem. Gravações, histórico e restauração exigem membership. Local mantém escrita em disco via loopback. Consulte ../docs/DEPLOY_EXECUCAO.md.
