# config

This library was generated with [Nx](https://nx.dev).

Runtime configuration validated with Zod, one entrypoint per consumer:

| Entrypoint             | Consumer      | Input                                 |
| ---------------------- | ------------- | ------------------------------------- |
| `@mockp/config/server` | `apps/api`    | process environment (server-only)     |
| `@mockp/config/worker` | `apps/worker` | process environment (server-only)     |
| `@mockp/config/client` | `apps/web`    | the object passed in (public, no env) |

## Client entrypoint

`loadClientConfig(input)` is pure: it imports only `zod` and its own files and
never reads the process environment. It returns `{ apiBaseUrl }`, accepting only
`http`/`https` URLs without credentials, query string or hash, with trailing
slashes removed; otherwise it throws `ClientConfigError`. Unknown keys are
dropped.

`apps/web` may import only this entrypoint. Its server-side module
`server/public-config.ts` reads `WEB_API_BASE_URL` at request time (no default,
not needed by the build) and returns the public object (ADR 011, D3).

## Building

Run `nx build config` to build the library.

## Running unit tests

Run `nx test config` to execute the unit tests via [Vitest](https://vitest.dev/).
