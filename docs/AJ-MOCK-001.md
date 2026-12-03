> Atualização Fase 04: a regra de token administrativo digitado deste documento está superada por AJ-DEPLOY-004 (`docs/DEPLOY_EXECUCAO.md` na raiz). Local: loopback direto; online: resumos públicos e conta Supabase de membro para administração. Token interno continua técnico. Os demais contratos permanecem.

# AdvogadoJá Plus — Padrão de Mock Server, integrações e evolução incremental

**ID:** AJ-MOCK-001  
**Versão:** 1.0  
**Status:** especificação normativa proposta para implementação incremental; não representa código já implementado.  
**Escopo:** Front-end Next.js, Back-end Node.js/Express e terceira aplicação local de simulação.  
**Documentos complementares:** AJ-ARQ-001 v1.1 e AJ-CRI-001 v1.0.

## 1. Finalidade [MOCK-01]

Permitir que o AdvogadoJá Plus seja desenvolvido e testado integralmente em ambiente local, inicialmente sem MongoDB Atlas, Google Maps, SMTP real, armazenamento em nuvem ou outras integrações externas. A aplicação deve continuar exercitando regras de negócio reais, autenticação, validações, persistência e navegação. A origem dos dados e a execução dos efeitos externos serão substituíveis por configuração, sem reescrever as páginas.

O Mock Server é uma terceira aplicação independente, não uma segunda implementação do Back-end comercial. Ele fornece dados persistentes de teste, simulações de provedores e um painel de desenvolvimento. Deve evoluir junto com as telas e os recursos, mas não deve antecipar funcionalidades ainda não especificadas.

**DEVE** indica obrigação técnica; **PODE** indica capacidade condicionada à necessidade; **NÃO DEVE** indica proibição; **PENDENTE** identifica decisão de negócio ou de fornecedor ainda não tomada. Os identificadores de requisitos são estáveis. Novas seções recebem novos IDs, sem renumerar os anteriores.

### 1.1. Fontes e precedência [MOCK-01.1]

- `AdvogadoJa_Plus_Padrao_de_Arquitetura_e_Desenvolvimento_v1.1.md`: stack, bibliotecas, pastas, segurança e convenções.
- `AdvogadoJa_Plus_Padrao_de_Criacao_e_Expansao_v1.0.md`: entrada por tela, plano de impacto e operações Criar/Atualizar/Reutilizar/Não aplicável/Pendente.
- `AdvogadoJa_Plus_Backend_Fase01.zip`: implementação existente de cadastro, login, sessão e recuperação, atualmente acoplada a Mongoose e SMTP.
- `AdvogadoJa_Plus_Frontend_Fase01.zip`: páginas e chamadas da API já entregues.
- Projeto 11: fonte de verdade para requisitos de negócio, telas, estados e dados.

O presente documento estende os anteriores com a fronteira de integração. Não revoga as decisões de arquitetura existentes. A adoção de adapters e repositories é uma extensão explícita necessária para permitir a troca de provedores. Os exemplos de serviços futuros não aprovam novas regras de negócio.

## 2. Arquitetura das três aplicações [MOCK-02]

```mermaid
flowchart LR
  F[Front-end Next.js :3000] --> B[Back-end Express :3002]
  B --> R[Repositories e adapters]
  R -->|mock| M[Mock Server :3003]
  R -->|real| P[Provedores reais]
  M --> D[(JSON local e arquivos)]
  M --> S[Painel local]
  F --> V[Adapter visual de mapas]
  V -. recursos públicos locais .-> M
  V -. futuro SDK real .-> P
```

| Aplicação | Responsabilidades | Não deve fazer |
|---|---|---|
| Front-end | Interface, estado visual, navegação, chamadas à API comercial, renderização de mapas | Acessar registros privados do Mock Server ou decidir permissões |
| Back-end | Autenticação JWT, hash de senhas, regras de negócio, autorização, contratos públicos, escolha de provedores | Ler arquivos JSON do Mock diretamente ou depender de detalhes de Mongoose no controller |
| Mock Server | Persistência local, fixtures, efeitos externos simulados, cenários, painel e logs sanitizados | Emitir sessões comerciais, decidir acesso por perfil, reproduzir regras comerciais |

**RT-MOCK-001:** as telas devem utilizar os mesmos endpoints comerciais independentemente do modo. A exceção é a implementação visual de mapas e seus recursos públicos, por intermédio de um adapter de apresentação. O acesso direto ao painel ou ao banco simulado não será incorporado ao Front-end comercial.

### 2.1. Diferenciação de dados [MOCK-02.1]

| Tipo | Local | Exemplo |
|---|---|---|
| Estado visual transitório | React local | Modal aberto |
| Estado compartilhado | Context/Provider | Usuário autenticado |
| Fixture | Mock Server, `dados/seeds/` | Advogado fictício inicial |
| Registro persistido | Mock Server, `dados/runtime/` | Cliente criado pelo cadastro real |
| Resposta externa simulada | Módulo de integração | Geocodificação, aprovação de pagamento |
| Cenário | `dados/scenarios/` | Serviço indisponível |
| Contrato comercial | Back-end e tipos do Front-end | Resposta de login |

Uma fixture não é uma resposta fixa para todas as operações: alterações feitas pelo aplicativo devem persistir e ser observáveis nas consultas posteriores. Não armazenar dados comerciais em mocks de página espalhados pelo Front-end.

## 3. Estrutura física [MOCK-03]

```text
AdvogadoJa_Plus/
├── advogadoja-frontend/
├── advogadoja-backend/
├── advogadoja-mock/
└── docs/                         # distribuição conjunta, quando existir
    ├── AJ-ARQ-001.md
    ├── AJ-CRI-001.md
    └── AJ-MOCK-001.md
```

### 3.1. Mock Server: árvore de referência [MOCK-03.1]

