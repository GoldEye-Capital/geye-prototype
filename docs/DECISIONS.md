# Decisions

What the prototype decided, what's still open, and what the backend may be missing. This file is the prototype's main output. It goes back to the main repo when the prototype ends.

Decisions made before the prototype started are in `docs/prototype_plan.md` (section 10). Don't re-log them here.

---

## Decisions

Add new entries at the bottom. One entry per decision.

```
### <short title>
- Date: YYYY-MM-DD
- Question: <plan section 7 question number, or a new question>
- Decision: <what we chose>
- Why: <one or two lines>
- Figma reference: <frame or component name>
- Applies to main repo: yes / no / changes <file or convention>
```

<!-- entries go here -->

### SPA fallback page is `200.html`, not `index.html`

- Date: 2026-12-01
- Question: new (plan section 4, adapter setup)
- Decision: `adapter-static` with `fallback: '200.html'`.
- Why: the landing page at `/` is prerendered to `index.html`. The adapter docs say not to use `index.html` as the fallback when the homepage is prerendered, because the two clash.
- Figma reference: none
- Applies to main repo: yes, if `forza` uses `adapter-static` with a prerendered landing page. The host must serve `200.html` for unknown paths.

### Routes map to Figma frames: one route per screen frame

- Date: 2026-12-01
- Question: 1
- Decision: Each `<Section>-<Page>` screen frame gets its own route. The section becomes a URL segment when it groups related pages (`primary-market`, `secondary-market`, `account`, `documents`). It's dropped when it's only a nav bucket (`More`) or repeats the page name (`Portfolio-Portfolio` → `/investor/portfolio`). Tab lists drawn inside one frame (Cap Table views, Distributions, the categories on each Documents page) are tabs inside that route, not routes. `Overlay-*` frames aren't routes. Full list in `docs/SCREENS.md`.
- Why: Figma draws every sidebar or rail destination as its own frame, and in-page tabs as tab lists inside one frame, so the frame boundary already says where a route boundary is. Whether tab state goes in the URL is question 10.
- Figma reference: all frames on pages `0:1` and `2:2`
- Applies to main repo: yes, the route list in `docs/SCREENS.md`

### Inventory uses the first club section; the others are branding variants

- Date: 2026-12-01
- Question: new (related to 17)
- Decision: Each Figma page has three club sections with the same frames. The inventory lists the first section's node IDs only. No route or component varies per club.
- Why: the sections differ only in club name and branding, which come from the stub tenant (AGENTS.md rule 8).
- Figma reference: sections `99:2`, `99:3`, `99:3598` (Investor) and `99:7193`, `99:7194`, `99:11469` (Issuer)
- Applies to main repo: no

### Layout nesting: root, then public or app, then role

