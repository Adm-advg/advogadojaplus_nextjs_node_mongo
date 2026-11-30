# AdvogadoJá Plus — Central de Engenharia

## Padrão de arquitetura, migração e evolução incremental

| Identificação | Valor |
|---|---|
| ID | AJ-ENG-001 |
| Versão | 1.0 |
| Status | Especificação proposta para implementação |
| Aplicação | advogadoja-engenharia (Projeto 11) |
| Porta local proposta | 3004 |
| Fonte de referência | projeto_11(8).zip |
| Escopo | Quarta aplicação independente do ecossistema |

## 01 — Finalidade e princípios

A Central de Engenharia é o ambiente de especificação, modelagem, documentação e planejamento do AdvogadoJá Plus. Não é o produto comercial, o servidor de regras de negócio nem o ambiente de dados fictícios. Sua finalidade é manter contratos e requisitos consultáveis, editáveis e exportáveis para orientar desenvolvedores e agentes de IA.

**ENG-001:** preservar integralmente o conteúdo, os IDs, as rotas, os estados, as funcionalidades, os estilos internos e os contratos existentes, salvo alteração explicitamente autorizada.

**ENG-002:** migrar incrementalmente para Next.js, preservando a execução dos módulos HTML/CSS/JS até que seus substitutos React sejam homologados. Não reescrever o Projeto 11 integralmente em uma única etapa.

**ENG-003:** operar de forma independente, sem conexão obrigatória com o front-end comercial, back-end comercial, Mock Server, MongoDB Atlas ou outras integrações externas. A troca entre aplicações é documental e não uma dependência de execução.

**ENG-004:** manter uma fonte de verdade por informação. Não criar cópias ativas concorrentes de contratos e documentos.

**ENG-005:** não transformar propostas, mocks, requisitos em análise ou referências legadas em decisões comerciais aprovadas.

## 02 — Ecossistema e limites

| Aplicação | Porta proposta | Responsabilidade |
|---|---:|---|
| advogadoja-frontend | 3000 | Experiência comercial |
| advogadoja-backend | 3002 | Regras de negócio e API comercial |
| advogadoja-mock | 3003 | Persistência e integrações simuladas |
| advogadoja-engenharia | 3004 | Especificação, contratos, documentação e modelagem |

```text
Central de Engenharia (independente)
         │
         └── Documentos / JSONs / exportações → desenvolvedor ou Codex
                                                │
                       Front-end → Back-end → Mock ou provedores reais
```

A Central pode estar desligada sem prejudicar as outras aplicações. Não importa usuários reais nem os registros runtime do Mock. As simulações que já existem no Projeto 11 são exemplos de contrato e apresentação, não registros transacionais do produto.

## 03 — Inventário da base existente

O ZIP examinado contém `index.html`, `estilo.css`, `motor.js`, `modulos.json`, `iniciar.bat`, `README.md`, `AGENTS.md`, `dados/`, `docs/`, `legado/` e `modulos/`.

O registro efetivo tem cinco grupos de primeiro nível. O grupo `data` contém quatro submódulos. O módulo inicial é `data`, com `diagrama_uml_er` como submódulo inicial. Os demais grupos são módulos ativos. Não existe descoberta automática de módulos por pasta.

| ID registrado | Nome | Fontes declaradas |
|---|---|---|
| data/diagrama_uml_er | Diagrama UML / ER | sql_nosql, telas_e_dados |
| data/tabelas | Tabelas | sql_nosql, telas_e_dados |
| data/telas_e_dados | Telas e dados | sql_nosql, telas_e_dados |
| data/sql_nosql | SQL / NoSQL | sql_nosql, telas_e_dados |
| editor_documentacao | Documentação | editor_documentacao |
| contratos_em_desenvolvimento | Contratos em desenvolvimento | Catálogo e documentos próprios; sem fonte declarada no registro |
| telas_e_jornadas | Telas e Jornadas | contrato_aplicacao, documentos_telas |
| analise_requisitos | Análise de Requisitos | analise_requisitos |