```text
advogadoja-mock/
├── dados/
│   ├── seeds/
│   │   ├── database/usuarios.json
│   │   ├── maps/                 # futuro
│   │   └── README.md
│   ├── runtime/                  # gerado, ignorado no Git
│   │   ├── database/usuarios.json
│   │   ├── email/mensagens.json
│   │   └── scenarios.json
│   ├── scenarios/
│   │   ├── normal.json
│   │   └── indisponibilidade.json
│   └── schemas/                  # contratos JSON dos dados simulados
├── storage/                      # futuro, arquivos privados, ignorado no Git
├── public/
│   ├── painel/
│   │   ├── index.html
│   │   ├── estilo.css
│   │   └── motor.js
│   └── maps/                     # futuro, somente recursos públicos locais
├── src/
│   ├── config/
│   │   ├── env.js
│   │   └── paths.js
│   ├── controller/
│   │   ├── database/index.js
│   │   ├── email/index.js
│   │   └── admin/index.js
│   ├── model/
│   │   ├── database/usuarios.js
│   │   └── email/mensagens.js
│   ├── routes/
│   │   ├── database/index.js
│   │   ├── email/index.js
│   │   └── admin/index.js
│   ├── middlewares/
│   │   ├── internalAuth.js
│   │   ├── adminAuth.js
│   │   └── errorHandler.js
│   ├── utils/
│   │   ├── jsonStore.js
│   │   ├── scenarioRunner.js
│   │   └── logger.js
│   └── index.js
├── test/
├── docs/
│   ├── API.md
│   ├── MODULOS.md
│   └── IMPACTOS.md
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

Pastas futuras são referências de localização, não obrigação de criar diretórios vazios. `model/` valida o formato de persistência, `controller/` executa operações simuladas, `routes/` expõe contratos internos, `utils/jsonStore.js` centraliza acesso a disco. Nunca criar um mecanismo de persistência por módulo. O painel não possui uma cópia própria da base.

### 3.2. Extensão do Back-end existente [MOCK-03.2]

```text
src/
├── config/
│   ├── database.js               # conexão somente quando mongodb
│   └── providers.js              # seleção e validação de provedores
├── controller/usuarios/index.js  # preserva API e regras
├── model/usuarios/index.js       # schema Mongoose real preservado
├── repositories/
│   └── usuarios/
│       ├── index.js              # contrato e seleção
│       ├── mock.js               # operações HTTP internas
│       └── mongodb.js            # operações Mongoose
├── integrations/
│   ├── mockClient.js             # HTTP centralizado e timeout
│   └── email/
│       ├── index.js              # seleção
│       ├── mock.js
│       └── smtp.js
├── routes/usuarios/index.js
├── middlewares/authenticate.js
├── utils/email.js                # fachada existente, delega ao adapter
└── index.js
```

A pasta `repositories/` concentra persistência; `integrations/` concentra efeitos externos. Não mover ou duplicar controllers, models e rotas sem necessidade. `mockClient.js` deve centralizar base URL, autenticação, correlation ID, timeout e normalização de falhas. A seleção ocorre uma vez na inicialização, não em cada controller. Mongoose e Nodemailer permanecem no catálogo, mas não devem ser inicializados no modo mock. Para uma distribuição exclusivamente local, podem ser dependências condicionais não instaladas; a variante real deverá declarar e instalar suas dependências antes de iniciar.

### 3.3. Extensão do Front-end [MOCK-03.3]

```text
src/app/
├── services/api.tsx              # mesma instância Axios comercial
├── auth/usuarios/index.ts        # mesmas funções comerciais
├── store/Context.ts
├── store/Provider.tsx
├── components/Maps/              # quando houver tela de mapas
│   ├── index.tsx                 # contrato visual único
│   ├── MockMap.tsx
│   └── GoogleMap.tsx             # somente na fase real
├── styles/maps.ts                # Styled Components
├── @types/maps.d.ts
└── Loading.tsx                   # componente global existente
```

Nenhum adapter de persistência no navegador. Não trocar Context, Axios, Styled Components ou Loading por bibliotecas paralelas. Estados de autenticação e proteção continuam os existentes, ajustados somente se o contrato exigir.

## 4. Catálogo de dependências [MOCK-04]

| Dependência | Aplicação | Política |
|---|---|---|
| Node.js | Mock | Base; mesma versão suportada do Back-end |
| Express | Mock | Base; API e painel estático |
| Dotenv | Mock | Base conforme padrão existente |
| Nodemon | Mock | Desenvolvimento |
| node:fs/promises, node:path | Mock | Nativas, persistência local |
| node:crypto | Mock | Nativa, IDs e controles internos |
| node:test, node:assert | Mock/Back | Nativas, testes |
| Axios | Back | Condicional, necessário para integração HTTP mock conforme catálogo |
| Mongoose | Back | Provedor real, MongoDB Atlas |
| JWT e Bcryptjs | Back | Autenticação local e real, mantidos |
| Nodemailer | Back | Somente SMTP real |
| SDK Google Maps | Front/Back | Somente integração real, conforme necessidade |
| Leaflet | Front | Não instalar nesta baseline; mapa simulado SVG próprio |
| Azure Blob Storage | Todos | Excluído do escopo atual |

O painel utilizará HTML/CSS/JS nativos servidos pelo Express, sem outra aplicação Next.js. Não adicionar dependências para funcionalidades nativas já atendidas. Fixar versões efetivamente testadas no lockfile; este documento não define números de versão não verificados.

## 5. Ambientes e seleção de provedores [MOCK-05]

### 5.1. Configuração inicial [MOCK-05.1]

Back-end `.env.example` (nomes existentes preservados quando aplicáveis):

```dotenv
NODE_ENV=development
PORT=3002
CLIENT_URL=http://localhost:3000
DATABASE_PROVIDER=mock
EMAIL_PROVIDER=mock
MOCK_API_URL=http://127.0.0.1:3003
MOCK_INTERNAL_TOKEN=
AUTH_JWT=
DATA_URL=
EMAIL_HOST=
EMAIL_PORT=587
EMAIL_USERNAME=
EMAIL_PASSWORD=
EMAIL_FROM=
LEGAL_VERSION=
DEV_LEGAL_PREVIEW=false
```

Mock Server `.env.example`:

```dotenv
NODE_ENV=development
HOST=127.0.0.1
PORT=3003
MOCK_INTERNAL_TOKEN=
MOCK_ADMIN_TOKEN=
MOCK_DATA_DIR=./dados/runtime
MOCK_SEED_DIR=./dados/seeds
MOCK_ALLOW_RESET=false
```

Front-end `.env.example` inicial:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3002
```

