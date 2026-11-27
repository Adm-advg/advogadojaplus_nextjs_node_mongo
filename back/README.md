# API

Veja README da raiz para instalação. Todos os endpoints usam JSON sob `/api/auth`.

| Método | Rota | Função |
|---|---|---|
| GET | /legal | Documentos e versão |
| POST | /register | Cadastro comum, sem login automático |
| POST | /login | email, password; opcional client=mobile |
| GET | /me | Sessão atual |
| POST | /logout | Revoga a sessão |
| POST | /forgot-password | email; envia recuperação por SMTP |
| POST | /reset-password | token, password |

Campos do cadastro: accountType, name, surname, username, cpf, birthday, gender, email, phoneE164, zipCode, address, addressNumber, complement (opcional), neighborhood, district (opcional), city, uf, country (BR), password, passwordConfirmation, legalAccepted (true), legalVersion. Consulte `src/utils/validation.js` para tipos e regras. Para Flutter, envie `client: "mobile"` no login e use `Authorization: Bearer <accessToken>`; armazene o token em armazenamento seguro. O front web usa proxy Next e cookie HttpOnly. Nenhum acesso profissional é concedido pelo cadastro.
