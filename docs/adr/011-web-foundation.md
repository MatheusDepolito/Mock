# ADR 011 — Fundação do app web Next.js

## Status

Accepted (aberta como `Proposed` na subtarefa 7.1; aceita no fechamento da
Fase 7, subtarefa 7.11)

Esta ADR complementa as ADRs [003](003-frontend-organization.md),
[005](005-api-runtime.md), [009](009-openapi-contract-and-api-client.md) e
[010](010-ui-foundation.md), sem alterá-las. As decisões condicionais desta
ADR só podem ser resolvidas com as provas do spike 7.2 e autorização
individual das subtarefas posteriores. Os resultados finais e os desvios em
relação ao plano estão em "Resultado final da Fase 7".

## Contexto

A arquitetura já fixa um único app Next.js com App Router, quatro áreas de
persona, TanStack Query para estado remoto, `libs/api-client` como cliente
REST tipado, `libs/ui` como proprietária dos tokens visuais e um entrypoint
client-safe em `libs/config`. A Fase 7 precisa transformar essas decisões em
um app operacional sem antecipar autenticação ou jornadas de negócio.

O estado corrente deixa decisões de implementação com efeito duradouro que
precisam de evidência antes do scaffold:

- o workspace ainda não instala Next, `@nx/next`, TanStack Query,
  `@tailwindcss/postcss` ou Playwright;
- Next 16.4.2 funcionou nos fixtures da Fase 6, mas ainda não foi aprovado
  como versão definitiva do web;
- o `dist` de `libs/api-client` não contém
  `dist/src/generated/schema.d.ts`, embora suas declarações o referenciem;
- `libs/config` ainda não possui o entrypoint `@mockp/config/client`;
- a URL da API precisa chegar ao navegador sem expor configuração server-only
  nem impedir que uma imagem seja configurada de forma segura;
- `libs/ui` é fonte TS/TSX ESM e exige `transpilePackages` explícito e consumo
  do CSS exportado;
- criar `apps/web/package.json` altera o grafo de workspaces e exige, na mesma
  unidade atômica, atualizar os Dockerfiles existentes e sua guarda;
- a imagem web precisa ser validada isoladamente na Fase 7, mas o profile
  Compose `full` pertence exclusivamente à Fase 9.

## Decisões já herdadas

Estas decisões não são reabertas por esta ADR:

1. Há um único app Next.js, com App Router e rotas `/customer`, `/agent`,
   `/manager` e `/admin` (ADR 003).
2. `page.tsx` permanece fino; código de feature vive em `apps/web/features`;
   templates genéricos permanecem em `libs/ui` (ADR 003).
3. O frontend usa REST/OpenAPI, `createApiClient` e hooks/query keys manuais
   do TanStack Query; não usa GraphQL, DTO manual nem hook gerado (ADRs 001 e
   009).
4. `libs/ui` não muda por necessidade do web: o app consome sua fonte TS/TSX
   com `transpilePackages` explícito e `@mockp/ui/styles.css`, sem redefinir
   tokens (ADR 010 D6, D10 e D23).
5. Os dados de menu das personas pertencem a `apps/web`; `libs/ui` não conhece
   persona, sessão, rota, API ou autorização (ADR 010 D10).
6. O entrypoint client-safe de `libs/config` nasce somente com o consumidor
   real da Fase 7 e nunca expõe configuração server-only (ADR 005 e arquitetura
   alvo, seção 9).
7. Não há Auth.js, login, proteção de rota, permissões ou lógica de negócio no
   skeleton da Fase 7 (ADR 004 e contexto do produto).
8. Dependências têm versões exatas. Sem override, `resolutions`,
   `--legacy-peer-deps`, troca de ferramenta ou downgrade para contornar peers
   incompatíveis (ADR 010 D16).

## Sequência aprovada

A Fase 7 segue as subtarefas 7.1 a 7.11 descritas no roadmap. Os pontos que
preservam atomicidade são vinculantes:

- o spike 7.2 precede qualquer instalação ou scaffold;
- a criação do workspace, o lockfile, os manifests copiados nos Dockerfiles da
  API/worker e a sentinela do grafo pertencem juntos à 7.3;
