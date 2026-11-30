# Impacto — Fase 01 / Mock 1.0

Criado: terceiro repositório independente; persistência JSON, módulos de usuários/e-mail, rotas internas/admin, painel, cenários, logs e testes unitários. Reutilizado: padrão Express, estrutura de camadas, contrato do model da Fase 01, documentos AJ-MOCK-001. Nenhum arquivo dos ZIPs anteriores alterado.

Pendente no Back: repositories mock/Mongo, adapter e-mail, mockClient com timeout/correlation, seleção por env, conversão id/_id e erros, testes comuns; preservar JWT/bcrypt e regras. Pendente no Front: somente ajustes comprovadamente necessários após teste integrado. Homes continuam provisórias. Não aplicável agora: mapas, pagamentos, onboarding e demais módulos.

Decisões de implementação: seed vazia para não inventar identidades nem armazenar senha conhecida; logs em memória; painel token Bearer em memória (alternativa equivalente à sessão local); importação de usuários completa com prévia e revisão; exportação sanitizada não reimportável. Especificação prevê recursos futuros mais amplos; não declarar implementados. Sem lockfile ou HTTP/E2E verificado por indisponibilidade de dependências.
