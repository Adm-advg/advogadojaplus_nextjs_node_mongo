# Instruções ao Codex — Central de Engenharia

1. Leia README.md, docs/AJ-ENG-001.md, docs/original-AGENTS.md, dados/LEIA-ME.md e public/workspace-legado/modulos.json. Consulte AJ-ARQ, AJ-CRI e AJ-MOCK para contexto; esta aplicação é independente.
2. Execute somente nesta pasta. Verifique Node >=20, crie .env.local se ausente, npm install, npm test, npm run typecheck, npm run build, npm run dev. Não inicie nem altere as outras três aplicações. Não sobrescreva configuração existente.
3. Valide os cinco grupos e oito módulos folha, submenus, diagramas, tabelas, editor, jornadas e contratos. Verifique console e requisições. Valide escrita/releitura em uma cópia de teste dos dados, conflito, backup e restauração. Não use dados ativos para testes destrutivos.
4. Preserve todos os IDs, seis fontes, layouts internos, registros e motores. Não reescreva módulos para React sem homologação individual. Registre lacunas do interpretador das sete telas novas. Não promova regras pendentes a aprovadas.
5. Mantenha o servidor local em execução na porta 3004 se possível, informe URL, comandos, resultados, erros e correções. Caso a porta esteja ocupada, informe antes de mudar configuração.
6. Ao acrescentar módulos, atualize modulos.json, mantenha contrato registrarModulo e registre fontes autorizadas e esquema. Use docs/AJ-ENG-001 como norma.

7. Publicação autorizada exclusivamente em homologação conforme ../docs/DEPLOY_EXECUCAO.md. Preservar store local e selecionar adapter Supabase no ambiente online, permitir leitura de fontes expressamente publicadas, exigir membership Supabase para gravações e backups, validar backup e revisão.