- o consumo do `api-client` é um gate isolado antes da feature de health;
- configuração client-safe precede a criação do cliente HTTP no browser;
- fundação visual precede os layouts de persona;
- o Dockerfile web é criado e validado isoladamente antes do fechamento;
- somente a 7.11 pode aceitar esta ADR e concluir a fase.

## Decisões condicionais ao spike 7.2

| ID  | Tema                     | Alternativas a provar                                                                                                                  | Critério para decisão                                                                                                 |
| --- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| D1  | Integração Nx            | `@nx/next` compatível com Nx 23.2.0; targets explícitos                                                                                | Menor configuração que exponha `serve`, `build`, `typecheck`, `test` e lint sem quebrar o grafo existente.            |
| D2  | Versões                  | Next 16.4.2 já provado na Fase 6; versões atuais compatíveis de TanStack Query, Playwright e plugins necessários                       | Versões exatas, peers compatíveis com Node 24, TypeScript 6 e React 19, instalação imutável e builds reais.           |
| D3  | Configuração client-safe | `NEXT_PUBLIC_*` fixado no build; leitura server-side e serialização de objeto validado em runtime                                      | Nenhum secret no bundle; URL validada; comportamento previsível no build standalone e na inicialização do container.  |
| D4  | `api-client`             | resolução pela condição de desenvolvimento; dependência Nx de build com artefatos completos; correção delimitada dos exports/artefatos | `next build` e typecheck em checkout limpo, usando somente o entrypoint público e sem artefato preexistente.          |
| D5  | Página técnica           | landing `/`; rota técnica dedicada                                                                                                     | Composição mínima, rota clara e prova simples do readiness da API sem confundir a saúde do processo web com a da API. |
| D6  | Playwright               | target explícito fora de `yarn validate`; inclusão na suíte padrão                                                                     | Suíte offline determinística, duração medida e ausência de dependência de servidor ou Docker no hook local.           |
| D7  | Build de container       | output standalone; runtime com instalação focada                                                                                       | Imagem multi-stage hermética, não-root, sem `node_modules` do host e sem rede em runtime.                             |
| D8  | `tsconfig.json` raiz     | manter; adicionar referência do web                                                                                                    | Alterar somente se um comando obrigatório demonstrar necessidade; nunca por simetria.                                 |

O spike registra na própria ADR: comandos, versões consultadas, warnings de
peer, resultados positivos e negativos, limitações, decisão resultante de cada
linha e os arquivos que uma subtarefa posterior precisará alterar. O diretório
descartável fica fora do repositório e é removido ao final.

## Resultado do spike 7.2

O spike foi executado em um único diretório descartável fora do repositório,
com Yarn 4.12.0 já presente no cache local. Nenhuma dependência foi instalada
no worktree. O fixture começou sem `dist`, `.next`, `storybook-static` ou
`node_modules` copiados e reproduziu os entrypoints públicos reais de
`@mockp/ui` e `@mockp/api-client`, além de um protótipo isolado do futuro
`@mockp/config/client`.

### Matriz aprovada

| Componente                        | Versão exata | Prova principal                                     | Resultado                          |
| --------------------------------- | ------------ | --------------------------------------------------- | ---------------------------------- |
| Node.js                           | 24.18.0      | runtime, instalação, Nx, Next e Playwright          | Aprovado                           |
| Yarn                              | 4.12.0       | `install` e `install --immutable`                   | Aprovado; sem download do launcher |
| TypeScript                        | 6.0.3        | `nx run-many -t typecheck`, `tsc -b` e `next build` | Aprovado                           |
| React / React DOM                 | 19.3.1       | peers, render Vitest e bundle Next                  | Aprovado                           |
| Next.js                           | 16.4.6       | build Turbopack e servidor standalone               | Aprovado                           |
| Nx / `@nx/next`                   | 23.2.0       | plugin inferido, sync e targets do web              | Aprovado                           |
| Tailwind / `@tailwindcss/postcss` | 4.3.3        | PostCSS no build e CSS de `@mockp/ui` emitido       | Aprovado; PostCSS 8.5.34 resolvido |
| TanStack Query                    | 5.108.4      | `QueryClientProvider` em teste e bundle             | Aprovado                           |
| Playwright                        | 1.65.1       | Chromium 159 hermético contra o standalone          | Aprovado; 1/1 em 8,0 s             |

