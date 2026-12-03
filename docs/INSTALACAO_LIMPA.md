# Instalação limpa — pacote canônico da Fase 04

Este pacote deve ser extraído em uma pasta nova e vazia, **não sobreposto** a um checkout anterior. A pasta interna contém as quatro aplicações e o Roadmap. O pacote substitui a entrega incompleta do ZIP (2): foram identificados 41 arquivos com conteúdo desatualizado em relação à base corrigida. Não há arquivos ativos do interpretador antigo da Área Cliente ou AuthHeader antigo. As referências HTML documentais e a Engenharia independente são intencionais.

## Preparação

- Pare os servidores da versão anterior. Preserve a pasta anterior até homologar a nova versão. Se houver dados locais importantes, preserve os `.env`, runtime do Mock, JSONs da Engenharia, Roadmap exportado e o histórico Git em backup separado. Não copie código antigo para a pasta nova.
- Abra a pasta interna `AdvogadoJa_Plus` no VS Code. Node.js 20 ou 22 e npm são pré-requisitos; não é necessário reinstalar o Node já existente.
- Os quatro `package-lock.json` são distribuídos; não os regenere sem necessidade. Execute na raiz, em PowerShell:

```powershell
node scripts/check-next-architecture.cjs
node scripts/setup-local.cjs
npm --prefix advogadoja-mock ci
npm --prefix advogadoja-backend ci
npm --prefix advogadoja-frontend ci
npm --prefix advogadoja-engenharia ci
```

O setup cria configurações locais do ambiente simulado com tokens sincronizados. Se falhar, interrompa e corrija a causa antes de continuar. Não publique os arquivos de ambiente.

## Validação antes de iniciar

```powershell
npm --prefix advogadoja-mock test
npm --prefix advogadoja-backend test
npm --prefix advogadoja-engenharia test
npm --prefix advogadoja-frontend run typecheck
npm --prefix advogadoja-frontend run lint
npm --prefix advogadoja-frontend run build
npm --prefix advogadoja-engenharia run typecheck
npm --prefix advogadoja-engenharia run build
```

## Iniciar em terminais separados

1. Mock: `npm --prefix advogadoja-mock run dev` — porta 3003; conferir `/health`.
2. Back-end: `npm --prefix advogadoja-backend run dev` — porta 3002; conferir `/health`.
3. Front-end: `npm --prefix advogadoja-frontend run dev -- --hostname 127.0.0.1` — abrir http://localhost:3000 (index) e http://localhost:3000/app (Splash).
4. Engenharia: `npm --prefix advogadoja-engenharia run dev` — http://127.0.0.1:3004.
5. Roadmap: abrir http://localhost:3000/roadmap ou `Roadmap/index.html` via Live Server. Portal também disponível via Live Server em `Portal/index.html`.

Use `cliente@example.test` / `Teste@12345` para homologar a Área Cliente. Use dados fictícios apenas. As integrações externas continuam simuladas. Não faça push nem inicialize outro Git sem definir o procedimento de integração ao repositório existente.

## Verificação do pacote

- Back-end: 5 testes aprovados.
- Mock: 10 testes aprovados.
- Engenharia: 2 testes aprovados.
- Verificação estrutural Next: 16 rotas Cliente, layout, Provider, guard, ausência dos caminhos obsoletos.
- 100 arquivos TS/TSX de Front e Engenharia: transpilação sintática e resolução estática de imports locais sem erros (excluindo declarações `.d.ts`).
- Sintaxe JS/CJS de Back, Mock e scripts: sem erros.
- Instalação offline do Front não concluiu por pacote npm ausente no cache (ENOTCACHED). Typecheck completo, build, execução HTTP e fidelidade visual ainda dependem de validação local. Não declarar homologado antes dessas verificações.
