# Roadmap de implementação

Este documento divide a construção do skeleton técnico do Mockp e do MVP
em fases pequenas e sequenciais: o skeleton nas Fases 0 a 9 e o MVP nas
Fases 10 a 15. **As fases devem ser executadas uma de cada vez,
na ordem descrita.** Não é permitido implementar múltiplas fases
simultaneamente, nem antecipar entregáveis de uma fase futura durante
uma fase anterior, sem autorização explícita do responsável pelo
projeto.

Cada fase só é considerada iniciada após a fase anterior atender a seus
critérios de aceite.

Exceção, pela [ADR 014](adr/014-mvp-scope-and-phase-order.md): a Fase 8 está
adiada e não é pré-requisito da Fase 9. A ordem passa a ser a Fase 9 e,
depois, as Fases 10 a 15, em sequência.

## Controle de status das fases

Cada fase tem um campo **Status**, com um dos valores:

- `Pending` — ainda não iniciada.
- `In Progress` — em execução no momento.
- `Completed` — concluída e validada.
- `Blocked` — iniciada mas impedida de prosseguir (a razão do bloqueio
  deve ser registrada na própria fase).

Regras de controle:

- **Somente uma fase pode estar `In Progress`** por vez em todo o
  roadmap.
- A Fase 0 só pode ser marcada como `Completed` após a aprovação final
  da revisão documental pelo responsável pelo projeto — não
  automaticamente ao final de uma tarefa de edição de documentação.
- O [README.md](../README.md) deve sempre mostrar a fase corrente
  (a que está `In Progress`, ou a última `Completed` se nenhuma
  estiver `In Progress`).
- Ao concluir uma fase, o README.md e este roadmap devem ser
  atualizados **na mesma alteração** (mesmo commit/tarefa), nunca em
  momentos separados.
- Nenhuma fase futura pode ser antecipada sem autorização explícita do
  responsável pelo projeto, mesmo que o status permita tecnicamente.

## Fase corrente

Nenhuma fase está `In Progress`. A última fase concluída é a **Fase 9 —
Validação integrada do skeleton**. As Fases 0 a 7 e 9 estão `Completed`; as
Fases 8 e 10 a 15 `Pending`.
Esta seção é a **fonte única do status** das fases e
subtarefas; `AGENTS.md` e `README.md` apenas apontam para cá. O detalhamento de cada fase está na sua própria
seção, abaixo.

