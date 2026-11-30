# Atualização sobre o checkout local do GitHub — Fase 02 revisada

O pacote contém a árvore de código completa das quatro aplicações e Roadmap. Não é um instalador, não inclui dependências, não inclui diretório `.git`, segredos ativos nem runtime do Mock. Os lockfiles e versões de dependências são os mesmos da entrega anterior.

## Procedimento (Windows / PowerShell)

1. Pare os processos locais das aplicações que serão atualizadas, usando os seus próprios terminais. Na raiz do seu checkout, execute `git status --short` e preserve/compare suas alterações locais. Faça um backup do código, dos `.env` ativos, `advogadoja-mock/dados/runtime/`, dados editados da Engenharia e JSON exportado do Roadmap. Não envie backups/segredos ao Git.
2. Extraia o ZIP em uma pasta temporária. Copie **o conteúdo da pasta interna** `advogadojaplus_react_node_mongo-main` para a raiz já existente do seu checkout, e não a pasta inteira dentro da raiz. A sobreposição substitui arquivos de código e seeds de mesmo nome. Revise conflitos antes de substituir seus arquivos modificados localmente.
3. Na raiz, execute a simulação de limpeza dos arquivos obsoletos:

```powershell
node scripts/limpar-legado-fase02.cjs
```

A lista inclui AuthHeader antigo da base GitHub e os artefatos do interpretador da primeira Fase 02, quando existirem. O script compara SHA-256 e não exclui arquivos que você modificou. Depois de conferir, execute:

```powershell
node scripts/limpar-legado-fase02.cjs --apply
node scripts/check-next-architecture.cjs
```

Se houver conflitos, examine-os com o Git. Não force a remoção de alterações locais sem revisão. O check estrutural falhará se restar algum dos arquivos obsoletos. Não há necessidade de apagar a pasta inteira do Front, `node_modules`, `.git`, `.env` ou o runtime.

4. Se os Node modules existentes estão compatíveis com os lockfiles, reutilize-os. Caso faltem dependências, instale apenas as previstas no respectivo package-lock.json. Não instale versões novas indiscriminadamente. Use o setup local apenas se precisar criar/conferir ENVs: ele preserva arquivos existentes. Se algum cache antigo do Next causar erro, pare o servidor e remova somente `advogadoja-frontend/.next`; o Next o recria.

```powershell
npm --prefix advogadoja-frontend run typecheck
npm --prefix advogadoja-frontend run lint
npm --prefix advogadoja-frontend run build
npm --prefix advogadoja-backend test
npm --prefix advogadoja-mock test
```

5. Inicie conforme o README: Mock (3003), Back (3002), Front (3000). Engenharia independente (3004), Roadmap via Live Server. Homologue os fluxos previstos em AJ-CLIENTE-001 e AJ-NEXT-001. Se o Roadmap usar dados antigos do navegador, exporte-os e importe a revisão de `Roadmap/documento.json` depois de reconciliar as alterações locais. Engenharia mantém seus dados rastreados no ZIP original: não sobrescreva JSONs que você tenha alterado localmente sem comparar.

6. Verifique `git status` e `git diff` antes de qualquer commit/push. Não envie `.env`, runtime, tokens, backups ou `node_modules`.

## Limites desta entrega

Não foi possível instalar as dependências do Next neste ambiente: ENOTCACHED e registro npm sem resolução DNS. Os testes Back (5) e Mock (10) passaram. Sintaxe e estrutura foram verificadas; build/typecheck real, validação HTTP e navegador devem ser executados no computador local. A refatoração reescreveu o conteúdo interno das páginas; a identidade compartilhada é canônica, mas o design completo precisa de comparação visual. O Mock e o Back continuam com suas limitações de fase anterior. Não há implantação nem migração para serviços reais.
