# ui

Design system of the Mockp platform (`@mockp/ui`): Atomic Design components
(`atoms`, `molecules`, `organisms`, `templates`) built with React, Tailwind CSS,
Headless UI and Tabler Icons, documented in Storybook.

- **Design tokens belong to this library.** They are never defined in
  `libs/config` nor in `apps/web`; consumers only import what `libs/ui` exports.
- **Consumed as source.** `exports` points at `src` (TS/TSX), with no `dist`;
  the consumer's bundler (Vite, Storybook, Next) compiles it. The library is
  ESM (`"type": "module"`) and only runs under a bundler: relative imports
  carry no file extension, so it does not load in plain Node.
- Isolated from the API, Auth.js, TanStack Query, server-only configuration,
  `next/*` and domain types.

Decisions: [ADR 010](../../docs/adr/010-ui-foundation.md).

## Consuming in Server Components

The package barrel (`@mockp/ui`) has **no** `'use client'` directive, so a Next Server
Component can import it and render the pure components (`Button`, `Badge`,
`Container`, `Alert`, `EmptyState`, `FormPageLayout`, `Label`, `FieldError`, `Icon`,
`Spinner`, `TextInput`, `FormField`, `AppHeader`, and `AppShell` without a sidebar).
Only the modules that use hooks, context or Headless UI carry `'use client'`
(`Dialog`, `Tabs`, `SideNav`, `AppShell` and the internal `drawer-context` and
`use-media-query`); a test checks this rule over `src`. `useId` works on the server, so
`FormField` is not a client module.

A Server Component **cannot pass a function** to a client module, which rules out these
props from a server file (use a Client Component of your own for them):

- `renderLink` of `SideNav`, and `items[].icon` (an icon component is a function);
- `onClose` of `Dialog` and `onChange` of `Tabs`;
- the `header` render prop of `AppShell` when it has a `sidebar`;
- event handlers (`onClick`, `onMenuClick`) on `Button`, `AppHeader` and other
  components that put them on a DOM element.

What keeps working from a server file: data-only props (`SideNav` `items` without
icons, `Tabs` `tabs`), elements as props (`AppShell` `sidebar`, `header` when there is no
sidebar), the `FormField` render prop (it runs on the server) and an icon passed to
`EmptyState` or `Icon`. In the Vite builds Rollup warns that it may not preserve the
`'use client'` directive of these modules; the warning is harmless.

## Storybook

Storybook 10 (`@storybook/react-vite`, with the accessibility addon) documents every
component and the design tokens. It is run through Nx (`nx:run-commands`, no
`@nx/storybook`):

```bash
yarn nx run ui:storybook         # development server (http://localhost:6006)
yarn nx run ui:storybook:build   # static build in libs/ui/storybook-static (cached by Nx)
```

`storybook:build` is part of `yarn validate`. There is one `*.stories.tsx` next to each
exported component (`Atoms/…`, `Molecules/…`, `Organisms/…`, `Templates/…`) and the
`Foundations/Tokens` page, which reads `src/styles/tokens.css` and the token table of
this README. Demo texts live in the stories (Brazilian Portuguese); the library itself
holds no interface text. Tests render every story with the portable stories API and run
`axe` on it, and check that every exported component has a stories file.

## Design tokens

Tokens are CSS, in the Tailwind `@theme` of `src/styles/tokens.css`. **Only the
semantic names below are the contract with Figma** (Figma variables use the same
names): the value may change, the name does not. The colour values were approved on
2026-11-30: coral brand (`primary` is step 600), warm greys and crimson `danger`.

