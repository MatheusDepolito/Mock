# ADR 012 — Integração contínua no GitHub Actions

## Status

Accepted (aberta como `Proposed` pela subtarefa CI.0 e aceita no
fechamento da entrega, subtarefa CI.3, em 2026-11-30)

A subtarefa CI.1 só começou após a aprovação explícita desta ADR. O
status das subtarefas está na
[entrega transversal de CI](../IMPLEMENTATION_ROADMAP.md#entrega-transversal--ci-no-github-actions)
do roadmap. Os resultados e esclarecimentos estão em
[Resultado final](#resultado-final).

Esta ADR complementa as ADRs
[006](006-persistence-and-local-infrastructure.md) e
[009](009-openapi-contract-and-api-client.md), sem alterá-las.

## Contexto

Fatos observados em 2026-11-30; os do GitHub foram conferidos somente em
modo leitura:

- a única proteção da `main` é o hook `pre-commit` local do Husky, que
  executa `yarn validate`;
- o repositório no GitHub é público;
- a `main` não tem branch protection nem ruleset;
- o GitHub Actions está habilitado, e o repositório tem zero workflows;
- a seção 13 de
  [docs/TARGET_ARCHITECTURE.md](../TARGET_ARCHITECTURE.md) exige que
  qualquer pipeline de CI rode `yarn validate` (ou os mesmos targets) de
  forma independente do hook;
- `yarn validate` foi desenhado para rodar sem Docker e sem `.env`
  (ADR 006), mas não há registro de uma execução completa dele em Linux:
  as imagens Docker provaram builds e execução dos apps, não o
  `yarn validate`. Isso é uma **prova pendente**, não um fato.

## Decisão

| ID  | Tema             | Decisão                                                                                                                                                                                                                            |
| --- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | Provedor         | GitHub Actions como provedor de CI. É um serviço externo novo (AGENTS.md, seção 2), por isso esta ADR.                                                                                                                             |
| D2  | Workflow         | Um workflow, `.github/workflows/ci.yml`, com um job `validate`; gatilhos `pull_request` e `push` para a `main`; sem filtro `paths`.                                                                                                |
| D3  | Comando          | O job roda exatamente `yarn validate`. O hook local não muda.                                                                                                                                                                      |
| D4  | Ambiente         | Runner `ubuntu-24.04`, fixo; Node pelo `.nvmrc`; Yarn pelo `packageManager`, via Corepack; `yarn install --immutable`; `HUSKY=0`; timeout de 20 minutos.                                                                           |
| D5  | Dependências     | Sem `.env`, sem secrets, sem Docker e sem `services`.                                                                                                                                                                              |
| D6  | Segurança        | Gatilho `pull_request`, nunca `pull_request_target`; `permissions` apenas `contents: read`; checkout com `persist-credentials: false`; somente `actions/checkout` e `actions/setup-node`, ver [Actions fixadas](#actions-fixadas). |
| D7  | Cache            | Sem cache de Yarn ou do Nx na primeira versão; reavaliar depois de medir.                                                                                                                                                          |
| D8  | Concorrência     | `concurrency` por ref, cancelando a execução anterior somente em pull request.                                                                                                                                                     |
| D9  | Árvore limpa     | Depois do `yarn validate`, o job falha se `git status --porcelain` não estiver vazio.                                                                                                                                              |
| D10 | Contrato OpenAPI | `contract:generate` nunca entra no pipeline (ADR 009); o drift é detectado pelo `contract:check`, que já faz parte do `yarn validate`.                                                                                             |
| D11 | Proteção da main | Ruleset na `main`, ver [Ruleset](#ruleset).                                                                                                                                                                                        |
| D12 | Visibilidade     | O repositório permanece público, conforme o plano aprovado.                                                                                                                                                                        |
| D13 | Lugar no roadmap | A CI é uma entrega transversal: não é fase numerada nem renumera as Fases 8 e 9.                                                                                                                                                   |

### Actions fixadas

As duas actions são referenciadas pelo SHA completo do commit, com a
versão em comentário. Referência de 2026-11-30, que a CI.1 reconfere:

| Action               | Versão | SHA                                        |
| -------------------- | ------ | ------------------------------------------ |
| `actions/checkout`   | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| `actions/setup-node` | v7.1.0 | `949feb2413d6458794dcd2491c4babbbce0c15c1` |

### Ruleset

- pull request obrigatório, com 0 aprovações;
- check `validate` obrigatório;
- branch atualizada em relação à `main` antes do merge;
- force push e exclusão bloqueados;
- sem bypass.

O ruleset só é criado depois da primeira execução do check, pelo
responsável pelo projeto ou com autorização explícita (CI.2). Esta ADR
não autoriza, por si só, nenhuma mudança no GitHub.

**Consequência:** o push direto na `main` deixa de ser possível.

## Alternativas descartadas

| Alternativa                        | Motivo                                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Manter somente o hook local        | Depende da máquina de quem faz o commit, pode ser pulado, não bloqueia merge e não atende à exigência da seção 13 de um pipeline independente do hook.      |
| Runner `ubuntu-latest`             | É um rótulo móvel: a imagem muda sem alteração no repositório.                                                                                              |
| Actions fixadas por tag            | Uma tag pode ser movida para outro commit; o SHA completo não.                                                                                              |
| Cache de Yarn ou Nx desde o início | Acrescenta uma variável à primeira prova em Linux, pode esconder uma falha com resultado reaproveitado e não há duração medida que justifique o custo (D7). |

## Falha em Linux

Se o `yarn validate` falhar no runner, a subtarefa para e a falha é
reportada com as opções. Nenhum teste ou regra é enfraquecido, e nenhum
`.env` é criado para contornar o problema.

## Consequências

**Positivas**:

- o `yarn validate` passa a rodar num ambiente independente da máquina de
  quem faz o commit, como pede a seção 13;
- com o ruleset da CI.2, uma mudança que falhe no check não entra na
  `main`;
- o job não usa secrets e tem somente permissão de leitura, o que limita o
  que um pull request pode fazer num repositório público.

**Negativas / trade-offs aceitos**:

- com o ruleset, toda mudança na `main` passa por pull request e pelo
  check, inclusive as só de documentação, pois não há filtro `paths`;
- sem cache, cada execução instala e valida tudo de novo.

## Resultado final

Registrado na subtarefa CI.3, sem reescrever o Contexto nem as decisões
D1 a D13.

### Prova em Linux

A prova pendente do Contexto foi atendida: o `yarn validate` completo
passou no runner `ubuntu-24.04`
([execução 46526042599](https://github.com/MatheusDepolito/Mock/actions/runs/46526042599)),
com Node 24.18.0 e Yarn 4.12.0, sem `.env`, secrets, Docker ou
`services`, com o token somente com leitura (`Contents` e `Metadata`),
nenhum acerto de cache no `run-many` principal do Nx, as mesmas contagens
de testes por projeto da execução local e a árvore limpa ao final.

### Ruleset criado

O [ruleset 28433250](https://github.com/MatheusDepolito/Mock/rules/28433250)
(`main protection`) está `active` somente em `refs/heads/main`, sem bypass
(`current_user_can_bypass: never`), com as regras `deletion`,
`non_fast_forward`, `pull_request` (0 aprovações) e
`required_status_checks` (check `validate`, app 15368, branch atualizada).

O GitHub acrescentou valores padrão que não foram enviados:
`allowed_merge_methods` com os três métodos, `required_reviewers` vazio,
`do_not_enforce_on_create: false` e
`require_extra_approval_for_unattributed_changes: true`. Este último é um
recurso em prévia pública, sujeito a mudança, voltado a pull requests do
Copilot não atribuídos a uma pessoa; segundo a
[documentação de rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets),
não tem efeito quando são exigidas 0 aprovações.

### Prova negativa

No [pull request 3](https://github.com/MatheusDepolito/Mock/pull/3), com um
único arquivo mal formatado (commit `cc17b97`, com `--no-verify` autorizado
somente para ele), o check `validate` falhou no `format:check`
([execução 46527987207](https://github.com/MatheusDepolito/Mock/actions/runs/46527987207))
e o pull request ficou `BLOCKED`, com a branch atualizada. Ele foi fechado
sem merge. Push direto, force push e exclusão da `main` não foram
exercitados; os bloqueios foram conferidos pela leitura das regras.

### Modo reforçado do Yarn

O Yarn ativou sozinho o modo reforçado (_hardened mode_) nas execuções de
pull request, por o repositório ser público, e não nas de push. A
instalação levou de 36 a 48 s nos pull requests e 23 e 30 s nos pushes.
Nada foi configurado a respeito.

### Durações medidas

Nas cinco execuções verdes até o fechamento: job de 96 a 129 s;
`yarn install --immutable` de 23 a 48 s; passo `yarn validate` de 55 a
68 s; no `run-many` principal do Nx, "Run duration" de 41,9 a 49,7 s e
"Critical path" de 21,5 a 25,9 s; build do Vite dentro do Storybook de
6,25 a 7,65 s, que não é o tempo total do `storybook:build`. O log não
isola o tempo do `contract:check`. A execução da prova negativa levou 58 s.
A tabela por execução está na
[entrega transversal de CI](../IMPLEMENTATION_ROADMAP.md#entrega-transversal--ci-no-github-actions).

### Cache (D7 reavaliada)

A CI segue sem cache de Yarn e do Nx: o job ficou em torno de dois minutos
ou menos, longe do limite de 20 minutos. Adotar cache exige subtarefa
própria.

### Esclarecimentos

- **D2:** o gatilho `pull_request` vale para qualquer branch de destino; o
  de `push`, somente para a `main`.
- **D4:** além de `HUSKY=0`, o job define
  `NX_DEFAULT_OUTPUT_STYLE=static`, somente para os logs mostrarem a saída
  das tarefas.
- **D8:** por padrão, uma execução pendente do mesmo grupo é substituída
  pela mais nova, mesmo sem `cancel-in-progress`, que trata das execuções
  em andamento
  ([documentação de concorrência](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)).
  Existe a opção `queue: max`, não adotada. Esse comportamento não foi
  observado aqui.

## Riscos residuais

- os SHAs das actions são atualizados manualmente;
- a infraestrutura real (PostgreSQL/PostGIS e Redis) fica fora da CI;
- a duração do job, não medida na abertura, foi **medida** na CI.3 (ver
  [Durações medidas](#durações-medidas)).

## Fora de escopo

- `yarn validate:infra` na CI: é o próximo candidato, antecipado pela
  ADR 006 como um futuro job dedicado a infraestrutura real;
- `web:e2e`;
- build das imagens Docker;
- deploy.
