# UI Selector Convention

Every interactive element in the frontend exposes a stable `data-testid`. Loop 2's Playwright-based Test Runner and Self-Healing surface rely on this being exhaustive and convention-driven.

## Naming

```
data-testid="<page-prefix>-<element>"
```

## Page prefixes

| Prefix | Where |
|---|---|
| `nav-` | Top navigation (`App.tsx`) |
| `home-` | Landing page (`pages/Home.tsx`) |
| `pf-` | Practice Form (`pages/PracticeForm.tsx`) |
| `wt-` | Web Tables (`pages/WebTables.tsx`) |

## Rules

1. **Every** interactive element (`input`, `button`, `a`, `select`, `textarea`, checkbox, radio, modal container, modal close button) gets a stable testid.
2. Testids **never** contain dynamic content. The one exception is a `-<id>` suffix for per-row references (e.g., `wt-row-42`, `wt-edit-42`).
3. Testids **never** reflect styling or position (no `pf-button-right`).
4. Error messages associated with a field get a testid of the form `pf-error-<field>` or `wt-form-errors`.
5. Modal containers use `<page>-modal` and their close buttons use `<page>-modal-close`.

## Inventory

### Practice Form (`pf-`)

| Field / Element | testid |
|---|---|
| First Name | `pf-first-name` |
| Last Name | `pf-last-name` |
| Email | `pf-email` |
| Gender radios | `pf-gender-male`, `pf-gender-female`, `pf-gender-other` |
| Mobile | `pf-mobile` |
| Date of Birth (text) | `pf-dob` |
| Subjects (multi-entry input) | `pf-subjects` |
| Subjects list | `pf-subjects-list`, per chip `pf-subject-<name>` |
| Hobbies | `pf-hobby-sports`, `pf-hobby-reading`, `pf-hobby-music` |
| Picture file input | `pf-picture`, filename label `pf-picture-name` |
| Address | `pf-address` |
| State / City | `pf-state`, `pf-city` |
| Submit | `pf-submit` |
| Confirmation modal | `pf-modal`, close `pf-modal-close` |
| Modal rows | `pf-modal-row-<label>` |
| Inline errors | `pf-error-<field>` |

### Web Tables (`wt-`)

| Element | testid |
|---|---|
| Add button | `wt-add` |
| Search input | `wt-search` |
| Table body | `wt-table` |
| Per-row | `wt-row-<id>` |
| Per-row edit | `wt-edit-<id>` |
| Per-row delete | `wt-delete-<id>` |
| Registration form | `wt-form`, close `wt-form-close` |
| Form fields | `wt-form-firstName`, `wt-form-lastName`, `wt-form-email`, `wt-form-age`, `wt-form-salary`, `wt-form-department` |
| Form submit | `wt-form-submit` |
| Form error list | `wt-form-errors` |
| Empty state | `wt-empty` |

### Navigation + Home

| Element | testid |
|---|---|
| Home brand link | `nav-home` |
| Practice Form nav link | `nav-practice-form` |
| Web Tables nav link | `nav-web-tables` |
| Home card → Practice Form | `home-link-practice-form` |
| Home card → Web Tables | `home-link-web-tables` |