| Token                                                                | Tailwind utilities                                         | Role                                                                          |
| -------------------------------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `--color-primary`                                                    | `bg-primary`, `text-primary`, `border-primary`             | Brand / main action                                                           |
| `--color-primary-foreground`                                         | `text-primary-foreground`                                  | Text and icons on `primary`                                                   |
| `--color-surface`                                                    | `bg-surface`                                               | Page background                                                               |
| `--color-surface-raised`                                             | `bg-surface-raised`                                        | Cards, dialogs, raised areas                                                  |
| `--color-content`                                                    | `text-content`                                             | Main text                                                                     |
| `--color-content-muted`                                              | `text-content-muted`                                       | Secondary text                                                                |
| `--color-border`                                                     | `border-border`                                            | Borders and dividers                                                          |
| `--color-danger`                                                     | `bg-danger`, `text-danger`                                 | Errors, destructive actions                                                   |
| `--color-success`                                                    | `bg-success`, `text-success`                               | Success feedback                                                              |
| `--spacing`                                                          | `p-4`, `m-2`, `gap-3`…                                     | Spacing base (`0.25rem`)                                                      |
| `--radius-none`, `--radius-sm`, `--radius-md`                        | `rounded-none`, `rounded-sm`, `rounded-md`                 | Corner radius                                                                 |
| `--shadow-card`                                                      | `shadow-card`                                              | Card elevation                                                                |
| `--breakpoint-sm`, `--breakpoint-md`, `--breakpoint-lg`              | `sm:`, `md:`, `lg:`                                        | `40rem`, `48rem`, `64rem`                                                     |
| `--font-sans`                                                        | `font-sans`                                                | Font stack (token and fallbacks only; loading the font is the consumer's job) |
| `--font-display`                                                     | `font-display`                                             | Page and section titles only (Cal Sans, weight 400; the consumer loads it)    |
| `--text-xs`, `--text-sm`, `--text-base`, `--text-lg`, `--text-xl`    | `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`    | Text sizes 12, 14, 16, 18, 20 px, each with its line height                   |
| `--text-2xl`, `--text-3xl`, `--text-4xl`, `--text-5xl`, `--text-6xl` | `text-2xl`, `text-3xl`, `text-4xl`, `text-5xl`, `text-6xl` | Title sizes 24, 28, 32, 36, 40 px, each with its line height                  |

- **The scales are internal.** `--scale-brand-*`, `--scale-neutral-*`,
  `--scale-green-*` and `--scale-red-*` live on `:root`, outside `@theme`: they
  generate no utilities and their names are **not** part of the contract.
- **Closed list.** Tailwind's default palette, radii, shadows (box, inset, drop and
  text), blurs, text sizes, breakpoints and font families are reset, so only utilities
  for the tokens above exist (no `bg-blue-500`, `shadow-md`, `drop-shadow-lg`,
  `font-serif`, `text-7xl`…).
  There is no blur token: of the blur utilities only `blur-none` and
  `backdrop-blur-none` exist.
- **Typography.** Inter (`font-sans`) is the text font: body, buttons, labels,
  alerts and menus. Cal Sans (`font-display`) is for page and section titles only,
  with `font-normal`: it has a single weight, so a bolder one would be synthetic.
  The type scale is closed, from `text-xs` (12 px) to `text-6xl` (40 px); each size
  carries its line height (`--text-<size>--line-height`). The library loads no font
  file: `apps/web` and the Storybook preview import them from `@fontsource`.
- **Contrast.** The values meet WCAG AA (≥ 4.5:1) for the text pairs
  checked in `src/styles/tokens.spec.ts` (on the 8-bit colours the browser paints).
  `--color-success` is `hsl(142 64% 30%)`
  (provisional); the first proposal (32%) was adjusted because it did not reach
  4.5:1 on `surface`.

### Using the tokens

```css
/* Simplest: tokens, Tailwind and the library sources in one import. */
@import '@mockp/ui/styles.css';
```

`styles.css` carries `@import 'tailwindcss'` and an `@source` relative to its own
file. A consumer that imports only `@mockp/ui/tokens.css` must import Tailwind
itself and add its own `@source` for the library, because Tailwind does not scan
`node_modules`.

## Component conventions

- **Structure:** `src/<layer>/<Component>/{Component.tsx, Component.spec.tsx, index.ts}`,
  with the layers `atoms`, `molecules`, `organisms` and `templates`. Components are
  **named exports** re-exported by `src/index.ts`. `src/internal/` (for example `cx`)
  is never exported.
- **Props** extend the native element attributes (`ComponentPropsWithRef<'button'>`…).
  `ref` is a plain prop (React 19, no `forwardRef`). `className` is accepted and
  appended **last**.
- **Variants** are closed maps of **complete class strings**. Never build a class by
  interpolation: Tailwind only generates classes it can read literally in the source.
- **No interface text inside the library** (D17): labels, `aria-label` and messages
  come from props.
- **Only token classes** (see the table above) plus structural Tailwind utilities
  (spacing, flex/grid, display, size, `animate-*`).
- **Tests:** Vitest + Testing Library + jest-dom, and `expect(await axe(container))
.toHaveNoViolations()` (jest-axe) for every relevant variant. jsdom does not
  compute layout, so colour contrast is checked in `src/styles/tokens.spec.ts`.
  The `jest-axe` types are declared locally (`src/internal/jest-axe.d.ts`) because
  `@types/jest-axe` drags `@types/jest`, which conflicts with `vitest/globals`.

### Atoms

`Button` (`variant`, `size`, `loading` + `loadingLabel`), `Badge` (`tone`), `Container`
(`as`: `div` | `main` | `section`), `Spinner` (`label`), `Label` (`required`),
`FieldError` (`id`, `announce`), `Icon` (the icon component comes in the `icon`
prop, so the library never imports an icon catalog) and `TextInput` (`type` among
`text | email | password | search | tel | url | number`, `invalid`).

### Molecules

- **`FormField`** composes `Label`, the control, an optional `hint` and an optional
  `error`. It generates the ids with `useId` and hands them to the control through a
  **render prop** (`children: (control) => ReactNode`; spread `control` on any control:
  `id`, `aria-describedby`, `aria-invalid`, `required`). There is no `cloneElement` and
  the child does not have to be a `TextInput`.
