# 02 — Stack technique (décidée, ne pas re-débattre)

> Tout ce qui suit a tourné en production sur Blockforge. Réutiliser tel quel ; ne changer une
> brique que si le produit l'exige vraiment (et le noter ici).

## Vue d'ensemble

| Couche | Choix | Version (Blockforge) | Pourquoi |
|---|---|---|---|
| Framework | **Next.js** (App Router, Turbopack) | `16.2.10` | SSR/SSG, routes API, `next/og`, déploiement Vercel natif |
| UI | **React** | `19.2.4` | |
| Langage | **TypeScript** | `^5` | |
| Styles | **Tailwind CSS v4** (`@tailwindcss/postcss`) + `tw-animate-css` | `^4` | Tokens CSS, `@utility`, pas de `tailwind.config` |
| Composants | **shadcn/ui** (style `base-nova`, base **Base UI** `@base-ui/react`) | `shadcn ^4.12` | Composants copiés dans le repo, 100 % modifiables |
| Icônes | `lucide-react` | `^1.23` | |
| Thème | `next-themes` (classe `.dark`, **sombre par défaut**) | `^0.4.6` | |
| Police | **Geist** + **Geist Mono** via `next/font/google` | | Identité, lisibilité |
| Base de données | **Postgres Neon** (prod) / **PGlite** (local, zéro config) | `@neondatabase/serverless ^1.1`, `@electric-sql/pglite ^0.5` | Gratuit, serverless |
| ORM | **Drizzle** (`drizzle-orm ^0.45`, `drizzle-kit ^0.31`) | | Schéma TS, `db:push` |
| Auth | **Better Auth** + plugin **magic link** (pas de mot de passe) | `^1.6` | Simple, sécurisé |
| Emails | **Resend** | `^6.16` | Magic links, invitations, alertes |
| Validation | **Zod** | `^4` | |
| Code highlight | `shiki` | `^4` | Blocs de code des docs |
| Palette de commandes | `cmdk` | | Recherche ⌘K |
| MCP (IA) | `@modelcontextprotocol/sdk` + `mcp-handler` | | Les éditeurs IA consomment le produit |
| Paiement | **Chariow** (webhook + API) | | Voir `07-PAIEMENTS-PLAYBOOK.md` |
| Hébergement | **Vercel** (plan Hobby) | | Voir `06-DEPLOIEMENT.md` |
| DNS | **Hostinger** (`terravidhal.me`) | | Voir `04-DOMAINE-HOSTINGER-VERCEL.md` |
| Scripts | `tsx` (`--env-file=.env`) | | Outils admin CLI |

> **Logoforge (2026-09)** : Next `16.3.6` / React `19.2.8`, sans DB ni auth (site statique).
> Composants de base copiés de Blockforge puis allégés (header sans compte, toggle sans `sky`).

## Initialiser un nouveau projet

```bash
npx create-next-app@latest mon-projet --ts --tailwind --eslint --app --turbopack --no-src-dir --import-alias "@/*"
cd mon-projet
npx shadcn@latest init            # style base-nova, baseColor neutral, CSS variables
npm i next-themes lucide-react drizzle-orm @neondatabase/serverless @electric-sql/pglite better-auth resend zod
npm i -D drizzle-kit tsx
```

Puis copier depuis Blockforge (adapter les noms) :
- `AGENTS.md` + `CLAUDE.md` (contenu : `@AGENTS.md`) — **la règle « ce n'est pas le Next.js que tu connais »**
- `lib/db/index.ts`, `lib/db/schema.ts` (tables Better Auth), `drizzle.config.ts`
- `lib/auth.ts`, `lib/auth-client.ts`, `lib/email.ts`, `lib/email-template.ts`, `lib/site.ts`, `lib/utils.ts`
- `components/theme-provider.tsx`, `theme-toggle.tsx`, `section.tsx`, `brand-mark.tsx`, `json-ld.tsx`,
  `site-header.tsx`, `site-footer.tsx`, `mobile-nav.tsx`, `toast.tsx`, `spam-note.tsx`, `error-state.tsx`
- `app/globals.css` (tokens + utilitaires signature — voir `03-DESIGN-SYSTEM.md`)
- `app/layout.tsx`, `robots.ts`, `sitemap.ts`, `opengraph-image.tsx`, `apple-icon.tsx`, `not-found.tsx`,
  `error.tsx`, `global-error.tsx`, `app/email-logo/route.tsx`