- Date: 2026-12-01
- Question: 2
- Decision: Three levels. The root `+layout.svelte` holds only `<svelte:head>` items. `(public)` has a `+layout.ts` with `prerender = true` and no `+layout.svelte`, so public pages have no shell. `(app)` has a `+layout.ts` with `ssr = false`. The role shells sit one level below `(app)`, in `investor/` and `issuer/` (see question 3). One `+error.svelte` at the root for now.
- Why: route groups split render mode (prerendered vs client-rendered) without changing URLs, and render mode is the only thing public and app pages share at the group level.
- Figma reference: none (the Public page doesn't exist yet)
- Applies to main repo: yes

### One layout per role, picked by URL

- Date: 2026-12-01
- Question: 3
- Decision: `(app)/investor/+layout.svelte` and `(app)/issuer/+layout.svelte` each render their own shell. There's no `(app)/+layout.svelte` that picks a shell by role. The URL decides which shell shows. `session.role` (in `src/lib/session.svelte.ts`) only decides where login's "Continue" goes. The prototype has no guard that checks the URL's role against the session's.
- Why: the URLs already split `/investor` from `/issuer`, so a role check in a shared layout would repeat what the folder structure says. Each shell can also differ (sidebar vs rail) without branching.
- Figma reference: `Navigation - Investor navigation`, `Navigation - Issuer navigation`
- Applies to main repo: yes. The main repo still needs a guard (in `+layout.ts`) that redirects a user whose role doesn't match the URL.

### Prototype-only tools live in `lib/components/dev`

- Date: 2026-12-01
- Question: new (related to 9)
- Decision: The role switcher sits in `src/lib/components/dev/RoleSwitcher.svelte`, apart from `shell` and `ui`.
- Why: it isn't a Figma component, so keeping it out of `shell` and `ui` stops reviewers looking for it in Figma.
- Figma reference: none
- Applies to main repo: no

### SvelteKit 3: `resolve()` and `#lib` import rules

- Date: 2026-12-01
- Question: new
- Decision: Links use `resolve('investor/portfolio')` (a pathname, no leading slash) for static routes. A leading slash means a route ID, which includes the group: `resolve('/(app)/issuer/securities/[id]', { id })`. Imports of `.ts` files through `#lib` keep the extension: `#lib/session.svelte.ts`.
- Why: SvelteKit 3 types `resolve()` against both forms and rejects `'/investor/portfolio'`. The `#lib/*` alias is a plain package `imports` map, so it doesn't add extensions.
- Figma reference: none
- Applies to main repo: yes, if `forza` is on SvelteKit 3

### Nav config: one typed file, role → portal

- Date: 2026-12-01
- Question: 5
- Decision: `src/lib/nav.ts` exports `navFor(role)`, which returns the portal label, home link and a list of sections. A section has an optional heading and items. An item is a link or a collapsible group of links. Every `href` comes from `resolve()` and is typed as `ResolvedPathname`, so a renamed route breaks the type check.
- Why: both Figma sidebars are built from the same parts (headed or unheaded sections, links, groups), so one shape covers both roles, and one sidebar component can render either.
- Figma reference: `Navigation - Investor navigation` (40:10), `Navigation - Issuer navigation` (65:10)
- Applies to main repo: yes

### Shell split: Screen, Topbar, Footer and one Sidebar

- Date: 2026-12-01
- Question: 4
- Decision: Four components in `src/lib/components/shell`. `Screen` is the page grid and owns `<main>`. It takes `sidebar`, `topbar` and `footer` snippets plus the page as `children`. `Topbar` and `Footer` are shared by both portals. One `Sidebar` renders either portal from `navFor(role)`. There's no separate `InvestorSidebar` or `IssuerRail`. Each role layout is a short file that fills `Screen`'s snippets.
- Why: the two Figma sidebars are built from the same parts: club logo and name, collapse button, sections, links, groups and an account button at the bottom. Only their items differ, and those live in `nav.ts`. Two components would copy the same markup.
- Figma reference: `Body`, `Header`, `Footer - Footer`, `Navigation - Investor navigation`, `Navigation - Issuer navigation`
- Applies to main repo: yes. If the two sidebars drift apart in later designs, split `Sidebar` then.

### Selected nav item comes from the URL

- Date: 2026-12-01
- Question: 7
- Decision: `currentState(href, pathname)` in `nav.ts` sets `aria-current="page"` when the URL matches a link exactly, and `aria-current="true"` when the URL is below it (Securities while on `/issuer/securities/[id]`). `Sidebar` reads `page.url.pathname` from `$app/state`. Nothing is stored.
- Why: the URL is already the source of truth, so the highlight can't fall out of sync after Back, a reload or a deep link.
- Figma reference: the highlighted Portfolio and Dashboard links in `Navigation - *`
- Applies to main repo: yes

### Rail collapse is shell state, not URL or stored

- Date: 2026-12-01
- Question: 6
- Decision: `src/lib/components/shell/shell-state.svelte.ts` holds `shell.collapsed` in module-level `$state`. The collapse button toggles it and sets `aria-expanded`. Collapsed, the sidebar shows icons only, with `aria-label` on each link so links keep an accessible name. The state survives page changes and switching portals, and resets on reload.
- Why: collapse is a view preference, not a place, so it doesn't belong in the URL. The plan's `Shell state` variables don't exist in the Figma file (open question 11), so there's no design to match yet.
- Figma reference: `Button - Collapse sidebar` (40:23, 65:23)
- Applies to main repo: yes, but persist it there (`localStorage`, or a cookie if the portals are ever server-rendered).

### Nav groups start open; the user's closed groups are remembered

- Date: 2026-12-01
- Question: 8
- Decision: Primary Market and Secondary Market start open, as Figma draws them. Each has a "Hide / Show <group>" button with `aria-expanded` and `aria-controls`. Closed groups are kept in a `SvelteSet` in `shell-state.svelte.ts`. A group stays closed even when the current page is inside it. Pinned groups aren't built: no frame shows pinning, and there's no Documents group in either sidebar (open questions 2 and 12).
- Why: it matches the Figma default and keeps state out of the URL. It's the same kind of view preference as the collapsed rail.
- Figma reference: `Button - Hide Primary Market` (40:57), `Button - Hide Secondary Market` (40:81)
- Applies to main repo: yes for open/closed. Pinning waits for a design.

### Stub pattern: one async function per future API call, with a stub mode

- Date: 2026-12-01
- Question: new (plan section 6)
- Decision: `src/lib/stubs/` has one file per feature area (`portfolio.ts` first). Each exported function stands for one future API call and returns a Promise. Types sit in the same file, shaped like the Figma frame. Every stub resolves through `delay()` (one object) or `delayList()` (rows), which wait 400 ms. A prototype-only stub mode in `stubs/mode.svelte.ts` switches all stubs to `slow` (3 s), `empty` (no rows) or `error` (rejects), so reviewers can see the loading, empty and error states. Money is `{ amount, currency }` in major units.
- Why: swapping in the real API later touches only these files. The stub mode shows every state without code changes.
- Figma reference: none
- Applies to main repo: yes for one function per call and types next to them. The stub mode stays in the prototype.

### Every page loads through `+page.ts`, one promise per section

- Date: 2026-12-01
- Question: 12
- Decision: Each page with data has a `+page.ts` `load` that calls the stubs and returns their promises without awaiting them, one per section (Portfolio: `netWorth`, `holdings`, `distributions`, `wallet`). Values the page needs right away, like the parsed `range`, are returned plain. Components never call stubs.
- Why: with `ssr = false`, SvelteKit renders nothing until every `load` returns. Awaiting the stubs would hold back the shell, which must render right away. Un-awaited promises let the load return at once, and each section fills in on its own. Portfolio has five independent sections, and the pattern fit all of them.
- Figma reference: `Portfolio-Portfolio` (40:2)
- Applies to main repo: yes. Await only what the whole page needs before it can render anything (for example an id that might 404). Securities detail does this: `load` awaits `getSecurity(id)` and throws `error(404)` for an unknown id, which renders in `issuer/+error.svelte` inside the shell. The six Overview sections are still un-awaited promises.

### Loading, empty and error states

- Date: 2026-12-01
- Question: 13
- Decision: The page owns each section's frame (heading and layout) and wraps the section's content in `ui/Await.svelte`. `Await` shows the skeleton while loading and an error with a Retry button (`invalidateAll()`) when the promise rejects. Components get resolved data only. Empty states live in the component, because each list has its own message. Page-level errors (a `load` that throws) go to `+error.svelte` in each role folder, so they render inside the shell. The root `+error.svelte` stays for errors outside the portals.
- Why: one component owns the loading and error markup, so it's decided once. Section headings stay visible while their content loads, so the page doesn't jump. Components that take plain data are easy to move to the main repo.
- Figma reference: none (Figma draws no loading, empty or error states)
- Applies to main repo: yes

### Search params change through `hrefWith()`; chart range is in the URL

- Date: 2026-12-01
- Question: 14 (first case; Cap Table settles the rest)
- Decision: State that changes which data loads lives in the URL. On Portfolio that's the chart range: `?range=3M`, read in `+page.ts`, with the default (1M, as drawn) left out of the URL. Range buttons are links with `aria-current`, `data-sveltekit-noscroll` and `data-sveltekit-replacestate`. `lib/url.ts` has `hrefWith(page.url, changes)`, which builds a link to the current page with some params set or removed. The holdings sort buttons aren't wired yet.
- Why: the URL is the one place both `load` and the links can read. Back and shared links keep the range.
- Figma reference: `Performance range` (40:225)
- Applies to main repo: yes
- Finding for the midpoint review: changing `?range=` reruns the whole Portfolio `load`, so every section shows its skeleton again, not only the chart. Fix options: move the chart to its own data source, or keep the old values while the new ones load.

### Tabs are a search param, and the tab list is links

- Date: 2026-12-01
- Question: 10
- Decision: A route's tabs live in the URL as a search param (Cap Table: `?view=stakeholder`). The default tab is left out of the URL. The tab list is a `<nav>` of links with `aria-current="page"`, not ARIA `role="tab"`, because each tab is its own URL. `+page.ts` loads only the open tab's data. Distributions' two tab lists (Offering × Capital activity) become two params the same way.
- Why: it matches "one route per frame" (question 1). Back, reload and shared links keep the tab. Two independent tab lists fit params, but would need a route for every combination if they were nested routes.
- Figma reference: `Tab List - Cap table view` (67:218)
- Applies to main repo: yes. If one tab grows its own sub-pages, it can become a nested route then.

### URL holds what changes the data; local state holds presentation

- Date: 2026-12-01
- Question: 14
- Decision: Tab, filters and page number live in the URL (Cap Table: `?view=`, `?as-of=`, `?page=`). Each route has a `params.ts` that parses them, with bad values falling back to defaults, and builds links with `hrefWith()`. Changing a tab or filter drops `page`. Filters are a GET `<form>`, so SvelteKit turns the submit into a client navigation and the form works as plain HTML too. The stubs take the parsed values (`listStakeholders({ asOf, page })`), like the future API. State that only changes how the same data is drawn stays in component `$state` (the Cap Table chart type, like the collapsed rail). Sorting goes in the URL by the same rule when it's wired.
- Why: `load` and links read one source, and paging and filtering are server-side in production (plan section 10). Paging was tested on the By stakeholder tab, because Figma draws no pager.
- Figma reference: `Cap Table` (67:2)
- Applies to main repo: yes

### No shared table component; tables are plain `<table>` per screen

- Date: 2026-12-01
- Question: 11
- Decision: Each screen writes its own `<table>`: `<th scope="row">` for the row's name cell, `<tfoot>` for totals, an actions column of icon buttons labelled "Actions for <row>". Only the pieces around tables are shared: `ui/Await` (loading and error), `hrefWith()` (URL state) and `Pager` (paging links). `Pager` stays in the Cap Table folder until a second screen needs it.
- Why: the two tables built so far (Portfolio holdings, Cap Table share classes) share almost nothing: different columns, cell contents, header buttons and footer. A column-config table component would need a snippet for nearly every cell.
- Figma reference: `Section - Holdings table` (40:274), Share Class table (67:341)
- Applies to main repo: yes. Check again once the Investors, Order History and Transfer History tables exist.

### Shared components move to `lib/components/ui` when a second screen needs them

- Date: 2026-12-02
- Question: 9
- Decision: A component starts in its screen's route folder. When a second screen needs it, it moves to `lib/components/ui` in its own `refactor:` commit, before the feature commit that uses it. A stub used by two screens moves to its own file the same way. First moves: `WalletCard` (Portfolio and Invest), with `getWallet()` moving from `stubs/portfolio.ts` to `stubs/wallet.ts`, and `Disclosures` (the same legal block at the foot of Portfolio and Invest). Then `HelpLinks` (Portfolio and both Settings frames). Then `AsOfFilter` (Cap Table and Securities). It took a Cap Table tab before; now the page passes the params to carry over (`keep`). Search param parsers used by two routes (`parseAsOf`, `parsePage`) moved to `lib/params.ts`. Then the Settings pieces (investor and issuer Settings): `SettingsNav`, `ProfileDetails`, `GeneralPreferences`, with the section helpers in `lib/settings-sections.ts`. Each portal keeps its own list of sections. Then `Pager` (Cap Table and the three paged lists), with `pageHref()` in `lib/params.ts`.
- Why: nothing is shared before it's needed, and every move shows up as its own commit in history. Route-local components stay easy to find and delete.
- Figma reference: Wallet card (40:577, 44:285), `Section - Important disclosures` (40:526, 44:342)
- Applies to main repo: yes

### Invest offering "dropdown" is an expanded row in the URL, not an overlay

- Date: 2026-12-02
- Question: 15 (first case)
- Decision: `Overlay-Invest offering dropdown` draws the Offerings table with one row expanded in place: the offering's details, an About text and an inline invest form. It's built as an expanded table row, not a dialog. The expanded offering is `?offering=EXFC-S`, and the row's name is a link with `aria-expanded` that sets or clears it. `+page.ts` loads `getOffering(id)` only when the param is set. The page passes the row's content to `OfferingsTable` as a snippet, so the page still owns the loading state. The form's amount is local `$state`; the estimate is in `invest.ts`.
- Why: expanding loads data (the details), so by the URL rule it goes in the URL. That also lets other screens link to one offering, for example Portfolio's "Club offerings" callout. One row is open at a time, as drawn.
- Figma reference: `Overlay-Invest offering dropdown` (174:4), `Offerings` (44:218)
- Applies to main repo: yes

### Seven Documents frames are one route with a param matcher

- Date: 2026-12-02
- Question: 1 (refines "one route per screen frame")
- Decision: The seven issuer `Documents-*` frames are one route, `issuer/documents/[kind=documentKind]`. The URLs don't change (`/issuer/documents/statements`). The `documentKind` matcher in `src/params.ts` (SvelteKit 3's single `defineParams` file) accepts only the seven kinds, so anything else is a 404 inside the shell, and `params.kind` arrives typed. SvelteKit loads `src/params.ts` in Node during `build`, so it may only import plain modules: the kind list lives in `lib/document-kinds.ts`, not in the stub, because the stubs import the stub mode's `$state` (an import from the stub broke `bun run build` while `bun run check` passed). What differs per frame (title, tabs, columns) is data in the route's `kinds.ts`. Tabs are `?tab=`, search is `?q=`, and the search form keeps the tab. These seven tables share one `DocumentTable` that takes a column list: an exception to plan question 11, because every cell here is plain text or a date.
- Why: the frames are the same screen with different data. Seven copies of the page and load would drift apart. The matcher keeps one URL per frame, as the route rule asks.
- Figma reference: `Documents-Statements` (73:2), `-Agreements` (75:2), `-Financials` (76:2), `-Notices` (77:2), `-Reports & Letters` (78:2), `-Fact sheets` (79:2), `-Tax documents` (80:2)
- Applies to main repo: yes. Revisit if one kind gets its own layout or row actions.

