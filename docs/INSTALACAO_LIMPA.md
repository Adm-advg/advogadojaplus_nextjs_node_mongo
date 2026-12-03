# Instalação limpa
Extraia em pasta nova. Preserve `.env`, `.env.local`, runtime do Mock e JSONs editados do estúdio, fora do Git. Não sobreponha código antigo. Node 20/22.

```sh
node scripts/setup-local.cjs
npm --prefix advogadoja-mock ci
npm --prefix advogadoja-backend ci
npm --prefix advogadoja-frontend ci
node scripts/check-deploy.cjs
node scripts/check-next-architecture.cjs
npm --prefix advogadoja-mock test
npm --prefix advogadoja-backend test
npm --prefix advogadoja-frontend run typecheck
npm --prefix advogadoja-frontend run build
```
Inicie Mock, Back e Front em três terminais, conforme README. Abra `http://localhost:3000`. Não é necessário um quarto servidor. Consulte `DEPLOY_EXECUCAO.md` para publicação.
