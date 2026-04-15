# Test Strategy & Runbook

**Space:** AGT
**Parent:** PRD — Agentic Testing Demo App

## What each loop is responsible for

| Loop | Owner | Input | Output |
|---|---|---|---|
| **Loop 1 — Test Build** | Requirements Analyzer → API Scanner → Test Case Generator → Test Script Generator | Jira Stories AGT-2..5 ACs, `backend/openapi.yaml`, `docs/DATA-MODEL.md`, `docs/SELECTORS.md`, source code | Generated Playwright specs under `tests/`, Jira Test Cases |
| **Loop 2 — Test Run** | Test Runner → Result Analyzer → Defect Reporter | `npm run dev` environment, `tests/*.spec.ts`, `/api/health` readiness | Playwright HTML report, Jira Bug issues with reproducers and logs |
| **Loop 3 — Defect → PR** | Log Analyzer → Code Fix → PR Opener | Jira Bugs, backend `pino` JSON logs, source code | GitHub pull requests linked back to the originating Bugs |

## What "pass" looks like per loop

* **Loop 1 passes** when: every Story has at least one generated Test Case in Jira **and** at least one Playwright spec committed to `tests/` that maps to it.
* **Loop 2 passes** when: Playwright report is green on `clean-baseline`, red on `demo-baseline`, and two Bug issues are filed (Bug A from the pre-existing defect on `main`, Bug B from the regression introduced by merging `AGT-5`).
* **Loop 3 passes** when: both filed Bugs have linked pull requests in the Development panel, each PR contains a minimal diff that restores the broken behavior, and the restored behavior causes Loop 2's next run to go green again.

## Demo choreography — exact sequence

1. **Pre-roll (operator, off-camera):** `bash scripts/reset-demo.sh` → `bash scripts/plant-bugs.sh`. Verify the feature PR is open and linked in Jira `AGT-5`. Start `npm run dev`.
2. **On camera, Act I — show the baseline.** `npx playwright test` on `main` → green. Open `demo-baseline` briefly to explain the pre-existing Bug A.
3. **Act II — merge the feature.** Open the pre-staged `AGT-5` pull request on GitHub. Scroll the diff. Click Merge.
4. **Act III — loops kick in.** (External solution runs.) Loop 2 picks up the merge, runs Playwright, catches Bug A (pre-existing) and Bug B (regression). Show the new Jira Bugs.
5. **Act IV — loops fix.** Loop 3 proposes two tiny PRs: one restores `POST /posts` to 201, one restores the Mobile-required check inside the centralized `validate()` helper. Show the Development panel on each Bug.
6. **Act V — the trace.** Open `AGT-2` Story → Test Case → Test Run → Bug → fix PR. Narrate the closed loop.
7. **Rollback:** `bash scripts/reset-demo.sh`. The repo is ready for the next run.

## Runbook — quick commands

```bash
# Fresh setup from clone
nvm use
npm install
npm --prefix backend install
npm --prefix frontend install
npm run dev              # backend + frontend, sequenced via wait-on

# Health and API checks
curl http://localhost:4000/api/health
curl http://localhost:4000/api/posts/1
curl -X POST -H "Content-Type: application/json" \
  -d '{"title":"a","body":"b","userId":1}' \
  http://localhost:4000/api/posts

# Tests
npm test

# Demo setup / reset
bash scripts/plant-bugs.sh
bash scripts/reset-demo.sh
```

## Rollback / recovery

* Anything goes wrong mid-demo → `bash scripts/reset-demo.sh` then `bash scripts/plant-bugs.sh` again.
* Both scripts are idempotent: running `reset-demo.sh` twice is a no-op.
* `demo-baseline` git tag is the canonical starting state for every run. `clean-baseline` is the no-bugs-present reference.