### 03.1 — Fontes principais

| Arquivo | Responsabilidade a preservar |
|---|---|
| dados/analise_requisitos.json | Requisitos, decisões, questões e histórico |
| dados/contrato_aplicacao.json | Contrato das páginas, componentes, estados, ações e rotas |
| dados/documentos_telas.json | Documentação associada às telas |
| dados/editor_documentacao.json | Seções e subseções da documentação editável |
| dados/sql_nosql.json | Modelagem de dados e relações propostas |
| dados/telas_e_dados.json | Mapeamento de telas, operações e dados |

Os catálogos e documentos locais dos módulos também devem ser inventariados. `legado/` e `docs/area_auxiliar/` são preservados; sua existência não os torna automaticamente fontes ativas. Não consolidar arquivos semelhantes sem verificar consumidores, identidade e finalidade.

### 03.2 — Limitações observadas

O motor atual lê arquivos por HTTP e persiste alterações no navegador. O arquivo `iniciar.bat` inicia um servidor Python na porta 8000. O `AGENTS.md` existente contém referências à organização anterior de sete módulos; o `modulos.json` atual prevalece para inventário e navegação.

Segundo `dados/LEIA-ME.md`, o contrato passou de 14 para 21 páginas e de três para quatro componentes, incorporando sete telas de profissionais e solicitações. A integração foi estática, não homologada no navegador. O status `available` não comprova implementação. O suporte a `and`, `filterBy`, `merge`, `upsert` e ao transporte de `data.request`, `data.requests`, `data.professional`, `data.plano` e `data.returnPage` permanece pendente. Preservar as decisões em aberto e o path registrado `/demo/cliente/profissionais/perfil-publico`.

## 04 — Arquitetura alvo

Next.js com App Router, React, TypeScript e Styled Components. A mesma aplicação fornece interface e Route Handlers para persistência em disco, usando runtime Node.js. Não criar um quinto servidor para isso.

A migração híbrida utiliza uma única navegação global. Na etapa inicial, o motor legado continua responsável por carregar seus módulos; o shell Next pode hospedá-lo em um iframe de mesma origem com protocolo de integração explícito. Não apresentar dois menus globais simultaneamente. Na etapa seguinte, um bridge permite selecionar o módulo, sincronizar navegação e operações e substituir gradualmente módulos por componentes React. Alternativamente, manter o shell legado integral na primeira entrega e ativar o novo shell apenas quando a integração estiver homologada. Não injetar scripts arbitrários de documentos importados no DOM React.

### 04.1 — Árvore proposta

```text
advogadoja-engenharia/
├── dados/                         # fontes canônicas, fora de public
│   ├── analise_requisitos.json
│   ├── contrato_aplicacao.json
│   ├── documentos_telas.json
│   ├── editor_documentacao.json
│   ├── sql_nosql.json
│   ├── telas_e_dados.json
│   └── LEIA-ME.md
├── backups/                       # revisões recuperáveis
├── docs/
│   ├── area_auxiliar/
│   └── arquitetura/
├── legado/                        # arquivo histórico preservado
├── public/
│   └── workspace-legado/
│       ├── index.html
│       ├── estilo.css
│       ├── motor.js
│       ├── modulos.json
│       └── modulos/               # HTML, CSS, JS e recursos necessários
├── src/app/
│   ├── @types/
│   ├── api/
│   │   ├── dados/[id]/route.ts
│   │   ├── dados/[id]/importar/route.ts
│   │   ├── modulos/route.ts
│   │   ├── backups/[id]/route.ts
│   │   ├── backups/[id]/restaurar/route.ts
│   │   └── exportar/route.ts
│   ├── components/
│   │   ├── Shell/
│   │   └── LegacyBridge/
│   ├── hooks/
│   ├── lib/
│   │   └── persistencia/          # acesso exclusivo no servidor
│   ├── services/
│   ├── store/
│   │   ├── Context.ts
│   │   └── Provider.tsx
│   ├── styles/
│   │   ├── theme.ts
│   │   └── global.ts
│   ├── utils/
│   ├── requisitos/
│   ├── telas-e-jornadas/
│   ├── modelagem/
│   ├── contratos/
│   ├── documentacao/
│   ├── layout.tsx
│   ├── Loading.tsx
│   ├── error.tsx
│   └── page.tsx
├── test/
├── .env.example
├── .gitignore
├── next.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── AGENTS.md
└── README.md
```