Quando a funcionalidade de mapas for implementada, acrescentar `NEXT_PUBLIC_MAPS_PROVIDER=mock` e uma URL pública de recursos cartográficos apenas se necessária. Variáveis de provedores ainda não usados não devem ser exigidas para iniciar a Fase 01. Valores secretos ficam em arquivos locais ignorados pelo Git; exemplos ficam vazios. Gerar segredos aleatórios locais, independentes entre JWT, acesso interno e painel. Nenhum token privado deve receber prefixo `NEXT_PUBLIC_`.

### 5.2. Matriz de inicialização [MOCK-05.2]

| Configuração | Exigências | Comportamento |
|---|---|---|
| database=mock | URL e token interno | Não conectar ao Mongo |
| database=mongodb | DATA_URL e driver disponível | Conectar e verificar banco |
| email=mock | URL e token interno | Registrar e-mail local |
| email=smtp | credenciais SMTP e biblioteca | Enviar pelo provedor real |
| maps=mock (futuro) | dados e renderizador local | Nenhuma chamada Google |
| maps=google (futuro) | configuração e chave apropriada | Adapter real |
| modo desconhecido | — | Falhar na inicialização com mensagem sanitizada |
| produção com mock | — | Bloquear inicialização |

Não realizar fallback silencioso entre real e mock. Uma falha real não pode gerar sucesso simulado; uma falha simulada não pode causar cobrança ou envio real. Modos podem ser misturados deliberadamente em desenvolvimento, mas um teste integralmente offline exige todos os provedores ativos em modo mock. Registrar no startup os nomes dos provedores, nunca segredos.

## 6. Contratos e adaptadores [MOCK-06]

### 6.1. Princípio de substituição [MOCK-06.1]

O contrato comercial é independente do contrato interno do Mock. Controllers operam com objetos de domínio comuns, e não com documentos Mongoose, query builders ou respostas Axios. Os adapters convertem dados, erros, datas e IDs para o mesmo formato. Métodos assíncronos possuem as mesmas entradas e saídas em todos os provedores.

Exemplo de contrato de usuários, derivado das operações da Fase 01:

| Método | Retorno / garantia |
|---|---|
| create(data) | Usuário persistido; e-mail único e demais restrições já definidas pelo model |
| findByEmail(email) | Usuário ou null, incluindo campos privados somente no Back |
| findById(id) | Usuário ou null |
| incrementSessionVersion(id) | Atualização atômica |
| setReset(id, hash, expiresAt) | Persistir hash e validade |
| clearResetIfMatches(id, hash) | Remover somente o token correspondente |
| consumeReset(hash, now, passwordHash) | Alterar senha, invalidar token, incrementar sessão atomicamente; null quando inválido |

IDs são strings opacas estáveis. O adapter Mongo pode converter ObjectId; o Mock deve fornecer IDs compatíveis com as expectativas do domínio. Datas são ISO 8601 UTC no transporte, convertidas explicitamente quando necessário. O controller não deve receber `_id` em um modo e `id` em outro. Uma conversão única resolve essa diferença. Nenhuma API comercial deve devolver passwordHash, resetHash ou sessionVersion por conveniência.

### 6.2. Exemplo de seleção [MOCK-06.2]

```js
// Exemplo normativo de estrutura, não arquivo completo.
function selectUserRepository(provider) {
  switch (provider) {
    case 'mock': return require('./mock');
    case 'mongodb': return require('./mongodb');
    default: throw new Error('DATABASE_PROVIDER inválido');
  }
}
```

A lógica de negócio chama `users.create`, `users.findByEmail` etc. O adapter mock chama endpoints internos específicos; o adapter Mongo usa o model existente. Não construir uma API genérica que aceite operadores Mongo arbitrários, nomes livres de arquivos ou execução de consultas enviadas pelo navegador.

### 6.3. Erros e compatibilidade [MOCK-06.3]

| Condição interna | Semântica no Back |
|---|---|
| Registro ausente | null ou erro de domínio conforme contrato |
| E-mail duplicado | conflito, mantendo status comercial definido |
| Dados inválidos | erro de validação |
| Serviço indisponível | erro de integração 503 |
| Timeout | erro de integração 504 ou mapeamento existente documentado |
| Falha de autenticação interna | erro de configuração, sem expor credenciais ao usuário |

Os envelopes públicos já existentes não devem ser alterados apenas para acomodar a simulação. Cada adapter normaliza erros para o mecanismo `HttpError`/errorHandler existente. Preservar o código de erro público quando já definido; novos códigos exigem documentação e teste.

## 7. Persistência local [MOCK-07]

### 7.1. Seeds, runtime e ciclo de vida [MOCK-07.1]

Seeds são versionados, sintéticos e determinísticos. Runtime é gravável e deve sobreviver a reinícios. A inicialização copia seeds somente se a coleção ainda não existir; nunca sobrescreve registros criados durante testes. Reset exige ação explícita, confirmação e ambiente local autorizado. Importação valida o schema antes de alterar qualquer arquivo. Exportação padrão remove hashes, tokens e informações privadas; backup técnico integral é restrito ao administrador local e não deve ser compartilhado.

Exemplo de fixture de advogado futuro, não cadastro aprovado do domínio:

```json
{
  "id": "adv-demo-001",
  "nome": "Advogada Demo 01",
  "especialidades": ["trabalhista"],
  "localizacao": { "latitude": -10.977, "longitude": -37.045 },
  "disponivel": true,
  "origem": "fixture"
}
```

Identidades e coordenadas são ilustrativas. Não utilizar CPFs, e-mails, OABs ou endereços de pessoas reais. Usuários de teste devem ter credenciais exclusivamente locais; gerar hashes pelo mesmo Bcryptjs usado na autenticação real. Não armazenar senhas em texto puro. A forma de geração de seeds deve respeitar o schema vigente e não depender de API externa.

