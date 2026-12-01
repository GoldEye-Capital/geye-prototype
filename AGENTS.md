# AGENTS.md

Guidance for coding agents (Claude Code, Codex, Cursor, OpenCode) working in this repo.

## What this repo is

A **throwaway architecture prototype** of the Forza frontend. It checks routes, layouts, the shell, how pages break into components, and where buttons and components sit. The code is never copied into the main repo. The team's reasoning, schedule and review plan are in `docs/prototype_plan.md`.

**In scope:** structure, placement, data flow with stubs.
**Out of scope:** styling, real APIs, auth, a backend, tests.

## Commands

- `bun install`: install dependencies
- `bun run dev`: start the dev server
- `bun run check`: type check (`svelte-check`). Run it before every commit.
- `bun run format`: format with Prettier
- `bun run lint`: ESLint. Optional; don't spend time fixing warnings.

## Git

- Commit and push straight to `main`. No feature branches, no PRs.
- Keep commits small. Run `bun run check` before each one.

## Rules

1. **No styling.** No colors, fonts, shadows, borders, transitions or polish.
2. **Layout CSS only:** `display: flex/grid`, `gap`, `width`, `height`, `order`, `align-*`, `justify-*`, `grid-template-*`.
3. **Semantic HTML:** `<nav>`, `<header>`, `<main>`, `<aside>`, `<section>`, `<footer>`, `<button>`, `<a>`, `<table>`, `<form>`, `<dialog>`.
4. **Placeholder text says what goes there:** `[Total invested]`, `[Cap table rows]`.
5. **No tests, no CI.** Type checks must pass.
6. **No real API calls, no auth libraries, no backend.** Data comes from `src/lib/stubs`.
7. **No real data or secrets.** Fake names and numbers only.
8. **No per-club code** (`if (slug === '...')`). Club name and branding come from the stub tenant.
9. **Don't guess when Figma is unclear.** Add an open question to `docs/DECISIONS.md` and move on.

## Figma

- **File:** `mZUjPW1Wf8yVh8LECFAk6E` ("GEC-Frontend-Final"). Pages: Investor Portal `0:1`, Issuer Portal `2:2`.
- **No Public page in Figma yet.** Landing, login and legal pages have no design. Build them as bare placeholders and don't invent structure for them (see the open question in `docs/DECISIONS.md`).
- **Figma is the source of truth** for page structure and where pages live. Use the Figma MCP to read frames. Load the `figma-design-to-code` skill before `get_design_context`.
- **Use Figma output as a structure reference only.** Drop all styling from it.

| Figma                                                                                         | Code                                           |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Page (Investor Portal, Issuer Portal; Public once it exists)                                  | Route group or top-level route folder          |
| Screen frame `<Section>-<Page>`                                                               | A route, or a tab inside a route               |
| `Shell/Screen`, `Shell/Topbar`, `Shell/Footer`, `Shell/Issuer rail`, `Shell/Investor sidebar` | Components in `src/lib/components/shell`       |
| Sidebar and rail items                                                                        | `src/lib/nav.ts` and routes                    |
| Overlay frames (Profile menu, Deposit, Sign & Invest)                                         | Overlay components opened with shallow routing |
| Component names                                                                               | Component file names (PascalCase)              |

## Folder structure

```
src/
  routes/
    (public)/                 landing, login, legal pages (no shell)
    (app)/                    portal pages inside the shell; +layout.ts sets ssr = false
      investor/...            one folder per Figma investor screen
      issuer/...              one folder per Figma issuer screen
    +error.svelte
  lib/
    components/shell/         shell components
    components/ui/            pieces used by 2+ screens
    nav.ts                    role → nav items
    stubs/                    fake data functions
    session.svelte.ts         stub session: role + tenant
```

A component used by one screen sits in that screen's route folder. Move it to `lib/components` only when a second screen needs it.

## Svelte and SvelteKit

- Svelte 5 runes: `$state`, `$derived`, `$props`. Use `$effect` only when nothing else works. No `export let`, no `$:`.
- Snippets (`{#snippet}`, `{@render}`), not slots.
- Types from `./$types` (`PageProps`, `PageLoad`, `LayoutProps`).
- `page` from `$app/state`, not `$app/stores`.
- Links use `resolve()` from `$app/paths`.
- Mark the current nav link with `aria-current="page"`, read from the URL.
- Keep logic out of `.svelte` files. Put it in `.ts` files next to the route or in `lib`.

## Data and stubs

- One stub function per future API call (`getPortfolio()`, `getCapTable(id)`). Stubs are `async` and return 1–3 rows.
- **Call stubs only from `+page.ts` / `+layout.ts` `load` functions,** never from components.
- Stub types live next to the feature that uses them, shaped like what Figma shows.

## Page behavior

- **Rendering:** landing and login are prerendered. The portals are client-rendered.
- **Login** is one "Continue" button. No email or password form.
- **The shell renders right away.** Loading skeletons go in the content area only.
- **Overlays get their own URL** with shallow routing (`pushState`), so Back closes them.
- **Paging and filters live in the URL** (Cap Table, Investors, Order History, Transfer History).
- **Money actions** (invest, deposit, withdraw, transfer) show a pending state and never update the screen before the stub resolves.

## Tracking

- **`docs/SCREENS.md`:** update a screen's row whenever you add, place or skip it.
- **`docs/DECISIONS.md`:** log every structural decision, open Figma question and Figma–API data gap.
