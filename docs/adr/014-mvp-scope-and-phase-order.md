# ADR 014 — Escopo do MVP e ordem das fases

## Status

Accepted (aprovada pelo responsável pelo projeto em 2026-12-01)

O status das fases é registrado somente no
[roadmap](../IMPLEMENTATION_ROADMAP.md#fase-corrente).

## Contexto

- as Fases 0 a 7 do roadmap estão concluídas;
- a Fase 8 prevê adapters de Stripe e Mapbox em sandbox, sem jornada de
  negócio sobre eles, e a Fase 9 incluía a validação desses adapters;
- o roadmap exige que as fases sejam executadas uma de cada vez, na ordem
  descrita;
- o MVP não inclui pagamentos, e o provedor de mapa do MVP não está
  decidido.

## Decisão

| ID  | Tema                 | Decisão                                                                                                                |
| --- | -------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| M1  | Fase 8               | A Fase 8 (adapters Stripe e Mapbox) fica adiada: continua `Pending`, sem novo status, e não é pré-requisito da Fase 9. |
| M2  | Fase 9               | A Fase 9 perde somente os itens que dependem desses adapters.                                                          |
| M3  | Ordem                | A ordem passa a ser: Fase 9, depois as Fases 10 a 15 (MVP), em sequência.                                              |
| M4  | Provedores previstos | O Stripe não é removido da arquitetura. A troca da Mapbox não está decidida.                                           |

As Fases 10 a 15, com entregáveis, decisões pendentes e critérios de
aceite, estão no
[roadmap](../IMPLEMENTATION_ROADMAP.md#mvp--escopo-e-limites).

## Consequências

- A regra de ordem das fases do roadmap ganha uma exceção: a Fase 9 pode
  começar sem a Fase 8. As demais regras continuam valendo, inclusive a
  autorização explícita para cada fase e a regra de no máximo uma fase
  `In Progress`.
- Nenhuma integração externa foi validada. A validação da Fase 9 não cobre
  Stripe nem Mapbox.
- As regras já registradas para os adapters
  ([arquitetura, seção 8](../TARGET_ARCHITECTURE.md#8-integrações-externas-no-skeleton-stripe-e-mapbox))
  continuam valendo quando a Fase 8 for autorizada.

## Fora de escopo

Os temas abaixo não são decididos aqui. Cada um exige ADR própria antes do
código:

- provedor de mapa;
- armazenamento de fotos;
- envio de e-mail;
- recuperação de senha.