### 7.2. Garantias mínimas [MOCK-07.2]

- Centralizar leitura e escrita em `jsonStore.js`, usando caminhos fixos registrados por coleção.
- Serializar operações de leitura-modificação-escrita por coleção em um único processo; unicidade e atualização devem ocorrer dentro da mesma seção crítica.
- Gravar arquivo temporário no mesmo diretório e substituir por rename após escrita bem-sucedida; tratar falhas de I/O sem truncar o original.
- Validar schema, IDs, referências necessárias, unicidade e formatos antes do commit.
- Proibir múltiplas instâncias escrevendo no mesmo runtime sem mecanismo de coordenação explícito.
- Usar backup/versionamento para mudanças de schema; executar migrações idempotentes e preservar registros existentes.
- Se houver operação atômica entre coleções que JSON simples não consiga garantir, usar um único documento transacional, mecanismo de journal ou persistência local apropriada mediante decisão registrada; não fingir atomicidade.

JSON não reproduz índices, agregações, transações distribuídas, performance ou concorrência do MongoDB. O adapter real deverá passar testes de contrato e integração próprios antes da produção.

## 8. API interna do Mock Server [MOCK-08]

Prefixo `/mock/v1` para operações internas; `/admin/v1` para o painel; `/health` para saúde sem dados privados. O Front-end comercial continua utilizando `/api/usuarios/...` do Back-end. A lista a seguir é o contrato inicial proposto, não endpoints já existentes.

| Método | Caminho interno | Finalidade |
|---|---|---|
| POST | `/mock/v1/database/usuarios` | Criar registro |
| POST | `/mock/v1/database/usuarios/lookup` | Consultar por ID ou e-mail, corpo validado |
| POST | `/mock/v1/database/usuarios/:id/session/increment` | Invalidar versão da sessão |
| PUT | `/mock/v1/database/usuarios/:id/reset` | Registrar hash e validade |
| POST | `/mock/v1/database/usuarios/:id/reset/clear` | Limpar hash correspondente |
| POST | `/mock/v1/database/usuarios/reset/consume` | Consumir token atomicamente |
| POST | `/mock/v1/email/messages` | Registrar mensagem simulada |
| GET | `/health` | Disponibilidade básica |

Rotas administrativas separadas permitem listagem paginada, edição validada, importação/exportação e reset autorizado. Não permitir edição de campos privados por um formulário genérico de usuário. O painel pode ter ações dedicadas de preparação de testes, claramente identificadas como não comerciais.

Envelope interno recomendado:

```json
{ "data": { "id": "usr-demo-001" }, "meta": { "requestId": "req-001", "provider": "mock" } }
```

```json
{ "error": { "code": "DUPLICATE_EMAIL", "message": "Registro duplicado" }, "meta": { "requestId": "req-002" } }
```

Status HTTP coerentes (201 criação, 200 leitura/atualização, 400 entrada inválida, 401 autenticação interna inválida, 409 conflito, 503 indisponibilidade). Versão de contrato muda quando houver incompatibilidade; alterações aditivas não devem quebrar clientes existentes.

## 9. Módulos iniciais e limites da Fase 01 [MOCK-09]

### 9.1. Banco de usuários [MOCK-09.1]

O primeiro módulo deve atender ao cadastro comum e aos dois perfis já previstos. O model existente de usuários é a referência inicial de campos; não separar clientes e advogados em coleções novas sem requisito de domínio. A aplicação deve criar, consultar e atualizar usuários reais de teste, com hash de senha produzido pelo Back-end. A home cliente e a home advogado continuam protegidas e exibem apenas Em construção. Não implementar onboarding nesta fase.

### 9.2. Sessão e autenticação [MOCK-09.2]

JWT e Bcryptjs permanecem reais em ambos os modos. O Back-end emite e verifica JWT, controla expiração, versão de sessão e perfil, e configura cookies HttpOnly. O repository resolve o usuário e sua versão de sessão, inclusive no middleware `authenticate.js`. O Mock não possui endpoint comercial de login e não deve fabricar JWT válidos. Logout e reset invalidam sessões segundo o comportamento vigente. Não flexibilizar autenticação para facilitar testes; seeds e cenários devem permitir exercitar a implementação legítima.

### 9.3. E-mail de recuperação [MOCK-09.3]

O controller continua gerando token criptograficamente aleatório, hash, prazo e link. O adapter de e-mail recebe a mensagem pronta e registra o envio no Mock Server, sem SMTP. O painel apresenta a caixa de entrada local, com destinatário fictício, assunto, data, status e link de recuperação. O link abre a rota comercial de redefinição de senha. O token bruto existe somente na mensagem privada de teste; nunca em logs, listagens públicas ou exportações padrão. O painel não deve consumir o token ao pré-visualizar o link. O prazo e a utilização única são validados pelo Back-end, não pelo painel.

Caso o envio falhe, o comportamento de recuperação deve preservar a política existente de resposta genérica e limpeza condicional do hash. Testar e-mail cadastrado e não cadastrado, token inválido, expirado, reutilizado e falha de envio. A operação de consumir reset deve ser atômica para impedir duas redefinições concorrentes com o mesmo token.

### 9.4. Matriz de telas iniciais [MOCK-09.4]

| Tela ou grupo | Recurso mock necessário | Resultado verificável |
|---|---|---|
| Splash | Sessão existente quando aplicável | Fluxo de navegação não depende de Atlas |
| Boas-vindas | Nenhum novo módulo | Navegação disponível |
| Entrar | Repository usuários | Credenciais válidas abrem home correspondente; inválidas falham |
| Esqueceu senha | Usuários + e-mail | Mensagem disponível no painel para usuário existente |
| Redefinir senha | Usuários | Senha alterada e token invalidado |
| Cadastro: tipo de conta | Nenhum serviço externo novo | Perfil selecionado |
| Cadastro: identificação, contato, endereço | Dados locais do formulário e validações existentes | Campos preservados no fluxo; consulta CEP apenas se requisito aprovado |
| Cadastro: acesso e segurança | Validações existentes | Senha tratada pelo Back-end no envio definitivo |
| Cadastro: termos e privacidade | Contrato legal existente | Não inventar documentos oficiais; preview local explicitamente autorizado |
| Cadastro: revisão e concluído | Usuários | Registro persistido após submissão válida, sem duplicação |
| Home cliente / advogado | Sessão e autorização | Em construção, acesso restrito ao perfil |

