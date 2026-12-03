# AdvogadoJá Plus — relatório de execução da homologação

**Data de referência:** 30 de novembro de 2026  
**Diretório de trabalho:** `C:\DEV\area_advogado\advogadojaplus_nextjs_node_mongo`  
**Branch:** `main` · **Commit remoto conferido:** `9ffa89ca8144f42b2f4b92e0040b98ca4da12368`

Na conferência final, a raiz pública do Front respondeu **HTTP 200 com a logo do Splash**. As rotas de Boas-vindas e Login também responderam 200 com os conteúdos esperados. Isso atualiza a observação anterior, quando a raiz ainda devolvia 307 para o login. A configuração persistida do Portal contém os cinco destinos. A homologação integral segue pendente dos testes indicados ao final.

## 1. Ponto de partida e preparação

- A fase 03 já estava implementada no commit `06f18c6` quando recebi o projeto. Ela incluía o Portal, os adaptadores de persistência, a migration, o seed e os manifestos de hospedagem. Parti desse código para configurar e testar os ambientes.
- Li as instruções do projeto, o plano e a sequência de publicação e o procedimento do Supabase. Para conferir a jornada original, comparei o histórico com `5b56786`, anterior à fase 03, as páginas do App Router, o catálogo de rotas, os documentos de arquitetura e as referências visuais.
- Na primeira inspeção, o checkout principal estava em `5b56786` e apontava para outro remoto. Fiz a primeira conferência em uma cópia da fase 03 existente em `.cache`. Depois confirmei a fase 03 na raiz indicada pelo proprietário e passei a executar o trabalho nessa raiz. Configurei `origin` para o repositório indicado e preservei o remoto anterior como `origem-anterior`.
- Confirmei na API do GitHub que os caminhos com os proprietários `advjaplus` e `Adm-advg` resolvem para o mesmo repositório, ID `1474456541`. O GitHub identifica `Adm-advg` como proprietário atual.
- O arquivo de ambiente passou temporariamente pelo cache e pelo diretório local do usuário. A localização final é `.env.local` na raiz do projeto. Verifiquei com `git check-ignore` que o Git o ignora. O arquivo HTML local não rastreado da Engenharia ficou fora dos commits.

**Documentos utilizados:** [instruções do projeto](AGENTS.md), [arquitetura](docs/AJ-ARQ-001.md), [decisão Next.js](docs/AJ-NEXT-001.md), [plano de implantação](docs/AJ-DEPLOY-001.md), [execução da homologação](docs/DEPLOY_EXECUCAO.md) e [procedimento do banco](supabase/README.md).

## 2. Supabase — banco, usuário e dados

1. Criei a organização **AdvogadoJá Plus Homologação** no plano Free e preparei o projeto dedicado `advogadoja-plus-homologacao`. O proprietário definiu a senha do banco no painel. Concluí a criação e confirmei que o projeto ficou saudável.
2. Configurei a Data API e a proteção automática por linha para novas tabelas. Desativei o cadastro público e confirmei após recarregar o painel que o login por e-mail seguia habilitado.
3. Executei no editor SQL a [migration da fase 03](supabase/migrations/001_documents.sql). O Supabase confirmou sucesso. Verifiquei RLS em `aj_members`, `aj_documents` e `aj_document_revisions`, bloqueio de leitura anônima dos documentos, bloqueio da função de gravação para anônimos e bloqueio de atualização direta dos documentos pelo papel autenticado.
4. Preparei o formulário do proprietário do Portal. O proprietário criou a senha e concluiu a criação do usuário. Conferi o UUID e o e-mail confirmado no Auth, registrei o vínculo em `aj_members` e confirmei a associação por consulta SQL. Essa conta dá acesso ao Portal e ao Roadmap. O Front comercial usa a autenticação do Back.
5. Simulei o [seed](scripts/seed-supabase.cjs), conferi o projeto de destino e executei a carga com a chave de servidor lida do arquivo local. A primeira chave fornecida era pública e foi recusada antes da gravação. Com a chave de servidor, o Node local precisou de `--use-system-ca` para validar HTTPS com os certificados confiáveis do Windows.
6. A carga criou **15 documentos**: 1 do Portal, 1 do Roadmap, 6 da Engenharia e 7 do Mock. Repeti `node --use-system-ca scripts/seed-supabase.cjs --apply` com as variáveis carregadas no processo. O segundo resultado foi **15 preservados**. Uma tentativa de salvar a configuração do Portal com revisão incorreta retornou HTTP 409 e preservou a revisão existente.

## 3. Render — três serviços