A árvore é um alvo incremental, não obrigação de criar arquivos vazios ou páginas duplicadas. O `modulos.json` terá uma única localização canônica na fase híbrida. Os caminhos físicos dos módulos legados devem manter sua hierarquia e referências relativas. Arquivos JSON locais dos módulos podem continuar como recursos de leitura quando forem exclusivamente estáticos; qualquer fonte editável deve ser inventariada e persistida pela API, fora de `public`.

## 05 — Catálogo técnico

| Solução | Uso |
|---|---|
| Next.js, React, React DOM, TypeScript | Base |
| Styled Components | Único sistema de estilo para componentes React novos |
| Axios | Comunicação com API interna, conforme padrão AJ-ARQ |
| React Context API | Estado compartilhado, nativo |
| react-error-boundary | Limites de falha de componentes quando necessário; combinar com error.tsx sem duplicar responsabilidade |
| ESLint e Prettier | Qualidade e formatação |
| Loading.tsx próprio | Única apresentação de carregamento; loading.tsx pode reutilizá-lo |
| Node fs/promises, path, crypto | Persistência, caminhos, revisões; recursos nativos |
| SweetAlert2, React Modal, React Icons | Condicionais, somente se recurso necessário |
| Bibliotecas dos módulos legados | Preservar quando efetivamente utilizadas; inventariar dependências externas e recursos offline |

Não instalar Mongoose, JWT comercial, Nodemailer, SDK do Google Maps, Azure Blob Storage, Tailwind ou React Loading para a Central sem uma necessidade nova aprovada. Não introduzir Redux/Zustand em paralelo ao Context. Fixar versões compatíveis e gerar lockfile ao implementar; este documento não escolhe versões específicas.

## 06 — Interface e experiência de uso

- Um menu lateral colapsável, com grupos e submenus expansíveis, ordem orientada por `modulos.json` e identificação do módulo ativo.
- Cabeçalho compacto com breadcrumb, nome do módulo, situação de salvamento e ações pertinentes.
- Área de trabalho fluida, com espaço para diagramas, editores e prévias mobile, sem impor dimensões comerciais ao workspace.
- Ações de importar, exportar, editar, salvar, filtrar e desfazer permanecem acessíveis no contexto correto.
- Visão geral com indicadores calculados a partir das fontes existentes, sem números fixos ou status inventados.
- Estados de carregamento, erro, vazio, alteração não salva, conflito e salvamento concluído claramente distintos.
- Identidade visual alinhada ao AdvogadoJá Plus; o redesenho inicial limita-se ao shell e não altera o design das telas especificadas.

A página inicial pode evoluir para uma visão geral, mas a alteração do módulo inicial legado exige validação explícita. Preservar a possibilidade de abrir diretamente a área de trabalho original.

## 07 — Contrato de integração dos módulos

O contrato atual usa `registrarModulo(id, api)` e o ciclo `iniciar(ctx)`, `atualizar(ctx)` e `destruir()`. O bridge deve manter compatibilidade com esse contrato até a migração de cada módulo.