A referência à foto, Google/Apple ou consulta CEP na interface não autoriza integrar automaticamente um fornecedor. O recurso deve estar previsto no contrato da tela e ter sua implementação definida. Se não estiver disponível, manter comportamento de indisponibilidade explícita, sem simular sucesso comercial indevido.

## 10. Google Maps e localização (evolução futura) [MOCK-10]

### 10.1. Separação de responsabilidades [MOCK-10.1]

O mapa não é um banco de advogados. Os dados de profissionais, disponibilidade, especialidades e coordenadas pertencem ao domínio comercial. O Google Maps futuro fornece visualização cartográfica e, conforme requisito, geocodificação e trajetos. O Mock fornece ambos os tipos de suporte em módulos separados, sem confundir as fontes.

| Função | Responsável no modo mock | Futuro modo real |
|---|---|---|
| Cadastro e consulta de advogado | Back + repository | MongoDB Atlas |
| Busca e filtros | Back, usando dados do repository | Mesmas regras; consultas reais |
| Mapa visual | Front, SVG local | Adapter GoogleMap |
| Coordenada do usuário | Entrada de teste ou geolocalização do navegador autorizada | Navegador autorizado |
| Geocodificação | Mock, fixture de endereços | Adapter Google Geocoding |
| Distância em linha reta | Função de domínio comum (Haversine) | Mesma função, se aplicável |
| Distância por percurso | Mock, trajetos determinísticos | Adapter de rotas |

O SVG inicial é um mapa esquemático, não uma cartografia real. Deve representar coordenadas com projeção consistente, marcadores, seleção e zoom/pan quando a tela exigir. Não utilizar imagens remotas, tiles externos ou chamadas Google no modo offline. Se for necessário testar cartografia realista antes do Google, registrar uma decisão separada sobre dados cartográficos locais e respectivas licenças. Distância por trajeto não deve ser apresentada como distância real quando for uma fixture.

### 10.2. Contrato visual único [MOCK-10.2]

```ts
// Proposta de contrato para quando a tela de mapa for incorporada.
type Coordinate = { latitude: number; longitude: number };
type MapMarker = { id: string; position: Coordinate; label: string };
type MapProps = {
  center: Coordinate;
  markers: MapMarker[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onCenterChange?: (position: Coordinate) => void;
};
```

A página usa `Maps/index.tsx`, que seleciona MockMap ou GoogleMap. Não importar SDK do Google na página de negócios. O adapter visual não decide quais advogados estão autorizados a aparecer; recebe a coleção filtrada pela API. Chaves do SDK navegador, se usadas no futuro, são públicas por natureza e devem ter restrições de origem/API; segredos de APIs server-side ficam no Back-end.

### 10.3. Fixtures e cenários [MOCK-10.3]

Preparar registros sintéticos em diferentes coordenadas, inclusive fora do raio, com disponibilidade e especialidades variadas. Usar IDs estáveis para ligar coordenadas a advogados, sem duplicar nomes e perfis entre arquivos. Incluir cenários de nenhum resultado, coordenada inválida, limite do raio, empate de distância, recusa de geolocalização, erro de geocodificação e serviço de trajetos indisponível. Os valores de raio, classificação e filtros devem vir de requisitos aprovados. A funcionalidade de mapa só entra quando a tela correspondente for introduzida.

## 11. Catálogo de integrações futuras [MOCK-11]

| Módulo | Simulação local | Contrato e verificações mínimas | Gatilho de criação |
|---|---|---|---|
| Storage | Arquivos privados locais e metadados | Upload, leitura autorizada, exclusão, tipo/tamanho, erro de arquivo | Tela requer upload efetivo |
| CEP | Base de CEPs sintéticos/dados públicos permitidos | Endereço encontrado, inexistente e timeout | Consulta de endereço especificada |
| OAB | Registros fictícios | Válido, inválido, pendente, indisponível; nunca afirmar validação oficial | Fluxo de validação definido |
| OAuth Google/Apple | Identidade de teste por adapter | Sucesso, cancelamento, erro, vínculo; proteger fluxo de teste | Login social aprovado |
| Pagamentos | Transações persistentes e eventos sintéticos | Pendente, aprovado, recusado, estornado, idempotência e webhook | Planos/pagamentos implementados |
| WhatsApp | Outbox de mensagens | Destinatário, conteúdo, status, falhas | Mensageria especificada |
| Notificações | Outbox e eventos | Envio, entrega simulada, leitura, destinatário | Notificação especificada |
| IA | Respostas determinísticas por fixture | Sucesso, vazio, erro, timeout, limites; não alegar execução de modelo real | Recurso de IA implementado |
| Mapas | SVG, geocodificação e trajetos de fixture | Seção 10 | Tela geográfica implementada |

Nenhum dos módulos futuros é obrigatório na instalação inicial. Não presumir que existe uma API oficial disponível para consulta OAB ou fornecedor contratado. A simulação de pagamento não deve usar dados reais de cartão; a integração real deve ser especificada depois. O modo simulado de OAuth deve ser bloqueado em produção e jamais aceitar identidades arbitrárias fornecidas pelo navegador como prova de autenticação. Webhooks simulados devem passar pelo mesmo tratamento de idempotência e validação aplicável ao contrato, com segredos de teste separados.

## 12. Painel do Mock Server [MOCK-12]

### 12.1. Organização e navegação [MOCK-12.1]

Painel local em `http://127.0.0.1:3003/painel/`, com autenticação administrativa própria, menu lateral e área de conteúdo. Usar HTML/CSS/JS nativos, carregando somente os módulos registrados. Não reproduzir o design comercial nem depender do Next.js. O painel é uma ferramenta de desenvolvimento.