Importei o [Blueprint](render.yaml) da branch `main`. Configurei Mock, Back e Engenharia em instâncias Free. O Back usa os provedores simulados de banco e e-mail. O Mock e a Engenharia usam persistência no projeto Supabase. O token interno liga Back e Mock, o token de proxy liga Front e Back, e o painel administrativo do Mock e a Engenharia têm controles de acesso próprios.

**Falha encontrada.** O Mock compilou, mas encerrou ao iniciar com “Persistência remota indisponível”. Uma nova tentativa reproduziu a falha. Conferi o host e identifiquei uma quebra de linha na chave copiada do painel. Corrigi a variável privada no Mock e na Engenharia e fiz novos deploys. Confirmei HTTP 200 nos três endpoints de saúde, HTTP 401 no acesso administrativo anônimo ao Mock e, na Engenharia, HTTP 401 sem credencial e HTTP 200 com credencial.

**Pendência de segurança.** Durante esse diagnóstico, a chave privilegiada do Supabase ficou visível no registro da ferramenta. Informei o proprietário e solicitei autorização para criar uma substituta, aplicá-la nos dois serviços e no arquivo local, verificá-la e revogar a anterior. A execução dessa rotação permanece sem confirmação. Os valores de senhas, tokens e chaves foram omitidos deste relatório.

## 4. Netlify — Portal e Front comercial

| Site | Configuração aplicada | Resultado |
|---|---|---|
| Portal e Roadmap | Build na raiz com `node scripts/build-portal.cjs`, publicação de `dist-portal`, URL do Supabase e chave pública no build | O index do ambiente conduz ao Portal. No navegador da equipe apareceu o login do Supabase. Uma requisição anônima externa recebeu HTTP 401 da proteção de equipe. |
| Front comercial | Base `advogadoja-frontend`, build `npm run build`, saída `.next`, runtime Next.js e variáveis privadas do proxy | O endereço principal ficou público e as prévias ficaram privadas. A sessão comercial continua necessária para consultar dados de usuário e da área Cliente. |

O primeiro build remoto do Front compilou o Next.js e publicou os arquivos, mas o log registrou zero funções e a rota de saúde abriu uma página 404. Ativei o runtime Next.js no painel. O build seguinte empacotou uma Function e uma Edge Function. Também incluí `AJ_DEPLOY_MODE=homologacao` no ambiente do runtime e verifiquei a resposta de saúde.

O Netlify bloqueou tentativas de build Git com a mensagem de colaborador não reconhecido no repositório privado. Ao religar o repositório, a base voltou para a raiz e o runtime ficou sem seleção. Restaurei a base e o runtime, repeti o deploy pelo painel autenticado e confirmei a publicação de `e6c1577`. Para a correção posterior, confirmei o push de `9ffa89c` e testei o conteúdo servido pelo domínio público. O identificador desse último deploy no painel Netlify não foi reconfirmado.

## 5. Entrada comercial — alteração, erro e restauração

| Revisão | O que aconteceu |
|---|---|
| `5b56786` | Referência anterior à fase 03. A raiz do App Router renderiza o Splash. O temporizador e o botão de Boas-vindas determinam as próximas duas telas. |
| `06f18c6` | A fase 03 acrescentou o Portal e a infraestrutura de homologação, inclusive HTTP Basic no Front e na Engenharia. No fluxo de cadastro, ampliou a condição que permite o aceite legal de demonstração em homologação. |
| `e6c1577` | Retirei o Basic do Front e do proxy comercial, conforme autorizado. Também introduzi um redirecionamento de `/` para `/entrar`. Verifiquei o HTTP 307 e reconheci o erro: o atalho pulava Splash e Boas-vindas. |
| `9ffa89c` | Removi a linha de redirecionamento e documentei as duas entradas. Antes do push, apresentei a sequência recuperada e os dois arquivos modificados. Depois da autorização, enviei o commit à `main`. |

**Entrada do ambiente de desenvolvimento.** O [index do Portal](Portal/index.html) apresenta o acesso às cinco aplicações e ferramentas. A configuração é local no desenvolvimento e persistida no Supabase no ambiente publicado. Preenchi as quatro URLs online que faltavam usando a operação de gravação com revisão esperada. Reli o documento e confirmei os cinco destinos, inclusive o caminho relativo original do Roadmap.

**Entrada do Front comercial.** O cartão do Portal leva à raiz do site Next.js. A [página original](advogadoja-frontend/src/app/page.tsx) e o [catálogo de rotas](advogadoja-frontend/src/app/utils/routes.ts) determinam a sequência:

1. `/` — Splash com a logo AdvogadoJá Plus.
2. Após dois segundos, `/boas-vindas` — imagem dos profissionais, apresentação e botão **Continuar**.
3. Ao clicar em **Continuar**, `/entrar` — login comercial, com opções de cadastro e recuperação.
4. Após autenticação, o cliente segue para `/cliente/home` e o advogado para `/advogado/home`, a tela *Em construção* nesta fase.