| Elemento | Responsabilidade |
|---|---|
| ctx.modulo | Registro ativo |
| ctx.container | Área de montagem |
| ctx.css | CSS do módulo |
| ctx.submenu | Área contextual, quando disponível |
| ctx.dados | Cópias das fontes declaradas |
| ctx.servicos.obterDados(id) | Consultar fonte em memória |
| ctx.servicos.atualizarDados(id,obj) | Atualizar a fonte, com integração de persistência |
| ctx.servicos.exportarJSON(id) | Exportar JSON |
| ctx.servicos.navegar(idOuRota) | Navegação entre módulos registrados |
| ctx.servicos.abrirModal(titulo,corpo) | Modal global quando apropriado |
| ctx.servicos.notificar(texto) | Feedback do workspace |

Não alterar silenciosamente a semântica síncrona de consumidores existentes. Se a gravação física for assíncrona, criar fila/adaptador de persistência com status e confirmação, ou migrar explicitamente os pontos de chamada para `await`. Não anunciar sucesso antes da resposta da API. `destruir()` deve remover listeners, timers, estilos e tarefas pendentes; o bridge deve impedir que callbacks antigos alterem o módulo ativo.

Preservar opções de registro: `submenu`, `dadosIsolados`, `acoesProprias`, `estiloIsolado`, `rota`, `ordem`, `ativo`, `submodulos` e `moduloInicial`. Respeitar isolamento CSS e de dados independentemente. Em iframe, validar origem, janela emissora e formato de mensagens; não aceitar comandos genéricos de execução de código.

## 08 — Persistência física e fontes de verdade

**ENG-006:** os JSONs físicos são a fonte canônica. `localStorage` pode manter preferências ou rascunhos explicitamente identificados, não uma segunda fonte silenciosa.

### 08.1 — Fluxo de gravação

```text
Editor → validação preliminar → API → validação de esquema e revisão
       → backup do conteúdo anterior → arquivo temporário → substituição atômica
       → retorno da nova revisão → atualização da interface
```

A API deve usar uma lista fechada de IDs e caminhos, impedir path traversal e escapes por symlink, limitar payloads e operar exclusivamente dentro das pastas autorizadas. Serializar escritas por fonte em execução local de processo único; para múltiplos processos exigir mecanismo de lock apropriado. Usar temporário no mesmo volume, tratar erros de rename no Windows e preservar o original em caso de falha. Nunca truncar o arquivo ativo antes da validação.

Cada leitura retorna uma revisão opaca (por exemplo, hash SHA-256 do conteúdo). Escritas exigem a revisão esperada; se outro editor ou Codex modificou o arquivo, retornar conflito e oferecer recarregar/comparar/mesclar explicitamente. Recalcular revisão a partir do disco, não apenas do cache. Não sobrescrever alterações concorrentes.

### 08.2 — Migração de dados do navegador

O navegador pode conter alterações não exportadas. Antes de trocar de origem/porta, exportar os dados pela interface antiga. A nova origem não tem acesso automático ao localStorage anterior. Comparar os arquivos exportados com as fontes do ZIP; apresentar diferenças e pedir decisão quando houver conflito. Importar somente após backup e validação. Nunca descartar rascunhos automaticamente.

### 08.3 — Contrato interno proposto

| Método | Caminho | Finalidade |
|---|---|---|
| GET | /api/modulos | Registro de navegação |
| GET | /api/dados/:id | Fonte e revisão |
| PUT | /api/dados/:id | Atualização validada da fonte |
| POST | /api/dados/:id/importar | Importação validada e controlada |
| GET | /api/backups/:id | Listagem de revisões |
| POST | /api/backups/:id/restaurar | Restaurar revisão com confirmação |
| GET | /api/exportar | Exportação de fontes autorizadas |

Exemplo de escrita: `{ "revisaoEsperada": "sha256:...", "dados": {...} }`. Sucesso retorna `{ "id": "editor_documentacao", "revisao": "sha256:..." }`. Erros estruturados incluem código, mensagem e detalhes seguros. Usar 400 para entrada inválida, 404 para fonte desconhecida, 409 para conflito, 413 para limite de tamanho e 500 para falha de persistência. Esses endpoints são propostas para a implementação, não APIs existentes no ZIP.

## 09 — Importação, exportação e backups

