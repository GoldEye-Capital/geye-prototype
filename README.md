# Forza frontend prototype

> **Throwaway. Do not port this code.** Nothing here gets copied into `forza`. Approved structure is rebuilt there in small PRs.

An architecture prototype of the Forza frontend. It checks routes, layouts, the shell, how Figma pages break into components, and where buttons and components sit. No styling, no real APIs, no auth, no backend, no tests.

The real output is the decisions log, not the code.

## Docs

- [`docs/prototype_plan.md`](docs/prototype_plan.md): goal, rules, schedule and review plan
- [`docs/DECISIONS.md`](docs/DECISIONS.md): decisions, open Figma questions and Figma–API gaps
- [`docs/SCREENS.md`](docs/SCREENS.md): every Figma frame and its route and status
- [`AGENTS.md`](AGENTS.md): rules for coding agents working in this repo

Figma file: `mZUjPW1Wf8yVh8LECFAk6E` ("GEC-Frontend-Final").

## Commands

```sh
bun install       # install dependencies
bun run dev       # start the dev server
bun run check     # type check (run before every commit)
bun run format    # format with Prettier
bun run lint      # Prettier check + ESLint (optional)
bun run build     # static build to build/ (SPA fallback: 200.html)
```
