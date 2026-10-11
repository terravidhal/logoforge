# 10 — Migration de Logoforge vers Cloudflare (Workers + fichiers statiques)

> **En ligne sur Cloudflare depuis le 8/10/2026** : https://logoforge.terravidhal.me est servi par le Worker
> `logoforge-site` (centre Cloudflare de Douala pour les visiteurs du Cameroun). Reste : mettre le projet Vercel en
> pause après quelques jours, et brancher la reconstruction de nuit (voir « Bascule faite »).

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

## État au 8/10 — ce qui est fait dans le code

Un seul dépôt, deux builds. Le build Vercel (`npm run build`) est inchangé. Le build Cloudflare se lance avec
`npm run build:cf` (`scripts/build-cf.mts`) :

1. `next build` avec `CF_EXPORT=1` : `output: "export"` dans `out/`, images non optimisées, logos servis par le
   site lui-même (`LOGOS_CDN=off` : sur Cloudflare le statique est gratuit et illimité). L'adresse publique vaut
   `https://logoforge.terravidhal.me` par défaut.
2. Les deux routes dynamiques s'appellent maintenant **`route.vercel.ts`** :
   - `pageExtensions` inclut `vercel.ts` seulement pour le build Vercel ;
   - sur Cloudflare, c'est le **Worker** `cloudflare/worker.ts` qui les sert, regroupé dans `out/_worker.js` ;
   - `_routes.json` n'envoie au Worker que `/mcp` et `/r/cloud.json`.
3. MCP : les outils sont dans `lib/mcp-tools.ts` (`registerTools`), communs aux deux hébergeurs.
   - Vercel : `lib/mcp.ts` (`mcp-handler`, lecture sur disque).
   - Cloudflare : SDK MCP `WebStandardStreamableHTTPServerTransport` (sans état), qui lit les SVG et les sources
     des composants dans les fichiers statiques (`/logos/…svg`, `/r/<slug>.json`).
   - Le nuage de logos : `lib/cloud-item.ts`, partagé.
4. `_headers` : SVG des logos (`/logos/*.svg`), sponsors et shoutouts en cache une semaine, `_next/static` un an,
   CORS sur `/api/*` et `/r/*`. `_redirects` : `/opengraph-image` → jsDelivr.
5. **Préchargement des pages** : Next écrit `logos/x/__next.logos/$d$slug/__PAGE__.txt`, alors que le navigateur
   demande `logos/x/__next.logos.$d$slug.__PAGE__.txt`. Le script renomme ces fichiers (sinon 404 et navigation
   plus lente).
6. Routes générées marquées `export const dynamic = "force-static"` (robots, sitemap, API, registry, images) :
   exigé par l'export, sans effet sur Vercel.
7. Vercel Web Analytics n'est chargé que sur Vercel (`NEXT_PUBLIC_HOST`).
8. **Sponsors** : `.github/workflows/cloudflare-daily.yml` reconstruit chaque nuit (3 h 17 UTC) via le secret
   GitHub `CF_PAGES_DEPLOY_HOOK`. Sans ce secret, l'action ne fait rien.

**Chiffres :**
- **12 598 fichiers** sur 20 000 autorisés ; ~12 fichiers par logo, donc place pour environ 600 logos de plus ;
  au-delà, il faudra réduire.
- Worker de **1,5 Mo** (limite gratuite : 3 Mo).

**Tests du 8/10 :**
- **Cloudflare en local** (`npx wrangler pages dev out --port 8788`), toute la suite e2e avec
  `E2E_BASE_URL=http://localhost:8788 npm run e2e` : **20/20**. Le test de recherche peut dépasser le délai quand
  le simulateur local est chargé ; seul, il passe 4/4.
- **Version Vercel** : `npm run e2e` **20/20**, unitaires **42/42**.

### Changement du 8/10 : Workers plutôt que Pages

À la création du projet, le tableau de bord de Cloudflare propose désormais les **Workers avec fichiers statiques**,
plutôt que Pages. C'est le même modèle :

- un fichier présent dans `out/` est servi comme fichier statique, **gratuit et illimité** ;
- seul ce qui ne correspond à aucun fichier lance le Worker : `/mcp`, `/r/cloud.json` et les adresses inconnues,
  renvoyées vers la page 404. Quota : 100 000 par jour en gratuit.

Ce qui a changé dans le code :

- `wrangler.toml` : `main = ".cloudflare/worker.js"` et `[assets] directory = "out"`, binding `ASSETS`,
  `not_found_handling = "404-page"`, `html_handling = "auto-trailing-slash"`.
- Le Worker est construit **hors de `out/`** (`.cloudflare/worker.js`), pour que son code ne soit pas publié.
- Plus de `_routes.json` : c'était le format de Pages. `_headers` et `_redirects` marchent pareil.
- Le build va chercher le sous-module `logos-data` s'il manque (`git submodule update --init`).
- `wrangler` ajouté aux dépendances de développement.
- Test local : `npx wrangler dev --port 8789`, puis `E2E_BASE_URL=http://localhost:8789 npm run e2e` → **20/20**.

## Prochaines étapes (dans l'ordre)

