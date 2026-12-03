# AdvogadoJá Plus — Fase 04 | Simplificação e publicação unificada

Três aplicações independentes: `advogadoja-frontend` (Next.js, porta 3000), `advogadoja-backend` (Express, porta 3002) e `advogadoja-mock` (Express, porta 3003). Front → API comercial → repository/adapter → Mock. JWT, hash, autorização e regras comerciais permanecem no Back-end. O navegador não recebe tokens administrativos ou internos do Mock.

## Instalação limpa (recomendada para este ZIP)

Extraia em uma pasta nova, sem sobrepor a versão anterior. Siga [docs/INSTALACAO_LIMPA.md](docs/INSTALACAO_LIMPA.md) para instalar pelos quatro lockfiles, validar e iniciar.

## Atualizar um checkout local do GitHub

Leia `docs/ATUALIZACAO_LOCAL.md` antes de copiar. O ZIP completo não inclui `.git`, `.env` ativo, `node_modules`, `.next` nem runtime do Mock. A sobreposição mantém esses arquivos, mas não remove obsoletos; revise o script de limpeza e execute com `--apply` após conferência. Nenhuma nova dependência ou mudança de versão foi introduzida nesta revisão.

## Subir no Windows (PowerShell)

Pré-requisito: Node.js 20 ou 22, npm e portas livres. Na raiz:

```powershell
node scripts/setup-local.cjs
npm --prefix advogadoja-mock install
npm --prefix advogadoja-backend install
npm --prefix advogadoja-frontend install
npm --prefix advogadoja-mock test
npm --prefix advogadoja-backend test
npm --prefix advogadoja-frontend run typecheck
npm --prefix advogadoja-frontend run build
```

O setup cria as três envs e segredos aleatórios sincronizados, sem sobrescrever arquivos existentes. Se houver env antiga, faça backup e ajuste manualmente; não apague dados. Os arquivos reais `.env` e `.env.local` não são distribuídos.

Em três terminais separados, a partir da raiz, nesta ordem:

```powershell
npm --prefix advogadoja-mock run dev
```

Aguarde `http://127.0.0.1:3003/health` retornar OK.

```powershell
npm --prefix advogadoja-backend run dev
```

Aguarde `http://localhost:3002/health` retornar OK.

```powershell
npm --prefix advogadoja-frontend run dev -- --hostname 127.0.0.1
```

Abra http://localhost:3000 para o index ou http://localhost:3000/app para a Splash (não misture hostnames no front e API). Se localhost resolver apenas IPv6, ajuste resolução local para 127.0.0.1 sem mudar a origem do navegador. Painel: http://127.0.0.1:3003/painel/; o painel local abre diretamente. Não publique tokens internos.

## Dados fictícios já incluídos

Na primeira inicialização, os seeds são copiados para `dados/runtime/`. Sete usuários, três clientes e quatro advogados. Todos usam a senha de teste `Teste@12345`. E-mails: `cliente@example.test`, `advogado@example.test`, `beatriz@example.test`, `carlos@example.test`, `mariana@example.test`, `rafael@example.test`, `camila@example.test`. Os dois primeiros são os perfis principais. Todos os dados são fictícios e não devem migrar para produção. Hashes bcrypt já incluídos. `dados/fixtures/usuarios.json` permite importar por ID (merge) no painel caso o runtime já exista. A exportação sanitizada não serve como backup completo. Não sobrescrever o runtime automaticamente.

## Verificar fluxo

Splash → Boas-vindas → Entrar; testar cada perfil em sessão separada. A Home Cliente possui pesquisa de profissionais e 15 páginas pós-Home em ambiente simulado; Home Advogado continua Em construção. Testar cadastro novo com dados fictícios, credenciais inválidas, acesso sem sessão, logout e recuperação. O e-mail aparece no painel local; abrir o link e redefinir, verificar uso único e invalidar sessão antiga. Cadastro usa termos preview exclusivamente local, não oficiais. Google/Apple e foto continuam desabilitados; onboarding fora do escopo.

## Estado persistente e laboratório

Painel → Solicitações (laboratório) → SOL-DEMO-001 → selecionar aceita → Aplicar transição. O registro fica em `dados/runtime/database/solicitacoes.json`, com revisão e histórico. Reiniciar e conferir persistência. O endpoint interno GET `/mock/v1/database/solicitacoes` permite ao futuro repository consultar os registros com token interno. O laboratório permanece independente dos registros comerciais `client-v1`. A área Cliente consulta `/api/cliente/area` e executa ações por `/api/cliente/acoes/:action`, via repository e Mock. Um ClientAreaProvider revalida a cada 5s enquanto o layout da área está montado, após foco e ações. O header, menu e snapshot são compartilhados durante a navegação. Não inventar dados no Front. A transição de painel simula ação externa de teste; não substitui autorização ou transição comercial real. A matriz de exemplo deve ser ajustada ao contrato aprovado quando chegar a funcionalidade.