### `AGENTS.md` (à la racine de chaque projet)

```md
<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
```

## Structure de dossiers (convention)

```
app/
  layout.tsx            metadata globale, polices, ThemeProvider (dark par défaut)
  page.tsx              landing : Hero → Showcase → sections → Pricing → FAQ (+ JSON-LD)
  robots.ts  sitemap.ts  opengraph-image.tsx  apple-icon.tsx
  (pages)/page.tsx      chaque page : generateMetadata + canonical relatif
  api/…/route.ts        routes API (webhooks, actions)
  email-logo/route.tsx  logo PNG pour les emails (next/og)
components/
  ui/                   shadcn (généré, modifiable)
  landing/              sections de la home
  <domaine>/            composants métier (account, payment, …)
lib/
  site.ts               siteUrl, siteConfig (nom, tagline, description, liens), navLinks
  db/                   index.ts (double driver), schema.ts
  auth.ts auth-client.ts email.ts email-template.ts utils.ts
scripts/                outils CLI admin (tsx --env-file=.env)
docs/                   docs internes du projet
starter-kit/            CE KIT (copié de projet en projet)
```

## `lib/site.ts` — la source unique de vérité

```ts
const firstUrl = (...values: (string | undefined)[]) =>
  values.find((v) => v && v.trim().length > 0)?.trim() ?? "http://localhost:3000";
// ⚠️ une variable d'env vide ("") doit être ignorée : ne pas utiliser `??` seul.
export const siteUrl = firstUrl(process.env.NEXT_PUBLIC_SITE_URL, process.env.BETTER_AUTH_URL);

export const siteConfig = {
  name: "MonProduit",
  tagline: "…",
  description: "…",
  links: { x: "https://x.com/TerraVidhal", github: "https://github.com/terravidhal" },
};
```

## Base de données : un schéma, deux drivers

`lib/db/index.ts` : si `DATABASE_URL` est défini → **Neon HTTP** (Vercel) ; sinon → **PGlite**
embarqué dans `./.pglite` (dev local sans rien installer). Singleton global pour éviter les
verrous PGlite pendant le HMR. `next.config.ts` doit contenir :

```ts
const nextConfig = { serverExternalPackages: ["@electric-sql/pglite"] };
```

- Schéma : `lib/db/schema.ts` (tables Better Auth + tables métier).
- Appliquer : `npm run db:push` (script `drizzle-kit push`), **depuis sa machine** avec le
  `DATABASE_URL` de Neon. Ajouter une table = **additif**, sans risque.
- PGlite sous Windows : **chemin absolu** obligatoire (`path.resolve(process.cwd(), ".pglite")`).

## Auth : Better Auth + magic link

```ts
export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET ?? "dev-only-secret-change-me",
  baseURL: siteUrl,
  database: drizzleAdapter(db, { provider: "pg" }),
  plugins: [magicLink({ expiresIn: 300, sendMagicLink: async ({ email, url }) => sendMagicLinkEmail(email, url) })],
});
```

- Lever une erreur si `BETTER_AUTH_SECRET` manque en prod, **sauf** pendant `next build`
  (`process.env.NEXT_PHASE !== "phase-production-build"`).
- Pages privées (`/account`, `/login`) : `robots: { index: false }`.

## Emails : Resend

- Tous les envois passent par `lib/email.ts` ; templates HTML (tables + CSS inline, fond clair)
  + version texte dans `lib/email-template.ts`. Logo servi en PNG par `app/email-logo/route.tsx`.
- **Sans `RESEND_API_KEY`** (dev) : le lien est affiché dans la console serveur.
- Emails métier (invitations, alertes) = **best-effort, jamais de `throw`**.
- **Délivrabilité** : `AUTH_EMAIL_FROM = "Produit <login@terravidhal.me>"` (domaine vérifié
  dans Resend) + note « regardez vos spams » (`components/spam-note.tsx`).

## Scripts `package.json`

```json
"dev": "next dev", "build": "next build", "start": "next start", "lint": "eslint",
"db:push": "drizzle-kit push",
"admin:xxx": "tsx --env-file=.env scripts/xxx.ts"
```

## `.gitignore` à compléter

```
.env*  .pglite/  videos/  motion/  capture/  ui/  *.log  tsconfig.tsbuildinfo
```
Et dans `tsconfig.json` → `"exclude": ["node_modules", "ui", "motion", "capture"]`.
