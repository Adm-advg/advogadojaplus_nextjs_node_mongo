# AdvogadoJá Plus — Fase 01 | Ambiente local integrado

Três aplicações independentes: `advogadoja-frontend` (Next.js, porta 3000), `advogadoja-backend` (Express, porta 3002) e `advogadoja-mock` (Express, porta 3003). Front → API comercial → repository/adapter → Mock. JWT, hash, autorização e regras comerciais permanecem no Back-end. O navegador não recebe tokens administrativos ou internos do Mock.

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

Abra http://localhost:3000 (não misture hostnames no front e API). Se localhost resolver apenas IPv6, ajuste resolução local para 127.0.0.1 sem mudar a origem do navegador. Painel: http://127.0.0.1:3003/painel/; consulte `MOCK_ADMIN_TOKEN` em `advogadoja-mock/.env` localmente. Não publique tokens.

## Dados fictícios já incluídos

Na primeira inicialização, os seeds são copiados para `dados/runtime/`. Sete usuários, três clientes e quatro advogados. Todos usam a senha de teste `Teste@12345`. E-mails: `cliente@example.test`, `advogado@example.test`, `beatriz@example.test`, `carlos@example.test`, `mariana@example.test`, `rafael@example.test`, `camila@example.test`. Os dois primeiros são os perfis principais. Todos os dados são fictícios e não devem migrar para produção. Hashes bcrypt já incluídos. `dados/fixtures/usuarios.json` permite importar por ID (merge) no painel caso o runtime já exista. A exportação sanitizada não serve como backup completo. Não sobrescrever o runtime automaticamente.

## Verificar fluxo

Splash → Boas-vindas → Entrar; testar cada perfil em sessão separada. As homes exibem somente Em construção. Testar cadastro novo com dados fictícios, credenciais inválidas, acesso sem sessão, logout e recuperação. O e-mail aparece no painel local; abrir o link e redefinir, verificar uso único e invalidar sessão antiga. Cadastro usa termos preview exclusivamente local, não oficiais. Google/Apple e foto continuam desabilitados; onboarding fora do escopo.

## Estado persistente e laboratório

Painel → Solicitações (laboratório) → SOL-DEMO-001 → selecionar aceita → Aplicar transição. O registro fica em `dados/runtime/database/solicitacoes.json`, com revisão e histórico. Reiniciar e conferir persistência. O endpoint interno GET `/mock/v1/database/solicitacoes` permite ao futuro repository consultar os registros com token interno. Este é um exemplo técnico, não uma implementação comercial de solicitações. Não há tela nem endpoint comercial de solicitações nesta fase. Quando a tela existir, o Back-end consulta o repository e o Front lê via API comercial, com revalidação após foco/ação e polling enquanto aguarda (intervalo inicial proposto 5s, encerrar ao desmontar ou atingir estado terminal). Não inventar dados no Front. A transição de painel simula ação externa de teste; não substitui autorização ou transição comercial real. A matriz de exemplo deve ser ajustada ao contrato aprovado quando chegar a funcionalidade.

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
