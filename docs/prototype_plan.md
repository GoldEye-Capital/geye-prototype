# Frontend prototype plan

Plan for the throwaway frontend prototype that lives in a separate private repo. It covers the goal, the rules, the setup, the schedule, and how the results come back into `forza`.

Last updated: 2026-11-30

---

## 1. Goal

Check the frontend **architecture** before the real rewrite in `forza`:

- How routes, layouts and the shell are organized
- How each Figma page breaks into components
- Where buttons and components sit on each page
- Where data loading lives (using stubs)

**Not the goal:** styling, real data, auth, the backend, or tests.

**The real deliverable is the decisions log (section 9), not the code.** The code gets thrown away.

---

## 2. Ground rules

1. **Throwaway.** No code gets copied into `forza`. Approved screens get rebuilt there in small PRs.
2. **Time limit: 2 weeks.** If it runs over, stop and review what you have.
3. **Figma decides structure.** Once the Figma MCP is set up, page structure and file locations follow the UI in Figma (section 5).
4. **No styling.** No colors, fonts, shadows, borders or polish.
5. **Layout CSS only.** `display: flex/grid`, `gap`, `width`, `order` and similar are allowed, because button and component placement needs them.
6. **Semantic HTML.** Use `<nav>`, `<header>`, `<main>`, `<aside>`, `<section>`, `<footer>`, `<button>`, `<a>`, `<table>`, `<form>` and `<dialog>`, so the structure shows without CSS.
7. **No backend.** All data comes from stub functions (section 6).
8. **No real data or secrets.** Use fake names and numbers only.

---

## 3. Best practices

| Practice                                | Do it?             | Why                                                                         |
| --------------------------------------- | ------------------ | --------------------------------------------------------------------------- |
| TDD / unit tests                        | **No**             | The code gets thrown away. Tests get written during the rebuild in `forza`. |
| Type checks (`svelte-check`, strict TS) | **Yes**            | They're free, and types show whether boundaries make sense.                 |
| Format on save (Prettier)               | **Yes**            | Automatic, so no extra effort.                                              |
| ESLint                                  | **Optional**       | Run it, but don't spend time fixing warnings.                               |
| CI                                      | **No**             | Not worth setting up for throwaway code.                                    |
| Code review per change                  | **No**             | One review at the end (section 8).                                          |
| Commits                                 | **Small, often**   | So you can go back if an approach fails.                                    |
| Decisions log                           | **Yes, as you go** | This is the real output.                                                    |

**Common Svelte and SvelteKit practices to follow:**

- **Svelte 5 runes:** `$state`, `$derived`, `$props` and `$effect` (only when needed). No legacy `export let` or `$:`.
- **Snippets** (`{#snippet}` / `{@render}`) instead of slots.
- **Load data in `+page.ts` / `+layout.ts` `load` functions,** not inside components.
- **Generated types** from `./$types` (`PageProps`, `PageLoad`, `LayoutProps`).
- **Route groups** like `(public)` and `(app)` to share layouts without changing URLs.
- **`$app/state`** (`page`) for the current URL and params. **`resolve()` from `$app/paths`** for links.
- **Shallow routing** (`pushState` / `replaceState`) for overlays that need their own URL.
- **`+error.svelte`** for error pages.
- **The `$lib` alias** for shared code. Components used by only one page sit next to that page's route.

Other habits:

- Name routes and components after the Figma frames and components, so it's easy to compare them.
- Keep logic out of `.svelte` components.
- Use placeholder text that says what goes there, for example `[Total invested]` or `[Cap table rows]`.
- When something in Figma is unclear, write it in the decisions log as an open question. Don't guess.

---

## 4. Repo setup

**Name:** `forza-prototype` (private, under the GoldEye-Capital org).

**Stack:** current stable versions.

| Tool                      | Choice                                                                     |
| ------------------------- | -------------------------------------------------------------------------- |
| Package manager / runtime | Bun                                                                        |
| Framework                 | SvelteKit with Svelte 5 (runes)                                            |
| Build                     | Vite                                                                       |
| Language                  | TypeScript, strict                                                         |
| Adapter                   | `@sveltejs/adapter-static` with `fallback: 'index.html'` (single-page app) |
| Lint / format             | ESLint + Prettier with `prettier-plugin-svelte`                            |

**Steps:**

1. `bunx sv create forza-prototype`: pick the minimal template with TypeScript, Prettier and ESLint.
2. Switch to `adapter-static` with `fallback: 'index.html'`.
3. Turn on strict mode in `tsconfig.json`.
4. Set up the Figma MCP (section 5).
5. Add a README that links to this plan and says "throwaway, do not port code".
6. Commit and push.

**Leave out:** auth, API calls, a database, Docker, CI, i18n libraries (unless the team picks i18n as a question to answer, see section 7).

