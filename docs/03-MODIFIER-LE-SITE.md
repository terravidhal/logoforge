# 03 — Modifier le site (dépôt privé)

## Lancer en local

```bash
git clone --recurse-submodules https://github.com/terravidhal/logoforge-site
cd logoforge-site
npm install
npm run dev        # http://localhost:3000 — `predev` copie logos-data/logos → public/logos
```

Aucune variable d'environnement n'est nécessaire en local : `NEXT_PUBLIC_SITE_URL` vide → les
liens utilisent `http://localhost:3000`. Modèle : `.env.example`.

## Où modifier quoi

| Je veux changer… | Fichier(s) |
|---|---|
| Un texte de la landing | `components/landing/*.tsx` |
| La FAQ | `lib/faqs.ts` |
| Les textes des catégories | `lib/category-copy.ts` (catégories elles-mêmes : `logos-data/data/categories.json`) |
| L'ordre des logos en tête de galerie | `lib/featured.ts` |
| Les liens du menu / pied de page, réseaux, email | `lib/site.ts` |
| Le logo Logoforge (partout : header, favicon, OG) | `lib/brand.ts` (+ `app/icon.svg`) |
| La doc publique du site | `app/docs/*` et `lib/docs-nav.ts` (l'ordre de `docsNav` fixe aussi les boutons Précédent / Suivant en bas de chaque page) |
| La pagination de la galerie | `components/gallery/gallery.tsx` → `PAGE_TILES`, `Pagination`, `pageList()` |
| Le builder de logo cloud | `components/cloud/*`, logique partagée dans `lib/cloud.ts` |
| Les sponsors | `lib/sponsors.ts` → voir [06-SPONSORS.md](06-SPONSORS.md) |
| Les couleurs / animations globales | `app/globals.css` (tokens + classes `lf-*`) |
| Le serveur MCP (outils) | `lib/mcp.ts` |
| Les couleurs du code (coloration syntaxique) | `lib/highlight.ts` (langages : bash, json, tsx, xml ; langage deviné depuis le libellé du bloc) + variables `--tok-*` dans `app/globals.css` |

⚠️ Next.js 16 a des changements importants : lire le guide concerné dans
`node_modules/next/dist/docs/` avant d'écrire du code (voir `AGENTS.md`).

## La galerie de la home : pagination

La galerie n'est plus en défilement infini : elle est découpée en **pages de 96 cases**, pour
qu'elle reste rapide quel que soit le nombre de logos.

| Règle | Détail |
|---|---|
| Taille d'une page | `PAGE_TILES = 96` : se divise par 3, 4, 6 et 8 → rangées toujours pleines, du mobile (3 colonnes) au grand écran (8) |
| Sponsors | Sur la galerie complète (sans recherche ni catégorie), les 3 cartes sponsor occupent le début de **chaque** page → 93 logos par page. Avec une recherche ou une catégorie : pas de sponsors, 96 logos par page |
| Aujourd'hui | 909 logos → **10 pages** (la dernière : 72 logos) |
| Boutons | `← Previous`, numéros, `Next →` (sur mobile, les flèches seules). Numéros compacts : page 1 → `1 2 3 4 … 10` ; page 5 → `1 … 4 5 6 … 10` ; page 10 → `1 … 7 8 9 10` (`pageList()`) |
| Adresse | La page est dans l'URL (`/?page=3`, absente pour la page 1) : lien partageable. Changer de page remonte en haut de la grille |
| Filtres | Une nouvelle recherche ou catégorie repart à la page 1 ; une page trop grande est ramenée à la dernière |
| Retour depuis une fiche logo | On retrouve la même page (dans l'URL) et la même position de défilement |

Pour changer le nombre de logos par page : modifier `PAGE_TILES` en gardant un multiple de 24
(divisible par 3, 4, 6 et 8), par exemple 48, 72, 96 ou 120.

## La doc publique : Précédent / Suivant

En bas de chaque page de `/docs`, deux cartes mènent à la page précédente et à la suivante, dans
l'ordre de `lib/docs-nav.ts` (Introduction → shadcn registry → React component → MCP server →
JSON API). Ajouter une page de doc = créer `app/docs/<page>/page.tsx` **et** l'ajouter à `docsNav`
à la bonne place : le menu et les boutons suivent automatiquement (`components/docs/docs-pager.tsx`).

## Vérifier avant de committer

```bash
npx tsc --noEmit
npm run lint
npm run build      # doit générer ~3 682 pages sans erreur
```

## Committer et pousser

```bash
git add -A
git status          # relire : ni captures/, ni .env, ni public/logos ne doivent apparaître
git commit -m "…"   # commits signés automatiquement (clé SSH), sans mention de Claude
git push
```

**Pousser sur `main` ne met PAS en production** (bloqué par `vercel.json`). La mise en ligne est
une étape séparée → [04-DEPLOIEMENT.md](04-DEPLOIEMENT.md).

## Fins de ligne

Les deux dépôts ont un `.gitattributes` (`eol=lf`) : Git normalise tout en LF. Les avertissements
« CRLF will be replaced by LF » sous Windows sont normaux et sans conséquence.

## Pièges connus (détails dans `starter-kit/11-LECONS-ET-PIEGES.md`)

- Les route handlers GET sont dynamiques par défaut dans Next ≥ 15 → `generateStaticParams`
  ou `dynamic = "force-static"`.
- L'état d'URL passe par `useSyncExternalStore` (pas `useSearchParams`) pour garder le rendu serveur.
- Dans Git Bash, les chemins qui commencent par `/` sont convertis en chemins Windows :
  préfixer par `MSYS_NO_PATHCONV=1` (ex. avec `vercel curl /r/stripe.json`).
- `.vercelignore` : toujours ancrer les règles avec `/` (une règle `docs` sans `/` avait exclu
  `components/docs/` et cassé le premier build).
