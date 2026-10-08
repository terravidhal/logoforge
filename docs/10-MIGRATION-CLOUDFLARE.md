# 10 — Migration de Logoforge vers Cloudflare Pages (à faire)

> Décidé le 8/10/2026, **en attente** : on termine d'abord Certifstudio, puis on reprend ici.

## Pourquoi

Le compte Vercel (offre gratuite Hobby) a **1 000 000 de requêtes CDN sur 30 jours glissants**. Le 8/10, on était à
**946 000**. Le plan Hobby n'a pas de date de remise à zéro : si on dépasse, Vercel **met en pause pendant 30 jours**,
et la pause peut toucher **tous les projets** du compte (Certifstudio, portfolio…). Passer en Pro (20 $/mois) lève
la pause immédiatement : c'est le filet de sécurité.

Mesures du 7/10 au 8/10, sur 24 h, avec `vercel metrics vercel.request.count -p <projet> --since 1d` :

| Projet | Requêtes / jour |
|---|---|
| **logoforge-site** | **~96 000** (dont ~49 000 sur `/opengraph-image`) |
| blockforge | ~9 400 |
| marsiledevs (portfolio) | ~2 900 |
| cvmalin | ~870 |
| certifstudio | ~210 |

- `/opengraph-image` : l'image d'aperçu affichée par une newsletter ou un annuaire (vrais navigateurs dans le monde
  entier, plus le proxy d'images de Gmail). **Corrigé le 8/10** (commit `f2e95ff`) : l'image est servie par jsDelivr
  depuis le dépôt public (`og/logoforge.png`, commit `a7277c3`), et l'ancienne adresse redirige de façon permanente.
- **Même sans elle, Logoforge fait ~40 000 requêtes/jour (~1,2 M/mois)** : pages de logos ~17 000, autres pages
  ~6 800, fichiers `_next/static` ~5 300, icônes ~1 000, `/mcp` ~1 000. Ce sont surtout de **vrais visiteurs**
  (très peu de robots). À lui seul, il dépasse donc l'offre gratuite de Vercel.
- **Pas de deuxième compte Vercel gratuit** pour répartir les sites : les règles d'usage de Vercel interdisent de
  contourner les limites, et ça risquerait la suspension des deux comptes.
- Certifstudio devra passer en **Vercel Pro dès qu'il vend** : l'offre gratuite interdit tout usage commercial.

## Ce que l'analyse a montré

Build Next (`next build`) : presque tout est **déjà prégénéré**.

- Statique : `/`, `/categories`, `/categories/[slug]` (30), `/logos/[slug]` (1 011 pages), leurs
  `opengraph-image` (1 011 PNG), `/api/logos.json`, `/api/logos/[slug].json`, `/r/[item].json`, `/r/registry.json`,
  `/docs/*`, `/cloud`, `/sponsors`, `/legal`, `sitemap.xml`, `robots.txt`, icônes.
- **Seulement 2 routes dynamiques** (~1 000 requêtes/jour) :
  - `/mcp` : serveur MCP (`lib/mcp.ts`, `mcp-handler`). Il lit les SVG sur le disque (`readFile`).
  - `/r/cloud.json` : nuage de logos shadcn, configuré par l'URL (`?logos=…&layout=…`).
- `revalidate = 86400` sur `/` et `/logos/[slug]` : seulement pour qu'une carte sponsor expirée disparaisse sans
  redéployer.

## Plan retenu : Cloudflare Pages

**Pourquoi Pages :**
- les fichiers statiques sont servis **gratuitement et sans limite de requêtes** ;
- seules les Functions comptent (100 000 par jour gratuites, on en utiliserait ~1 000) ;
- le **domaine reste chez Hostinger** : un simple CNAME pour le sous-domaine, et le portfolio, Certifstudio et les
  e-mails ne bougent pas.

Limites gratuites à surveiller : **20 000 fichiers** par déploiement (estimation ~8 000), 500 builds/mois,
20 min par build.

### Étapes

1. **Build « export statique »** activé par une variable (ex. `CF_EXPORT=1`) : `output: "export"` et
   `images.unoptimized`. La version Vercel reste intacte, on peut revenir en arrière à tout moment.
2. **`_headers` / `_redirects`** générés au build pour remplacer `headers()` et `redirects()` de `next.config.ts` :
   - SVG, sponsors et shoutouts gardés une semaine en cache ;
   - `/opengraph-image` redirigé vers jsDelivr.
3. **Pages Functions** pour `/mcp` et `/r/cloud.json`, avec le même code (`lib/mcp.ts`, `lib/cloud.ts`). Le serveur
   MCP lit les SVG via les fichiers du site (`env.ASSETS.fetch`) au lieu de `readFile`. Vérifier que `mcp-handler`
   tourne sur Workers (`nodejs_compat`) ; sinon, utiliser directement le SDK MCP (transport HTTP « streamable »).
4. **Sponsors** : une GitHub Action quotidienne (cron) déclenche un rebuild Cloudflare (deploy hook), à la place
   du `revalidate` de Vercel.
5. **Déploiement Git** : projet Pages relié au dépôt `terravidhal/logoforge-site`, chaque push sur `main` met en
   ligne. La CLI Cloudflare (`wrangler`) sert à lire les déploiements et les logs.
6. **Tests** : déployer sur l'adresse provisoire `*.pages.dev`, puis lancer **toute la suite e2e** contre elle
   (`BASE_URL` sur l'adresse Pages), plus des appels MCP réels (`tools/list`, `get_logo`).
7. **Bascule** : chez Hostinger, CNAME `logoforge` → `<projet>.pages.dev` (domaine personnalisé ajouté dans Pages).
   Vérifier HTTPS, `/mcp`, `/r/cloud.json`, sitemap et Search Console.
8. **Retour arrière** : remettre le CNAME vers Vercel, ce qui rétablit tout en quelques minutes. Garder le projet
   Vercel quelques semaines, puis le retirer pour libérer le quota.

### Ce qu'il faut de Terra

- `npx wrangler login` (compte Cloudflare existant, celui de R2), à lancer soi-même dans le terminal.
- Valider la bascule du CNAME après les tests.

## Autres économies possibles (si besoin avant la migration)

- `@vercel/analytics` : chaque page vue envoie aussi une requête à Vercel. À remplacer par Cloudflare Web
  Analytics (gratuit) après la migration.
- blockforge (~9 400/jour) : regarder ce qui consomme, même méthode (`--group-by requestPath`).
