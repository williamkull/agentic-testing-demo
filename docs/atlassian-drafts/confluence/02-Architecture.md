# Architecture — Demo App

**Space:** AGT
**Parent:** PRD — Agentic Testing Demo App

## Stack diagram

```
┌──────────────┐   HTTP (proxied)   ┌──────────────┐
│  Frontend    │ ─────────────────▶ │   Backend    │
│  Vite+React  │  /api/*  :5173     │  Express TS  │  :4000
│  Tailwind    │                    │  pino JSON   │
│  react-router│                    │  zod models  │
└──────────────┘                    └──────────────┘
       ▲                                   │
       │                                   ▼
  Playwright (tests/)             data/seed.json (100 Posts)
```

* **Frontend**: Vite 5 dev server on `:5173`. React 18 + react-router-dom 6 + Tailwind CSS 3. `vite.config.ts` proxies `/api/*` to `http://localhost:4000`.
* **Backend**: Express 4 on `:4000`. `pino` structured logging + `pino-http` + `nanoid`-based `x-request-id` middleware. Zod schemas enforce request bodies on every write endpoint.
* **Data**: In-memory only. Deterministic seed loaded from `backend/data/seed.json` at module load.

## Ports and URLs

| Service | URL |
|---|---|
| Backend health | http://localhost:4000/api/health |
| Backend GET post | http://localhost:4000/api/posts/{id} |
| Backend POST post | http://localhost:4000/api/posts |
| Frontend landing | http://localhost:5173/ |
| Practice Form | http://localhost:5173/forms/practice-form |
| Web Tables | http://localhost:5173/elements/web-tables |

## Canonical artifacts

* **API spec:** `backend/openapi.yaml` — OpenAPI 3.1, validated by `swagger-cli`. [View on GitHub](https://github.com/\<owner\>/agentic-testing-demo/blob/main/backend/openapi.yaml).
* **Data model:** `docs/DATA-MODEL.md` — mirrors the Zod schemas for Loop 1. [View on GitHub](https://github.com/\<owner\>/agentic-testing-demo/blob/main/docs/DATA-MODEL.md).
* **Selector convention:** `docs/SELECTORS.md` — `data-testid` naming rules. [View on GitHub](https://github.com/\<owner\>/agentic-testing-demo/blob/main/docs/SELECTORS.md).

## Log format example

```json
{
  "level": 30,
  "time": 1713201234567,
  "requestId": "KX0w7DDY6O",
  "req": { "method": "POST", "url": "/api/posts" },
  "res": { "statusCode": 200 },
  "responseTime": 1,
  "msg": "request completed"
}
```

In development, the same log flows through `pino-pretty` for human readability. In production (`NODE_ENV=production`), the raw JSON is emitted to stdout.

## Environment variables

See [`.env.example`](https://github.com/\<owner\>/agentic-testing-demo/blob/main/.env.example).

| Variable | Used by | Purpose |
|---|---|---|
| `PORT` | backend | HTTP listen port (default 4000) |
| `LOG_LEVEL` | backend | pino level (default `info`) |
| `NODE_ENV` | backend | Toggles pino-pretty vs JSON |
| `VITE_API_BASE` | frontend | API prefix (default `/api`) |
| `JIRA_BASE_URL` | Loops 1/2/3 | Atlassian site URL |
| `JIRA_EMAIL` | Loops 1/2/3 | Atlassian user email |
| `JIRA_API_TOKEN` | Loops 1/2/3 | Atlassian API token |
| `JIRA_PROJECT_KEY` | Loops 1/2/3 | `AGT` |
| `CONFLUENCE_SPACE_KEY` | Loop 1 | `AGT` |
| `GITHUB_TOKEN` | Loop 3 | GitHub PAT for PR writeback |
| `GITHUB_OWNER` | Loop 3 | Repo owner |
| `GITHUB_REPO` | Loop 3 | `agentic-testing-demo` |
