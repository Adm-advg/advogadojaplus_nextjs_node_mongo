# AdvogadoJá Plus — Central de Engenharia (Projeto 11)

O workspace canônico é public/workspace-legado. Abra o Portal via Live Server na raiz do repositório ou use /engenharia no Front. O build unificado prepara os arquivos estáticos, as seis fontes revisadas e a configuração pública no mesmo site que o Roadmap.

Em homologação, o adapter usa Supabase para consulta e revisões. A demonstração empacotada é somente leitura. Localmente, a Engenharia salva no IndexedDB do navegador. Exporte o JSON para transferir edições locais. As fontes de referência ficam em dados/. Para publicação e regras de aprovação, consulte ../docs/DEPLOY_EXECUCAO.md. O servidor anterior permanece como referência de rollback até o aceite da migração.
