# Screens

One row per Figma frame. Build the list from Figma with the Figma MCP (file `mZUjPW1Wf8yVh8LECFAk6E`, "GEC-Frontend-Final"). The prototype is done when every row is `placed` or `skipped`.

**Status:** `todo` · `in progress` · `placed` · `skipped` (give the reason in Notes)

**Club sections.** Each Figma page has three sections, one per club, with the same frames in the same order. They differ only in branding (see plan question 17). Node IDs below come from the **first** section on each page (Investor `99:2`, Issuer `99:7193`). The other sections are Investor `99:3`, `99:3598` and Issuer `99:7194`, `99:11469`.

**Route rule** (see "Routes map to Figma frames" in `docs/DECISIONS.md`): one route per screen frame, tab lists inside a frame are tabs in that route, and `Overlay-*` frames aren't routes.

## Investor Portal (Figma page `0:1`)

| Figma frame                         | Node ID | Route                                         | Status  | Notes                                                                                                                                                                    |
| ----------------------------------- | ------- | --------------------------------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Portfolio-Portfolio`               | `40:2`  | `/investor/portfolio`                         | placed  | Section and page share a name: one segment. Five sections, each loads on its own. Chart range in the URL (`?range=`). Open questions 13–15                               |
| `Primary Market-My Investments`     | `42:2`  | `/investor/primary-market/my-investments`     | placed  | Summary, Pending Investments and Completed load on their own. Complete and Cancel placed, not wired (phase 7, open question 7)                                           |
| `Primary Market-Invest`             | `44:2`  | `/investor/primary-market/invest`             | placed  | Offerings table, Wallet, How it works, disclosures. The expanded row (`Overlay-Invest offering dropdown`) is `?offering=`                                                |
| `Secondary Market-My Positions`     | `46:2`  | `/investor/secondary-market/my-positions`     | skipped | Frame is empty in Figma (shell only), open question 20. Placeholder route only                                                                                           |
| `Secondary Market-Order History`    | `48:2`  | `/investor/secondary-market/order-history`    | skipped | Frame is empty in Figma (shell only), open question 20. URL paging (`?page=`) wired over placeholder rows with the shared `Pager`; columns and filters wait for a design |
| `Secondary Market-Transfer History` | `50:2`  | `/investor/secondary-market/transfer-history` | skipped | Frame is empty in Figma (shell only), open question 20. URL paging (`?page=`) wired over placeholder rows with the shared `Pager`; columns and filters wait for a design |
| `More-History`                      | `52:2`  | `/investor/history`                           | placed  | "More" is a sidebar group, not a URL segment. Filters panel is a GET form (`?q=`, `?type=`). Recent / Older grouping in `group.ts`. Open question 21                     |
| `More-Move`                         | `55:2`  | `/investor/move`                              | placed  | Static: no data drawn. Deposit wired in phase 7. Undrawn link targets are `#not-designed`. Open question 22                                                              |
| `More-Help & Support`               | `57:2`  | `/investor/help`                              | placed  | Static: no `+page.ts`. Undrawn link targets are `#not-designed`. Open question 22                                                                                        |
| `Account-Account`                   | `59:2`  | `/investor/account`                           | placed  | Static "Coming next" notice, as drawn. Not in the sidebar. Reached from Profile menu                                                                                     |
| `Account-Settings`                  | `61:2`  | `/investor/account/settings`                  | placed  | Not in the sidebar. Reached from Profile menu. Section nav is `?section=`; only Profile & identity is drawn. Open question 23                                            |
| `Account-Documents`                 | `63:2`  | `/investor/account/documents`                 | placed  | Not in the sidebar. Reached from Profile menu. Categories are `?category=` links (drawn as buttons). Only the empty state is drawn. Open question 24                     |

## Issuer Portal (Figma page `2:2`)

