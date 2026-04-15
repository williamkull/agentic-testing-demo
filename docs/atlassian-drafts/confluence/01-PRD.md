# PRD — Agentic Testing Demo App

**Space:** AGT
**Type:** Top-level page
**Audience:** Product + Engineering + QE

## Purpose

Build a small, self-contained web application that serves as the **target under test** for the Agentic QE loops described in `agentic-loops-QE.md`. The point of the demo is to prove that natural-language scenarios in `scenarios.md` can be executed by autonomous agents against a real running app — UI automation and API automation — without a human hand-writing a single selector, payload, or assertion.

## Target user

Enterprise IT / QE leaders evaluating how autonomous agents can own the end-to-end test loop (read → plan → execute → verify → report → fix) and fold it back into Jira + GitHub as a closed feedback cycle.

## Value proposition

Agentic testing collapses the traditional "author → maintain selectors → fix flakes → investigate failures" cost curve. The demo makes the claim tangible by running the full loop live, against a repo and issue tracker the audience recognizes.

## Feature list (each linked to a Jira Story)

| Feature | Jira Story |
|---|---|
| Practice Form | [AGT-2](https://\<site\>.atlassian.net/browse/AGT-2) |
| Web Tables CRUD | [AGT-3](https://\<site\>.atlassian.net/browse/AGT-3) |
| Posts API | [AGT-4](https://\<site\>.atlassian.net/browse/AGT-4) |
| Add age validation to Practice Form (backlog, merged live) | [AGT-5](https://\<site\>.atlassian.net/browse/AGT-5) |

## Requirements with acceptance criteria (Loop 1 input)

All ACs live in the Jira Stories in Given/When/Then form. Loop 1's Requirements Analyzer reads the Jira issues directly via the REST API. A full copy of each Story's ACs is also mirrored in this repo under `docs/atlassian-drafts/jira/AGT-*.md` for offline analysis.

## Non-functional requirements

* **Single-command startup** — `npm run dev` brings up backend + frontend, sequenced via `wait-on`.
* **Structured logs** — pino JSON on stdout with a stable `requestId` header. Loop 3 parses the JSON form.
* **Stable selectors** — every interactive element carries a `data-testid` per `docs/SELECTORS.md`. Loop 2's self-healing layer relies on this discipline.
* **Deterministic seed** — backend seed is 100 posts with a fixed formula; every test run starts from the same state.
* **In-memory only** — no database, no auth, no external services; the app is 100% reproducible from `git clone`.

## Out of scope

* Implementing any of loops `1.1`–`3.5` (those live in a separate solution).
* LLM wiring.
* Authentication / authorization.
* Real database / persistence.
* CI/CD pipelines beyond what the demo scripts need.
* Production deployment.
