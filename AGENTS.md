# MW-WEB-AVATAR Agent Contract

Durable operating rules for coding agents in this repository.

## Agent Startup

1. Read this file.
2. Check `git status --short` and record pre-existing dirty/untracked state.
3. Work directly on `main`; never push directly to `main` without review (this repo uses trunk-based with PR review).
4. Read the task's source, tests, and acceptance criteria before editing.

## Mandatory Commands

Run from the repository root:

| Purpose      | Command                |
| ------------ | ---------------------- |
| Install      | `bun install`          |
| Build        | `bun run build`        |
| Typecheck    | `bun run typecheck`    |
| Lint         | `bun run lint`         |
| Format check | `bun run format:check` |

PowerShell rule: never chain with `&&`; use `;` and check `$LASTEXITCODE`.

## Git and Delivery

- **Branch**: work on feature branches; open PR to `main`. Never push directly to `main`.
- **Staging**: inspect `git status --short` before staging. Stage only task-owned files explicitly; never use `git add .` or `git add -A`.
- **Preserve state**: never revert or reformat pre-existing user changes. Treat untracked files as user-owned unless the task created them.
- **Commits**: Conventional Commits with task IDs where applicable. One coherent logical change per commit; never create empty commits.
- **Verification before commit**: run the relevant gates, review the full diff for secrets, `any`, debug output, and unrelated drift, then record exact commands and results.

## Definition of Done

Work is done only when all of the following hold:

- Acceptance criteria pass.
- An independent verifier has reviewed the change.
- Zero open P0 issues remain.
- The exact commit SHA is recorded.
- Required CI is green for that exact SHA.

Local verification, commit completion, and remote activation are distinct states; report the state that actually occurred.

## Workspace Structure

```
mw-web-avatar/
├── package.json                 # Root workspace config
├── packages/
│   ├── web/                     # @avatar/web — Next.js app (App Router)
│   └── avatar-db/               # @avatar/db — Firebase / Memory adapters
├── Dockerfile                   # Multi-stage production image used by compose build
├── docker-compose.prd.yml       # Coolify Docker Compose deployment
├── .env.example                 # Environment template
└── README.md
```

## Key Config Files

- `packages/web/next.config.mjs` — Next.js config (standalone output, CSP headers, transpilePackages)
- `packages/web/tsconfig.json` — TypeScript config with workspace path aliases
- `packages/web/package.json` — App dependencies + scripts
- `packages/avatar-db/package.json` — DB adapters (Firebase, Memory)

## Deployment

- **Platform**: Coolify (GitHub App source, Docker Compose build pack)
- **Domain**: `avatar.net.id`
- **Compose**: `/docker-compose.prd.yml` (builds the multi-stage Dockerfile)
- **Port**: 3001
- **Healthcheck**: `GET /api/health`
- **Auth**: mw-identity via `IDENTITY_*` env; `IDENTITY_SESSION_SECRET` injected by Coolify

## Security

- **No plaintext credentials**: Use Coolify environment variables for secrets.
- **AI default local-only**: No external AI egress without explicit allowlist.
- **Never commit secrets**: `.env.local`, `.env.production` are gitignored.

## Ownership Boundaries

- `@avatar/web` owns the Next.js app, routes, components, API routes.
- `@avatar/db` owns data adapters (Firebase, Memory) and shared types.

## Source-of-Truth Pointers

- Plan state: `.plan/mw-web-avatar-20261207/` (TaskOS)
- Coolify: `mcp__coolify__*` tools
- GitHub: `gh` CLI