---

## 5. Folder structure

### Figma decides where pages go

Once the Figma MCP is set up, pages are structured and placed based on the UI in Figma (file `mZUjPW1Wf8yVh8LECFAk6E`, "GEC-Frontend-Final"):

| Figma                                                                        | Code                                          |
| ---------------------------------------------------------------------------- | --------------------------------------------- |
| Page (Investor Portal, Issuer Portal; Public once it exists)                 | Route group or top-level route folder         |
| Screen frame `<Section>-<Page>` (for example `Cap Table-Purchases`)          | A route, or a tab inside a route (question 1) |
| `Shell/*` components (Screen, Topbar, Footer, Issuer rail, Investor sidebar) | Shell components                              |
| Sidebar and rail items                                                       | Nav config and routes                         |
| Overlay frames (Profile menu, Deposit, Sign & Invest)                        | Overlay components opened by shallow routing  |
| Component names                                                              | Component file names                          |

Use the Figma MCP to pull the frame list and each screen's layout instead of reading it by eye.

### Starting point

A standard SvelteKit layout, until the Figma screen list fills it in:

```
src/
  routes/
    (public)/
      +layout.svelte            public layout (no shell)
      +page.svelte              landing / club picker
      login/+page.svelte        "Continue" button only
      terms/ privacy/ risk/     legal pages
    (app)/
      +layout.svelte            shell, picked by the stub session's role
      +layout.ts                ssr = false
      investor/...              one folder per Figma investor screen
      issuer/...                one folder per Figma issuer screen
    +error.svelte
  lib/
    components/
      shell/                    Screen, Topbar, Footer, IssuerRail, InvestorSidebar
      ui/                       shared pieces: Table, Tabs, Dialog, EmptyState
    nav.ts                      role → nav items
    stubs/                      fake data functions (section 6)
    session.svelte.ts           stub session: role + tenant, switchable for testing
```

Components used by only one screen sit in that screen's route folder. Move them to `lib/components` only when a second screen needs them.

---

## 6. Stubs (fake data)

- **One stub function per future API call,** for example `getPortfolio()`, `getCapTable(securityId)`, `listDistributions()`.
- **Pages call stubs only from `load` functions,** never from inside components. Swapping in the real API later then touches only the stub files.
- **Stubs return Promises** (`async`), like a real API would, so the loading flow is realistic.
- **Types:** small local types per area, shaped like what the Figma screen shows.
- **Keep fake data tiny:** 1–3 rows, enough to show placement.
- **Stub session:** a `role` (`investor` | `issuer`) and a `tenant` (slug + name) that can be switched by hand. No hardcoded club checks (`if slug === '...'`).

---

## 7. Questions the prototype must answer

Write each answer in the decisions log.

**Routing and layouts**

1. How do routes map to Figma's `<Section>-<Page>` frames? One route per frame, or tabs inside one route?
2. How do the public layout, the app layout and the role shells nest?
3. Does one `(app)` layout pick the shell by role, or does each role get its own layout group?

