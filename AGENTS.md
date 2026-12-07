# Repository AI instructions

## GitHub Actions policy (owner instruction, 2026-12-06)

- For every repository except **Tradewink**, ignore GitHub Actions status and failures. Do not investigate, repair, rerun, or change GitHub Actions workflows, configuration, billing, or permissions to make Actions pass. Do not wait on Actions or treat its status as a merge or completion gate.
- **Tradewink is the sole exception:** continue investigating and fixing GitHub Actions issues there when relevant to authorized work.
- Continue appropriate local validation and non-GitHub-Actions checks. Report ignored, failed, or unrun Actions accurately; never describe them as passing. Preserve release holds, ownership restrictions, and deployment authorization.
- This instruction supersedes older GitHub Actions billing-only exceptions and guidance to fix Actions during deployment. It applies to future sessions, scheduled tasks, and delegates that read this guidance; it does not guarantee adoption by already-running or remote sessions.
