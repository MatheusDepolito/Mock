# Mockp

Mockp é uma plataforma imobiliária que conecta clientes, corretores e
corretoras.

**Estado**: nenhuma fase está `In Progress`; a última concluída é a
**Fase 9 — Validação integrada do skeleton**. As Fases 0 a 7 e 9 estão
`Completed`, as Fases 8 e 10 a 15 `Pending` (a Fase 8 está adiada pela
[ADR 014](docs/adr/014-mvp-scope-and-phase-order.md)). O status detalhado,
por fase e subtarefa, e os
riscos residuais estão no
[roadmap](docs/IMPLEMENTATION_ROADMAP.md#fase-corrente). Antes de
qualquer novo scaffold ou implementação, leia a documentação abaixo —
ela é a fonte de verdade do projeto.

## Ordem de leitura recomendada

1. [AGENTS.md](AGENTS.md) — regras obrigatórias para quem (humano ou agente)
   for trabalhar neste repositório.
2. [docs/PRODUCT_CONTEXT.md](docs/PRODUCT_CONTEXT.md) — produto, personas e
   jornadas, presentes e futuras.
3. [docs/TARGET_ARCHITECTURE.md](docs/TARGET_ARCHITECTURE.md) — stack,
   estrutura de monorepo, camadas e fluxos. Principal fonte de verdade
   arquitetural.
4. [docs/REFERENCE_REPOSITORY.md](docs/REFERENCE_REPOSITORY.md) — o que
   aproveitar e o que descartar de um projeto anterior usado como
   referência.
5. [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md) —
   divisão da construção em fases pequenas e incrementais.
6. [docs/adr/](docs/adr/) — registros de decisão arquitetural (ADRs).

## Estado atual

- **Fase corrente**: nenhuma fase `In Progress`. Última fase concluída: Fase
  9 — Validação integrada do skeleton. Fases 0 a 7 e 9 `Completed`; Fases 8
  e 10 a 15 `Pending`. A fonte única do status é o
  [roadmap](docs/IMPLEMENTATION_ROADMAP.md#fase-corrente); os riscos
  residuais aceitos, com seus gatilhos, estão em
  [Riscos residuais e gatilhos](docs/IMPLEMENTATION_ROADMAP.md#riscos-residuais-e-gatilhos).
- **O que já existe**: workspace Yarn 4 + Nx; `apps/api` (NestJS, com
  health checks, readiness real contra PostgreSQL/PostGIS e Redis,
  Prisma e repositories por agregado); `apps/worker` e `libs/queue`
  (BullMQ); `libs/config`; `libs/api-client` (tipos gerados e cliente
  `openapi-fetch` a partir do contrato OpenAPI versionado, com
  `contract:check` no `yarn validate`); infraestrutura local via Docker
  Compose (PostgreSQL/PostGIS e Redis, e o sistema inteiro no profile
  `full`); Dockerfiles da API, do worker e do web;
  `apps/web`, fundação mínima em Next.js (App Router, build standalone), com
  `@mockp/config/client`, a leitura server-side de `WEB_API_BASE_URL`, os
  estilos de `libs/ui` via Tailwind e as fontes locais Inter e Cal Sans (porta 3000); a
  landing mostra o readiness da API via TanStack Query e
  `@mockp/api-client` (exige `WEB_API_BASE_URL`); áreas vazias `/customer`,
  `/agent`, `/manager` e `/admin`, sem autenticação; smoke tests com
  Playwright por `yarn nx run web:e2e` (fora do `yarn validate`; exige o
  Chromium do Playwright instalado); e CI no GitHub Actions, que roda
  `yarn validate` e `yarn validate:infra`
  ([ADR 012](docs/adr/012-continuous-integration.md),
  [ADR 013](docs/adr/013-infrastructure-validation-in-ci.md)).
- **O que já existe**: `libs/ui`, com tokens e CSS exportados, componentes
  base, guardas arquiteturais, fronteiras de cliente e Storybook validado.
- **O que ainda não existe**: autenticação, domínio de
  negócio exposto por HTTP e os adapters de Stripe e Mapbox.
- Segue [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md),
  que define o status de cada fase (`Pending`, `In Progress`,
  `Completed`, `Blocked`).
- Este README deve ser atualizado, na mesma alteração que o roadmap,
  sempre que a fase corrente mudar.

## Ambiente de desenvolvimento

- Ubuntu 24.04 no WSL2.
- Node 24.18.0 e Yarn 4.12.0, este via Corepack (`corepack enable`).
- Docker Desktop com a integração WSL ativada para a distribuição.
- Repositório no sistema de arquivos do Linux (por exemplo, `~/dev/mockp`),
  nunca em `/mnt/c`.
- As bibliotecas de sistema do Chromium do Playwright exigem `sudo`. O
  comando abaixo lista as que faltam, sem instalar nada:
  `yarn workspace web playwright install-deps --dry-run chromium`.
- No Windows, o Smart App Control pode bloquear binários nativos de uma
  instalação nova.

## Validação local

`yarn validate` é o comando oficial de validação antes de concluir
qualquer tarefa — roda `format:check`, o lint do workspace (incluindo
arquivos de configuração na raiz) e, via `validate:nx`, os targets
cacheáveis do Nx (`lint`, `typecheck`, `test`, `build` de todos os
projetos e `api:test:integration`). Um hook `pre-commit` do Husky,
instalado pelo `yarn install` (script `postinstall`), executa
`yarn validate` automaticamente antes de cada commit local — isso é uma
proteção de desenvolvimento, não substitui CI. Em ambientes sem Git
(ex.: imagens Docker) e em instalações sem `devDependencies`, desabilite
a instalação/execução dos hooks com `HUSKY=0` (ex.:
`HUSKY=0 yarn install`).

Na CI, os checks `validate` e `validate-infra` rodam em pull requests e
no push da `main`, e ambos são obrigatórios para o merge. O primeiro roda
`yarn validate`
([ADR 012](docs/adr/012-continuous-integration.md)); o segundo,
`yarn validate:infra`, com PostgreSQL/PostGIS e Redis descartáveis
([ADR 013](docs/adr/013-infrastructure-validation-in-ci.md)).

## Como rodar o sistema em containers

O profile `full` do Docker Compose sobe PostgreSQL/PostGIS, Redis, a API, o
worker e o web, sem depender do `.env`. As portas 3000, 3333, 5432 e 6379 de
`127.0.0.1` precisam estar livres. Sem `--profile`, o Compose continua
subindo só PostgreSQL e Redis.

Subir (constrói as imagens, aplica as migrações e espera os health checks):

```sh
docker compose --profile full up -d --build --wait
```

Popular o banco (comando separado, depois de subir):

```sh
docker compose --profile seed run --build --rm seed
```

O web responde em `http://localhost:3000` e a API em
`http://localhost:3333`.

Derrubar, mantendo os dados:

```sh
docker compose --profile full --profile seed down
```

Os dados ficam nos mesmos volumes nomeados do profile padrão. Acrescentar
`-v` ao `down` **apaga** esses volumes, inclusive o banco local de
desenvolvimento. Para testar sem tocar neles, use outro projeto
(`docker compose -p <nome> ...`) em todos os comandos.

## Como rodar o web

1. Defina `WEB_API_BASE_URL` no `.env` (veja `.env.example`; o valor local é
   `http://localhost:3333`). Não há valor padrão: a variável é lida em tempo
   de execução, enviada ao navegador (nunca coloque um segredo nela) e não é
   exigida pelo build.
2. Com PostgreSQL e Redis no ar (`docker compose up -d`) e o banco migrado,
   construa e inicie a API:

   ```sh
   yarn nx run api:build
   node dist/apps/api/src/main.js
   ```

3. Em outro terminal, inicie o web em `http://localhost:3000`:

   ```sh
   yarn nx serve web
   ```

Smoke tests de navegador (fora do `yarn validate`). Pré-requisito, uma vez:

```sh
yarn workspace web playwright install chromium
```

- `yarn nx run web:e2e` — offline: faz o build, sobe o standalone na porta
  3100 e simula a API.
- `yarn nx run web:e2e:api` — exige a API na 3333 e o web na 3000 já no ar.

Imagem do web:

```sh
docker build -f apps/web/Dockerfile -t mockp-web .
docker run --rm -p 3000:3000 -e WEB_API_BASE_URL=http://localhost:3333 mockp-web
```

## Stack (planejada)

TypeScript strict, Yarn 4, Nx, NestJS (REST + OpenAPI/Swagger), Next.js
(App Router), TanStack Query, Tailwind CSS, React Hook Form + Zod,
PostgreSQL + PostGIS, Prisma, Redis, BullMQ, Stripe, Mapbox, Docker e
Docker Compose. Detalhes completos em
[docs/TARGET_ARCHITECTURE.md](docs/TARGET_ARCHITECTURE.md).
