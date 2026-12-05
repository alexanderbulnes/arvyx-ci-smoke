# arvyx-ci-smoke
Public test repo for Arvyx CI add-ons (scan, Claude fix, ZAP baseline, branch protection).

The code here is deliberately vulnerable test fixtures (`lodash` 4.17.15, `ping.js`): don't reuse it.

## Rules for this repo (it is public)
- Secrets (`ARVYX_API_KEY`, `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`) are never shown, and pull requests from forks get none.
- Workflows that spend paid keys start only from **Run workflow** (`workflow_dispatch`).
- Never add `pull_request_target`, `issue_comment` or other triggers that outsiders can fire with secrets.
- Workflow runs from outside contributors need approval (Settings → Actions).

QA verifier note.
