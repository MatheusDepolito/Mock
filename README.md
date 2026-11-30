# Mockp

Mockp é uma plataforma imobiliária que conecta clientes, corretores e
corretoras.

**Estado**: a **Fase 7 — App Next.js e áreas por persona** está
`In Progress`; as Fases 0 a 6 estão `Completed` e as Fases 8 e 9
`Pending`. A Fase 6 continua sendo a última fase concluída. As subtarefas
7.0 a 7.10.1 concluíram a abertura, o planejamento, o spike isolado de
compatibilidade, a fundação mínima de `apps/web`, o gate de consumo de
`libs/api-client`, a configuração client-safe, a fundação visual do web, a
página de readiness da API, as áreas vazias por persona, os smoke tests de
navegador, a imagem Docker do web e a instalação focada nas imagens da API e
do worker.
O status detalhado, por fase e subtarefa, e os riscos
residuais estão no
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

- **Fase corrente**: Fase 7 — App Next.js e áreas por persona —
  `In Progress`. **Última fase concluída**: Fase 6 — Tailwind, `libs/ui` e
  Storybook — `Completed` (ADR 010 `Accepted`). Fases 0 a 6 `Completed`;
  Fases 8 e 9 `Pending`. A fonte única do status é o
  [roadmap](docs/IMPLEMENTATION_ROADMAP.md#fase-corrente); os riscos
  residuais aceitos, com seus gatilhos, estão em
  [Riscos residuais e gatilhos](docs/IMPLEMENTATION_ROADMAP.md#riscos-residuais-e-gatilhos).
- **O que já existe**: workspace Yarn 4 + Nx; `apps/api` (NestJS, com
  health checks, readiness real contra PostgreSQL/PostGIS e Redis,
  Prisma e repositories por agregado); `apps/worker` e `libs/queue`
  (BullMQ); `libs/config`; `libs/api-client` (tipos gerados e cliente
  `openapi-fetch` a partir do contrato OpenAPI versionado, com
  `contract:check` no `yarn validate`); infraestrutura local via Docker
  Compose (PostgreSQL/PostGIS e Redis); Dockerfiles da API, do worker e do web;
  `apps/web`, fundação mínima em Next.js (App Router, build standalone), com
  `@mockp/config/client`, a leitura server-side de `WEB_API_BASE_URL`, os
  estilos de `libs/ui` via Tailwind e a fonte Inter local (porta 3000); a
  landing mostra o readiness da API via TanStack Query e
  `@mockp/api-client` (exige `WEB_API_BASE_URL`); áreas vazias `/customer`,
  `/agent`, `/manager` e `/admin`, sem autenticação; smoke tests com
  Playwright por `yarn nx run web:e2e` (fora do `yarn validate`; exige o
  Chromium do Playwright instalado).
- **O que já existe**: `libs/ui`, com tokens e CSS exportados, componentes
  base, guardas arquiteturais, fronteiras de cliente e Storybook validado.
- **O que ainda não existe**: autenticação, domínio de
  negócio exposto por HTTP e os adapters de Stripe e Mapbox.
- Segue [docs/IMPLEMENTATION_ROADMAP.md](docs/IMPLEMENTATION_ROADMAP.md),
  que define o status de cada fase (`Pending`, `In Progress`,
  `Completed`, `Blocked`).
- Este README deve ser atualizado, na mesma alteração que o roadmap,
  sempre que a fase corrente mudar.

## Validação local

`yarn validate` é o comando oficial de validação antes de concluir
qualquer tarefa — roda `format:check`, o lint do workspace (incluindo
arquivos de configuração na raiz) e, via `validate:nx`, os targets
cacheáveis do Nx (`lint`, `typecheck`, `test`, `build` de todos os
projetos e `api:test:integration`). Um hook `pre-commit` do Husky
executa `yarn validate` automaticamente antes de cada commit local —
isso é uma proteção de desenvolvimento, não substitui CI. Em ambientes
sem Git (ex.: imagens Docker), desabilite a instalação/execução dos
hooks com `HUSKY=0` (ex.: `HUSKY=0 yarn install`).

## Stack (planejada)

TypeScript strict, Yarn 4, Nx, NestJS (REST + OpenAPI/Swagger), Next.js
(App Router), TanStack Query, Tailwind CSS, React Hook Form + Zod,
PostgreSQL + PostGIS, Prisma, Redis, BullMQ, Stripe, Mapbox, Docker e
Docker Compose. Detalhes completos em
[docs/TARGET_ARCHITECTURE.md](docs/TARGET_ARCHITECTURE.md).