| Fase                                                                            | Status      | Resumo                                                                                                                                         |
| ------------------------------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| [0 — Fundação e revisão documental](#fase-0--fundação-e-revisão-documental)     | `Completed` | Revisão documental aprovada pelo responsável.                                                                                                  |
| [1 — Yarn 4 e Nx](#fase-1--yarn-4-e-nx-bootstrap-do-monorepo)                   | `Completed` | Workspace Yarn 4 + Nx.                                                                                                                         |
| [2 — API NestJS](#fase-2--api-nestjs-skeleton-da-api)                           | `Completed` | Skeleton de `apps/api` e `libs/config`.                                                                                                        |
| [3 — Docker, PostGIS, Redis e Prisma](#fase-3--docker-postgis-redis-e-prisma)   | `Completed` | Tarefas 3.0 a 3.6; ADR 006/007/008 `Accepted`; readiness real; Dockerfile da API.                                                              |
| [4 — Worker e BullMQ](#fase-4--worker-e-bullmq)                                 | `Completed` | Subtarefas 4.1 a 4.7; `libs/queue`, `apps/worker`, Dockerfile do worker.                                                                       |
| [5 — OpenAPI e api-client](#fase-5--openapi-e-api-client)                       | `Completed` | Subtarefas 5.0 a 5.13 (incl. 5.10-B); contrato OpenAPI versionado, `libs/api-client`, `contract:check` no `yarn validate`; ADR 009 `Accepted`. |
| [6 — Tailwind, `libs/ui` e Storybook](#fase-6--tailwind-libsui-e-storybook)     | `Completed` | 6.0 a 6.9 (inclui 6.5a, 6.5b, 6.6.1 e 6.8.1) `Completed`; ADR 010 `Accepted`; tokens, guardas e Storybook validados.                           |
| [7 — App Next.js e áreas por persona](#fase-7--app-nextjs-e-áreas-por-persona)  | `Completed` | 7.0 a 7.11 (inclui 7.10.1) `Completed`; ADR 011 `Accepted`; `apps/web` com health, áreas vazias, smoke tests e imagem própria.                 |
| 8 — Adapters Stripe e Mapbox em sandbox                                         | `Pending`   | Adiada pela ADR 014; não é pré-requisito da Fase 9.                                                                                            |
| [9 — Validação integrada do skeleton](#fase-9--validação-integrada-do-skeleton) | `Completed` | 9.1 a 9.3 (com 9.2.1, 9.2.2 e 9.3.1) `Completed`; profiles padrão e `full` validados.                                                          |
| [10 — Autenticação](#fase-10--autenticação)                                     | `Pending`   | MVP.                                                                                                                                           |
| [11 — Corretores e corretoras](#fase-11--corretores-e-corretoras)               | `Pending`   | MVP.                                                                                                                                           |
| [12 — Imóveis](#fase-12--imóveis)                                               | `Pending`   | MVP.                                                                                                                                           |
| [13 — Busca pública](#fase-13--busca-pública)                                   | `Pending`   | MVP.                                                                                                                                           |
| [14 — Mapa](#fase-14--mapa)                                                     | `Pending`   | MVP.                                                                                                                                           |
| [15 — Contatos](#fase-15--contatos)                                             | `Pending`   | MVP.                                                                                                                                           |

Nenhuma fase futura pode ser iniciada sem autorização explícita: as Fases
8 e 10 a 15 permanecem `Pending`. A Fase 7 está encerrada; a Fase 8 está adiada
([ADR 014](adr/014-mvp-scope-and-phase-order.md)), e cada fase só começa com
autorização explícita; nenhuma subtarefa autoriza, por si só, commit, branch
ou push.

Fora das fases, a
[entrega transversal de CI no GitHub Actions](#entrega-transversal--ci-no-github-actions)
está `Completed`; ela não é uma fase e não altera a tabela acima. O mesmo
vale para a
[entrega transversal de infraestrutura na CI](#entrega-transversal--infraestrutura-na-ci),
que também está `Completed`.

## Riscos residuais e gatilhos

Registro único dos riscos residuais aceitos. Cada linha aponta para o
local de origem (onde está o detalhamento) e para o **gatilho de
revisão** — a condição em que o risco deve ser reavaliado. Um gatilho
é um critério de revisão, não uma decisão: qualquer ação decorrente
exige autorização explícita.

| Risco residual                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Origem                                      | Gatilho de revisão                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| O timeout do probe de readiness do PostgreSQL garante prazo finito de resposta, mas não cancela necessariamente uma tentativa física de conexão pendente em falha extrema de rede; `connectionTimeoutMillis` não foi adicionado ao `PrismaService` compartilhado.                                                                                                                                                                                                                                                                                                                                                                                     | Fase 3, Tarefa 3.4                          | Primeiro uso do `PrismaService` por um Controller/serviço de domínio, ou qualquer incidente de readiness pendurado.                              |
| O isolamento por banco lógico `1` do Redis nos testes reais e no preflight do worker é convenção, não garantia técnica; o preflight mitiga, não elimina execução concorrente.                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Fase 4, 4.5, 4.6 e 4.7                      | Segundo consumidor real do Redis do Compose, ou execução concorrente de testes.                                                                  |
| `host.docker.internal` (caminho container → Redis/PostgreSQL do host) só existe no Docker Desktop. Revisto na CI.3 e na INF.1 e mantido: o job `validate` não usa Docker, e no `validate-infra` os testes rodam no próprio runner e acessam os `services` por `localhost`. Revisto na 9.3: o profile `full` não usa `host.docker.internal` (os containers se alcançam pelo nome do serviço), então a Fase 9 não depende dele.                                                                                                                                                                                                                         | Fase 3, 3.5; Fase 4, 4.6 e 4.7; CI.3; INF.1 | Execução de containers em Linux nativo, `validate:infra` na CI ou novo uso de `host.docker.internal`.                                            |
| O grafo de workspaces está duplicado nos Dockerfiles da API, do worker e (só no estágio de build) do web; um workspace novo exige ajustar os três (há guarda automática no `yarn validate` desde a 5.10-B) e atualizar a sentinela de `apps/api/test/dockerfile-workspaces.spec.ts` (lista fixa de workspaces).                                                                                                                                                                                                                                                                                                                                       | Fase 4, 4.6 e 4.7; Fase 5, 5.10-B           | Criação de qualquer workspace novo (`apps/web`, `libs/ui`, …) ou novo Dockerfile.                                                                |
| **Resolvido na Fase 9 (9.1 e 9.3)**: o Dockerfile do worker foi exercitado pelo profile `full` (worker saudável, UID 1000, processando `system.ping`), inclusive em cópia limpa.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Fase 4, 4.6 e 4.7                           | Mudança no Dockerfile do worker ou no profile `full`.                                                                                            |
| A ADR 006 mantém divergências factuais apenas reportadas, sem alteração: a seção "Dockerfile da API e Prisma" lista só `libs/config`, e há menções ao catálogo original de 4 papéis globais (superseded pela ADR 007; o seed atual tem 2). A ADR permanece `Accepted`.                                                                                                                                                                                                                                                                                                                                                                                | Fase 3, 3.5 e 3.6; Fase 4, 4.6 e 4.7        | Próxima alteração autorizada da ADR 006 ou do Dockerfile da API.                                                                                 |
| O mecanismo de propagação de `X-Request-Id` HTTP → job foi comprovado na 9.2 somente por rota de teste; nenhum endpoint de produção enfileira jobs, então a propagação num endpoint real segue não comprovada.                                                                                                                                                                                                                                                                                                                                                                                                                                        | Fase 4, 4.7; Fase 9, 9.2                    | Primeiro endpoint HTTP que enfileire um job.                                                                                                     |
| Warning de peer `typescript ^5.x` × 6.0.3 do `openapi-typescript` aceito como exceção documentada (sem override, sem `resolutions`, sem `--legacy-peer-deps`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Fase 5, 5.1, 5.2 e ADR 009 (D7)             | Nova versão do `openapi-typescript` com suporte ao TypeScript 6, ou troca de versão do TypeScript.                                               |
| `contract:check` roda com `cache: false` e custa tempo no `yarn validate` (32 s totais com cache do Nx desligado, 13,8 s no `run-many` principal, medidos na 5.10). Revisto na CI.3 e mantido: em 5 execuções verdes no runner, o passo `yarn validate` levou de 55 a 68 s e o `run-many` principal do Nx, de 41,9 a 49,7 s; o log não isola o tempo do `contract:check`.                                                                                                                                                                                                                                                                             | Fase 5, 5.10 e 5.11; CI.3                   | Job `validate` acima de 5 min, ou duração do `yarn validate` incomodar o fluxo.                                                                  |
| As dependências de runtime do NestJS estão no `package.json` da raiz, então as imagens da API e do worker as recebem por igual (por exemplo, `swagger-ui-dist` no worker). O custo das dependências de UI nessas imagens foi resolvido na 7.10.1: de ~2,18 GB para ~0,88 GB (API) e ~0,46 GB (worker).                                                                                                                                                                                                                                                                                                                                                | Fase 6, D14; 7.10.1                         | Reduzir mais essas imagens: mover dependências entre manifests, com autorização própria.                                                         |
| O Storybook no `validate:nx` (D13 da ADR 010) aumentou a duração do `yarn validate`. Medido na 6.7: sem cache, de ~38,6 s (2 execuções) para ~43,5 s (mediana de 5, de 38,9 a 46,7 s), cerca de +13%; com cache quente, de 14,2 s para 15,2 s; `storybook:build` a frio ~9,6 s (mediana de 3), ~50 ms em acerto de cache e ~5,2 s após alterar uma story; 57 stories e ~7,8 MB. A D13 não foi alterada: reavaliar se o custo incomodar. Revisto na CI.3 e mantido: em 5 execuções verdes no runner, o passo `yarn validate` levou de 55 a 68 s e o build do Vite dentro do Storybook, de 6,25 a 7,65 s, que não é o tempo total do `storybook:build`. | Fase 6, D13 e 6.7; CI.3                     | Job `validate` acima de 5 min, ou duração do `yarn validate` incomodar o fluxo.                                                                  |
| `libs/ui` é ESM com imports relativos sem extensão (D6b da ADR 010): só roda em bundlers (Vite, Storybook, Next), não no Node nativo.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Fase 6, D6b e 6.1                           | Qualquer script Node que precise importar `libs/ui`.                                                                                             |
| O token `border` permanece adequado para divisores decorativos, mas não para limites de controle; a correção de contraste do `Button secondary` fica pendente e não bloqueia o fechamento da Fase 6.                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Fase 6, 6.8 e 6.9                           | Autorização separada para revisar o contrato de contraste com o Figma ou corrigir o componente.                                                  |
| `apps/web` usa webpack no `serve` e Turbopack no `build` (ADR 011), e os dois podem divergir.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Fase 7, 7.7                                 | Divergência observada entre desenvolvimento e build, ou libs passarem a ser legíveis pelo Turbopack.                                             |
| Os SHAs das actions são atualizados manualmente, e o repositório não os exige (`sha_pinning_required: false`, `allowed_actions: all`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | CI, ADR 012; CI.3                           | Nova release de uma das actions ou aviso de descontinuação.                                                                                      |
| A infraestrutura real roda na CI no check obrigatório `validate-infra`, mas as imagens dos `services` são referenciadas por tag (podem mudar sem alteração no repositório), e uma falha ao baixá-las ou iniciá-las bloqueia o merge. Revisto na INF.2.                                                                                                                                                                                                                                                                                                                                                                                                | CI, ADR 013; INF.1 e INF.2                  | Mudança de imagem no `docker-compose.yml` ou no workflow, falha do job sem mudança no repositório, Fase 8 ou mudança de persistência ou de fila. |
| **Resolvido na 9.2.1**: o teste de CAS do `PropertyRepository` falhou em duas execuções locais do `yarn validate:infra` porque a criação usava o relógio da aplicação e a atualização, o `now()` do banco. As duas passaram a usar o relógio do banco.                                                                                                                                                                                                                                                                                                                                                                                                | INF.1; Fase 9, 9.2 e 9.2.1                  | Nova ocorrência da falha.                                                                                                                        |
| No profile `full`, a saúde do worker é a existência de um worker conectado à fila (D4): não distingue réplicas, então um container sem consumo aparece saudável se outro worker estiver conectado ao mesmo Redis.                                                                                                                                                                                                                                                                                                                                                                                                                                     | Fase 9, D4 e 9.1                            | Segunda réplica do worker, outro consumidor no mesmo Redis ou deploy fora do ambiente local.                                                     |
| O profile `full` não entra na CI (D7): uma mudança nos Dockerfiles ou no `docker-compose.yml` pode quebrar a execução conjunta sem que os checks acusem.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Fase 9, D7 e 9.1                            | Mudança em Dockerfile ou no profile `full`, ou falha de execução conjunta observada.                                                             |

---

## Fase 0 — Fundação e revisão documental

**Status**: Completed — a revisão documental foi aprovada pelo
responsável pelo projeto.

**Objetivo**: estabelecer e manter atualizada a fonte de verdade de
produto e arquitetura antes de qualquer código.

**Entregáveis**:

- README.md, AGENTS.md.
- docs/PRODUCT_CONTEXT.md, docs/TARGET_ARCHITECTURE.md,
  docs/REFERENCE_REPOSITORY.md, docs/IMPLEMENTATION_ROADMAP.md.
- ADRs 001 a 004 em docs/adr/.
- Identificação do repositório de referência
  (`C:\dev\mockp\Mockp`, ver [docs/REFERENCE_REPOSITORY.md](REFERENCE_REPOSITORY.md)).

**Validações**:

- Revisão humana do conteúdo documental (consistência entre documentos).
- Nenhum arquivo de código, configuração executável ou dependência
  presente no repositório.

**Critérios de aceite**:

- Todos os documentos listados existem, não se contradizem, e refletem
  as decisões aprovadas (Stripe/Mapbox em sandbox, Docker profiles,
  ordem de fases sem dependência circular, contrato de erro,
  correlation ID, health checks e rate limiting, `system.ping` sem
  endpoint público, propriedade dos design tokens em `libs/ui`,
  `libs/config` com entrypoints separados, modelo de dados
  esclarecido).
- Este roadmap está referenciado a partir do README.md, e o README.md
  mostra a fase corrente.
- Aprovação final da revisão documental concedida pelo responsável pelo
  projeto ao autorizar o início da Fase 1.

---

## Fase 1 — Yarn 4 e Nx (bootstrap do monorepo)

**Status**: Completed — aprovada tecnicamente pelo responsável pelo
projeto.

**Objetivo**: preparar o ambiente de workspace sem ainda gerar código de
aplicação.

**Entregáveis**:

- Configuração do Yarn 4 (`.yarnrc.yml`, `packageManager`).
- Workspace Nx inicializado, sem apps ou libs de negócio ainda.
- Configuração base de TypeScript strict, lint e formatação para o
  monorepo.

**Validações**:

- `yarn install` executa sem erros.
- `yarn nx show projects` executa sem erros (lista vazia é aceitável).
- `yarn nx report` executa sem erros e reporta as versões do
  workspace.
- Typecheck da configuração base (`tsconfig` raiz) sem erros.
- Lint dos arquivos de configuração suportados (ex.: arquivos de
  configuração do Nx, do TypeScript e do lint em si) sem erros.
- `format:check` sem erros.

`nx graph` (modo interativo) não é usado como critério obrigatório de
validação desta fase — é apenas uma ferramenta de inspeção manual
opcional.

**Critérios de aceite**:

- Estrutura de workspace criada conforme
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md), sem nenhuma
  lógica de aplicação ainda.

---

## Fase 2 — API NestJS (skeleton da API)

**Status**: Completed — implementação concluída e revisão técnica
aprovada pelo responsável pelo projeto.

**Objetivo**: ter a API NestJS operacional com as convenções técnicas
obrigatórias, sem endpoints de negócio.

**Entregáveis**:

- App `apps/api` com NestJS, prefixo `/api` e versionamento `/v1`.
- `GET /api/v1/health/live` (confirma somente que o processo está
  vivo) e `GET /api/v1/health/ready` (nesta fase, antes de existir
  qualquer infraestrutura externa, confirma somente a inicialização da
  aplicação — passa a checar PostgreSQL/PostGIS e Redis a partir da
  Fase 3).
- Swagger UI em `/docs` e OpenAPI JSON em `/docs-json`.
- `ValidationPipe` global (`transform: true`, `whitelist: true`,
  `forbidNonWhitelisted: true`).
- RFC Problem Details para erros (campos `type`, `title`, `status`,
  `detail`, `instance`, `code`, `requestId`, `errors` opcional; content
  type `application/problem+json`), incluindo o catálogo mínimo do
  skeleton (`VALIDATION_ERROR`, `INTERNAL_SERVER_ERROR`,
  `RATE_LIMIT_EXCEEDED`, `SERVICE_UNAVAILABLE`, `NOT_FOUND`) — ver
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md), seção 4.
- Correlation ID via header `X-Request-Id` (gerado, validado, ecoado na
  resposta e refletido em `requestId`) — ver
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md), seção 4.
- Logging estruturado, Helmet, CORS por allowlist, rate limiting
  (com liveness, readiness, Swagger UI e `/docs-json` isentos), graceful
  shutdown.
- Adaptador HTTP Express e logger Pino (`nestjs-pino`), conforme
  [ADR 005](adr/005-api-runtime.md).
- `libs/config` (`@mockp/config`) criada com o entrypoint server-only
  (`@mockp/config/server`), validando o ambiente da API com Zod —
  entrypoint client-safe fica para a Fase 7.

**Validações**:

- API sobe localmente (`nx serve api`) sem banco de dados configurado
  ainda; `GET /api/v1/health/ready` responde de forma coerente
  verificando apenas a inicialização da aplicação nesta fase.
- Swagger UI acessível e OpenAPI JSON válido.
- Requisição inválida retorna erro no formato Problem Details completo,
  com `application/problem+json`, `code: VALIDATION_ERROR` e `errors`
  no formato `Record<string, string[]>`.
- Header `X-Request-Id` enviado pelo cliente é reutilizado quando
  válido; valores ausentes ou inválidos são substituídos por um UUID
  gerado pela API.
- Chamadas repetidas a `/api/v1/health/live`, `/api/v1/health/ready`,
  `/docs` e `/docs-json` não são bloqueadas pelo rate limiting; demais
  endpoints seguem a política global.

**Critérios de aceite**:

- Todas as convenções da seção 4 de
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md) implementadas
  exatamente como documentado.
- Nenhuma regra de camada (Controller/Service/Repository) violada, ainda
  que não existam domínios de negócio nesta fase.

---

## Fase 3 — Docker, PostGIS, Redis e Prisma

**Status**: Completed — anterior à Fase 4, que também está
`Completed` (ver seção própria). Tarefa 3.0 (abertura
documental e especificação técnica), Tarefa 3.1 (Docker Compose com
PostGIS e Redis) e **Tarefa 3.2** (Prisma, schema, migration inicial e seed)
**concluídas e aprovadas** via
[ADR 006](adr/006-persistence-and-local-infrastructure.md) e
[ADR 007](adr/007-multi-tenant-workspace-foundation.md) (ambas
`Accepted` — ADR 007 supersede **exclusivamente a modelagem de dados**
da ADR 006; as decisões de infraestrutura/pipeline da ADR 006
continuam válidas). A infraestrutura local já existe:
`docker-compose.yml` com os serviços `postgres`
(`postgis/postgis:18-3.6`) e `redis` (`redis:8.8.2-alpine`), sem
`container_name`/`profiles`, healthchecks, volumes nomeados separados,
bancos `mockp` e `mockp_test` criados deterministicamente;
`DATABASE_URL`/`REDIS_URL` obrigatórias no `ServerConfig`,
`TEST_DATABASE_URL` exclusiva de testes/scripts. `schema.prisma`, a
migration inicial e o seed **implementam as 15 entidades multi-tenant
da ADR 007**, validados offline e em banco limpo — auditoria
independente aprovou o resultado (ver "3.2" abaixo). Até o final da
Tarefa 3.2, nenhum Dockerfile da API havia sido criado ainda — isso não
é mais o estado atual (ver "3.5" abaixo). **A Tarefa 3.3 está
`Completed`**.
Planejamento arquitetural **concluído e aprovado**:
[ADR 008](adr/008-runtime-persistence-and-repositories.md) está
`Accepted`. **As subtarefas 3.3.1 a 3.3.6 estão `Completed` e
aprovadas** — ver "3.3" abaixo para o detalhamento de cada uma. **A
subtarefa 3.3.7** (`PropertyRepository`/`PropertiesModule`) está
**`Completed` e aprovada** — implementada e commitada isoladamente
(`9e0a1dc`). **A subtarefa 3.3.8** (validação integrada e fechamento
documental) está **`Completed` e aprovada**. **A Tarefa 3.4**
(readiness real e testes de falha das dependências) está **`Completed`
e aprovada tecnicamente** — `GET /api/v1/health/ready` já checa
PostgreSQL/PostGIS e Redis de verdade (ver "3.4" abaixo para o
detalhamento). **A Tarefa 3.5** (Dockerfile da API) está **`Completed`
e aprovada tecnicamente** — `apps/api/Dockerfile` já existe, builda com
sucesso e a API já inicia a partir da imagem gerada (ver "3.5" abaixo
para o detalhamento). **A Tarefa 3.6** (validação integrada e
fechamento documental) está **`Completed` e aprovada tecnicamente** —
checklist de ponta a ponta da Fase 3 aprovado sem nenhum item pendente
(ver "3.6" abaixo para o detalhamento). **A Fase 3 está `Completed`.**

**Objetivo**: provisionar a infraestrutura local (profile padrão) e
modelar o núcleo de dados inicial.

**Subtarefas**:

- **3.1 — Docker Compose com PostGIS e Redis**: criar
  `docker-compose.yml` (profile padrão) com os serviços PostgreSQL/
  PostGIS e Redis conforme a ADR 006 (imagens fixadas, sem
  `container_name`, sem `profiles`, health checks, volumes nomeados
  separados); adicionar `DATABASE_URL`/`REDIS_URL` ao `.env.example`
  (valores locais não secretos) e ao schema Zod server-only.
- **3.2 — Prisma, schema, migration inicial e seed**: Prisma `7.10.0` e
  seus arquivos de configuração (`prisma.config.ts`,
  `prisma.migrate.config.ts`, `prisma.test.config.ts`,
  `prisma/prisma-config.shared.ts`) **já foram criados**, sob a
  autoridade da [ADR 006](adr/006-persistence-and-local-infrastructure.md)
  para infraestrutura/Prisma-configuração/pipeline (inalterada). A
  modelagem de dados **já foi reimplementada** e validada, tanto
  offline quanto em banco limpo (Etapa B), para o schema final de 15
  entidades definido pela
  [ADR 007](adr/007-multi-tenant-workspace-foundation.md) (`Accepted`,
  autoridade da modelagem):
  - remoção de `BrokerageMembership`/`BrokerageMemberRole`,
    substituídos por `WorkspaceMembership`/`WorkspaceMembershipRole`;
  - `Workspace` como fronteira de tenant (`INDIVIDUAL`/`BROKERAGE`),
    com `WorkspaceAgent`;
  - UUIDv7 (`dbgenerated("uuidv7()")`) em toda entidade com ID não
    determinístico, **exceto `Role.id`** (catálogo versionado e
    determinístico, sem default, sempre explícito — ajuste aprovado
    após a primeira reimplementação);
  - `citext` para `email`/`slug`/`licenseNumber`/`jurisdictionCode`
    (`jurisdictionCode` ajustado após a primeira reimplementação);
  - `Address` com estrutura internacional completa (`addressLine1`
    obrigatório, `addressLine2`/`district` opcionais — ajuste aprovado
    após a primeira reimplementação);
  - PostGIS e índice GiST em `Address.location` (mantidos da ADR 006);
  - FKs compostas de isolamento de tenant;
  - índices auxiliares de FK em `AuthIdentity.userId`,
    `UserRole.roleId` e `AgentLicense.agentProfileId` (ajuste aprovado
    após a primeira reimplementação);
  - lifecycle explícito (`status`, timestamps, `version`) nas entidades
    aplicáveis;
  - `CHECK`s de coerência status/timestamp e de normalização de
    formato definidos pela ADR 007;
  - seed reduzido a `CUSTOMER` (`...001`) e `ADMIN` (`...004`);
  - migration inicial **reescrita do zero**, não incremental (nenhuma
    migration foi publicada/commitada em nenhum ambiente compartilhado
    antes desta aplicação).
  - **Etapa B concluída**: volume PostgreSQL recriado, migration
    aplicada via `db:migrate:deploy`/`db:migrate:deploy:test` em
    `mockp` e `mockp_test`, seed executado duas vezes em cada banco
    (idempotência confirmada), estrutura (15 tabelas + `_prisma_migrations`,
    **23 `CHECK`s do domínio Mockp** — 24 no total do schema `public`,
    contando `spatial_ref_sys_srid_check`, próprio da extensão
    PostGIS, não do domínio —, 17 FKs, índices tenant-scoped, GiST,
    `citext`) conferida em ambos, e provas negativas/positivas
    executadas em `mockp_test` dentro de uma transação com rollback
    (sem fixtures remanescentes). **`Completed`** — aprovada por
    auditoria independente (schema, migration, seed, provas em banco
    limpo, `yarn validate` com 34 testes de integração).
- **3.3 — `PrismaModule`, `RedisModule` e repositories por agregado**:
  `PrismaService`/`PrismaModule` (via `PrismaPg`), módulo de conexão
  Redis, e repositories orientados aos agregados do modelo da ADR 007
  — ex.: `UserRepository`, `WorkspaceRepository` (`Brokerage` é perfil
  exclusivo do agregado `Workspace`, não um agregado próprio) e
  `PropertyRepository` (`Address` pertence ao agregado `Property`).
  Toda operação tenant-scoped exige `workspaceId` explícito no
  repository. **`Completed`** (Tarefa 3.2 concluída). Planejamento
  arquitetural **concluído e aprovado**:
  [ADR 008](adr/008-runtime-persistence-and-repositories.md) está
  `Accepted`, incluindo `RuntimeConfigModule` (único módulo global),
  `PrismaModule`/`RedisModule` estáticos não-globais, conexões lazy,
  `RedisService` por composição, contratos dos repositories, CAS e
  locks, catálogo de erros internos, a antecipação de `validate:infra`
  para esta tarefa, e a substituição pontual da decisão de UUID raw de
  `Address` da ADR 006. Divisão em oito subtarefas (ADR 008 §8):
  - **3.3.1 — `RuntimeConfigModule` e `RedisModule`/`RedisService` +
    testes offline**: **`Completed`** — aprovada tecnicamente.
    `RuntimeConfigModule` (global, fornece `SERVER_CONFIG`),
    `RedisModule` (estático, não-global) e `RedisService` (composição
    sobre `ioredis@6.0.0`, conexão lazy, timeouts finitos, erros
    normalizados via `RedisUnavailableError`, shutdown seguro) já
    existem no código e já estão importados em `AppModule`. A
    integração com o Redis é **exclusivamente lazy** — nenhum teste
    offline abre socket real, e sua existência sozinha **não representava
    readiness real** (isso passou a ser coberto pela Tarefa 3.4,
    `Completed` — ver abaixo).
  - **3.3.2 — `PrismaModule`/`PrismaService` + testes offline**:
    **`Completed`** — aprovada tecnicamente. `PrismaService`
    (`@Injectable()`, estende o `PrismaClient` gerado localmente,
    implementa `OnModuleDestroy`) injeta `SERVER_CONFIG` e constrói
    `PrismaPg` usando exclusivamente `config.databaseUrl`; `PrismaModule`
    (estático, não-global, `providers`/`exports: [PrismaService]`) já
    existem no código e já estão importados em `AppModule`. **A conexão
    com o Prisma é exclusivamente lazy** — nenhum `OnModuleInit`,
    nenhum `$connect()` eager, nenhuma query durante o bootstrap,
    nenhum teste offline abre conexão PostgreSQL real;
    `onModuleDestroy()` aguarda (`await`) `this.$disconnect()`. Sua
    existência sozinha **não representava readiness real** (isso passou
    a ser coberto pela Tarefa 3.4, `Completed` — ver abaixo).
  - **3.3.3 — Composição offline do `AppModule`**: **`Completed`** —
    aprovada tecnicamente. Composição somente com módulos já
    funcionais — `RuntimeConfigModule` + `PrismaModule` + `RedisModule`
    já wired nas subtarefas 3.3.1–3.3.2, incluindo a prova de instância
    única de `PrismaService` e `RedisService` no grafo Nest, exatamente
    conforme ADR 008 §7.2/§8. Os 34 testes de integração offline
    existentes continuam verdes sem alteração de comportamento.
  - **3.3.4 — Harness de infraestrutura real + primeiros testes
    reais**: **`Completed`** — aprovada tecnicamente. Cria
    `apps/api/test/infra/` (config dedicado, target
    `api:test:integration:infra`, comando raiz `yarn validate:infra`,
    `TRUNCATE` guardado sobre as tabelas mutáveis, execução serial —
    ADR 008 §7.5), e os primeiros testes reais: `PrismaService`
    executando uma query real, `RedisService.ping()` real (só
    `connect`/`PING`, nenhuma escrita — ADR 008 §7.6).
  - **3.3.5 — `UserRepository`/`UsersModule`**: **`Completed`** —
    aprovada tecnicamente. Implementação completa (ADR 008 §4.1):
    `createWithCredential`, `createWithAuthIdentity`, `findById`,
    `findByEmail`, com a validação de `roleNames` (vazio → duplicata →
    existência no catálogo) antes de qualquer query, mais testes
    offline, reais (`DUPLICATE_EMAIL`/`DUPLICATE_AUTH_IDENTITY`) e de
    contrato de `AgentLicense`. `AppModule` passou a importar
    `UsersModule` nesta subtarefa.
  - **3.3.6 — `WorkspaceRepository`/`WorkspacesModule`**:
    **`Completed`** — aprovada tecnicamente. `createIndividualWorkspace`
    e `createBrokerageWorkspace` (ambos totalmente atômicos em uma
    única transação, ADR 008 §4.2), mais `findById`, com testes
    offline/reais (`OWNER_NOT_FOUND`, `AGENT_PROFILE_REQUIRED`,
    `DUPLICATE_WORKSPACE_SLUG`) e de contrato da FK composta
    `WorkspaceAgent` ↔ `WorkspaceMembership`. `AppModule` passou a
    importar `WorkspacesModule` nesta subtarefa.
    **Contagem confirmada ao final da 3.3.6**: 132 testes unitários, 44
    testes de integração offline e 23 testes de integração com
    infraestrutura real.
  - **3.3.7 — `PropertyRepository`/`PropertiesModule`** (ADR 008 §4.3):
    **`Completed`** — aprovada tecnicamente. Implementação completa:
    `createProperty` (guarda de formato + transação com `SELECT`/
    `FOR UPDATE` sobre `WorkspaceAgent`, `INSERT` de `Property` via
    Prisma Client e `INSERT` de `Address` via SQL raw parametrizado),
    `findByIdInWorkspace` e `updatePropertyStatus` (CAS via `UPDATE`/
    `WHERE version = $expected`, máquina de estados de timestamps
    conforme ADR 007), com testes offline, reais e de contrato para os
    `CHECK`s de formato/coerência e as FKs compostas de tenant. Commit
    isolado (`9e0a1dc`, 12 arquivos de código e testes), com revisão
    técnica final aprovada para commit antes da criação do commit.
  - **3.3.8 — Validação integrada e fechamento documental**:
    **`Completed`** — aprovada tecnicamente. Validação de ponta a ponta
    sem nenhum achado: HEAD e worktree limpo confirmados, `postgres`/
    `redis` saudáveis, suíte real apontando exclusivamente para
    `mockp_test`, `yarn validate` e `yarn validate:infra` aprovados,
    composição do `AppModule`, isolamento entre testes offline e reais,
    regras de camada (ADR 002) e ausência de alterações no contrato
    público confirmados, seguidos deste fechamento documental.
    **Contagem confirmada ao final da 3.3.8**: 168 testes unitários, 44
    testes de integração offline e 52 testes de integração com
    infraestrutura real. **A Tarefa 3.3 está `Completed`.**
- **3.4 — Readiness real e testes de falha das dependências**:
  **`Completed`** — aprovada tecnicamente. `GET /api/v1/health/ready`
  passou a checar PostgreSQL/PostGIS (via `PrismaService`, em uma
  transação com `set_config('statement_timeout', ..., true)`
  parametrizado seguido de `PostGIS_Version()`, validando que o
  resultado é uma string não vazia) e Redis (via `RedisService.ping()`,
  reaproveitado sem alteração), com as duas checagens iniciadas em
  paralelo e agregadas via `Promise.allSettled`. Saudável, responde
  `200` com `checks: { application: 'up', database: 'up', redis: 'up' }`;
  falha de qualquer dependência responde `503` em Problem Details,
  `code: SERVICE_UNAVAILABLE`, sem o campo `checks`, com `detail`
  estático identificando qual dependência falhou (nunca o erro bruto,
  `cause`, URL ou credenciais — inclusive nos logs, que registram só o
  nome lógico do check). `GET /api/v1/health/live` permanece
  independente de ambas. `HealthModule` passou a
  `imports: [PrismaModule, RedisModule]` (ADR 008 §2.4); nenhum
  Repository de infraestrutura foi criado, e a configuração
  compartilhada do `PrismaService` não foi alterada. Testes: unitários e
  de integração offline cobrindo sucesso, falha individual de cada
  dependência, resultado de PostGIS inválido, falha dupla, ausência de
  `checks` no `503`, correlation ID e isenção de rate limiting, todos
  com `PrismaService`/`RedisService` mockados via um novo hook
  `overrideProviders` em `create-test-app.ts` — `api:test:integration`
  continua 100% offline. Teste de integração real (`yarn validate:infra`)
  cobrindo o caminho feliz contra PostgreSQL/PostGIS e Redis reais,
  confirmando que a forma parametrizada de `set_config` funciona.
  **180 testes unitários, 49 testes de integração offline e 53 testes de
  integração com infraestrutura real confirmados ao final da 3.4.** Além
  dos testes automatizados, validação operacional manual autorizada
  separadamente confirmou, contra a API local: parar `redis` →
  `503`/`SERVICE_UNAVAILABLE` (`detail` identificando Redis) e liveness
  `200`; reiniciar `redis` → `200` novamente; parar `postgres` → mesmo
  padrão, `detail` identificando PostgreSQL; reiniciar `postgres` → `200`
  novamente — nunca os dois parados ao mesmo tempo, nunca
  `docker compose down`/`down -v`, ambos restaurados saudáveis ao final.
  **Risco residual aceito nesta tarefa**: o timeout do probe (`maxWait`/
  `statement_timeout`) garante um prazo finito de resposta, mas não
  cancela necessariamente uma tentativa física de conexão PostgreSQL
  ainda pendente em uma falha extrema de rede (fechar essa lacuna
  exigiria alterar a configuração compartilhada do `PrismaService`, o
  que não foi autorizado nesta tarefa).
- **3.5 — Dockerfile da API**: **`Completed`** — aprovada tecnicamente.
  `apps/api/Dockerfile` multi-stage (`build`/`runtime`), conforme
  [ADR 006](adr/006-persistence-and-local-infrastructure.md)
  ("Dockerfile da API e Prisma"): imagem-base fixada
  (`node:24.18.0-bookworm-slim`) e Yarn `4.12.0` (via Corepack) nos dois
  stages; contexto de build na raiz do monorepo; `HUSKY=0` no
  `yarn install --immutable`; Prisma Client gerado e API compilada via
  `yarn nx run api:build`, sem exigir `DATABASE_URL` no build; stage
  final rodando como usuário não-root (`node`), sem depender de
  `node_modules`/arquivos do host, com a lista mínima de arquivos Prisma
  da ADR 006 (nunca `prisma.test.config.ts` nem testes); `CMD` iniciando
  somente `node dist/apps/api/src/main.js`, sem migration automática no
  boot; `.dockerignore` correspondente na raiz. Validado: `yarn validate`
  aprovado; build real da imagem a partir da raiz; container iniciado
  contra o `postgres`/`redis` locais já existentes (via
  `host.docker.internal`, sem parar/recriar nenhum dos dois) com
  `GET /api/v1/health/live`/`GET /api/v1/health/ready` respondendo `200`;
  usuário não-root confirmado (`whoami` → `node`); ausência de
  `prisma.test.config.ts` e de qualquer fonte TypeScript não compilado
  na imagem confirmada; ausência de migration automática no boot
  confirmada via `/proc/1/cmdline`; comando explícito
  `yarn workspace api prisma migrate deploy --config prisma.migrate.config.ts`
  executado dentro da imagem exclusivamente contra `mockp_test` (host e
  nome do banco confirmados antes), idempotente (`No pending migrations
to apply`); container de teste encerrado ao final, sem alterar o
  profile `full` do Compose. Durante a validação, duas lacunas factuais
  da ADR 006 foram corrigidas (a decisão em si não mudou): o caminho
  real do `CMD` é `dist/apps/api/src/main.js`, não
  `dist/apps/api/main.js`; e o cache do Corepack, isolado por `$HOME`
  por padrão, precisou de `COREPACK_HOME` fixo e de `/app` com posse
  ajustada para `node`, para que nenhuma chamada de rede nem erro de
  permissão ocorresse em runtime — ver ADR 006 para o texto corrigido.
- **3.6 — Validação integrada e fechamento documental**: **`Completed`**
  — aprovada tecnicamente. Checklist de ponta a ponta desta fase
  verificado sem nenhum item pendente ou bloqueado:
  - **Compose sobe**: `docker compose up` do profile padrão já
    comprovado na Tarefa 3.1 (evidência histórica); `docker compose ps`
    confirmou nesta rodada que `postgres`/`redis` permanecem saudáveis,
    sem parar ou reiniciar nenhum dos dois (prova nova).
  - **Migration aplica**: `db:migrate:deploy:test` executado contra
    `mockp_test`, idempotente (`No pending migrations to apply` — prova
    nova); migration em banco limpo permanece evidência histórica da
    Tarefa 3.2, não repetida nesta rodada.
  - **Seed roda**: `db:seed:test` executado contra `mockp_test`,
    idempotente (`Seed complete: 2 role(s) in the catalog` — prova
    nova).
  - **Readiness reflete falha real**: evidência histórica da Tarefa 3.4
    (validação operacional manual, parada/recuperação individual de
    `redis`/`postgres`) — reaproveitada, não repetida nesta rodada.
  - **Dockerfile builda e inicia**: imagem reconstruída a partir da
    raiz do monorepo (manifest idêntico ao build da 3.5 — build
    reprodutível) e iniciada em um container novo e temporário, com
    liveness/readiness `200`, usuário `node` e ausência de migration
    automática (`/proc/1/cmdline`) reconfirmados (prova nova); container
    de teste encerrado ao final.
  - Adicionalmente, confirmados nesta rodada: índice GiST em
    `addresses.location` (via `pg_indexes`) e as 15 tabelas de domínio
    da ADR 007 (via `\dt` em `mockp_test`), sem nenhuma tabela fora do
    núcleo revisado; `yarn validate` e `yarn validate:infra` reaprovados
    de ponta a ponta (mesmas contagens da 3.4 — nenhum teste novo nesta
    tarefa).
  - **ADR 006 permanece `Accepted`** (nunca reaberta como `Proposed`,
    não alterada nesta tarefa). **Divergência histórica sinalizada**: a
    ADR 006 registra um catálogo original de 4 papéis globais
    (`RoleName { CUSTOMER AGENT MANAGER ADMIN }`), parte da modelagem de
    dados que a ADR 007 supersede explicitamente — o seed atual, com 2
    papéis globais (`CUSTOMER`, `ADMIN`), está correto e reflete a ADR
    007; as menções a "4 papéis" na ADR 006 são registro histórico, não
    o contrato atual.
  - **README/roadmap atualizados para `Completed` na mesma alteração**
    (esta).
  - Nenhum volume foi recriado ou removido, nenhuma dependência foi
    parada manualmente nesta rodada, `db:reset` não foi usado, `mockp`
    não foi tocado, e o profile `full` não foi executado.

**Entregáveis**:

- `docker-compose.yml` com o **profile padrão**: PostGIS (PostgreSQL
  com extensão PostGIS) e Redis, com health checks e volumes nomeados.
- Dockerfile de `apps/api` (versão de imagem-base fixada, usuário
  não-root quando suportado, sem depender de arquivos não copiados ou
  de `node_modules` do host) — construído e validado nesta fase
  (Tarefa 3.5, `Completed`); usado depois pelo profile `full`, cuja
  execução conjunta é validada na Fase 9.
- Schema Prisma com as 15 entidades definidas pela
  [ADR 007](adr/007-multi-tenant-workspace-foundation.md) (`Accepted`,
  autoridade da modelagem — supersede exclusivamente a modelagem de
  dados da ADR 006): `User`, `Credential`, `AuthIdentity`, `Role`,
  `UserRole`, `CustomerProfile`, `AgentProfile`, `AgentLicense`,
  `Workspace`, `WorkspaceMembership`, `WorkspaceMembershipRole`,
  `WorkspaceAgent`, `Brokerage`, `Property`, `Address`, com os
  relacionamentos resumidos em
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md), seção 10, e
  detalhados campo a campo na ADR 007.
- Repository por agregado (ex.: `Property` + `Address` no mesmo
  repository), não um repository por tabela.
- Migration inicial e seed mínimo determinístico.
- `GET /api/v1/health/ready` verificando PostgreSQL/PostGIS e Redis de
  verdade (substituindo a checagem apenas de inicialização da Fase 2) —
  `Completed` na Tarefa 3.4; falha de qualquer dependência retorna `503`
  com Problem Details e `code: SERVICE_UNAVAILABLE`, sem o campo
  `checks`.

**Validações**:

- `docker compose up` (profile padrão) sobe PostGIS e Redis com
  sucesso, com health checks passando.
- A imagem do Dockerfile de `apps/api` builda com sucesso, e a API
  inicia corretamente a partir dessa imagem (não apenas via `nx serve`)
  — confirmado na Tarefa 3.5, `Completed`, com liveness/readiness
  respondendo `200` a partir do container.
- Migration aplica sem erros em ambiente limpo.
- Seed roda de forma idempotente e determinística.
- Índice GiST presente na coluna geoespacial de `Address`.
- Derrubar PostgreSQL ou Redis faz `GET /api/v1/health/ready` responder
  `503` com `code: SERVICE_UNAVAILABLE` — confirmado na Tarefa 3.4 tanto
  por testes offline (mocks) quanto por validação operacional manual
  (parada/recuperação individual de cada serviço contra a API local).

**Critérios de aceite**:

- Modelo de dados conforme seção 10 de
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md) e a
  [ADR 007](adr/007-multi-tenant-workspace-foundation.md) (autoridade
  da modelagem), sem nenhuma entidade de negócio fora do núcleo
  revisado. Infraestrutura, Prisma/configuração e pipeline continuam
  conforme a [ADR 006](adr/006-persistence-and-local-infrastructure.md).
- Readiness da API reflete a saúde real das dependências
  (PostgreSQL/PostGIS e Redis) — **atendido pela Tarefa 3.4,
  `Completed`**.
- Dockerfile de `apps/api` builda com sucesso e a API inicia a partir
  da imagem gerada — **atendido pela Tarefa 3.5, `Completed`**.
- Validação integrada de ponta a ponta desta fase, sem nenhum item
  pendente ou bloqueado — **atendido pela Tarefa 3.6, `Completed`**.
  **A Fase 3 como um todo está `Completed`** — anterior à Fase 4, que
  também está `Completed` (subtarefas 4.1 a 4.7 `Completed` e
  aprovadas — ver seção própria abaixo).

---

## Fase 4 — Worker e BullMQ

**Status**: Completed. As subtarefas 4.1 a 4.7 estão `Completed` e
aprovadas (detalhamento abaixo). Ao fechar a Fase 4 nenhuma fase
estava `In Progress`; a Fase 5 foi aberta depois, pela subtarefa 5.0
(ver sua seção própria).

**Objetivo**: validar a separação entre API e worker através de um job
puramente técnico, sem expor esse fluxo via HTTP.

**Subtarefas**:

- **4.1 — `libs/queue` e `@mockp/config/worker`**: `Completed` —
  aprovada. `libs/queue` (package-based, sem `project.json`, mesmo
  padrão de `libs/config`) com `SYSTEM_QUEUE_NAME` (`'system'`),
  `SYSTEM_PING_JOB_NAME` (`'system.ping'`), `SYSTEM_PING_JOB_OPTIONS`
  (retry finito: `attempts: 3`, backoff exponencial de `1000`ms) e
  `SystemPingJobPayload` (`publishedAt`, `requestId` sempre presente)
  — nenhuma dependência de NestJS/Express, nenhum `QueueModule`. Novo
  entrypoint `@mockp/config/worker` (`WorkerConfig`/`workerEnvSchema`:
  somente `NODE_ENV`/`LOG_LEVEL`/`REDIS_URL`, reaproveitando a
  validação de `REDIS_URL` já existente em `@mockp/config/server`).
  Versões exatas fixadas (sem `^`/`~`): `bullmq@6.3.9`,
  `@nestjs/bullmq@12.0.0` (peer dependencies compatíveis, confirmado
  via `yarn npm info` — a defasagem que se cogitava entre as duas libs
  não existe na versão atual), `ioredis@6.0.0` (já usada pela API
  desde a Fase 3).
- **4.2 — Skeleton de `apps/worker`**: `Completed` — aprovada.
  `apps/worker` (hand-authored, mesmo padrão de `apps/api`/
  `libs/config`, sem gerador Nx) com `main.ts`
  (`NestFactory.createApplicationContext`, nunca `app.listen()`, já
  que o worker nunca aceita tráfego HTTP) e `AppModule` mínimo
  (`RuntimeConfigModule`+`LoggerModule` próprios do worker; nenhum
  `ThrottlerModule`/CORS/Helmet/Swagger). `nx run worker:build`/
  `worker:serve` confirmados. Teste de graceful shutdown implementado
  em duas provas complementares, decisão tomada nesta subtarefa após
  um achado de plataforma: no Windows, `child.kill('SIGTERM'/'SIGINT')`
  termina o processo abruptamente (`TerminateProcess`) sem entregar o
  sinal ao handler JS — confirmado isoladamente, não é defeito do
  código. Por isso: (1) um teste in-process (`app.close()`,
  cross-platform, mesmo padrão de `apps/api/test/shutdown.spec.ts`)
  prova que os hooks de lifecycle resolvem sem erro; (2) um teste de
  processo real (spawn + `SIGTERM`) prova que o processo termina dentro
  de um prazo finito, com a limitação de plataforma documentada no
  próprio teste — a prova completa de `SIGTERM` real (processo
  containerizado, Linux) fica exclusivamente para a Tarefa 4.6. Isolamento de
  import confirmado: nenhuma linha em `apps/worker/src/**`/
  `apps/worker/test/**` importa `apps/api/src/**`.
- **4.3 — Conexão Redis própria do worker e `SystemPingProcessor`**:
  `Completed` — aprovada. `apps/worker/src/queue/queue-redis.module.ts`
  (instância `ioredis` própria do worker, `maxRetriesPerRequest: null`
  — requisito documentado do BullMQ, o oposto do
  `maxRetriesPerRequest: 1` do `RedisService` da API, que nem existe
  em `apps/worker` e nunca é reaproveitado — ver
  docs/adr/006-persistence-and-local-infrastructure.md §3.2);
  `system-ping.processor.ts` (`@Processor(SYSTEM_QUEUE_NAME)` via
  `@nestjs/bullmq`, estende `WorkerHost`); `system-ping.module.ts`
  (wiring via `BullModule.forRootAsync`+`registerQueue`).
  `apps/worker/package.json` sem `@prisma/client`/`prisma`/
  `@prisma/adapter-pg`/`pg`. **Duas lacunas identificadas nesta
  subtarefa foram corrigidas depois, na Tarefa 4.5** (ver abaixo, não
  reabrem o status `Completed` desta): (1) o processor usava
  `logger.log(mensagem, contexto)`/`logger.error(mensagem, contexto)`
  — a chamada mensagem-primeiro que o `nestjs-pino` descarta
  silenciosamente, e o caminho de erro ainda incluía o `Error` bruto no
  contexto; (2) `SystemPingModule` ainda não estava importado em
  `AppModule.forRoot()` do worker. **Achado que mudou o plano de
  execução, não a decisão técnica**: `@nestjs/bullmq@12.0.0` fecha
  automaticamente o `Worker` do BullMQ no shutdown sempre sem `force`
  (`worker.close()`), o que trava indefinidamente quando o Redis está
  inacessível — confirmado isoladamente (fora do Nest) e no
  código-fonte da lib. Por isso, o wiring de `SystemPingModule` em
  `AppModule.forRoot()` foi adiado desta subtarefa para a Tarefa 4.5,
  validado contra Redis real via `yarn validate:infra` — decisão
  registrada aqui, executada lá.
- **4.4 — Comando interno da API que publica `system.ping`**:
  `Completed` — aprovada. `apps/api/src/queue/queue-redis.module.ts`
  (conexão `ioredis` própria da API para o producer, mesmo motivo da
  4.3, nunca reaproveita `RedisService`) com
  `QueueRedisConnectionCloser` (`@Injectable() implements
OnApplicationShutdown`, dono explícito do encerramento gracioso dessa
  conexão — só chama `quit()` quando `status === 'ready'`, sob timeout
  de 2s, com fallback para `disconnect()` síncrono; nunca loga a razão
  da falha, `cause` ou objeto `Error`, só uma mensagem estática fixa —
  a ordem em que o `Queue` do BullMQ fecha antes desta conexão é uma
  suposição de design a confirmar em execução real, não uma garantia
  absoluta); `system-ping.publisher.ts` (`SystemPingPublisher`,
  `@InjectQueue`, `publish(requestId = randomUUID())` chama
  `queue.add(SYSTEM_PING_JOB_NAME, payload, SYSTEM_PING_JOB_OPTIONS)`,
  loga `jobId`/`requestId` via chamada **objeto-primeiro** do Logger —
  necessário porque o `nestjs-pino` descarta silenciosamente um objeto
  passado como _segundo_ argumento de `Logger.log(msg, obj)` quando o
  logger é instanciado com contexto próprio (`new Logger(ClassName)`);
  achado confirmado contra a serialização JSON real do Pino, não só
  contra os argumentos de um spy — um teste dedicado prova isso com um
  `Test.createTestingModule` real, sem mockar `Logger`);
  `system-ping-producer.module.ts`/`system-ping-command.module.ts`
  (módulo mínimo — só `RuntimeConfigModule`+`LoggerModule`+producer,
  nunca o `AppModule.forRoot()` completo da API HTTP);
  `system-ping.command.ts` (`NestFactory.createApplicationContext`,
  nunca `app.listen()`, nunca `process.exit()`). Novo alvo Nx
  `queue:smoke:system-ping` (`tsx --tsconfig tsconfig.app.json`, fora
  de `yarn validate`/`yarn validate:infra`). **Validado com Redis real
  do Compose local** (containers `postgres`/`redis` saudáveis, sem
  parar/recriar nenhum dos dois): execução única, saída do processo em
  prazo finito (código `0`), sem `process.exit()` forçado; confirmado
  por inspeção direta do Redis (somente leitura — `--scan`/`HGETALL`,
  nunca `FLUSHDB`/`KEYS *`) e pelo log estruturado real: exatamente um
  job `system.ping` criado por execução, payload com `requestId`/
  `publishedAt`, `attempts: 3` e backoff exponencial de `1000`ms
  batendo com `SYSTEM_PING_JOB_OPTIONS`. **Nenhum processamento do job
  foi exigido ou provado nesta subtarefa** — à época da 4.4, o consumidor ainda não
  está ligado ao `AppModule` do worker (ver 4.3); essa prova pertence à
  Tarefa 4.5. O job de cada execução real foi removido apenas via
  `queue.getJob(id).remove()` (API do BullMQ) depois de registrar a
  evidência — nunca limpeza de fila inteira, nunca job pré-existente
  tocado. Nenhum endpoint HTTP, rota ou entrada OpenAPI/Swagger criada
  para `system.ping`.
- **4.5 — Teste automatizado de ponta a ponta em `yarn validate:infra`**:
  `Completed` — aprovada tecnicamente. Três entregas principais:
  - **Correção do logging do `SystemPingProcessor`** (pontos de revisão
    registrados na 4.3): `logger.log(mensagem, contexto)`/
    `logger.error(mensagem, contexto)` (mensagem-primeiro, perdida
    silenciosamente pelo `nestjs-pino`) substituídos pela chamada
    **objeto-primeiro** (`logger.log(contexto, mensagem)`), mesmo
    padrão já corrigido na 4.4 para `SystemPingPublisher`. O caminho de
    erro (`logger.error(contexto, 'Failed to process system.ping
job')`) não inclui mais o `Error` bruto, `message` nem `cause` — só o
    mesmo contexto seguro (`requestId`/`publishedAt`/`jobId`); o erro
    continua sendo relançado para o BullMQ aplicar retry. Prova real de
    serialização adicionada (`Test.createTestingModule`+Pino real, sem
    mockar `Logger`, mesmo padrão da 4.4): confirma `requestId`/`jobId`
    como campos de topo no JSON real, não só como argumentos de um spy.
  - **`SystemPingModule` agora importado em `AppModule.forRoot()`** do
    worker — o `setInterval` interino da 4.2 foi removido (o `Worker`
    real do BullMQ mantém o processo vivo sozinho). Só depois disso o
    worker passou a consumir jobs de verdade.
  - **`QueueRedisConnectionCloser` do worker** (novo,
    `apps/worker/src/queue/queue-redis-connection.closer.ts`, mesmo
    padrão do já existente na API desde a 4.4): investigação confirmou
    que nem `Queue.onApplicationShutdown` do `@nestjs/bullmq` (só
    desconecta se `forceDisconnectOnShutdown`, nunca o padrão) nem
    `BullExplorer.onApplicationShutdown` (só fecha o `Worker`, nunca a
    conexão externa) fechavam a conexão `ioredis` própria do worker —
    confirmado com um teste que captura a conexão via DI e observa
    `status` permanecer `'ready'` após `app.close()` sem essa classe.
    Com a correção, `apps/worker/test/infra/shutdown.spec.ts` prova
    `status === 'end'` depois de `app.close()` — não só que a promise
    resolveu. Log de erro do listener de erro do `QueueRedisModule`
    também corrigido para objeto-primeiro (preserva o campo `code`).
  - **Teste E2E real** (`apps/api/test/infra/queue/system-ping.infra.spec.ts`):
    publica via `SystemPingPublisher` real (o mesmo producer da API),
    worker real spawnado como processo separado, consome via Redis do
    Compose; confirma payload, `jobId`, `requestId` propagado (log real
    - estado `completed` do job). **Isolamento**: fila `system` operada
      num banco lógico Redis dedicado (`/1` na URL, `SELECT 1`) —
      reservado **por convenção**, não por garantia técnica (Redis não
      impõe ACL entre bancos lógicos do mesmo servidor). Por isso, antes
      de iniciar o worker, uma verificação **somente leitura e
      fail-closed** (`assertReadyForIsolatedRun`) confirma que
      `REDIS_URL` aponta para um host local e que a fila `system` nesse
      banco não tem nenhum job pendente (`waiting`/`waiting-children`/
      `active`/`delayed`/`prioritized`) — se encontrar algo, recusa
      iniciar o worker com uma mensagem sanitizada (só contagens
      agregadas, nunca a URL), sem processar nem remover nada de
      terceiros. Comprovado empiricamente: um job decoy inserido
      manualmente no banco 1 fez o teste falhar em ~150ms, antes de
      sequer criar o processo do worker, e o decoy permaneceu intocado.
      Limpeza restrita ao job criado por esta própria execução
      (`queue.getJob(id)`→`remove()`→reverificação de ausência), em
      `finally`, mesmo quando uma asserção falha antes; falha de limpeza
      vira falha do teste, reportando só o `jobId`, nunca `Error` bruto
      nem URL, e nunca mascara uma falha de asserção anterior.
  - **Prova de retry/backoff separada**
    (`apps/api/test/infra/queue/system-ping-retry.infra.spec.ts`): um
    `Queue`/`Worker` criados só para este teste, numa fila com nome
    exclusivo (`system-ping-retry-test-<uuid>`, nunca `system`),
    usando as mesmas `SYSTEM_PING_JOB_OPTIONS` de produção, com um
    handler que falha de propósito nas primeiras tentativas e sucede na
    última — sem `failFirstNAttempts`, sem gate por `NODE_ENV`, sem
    nenhum mecanismo de falha no processor/payload de produção. Os
    atrasos medidos são comparados contra o valor exato que a fórmula
    de backoff exponencial do BullMQ prevê para `1000`ms/`attempts: 3`
    (`[1000, 2000]`ms), com tolerância — não mais uma comparação frouca
    "cada atraso maior que o anterior". Limpeza (`worker.close(true)`,
    `queue.obliterate()`, `queue.close()`, verificação de chaves
    remanescentes) com cada etapa isolada em seu próprio `try/catch`:
    uma falha em qualquer uma nunca impede as seguintes, e
    `connection.disconnect()` roda sempre, de forma incondicional;
    falhas de limpeza são reportadas juntas, de forma sanitizada, nunca
    silenciadas.
  - **Resultados**: `yarn validate` (offline) permanece 100% offline —
    `worker:test:integration` roda com zero arquivos
    ("No test files found, exiting with code 0"), já que os testes de
    shutdown do worker migraram para `apps/worker/test/infra/`
    (precisam de Redis real, dado que `AppModule` agora inclui o
    `Worker` de verdade); `api:test` **192** testes unitários,
    `worker:test` **15** (11 novos do `QueueRedisConnectionCloser` do
    worker + 4 do processor, incluindo a prova de serialização real);
    `api:test:integration` **49** (inalterado). `yarn validate:infra`:
    `api:test:integration:infra` **55 testes/13 arquivos** (53
    anteriores + E2E + retry), `worker:test:integration:infra`
    (novo alvo Nx, também adicionado ao script raiz) **2 testes/2
    arquivos**. Na última rodada de validação, os containers
    `postgres`/`redis` já existentes estavam parados e foram iniciados
    com `docker compose start` (sem recriação, sem `down`, sem perda de
    volumes) e terminaram saudáveis; nenhum foi recriado ou removido;
    nenhum processo Node órfão; nenhuma chave
    residual em `bull:system:*` (nenhum dos dois bancos) nem
    `bull:system-ping-retry-test-*` após as execuções.
  - **Dois riscos residuais distintos, não resolvidos nesta subtarefa**:
    (1) a isolação por banco lógico é convencional, não uma garantia
    técnica — uma execução concorrente desta mesma suíte, ou um
    producer real apontando deliberadamente para o banco 1, ainda
    poderiam colidir com o guard fail-closed (documentado no código;
    aceitável para `yarn validate:infra` local, single-machine); (2) a
    prova de `SIGTERM` real entregue a um processo containerizado em
    Linux continua pendente à época da 4.5 — no Windows, `child.kill('SIGTERM')`
    termina o processo abruptamente (`TerminateProcess`) sem entregar o
    sinal ao handler JS (achado da 4.2, reconfirmado aqui), então
    `apps/worker/test/infra/shutdown-process.spec.ts` só prova que o
    processo termina dentro de um prazo finito nesta plataforma — a
    prova completa ficou para a Tarefa 4.6 (worker containerizado,
    Linux), **entregue na 4.6-B** (ver abaixo).
- **4.6 — Dockerfile do worker**: `Completed` — aprovada tecnicamente,
  entregue em duas partes distintas, cada uma com autorização própria:
  - **4.6-A — Ajuste do Dockerfile da API**
    ([apps/api/Dockerfile](../apps/api/Dockerfile)): a API passou a
    depender de `@mockp/queue` na 4.4, e o `yarn.lock` passou a
    registrar os workspaces `apps/worker` e `libs/queue`; o Dockerfile
    da 3.5 só copiava o `package.json` de `apps/api` e `libs/config`,
    então o build da imagem da API estava **quebrado desde a 4.4**
    (defeito latente — a imagem não havia sido reconstruída desde a
    3.5). Confirmado em cópias isoladas fora do repositório, com Yarn
    4.12.0: só `api`+`config` falha (`@mockp/queue@workspace:*:
Workspace not found`); `api`+`config`+`queue` também falha (o
    lockfile seria modificado, `worker` removido); o grafo completo de
    quatro workspaces passa. Ajuste: `apps/worker/package.json` e
    `libs/queue/package.json` copiados no stage `build` antes de `yarn
install --immutable` e também no stage `runtime`; fontes
    (`tsconfig*.json`, `src`, `*.md` — asset do build) de `libs/queue`
    copiadas no stage `build`; `libs/queue/dist` copiado no stage
    `runtime` (o `exports.default` de `@mockp/queue` aponta para
    `./dist/src/index.js`). Validado: `docker build` a partir da raiz;
    container temporário contra `mockp_test`/Redis com `GET
/api/v1/health/live` e `GET /api/v1/health/ready` respondendo
    `200` (`application`/`database`/`redis` = `up`); usuário `node`;
    `/proc/1/cmdline` = `node dist/apps/api/src/main.js` (sem
    migration no boot); `@mockp/queue` resolvendo para
    `/app/libs/queue/dist/src/index.js`; ausência de
    `prisma.test.config.ts` na imagem; comando explícito `yarn
workspace api prisma migrate deploy --config
prisma.migrate.config.ts` dentro da imagem, somente contra
    `mockp_test`, idempotente (`No pending migrations to apply`).
    Container removido ao final; `postgres`/`redis` nunca parados.
  - **4.6-B — Dockerfile do worker**
    ([apps/worker/Dockerfile](../apps/worker/Dockerfile)): multi-stage
    (`build`/`runtime`), mesma imagem-base fixada
    (`node:24.18.0-bookworm-slim`) e Yarn `4.12.0` via Corepack
    (`COREPACK_HOME` fixo) do Dockerfile da API, contexto na raiz do
    monorepo, `HUSKY=0`, usuário final não-root (`node`). O stage
    `build` copia o grafo completo de `package.json` (os quatro
    workspaces — sem isso `--immutable` falha, como na 4.6-A) e só as
    fontes de `worker`, `libs/config` e `libs/queue`; compila via `yarn
nx run worker:build`. O stage `runtime` leva `node_modules`
    completo, `libs/config/dist`, `libs/queue/dist` e
    `dist/apps/worker`; nenhuma fonte de `apps/api`. `CMD` é `node
dist/apps/worker/src/main.js` (caminho real confirmado no build —
    o `CMD` inicial, sem `src/`, estava errado e foi corrigido antes da
    validação), sem migration no boot. **O `node_modules` completo
    inclui pacotes Prisma/`pg` inertes na imagem** — escolha aprovada
    por simplicidade, espelhando a API, deixando a otimização (`yarn
workspaces focus --production`) para depois; não se alega ausência
    física desses pacotes. O que **é** provado: o worker não importa
    nem acessa Prisma/banco — nenhum `require` de `prisma`/`pg`/
    `apps/api` em `dist`/`libs/*/dist` (só menções em comentários),
    nenhum `import` equivalente nas fontes do worker, e um teste de
    carga real no container (902 módulos em cache após carregar o
    `AppModule` e `@nestjs/bullmq`, zero deles Prisma, `apps/api` ou
    `pg`). Validado: build real da imagem; preflight fail-closed
    somente leitura antes de iniciar o container (mesmo `run_id` do
    Redis lido do host e de um container via `host.docker.internal`,
    ambos no banco lógico `1`; fila `system` sem nenhum job em
    `waiting`/`waiting-children`/`active`/`delayed`/`prioritized` e sem
    nenhuma chave além de `bull:system:events`/`meta`/`id`, resto de
    execuções anteriores); worker no container (`Worker started`)
    consumiu de verdade um `system.ping` publicado pelo comando interno
    da API no host — mesmo `requestId` e `jobId` nos logs do producer e
    do container, job `completed` no Redis. **SIGTERM real em Linux**:
    `docker stop --time 10` terminou em 478 ms com `ExitCode=0`,
    `OOMKilled=false`, `State.Error` vazio; saída graciosa,
    distinguível de SIGKILL (137, só após o prazo de 10 s), sem
    `--init`; a conexão Redis do worker sumiu do `CLIENT LIST` (3
    clientes → 1), evidência complementar apenas. Cleanup restrito ao
    que o teste criou (o job e o container nomeado; nunca `FLUSHDB`/
    `KEYS *`/`obliterate`/`docker compose down`). `postgres`/`redis`
    saudáveis o tempo todo, nunca parados/recriados. A imagem de teste
    `mockp-worker:4.6-test` (262.045.633 bytes de conteúdo; ~1,31 GB em
    disco no Docker Desktop) **foi mantida**, assim como
    `mockp-api:4.6a-test`. `yarn validate` (offline) e `yarn
validate:infra` (55 testes/13 arquivos na API, 2 testes/2 arquivos
    no worker) aprovados; nenhum teste novo nesta subtarefa.
  - **Riscos residuais da 4.6**: (1) `host.docker.internal` só existe
    no Docker Desktop — outro ambiente exigiria outro caminho; (2) o
    isolamento por banco lógico `1` segue sendo convenção, não garantia
    técnica (risco da 4.5, mitigado pelo preflight, não eliminado); (3)
    o grafo completo de workspaces agora está duplicado nos Dockerfiles
    da API e do worker — um novo workspace exigirá ajustar os dois
    (desde a 5.10-B há guarda automática que falha o `yarn validate`); (4)
    imagem grande por causa do `node_modules` completo; (5)
    **divergência factual da ADR 006 apenas reportada, não
    corrigida**: a seção "Dockerfile da API e Prisma" lista só
    `libs/config` na cópia de workspaces, sem `libs/queue`/
    `apps/worker` — a ADR **não foi alterada**, permanece `Accepted`;
    (6) o Dockerfile do worker não foi exercitado via Compose `full`
    (Fase 9).
- **4.7 — Validação integrada e fechamento documental**: `Completed` —
  aprovada tecnicamente. Executada em duas etapas com autorizações
  distintas (validação com efeitos locais controlados; depois este
  fechamento documental), sem commit.
  - **Evidências novas desta rodada** (executadas na 4.7, nunca só
    reaproveitadas): `git diff --check` limpo; `yarn validate` com
    cache do Nx **desligado** (todos os alvos reexecutados) aprovado —
    testes unitários `api` 192, `worker` 15, `config` 41, `queue` 2;
    integração offline da API 49 (13 arquivos), `worker:test:integration`
    sem arquivos (esperado desde a 4.5); `yarn validate:infra`
    aprovado — `db:migrate:deploy:test` sem pendências, seed idempotente
    (2 papéis), `api:test:integration:infra` 55 testes/13 arquivos e
    `worker:test:integration:infra` 2 testes/2 arquivos. Verificações
    estáticas: nenhum import entre `apps/api` e `apps/worker` além de
    `libs/queue`/`libs/config`; nenhum `import`/`require` de Prisma,
    `pg` ou `apps/api` em `apps/worker`, `libs/queue`,
    `libs/config/src/worker` nem nos `dist` compilados; os únicos
    controllers de `apps/api/src` são os de health (nenhum controller
    em `queue/` nem em `apps/worker`, e o `AppModule` da API não
    importa módulo de fila); varredura de segredos nos arquivos novos e
    nos dois Dockerfiles sem achados. **Sem endpoint nem entrada
    Swagger para `system.ping`**: `apps/api/test/swagger.spec.ts`
    (aprovado) afirma que o documento lista exatamente
    `/api/v1/health/live` e `/api/v1/health/ready`, e o `/docs-json` da
    API rodando na imagem reconstruída listou apenas essas duas rotas —
    verificação feita contra o Swagger gerado em runtime, sem pressupor
    um `openapi.json` versionado (nenhum existe neste repositório
    ainda; pertence à Fase 5). Ciclo completo de imagens com **tags
    novas** (`mockp-api:4.7-test`, `mockp-worker:4.7-test`; as tags
    anteriores `4.6-test`, `4.6a-test`, `tarefa-3.5` e `tarefa-3.6`
    preservadas; tamanhos só informativos: API 262.100.714 B, worker
    262.045.633 B, sem igualdade de tamanho/manifest como critério):
    preflight fail-closed somente leitura (mesmo `run_id` do Redis pelos
    caminhos do host e do container, banco lógico `1`, fila `system`
    sem job pendente e sem chave além das de infraestrutura) antes de
    qualquer escrita; API na imagem com `live`/`ready` `200`, usuário
    `node`, cmdline sem migration, `@mockp/queue` resolvendo em
    `/app/libs/queue/dist/src/index.js`, sem `prisma.test.config.ts`;
    worker na imagem (usuário `node`, `CMD` `node
dist/apps/worker/src/main.js`, 902 módulos carregados e nenhum de
    Prisma/`apps/api`/`pg`); worker em container consumiu o job `14`
    publicado do host pelo comando interno, com o mesmo `requestId` nos
    dois lados e o job `completed` no Redis; **SIGTERM real em Linux**:
    `docker stop --time 10` em 488 ms, `ExitCode=0`,
    `OOMKilled=false`, sem erro, sem `--init`, sem `SIGKILL`, e
    `CLIENT LIST` de 3 para 1 apenas como evidência complementar.
    Cleanup restrito ao que a execução criou (job `14`, removido só
    após conferir o `requestId`, e os containers nomeados e
    rotulados); `postgres`/`redis` nunca iniciados, parados ou
    recriados por esta tarefa. **Verificação de identidade do banco,
    refeita**: o `migrate deploy` da imagem da API contra `mockp_test`
    executado na primeira passagem não teve, antes da escrita, a
    consulta da conexão real; ele foi repetido (idempotente, "No
    pending migrations to apply") só depois de verificar, sem expor
    credenciais, host `host.docker.internal`, porta `5432`, banco
    `mockp_test` e, na conexão real, `current_database()` =
    `mockp_test` com o mesmo `system_identifier` do `postgres` do
    Compose; `_prisma_migrations` em `mockp_test` conferida (1/1).
    A chave `bull:system:stalled-check`, vista no banco 1 após o
    `validate:infra`, foi tratada como chave de controle do `Worker` do
    BullMQ (gravada com `SET … PX`, confirmado no código-fonte da
    lib); na etapa de validação ela foi aceita na allowlist do
    preflight sem inspecionar `TYPE`/`PTTL` na hora, e só depois se
    confirmou que expirou sozinha (`TYPE=none`) — registro de rigor,
    sem efeito no resultado, já que `waiting`/`active`/`delayed`/
    `prioritized` e as demais listas de jobs estavam em 0.
  - **Evidências históricas reaproveitadas, não repetidas**: achado de
    plataforma de que no Windows o SIGTERM não chega ao handler JS
    (4.2); execução do job decoy que fez o guard fail-closed recusar
    (4.5 — o teste automatizado do guard e a prova de retry/backoff
    rodaram de novo dentro do `validate:infra`, mas o decoy manual não
    foi repetido); migration em banco limpo (3.2); queda real de
    PostgreSQL/Redis fazendo `ready` responder `503` (3.4).
  - **Correlation ID — o que esta fase comprova e o que não**:
    comprovado, no comando interno `queue:smoke:system-ping`, o
    `requestId` (UUID gerado pelo comando) desde o payload do job até o
    log do `SystemPingProcessor`, inclusive com o worker dentro do
    container. **Não comprovado**: a propagação do header `X-Request-Id`
    de uma requisição HTTP até um job — nenhum endpoint HTTP enfileira
    jobs nesta fase, por critério de aceite; o middleware de
    `X-Request-Id` é coberto apenas pelos testes do skeleton da API
    (`request-id.spec.ts`, `logging.spec.ts`, `health.spec.ts`), sem
    elo com a fila. Esse elo só poderá ser provado por uma fase futura
    que introduza um fluxo real de enfileiramento a partir de uma
    requisição.
  - **Riscos residuais da Fase 4**: (1) o isolamento por banco lógico
    `1` é convencional, não uma garantia técnica — o preflight mitiga,
    não elimina uma execução concorrente; (2) `host.docker.internal`
    só existe no Docker Desktop; (3) o grafo de workspaces está
    duplicado nos Dockerfiles da API e do worker (desde a 5.10-B há
    guarda automática); (4) imagens grandes
    por causa do `node_modules` completo (pacotes Prisma/`pg` inertes
    no worker); (5) o Dockerfile do worker não foi exercitado via
    Compose `full` (Fase 9); (6) a ADR 006 segue com a divergência
    factual apenas reportada (a seção "Dockerfile da API e Prisma" lista
    só `libs/config`, sem `libs/queue`/`apps/worker`) — **a ADR não foi
    alterada**, permanece `Accepted`; (7) a propagação de `X-Request-Id`
    HTTP → job segue não comprovada. A nota factual da seção 12 de
    `docs/TARGET_ARCHITECTURE.md` foi corrigida nesta mesma alteração
    (só o estado de implementação do Dockerfile do worker; a decisão
    arquitetural permanece inalterada).
  - **Fechamento**: **a Fase 4 — Worker e BullMQ — está `Completed`**.
    À época deste fechamento nenhuma fase estava `In Progress` e a
    Fase 5 — OpenAPI e api-client — estava `Pending`, sem nenhuma
    implementação iniciada; ela só foi aberta depois, com autorização
    explícita (ver a seção da Fase 5).

**Entregáveis**:

- `apps/worker` como processo separado, com Dockerfile próprio (versão
  de imagem-base fixada, usuário não-root quando suportado, sem
  depender de arquivos não copiados ou de `node_modules` do host) —
  construído e validado nesta fase; usado depois pelo profile `full`,
  cuja execução conjunta é validada na Fase 9.
- `libs/queue` com definição compartilhada da fila e do job
  `system.ping`.
- Comando/smoke target **interno** da API (não um endpoint HTTP) que
  inicializa o contexto Nest, resolve o producer da fila e publica o
  job `system.ping`. Este fluxo não entra no OpenAPI.

**Validações**:

- A imagem do Dockerfile de `apps/worker` builda com sucesso, e o
  worker inicia corretamente a partir dessa imagem.
- Worker consome o job `system.ping` publicado pelo smoke target da
  API via Redis, propagado como valor de `X-Request-Id`/`requestId` da
  requisição de origem, quando houver uma.
- Teste automatizado verifica: payload do job, processamento pelo
  worker, comportamento de retry, propagação de correlation ID, e
  graceful shutdown do worker.
- Logs estruturados confirmam o processamento do job, incluindo
  correlation ID.

**Critérios de aceite**:

- API e worker operam como processos independentes, comunicando-se
  apenas via Redis/BullMQ, sem import direto de código de domínio entre
  eles além de `libs/queue`.
- Nenhum endpoint público de debug para `system.ping` existe.

---

## Fase 5 — OpenAPI e api-client

**Status**: Completed. As subtarefas 5.0 a 5.13 (incluindo a 5.10-B)
estão `Completed`. Cada subtarefa exigiu autorização explícita e
individual. O registro das decisões está na
[ADR 009](adr/009-openapi-contract-and-api-client.md) (`Accepted`
na 5.13; complementa a [ADR 001](adr/001-rest-openapi.md) sem
alterá-la).

**Objetivo**: fechar o ciclo de contrato determinístico entre backend e
frontend.

**Subtarefas**:

- **5.0 — Abertura documental**: `Completed`. Somente documentação:
  Fase 5 passa a `In Progress` no roadmap, README e AGENTS §6 na mesma
  alteração; subtarefas e decisões registradas aqui; ADR 009 criada
  (`Proposed` na abertura); nota curta na seção 6 de
  `docs/TARGET_ARCHITECTURE.md`, sem alterar nenhuma decisão. Nenhum
  código, configuração, dependência ou Dockerfile; ADRs 001–008
  inalteradas.
- **5.1 — Spike isolado (S1)**: `Completed` — aprovado. Investigação
  **sem alterar o repositório** (diretório descartável fora dele, já
  removido; HEAD, `git status`, hash do `git diff`, `yarn.lock`,
  `package.json` e `node_modules` idênticos antes e depois), com Yarn
  4.12.0 e `typescript@6.0.3` exato, sem override. **Nenhuma condição de
  parada disparou.** Resultados: (1) `NestFactory.create(AppModule.forRoot(<config
sintética>), { logger: false })` com e sem `preview: true` — documento
  **idêntico** (SHA bruto igual em 8 processos, 4 variações × 2
  ambientes, e em mais 3 com `TZ`/`LANG`/`cwd` diferentes; inclusive ao
  documento que o `configureApp` real passa ao Swagger), zero chamadas
  a `net.Socket.connect`/`net.connect`/`tls.connect`, zero
  `listen`/`init`, construtores de `PrismaService`/`RedisService` não
  executados em `preview`; independência de ambiente provada (dois
  ambientes, mesmo documento), **sem** afirmar "zero leituras de
  `process.env`" (código de biblioteca enumera o ambiente). (2)
  `@nestjs/swagger` 11.4.7: `@ApiResponse({ content: {
'application/problem+json': … }, headers })` e `@ApiHeader`
  funcionam; **`type` junto com `content` faz o `content type` voltar a
  `application/json`**, e `@ApiProduces` vale para a operação inteira.
  (3) `openapi-typescript` 7.13.0 × TypeScript 6.0.3: gera sem
  exceção; duas execuções (processos separados) idênticas; o
  `schema.d.ts` compila com `tsc` 6.0.3 e as flags estritas do
  workspace com `skipLibCheck: false` (controle negativo confirma que o
  `.d.ts` é checado); uso real com `openapi-fetch` 0.17.0 (consulta
  tipada a `/api/v1/health/live`, path inexistente rejeitado em tipo,
  erro `application/problem+json` tipado). Warning `YN0060` registrado;
  `openapi-typescript` 7.13.0 é a `latest` e nenhuma versão verificada
  (7.9.1 a 7.13.0) declara suporte a TS 6. Candidatas de `openapi-fetch`:
  0.17.0 (a usada) e 0.16.0. (4) Módulos: `require()` das três
  ferramentas funciona no Node 24.18; `openapi-typescript` depende do
  `require(esm)` do Node (falha com `ERR_REQUIRE_ESM` se desativado),
  `openapi-fetch` tem build CJS verdadeiro. (5) Determinismo:
  documento bruto idêntico entre processos; canonicalização D4
  idêntica (200/200 embaralhamentos de chaves); arrays preservados.
  (6) `tsx`: o alvo `queue:smoke:system-ping` resolve as libs para
  `dist` (ausente num checkout limpo); com `--conditions=development`
  resolve para as fontes `.ts`. **Achado que mudou D3**: sob `tsx`
  (esbuild) não há `emitDecoratorMetadata` — a injeção por tipo falha em
  silêncio e `@ApiProperty()` sem `type` explícito quebra a geração
  (compilado com `tsc` funciona), logo o gerador é compilado e
  executado com `node` sobre `dist` (D3, opção B). À época do spike
  as dependências não estavam instaladas no repositório (instaladas na
  5.2).
- **5.2 — Scaffold de `libs/api-client` e dependências**: `Completed`
  — aprovada. Somente scaffold, sem arquivos gerados, cliente, scripts
  nem alvos `contract:*`. Criada `libs/api-client/` no molde de
  `libs/queue` (CommonJS, D18): `package.json` (`@mockp/api-client`,
  bloco `nx` com nome `api-client`, `projectType: library`, alvos
  `build` com `@nx/js:tsc` e `typecheck`, `exports` com
  `types`/`development`/`default`), `tsconfig.json`,
  `tsconfig.lib.json`, `tsconfig.build.json`, `tsconfig.spec.json`,
  `eslint.config.mjs`, `vitest.config.mts` (com `passWithNoTests:
true`, precedente `apps/api`; nenhum teste artificial), `README.md` e
  `src/index.ts` com `export {};` (nenhuma API pública). **Versões
  exatas gravadas (D8)**: `openapi-fetch` 0.17.0 em `dependencies` e
  `openapi-typescript` 7.13.0 em `devDependencies`, sem `^`/`~`;
  `tslib` 2.8.1 em `dependencies`, por espelhar o molde
  (`importHelpers`) — já resolvido no `yarn.lock`, sem resolução nova.
  **Diff do `yarn.lock`**: +201/−12 linhas; 1333 → 1356 descritores (23
  novos: o workspace, as duas dependências e seus transitivos),
  **nenhum descritor removido e nenhuma versão resolvida de pacote
  existente alterada** (verificado comparando os mapas descritor →
  versão antes/depois); as 12 linhas removidas são fusões de lista de
  descritores sem mudar a versão (`@babel/code-frame` ganha `^7.26.2`; a
  entrada `js-yaml@npm:^4.3.2` vira `js-yaml@npm:4.3.2,
js-yaml@npm:^4.3.2`, ambas continuam 7.29.7 e 4.3.2). **Warnings de
  peer** (nenhum virou erro): no workspace, o aviso é `YN0002
@mockp/api-client doesn't provide typescript (pee6a06), requested by
openapi-typescript` (faixa `^5.x`; `yarn explain peer-requirements
pee6a06`), e não o `YN0060` do spike — porque `libs/api-client` não
  lista `typescript` como dependência própria (o TypeScript 6.0.3 vem
  da raiz); sem override, sem `resolutions`, sem `--legacy-peer-deps`,
  sem acrescentar `typescript` ao workspace (fora do escopo); os
  demais `YN0002` (`@nestjs/bullmq` em `api`/`worker`) são anteriores.
  **Validação**: `yarn install --immutable` sem diff adicional;
  `nx show project api-client` descobre o projeto (alvos `lint`,
  `test`, `build`, `typecheck`); `api-client:typecheck`, `:build`,
  `:test` ("No test files found", exit 0) e `:lint` aprovados (cada um
  executou uma única tarefa — o `build` não disparou build nem
  `db:generate` da API); o grafo do Nx (`nx graph --print`) não tem
  nenhuma aresta de ou para `api-client` (D1 preservado); Dockerfiles,
  `.dockerignore`, `nx.json`, `tsconfig.json` raiz, scripts do
  `package.json` raiz e dependências de outros workspaces
  inalterados. **Entre a 5.2 e a 5.3 as imagens Docker da API e do
  worker ficaram conscientemente quebradas** (o `yarn.lock` ganhou o
  quinto workspace e os Dockerfiles ainda não copiavam o seu
  `package.json`) — corrigido na 5.3, e por isso a 5.2 e a 5.3 entraram
  no mesmo commit de checkpoint (`871bd06`).
- **5.3 — Adaptar os Dockerfiles ao quinto workspace**: `Completed` —
  aprovada. Em `apps/api/Dockerfile` e `apps/worker/Dockerfile`, **só**
  o `COPY` de `libs/api-client/package.json` nos stages `build` e
  `runtime` de cada um (4 linhas `COPY`, antes do `COPY` de
  `libs/config`, mesmo padrão dos outros workspaces) e o comentário que
  enumera os workspaces (de quatro para cinco). Nenhuma outra mudança em
  Dockerfiles, `.dockerignore`, `docker-compose.yml`, código,
  configuração, dependências ou `yarn.lock`. **Pré-prova** (cópia fora
  do repositório com os `package.json` que o stage `build` copia):
  `yarn install --immutable` passa com os 5 manifests e falha com os 4
  (`YN0028`, o lockfile seria modificado) — confirma que as imagens
  estavam quebradas desde a 5.2 e que o `COPY` as conserta. **Provas
  reais** (tags novas `mockp-api:5.3-test`, id `9ad829df785c`, e
  `mockp-worker:5.3-test`, id `52a978db1f6e`, ~1,34 GB em disco cada;
  as tags anteriores `4.7-test`, `4.6-test`, `4.6a-test`, `tarefa-3.5`
  e `tarefa-3.6` preservadas): (1) `docker build` das duas imagens a
  partir da raiz, com `yarn install --immutable` passando nos dois
  stages `build`; manifest de camadas coerente com o `COPY` novo (API 22
  → 23 camadas, worker 17 → 18, em relação às imagens `4.7-test`). (2)
  `yarn workspaces list` no runtime das duas imagens (container
  descartável, `--network none`, sem banco) lista os 5 workspaces
  (`.`, `apps/api`, `apps/worker`, `libs/api-client`, `libs/config`,
  `libs/queue`); no runtime só o `package.json` de `libs/api-client`
  existe (sem `src` nem `dist`). (3) API em container contra os
  `postgres`/`redis` locais existentes (via `host.docker.internal`, banco
  `mockp_test`, host e banco conferidos sem expor credenciais):
  `GET /api/v1/health/live` e `/ready` `200` (`application`/`database`/
  `redis` = `up`), `whoami` = `node`, `/proc/1/cmdline` = `node
dist/apps/api/src/main.js`. (4) Worker: preflight fail-closed
  somente leitura (mesmo `run_id` do Redis pelo host e pelo container,
  banco lógico `1`, fila `system` sem nenhum job pendente e sem chave de
  job) antes de iniciar; `Worker started`, `whoami` = `node`,
  `/proc/1/cmdline` = `node dist/apps/worker/src/main.js`; consumo real
  do job `15` publicado do host pelo comando interno, com o mesmo
  `requestId` nos logs do container e o job `completed` no Redis;
  `SIGTERM` real com `docker stop --time 10` em 504 ms, `ExitCode=0`,
  `OOMKilled=false`, sem erro, sem `--init`, sem `SIGKILL`
  (`CLIENT LIST` 3 → 1 apenas como evidência complementar). (5) Cleanup
  restrito ao que a execução criou: job `15` removido só após conferir o
  `requestId`, containers temporários removidos (nenhum com o rótulo de
  teste sobrou); `postgres`/`redis` nunca parados, reiniciados ou
  recriados por esta tarefa e saudáveis ao final. Sem migration no boot,
  `migrate deploy` ou seed. **A 5.2 e a 5.3 entraram no mesmo
  commit de checkpoint (`871bd06`).**
- **5.4 — Extrair o setup HTTP e o documento Swagger**: `Completed` —
  aprovada. Refatoração **sem mudança de contrato nem de comportamento
  HTTP**, em `apps/api/src/app/`: novo `swagger.ts` com
  `createSwaggerDocument(app)` (o `DocumentBuilder` atual — título,
  descrição `skeleton (Fase 2)` e versão inalterados — mais
  `SwaggerModule.createDocument`, sem montar nenhuma rota); em
  `configure-app.ts`, `applyHttpSetup(app, serverConfig)` com tudo o que
  existia antes do Swagger, na mesma ordem (`requestId`, `helmet`, CORS,
  prefixo `api`, versionamento URI, `ValidationPipe`), e `configureApp`
  mantém a assinatura, sendo agora `applyHttpSetup` +
  `createSwaggerDocument` + `SwaggerModule.setup('docs', …)`. Não
  alterados: `main.ts`, `create-test-app.ts`, `AppModule`, controllers,
  DTOs e o conteúdo do documento. **Prova de byte-identidade**: um spec
  temporário (removido ao final, nunca versionado) reutilizou
  `createTestApp()` offline e capturou o corpo de `GET /docs-json` antes
  de editar e depois da refatoração — **mesmos 1303 bytes e o mesmo
  SHA-256 (`d4135ad9…e310d`), `cmp` byte a byte idêntico**; o HTML de
  `GET /docs` também ficou idêntico (3126 bytes, SHA-256 `20f2dfd8…`).
  O documento é o mesmo que o spike 5.1 havia gerado sem servidor.
  **Testes novos** (offline, sem PostgreSQL/Redis):
  `apps/api/test/configure-app.spec.ts`, 6 testes — o documento de
  `createSwaggerDocument` é igual ao servido em `/docs-json`; título,
  versão, descrição e só os dois paths de health; repetibilidade; e,
  para `applyHttpSetup` sozinho, `x-request-id`, Helmet, prefixo/versão
  funcionando, `/docs` e `/docs-json` **não** montados, e o documento
  ainda criável sem montar nada. Resultados: `api:test:integration`
  **55** testes/14 arquivos (49 anteriores + 6; `swagger.spec.ts`,
  `app-composition.spec.ts`, `security-headers.spec.ts`, `cors.spec.ts`,
  `request-id.spec.ts`, `rate-limit.spec.ts` e `problem-details.spec.ts`
  inalterados e verdes, ou seja, a ordem dos middlewares não mudou de
  forma observável), `api:test` **192** (inalterado), `api:typecheck`,
  `api:lint`, `yarn format:check`, `git diff --check` e `yarn validate`
  aprovados. Nenhuma dependência, `yarn.lock`, Dockerfile, gerador,
  `openapi.json` ou alvo `contract:*` tocados.
- **5.5 — Documentar Problem Details, headers e `operationId`s**:
  `Completed` — aprovada (D9–D12). Muda **somente o documento OpenAPI**;
  o comportamento em runtime (status, corpo, headers, ordem de
  middlewares, filtro) não mudou — `ProblemDetailsFilter`,
  `request-id.ts`, `health.service.ts`, DTOs de health, `AppModule`,
  `main.ts` e `create-test-app.ts` intocados, e os testes HTTP
  existentes (`health.spec.ts`, `problem-details.spec.ts`,
  `request-id.spec.ts`, `rate-limit.spec.ts`, `cors.spec.ts`,
  `security-headers.spec.ts` e demais) passaram **sem edição**. Código
  novo: `ProblemDetailsDto`
  (`apps/api/src/common/dto/problem-details-response.dto.ts`, espelha
  `ProblemDetailsBody` via `implements`; `code` com enum derivado das
  chaves de `PROBLEM_CATALOG`; `errors` opcional com valores
  `string[]`; todo `@ApiProperty` com `type`/`enum` explícito);
  `ApiProblemResponse(status, descrição)`
  (`api-problem-response.decorator.ts`: `@ApiResponse` **somente com
  `content` `application/problem+json` + `$ref`** e
  `@ApiExtraModels(ProblemDetailsDto)`, nunca `type` junto com
  `content`, sem `@ApiProduces`); `api-request-id.decorator.ts` com a
  definição única do `X-Request-Id` (`REQUEST_ID_RESPONSE_HEADERS` e
  `ApiRequestIdHeader()`, usando `REQUEST_ID_PATTERN.source` do
  middleware, sem repetir o regex); `health.controller.ts` com
  `@ApiOperation` (`operationId` e `summary`); `swagger.ts` com
  `info.description` = `Mockp platform REST API.` (título e versão
  inalterados). **Documento resultante** (`/docs-json`, 4977 bytes,
  SHA-256 `09b1faa37de6bdbd30b31043c91174c6a7e6807fa39415f9f45359713fb61ce8`,
  capturado por spec temporário removido ao final; antes, na 5.4, eram
  1303 bytes): exatamente 2 paths — `GET /api/v1/health/live`
  (`operationId` `health_live`; respostas `200` `application/json`
  `HealthLiveResponseDto` e `500` `application/problem+json`
  `ProblemDetailsDto`) e `GET /api/v1/health/ready` (`health_ready`;
  `200` `HealthReadyResponseDto`, `503` `SERVICE_UNAVAILABLE` sem
  `checks` e `500`, ambas `application/problem+json`); `X-Request-Id`
  como header de **todas** as respostas (`string`, `maxLength` 128,
  `pattern` `^[A-Za-z0-9_-]{1,128}$`) e como parâmetro de request
  opcional (`in: header`, `required: false`) nas duas operações;
  nenhum `400`, `404` nem `429`; schemas `ProblemDetailsDto`,
  `HealthLiveResponseDto`, `HealthReadyChecksDto` e
  `HealthReadyResponseDto`. As condições de parada não dispararam:
  `content` + `headers` renderizaram como no spike e os `operationId`
  explícitos saíram sem sufixo de versão. **Testes**:
  `apps/api/test/swagger.spec.ts` estendido (3 → 11 testes: conjunto
  exato de status por operação, content types e `$ref`, `200` em
  `application/json`, `X-Request-Id`, `operationId` exatos, `info`
  exato, dois paths, schema de Problem Details e ausência de
  `400`/`404`/`429`), `apps/api/test/configure-app.spec.ts` ajustado
  só na descrição antiga, e novo
  `apps/api/src/common/dto/problem-details-response.dto.spec.ts` (3
  testes: espelho de tipos com `ProblemDetailsBody`, enum de `code` =
  chaves de `PROBLEM_CATALOG`, tipo explícito em toda propriedade).
  Resultados: `api:test:integration` **63** testes/14 arquivos (55 + 8),
  `api:test` **195** (192 + 3), `api:typecheck`, `api:lint`,
  `yarn format:check`, `git diff --check` e `yarn validate` aprovados.
  Nenhuma dependência, `yarn.lock`, Dockerfile, gerador, `openapi.json`
  ou alvo `contract:*` tocados.
- **5.6 — Gerador determinístico e `api:contract:generate`**: `Completed`
  — aprovada (D3–D5). **Código** (`apps/api/src/contract/`):
  `contract-server-config.ts` (`CONTRACT_SERVER_CONFIG`, constante
  sintética e fixa — nunca lê `process.env` nem `.env`, sem segredos,
  URLs de banco e Redis para a porta inalcançável `1`);
  `build-openapi-document.ts` (`buildOpenApiDocument()` =
  `NestFactory.create(AppModule.forRoot(CONTRACT_SERVER_CONFIG), {
logger: false, preview: true })` + `applyHttpSetup` +
  `createSwaggerDocument`, sem `listen()`/`init()`, com `app.close()` em
  `finally`); `serialize-openapi.ts` (`serializeOpenApi(doc)`: chaves de
  todos os objetos ordenadas por code point, arrays preservados, 2
  espaços, um único `\n` final, sem `\r`, sem BOM); `generate-openapi.ts`
  (CLI com o caminho de saída como argumento obrigatório; o **único**
  módulo que escreve em disco — o de build e o serializador não
  importam nenhuma API de escrita de `fs`, para a 5.7 reutilizá-los em
  um check somente leitura). **Alvo** `api:contract:generate`
  (`nx:run-commands`, `cache: false`, `dependsOn: ["build"]`, `node
dist/apps/api/src/contract/generate-openapi.js
libs/api-client/openapi/openapi.json`, **nunca `tsx`**) e script raiz
  `contract:generate`; **nada** foi acrescentado a `validate`/
  `validate:nx` nem ao hook Husky. **`.prettierignore`** ganhou
  `libs/api-client/openapi/openapi.json`; **`.gitattributes` não foi
  alterado** (já cobre `*.json` e `*.ts` com `eol=lf`) — correção do D5:
  `git check-attr text eol` no arquivo gerado devolve `text: set` e
  `eol: lf`. **Primeiro `libs/api-client/openapi/openapi.json`
  versionado**: 8783 bytes, SHA-256
  `a40f983a93e65cc22fb101a2e5cecd1f74f8bbf358be578ee97237a89256faa2`;
  sem BOM, sem `\r`, termina com um único `\n`, 2 espaços. **Provas**:
  (1) primeira geração via `nx run api:contract:generate`; (2) segunda
  geração em ambiente diferente (`TZ=Asia/Tokyo`, `LANG=C`,
  `NODE_ENV=production`, `LOG_LEVEL=trace`, `PORT=9999`, `DATABASE_URL`/
  `REDIS_URL`/`CORS_ALLOWED_ORIGINS` falsos) — **SHA-256 idêntico**,
  `cmp` byte a byte idêntico e `git status` só com os arquivos
  esperados; (3) o `JSON.parse` do arquivo é deep-equal ao corpo de
  `GET /docs-json` (verificação pontual por spec temporário, removido);
  (4) `git check-attr` acima. O `dist` compilado resolve
  `@mockp/config`/`@mockp/queue` (as dependências de build rodaram via
  `dependsOn`). **Testes** (offline, sem PostgreSQL/Redis):
  `apps/api/src/contract/serialize-openapi.spec.ts` (7: chaves
  embaralhadas ⇒ mesmos bytes, ordenação por code point — U+1F600 depois
  de U+FFFF, arrays preservados, um `\n` final, sem `\r`/BOM, 2
  espaços, idempotência) e `apps/api/test/contract-generator.spec.ts`
  (5: **o transformador do Vitest injeta as dependências** —
  `HealthService` recebe `PrismaService`/`RedisService` idênticos aos
  resolvidos por token; equivalência byte a byte com o `/docs-json` do
  `createTestApp()`; zero chamadas a `net.Socket.connect`, `net.connect`
  e `tls.connect`; duas gerações idênticas no mesmo processo; só os 2
  paths, sem `servers`, sem campos de data/hora). Achado de teste:
  `instanceof PrismaService` é falso mesmo para a instância real
  (`PrismaClient` se envolve em um `Proxy`), então a prova usa
  identidade com `app.get(PrismaService)`. Resultados:
  `api:test:integration` **68** testes/15 arquivos (63 + 5), `api:test`
  **202** (195 + 7), `api:typecheck`, `api:lint`, `yarn format:check`,
  `git diff --check` e `yarn validate` aprovados. Nenhuma dependência,
  `yarn.lock`, Dockerfile, `create-test-app.ts`, `AppModule`, `main.ts`,
  controller, DTO, `configure-app.ts`, `swagger.ts`, `nx.json` ou
  `libs/api-client/src` tocados; sem `schema.d.ts`, sem `contract:check`.
- **5.7 — `api:contract:check` (somente leitura)**: `Completed` —
  aprovada (D16, D17). Detecta drift entre o código e o `openapi.json`
  versionado **sem escrever nada**: gera o documento em memória com o
  mesmo caminho da 5.6 (`buildOpenApiDocument()` + `serializeOpenApi()`,
  reutilizados sem alteração), lê o arquivo e decide por **igualdade de
  bytes** (`Buffer`). **Código** (`apps/api/src/contract/`):
  `compare-contract.ts` (`compareContract(expected, actual)`, função
  pura: igual, ou a **primeira diferença** com linha, coluna, tipo —
  `content`, `end-of-file`, `line-ending` (CRLF × LF), `bom` ou
  `length` — e trechos curtos, escapados e truncados de cada lado, sem
  despejar o documento); `run-contract-check.ts` (`runContractCheck(
caminho, dependências injetáveis)`: resultado `equal`, `missing`
  — arquivo ausente, distinto de `different` — ou `different`; só
  `readFileSync` é importado de `node:fs`); `check-openapi.ts` (CLI com
  o caminho como argumento obrigatório; **exit 0** se igual, **exit 1**
  em drift ou arquivo ausente, **exit 2** em argumento ausente ou erro
  de execução; em drift imprime a primeira diferença e `Run "yarn
contract:generate" and review the diff.`). **Alvo**
  `api:contract:check` (`nx:run-commands`, `cache: false`,
  `dependsOn: ["build"]`, `node
dist/apps/api/src/contract/check-openapi.js
libs/api-client/openapi/openapi.json`, nunca `tsx`) e script raiz
  `contract:check`; **nada** foi acrescentado a `validate`/
  `validate:nx` nem ao hook (isso é a 5.10). **Provas**: (1) com o
  arquivo atual, `nx run api:contract:check` → exit 0, e SHA-256
  (`a40f983a…faa2`), mtime, tamanho e `git status` do `openapi.json`
  **idênticos** antes e depois; (2) drift real pela CLI, em cópias fora
  do repositório: linha alterada → exit 1 (`content`, linha 203,
  coluna 48); cópia em CRLF → exit 1 (`line-ending`); sem o `\n` final
  → exit 1 (`end-of-file`); com BOM → exit 1 (`bom`); saída de cerca de
  400 a 470 bytes em todos os casos, sem despejar o documento; (3)
  arquivo ausente → exit 1 com mensagem distinta de drift (`file not
found`, `Run "yarn contract:generate" to create it.`); (4) argumento
  ausente ou vazio → exit 2 com mensagem de uso; (5) `git status` do
  repositório inalterado após todas as provas e cópias removidas.
  **Testes** (offline, sem PostgreSQL/Redis): `compare-contract.spec.ts`
  (10: iguais, diferença no meio, primeira diferença, linha/coluna,
  `\n` final ausente e extra, CRLF × LF, BOM, lado mais curto, trechos
  curtos); `run-contract-check.spec.ts` (8: `equal`, `different`,
  `missing`, CRLF/sem `\n`/BOM como drift, erro diferente de
  `ENOENT` relançado; **não escrita**, em diretório temporário do SO e
  com spies armados só durante a chamada, zero chamadas às APIs de
  escrita de `node:fs` e `node:fs/promises` e hash e mtime intactos; e
  **teste estático** que falha se qualquer identificador de escrita
  aparecer nos módulos do check ou se algo além de `readFileSync` for
  importado de `node:fs`); `apps/api/test/contract-drift.spec.ts` (2:
  **drift de pipeline** — um controller e um DTO descartáveis, definidos
  no teste, geram o documento A e o documento B (o DTO ganha uma
  propriedade) com `applyHttpSetup` + `createSwaggerDocument`; os bytes
  diferem e `compareContract` acusa; A × A é igual; nenhum arquivo do
  repositório é tocado). Resultados: `api:test:integration` **70**
  testes/16 arquivos (68 + 2), `api:test` **220** (202 + 18),
  `api:typecheck`, `api:lint`, `yarn format:check`, `git diff --check` e
  `yarn validate` aprovados. Nenhum arquivo proibido, dependência,
  `yarn.lock`, `libs/api-client` ou o próprio `openapi.json` foram
  alterados.
- **5.8 — Tipos gerados e `api-client:contract:generate`/`check`**:
  `Completed` — aprovada (D2, D7, D18). Gera e versiona os tipos a partir
  do `openapi.json` versionado, de forma determinística, com um check
  somente leitura; o `openapi.json` **não mudou** (SHA-256 `a40f983a…faa2`
  antes e depois de regenerar). **Scripts** (`libs/api-client/scripts/`,
  fora de `src/`, `.mjs` com `import`): `types-contract.mjs` (núcleo
  compartilhado e somente leitura — `generateTypesText` com `openapiTS` +
  `astToString`, normalizado para LF, um `\n` final, sem BOM;
  `compareTexts`, que reporta só a primeira diferença; `checkTypes`);
  `generate-types.mjs` (**o único** que escreve em disco, em
  `src/generated/schema.d.ts`); `check-types.mjs` (CLI somente leitura:
  gera em memória, lê o `schema.d.ts` e compara **bytes**; caminhos
  opcionais `spec` e `types`; exit 0 se igual, **1** em drift ou arquivo
  ausente — mensagens distintas —, **2** em uso inválido ou erro de
  execução; imports de `node:fs` limitados a `readFileSync`). **Alvos Nx**
  `api-client:contract:generate` (`cache: false`, `dependsOn:
[{ projects: ["api"], target: "contract:generate" }]` — o spec é
  regenerado antes dos tipos) e `api-client:contract:check` (`cache:
false`, sem `dependsOn` para a API: compara com o spec **versionado**);
  scripts da raiz `contract:generate` → `nx run
api-client:contract:generate` e `contract:check` → `nx run-many -t
contract:check` (API e `api-client`); **nada** em `validate`/
  `validate:nx` nem no hook (5.10). `nx graph --print`: **sem aresta**
  entre `api` e `api-client` (o `dependsOn` com `projects` ordena tarefas
  sem criar dependência de projeto). `.prettierignore` ganhou
  `libs/api-client/src/generated/schema.d.ts` (o ESLint já ignora
  `**/generated/**` e o `.gitattributes` já cobre `*.ts` com `eol=lf`);
  `src/index.ts` segue `export {};`. **Primeiro `schema.d.ts`
  versionado**: 7096 bytes, 204 linhas, SHA-256
  `565cf1f0c7e0efce15c17db6148ee29da452c10fc9b62e48ad1eafe765c9ccdc`, só
  LF, um `\n` final, sem BOM. **Provas**: (1) `nx run
api-client:contract:generate` (dispara antes o da API) → `schema.d.ts`
  acima, `openapi.json` inalterado; (2) segunda geração em outro
  ambiente (`TZ=Asia/Tokyo`, `LANG=C`, `NODE_ENV=production`,
  `DATABASE_URL`/`REDIS_URL` falsos) → SHA-256 e bytes idênticos; (3)
  `yarn contract:check` da raiz → os dois checks com exit 0 e SHA, mtime
  e `git status` dos artefatos idênticos antes e depois; (4) drift pela
  CLI em cópias fora do repositório: spec alterado → exit 1 (`content`,
  linha 46, coluna 9); `schema.d.ts` alterado → exit 1 (linha 9, coluna
  14); CRLF → exit 1 (`line-ending`); sem `\n` final → exit 1
  (`end-of-file`); arquivo ausente → exit 1 com mensagem distinta; três
  argumentos, flag e argumento vazio → exit 2 com uso; spec ausente →
  exit 2 com a mensagem do erro; cópias removidas e repositório intacto;
  (5) sem arestas entre `api` e `api-client`; (6) `yarn install
--immutable` (sem alteração do `yarn.lock`): apenas o `YN0002`
  já registrado para `openapi-typescript` e os de `@nestjs/bullmq`.
  **D7**: nenhum erro de TypeScript no `schema.d.ts` com `skipLibCheck:
false` — a prova virou **teste permanente**
  (`schema-typecheck.spec.mjs`: API do `typescript`, `noEmit`,
  `skipLibCheck: false`, `types: []`, `lib: ES2022` e as flags estritas
  do `tsconfig.base.json` — `strict`, `exactOptionalPropertyTypes`,
  `noUncheckedIndexedAccess` —, **zero diagnósticos**, com controle
  negativo que prova que uma declaração quebrada é reportada). **Testes**
  (offline): `types-contract.spec.mjs` (12: determinismo, só LF/`\n`
  final/sem BOM, conteúdo — `paths` das duas rotas, `ProblemDetailsDto`,
  `health_live`/`health_ready`, `X-Request-Id`, `application/problem+json`
  —, drift com spec alterado em memória, `compareTexts`, check que não
  escreve — spies nas APIs de escrita de `node:fs` e `node:fs/promises`
  num diretório temporário, hash e mtime intactos —, arquivo ausente,
  e dois testes estáticos sobre os módulos do check) e
  `schema-typecheck.spec.mjs` (2); sem teste de frescor do `schema.d.ts`
  real (o frescor é o alvo `contract:check`, como na 5.7). Resultados:
  `api-client:test` **14** testes/2 arquivos, `api-client:contract:check`,
  `:typecheck`, `:build`, `:lint`, `api:test:integration` **70** e
  `api:test` **220** (inalterados), `yarn format:check`, `git diff
--check` e `yarn validate` aprovados. O `vitest.config.mts` da lib
  passou a incluir `scripts/**`. Nenhum arquivo de `apps/api`,
  Dockerfile, `nx.json`, `yarn.lock`, dependência ou o `openapi.json`
  foram alterados; sem `createApiClient` nem export público (5.9).
- **5.9 — Cliente `openapi-fetch`**: `Completed` — aprovada (D13, D18).
  Cliente HTTP tipado e fino em `libs/api-client/src/`: `client.ts`
  (`createApiClient(options)` = `createClient<paths>` do `openapi-fetch`
  0.17.0; `ApiClientOptions` com `baseUrl: string` **obrigatório, sem
  valor padrão**, e `fetch?` com o mesmo tipo da opção do `openapi-fetch`;
  respeita `exactOptionalPropertyTypes` — nunca repassa `fetch:
undefined` —; `ApiClient` = retorno), `types.ts` (re-exporta `paths`,
  `components` e `operations` de `./generated/schema` e define
  `ProblemDetails = components['schemas']['ProblemDetailsDto']`,
  derivado e nunca redeclarado) e `index.ts` (exporta **somente**
  `createApiClient`, `ApiClientOptions`, `ApiClient`, `paths`,
  `components`, `operations` e `ProblemDetails`). Sem hooks do TanStack
  Query, sem singleton, sem autenticação, sem DTOs escritos à mão;
  nenhum import de `apps/*`, `@mockp/config`, `@mockp/queue` nem
  `@tanstack/*` (`grep` limpo). `libs/api-client/README.md` documenta o
  uso mínimo, a regra "tipos vêm do contrato gerado" e os comandos
  `yarn contract:generate`/`yarn contract:check`. **Testes** (vitest,
  node, sem rede, sempre com `fetch` injetado): `client.spec.ts` (6:
  `GET /api/v1/health/live` chama `${baseUrl}/api/v1/health/live` com
  `GET` e tipa `data.status`; `GET /api/v1/health/ready` com `503`
  `application/problem+json` tipa `error` como `ProblemDetails` com
  `code`, `requestId` e `detail`; `X-Request-Id` enviado e não enviado;
  `globalThis.fetch` usado quando nenhum `fetch` é informado; e testes
  de tipo com `// @ts-expect-error` — path inexistente, método
  inexistente, header com tipo errado, `baseUrl` ausente, `fetch:
undefined` —, verificados pelo `api-client:typecheck`),
  `client-options.spec.ts` (2: com `vi.mock` do `openapi-fetch`, a opção
  `fetch` **não existe** nas opções repassadas quando omitida, e é
  repassada intacta quando informada) e `types.spec.ts` (3:
  `ProblemDetails` igual ao schema de `components`, `keyof paths` e
  `keyof operations` exatos, e a superfície pública só com
  `createApiClient` em valor). **Provas**: (1) **D18 no código
  compilado** — `nx run api-client:build` e `require()` do CommonJS em
  `dist/src/index.js` (exports: `createApiClient`; `typeof` `function`;
  chamada `GET /api/v1/health/live` com `fetch` injetado → `GET
http://api.test/api/v1/health/live`, status `200`, `data`
  `{"status":"ok"}`, sem rede; também via `require('@mockp/api-client')`,
  que resolve para o `dist`); (2) a resolução de tipos do `openapi-fetch`
  sob `module: commonjs`/`moduleResolution: bundler` passa em
  `api-client:typecheck`; (3) **achado, apenas reportado**: o
  `dist/src/types.d.ts` referencia `./generated/schema`, que **não
  existe no `dist`** (o `tsc` não copia o `schema.d.ts`), e o `exports`
  da lib aponta `types` para `./src/index.ts` (fonte), de modo que a
  resolução de tipos dos consumidores usa a fonte e não os `.d.ts` do
  `dist`; D2 e a configuração de build não foram alterados — fica como
  decisão a tomar antes de qualquer consumo via `dist`; (4) `grep`
  conferido; (5) `yarn contract:check` com os dois checks em exit 0,
  SHA-256 do `openapi.json` (`a40f983a…faa2`) e do `schema.d.ts`
  (`565cf1f0…ccdc`) e mtime inalterados, e `nx graph --print` sem
  arestas entre `api` e `api-client`. Resultados: `api-client:test`
  **25** testes/5 arquivos (14 + 11), `api-client:typecheck`, `:build`,
  `:lint`, `:contract:check`, `api:test:integration` **70** e `api:test`
  **220** (inalterados), `yarn format:check`, `git diff --check` e `yarn
validate` aprovados. `schema.d.ts`, `openapi.json`, scripts, `apps/`,
  Dockerfiles, `nx.json`, `.prettierignore`, tsconfigs, dependências e
  `yarn.lock` não foram alterados; nada de `contract:*` em `validate`
  ou no hook (5.10).
- **5.10 — `contract:check` em `yarn validate`**: `Completed` —
  aprovada (D16). O `validate:nx` do `package.json` raiz passou a ser
  `nx run-many -t db:validate db:generate lint typecheck test build
contract:check && nx run api:test:integration && nx run
worker:test:integration`; **nenhuma outra mudança** no arquivo. O
  `yarn validate` — e portanto o hook `pre-commit` — roda agora as duas
  tarefas `api:contract:check` e `api-client:contract:check`.
  `contract:generate` **não** aparece em `validate`, `validate:nx` nem
  `validate:infra` (`grep` confirma zero ocorrências) e `.husky/pre-commit`
  segue inalterado, com o conteúdo exato `yarn validate` (`git diff`
  vazio). **Provas**: (1) `NX_SKIP_NX_CACHE=true yarn validate` → exit 0,
  as duas tarefas `contract:check` executadas (não lidas do cache) na
  mesma passada do `run-many`, **duração total de 32 s** (informativa; o
  `run-many` principal levou 13,8 s) — o custo de `cache: false`; (2)
  antes e depois do `validate`: `git status`, SHA-256 e mtime do
  `openapi.json` (`a40f983a…faa2`) e do `schema.d.ts` (`565cf1f0…ccdc`)
  **idênticos**, ou seja, o `validate` não muta o repositório; (3) `grep`
  em `package.json`; (4) `nx graph --print` segue sem arestas entre `api`
  e `api-client`; (5) `.husky/pre-commit` inalterado. Sem condição de
  corrida: o `api:contract:check` depende de `build` e o Nx o ordena na
  mesma execução. Nenhum código, script, módulo de contrato, artefato,
  Dockerfile, `nx.json`, `.husky/*`, dependência ou `yarn.lock` foi
  alterado; `docs/TARGET_ARCHITECTURE.md` fica para o fechamento da fase
  (seção 13). **Risco registrado, sem alteração agora:** os `.d.ts` do
  `dist` do `api-client` referenciam `./generated/schema`, que não existe
  no `dist` (e o `exports` aponta `types` para a fonte `src/`); decidir
  na **Fase 7, ao configurar o consumo pelo `apps/web`** — D2 e o build
  não foram alterados.
- **5.10-B — Guarda dos Dockerfiles contra workspace novo**: `Completed`
  — aprovada; dívida técnica da revisão do processo, **sem alterar
  nenhuma decisão arquitetural**. Um teste automático falha o `yarn
validate` se um workspace (`apps/*`, `libs/*`) não tiver o `COPY` do
  seu `package.json` nos stages `build` **e** `runtime` de **cada**
  Dockerfile — o que evita repetir o problema da 4.6-A e da 5.2/5.3
  (imagens quebradas por um workspace novo no `yarn.lock`). **Código**:
  `apps/api/test/support/dockerfile-workspaces.ts`, funções puras e sem
  I/O — `parseDockerfileStages` (separa por `FROM … AS <nome>`) e
  `findMissingWorkspaceCopies` (devolve, por stage, os workspaces sem o
  `COPY` esperado: `COPY <ws>/package.json ./<ws>/package.json` no
  `build` e `COPY --from=build --chown=node:node /app/<ws>/package.json
./<ws>/package.json` no `runtime`; só o espaço em branco pode variar,
  o padrão não é afrouxado; falha explicitamente se faltar o stage
  `build` ou `runtime`). **Teste**
  `apps/api/test/dockerfile-workspaces.spec.ts` (integração offline,
  sem Docker, rede ou banco; 14 testes): descobre os workspaces pelos
  globs `workspaces` do `package.json` raiz (apenas diretórios com
  `package.json`; hoje `apps/api`, `apps/worker`, `libs/api-client`,
  `libs/config`, `libs/queue`) usando só `readFileSync`, `readdirSync` e
  `statSync`; verifica os **Dockerfiles reais** da API e do worker (nada
  faltando em nenhum stage); casos sintéticos (completo; `COPY` removido
  no `build`; removido no `runtime`; workspace novo fictício nos dois
  stages; um `COPY` do stage errado não satisfaz o outro; só variações
  de espaço toleradas; prefixo `libs/api` não confundido com
  `libs/api-client`; stage ausente ⇒ erro explícito); e teste estático
  de que o módulo de apoio e o spec não contêm identificadores de
  escrita nem importam além das funções de leitura. **Prova
  histórica**, fora do repositório (Dockerfiles extraídos de
  `git show f7b98d4:…` para o scratchpad, script descartável com
  `tsx`, removido ao final): com a lista **atual** de workspaces, a
  guarda acusa `libs/api-client` nos stages `build` **e** `runtime` do
  Dockerfile da API **e** do worker daquele commit
  (`{"build":["libs/api-client"],"runtime":["libs/api-client"]}` nos
  dois), e os Dockerfiles atuais passam no mesmo script. Resultados:
  `api:test:integration` **84** testes/17 arquivos (70 + 14),
  `api:typecheck`, `api:lint`, `yarn format:check`, `git diff --check`
  e `yarn validate` aprovados. Dockerfiles, `.dockerignore`,
  `docker-compose.yml`, `nx.json`, código de produção, scripts de
  contrato, artefatos, dependências e `yarn.lock` não foram alterados.
  O risco residual "grafo de workspaces duplicado nos Dockerfiles"
  permanece (a duplicação existe), mas agora há **guarda automática**.
- **5.11 — Validação integrada**: `Completed` — aprovada. Validação da
  Fase 5 de ponta a ponta com **evidência nova**; nenhum código, script,
  teste, configuração, Dockerfile, artefato, dependência ou `yarn.lock`
  mudou. **Estado**: HEAD `74b6bb2`, branch
  `feat/phase-5-openapi-api-client`, árvore limpa antes e depois.
  **`yarn validate` sem cache**: exit 0 em 32 s, com as duas tarefas
  `api:contract:check` e `api-client:contract:check` executadas;
  contagens — `queue` 2, `config` 41, `worker` 15, `api-client` 25 e
  `api` 220 testes unitários; integração da API **84** testes/17
  arquivos; `worker:test:integration` sem arquivos (esperado).
  **`yarn validate:infra`**: exit 0 em 42 s — `migrate deploy` sem
  pendências, seed idempotente (2 papéis), API **55** testes/13
  arquivos e worker **2** testes/2 arquivos, **idênticos ao baseline da
  4.7** (nenhuma diferença a explicar). Antes de rodar, confirmado sem
  expor credenciais que o `TEST_DATABASE_URL` é `localhost:5432`, banco
  `mockp_test`, e que `current_database()` e `system_identifier` pela
  URL batem com os do `postgres` do Compose. **`yarn contract:generate`
  duas vezes**: depois de cada uma `git status` limpo e SHA-256 do
  `openapi.json` (`a40f983a…faa2`) e do `schema.d.ts` (`565cf1f0…ccdc`)
  inalterados. **API em container** (`mockp-api:5.11-test`, id
  `07a4a9b27806`, contra `postgres`/`redis` locais via
  `host.docker.internal`, banco `mockp_test`): `live` e `ready` `200`;
  `whoami` = `node`; `/proc/1/cmdline` = `node
dist/apps/api/src/main.js`; nenhuma menção a migration nos logs de
  boot; `yarn workspaces list` no runtime lista os 5 workspaces; e o
  **`GET /docs-json` do container, canonicalizado com o
  `serializeOpenApi` compilado, é byte a byte igual ao
  `libs/api-client/openapi/openapi.json` versionado** (8783 bytes,
  SHA-256 `a40f983a…faa2`). **Worker** (`mockp-worker:5.11-test`, id
  `857a357b1567`): as camadas **divergem** do `5.3-test` (o
  `package.json` da raiz, o de `apps/api` e o de `libs/api-client`
  mudaram desde a 5.3, só em scripts/alvos; `libs/config`,
  `libs/queue`, `apps/worker` e `yarn.lock` não mudaram), então o ciclo
  completo da 5.3 foi **repetido**, sem reaproveitar prova histórica:
  preflight fail-closed somente leitura (mesmo `run_id` do Redis pelo
  host e pelo container, banco lógico `1`, fila `system` sem job e sem
  chave além das de infraestrutura); `Worker started`, `whoami` =
  `node`, `/proc/1/cmdline` = `node dist/apps/worker/src/main.js`;
  consumo real do job `17` publicado do host com o mesmo `requestId`
  nos logs e job `completed`; `SIGTERM` real com `docker stop --time
10` em 569 ms, `ExitCode=0`, `OOMKilled=false`, sem `--init`, sem
  `SIGKILL` (`CLIENT LIST` 3 → 1, apenas complementar); job removido só
  após conferir o `requestId` e container removido. **Prova pontual de
  drift (D17)**, fora do repositório: `git archive HEAD` num diretório
  novo do scratchpad, junction de `node_modules` para o do repositório,
  `NX_DAEMON=false`, `NX_SKIP_NX_CACHE=true`, `api:db:generate` na
  cópia e o `nx` chamado direto (`node node_modules/nx/dist/bin/nx.js`,
  pois o Yarn não tem estado de instalação na cópia; por isso o
  primeiro comando do `validate:nx` foi rodado como `nx run-many -t
db:validate db:generate lint typecheck test build contract:check`, e
  não via `yarn validate:nx`). **Controle**: cópia limpa →
  `contract:check` passa. **Mutação 1** (só o texto de uma
  `description` do `ProblemDetailsDto`, `type` → `TYPE`):
  `api:contract:check` falhou com exit 1 e a mensagem de drift (linha
  119, coluna 74); `nx run-many -t contract:check` falhou com exit 1
  (`Failed tasks: api:contract:check`); o `run-many` do `validate:nx`
  falhou com exit 1 e `api:contract:check` entre as tarefas que
  falharam. **Mutação 2** (cópia restaurada, um byte do `schema.d.ts`:
  `status` → `Status`): `api-client:contract:check` falhou com exit 1
  (linha 45, coluna 13) e o `run-many` listou `api-client:contract:check`
  como falha. Os dois checks detectaram as duas mutações. **Segurança
  do junction**: removido primeiro o próprio junction, sem recursão
  (`[Directory]::Delete(…, false)`); o `node_modules` real ficou
  intacto (existe, 609 entradas com ocultos / 604 sem, igual a antes, com
  `nx` e `typescript` presentes); sem nenhum ponto de reparse restante,
  a cópia foi apagada. Caches ignorados podem ter sido escritos em
  `node_modules/.vite` pelo junction (ignorado pelo Git); `git status`
  limpo e hashes dos artefatos inalterados. **Greps**: nenhum
  `system.ping`/`queue`/rota de teste no `openapi.json` nem no
  `schema.d.ts` (só os dois paths de health); `libs/api-client` não
  importa de `apps/*`, `@mockp/config`, `@mockp/queue` nem `@tanstack/*`,
  e `apps/api` não importa de `libs/api-client` (as 5 menções são só
  caminhos de dados); em `libs/api-client/src` fora de `generated/` só
  existem os tipos derivados conhecidos (`ApiClientOptions`, `ApiClient`,
  `ProblemDetails`); nenhum segredo/credencial nos arquivos novos da
  Fase 5 (o `CONTRACT_SERVER_CONFIG` usa URLs sem usuário/senha);
  nenhuma ocorrência de `contract:generate` em `validate`,
  `validate:nx`, `validate:infra` nem no hook; nenhum Controller importa
  Repository ou Prisma (ADR 002; único controller: `health`).
  **Limpeza**: containers temporários removidos; `postgres`/`redis`
  saudáveis, nunca parados/reiniciados/recriados; imagens anteriores
  preservadas (as `5.11-test` são novas); cópia e arquivos do
  scratchpad removidos; `git status` limpo.
- **5.12 — Limpeza documental**: `Completed` — aprovada. Somente
  documentação (`AGENTS.md`, `README.md` e este roadmap), sem mudar
  nenhuma regra, decisão, ADR ou conteúdo técnico. O `AGENTS.md` ficou
  com as seções 1 a 5 e 7 inalteradas, a seção 6 reduzida a uma linha
  por fase concluída mais o escopo da fase ativa e as regras
  preservadas, e uma nova seção 8 ("Fluxo por subtarefa"); o histórico
  foi removido dele. Este roadmap passou a ser a **fonte única do
  status** (seção "Fase corrente", agora uma tabela curta) e ganhou a
  seção "Riscos residuais e gatilhos", logo após ela. O `README.md`
  ficou com um resumo curto do estado. Antes de remover qualquer fato
  do `AGENTS.md`/`README.md`, conferiu-se que ele já constava da seção
  da fase correspondente deste roadmap (análise por frases e por
  termos; nenhum fato precisou ser movido para fora do que as seções
  de fase já registram).
- **5.13 — Fechamento documental**: `Completed` — aprovada. Somente
  documentação, na mesma alteração: Fase 5 `Completed` (nenhuma fase
  `In Progress`; Fase 6 `Pending`) neste roadmap, no README e no
  AGENTS §6 (as regras do contrato OpenAPI passaram a permanentes);
  seções 6 e 13 do `TARGET_ARCHITECTURE.md` com o estado implementado
  (nenhuma decisão alterada); ADR 009 `Accepted`. **O que a fase
  entregou**: o `openapi.json` determinístico e versionado em
  `libs/api-client/openapi/openapi.json`; os tipos gerados em
  `libs/api-client/src/generated/schema.d.ts`; o cliente
  `createApiClient` (`openapi-fetch`) em `libs/api-client`; Problem
  Details, `X-Request-Id` e `operationId`s documentados; a guarda dos
  Dockerfiles contra workspace novo; e o quinto workspace nos
  Dockerfiles. **Comandos**: `yarn contract:generate` (execução manual
  explícita; escreve os dois artefatos; fora de `yarn validate`, do
  hook e de pipeline) e `yarn contract:check` (somente leitura,
  `cache: false`; faz parte do `validate:nx`, logo do `yarn validate`
  e do hook). **Validação ao longo da fase**: ver 5.10 e 5.11
  (evidência integrada e prova de drift).

**Decisões** (numeração do plano técnico aprovado; não existe D6):

| ID  | Decisão                                                                                                                                                                                          | Estado                                                                          |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| D1  | `openapi.json` em `libs/api-client/openapi/openapi.json`                                                                                                                                         | Aprovada                                                                        |
| D2  | Tipos em `libs/api-client/src/generated/schema.d.ts` + teste permanente anti-`skipLibCheck` (5.8)                                                                                                | Aprovada; provada na 5.8                                                        |
| D3  | Gerador em `apps/api/src/contract/`, compilado pelo `api:build` e executado com `node` sobre `dist` (nunca `tsx`); `preview: true` confirmado                                                    | Aprovada; alterada pelo spike 5.1 (opção B)                                     |
| D4  | Chaves ordenadas, arrays preservados, 2 espaços, LF, `\n` final                                                                                                                                  | Aprovada                                                                        |
| D5  | `.prettierignore` para os artefatos gerados (`openapi.json` na 5.6, `schema.d.ts` na 5.8); `.gitattributes` não precisa de alteração (`*.json`/`*.ts` já `eol=lf`, provado com `git check-attr`) | Aprovada; corrigida na 5.6                                                      |
| D7  | Warning de peer (`typescript ^5.x` × 6.0.3) aceito como exceção documentada na ADR 009; gatilho de revisão                                                                                       | Exceção concedida (spike 5.1); na 5.2 o aviso no workspace é `YN0002`           |
| D8  | Versões exatas; `openapi-typescript` devDependency, `openapi-fetch` dependency de `libs/api-client`                                                                                              | Aprovada e gravada na 5.2 (`openapi-typescript` 7.13.0, `openapi-fetch` 0.17.0) |
| D9  | `ProblemDetailsDto` único; erros só com `content` (nunca `type` + `content`), sem `@ApiProduces`                                                                                                 | Aprovada                                                                        |
| D10 | `live`: 200+500; `ready`: 200+503+500                                                                                                                                                            | Aprovada                                                                        |
| D11 | `X-Request-Id` em todas as respostas e opcional no request (confirmado no Swagger 11.4.7)                                                                                                        | Aprovada                                                                        |
| D12 | `operationId` explícitos (`health_live`/`health_ready`, substituem `HealthController_live_v1`) e descrição atualizada                                                                            | Aprovada                                                                        |
| D13 | `createApiClient({ baseUrl, fetch? })` + re-exports de tipos; `ProblemDetails` derivado do schema                                                                                                | Aprovada; implementada na 5.9                                                   |
| D14 | Decisões registradas na ADR 009 (`Accepted` na 5.13)                                                                                                                                             | Aprovada                                                                        |
| D15 | Dockerfiles ajustados na 5.3, imediata e no mesmo commit da 5.2                                                                                                                                  | Aprovada                                                                        |
| D16 | `contract:check` em `validate:nx`; `contract:generate` fora de validate/hook/CI                                                                                                                  | Aprovada; implementada na 5.10                                                  |
| D17 | Provas permanentes (puras, fs observado, módulo descartável) + prova pontual na 5.11                                                                                                             | Aprovada                                                                        |
| D18 | `libs/api-client` em CommonJS como `libs/queue`; script de geração em `.mjs` (`openapi-typescript` só via `require(esm)`)                                                                        | Condição atendida (spike 5.1); `require()` do `dist` provado na 5.9             |

`contract:generate` (escreve os artefatos versionados, execução
explícita) e `contract:check` (somente leitura: compara e falha) são
estritamente separados; `contract:check` começa com `cache: false`. O
`tsconfig.json` raiz não será alterado (a lacuna histórica de
`worker`/`queue` não é necessária a esta fase).

**Entregáveis**:

- Script de geração determinística de `openapi.json` a partir da API.
- `openapi.json` versionado no repositório.
- Geração de tipos via `openapi-typescript` em `libs/api-client`.
- Cliente base configurado com `openapi-fetch`.
- Targets Nx `contract:generate` e `contract:check` (o segundo falha o
  pipeline se o contrato ou o cliente gerado estiverem desatualizados).

**Validações**:

- Duas execuções sucessivas da geração produzem o mesmo `openapi.json`
  byte a byte (determinismo).
- `libs/api-client` compila sem erros de tipo.
- Alterar um DTO da API sem regenerar o cliente faz `contract:check`
  falhar.

**Critérios de aceite**:

- Nenhum tipo de DTO é duplicado manualmente no frontend.
- Processo de geração documentado e reproduzível localmente.

---

## Fase 6 — Tailwind, libs/ui e Storybook

**Status**: Completed. As subtarefas 6.0 (abertura documental e
branch), 6.1 (spike), 6.2 (scaffold), 6.3 (tokens e pipeline) e 6.4
(guardas), 6.5a (convenções e átomos simples), 6.5b (`TextInput` e
moléculas), 6.6 (organismos e templates), 6.6.1 (correção da gaveta) e 6.7
(Storybook), 6.8 (validação integrada), 6.8.1 (diretiva `'use client'`) e
6.9 (limpeza e fechamento documental) estão `Completed`. Cada
subtarefa exigiu autorização explícita e individual, e nenhuma delas
autoriza commit, branch ou push. O registro das decisões está na
[ADR 010](adr/010-ui-foundation.md) (`Accepted`; complementa a
[ADR 003](adr/003-frontend-organization.md) sem alterá-la).

**Objetivo**: estabelecer `libs/ui` como design system isolado e
documentado, **antes** de existir o app Next.js, para que este último
apenas consuma componentes já prontos (sem dependência circular entre
frontend e design system).

**Subtarefas**:

- **6.0 — Abertura documental e branch**: `Completed`. Somente
  documentação: criação da branch `feat/phase-6-ui` a partir de
  `d3c91f8` (D1; sem push nem upstream); Fase 6 passa a `In Progress` no
  roadmap, README e AGENTS §6 na mesma alteração; subtarefas e decisões
  registradas aqui; ADR 010 criada (`Proposed`); nota curta na seção 5
  de `docs/TARGET_ARCHITECTURE.md`, sem alterar nenhuma decisão. Nenhum
  código, configuração, dependência ou Dockerfile; ADRs 001–009
  inalteradas.
- **6.1 — Spike S1 (fora do repositório)**: `Completed`. Investigação
  feita fora do repositório (diretório temporário já removido), com Yarn
  4.12.0, TypeScript 6.0.3, Vite 8 e Node 24, sem override, sem
  `resolutions` e sem `--legacy-peer-deps`; o repositório permaneceu
  idêntico e nenhuma condição de parada disparou. Resultado factual
  (detalhes e limites na seção "Resultados do spike 6.1" da
  [ADR 010](adr/010-ui-foundation.md)): Tailwind 4.3.3 (CSS como fonte de
  tokens; sem `@source` as classes da lib não aparecem no consumidor);
  Storybook 10.6.3 com build de ~3,1 a 3,4 s para 5 stories e servidor
  HTTP 200 em `localhost`; React 19.3.1; Vitest 4.1.11 com jsdom 30.1.3 e
  Testing Library, sem plugin React; plugins de ESLint
  `react-hooks` 7.1.1 e `jsx-a11y` 6.10.2 compatíveis com ESLint 9.39;
  fonte TS/TSX consumida por Vite 8 e Next 16.4.2 (Turbopack e webpack),
  com `dist` ESM também funcionando e `dist` CJS falhando no Next;
  `nx:run-commands` com cache funcionando; nenhum `YN0060`. Os números de
  versão são os encontrados; os definitivos são aprovados na 6.2.
  Decisões registradas: D2, D2b, D5, D6, D6b, D7, D13, D15 e D16 (tabela
  abaixo e ADR 010). Sem alteração de código, dependência ou
  configuração.
- **6.2 — Scaffold de `libs/ui`**: `Completed`. Workspace `@mockp/ui`
  (`libs/ui`) em ESM, **sem componentes, tokens, Tailwind configurado
  nem Storybook**: `package.json` com `"type": "module"` e `exports`
  `"."` apontando para `src/index.ts` (sem `dist` e sem target `build`;
  só `typecheck`; `lint` e `test` inferidos); `tsconfig.json`/`lib`/`spec`
  herdando do `tsconfig.base.json` (D6b, D20); `vitest.config.mts`
  (jsdom, sem plugin React) e `vitest.setup.ts`; `eslint.config.mjs` com
  `jsx-a11y` e `react-hooks` (sem `no-restricted-imports`, que é a 6.4);
  `src/index.ts` vazio e `README.md`. Dependências com **versões exatas**
  (tabela "Versões definitivas (6.2)" da
  [ADR 010](adr/010-ui-foundation.md)); `@storybook/addon-a11y` 10.6.3 e
  `@types/react-dom` 19.3.0 eram os dois sem número no spike. O
  `yarn.lock` só ganhou descritores (363 novos, nenhum removido, nenhuma
  versão resolvida de pacote existente alterada); nenhum `YN0060`;
  `react`/`react-dom` 19.3.1, uma única versão; o grafo do Nx não ganhou
  arestas (`ui` sem entrada nem saída). `COPY libs/ui/package.json` nos
  estágios `build` e `runtime` dos dois Dockerfiles. **Criar um workspace
  exige atualizar a sentinela de
  `apps/api/test/dockerfile-workspaces.spec.ts`** (lista fixa de
  workspaces, já é o papel dela); a 6.2 acrescentou `libs/ui` a ela por
  autorização específica. Medições: imagens `mockp-api:6.2-test` e
  `mockp-worker:6.2-test` com 1.686.514.598 B e 1.685.834.649 B (~1,69
  GB, contra ~1,34 GB das `5.11-test`: +~0,35 GB); `yarn install
--immutable` no estágio `build` da API em ~25 s (instalação local
  incremental ~15 s); `yarn workspaces list` no runtime com os 6
  workspaces; API em container com `live`/`ready` `200`; worker em
  container com consumo de `system.ping` (mesmo `requestId`) e `SIGTERM`
  em 476 ms com `ExitCode=0`, sem `--init` e sem `SIGKILL`; `postgres` e
  `redis` saudáveis e inalterados.
- **6.3 — Tokens e pipeline Tailwind**: `Completed`. Em `libs/ui`:
  `src/styles/tokens.css` (Tailwind 4.3.3) em duas camadas — 40 variáveis
  de **escalas internas** (`--scale-brand|neutral|green|red-50…900`) em
  `:root`, fora do `@theme` e sem utilitários, e 18 **tokens semânticos**
  no `@theme` (9 cores, `--spacing`, 3 `--radius-*`, `--shadow-card`, 3
  `--breakpoint-*`, `--font-sans`), com os padrões do Tailwind zerados
  (`--color-*`, `--radius-*`, `--shadow-*`, `--breakpoint-*`: lista
  fechada); `src/styles/styles.css` (`@import 'tailwindcss'`, tokens e
  `@source` relativo); `exports` `./tokens.css` e `./styles.css`; teste
  permanente `tokens.spec.ts` (13 testes: contrato de nomes, escalas fora
  do `@theme`, resets, só `--font-sans` e contraste AA calculado);
  README da lib com o contrato de nomes. Provas num fixture fora do
  repositório (Vite 8 + `@tailwindcss/vite` instalados, sem instalar
  nada): saem `bg-primary`, `text-content`, `text-content-muted`,
  `border-border`, `bg-danger`, `bg-success`, `shadow-card`,
  `rounded-md`, `font-sans` e os `@media` de 40, 48 e 64 rem; **não** saem
  `bg-blue-500`, `bg-brand-600`, `bg-neutral-100` nem `shadow-md`; CSS de
  10.482 B (8.397 B minificado), idêntico em duas compilações; as classes
  da lib entram pelo `@source` relativo do `styles.css` e não entram sem
  ele. Contraste (WCAG): `content`/`surface` 15,98:1,
  `content`/`surface-raised` 16,71:1, `content-muted`/`surface` 5,61:1,
  `primary-foreground`/`primary` 5,37:1, `danger`/`surface` 5,56:1,
  `success`/`surface` 4,92:1 e `success`/`surface-raised` 5,15:1; o valor
  inicial de `success` (32%) deu 4,43:1 e foi ajustado para 30% por
  decisão do responsável. Sem componentes, Storybook nem dependências
  novas; `yarn.lock` inalterado.
- **6.4 — Guardas de arquitetura**: `Completed`. Fonte única das regras
  em `libs/ui/architecture/rules.mjs` (módulo puro, fora de `src/`),
  usada pelo `eslint.config.mjs` (`no-restricted-imports` em
  `src/**/*.{ts,tsx}`, com relativos verificados por profundidade, até 8
  níveis; `jsx-a11y` e `react-hooks` mantidos, D15) e pelo teste
  permanente `architecture/architecture.spec.mjs` (108 testes, no
  `include` do Vitest da lib): imports e dependências proibidos,
  `import()` e `require()` (que o `no-restricted-imports` não enxerga),
  cores fixas só em `tokens.css` e specs, e varredura real que prova a
  ausência de marcadores de token e de `tailwind.config.*` em
  `libs/config`, `libs/api-client`, `libs/queue` e `apps/*/src` (96
  arquivos varridos) e de violações em `libs/ui/src`; teste estático de
  que as guardas só leem o disco. `tokens.css` ganhou `--font-*: initial`
  (o quinto reset): `font-serif` e `font-mono` deixam de ser gerados; os
  tamanhos de texto permanecem os padrões do Tailwind, provisórios e
  fora do contrato. `ui:test` passou de 13 para 121 testes. Sem
  dependência nova e sem mudança no `yarn.lock`.
- **6.5a — Convenções e átomos simples**: `Completed`. Convenções de
  componente (estrutura `src/<camada>/<Componente>/`, named exports,
  props nativas, `ref` como prop, `className` por último, variantes por
  mapas fechados de strings completas, sem texto de interface, só classes
  do contrato) e os átomos `Button`, `Badge`, `Container`, `Spinner`,
  `Label`, `FieldError` e `Icon` (o ícone chega por prop; a lib não
  importa o catálogo), mais `src/internal/cx.ts`, cada um com spec
  (Testing Library, jest-dom e axe em cada variante relevante, com
  controles negativos). **D22:** `jest-axe` 11.0.0 (publicado em
  2026-07-26, sem peers declarados), com **tipos declarados localmente**
  (`src/internal/jest-axe.d.ts`): `@types/jest-axe` 3.5.9 arrasta
  `@types/jest` e quebrava o typecheck de specs existentes
  (`expect` redeclarado), então foi instalado, reprovado e removido;
  `@types/jest` fora da árvore. O `yarn.lock` ficou com +11 descritores
  sobre a 6.4 (`jest-axe` e transitivas), nenhum removido ou alterado,
  sem `YN0060`. Nova guarda no `rules.mjs`: utilitários que o tema
  fechado não gera (paleta padrão, `black`/`white`, `shadow-*`,
  `inset-shadow-*`, `drop-shadow-*`, `text-shadow-*` e `rounded-*`
  padrão), com lista fixada por compilação real (782 classes sondadas;
  `inset-shadow-*`, `drop-shadow-*` e `text-shadow-*` eram gerados por
  padrão e o `tokens.css` passou a fechá-los, 8 resets no total).
  CSS dos componentes compilado a partir do `styles.css` (12.483 B,
  SHA-256 igual em duas compilações): todas as classes dos átomos saem e
  nenhum seletor da paleta padrão aparece. `ui:test`: 121 → 253 testes.
  Fora: molecules (`TextInput`, `FormField`, `Dialog`, `Tabs`,
  `EmptyState`, `Alert`), organismos, templates, stories e Storybook.
- **6.5b — Átomo `TextInput` e molecules**: `Completed`. `TextInput` e
  as moléculas `FormField` (ids por `useId`, entregues ao controle por
  render prop, sem `cloneElement`), `Dialog` e `Tabs` (Headless UI,
  `closeLabel` e `label` obrigatórios), `EmptyState` e `Alert` (tons
  `info`, `success` e `danger`, só com tokens existentes), seguindo as
  convenções da 6.5a, com specs de interação (foco, `Esc`, fundo,
  setas/`Home`/`End`, `aria-describedby` em quatro combinações) e `axe`
  em cada variante relevante, com controles negativos. `axe-core` 4.12.1
  declarado como `devDependency` exata de `libs/ui` (o `yarn.lock` só
  ganhou essa linha no workspace). O `tokens.spec.ts` passou a cobrir os
  pares novos de contraste (texto ≥ 4,5:1 e não-texto ≥ 3:1); a borda do
  `TextInput` usa `content-muted`, pois o token `border` dá 1,43:1 sobre
  `surface-raised`. Varredura real das guardas limpa (29 arquivos
  não-spec); CSS compilado a partir do `styles.css` com as classes dos
  novos componentes emitidas, sem seletor de paleta padrão e com
  SHA-256 igual em duas compilações. `ui:test`: 253 → 344 testes. Sem
  token novo, sem pacote novo além de `axe-core` e sem mudança na tabela
  de decisões.
- **6.6 — Organisms e templates**: `Completed`. `AppHeader`, `SideNav`,
  `AppShell` e `FormPageLayout`, genéricos (D10, D11): navegação como
  dados (`NavItem`, `RenderLink`, sem `next/*` e sem dados concretos),
  rótulos obrigatórios por tipo (`menuLabel`, `label`, `skipLinkLabel` e,
  com `sidebar`, `closeLabel`), `header` do `AppShell` como render prop
  (sem `cloneElement`) e barra lateral fixa a partir de `lg`, gaveta
  (Headless UI) abaixo dele. A barra fixa só existe no DOM com a gaveta
  fechada, então nunca há dois `navigation` (a estratégia de landmarks não
  depende de JS de viewport). Specs de landmarks, `aria-current`, `renderLink`, link de salto
  (foco no `main`), gaveta (abrir, foco, `Esc`, retorno de foco, fundo,
  botão de fechar) e `axe` em cada variante, com controles negativos
  (`landmark-unique`, `landmark-no-duplicate-main`). Nenhum par de
  contraste novo (todos reutilizados e já cobertos). Varredura real das
  guardas limpa (39 arquivos não-spec); CSS com as classes emitidas
  (inclusive `lg:` e `focus:`), sem seletor de paleta padrão e SHA-256
  igual em duas compilações. `ui:test`: 344 → 396 testes. Sem pacote
  novo, sem token novo, `yarn.lock` e `package.json` inalterados.
  Registrados para a 6.8: o token `border` com 1,43:1 sobre
  `surface-raised` (a decidir com o Figma) e `blur-*`/`backdrop-blur-*`
  ainda gerados. As duas limitações da gaveta registradas aqui foram
  corrigidas na 6.6.1.
- **6.6.1 — Correção da gaveta do `AppShell`**: `Completed`. (1) A gaveta
  fecha ao seguir um link: `DrawerContext` interno (não exportado), provido
  só em volta do conteúdo da gaveta e lido pelo `SideNav`, que chama
  `closeDrawer` no clique de cada item (padrão e `renderLink`); cliques com
  Ctrl, Cmd, Shift, Alt ou outro botão não fecham; `NavLinkProps` ganhou
  `onClick`, que o consumidor deve repassar (única mudança de API pública).
  Sem `cloneElement`, sem delegação de clique e sem supressão de lint.
  (2) A gaveta fecha ao cruzar `lg`: `useMediaQuery` (`useSyncExternalStore`,
  com guarda para ambientes sem `matchMedia`, como o jsdom) em
  `src/internal/use-media-query.ts`, único arquivo não-spec com
  `matchMedia`; listener removido ao desmontar; `BREAKPOINT_LG = '64rem'`
  comparado por teste com `--breakpoint-lg` de `tokens.css`. Testes novos:
  seguir link (padrão e `renderLink`) fecha e devolve o foco ao botão de
  menu, modificadores não fecham, `renderLink` que não repassa `onClick`
  mantém aberta (contrato), `SideNav` fora do `AppShell` segue funcionando,
  mudança para `(min-width: 64rem)` fecha e reabre normalmente, listener
  removido, ausência de `matchMedia` sem erro, constante contra o
  `tokens.css`; controles negativos (sem `closeDrawer` ou sem o fechamento
  no `lg`, os testes correspondentes falham). `ui:test`: 396 → 410. Sem
  pacote novo, `yarn.lock`, `package.json`, `tokens.css`, `rules.mjs` e
  `tokens.spec.ts` inalterados.
- **6.7 — Storybook**: `Completed`. Storybook 10.6.3 (`@storybook/react-vite`
  e `@storybook/addon-a11y`) em `libs/ui/.storybook/` (plugin
  `@tailwindcss/vite` em `viteFinal`; sem `vite.config.ts`, sem
  `@nx/storybook`, sem outros addons) e targets `storybook:build` (cacheável)
  e `storybook` por `nx:run-commands` (D7); `storybook:build` entrou no
  `validate:nx` (D13) e `storybook-static` é ignorado (Git, Prettier,
  ESLint). 57 stories em 18 títulos (uma por componente exportado, 17, mais a
  página `Foundations/Tokens`), com textos de demonstração em português nas
  stories e a story `MobileDrawer` com viewport móvel e `play`. A página
  "Tokens" (D4) lê `tokens.css` e a tabela do README por `?raw`, sem as
  escalas internas, com parser puro que lança erro em entrada malformada
  (também em `viteFinal`). Testes novos (`ui:test`: 410 → 504): fumaça + `axe`
  de todas as stories (portais em `document.body`), cobertura (todo componente
  exportado tem story, com controle negativo), parser de tokens (positivos e
  negativos) e mapa de amostras. Verificação em execução: servidor de
  desenvolvimento em `localhost` com `index.json` de 57 stories, página
  "Tokens" renderizada com todas as variáveis resolvidas e painel de
  acessibilidade sem violações em `Button/Primary` e na gaveta móvel; servidor
  encerrado. Medições da D13 na linha de risco correspondente e na ADR 010.
  Sem pacote novo e `yarn.lock` inalterado; a D13 da tabela de decisões não
  mudou.
- **6.8 — Validação integrada**: `Completed`. Validação da Fase 6 de
  ponta a ponta com **evidência nova**; nenhum código, configuração,
  dependência, `yarn.lock`, Dockerfile, teste ou story mudou. **Estado**:
  HEAD `49b2d6e`, branch `feat/phase-6-ui`, árvore limpa antes e depois;
  `postgres` e `redis` do Compose `healthy` (subidos pelo responsável) e
  nunca parados, reiniciados ou recriados. (1) **`yarn validate` sem
  cache**: exit 0 em 47,5 s, e `git status --short` **vazio** depois
  (`storybook-static` ignorado); `yarn.lock` `15be45d9…`, `openapi.json`
  `a40f983a…` e `schema.d.ts` `565cf1f0…` inalterados. (2) **`yarn
validate:infra`**: exit 0 em 41,7 s; `migrate deploy` sem pendências,
  seed idempotente, API **55** testes/13 arquivos e worker **2**
  testes/2 arquivos, **idênticos à 5.11** (55/13 e 2/2), assim como a
  integração sem infraestrutura (84/17); nenhuma divergência. (3)
  **Imagens `6.8-test`** (as anteriores preservadas): API 1.695.053.043 B
  e worker 1.694.373.097 B (~1,69 GB: +~8,5 MB sobre a `6.2-test` e
  +~358 MB sobre a `5.11-test`); build da API em 1 min 51 s, com `yarn
install --immutable` de 27,2 s. API em container (`host.docker.internal`,
  banco `mockp_test`): `live` e `ready` `200`, `whoami` = `node`,
  `/proc/1/cmdline` = `node dist/apps/api/src/main.js`, nenhuma menção a
  migration nos logs, `yarn workspaces list` com 6 workspaces. Worker:
  preflight fail-closed somente leitura (mesmo `run_id` do Redis pelo host
  e pelo container, banco lógico `1`, fila `system` zerada e só chaves de
  infraestrutura), `Worker started`, `node`, `node
dist/apps/worker/src/main.js`, job `20` publicado do host e processado
  com o mesmo `requestId`, `completed`, `SIGTERM` real com `docker stop
--time 10` em 520 ms, `ExitCode=0`, `OOMKilled=false`, sem `--init`,
  sem `SIGKILL`; job removido só após conferir o `requestId`; contêineres
  temporários removidos. (4) **Simulação de consumo** em fixtures
  descartáveis **fora** do repositório (workspace npm com a lib copiada
  byte a byte e instalada por link de workspace, versões exatas: Next
  16.4.2, Vite 8.2.2, Tailwind e `@tailwindcss/postcss` 4.3.3, React
  19.3.1, Headless UI 2.2.10, Tabler 3.49.0, TypeScript 6.0.3; removidos ao
  final): **Vite** — `tsc` estrito do consumidor sem erros, renderização
  no servidor (`react-dom/server`) dos **17/17** componentes exportados
  sem erro, `vite build` em 1,5 a 1,8 s, CSS de 16.994 B com SHA-256 igual
  em duas compilações, 26/26 classes amostradas e 157 seletores sem
  paleta/sombra/raio padrão (único aviso: a diretiva `"use client"` do
  Headless UI, inofensiva); **Next 16.4.2** com `@tailwindcss/postcss` e
  `transpilePackages` explícito — `next build` com Turbopack em 6,7 a
  7,7 s e com `--webpack` em 19,9 s, página que usa os 17 componentes
  (inclusive `Dialog` e `AppShell`) pré-renderizada, CSS de 16.943 B
  (Turbopack, SHA-256 igual em duas compilações) e 16.777 B (webpack),
  26/26 classes e nenhum seletor de paleta padrão, **sem** o erro
  `createContext is not a function`. (5) **Greps de higiene**: zero
  ocorrências não justificadas (as menções a `next/` e aos pacotes
  proibidos estão só nas listas e fixtures das próprias guardas e no
  README; as cores fixas estão só em specs e `tokens.css`; nenhum segredo
  versionado — o `.env.example` traz só padrões de desenvolvimento local e
  o `.env` não é versionado; nenhuma definição de token nem
  `tailwind.config.*` fora de `libs/ui`; zero `cloneElement`, `any`,
  `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, `TODO`, `FIXME` e
  `console.log`). (6) **Regressão**: `api:test:integration` 84 testes
  (guarda dos Dockerfiles com 14 verdes), `contract:check` com hashes
  inalterados, `ui` sem arestas no grafo, `ui:test` 504 testes em 26
  arquivos e `ui:storybook:build` com acerto de cache (55 ms no Nx).
  (7) **Pontos abertos para a 6.9** (levantados, **nenhum decidido**):
  (a) **token `border`** (1,43:1 sobre `surface-raised`, 1,36:1 sobre
  `surface`): 6 usos em componentes — `Badge` neutro, `Alert`, divisor da
  `Tabs`, `AppHeader` e barra lateral do `AppShell` são divisores/limites
  decorativos; o botão `secondary` é o único **limite de controle** que
  ainda o usa (o `TextInput` já usa `content-muted`, 5,87:1). Opções:
  (A) criar `--color-border-strong` (por exemplo `neutral-500`, 3,80:1
  sobre `surface-raised`): nome novo no contrato com o Figma e no teste de
  nomes, `border` continua decorativo e o `TextInput` e o botão migram
  para ele; (B) manter `content-muted` nos controles e passar o botão
  `secondary` a `border-content-muted`: sem token novo, mas a borda
  acompanha o token de texto; (C) escurecer o próprio `border` para ≥ 3:1
  (`neutral-500`): só muda o valor (o nome fica), porém todos os divisores
  ficam mais pesados. (b) **`blur-*` e `backdrop-blur-*`** continuam
  gerados (confirmado por compilação): `--blur-*: initial` e
  `--backdrop-blur-*: initial` no `@theme` os removem, mantêm `blur-none`
  e não afetam nenhuma classe do contrato nem componente (nenhum usa
  `blur`); cuidado: `animate-spin`, `max-w-md` e `font-medium` dependem de
  namespaces padrão (`--animate-*`, `--container-*`, `--font-weight-*`),
  que **não** podem ser fechados sem substituí-los. (c) Avisos e
  observações: diretiva `"use client"` do Headless UI no build do Vite;
  avisos de chunk > 500 kB no Storybook (`iframe` 1,15 MB, `axe` 660 kB);
  variância do `yarn validate` (38,9 a 47,5 s); 8 avisos `YN0002`
  preexistentes; versões mais novas no registro, apenas listadas: Tailwind
  e `@tailwindcss/vite` 4.3.4, Storybook (3 pacotes) 10.6.5,
  `@tabler/icons-react` 3.50.0, Vite 8.3.5, `axe-core` 4.14.0, Vitest
  5.1.0 e TypeScript 7.0.2 (majors, fora da D16).
- **6.8.1 — Diretiva `'use client'` em `libs/ui` (D23)**: `Completed`.
  Corrige o achado da 6.8 (Server Component importando o barril falhava
  no `next build`). **D23**: os módulos interativos carregam
  `'use client'` como primeira instrução; os componentes puros e o barril,
  não. Critério em função pura (`findMissingUseClient` em `rules.mjs`,
  única alteração autorizada ali): importa `@headlessui/react`, chama
  `createContext` ou um hook (do React ou interno), exceto `useId`; a
  chamada de hooks internos foi acrescentada ao critério porque o
  `SideNav` chama `useDrawer()`. Dos 43 módulos candidatos de `src`, 7
  receberam a diretiva (`internal/drawer-context`,
  `internal/use-media-query`, `Dialog`, `Tabs`, `SideNav`, `AppShell` e
  `AppShellDrawer`); 36 não (barril, componentes puros, `FormField` só com
  `useId`). Nenhuma mudança de API, props, classes ou comportamento. Testes
  novos (`ui:test`: 504 → 532): positivos e negativos do critério
  (`useState`, `useEffect`, `createContext` com e sem genérico, hook
  interno, Headless UI, diretiva em segunda linha ou depois de import,
  módulo puro, `useId` sozinho) e varredura real (módulos que precisam
  têm a diretiva; puros e barril não têm; conjunto exato dos 7);
  controle negativo: sem a diretiva em `Dialog.tsx` a varredura real
  falha. Consumo em fixtures fora do repositório (Next 16.4.2): Server
  Component importando o barril com componentes puros, página com
  `FormField` (render prop), `EmptyState` com ícone, `Tabs` e `SideNav` só
  com dados e `AppShell` sem sidebar, e página cliente com todos os 17
  componentes — `next build` passa com Turbopack (7,8 s) e `--webpack`
  (18,3 s), HTML pré-renderizado com os componentes, CSS de 16.943 B e
  16.777 B, SHA-256 igual em duas compilações; sem a diretiva em
  `SideNav.tsx` ou `AppShell.tsx` o build falha (nos demais módulos a
  diretiva é defensiva). **Limites confirmados** (7 cenários): função
  passada de um Server Component a um módulo de cliente falha —
  `renderLink` e `items[].icon` do `SideNav`, `onClose` do `Dialog`,
  `onChange` do `Tabs`, `header` do `AppShell` com sidebar — e
  manipuladores de evento em `Button` e `AppHeader`; continuam
  funcionando props só de dados, elementos como props, a render prop do
  `FormField` e o ícone passado a `EmptyState`. Vite 8.2.2: `tsc`, SSR dos
  17 componentes e build passam, CSS idêntico ao da 6.8 (16.994 B,
  `d5917923…`), com 7 avisos novos e inofensivos de diretiva; o build do
  Storybook (57 stories) não os emite. Sem pacote novo; `yarn.lock` e
  `package.json` inalterados.
- **6.9 — Limpeza e fechamento**: `Completed`. Fechamento estritamente
  documental: a existência de `libs/ui`, os tokens e o CSS exportados, as
  guardas de isolamento, as fronteiras de cliente e o build do Storybook
  foram registrados no estado factual da arquitetura; a ADR 010 passou a
  `Accepted`; o README e o `AGENTS.md` foram sincronizados; as Fases 7, 8
  e 9 permanecem `Pending`. O contraste do `Button secondary` permanece
  pendente para autorização separada e não bloqueia este fechamento. A
  revisão de `blur-*` e `backdrop-blur-*` permanece pendência não
  bloqueante, sem alterar namespaces, resets ou configuração do Tailwind.
  Provas finais: revisão do diff dos cinco arquivos autorizados,
  `git diff --check`, `yarn validate` com as dependências existentes e
  confirmação de que código, lockfile, contratos e artefatos gerados não
  mudaram.

**Entregáveis**:

- Design tokens (cor, tipografia, espaçamento, radius, sombras e
  breakpoints) criados **dentro de `libs/ui`**, que é a lib proprietária
  desses tokens — `libs/config` não contém e não passa a conter design
  tokens (ver [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md),
  seções 5 e 9).
- Tailwind CSS configurado a partir desses tokens, com `libs/ui`
  exportando o CSS/tokens resultantes para consumo por `apps/web`.
- `libs/ui` com um conjunto mínimo de componentes-base (atoms/molecules)
  usando Tailwind CSS e Tabler Icons.
- Storybook configurado, renderizando os componentes-base.
- Templates genéricos `AppShell` e `FormPageLayout` (com `AppHeader` e
  `SideNav`), que recebem marca, itens de menu e área do usuário por
  props, sem conhecer persona nem sessão (D9, D10, D11).
- Guardas de isolamento de `libs/ui`: ESLint (`no-restricted-imports`)
  e teste permanente, ambos dentro do `yarn validate` (D12).
- Página "Tokens" no Storybook e contrato de nomes com o Figma (README
  da lib + página "Tokens"; o valor muda, o nome não) (D4).

**Validações**:

- Storybook builda e roda localmente sem erros.
- Nenhum componente de `libs/ui` importa API, Auth.js, TanStack Query,
  configuração server-only ou tipos de domínio.
- Nenhum design token está definido em `libs/config`.

**Critérios de aceite**:

- Componentes-base e design tokens de `libs/ui` documentados no
  Storybook e prontos para serem consumidos por `apps/web` na Fase 7,
  sem nenhum ajuste retroativo necessário em `libs/ui` motivado pelo
  frontend.

**Decisões** (ADR 010; numeração do plano técnico aprovado):

| ID  | Pergunta                                 | Alternativas                                                                                          | Decisão aprovada                                                                                                                                                                                                                                                                         | Consequência                                                                                                                                                  | Estado                                                                                                                         |
| --- | ---------------------------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| D1  | Branch da fase                           | partir da atual; do `main` após merge                                                                 | `feat/phase-6-ui` a partir da branch atual (`d3c91f8`)                                                                                                                                                                                                                                   | PR e merge ficam para depois                                                                                                                                  | Aprovada                                                                                                                       |
| D2  | Formato dos tokens                       | CSS como fonte única; objeto TS que gera o CSS                                                        | CSS como fonte única (`@theme` do Tailwind), consumida por Tailwind e Storybook                                                                                                                                                                                                          | Trocar valores é editar um arquivo; o objeto TS que geraria o CSS não foi testado no spike                                                                    | Aprovada; confirmada pelo spike 6.1                                                                                            |
| D2b | Nome da cor de texto semântica           | `--color-text` (`text-text`); `--color-content` (`text-content`)                                      | `--color-content` (utilitário `text-content`), não `--color-text`                                                                                                                                                                                                                        | Evita o utilitário `text-text`; refina o nome `text` citado na D3                                                                                             | Aprovada                                                                                                                       |
| D3  | Paleta e nomes                           | escalas numeradas; camada semântica (`primary`, `surface`, `text`, `danger`, `success`) sobre escalas | Camada semântica sobre escalas, com valores provisórios derivados da paleta do front antigo                                                                                                                                                                                              | Componentes usam só nomes semânticos; o Figma mapeia nome a nome                                                                                              | Aprovada                                                                                                                       |
| D4  | Contrato de nomes com o Figma            | só o README; README + página no Storybook                                                             | README da lib + página "Tokens" no Storybook                                                                                                                                                                                                                                             | O Figma usa variáveis com os mesmos nomes; o valor muda, o nome não                                                                                           | Aprovada                                                                                                                       |
| D5  | Versão e integração do Tailwind          | fixar agora; decidir após o spike                                                                     | Tailwind **4.3.3**, versão exata, com `@tailwindcss/vite` (e `@tailwindcss/postcss` para o Next na Fase 7)                                                                                                                                                                               | Funcionou com Vite 8, Node 24 e Next 16.4.2; os números definitivos estão em "Versões definitivas (6.2)" da ADR 010                                           | Decidida pelo spike 6.1; aprovada                                                                                              |
| D6  | Como `apps/web` consome `libs/ui`        | fonte TS/TSX; `dist` compilado                                                                        | `apps/web` consome `libs/ui` como **fonte TS/TSX** (`exports` apontando para `src`), sem `dist`; `transpilePackages` explícito na Fase 7, mesmo que o spike o tenha dispensado                                                                                                           | A Fase 7 configura `transpilePackages`; o Tailwind do consumidor precisa de `@source` ou do `styles.css` exportado pela lib                                   | Decidida pelo spike 6.1; aprovada                                                                                              |
| D6b | Formato de módulo de `libs/ui`           | ESM; CommonJS (como as libs de backend)                                                               | **ESM**: `"type": "module"`, `module: ESNext`, `moduleResolution: bundler`, `jsx: react-jsx`, `lib` com DOM                                                                                                                                                                              | Difere das libs de backend (CommonJS). A lib é consumida só por bundlers (Vite, Storybook, Next); imports relativos sem extensão não funcionam no Node nativo | Aprovada (nova; motivada pelo spike 6.1: CJS falha no Next com `createContext is not a function` e perde tree-shaking no Vite) |
| D7  | Storybook                                | `@storybook/react-vite`; framework Next                                                               | `storybook` e `@storybook/react-vite` **10.6.3**, executados por **`nx:run-commands`** com `cache: true` e `outputs` em `storybook-static`; **sem** `@nx/storybook` (+227 pacotes ao lockfile)                                                                                           | `libs/ui` não depende do Next; o build mediu ~3,2 s com 5 stories                                                                                             | Decidida pelo spike 6.1; aprovada                                                                                              |
| D8  | Teste de componentes                     | Vitest + jsdom + Testing Library; só interaction tests do Storybook                                   | Vitest + jsdom + Testing Library, mais o addon a11y do Storybook                                                                                                                                                                                                                         | Segue a stack já aprovada (`TARGET_ARCHITECTURE.md` seção 13)                                                                                                 | Aprovada                                                                                                                       |
| D9  | Conjunto mínimo de componentes           | (lista abaixo)                                                                                        | Conjunto abaixo                                                                                                                                                                                                                                                                          | Um conjunto maior seria especulação sem design                                                                                                                | Aprovada                                                                                                                       |
| D10 | Onde ficam os dados de menu das personas | `apps/web`; `libs/ui`; `libs/config`                                                                  | `apps/web` (Fase 7)                                                                                                                                                                                                                                                                      | `libs/ui` continua sem conhecer persona                                                                                                                       | Aprovada                                                                                                                       |
| D11 | Templates da Fase 6                      | só `AppShell`; `AppShell` + `FormPageLayout`; mais                                                    | `AppShell` + `FormPageLayout`                                                                                                                                                                                                                                                            | O `AppShell` precisa nascer na Fase 6 por causa do critério "sem ajuste retroativo"                                                                           | Aprovada                                                                                                                       |
| D12 | Como garantir o isolamento de `libs/ui`  | convenção; ESLint; ESLint + teste                                                                     | ESLint (`no-restricted-imports`) + teste permanente                                                                                                                                                                                                                                      | A regra falha o `yarn validate`, sem depender de revisão                                                                                                      | Aprovada                                                                                                                       |
| D13 | Storybook no `yarn validate`             | no `validate:nx` com cache; separado                                                                  | No `validate:nx`, com cache; build medido ~3,2 s com 5 stories; reavaliar com a duração medida na 6.7                                                                                                                                                                                    | Evita Storybook quebrar em silêncio, ao custo de tempo                                                                                                        | Aprovada; a reavaliar na 6.7                                                                                                   |
| D14 | Dockerfiles e o novo workspace           | acompanhar o grafo (a guarda exige); refatorar Dockerfiles para instalar só o necessário              | Acompanhar o grafo; registrar o aumento de instalação como risco com gatilho                                                                                                                                                                                                             | Refatorar os Dockerfiles seria mudança de infraestrutura, separada                                                                                            | Aprovada                                                                                                                       |
| D15 | Plugins de ESLint                        | adicionar `react-hooks` e `jsx-a11y`; não adicionar                                                   | `eslint-plugin-react-hooks` 7.1.1 e `eslint-plugin-jsx-a11y` 6.10.2, em flat config (`jsxA11y.flatConfigs.recommended` e `reactHooks.configs.flat['recommended-latest']`), mais `no-restricted-imports` para `@mockp/api-client`, `@mockp/config`, `@tanstack/*`, `next/*` e `next-auth` | Mais dependências, mas acessibilidade vira regra; compatíveis com ESLint 9.39                                                                                 | Aprovada; confirmada pelo spike 6.1                                                                                            |
| D16 | Regra de peers (TypeScript 6)            | igual ao D7 da Fase 5                                                                                 | Sem override, sem `--legacy-peer-deps`, sem troca de ferramenta, sem rebaixar o TypeScript; em qualquer incompatibilidade, parar e reportar                                                                                                                                              | Nenhuma exceção foi necessária no spike 6.1 (nenhum `YN0060`); a regra continua valendo                                                                       | Regra mantida                                                                                                                  |
| D17 | i18n                                     | biblioteca já; textos por props; adiar                                                                | Textos sempre por props, sem biblioteca (a ADR 003 não define i18n)                                                                                                                                                                                                                      | Evita travar a Fase 6 numa decisão que a ADR deixou fora                                                                                                      | Aprovada                                                                                                                       |
| D18 | Fontes                                   | carregar Inter em `libs/ui`; só o token com fallback                                                  | Só o token `font-sans` com pilha de fallback; o carregamento da fonte é do consumidor (`next/font` na Fase 7)                                                                                                                                                                            | `libs/ui` não carrega arquivos de fonte                                                                                                                       | Aprovada                                                                                                                       |
| D19 | Dark mode                                | agora; adiar                                                                                          | Adiar (os tokens semânticos deixam a porta aberta)                                                                                                                                                                                                                                       | Sem custo de design agora                                                                                                                                     | Aprovada                                                                                                                       |
| D20 | `tsconfig.json` da raiz                  | alterar; manter                                                                                       | Manter, salvo necessidade demonstrada                                                                                                                                                                                                                                                    | Já é um risco registrado com gatilho                                                                                                                          | Aprovada                                                                                                                       |
| D21 | Registro das decisões                    | ADR; só roadmap                                                                                       | ADR 010 `Proposed` na 6.0 e `Accepted` no fechamento                                                                                                                                                                                                                                     | Mais um documento, decisões duráveis rastreáveis                                                                                                              | Aprovada                                                                                                                       |
| D22 | Teste automático de acessibilidade       | só o addon a11y do Storybook; `jest-axe` nos testes de componente; só papéis da Testing Library       | `jest-axe` 11.0.0 (`toHaveNoViolations` nos testes de componente), com tipos declarados localmente porque `@types/jest-axe` arrasta `@types/jest` e conflita com `vitest/globals`; o contraste fica no `tokens.spec.ts`, porque o jsdom não calcula layout                               | Violações de papel, nome e rótulo falham o `yarn validate`; o contraste não é verificado pelo axe                                                             | Aprovada                                                                                                                       |
| D23 | Server Components e `libs/ui`            | diretiva `'use client'` nos módulos interativos; diretiva no barril; exports separados por entrada    | Módulos interativos de `libs/ui` carregam `'use client'`; componentes puros e o barril, não                                                                                                                                                                                              | Server Components do Next importam o barril e usam os componentes puros; props de função só passam de um Client Component; guarda permanente em `rules.mjs`   | Aprovada                                                                                                                       |

**Conjunto mínimo de componentes (D9)**:

- **Atoms:** `Button`, `Badge`, `Container`, `Spinner`, `TextInput`,
  `Label`, `FieldError`, `Icon` (wrapper do Tabler).
- **Molecules:** `FormField` (rótulo + campo + erro), `Dialog` (Headless
  UI), `Tabs`, `EmptyState`, `Alert`.
- **Organisms:** `AppHeader`, `SideNav`.
- **Templates:** `AppShell`, `FormPageLayout`.
- **Fora do conjunto:** `Toast` (exige estado global ou biblioteca),
  mapas, Stripe e qualquer componente de domínio.

**Divisão de templates**:

- `libs/ui` contém apenas templates **genéricos**: recebem marca, itens
  de menu e área do usuário por **props genéricas**, sem conhecer
  persona nem sessão, e sem requests ou autorização (ADR 003).
- A montagem de cada área (`/customer`, `/agent`, `/manager`, `/admin`)
  fica em `apps/web`, nos `layout.tsx` de cada rota, usando o
  `AppShell` com os dados de cada persona (Fase 7).

**Condições de parada do spike 6.1**: ver a subtarefa 6.1; a ADR 010 as
registra também.

---

## Fase 7 — App Next.js e áreas por persona

**Status**: Completed — subtarefas 7.0 a 7.11 (inclui a 7.10.1)
concluídas; ADR 011 `Accepted`.

**Objetivo**: ter o único app Next.js operacional, consumindo a API via
cliente gerado e os componentes de `libs/ui` já criados na Fase 6, com
as quatro áreas de persona como layouts vazios.

**Subtarefas**:

- **7.0 — Abertura documental e preparação da branch**: `Completed`.
  Abertura sincronizada no roadmap, no README e no `AGENTS.md`; a branch
  `feat/phase-7-web` foi criada anteriormente, de forma autorizada, no
  HEAD `88f825ebcb0e2912b5a8f27b97147feb47ecd0ca`. Esta subtarefa não
  autorizou nem iniciou scaffold, `apps/web`, código, dependências,
  configuração, Docker, ADRs, staging ou commit.
- **7.1 — Formalização do plano técnico**: `Completed`. Decomposição da
  Fase 7 registrada neste roadmap; ADR 011 aberta como `Proposed` para
  registrar as decisões condicionais da fundação do app web; referências
  factuais mínimas sincronizadas no README e no `AGENTS.md`. Nenhum spike,
  scaffold, `apps/web`, código, configuração executável, dependência,
  Dockerfile, staging ou commit foi autorizado por esta subtarefa.
- **7.2 — Spike de compatibilidade isolado**: `Completed`. Executado em
  diretório descartável fora do repositório, com versões exatas e sem
  override, `resolutions`, `--legacy-peer-deps`, troca de ferramenta ou
  downgrade. Foram aprovados Node 24.18.0, TypeScript 6.0.3, React 19.3.1,
  Next 16.4.6, Nx/`@nx/next` 23.2.0, Tailwind e
  `@tailwindcss/postcss` 4.3.3 (PostCSS resolvido 8.5.34), TanStack Query
  5.108.4 e Playwright 1.65.1. O fixture comprovou os targets Nx, typecheck,
  teste, lint, build Turbopack standalone, consumo público de `@mockp/ui`,
  `@mockp/api-client` e do protótipo `@mockp/config/client`, configuração
  pública lida no servidor em runtime e serializada ao cliente sem segredo,
  e smoke Chromium contra o standalone. O sync generator demonstrou que a
  referência do web e das libs dependentes no `tsconfig.json` raiz é
  necessária. Resultados, comandos, decisões e limites estão na ADR 011. O
  diretório temporário foi removido ao final; nenhuma dependência ou arquivo
  executável do repositório foi alterado.
- **7.3 — Fundação atômica de `apps/web`**: `Completed`. Criar o workspace
  Next.js mínimo com App Router e targets `serve`, `build`, `typecheck`,
  `test` e lint; adicionar somente as dependências exatas aprovadas pelo
  spike; atualizar `yarn.lock`; e, na mesma subtarefa, acrescentar o novo
  workspace aos stages `build` e `runtime` dos Dockerfiles da API e do
  worker e à sentinela do grafo. Validar os targets do web, `yarn validate`
  e as imagens existentes; medir o impacto de tamanho e tempo. Ainda sem
  health, `libs/ui`, áreas de persona ou Dockerfile do web.
  **Resultado**: workspace `web` (Next.js 16.4.6, App Router,
  `output: 'standalone'`), targets `serve`, `build` e `start` inferidos por
  `@nx/next/plugin` e `typecheck`, `test` e `lint` explícitos; `.next/` e
  `next-env.d.ts` ignorados por Git, Prettier e ESLint. O target `build`
  fixa `NODE_ENV=production`: o `.env` da raiz, carregado pelo Nx, define
  `development`, e com esse valor o `next build` falhou no prerender de
  `/_global-error`. O timeout do bloco de integração com ESLint em
  `libs/ui` passou a 30 s (falha por timeout sob carga paralela), sem mudar
  asserções. **Provas**: `yarn install --immutable` sem diff e sem
  `YN0060`; `web:build` gerou o `server.js` standalone, que respondeu `200`
  em `/` quando iniciado com `node`; `run-many -t test --skip-nx-cache`
  verde 2 vezes seguidas (7 projetos); integração da API com 84 testes em
  17 arquivos. **Imagens `7.3-test`**: API 2.171.300.510 B e worker
  2.170.620.547 B (~2,17 GB; +~476 MB, ~28%, sobre a `6.8-test`;
  `node_modules` de 1.091 para 1.454 MiB, com `next` 213 MiB e `@next`
  97 MiB); build da API em 153,0 s (111 s na `6.8-test`) e do worker, em
  seguida e com cache compartilhado, em 18,1 s. API em contêiner: `live` e
  `ready` `200`, usuário `node`, nenhuma menção a migration nos logs.
  Worker: `Worker started`, usuário `node`, fila `system` sem job pendente,
  nenhum job processado, `docker stop` (`SIGTERM`) em 498 ms com
  `ExitCode=0`. Contêineres temporários removidos; `postgres` e `redis` não
  foram parados nem recriados.
- **7.4 — Gate de consumo de `libs/api-client`**: `Completed`. Provar, em
  checkout limpo e build de produção, a resolução pública normal do cliente
  e de seus tipos. Se o risco conhecido do `dist` se confirmar, corrigir o
  pacote em alteração isolada e sincronizar a ADR 009; sem deep import,
  alias privado, DTO manual ou dependência de artefato preexistente na
  máquina. Nenhuma feature do web nesta subtarefa.
  **Resultado**: o risco do `dist` se confirmou (sonda externa com
  `skipLibCheck: false`: `TS2307` em `./generated/schema`, e
  `ProblemDetails` aceitava um número). O `build` da lib passou a copiar
  `schema.d.ts` para `dist/src/generated/`, sem mudar `exports`; um teste
  permanente exige que todo import relativo dos `.d.ts` do `dist` resolva,
  e o `test` do pacote depende do `build` (sem o asset, o teste falha).
  **Gate** em cópia limpa fora do repositório: `yarn install --immutable`
  sem diff; `web:typecheck` antes de qualquer build; uma página de sonda
  usando `createApiClient` e `ProblemDetails` por `@mockp/api-client`
  passou em `web:typecheck` e `web:build`; um path inexistente em
  `client.GET` falhou com `TS2345`. A cópia foi removida.
- **7.5 — Entrypoint `@mockp/config/client`**: `Completed`. Criar schema,
  loader puro, erro tipado, exports e testes para somente a configuração
  pública necessária ao web; integrar a URL base da API pela estratégia
  aprovada na ADR 011; e adicionar guardas contra imports de
  `@mockp/config/server` ou `@mockp/config/worker` no frontend. Nenhum
  secret, token visual ou feature de health.
  **Resultado**: `loadClientConfig` puro (só `zod`) devolve
  `{ apiBaseUrl }`, aceita apenas `http`/`https` sem credenciais, query ou
  hash, remove a barra final e lança `ClientConfigError`. No web,
  `server/public-config.ts` é o único módulo que lê o ambiente
  (`WEB_API_BASE_URL`, sem padrão, depois de `connection()`); ESLint e um
  teste permanente proíbem `@mockp/config/server` e `/worker`, caminhos
  para `libs/config`, `NEXT_PUBLIC_*` e `process.env` fora dele
  (`next.config.mjs` isento). Testes: `config` de 41 para 74, `web` de 1
  para 48. **Build em checkout limpo**: com o web importando uma lib, o
  `next build` falhou com `TS6305`, pois exige as declarações das libs
  referenciadas, geradas pelo `typecheck` (o gate da 7.4 rodou o typecheck
  antes e não expôs isso). Por decisão do responsável, `web:build` passou a
  depender também de `typecheck`. **Prova** em cópia limpa: build sem a
  variável; o mesmo `server.js` standalone mostrou duas URLs diferentes e,
  sem a variável, respondeu `500` com `ClientConfigError`; um marcador
  secreto em `DATABASE_URL` não apareceu no HTML nem em `.next/static`.
  Nenhuma página versionada consome o módulo.
- **7.6 — Fundação visual do web**: `Completed`. Configurar Tailwind via
  PostCSS, consumir `@mockp/ui/styles.css`, declarar
  `transpilePackages: ['@mockp/ui']`, carregar a fonte no consumidor e
  criar metadata/layout raiz mínimos. Provar build com Server Components,
  ausência de tokens definidos em `apps/web` e nenhuma mudança em
  `libs/ui`.
  **Resultado**: Tailwind via `@tailwindcss/postcss`, `transpilePackages`
  para `@mockp/ui`, `styles.css` da lib no layout raiz, Inter local por
  `@fontsource/inter` 5.3.0 (pesos 400, 500, 600 e 700; sem peers) e
  landing em Server Component com `Container`. Uma guarda em
  `apps/web/architecture` proíbe `tailwind.config.*` e definições de token
  no web (testes do web de 48 para 64). `serve` e `start` fixam a porta
  3000, mesmo com `PORT=3333` no `.env` da raiz; `start` fixa
  `NODE_ENV=production`. **Prova** em cópia limpa: `web:typecheck` antes de
  qualquer build (sem declaração extra para CSS) e `web:build`; o CSS
  gerado contém `--color-primary`, classes de `libs/ui` e do web, 28
  `@font-face` Inter servidos de `.next/static`, nenhuma classe da paleta
  padrão e nenhuma URL do Google Fonts. `serve` e `start` responderam `200`
  em 3000. **Observações**: `next start` avisa que não é o modo suportado
  com `output: 'standalone'` (respondeu mesmo assim); `next dev` gerava `apps/web/AGENTS.md`; por decisão do responsável, a geração foi desativada com `agentRules: false`, coberta por teste, e o `serve` deixou de criar o arquivo.
- **7.7 — Integração técnica de health**: `Completed`. Criar o provider do
  TanStack Query, a factory do cliente com configuração client-safe, a
  feature `health` e uma página fina que consulta
  `GET /api/v1/health/ready` exclusivamente por `@mockp/api-client`.
  Cobrir carregamento, sucesso, Problem Details `503` e falha de rede com
  testes offline; executar separadamente a prova contra a API real, sem
  tornar `yarn validate` dependente de Docker.
  **Resultado**: provider do TanStack Query com um `QueryClient` por
  instância; a landing, ainda Server Component, passa o objeto de
  `getPublicConfig()` à feature `features/health`, que consulta a rota só
  por `@mockp/api-client`, sem retry, e mostra carregando, pronto, `503`
  (com texto fixo; o `detail`, reservado pelo contrato a diagnóstico, deixou de ser exibido em correção posterior) e falha de rede ou resposta inesperada. A landing passou
  a exigir `WEB_API_BASE_URL` em runtime. Dependências de teste:
  `jsdom` 30.1.3, `@testing-library/react` 16.3.3 e
  `@testing-library/dom` 10.4.2; testes do web de 65 para 74.
  **Dev server**: com o web importando as libs, o `next dev` (Turbopack)
  respondeu `500`, pois a condição `development` aponta para fontes ESM de
  pacotes declarados `commonjs`; `transpilePackages` não resolveu. Por
  decisão do responsável, `serve` passou a usar `next dev --webpack`; o
  `build` continua com Turbopack. **Prova** contra a API real no navegador:
  pronto; `503` com `Redis is not ready.` (API reiniciada com Redis
  inacessível); e falha de rede com a API encerrada.
- **7.8 — Áreas vazias por persona**: `Completed`. Criar `/customer`,
  `/agent`, `/manager` e `/admin` com `layout.tsx` finos que compõem
  `AppShell`, `AppHeader` e `SideNav`; manter os dados de menu e o estado
  da rota em `apps/web`; implementar somente a fronteira Client Component
  necessária para as props de função e o adaptador do link do Next. Testar
  rotas, landmarks, item corrente, gaveta móvel e acessibilidade. Sem
  autenticação, autorização ou lógica de negócio.
  **Resultado**: `/customer`, `/agent`, `/manager` e `/admin`, com
  `layout.tsx` e `page.tsx` em Server Components, prerenderizadas como
  estáticas. `personas/persona-shell.tsx` é o Client Component que recebe só
  o identificador da persona, tem os dados de menu (um item "Início"), marca
  o item corrente por `usePathname` e adapta o `next/link` repassando
  `onClick`. Nenhuma mudança em `libs/ui`. Testes do web de 74 para 94,
  com `axe-core` 4.12.1 sobre a gaveta fechada e aberta (em jsdom o
  contraste não é calculado). **Navegador** (`serve`): as 4 rotas com um
  `main`, uma navegação e o item corrente; a 375 px, a gaveta abriu e fechou
  ao tocar no link em `/customer`.
- **7.9 — Smoke tests de navegador**: `Completed`. Adicionar Playwright na
  versão e forma aprovadas pelo spike; cobrir a página técnica e as quatro
  rotas com rede controlada na suíte padrão; manter o smoke contra API real
  como execução explícita. A inclusão do target no `yarn validate` depende
  da decisão registrada na ADR 011, não é implícita.
  **Resultado**: `web:e2e` (`cache: false`, depende do `build`, fora do
  `yarn validate`) copia os assets para o standalone e sobe o `server.js` na
  porta 3100, com a API simulada por `page.route`; qualquer outra requisição
  externa falha o teste. Cobre os três estados da landing, as quatro áreas
  (desktop e gaveta a 375 px) e axe no Chromium, com contraste. 11 testes,
  verdes 2 vezes seguidas: 30,7 s com build e 19,9 s com cache (suíte em
  11,3 s e 9,2 s). No build de produção há uma única requisição de readiness
  por carregamento. `web:e2e:api` (API em 3333 e web em 3000, já no ar)
  passou contra a API real. Pré-requisito: `playwright install chromium`
  (Playwright 1.65.1; 333 MiB baixados, 745 MiB em disco).
  **Observação**: saídas antigas do `next dev` (`apps/web/.next/dev`, para
  onde o `next-env.d.ts` apontava) reprovavam o `web:typecheck`, e o Nx não
  as considera no cache. Por decisão do responsável, corrigido em commit
  próprio: o `typecheck` roda `next typegen` antes do `tsc`, e o tsconfig do
  web exclui `.next/dev` (o `next build` já ignorava esses tipos). Coberto
  por teste (web de 94 para 96) e provado depois de um `serve` real.
- **7.10 — Dockerfile isolado do web**: `Completed`. Criar imagem multi-stage
  com bases fixadas, output standalone, usuário não-root, sem
  `node_modules` do host e sem rede em runtime; atualizar `.dockerignore` e
  estender a guarda dos Dockerfiles sem enfraquecer a política da API e do
  worker. Provar build, processo PID 1, usuário, inicialização e resposta
  HTTP. Não alterar nem executar o profile Compose `full`, reservado à
  Fase 9.
  **Resultado**: `apps/web/Dockerfile` multi-stage sobre
  `node:24.18.0-bookworm-slim`; o runtime leva só a saída standalone e
  `.next/static` (não há `public`), roda como `node` e não embute a URL da
  API. O estágio de build copia também os `tsconfig` dos outros workspaces,
  exigidos pelo `typescript-sync` do Nx no build do Next. O `.dockerignore`
  passou a excluir saídas e `.env` em qualquer nível. A guarda exige todos
  os manifests no build do web e isenta o runtime somente se ele for mesmo
  standalone; a política da API e do worker não mudou. **Medições**
  (`mockp-web:7.10-test`): 383.132.126 B; build sem cache em 83,1 s. **Provas**
  sem `--init`: `/`, as 4 áreas, CSS e fonte com `200`; PID 1 é o `node`
  (título `next-server`); a mesma imagem exibiu duas URLs; sem a variável,
  `/` respondeu `500` com `ClientConfigError`; respondeu com
  `--network none`; sem `.env`, `.git` ou fontes de `apps/api`;
  `docker stop` em 730 ms, sem `SIGKILL`, com código de saída `143`. API e
  worker continuam construindo (`7.10-test`: 2.180.751.328 B em 164,2 s e
  2.180.071.370 B em 23,9 s).
- **7.10.1 — Instalação focada nas imagens da API e do worker**:
  `Completed`. Decisão registrada na 7.4: as imagens chegaram a ~2,17 GB na
  7.3; depois da 7.10, instalar em cada imagem somente o que o respectivo
  serviço usa.
  **Resultado**: um estágio `prod-deps`, a partir de `build`, roda
  `yarn workspaces focus mockp-platform <app> --production`, e o runtime
  copia o `node_modules` dele; manifests e lockfile não mudaram.
  **Medições** (`7.10-test` para `7.10.1-test`): API de 2.180.751.328 B para
  884.655.295 B (−59,4%); worker de 2.180.071.370 B para 457.182.103 B
  (−79,0%); `node_modules` de 1.459 MiB para 424 e 106 MiB; builds sem cache
  em 106,8 s e 98,3 s. Ausentes nas duas: `next`, `@next`, `@playwright`,
  `storybook`, `typescript` e `nx`; os links `@mockp/config` e
  `@mockp/queue` resolvem. **Provas**: API com `live`, `ready`, `/docs` e
  `/docs-json` em `200`, este igual ao `openapi.json`, usuário `node` e
  nenhuma migration no boot; `migrate deploy` pela imagem contra
  `mockp_test` numa rede sem internet, sem download; worker processou um
  `system.ping` no Redis lógico 1 (só esse job removido) e encerrou com
  `SIGTERM`, código `0`.
- **7.11 — Validação integrada e fechamento**: `Completed`. Executar
  `git diff --check`, `yarn validate`, targets específicos do web,
  `nx serve web`, health contra API real, smoke de navegador e imagem web;
  auditar imports server-only, tokens duplicados, secrets, GraphQL e lógica
  de negócio. Somente com tudo verde: aceitar a ADR 011, marcar a Fase 7
  `Completed` e sincronizar roadmap, README e `AGENTS.md`, mantendo as Fases
  8 e 9 `Pending`.
  **Resultado** (sobre `5ef390a`, sem mudar código): `git diff --check`
  limpo; `yarn validate` sem cache verde em 55,8 s, com a árvore limpa ao
  final; `yarn validate:infra` verde (55 e 2 testes); `web:e2e` 11/11;
  `web:e2e:api` 1/1 contra o `serve` e contra a imagem `mockp-web:7.11-test`
  (`/` e as 4 áreas `200`, usuário `node`). Nenhum arquivo das imagens da API
  e do worker mudou desde a 7.10.1. Auditoria sem achados; em `libs/ui`, só o
  timeout de um teste; `openapi.json` e `schema.d.ts` inalterados desde
  `0762c17`. Detalhes na ADR 011. **Pendências registradas, sem decisão**:
  padrão visual (coral e Cal Sans) não aplicado; `blur-*` ainda gerado por
  `libs/ui`; dependências do NestJS na raiz; divergência entre webpack e
  Turbopack (ver "Riscos residuais e gatilhos").

Regras comuns às subtarefas 7.2 a 7.11:

- Cada subtarefa exige autorização explícita e individual; nenhuma autoriza
  automaticamente a seguinte, staging, commit, branch, push ou publicação.
- Um único agente escreve no worktree. Subagentes, quando trouxerem benefício
  real, atuam em investigação ou revisão somente leitura e com escopo fechado.
- Todas as alterações executáveis terminam com os checks específicos,
  `git diff --check` e `yarn validate`; quando houver infraestrutura real no
  escopo, também `yarn validate:infra`.
- Parar sem workaround se houver incompatibilidade de peer com TypeScript 6,
  React 19, Node 24, Next ou Tailwind; necessidade de override,
  `resolutions`, `--legacy-peer-deps`, troca de ferramenta ou downgrade;
  necessidade de alterar `libs/ui`; falha de resolução pública do
  `api-client`; exposição de configuração server-only/secret; ou decisão
  arquitetural não coberta pela ADR 011.

**Entregáveis**:

- App `apps/web` com App Router, com Dockerfile próprio (versão de
  imagem-base fixada, usuário não-root quando suportado, sem depender
  de arquivos não copiados ou de `node_modules` do host) — construído e
  validado nesta fase; usado depois pelo profile `full`, cuja execução
  conjunta é validada na Fase 9.
- `apps/web` consome o CSS/tokens exportados por `libs/ui` (criados na
  Fase 6) — nenhum design token é redefinido ou duplicado em `apps/web`.
- Áreas `/customer`, `/agent`, `/manager`, `/admin` com layouts vazios,
  compostos a partir de `templates` e componentes de `libs/ui`.
- Página consumindo o endpoint de health da API via `libs/api-client` e
  TanStack Query.
- Configuração client-safe de `libs/config` (configuração de runtime,
  não tokens visuais) consumida pelo app, sem nenhum import do
  entrypoint server-only.

**Validações**:

- A imagem do Dockerfile de `apps/web` builda com sucesso, e o app
  inicia corretamente a partir dessa imagem.
- `nx serve web` sobe o app localmente.
- Página de health exibe o estado retornado pela API em tempo real.
- Nenhuma das quatro áreas de persona contém lógica de negócio ainda.
- Nenhum import de configuração server-only presente em `apps/web`.
- Nenhum design token definido diretamente em `apps/web` fora do que é
  exportado por `libs/ui`.

**Critérios de aceite**:

- Estrutura feature-first e Atomic Design aplicada conforme seção 5 de
  [docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md), consumindo
  `libs/ui` sem exigir mudanças nessa lib.

---

## Fase 8 — Adapters Stripe e Mapbox em sandbox

**Status**: Pending

Adiada pela [ADR 014](adr/014-mvp-scope-and-phase-order.md): não é
pré-requisito da Fase 9.

**Objetivo**: implementar adapters técnicos funcionais para Stripe e
Mapbox, validados por smoke tests contra ambientes de teste, sem
nenhuma jornada de negócio (checkout, pagamento, mapa de imóveis).

**Entregáveis**:

- Adapter de Stripe: cliente configurado exclusivamente com chave em
  test mode; validação explícita que rejeita (falha rápida) qualquer
  chave em modo live em ambiente de desenvolvimento ou de testes.
- Adapter de Mapbox: operação técnica controlada (ex.: geocodificação de
  um endereço fixo de teste), sem tela de mapa.
- Configuração de secrets via `libs/config` (entrypoint server-only para
  `STRIPE_SECRET_KEY` e tokens secretos de Mapbox; token público de
  Mapbox acessível também ao client-safe/frontend).
- Testes com mocks para Stripe e Mapbox na suíte padrão (sem rede).
- Testes de sandbox opt-in (rede real), habilitados apenas quando
  secrets locais ou de CI estiverem presentes.

**Validações**:

- Suíte padrão passa sem qualquer chamada de rede a Stripe ou Mapbox.
- Testes de sandbox opt-in passam quando executados com secrets de
  teste válidos.
- Tentativa de inicializar o adapter Stripe com uma chave live em
  desenvolvimento/teste falha explicitamente.
- Nenhum secret aparece versionado no repositório.

**Critérios de aceite**:

- Adapters funcionam de ponta a ponta contra os ambientes de teste dos
  respectivos provedores, sem qualquer jornada de negócio construída
  sobre eles.

---

## Fase 9 — Validação integrada do skeleton

**Status**: Completed

**Objetivo**: confirmar que o skeleton completo atende a todos os
critérios de "primeira entrega" definidos em
[docs/PRODUCT_CONTEXT.md](PRODUCT_CONTEXT.md), incluindo os dois
profiles do Docker Compose. **Esta fase não é a primeira validação dos
Dockerfiles individuais** — cada um já foi construído e validado
isoladamente na fase em que foi criado (API na Fase 3, worker na
Fase 4, web na Fase 7); aqui valida-se apenas a **execução conjunta**
desses três containers no profile `full`.

Pela [ADR 014](adr/014-mvp-scope-and-phase-order.md), esta fase não depende
da Fase 8 e não valida integrações externas.

**Entregáveis**:

- `docker-compose.yml` com o **profile `full`** finalizado, reunindo os
  Dockerfiles de API, worker e web já criados e validados
  individualmente nas fases anteriores, além de PostGIS e Redis, com
  versões fixadas, health checks, volumes nomeados e usuário não-root
  quando suportado.
- Checklist de validação executado de ponta a ponta em ambiente local
  limpo, para **ambos os profiles** (padrão e `full`).

**Validações** (todas devem passar simultaneamente):

- Yarn e Nx configurados.
- API, web e worker iniciam.
- Profile padrão do Docker Compose (PostGIS e Redis) sobe com sucesso.
- Profile `full` do Docker Compose (API, worker, web, PostGIS, Redis)
  sobe com sucesso, com todos os health checks passando.
- Migration e seed funcionam.
- Liveness e readiness funcionam, com readiness verificando
  PostgreSQL/PostGIS e Redis.
- Correlation ID (`X-Request-Id`) é gerado, validado, ecoado na
  resposta e propagado até os jobs BullMQ originados de uma requisição.
- Catálogo mínimo de Problem Details (`VALIDATION_ERROR`,
  `INTERNAL_SERVER_ERROR`, `RATE_LIMIT_EXCEEDED`, `SERVICE_UNAVAILABLE`,
  `NOT_FOUND`) responde nos cenários esperados, com `type` em formato de
  URI-reference estável.
- Rate limiting está ativo nos endpoints de negócio e isento em
  liveness, readiness, Swagger UI e `/docs-json`.
- BullMQ processa o job técnico `system.ping` via o smoke target
  interno (sem endpoint HTTP público).
- Swagger gera OpenAPI determinístico.
- O cliente REST gerado compila.
- O Next consome o health usando o cliente REST e TanStack Query.
- Storybook renderiza os componentes-base e os design tokens
  proprietários de `libs/ui`.
- As quatro áreas por persona possuem layouts vazios.
- Suíte padrão de testes passa sem dependência de rede externa.
- Não existe nenhuma dependência de GraphQL no repositório.
- Todos os targets Nx obrigatórios passam: `format:check`, `lint`,
  `typecheck`, `test`, `test:integration`, `contract:generate`,
  `contract:check`, `build`.

**Critérios de aceite**:

- Todos os itens acima verificados e registrados como concluídos antes
  de qualquer fase de implementação de jornadas de negócio ser iniciada.

**Decisões aprovadas (2026-12-01)**:

- **D1**: a propagação do `X-Request-Id` até a fila é provada por uma rota
  que existe somente em teste, com fila real (9.2).
- **D2**: o limite de requisições e os erros que exigiriam um endpoint de
  negócio são comprovados pelos testes automáticos; nos containers,
  verifica-se o observável.
- **D3**: a migração roda automaticamente antes da API; o seed roda por
  comando separado.
- **D4**: a saúde do worker é a existência de um worker conectado à fila,
  sem mudança no código.
- **D5**: a verificação final é feita em uma cópia nova do repositório e em
  um projeto Docker separado (9.3).
- **D6**: a suíte padrão roda uma vez em um container sem rede (9.3).
- **D7**: o profile `full` não entra na CI; registrado como risco.
- **D8**: uma branch, um commit por subtarefa e um pull request no final.

**Subtarefas** (cada uma exige autorização explícita e individual):

| Subtarefa                                          | Status      |
| -------------------------------------------------- | ----------- |
| 9.1 — Abertura da fase e profile `full`            | `Completed` |
| 9.2 — Identificador da requisição até a fila       | `Completed` |
| 9.2.1 — Relógio único em `Property`                | `Completed` |
| 9.3.1 — Build das bibliotecas antes da infra       | `Completed` |
| 9.3 — Verificação em ambiente limpo e encerramento | `Completed` |
| 9.2.2 — Worker órfão no spec da fila em Linux      | `Completed` |

**Registro da 9.1**:

- `docker-compose.yml` ganhou o profile `full` (`migrate`, `api`, `worker` e
  `web`) e o profile `seed` (`seed`, pelo estágio `build` do Dockerfile da
  API, com usuário não-root). Sem `--profile`, sobem só `postgres` e
  `redis`, que não mudaram. O profile não usa `env_file` nem depende do
  `.env`; os valores são locais e não são segredos. Os containers se
  alcançam pelo nome do serviço (sem `host.docker.internal`) e as portas são
  publicadas somente em `127.0.0.1`.
- Dockerfiles, código e dependências não mudaram.
- Comprovado com o projeto Docker separado `mockp-fase9`: `up --build --wait`
  com todos os serviços saudáveis e `migrate` com saída 0; seed com saída 0;
  `live`, `ready` e web com 200; `web:e2e:api` contra os containers;
  `system.ping` publicado do host e processado pelo worker com o mesmo
  `jobId`; `ready` com 503 com o Redis parado e 200 depois; o script de saúde
  do worker falha sem worker conectado; `api`, `worker`, `web` e `seed` com
  UID 1000.
- `yarn validate:infra` não foi executado na 9.1; fica para a 9.3, por
  exceção autorizada.

**Registro da 9.2**:

- Uma rota que existe somente em `apps/api/test/support`, montada sobre o
  `AppModule` real com `configureApp`, publica o `system.ping` com o
  `getRequestId` da requisição. `apps/api/src` e `apps/worker` não mudaram.
- Comprovado em `system-ping.infra.spec.ts`, com fila e worker reais: um
  `X-Request-Id` válido aparece igual no header da resposta, no payload do
  job e no log do worker; um inválido é substituído pelo mesmo UUID nos três
  pontos e não aparece no job.
- Controle negativo (rota publicando sem o identificador), executado uma vez
  e revertido: os dois casos novos falharam.

**Registro da 9.2.1**:

- O teste de CAS do `PropertyRepository` falhou duas vezes em execução local:
  na INF.1, com o `updatedAt` da atualização 233 ms antes do da criação, e na
  primeira validação da 9.2, 119 ms antes (`1796151198169` ×
  `1796151198288`).
- Causa: o `createProperty` gravava `createdAt`/`updatedAt` com o relógio da
  aplicação, e o CAS usa o `now()` do banco. Reproduzida com somente o `Date`
  adiantado em 1 hora: antes da correção, o `createdAt` ficou 3599478 ms
  distante do relógio do banco.
- Correção: o comando que trava o `WorkspaceAgent`, ainda o primeiro da
  transação, também lê `now()::timestamptz(3)`, informado explicitamente como
  `createdAt` e `updatedAt`. SQL do CAS, schema e migrations não mudaram.
- Uma medição informativa deu o `now()` do banco 506 ms à frente do
  `Date.now()` da aplicação.

**Registro da 9.3.1**:

- Causa: na primeira tentativa da 9.3, em uma cópia limpa (sem nada
  compilado), `yarn validate:infra` falhou em 3 testes de
  `system-ping.infra.spec.ts` (`Timed out waiting for worker output`). O
  worker real que o spec inicia resolve `@mockp/config` pelo `dist`, e o alvo
  `test:integration:infra` não compilava as bibliotecas antes. A CI não
  acusava a lacuna porque compila `config` e `queue` antes do
  `validate:infra`.
- Correção: nos `package.json` de `apps/api` e `apps/worker`, o alvo
  `test:integration:infra` passa a depender também de `^build`, mantendo o
  `db:generate` da API. Nenhum teste, regra, workflow ou Dockerfile mudou
  (commit `7481b57`).
- Prova: em um clone novo do commit `7481b57`, sem nenhum `dist` e sem
  compilar nada à mão, `yarn validate:infra` terminou com saída 0 (API 58/58
  em 13 arquivos; worker 2/2 em 2 arquivos).

**Registro da 9.3** (2026-12-01, em cópia limpa do repositório e no projeto
Docker separado `mockp-fase9`, sem tocar no projeto `mockp_v1` nem em seus
volumes):

- Cópia: clone do commit `7481b57`, `.env` copiado de `.env.example`,
  `HUSKY=0 yarn install --immutable`. As três imagens foram compiladas do
  zero (`--no-cache`) na primeira tentativa; na retomada, a compilação usou
  cache, porque a única diferença desde então é a configuração dos alvos de
  teste.
- Tabela dos critérios da fase, com a prova de cada um:

| Critério                                             | Prova (comando → resultado)                                                                                                                                                             |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Yarn e Nx configurados                               | `yarn install --immutable` e `yarn validate` → saída 0                                                                                                                                  |
| API, web e worker iniciam                            | `docker compose --profile full up -d --build --wait` → `api`, `worker`, `web`, `postgres` e `redis` saudáveis; `migrate` com saída 0                                                    |
| Profile padrão sobe                                  | `docker compose up -d --wait` → `postgres` e `redis` saudáveis, volumes novos, `mockp_test` criado pelo script de inicialização                                                         |
| Profile `full` sobe com health checks                | idem; UID 1000 em `api`, `worker`, `web` e `seed`                                                                                                                                       |
| Migration e seed                                     | `migrate` com saída 0; `--profile seed run --rm seed` → saída 0, "Seed complete: 2 role(s) in the catalog."                                                                             |
| Liveness e readiness (PostgreSQL/PostGIS e Redis)    | `live` 200, `ready` 200; `ready` 503 (`SERVICE_UNAVAILABLE`) com o Redis parado e também com o postgres parado, voltando a 200 em ambos                                                 |
| `X-Request-Id` gerado, validado, ecoado e propagado  | header enviado voltou igual; 404 com `requestId` igual ao header; `system-ping.infra.spec.ts` → 3/3 (valor válido, inválido e preexistente), dentro do `validate:infra`                 |
| Catálogo mínimo de Problem Details                   | ao vivo: `NOT_FOUND` e `SERVICE_UNAVAILABLE` com `type` estável e `application/problem+json`; `VALIDATION_ERROR` e `INTERNAL_SERVER_ERROR`: `problem-details.spec` (no `yarn validate`) |
| Rate limiting ativo e isento                         | 150 requisições a cada uma de `live`, `ready`, `/docs` e `/docs-json` → 600 respostas 200, nenhum 429; `RATE_LIMIT_EXCEEDED` e o limite em rota de negócio: `rate-limit.spec`           |
| BullMQ processa `system.ping` (smoke interno)        | `nx run api:queue:smoke:system-ping` → job `1` publicado e `Processed system.ping job` com o mesmo `jobId` e `requestId` no log do container do worker                                  |
| OpenAPI determinístico                               | `yarn contract:generate` duas vezes → SHA-256 idêntico dos dois artefatos e `git diff --exit-code` limpo                                                                                |
| Cliente REST gerado compila                          | `build`, `typecheck` e `contract:check` dentro de `yarn validate` → saída 0                                                                                                             |
| Next consome o health com o cliente e TanStack Query | `nx e2e:api web` contra os containers → 1 passed                                                                                                                                        |
| Storybook com componentes-base e tokens              | `storybook-static/index.json` → 57 entradas em 18 títulos, incluindo `Foundations/Tokens`                                                                                               |
| Quatro áreas por persona com layouts vazios          | `nx e2e web` (API simulada, porta 3100) → 11 passed                                                                                                                                     |
| Suíte padrão sem rede externa                        | container `node:24.18.0-bookworm-slim`, volume próprio, `--network none` (só a interface `lo`, sem DNS) → `yarn validate` saída 0                                                       |
| Nenhuma dependência de GraphQL                       | busca por `graphql` nos `package.json` e no `yarn.lock` → nenhuma ocorrência                                                                                                            |
| Todos os targets Nx obrigatórios                     | `yarn validate` (`format:check`, `lint`, `typecheck`, `test`, `test:integration`, `build`, `contract:check`), `yarn validate:infra` e `contract:generate` → saída 0                     |

- Ressalva sobre a 9.2.1: o sentido medido do relógio (+506 ms, banco à
  frente) é oposto ao das duas falhas observadas (`updatedAt` da atualização
  antes do da criação). A deriva do relógio do Docker não foi comprovada,
  mas a causa mecânica (duas fontes de relógio) foi reproduzida.
- Observação: na instalação dentro da imagem `bookworm-slim`, o Prisma
  avisou que o OpenSSL não está instalado; o aviso não afetou nenhuma
  verificação.
- Limpeza: `down -v` do `mockp-fase9`, remoção do volume da suíte sem rede,
  das imagens `mockp-fase9-*` e da pasta temporária; os volumes
  `mockp_v1_postgres-data` e `mockp_v1_redis-data` continuam existindo.
- O profile `full` não entra na CI (D7); a verificação desta fase é manual e
  registrada aqui.

**Registro da 9.2.2** (2026-12-01, depois do fechamento da 9.3):

- Sintoma: na primeira execução em Linux (CI, PR 11), `validate-infra` ficou
  em 56/58; os dois testes novos de `system-ping.infra.spec.ts` falharam com
  `Timed out waiting for worker output`, com "Worker started" no log e sem
  "Processed system.ping job".
- Causa (reproduzida em container `node:24.18.0-bookworm-slim`, projeto
  `mockp-fase9`): o `afterEach` enviava `SIGKILL` só ao `tsx`; o worker real,
  filho dele, ficava órfão (PPID 1), conectado à fila `system` do Redis lógico
  1, e consumia o job do teste seguinte. Após uma execução, `ps` mostrou três
  `src/main.ts` órfãos, um por teste.
- Correção, somente em `apps/api/test`: o worker passa a liderar um grupo de
  processos em POSIX (`detached`) e o encerramento mata o grupo
  (`taskkill /T /F` no Windows); `assertReadyForIsolatedRun` passou a falhar
  de imediato se houver worker conectado à fila (somente leitura, via
  `getWorkers`). Nenhum timeout, teste ou regra foi alterado.
- Provas: antes, 2 falhas em 3 testes; depois, spec 3/3 e `validate:infra`
  completo em Linux (API 58/58, worker 2/2) e no Windows (idem), sem órfãos;
  controle negativo: com o encerramento antigo, a nova pré-condição acusa o
  worker órfão no teste seguinte em cerca de 50 ms.
- Ressalva sobre a 9.3: a verificação em cópia limpa rodou o
  `validate:infra` no Windows; o Linux foi validado pela CI e por esta
  subtarefa.

---

## MVP — escopo e limites

Definido pela [ADR 014](adr/014-mvp-scope-and-phase-order.md): o MVP é
formado pelas Fases 10 a 15, em sequência, depois da Fase 9. Cada fase, assim
como cada subtarefa, exige autorização explícita e individual. Provedor de
mapa, armazenamento de fotos, envio de e-mail e recuperação de senha exigem
ADR própria antes do código.

**Requisito do MVP**: nenhum dado pessoal ou imóvel real antes de política de
privacidade e consentimento revisados.

**Fora do MVP**: pagamentos, planos e destaques, rotas, agendamento de
visitas, chat, contratos, aplicativo móvel e login com Google.

**Questão em aberto**: importação de imóveis de sistemas usados por
corretoras.

---

## Fase 10 — Autenticação

**Status**: Pending

**Objetivo**: permitir que uma pessoa crie uma conta e entre na plataforma
com e-mail e senha.

**Entregáveis**:

- Conta e login com e-mail e senha, conforme a
  [ADR 004](adr/004-auth-ownership.md).

**Decisões pendentes**:

- Expiração dos tokens.
- Recuperação de senha (exige ADR própria).
- Verificação de e-mail.
- Serviço de envio de e-mail (exige ADR própria).

**Critérios de aceite**:

- Uma pessoa cria uma conta com e-mail e senha e entra com ela.
- A emissão e a guarda dos tokens seguem a ADR 004.

---

## Fase 11 — Corretores e corretoras

**Status**: Pending

**Objetivo**: permitir que corretores e corretoras tenham seu workspace e
formem equipe.

**Entregáveis**:

- Workspace individual e de corretora, conforme a
  [ADR 007](adr/007-multi-tenant-workspace-foundation.md).
- Convites de equipe.
- Campo CRECI.

**Decisões pendentes**:

- Entrega dos convites.

**Critérios de aceite**:

- É possível criar um workspace individual e um de corretora.
- Uma pessoa convidada passa a integrar a equipe do workspace.
- O CRECI informado é gravado e pode ser consultado.

---

## Fase 12 — Imóveis

**Status**: Pending

**Objetivo**: permitir o cadastro e a publicação de imóveis.

**Entregáveis**:

- Cadastro de imóveis e fotos.
- Imóveis residenciais para venda e aluguel.
- Publicação direta.
- Remoção de anúncio pelo admin da plataforma.
- CRECI no anúncio.

**Decisões pendentes**:

- Armazenamento de fotos (exige ADR própria).

**Critérios de aceite**:

- É possível cadastrar, com fotos, um imóvel residencial para venda e um para
  aluguel.
- O imóvel é publicado diretamente.
- O admin da plataforma remove um anúncio.
- O anúncio publicado exibe o CRECI.

---

## Fase 13 — Busca pública

**Status**: Pending

**Objetivo**: permitir que o público encontre e veja os imóveis publicados.

**Entregáveis**:

- Lista, filtros e página do imóvel.
- Páginas indexáveis por buscadores.
- Prévia com foto e preço ao compartilhar.
- Contagem de visualizações.

**Decisões pendentes**:

- Nenhuma registrada.

**Critérios de aceite**:

- Um visitante vê a lista, aplica filtros e abre a página de um imóvel.
- A página do imóvel pode ser indexada por buscadores.
- O compartilhamento do link mostra uma prévia com foto e preço.
- Cada imóvel tem uma contagem de visualizações.

---

## Fase 14 — Mapa

**Status**: Pending

**Objetivo**: permitir a visualização e a busca de imóveis no mapa e o
preenchimento de endereço.

**Entregáveis**:

- Agrupamento de imóveis no mapa.
- Busca por área desenhada.
- Preenchimento de endereço.

**Decisões pendentes**:

- Provedor de mapa e de conversão de endereços (exige ADR própria).

**Critérios de aceite**:

- Imóveis próximos aparecem agrupados no mapa.
- A busca por uma área desenhada retorna somente imóveis dessa área.
- O endereço é preenchido pelo provedor definido na ADR.

---

## Fase 15 — Contatos

**Status**: Pending

**Objetivo**: registrar os contatos de interessados e permitir o
acompanhamento pelo corretor.

**Entregáveis**:

- Formulário de contato registrado e botão de WhatsApp.
- Origem de cada contato.
- Acompanhamento pelo corretor.
- Indicadores de contatos, tempo de resposta e corretores ativos.

**Decisões pendentes**:

- Texto de consentimento e privacidade (LGPD).

**Critérios de aceite**:

- Um contato enviado pelo formulário fica registrado, e a página do imóvel
  oferece o botão de WhatsApp.
- Cada contato registrado tem a sua origem.
- O corretor acompanha os contatos.
- Contatos, tempo de resposta e corretores ativos podem ser consultados.

---

## Entrega transversal — CI no GitHub Actions

**Status**: `Completed`

Esta entrega **não é uma fase**: não conta na regra de uma única fase
`In Progress` e não muda o escopo, a numeração nem o status das Fases 8
e 9. O plano foi aprovado pelo responsável pelo projeto em 2026-11-30, e
as decisões estão na
[ADR 012](adr/012-continuous-integration.md) (`Accepted`).

**Objetivo**: rodar `yarn validate` num pipeline independente do hook
local, como exige a seção 13 de
[docs/TARGET_ARCHITECTURE.md](TARGET_ARCHITECTURE.md), e proteger a
`main` com esse check.

**Subtarefas**:

- **CI.0 — Abertura documental**: `Completed`. **Escopo**: ADR 012
  (`Proposed`) e esta seção, sem workflow, código, configuração ou
  mudança no GitHub. **Pronto quando**: os dois documentos estão
  commitados, com links válidos e `yarn validate` verde.
- **CI.1 — Workflow, push e pull request**: `Completed`. **Escopo**:
  `.github/workflows/ci.yml` conforme a ADR 012, reconferindo os SHAs das
  actions; push da branch e abertura do pull request. **Pronto quando**: o
  check `validate` está verde no runner. **Resultado**: a ADR 012 foi
  aprovada pelo responsável em 2026-11-30 e ficou `Proposed` até a CI.3.
  Workflow criado no commit `10ee85c`, com os SHAs das duas actions
  reconferidos; além de `HUSKY=0`, o job define
  `NX_DEFAULT_OUTPUT_STYLE: static`, apenas para os logs mostrarem a saída
  das tarefas, e o comando continua exatamente `yarn validate`. No
  [pull request 2](https://github.com/MatheusDepolito/Mock/pull/2), o
  check `validate` ficou verde na
  [execução 46526042599](https://github.com/MatheusDepolito/Mock/actions/runs/46526042599),
  em `ubuntu-24.04`, com Node 24.18.0 e Yarn 4.12.0, token somente com
  leitura, sem `.env`, nenhum acerto de cache no `run-many` principal do
  Nx, as mesmas contagens de testes por projeto da execução local e a
  árvore limpa ao final. É o primeiro `yarn validate` completo registrado
  em Linux. **Durações**: job em 2 min 9 s; passo `yarn validate` em 68 s
  (`yarn install --immutable` em 48 s).
- **CI.2 — Ruleset e prova negativa**: `Completed`. **Pré-condição**: PR da
  CI.1 mesclado pelo responsável e execução de push na `main` verde.
  **Escopo**: ruleset da `main` conforme a ADR 012 (D11), criado pelo
  responsável ou com autorização explícita, depois da primeira execução do
  check; um pull request com erro proposital. **Pronto quando**: esse pull
  request aparece bloqueado para merge e é depois fechado sem merge.
  **Resultado**: pré-condição atendida: o
  [pull request 2](https://github.com/MatheusDepolito/Mock/pull/2) foi
  mesclado pelo responsável (`2ad93ca`) e a
  [execução 46527305074](https://github.com/MatheusDepolito/Mock/actions/runs/46527305074)
  do push na `main` ficou verde (job em 96 s;
  `yarn install --immutable` em 23 s; passo `yarn validate` em 57 s). Com
  autorização explícita, foi criado o
  [ruleset 28433250](https://github.com/MatheusDepolito/Mock/rules/28433250)
  (`main protection`, `active`, somente `refs/heads/main`), sem bypass
  (`current_user_can_bypass: never`) e com quatro regras: `deletion`;
  `non_fast_forward`; `pull_request` com 0 aprovações; e
  `required_status_checks` com o check `validate` (app 15368) e branch
  atualizada. O GitHub acrescentou valores padrão não enviados: os três
  métodos de merge permitidos e
  `require_extra_approval_for_unattributed_changes: true`, que, segundo a
  documentação oficial, não tem efeito quando são exigidas 0 aprovações.
  **Prova negativa**: o
  [pull request 3](https://github.com/MatheusDepolito/Mock/pull/3) trouxe um
  único arquivo mal formatado, no commit `cc17b97`, criado com
  `--no-verify` por autorização do responsável somente para esse commit
  (AGENTS.md, seção 7). Na
  [execução 46527987207](https://github.com/MatheusDepolito/Mock/actions/runs/46527987207),
  o check `validate` falhou no `format:check` desse arquivo, e o pull
  request ficou `BLOCKED`, com a branch atualizada (0 commits atrás da
  `main`). Ele foi fechado sem merge, a branch foi excluída (local e remota)
  e a `main` seguiu em `2ad93ca`. Nenhum merge ou push direto na `main` foi
  tentado: os bloqueios de push direto, force push e exclusão foram
  conferidos somente pela leitura das regras.
- **CI.3 — Medição e fechamento**: `Completed`. **Escopo**: medir as
  durações; revisar os riscos residuais de `host.docker.internal`,
  `contract:check` e Storybook; atualizar README.md, AGENTS.md e a nota da
  seção 13 de TARGET_ARCHITECTURE.md; aceitar a ADR 012. **Pronto
  quando**: as durações estão registradas, os três riscos revistos, os
  documentos sincronizados e a ADR 012 `Accepted`. **Resultado**:
  durações na tabela abaixo; os três riscos foram revistos e mantidos, e
  dois riscos da ADR 012 entraram em
  [Riscos residuais e gatilhos](#riscos-residuais-e-gatilhos); a ADR 012
  passou a `Accepted`, com a seção "Resultado final"; README.md, AGENTS.md
  e a seção 13 de TARGET_ARCHITECTURE.md foram sincronizados, e a seção 6
  da arquitetura passou a citar somente o `contract:check` no pipeline. Sem
  mudança no workflow, no ruleset ou em dependências.

**Durações medidas na CI.3** (execuções até o fechamento; os pull requests
rodam com o modo reforçado do Yarn, os pushes não):

| Execução                                                                        | Evento       | Resultado        | Job   | Instalação | `yarn validate` | `run-many`: Run / Critical path | Vite no Storybook |
| ------------------------------------------------------------------------------- | ------------ | ---------------- | ----- | ---------- | --------------- | ------------------------------- | ----------------- |
| [46526042599](https://github.com/MatheusDepolito/Mock/actions/runs/46526042599) | PR           | verde            | 129 s | 48 s       | 68 s            | 49,7 s / 25,8 s                 | 7,65 s            |
| [46526655144](https://github.com/MatheusDepolito/Mock/actions/runs/46526655144) | PR           | verde            | 113 s | 45 s       | 57 s            | 42,3 s / 21,5 s                 | 6,34 s            |
| [46527987207](https://github.com/MatheusDepolito/Mock/actions/runs/46527987207) | PR           | falha proposital | 58 s  | 43 s       | 5 s             | não chegou ao Nx                | não rodou         |
| [46528821307](https://github.com/MatheusDepolito/Mock/actions/runs/46528821307) | PR           | verde            | 108 s | 36 s       | 55 s            | 41,9 s / 22,1 s                 | 6,25 s            |
| [46527305074](https://github.com/MatheusDepolito/Mock/actions/runs/46527305074) | push na main | verde            | 96 s  | 23 s       | 57 s            | 42,5 s / 22,3 s                 | 6,93 s            |
| [46529151464](https://github.com/MatheusDepolito/Mock/actions/runs/46529151464) | push na main | verde            | 109 s | 30 s       | 67 s            | 49,3 s / 25,9 s                 | 6,74 s            |

O tempo do Vite não é o tempo total do `storybook:build`, e o
`contract:check` não aparece isolado no log. As execuções verdes não
tiveram acerto de cache no `run-many` principal do Nx.

**Regras**:

- cada subtarefa exige autorização explícita e individual; nenhuma
  autoriza a seguinte;
- a CI.1 só começa após aprovação explícita da ADR 012.

## Entrega transversal — infraestrutura na CI

**Status**: `Completed`

Esta entrega **não é uma fase**: não conta na regra de uma única fase
`In Progress` e não muda o escopo, a numeração nem o status das Fases 8
e 9. As decisões estão na
[ADR 013](adr/013-infrastructure-validation-in-ci.md) (`Accepted`).

**Objetivo**: rodar `yarn validate:infra` na CI, contra PostgreSQL/PostGIS
e Redis descartáveis.

**Subtarefas**:

- **INF.1 — Job `validate-infra`**: `Completed`. **Escopo**: ADR 013
  (`Proposed`), job `validate-infra` em `.github/workflows/ci.yml`, push da
  branch e abertura do pull request, sem mudar código, testes, scripts,
  manifests, Compose ou ruleset. **Pronto quando**: os checks `validate` e
  `validate-infra` estão verdes no pull request e as durações estão
  registradas. **Resultado**: workflow criado no commit `108f12f`; no
  [pull request 7](https://github.com/MatheusDepolito/Mock/pull/7), os dois
  checks ficaram verdes na
  [execução 46629437841](https://github.com/MatheusDepolito/Mock/actions/runs/46629437841),
  em `ubuntu-24.04`, com Node 24.18.0. No
  `validate-infra`, migration e seed (2 papéis) aplicados em `mockp_test`,
  55 testes de infraestrutura da API em 13 arquivos e 2 do worker em 2
  arquivos, incluindo o encerramento por `SIGTERM` em Linux, e árvore limpa
  ao final. As variáveis exigidas são `TEST_DATABASE_URL` e `REDIS_URL`.
  Antes do push, numa execução local contra contêineres descartáveis, a
  primeira tentativa falhou em 1 dos 55 testes da API e a segunda passou
  (ver [Riscos residuais e gatilhos](#riscos-residuais-e-gatilhos)).
- **INF.2 — Prova negativa e check obrigatório**: `Completed`. **Escopo**:
  um pull request com erro proposital que faça o `validate-infra` falhar e,
  com autorização explícita, a inclusão desse check no ruleset da `main`;
  fechamento documental. **Pronto quando**: o pull request aparece
  bloqueado pela falha e é fechado sem merge, os dois checks são
  obrigatórios, os documentos estão sincronizados e a ADR 013 `Accepted`.
  **Resultado**: com autorização explícita, o check `validate-infra` (app 15368) foi acrescentado ao
  [ruleset 28433250](https://github.com/MatheusDepolito/Mock/rules/28433250); a
  comparação entre a leitura anterior e a posterior mostrou somente esse
  item e o `updated_at`, preenchido pelo GitHub. Seguem `validate`, a
  branch atualizada, as outras três regras, `active` e nenhum bypass.
  **Prova negativa**: o
  [pull request 8](https://github.com/MatheusDepolito/Mock/pull/8) trouxe um único arquivo, um teste novo em
  `apps/api/test/infra/` com falha proposital, no commit `ff73e59`, criado
  com o hook ativo. Na
  [execução 46633489840](https://github.com/MatheusDepolito/Mock/actions/runs/46633489840),
  o `validate` ficou verde (110 s) e o `validate-infra` falhou (88 s)
  somente nesse teste (1 falho e 55 aprovados na API); os testes do worker
  não chegaram a rodar, e o passo de árvore limpa foi pulado. O pull request
  ficou `BLOCKED`, com a branch atualizada (0 commits atrás da `main`). Ele
  foi fechado sem merge, a branch foi excluída (local e remota) e a `main`
  seguiu em `e627e96`.

**Durações medidas** (execuções verdes; o comando principal é o
`yarn validate` ou o `yarn validate:infra`; "Contêineres" e "Build" são do
`validate-infra`):

| Execução                                                                        | Evento       | Job              | Total | Instalação | Comando principal | Contêineres | Build |
| ------------------------------------------------------------------------------- | ------------ | ---------------- | ----- | ---------- | ----------------- | ----------- | ----- |
| [46629437841](https://github.com/MatheusDepolito/Mock/actions/runs/46629437841) | PR           | `validate`       | 148 s | 51 s       | 87 s              | —           | —     |
| [46629437841](https://github.com/MatheusDepolito/Mock/actions/runs/46629437841) | PR           | `validate-infra` | 90 s  | 37 s       | 20 s              | 15 s        | 4 s   |
| [46630390671](https://github.com/MatheusDepolito/Mock/actions/runs/46630390671) | PR           | `validate`       | 110 s | 36 s       | 58 s              | —           | —     |
| [46630390671](https://github.com/MatheusDepolito/Mock/actions/runs/46630390671) | PR           | `validate-infra` | 95 s  | 37 s       | 21 s              | 18 s        | 4 s   |
| [46631861988](https://github.com/MatheusDepolito/Mock/actions/runs/46631861988) | push na main | `validate`       | 125 s | 30 s       | 86 s              | —           | —     |
| [46631861988](https://github.com/MatheusDepolito/Mock/actions/runs/46631861988) | push na main | `validate-infra` | 75 s  | 22 s       | 20 s              | 15 s        | 4 s   |

Os jobs rodam em paralelo. São três execuções, sem comparação estatística.
Nas três, o `validate-infra` terminou antes do `validate`. As execuções
46630390671 (commit `23ba569`) e 46631861988 (merge `e627e96` do
[pull request 7](https://github.com/MatheusDepolito/Mock/pull/7)) repetiram
os 55 testes de infraestrutura da API e os 2 do worker.

**Regras**: cada subtarefa exige autorização explícita e individual;
nenhuma autoriza a seguinte.

## Entrega transversal — Padrão visual

**Status**: `Completed`

Esta entrega **não é uma fase**: não conta na regra de uma única fase
`In Progress` e não muda o escopo, a numeração nem o status das Fases 8
e 9. Os valores foram aprovados pelo responsável pelo projeto em
2026-11-30 e estão no adendo da
[ADR 010](adr/010-ui-foundation.md#adendo--padrão-visual-2026-11-30).

**Subtarefas**:

- **VIS.1 — Coral e Cal Sans**: `Completed`. **Escopo**: valores dos tokens
  de `libs/ui`, blur desligado, token `--font-display`, escala tipográfica
  fechada, fontes locais no web e no Storybook e `font-display` nos títulos,
  sem mudar nomes de tokens, comportamento ou API de componentes. **Pronto
  quando**: testes de `ui` e web, `ui:storybook:build` e `web:e2e` estão
  verdes e o CSS gerado usa somente fontes locais. **Resultado**: commits
  `ba507a7` (cores e blur) e `0c605ea` (tipografia); dependências novas, com
  versão exata, `@fontsource/cal-sans` 5.3.0 (`apps/web` e `libs/ui`) e
  `@fontsource/inter` 5.3.0 (`libs/ui`). A primeira medição parou a entrega:
  `content`/`surface` deu 16,354 contra 16,41 esperado, porque o spec não
  arredondava os canais; com autorização do responsável, o
  `tokens.spec.ts` passou a calcular sobre as cores de 8 bits.

**Medições** (locais, em 2026-11-30):

| Prova                                  | Resultado                                                     |
| -------------------------------------- | ------------------------------------------------------------- |
| branco sobre `primary`                 | 5,03:1                                                        |
| `primary` sobre `surface`              | 4,82:1                                                        |
| branco sobre `danger`                  | 7,74:1                                                        |
| `content` sobre `surface`              | 16,41:1                                                       |
| `content-muted` sobre `surface`        | 5,80:1                                                        |
| Testes de `ui`                         | 559 em 26 arquivos                                            |
| Testes do web                          | 98 em 7 arquivos                                              |
| `ui:storybook:build`                   | verde                                                         |
| `web:e2e` (fora da CI)                 | 11 de 11, com o contraste avaliado pelo axe                   |
| CSS do `web:build`                     | `@font-face` de Inter e Cal Sans locais, 0 URL remota, 0 blur |
| Navegador, 1280 px e 375 px (Chromium) | `/`, `/customer` e Tokens sem rolagem horizontal da página    |

**Títulos** (ajuste autorizado depois, commit `613bb8d`): os `h1` das
páginas do web usam `text-3xl sm:text-4xl`, e os títulos da página
"Tokens" do Storybook usam `font-display`. Provas após o ajuste: 559 testes
de `ui`, 98 do web e `web:e2e` com 11 de 11.

## Entrega transversal — ambiente de desenvolvimento em Linux (WSL2)

**Status**: `Completed`

Esta entrega **não é uma fase**: não conta na regra de uma única fase
`In Progress` e não muda o escopo, a numeração nem o status de nenhuma
fase.

**Subtarefas**:

- **ENV.0 — Viabilidade**: `Completed`. Somente leitura sobre o repositório.
  Ubuntu 24.04.5 em WSL2 acessível; edição pelo caminho `\\wsl.localhost`
  visível no Linux, com finais de linha `\n`; registro de pacotes
  alcançável. Faltavam Node, Yarn nativo, `gh` e a integração do Docker.
  Duração não registrada.
- **ENV.1 — Ferramentas no Ubuntu**: `Completed`. Node 24.18.0, Yarn 4.12.0,
  Git 2.43.0, GitHub CLI e Docker 29.9.3 com Compose 5.7.1, conferidos no
  início da ENV.2. Duração não registrada.
- **ENV.2 — Clone e paridade**: `Completed`, com as provas abaixo.
- **ENV.3 — Documentação**: `Completed`. Seção "Ambiente de desenvolvimento"
  no README e este registro, validados pelo `yarn validate` do hook no
  commit.

**Provas da ENV.2** (locais, em 2026-12-02; projeto Docker `mockp-env2`):

| Prova                               | Resultado                                                         | Duração |
| ----------------------------------- | ----------------------------------------------------------------- | ------- |
| Clone, `.env` e `yarn install`      | saída 0 e `yarn.lock` intacto; o hook não foi criado (ver abaixo) | 101 s   |
| `yarn validate`                     | saída 0                                                           | 54 s    |
| Compose, profile padrão             | PostgreSQL/PostGIS e Redis saudáveis                              | 6 s     |
| `yarn validate:infra`               | saída 0, API e worker                                             | 28 s    |
| Chromium do Playwright              | download concluído; bibliotecas de sistema instaladas com `sudo`  | 180 s   |
| `yarn nx e2e web`                   | 11 de 11                                                          | 12 s    |
| Profile `full`, `up --build --wait` | serviços saudáveis e `migrate` com saída 0                        | 168 s   |
| Seed                                | saída 0, 2 papéis no catálogo (inclui o build da imagem)          | 101 s   |
| `yarn nx e2e:api web`               | 1 de 1                                                            | 3 s     |
| Smoke do `system.ping`              | publicado do host e processado pelo worker, mesmo `jobId`         | 7 s     |
| `down -v` do `mockp-env2`           | saída 0; os volumes `mockp_v1_*` continuaram existindo            | 2 s     |
| `gh auth status` e `gh pr list`     | autenticado; nenhum PR aberto                                     | 1 s     |

**Hook de commit**: o `yarn install` não criava o `.husky/_`, porque o
Yarn 4 não executa o script `prepare`. **Correção** (commit `8f2eec4`): a
instalação passou para o `postinstall` da raiz, que não faz nada com
`HUSKY=0`. Provas: clone novo com o hook criado (`core.hooksPath` em
`.husky/_`) e `yarn.lock` intacto; com `HUSKY=0`, sem hook; cópia sem
`.git`, instalação com saída 0; build das imagens do profile `full` com
saída 0 (157 s); `yarn validate` com saída 0 (15 s, com cache do Nx). Uma
instalação sem `devDependencies` precisa de `HUSKY=0`, como os Dockerfiles
já fazem.