Importação por fonte, seção, subseção ou conjunto deve respeitar o esquema de cada documento. IDs estáveis independem da ordem de exibição. Inserir acima/abaixo não renumera IDs existentes. Alterar seção não substitui o documento inteiro. Detectar IDs duplicados, referências inexistentes e alterações incompatíveis.

Oferecer prévia da diferença e distinguir adicionar, atualizar, mesclar e substituir. Substituição integral é operação explícita e confirmada. Para alterações que afetam várias fontes, validar o conjunto antes de escrever; implementar journal/rollback recuperável ou não declarar atomicidade entre múltiplos arquivos. Backups identificados por fonte, revisão e data devem permitir restauração sem apagar a versão atual. Definir política de retenção antes de automatizar exclusão.

Exportação individual mantém o formato nativo. Exportação consolidada inclui manifesto de arquivos, revisões, data e dependências. Não incluir segredos, arquivos runtime comerciais, cache ou dados de usuário. A exportação para IA deve permitir seleção de módulos e respeitar os contratos originais.

## 10 — Evolução por módulo e por tela

Para cada incremento, seguir a sequência:

1. Identificar objetivo, fonte de entrada, IDs, telas e módulos afetados.
2. Ler `modulos.json`, motores envolvidos, contratos JSON e instruções existentes.
3. Classificar impacto: criar, atualizar, reutilizar, não aplicável ou pendente.
4. Identificar fonte canônica, referências cruzadas, componentes, estados, dados e regras.
5. Verificar se o motor suporta os comportamentos requeridos; se não, documentar a extensão separadamente.
6. Validar esquema, referências, compatibilidade e preservação dos registros anteriores.
7. Aplicar a menor alteração necessária com backup e revisão.
8. Testar navegação, importação/exportação, persistência e funcionalidades afetadas.
9. Registrar resultado, pendências e instruções para implementação comercial.

Uma tela nova não implica um novo módulo de engenharia. Ela normalmente amplia contratos, documentos e jornadas existentes. Um módulo novo só é criado quando representa uma responsabilidade distinta que não cabe nos existentes.

### 10.1 — Adição de módulo legado

Criar `modulos/<id>/index.html`, `estilo.css`, `motor.js`, ou respeitar a hierarquia do grupo. Registrar explicitamente em `modulos.json`, declarando fontes, ordem, rota e opções necessárias. Não duplicar navegação global. Preservar controles internos. Se precisar de uma nova fonte, cadastrar no catálogo autorizado da API e definir esquema e backup.

### 10.2 — Adição de módulo React

Criar rota ou componente conforme responsabilidade, estilos em `styles/`, serviços em `services/`, tipos em `@types/` e hooks compartilhados em `hooks/`. O registro de módulos deve reconhecer qual implementação está ativa. Durante a migração, a alternativa legado serve a comparação e rollback, não a edição concorrente da mesma fonte. Remover a versão antiga da navegação somente após equivalência homologada.

### 10.3 — Exemplo: Home Cliente

Registrar a tela e seus estados no contrato existente, atualizar documentos associados, jornadas, requisitos e mapeamento de dados somente quando aplicável. Não criar banco comercial na Central. Exportar o pacote de contexto para desenvolvimento; front-end, back-end e Mock serão alterados em tarefas próprias. A conclusão da especificação não significa que a Home esteja implementada.

### 10.4 — Exemplo: profissionais e solicitações

Primeiro preservar as sete páginas já integradas. Testar continuidade da seleção de profissional, transporte de contexto, filtros e transições. Implementar suporte a expressões com interpretador de operações permitidas, sem `eval` ou execução de strings arbitrárias. Regras de negócio pendentes continuam pendentes. `reviewed` deriva de `request_reviews`; `none` não é status persistido, conforme nota de integração. Não promover tabelas candidatas a modelos comerciais reais automaticamente.

## 11 — Fases de migração

