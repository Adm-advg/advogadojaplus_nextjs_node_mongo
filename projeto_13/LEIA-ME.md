# Projeto 13 · painel central

Este estúdio mantém seus oito módulos e seus dados independentes. O index inclui Front e Mock incorporados. No repositório integrado, inicie as três aplicações conforme o README da raiz; o mesmo site Next serve o index e os módulos estáticos. Para abrir o estúdio isoladamente use HTTP local e configure as origens autorizadas do Mock. Não depende de Supabase.

# Projeto 13 — módulos independentes e dados centralizados

Base: Projeto 13 Modular com Dados Centralizados (inclui Homes Contextualizadas, Planos V3, Componentes V4 e Mapa de Definições Documento V2).

## Abrir
Extraia o ZIP. Na pasta `projeto_13`, execute `python -m http.server 8000` e abra `http://localhost:8000/`. Caso a leitura automática dos JSONs seja bloqueada ao abrir arquivos diretamente, use **Abrir pasta** no módulo desejado e selecione `dados/modulo_1` ou `dados/modulo_2`, respectivamente. No módulo 3, caso o JSON não seja carregado automaticamente, use **Importar mapa JSON** e selecione `dados/modulo_3/mapa_master.json`. O servidor HTTP é o modo recomendado.

## Organização
- `index.html`, `estilo.css`, `motor.js`: navegação geral entre módulos.
- `modulo_1/`: Telas e Jornadas; HTML, CSS e motores locais.
- `modulo_2/`: Componentes; HTML, CSS e motores locais.
- `modulo_3/`: Mapa de Definições; `index.html`, `estilo.css`, `motor.js`.
- `dados/modulo_3/`: `mapa_master.json`.
- `dados/modulo_1/`: `contrato_aplicacao.json`, `estudio.json`.
- `dados/modulo_2/`: `componentes.json`, `visoes.json`.
- `docs/`: documentação anterior, preservada como referência histórica (os caminhos antigos nela não descrevem a organização atual).

Cada módulo lê somente seus próprios JSONs, agora agrupados em `dados/`. As definições não são sincronizadas automaticamente. O index principal não lê ou modifica os contratos. Os motores de renderização `motor_tela.js` permanecem idênticos aos da versão anterior; os motores de interface foram ajustados apenas nos caminhos e instruções de carregamento. Auth inclui login, cadastro e recuperação; Splash e Boas-vindas não fazem parte do catálogo de componentes.

## Módulo 3 — Mapa de Definições
O menu principal abre **Mapa de Definições → Árvore e definições**. O mapa contém 80 telas e seis componentes. As definições são exibidas como documentos por módulo, com edição opcional. O JSON do mapa é independente; importa somente `identity` e `classification` do contrato quando o usuário escolhe **Atualizar catálogo**. Os módulos e definições já registrados são preservados nessa operação.

**Salvar alterações** mantém a cópia no navegador (quando o armazenamento local está disponível). **Exportar mapa JSON** gera `mapa_master.json`; para persistir no projeto, substitua manualmente `dados/modulo_3/mapa_master.json` pelo exportado. A cópia local do navegador tem prioridade na abertura, para evitar perder edições; para recuperar uma versão do arquivo, importe-a explicitamente. Não há gravação direta no disco nem sincronização automática com os outros módulos.

## Módulo 4 — Banco de Dados
- `modulo_4/`: index.html, estilo.css, motor.js (adaptados do HTML de referência).
- `dados/modulo_4/banco_master.json`: fonte independente do modelo lógico, com domínios, tabelas, campos, relações e catálogo de telas.
- O menu principal oferece Diagrama UML / ER, Tabelas, SQL / NoSQL e Telas e dados.
- A fonte de modelagem é o contrato atual do módulo 1, não os registros de demonstração do HTML anterior. A estrutura proposta não foi homologada. Os campos visuais são inventário, não mapeamentos automáticos para colunas. Senhas, valores de mocks, dados de cartão e tokens não são copiados. Não há migração, conexão a banco ou sincronização automática.
- Se abrir via arquivo e o fetch falhar, importe `dados/modulo_4/banco_master.json`. Alterações ficam no navegador; exporte e substitua o arquivo para persistir no projeto. SQL e NoSQL são representações preliminares, sem execução.

## Módulos 5 a 8 — Acompanhamento