Comparei as páginas, os estilos, as imagens, o catálogo e as referências visuais com a revisão anterior à fase 03. A restauração reaproveitou a página existente. Os dois arquivos do commit final são o [middleware do Front](advogadoja-frontend/src/middleware.ts) e o [guia de deploy](docs/DEPLOY_EXECUCAO.md). O commit intermediário também alterou o proxy em `advogadoja-frontend/src/app/api/[...parts]/route.ts`, o exemplo `deploy/online.env.example` e os scripts `scripts/check-deploy.cjs` e `scripts/sync-deploy-shared.cjs`, para separar o controle de acesso do Front daquele da Engenharia.

## 6. Verificações e limites dos resultados

| Verificação | Como foi feita e resultado observado |
|---|---|
| Dependências, contratos e estrutura | Rodei `npm ci` nas quatro aplicações em cópia isolada dentro da raiz. Passaram 5 testes do Back, 10 do Mock, 2 da Engenharia e 3 dos adaptadores: **20/20**. Passaram os scripts de estrutura de deploy e de arquitetura das 16 rotas Cliente. |
| Builds | Na primeira tentativa, a cópia dentro de `node_modules` produziu erros de compilação. Movi a cópia de teste para fora dessa pasta, ainda dentro da raiz. Typecheck, lint e builds do Front e da Engenharia concluíram. O Front apresentou avisos de imagens e de dependência de efeito. O build do Front corrigido também passou em modo de homologação. |
| Portal local | Servi o index por HTTP local e abri no navegador. Verifiquei os cinco cartões, cada um com seu destino local. Encerrei o servidor temporário utilizado para o teste. |
| Front local | Observei Splash, transição a Boas-vindas, clique em Continuar, Login e Home Cliente após autenticação. No build corrigido em modo de homologação, confirmei a logo em `/` e HTTP 200 também em `/boas-vindas`, `/entrar` e `/health`. |
| Portal publicado | Verifiquei a tela de acesso reservado em navegador com sessão da equipe Netlify e reli os cinco destinos no Supabase. A verificação do banco cobre a persistência. O percurso visual autenticado do proprietário pelos cinco cartões segue pendente. |
| Front publicado | A versão intermediária devolvia 307 para `/entrar`. Na conferência deste relatório, `/` respondeu **200** com a logo do Splash, `/boas-vindas` respondeu **200** com a imagem esperada e `/entrar` respondeu **200** com o formulário. Essas últimas verificações foram HTTP; o percurso completo no navegador foi observado localmente. |
| Login e autorização publicados | Confirmei HTTP 401 em `/api/usuarios/me` e `/api/cliente/area` sem sessão. As primeiras tentativas de login de cliente e advogado devolveram 503. Após os serviços responderem em `/health`, a API de login do cliente devolveu 200. A causa do 503 não foi isolada. A chegada à Home no navegador publicado e o login do advogado em nova tentativa seguem pendentes. |
| Conferência final do Render | Back, Mock e Engenharia responderam **HTTP 200** em seus endpoints `/health` durante a preparação deste relatório. |

**Acessos configurados:** [Portal](https://advogadoja-portal-hml.netlify.app/Portal/) · [Front comercial](https://advogadoja-front-hml.netlify.app/) · [Back-end](https://advogadoja-backend-hml.onrender.com/health) · [painel Mock](https://advogadoja-mock-hml.onrender.com/painel/) · [Engenharia](https://advogadoja-engenharia-hml.onrender.com/) · [Roadmap](https://advogadoja-portal-hml.netlify.app/Roadmap/index.html).

## 7. Custos e pendências para aceite

Na consulta aos painéis, o Netlify estava no **Free**, com **240 de 300 créditos** disponíveis antes dos deploys seguintes. O Render estava no **Hobby**, com três instâncias Free, **sem cartão cadastrado** e **US$ 0,00** em cobranças pendentes. O projeto Supabase foi criado no **Free**. Esses valores registram o momento da consulta. O esgotamento de franquias pode pausar serviços ou builds. [Netlify Free](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/credit-based-pricing-plans/) · [Render Free](https://render.com/docs/free) · [Supabase Free](https://supabase.com/docs/guides/platform/cost-control).

Para o aceite final, permanecem a rotação da chave exposta, a navegação autenticada pelos cartões do Portal e o teste da jornada comercial publicada desde o Splash até a Home dos dois perfis. Também faltam evidências completas no ambiente publicado para cadastro, recuperação, logout, proteção cruzada, persistência após reinício e validação em dispositivos distintos. O erro de autoria do Netlify observado em builds automáticos continua relevante para a próxima publicação.
