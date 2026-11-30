# syntax=docker/dockerfile:1
#
# Build context is the monorepo root:
#   docker build -f apps/web/Dockerfile -t mockp-web .
#
# Multi-stage, hermetic (no network access at runtime), non-root final user,
# pinned Node/Yarn versions, no dependency on the host's node_modules. The
# runtime holds only the Next.js standalone output (ADR 011, D7). No API URL
# is baked in: WEB_API_BASE_URL is read when a request arrives, e.g.
#   docker run -p 3000:3000 -e WEB_API_BASE_URL=http://localhost:3333 mockp-web

FROM node:24.18.0-bookworm-slim AS build

ENV NEXT_TELEMETRY_DISABLED=1
RUN corepack enable && corepack prepare yarn@4.12.0 --activate

WORKDIR /app

# `yarn install --immutable` needs the package.json of EVERY workspace
# recorded in yarn.lock, not just the ones the web uses.
COPY package.json yarn.lock .yarnrc.yml ./
COPY apps/api/package.json ./apps/api/package.json
COPY apps/worker/package.json ./apps/worker/package.json
COPY apps/web/package.json ./apps/web/package.json
COPY libs/api-client/package.json ./libs/api-client/package.json
COPY libs/config/package.json ./libs/config/package.json
COPY libs/queue/package.json ./libs/queue/package.json
COPY libs/ui/package.json ./libs/ui/package.json

RUN HUSKY=0 yarn install --immutable

# Sources of the web and of its workspace dependencies. The whole app is
# type-checked by the build; local outputs are excluded by .dockerignore.
COPY tsconfig.json tsconfig.base.json nx.json ./
COPY apps/web ./apps/web
COPY libs/api-client/tsconfig*.json libs/api-client/*.md ./libs/api-client/
COPY libs/api-client/src ./libs/api-client/src
COPY libs/config/tsconfig*.json libs/config/*.md ./libs/config/
COPY libs/config/src ./libs/config/src
COPY libs/ui/tsconfig*.json libs/ui/*.md libs/ui/vitest.setup.ts ./libs/ui/
COPY libs/ui/.storybook ./libs/ui/.storybook
COPY libs/ui/src ./libs/ui/src
# Only the TypeScript configs of the other workspaces: the Next.js build target
# runs Nx's typescript-sync check, which reads the whole project graph and
# fails when a referenced config is missing.
COPY apps/api/tsconfig*.json ./apps/api/
COPY apps/worker/tsconfig*.json ./apps/worker/
COPY libs/queue/tsconfig*.json ./libs/queue/

# Through Nx's dependsOn graph: the libraries' builds and type checks, then
# the web's own type check and `next build`.
RUN yarn nx run web:build


FROM node:24.18.0-bookworm-slim AS runtime

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000

WORKDIR /app

# The standalone output carries its own traced node_modules: no Yarn, no
# install and no workspace manifests here. Static assets are not part of it.
# The app has no `public` directory.
COPY --from=build --chown=node:node /app/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /app/apps/web/.next/static ./apps/web/.next/static

USER node

EXPOSE 3000

CMD ["node", "apps/web/server.js"]
