# Análise integrada — Área Cliente

Escopo: 16 páginas (Home + 15 pós-Home). Fontes: `referencia.html`, `home-referencia.json`, `contrato.json` e `documentos.json`. O HTML é referência de conteúdo, não runtime. Todas as páginas comerciais usam o mesmo ClientPageLayout; títulos e conteúdo interno variam. A Home e as ações da navegação definem as rotas comerciais.

## Matriz de impacto

| Domínio | Front | Back | Mock |
|---|---|---|---|
| Layout e navegação | AppHeader, ClientPageLayout, MenuDrawer, rotas | Não aplicável | Contagem de notificações via dados |
| Profissionais | Filtros, lista e mapa ilustrativo no mesmo recorte | Snapshot autenticado | Catálogo persistente de demonstração |
| Solicitações e contatos | Listas, detalhe, ações condicionais | Autenticação, perfil, allowlist e repository | Propriedade, transições atômicas, persistência e histórico |
| Avaliação | Três notas e comentário | Ação autenticada | Validação, avaliação única, registro fechado |
| Configuração, perfil e notificações | Formulários, filtros e estados | Snapshot e ações autenticadas | Preferências, perfil de exibição, leitura e notificações |
| Suporte e documentos | FAQ, chamados, documento de referência | Ação de chamado | Registro simulado; sem serviço externo |
| Login e cadastro | Reutilizar fluxo existente; header Routes | Reutilizar | Reutilizar |
| Área Advogado, Estudante, onboarding | Fora do escopo | Fora do escopo | Fora do escopo |

## Páginas, ações e rotas consolidadas

O parâmetro `professional` identifica um profissional, `request` identifica solicitação, `return` informa contexto de retorno controlado e `legal` seleciona termos/privacidade. IDs são validados pelo snapshot autorizado. URLs de demonstração não são rotas comerciais.

### Home Cliente — `client_home`
Rota: `/cliente/home`. Layout: Cliente compartilhado.

Ações próprias: open_professional_1, open_professional_2, open_professional_3, open_professional_4, open_professional_5, open_professional_6, open_professional_7, open_professional_8, open_professional_9, open_professional_10, open_professional_11, open_professional_12, open_professional_13, open_professional_14, open_professional_15, open_professional_16, open_professional_17, open_professional_18, open_professional_19, open_professional_20, open_professional_21, open_professional_22, open_professional_23, open_professional_24, filter_all, filter_priority, filter_consultation, choose_area, choose_radius, add_area, remove_area, apply_filters, clear_filters.

Destinos próprios: open_professional_1 → /cliente/profissionais/perfil; open_professional_2 → /cliente/profissionais/perfil; open_professional_3 → /cliente/profissionais/perfil; open_professional_4 → /cliente/profissionais/perfil; open_professional_5 → /cliente/profissionais/perfil; open_professional_6 → /cliente/profissionais/perfil; open_professional_7 → /cliente/profissionais/perfil; open_professional_8 → /cliente/profissionais/perfil; open_professional_9 → /cliente/profissionais/perfil; open_professional_10 → /cliente/profissionais/perfil; open_professional_11 → /cliente/profissionais/perfil; open_professional_12 → /cliente/profissionais/perfil; open_professional_13 → /cliente/profissionais/perfil; open_professional_14 → /cliente/profissionais/perfil; open_professional_15 → /cliente/profissionais/perfil; open_professional_16 → /cliente/profissionais/perfil; open_professional_17 → /cliente/profissionais/perfil; open_professional_18 → /cliente/profissionais/perfil; open_professional_19 → /cliente/profissionais/perfil; open_professional_20 → /cliente/profissionais/perfil; open_professional_21 → /cliente/profissionais/perfil; open_professional_22 → /cliente/profissionais/perfil; open_professional_23 → /cliente/profissionais/perfil; open_professional_24 → /cliente/profissionais/perfil.

### Perfil público do profissional — `professional_profile`
Rota: `/cliente/profissionais/perfil`. Layout: Cliente compartilhado.

Ações próprias: request_whatsapp, request_close, request_review, request_support, request_cancel, request_call, request_send, back_map.

Destinos próprios: whatsapp → /cliente/contato/whatsapp; close → /cliente/solicitacoes/encerrar; review → /cliente/avaliacao; support → /cliente/configuracoes/suporte; back_map → /cliente/home.

### Minhas solicitações — `client_requests`
Rota: `/cliente/solicitacoes`. Layout: Cliente compartilhado.

Ações próprias: filter_all, filter_pending, filter_accepted, filter_declined, select_request.

Destinos próprios: open_request → /cliente/solicitacoes/detalhe.

### Detalhe da solicitação — `client_request_detail`
Rota: `/cliente/solicitacoes/detalhe`. Layout: Cliente compartilhado.

Ações próprias: request_whatsapp, request_close, request_review, request_support, request_cancel, request_call.

Destinos próprios: whatsapp → /cliente/contato/whatsapp; close → /cliente/solicitacoes/encerrar; review → /cliente/avaliacao; support → /cliente/configuracoes/suporte.

### Contatos liberados — `client_contacts`
Rota: `/cliente/contatos`. Layout: Cliente compartilhado.

Ações próprias: contact_select.

Destinos próprios: open_request → /cliente/solicitacoes/detalhe.

### Aviso antes do WhatsApp — `external_contact_notice`
Rota: `/cliente/contato/whatsapp`. Layout: Cliente compartilhado.

