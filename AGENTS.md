<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Deploying (read before saying where work goes)

- **`origin`** = `Martinwinstonennis/aquavia` (GitHub). Its working/default branch is `claude/ecstatic-curie-yevpt0`. Feature work is merged into that branch.
- **`client`** = the client's repo that Vercel deploys from. Production is its **`main`** branch. Cloud sessions cannot reach this repo; only the owner's computer has the `client` remote.
- `origin/main` is not the production branch and is not used for deploys.

Release flow:
1. In the session: commit on the session's `claude/...` branch, push it, and when asked to "merge into main" / "deploy", merge it into `claude/ecstatic-curie-yevpt0` on `origin` and push.
2. Then give the owner these commands to run in PowerShell in their local `aquavia` folder (each in its own block, no placeholders like `<remote>`, since PowerShell rejects `<`):
   - `git checkout claude/ecstatic-curie-yevpt0`
   - `git pull`
   - `git push client claude/ecstatic-curie-yevpt0:main`
3. Vercel builds the new commit on `client/main` as a Production deployment.