### Overlays live in a search param, loaded by the role layout; not shallow routing

- Date: 2026-12-02
- Question: 15
- Decision: An open overlay is a search param on the current page: `?overlay=profile-menu`, `?overlay=deposit`, `?overlay=sign-invest&investment=inv-1`. `lib/overlay.ts` parses and builds these, and its `openOverlay()` does a normal client navigation with `goto(..., { reset: false, state: { overlayOpened: true } })`. The role layout's `+layout.ts` (`investor/+layout.ts`) reads the params and loads the overlay's data, and `investor/+layout.svelte` renders the open overlay over any page. `closeOverlay()` calls `history.back()` when the overlay was opened in-app (`App.PageState.overlayOpened`), so Close and Back do the same thing. When it was opened from a link or a reload, it replaces the entry with the page without the overlay.
- Why: the plan proposed shallow routing (`pushState`, now `goto(..., { shallow: true })` in SvelteKit 3). Shallow navigation doesn't run `load`, so the overlay's data couldn't come from a load function, and after a reload `page.state` is gone, so the overlay would need a URL fallback anyway. A search param gives the three things the plan wanted (own URL, Back closes, links open it) and keeps data in `load`. SvelteKit reruns a load only when a search param it read changes, so opening an overlay reruns the small layout load but not the page's. Checked by click test on Portfolio: opening an overlay shows no skeletons on the page, so the page's `load` doesn't rerun. Svelte does re-render the already-resolved sections, because the merged `data` object changes.
- Figma reference: `Overlay-Profile menu` (170:4), `Overlay-Deposit` (167:2), `Overlay-Investment Sign & Invest` (164:2)
- Applies to main repo: yes for dialogs. For the Profile menu, the plan asked for a URL, and the prototype gives it one, but a menu with a URL behaves oddly: a reload reopens it, and after following a menu link, Back reopens the menu. Recommendation: make menus plain popovers (no URL) and keep URLs for dialogs.