| Figma frame                      | Node ID  | Route                               | Status  | Notes                                                                                                                                                                                                 |
| -------------------------------- | -------- | ----------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Dashboard`                      | `65:2`   | `/issuer/dashboard`                 | placed  | Tasks, Snapshot, Recommendations, key figures load on their own. Greeting name is a placeholder like the sidebar account button. Undrawn link targets are `#not-designed`. Open question 25           |
| `Cap Table`                      | `67:2`   | `/issuer/cap-table`                 | placed  | Tabs in `?view=`: By share class (drawn), By stakeholder, By issuance, Access (not drawn). `?as-of=` filter, `?page=` paging on By stakeholder. Open questions 16–18                                  |
| `Securities`                     | `69:2`   | `/issuer/securities`                | placed  | `?as-of=` (shared `AsOfFilter`) and `?q=` search. Names link to the detail. Intro box dismiss is local state. Open question 26                                                                        |
| `Securities-Detail`              | `172:4`  | `/issuer/securities/[id]`           | placed  | Sub-nav is `?section=`; only Overview is drawn (open question 4). `load` awaits the security and 404s inside the shell; the six Overview sections load on their own. Chart view toggle is local state |
| `Investors`                      | `93:427` | `/issuer/investors`                 | skipped | Frame is empty in Figma (shell only), open question 20. URL paging (`?page=`) wired over placeholder rows with the shared `Pager`; columns and filters wait for a design                              |
| `Distributions`                  | `71:2`   | `/issuer/distributions`             | placed  | Two tab lists, two params: `?offering=` (both sections) and `?activity=` (the list). Each tab link keeps the other param. Tab counts come with the list. Open question 27                             |
| `More-Advisory`                  | `82:2`   | `/issuer/advisory`                  | skipped | Frame is empty in Figma (shell only), open question 20. Placeholder route only. "More" is a rail group, not a URL segment                                                                             |
| `More-Help & Support`            | `83:2`   | `/issuer/help`                      | skipped | Frame is empty in Figma (shell only), open question 20. Placeholder route only                                                                                                                        |
| `More-Resources`                 | `84:2`   | `/issuer/resources`                 | skipped | Frame is empty in Figma (shell only), open question 20. Placeholder route only                                                                                                                        |
| `Settings`                       | `85:2`   | `/issuer/settings`                  | placed  | Not in the rail (open question 2). Built from the shared Settings pieces; sections are `?section=`. Club profile shows the investor profile panels as drawn (open question 28)                        |
| `Documents-Statements`           | `73:2`   | `/issuer/documents/statements`      | placed  | Tabs: statement categories in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Not in the rail. Open question 2. Open question 29                                  |
| `Documents-Agreements`           | `75:2`   | `/issuer/documents/agreements`      | placed  | Tabs: agreement status in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Open question 29                                                                        |
| `Documents-Financials`           | `76:2`   | `/issuer/documents/financials`      | placed  | Tabs: financial document types in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Open question 29                                                                |
| `Documents-Notices`              | `77:2`   | `/issuer/documents/notices`         | placed  | Tabs: notice types in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Open question 29                                                                            |
| `Documents-Reports & Letters`    | `78:2`   | `/issuer/documents/reports-letters` | placed  | Tabs: report categories in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Open question 29                                                                       |
| `Documents-Fact sheets`          | `79:2`   | `/issuer/documents/fact-sheets`     | placed  | Tabs: fact sheet categories in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Open question 29                                                                   |
| `Documents-Tax documents`        | `80:2`   | `/issuer/documents/tax-documents`   | placed  | Tabs: tax years in `?tab=`, search in `?q=`. One route for all seven: `documents/[kind=documentKind]`. Open question 29                                                                               |
| `Raise Funds`                    | `81:2`   | `/issuer/raise-funds`               | skipped | Frame is empty in Figma (shell only), open question 20. Placeholder route only. Not in the rail. Open question 2                                                                                      |
| `Financial reporting (off-rail)` | `72:2`   | `/issuer/financial-reporting`       | placed  | Off-rail by design. Entry point unknown, open question 3. Report lists tabs in `?tab=` (only All Reports drawn), search in `?q=`. Open question 30                                                    |

## Public (no Figma page yet)

No designs (open question 1). Bare placeholders only.

| Figma frame | Node ID | Route      | Status | Notes                             |
| ----------- | ------- | ---------- | ------ | --------------------------------- |
| none        | none    | `/`        | placed | Landing. Prerendered              |
| none        | none    | `/login`   | placed | One "Continue" link to the portal |
| none        | none    | `/terms`   | placed |                                   |
| none        | none    | `/privacy` | placed |                                   |
| none        | none    | `/risk`    | placed |                                   |

## Overlays

Overlay frames sit on the Investor page only. The issuer has no overlay frames.

| Figma frame                        | Node ID | Opened from                                               | URL state                              | Status | Notes                                                                                                                                   |
| ---------------------------------- | ------- | --------------------------------------------------------- | -------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `Overlay-Profile menu` (investor)  | `170:4` | Investor sidebar account button                           | `?overlay=profile-menu`                | placed | Items: Profile, Settings, Documents, Shortcuts, Appearance, Language, Log out. Rendered by `investor/+layout.svelte`. Open question 31  |
| Profile menu (issuer)              | none    | Issuer rail account button                                |                                        | todo   | No Figma frame. Open question 5                                                                                                         |
| `Overlay-Deposit`                  | `167:2` | Wallet "Add funds" (Portfolio, Invest) and Move "Deposit" | `?overlay=deposit`                     | placed | Modal dialog in `investor/+layout.svelte`. Money action: pending state, wallet refreshes before it closes. Open questions 7, 32         |
| `Overlay-Investment Sign & Invest` | `164:2` | My Investments "Complete" on a pending row                | `?overlay=sign-invest&investment=<id>` | placed | "Step 02" of a flow whose step 1 isn't drawn. Money action like Deposit; on success the row moves out of Pending. Open questions 7, 33  |
| `Overlay-Invest offering dropdown` | `174:4` | `Primary Market-Invest`, any offering row                 | `?offering=<id>`                       | placed | Not an overlay: the frame draws the Offerings row expanded in place, with details and an inline invest form. Review not wired (phase 7) |

## Shell components

The Figma file has no `Shell/*` components (no components or instances at all). Every frame draws the shell as plain layers. The code components are taken from these layer names.

| Figma layer (in every frame)       | Code component         | Status | Notes                                                                                                                       |
| ---------------------------------- | ---------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- |
| `Body` (whole frame)               | `shell/Screen.svelte`  | placed | Stands in for `Shell/Screen`. Grid with `sidebar`, `topbar`, `footer` snippets and the content as `children`. Owns `<main>` |
| `Header`                           | `shell/Topbar.svelte`  | placed | Stands in for `Shell/Topbar`. Search, Tasks, Downloads, Notifications. Same in both portals. Tasks dropdown has no frame    |
| `Footer - Footer`                  | `shell/Footer.svelte`  | placed | Stands in for `Shell/Footer`. Platform credit and links to Terms, Privacy, Risk Disclosures. Same in both portals           |
| `Navigation - Issuer navigation`   | `shell/Sidebar.svelte` | placed | Stands in for `Shell/Issuer rail`. Same component as the investor sidebar; items from `navFor('issuer')`                    |
| `Navigation - Investor navigation` | `shell/Sidebar.svelte` | placed | Stands in for `Shell/Investor sidebar`. Items from `navFor('investor')`                                                     |

The node IDs this file used to list (`2369:8123`, `2276:7913`, from `docs/figma-design-file.md` in the main repo) don't exist in `GEC-Frontend-Final`.
