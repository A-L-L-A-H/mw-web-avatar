# MW-WEB-AVATAR

**AVATAR — Agak Nakal, Kerja Kelar · 06°S**

Independent systems workshop website. Products: RADAR (network analytics), E-ISP (portable ISP billing), CALO (public MoE AI gateway). Services: CONNECT, HOST, BUILD, RUN.

## Stack

- **Next.js 16** (App Router, Turbopack dev, standalone output)
- **React 19** + TypeScript 5.7
- **Tailwind CSS 4** + shadcn/ui + @moonwitness/ui + @moonwitness/assets
- **Motion** for animation
- **Bun 1.4.5** package manager + runtime
- **Workspace monorepo**: `@avatar/web`, `@avatar/ui`, `@avatar/db`

## Quick Start

```bash
# Install
bun install

# Dev server (port 3001)
bun run dev

# Build (production)
bun run build

# Typecheck
bun run typecheck

# Lint
bun run lint

# Format check
bun run format:check
```

## Environment

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

Required for full functionality:

- `APP_URL` — canonical origin (e.g., `https://avatar.net.id`)
- `NEXT_PUBLIC_DB_PROVIDER` — `firebase` or `memory`
- Firebase keys (when using firebase provider)

Optional:

- `RADAR_API_URL` — enables live RADAR workbench mode
- `NEXT_PUBLIC_CALO_API_URL` — CALO gateway for playground

## Workspace Structure

```
mw-web-avatar/
├── package.json                 # Root workspace config
├── packages/
│   ├── web/                     # @avatar/web — Next.js app
│   ├── ui/                      # @avatar/ui — Split-A brand components + tokens
│   └── avatar-db/               # @avatar/db — Firebase / Memory adapters
├── Dockerfile                   # Multi-stage production image
├── .env.example                 # Environment template
└── README.md
```

## Deployment (Coolify)

1. Connect Git repository (GitHub: `A-L-L-A-H/mw-web-avatar`)
2. Build Pack: **Dockerfile**
3. Port: **3001**
4. Domain: **avatar.net.id** (Coolify manages TLS via Let's Encrypt)
5. Environment variables from `.env.example` → Coolify **Environment** tab

Healthcheck endpoint: `GET /api/health` (returns `{ "status": "ok" }`)

## Products

| Product | Route             | Description                                      |
| ------- | ----------------- | ------------------------------------------------ |
| RADAR   | `/products/radar` | Local-first network analytics for MikroTik       |
| E-ISP   | `/products/e-isp` | Portable ISP billing on top of RADAR             |
| CALO    | `/products/calo`  | Public MoE AI gateway with 5 specialist personas |

## Services

| Service | Route               | Focus                       |
| ------- | ------------------- | --------------------------- |
| CONNECT | `/services/connect` | Networks & Wi-Fi            |
| HOST    | `/services/host`    | Private servers & home turf |
| BUILD   | `/services/build`   | Apps & automation           |
| RUN     | `/services/run`     | Keeping things alive        |

## Brand

AVATAR identity: **Split-A** — 22° diagonal cut, Sang Saka Merah (#CE1126) over Perak Kapur (#ECE8DF). Tokens in `@moonwitness/ui` (`tokens.css`, `tokens.json`) and `@avatar/ui`.

## License

Private — AVATAR Systems Workshop. All rights reserved.