1. **Terra** : Cloudflare → Build → Compute → Workers & Pages → Create application → Import a repository →
   `terravidhal/logoforge-site`. Réglages :
   - Project name : `logoforge-site` (le même que `name` dans `wrangler.toml`) ;
   - Build command : `npm run build:cf` ;
   - Deploy command : `npx wrangler deploy` ;
   - Advanced settings → Build variables : `NODE_VERSION` = `22` ;
   - jeton d'API : laisser Cloudflare le créer.
2. Premier déploiement sur `logoforge-site.<compte>.workers.dev` →
   `E2E_BASE_URL=https://logoforge-site.<compte>.workers.dev npm run e2e`, puis des appels MCP réels.
3. Reconstruction de nuit : une fois le déploiement en place, ajouter un « deploy hook » (ou un jeton d'API) et le
   secret GitHub `CF_PAGES_DEPLOY_HOOK` (l'action `cloudflare-daily.yml` ne fait rien sans lui).
4. **Bascule** : dans le Worker → Settings → Domains & Routes → Custom domain `logoforge.terravidhal.me`. La zone DNS
   doit alors être sur Cloudflare : soit on y passe `terravidhal.me` (nameservers chez Hostinger, toutes les
   entrées DNS recopiées : Vercel, ImprovMX…), soit on garde Hostinger avec un CNAME vers `workers.dev` si
   Cloudflare l'accepte. **À décider avec Terra avant de toucher au DNS.**
5. Quelques jours sans souci → `vercel project pause logoforge-site`. Le projet reste là : `unpause` et le DNS
   remis vers Vercel suffisent pour revenir en arrière.

## Bascule faite le 8/10/2026

1. **Compte Cloudflare** : infiniterraetincelle@gmail.com (« Infiniterraetincelle@gmail.com's Account »,
   id `f0764892b7a81734505fa1f96179f52f`).
2. **Worker `logoforge-site`** relié au dépôt `terravidhal/logoforge-site` (Workers Builds) :
   - build `npm run build:cf`, déploiement `npx wrangler deploy`, variable `NODE_VERSION=22` ;
   - chaque push sur `main` met en ligne.
   - Premier build : 7 min, 12 594 fichiers.
3. **Zone DNS `terravidhal.me` déplacée vers Cloudflare** (offre Free, zone `062959f8a38a96beaa5b68b6051f6cfb`) :
   - les 15 enregistrements de Hostinger ont été recopiés à l'identique, en « DNS only » ;
   - vérification : chaque nom × type interrogé chez Hostinger et chez Cloudflare, **0 différence** ;
   - pas de DNSSEC ;
   - serveurs de noms changés avec la CLI Hostinger
     (`hostinger domains portfolio update-nameservers terravidhal.me --ns1 gabriella.ns.cloudflare.com
     --ns2 stanley.ns.cloudflare.com`). Les anciens étaient `byte.dns-parking.com` et `pixel.dns-parking.com`.
   - **Retour arrière** : remettre ces deux anciens serveurs. Rien n'a été supprimé chez Hostinger.
4. **`logoforge.terravidhal.me` → domaine personnalisé du Worker** :
   - le CNAME vers Vercel a été retiré de la zone Cloudflare ;
   - le domaine est attaché par l'API (`PUT /accounts/<id>/workers/domains`) ;
   - HTTPS valide.
5. **Vérifié** :
   - e2e **20/20** sur le vrai domaine. Chrome a été forcé vers l'IP Cloudflare, car la box de Terra gardait
     l'ancienne réponse en cache quelques minutes ;
   - MCP : 6 outils ;
   - portfolio, Certifstudio, Blockforge, CVMalin répondent (toujours sur Vercel) ;
   - MX ImprovMX en place.
6. **Clé d'API Cloudflare** : jeton « Claude Code - migration DNS » (Zone Edit, DNS Edit, Workers Scripts Edit),
   **valable jusqu'au 08/11/2026**, rangé dans `~/.cloudflare-token` (jamais dans le dépôt ni dans le chat).

### Encore à faire

- [ ] Terra : e-mail test vers `vidhal@terravidhal.me` (réception ImprovMX) et connexion à Certifstudio par lien
  magique (envoi Resend).
- [x] **11/10 : projet Vercel `logoforge-site` mis en pause** par Terra. Vercel exige une confirmation tapée à la
  main, impossible depuis l'agent. Vérifié : `logoforge-site.vercel.app` répond 503, le domaine répond 200 depuis
  Cloudflare, MCP OK. Pour revenir en arrière : `vercel project unpause logoforge-site` et remettre le CNAME.
- [ ] Reconstruction de nuit (sponsors) : Workers Builds n'a pas de « deploy hook » comme Pages. Adapter
  `.github/workflows/cloudflare-daily.yml` pour déclencher un build par l'API (trigger Workers Builds) ou faire
  `wrangler deploy` depuis l'action, avec un jeton dédié en secret GitHub.
- [ ] Optionnel : `preview_urls = false` dans `wrangler.toml` (avertissement au déploiement).

## Autres économies possibles (si besoin avant la migration)

- `@vercel/analytics` : chaque page vue envoie aussi une requête à Vercel. À remplacer par Cloudflare Web
  Analytics (gratuit) après la migration.
- blockforge (~9 400/jour) : regarder ce qui consomme, même méthode (`--group-by requestPath`).
