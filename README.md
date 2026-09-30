# Logoforge — site

The website at **logoforge.terravidhal.me**: gallery, logo pages, logo cloud builder, docs,
shadcn registry (`/r/*`), MCP server (`/mcp`) and JSON API (`/api/*`).

> **Private repository.** The logo set, its pipeline and the generated components live in
> the public repository `terravidhal/logoforge`, mounted here as a Git submodule at
> `logos-data/`. The landing uses premium Blockforge blocks: this code is not open source.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui
(base-nova) · next-themes · mcp-handler · Vercel. Fully static except `/mcp` and
`/r/cloud.json`. No database, no auth.

## Develop

```bash
git clone --recurse-submodules <this repo>   # or: git submodule update --init
npm install
npm run dev          # http://localhost:3000 (predev copies logos-data/logos → public/logos)
npx tsc --noEmit && npm run lint
npm run build
```

Logo pipeline (runs inside `logos-data/`):

```bash
npm run logos:import    # rebuild SVGs, components, manifest, review sheets
npm run logos:analyze   # detect badge icons for knockout monos (needs local Chrome)
npm run logos:check     # validate the set
```

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public origin, used in install commands, registry and sitemap. Empty locally. |

## Where things are

| Path | What |
|---|---|
| `app/` | routes: `/`, `/logos/[slug]`, `/categories/[slug]`, `/cloud`, `/docs/*`, `/sponsors`, `/legal`, `/r/*`, `/api/*`, `/mcp` |
| `lib/logos.ts` | server-only access to the manifest |
| `lib/cloud.ts` | logo cloud config + generated code (shared by UI, registry, MCP) |
| `lib/registry.ts` · `lib/mcp.ts` · `lib/api.ts` | the three machine interfaces |
| `lib/sponsors.ts` | sponsor slots — add a booking here |
| `starter-kit/` | the method shared across products (read `00-LIRE-EN-PREMIER.md`) |
| `docs/` | internal handbook (FR): architecture, logos & contributions, deploy, registry, sponsors, accounts — start at [`docs/README.md`](docs/README.md) |
