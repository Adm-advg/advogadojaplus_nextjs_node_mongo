# Contrato interno v1

Base `http://127.0.0.1:3003`. Envie `Authorization: Bearer <MOCK_INTERNAL_TOKEN>` e `Content-Type: application/json`. Opcional `X-Request-ID` alfanumérico com hífen/underscore até 80 caracteres. Resposta `{ "data": ..., "meta": {"requestId":"...","provider":"mock"} }`. Erro `{ "error": {"code":"...","message":"..."}, "meta":{"requestId":"..."} }`. GET /health é público e retorna status básico.

| Método | Caminho (prefixo /mock/v1) | Corpo | Resultado data |
|---|---|---|---|
| POST | /database/usuarios | campos do model original (ver schema) | usuário criado, 201 |
| POST | /database/usuarios/lookup | {id} OU {email} | usuário ou null |
| POST | /database/usuarios/:id/session/increment | nenhum | usuário ou null |
| PUT | /database/usuarios/:id/reset | {hash,expiresAt} | usuário ou null |
| POST | /database/usuarios/:id/reset/clear | {hash} | usuário ou null |
| POST | /database/usuarios/reset/consume | {hash,now,passwordHash} | usuário atualizado ou null |
| POST | /email/messages | {to,subject,text} | {id,status}, 201 |

ID é string hexadecimal de 24 caracteres; o adapter deve converter para o formato único do domínio. Datas ISO UTC. O registro privado inclui passwordHash, sessionVersion, resetHash/resetExpires quando definidos. Nunca repassar registro privado ao Front. E-mail/username/CPF únicos. Conflitos 409, entrada inválida 400, falha simulada 503, token inválido 401. O timeout é responsabilidade do cliente HTTP do Back. Cenário atua antes do efeito persistente.

## Administração

Prefixo `/admin/v1`, local loopback com proteção de origem nas mutações; online Bearer JWT Supabase de membro autorizado. GET /modules, /overview, /usuarios?search=&profile=&page=, /mensagens, /scenarios, /logs, /export/usuarios. PATCH /usuarios/:id aceita name/surname/username. PUT /scenarios aceita module,operation,type,scope,delayMs. DELETE /logs. POST /reset/:key requer confirm `RESET usuarios` ou `RESET mensagens` e configuração explícita. POST /import/usuarios/preview aceita {version:1,mode:"merge"|"replace",records:[...]}; POST /import/usuarios acrescenta revision retornada na prévia e confirm:"IMPORTAR". Importação exige registros completos privados, não aceita exportação sanitizada. Não há API administrativa para alterar senha/hash isoladamente.

## Área Cliente (client-v1)
GET `/mock/v1/database/area-cliente/:id`; POST `/mock/v1/database/area-cliente/:id/acoes/:action`. Token interno obrigatório. Snapshot e ações conforme AJ-CLIENTE-001. Painel altera pending → accepted/declined para registros client-v1; laboratório original preservado. Seeds novos são mesclados apenas por ID ausente e migração registrada; runtime não é sobrescrito.

## Visualização pública de homologação
`GET /demo/v1/modules`, `/demo/v1/overview`, `/demo/v1/resumo/:id`: catálogo e contagens, nunca registros individuais, mensagens, links de recuperação, hashes ou históricos. Nenhuma operação de escrita pública. O painel abre diretamente; Modo edição autentica no Supabase online.
