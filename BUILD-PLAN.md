# Agentic Testing Demo — Build Plan

> Detailed, executable plan for building the application-under-test and all substrate required by the three QE loops defined in [`agentic-loops-QE.md`](./agentic-loops-QE.md). This document is the single source of truth for the build; a future session should be able to execute it end-to-end without asking follow-up questions.
>
> **External-scope note:** the agentic QE loops themselves (API Scanner, Test Case Generator, Test Runner, Defect Reporter, Code Fix, Pull Request, etc.) live in a separate solution outside this repository. This repo provides only (a) the application under test and (b) the context substrate the external loops consume (Confluence pages, Jira content, OpenAPI spec, data models, logs, selectors, Playwright scaffold, GitHub PR target). The demo choreography assumes the external loop solution is available to operate against this repo on demo day.

## 1. Goal

Deliver a small, self-contained, fully-working web application (UI + API) with every piece of context the three Agentic QE loops need to operate:

1. **Test Build Loop** — must find Requirements w/ AC, Code, Data Model, API Spec, and a UI Scanner surface.
2. **Test Run Loop** — must find Environment context, a Playwright scaffold, and a Self-Healing-friendly DOM.
3. **Defect → Pull Request Loop** — must find Defects, Logs, Code, and a Git host for PR writeback.

The app itself must be genuinely working on baseline `main` so the demo starts from a green state. Bugs are introduced via a `plant-bugs` script, with one of them simulated as a regression from a new feature that lives on a pre-opened GitHub PR.

## 2. Scope

### In scope
- Frontend application (Vite + React + TypeScript + Tailwind)
- Backend API (Express + TypeScript + pino structured logging)
- OpenAPI 3.1 spec, TypeScript data models, selector convention doc
- `APPLICATION-CONTEXT.md` top-level index
- Playwright scaffold with one passing smoke test
- Plant-bugs and reset-demo scripts
- Git repo on GitHub (public), with baseline tag and pre-opened feature PR
- Jira project `AGT` content: Epic + 4 Stories with Given/When/Then ACs
- Confluence space `AGT` content: PRD, Architecture, Test Strategy, Dashboards pages

### Out of scope
- The loop agents themselves (any of `1.1`–`3.5` in `agentic-loops-QE.md`)
- Any LLM / AI wiring
- Authentication / SSO
- Persistent database (in-memory + JSON seed file is sufficient)
- CI/CD pipelines
- Production deployment, containers, infra

## 3. Locked Decisions

| Area | Decision |
|---|---|
| Front-end stack | Vite + React 18 + TypeScript + Tailwind CSS |
| Back-end stack | Node 20+ + Express 4 + TypeScript |
| Root orchestration | `concurrently` — single `npm run dev` from repo root brings up both services |
| Front-end port | `5173` (Vite default) |
| Back-end port | `4000` |
| Vite proxy | `/api/*` → `http://localhost:4000` |
| Logging | `pino` JSON to stdout + request-id middleware |
| API spec | `backend/openapi.yaml` (OpenAPI 3.1), hand-authored |
| Data model | TypeScript types in `backend/src/models/` mirrored as `docs/DATA-MODEL.md` (JSON Schema excerpt) |
| UI selectors | `data-testid` on every interactive element; convention documented in `docs/SELECTORS.md` |
| Health check | `GET /api/health` returns `{ status: "ok", version, uptimeMs }` |
| Playwright | Config + `tests/` folder committed, one passing smoke test, remainder left empty for Loop 1 to populate |
| Git host | GitHub, public repo |
| Jira project | `AGT`, company-managed Software, Scrum template |
| Test management | Native Jira only — Epic + Stories with AC; no pre-authored Test Cases (Loop 1 writes them); no Xray |
| Confluence space | `AGT`, Software-project template |
| Docs home | Confluence-only for PRD / Architecture / Test Strategy. No duplicate `.md` in repo. |
| Seeded defects | Two: Bug A (API POST returns 200 not 201) on `main`, Bug B (Practice Form accepts empty mobile as regression from `AGT-5` feature) on feature branch |
| Demo choreography | Feature PR pre-opened before session, merged live during demo |

## 4. Target Repository Layout

```
agentic-testing-demo/
├── CLAUDE.md                          # exists — project context
├── scenarios.md                       # exists — natural-language test scenarios
├── agentic-loops-QE.md                # exists — loop schematic
├── BUILD-PLAN.md                      # this file
├── APPLICATION-CONTEXT.md             # NEW — top-level loop entrypoint index
├── README.md                          # NEW — single-command start, selector pointer, health URL
├── .env.example                       # NEW — every env var the loops will need
├── .gitignore                         # NEW
├── package.json                       # NEW — root, concurrently + workspace scripts
├── tsconfig.base.json                 # NEW — shared TS config
│
├── docs/
│   ├── SELECTORS.md                   # NEW — data-testid naming convention
│   └── DATA-MODEL.md                  # NEW — JSON-schema mirror of backend types
│
├── frontend/
│   ├── package.json
│   ├── vite.config.ts                 # proxy /api → :4000
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── postcss.config.js
│   ├── index.html
│   └── src/
│       ├── main.tsx
│       ├── App.tsx                    # router + nav
│       ├── index.css                  # tailwind
│       ├── pages/
│       │   ├── Home.tsx
│       │   ├── PracticeForm.tsx       # 12 fields; data-testid on each
│       │   └── WebTables.tsx          # add/edit/delete/search with data-testid
│       ├── components/
│       │   ├── Modal.tsx
│       │   └── DependentStateCity.tsx # state → city cascade
│       └── lib/
│           └── api.ts                 # fetch wrapper calling /api/*
│
├── backend/
│   ├── package.json
│   ├── tsconfig.json
│   ├── openapi.yaml                   # OpenAPI 3.1 spec — Loop 1 API Scanner input
│   └── src/
│       ├── index.ts                   # Express bootstrap on :4000
│       ├── logger.ts                  # pino JSON
│       ├── middleware/
│       │   ├── requestId.ts           # attach req.id, add to logs
│       │   └── errorHandler.ts        # structured error log + JSON response
│       ├── routes/
│       │   ├── health.ts              # GET /api/health
│       │   ├── posts.ts               # GET /api/posts/:id, POST /api/posts
│       │   └── tables.ts              # (optional) backend for Web Tables, or keep UI-local
│       ├── models/
│       │   ├── post.ts                # Post type + Zod schema
│       │   ├── formSubmission.ts      # FormSubmission type
│       │   └── tableRow.ts            # TableRow type
│       └── data/
│           └── seed.json              # deterministic posts seed (IDs 1–100)
│
├── tests/
│   ├── playwright.config.ts           # Loop 2 entrypoint
│   ├── smoke.spec.ts                  # ONE passing test — proves runner wired
│   └── README.md                      # "Loop 1 writes generated tests here"
│
└── scripts/
    ├── plant-bugs.sh                  # NEW — sets up the demo bug state
    └── reset-demo.sh                  # NEW — restores clean demo-ready state
```

