# 09 — Tests

> Ajoutés le 2026-10-07. À lancer **avant chaque push** sur `main` (chaque push part en production).

## Les commandes

```bash
npm test          # tests unitaires (Vitest) — ~10 s
npm run e2e       # tests de bout en bout (Playwright) — ~2-3 min, compile le site la 1re fois
npm run test:watch  # unitaires en continu pendant qu'on code
```

`npm run e2e` compile une version de production dans `.next-e2e/` (jamais committé, jamais envoyé
à Vercel), la sert sur **http://localhost:3210** et la pilote dans Chrome, sur ordinateur et sur
téléphone (Pixel 7). Les logos y restent sur les fichiers du site (`LOGOS_CDN=off`) : la suite ne
dépend pas de jsDelivr. Si un serveur tourne déjà sur 3210, il est réutilisé (le relancer après
une modification du code).

## Ce qui est couvert

### Unitaires (`lib/*.test.ts`, `tests/*.test.ts`) — 42 tests

| Fichier | Vérifie |
|---|---|
| `lib/logos.test.ts` | Catalogue : ≥ 971 logos, slugs uniques en kebab-case, **chaque variante a son SVG et aucun SVG orphelin**, catégories connues, une source par variante, couleurs valides, ordre de la galerie (vedettes puis alphabétique), aucune donnée serveur envoyée au navigateur, logos similaires |
| `lib/registry-api.test.ts` | Registry shadcn **validé par le schéma officiel de shadcn** (index + item), **chaque logo a un composant servable**, route `/r/<slug>.json` (200, CORS, 404), extrait `components.json` ; API JSON (URL absolues, comptes, `/api/logos/<slug>.json` avec sources et licences) |
| `lib/mcp.test.ts` | Serveur MCP piloté comme un vrai client (JSON-RPC sur `/mcp`) : présentation, **les 6 outils déclarés en lecture seule**, recherche, détails, SVG brut (sans script), erreurs claires, catégories, composant, logo cloud |
| `lib/cloud.test.ts` | Logo cloud : lecture du lien (logos inconnus, doublons, max 12, options invalides), aller-retour config ↔ lien, colonnes, code généré (imports, ordre, **titre impossible à injecter**), marquee, commande d'installation |
| `lib/small-helpers.test.ts` | Recherche (Next.js = next-js = nextjs, accents, classement), noms de composants (uniques, valides), couleur de marque lisible, sponsors (carte visible jusqu'au dernier jour inclus) |
| `lib/logo-src.test.ts` | Adresse des logos : fichiers du site, ou jsDelivr épinglé au commit des logos |
| `tests/logos-check.test.ts` | Lance le contrôle des logos existant (`logos:check`) : SVG sûrs, viewBox, licences CC0 / autorisées, fichiers déclarés / orphelins |

### Bout en bout (`e2e/`) — 20 tests (13 ordinateur + 7 téléphone)

| Fichier | Vérifie |
|---|---|
| `e2e/visitor.spec.ts` | Accueil (logos réellement chargés, aucun cassé, section « Shared by builders ») · recherche de la galerie puis effacement · page catégorie · page d'un logo (commande d'installation, **téléchargement** du SVG, **copie** dans le presse-papiers) · Logo cloud (lien et code mis à jour) · toutes les pages de doc, Sponsors, Legal, Catégories · page 404 · menu ☰ sur téléphone |
| `e2e/machines.spec.ts` | Registry shadcn, item du logo cloud, API JSON, serveur MCP, **cache d'une semaine sur les SVG**, robots.txt et sitemap |

## Quand un test échoue

- Lire le message : il dit quel logo, quelle page ou quel outil est en cause.
- Les traces Playwright des échecs sont dans `test-results/` (`npx playwright show-trace <fichier>`).
- Le message `[WebServer] Error: Internal: NoFallbackError` pendant `npm run e2e` est normal : c'est
  Next.js qui journalise la page 404 testée volontairement.

## Ajouter un test

- Une règle sur les données ou une fonction de `lib/` → un `*.test.ts` à côté du fichier.
- Un parcours dans le navigateur → `e2e/*.spec.ts`. Préférer les rôles et les libellés
  (`getByRole`, `getByLabel`) aux classes CSS, et attendre `networkidle` avant de taper dans un champ
  (sinon la frappe part avant que la page soit interactive).
