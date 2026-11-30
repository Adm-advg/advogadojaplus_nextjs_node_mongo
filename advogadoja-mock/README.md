# AdvogadoJá Plus — Mock Server 1.0

Terceira aplicação independente, alinhada ao AJ-MOCK-001. Fase 01: persistência de usuários, operações de sessão/reset e outbox de e-mail, com painel local. Nenhuma API externa é chamada. O Back-end comercial continua responsável por JWT, bcrypt, regras de cadastro e permissões.

## Executar (Windows, PowerShell)

Requer Node.js 20+ (testes executados em 22.16.0). Na pasta `advogadoja-mock`:

```powershell
npm run setup
npm install
npm run dev
```

`npm run setup` gera `.env` com dois tokens aleatórios distintos e não sobrescreve configuração existente. Abra http://127.0.0.1:3003/painel/ e informe `MOCK_ADMIN_TOKEN` do `.env`. `MOCK_INTERNAL_TOKEN` é exclusivamente para comunicação do Back-end com o Mock. Não copie nenhum deles para o Front-end. `npm start` inicia sem watcher; `npm test` executa testes unitários locais.

## Integração com Fase 01

**O Back-end entregue anteriormente ainda não possui repositories/adapters e NÃO se conecta automaticamente a este Mock.** A próxima alteração é implementar a fronteira indicada no AJ-MOCK-001 (seções 3.2, 5 e 6), incluindo controller, middleware authenticate, sessão e email, mantendo as rotas comerciais e o Front intactos. Configuração prevista no Back-end adaptado:

```dotenv
DATABASE_PROVIDER=mock
EMAIL_PROVIDER=mock
MOCK_API_URL=http://127.0.0.1:3003
MOCK_INTERNAL_TOKEN=<mesmo token interno do Mock>
```

Não basta acrescentar essas variáveis ao Back-end antigo. Não configure Atlas/SMTP para testar o Mock sozinho. O contrato HTTP está em `docs/API.md`. O Mock não emite JWT nem faz login comercial.

## Painel

- Visão geral: contagem dos registros e cenários.
- Usuários: pesquisa, filtro por perfil, paginação, edição de nome/sobrenome/username, importação de fixtures completas e exportação sanitizada.
- E-mails: outbox de mensagens de teste em texto; links locais de redefinição podem ser abertos após adaptação do Back.
- Cenários: falha 503 ou atraso de até 10 segundos por operação, persistente ou próxima chamada.
- Logs: até 500 registros em memória, sem corpos, tokens ou cabeçalhos; reinício limpa logs.
- Reset: desativado por padrão. Para habilitar, altere `MOCK_ALLOW_RESET=true`, reinicie e confirme a coleção no painel. Não apaga outras coleções.

O painel usa token em memória da aba, enviado em Authorization; não usa localStorage, cookies ou CORS aberto. A página de login é pública no loopback, mas os dados e ações exigem token administrativo. Não expor à internet. Não usar dados pessoais reais. A exportação sanitizada não serve como backup reimportável. Para backup privado, pare o servidor e copie `dados/runtime` para local protegido.

## Persistência e expansão

`dados/seeds` é a base versionada; `dados/runtime` é criada no primeiro start e preservada em reinícios. A seed de usuários é vazia: cadastre pelo Back-end quando ele for adaptado, ou importe fixtures completas com hash bcrypt já gerado. Não há senha padrão ou usuários comerciais inventados. Um processo por diretório runtime. Gravações serializadas por coleção e substituição por rename. JSON não equivale a MongoDB em concorrência multiprocesso, índices ou transações.

Para acrescentar módulo: ler AJ-MOCK-001, identificar a necessidade por tela, reutilizar coleção/contrato quando possível, registrar caminho fixo, schema, seed, controller, rota, metadados em `src/config/modules.js`, view do painel, cenários e testes. Nunca criar módulo por página sem necessidade. Mapas, OAB, pagamentos, storage, OAuth e IA estão previstos, não implementados nesta fase. Não instalar seus SDKs agora.

## Validação desta entrega

7 testes unitários passaram (Node 22.16.0), e todos os JS passaram por `node --check`. O ambiente não tem Express/Dotenv no cache npm; não foi possível instalar dependências, gerar lockfile validado, iniciar HTTP ou testar painel no navegador. Execute npm install em ambiente com acesso ao registro; depois preserve package-lock.json e utilize npm ci. Integração com Back/Front e critérios E2E permanecem pendentes. Não é versão de produção.