| Módulo | Recursos |
|---|---|
| Visão geral | Saúde, provedores, contagens, cenário ativo, última operação |
| Banco | Listar coleções registradas; pesquisar, filtrar, paginar, editar campos permitidos |
| Usuários | Gerenciar fixtures e registros de teste; preparar estados sem expor hashes |
| E-mails | Caixa de mensagens, filtros, prévia segura, abrir link de recuperação |
| Cenários | Ativar falhas, latência e respostas previstas por operação |
| Logs | Requisições sanitizadas, duração, status e correlation ID |
| Importar/exportar | JSON validado, prévia, merge ou substituição explícita |
| Reset | Prévia de impacto, confirmação, restauração de seeds |
| Mapas e demais integrações | Surgem apenas quando módulos forem registrados |

O painel deve distinguir dados de seed, dados criados pela aplicação e alterações administrativas quando essa informação for útil. Mostrar avisos de que os dados são fictícios. Não guardar token administrativo em localStorage; preferir sessão administrativa local com cookie HttpOnly, SameSite e proteção CSRF, ou mecanismo equivalente de acesso local explicitamente documentado. Não renderizar HTML de e-mail ou registros sem sanitização; usar texto ou prévia isolada e impedir carregamento de recursos remotos.

### 12.2. Registro incremental de módulos [MOCK-12.2]

Cada módulo implementado registra metadados estáveis para aparecer no menu, informar suas operações, dependências e cenários. O painel usa esse registro; não criar uma aba por tela comercial. Exemplo:

```json
{
  "id": "email",
  "label": "Caixa de e-mails",
  "version": "1.0.0",
  "status": "active",
  "adminPath": "/admin/v1/email",
  "operations": ["list", "view", "scenario"],
  "scenarioIds": ["normal", "email-unavailable", "email-latency"]
}
```

A operação listada deve existir de fato; módulos futuros não aparecem como funcionais. O registro pode residir em `src/config/modules.js` e ser publicado por endpoint administrativo com campos não sensíveis. A UI usa componentes de tabela, formulário e cenário reutilizáveis; não reconstruir todo o painel a cada nova integração.

### 12.3. Importação, edição e exportação [MOCK-12.3]

Fluxo obrigatório: selecionar coleção registrada → validar versão/schema → exibir diferenças e conflitos → escolher merge por ID ou substituição explícita → confirmar → gravar atomicamente → registrar resultado. Merge preserva registros ausentes do arquivo importado. Conflitos de unicidade devem impedir commit ou ser resolvidos explicitamente. Reset exige confirmação adicional e não deve atingir outra coleção. Dados privados não aparecem em exportações padrão. Não aceitar caminhos ou nomes de arquivos livres enviados pelo navegador.

## 13. Cenários de teste e observabilidade [MOCK-13]

### 13.1. Contrato de cenário [MOCK-13.1]

```json
{
  "id": "email-unavailable",
  "version": 1,
  "module": "email",
  "operation": "send",
  "effect": { "type": "error", "status": 503, "code": "EMAIL_UNAVAILABLE" },
  "scope": "next-request",
  "enabled": false
}
```

Efeitos permitidos: resposta normal, erro controlado, atraso limitado, resultado vazio quando o contrato permitir, resposta de fixture válida e evento simulado. Um cenário pode atuar na próxima chamada ou persistir até desativação. Contadores de chamadas devem ser atualizados atomicamente. Não aceitar código executável arbitrário. Aplicar cenário antes do efeito persistente, salvo cenários explicitamente definidos para simular falha após commit; nesses casos, testar idempotência. Exibir cenário ativo no painel. Reinicializar configurações de cenário entre testes automatizados.

### 13.2. Logs [MOCK-13.2]

Gerar correlation ID no Back-end e propagar para o Mock; registrar timestamp, módulo, operação, método, status, duração, provedor e cenário. Não registrar corpo integral, cabeçalhos de autenticação, cookies, senhas, hashes de recuperação, chaves ou mensagens privadas. Limitar retenção local e oferecer limpeza. A indisponibilidade do log não deve mascarar resultado da operação comercial. Em modo real, os logs do Back-end continuam seguindo os mesmos princípios.

## 14. Processo obrigatório de evolução por tela [MOCK-14]

Esta seção é a regra central para a expansão incremental. Cada tela nova, alteração de tela, estado ou funcionalidade deve ser analisada antes de gerar código. O Mock Server cresce por recursos reutilizáveis, não por quantidade de páginas.

### 14.1. Entrada mínima [MOCK-14.1]

Ler ID da tela, rota, perfil, estados, condições, componentes, ações, dados, mocks, funções, APIs externas e persistência do Projeto 11. Identificar dados de entrada, saída, regras, permissões, origem, necessidade de atualização e efeitos externos. Se faltar contrato ou regra, marcar Pendente e não inventar. Uma imagem isolada não define contrato de integração.

### 14.2. Algoritmo de decisão [MOCK-14.2]

```mermaid
flowchart TD
  A[Nova tela ou recurso] --> B[Extrair ações, dados e estados]
  B --> C{Depende de persistência ou integração?}
  C -->|Não| D[Não alterar Mock Server]
  C -->|Sim| E{Contrato e módulo existentes?}
  E -->|Sim| F{Atendem ao novo requisito?}
  F -->|Sim| G[Reutilizar e adicionar testes]
  F -->|Não| H[Planejar extensão compatível e migração]
  E -->|Não| I[Definir contrato e criar módulo necessário]
  H --> J[Implementar Mock, adapter e integração comercial]
  I --> J
  J --> K[Atualizar painel, fixtures, ambiente e docs]
  G --> L[Validar fluxo e regressões]
  K --> L
  D --> L
```

Ordem obrigatória de trabalho:

