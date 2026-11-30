# AJ-DEPLOY-001 — Publicação online do AdvogadoJá Plus

**Versão:** 1.0 · **Status:** plano de implantação, ainda não executado

## 1. Objetivo

Disponibilizar as quatro aplicações, o Roadmap e um Portal de acesso por URLs HTTPS, preservando a arquitetura canônica e permitindo persistência entre navegadores e dispositivos. O Codex deverá executar a preparação, implantação e homologação, com autorização do proprietário para operações externas.

## 2. Arquitetura definida

| Componente | Hospedagem proposta | Persistência |
|---|---|---|
| Portal HTML/CSS/JS | Netlify | Supabase |
| Roadmap HTML/CSS/JS | Netlify | Supabase |
| Front-end Next.js App Router | Netlify | API do Back-end |
| Back-end Node.js/Express | Render | Repository existente: Mock no ambiente de homologação; MongoDB na produção futura |
| Mock Server Node.js | Render | Supabase online; JSON local |
| Projeto 11 (Central de Engenharia) | Render | Supabase online; JSON local |

O Supabase não substitui o Mock Server nem o Back-end. O MongoDB permanece previsto para a aplicação comercial definitiva. O ambiente online desta etapa é de desenvolvimento/homologação, com dados fictícios. Portal e Roadmap podem compartilhar um único site estático, mantendo seus módulos independentes; o Front-end deve ter seu próprio site. Não criar aplicações ou padrões concorrentes.

## 3. Ações do proprietário

- [ ] Criar conta no Netlify: https://app.netlify.com/signup
- [ ] Criar conta no Render: https://dashboard.render.com/register
- [ ] Criar conta no Supabase: https://supabase.com/dashboard
- [ ] Autorizar os acessos mínimos necessários ao repositório GitHub em Netlify e Render.
- [ ] Criar um projeto Supabase dedicado ao ambiente de homologação, escolhendo região próxima aos serviços e senha forte.
- [ ] Disponibilizar ao Codex o acesso local ao repositório e autenticar-se nas ferramentas oficiais quando solicitado. Inserir segredos diretamente nos painéis ou arquivos locais ignorados, não em conversas ou commits.
- [ ] Aprovar custos, permissões, publicação e eventual push antes da execução dessas ações.

Não contratar serviços pagos automaticamente. Conferir os limites e disponibilidade dos planos na data da implantação: https://www.netlify.com/pricing/ · https://render.com/pricing · https://supabase.com/pricing. Instâncias gratuitas podem suspender ou ter cotas; não prometer funcionamento contínuo. Não depender do disco efêmero do Render para dados persistentes.

## 4. Etapa 1 — Diagnóstico pelo Codex

1. Ler AGENTS.md, README.md, documentos AJ-ARQ-001, AJ-CRI-001, AJ-MOCK-001 e demais especificações presentes; conferir o Roadmap e o estado do Git.
2. Identificar versões de Node, lockfiles, scripts, rotas, autenticação, variáveis existentes, fontes JSON, adapters e contratos reais. Não presumir nomes de variáveis ou caminhos sem conferir.
3. Executar instalação com npm ci nas quatro aplicações, testes, typecheck, lint e build quando disponíveis. Registrar resultados e corrigir falhas antes da publicação.
4. Inventariar todos os dados que precisam persistir, incluindo usuários de teste, e-mails simulados, solicitações, notificações, configurações, documentos, revisões e backups. Verificar se autenticação e recuperação de senha dependem do armazenamento atual.
5. Elaborar matriz de impacto Front/Back/Mock/Engenharia/Roadmap/Portal; documentar decisões, lacunas e critérios de aceitação antes de implementar.
6. Preservar ambiente local, arquivos ENV, dados existentes e histórico Git. Não reintroduzir interpretador de HTML, React Router ou componentes legados.

## 5. Etapa 2 — Supabase: dados, acesso e segurança

Usar inicialmente um projeto Supabase com isolamento lógico por domínio. Proposta de tabelas, a validar contra os contratos existentes:

| Tabela | Responsabilidade |
|---|---|
| portal_documents | Configuração do Portal |
| roadmap_documents | Estrutura, abas, sub-abas e conteúdos |
| engineering_documents | Documentos JSON do Projeto 11 |
| mock_documents | Dados simulados e coleções do Mock |
| document_revisions | Histórico de documentos, quando necessário |

Cada documento deve possuir identificador estável, escopo, conteúdo JSONB, revisão e data de atualização. Incluir propriedade por usuário/workspace onde aplicável. Para coleções transacionais, avaliar granularidade por registro, unicidade e relações; não armazenar todo o Mock em um único JSON sujeito a sobrescrita concorrente. Criar migrações SQL versionadas, índices, restrições e políticas. Operações que alteram múltiplos registros devem ser atômicas, com transação ou RPC restrita, não uma sequência de gravações independentes.

### Controle de acesso