### Money actions: writes run from the event handler, then the reads that changed rerun

- Date: 2026-12-02
- Question: new (plan section 10, "money actions")
- Decision: Reads stay in `load`. Writes (deposit, sign & invest, and later withdraw and transfer) are stub functions called from the form's submit handler through a small `.ts` helper (`overlays/deposit.ts`), because a client-rendered app has no form actions. A write stub resolves through `delayAction()`, which waits, can fail, and only then changes stub state. The flow is: disable the form and show a pending label, await the write, rerun the loads that read the changed data with `invalidate('app:wallet')` (loads that call `getWallet()` declare `depends('app:wallet')`), then close the dialog. On failure the dialog stays open with an error and the inputs kept. Close and Escape are blocked while pending.
- Why: the plan's rule is that money actions never update the screen before the call succeeds. With no optimistic update, the screen only changes when the loads rerun with the new data. Closing after the refresh means the user sees the new balance as the dialog goes away. Click test on Portfolio: the wallet shows €500 while pending and €600 after the dialog closes.
- Figma reference: `Overlay-Deposit` (167:2), `Overlay-Investment Sign & Invest` (164:2). Sign & Invest follows the same flow with `invalidate('app:investments')`; click-tested on My Investments (the row leaves Pending only after the stub resolves).
- Applies to main repo: yes. Portfolio's load still reruns as a whole when the wallet is invalidated (the midpoint finding), so every section flashes its skeleton.

