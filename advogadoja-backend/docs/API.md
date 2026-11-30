# API proposta — fase 01
Base `/api/usuarios`. JSON e cookie de sessão. Operações POST exigem Origin igual a CLIENT_URL.

| Método | Caminho | Entrada | Resultado |
|---|---|---|---|
| POST | /cadastro | Campos do cadastro + legalVersion | 201 {user} |
| POST | /login | email, password | 200 {user}, cookie HttpOnly |
| GET | /me | cookie | 200 {user} |
| POST | /logout | cookie | 200 {ok} |
| POST | /esqueceu-senha | email | mensagem genérica |
| POST | /redefinir-senha | token, password | 200 {ok} |

User: id, name, accountType. Erros: code, message. 400 entrada, 401 sessão/credencial, 403 origem/permissão, 409 duplicidade, 429 limite, 503 SMTP indisponível. Sem endpoints de onboarding ou Home Advogado.

## Área Cliente
GET `/api/cliente/area` e POST `/api/cliente/acoes/:action`, ambos perfil cliente autenticado. Contratos, ações e limites em `../../docs/AJ-CLIENTE-001.md`. Adapter Mock nesta fase; identidade obtida da sessão, nunca do body.