Ações próprias: whatsapp_confirm.

Destinos próprios: return_origin → /cliente/profissionais/perfil; return_origin → /cliente/solicitacoes/detalhe.

### Encerrar solicitação — `request_close`
Rota: `/cliente/solicitacoes/encerrar`. Layout: Cliente compartilhado.

Ações próprias: reason_v234, reason_v235, reason_v236, reason_v237, reason_v238, confirm_close.

Destinos próprios: review_next → /cliente/avaliacao.

### Avaliar experiência — `experience_review`
Rota: `/cliente/avaliacao`. Layout: Cliente compartilhado.

Ações próprias: submit_review, skip_review.

Destinos próprios: review_done → /cliente/solicitacoes/detalhe.

### Notificações — `notifications`
Rota: `/cliente/notificacoes`. Layout: Cliente compartilhado.

Ações próprias: filter_all, filter_unread, mark_read, open_notification.

Destinos próprios: open_notification → /cliente/solicitacoes/detalhe; open_notification → /cliente/configuracoes.

### Meu perfil — `client_profile`
Rota: `/cliente/perfil`. Layout: Cliente compartilhado.

Ações próprias: edit_profile, save_profile, invalid_profile, cancel_edit, delete_account, confirm_delete, cancel_delete.

Destinos próprios: sem navegação própria; utiliza menu global..

### Configurações — `client_settings`
Rota: `/cliente/configuracoes`. Layout: Cliente compartilhado.

Ações próprias: change_whatsapp, change_phone, change_email, change_time, save_contacts, change_consent_notifications, change_consent_location, save_consents, open_terms, open_privacy, help, contact_support, tickets.

Destinos próprios: open_terms → /cliente/configuracoes/legal/documento; open_privacy → /cliente/configuracoes/legal/documento; help → /cliente/configuracoes/suporte/ajuda; contact_support → /cliente/configuracoes/suporte/contato; tickets → /cliente/configuracoes/suporte/chamados.

### Documento legal — `legal_document`
Rota: `/cliente/configuracoes/legal/documento`. Layout: Cliente compartilhado.

Ações próprias: back.

Destinos próprios: back → /cliente/configuracoes.

### Suporte — `client_support`
Rota: `/cliente/configuracoes/suporte`. Layout: Cliente compartilhado.

Ações próprias: back, help, contact, tickets.

Destinos próprios: back → /cliente/configuracoes; help → /cliente/configuracoes/suporte/ajuda; contact → /cliente/configuracoes/suporte/contato; tickets → /cliente/configuracoes/suporte/chamados.

### Central de ajuda — `support_help`
Rota: `/cliente/configuracoes/suporte/ajuda`. Layout: Cliente compartilhado.

Ações próprias: back.

Destinos próprios: back → /cliente/configuracoes/suporte.

### Falar com o suporte — `support_contact`
Rota: `/cliente/configuracoes/suporte/contato`. Layout: Cliente compartilhado.

Ações próprias: back, cancel, create_ticket, invalid_ticket.

Destinos próprios: back → /cliente/configuracoes/suporte; cancel → /cliente/configuracoes/suporte; ticket_created → /cliente/configuracoes/suporte/chamados.

### Meus chamados — `support_tickets`
Rota: `/cliente/configuracoes/suporte/chamados`. Layout: Cliente compartilhado.

Ações próprias: back, new, expand_ticket.

Destinos próprios: back → /cliente/configuracoes/suporte; new → /cliente/configuracoes/suporte/contato.

## Decisões e limites
- Menu visual canônico da Home Cliente. Os itens Estudante do JSON foram excluídos do menu ativo porque o material integral delimita esta fase sem Estudante.
- O mapa/lista usam catálogo da API, não nomes hardcoded. O mapa é somente ilustrativo; não há geolocalização real.
- URLs `/demo/...` foram descartadas; identidade do destino determina rota.
- O mock original contém múltiplos exemplos com profissional genérico e duas solicitações ativas de Ana. Para seeds comerciais novos, normalizamos AJ-1029 → Diego, AJ-1038 → Beatriz, AJ-1032 → Rafael, MOCK-CL-01 → Tainá; preservamos IDs, estados e referências das notificações. Originais estão em `fixtures-originais.json`. Não alteramos runtime existente. Laura permanece registro histórico fora do catálogo.
- A revisão AJ-NEXT-001 removeu o vocabulário de expressões e eventos e o hook de interpretação. A aplicação comercial utiliza componentes TSX com props, estados e handlers explícitos. Os JSONs de protótipo permanecem somente em documentação. Layout nativo em `src/app/cliente/layout.tsx`, provider compartilhado e uma fonte de rotas em `src/app/utils/routes.ts`. O conteúdo interno foi recomposto e requer homologação visual; não se declara equivalência pixel a pixel.
- Estados do domínio: pending → accepted/declined/cancelled; accepted → closed; reviewed é projeção de closed com avaliação. Laboratório anterior permanece separado com estados em português.
- Nenhuma mudança real em credenciais, conta, permissões do dispositivo, ligações, WhatsApp ou atendimento externo.
- MongoDB real da área Cliente ainda não implementado; resposta explícita 503 se selecionado.
- Regras atômicas de transição residem no adapter simulado; Back autentica, autoriza e filtra comandos. Antes de provedor real, consolidar regras de domínio no Back e validar contrato dos dois provedores.
- Fluxos de referência não equivalem a homologação; verificar tela por tela no navegador.