---

## Open questions (need a design answer)

| #   | Question                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Figma frame                                                                        | Asked      | Answer |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | ---------- | ------ |
| 1   | Figma has no Public page. Where will the landing, login and legal page designs come from, and when? Until then the prototype builds them as bare placeholders.                                                                                                                                                                                                                                                                                                                       | none (no Public page in `GEC-Frontend-Final`)                                      | 2026-11-30 |        |
| 2   | The issuer rail shows only Dashboard, Cap Table, Securities, Investors, Distributions and More (Advisory, Help & Support, Resources). How does an issuer reach Settings, the seven Documents pages and Raise Funds? There's no issuer Profile menu frame. The plan mentions a Documents rail group (question 8), but no frame draws one.                                                                                                                                             | `Settings`, `Documents-*`, `Raise Funds`                                           | 2026-12-01 |        |
| 3   | `Financial reporting (off-rail)` is marked off-rail. Which screen links to it?                                                                                                                                                                                                                                                                                                                                                                                                       | `Financial reporting (off-rail)`                                                   | 2026-12-01 |        |
| 4   | `Securities-Detail` has a sub-nav (Summary, Holders, Capitalization, Distributions, Modeling, Raises, Financials, Notes, Settings, More). Only Summary is drawn. Are the others sub-routes of `/issuer/securities/[id]` or tabs, and will they be designed? Is the detail a full page or a panel? (The frame is 943 px tall like the overlay frames.)                                                                                                                                | `Securities-Detail`                                                                | 2026-12-01 |        |
| 5   | There's no issuer Profile menu frame. Does the issuer get the same menu as the investor (Profile, Settings, Documents, Shortcuts, Appearance, Language, Log out)?                                                                                                                                                                                                                                                                                                                    | none (investor version is `Overlay-Profile menu`)                                  | 2026-12-01 |        |
| 6   | The file has no `Shell/*` components (no components or instances at all). Is there a separate library file with them, or should the shell come from the layers drawn in each frame (`Header`, `Footer - Footer`, `Navigation - *`)?                                                                                                                                                                                                                                                  | all frames                                                                         | 2026-12-01 |        |
| 7   | Where do Deposit and Sign & Invest open from? Deposit is drawn over Portfolio and Sign & Invest over My Investments, but the frames don't show which button opens them.                                                                                                                                                                                                                                                                                                              | `Overlay-Deposit`, `Overlay-Investment Sign & Invest`                              | 2026-12-01 |        |
| 8   | The issuer Dashboard nav link shows a count badge ("19"). What does it count, and does any other nav link get one?                                                                                                                                                                                                                                                                                                                                                                   | `Navigation - Issuer navigation`                                                   | 2026-12-01 |        |
| 9   | The investor sidebar draws Primary Market and Secondary Market as links as well as collapsible groups, but there are no pages for them. Should the label link somewhere (for example the first page in the group), or only open and close the group? The prototype renders it as plain text.                                                                                                                                                                                         | `Navigation - Investor navigation` (40:49, 40:72)                                  | 2026-12-01 |        |
| 10  | In most issuer frames the More group (Advisory, Help & Support, Resources) sits below the account button and its labels are cut off. In `Securities-Detail` it sits above the account button. Which is right? The prototype follows `Securities-Detail`.                                                                                                                                                                                                                             | `Navigation - Issuer navigation` (65:10 vs 172:4)                                  | 2026-12-01 |        |
| 11  | There's no collapsed-sidebar design, and the `Shell state` variables the plan mentions don't exist in the file. What does the collapsed sidebar show, and how do groups (Primary Market, Secondary Market) behave in it? The prototype shows icons only and hides group links.                                                                                                                                                                                                       | `Button - Collapse sidebar`                                                        | 2026-12-01 |        |
| 12  | The plan (question 8) mentions pinned groups (Documents, Primary, Secondary). No frame shows pinning. Is it still planned, and where does the pin control go?                                                                                                                                                                                                                                                                                                                        | none                                                                               | 2026-12-01 |        |
| 13  | Each Portfolio holding row is drawn as a button (`Button - Open Jersey`). What does it open? There's no holding-detail frame.                                                                                                                                                                                                                                                                                                                                                        | `Portfolio-Portfolio` (40:366)                                                     | 2026-12-01 |        |
| 14  | The Portfolio balance heading is a menu button ("Net worth" with a chevron). What other balance views does it offer?                                                                                                                                                                                                                                                                                                                                                                 | `Button - Select balance view` (40:185)                                            | 2026-12-01 |        |
| 15  | Where do "Chat with us" and "Help centre" in the Portfolio sidebar go? Both have an external-link icon. Is Help centre the same as the Help & Support page?                                                                                                                                                                                                                                                                                                                          | `Portfolio-Portfolio` (40:602)                                                     | 2026-12-01 |        |
| 16  | No pager is drawn on Cap Table (or any table). Which Cap Table tabs page, and where does the pager go? The prototype puts Previous / Page X of Y / Next under the By stakeholder table.                                                                                                                                                                                                                                                                                              | `Cap Table` (67:2)                                                                 | 2026-12-01 |        |
| 17  | Only the "By share class" tab of Cap Table is drawn, with the pie charts. By stakeholder, By issuance, Access and the bar-chart view aren't. Will they be designed?                                                                                                                                                                                                                                                                                                                  | `Cap Table` (67:2)                                                                 | 2026-12-01 |        |
| 18  | Cap Table controls that open something with no frame: the "As of" date picker, Export (format, and does it go to the top bar's Downloads?), the row actions menu, the table options menu and the "?" help popovers.                                                                                                                                                                                                                                                                  | `Cap Table` (67:239, 67:233, 67:405, 67:377, 67:351)                               | 2026-12-01 |        |
| 19  | Number formats differ by portal: investor frames show `2.035,00 €` (German style), issuer frames show `€9,850,600.00` (English style). Is the format per user locale, per club or per portal? The prototype uses the browser's locale for both (ties to plan question 16).                                                                                                                                                                                                           | `Portfolio-Portfolio`, `Cap Table`                                                 | 2026-12-01 |        |
| 20  | Eight frames are empty in every club section: only the shell is drawn. Investor: `Secondary Market-My Positions`, `-Order History`, `-Transfer History`. Issuer: `Investors`, `More-Advisory`, `More-Help & Support`, `More-Resources`, `Raise Funds`. Will they be designed? The plan has URL paging and filters for Investors, Order History and Transfer History, which needs their columns. Should issuer Help & Support reuse the investor `More-Help & Support` layout (57:2)? | 46:2, 48:2, 50:2, 93:427, 82:2, 83:2, 84:2, 81:2                                   | 2026-12-02 |        |
| 21  | History's Filters panel draws Event type, Status and Cash flow as menu buttons, but not their options. What are the Status and Cash flow values? Event type uses the two kinds the rows show (investment, distribution). Also: where does Recent end and Older begin? The prototype uses 30 days. Is the list paged?                                                                                                                                                                 | `More-History` (52:376, 52:182)                                                    | 2026-12-02 |        |
| 22  | Investor Move and Help & Support: where do the links go, and what opens? Move: Withdraw and Transfer (no overlay frames), Transfer accounts to FORZA, Send a wire transfer, Manage direct deposits, View your transfer limits, Add New Account. Help & Support: Help Center, Your support chats, Contact Support, and is Disclosures the Risk Disclosures page? What do a linked account row and a completed transfer row show? Only the section headings are drawn.                 | `More-Move` (55:2), `More-Help & Support` (57:2)                                   | 2026-12-02 |        |
| 23  | Settings (investor and issuer) draws only the Profile & identity section. Will Login & security, Accounts, Privacy & data, Investment preferences, Notifications (investor) and Club profile, Business verification, Team and permissions, Notifications (issuer) be designed? What do the "Request a … change" links and the preference buttons (language, currency, timeout, appearance) open?                                                                                     | `Account-Settings` (61:2), `Settings` (85:2)                                       | 2026-12-02 |        |
| 24  | Investor Documents draws only the empty state ("Documents will show up here."). What does a document row show? What do the Accounts and All time filters offer, and what do Generate document and Add document open? The category list is drawn as buttons; the prototype makes them `?category=` links because they change the list.                                                                                                                                                | `Account-Documents` (63:2)                                                         | 2026-12-02 |        |
| 25  | Issuer Dashboard: where do Verify accounts, Review distribution, Export holder list, Check cap table health and the four figure links (Amount raised, Distributed to date, Shares issued, Next distribution date) go? What does a Capital mix segment button do? Which task and recommendation kinds exist besides the two drawn?                                                                                                                                                    | `Dashboard` (65:2)                                                                 | 2026-12-02 |        |
| 26  | Securities toolbar and table controls with no frame: Filter, Sort by (options), Hide columns, Portfolio events ("New"), Manage securities, Export, the row actions menu, and the intro box's Learn More. Should a dismissed intro box stay dismissed across visits?                                                                                                                                                                                                                  | `Securities` (69:263–69:312, 69:437, 69:249)                                       | 2026-12-02 |        |
| 27  | Distributions: what do Request Wire Instructions, Open raise, Request distribution and the row actions menu open? None has a frame, and the first three are money flows. What's the icon in each row's first column, and does a row open a detail? The drawn table shows Active rows, so the prototype makes Active the default Capital activity tab even though History comes first.                                                                                                | `Distributions` (71:235, 71:338)                                                   | 2026-12-02 |        |
| 28  | Issuer `Settings` looks copied from investor Settings: Club profile is selected, but the panels are the investor's personal profile ("Core details used for your investor profile.", date of birth, tax residency), and the help card says "Get help with your investor portal." What should Club profile show? Is the person's own profile also reachable for issuers?                                                                                                              | `Settings` (85:2)                                                                  | 2026-12-02 |        |
| 29  | Issuer Documents (all seven frames): what do Manage documents, Create document and each row's View open? Are the Tax documents year tabs fixed or built from the documents that exist? Are the lists paged? Fact sheets has a single "All" tab: is a tab list needed there?                                                                                                                                                                                                          | `Documents-*` (73:2, 75:2–80:2)                                                    | 2026-12-02 |        |
| 30  | Financial reporting: what does a report open (there's no report frame), and what do the report actions menu, View all reports and Try it now do? The Featured tab isn't drawn. Does the search cover all reports or only the open tab?                                                                                                                                                                                                                                               | `Financial reporting (off-rail)` (72:2)                                            | 2026-12-02 |        |
| 31  | Profile menu: what do Shortcuts, Appearance and Language open (submenus, a dialog)? Does a click outside close it, and does it need a URL at all (see the overlay decision)? Should Profile go to the Account page?                                                                                                                                                                                                                                                                  | `Overlay-Profile menu` (170:578)                                                   | 2026-12-02 |        |
| 32  | Deposit: "Review deposit" suggests a review step that isn't drawn, so the prototype submits directly. What does the review step show? Which deposit methods are there (bank transfer, card), and is a bank deposit shown as pending in the wallet until it settles? What does the dialog show with no linked account?                                                                                                                                                                | `Overlay-Deposit` (167:2)                                                          | 2026-12-02 |        |
| 33  | Sign & Invest is titled "Step 02". What is step 1: the Invest page's inline form ("Review €15"), and should Review open this panel for a new pending investment? What state is an investment in after signing (signed but unfunded until the wire arrives?), and what happens on My Investments? The prototype moves it to Completed. What does Cancel on a pending row do?                                                                                                          | `Overlay-Investment Sign & Invest` (164:2), `Primary Market-My Investments` (42:2) | 2026-12-02 |        |

---

## Figma–API gaps

Screens that show data the current backend may not return. The backend is frozen during this work, so each gap becomes an issue in the main repo.

| Screen | Data needed | Notes | Issue |
| ------ | ----------- | ----- | ----- |
|        |             |       |       |

---

## Plan questions checklist

From `docs/prototype_plan.md` section 7. Tick each one when it has a decision entry or an open question.

- [x] 1. Routes ↔ Figma frames (route per frame or tabs)
- [x] 2. Public, app and role shell layout nesting
- [x] 3. One app layout or one layout group per role
- [x] 4. Shell component split
- [x] 5. Where nav config lives
- [x] 6. Rail collapse state
- [x] 7. Selected nav item
- [x] 8. Pinned and open groups
- [x] 9. Shared vs route-local components
- [x] 10. Tabs (URL or component state)
- [x] 11. Shared table
- [x] 12. Load functions for every page
- [x] 13. Skeletons, empty and error states
- [x] 14. Paging and filters in the URL
- [x] 15. Overlays
- [ ] 16. i18n now or later
- [ ] 17. Per-club branding

---

## Midpoint review (2026-12-01)

Two screens built end to end: investor Portfolio (five sections, chart range in the URL) and issuer Cap Table (tabs, filter and paging in the URL). The question is whether the route → `load` → stub → components pattern holds before it's copied to the other ~30 screens.

**Verdict: the structure holds. Go on to phase 6.** The team should confirm this before phase 6 starts. The midpoint rule only applies if the structure is wrong, and nothing below needs a structural change.

**What held**

- Neither screen needed a change to the shell, the layouts, `nav.ts` or the route tree.
- `+page.ts` returning un-awaited promises keeps the shell instant. Checked in headless Chrome: at 300 ms the shell and all section headings are drawn, with skeletons in the content; by 600 ms the data is in.
- `ui/Await` covered every section's loading and error state with no special cases. The stub mode was checked by forcing `error` and `empty`: every section showed its own error and Retry, and the shell stayed. Lists showed their empty states.
- URL state (`params.ts` plus `hrefWith()`) handled tabs, a date filter and paging. Links keep the other params, a tab or filter change drops `page`, and bad values (`?page=99`, `?view=nope`) fall back safely.
- Components that take resolved data were simple to write and have no data-fetching code to remove later.

**Problems to fix or watch**

1. **A param change reloads the whole page.** Changing `?range=` on Portfolio reruns its `load`, so every section shows its skeleton again, not only the chart. Cap Table is fine because only the open tab loads. For the main repo: keep showing the old values while new ones load, or split data that changes on its own from the rest.
2. **Figma gaps are the bottleneck, not code.** Two screens produced seven open questions (13–19), mostly controls that open something with no frame. Expect the same on the other screens. Placement-only answers are enough for the prototype.
3. **ESLint disagrees with `svelte-check`.** `bun run lint` reports 11 errors, `svelte-check` 0. `svelte/no-navigation-without-resolve` flags `hrefWith()` links: they're built from `page.url`, which is already resolved, but the rule can't see that. Typed lint also reads `Await` snippet parameters as `any`, while `svelte-check` infers them. Lint is optional here, but the main repo will need a decision: a wrapper the rule accepts, or a per-line disable.
4. **Number format differs by portal in Figma** (open question 19). Settle it with i18n (plan question 16) before more money columns get built.
5. **Not tested:** the stub mode dropdown, collapse and group buttons, and the as-of form were not clicked in a real browser (no browser automation in this session). The states they produce were checked by setting them directly.

**Before phase 6**

- Move `Pager` to `lib/components/ui` in its own commit when Investors needs it.
- Keep one commit per screen, with its `SCREENS.md` row and open questions.