| Fase | Entrega | Condição para avançar |
|---|---|---|
| E0 | Inventário, backup, baseline e exportação de rascunhos | Fontes e comportamento documentados |
| E1 | Next.js independente hospedando workspace legado | Todos os módulos acessíveis, sem perdas |
| E2 | Shell híbrido e bridge | Navegação única, comandos e submenus preservados |
| E3 | API de persistência, revisões e backups | Escrita física, conflito e recuperação comprovados |
| E4 | Migração seletiva de módulos React | Equivalência funcional e visual por módulo |
| E5 | Expansão de funcionalidades | Requisitos aprovados e testes de regressão |

E1 pode usar inicialmente o shell legado completo. E2 só substitui a navegação quando o bridge estiver comprovado. E3 não depende de reescrever todos os motores. Manter rollback para cada etapa; nenhuma migração pode eliminar o ZIP original ou o arquivo histórico.

## 12 — Execução local e segurança

Proposta de comandos após implementação, a partir de `advogadoja-engenharia/`:

```powershell
Copy-Item .env.example .env.local
npm install
npm run dev
```

O script `dev` deverá iniciar Next.js em `127.0.0.1:3004` (por exemplo, `next dev -H 127.0.0.1 -p 3004`). Definir também `build`, `start`, `lint` e `test` compatíveis com as versões escolhidas. A versão mínima do Node deve constar em `engines` e no README. Usar `npm ci` quando houver lockfile válido. Não sobrescrever ENVs locais já existentes.

```dotenv
ENGINEERING_DATA_DIR=./dados
ENGINEERING_BACKUP_DIR=./backups
```

Os valores acima são exemplos de configuração exclusiva do servidor. Resolver caminhos a partir da raiz controlada da aplicação. Não usar `NEXT_PUBLIC_` para caminhos privados ou segredos. Não exigir `DATA_URL`, `AUTH_JWT`, `MOCK_INTERNAL_TOKEN` ou credenciais comerciais.

Restringir servidor e API ao ambiente local; verificar Host/Origin de operações mutáveis e rejeitar origens externas. Não habilitar CORS aberto. Se houver acesso por rede, exigir projeto de autenticação e autorização próprio antes de expor. Sanitizar conteúdo importado; prévias de HTML precisam de isolamento e não devem executar scripts não confiáveis. Não usar exportação estática do Next para a API de gravação.

## 13 — Critérios de aceitação e regressão

| ID | Verificação |
|---|---|
| CA-01 | Central inicia isoladamente na porta configurada, sem as outras três aplicações |
| CA-02 | Seis fontes principais preservadas e parseáveis |
| CA-03 | IDs, estados, componentes e rotas originais preservados |
| CA-04 | Cinco grupos e oito módulos folha registrados acessíveis |
| CA-05 | Submenus, filtros e comandos contextuais não perdidos |
| CA-06 | Diagramas e tabelas mantém dados e relações anteriores |
| CA-07 | Visualização de telas e jornadas preservada |
| CA-08 | Editor permite adicionar e atualizar seção/subseção sem substituir o restante |
| CA-09 | Importação inválida não modifica a fonte |
| CA-10 | Exportação individual e consolidada mantém formatos |
| CA-11 | Salvamento atualiza arquivo físico e permanece após reinício |
| CA-12 | Conflito de revisão não sobrescreve outra edição |
| CA-13 | Backup anterior pode ser restaurado |
| CA-14 | Falha de escrita preserva conteúdo anterior e informa erro |
| CA-15 | API rejeita caminhos não autorizados e origens externas |
| CA-16 | Nenhuma dependência operacional com Mock ou API comercial |
| CA-17 | CSS de módulo não interfere em outros módulos ou no shell |
| CA-18 | Ciclo de vida não deixa listeners ou timers antigos ativos |
| CA-19 | Rascunhos antigos são inventariados antes da mudança de origem |
| CA-20 | Expressões e transporte de contexto das sete telas são testados antes de homologação |
| CA-21 | Regras pendentes não são marcadas como aprovadas automaticamente |
| CA-22 | Build, testes automatizados e teste real de navegador registrados separadamente |