Referência: `acompanhamento_advogadoJa_plus.zip`, portal versão 0.2, datado de 02/12/2026. Foram incorporados os dados e a lógica de acompanhamento, não o portal inteiro. O index principal continua com a navegação anterior e a abertura padrão em Telas e Jornadas.

| Módulo | Visões | Dados próprios |
|---|---|---|
| 5 — Cronograma | Cronograma geral, Calendário, Diagrama de Gantt | `dados/modulo_5/cronograma.json` |
| 6 — Tarefas e Pesquisas | Tarefas, Pesquisas técnicas, Pendências | `dados/modulo_6/tarefas_pesquisas.json` |
| 7 — Entregas | Registro de entregas, Versionamento, Homologações | `dados/modulo_7/entregas.json` |
| 8 — Laboratórios | IA Jurídica, Integração com tribunais, Desempenho e escalabilidade, Integrações externas | `dados/modulo_8/laboratorios.json`, `dados/modulo_8/ia_juridica.json` |

Cada pasta `modulo_N/` contém `index.html`, `estilo.css`, `motor.js`. O laboratório IA possui, adicionalmente, `modulo_8/ia_juridica/` com seu próprio HTML, CSS e motor, reaproveitados da referência. Seu JSON original foi preservado byte a byte, inclusive as 12 seções, preços e premissas hipotéticas. Não são preços verificados, nem APIs executadas.

Os IDs `AJ-001` a `AJ-007`, `ENT-001` a `ENT-002` e `LAB-001` a `LAB-004` foram preservados. O cronograma registra datas, dependências, status e progresso planejado, com `taskRef` opcional que remete ao ID da tarefa. O módulo 6 registra descrição, situação de acompanhamento da tarefa, anotações, pendências e artefatos; três pesquisas futuras (`PES-002` a `PES-004`) foram criadas a partir das propostas de laboratório da referência, sem datas. Títulos/etapas no cronograma são rótulos locais; não há sincronização automática de nomes, status ou progresso. A situação da tarefa e a situação do planejamento são independentes. Os vínculos são referências documentais, não chaves estrangeiras de banco. A exclusão de um registro requer revisão manual dos vínculos nos demais módulos. A entrega ENT-002 é registro histórico do portal 0.2, não uma entrega homologada deste projeto.

Os módulos 5 a 8 permitem editar, importar (mesclar por ID ou substituir), exportar e restaurar os respectivos JSONs. A IA tem sua própria barra de importação/exportação e edição; o botão de exportação do módulo 8 exporta o catálogo, não o estudo. As alterações são locais, com chave associada à revisão inicial do arquivo. Exporte os JSONs alterados e substitua-os em `dados/modulo_N/` para persistir no projeto. Não há gravação automática no disco. Recomenda-se HTTP local para todos os módulos; caso o carregamento falhe, os módulos 5 a 8 permitem importar o arquivo principal manualmente. A IA precisa de HTTP para carregar inicialmente seu JSON.

Os três laboratórios não implementados são fichas de pesquisa editáveis (objetivos, metodologia, critérios, resultados e próximos passos). Nenhum prazo, resultado, percentual realizado ou aceite comercial foi presumido. As regras demonstrativas de senha do portal original não foram incorporadas: este ambiente não possui autenticação ou controle de acesso real. Não publique credenciais, dados pessoais ou documentos sigilosos.

## Organização de Telas e Jornadas (V4)

AUTH, Cliente, Advogado, Estudante, Escritório e Administrador (último, sem telas cadastradas). AUTH contém Inicialização, Autenticação/recuperação e Cadastro; as demais áreas funcionais apresentam Onboarding, Home e Pós-Home quando existentes. `jornadas.js` centraliza a classificação de apresentação para o estúdio e o mapa. Os IDs, namespaces e perfis canônicos dos dados V3 não foram alterados. As telas comuns aparecem por referência em Cliente e Advogado; a criação do escritório aparece também no onboarding do advogado. O total geral conta registros únicos. Estudante continua um plano, não um perfil novo. As telas administrativas não foram inventadas.

Se o mapa mostrar uma cópia antiga do navegador, exporte primeiro suas edições locais, depois importe o `mapa_master.json` desta pasta. O pacote mantém os dados V3; os comportamentos interativos do laboratório HTML externo não foram portados nesta reorganização.
