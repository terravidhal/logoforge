# 05 — Registry shadcn, serveur MCP, API JSON

Les trois interfaces « machine » partagent les mêmes données (`logos-data/data/logos.json` +
`logos-data/components/`) et le même générateur de logo cloud (`lib/cloud.ts`).

## 1. Registry shadcn

| Route | Rôle | Rendu |
|---|---|---|
| `/r/registry.json` | Index de tous les items | statique |
| `/r/<slug>.json` | Un logo (son composant `components/logos/<slug>.tsx`) | statique (909 pages) |
| `/r/cloud.json?logos=a,b,c&…` | Une section logo cloud + ses logos en dépendances | dynamique (dépendances construites depuis l'origine de la requête) |

Code : `lib/registry.ts`, `app/r/*`. Documentation publique : `/docs/shadcn`.

Côté utilisateur :

```json
// components.json
{ "registries": { "@logoforge": "https://logoforge.terravidhal.me/r/{name}.json" } }
```
```bash
npx shadcn@latest add @logoforge/stripe @logoforge/m-pesa
```

Testé en réel le 2026-09-30 : fonctionne.

### Annuaire officiel shadcn

Pour que `@logoforge` soit connu **sans** config (`npx shadcn add @logoforge/stripe` directement),
il faut figurer dans l'annuaire `apps/v4/registry/directory.json` du dépôt `shadcn-ui/ui`.

| | |
|---|---|
| **PR** | **https://github.com/shadcn-ui/ui/pull/12065** — « feat(registry): add @logoforge to the registry directory » |
| Ouverte le | 2026-09-30, avec un commentaire mentionnant @shadcn |
| Statut à l'ouverture | ouverte, fusionnable ; commits signés ✅, Socket ✅, Vercel Security ✅ ; « Vercel – ui : Authorization required » = normal pour un fork |
| **Résultat** | ✅ **Accepté le 2026-10-02** : shadcn a regroupé 10 registries dans **https://github.com/shadcn-ui/ui/pull/12105** (fusionnée) et fermé #12065 avec « Thanks, added this to #12105 ». `@logoforge` figure dans https://ui.shadcn.com/r/registries.json |
| Fork utilisé | `D:\TERRA_F\TECH\ssass_avc_fable\ui` → `github.com/terravidhal/ui`, branche `add-logoforge-registry` |
| Précédents acceptés | Saaskit (#10494, avril 2026), Blockforge (#11449, août 2026) |

Conséquence : `npx shadcn add @logoforge/<logo>` fonctionne **sans aucune configuration** (testé dans un projet vierge). Le site, le README public et le serveur MCP le disent ; la déclaration manuelle dans `components.json` reste documentée pour les anciennes versions du CLI.

À savoir : shadcn traite souvent les ajouts à l'annuaire **par lots** — une PR fermée sans fusion n'est pas un refus, lire son dernier commentaire.

**Si un mainteneur demande une modification** : dans le fork, rester sur la branche
`add-logoforge-registry`, modifier `apps/v4/registry/directory.json`, commit **signé** et **sans
mention de Claude**, `git push`. La PR se met à jour toute seule.

**Refaire la même chose pour un futur produit** :

```bash
cd D:/TERRA_F/TECH/ssass_avc_fable/ui
git fetch upstream main
git checkout -b add-<produit>-registry upstream/main
# ajouter l'entrée dans apps/v4/registry/directory.json, dans l'ordre alphabétique :
#   name "@<produit>", homepage, url ".../r/{name}.json", description, author, logo (SVG en fill='var(--foreground)')
git commit -am "feat(registry): add @<produit> to the registry directory"
git push -u origin add-<produit>-registry
gh pr create -R shadcn-ui/ui --base main --head terravidhal:add-<produit>-registry
```

Le registry doit être **en ligne et testé** avant d'ouvrir la PR. Règles de validation (CI shadcn) :
nom `@[a-zA-Z0-9][a-zA-Z0-9_-]*`, `{name}` dans l'URL, pas de doublon, pas d'espace de noms réservé
(`@shadcn`, `@ui`, `@blocks`…), pas de champ en plus.

## 2. Serveur MCP (`/mcp`)

Pour Claude, Cursor, Windsurf, VS Code. Code : `lib/mcp.ts`, `app/mcp/route.ts` (dynamique ;
`next.config.ts` → `outputFileTracingIncludes` pour embarquer les fichiers de logos).

```bash
claude mcp add --transport http logoforge https://logoforge.terravidhal.me/mcp
```

Outils : `search_logos`, `list_categories`, `get_logo`, `get_logo_svg`, `get_logo_component`,
`build_logo_cloud`. Documentation publique : `/docs/mcp`.

Test rapide :

```bash
curl -s -X POST https://logoforge.terravidhal.me/mcp \
  -H "Content-Type: application/json" -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"search_logos","arguments":{"query":"mpesa"}}}'
```

## 3. API JSON

| Route | Contenu |
|---|---|
| `/api/logos.json` | Tous les logos |
| `/api/logos/<slug>.json` | Un logo, avec ses sources |
| `/logos/<slug>/<variant>.svg` | Les fichiers (`icon`, `icon-mono`, `icon-dark`, `wordmark`, `wordmark-dark`) |

Statique, sans clé, CORS ouvert. Code : `lib/api.ts`, `app/api/*`. Documentation publique : `/docs/api`.

## SEO

`/sitemap.xml` (toutes les pages logo et catégorie), `/robots.txt` (bloque `/mcp` et `/r/`),
JSON-LD sur les pages, images OG générées (`/opengraph-image`, `/logos/<slug>/opengraph-image`).