- Supabase Auth para as ferramentas internas, com acesso restrito a usuários explicitamente autorizados; desabilitar cadastro público se não necessário. Configurar URLs de callback e redirecionamento HTTPS exatas.
- Habilitar RLS em todas as tabelas expostas pela API e negar acesso anônimo aos documentos internos. Políticas devem verificar associação ao workspace/usuário autorizado, não apenas existência de uma sessão.
- Portal e Roadmap usam apenas chave publicável e sessão autenticada. A chave administrativa/secret/service_role nunca deve aparecer em HTML, JavaScript público, variáveis NEXT_PUBLIC, logs ou Git.
- Mock e Engenharia acessam seus dados por código servidor com credenciais restritas por domínio sempre que possível. Se utilizarem credencial privilegiada que contorna RLS, aplicar autorização no servidor e limitar rigorosamente as operações e tabelas acessíveis.
- O painel Mock exige autenticação administrativa; chamadas internas Back → Mock devem exigir autenticação de serviço. Não expor operações administrativas pela interface comercial. Projeto 11 deve autenticar também suas rotas/API, não apenas ocultar a interface.
- Usar dados fictícios e não migrar dados pessoais reais, senhas em texto puro ou segredos para documentos JSONB.
- Registrar e testar políticas com usuários autorizados, não autorizados e anônimos.

Referências oficiais: https://supabase.com/docs/guides/database/postgres/row-level-security e https://supabase.com/docs/guides/api/api-keys.

## 6. Etapa 3 — Implementar persistência sem dualidade

| Domínio | Local | Online |
|---|---|---|
| Mock | Adapter JSON existente | Adapter Supabase |
| Projeto 11 | Adapter JSON existente | Adapter Supabase |
| Roadmap/Portal | Armazenamento local e importação/exportação | Supabase como fonte canônica; cache local opcional |

Selecionar um único adapter ativo por domínio e ambiente. Não duplicar validações ou regras de negócio. Preservar interfaces de repository, contratos HTTP, IDs e estados existentes. Não fazer fallback silencioso para dados locais se o Supabase falhar: sinalizar falha e impedir falsa confirmação de gravação.

- Implementar operações de leitura, gravação, exclusão, revisão e inicialização necessárias aos contratos reais.
- Controle otimista de concorrência: atualizar somente quando a revisão esperada coincidir; em conflito, avisar e recarregar/conciliar explicitamente. Não usar sobrescrita automática.
- Criar seed/migração idempotente dos JSONs existentes, com dry-run, validação e relatório. Nunca resetar dados persistidos durante restart/deploy. Não migrar runtime local sem autorização.
- Preservar exportação/importação por sub-aba, aba, estrutura e projeto completo no Roadmap e as funções equivalentes do Projeto 11.
- Testar leitura/gravação após reinício, duas sessões simultâneas, erro de rede, conflito de revisão e isolamento de domínios. Definir procedimento de backup/exportação e restauração verificável.

## 7. Etapa 4 — Render

Criar três Web Services a partir do repositório, com root directory correspondente a cada aplicação. Conferir caminhos e scripts reais antes de configurar.

| Serviço | Diretório previsto | Build | Start |
|---|---|---|---|
| Mock | advogadoja-mock | npm ci | script start existente |
| Back-end | advogadoja-backend | npm ci | script start existente |
| Engenharia | advogadoja-engenharia | npm ci && npm run build | npm run start (validar script) |

Configurar os serviços para escutar em 0.0.0.0 e na porta PORT fornecida pelo provedor. As portas 3002, 3003 e 3004 continuam sendo referências locais, não portas públicas fixas. Definir health checks adequados, sem expor segredos. Usar HTTPS e autenticação nas chamadas entre serviços; preferir conectividade privada quando disponível e compatível com o plano.

Ordem: publicar Mock e validar persistência; publicar Back-end com a URL real do Mock e validar APIs; publicar Engenharia e validar documentos. Configurar CORS com origens exatas dos sites autorizados, sem wildcard para credenciais. Configurar os segredos no painel Render. Verificar logs, restart e ausência de dependência de disco efêmero.

Opcionalmente criar render.yaml se compatível com os serviços e plano escolhido, sem segredos. Não provisionar recursos pagos sem aprovação.

Referência: https://render.com/docs/web-services.

## 8. Etapa 5 — Netlify

### Front-end comercial

Criar site conectado ao GitHub, com base directory advogadoja-frontend (confirmar no repositório), build npm run build e integração Next.js suportada pelo Netlify. Não converter para SPA ou exportação estática se houver recursos server-side. Configurar URL HTTPS do Back-end, conforme variável existente, e demais variáveis necessárias. Verificar navegação direta e refresh das rotas App Router, autenticação, CORS e cookies se aplicáveis. Não incluir chaves administrativas em variáveis públicas.

### Portal e Roadmap

Criar site estático com diretório de publicação específico que contenha apenas os arquivos públicos necessários, nunca o repositório inteiro. Portal novo, se autorizado: index.html, estilo.css, motor.js e configuracao.json. Reutilizar motor canônico do Roadmap, modificando persistência e autenticação conforme necessário. O Portal lista URLs reais dos quatro serviços e do Roadmap, separando ambiente local e online; não atua como proxy nem substitui autenticação dos destinos. Não publicar documentos internos embutidos no bundle sem proteção; carregar conteúdos protegidos após login.

