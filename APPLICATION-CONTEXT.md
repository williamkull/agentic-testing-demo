# Application Context — Agentic Testing Demo

Top-level index for the three Agentic QE loops defined in [`agentic-loops-QE.md`](./agentic-loops-QE.md). Every context resource a loop needs has a single, stable home listed here.

## Application summary

A Vite/React + Express/TypeScript web app that replicates the UI elements (Practice Form, Web Tables) and API endpoints (`GET /api/posts/:id`, `POST /api/posts`) referenced in [`scenarios.md`](./scenarios.md). The app is the **target under test**, not the product being sold. It is intentionally minimal, deterministic, and self-contained — no external dependencies, no database, no LLM wiring.

## How to run

```bash
nvm use
npm install
npm --prefix backend install
npm --prefix frontend install
npm run dev        # concurrent backend:4000 + frontend:5173, sequenced via wait-on
```

Health probe: `http://localhost:4000/api/health` → `{ status: "ok", version, uptimeMs }`.
Tests:        `npm test` (requires `npm run dev` running in another terminal).

## Substrate coverage

Every line from the schematic in `agentic-loops-QE.md` has an explicit home.

| Schematic item | Loop | Home |
|---|---|---|
| Requirements with AC | 1 | Confluence space `AGT` → *PRD* + Jira Stories `AGT-2..5` (Given/When/Then) |
| Requirements Analyzer input | 1 | Same Confluence PRD + Jira Story ACs |
| Code | 1, 3 | This repo (GitHub: `<owner>/agentic-testing-demo`) |
| Data Model | 1 | [`docs/DATA-MODEL.md`](./docs/DATA-MODEL.md) + [`backend/src/models/`](./backend/src/models) |
| API Spec | 1 | [`backend/openapi.yaml`](./backend/openapi.yaml) (OpenAPI 3.1) |
| UI Scanner surface | 1 | [`docs/SELECTORS.md`](./docs/SELECTORS.md) + `data-testid` on every interactive element |
| Environment | 2 | [`.env.example`](./.env.example), [`README.md`](./README.md), single `npm run dev` |
| Test Readiness probe | 2 | `GET /api/health` |
| Playwright Automation | 2 | [`tests/playwright.config.ts`](./tests/playwright.config.ts) + [`tests/smoke.spec.ts`](./tests/smoke.spec.ts) |
| Self-Healing surface | 2 | Stable `data-testid` attributes documented in `docs/SELECTORS.md` |
| Defect channel | 3 | Jira project `AGT` → Bug issue type |
| Log | 3 | Backend `pino` JSON on stdout + `x-request-id` header, see [`backend/src/logger.ts`](./backend/src/logger.ts) and [`backend/src/middleware/requestId.ts`](./backend/src/middleware/requestId.ts) |
| Code (for fix) | 3 | Same GitHub repo |
| PR target | 3 | GitHub public repo `<owner>/agentic-testing-demo` (PAT in `GITHUB_TOKEN`) |
| Dashboards | all | Confluence space `AGT` → *Dashboards* page (Jira JQL panels) |

## External resources

| Resource | Key / URL |
|---|---|
| Jira project | `AGT` (Scrum, Software, Company-managed) |
| Confluence space | `AGT` (Software project template) |
| GitHub repo | `https://github.com/<owner>/agentic-testing-demo` |
| GitHub for Jira app | Installed on the Atlassian site; connects PR titles `AGT-NN …` to Jira issues |

## Environment variables

See [`.env.example`](./.env.example). Required for external-loop operation:

* `PORT`, `LOG_LEVEL`, `NODE_ENV` — backend runtime
* `VITE_API_BASE` — frontend API prefix (default `/api`)
* `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN`, `JIRA_PROJECT_KEY` — Loops 1/2/3
* `CONFLUENCE_SPACE_KEY` — Loop 1
* `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO` — Loop 3 PR writeback

## Seeded defects

Two defects are introduced intentionally:

1. **Bug A — pre-existing** (on `main` via `demo-baseline` tag): `POST /api/posts` responds with `200` instead of `201`. Lives in [`backend/src/routes/posts.ts`](./backend/src/routes/posts.ts). Planted directly in the `demo-baseline` commit so the starting demo state already contains a latent defect for Loop 2 to catch.
2. **Bug B — regression on the feature branch**: when `scripts/plant-bugs.sh` runs, it opens feature branch `feature/AGT-5-age-validation` which adds a genuine Age field to the Practice Form and, in the process, refactors validation into a centralized `validate()` helper that inadvertently drops the Mobile-required rule. Bug B only manifests after the PR merges into `main`.

## Not in scope for this repo

* Implementing any of loops `1.1`–`3.5` from `agentic-loops-QE.md` — those live in a separate solution that runs against this repo on demo day.
* LLM or agent wiring of any kind.
* Authentication, RBAC, session management.
* A real database (all state is in-memory + JSON seed).
* CI/CD pipelines beyond what the demo scripts need.
* Production deployment, containers, cloud infra.
