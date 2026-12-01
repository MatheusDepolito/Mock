# ADR 013 — Validação de infraestrutura na CI

## Status

Proposed (aberta pela subtarefa INF.1)

O status das subtarefas está na
[entrega transversal de infraestrutura na CI](../IMPLEMENTATION_ROADMAP.md#entrega-transversal--infraestrutura-na-ci)
do roadmap.

Esta ADR substitui a decisão D5 da
[ADR 012](012-continuous-integration.md) **somente** para o job de
infraestrutura. Também **amplia a D2** da ADR 012, que descreve um
workflow com o job `validate`: o mesmo workflow passa a ter um segundo
job, `validate-infra`. Todo o restante da ADR 012 continua valendo,
inclusive a D5 para o job `validate`.

## Contexto

- o `yarn validate:infra` aplica migrations e seed no banco `mockp_test` e
  roda os testes de integração contra PostgreSQL/PostGIS e Redis reais,
  mas só era executado localmente;
- a [ADR 006](006-persistence-and-local-infrastructure.md) já previa um
  job dedicado à infraestrutura real, e a ADR 012 o registrou como o
  próximo candidato e deixou o risco residual correspondente;
- a D5 da ADR 012 proíbe Docker e `services` na CI.

## Decisão

| ID  | Tema      | Decisão                                                                                                                                                                                           |
| --- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| E1  | Job       | Um segundo job, `validate-infra`, no mesmo workflow, com os mesmos gatilhos e a mesma concorrência. O job `validate` não muda.                                                                    |
| E2  | Serviços  | `services` do GitHub Actions com `postgis/postgis:18-3.6` (banco `mockp_test`) e `redis:8.8.2-alpine`, as mesmas imagens do `docker-compose.yml`, com healthcheck. O Compose não é usado.         |
| E3  | Variáveis | Somente `TEST_DATABASE_URL` e `REDIS_URL`, além de `HUSKY=0` e `NX_DEFAULT_OUTPUT_STYLE=static`, declaradas no job com valores descartáveis dos próprios serviços. Sem `.env` e sem secrets.      |
| E4  | Comando   | `yarn install --immutable`, build de `config` e `queue` (o worker iniciado pelos testes carrega o `dist` dessas libs) e exatamente `yarn validate:infra`; ao final, a árvore precisa estar limpa. |
| E5  | Ambiente  | Como na ADR 012: `ubuntu-24.04`, timeout de 20 minutos, `permissions` somente `contents: read`, as mesmas actions fixadas por SHA, `persist-credentials: false`, sem action nova e sem cache.     |
| E6  | Ruleset   | Esta ADR não muda o ruleset: o `validate-infra` não é obrigatório para o merge. A prova negativa e a obrigatoriedade pertencem à INF.2, que exige autorização própria.                            |

## O que o job altera

Tudo em serviços descartáveis, destruídos ao fim do job:

- **PostgreSQL (`mockp_test`)**: a migration cria as extensões `postgis` e
  `citext` e o schema; o seed grava os 2 papéis globais; antes de cada
  teste da API, a guarda de quatro verificações roda e as 14 tabelas
  mutáveis são truncadas, e os testes inserem e atualizam dados nelas.
  `roles` e `_prisma_migrations` não são truncadas.
- **Redis**: leituras (`PING`); o teste do `system.ping` publica e remove
  jobs da fila `system` no banco lógico 1; o teste de retry cria uma fila
  de nome aleatório no banco 0 e a destrói; os testes do worker iniciam um
  worker conectado ao banco 0 e o encerram.

## Alternativas descartadas

| Alternativa                            | Motivo                                                                                                                     |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Acrescentar o `validate:infra` ao job  | Misturaria os dois comandos, obrigaria o `validate` a ter `services` e mudaria o significado do check obrigatório.         |
| Subir o `docker-compose.yml` no runner | Criaria o banco de desenvolvimento junto, dependeria de esperar a saúde à parte e não é necessário para os testes.         |
| Imagens fixadas por digest             | Divergiria do `docker-compose.yml`, que usa tags; mudar os dois exige decisão própria. O risco de a tag mudar fica aceito. |

## Consequências

**Positivas**:

- migrations, seed, repositórios, readiness, fila e encerramento do worker
  passam a ser verificados fora da máquina de quem faz o commit;
- o encerramento do worker por `SIGTERM` é exercitado em Linux.

**Negativas / trade-offs aceitos**:

- mais um job por execução, com download das duas imagens;
- as imagens são referenciadas por tag;
- até a INF.2, uma falha do `validate-infra` não bloqueia o merge.

## Falha no runner

Vale a regra da ADR 012: a subtarefa para, a falha é reportada com as
opções, e nenhum teste ou regra é enfraquecido.

## Fora de escopo

- mudança no ruleset ou nas configurações do GitHub;
- `web:e2e`, build das imagens Docker e deploy.
