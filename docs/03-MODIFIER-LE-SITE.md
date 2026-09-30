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
| La doc publique du site | `app/docs/*` et `lib/docs-nav.ts` |
| Le builder de logo cloud | `components/cloud/*`, logique partagée dans `lib/cloud.ts` |
| Les sponsors | `lib/sponsors.ts` → voir [06-SPONSORS.md](06-SPONSORS.md) |
| Les couleurs / animations globales | `app/globals.css` (tokens + classes `lf-*`) |
| Le serveur MCP (outils) | `lib/mcp.ts` |
| Les couleurs du code (coloration syntaxique) | `lib/highlight.ts` (langages : bash, json, tsx, xml ; langage deviné depuis le libellé du bloc) + variables `--tok-*` dans `app/globals.css` |

⚠️ Next.js 16 a des changements importants : lire le guide concerné dans
`node_modules/next/dist/docs/` avant d'écrire du code (voir `AGENTS.md`).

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
