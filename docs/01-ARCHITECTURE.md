# 01 — Architecture : privé, public, et comment ils se parlent

## Deux dépôts, un seul projet

```
logoforge-site  (PRIVÉ)                     logoforge  (PUBLIC, MIT)
github.com/terravidhal/logoforge-site       github.com/terravidhal/logoforge
┌───────────────────────────────┐           ┌──────────────────────────────┐
│ app/, components/, lib/ …     │           │ logos/<slug>/*.svg  (909)    │
│ landing (blocs Blockforge)    │  sous-    │ components/<slug>.tsx (909)  │
│ builder /cloud, /sponsors     │  module   │ data/*.json (manifest …)     │
│ docs/, starter-kit/           │ ───────►  │ scripts/ (import/analyze/…)  │
│ logos-data/  ─────────────────┼──────────►│ README, LICENSE, CoC, CI     │
└───────────────────────────────┘           └──────────────────────────────┘
```

### Pourquoi deux dépôts ?

Le site utilise des **composants premium de Blockforge** (landing, effets, sections) : ce code
est payant, il **ne peut pas** être open source. Les **logos**, eux, sont libres (sources CC0)
et c'est ce que la communauté doit pouvoir voir, forker et enrichir.

| | Dépôt privé `logoforge-site` | Dépôt public `logoforge` |
|---|---|---|
| Contient | Tout le site : landing, galerie, pages logo, builder `/cloud`, `/sponsors`, `/legal`, docs, registry, MCP, API, `docs/`, `starter-kit/` | Les SVG, les composants générés, le manifest, le pipeline d'import, la CI |
| Visibilité | Toi seul | Tout le monde |
| Licence | Aucune (propriétaire) | MIT pour l'outillage ; artwork CC0 / domaine public / marques (voir `CREDITS.md`) |
| Contributions externes | Non | Oui, par pull request |

Vérifié à la publication : les 909 composants publics n'importent **que** `react` ; aucun
code Blockforge ni aucun code du site n'est dans le dépôt public. Seul le README mentionne
Blockforge (lien « sibling of »).

## Le sous-module Git (`logos-data/`)

Dans le dépôt privé, `logos-data/` n'est **pas une copie** : c'est un pointeur vers **un commit
précis** du dépôt public (déclaré dans `.gitmodules`).

- Quand le dépôt public avance (nouveau logo, PR fusionnée), le site **ne change pas tout seul** :
  il faut mettre à jour le pointeur (voir [02](02-LOGOS-ET-CONTRIBUTIONS.md#mettre-le-site-à-jour-après-un-changement-de-logos)).
- Cloner le site avec les logos : `git clone --recurse-submodules https://github.com/terravidhal/logoforge-site`
  (ou `git submodule update --init` après un clone simple).
- Vercel récupère le sous-module tout seul (il est public, pas d'accès à donner).

## Comment les logos arrivent sur le site

```
logos-data/logos/<slug>/*.svg ──(npm run dev / build : scripts/sync-logos.ts)──► public/logos/  → servi à /logos/<slug>/<variant>.svg
logos-data/data/logos.json    ──(lib/logos.ts, server-only)──────────────────► pages, sitemap, API, MCP
logos-data/components/*.tsx   ──(lib/registry.ts)────────────────────────────► /r/<slug>.json (shadcn)
```

`public/logos/` est **généré** à chaque `dev`/`build` : il est dans `.gitignore`, ne jamais l'éditer.

## Carte du dépôt privé

| Chemin | Rôle |
|---|---|
| `app/page.tsx` | Landing (hero, marquee, ship-ways, teaser cloud, orbite MCP, marques africaines, FAQ, CTA) |
| `app/logos/[slug]/` | Une page par logo (SEO) + son image OG |
| `app/categories/` | Liste et pages de catégories |
| `app/cloud/` | Générateur de logo cloud (grid / marquee / bento, drag and drop) |
| `app/docs/` | Documentation publique du site (shadcn, React, MCP, API) |
| `app/sponsors/` | Offre sponsor (carte galaxie néon) |
| `app/legal/` | Mentions, marques, procédure de retrait sous 72 h |
| `app/r/` | Registry shadcn : `registry.json`, `[item]` (un logo), `cloud.json` (dynamique) |
| `app/api/` | API JSON statique |
| `app/mcp/route.ts` | Serveur MCP (dynamique) |
| `app/sitemap.ts`, `app/robots.ts` | SEO |
| `components/landing/` | Sections de la landing (**blocs Blockforge premium**) |
| `components/gallery/`, `components/logo/` | Galerie paginée (96 cases par page, `?page=N`), aperçu, actions copier/télécharger |
| `components/docs/` | Menu de la doc (`docs-sidebar`), boutons Précédent / Suivant (`docs-pager`), mise en forme (`prose`) |
| `components/cloud/` | Builder, aperçu, drag and drop |
| `components/sponsors/` | Carte sponsor, badges or, carte galaxie |
| `components/ui/` | Primitives shadcn (base-nova) — à garder, indispensables au build |
| `lib/site.ts` | URL du site, liens, email de contact (assemblé côté client) |
| `lib/logos.ts` | Accès au manifest (serveur uniquement) |
| `lib/featured.ts` | Ordre des premiers logos de la galerie |
| `lib/cloud.ts` | Config + code généré des logo clouds (partagé UI / registry / MCP) |
| `lib/registry.ts`, `lib/mcp.ts`, `lib/api.ts` | Les trois interfaces machine |
| `lib/sponsors.ts` | Réservations sponsors |
| `lib/faqs.ts`, `lib/category-copy.ts` | Textes |
| `scripts/sync-logos.ts` | Copie `logos-data/logos` → `public/logos` |
| `vercel.json` | Désactive le déploiement auto depuis `main` |
| `.vercelignore` | Ce qu'on n'envoie pas à Vercel |

## Carte du dépôt public (`logos-data/`)

| Chemin | Rôle |
|---|---|
| `data/curation.json` | **La liste** des logos livrés et leur source (à éditer) |
| `data/overrides.json` | Corrections manuelles, chacune avec sa `reason` (à éditer) |
| `data/additions/<slug>/` | Logos ajoutés à la main (`icon.svg` + `source.json`) |
| `data/categories.json` | Les catégories |
| `data/logos.json` | **Généré** : le manifest complet |
| `data/backgrounds.json` | **Généré** : détection des icônes « badge » |
| `logos/`, `components/` | **Générés** |
| `scripts/import.ts`, `analyze.ts`, `check.ts` | Le pipeline |
| `sources.lock.json` | Versions figées de Simple Icons et gilbarbara/logos |
| `reports/` | Planches de revue visuelle (`review-NN.html`) + rapport d'import |
| `.github/workflows/check.yml` | CI : `npm run check` sur chaque PR et push |

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind v4 · shadcn/ui base-nova
(Base UI) · next-themes (sombre par défaut) · Geist · lucide · mcp-handler · zod. Pas de base de
données, pas d'authentification. Tout est statique sauf `/mcp` et `/r/cloud.json` ; la home et
les pages logo sont régénérées une fois par jour (`revalidate = 86400`) pour faire expirer les
sponsors.