1. Inventariar os três repositórios e os contratos já existentes; identificar fontes de verdade.
2. Classificar cada necessidade: estado local, compartilhado, dado persistido, integração, asset público ou regra comercial.
3. Determinar se o recurso já existe; reutilizar sem copiar implementação.
4. Produzir plano de impacto por arquivo e módulo, classificando Criar, Atualizar, Reutilizar, Não aplicável ou Pendente.
5. Definir contrato de domínio, entradas, saídas, erros, autorização e semântica de persistência antes de criar endpoints.
6. Criar ou estender repository/adapter e API interna mock; manter compatibilidade com contratos vigentes.
7. Adicionar ou migrar schemas e fixtures mínimas; não sobrescrever runtime.
8. Registrar operações e cenários no painel, quando fizer sentido; atualizar variáveis de ambiente e catálogo de bibliotecas.
9. Integrar controller, rota comercial, função `auth/`, tipos, Context e página somente conforme necessidade.
10. Executar testes de contrato, unidade, integração local e regressão das telas anteriores; documentar pendências verificáveis.

### 14.3. Registro de impacto [MOCK-14.3]

Cada incremento deve gerar registro Markdown ou JSON em `docs/IMPACTOS.md` (ou catálogo versionado equivalente) com ID estável, requisito de origem, tela, dependências, contrato afetado, operações, migração, testes e estado. Exemplo:

```json
{
  "id": "IMP-MOCK-0001",
  "tela": "Esqueceu senha",
  "recursos": ["usuarios", "email"],
  "mudancas": [
    { "app": "mock", "path": "src/routes/email/index.js", "operacao": "Criar" },
    { "app": "backend", "path": "src/utils/email.js", "operacao": "Atualizar" },
    { "app": "frontend", "path": "src/app/services/api.tsx", "operacao": "Reutilizar" }
  ],
  "env": ["EMAIL_PROVIDER", "MOCK_API_URL"],
  "cenarios": ["normal", "email-unavailable"],
  "testes": ["recuperacao-sucesso", "token-expirado"],
  "status": "planejado"
}
```

Os caminhos e operações são exemplos de planejamento; confirmar existência no repositório antes de executar. Atualizar não significa substituir arquivo integralmente sem preservar comportamento. Se nada mudar no Mock, registrar explicitamente Não aplicável. Nunca alterar IDs de recursos anteriores em razão de reordenação das telas.

## 15. Exemplos completos de expansão [MOCK-15]

### 15.1. Cadastro e login (incremento inicial) [MOCK-15.1]

| Aplicação | Criar/atualizar | Reutilizar |
|---|---|---|
| Mock | Store JSON, schema usuários, endpoints internos, painel banco | Infraestrutura comum |
| Back | Repository mock e Mongo, seleção, config e middleware de autenticação | Controllers, JWT, bcrypt, endpoints comerciais, model |
| Front | Apenas ajustes necessários de mensagens/contrato se identificados | Páginas, estilos, Context, Provider, Axios e HOCs |

Teste: criar cliente e advogado, reiniciar Mock, autenticar ambos, negar acesso cruzado, rejeitar duplicidade, invalidar sessão no logout. Não abrir onboarding. Não conectar Atlas.

### 15.2. Esqueceu senha e redefinir senha [MOCK-15.2]

Acrescentar operações de reset ao mesmo repository de usuários; criar adapter de e-mail e módulo de outbox se ainda inexistentes. O painel exibe link de recuperação local; o Front continua usando sua rota de redefinição e API comercial. Não criar um banco de usuários separado para recuperação. Testar o fluxo completo, inclusive erro de envio e consumo concorrente do token.

### 15.3. Busca de advogados com mapa (futuro) [MOCK-15.3]

Ao receber a especificação da tela, verificar se o domínio já possui advogados e especialidades; estender somente campos exigidos. Criar fixtures de coordenadas e adapter visual, e geocodificação/rotas somente se ações da tela precisarem. Registrar busca e filtros na API comercial, chamadas em `auth/`, tipos e estilo em pastas existentes. Reutilizar módulo de usuários/advogados em lista e mapa. Testar marcadores, seleção, ausência de resultados, filtros, coordenadas inválidas e indisponibilidade. Não instalar SDK Google nesta fase simulada.

### 15.4. Contratação de plano (futuro) [MOCK-15.4]

Quando as regras de planos forem aprovadas, criar ou estender entidades de plano e assinatura no domínio, adicionar adapter de pagamento e Mock de transações, webhook e cenários. O Back valida preço, perfil, autorização e transição de status; o Mock representa resposta do provedor. Não duplicar regra de preço no Mock. Não realizar cobrança real. Testar callback repetido, recusa, pendência e transições inválidas; não inventar preços ou benefícios.

### 15.5. Tela exclusivamente visual [MOCK-15.5]

Se uma nova tela apenas exibe informações já disponíveis no Context ou conteúdo estático, não criar endpoint, coleção ou módulo mock. Registrar impacto Não aplicável. Isso impede que cada página produza infraestrutura desnecessária.

## 16. Execução local e segurança [MOCK-16]

Ordem proposta: iniciar Mock (:3003), validar `/health`, iniciar Back (:3002) com provedores mock, validar `/health`, iniciar Front (:3000). README de cada projeto deve declarar requisitos, comandos, configuração, inicialização, reset e testes. Um script de orquestração local PODE iniciar os três processos depois; não é requisito de um quarto serviço. Utilizar `npm ci` quando lockfile válido existir. Nenhuma credencial real é necessária para o modo integralmente simulado.

Mock deve escutar loopback por padrão, exigir token interno entre servidores, proteger endpoints administrativos, restringir tamanho de payload e bloquear traversal, acesso arbitrário ao filesystem, SSRF e execução de código. CORS não substitui autenticação. Se for necessário testar em Docker ou dispositivo móvel, documentar rede privada e proteção adicional antes de ampliar a interface de escuta. Nunca expor a porta administrativa à internet. Front não pode receber token interno. Em desenvolvimento, configurar cookies e origens conforme hosts consistentes; usar TLS e cookies Secure na produção. Não desativar controles de segurança por causa do modo mock.

O Back deve impedir provedores mock em ambiente de produção. O Mock Server não deve ser incluído no deploy comercial. Não utilizar dados reais de clientes, advogados, casos jurídicos ou documentos pessoais no runtime de teste. Dados de teste não são fonte de migração comercial automática.