## 5. External Resources to Provision

Before or during BUILD these must exist. None require paid plans.

| Resource | Action | Produces |
|---|---|---|
| Atlassian Cloud free site | Should already exist | Jira + Confluence at `<site>.atlassian.net` |
| Jira project `AGT` | Create: *Software → Scrum (Company-managed)*, key `AGT` | Jira project for issues |
| Confluence space `AGT` | Create: *Software project* template, space key `AGT` | Space for PRD / Architecture / Test Strategy / Dashboards |
| **GitHub for Jira app** | Install from Atlassian Marketplace on the site; then connect GitHub org in Jira settings | Smart Commits auto-link `AGT-NN` in PR titles to Jira issues (Development panel shows linked PR) |
| GitHub account | Should already exist | Git host |
| GitHub repo `agentic-testing-demo` | Create: public | Git remote |
| GitHub PAT | Create via Settings → Developer settings → PAT (classic or fine-grained), scopes: `repo`, `workflow` | `GITHUB_TOKEN` env var for Loop 3 |
| Jira API token | Create at `id.atlassian.com/manage-profile/security/api-tokens` | `JIRA_API_TOKEN` env var for Loops 1/2/3 |
| Confluence API token | Reuses Jira API token (same Atlassian token) | `CONFLUENCE_API_TOKEN` env var |

All tokens land in `.env` (gitignored). `.env.example` documents the variable names only.

### Prerequisite verification checklist

Before BUILD begins, verify these or BUILD will hit a wall:

- [ ] **GitHub for Jira app is installed** on the Atlassian site. Open any Jira issue → Development panel should offer "Connect GitHub". If Marketplace install is blocked by org policy, the fallback is to paste PR URLs manually into issue comments (money shot degrades — acknowledge explicitly).
- [ ] **GitHub org is connected** to the Jira site via the app's settings page. Without this, Smart Commits in PR titles do not auto-link.
- [ ] **`gh` CLI is authenticated** via `gh auth status` on the machine that will run the demo scripts.
- [ ] **Jira project `AGT` and Confluence space `AGT` exist** and are accessible from the API token.

### Known free-tier constraints

- **Atlassian Cloud Free rate limit**: ~1000 API requests per hour per token across Jira + Confluence. Loop 1's Test Case Generator and Loop 2's Defect Reporter must back off if they approach this. Not plan-blocking, but the external loop implementers should know.
- **GitHub API rate limit**: 5000 authenticated requests/hour — comfortable for Loop 3.
- **Atlassian Cloud Free user seats**: up to 10 — only William + any loop service account is needed; comfortable.

## 6. Build Phases

Each phase is independently verifiable. Execute in order — phases have explicit dependencies.

### Phase 1 — Repo Scaffold
**Goal:** initialized repo with root tooling. `npm install` succeeds.
**Depends on:** nothing.
**Files:** `package.json`, `tsconfig.base.json`, `.gitignore`, `.env.example`, `README.md` (stub), `.nvmrc`
**Steps:**
1. `cd /home/william/Development/Agentic-testing`
2. `.nvmrc`: single line `20` (pin Node 20 LTS so second-session agents use the same version)
3. Author root `package.json` with scripts (note `wait-on` sequencing frontend behind backend health so there is no cold-start race):
   ```json
   {
     "name": "agentic-testing-demo",
     "private": true,
     "scripts": {
       "dev": "concurrently -k -n api,web -c blue,magenta \"npm:dev:api\" \"npm run dev:web:wait\"",
       "dev:api": "npm --prefix backend run dev",
       "dev:web": "npm --prefix frontend run dev",
       "dev:web:wait": "wait-on -t 60000 http://localhost:4000/api/health && npm run dev:web",
       "build": "npm --prefix backend run build && npm --prefix frontend run build",
       "test": "npx playwright test",
       "plant:bugs": "bash scripts/plant-bugs.sh",
       "reset:demo": "bash scripts/reset-demo.sh"
     },
     "devDependencies": {
       "concurrently": "^9.0.0",
       "wait-on": "^7.2.0"
     }
   }
   ```