- **`Dialog`** (Headless UI): `open`, `onClose`, `title` (its accessible name),
  optional `description`, **required `closeLabel`** (name of the close button),
  `children` and optional `actions`. Focus is trapped; `Esc` and a click on the
  backdrop close it.
- **`Tabs`** (Headless UI): declarative `tabs: { id, label, content }[]`, **required
  `label`** (name of the tab list), `defaultIndex`, or `selectedIndex` + `onChange`.
  Arrow keys, `Home` and `End` move and select the tab.
- **`EmptyState`**: `icon` (decorative), `title`, optional `description` and `action`,
  `headingLevel` (`h2` | `h3` | `h4`).
- **`Alert`**: `tone` (`info` | `success` | `danger`), optional `title`, `children`.
  `danger` is `role="alert"`; the others are `role="status"`.

### Organisms and templates

Generic layouts only: the library holds **no navigation data, no route, no persona and
no interface text**. `apps/web` (Phase 7) assembles each area with its own data.

- **`AppHeader`**: `<header>` (`banner`) with `brand`, an actions slot (`children`) and
  an optional menu button (`onMenuClick` requires `menuLabel`, by type; `menuExpanded`
  and `menuControls` are optional). The menu button only exists below `lg`.
- **`SideNav`**: `<nav>` with a **required `label`** (name of the landmark) and a list of
  `NavItem` (`{ id, label, href, icon?, current? }`). The `current` item gets
  `aria-current="page"`. `renderLink` plugs a router link; it receives `href`,
  `className`, `aria-current`, `children` and **`onClick`**. The default is a plain
  `<a>`, and the library never imports `next/*`.
  **Forward `onClick` to the element you render**: inside the `AppShell` drawer it
  closes the drawer when the user follows a link (plain clicks only; clicks with
  Ctrl, Cmd, Shift or Alt, or with another button, keep it open). A `renderLink` that
  does not forward it still works, but the drawer stays open after navigating.
- **`AppShell`**: skip link (**required `skipLinkLabel`**), header, optional sidebar and
  `<main>`. With a `sidebar`, `menuLabel` and `closeLabel` are required and `header` is a
  **render prop** that receives the menu props to spread on `AppHeader` (no
  `cloneElement`). The sidebar is fixed from `lg`; below it, it becomes a **drawer**
  (Headless UI dialog: focus trap, `Esc`, backdrop). The fixed sidebar is only in the DOM
  while the drawer is closed, so there is never more than one `navigation` landmark. The
  drawer closes when a link is followed (internal context read by `SideNav`) and when the
  viewport reaches `lg` (the library's only `matchMedia`, in `internal/use-media-query`,
  which is a no-op where `matchMedia` does not exist, such as jsdom or a server render).
- **`FormPageLayout`**: `title` (`headingLevel`, `h1` by default), optional `description`
  and `actions`, children (the form) in a narrow centred column built on `Container`.

## Architecture guards

`libs/ui` is isolated from the API, auth, data fetching, server-only code and
domain types (ADR 003, ADR 010 D12). The rules live in one module,
`architecture/rules.mjs`, used by both the ESLint config and the tests:

- **ESLint** (`no-restricted-imports`, on `src/**/*.{ts,tsx}`): no `@mockp/*` but
  `@mockp/ui`, `@tanstack/*`, `next`, `next-auth`, `@auth/*`, `@apollo/*`,
  `graphql`, `@mui/*`, `@emotion/*`, `@prisma/*`, `@nestjs/*`, `ioredis`,
  `bullmq`, `pg`, any `/apps/` path, and no relative import that leaves the
  library (checked per directory depth, up to 8 levels under `src`).
- **Utilities the closed theme does not generate** are rejected in non-spec `.ts`/`.tsx`
  files (they would fail silently, with no style at all): the default palette
  (`bg-blue-500`, `text-gray-700`…), `black`/`white` as colours, default `shadow-*`,
  `inset-shadow-*`, `drop-shadow-*`, `text-shadow-*`, default `rounded-*` steps,
  `text-7xl` to `text-9xl` and every `blur`/`backdrop-blur` utility but `*-none` (arbitrary values included).
- **Tests** (`architecture/architecture.spec.mjs`, part of `yarn validate`): the same
  rules with positive and negative fixtures, including dynamic `import()` and
  `require()` (which `no-restricted-imports` cannot see); a scan of `src` for
  forbidden imports and hard-coded colors (hex, `rgb()`, `hsl()`, `oklch()`,
  Tailwind arbitrary colors — allowed only in `tokens.css` and specs); a check of
  `package.json` dependencies; and a scan proving that no token definition
  (`@theme`, `--color-*`, `--scale-*`…) or `tailwind.config.*` exists in
  `libs/config`, `libs/api-client`, `libs/queue` or `apps/*/src`.