As faixas oficiais consultadas também são compatíveis: Next 16.4.6 aceita
Node `>=20.9.0`, React 18.2 ou 19 e Playwright `^1.51.1`;
`@nx/next` 23.2.0 aceita Next `>=14 <17`; TanStack Query 5.108.4 aceita
React 18 ou 19; e Playwright 1.65.1 aceita Node `>=20`. Depois de posicionar
os providers de `next`, `react`, `react-dom` e `@testing-library/dom` no
fixture, não restou warning novo da matriz. Permaneceram somente os `YN0002`
já herdados de `libs/ui` e a exceção de `openapi-typescript` registrada na
ADR 009; nenhum `YN0060` surgiu.

### Comandos e resultados relevantes

- consultas `yarn npm info` para versões, engines e peers: aprovadas;
- `yarn install` seguido de `yarn install --immutable`: aprovados;
- `nx sync:check`: falhou antes da sincronização e passou depois das
  referências exigidas pelo próprio Nx;
- `nx run-many -t typecheck`: quatro projetos aprovados (`web`, `ui`,
  `api-client` e `config`);
- `nx run web:test`: 1 arquivo e 1 teste aprovados;
- `nx run web:lint`: aprovado;
- `nx run web:build`: aprovou `api-client:build` e `config:build` antes do
  Next; o build Turbopack compilou em 1,6 s e a execução Nx terminou em
  8,0 s;
- `nx run web:e2e`: Chromium, 1/1 aprovado; suíte Playwright em 8,0 s;
- o mesmo standalone foi iniciado novamente com outra URL pública: HTTP 200,
  novo valor presente e marcador de segredo ausente do HTML e do build.

O runner Codex impunha `FORCE_COLOR` e `NO_COLOR` simultaneamente; nessa
condição o subprocesso PostCSS do Turbopack encerrava antes do handshake.
Remover somente essas duas variáveis do ambiente do comando fez o mesmo build
passar, sem alteração de código, versão ou configuração do fixture. Isso é uma
limitação operacional do harness, não um requisito do app.

### Decisões confirmadas

1. **D1 — integração Nx.** Usar `@nx/next` 23.2.0 com o plugin inferido.
   `build`, `serve` e `start` vêm do plugin; `typecheck`, `test`, lint e o
   futuro `e2e` permanecem targets explícitos. O `build` depende de
   `^build` e, desde a 7.5, também do `typecheck` do próprio web: em checkout
   limpo, o `next build` exige as declarações das libs referenciadas.
   Desde a 7.7, `serve` usa `next dev --webpack`, porque o Turbopack não lê as
   fontes ESM das libs declaradas `commonjs` (condição `development`), e o
   `build` usa Turbopack. **Risco:** desenvolvimento e build usam bundlers
   diferentes e podem divergir.
2. **D2 — versões.** Adotar exatamente a matriz acima. Os providers dos
   peers de `@nx/next` devem ficar visíveis no workspace raiz e as
   dependências de runtime do app no manifest do web, sem faixas, override ou
   duplicação de versão resolvida.
3. **D3 — configuração client-safe.** O entrypoint `@mockp/config/client` é
   puro: valida um objeto recebido e não lê `process.env`. Um Server Component
   chama `connection()`, lê a URL pública não prefixada no runtime do servidor,
   valida-a e serializa somente o objeto público para um Client Component.
   Assim, a mesma imagem standalone aceitou duas URLs diferentes sem rebuild.
   `NEXT_PUBLIC_*` não é usado para a URL de runtime, pois seria congelado no
   build. O nome da variável, definido na 7.5, é
   `WEB_API_BASE_URL`, sem valor padrão.
4. **D4 — `api-client`.** Em checkout limpo, o entrypoint runtime não resolve
   antes do build porque `exports.default` aponta para `dist`. O target
   `web:build` resolveu isso corretamente ao executar `api-client:build` antes
   do Next; depois, `@mockp/api-client` resolveu publicamente para
   `dist/src/index.js`, sem deep import. O typecheck público passou pela
   condição `types` apontada à fonte. O risco conhecido permanece: o build
   atual não copia `dist/src/generated/schema.d.ts`; a 7.4 deve fechar essa
   completude antes de qualquer feature, sem depender de artefato local.
5. **D5 — página técnica.** Usar a landing `/` como página técnica mínima.
   Ela pode mostrar o readiness da API, mas não é health check do processo web.
