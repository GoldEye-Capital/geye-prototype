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

---

## Open questions (need a design answer)

| #   | Question                                                                                                                                                       | Figma frame                                   | Asked      | Answer |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ---------- | ------ |
| 1   | Figma has no Public page. Where will the landing, login and legal page designs come from, and when? Until then the prototype builds them as bare placeholders. | none (no Public page in `GEC-Frontend-Final`) | 2026-11-30 |        |

---

## Figma–API gaps

Screens that show data the current backend may not return. The backend is frozen during this work, so each gap becomes an issue in the main repo.

| Screen | Data needed | Notes | Issue |
| ------ | ----------- | ----- | ----- |
|        |             |       |       |

---

## Plan questions checklist

From `docs/prototype_plan.md` section 7. Tick each one when it has a decision entry or an open question.

- [ ] 1. Routes ↔ Figma frames (route per frame or tabs)
- [ ] 2. Public, app and role shell layout nesting
- [ ] 3. One app layout or one layout group per role
- [ ] 4. Shell component split
- [ ] 5. Where nav config lives
- [ ] 6. Rail collapse state
- [ ] 7. Selected nav item
- [ ] 8. Pinned and open groups
- [ ] 9. Shared vs route-local components
- [ ] 10. Tabs (URL or component state)
- [ ] 11. Shared table
- [ ] 12. Load functions for every page
- [ ] 13. Skeletons, empty and error states
- [ ] 14. Paging and filters in the URL
- [ ] 15. Overlays
- [ ] 16. i18n now or later
- [ ] 17. Per-club branding