Configurar autenticação Supabase, sessão e políticas RLS. Validar salvamento confirmado no servidor e recuperação em outro navegador. Configurar headers de segurança e redirects necessários, sem capturar indevidamente rotas do Next. Versionar netlify.toml quando pertinente, sem credenciais.

Referência: https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/.

## 9. Variáveis de ambiente — proposta de mapeamento

Os nomes abaixo são sugestões; reaproveitar os nomes existentes e documentar o contrato final, sem criar aliases concorrentes.

| Variável | Escopo |
|---|---|
| PORT | Serviços Render; fornecida pela plataforma |
| NEXT_PUBLIC_API_URL | Front, se corresponder ao contrato existente |
| MOCK_BASE_URL | Back-end, URL do Mock |
| MOCK_SERVICE_TOKEN | Back-end e Mock, somente servidor |
| JWT_SECRET | Back-end, somente servidor |
| MOCK_ADMIN_TOKEN | Mock, somente servidor |
| PERSISTENCE_PROVIDER | Mock/Engenharia: json ou supabase |
| SUPABASE_URL | Serviços e clientes autorizados |
| SUPABASE_PUBLISHABLE_KEY | Portal/Roadmap, publicável com RLS |
| SUPABASE_SECRET_KEY | Apenas servidor quando indispensável |
| ALLOWED_ORIGINS | Serviços HTTP que necessitam CORS |

Atualizar .env.example sem valores reais. Conferir .gitignore e evitar que arquivos ENV, logs, runtime ou backups sejam publicados. Não alterar o provedor MongoDB de produção nem inserir credenciais reais nesta etapa.

## 10. Etapa 6 — Homologação

- [ ] Quatro aplicações compilam e iniciam; health checks e logs sem falhas críticas.
- [ ] Portal e Roadmap acessíveis por HTTPS; links apontam para destinos reais.
- [ ] Login, cadastro e recuperação comerciais funcionam em homologação com serviços simulados.
- [ ] 16 páginas Cliente e navegação direta validadas; header/menu canônicos e proteção por perfil respeitados.
- [ ] Solicitação criada pelo Front chega ao Back e Mock; alteração administrativa autorizada aparece no Front.
- [ ] Dados do Mock e Projeto 11 sobrevivem a restart/redeploy.
- [ ] Roadmap editado em um navegador aparece em outro após autenticação e recarga.
- [ ] Conflitos de revisão não sobrescrevem silenciosamente dados; importação/exportação preservada.
- [ ] Usuário anônimo e não autorizado não acessa documentos, painel administrativo ou APIs privadas.
- [ ] Segredos ausentes de bundles, Git e logs; CORS e autenticação de serviço validados.
- [ ] Ambiente local continua funcionando com adapters locais e portas 3000/3002/3003/3004.
- [ ] Backup e restauração testados; limites/custos registrados.

## 11. Entregáveis do Codex

- Código integrado ao repositório, sem legado e com adapters testados.
- Migrações Supabase e seed idempotente, configurações de deploy e exemplos ENV.
- Portal, documentação de instalação local e publicação, matriz de impacto e relatório de testes.
- Registro das URLs efetivamente publicadas, serviços, plano e pendências, sem segredos.
- Atualização do AGENTS.md, README.md e Roadmap com decisões e entregas efetivamente realizadas. Não marcar homologação antes dos testes.
- Procedimento de rollback para o último deploy estável e recuperação dos dados por backup/revisões; não reverter schema destrutivamente sem aprovação.

## 12. Prompt para iniciar o trabalho no Codex

> Leia AGENTS.md e AJ-DEPLOY-001.md integralmente. Inspecione o repositório real e valide a base local antes de publicar. Prepare o ambiente online de homologação com Netlify para Front/Portal/Roadmap, Render para Back/Mock/Engenharia e Supabase para persistência do Mock, Projeto 11 e ferramentas internas. Preserve a arquitetura Next.js App Router, contratos HTTP e o MongoDB previsto para produção. Implemente um único adapter ativo por ambiente, migrações idempotentes, autenticação, RLS, controle de concorrência e testes. Solicite minha intervenção somente quando precisar de autenticação, autorização de acesso, segredos ou aprovação de custos/publicação. Não exponha dados internos, não recupere código legado e não faça commit/push ou contratação sem minha autorização. Execute o que estiver autorizado, registre bloqueios concretos e entregue as URLs reais após homologação.

## 13. Limites desta especificação

Este documento é um plano, não comprovação de implantação. Os nomes das tabelas, variáveis e configurações devem ser validados pelo Codex contra o repositório e os recursos vigentes dos provedores. Nenhuma conta, serviço, banco, URL de aplicação ou credencial foi criado por este documento. A possibilidade de operar exclusivamente nos planos gratuitos depende das cotas e condições vigentes.