6. **D6 — Playwright.** Manter target explícito fora de `yarn validate`.
   Depois de instalado o browser, a suíte é offline e sobe seu próprio
   standalone, sem Docker nem servidor pré-existente; porém o download
   hermético do Chromium é grande e a execução acrescentou cerca de 8 s.
   Resultado da 7.9: `web:e2e` ficou fora do `yarn validate`, do `validate:nx`
   e do hook; 11 testes em 9 a 11 s (cerca de 20 a 31 s com as dependências
   do Nx), com 333 MiB de download do Chromium. O smoke contra a API real é o
   target separado `web:e2e:api`.
7. **D7 — build.** Manter `output: 'standalone'` e
   `outputFileTracingRoot` na raiz do workspace. O artefato gerou
   `apps/web/.next/standalone/apps/web/server.js`, iniciou com `node`, recebeu
   configuração em runtime e respondeu HTTP 200.
   Resultado da 7.10: `apps/web/Dockerfile` entrega runtime não-root só com o
   standalone e os assets estáticos (383 MB), configurado em execução. O
   build exige os `tsconfig` de todos os workspaces por causa do
   `typescript-sync` do Nx; `docker stop` encerra com código `143`.
8. **D8 — `tsconfig.json` raiz.** Adicionar a referência do web. O
   `@nx/js:typescript-sync` recusou o build sem referências a `apps/web`,
   `libs/ui` e `libs/api-client` na raiz e às três libs no tsconfig do web; o
   `nx sync:check` passou depois da sincronização. A mudança é necessária, não
   simétrica.

### Arquivos de subtarefas posteriores

- **7.3:** manifests raiz/web, `nx.json`, `tsconfig.json` raiz, tsconfig do
  web, configuração Next, targets, lockfile, Dockerfiles existentes e sua
  sentinela;
- **7.4:** manifest/build de `libs/api-client` e, se necessário, ADR 009, para
  completar as declarações do `dist` mantendo o entrypoint público;
- **7.5:** manifest, fonte, testes e guardas de `libs/config/client`, além da
  leitura server-side e serialização do objeto público no web;
- **7.6:** PostCSS, CSS raiz e `transpilePackages: ['@mockp/ui']`;
- **7.9:** configuração/target Playwright fora de `yarn validate`;
- **7.10:** Dockerfile web copiando o standalone e os assets estáticos.

### Limitações e riscos residuais

- o fixture cobriu uma landing e um Chromium, não as quatro rotas nem outros
  navegadores;
- não houve imagem Docker, API real, autenticação ou domínio de negócio;
- `@mockp/api-client` depende do build Nx prévio e seu `dist` de declarações
  continua incompleto até a 7.4;
- o protótipo de `@mockp/config/client` prova a fronteira e a estratégia, mas
  seu contrato de erro, nome de variável e guardas permanentes pertencem à 7.5;
- a medição do Playwright é local e informativa; mudanças no número de rotas
  exigem nova medição antes de reconsiderar sua exclusão de `yarn validate`.

## Estratégia de validação proposta

- `yarn validate` permanece offline e sem exigir Docker ou `.env` real.
- Vitest e Testing Library cobrem componentes, providers e a feature health
  com `fetch` ou cliente injetado.
- Playwright cobre a página técnica e as quatro rotas com rede controlada; a
  decisão de incluí-lo em `yarn validate` depende da medição do spike.
- A prova contra a API real é explícita e separada; quando a subtarefa tocar
  infraestrutura real, também se aplica `yarn validate:infra`.
- O Dockerfile web é provado por build, usuário, PID 1, início e resposta HTTP;
  o Compose `full` não é executado antes da Fase 9.
- Guardas estáticas devem impedir imports de configuração server-only,
  definição de tokens em `apps/web`, GraphQL e dependências de domínio em
  `libs/ui`.

## Resultado final da Fase 7

Validação integrada da subtarefa 7.11, sobre o commit `5ef390a`, sem
alteração de código:

- `yarn validate` sem cache do Nx: exit 0 em 55,8 s, com a árvore limpa ao
  final; testes unitários: API 220, `libs/ui` 532, web 96, `libs/config` 74,
  `libs/api-client` 26, worker 15 e `libs/queue` 2; integração da API sem
  infraestrutura: 95 em 17 arquivos;
- `yarn validate:infra`: exit 0 em 43,3 s (API 55 testes em 13 arquivos;
  worker 2 em 2);