Testes de contrato devem comparar IDs, referências e conteúdo antes/depois. Testes de persistência devem usar diretório temporário, nunca os dados ativos. Testes de navegador devem verificar cada módulo, navegação direta, recarregamento, importação, edição, exportação e visualização. Registrar o que não foi executado. Capturas de baseline visual servem à comparação, não substituem validação funcional.

## 14 — Roadmap de expansão

Possibilidades futuras, ainda não implementadas nem aprovadas em detalhe:

- Padrões de desenvolvimento: catálogo AJ-ARQ, AJ-CRI, AJ-MOCK e AJ-ENG.
- Controle de implementação: planejado, em desenvolvimento, implementado, testado; exigir evidências.
- Catálogo de componentes: headers, menus, layouts e modais.
- Catálogo de APIs: contratos comerciais sem chamadas operacionais obrigatórias.
- Catálogo de mocks: especificações de dados e cenários, não o banco runtime do Mock.
- Histórico de decisões: ID, contexto, alternativas, decisão e status.
- Exportação seletiva para Codex: contexto, arquivos, dependências e critérios de aceitação.

## 15 — Instruções normativas para agentes e Codex

Antes de implementar, ler este documento, `AGENTS.md` original, `modulos.json`, `dados/LEIA-ME.md`, fontes relevantes e os documentos AJ-ARQ-001, AJ-CRI-001 e AJ-MOCK-001. Atualizar instruções antigas somente nos pontos em que a migração efetivamente muda a arquitetura. Em conflito, registrar a divergência e preservar o comportamento existente até decisão explícita.

Não alterar o front-end comercial, back-end ou Mock para instalar esta quarta aplicação. Não mover regras comerciais para a API interna de engenharia. Não substituir os motores por versões simplificadas. Não inventar dados, ações ou destinos. Não excluir `legado/`. Não afirmar que o projeto está pronto sem teste.

Cada entrega deve informar: arquivos criados/alterados/reutilizados, fontes afetadas, diferenças de comportamento, comandos executados, testes aprovados/falhos, pendências, estratégia de rollback e decisões tomadas sem orientação explícita.

## 16 — Relação documental e governança

| Documento | Responsabilidade |
|---|---|
| AJ-ARQ-001 | Arquitetura e padrões de desenvolvimento |
| AJ-CRI-001 | Criação e expansão incremental |
| AJ-MOCK-001 | Mocks e integrações externas |
| AJ-ENG-001 | Central de Engenharia e migração do Projeto 11 |

O presente documento complementa, não substitui, os anteriores. Mudanças de arquitetura devem ser versionadas e justificadas. Identificadores existentes permanecem estáveis. A definição técnica de um recurso não equivale à autorização de implementar funcionalidades comerciais.

## 17 — Pendências e decisões propostas

- Confirmar nome `advogadoja-engenharia` e porta 3004 no ambiente local.
- Definir versões compatíveis de Next, React, Node e demais dependências na implementação.
- Inventariar e reconciliar documentos locais, referências legadas e rascunhos do navegador.
- Validar bridge e estratégia de shell antes de retirar a navegação antiga.
- Definir esquemas específicos, limites de payload e retenção de backups.
- Avaliar as pendências do motor de Telas e Jornadas sem alterar regras de negócio não aprovadas.

## 18 — Referências examinadas e limite da entrega

Fonte primária: `projeto_11(8).zip`, especialmente `projeto_11/modulos.json`, `motor.js`, `AGENTS.md`, `iniciar.bat`, `dados/LEIA-ME.md` e inventário de diretórios. A arquitetura alvo, endpoints, nome, porta, bridge e critérios de aceitação são propostas derivadas da discussão, não funcionalidades verificadas no código existente.

Esta entrega é exclusivamente documental. Nenhum ZIP, JSON, motor ou aplicação foi modificado; nenhuma migração, instalação ou homologação em navegador foi executada.
