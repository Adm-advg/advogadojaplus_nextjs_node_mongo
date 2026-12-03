# AJ-NEXT-001 — Implementação comercial nativa do Next.js

**Decisão:** Next.js App Router + React + TypeScript, sem motor de protótipos no runtime da área comercial. Esta revisão substitui, não mantém em paralelo, o interpretador da entrega anterior. Status: código revisado, homologação local pendente.

## Atualização de publicação — AJ-DEPLOY-004
A rota `/` serve o Portal estático, via `src/app/route.ts`; `/app` renderiza a Splash original (`src/app/app/page.tsx`). As demais rotas e o layout comercial permanecem intactos. Consulte `DEPLOY_EXECUCAO.md`.

## Estrutura canônica

- `advogadoja-frontend/src/app/cliente/layout.tsx`: layout do App Router, proteção de perfil existente, provider e composição compartilhada. As 16 rotas Cliente são filhas deste layout.
- `components/AreaCliente/ClientAreaProvider.tsx`: snapshot do domínio, revalidação e mutações via Axios/Back. O provider é único para o grupo de páginas; não persistir regras de negócio no navegador.
- `components/AreaCliente/ClientPageLayout.tsx`: AppHeader (variante Home), MenuDrawer, título por rota e conteúdo. Menu visual da Home e mesma identidade dourada em todas as telas. Páginas fornecem só conteúdo interno.
- `cliente/**/page.tsx`: wrappers de página do App Router. Componentes interativos em `components/AreaCliente/screens/` usam JSX explícito e hooks; fronteira Suspense para parâmetros de navegação.
- `utils/routes.ts`: mapa canônico para rotas públicas e privadas; `lib/area-cliente/menu.ts`: itens do menu e ícones; `types.ts`: contrato tipado; `conteudo.ts`: textos e FAQs estáticos, não descritores de interface.
- `styles/area-cliente/`: estilos compartilhados e específicos da Home, usando Styled Components e tokens globais existentes. Estilos redundantes do protótipo foram retirados.
- `auth/cliente/index.ts`: funções HTTP tipadas, mesma instância Axios e mesmos endpoints comerciais.

Não utilizar React Router, um segundo mapa de rotas, `dangerouslySetInnerHTML` com protótipos, interpretação de expressão/eventos/árvore de nós, scripts do HTML de referência nem criar um segundo header. JSONs de referência são documentação, não UI dinâmica comercial. A Central de Engenharia tem motor próprio, independente e fora desta revisão.

## Matriz de impacto

| Parte | Alteração desta revisão |
|---|---|
| Front | Layout do App Router, Provider, 16 componentes nativos, rotas centralizadas, remoção de interpretador e estilos redundantes |
| Back | API, autenticação, repository e testes preservados; sem mudança no contrato |
| Mock | Seeds, migração, dados persistidos, painel e transições preservados; sem reset |
| Roadmap | Decisão AJ-NEXT-001, checklist de revisão e homologação pendente |
| Engenharia | Sem mudanças de código ou dados |

Rotas e fluxos foram definidos na fase anterior em AJ-CLIENTE-001; permanecem os mesmos. A revisão não acrescenta Estudante, onboarding, Home Advogado, serviços reais ou dependências. O onboarding futuro terá layout Board independente (route groups se necessário), e não herdará automaticamente o menu da Home.

## Critérios de homologação

1. Executar `node scripts/check-next-architecture.cjs` e verificar a ausência dos arquivos obsoletos. Em checkout antigo, executar limpeza conforme `ATUALIZACAO_LOCAL.md`.
2. Executar typecheck, lint e build reais do Next com os lockfiles atuais.
3. Iniciar Mock, Back e Front, autenticar Cliente e percorrer as 16 rotas. Verificar header, menu, badge, título, navegação, parâmetros ausentes e inválidos, responsividade, fidelidade à referência e acessibilidade.
4. Testar filtros e mapa/lista, estados das solicitações, aceite no painel e revalidação, encerramento e avaliação, contato externo simulado, notificações, edição de perfil, preferências, termos e chamados. Validar logout, acesso cruzado e recarga. Não alterar dados de autenticação ou disparar ações externas reais.
5. Comparar com `area-cliente/referencia.html` e `home-referencia.json`. O conteúdo interno foi reescrito usando os componentes e estilos canônicos; não se declara equivalência visual integral.
6. Registrar resultados no Roadmap sem marcar homologação antes de executar as verificações. O Back ainda precisa consolidar regras de domínio antes do provedor real; essa pendência foi mantida, não encoberta pela refatoração do Front.
