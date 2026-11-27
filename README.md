# AdvogadoJá Plus — Acesso e cadastro

Base web mobile-first, com front Next.js/TypeScript e API Node.js/Express/MongoDB independente. Não utiliza Flutter nem Firebase. Reúne as 13 telas da jornada de acesso, mais uma página técnica de sessão autenticada.

## Executar localmente

Requisitos: Node.js 22, npm e MongoDB local ou Atlas. Em `back`, copie `.env.example` para `.env`, configure a URI e um segredo JWT aleatório (por exemplo `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`). Configure SMTP e revise os documentos de `back/legal` antes de uso real. Em `front`, copie `.env.example` para `.env.local`.

Terminal 1: `cd back && npm install && npm run dev`.
Terminal 2: `cd front && npm install && npm run dev`.
Abra http://localhost:3000. API: http://localhost:3002/api/health.
Para verificar: `cd back && npm test`; `cd front && npm run typecheck && npm run build`.

## Decisões e limites

- Referências: `cloudexpertlabs_arvore.html` (Next App Router, serviços Axios, store React), `apimaterialcloudexpertschool_arvore.html` (Express, Mongoose, controller/model/routes, bcrypt, JWT, Nodemailer), `AdvogadoJaPlus_Jornadas_Consolidadas_Marca_Plus_Estilizada.html` (templates, conteúdo, CSS e imagens). Não foram copiadas credenciais nem funcionalidades do CloudExpert.
- Componentes React gerados dos templates V1; CSS visual original consolidado; navegação e autenticação substituem ações de simulação. Recuperação e redefinição são versões React adaptadas das propostas V1_079/V1_080. Não foi realizado teste visual comparativo em navegador.
- Cadastro comum em sete etapas; cliente e advogado são tipos iniciais, não autorização profissional. Administrador não pode se cadastrar publicamente. O estado do cadastro fica somente em memória, inclusive a senha, e é perdido ao recarregar a página. Após criar a conta, retorno ao login; após login, página técnica de sessão. Onboarding e homes fora do escopo.
- Login social aparece desabilitado; foto opcional adiada para o onboarding (não é enviada). Sem verificação de titularidade do e-mail nesta versão. Endereço manual; não há integração CEP. Apenas uma splash web, sem splash nativa.
- Termos e política foram extraídos de `advogado_ja_plus-main_arvore.html`, `docs/legal`, versão `legal-2026-08-v1`; a aplicação registra versão e horário no servidor. Revisar conteúdo e compatibilidade com nova arquitetura antes da publicação.
- JWT expira em uma hora, sessão revogável no MongoDB, cookie HttpOnly na web. Flutter poderá usar Bearer JWT via login com `client: "mobile"`. Sem refresh token neste recorte. Use HTTPS, SMTP real, proteção de infraestrutura e revisão de LGPD em produção.
- Senhas com bcrypt, reset com token aleatório armazenado como hash, expiração de 30 minutos e uso único. Redefinição invalida sessões existentes. Não há credenciais reais no pacote.
- Validação executada no ambiente de geração: sintaxe JavaScript (`node --check`) e transpile TS/TSX (19 arquivos, sem diagnóstico sintático). Instalação npm indisponível por falha de DNS; build Next, testes com dependências, MongoDB, SMTP e teste de ponta a ponta não executados. Não considerar homologado.