4. `.gitignore`: `node_modules`, `dist`, `.env`, `playwright-report`, `test-results`, `*.log`
5. **Commit `package-lock.json` after first install** (all three: root, backend, frontend) — required for deterministic cold-starts by second-session agents.
6. `.env.example`:
   ```
   # Backend
   PORT=4000
   LOG_LEVEL=info

   # Frontend
   VITE_API_BASE=/api

   # Jira / Confluence (Atlassian Cloud)
   JIRA_BASE_URL=https://<site>.atlassian.net
   JIRA_EMAIL=<you@example.com>
   JIRA_API_TOKEN=<token>
   JIRA_PROJECT_KEY=AGT
   CONFLUENCE_SPACE_KEY=AGT

   # GitHub (for Loop 3 PR writeback)
   GITHUB_TOKEN=<pat>
   GITHUB_OWNER=<your-github-username>
   GITHUB_REPO=agentic-testing-demo
   ```
**Acceptance criteria:**
- `npm install` at repo root succeeds
- `npm run dev` fails with a clear "no frontend/backend yet" error (expected until P2/P5)

### Phase 2 — Backend Skeleton
**Goal:** Express server on `:4000` with pino logger, request-id middleware, health endpoint.
**Depends on:** P1.
**Files:** everything under `backend/` except `routes/posts.ts` and `routes/tables.ts`.
**Steps:**
1. `cd backend && npm init -y`
2. Install: `express pino pino-http nanoid zod` (runtime) and `@types/express @types/node typescript tsx pino-pretty` (dev). `pino-pretty` is used only in dev mode for a readable on-screen log format during the demo.
3. Author `tsconfig.json` extending `../tsconfig.base.json` with `outDir: dist`, `rootDir: src`
4. Add scripts: `"dev": "tsx watch src/index.ts"`, `"build": "tsc"`, `"start": "node dist/index.js"`
5. `src/logger.ts`: export a `pino` logger with `level: process.env.LOG_LEVEL ?? 'info'`. **When `NODE_ENV !== 'production'`, pipe through `pino-pretty` transport** (`transport: { target: 'pino-pretty', options: { colorize: true, translateTime: 'HH:MM:ss.l', ignore: 'pid,hostname' } }`). In production, emit structured JSON to stdout. Loop 3's Log Analyzer parses the JSON form; the pretty form is only for humans during the demo.
6. `src/middleware/requestId.ts`: attach `req.id = nanoid(10)`, emit on response header `x-request-id`
7. `src/middleware/errorHandler.ts`: catch errors, log with `req.id`, return `{error, requestId}` JSON
8. `src/routes/health.ts`:
   ```ts
   router.get('/health', (_req, res) => {
     res.json({
       status: 'ok',
       version: process.env.npm_package_version ?? '0.0.0',
       uptimeMs: Math.round(process.uptime() * 1000)
     });
   });
   ```
9. `src/index.ts`: wire `pino-http`, requestId, `/api/health`, error handler; listen on `process.env.PORT ?? 4000`
**Acceptance criteria:**
- `npm --prefix backend run dev` starts and stays up
- `curl http://localhost:4000/api/health` returns `200` with `{status, version, uptimeMs}`
- Every request prints a pino JSON line including `req.id`, `method`, `url`, `statusCode`

### Phase 3 — Backend Data Models
**Goal:** typed models and deterministic seed.
**Depends on:** P2.
**Files:** `backend/src/models/*.ts`, `backend/data/seed.json`, `docs/DATA-MODEL.md`
**Steps:**
1. `models/post.ts`: Zod schema for `{ userId: number, id: number, title: string, body: string }`; export inferred TS type
2. `models/formSubmission.ts`: Zod schema for the Practice Form payload (firstName, lastName, email, gender, mobile, dob, subjects, hobbies, filename?, address, state, city)
3. `models/tableRow.ts`: Zod schema for `{ id, firstName, lastName, email, age, salary, department }`
4. `data/seed.json`: 100 Post records — deterministic, predictable (title = `"Post #<id>"`, body = `"Content for post <id>"`, userId = `((id-1) % 10) + 1`)
5. `docs/DATA-MODEL.md`: human-readable table of every field + type + constraint, plus a one-paragraph "how Loop 1 uses this"
**Acceptance criteria:**
- Importing models compiles cleanly
- `seed.json` parses and every entry validates against the Zod schema
- `docs/DATA-MODEL.md` lists every field in every model

### Phase 4 — Posts API
**Goal:** `GET /api/posts/:id` and `POST /api/posts` matching `scenarios.md` exactly.
**Depends on:** P3.
**Files:** `backend/src/routes/posts.ts`; update `backend/src/index.ts` to mount
**Steps:**
1. `GET /api/posts/:id` → lookup in seed, return `200 + Post` or `404` if not found
2. `POST /api/posts` → validate body with Zod (`title`, `body`, `userId`), reject with `400` on invalid, otherwise respond `201 Created` with `{ ...body, id: nextId() }` where `nextId()` is an in-memory counter starting at 101
3. Every handler logs with `req.id`, the route, and the result
**Acceptance criteria:**
- `curl localhost:4000/api/posts/1` → `200` JSON with `userId, id:1, title, body`
- `curl -X POST -H "Content-Type: application/json" -d '{"title":"a","body":"b","userId":1}' localhost:4000/api/posts` → `201` with generated id ≥ 101
- `curl -X POST -d '{}' -H "Content-Type: application/json" localhost:4000/api/posts` → `400`
- Both success paths log structured JSON

### Phase 5 — Frontend Skeleton
**Goal:** Vite app with routing, proxy, Tailwind, landing page.
**Depends on:** P1 (may run in parallel with P2–P4).
**Files:** everything under `frontend/` except `pages/PracticeForm.tsx` and `pages/WebTables.tsx`.
**Steps:**
1. `cd frontend && npm create vite@latest . -- --template react-ts`
2. Install: `react-router-dom tailwindcss postcss autoprefixer`
3. `npx tailwindcss init -p` and wire `tailwind.config.ts` / `index.css`
4. `vite.config.ts`: add proxy
   ```ts
   server: { proxy: { '/api': 'http://localhost:4000' } }
   ```