Para repetir a demonstração, habilite temporariamente MOCK_ALLOW_RESET=true na env do Mock, reinicie e use reset da coleção solicitacoes com confirmação. Não resete usuários sem autorização. Desabilite novamente depois.

## Ambientes e troca de provedores

Não há `.env.local1` ou `.env.local2` automática. `.env.example` é o modelo local mock; `.env.real.example` é o modelo de configuração real futura. O Back lê `.env`; Next lê `.env.local`. Para mudar, faça backup fora do Git e edite o arquivo ativo explicitamente. Nunca misture dados reais com fixtures.

| Variável Back | Local | Real futuro |
|---|---|---|
| DATABASE_PROVIDER | mock | mongodb |
| EMAIL_PROVIDER | mock | smtp |
| MOCK_API_URL | http://127.0.0.1:3003 | dispensável se nenhum mock |
| MOCK_INTERNAL_TOKEN | igual ao Mock | dispensável se nenhum mock |
| DATA_URL | vazio | MongoDB Atlas de desenvolvimento |
| AUTH_JWT | aleatório | segredo próprio do ambiente |
| DEV_LEGAL_PREVIEW | true | false |

No Front, NEXT_PUBLIC_API_URL continua apontando para API comercial; não aponta para Mock. Para ambiente real, ajustar URLs legais oficiais e versão correspondente. Não ativar provedores reais agora. Mongoose e Nodemailer permanecem instaláveis para adapters reais, mas não estabelecem conexões no modo mock. Nenhum Google Maps ou serviço externo é chamado. O Mock é bloqueado em NODE_ENV=production. A configuração real é futura e requer testes e credenciais próprios.

## Documentação e limites

Leia `AGENTS.md` e os três documentos normativos em `docs/`. O ZIP não inclui `.git`, dependências, segredos ou runtime. O Codex deve instalar, gerar lockfiles, executar checks e iniciar os processos locais, sem recriar as aplicações. O build e o teste HTTP integrado precisam ser executados na máquina local; testes unitários sem dependências foram executados no ambiente de geração. Não declare pronto para produção.

## Fase 02 — Área Cliente
Consulte `docs/AJ-CLIENTE-001.md` e `docs/area-cliente/analise-integrada.md`. Use `cliente@example.test` / `Teste@12345`. Home, solicitações, contatos, perfil, notificações, configurações e suporte foram incorporados em JSX explícito, sem interpretador de protótipos. Layout do App Router compartilhado em `src/app/cliente/layout.tsx`; wrappers `page.tsx` são componentes de servidor quando não precisam de interatividade. Não há integração real com WhatsApp, chamadas, Google Maps, exclusão de conta, OAB ou suporte externo. O mapa é ilustrativo e os termos são de referência.

A quarta aplicação `advogadoja-engenharia` permanece independente, porta 3004; siga seu README. `Roadmap/index.html` pode ser aberto via Live Server; exporte seu armazenamento local antes de importar uma nova base.

Validação desta revisão: 10 testes Mock, 5 testes Back, inspeção estrutural das 16 rotas, sintaxe TS/TSX e JS. Instalação offline falhou por dependência ausente no cache e DNS do registro npm indisponível. Build, typecheck completo, teste HTTP e homologação visual devem ser feitos localmente.

## Publicação online (homologação) — Fase 04
Consulte [AJ-DEPLOY-004](docs/DEPLOY_EXECUCAO.md) e [Supabase](supabase/README.md). Portal e Roadmap locais podem ser acessados por Live Server na raiz (Portal/index.html). Portal público sem login e com links diretos; visualização de Roadmap e Engenharia após aprovação explícita das fontes; Mock público com resumos. Modo edição com uma única conta Supabase autorizada (sessões por origem). Login comercial permanece. Local não exige credencial administrativa. Um único projeto novo Netlify, três serviços Render existentes, Supabase JSONB. `/` index HTML; `/app` Splash; `/roadmap` Roadmap; `/backend`, `/mock` e `/engenharia` redirecionam aos serviços Render. `npm run build` prepara o Portal e o Roadmap automaticamente via prebuild. O manifesto Netlify da raiz é o único vigente. Não publicar dados reais. Não reinicializar documentos existentes. A Fase 04 ainda precisa de deploy e homologação.