## 17. Estratégia de testes e critérios de aceitação [MOCK-17]

| ID | Critério | Verificação |
|---|---|---|
| AC-M01 | Inicialização sem serviços externos | Executar três apps com rede externa bloqueada após instalação |
| AC-M02 | Isolamento | Nenhuma chamada Atlas, SMTP ou Google em modo mock |
| AC-M03 | Persistência | Registro criado permanece após reinício |
| AC-M04 | Seeds seguros | Reinício não sobrescreve runtime; reset exige confirmação |
| AC-M05 | Unicidade | Duas criações concorrentes com mesmo e-mail não geram duplicata |
| AC-M06 | Segurança real | JWT e hash de senha utilizados; perfil protegido no Back |
| AC-M07 | Login por perfil | Cliente e advogado chegam às homes corretas |
| AC-M08 | Escopo | Homes só Em construção; onboarding ausente |
| AC-M09 | Recuperação | Link local, senha alterada, token de uso único e expiração |
| AC-M10 | Sessão | Logout/reset invalidam sessão segundo contrato |
| AC-M11 | Falhas | Timeout e indisponibilidade não produzem falso sucesso |
| AC-M12 | Contrato estável | Mesmas entradas/saídas públicas antes e depois do adapter |
| AC-M13 | Segurança interna | Front não acessa dados privados; token interno obrigatório |
| AC-M14 | Logs | Nenhum segredo ou dado privado em logs/exportação padrão |
| AC-M15 | Painel | Módulos ativos, importação validada, cenários e reset funcionais |
| AC-M16 | Dependências | Somente bibliotecas necessárias; nenhum Loading paralelo |
| AC-M17 | Expansão | Registro de impacto, fixtures e testes novos sem perda de anteriores |
| AC-M18 | Produção | Configuração mock rejeitada |
| AC-M19 | Troca de provedor | Testes de contrato comuns passam em mock e real quando disponível |
| AC-M20 | Integridade | Erro de gravação não corrompe arquivo anterior |
| AC-M21 | Mapas futuros | Marcadores e cenários funcionam sem chamadas externas |
| AC-M22 | Importação | Merge preserva dados ausentes; conflito não causa perda parcial |

Separar testes unitários (validação, store, cenários), testes de contrato (mesma suíte para repositories), integração local (HTTP Back/Mock), E2E (navegador e fluxos completos) e integração real (quando houver ambiente autorizado). Utilizar diretório temporário por suíte, seeds determinísticos e portas isoladas. Não executar reset contra runtime de uso manual. Registre resultados reais, comandos executados, testes não executados e limitações. Não declarar aprovação apenas por verificar sintaxe.

## 18. Migração gradual para provedores reais [MOCK-18]

1. Confirmar contrato comercial e comportamento exigido.
2. Selecionar fornecedor e aprovar custos, credenciais, segurança e dependência.
3. Implementar adapter real na pasta do recurso, sem alterar os consumidores.
4. Executar testes de contrato comuns e testes específicos do fornecedor (índices, transações, quotas, webhooks, latência, permissões).
5. Usar ambiente de homologação e dados autorizados; não importar fixtures como clientes reais.
6. Alterar configuração apenas do provedor em homologação e validar fluxos.
7. Registrar decisão, configuração necessária e critérios de rollback.
8. Habilitar produção somente com provedores reais e testes aprovados.

O Mock permanece disponível para desenvolvimento e regressões. Rollback em produção significa retornar a uma versão/configuração real válida ou indisponibilizar a funcionalidade com segurança; nunca substituir silenciosamente um provedor real por um mock. Mudanças de schema do MongoDB e do JSON devem manter mapeamento explícito; uma não prova a correção da outra.

## 19. Governança e instruções para agentes [MOCK-19]

Antes de modificar qualquer projeto, ler AJ-ARQ-001, AJ-CRI-001, AJ-MOCK-001 e contratos atuais do Projeto 11. Não introduzir biblioteca, fornecedor, nova camada ou rota fora das convenções sem justificativa registrada. As novas pastas `repositories/` e `integrations/` são a extensão prevista neste documento, não autorização para reestruturar toda a aplicação.

Manter catálogo de módulos e contratos atualizado. Para cada entrega, registrar: arquivos criados/alterados/reutilizados, dependências instaladas e motivo, novas variáveis e escopo público/privado, alterações de schema e migração, cenários, testes executados e pendências. Quando uma integração não for necessária, não instalar sua biblioteca nem exigir sua configuração. Quando houver ambiguidade de negócio, marcar pendente e preservar o comportamento anterior. Nenhuma atualização pode excluir telas, dados ou funcionalidades existentes sem autorização explícita.

## 20. Roadmap e decisões pendentes [MOCK-20]

| Fase | Entrega | Estado nesta especificação |
|---|---|---|
| 0 | Contratos, configuração, fronteiras e store | Definido como proposta normativa |
| 1 | Usuários, sessão real, recuperação e painel mínimo | Próxima implementação |
| 2 | Cenários, logs, importação/exportação, testes integrados | Evolução da base local |
| 3 | Onboarding e módulos associados | Somente após definição das telas |
| 4 | Advogados e mapa, se previstos | Dependente do contrato da funcionalidade |
| 5 | Demais integrações | Conforme necessidade, sem ordem comercial presumida |
| 6 | Provedores reais e homologação | Pendente de fornecedores e validação |

Pendências: versões finais de dependências; credenciais reais; provedor de storage; APIs e fornecedores de OAB, pagamentos, mensageria e IA; detalhes de contratos futuros de mapas e onboarding. A baseline escolhe SVG local para mapa esquemático e JSON para persistência inicial; são decisões técnicas de referência propostas neste documento, não indicação de que o software já foi alterado. Caso os requisitos futuros ultrapassem suas capacidades, registrar evolução deliberada, preservando contratos e dados.

**Resultado esperado:** uma terceira aplicação capaz de acompanhar o crescimento do AdvogadoJá Plus, substituir dependências externas durante o desenvolvimento e testar o comportamento real do produto sem custos ou credenciais externos, sem se transformar em uma duplicação da aplicação comercial.