5. `src/App.tsx`: `<BrowserRouter>` with routes `/`, `/forms/practice-form`, `/elements/web-tables`; a small `<Nav>` with `data-testid="nav-*"`
6. `src/pages/Home.tsx`: landing with two links, each `data-testid`'d
7. `src/lib/api.ts`: tiny `fetchJson(path, init?)` wrapper using `VITE_API_BASE`
**Acceptance criteria:**
- `npm --prefix frontend run dev` serves `http://localhost:5173`
- Landing page renders with working nav
- Fetch to `/api/health` from the browser returns the health payload (proxy working)
- DOM shows `data-testid="nav-practice-form"` and `data-testid="nav-web-tables"` on the nav links

### Phase 6 — Practice Form Page
**Goal:** `/forms/practice-form` with all 12 fields from `scenarios.md`, submit → confirmation modal showing entered data.
**Depends on:** P5.
**Files:** `frontend/src/pages/PracticeForm.tsx`, `frontend/src/components/Modal.tsx`, `frontend/src/components/DependentStateCity.tsx`
**Fields & selectors (every one gets a `data-testid`):**
| Field | testid |
|---|---|
| First Name | `pf-first-name` |
| Last Name | `pf-last-name` |
| Email | `pf-email` |
| Gender (radio group) | `pf-gender-male`, `pf-gender-female`, `pf-gender-other` |
| Mobile Number | `pf-mobile` |
| Date of Birth (text input) | `pf-dob` |
| Subjects (multi-entry) | `pf-subjects` |
| Hobbies (checkbox group) | `pf-hobby-sports`, `pf-hobby-reading`, `pf-hobby-music` |
| File Upload | `pf-picture` |
| Address | `pf-address` |
| State | `pf-state` |
| City | `pf-city` |
| Submit button | `pf-submit` |
| Confirmation modal | `pf-modal` |
| Modal close | `pf-modal-close` |
**Validation rules (clean baseline — no bugs yet):**
- First Name, Last Name, Mobile, Gender required
- Mobile must be exactly 10 digits (regex `^\d{10}$`)
- Email must be a valid email shape
- **Date of Birth is a plain `<input type="text">` (NOT `<input type="date">`) accepting `YYYY-MM-DD`**, validated with regex `^\d{4}-\d{2}-\d{2}$`. Rationale: native date pickers are flaky for Playwright self-healing across browsers; a plain text input is deterministic for Loop 2's automation.
- State/City are dependent dropdowns: selecting state populates city options
**Acceptance criteria:**
- Filling all fields and clicking Submit opens the modal
- Modal shows every entered value (keyed by field label)
- Submitting with empty Mobile shows inline error and does NOT open modal (baseline behavior — this is the field we'll later regress in Bug B)
- Every interactive element has a `data-testid`

### Phase 7 — Web Tables Page
**Goal:** `/elements/web-tables` with CRUD + search, state in-memory (frontend state is fine; backend not required for this page).
**Depends on:** P5.
**Files:** `frontend/src/pages/WebTables.tsx`
**Selectors:**
| Element | testid |
|---|---|
| Add button | `wt-add` |
| Registration form | `wt-form` |
| Form First Name / Last Name / Email / Age / Salary / Department | `wt-form-<field>` |
| Form Submit | `wt-form-submit` |
| Search box | `wt-search` |
| Table body | `wt-table` |
| Row (per id) | `wt-row-<id>` |
| Row edit button | `wt-edit-<id>` |
| Row delete button | `wt-delete-<id>` |
**Acceptance criteria:**
- Add button opens the registration form
- Submitting a valid form appends a new row
- Search box filters visible rows by any field
- Edit and Delete work
- Every interactive element has a `data-testid`
- Initial table has 3 seeded rows (so the page isn't empty on load)

### Phase 8 — OpenAPI Spec + Data Model Doc
**Goal:** machine-readable API spec that Loop 1's API Scanner will read.
**Depends on:** P4.
**Files:** `backend/openapi.yaml`, `docs/DATA-MODEL.md` (finalize)
**Steps:**
1. Author `backend/openapi.yaml` (OpenAPI 3.1) covering:
   - `GET /api/health`
   - `GET /api/posts/{id}`
   - `POST /api/posts`
2. Include request/response schemas that exactly match the Zod models
3. Include status codes: `200`, `201`, `400`, `404`
4. Add `operationId`, `summary`, `description` to every operation
5. Add `info.title`, `info.version`, `servers: [{url: http://localhost:4000}]`
**Acceptance criteria:**
- `npx @apidevtools/swagger-cli validate backend/openapi.yaml` passes
- Every Express route in `routes/posts.ts` and `routes/health.ts` has a matching operation
- Schemas match the Zod models field-for-field

### Phase 9 — Playwright Scaffold
**Goal:** runnable Playwright project with one passing smoke test. Loop 2 entrypoint exists; Loop 1 writes more tests later.
**Depends on:** P5 (and ideally P6, P7).
**Files:** `tests/playwright.config.ts`, `tests/smoke.spec.ts`, `tests/README.md`, root `package.json` devDep update
**Steps:**
1. At repo root: `npm install -D @playwright/test`
2. `npx playwright install chromium` (plain install; **do NOT use `--with-deps` by default** because it requires sudo to install OS packages and will fail in dev environments without privileges. If the target environment is CI with sudo, add `--with-deps` there explicitly.)
3. `tests/playwright.config.ts`:
   - `testDir: '.'`
   - `reporter: 'list'` — clean one-line-per-test output for the demo screen
   - `use.baseURL: 'http://localhost:5173'`
   - **No `webServer` block.** The runner expects `npm run dev` to already be running in another terminal. Rationale: the `webServer` 120s timeout cannot cover a cold-cache first run (npm install + browser download + TS compile together exceed it), and silent webServer failures are hard to diagnose during a demo.
4. `tests/smoke.spec.ts`:
   ```ts
   import { test, expect } from '@playwright/test';
   test('landing page loads and nav is present', async ({ page }) => {
     await page.goto('/');
     await expect(page.getByTestId('nav-practice-form')).toBeVisible();
     await expect(page.getByTestId('nav-web-tables')).toBeVisible();
   });
   ```
5. `tests/README.md`: "Loop 1's Test Script Generator writes generated specs here. `smoke.spec.ts` is a hand-authored sanity check and must stay green on `main`. Run `npm run dev` in a separate terminal before `npx playwright test` — the config intentionally does not auto-start the dev server."
**Acceptance criteria:**
- `npm run dev` is running (manually started)
- `npx playwright test` completes with 1 passing test, `list` reporter output
- Exit code `0`

### Phase 10 — Top-level Context Files
**Goal:** make the repo self-explanatory to any agent reading it cold.
**Depends on:** everything above (content references real files).
**Files:** `README.md`, `APPLICATION-CONTEXT.md`, `docs/SELECTORS.md`
**Steps:**
1. `README.md` — quickstart:
   - Prerequisites (Node 20+, `gh` CLI optional)
   - `cp .env.example .env` and fill tokens
   - `npm install`
   - `npm run dev`
   - Health check URL
   - How to run `npx playwright test`
   - Link to `APPLICATION-CONTEXT.md` for deeper context
2. `docs/SELECTORS.md`:
   - Convention: `data-testid="<page-prefix>-<element>"`
   - Prefixes: `nav-`, `pf-` (Practice Form), `wt-` (Web Tables)
   - Rule: every interactive element (input, button, link, checkbox, radio, modal) gets a stable testid
   - Rule: testids never contain dynamic content; use `-<id>` suffix for row-level only
3. `APPLICATION-CONTEXT.md` — the loop index. Sections:
   - **Application summary** (1 paragraph)
   - **How to run** (commands + ports)
   - **Where the context lives** — a table mapping every loop's context needs to an exact file path or URL
   - **Jira project key** and URL
   - **Confluence space key** and URL
   - **GitHub repo** URL
   - **Env vars** (reference `.env.example`)
   - **Seeded defects** — which exist on `main` vs feature branch
   - **Not in scope** — what this repo deliberately does not do
**Acceptance criteria:**
- Every path/URL referenced in `APPLICATION-CONTEXT.md` resolves
- `README.md` quickstart works from a clean clone
- `docs/SELECTORS.md` matches the testids that actually exist in `frontend/`

### Phase 11 — Git Initialization + Baseline Tags
**Goal:** two tagged commits on `main` — a clean reference state and the demo starting state with Bug A planted. The split lets the presenter show "what the app looks like without any bugs" if asked.
**Depends on:** P1–P10 complete.
**Files:** source modification — introduce Bug A in `backend/src/routes/posts.ts` in the second commit.
**Steps:**
1. `git init` (if not already)
2. **Clean commit first** — all of Phases 1–10 staged, Bug A NOT yet present (`POST /api/posts` returns `201` correctly):
   - `git add -A && git commit -m "AGT-1 chore: initial scaffold of agentic testing demo app"`
   - `git tag clean-baseline`
3. **Plant Bug A** surgically in `backend/src/routes/posts.ts`: change `res.status(201)` to `res.status(200)` on the POST handler. This is the "pre-existing defect agentic testing will finally catch."
4. **Demo-baseline commit** — Bug A staged alone:
   - `git add backend/src/routes/posts.ts`
   - `git commit -m "AGT-4 chore: seed legacy defect — POST /posts returns 200"`
   - `git tag demo-baseline`
**Acceptance criteria:**
- `git log --oneline` shows exactly two commits
- `git tag` shows both `clean-baseline` and `demo-baseline`
- `git checkout clean-baseline` → `POST /api/posts` returns `201` (clean state verified)
- `git checkout demo-baseline` → `POST /api/posts` returns `200` (Bug A confirmed planted)
- `git checkout main` → HEAD is at `demo-baseline` (default demo starting point)
- Playwright smoke test still passes on both tags (Bug A is API-only, doesn't affect the landing page smoke test)

### Phase 12 — GitHub Repo + Initial Push
**Goal:** public remote, baseline pushed, both tags pushed.
**Depends on:** P11.
**Steps:**
1. `gh auth status` — confirm `gh` is authenticated; if not, `gh auth login`
2. `gh repo create agentic-testing-demo --public --source=. --remote=origin --push`
3. `git push origin clean-baseline demo-baseline`
**Acceptance criteria:**
- Repo visible on GitHub
- `main` branch HEAD is at the `demo-baseline` commit
- Both `clean-baseline` and `demo-baseline` tags visible on GitHub under the Tags view

### Phase 13 — Plant-Bugs and Reset-Demo Scripts
**Goal:** one-command demo setup and reset.
**Depends on:** P12.
**Files:** `scripts/plant-bugs.sh`, `scripts/reset-demo.sh`
**`scripts/plant-bugs.sh` behavior:**
1. Verify working tree clean and current branch = `main`
2. Verify `main` HEAD equals `demo-baseline` tag (else bail with instructions)
3. Create branch `feature/AGT-5-age-validation`
4. Apply Bug B: in `frontend/src/pages/PracticeForm.tsx`, add a new "Age" field (genuine new feature) but ALSO remove the mobile-required validation (the regression). Real feature + realistic side-effect bug.
5. Commit: `git commit -m "AGT-5 feat: add age validation to Practice Form"`
6. Push: `git push -u origin feature/AGT-5-age-validation`
7. Open PR via `gh pr create --title "AGT-5 feat: add age validation to Practice Form" --body "..."`
8. Print the PR URL

**`scripts/reset-demo.sh` behavior:**
1. `git checkout main`
2. Close the PR if open: `gh pr close feature/AGT-5-age-validation --delete-branch` (deletes remote branch too)
3. `git branch -D feature/AGT-5-age-validation` if still present locally
4. `git reset --hard demo-baseline` on `main` is **not** required because nothing touched main — but verify `git status` is clean
5. Print "Demo reset. Ready to run plant-bugs.sh."

Both scripts must be idempotent: running `reset-demo.sh` twice is a no-op.
**Acceptance criteria:**
- `bash scripts/plant-bugs.sh` end-to-end creates branch, pushes, opens PR, prints PR URL
- PR visible on GitHub with the regression diff
- `bash scripts/reset-demo.sh` closes PR and deletes branch
- Running either script twice does not error

### Phase 14 — Jira Setup (`AGT` project)
**Goal:** Epic + 4 Stories with Given/When/Then ACs. No Test Cases.
**Depends on:** external — Jira project `AGT` must exist (provision step).
**Content to author (manually or via API):**
- `AGT-1` **Epic** — *Agentic Testing Demo App* — description links to Confluence PRD
- `AGT-2` **Story** — *Practice Form* — ACs:
  - Given a user on `/forms/practice-form`, when they fill all required fields and click Submit, then a confirmation modal opens showing the entered values
  - Given empty Mobile Number, when the user clicks Submit, then the form shows a "Mobile is required" error and the modal does not open
  - Given a 10-digit Mobile and all other fields valid, when the user submits, then the modal shows the mobile number unchanged
- `AGT-3` **Story** — *Web Tables CRUD* — ACs:
  - Given the Web Tables page, when a user clicks Add and submits a valid row, then the row appears in the table
  - Given existing rows, when a user types in the search box, then only matching rows remain visible
  - Given a row, when the user clicks Delete, then the row is removed from the table
- `AGT-4` **Story** — *Posts API* — ACs:
  - Given `GET /api/posts/{id}` for a valid id, then status is `200` and the response contains `userId, id, title, body`
  - Given `POST /api/posts` with a valid payload, then status is `201` and the response includes a generated `id` and echoes the payload
  - Given `POST /api/posts` with an invalid payload, then status is `400`
- `AGT-5` **Story** — *Add age validation to Practice Form* — ACs:
  - Given the Practice Form, when the user enters a DOB that would make them under 18, then Submit is disabled
  - (Regression risk: this story's implementation inadvertently breaks the Mobile-required check — the intended Bug B)

All Stories link to `AGT-1` as Epic link.
**Acceptance criteria:**
- All five issues exist with the right types
- `AGT-5` is in the backlog, not yet in a sprint (until demo day)
- Each Story description contains ACs in the format above

### Phase 15 — Confluence Setup (`AGT` space)
**Goal:** four pages providing product, technical, and demo context.
**Depends on:** external — Confluence space `AGT` must exist.
**Pages to author:**

1. **PRD — Agentic Testing Demo App**
   - Purpose, target users, value prop
   - Feature list (Practice Form, Web Tables, Posts API) — each linked to its Jira Story
   - Non-functional requirements (single command, structured logs, testid discipline)
   - Explicit "requirements with ACs" section (Loop 1's Requirements Analyzer input)

2. **Architecture — Demo App**
   - Stack diagram (Vite → Express, ports, proxy)
   - Link to `backend/openapi.yaml` on GitHub
   - Link to `docs/DATA-MODEL.md` on GitHub
   - Log format example (pino JSON)
   - Environment variables table

3. **Test Strategy & Runbook**
   - What each loop is responsible for (restates `agentic-loops-QE.md`)
   - What "pass" looks like per loop
   - **Demo choreography** — exact sequence:
     1. Verify `demo-baseline` state
     2. Show open PR for `AGT-5`
     3. Merge PR
     4. Loop 2 runs → catches Bug B (and Bug A)
     5. Loop 3 opens fix PRs
     6. Operator walks the Jira trace: Story → PR → Test Run → Bug → fix PR
   - Rollback: `scripts/reset-demo.sh`

4. **Dashboards**
   - Embed three Jira JQL dashboards:
     - **Loop 1 output**: `project = AGT AND issuetype = "Test Case" AND created >= -7d`
     - **Loop 2 output**: `project = AGT AND issuetype in (Bug, "Test Run") AND created >= -7d`
     - **Loop 3 output**: `project = AGT AND issuetype = Bug AND status = "In Review"` plus PR link counts
   - One section per loop with a one-sentence "what this pane proves"

**Acceptance criteria:**
- All four pages exist in the `AGT` space
- Each page links back to the Jira project and to the GitHub repo
- Test Strategy explicitly references `scripts/plant-bugs.sh` and `scripts/reset-demo.sh`

### Phase 16 — Pre-Opened Feature PR (demo setup)
**Goal:** before the demo, `AGT-5` is a real open PR on GitHub ready to merge.
**Depends on:** P13, P14.
**Steps:**
1. From clean state (post-reset), run `bash scripts/plant-bugs.sh`
2. Verify PR is open and titled `AGT-5 feat: add age validation to Practice Form`
3. Add a PR body that paraphrases the story and links to `AGT-5` (Smart Commits picks it up automatically via the title, but explicit link in the body is polite)
4. Do **not** merge
**Acceptance criteria:**
- PR open on GitHub, correct title, linked to `AGT-5` via Smart Commits
- Jira `AGT-5` shows the linked PR in its Development panel

### Phase 17 — End-to-End Verification
**Goal:** everything works together from a clean clone.
**Depends on:** all above.
**Steps:**
1. `git clone` the repo to a fresh directory
2. `nvm use` (picks up `.nvmrc` = Node 20)
3. `cp .env.example .env` and fill in real tokens
4. `npm install` — verify root, backend, frontend all resolve from committed `package-lock.json` files
5. `npm run dev` — in Terminal A. Confirm pretty `pino-pretty` logs on screen, backend up on `:4000`, frontend up on `:5173` only after `/api/health` is reachable (no cold-start 502 in the browser)
6. Verify (in Terminal B, app still running in A):
   - `curl localhost:4000/api/health` returns `200`
   - `curl localhost:4000/api/posts/1` returns a Post
   - `curl -X POST -H 'Content-Type: application/json' -d '{"title":"x","body":"y","userId":1}' localhost:4000/api/posts` returns `200` (Bug A confirmed on `demo-baseline`)
   - `git checkout clean-baseline && curl -X POST ...` returns `201` (clean reference state verified) — then `git checkout main` to return to demo starting state
   - Browser shows landing, Practice Form (12 fields, DOB is text input), Web Tables
   - Practice Form rejects empty Mobile with an inline error (baseline behavior preserved)
7. `npx playwright test` → 1 passing test via `list` reporter, exit 0
8. `npx @apidevtools/swagger-cli validate backend/openapi.yaml` → passes
9. `bash scripts/plant-bugs.sh` → feature branch pushed, PR opens on GitHub, `AGT-5` Development panel shows linked PR (GitHub for Jira verified)
10. `bash scripts/reset-demo.sh` → PR closed, branch deleted, clean state, idempotent on re-run
**Acceptance criteria:**
- Every step above succeeds on a fresh clone
- `AGT-5` Development panel populates — proves the Smart Commits / GitHub for Jira integration is live end-to-end

## 7. Loop Substrate Coverage Matrix

Every context item named in `agentic-loops-QE.md` has an explicit home:

| Schematic line | Loop | Home in this plan |
|---|---|---|
| Requirements w/ AC | 1 | Confluence `PRD — Agentic Testing Demo App` + Jira Stories AGT-2..5 |
| Code | 1, 3 | GitHub repo `agentic-testing-demo`, TS source |
| Data Model | 1 | `backend/src/models/*.ts` + `docs/DATA-MODEL.md` |
| API Spec | 1 | `backend/openapi.yaml` (OpenAPI 3.1) |
| UI Scanner surface | 1 | `data-testid` on every interactive element + `docs/SELECTORS.md` |
| Requirements Analyzer input | 1 | Same Confluence PRD + Jira Story ACs |
| Environment | 2 | `.env.example` + `README.md` + single `npm run dev` |
| Test Readiness target | 2 | `GET /api/health` |
| Playwright Automation | 2 | `tests/playwright.config.ts` + `tests/smoke.spec.ts` |
| Self-Healing surface | 2 | Stable testids via `docs/SELECTORS.md` |
| Defect channel | 3 | Jira Bug issue type (native Scrum template) |
| Log | 3 | `backend/src/logger.ts` pino JSON + request-id middleware |
| Code (for fix) | 3 | Same GitHub repo |
| PR target | 3 | GitHub public repo + `GITHUB_TOKEN` PAT |
| Dashboards | all | Confluence `Dashboards` page embedding Jira JQL panels |

No gaps.

## 8. Plant-Bugs / Reset-Demo Script Specs

### `scripts/plant-bugs.sh` — bash, ~80 lines
- Guard: working tree clean AND on `main` AND HEAD = `demo-baseline` tag. Friendly error messages on each guard failure pointing at `scripts/reset-demo.sh`.
- `git checkout -b feature/AGT-5-age-validation`
- **Apply the realistic refactor patch to `frontend/src/pages/PracticeForm.tsx`:**

  The narrative is: *"The developer was asked to add Age validation. While doing so they extracted form validation into a centralized `validate()` helper — and forgot to include the Mobile rule in the new helper."* This produces a plausible-looking real diff.

  Concretely:
  1. **Add** a new `pf-age` text input field bound to state `age` with `type="number"` and a min attribute
  2. **Extract** the existing inline validation checks into a new `validate(form): string | null` helper function at the top of the file. In the extraction, INCLUDE: firstName, lastName, gender, email, DOB, age (new). DELIBERATELY OMIT: mobile. This is the regression — the centralized helper "forgets" the mobile rule.
  3. **Rewire** the `onSubmit` handler to call `validate(form)` instead of the old inline checks.
  4. **Add** an Age AC: `if (age < 18) return 'Must be 18 or older'`
- `git add -A && git commit -m "AGT-5 feat: add age validation to Practice Form"`
- `git push -u origin feature/AGT-5-age-validation`
- `gh pr create --base main --head feature/AGT-5-age-validation --title "AGT-5 feat: add age validation to Practice Form" --body "Implements AGT-5. Adds an Age field with minimum-age validation. Refactors the Practice Form validation layer into a centralized \`validate()\` helper. Linked to AGT-5."`
- Echo PR URL

**Why this patch design matters:** a realistic diff has a plausible reason for the bug. "Dev refactored inline checks into a helper and missed copying one rule" is the single most common class of regression in real codebases. Loop 2 will find it; Loop 3's Code Fix can surface the diff as "add `if (!form.mobile || !/^\d{10}$/.test(form.mobile)) return 'Mobile is required'` to `validate()`" — a clean one-block fix that looks exactly like a real PR.

### `scripts/reset-demo.sh` — bash, ~40 lines
- `set -u` (fail on unset vars); explicit error messages on every guard
- `git checkout main 2>/dev/null || true`
- `gh pr close --delete-branch feature/AGT-5-age-validation 2>/dev/null || true` — deletes the remote branch as a side effect
- `git branch -D feature/AGT-5-age-validation 2>/dev/null || true` — deletes local branch if still present
- `git fetch --prune origin`
- Verify `git status` on `main` is clean
- Verify `git rev-parse HEAD` equals `git rev-parse demo-baseline` (main is at the expected tag); if not, echo a clear message telling the operator to reconcile manually rather than auto-reset (avoid destructive resets without confirmation)
- Echo "Demo reset. Ready to run scripts/plant-bugs.sh."

Both scripts print clear banners ("PLANT BUGS — starting" / "RESET DEMO — complete") so the operator can see what they're doing during the demo.

## 9. Demo Choreography (Pre-Opened PR)

**Before the session starts** (operator, not on camera):
1. `bash scripts/reset-demo.sh`
2. `bash scripts/plant-bugs.sh` → produces PR URL
3. Verify PR visible, Jira `AGT-5` shows the linked PR
4. `npm run dev` — app running at `localhost:5173` / `localhost:4000`

**On camera, the story:**
1. "Here's our app. Here are its tests passing on `main`." — `npx playwright test` → green
2. "Here's the team's current work — a PR for `AGT-5`, adding age validation to the Practice Form." — open GitHub PR
3. "The developer thinks it's ready. Standard review process: click merge." — merge the PR on GitHub
4. "Now our agentic QE loops kick in." — (imagined) Loop 2 runs, catches Bug A (pre-existing) and Bug B (regression from the merge)
5. "The Result Analyzer identifies the failures and the Defect Reporter files them in Jira." — show the new Bugs
6. "Loop 3 takes over — reads the defects, reads the logs, proposes fixes, opens PRs." — show the fix PRs
7. "Full trace: open `AGT-2` Story, see the Test Case linked, see the Test Run, see the Bug, see the fix PR. That is the closed loop."
8. "Reset: `bash scripts/reset-demo.sh`" — ready for the next run

## 10. End-to-End Acceptance Criteria

All must be true for BUILD to be considered done:

- `.nvmrc` pins Node 20 LTS; `node --version` matches on the build machine
- Root, `backend/`, and `frontend/` all have committed `package-lock.json` files
- From a fresh clone, `nvm use && npm install && npm run dev` brings up both services in under 60 seconds on a warm cache
- Frontend does not attempt to hit the API until `wait-on` has confirmed `/api/health` is live (no cold-start 502s)
- `curl localhost:4000/api/health` returns `{status:"ok"}`
- Backend log output in dev uses `pino-pretty` (colorized, human-readable); in production mode it emits structured JSON
- `curl localhost:4000/api/posts/1` returns a valid Post matching the Zod schema
- `curl -X POST ... localhost:4000/api/posts` returns `200` on `main` / `demo-baseline` (Bug A present), and `201` on `clean-baseline`
- `/forms/practice-form` renders with all 12 fields, DOB is a plain text input (regex-validated), baseline validation active (empty Mobile rejected)
- `/elements/web-tables` renders with 3 seeded rows, Add / Edit / Delete / Search all functional
- `npm run dev` running in another terminal, then `npx playwright test` → 1 passing test via `list` reporter, exit 0
- `npx @apidevtools/swagger-cli validate backend/openapi.yaml` → passes
- Backend prints structured JSON logs (production mode) with `requestId` for every request
- Every interactive DOM element under Practice Form and Web Tables has a `data-testid`
- `APPLICATION-CONTEXT.md` exists and every path/URL it references resolves
- GitHub repo public, BOTH `clean-baseline` and `demo-baseline` tags pushed; `main` HEAD = `demo-baseline`
- `bash scripts/plant-bugs.sh` creates the branch, pushes it, opens the PR on GitHub, and `AGT-5` in Jira shows the linked PR (via GitHub for Jira integration)
- `bash scripts/reset-demo.sh` restores clean state and is idempotent
- Jira: `AGT-1` Epic + Stories `AGT-2..5` exist with ACs
- Confluence: PRD, Architecture, Test Strategy, Dashboards pages exist in space `AGT`
- GitHub for Jira app installed; opening any `AGT-*` issue shows a populated Development panel when linked PRs exist

## 11. Definition of Done

BUILD is done when:
1. All 17 phases are green against their ACs
2. A second Claude session, given only `CLAUDE.md`, `scenarios.md`, `agentic-loops-QE.md`, `BUILD-PLAN.md`, and `APPLICATION-CONTEXT.md`, can run the demo end-to-end without asking clarifying questions
3. The operator can run `reset-demo.sh` → `plant-bugs.sh` → demo → `reset-demo.sh` at least twice in a row without errors or drift

## 12. Out of Scope (explicit non-goals)

- Implementing any of `1.1`–`3.5` from `agentic-loops-QE.md` (API Scanner, Test Case Generator, Test Runner, Defect Reporter, Code Fix, Pull Request, Artifact Saver, etc.) — **these live in an external solution outside this repository and are built/owned there**
- Any LLM or agent invocation wiring
- Authentication, session management, RBAC
- A real database
- CI/CD pipelines, GitHub Actions beyond what the scripts need
- Production deployment, containers, Kubernetes, cloud infra
- Monitoring beyond stdout JSON logs
- Accessibility audit beyond basic semantic HTML
- Internationalization
- Performance testing

---

**End of build plan.** Execute Phases 1–17 in order. When in doubt, re-read §2 (Scope) and §7 (Substrate Coverage) to confirm you're building substrate, not loop agents.