**Shell (from Figma `Shell/*` components)** 4. How do `Screen`, `Topbar`, `Footer`, `Issuer rail` and `Investor sidebar` split into components? 5. Where does nav config live? (Proposal: one config file mapping role → nav items.) 6. How does rail collapse state work in code? (In Figma it's the `Shell state` variables.) 7. How is the selected nav item shown? (Proposal: read it from the URL and mark the link with `aria-current="page"`.) 8. How do pinned and open groups work (Documents, Primary, Secondary)?

**Pages and components** 9. What's shared in `lib/components` and what stays next to its route? 10. How are tabs handled (Distributions has 8 tab/state frames in Figma)? Tab state in the URL or in the component? 11. What does the shared table look like (columns, row links, paging)?

**Data flow (with stubs)** 12. Load functions for every page: does that hold up for all screens? 13. Where do loading skeletons and empty and error states go? 14. Where do paging and filters live? (Proposal: in the URL, see section 10.)

**Overlays** 15. How do Deposit, Sign & Invest and the Profile menu open? (Proposal: shallow routing, section 10.)

**Other** 16. Is i18n (en/de, Figma has `Shell labels`) part of the architecture now, or added later? 17. How is per-club branding passed in (tenant data, not code)?

---

## 8. Schedule

Two weeks. Days are approximate.

### Week 1: skeleton

| Day | Work                                                                                                                                                                                                           |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Repo setup (section 4) and the Figma MCP. Use the MCP to build the screen inventory: every frame on the Investor Portal and Issuer Portal pages, with the route each one gets. (Figma has no Public page yet.) |
| 2   | Routes and layouts from the inventory: public pages, `(app)` layout, role switching with the stub session.                                                                                                     |
| 3   | Shell: `Screen`, `Topbar`, `Footer`, `Issuer rail`, `Investor sidebar`, nav config, selected item, collapse, pinned groups.                                                                                    |
| 4   | Stub pattern plus **one investor screen end to end** (route → load → stub → components).                                                                                                                       |
| 5   | **One issuer screen end to end.** Midpoint check: is the pattern working? Fix the structure before copying it to more screens.                                                                                 |

### Week 2: breadth

| Day | Work                                                                                                 |
| --- | ---------------------------------------------------------------------------------------------------- |
| 6–7 | Remaining investor screens (placement only).                                                         |
| 8   | Remaining issuer screens, including the Distributions tabs and the Documents group.                  |
| 9   | Overlays (Profile menu, Deposit, Sign & Invest) and tables with URL paging/filters.                  |
| 10  | **Architecture review** with the team. Finish the decisions log. Agree on the final structure. Stop. |

**Midpoint rule:** if the day-5 check shows the structure is wrong, spend week 2 fixing the structure on those two screens instead of adding more screens.

### Done when

- Every Figma screen has a route with its components placed (or is listed as skipped, with a reason)
- Every question in section 7 has an answer or a clear open question
- The team has reviewed it and agreed on the structure

---

## 9. Decisions log

Keep this in the prototype repo as `docs/DECISIONS.md`. One entry per decision:

```
### <short title>
- Question: <which section 7 question, or a new one>
- Decision: <what we chose>
- Why: <one or two lines>
- Figma reference: <frame or component name>
- Applies to forza: yes / no / changes <file or convention>
```

Also keep an **open questions** list for Figma items that need a design answer, and a **Figma–API gaps** list for screens that need data the current backend may not return. The backend is frozen during this work, so those gaps become issues.

---

## 10. Decisions already made (from `prototype.md`)

The prototype should follow these, not test them again.

**Rendering**

- **Landing and login:** pre-built static pages (SSG). In production the server adds each club's branding when it serves the page. In the prototype, read branding from the stub tenant.
- **Portals (investor and issuer):** client-side rendering (CSR). No SSR server.

**Login**

- Login is a single **"Continue"** button that goes to the hosted sign-in (WorkOS). No email and password form. In the prototype the button just links to the portal.
- The club comes from the address (subdomain), not a cookie. A club picker exists only on the bare main domain.
- No per-club `if` checks or crests in code. Club look comes from tenant data.

**Portal pages**

1. **Load data in route `load` functions,** not inside components.
2. **Show the shell right away,** and use skeletons in the content area only. The rail and top bar never blink.
3. **Overlays get their own URL** (SvelteKit shallow routing). Back closes them, and links can open them directly. Applies to Deposit, Sign & Invest and the Profile menu.
4. **Money actions wait for the server.** Invest, deposit, withdraw and transfer never update the screen before the server confirms. Small things like the watchlist can update instantly. In the prototype, show where the pending state goes.
5. **Paging and filters live in the URL** and are handled by the server. Applies to Cap Table, Investors, Order History and Transfer History.

---

## 11. After the prototype: bringing it into `forza`

The prototype code is not copied. The decisions are rebuilt in `forza` in small PRs, each with tests and full checks (`make check`).

| Order   | PR                                       | Notes                                                                                                                                                                                                                                                                                                  |
| ------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1       | **Delete the old UI, keep the plumbing** | Delete page markup, `lib/routes/*/*.svelte`, `lib/styles/*-workspace.css`, old visual `lib/ui` parts. Keep `lib/api` + `generated.ts`, `lib/auth`, `lib/tenant`, `lib/contracts`, `routes.ts`, `nav/roleShell.ts`, Paraglide, `service.ts`/`types.ts`/`model.ts` files, and the `(auth-gated)` guards. |
| 2       | **Folder structure and conventions**     | Apply the agreed structure. Update `AGENTS.md`.                                                                                                                                                                                                                                                        |
| 3       | **Shell**                                | Rebuild the shell to the Figma `Shell/*` components, driven by the nav config.                                                                                                                                                                                                                         |
| 4       | **Design tokens and base components**    | Update `app.css` tokens to match Figma `Portal colors` / `Portal layout`. Add button, input, table, tabs, dialog.                                                                                                                                                                                      |
| 5+      | **One screen per PR**                    | Rebuild each Figma screen, wired to the real `lib/api` calls, with tests at the layer `docs/testing-workflow.md` names.                                                                                                                                                                                |
| Ongoing | **Figma–API gaps**                       | File an issue for each gap from the decisions log.                                                                                                                                                                                                                                                     |

PRs 1–4 don't depend on the prototype's final screens, so they can start as soon as the structure decisions (questions 1–9) are settled.
