# Agentic Testing Demo

A small, self-contained web application — Vite/React frontend + Express/TypeScript backend — built as the target-under-test for the Agentic QE loops described in [`agentic-loops-QE.md`](./agentic-loops-QE.md). It is **not** the product being sold; it is a deterministic substrate the loops can read scenarios, plan, execute, and report against.

## Quickstart

Prerequisites: Node **20 LTS** (`.nvmrc` pins this), `npm`, and `gh` CLI if you plan to run the demo scripts.

```bash
nvm use          # pick up Node 20
cp .env.example .env     # fill in real tokens only if you'll exercise external loops
npm install              # root dev tools (concurrently, wait-on, playwright)
npm --prefix backend install
npm --prefix frontend install
npm run dev              # starts api + web, sequenced via wait-on
```

* Backend:  http://localhost:4000
* Frontend: http://localhost:5173
* Health:   http://localhost:4000/api/health

## Tests

Playwright lives under `tests/`. The config intentionally does **not** auto-start the dev server — run `npm run dev` in another terminal first.

```bash
npm test
# or:
npx playwright test --config tests/playwright.config.ts
```

## Demo scripts

```bash
bash scripts/plant-bugs.sh    # create feature branch, push, open PR with the regression
bash scripts/reset-demo.sh    # close PR, delete branch, restore clean state
```

## Where to go next

* [`APPLICATION-CONTEXT.md`](./APPLICATION-CONTEXT.md) — loop-by-loop map of every context resource.
* [`scenarios.md`](./scenarios.md) — canonical natural-language test scenarios.
* [`docs/SELECTORS.md`](./docs/SELECTORS.md) — `data-testid` convention for the UI.
* [`docs/DATA-MODEL.md`](./docs/DATA-MODEL.md) — typed schemas + mirrored JSON shape.
* [`backend/openapi.yaml`](./backend/openapi.yaml) — OpenAPI 3.1 spec for the API.
