# Registro de módulos

`src/config/modules.js` é o catálogo publicado ao painel. Atualmente database, email, scenarios, logs. A visão geral é infraestrutura do painel. Novos módulos precisam de metadados, contratos, schema, dados iniciais quando aplicáveis, rotas internas e administrativas, controller, integração com cenário e renderer explícito no painel. Não registrar operações ainda inexistentes. O menu é gerado pelo catálogo, mas a view específica deve ser implementada em `public/painel/motor.js` ou módulo JS local separado.
