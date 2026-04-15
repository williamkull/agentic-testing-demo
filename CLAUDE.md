# Agentic Testing Demo

## Project Context
Enterprise demo showcasing AI-driven **Agentic Testing** — a glimpse of what the future of IT / QA looks like when autonomous agents execute test scenarios end-to-end. The audience is a large enterprise evaluating how AI can own the test loop (read scenario → plan → execute → verify → report) instead of humans hand-writing selectors, fixtures, and assertions.

## Objective
Build a **small self-contained application** that contains every UI element and API endpoint referenced in `scenarios.md`, then run AI agents against it to prove the agentic-testing concept. The app is the *target under test*; it is NOT the product being sold. It must be realistic enough to exercise the scenarios but minimal enough to ship and reason about in a single session.

## Source of Truth
- `scenarios.md` — canonical list of UI and API test cases the demo must support. Read this file at the start of every session.
- Scenarios originally reference external sites that we will NOT test against:
  - DemoQA (`https://demoqa.com/`) — Practice Form, Web Tables
  - JSONPlaceholder (`https://jsonplaceholder.typicode.com/`) — posts GET/POST
- We replicate the relevant elements locally so the demo is self-contained, offline-capable, and deterministic.

## Required App Surface

### UI pages (must be agent-testable)
1. **Practice Form** — mirrors DemoQA practice form fields:
   - First Name, Last Name, Email
   - Gender (radio group)
   - Mobile Number
   - Date of Birth (date picker)
   - Subjects (multi-entry / autocomplete)
   - Hobbies (checkbox group)
   - File upload (optional)
   - Current Address (textarea)
   - State and City (dependent dropdowns)
   - Submit → confirmation modal showing the submitted values

2. **Web Tables** — mirrors DemoQA web tables:
   - Add button opens a registration form (First Name, Last Name, Email, Age, Salary, Department)
   - Submit appends a new row to the table
   - Search box filters existing rows
   - Edit / delete row actions (standard CRUD)

### API endpoints (must be agent-testable)
- `GET /posts/:id` → `200 OK`, JSON body `{ userId, id, title, body }`
- `POST /posts` → `201 Created`, JSON body echoes the request plus a generated `id`; requires `Content-Type: application/json`
- Shape and status codes must match the scenarios in `scenarios.md` exactly so the agent's assertions pass without special-casing.

## Demo Narrative
1. App (UI + API) runs locally with a single command.
2. An AI agent reads `scenarios.md`, derives a test plan, and executes it against the running app — browser automation for UI, HTTP calls for API.
3. Agent reports pass/fail with evidence (screenshots, response bodies, diffs) and surfaces regressions in natural language.
4. Point of the demo: natural-language scenarios become executable, verifiable tests **without a human writing selectors, payloads, or assertions by hand**.

## Constraints & Conventions
- Keep the app small, self-contained, single-command startup.
- Prefer a mainstream stack so any agent session can reason about the code cold (e.g. Node + React front end, Express/Fastify API). No exotic frameworks.
- No third-party test targets — the local app IS the test target. Do not point tests at demoqa.com or jsonplaceholder.typicode.com.
- API response shapes and status codes must match `scenarios.md` literally.
- Before any implementation work in a new session: read `CLAUDE.md` and `scenarios.md` first.

## Status Log
- **2026-04-15** — Project initialized. `CLAUDE.md` and `scenarios.md` in place. No application code yet. Next step: decide stack and scaffold the app.