- `web:e2e`: 11/11; `web:e2e:api`: 1/1 contra o `serve` e 1/1 contra a imagem;
- imagem `mockp-web:7.11-test` (383.132.126 B, construída com cache): `/` e as
  quatro áreas com `200`, usuário `node`;
- auditoria por busca sem achados de import server-only, `process.env` fora do
  módulo autorizado, `NEXT_PUBLIC_`, token fora de `libs/ui`, segredo
  versionado, GraphQL, autenticação, `fetch` direto ou DTO manual; em
  `libs/ui`, a fase mudou apenas o timeout de um teste;
- `openapi.json` e `schema.d.ts` inalterados desde o início da fase.

Desvios em relação ao spike e ao plano:

- **Bundlers.** `serve` usa `next dev --webpack`, e o `build` usa Turbopack,
  que não lê em desenvolvimento as fontes ESM das libs `commonjs`. Os dois
  podem divergir.
- **`NODE_ENV` no build.** O target `build` fixa `production`: o `.env` da
  raiz define `development`, e com esse valor o prerender falhava.
- **Dependência de `typecheck`.** `web:build` depende de `typecheck`, porque o
  `next build` exige as declarações das libs referenciadas.
- **`next typegen`.** O `typecheck` o executa antes do `tsc`, e o tsconfig
  exclui `.next/dev`, para que saídas antigas do `next dev` não o reprovem.
- **`agentRules: false`.** O `next dev` não gera `apps/web/AGENTS.md`.
- **Execução.** `serve` e `start` fixam a porta 3000; o `next start` avisa que
  não é o modo suportado com `output: 'standalone'` (o modo suportado é o
  `server.js`, usado na imagem e no `web:e2e`). O contêiner encerra com código
  `143` no `docker stop`.

## Condições de parada

Parar e reportar opções, sem workaround, se ocorrer qualquer um destes casos:

- incompatibilidade de peer com TypeScript 6, React 19, Node 24, Next ou
  Tailwind;
- necessidade de override, `resolutions`, `--legacy-peer-deps`, troca de
  ferramenta ou downgrade;
- consumo pelo Next exigir mudança de API, estrutura ou tokens em `libs/ui`;
- `libs/api-client` não resolver pelo entrypoint público em checkout limpo;
- configuração client-safe importar `server`/`worker` ou expor segredo;
- a feature health exigir DTO manual, `fetch` direto fora do cliente base ou
  hook gerado;
- os layouts exigirem autenticação, autorização ou regra de domínio;
- o Dockerfile web exigir o profile `full`, serviço externo novo ou rede em
  runtime;
- surgir decisão arquitetural não coberta por esta ADR.

## Uso de subagentes

O Codex principal mantém a decomposição, a escrita e a validação final. No
máximo dois subagentes somente leitura podem ser usados quando existirem
frentes independentes e benefício mensurável, especialmente no spike, na
revisão do Dockerfile e na auditoria final. Nunca há dois escritores
simultâneos no mesmo worktree.

## Consequências

**Positivas**:

- cada integração arriscada tem um gate próprio antes de chegar à feature;
- a criação do workspace não deixa os Dockerfiles existentes quebrados entre
  subtarefas;
- o fluxo normal continua offline e o uso de infraestrutura real permanece
  explícito;
- as fronteiras entre web, UI, configuração e cliente REST ficam verificáveis.

**Negativas / trade-offs**:

- a Fase 7 terá mais checkpoints documentais e de compatibilidade antes da UI
  visível;
- acompanhar o grafo completo continuará aumentando as imagens da API e do
  worker até uma refatoração de infraestrutura separada (feita na 7.10.1,
  com instalação focada);
- testes de navegador e builds Docker acrescentam custo, por isso não entram
  implicitamente no hook sem medição.

## Fora de escopo

- Auth.js, endpoints de autenticação, proteção de rota e autorização;
- qualquer domínio de negócio, formulário funcional, mapa, Stripe ou Mapbox;
- mudança em `libs/ui`, design tokens, dark mode, i18n ou correções pendentes
  da Fase 6;
- novos endpoints ou alterações no contrato OpenAPI;
- profile Compose `full` e validação integrada dos três apps, reservados à
  Fase 9;
- commit, push, PR, deploy ou publicação.
