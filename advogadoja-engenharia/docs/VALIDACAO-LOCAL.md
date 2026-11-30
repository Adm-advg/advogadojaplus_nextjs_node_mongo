# Instalação e validação local no Windows

A Central roda em [127.0.0.1:3004](http://127.0.0.1:3004). Nesta execução foram usados Node 24.22.3, npm 11.19.1 e Next.js 14.2.35. O servidor escuta apenas no loopback. O modo de desenvolvimento usa os seis JSONs em `dados/` e salva as revisões anteriores em `backups/`.

## Preparação e alterações

- Criado `.env.local` a partir de `.env.example`. Executado `npm install` para instalar o catálogo de `package.json` e gerar `package-lock.json`. Em uma nova instalação, use `npm ci`.
- O Next ajustou `tsconfig.json` para incluir `allowJs` e `isolatedModules` e gerenciou `next-env.d.ts`.
- Em `src/app/lib/persistencia/store.cjs`, a validação de importações de documentação passou a aplicar os campos de seção e visual já exigidos pelo editor legado. Na cópia de teste, a API aceitava uma seção sem conteúdo e a leitura no navegador falhava em `split`. O teste novo em `test/documentacao.test.cjs` cobre subseções inválidas e a compatibilidade com o documento original.
- Em `.eslintrc.json`, a extensão de declaração CommonJS `.d.cts` passou a usar o parser TypeScript já instalado. O lint anteriormente tratava as declarações como JavaScript.
- O README aponta para este registro. Arquivos de execução e provas locais ficaram em `.cache/`, ignorado pelo Git. Nenhum motor legado foi reescrito. As somas SHA-256 dos seis JSONs em `dados/` conferiram antes e depois dos testes. As outras três aplicações não receberam alterações.

## Verificações executadas

| Área | Resultado |
|---|---|
| Compilação | `npm test` com dois testes aprovados, `npm run typecheck`, `npm run build` e `npm run lint` aprovados. |
| Navegação | Abertura da raiz no Chrome, carregamento do iframe e do diagrama inicial, seleção dos cinco grupos e dos oito módulos folha. Os quatro submenus de Dados apresentaram diagrama, tabelas e relações, telas e dados e SQL/NoSQL. |
| Telas e Jornadas | Seleção das 21 telas no submenu, abertura do visualizador e das duas vistas de jornadas, lista e apresentação. |
| Contratos | Seleção dos 15 itens do catálogo, incluindo documentos e árvore. O teste final esperou o carregamento dos visualizadores. |
| Documentação e requisitos | Abertura do documento e do formulário de edição. Na cópia, criação de seção, importação parcial de uma subseção e download do JSON pelo botão do editor. Comparados o download e o arquivo lido via API. As seções anteriores foram preservadas. No módulo de requisitos, abertura de duas categorias. |
| Exportação | Comparação das seis fontes individuais com seus JSONs em disco e conferência das seis revisões na exportação consolidada. |
| Persistência | Importação por HTTP na cópia, leitura física, rejeição de estrutura inválida e de revisão desatualizada, leitura após encerrar e reiniciar o servidor, listagem e restauração de backup. A restauração preservou a versão substituída em um segundo backup. Uma falha simulada no diretório de backup preservou a revisão em disco. |
| Ambiente definitivo | `next dev -H 127.0.0.1 -p 3004`, HTTP 200 na raiz e navegação repetida com os dados canônicos. O único erro de requisição observado nessa passagem foi o ícone opcional `/favicon.ico` (404). |

Os testes de escrita usaram exclusivamente `.cache/validacao/`. Os servidores de validação foram finalizados antes de iniciar o ambiente definitivo. A verificação dos contratos e jornadas cobriu a navegação e a visualização. O transporte de contexto e as expressões `and`, `filterBy`, `merge` e `upsert` das sete telas novas continuam com a homologação descrita como pendente em AJ-ENG-001. Não houve migração de rascunhos de outra origem nem verificação exaustiva de cada interação comercial simulada.

## Operação e recuperação

Nesta inicialização o processo principal do Next tem PID 3432 e o processo que escuta na porta tem PID 3024. As saídas estão em `.cache/central.out.log` e `.cache/central.err.log`. Para consultar os processos e parar somente esta instância, confira os PIDs atuais no PowerShell. Eles podem mudar a cada reinício.

```powershell
Get-NetTCPConnection -LocalPort 3004 -State Listen
Get-CimInstance Win32_Process -Filter "ProcessId=3432" | Select-Object ProcessId,CommandLine
# Com o PID da Central confirmado, encerre sua árvore
taskkill /PID 3432 /T
# Para reiniciar, na pasta advogadoja-engenharia
npm run dev
```

Para recuperar conteúdo editado, use **Backups** no cabeçalho, selecione a fonte e confirme a revisão desejada. Em conflito, exporte primeiro o conteúdo em memória. Para retirar a Central do ambiente, basta encerrar seu processo. Conserve `dados/` e `backups/` para preservar o trabalho local.

## Correção de abertura da Central

A página inicial passou a verificar se o iframe já terminou de carregar quando o React conecta o evento de carga. Isso evita manter o aviso sobre a interface pronta. O ícone da aplicação reutiliza o símbolo local do AdvogadoJá. Alterações em src/app/page.tsx e src/app/icon.svg.
