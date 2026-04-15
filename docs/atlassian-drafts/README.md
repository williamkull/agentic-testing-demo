# Atlassian Drafts (Jira AGT + Confluence AGT)

Paste these into Jira and Confluence by hand (or via API). The demo choreography assumes they exist before `scripts/plant-bugs.sh` runs against a live remote. Content is sized to match exactly what `agentic-loops-QE.md` and `BUILD-PLAN.md §14–§15` prescribe.

## Files

| File | Where it goes |
|---|---|
| [`jira/AGT-1-epic.md`](./jira/AGT-1-epic.md) | Jira → create Epic in project `AGT` |
| [`jira/AGT-2-story-practice-form.md`](./jira/AGT-2-story-practice-form.md) | Jira → create Story, link to AGT-1 |
| [`jira/AGT-3-story-web-tables.md`](./jira/AGT-3-story-web-tables.md) | Jira → create Story, link to AGT-1 |
| [`jira/AGT-4-story-posts-api.md`](./jira/AGT-4-story-posts-api.md) | Jira → create Story, link to AGT-1 |
| [`jira/AGT-5-story-age-validation.md`](./jira/AGT-5-story-age-validation.md) | Jira → create Story in backlog, link to AGT-1 |
| [`confluence/01-PRD.md`](./confluence/01-PRD.md) | Confluence space `AGT` → top-level page |
| [`confluence/02-Architecture.md`](./confluence/02-Architecture.md) | Confluence `AGT` → child of PRD |
| [`confluence/03-Test-Strategy-and-Runbook.md`](./confluence/03-Test-Strategy-and-Runbook.md) | Confluence `AGT` → child of PRD |
| [`confluence/04-Dashboards.md`](./confluence/04-Dashboards.md) | Confluence `AGT` → child of PRD |

Replace `<site>`, `<owner>`, and any `TODO` placeholders before publishing.
