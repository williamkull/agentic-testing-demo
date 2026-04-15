# Dashboards

**Space:** AGT
**Parent:** PRD — Agentic Testing Demo App

Three Jira JQL dashboards embed here — one per loop. Each dashboard is a single panel; a one-sentence caption below it says "what this pane proves" so the on-camera operator has a talking point.

## Loop 1 — Test Build output

**JQL:**
```
project = AGT AND issuetype = "Test Case" AND created >= -7d
```

**What this pane proves:** Loop 1 turned natural-language requirements (Stories AGT-2..5) into concrete, tracked Test Cases in the last seven days. A non-zero count is the artifact of Loop 1 working.

## Loop 2 — Test Run output

**JQL:**
```
project = AGT AND issuetype in (Bug, "Test Run") AND created >= -7d
```

**What this pane proves:** Loop 2 executed tests and surfaced failures as structured Bugs and Test Runs. When the demo runs correctly, this panel shows two bugs — Bug A (pre-existing) and Bug B (regression from the merged AGT-5 PR).

## Loop 3 — Defect → PR output

**JQL:**
```
project = AGT AND issuetype = Bug AND status = "In Review"
```

**What this pane proves:** every live defect has a proposed fix pull request attached in the Development panel. The count of "In Review" bugs with linked PRs is the end-state of the agentic QE loop — defects found, fixes proposed, ball back in the human reviewer's court.

## Pull request link counts

Add a second macro (Jira Issue Macro with Development field column) next to the Loop 3 panel to display `PR` / `Branch` links per issue. This is the money shot: every Bug row has a green "Open PR" chip.

## How to update

* If an audience asks "how fresh is this dashboard", answer: "Live — reloaded on every page view from the Jira REST API; no caching layer."
* If a panel is empty during the demo, run `bash scripts/reset-demo.sh && bash scripts/plant-bugs.sh` and wait one loop cycle; the external loop solution picks up new work every N seconds.
