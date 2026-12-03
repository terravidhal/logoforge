# Kits V4 — Lot 1 (#1–57)

> Branche : `v4-tous` (`site` + sous-module `logos-data`). Date des vérifications :
> 2026-12-02. Périmètre : les **57 logos du Lot 1** de
> [`docs/V4-LISTE.md`](../docs/V4-LISTE.md). Aucun `git push`, aucun déploiement, aucune
> modification du code du site. La règle de provenance de la V2/V3 est inchangée : uniquement
> un fichier publié par la marque, sur son domaine officiel ou son dépôt GitHub officiel ;
> aucun site tiers, aucune vectorisation d'image, aucune recomposition icône + texte.

## 1. En une phrase

Sur les 57 logos du Lot 1, **42 marques** ont reçu au moins un fichier officiel et **82 fichiers
SVG** ont été ajoutés ; **15 marques** restent sans aucune version officielle et sont documentées
dans un `absent.json` avec les pages vérifiées. Les fichiers proviennent des kits ZIP officiels
(Flutter, Expo, Remix), des pages Brand (Flutter, Ember, Preact, Solid, Remix, AdonisJS, Symfony,
Gridsome, Cordova) et des dépôts GitHub officiels (Electron, Hugo, Hono, Fresh, Marko, Quarkus
via Commonhaus, etc.).

## 2. Bilan chiffré

Chiffres dérivés de `data/logos.json` avant (`HEAD`) et après `npm run logos:import` :

| Indicateur | Avant | Après | Δ |
|---|---:|---:|---:|
| Logos avec au moins une version officielle | 96 | 138 | **+42** |
| Fichiers officiels (toutes marques) | 294 | 376 | **+82** |
| dont icône | 80 | 110 | +30 |
| dont lockup horizontal | 56 | 75 | +19 |
| dont lockup vertical | 14 | 19 | +5 |
| dont wordmark | 17 | 21 | +4 |
| Logos du Lot 1 avec ≥ 1 version | 0 / 57 | **42 / 57** | +42 |
| Logos du Lot 1 sans aucune version | 57 | **15** | −42 |

Les 57 logos du Lot 1 n'avaient aucun dossier `data/variants/<slug>/` au départ, par
construction (la liste V4 exclut les 120 logos déjà traités).

## 3. Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. Les variantes de ton (`-dark`, `-mono`, `-inverse`, `-canvas`) sont des
extras et ne comptent pas comme canoniques manquantes. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 1 | `flutter` | Flutter | 4 | icon-dark, H, H-dark, V-dark | icon, V, WM | flutter.dev/brand + ZIP officiel |
| 2 | `electron` | Electron | 2 | icon, H | V, WM | github.com/electron/website |
| 3 | `jquery` | jQuery | 0 | — | icon, H, V, WM | brand.jquery.org |
| 4 | `ionic` | Ionic | 0 | — | icon, H, V, WM | ionic.io/brand |
| 5 | `ember` | Ember | 3 | icon, WM, V | H | emberjs.com/brand |
| 6 | `preact` | Preact | 4 | icon, icon-dark, H, H-dark | V, WM | preactjs.com/branding |
| 7 | `solidjs` | Solid | 4 | icon, icon-dark, H, H-dark | V, WM | solidjs.com/media |
| 8 | `qwik` | Qwik | 2 | icon, H | V, WM | qwik.dev |
| 9 | `remix` | Remix | 4 | icon, icon-dark, WM, WM-dark | H, V | remix.run/brand + ZIP officiel |
| 10 | `sveltekit` | SvelteKit | 1 | icon | H, V, WM | github.com/sveltejs/svelte.dev |
| 11 | `gatsby` | Gatsby | 1 | H | icon, V, WM | gatsbyjs.com |
| 12 | `hugo` | Hugo | 1 | H | icon, V, WM | github.com/gohugoio/hugoDocs |
| 13 | `jekyll` | Jekyll | 0 | — | icon, H, V, WM | jekyllrb.com |
| 14 | `docusaurus` | Docusaurus | 1 | icon | H, V, WM | docusaurus.io |
| 15 | `vitepress` | VitePress | 2 | icon, V | H, WM | vitepress.dev |
| 16 | `symfony` | Symfony | 4 | H, V, H-dark, V-dark | icon, WM | symfony.com/logo |
| 17 | `ruby-on-rails` | Ruby on Rails | 1 | H | icon, V, WM | github.com/rails/website |
| 18 | `fastify` | Fastify | 1 | icon | H, V, WM | fastify.dev |
| 19 | `hono` | Hono | 2 | icon, icon-mono | H, V, WM | github.com/honojs/hono |
| 20 | `phoenix` | Phoenix | 1 | icon | H, V, WM | phoenixframework.org |
| 21 | `sinatra` | Sinatra | 0 | — | icon, H, V, WM | sinatrarb.com |
| 22 | `xamarin` | Xamarin | 0 | — | icon, H, V, WM | dotnet.microsoft.com |
| 23 | `nativescript` | NativeScript | 0 | — | icon, H, V, WM | nativescript.org |
| 24 | `cordova` | Apache Cordova | 3 | H, H-dark, WM-dark | icon, V, WM | cordova.apache.org/artwork |
| 25 | `capacitorjs` | Capacitor | 0 | — | icon, H, V, WM | capacitorjs.com |
| 26 | `tauri` | Tauri | 2 | icon, H-dark | H, V, WM | tauri.app |
| 27 | `wails` | Wails | 2 | H, H-dark | icon, V, WM | wails.io |
| 28 | `qt` | Qt | 0 | — | icon, H, V, WM | qt.io/brand |
| 29 | `expo` | Expo | 2 | icon, H | V, WM | github.com/expo/logos + ZIP officiel |
| 30 | `meteor` | Meteor | 0 | — | icon, H, V, WM | meteor.com |
| 31 | `polymer` | Polymer | 1 | icon | H, V, WM | polymer-library.polymer-project.org |
| 32 | `backbone` | Backbone | 0 | — | icon, H, V, WM | backbonejs.org |
| 33 | `koa` | Koa | 0 | — | icon, H, V, WM | koajs.com |
| 34 | `lit` | Lit | 2 | icon, H | V, WM | lit.dev |
| 35 | `quarkus` | Quarkus | 3 | icon, H, V | WM | github.com/commonhaus/artwork |
| 36 | `adonisjs` | AdonisJS | 4 | icon, icon-dark, H, H-dark | V, WM | adonisjs.com/brand (SVG inline) |
| 37 | `alpinejs` | Alpine.js | 1 | H | icon, V, WM | alpinejs.dev |
| 38 | `cakephp` | CakePHP | 2 | icon, WM-dark | H, V, WM | cakephp.org |
| 39 | `codeigniter` | CodeIgniter | 1 | icon | H, V, WM | codeigniter.com |
| 40 | `eleventy` | Eleventy | 1 | WM-dark | icon, H, V, WM | 11ty.dev |
| 41 | `feathersjs` | Feathers | 1 | icon | H, V, WM | feathersjs.com |
| 42 | `fresh` | Fresh | 2 | icon, WM | H, V | github.com/denoland/fresh |
| 43 | `gin` | Gin | 0 | — | icon, H, V, WM | gin-gonic.com |
| 44 | `gridsome` | Gridsome | 4 | icon, icon-dark, H, H-dark | V, WM | gridsome.org/logo |
| 45 | `hanami` | Hanami | 0 | — | icon, H, V, WM | hanamirb.org |
| 46 | `hapi` | hapi | 1 | V | icon, H, WM | hapi.dev |
| 47 | `hexo` | Hexo | 1 | icon | H, V, WM | hexo.io |
| 48 | `htmx` | htmx | 1 | icon | H, V, WM | htmx.org |
| 49 | `hyperapp` | Hyperapp | 0 | — | icon, H, V, WM | hyperapp.dev |
| 50 | `inferno` | Inferno | 0 | — | icon, H, V, WM | infernojs.org |
| 51 | `loopback` | LoopBack | 1 | icon-dark | icon, H, V, WM | loopback.io |
| 52 | `marko` | Marko | 2 | icon, H | V, WM | github.com/marko-js/website |
| 53 | `mithril` | Mithril | 1 | icon | H, V, WM | mithril.js.org |
| 54 | `redwoodjs` | RedwoodJS | 1 | icon | H, V, WM | github.com/redwoodjs/redwood |
| 55 | `refine` | Refine | 1 | icon | H, V, WM | refine.dev |
| 56 | `reflex` | Reflex | 2 | WM, WM-dark | icon, H, V | github.com/reflex-dev/reflex |
| 57 | `riotjs` | Riot | 2 | icon, H | V, WM | riot.js.org |

## 4. Ce que cette vague a réellement ajouté

### 4.1 Kits ZIP officiels ouverts

- **Flutter** — `flutter-brand-assets.zip` de `flutter.dev/brand` : `official-lockup-horizontal`
  couleur (`flutter-logo.svg`) et les versions blanches `official-icon-dark`,
  `official-lockup-horizontal-dark`, `official-lockup-vertical-dark`. Les SVG couleur du kit
  embarquent une `<image>` raster et sont écartés par le pipeline ; seuls les fichiers
  vectoriels ont été conservés.
- **Remix** — `remix-brand-assets.zip` / fichiers directs de `remix.run/brand` : `official-icon`,
  `official-icon-dark`, `official-wordmark`, `official-wordmark-dark`.
- **Expo** — dépôt officiel `expo/logos` (archive ZIP) : `official-icon` (`logo-type-a.svg`) et
  `official-lockup-horizontal` (`logo-wordmark.svg`).

### 4.2 SVG inline officiels extraits

- **AdonisJS** — la page `adonisjs.com/brand` publie les logos en SVG inline mais ses liens
  « Download » répondent 404. Les fichiers `adonisjs-purple-logo.svg` (lockup) et
  `adonisjs-purple-wordmark.svg` (symbole) ont été extraits **tels quels** du SVG inline
  (`transformation: "symbol-extraction"`), sans redessin ; leurs versions blanches sont ajoutées
  en `-dark`. Le kit nomme « wordmark » le symbole 40×40 ; le nom de variante suit la forme
  réelle, pas le libellé du kit.

### 4.3 Dépôts GitHub officiels

- **Electron**, **Hugo**, **Hono**, **Fresh**, **Marko**, **RedwoodJS**, **Reflex**,
  **SvelteKit**, **Quarkus** (artwork Commonhaus lié depuis quarkus.io) : fichiers unitaires
  repris des dépôts officiels, sans agrégateur.
- Les licences de code (MIT, Apache-2.0, BSD, 0BSD) sont notées dans `source.json` ; le nom et
  le logo restent des marques de leurs propriétaires.

### 4.4 Pages Brand / sites officiels

- **Ember**, **Preact**, **Solid**, **Symfony**, **Gridsome**, **Cordova**, **CakePHP**,
  **CodeIgniter**, **Gatsby**, **Alpine.js**, **Lit**, **hapi**, **LoopBack**, **Riot**,
  **Docusaurus**, **VitePress**, **Polymer**, **Mithril**, **Hexo**, **htmx**, **Tauri**,
  **Wails**, **Eleventy**, **Feathers**, **Fastify**, **Phoenix** : fichiers servis directement
  par le domaine officiel ou sa page de marque.

### 4.5 Variantes de ton

Les fichiers blancs ou à encre claire sont nommés avec le suffixe `-dark` (fond sombre) :
Flutter, Preact, Solid, Remix, Symfony, AdonisJS, Cordova, Tauri, Wails, Gridsome, CakePHP,
Eleventy, LoopBack, Reflex. Les variantes couleur restent canoniques.

## 5. Marques sans aucune version officielle (15)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| jquery | Brand Center et jquery.com sans SVG téléchargeable. |
| ionic | Page Brand en PNG uniquement ; le dépôt ne fournit qu'un lockup « ionic DOCS ». |
| jekyll | Site et dépôt officiels sans SVG de marque. |
| sinatra | Site et dépôt officiels sans SVG de marque. |
| xamarin | Pages Microsoft/.NET et dépôt officiel sans SVG du logo Xamarin. |
| nativescript | Site sans SVG de marque ; `/assets/images/logo.svg` renvoie une page HTML. |
| capacitorjs | Site et dépôt officiels sans SVG de marque. |
| qt | Page Brand sans logo SVG téléchargeable ; dépôt sans marque. |
| meteor | `/logo.svg` renvoie une page HTML ; dépôt sans SVG de marque. |
| backbone | Site et dépôt sans SVG de marque (schémas uniquement). |
| koa | Site et dépôt sans SVG de marque. |
| gin | Site et dépôt sans SVG de marque. |
| hanami | Chemins logo/favicon renvoyant du HTML ; dépôt sans SVG. |
| hyperapp | Site et dépôt sans SVG de marque. |
| inferno | `/img/logo.svg` est un pictogramme de menu, pas le logo ; dépôt sans SVG. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

## 6. Vérifications

Commandes exécutées dans `site/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` | 1 032 logos · **3 612 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 3 612 fichiers |
| `npx vitest run` | **15 fichiers, 97 tests — tous verts** |

Le pipeline a généré un composant par nouveau fichier officiel. Les cartes de versions du site
suivent automatiquement `officialVariants` ; rien n'est codé en dur par marque.

## Lot 2 (#58–114) — Sails à Alibaba Cloud

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP officiels ouverts ; SVG inline officiels extraits sans redessin ; PDF/EPS/AI non utilisés faute de conversion disponible.

### Bilan

- **57 logos** traités.
- **49 marques** ont reçu au moins un fichier officiel ; **8 marques** restent sans aucune version et sont documentées dans `absent.json`.
- **88 fichiers SVG** ajoutés dans `data/variants/` pour ce lot.
- Les variantes de ton (`-dark`, `-mono`) sont des extras et ne comptent pas comme canoniques manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **lockup-horizontal**, **lockup-vertical**, **wordmark**. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 58 | `sails` | Sails | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | sailsjs.com |
| 59 | `shadcn-ui` | shadcn/ui | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | ui.shadcn.com |
| 60 | `stenciljs` | Stencil | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/ionic-team/stencil/tree/main/test/wdio/image-import |
| 61 | `stimulus` | Stimulus | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/hotwired/stimulus/tree/main/assets |
| 62 | `struts` | Struts | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | struts.apache.org |
| 63 | `t3` | T3 | 2 | icon-dark, icon | lockup-horizontal, lockup-vertical, wordmark | create.t3.gg |
| 64 | `tanstack` | TanStack | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | tanstack.com |
| 65 | `vaadin` | Vaadin | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/vaadin/web-components/blob/main/vaadin-logo.svg |
| 66 | `yii` | Yii | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | www.yiiframework.com |
| 67 | `analog` | Analog | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | analogjs.org |
| 68 | `amp` | AMP | 9 | icon-dark, icon-mono, icon, lockup-horizontal-dark, lockup-horizontal-mono, lockup-horizontal, lockup-vertical-dark, lockup-vertical-mono, lockup-vertical | wordmark | amp.dev |
| 69 | `compose-multiplatform` | Compose Multiplatform | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | kotlinlang.org/compose-multiplatform |
| 70 | `aurelia` | Aurelia | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/aurelia/aurelia/blob/master/docs/images |
| 71 | `aws-lambda` | AWS Lambda | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 72 | `aws-s3` | AWS S3 | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 73 | `aws-ec2` | AWS EC2 | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 74 | `aws-dynamodb` | AWS DynamoDB | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 75 | `aws-api-gateway` | AWS API Gateway | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 76 | `aws-cloudfront` | AWS CloudFront | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 77 | `aws-cloudwatch` | AWS CloudWatch | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 78 | `aws-cognito` | AWS Cognito | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 79 | `aws-ecs` | AWS ECS | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 80 | `aws-eks` | AWS EKS | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 81 | `aws-fargate` | AWS Fargate | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 82 | `aws-iam` | AWS IAM | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 83 | `aws-rds` | AWS RDS | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 84 | `aws-route53` | AWS Route 53 | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 85 | `aws-sns` | AWS SNS | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 86 | `aws-sqs` | AWS SQS | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 87 | `aws-lightsail` | AWS Lightsail | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 88 | `aws-elastic-beanstalk` | AWS Elastic Beanstalk | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 89 | `aws-amplify` | AWS Amplify | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | aws.amazon.com/architecture/icons |
| 90 | `microsoft-azure` | Microsoft Azure | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | learn.microsoft.com/en-us/azure/architecture/icons |
| 91 | `google-cloud` | Google Cloud | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | cloud.google.com/icons |
| 92 | `google-cloud-run` | Google Cloud Run | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | cloud.google.com/icons |
| 93 | `google-cloud-functions` | Google Cloud Functions | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | cloud.google.com/icons |
| 94 | `heroku` | Heroku | 6 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal, lockup-vertical-dark, lockup-vertical | wordmark | devcenter.heroku.com/articles/heroku-brand-guidelines |
| 95 | `netlify` | Netlify | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | www.netlify.com/about |
| 96 | `cloudflare-pages` | Cloudflare Pages | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | developers.cloudflare.com/pages |
| 97 | `cloudflare-workers` | Cloudflare Workers | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | developers.cloudflare.com/workers |
| 98 | `linode` | Linode | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | www.linode.com/brand |
| 99 | `vultr` | Vultr | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | www.vultr.com/company/brand |
| 100 | `hetzner` | Hetzner | 1 | wordmark | icon, lockup-horizontal, lockup-vertical | www.hetzner.com/unternehmen/ueber-uns/press |
| 101 | `ovh` | OVH | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.ovhcloud.com/en |
| 102 | `scaleway` | Scaleway | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.scaleway.com/en |
| 103 | `fly-io` | Fly.io | 9 | icon-dark, icon-mono, icon, lockup-horizontal-dark, lockup-horizontal-mono, lockup-horizontal, lockup-vertical-dark, lockup-vertical-mono, lockup-vertical | wordmark | docs.fly.io/about/brand |
| 104 | `railway` | Railway | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | railway.com |
| 105 | `render` | Render | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | render.com |
| 106 | `koyeb` | Koyeb | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | www.koyeb.com/brand |
| 107 | `akamai` | Akamai | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.linode.com |
| 108 | `fastly` | Fastly | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | www.fastly.com |
| 109 | `cloudinary` | Cloudinary | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | cloudinary.com |
| 110 | `backblaze` | Backblaze | 4 | lockup-horizontal-dark, lockup-horizontal, lockup-vertical-dark, lockup-vertical | icon, wordmark | www.backblaze.com/company/news |
| 111 | `bunny-net` | Bunny | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | bunny.net |
| 112 | `jsdelivr` | jsDelivr | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | www.jsdelivr.com |
| 113 | `keycdn` | KeyCDN | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | www.keycdn.com |
| 114 | `alibaba-cloud` | Alibaba Cloud | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.alibabacloud.com |

## Lot 3 (#115–171) — IBM à JWT

> Vérifications du 2026-12-02. Même règle de provenance : uniquement des fichiers publiés
> sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP officiels ouverts ;
> SVG inline officiels extraits sans redessin. Aucun PDF de guidelines n'a été découpé.

### Bilan

- **57 logos** traités, **43 marques** avec au moins un fichier officiel, **14 marques** sans
  aucune version (documentées dans `absent.json`).
- **102 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/variants/` : **187 → 230** marques avec ≥ 1 version officielle,
  **464 → 566** fichiers officiels.
- Les variantes de ton (`-dark`, `-mono`, `-inverse`) restent des extras et ne comptent pas
  comme canoniques manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 115 | `ibm` | IBM | 1 | WM | icon, H, V | ibm.com/design/language (8-bar) |
| 116 | `oracle` | Oracle | 0 | — | icon, H, V, WM | oracle.com/news/resources + oracle.com/legal/logos |
| 117 | `openshift` | OpenShift | 1 | H | icon, V, WM | openshift.com + redhat.com (lockup produit) |
| 118 | `openstack` | openstack | 3 | icon, H, V | WM | openstack.org/brand + openinfra.dev/brand/logos |
| 119 | `vmware` | VMware | 0 | — | icon, H, V, WM | vmware.com + PDF guidelines Broadcom |
| 120 | `serverless` | Serverless | 2 | icon, H | V, WM | serverless.com (assets officiels) |
| 121 | `sst` | SST | 2 | H, H-dark | icon, V, WM | sst.dev |
| 122 | `surge` | Surge | 1 | icon | H, V, WM | surge.sh |
| 123 | `caddy` | Caddy | 2 | H, H-dark | icon, V, WM | caddyserver.com |
| 124 | `appwrite` | appwrite | 3 | icon, WM, WM-dark | H, V | appwrite.io/assets |
| 125 | `godaddy` | GoDaddy | 2 | WM, WM-dark | icon, H, V | aboutus.godaddy.net (media resources) |
| 126 | `namecheap` | Namecheap | 0 | — | icon, H, V, WM | namecheap.com/brand-assets (403) |
| 127 | `hostinger` | Hostinger | 0 | — | icon, H, V, WM | hostinger.com/brand-guidelines + affiliates/assets |
| 128 | `hostgator` | HostGator | 0 | — | icon, H, V, WM | hostgator.com/brand-assets (403) |
| 129 | `dreamhost` | DreamHost | 1 | H-dark | icon, H, V, WM | dreamhost.com/press |
| 130 | `contabo` | Contabo | 0 | — | icon, H, V, WM | contabo.com (403) |
| 131 | `coolify` | Coolify | 2 | icon, icon-mono | H, V, WM | github.com/coollabsio/coolify |
| 132 | `dokploy` | Dokploy | 2 | icon, icon-dark | H, V, WM | github.com/Dokploy/dokploy |
| 133 | `wpengine` | wpengine | 6 | icon, icon-dark, H, H-dark, V, V-dark | WM | wpengine.com/brand-assets (ZIP) |
| 134 | `o2switch` | o2switch | 0 | — | icon, H, V, WM | o2switch.fr |
| 135 | `rackspace` | Rackspace | 2 | icon, H | V, WM | rackspace.com |
| 136 | `fly` | Fly | 6 | icon, icon-dark, H, H-dark, V, V-dark | WM | docs.fly.io/about/brand |
| 137 | `bash` | Bash | 0 | — | icon, H, V, WM | gnu.org/software/bash |
| 138 | `curl` | curl | 3 | icon, icon-dark, H | V, WM | curl.se/logo |
| 139 | `bitbucket` | Bitbucket | 5 | icon, H, H-dark, V, V-dark | WM | atlassian.design/foundations/logos (ZIP) |
| 140 | `gitea` | Gitea | 2 | icon, icon-mono | H, V, WM | github.com/go-gitea/gitea |
| 141 | `codeberg` | Codeberg | 6 | icon, icon-dark, H, H-dark, V, V-dark | WM | codeberg.org/Codeberg/Design |
| 142 | `sourcegraph` | Sourcegraph | 6 | icon, icon-mono, icon-dark, WM, H, H-dark | V | github.com/sourcegraph/handbook |
| 143 | `github-copilot` | GitHub Copilot | 4 | icon, icon-dark, H, H-dark | V, WM | brand.github.com (ZIP) |
| 144 | `gitkraken` | GitKraken | 4 | icon, icon-dark, H, H-dark | V, WM | gitkraken.com/media/press-releases (ZIP) |
| 145 | `sourcetree` | sourcetree | 1 | H | icon, V, WM | sourcetreeapp.com |
| 146 | `mercurial` | Mercurial | 1 | icon | H, V, WM | mercurial-scm.org |
| 147 | `subversion` | Subversion | 1 | WM | icon, H, V | subversion.apache.org/logo |
| 148 | `homebrew` | Homebrew | 1 | icon | H, V, WM | brew.sh |
| 149 | `nvm` | nvm | 0 | — | icon, H, V, WM | github.com/nvm-sh/nvm |
| 150 | `zsh` | zsh | 1 | icon | H, V, WM | zsh.org (favicon SVG) |
| 151 | `tmux` | tmux | 3 | icon, H, H-mono | V, WM | github.com/tmux/tmux |
| 152 | `iterm2` | iTerm2 | 0 | — | icon, H, V, WM | iterm2.com + github.com/gnachman/iTerm2 |
| 153 | `warp` | Warp | 1 | icon | H, V, WM | warp.dev |
| 154 | `wezterm` | WezTerm | 1 | icon | H, V, WM | github.com/wez/wezterm |
| 155 | `ghostty` | Ghostty | 1 | WM | icon, H, V | ghostty.org |
| 156 | `raycast` | Raycast | 4 | icon, icon-dark, WM, WM-dark | H, V | raycast.com/press |
| 157 | `replit` | Replit | 3 | icon, WM, V | H | replit.com/brand |
| 158 | `codesandbox` | codesandbox | 1 | icon | H, V, WM | github.com/codesandbox/codesandbox-client |
| 159 | `stackblitz` | StackBlitz | 3 | icon, H, H-mono | V, WM | stackblitz.com |
| 160 | `codepen` | Codepen | 0 | — | icon, H, V, WM | codepen.io (403) |
| 161 | `jsfiddle` | JSFiddle | 0 | — | icon, H, V, WM | jsfiddle.net |
| 162 | `glitch` | Glitch | 1 | WM | icon, H, V | glitch.com (SVG inline) |
| 163 | `insomnia` | Insomnia | 2 | H, H-dark | icon, V, WM | insomnia.rest |
| 164 | `hoppscotch` | Hoppscotch | 1 | icon | H, V, WM | github.com/hoppscotch/hoppscotch |
| 165 | `httpie` | HTTPie | 1 | WM | icon, H, V | github.com/httpie/httpie |
| 166 | `bruno` | Bruno | 0 | — | icon, H, V, WM | usebruno.com (PNG seulement) |
| 167 | `apidog` | Apidog | 0 | — | icon, H, V, WM | apidog.com/brand + assets.apidog.com |
| 168 | `swagger` | Swagger | 1 | H-dark | icon, H, V, WM | github.com/swagger-api/swagger-ui |
| 169 | `openapi` | OpenAPI | 5 | H, H-mono, H-dark, V, V-dark | icon, WM | github.com/OAI/OpenAPI-Style-Guide |
| 170 | `stoplight` | StopLight | 2 | icon, H-dark | H, V, WM | stoplight.io |
| 171 | `jwt` | JWT | 1 | H | icon, V, WM | jwt.io (SVG inline) |

### Ce que ce lot a réellement ajouté

- **Kits ZIP officiels ouverts** : WP Engine (`WPEngine-Brand-Logos.zip`), Bitbucket
  (`bitbucket_app.zip` + attribution), GitHub Copilot (`GitHub_Logos.zip`), GitKraken
  (`gitkraken.zip`). Les fichiers SVG vectoriels ont été extraits tels quels.
- **SVG inline officiels extraits** : JWT (`jwt.io`) et Glitch (`glitch.com`), via
  `transformation: "symbol-extraction"`, sans redessin.
- **Dépôts GitHub officiels** : Coolify, Dokploy, Gitea, Sourcegraph, tmux, WezTerm,
  Hoppscotch, HTTPie, Swagger UI, OpenAPI Style Guide, CodeSandbox.
- **Pages brand / sites officiels** : IBM, OpenShift, OpenStack/OpenInfra, Serverless, SST,
  Surge, Caddy, Appwrite, GoDaddy, DreamHost, Rackspace, Fly.io, curl, Codeberg, Sourcetree,
  Mercurial, Subversion, Homebrew, zsh, Warp, Ghostty, Raycast, Replit, StackBlitz, Insomnia,
  Stoplight, Apache/Red Hat et Atlassian.
- **Aucune conversion PDF/EPS/AI** dans ce lot : les PDF Oracle et VMware sont des guides de
  marque, pas des fichiers logo isolés ; ils n'ont pas été découpés.

### Marques sans aucune version officielle (14)

| Logo | Raison |
|---|---|
| oracle | ZIP média = PNG seulement ; charte PDF et portail sous compte Oracle, aucun SVG public. |
| vmware | Aucun SVG public ; guidelines PDF et fichiers réservés aux partenaires. |
| namecheap | Pages brand bloquées (HTTP 403). |
| hostinger | Visuels raster et portail d'assets sans URL SVG directe. |
| hostgator | Site et page brand bloqués (HTTP 403). |
| contabo | Site bloqué (HTTP 403). |
| o2switch | Aucun logo de marque SVG sur le site officiel. |
| bash | Aucun logo de marque SVG sur la page GNU Bash. |
| nvm | Aucun SVG dans le dépôt officiel ; nvm.sh renvoie au README. |
| iterm2 | Logo JPG raster seulement ; aucun SVG de marque dans le dépôt. |
| codepen | Pages officielles bloquées (HTTP 403). |
| jsfiddle | Favicons PNG et SVG d'illustration, pas de logo de marque SVG. |
| bruno | Logo PNG seulement sur le site officiel. |
| apidog | Favicon ICO et répertoire d'assets bloqué (HTTP 403). |

## Vérifications du Lot 3

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **3 802 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 3 802 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 102 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.


## Lot 4 (#172–228) — JSON Schema à Couchbase

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des
> fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP
> officiels ouverts ; SVG inline officiels extraits sans redessin. Aucun site tiers, aucune
> vectorisation d'image, aucune recomposition icône + texte.

### Bilan

- **57 logos** traités.
- **42 marques** ont reçu au moins un fichier officiel ; **15 marques** restent sans aucune
  version et sont documentées dans `absent.json`.
- **68 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` après `npm run logos:import` : **230 → 272** marques avec
  ≥ 1 version officielle, **566 → 634** fichiers officiels.
- Les variantes de ton (`-dark`, `-mono`, `-canvas`, `-square`) restent des extras et ne comptent
  pas comme canoniques manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 172 | `json-schema` | JSON Schema | 2 | H, H-dark | icon, V, WM | json-schema.org |
| 173 | `dotenv` | dotenv | 1 | icon | H, V, WM | github.com/motdotla/dotenv |
| 174 | `drizzle` | Drizzle ORM | 2 | H, H-dark | icon, V, WM | github.com/drizzle-team/drizzle-orm |
| 175 | `snyk` | Snyk | 4 | icon, icon-dark, WM, WM-dark | H, V | snyk.io (CDN brand-logos) |
| 176 | `sonarcloud` | SonarCloud | 0 | — | icon, H, V, WM | sonarsource.com (aucun logo SonarCloud) |
| 177 | `sonarqube` | SonarQube | 1 | H | icon, V, WM | sonarsource.com |
| 178 | `codacy` | Codacy | 1 | H-dark | icon, H, V, WM | codacy.com |
| 179 | `codeclimate` | Code Climate | 1 | H | icon, V, WM | codeclimate.com |
| 180 | `codecov` | Codecov | 1 | icon | H, V, WM | about.codecov.io/brand |
| 181 | `coveralls` | Coveralls | 0 | — | icon, H, V, WM | coveralls.io |
| 182 | `coderabbit` | CodeRabbit | 4 | icon, icon-dark, H, H-dark | V, WM | coderabbit.ai/press-kit |
| 183 | `chromatic` | Chromatic | 1 | icon | H, V, WM | chromatic.com (CDN) |
| 184 | `wakatime` | WakaTime | 6 | icon, icon-dark, icon-square, H, V, WM | — | WakaTime-logos.zip officiel |
| 185 | `mintlify` | Mintlify | 1 | icon | H, V, WM | mintlify.com (favicon) |
| 186 | `ffmpeg` | FFmpeg | 0 | — | icon, H, V, WM | ffmpeg.org |
| 187 | `dev-to` | dev.to | 2 | icon, icon-canvas | H, V, WM | dev.to/brand |
| 188 | `terminal` | Terminal | 0 | — | icon, H, V, WM | learn.microsoft.com + github.com/microsoft/terminal |
| 189 | `c` | C | 0 | — | icon, H, V, WM | open-std.org/jtc1/sc22/wg14 |
| 190 | `cpp` | C++ | 0 | — | icon, H, V, WM | isocpp.org (PNG seulement) |
| 191 | `csharp` | C# | 1 | icon | H, V, WM | github.com/dotnet/brand |
| 192 | `dart` | Dart | 2 | icon, H-dark | H, V, WM | dart.dev |
| 193 | `scala` | Scala | 2 | icon, icon-dark | H, V, WM | github.com/scala/scala-lang |
| 194 | `haskell` | Haskell | 1 | H | icon, V, WM | haskell.org |
| 195 | `elixir` | Elixir | 2 | H, H-dark | icon, V, WM | github.com/elixir-lang/elixir-lang.github.com |
| 196 | `erlang` | Erlang | 1 | V | icon, H, WM | erlang.org |
| 197 | `clojure` | Clojure | 0 | — | icon, H, V, WM | clojure.org (PNG seulement) |
| 198 | `lua` | Lua | 0 | — | icon, H, V, WM | lua.org |
| 199 | `perl` | Perl | 1 | WM-dark | icon, H, V, WM | perl.org (CDN cdn.perl.org) |
| 200 | `r` | R | 1 | icon | H, V, WM | r-project.org |
| 201 | `julia` | Julia | 1 | WM | icon, H, V | julialang.org |
| 202 | `zig` | Zig | 3 | icon, H, H-dark | V, WM | github.com/ziglang/www.ziglang.org |
| 203 | `nim` | Nim | 1 | H | icon, V, WM | nim-lang.org |
| 204 | `crystal` | Crystal | 1 | H | icon, V, WM | crystal-lang.org |
| 205 | `fortran` | Fortran | 1 | icon | H, V, WM | github.com/fortran-lang/fortran-lang.org |
| 206 | `ocaml` | OCaml | 4 | icon, icon-dark, H, H-dark | V, WM | github.com/ocaml/ocaml-logo |
| 207 | `fsharp` | F# | 1 | icon | H, V, WM | github.com/dotnet/brand |
| 208 | `haxe` | Haxe | 2 | icon, H-dark | H, V, WM | haxe.org |
| 209 | `gleam` | Gleam | 0 | — | icon, H, V, WM | gleam.run + github.com/gleam-lang/website |
| 210 | `purescript` | PureScript | 1 | H-dark | icon, H, V, WM | purescript.org |
| 211 | `reasonml` | Reason ML | 1 | H | icon, V, WM | github.com/reasonml/reasonml.github.io |
| 212 | `rescript` | ReScript | 2 | icon, H | V, WM | rescript-lang.org/brand |
| 213 | `solidity` | Solidity | 1 | icon | H, V, WM | github.com/ethereum/solidity |
| 214 | `v` | V | 1 | icon | H, V, WM | github.com/vlang/v |
| 215 | `webassembly` | WebAssembly | 0 | — | icon, H, V, WM | webassembly.org + github.com/WebAssembly/design |
| 216 | `assemblyscript` | AssemblyScript | 2 | icon, H | V, WM | github.com/assemblyscript/website |
| 217 | `coffeescript` | CoffeeScript | 2 | icon, H | V, WM | github.com/jashkenas/coffeescript |
| 218 | `markdown` | Markdown | 0 | — | icon, H, V, WM | daringfireball.net/projects/markdown |
| 219 | `mdx` | MDX | 1 | WM | icon, H, V | github.com/mdx-js/mdx |
| 220 | `json` | JSON | 0 | — | icon, H, V, WM | json.org |
| 221 | `toml` | TOML | 1 | icon | H, V, WM | toml.io (SVG inline) |
| 222 | `yaml` | YAML | 0 | — | icon, H, V, WM | yaml.org (PNG seulement) |
| 223 | `elm` | elm | 0 | — | icon, H, V, WM | elm-lang.org + github.com/elm/elm-lang.org |
| 224 | `sqlite` | SQLite | 1 | H | icon, V, WM | sqlite.org |
| 225 | `cassandra` | Cassandra | 0 | — | icon, H, V, WM | cassandra.apache.org + github.com/apache/cassandra-website |
| 226 | `clickhouse` | ClickHouse | 1 | icon-mono | icon, H, V, WM | github.com/ClickHouse/ClickHouse |
| 227 | `cockroachdb` | Cockroach Labs | 1 | H | icon, V, WM | cockroachlabs.com |
| 228 | `couchbase` | Couchbase | 1 | icon | H, V, WM | couchbase.com (favicon) |

### Ce que ce lot a réellement ajouté

- **ZIP officiel ouvert** : **WakaTime** — `WakaTime-logos.zip` de
  `wakatime.com/logos` (lien vers la politique d'usage) : icône, icône inversée, wordmark,
  lockups horizontal et vertical, icône d'application. WakaTime est la seule marque du lot avec
  les quatre versions canoniques, plus une icône carrée.
- **SVG inline officiel extrait** : **TOML** — l'icône `[T]` est extraite telle quelle du SVG
  inline de `toml.io/en` (`transformation: "symbol-extraction"`), sans redessin.
- **Dépôts GitHub officiels** : dotenv, Drizzle, C#, F# (dotnet/brand), Scala, Elixir, Fortran,
  OCaml (ocaml-logo), Zig, Reason, Solidity, V, AssemblyScript, CoffeeScript, MDX, ClickHouse.
  Les licences (MIT, Apache-2.0, CC0-1.0, GPL-3.0, UNLICENSE) sont notées dans chaque
  `source.json` ; les noms et logos restent des marques de leurs propriétaires.
- **Pages Brand / sites officiels** : JSON Schema, Snyk (CDN brand-logos), SonarQube, Codacy,
  Code Climate, Codecov, CodeRabbit press kit, Chromatic, Mintlify, dev.to, Dart, Haskell,
  Erlang, Perl, R, Julia, Nim, Crystal, Haxe, PureScript, ReScript, SQLite, Cockroach Labs,
  Couchbase.
- **Aucune conversion PDF/EPS/AI** dans ce lot : aucun logo du périmètre n'était publié sous
  cette forme.

### Marques sans aucune version officielle (15)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| sonarcloud | SonarCloud est présenté comme SonarQube Cloud ; aucun logo SonarCloud spécifique en SVG. |
| coveralls | Aucun logo de marque SVG ; seuls des badges de couverture. |
| ffmpeg | Seul `ffmpeg-logo.png` est publié ; aucun SVG dans le site ni le dépôt. |
| terminal | « Terminal » est un nom générique ; le logo Windows Terminal n'est pas réattribué. |
| c | WG14 (ISO C) ne publie aucun logo de marque SVG. |
| cpp | isocpp.org ne publie que `cpp_logo.png`. |
| clojure | Le site officiel ne propose que des PNG. |
| lua | Aucun logo de marque SVG sur lua.org. |
| gleam | Aucun logo de marque SVG sur le site ni le dépôt du site. |
| webassembly | Aucun logo de marque SVG sur webassembly.org ni WebAssembly/design. |
| markdown | La page officielle ne publie pas de logo Markdown SVG. |
| json | json.org ne publie aucun logo de marque SVG. |
| yaml | Seul un PNG et un favicon SVG ; pas de logo de marque SVG. |
| elm | Aucun logo Elm SVG sur le site ni le dépôt. |
| cassandra | Seul un PNG ; les `logo.svg` du dépôt sont un visuel « NoEqual », pas Cassandra. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

### Vérifications du Lot 4

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **3 870 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 3 870 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 68 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.

## Lot 5 (#229–285) — Elasticsearch à Helm

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des
> fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP
> officiels ouverts ; SVG inline officiels extraits sans redessin. Aucun site tiers, aucune
> vectorisation d'image, aucune recomposition icône + texte.

### Bilan

- **57 logos** traités.
- **44 marques** ont reçu au moins un fichier officiel ; **13 marques** restent sans aucune
  version et sont documentées dans `absent.json`.
- **87 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` avant/après `npm run logos:import` : **272 → 316**
  marques avec ≥ 1 version officielle, **634 → 721** fichiers officiels.
- Les variantes de ton (`-dark`, `-mono`) sont des extras et ne comptent pas comme canoniques
  manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 229 | `elasticsearch` | Elasticsearch | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | elastic.co, brand.elastic.co |
| 230 | `elastic` | Elastic | 2 | icon, lockup-horizontal-dark | lockup-horizontal, lockup-vertical, wordmark | elastic.co |
| 231 | `mariadb` | MariaDB | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | mariadb.com, mariadb.org |
| 232 | `memcached` | Memcached | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | memcached.org, github.com/memcached/memcached |
| 233 | `neo4j` | Neo4j | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | neo4j.com |
| 234 | `pinecone` | Pinecone | 4 | icon, lockup-horizontal-dark, lockup-horizontal, wordmark | lockup-vertical | pinecone.io |
| 235 | `snowflake` | Snowflake | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | snowflake.com |
| 236 | `databricks` | Databricks | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/databricks/databricks-sdk-py |
| 237 | `dbt` | dbt | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | getdbt.com, github.com/dbt-labs/dbt-core |
| 238 | `influxdb` | InfluxDB | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | github.com/influxdata/docs-v2 |
| 239 | `hasura` | Hasura | 4 | icon, lockup-horizontal-dark, lockup-horizontal-mono, lockup-horizontal | lockup-vertical, wordmark | github.com/hasura/graphql-engine |
| 240 | `planetscale` | PlanetScale | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | planetscale.com |
| 241 | `neon` | Neon | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | neon.tech |
| 242 | `turso` | Turso | 3 | icon, lockup-horizontal, wordmark | lockup-vertical | turso.tech |
| 243 | `xata` | Xata | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | xata.io |
| 244 | `fauna` | Fauna | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | fauna.com, github.com/fauna/faunadb |
| 245 | `arangodb` | ArangoDB | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | arangodb.com |
| 246 | `rethinkdb` | RethinkDB | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | rethinkdb.com, github.com/rethinkdb/rethinkdb |
| 247 | `rocksdb` | RocksDB | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | rocksdb.org, github.com/facebook/rocksdb |
| 248 | `leveldb` | LevelDB | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | github.com/google/leveldb |
| 249 | `duckdb` | DuckDB | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | duckdb.org |
| 250 | `meilisearch` | Meilisearch | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | github.com/meilisearch/meilisearch |
| 251 | `typesense` | typesense | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | typesense.org, github.com/typesense/typesense |
| 252 | `opensearch` | OpenSearch | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/opensearch-project/project-website |
| 253 | `memgraph` | Memgraph | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | memgraph.com, github.com/memgraph/docs |
| 254 | `milvus` | Milvus | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/milvus-io/milvus |
| 255 | `qdrant` | Qdrant | 3 | lockup-horizontal-dark, lockup-horizontal-mono, lockup-horizontal | icon, lockup-vertical, wordmark | github.com/qdrant/qdrant |
| 256 | `timescale` | Timescale | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | timescale.com |
| 257 | `yugabyte` | YugabyteDB | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | yugabyte.com |
| 258 | `vitess` | Vitess | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 259 | `singlestore` | SingleStore | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | singlestore.com |
| 260 | `risingwave` | RisingWave | 2 | icon, lockup-horizontal-dark | lockup-horizontal, lockup-vertical, wordmark | risingwave.com |
| 261 | `upstash` | Upstash | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | upstash.com |
| 262 | `valkey` | Valkey | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | valkey.io |
| 263 | `keydb` | KeyDB | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | keydb.dev, github.com/Snapchat/KeyDB |
| 264 | `dolt` | dolt | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/dolthub/dolt |
| 265 | `edgedb` | EdgeDB | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/edgedb/edgedb |
| 266 | `surrealdb` | SurrealDB | 3 | wordmark-dark, wordmark-mono, wordmark | icon, lockup-horizontal, lockup-vertical | surrealdb.com |
| 267 | `pocketbase` | PocketBase | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | pocketbase.io |
| 268 | `nhost` | Nhost | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | nhost.io |
| 269 | `convex` | Convex | 2 | lockup-horizontal, wordmark-dark | icon, lockup-vertical, wordmark | convex.dev |
| 270 | `xano` | Xano | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | xano.com |
| 271 | `algolia` | Algolia | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | algolia.com |
| 272 | `datagrip` | DataGrip | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | jetbrains.com |
| 273 | `knex` | Knex.js | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | knexjs.org |
| 274 | `mongoose` | Mongoose | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | mongoosejs.com |
| 275 | `sequelize` | Sequelize | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | sequelize.org |
| 276 | `typeorm` | TypeORM | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | github.com/typeorm/typeorm |
| 277 | `realm` | Realm | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/realm/realm-js |
| 278 | `couchdb` | CouchDB | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | couchdb.apache.org, github.com/apache/couchdb |
| 279 | `dgraph` | Dgraph | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | docs.dgraph.io |
| 280 | `google-bigquery` | Google BigQuery | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | cloud.google.com |
| 281 | `github-actions` | GitHub Actions | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | brand.github.com, github.com/logos, docs.github.com |
| 282 | `circleci` | CircleCI | 1 | wordmark | icon, lockup-horizontal, lockup-vertical | github.com/CircleCI-Public/circleci-docs |
| 283 | `travis-ci` | Travis CI | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | travis-ci.com |
| 284 | `argo` | Argo | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 285 | `helm` | Helm | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/helm/helm-www |

### Ce que ce lot a réellement ajouté

- **Kits ZIP officiels ouverts** : **Google Cloud** — `core-products-icons.zip`
  (`cloud.google.com/icons`) : icône BigQuery 512 extraite telle quelle. **GitHub** —
  `GitHub_Logos.zip` (`brand.github.com`) a été ouvert pour vérifier l'absence d'un logo
  GitHub Actions ; seuls les logos GitHub généraux y figurent.
- **Dépôts GitHub officiels** : Databricks (`databricks-sdk-py`), InfluxDB (`docs-v2`),
  Hasura (`graphql-engine`), Meilisearch, Typesense, OpenSearch (`project-website`), Milvus,
  Qdrant, Dolt, EdgeDB, TypeORM, Realm, Helm (`helm-www`), CircleCI (`circleci-docs`).
- **Artwork CNCF pour les projets CNCF** : Vitess et Argo depuis `cncf/artwork` (icône,
  horizontal, stacked), comme les lots précédents pour les projets de la fondation.
- **Pages Brand / sites officiels** : Elastic, MariaDB, Neo4j, Pinecone, PlanetScale, Neon,
  Turso, Xata, ArangoDB, DuckDB, YugabyteDB, SingleStore, RisingWave, Upstash, Valkey,
  SurrealDB, PocketBase, Nhost, Convex, Xano, Algolia, JetBrains DataGrip, Knex, Mongoose,
  Sequelize, Dgraph et Travis CI.
- **Aucune conversion PDF/EPS/AI** dans ce lot : aucun logo du périmètre n'était publié sous
  cette forme. Aucune vectorisation d'image et aucune recomposition.

### Marques sans aucune version officielle (13)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| elasticsearch | La page produit et le portail Brand Elastic ne publient aucun SVG du logo produit Elasticsearch ; le logo corporate Elastic n'est pas réattribué. |
| memcached | Aucun fichier logo SVG sur memcached.org ni dans le dépôt officiel. |
| snowflake | Site et pages Brand bloqués par Cloudflare (HTTP 403) au moment de la vérification. |
| dbt | Pages brand 404 ; le dépôt officiel ne contient que des PNG. |
| fauna | Domaine inaccessible (échec de connexion) et dépôt officiel sans SVG. |
| rethinkdb | Aucun logo SVG sur le site ni dans le dépôt officiel. |
| rocksdb | Le seul SVG est une planche A4 avec carte de visite, pas un logo isolé ; découper serait une recomposition. |
| leveldb | Aucun SVG de marque dans le dépôt officiel. |
| memgraph | Site sans SVG et documentation officielle en PNG uniquement. |
| timescale | Timescale a été rebaptisé Tiger Data ; aucun SVG du logo Timescale n'est publié, et le logo Tiger Data n'est pas réattribué. |
| keydb | Site placeholder et dépôt sans SVG de marque. |
| couchdb | Site et dépôt officiels sans SVG de marque (logo.png uniquement). |
| github-actions | Le kit GitHub ne contient pas de logo GitHub Actions ; la documentation produit n'expose pas de fichier de marque. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

### Vérifications du Lot 5

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **3 957 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 3 957 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 87 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.


## Lot 6 (#286–342) — Istio à PyScript

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des
> fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP
> officiels ouverts ; SVG inline officiels extraits sans redessin. Aucun site tiers, aucune
> vectorisation d'image, aucune recomposition icône + texte.

### Bilan

- **57 logos** traités.
- **49 marques** ont reçu au moins un fichier officiel ; **8 marques** restent sans aucune
  version et sont documentées dans `absent.json`.
- **110 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` avant/après `npm run logos:import` : **316 → 365**
  marques avec ≥ 1 version officielle, **721 → 831** fichiers officiels.
- Les variantes de ton (`-dark`) sont des extras et ne comptent pas comme canoniques
  manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 286 | `istio` | Istio | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 287 | `linkerd` | Linkerd | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 288 | `envoy` | Envoy | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 289 | `consul` | Consul | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/hashicorp/web-unified-docs |
| 290 | `vault` | Vault | 2 | lockup-horizontal, icon-dark | icon, lockup-vertical, wordmark | github.com/hashicorp/web-unified-docs |
| 291 | `nomad` | Nomad | 2 | lockup-horizontal, lockup-vertical | icon, wordmark | github.com/hashicorp/web-unified-docs |
| 292 | `packer` | Packer | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/hashicorp/web-unified-docs |
| 293 | `opentofu` | OpenTofu | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 294 | `pulumi` | Pulumi | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | brand.pulumi.com |
| 295 | `crossplane` | Crossplane | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 296 | `chef` | Chef | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | www.chef.io |
| 297 | `puppet` | Puppet | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.puppet.com |
| 298 | `kafka` | Kafka | 2 | lockup-horizontal, lockup-horizontal-dark | icon, lockup-vertical, wordmark | github.com/apache/kafka |
| 299 | `rabbitmq` | RabbitMQ | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/rabbitmq/rabbitmq-server |
| 300 | `nats` | NATS | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/cncf/artwork |
| 301 | `etcd` | etcd | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 302 | `grpc` | gRPC | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/cncf/artwork |
| 303 | `traefik` | Traefik Proxy | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | doc.traefik.io, github.com/traefik/traefik |
| 304 | `letsencrypt` | Let's Encrypt | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/letsencrypt/website |
| 305 | `certbot` | Certbot | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | certbot.eff.org |
| 306 | `cpanel` | cPanel | 3 | icon, lockup-horizontal, lockup-horizontal-dark | lockup-vertical, wordmark | www.cpanel.net |
| 307 | `ngrok` | ngrok | 4 | icon, lockup-horizontal, icon-dark, lockup-horizontal-dark | lockup-vertical, wordmark | ngrok.com |
| 308 | `portainer` | Portainer | 3 | icon, wordmark, icon-dark | lockup-horizontal, lockup-vertical | github.com/portainer/portainer |
| 309 | `podman` | Podman | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/containers/podman |
| 310 | `rancher` | Rancher | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/rancher/docs |
| 311 | `k3s` | K3s | 3 | icon, lockup-horizontal, lockup-vertical | wordmark | github.com/cncf/artwork |
| 312 | `bamboo` | Bamboo | 3 | icon, lockup-horizontal, icon-dark | lockup-vertical, wordmark | atlassian.design |
| 313 | `bitrise` | Bitrise | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | bitrise.io |
| 314 | `buildkite` | Buildkite | 7 | icon, lockup-horizontal, lockup-vertical, wordmark, lockup-horizontal-dark, lockup-vertical-dark, wordmark-dark | — | buildkite.com |
| 315 | `concourse` | Concourse | 1 | icon-dark | icon, lockup-horizontal, lockup-vertical, wordmark | github.com/concourse/concourse |
| 316 | `drone` | Drone | 2 | lockup-horizontal, wordmark | icon, lockup-vertical | www.drone.io |
| 317 | `gocd` | GoCD | 3 | icon, lockup-horizontal, wordmark | lockup-vertical | github.com/gocd/gocd |
| 318 | `harness` | Harness | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/harness/harness |
| 319 | `octopus-deploy` | Octopus Deploy | 2 | lockup-horizontal, lockup-vertical | icon, wordmark | octopus.com |
| 320 | `semaphore` | Semaphore | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/semaphoreci/semaphore |
| 321 | `spinnaker` | Spinnaker | 2 | lockup-vertical, wordmark-dark | icon, lockup-horizontal, wordmark | github.com/spinnaker/spinnaker.io |
| 322 | `teamcity` | TeamCity | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.jetbrains.com |
| 323 | `appveyor` | AppVeyor | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.appveyor.com |
| 324 | `dependabot` | Dependabot | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 325 | `renovatebot` | Renovate | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 326 | `pm2` | PM2 | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 327 | `gunicorn` | Gunicorn | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/benoitc/gunicorn |
| 328 | `apache-http` | Apache HTTP Server | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | httpd.apache.org |
| 329 | `tomcat` | Apache Tomcat | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/apache/tomcat |
| 330 | `lighttpd` | lighttpd | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 331 | `temporal` | Temporal | 6 | icon, lockup-horizontal, lockup-vertical, icon-dark, lockup-horizontal-dark, lockup-vertical-dark | wordmark | temporal.io |
| 332 | `vagrant` | Vagrant | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/hashicorp/web-unified-docs |
| 333 | `webhooks` | Webhooks | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 334 | `websocket` | WebSocket | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 335 | `cisco` | Cisco | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 336 | `hashicorp` | HashiCorp | 2 | icon-dark, lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | github.com/hashicorp/web-unified-docs |
| 337 | `dotnet` | .NET | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | github.com/dotnet/brand |
| 338 | `v8` | V8 | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/v8/v8.dev |
| 339 | `hhvm` | HHVM | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/facebook/hhvm |
| 340 | `jruby` | JRuby | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | — |
| 341 | `micropython` | MicroPython | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | github.com/micropython/micropython |
| 342 | `pyscript` | PyScript | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/pyscript/pyscript.net |

### Ce que ce lot a réellement ajouté

- **Artwork CNCF** : Istio, Linkerd, Envoy, OpenTofu, Crossplane, NATS, etcd, gRPC et K3s
  depuis `cncf/artwork` (icône, horizontal, stacked en color). Pour NATS et gRPC, le fichier
  « stacked » est identique au horizontal : aucun vertical distinct n'est déclaré.
- **Kits ZIP officiels ouverts** : Pulumi (`pulumi-brand-assets.zip`), Chef (symbol, primary,
  stacked), Octopus Deploy (`octopus_logos.zip`), cPanel (`cPanel-Logo-Kit.zip`), Bamboo
  (`bamboo_app.zip`) et ngrok (`ngrok-logos.zip`).
- **Dépôts GitHub officiels** : `hashicorp/web-unified-docs` (Consul, Vault, Nomad, Packer,
  Vagrant et le logo corporate), `rancher/docs`, `spinnaker/spinnaker.io`,
  `pyscript/pyscript.net`, `dotnet/brand`, `v8/v8.dev`, `facebook/hhvm`,
  `micropython/micropython`, `benoitc/gunicorn`, `apache/tomcat`, `apache/kafka`,
  `rabbitmq/rabbitmq-server`, `portainer/portainer`, `containers/podman`,
  `letsencrypt/website`, `gocd/gocd`, `harness/harness`, `semaphoreci/semaphore`,
  `concourse/concourse` et `traefik/traefik`.
- **Pages Brand / sites officiels** : Pulumi, Chef, Puppet, Traefik, Certbot, cPanel, ngrok,
  Bitrise, Buildkite, TeamCity (JetBrains), Drone, Octopus Deploy, Temporal, Apache HTTP
  Server et AppVeyor.
- **Extractions inline officielles** : le mark Puppet (`#logo-perforce-icon-reg`) et le logo
  horizontal AppVeyor, extraits tels quels de leur site (attribut `xmlns` remis entre
  guillemets pour validité XML, sans modification du tracé).
- **Normalisation technique** : le SVG Apache Tomcat du dépôt officiel est un export
  Illustrator préfixé ; le préfixe `svg:` a été retiré, le fallback `foreignObject` Adobe non
  visuel supprimé et les `width`/`height` du root retirés. Le `viewBox` et le tracé sont
  inchangés. Let's Encrypt `standard`/`wide` ont été écartés car ils contiennent un
  `foreignObject`.
- **Aucune vectorisation d'image et aucune recomposition** : les marques sans SVG publié
  restent `absent`.

### Marques sans aucune version officielle (8)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| dependabot | Le dépôt officiel ne contient qu'un schéma d'architecture ; aucun SVG de logo dans l'organisation GitHub. |
| renovatebot | La documentation officielle ne publie qu'un logo PNG ; aucune source SVG du logo Renovate. |
| pm2 | Le site et le dépôt officiels n'exposent qu'un PNG (`pm2-logo-1.png`) et aucun SVG. |
| lighttpd | Le site officiel ne publie que des PNG (`light_logo_icon.png`, `light_logo_170px.png`). |
| jruby | Ni le site officiel ni le dépôt GitHub ne publient de logo SVG. |
| webhooks | Terme technique générique, sans marque ni page officielle porteuse d'un logo. |
| websocket | Protocole standard (RFC 6455) sans marque graphique officielle. |
| cisco | Le Brand Center et le domaine cisco.com ont répondu HTTP 403 lors de la vérification ; aucun fichier n'a pu être contrôlé. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

### Vérifications du Lot 6

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **4 067 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 4 067 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 110 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.

## Lot 7 (#343–399) — Gradle à MSW

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des
> fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP
> officiels ouverts ; SVG inline officiels extraits sans redessin. Aucun site tiers, aucune
> vectorisation d'image, aucune recomposition icône + texte.

### Bilan

- **57 logos** traités.
- **46 marques** ont reçu au moins un fichier officiel ; **11 marques** restent sans aucune
  version et sont documentées dans `absent.json`.
- **86 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` avant/après `npm run logos:import` : **365 → 411**
  marques avec ≥ 1 version officielle, **831 → 917** fichiers officiels.
- Les variantes de ton (`-dark`, `-mono`) sont des extras et ne comptent pas comme canoniques
  manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 343 | `gradle` | Gradle | 2 | icon, lockup-horizontal | V, WM | gradle.org |
| 344 | `maven` | Maven | 3 | lockup-horizontal-dark, lockup-horizontal, wordmark | icon, V | maven.apache.org |
| 345 | `esbuild` | esbuild | 3 | icon, wordmark-dark, wordmark | H, V | github.com/evanw/esbuild/tree/main/images |
| 346 | `rollup` | rollup.js | 1 | icon | H, V, WM | rollupjs.org |
| 347 | `swc` | SWC | 1 | wordmark | icon, H, V | swc.rs |
| 348 | `parcel` | Parcel | 1 | lockup-horizontal | icon, V, WM | github.com/parcel-bundler/website |
| 349 | `turbopack` | Turbopack | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | V, WM | vercel.com/geist/brands |
| 350 | `turborepo` | Turborepo | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | V, WM | vercel.com/geist/brands |
| 351 | `nx` | Nx | 1 | wordmark | icon, H, V | github.com/nrwl/nx/tree/master/images |
| 352 | `lerna` | Lerna | 1 | icon | H, V, WM | lerna.js.org |
| 353 | `rush` | Rush | 2 | lockup-horizontal, lockup-vertical | icon, WM | rushjs.io |
| 354 | `bower` | Bower | 1 | icon | H, V, WM | bower.io |
| 355 | `browserify` | Browserify | 0 | — | icon, H, V, WM | browserify.org |
| 356 | `cocoapods` | CocoaPods | 0 | — | icon, H, V, WM | cocoapods.org |
| 357 | `composer` | Composer | 0 | — | icon, H, V, WM | getcomposer.org |
| 358 | `conda` | Conda | 2 | icon, lockup-horizontal | V, WM | github.com/conda/conda/blob/main/docs/source/_static/img/conda_logo.svg |
| 359 | `poetry` | Poetry | 0 | — | icon, H, V, WM | python-poetry.org |
| 360 | `pypi` | PyPI | 2 | icon, lockup-horizontal | V, WM | pypi.org |
| 361 | `rubygems` | RubyGems | 1 | icon | H, V, WM | rubygems.org |
| 362 | `nuget` | NuGet | 2 | icon, lockup-horizontal-dark | H, V, WM | github.com/NuGet/Media/tree/main/Images/MainLogo/Vector |
| 363 | `gulp` | gulp | 2 | lockup-vertical-dark, wordmark-dark | icon, H, V, WM | gulpjs.com |
| 364 | `grunt` | Grunt | 1 | icon | H, V, WM | gruntjs.com |
| 365 | `jspm` | JSPM | 0 | — | icon, H, V, WM | jspm.org |
| 366 | `nodemon` | Nodemon | 1 | icon | H, V, WM | nodemon.io |
| 367 | `tsnode` | ts-node | 2 | icon, lockup-horizontal | V, WM | github.com/TypeStrong/ts-node |
| 368 | `biomejs` | Biome | 2 | icon-dark, icon | H, V, WM | biomejs.dev |
| 369 | `oxc` | Oxc | 3 | icon, wordmark-dark, wordmark | H, V | oxc.rs |
| 370 | `rolldown` | Rolldown | 3 | icon, wordmark-dark, wordmark | H, V | rolldown.rs |
| 371 | `snowpack` | Snowpack | 0 | — | icon, H, V, WM | www.snowpack.dev |
| 372 | `stylelint` | stylelint | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | V, WM | github.com/stylelint/stylelint/tree/main/identity |
| 373 | `commitizen` | Commitizen | 1 | icon | H, V, WM | github.com/commitizen/cz-cli/tree/master/logo |
| 374 | `semantic-release` | semantic-release | 1 | icon | H, V, WM | github.com/semantic-release/semantic-release/tree/master/media |
| 375 | `terser` | Terser | 2 | icon, lockup-horizontal | V, WM | terser.org |
| 376 | `editorconfig` | EditorConfig | 1 | icon | H, V, WM | github.com/editorconfig/editorconfig/tree/master/assets |
| 377 | `uv` | uv | 1 | icon | H, V, WM | docs.astral.sh/uv |
| 378 | `selenium` | Selenium | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | V, WM | github.com/SeleniumHQ/seleniumhq.github.io/tree/trunk/website_and_docs/static/images/logos |
| 379 | `puppeteer` | Puppeteer | 0 | — | icon, H, V, WM | pptr.dev |
| 380 | `vitest` | Vitest | 4 | icon, lockup-horizontal, wordmark-dark, wordmark | V | vitest.dev |
| 381 | `mocha` | Mocha | 3 | icon-dark, icon-square, icon | H, V, WM | mochajs.org |
| 382 | `jasmine` | Jasmine | 3 | icon, lockup-horizontal-dark, lockup-horizontal | V, WM | jasmine.github.io |
| 383 | `ava` | Ava | 1 | wordmark | icon, H, V | github.com/avajs/ava/tree/main/media |
| 384 | `chai` | Chai | 0 | — | icon, H, V, WM | www.chaijs.com |
| 385 | `karma` | Karma | 1 | icon | H, V, WM | github.com/karma-runner/karma/tree/master/logo |
| 386 | `browserstack` | BrowserStack | 4 | icon, lockup-horizontal-dark, lockup-horizontal-mono, lockup-horizontal | V, WM | www.browserstack.com/press |
| 387 | `saucelabs` | Sauce Labs | 1 | lockup-horizontal | icon, V, WM | saucelabs.com/company/news |
| 388 | `testcafe` | TestCafe | 1 | lockup-horizontal | icon, V, WM | testcafe.io |
| 389 | `webdriverio` | WebdriverIO | 1 | icon | H, V, WM | github.com/webdriverio/webdriverio/tree/main/website/static/img |
| 390 | `appium` | Appium | 0 | — | icon, H, V, WM | appium.io |
| 391 | `nightwatch` | Nightwatch.js | 0 | — | icon, H, V, WM | nightwatchjs.org |
| 392 | `protractor` | Protractor | 1 | lockup-horizontal | icon, V, WM | github.com/angular/protractor/blob/master/logo.svg |
| 393 | `junit` | JUnit5 | 1 | lockup-horizontal | icon, V, WM | junit.org |
| 394 | `pytest` | Pytest | 1 | wordmark | icon, H, V | github.com/pytest-dev/pytest/tree/main/doc/en/img |
| 395 | `codeception` | Codeception | 0 | — | icon, H, V, WM | codeception.com |
| 396 | `cucumber` | Cucumber | 1 | icon | H, V, WM | cucumber.io |
| 397 | `k6` | k6 | 1 | icon | H, V, WM | github.com/grafana/k6/tree/master/assets |
| 398 | `lighthouse` | Lighthouse | 1 | icon | H, V, WM | github.com/GoogleChrome/lighthouse/tree/main/assets |
| 399 | `msw` | MSW | 2 | icon-square, icon | H, V, WM | mswjs.io |

### Ce que ce lot a réellement ajouté

- **Kit ZIP officiel ouvert** : **BrowserStack** — `BrowserStack_Logo_and_Guidelines.zip`
  (`browserstack.com/press`) : icône mnemonic, lockup maître noir, lockup blanc et lockup
  monochrome. Les SVG sont extraits tels quels du kit.
- **Kit de marques Vercel Geist** : **Turbopack** et **Turborepo** — icônes et lockups
  horizontaux dans leurs colorways clair et sombre, servis par `vercel.com/geist/brands`.
- **Dépôts GitHub officiels** : esbuild (`evanw/esbuild`), Parcel (`parcel-bundler/website`),
  Nx (`nrwl/nx`), Conda (`conda/conda`), NuGet (`NuGet/Media`), ts-node (`TypeStrong/ts-node`),
  stylelint (`stylelint/stylelint`), Commitizen (`commitizen/cz-cli`), semantic-release,
  EditorConfig, Selenium (`SeleniumHQ/seleniumhq.github.io`), Ava, Karma, WebdriverIO,
  Protractor, pytest, k6 et Lighthouse. Les licences de code (MIT, Apache-2.0, etc.) sont
  notées dans les `source.json` ; le nom et le logo restent des marques de leurs propriétaires.
- **Pages Brand / sites officiels** : Gradle, Maven, Rollup, SWC, Lerna, Rush, Bower, PyPI,
  RubyGems, gulp, Grunt, nodemon, Biome, oxc, Rolldown, Terser, uv, Vitest, Mocha, Jasmine,
  Sauce Labs, TestCafe, JUnit, Cucumber et MSW.
- **Normalisation technique** : les SVG Karma et Lighthouse ne portaient pas de `viewBox` ; il a
  été ajouté à partir de leurs dimensions officielles, sans changer le tracé
  (`transformation: "metadata-strip"`).
- **Aucune conversion PDF/EPS/AI** dans ce lot : aucun logo du périmètre n'était publié sous
  cette forme. Aucune vectorisation d'image et aucune recomposition.

### Marques sans aucune version officielle (11)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| browserify | Le site ne publie que `images/browserify.png` ; le dépôt du site ne contient qu'un sprite d'icônes, pas le logo. |
| cocoapods | Ni le site ni le dépôt officiel `CocoaPods/CocoaPods` ne publient de logo SVG. |
| composer | Le site publie un logo PNG ; le dépôt officiel ne contient aucun SVG de marque. |
| poetry | Le site n'expose pas de logo SVG autonome (le SVG inline repéré est le glyphe GitHub) ; le dépôt n'en contient pas. |
| jspm | Le site ne publie que `jspm.png` ; le dépôt officiel du site ne contient qu'un sprite d'icônes. |
| snowpack | Le site et le dépôt `withastro/snowpack` ne publient pas de logo de marque SVG (gabarits et favicons seulement). |
| puppeteer | Ni `pptr.dev` ni `puppeteer/puppeteer` ne publient de logo SVG (seul un schéma de documentation). |
| chai | Le site et le dépôt `chaijs/chai` ne publient pas de logo SVG ; aucun fichier autonome exploitable. |
| appium | `appium.io` et `appium/appium.io` ne contiennent pas de logo de marque SVG. |
| nightwatch | Le site et le dépôt officiel ne publient que des assets raster, pas de logo SVG. |
| codeception | Les seuls SVG officiels (`logo_footer.svg`, `favicon.svg`) dépendent d'un remplissage CSS (`fill="none"`) et ne sont pas autonomes. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

### Vérifications du Lot 7

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **4 153 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 4 153 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 86 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.

## Lot 8 (#400–456) — Testing Library à Kibana

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des
> fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; kits ZIP
> officiels ouverts ; SVG inline officiels extraits sans redessin. Aucun site tiers, aucune
> vectorisation d'image, aucune recomposition icône + texte.

### Bilan

- **57 logos** traités.
- **38 marques** ont reçu au moins un fichier officiel ; **19 marques** restent sans aucune
  version et sont documentées dans `absent.json`.
- **61 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` après `npm run logos:import` : **449** marques avec
  ≥ 1 version officielle, **978** fichiers officiels. Ce lot ajoute 38 marques et 61 fichiers.
- Les variantes de ton (`-dark`) sont des extras et ne comptent pas comme canoniques manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 400 | `testing-library` | Testing Library | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 401 | `faker` | Faker | 1 | icon | H, V, WM | github.com/faker-js/faker/tree/main/docs/public |
| 402 | `percy` | Percy | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 403 | `applitools` | Applitools | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 404 | `katalon` | Katalon | 3 | icon, H-dark, H | V, WM | katalon.com/ |
| 405 | `graphql` | GraphQL | 3 | icon, V, WM | H | github.com/graphql/graphql.github.io/tree/master/public/img/brand/logos |
| 406 | `axios` | Axios | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 407 | `threejs` | Three.js | 1 | icon | H, V, WM | github.com/mrdoob/three.js/tree/dev/files |
| 408 | `d3` | D3 | 1 | icon | H, V, WM | github.com/d3/d3/tree/main/docs/public |
| 409 | `chartjs` | Chart.js | 1 | icon | H, V, WM | github.com/chartjs/Chart.js/tree/master/docs/public |
| 410 | `redux` | Redux | 1 | icon | H, V, WM | github.com/reduxjs/redux/tree/master/logo |
| 411 | `mobx` | MobX | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 412 | `react-query` | React Query | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 413 | `react-router` | React Router | 1 | H | icon, V, WM | reactrouter.com/ |
| 414 | `react-spring` | React Spring | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 415 | `recoil` | Recoil | 2 | WM-dark, WM | icon, H, V | recoiljs.org/ |
| 416 | `relay` | Relay | 1 | icon | H, V, WM | relay.dev/ |
| 417 | `swr` | SWR | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 418 | `trpc` | tRPC | 3 | icon, H-dark, H | V, WM | github.com/trpc/trpc/tree/main/www/public/img |
| 419 | `zod` | Zod | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 420 | `socket-io` | Socket.io | 2 | icon-dark, icon | H, V, WM | socket.io/ |
| 421 | `lodash` | Lodash | 1 | icon | H, V, WM | lodash.com/ |
| 422 | `momentjs` | Moment.js | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 423 | `ramda` | Ramda | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 424 | `immer` | Immer | 1 | icon | H, V, WM | github.com/immerjs/immer/tree/main/images |
| 425 | `immutable` | Immutable | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 426 | `jotai` | Jotai | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 427 | `xstate` | XState | 1 | H | icon, V, WM | xstate.js.org/ |
| 428 | `effect` | Effect | 3 | icon, H-dark, H | V, WM | effect.website/ |
| 429 | `pixijs` | PixiJS | 1 | icon | H, V, WM | github.com/pixijs/pixijs/tree/dev/scripts/resources |
| 430 | `babylonjs` | Babylon.js | 1 | icon | H, V, WM | github.com/BabylonJS/Babylon.js/tree/master/packages/dev/sharedUiComponents/src/imgs |
| 431 | `p5js` | p5.js | 1 | icon | H, V, WM | p5js.org/ |
| 432 | `mapbox` | Mapbox | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 433 | `leaflet` | Leaflet | 2 | icon, WM | H, V | leafletjs.com/ |
| 434 | `mermaid` | Mermaid | 1 | icon | H, V, WM | mermaid.js.org/ |
| 435 | `highcharts` | Highcharts | 1 | H | icon, V, WM | www.highcharts.com/logolab/ |
| 436 | `gsap` | GSAP | 2 | H-dark, H | icon, V, WM | gsap.com/brand/ |
| 437 | `vueuse` | VueUse | 1 | icon | H, V, WM | vueuse.org/ |
| 438 | `pinia` | Pinia | 1 | V | icon, H, WM | pinia.vuejs.org/ |
| 439 | `pydantic` | Pydantic | 2 | icon, H | V, WM | pydantic.dev/brand |
| 440 | `polars` | Polars | 1 | icon | H, V, WM | pola.rs/ |
| 441 | `lucide` | Lucide | 2 | icon-dark, icon | H, V, WM | lucide.dev/ |
| 442 | `lexical` | Lexical | 2 | WM-dark, WM | icon, H, V | lexical.dev/ |
| 443 | `unjs` | UnJS | 1 | icon | H, V, WM | unjs.io/ |
| 444 | `webgl` | WebGL | 1 | H | icon, V, WM | www.khronos.org/webgl/ |
| 445 | `apollo-graphql` | Apollo GraphQL | 1 | icon | H, V, WM | www.apollographql.com/ |
| 446 | `reactivex` | ReactiveX | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 447 | `new-relic` | New Relic | 2 | H-dark, H | icon, V, WM | newrelic.com/about/media-assets |
| 448 | `splunk` | Splunk | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 449 | `dynatrace` | Dynatrace | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 450 | `appdynamics` | AppDynamics | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 451 | `pagerduty` | PagerDuty | 2 | H, V | icon, WM | www.pagerduty.com/brand/ |
| 452 | `opsgenie` | Opsgenie | 4 | icon, H-dark, H, V | WM | atlassian.design/foundations/logos |
| 453 | `statuspage` | Statuspage | 4 | icon, H-dark, H, V | WM | atlassian.design/foundations/logos |
| 454 | `bugsnag` | Bugsnag | 1 | H | icon, V, WM | app.bugsnag.com/ |
| 455 | `rollbar` | Rollbar | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 456 | `kibana` | Kibana | 1 | icon | H, V, WM | github.com/elastic/integrations/tree/main/packages/kibana/img |

### Ce que ce lot a réellement ajouté

- **Kits ZIP officiels ouverts** : **GSAP** — `gsap-brand-assets.zip` (`gsap.com/brand`),
  lockups noir et blanc extraits tels quels. **Atlassian Design** — `opsgenie_app.zip` et
  `statuspage_app.zip` (`atlassian.design/foundations/logos`), icône, lockup horizontal et
  lockup vertical extraits tels quels.
- **SVG inline officiel extrait** : **React Router** — le symbole `logo` du sprite officiel
  `icons-DI88m4Yf.svg` de `reactrouter.com` est extrait en fichier autonome sans redessin ; la
  couleur `currentColor` est résolue vers l'encre noire du site clair (`symbol-extraction`).
- **Dépôts GitHub officiels** : Faker, GraphQL (`graphql.github.io`), three.js, D3, Chart.js,
  Redux, tRPC, Immer, PixiJS, Babylon.js et Kibana (`elastic/integrations`). Les licences
  (MIT, Apache-2.0, ISC, etc.) sont notées dans chaque `source.json` ; les noms et logos
  restent des marques de leurs propriétaires.
- **Pages brand / sites officiels** : Katalon, Recoil, Relay, Socket.IO, Lodash, XState, Effect,
  p5.js, Leaflet, Mermaid, Highcharts (Logo Lab), GSAP, VueUse, Pinia, Pydantic (`/brand`),
  Polars, Lucide, Lexical, UnJS, WebGL (Khronos), Apollo GraphQL, New Relic (kit média),
  PagerDuty, Bugsnag et Atlassian (Opsgenie, Statuspage).
- **Normalisation technique** : Leaflet et Lexical n'avaient pas de `viewBox` ; il a été ajouté
  depuis leurs dimensions officielles, sans changer le tracé (`metadata-strip`). Le SVG Bugsnag
  servi gzip par l'application officielle a été décodé tel quel.
- **Aucune conversion PDF/EPS/AI** dans ce lot : les logos du périmètre étaient publiés en SVG
  (ou rejetés s'ils embarquaient une image raster). Aucune vectorisation d'image et aucune
  recomposition.

### Marques sans aucune version officielle (19)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| `testing-library` | Le site et le dépôt de documentation ne publient que des PNG ; aucun SVG du logo Testing Library. |
| `percy` | La page officielle est une application Ember sans SVG exposé ; `docs.percy.io` a répondu HTTP 403. |
| `applitools` | Aucun SVG du logo Applitools sur le site ; la page brand officielle a répondu HTTP 404. |
| `mobx` | Le site redirige vers README.html et le dépôt ne contient que des PNG ; aucun SVG de marque. |
| `react-query` | Aucun SVG spécifique à React Query ; le logo corporate TanStack n'est pas réattribué. |
| `react-spring` | Le site ne sert pas de SVG de marque ; le dépôt ne contient que des favicons d'exemple. |
| `swr` | Ni le site ni le dépôt officiel ne publient de SVG du logo SWR. |
| `momentjs` | Le site ne publie le logo qu'en PNG ; aucun SVG dans le dépôt officiel. |
| `ramda` | Aucun SVG de marque sur le site ni dans le dépôt officiel. |
| `immutable` | Le site ne publie pas de logo SVG autonome ; le dépôt n'en contient pas. |
| `jotai` | Le favicon officiel est un emoji texte (👻), pas un logo ; aucun SVG de marque. |
| `mapbox` | Le logo SVG est hébergé sur un CDN Webflow tiers, hors du domaine mapbox.com ; `/brand` a répondu 403/404. |
| `reactivex` | Aucun SVG de marque sur le site ni dans les dépôts officiels consultés. |
| `splunk` | Le domaine et la page brand ont répondu HTTP 403 lors de la vérification. |
| `dynatrace` | Le kit média officiel renvoie vers brandfolder.com, portail tiers ; aucun SVG servi par dynatrace.com. |
| `appdynamics` | La page brand est désormais une page Splunk ; aucun SVG du logo AppDynamics n'est publié. |
| `rollbar` | Le site et la documentation officiels ne proposent pas de SVG de marque Rollbar. |
| `axios` | Le seul SVG officiel (dépôt axios/axios) intègre une image PNG en base64 ; rejeté par le pipeline. |
| `zod` | Le seul SVG officiel (dépôt colinhacks/zod) intègre des images PNG en base64 ; rejeté par le pipeline. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

### Vérifications du Lot 8

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **4 214 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 4 214 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 61 nouveaux SVG sont déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.

## Lot 9 (#457–513) — Logstash à n8n

> Date des vérifications : 2026-12-02. Périmètre : les **57 logos du Lot 9** de
> [`docs/V4-LISTE.md`](../docs/V4-LISTE.md). Aucun `git push`, aucun déploiement, aucune
> modification du code du site. Provenance inchangée : seulement un fichier publié par la
> marque sur son domaine officiel ou son dépôt GitHub officiel ; aucun site tiers, aucune
> vectorisation d'image, aucune recomposition.

### Bilan

| Indicateur | Avant | Après | Δ |
|---|---:|---:|---:|
| Logos avec au moins une version officielle | 449 | 495 | **+46** |
| Fichiers officiels (toutes marques) | 978 | 1 043 | **+65** |
| dont icône | 420 | 455 | +35 |
| dont lockup horizontal | 375 | 391 | +16 |
| dont lockup vertical | 86 | 86 | 0 |
| dont wordmark | 97 | 111 | +14 |
| Logos du Lot 9 avec ≥ 1 version | 0 / 57 | **46 / 57** | +46 |
| Logos du Lot 9 sans aucune version | 57 | **11** | −46 |

Les 57 logos du Lot 9 n'avaient aucun dossier `data/variants/<slug>/` au départ.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. Les variantes de ton (`-dark`, `-inverse`) sont des extras et ne
comptent pas comme canoniques manquantes. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 457 | `logstash` | Logstash | 1 | icon | H, V, WM | github.com/elastic/integrations |
| 458 | `jaeger` | Jaeger | 1 | icon | H, V, WM | cncf/artwork |
| 459 | `opentelemetry` | OpenTelemetry | 1 | icon | H, V, WM | cncf/artwork |
| 460 | `signoz` | SigNoz | 1 | icon | H, V, WM | signoz.io |
| 461 | `graylog` | Graylog | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 462 | `zabbix` | Zabbix | 1 | WM | icon, H, V | assets.zabbix.com |
| 463 | `uptime-kuma` | Uptime Kuma | 1 | icon | H, V, WM | uptime.kuma.pet |
| 464 | `better-stack` | Better Stack | 1 | icon | H, V, WM | betterstack.com |
| 465 | `airbrake` | Airbrake | 1 | H | icon, V, WM | airbrake.io |
| 466 | `appsignal` | AppSignal | 1 | icon | H, V, WM | appsignal.com |
| 467 | `cachet` | Cachet | 1 | H | icon, V, WM | cachethq.io |
| 468 | `incident` | Incident | 3 | icon, icon-inverse, WM | H, V | incident.io/brand |
| 469 | `instatus` | Instatus | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 470 | `lightstep` | Lightstep | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 471 | `sysdig` | Sysdig | 1 | H | icon, V, WM | sysdig.com (SVG inline) |
| 472 | `tensorflow` | TensorFlow | 1 | H | icon, V, WM | tensorflow.org / gstatic |
| 473 | `pytorch` | PyTorch | 2 | icon, H | V, WM | github.com/pytorch/pytorch |
| 474 | `pandas` | pandas | 2 | icon, H | V, WM | github.com/pandas-dev/pandas |
| 475 | `numpy` | NumPy | 1 | WM | icon, H, V | github.com/numpy/numpy |
| 476 | `scikit-learn` | scikit-learn | 1 | H | icon, V, WM | github.com/scikit-learn/scikit-learn |
| 477 | `matplotlib` | Matplotlib | 2 | H, H-dark | icon, V, WM | matplotlib.org |
| 478 | `seaborn` | seaborn | 1 | H | icon, V, WM | seaborn.pydata.org |
| 479 | `jupyter` | Jupyter | 2 | icon, H | V, WM | jupyter.org |
| 480 | `kaggle` | Kaggle | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 481 | `google-colab` | Google Colab | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 482 | `langchain` | LangChain | 1 | icon | H, V, WM | langchain.com |
| 483 | `ollama` | Ollama | 1 | icon | H, V, WM | github.com/ollama/ollama |
| 484 | `opencv` | OpenCV | 1 | icon | H, V, WM | opencv.org |
| 485 | `streamlit` | Streamlit | 1 | icon | H, V, WM | streamlit.io |
| 486 | `gradio` | Gradio | 1 | H | icon, V, WM | github.com/gradio-app/gradio |
| 487 | `cursor` | Cursor | 1 | icon | H, V, WM | cursor.com |
| 488 | `claude-code` | Claude Code | 1 | H | icon, V, WM | anthropic.com/press-kit (ZIP) |
| 489 | `opencode` | OpenCode | 2 | icon, WM | H, V | opencode.ai (SVG inline) |
| 490 | `codex` | Codex | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 491 | `deepseek` | DeepSeek | 2 | icon, WM | H, V | deepseek.com (inline) + GitHub |
| 492 | `mistral` | Mistral AI | 1 | icon | H, V, WM | mistral.ai |
| 493 | `grok` | Grok | 3 | icon, H, WM | V | data.x.ai (ZIP officiel) |
| 494 | `perplexity` | perplexity | 1 | icon | H, V, WM | perplexity.ai |
| 495 | `xai` | xAI | 2 | icon, WM | H, V | data.x.ai (ZIP officiel) |
| 496 | `midjourney` | Midjourney | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 497 | `elevenlabs` | ElevenLabs | 1 | icon | H, V, WM | elevenlabs.io |
| 498 | `deepgram` | Deepgram | 1 | icon | H, V, WM | deepgram.com |
| 499 | `livekit` | LiveKit | 1 | icon | H, V, WM | livekit.com |
| 500 | `replicate` | Replicate | 2 | icon, WM | H, V | replicate.com (SVG inline) |
| 501 | `stability-ai` | Stability AI | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 502 | `suno` | Suno | 1 | H | icon, V, WM | suno.com (SVG inline) |
| 503 | `kimi` | Kimi | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 504 | `moonshot-ai` | Moonshot AI | 1 | WM-dark | icon, H, V, WM | moonshot.cn / statics.kimi.ai |
| 505 | `qwen` | Qwen | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 506 | `minimax` | MiniMax | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 507 | `kiro` | Kiro | 2 | icon, WM | H, V | kiro.dev |
| 508 | `windsurf` | Windsurf | 3 | icon, icon-inverse, WM | H, V | windsurf.com/brand |
| 509 | `cline` | Cline | 2 | icon, WM | H, V | cline.bot |
| 510 | `bolt` | Bolt | 1 | icon | H, V, WM | bolt.new |
| 511 | `lovable` | Lovable | 1 | icon | H, V, WM | lovable.dev |
| 512 | `v0` | v0 | 2 | icon, WM | H, V | v0.app |
| 513 | `n8n` | n8n | 3 | icon, H, WM | V | n8n.io (SVG inline) |

### Ce que ce lot a réellement ajouté

- **Kits ZIP officiels ouverts** : **Claude Code** — `Claude Code logo - Slate.svg`
  extrait du kit média Anthropic servi par `assets.claude.com` ; **Grok** et **xAI** —
  `Grok_Logomark_Dark.svg`, `Grok_Wordmark_Dark.svg`, `Grok_Full_Logomark_Dark.svg` et
  `spacexai - symbol/wordmark - black - transparent.svg` extraits de
  `SpaceXAI_Grok_Assets.zip` servi par `data.x.ai`.
- **SVG inline officiels extraits** : **OpenCode** (icône + wordmark), **DeepSeek**
  (icône), **Replicate** (glyphe + wordmark), **Suno** (lockup), **Sysdig** (lockup de
  navigation) et **n8n** (icône + wordmark + lockup), sans redessin ; `currentColor` a été
  résolu vers l'encre noire (ou le bleu de marque `#4d6bfe` pour DeepSeek).
- **Dépôts GitHub officiels** : Logstash (`elastic/integrations`), Jaeger et
  OpenTelemetry (`cncf/artwork`), PyTorch, pandas, NumPy, scikit-learn, Ollama et Gradio.
- **Pages brand / sites officiels** : Zabbix, Uptime Kuma, Better Stack, Airbrake,
  AppSignal, Cachet, Incident, TensorFlow, Matplotlib, seaborn, Jupyter, LangChain,
  OpenCV, Streamlit, Cursor, Mistral AI, Perplexity, ElevenLabs, Deepgram, LiveKit,
  Moonshot AI, Kiro, Windsurf, Cline, Bolt, Lovable et v0.
- **Normalisation technique** : les fichiers servis avec `width`/`height` fixes sont
  nettoyés par SVGO (`removeDimensions`) ; aucun PDF/EPS/AI n'a dû être converti dans ce
  lot. Aucune vectorisation d'image et aucune recomposition icône + texte.

### Marques sans aucune version officielle (11)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| `graylog` | Le logo n'existe qu'en plusieurs tracés SVG inline séparés sur `graylog.org` ; `/favicon.svg` et `/logo.svg` répondent 403 et les chemins du dépôt renvoient 404. |
| `instatus` | Le seul `icon.svg` officiel embarque une image raster et un `href` externe ; rejeté par le pipeline. |
| `lightstep` | `lightstep.com` ne répond plus (timeout) ; aucun SVG de marque vérifiable. |
| `kaggle` | Le site ne publie que des PNG ; aucun SVG de marque. |
| `google-colab` | Aucun SVG du logo Colab, seulement des PNG/favicons. |
| `codex` | La page brand OpenAI ne publie aucun logo distinct pour Codex. |
| `midjourney` | `midjourney.com` répond 403, aucun SVG accessible. |
| `stability-ai` | Aucun logo corporate Stability AI en SVG ; seuls des visuels produit existent, non réattribués. |
| `kimi` | Aucun fichier SVG du logo Kimi publié sur `kimi.com`. |
| `qwen` | Aucun SVG du logo Qwen publié sur `qwen.ai`. |
| `minimax` | Aucun SVG du logo corporate MiniMax ; seulement des icônes d'interface. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé.

### Vérifications du Lot 9

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | 1 032 logos · **4 279 fichiers** · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run check` (dans `logos-data/`) | **Vert** — 1 032 logos, 4 279 fichiers |
| `npx vitest run` (dans `site/`) | **15 fichiers, 97 tests — tous verts** |

Les 65 nouveaux SVG sont déclarés dans `data/logos.json` via `officialVariants` ;
aucun code du site n'a été modifié.

## Lot 10 — #514–570

> Vérifié le 2026-12-02. Une ligne par logo ; les variantes de ton (`-dark`, `-mono`, `-inverse`, `-square`) sont des extras.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 514 | `mcp` | MCP | 3 | icon, H, H-dark | V, WM | github.com/modelcontextprotocol/modelcontextprotocol |
| 515 | `vercel-ai-sdk` | Vercel AI SDK | 1 | icon | H, V, WM | github.com/vercel/ai |
| 516 | `openrouter` | OpenRouter | 3 | icon, H, V | WM | openrouter.ai/brand |
| 517 | `lm-studio` | LM Studio | 3 | icon, H, H-dark | V, WM | lmstudio.ai/brand |
| 518 | `mindsdb` | MindsDB | 2 | icon, icon-dark | H, V, WM | mindshub.ai/ |
| 519 | `pipecat` | Pipecat | 1 | icon | H, V, WM | www.pipecat.ai/ |
| 520 | `cartesia` | Cartesia | 4 | icon, icon-dark, WM, WM-dark | H, V | www.cartesia.ai/brand |
| 521 | `antigravity` | Antigravity | 1 | icon | H, V, WM | antigravity.google/ |
| 522 | `devin` | Devin | 2 | icon, H | V, WM | devin.ai/brand |
| 523 | `fabbo` | Fabbo | 1 | icon | H, V, WM | fabbo.ai/ |
| 524 | `google-aistudio` | Google AI Studio | 0 | — | icon, H, V, WM | aistudio.google.com/ |
| 525 | `keras` | Keras | 0 | — | icon, H, V, WM | keras.io/ |
| 526 | `dialogflow` | Dialogflow | 1 | icon | H, V, WM | cloud.google.com/icons |
| 527 | `kilo` | Kilo | 2 | icon, icon-square | H, V, WM | github.com/Kilo-Org/kilocode |
| 528 | `bootstrap` | Bootstrap | 3 | icon, icon-dark, icon-mono | H, V, WM | getbootstrap.com/docs/5.3/about/brand/ |
| 529 | `material-ui` | Material UI | 2 | icon, icon-square | H, V, WM | github.com/mui/material-ui |
| 530 | `ant-design` | Ant Design | 1 | icon | H, V, WM | ant.design/ |
| 531 | `chakra-ui` | Chakra UI | 2 | icon, H | V, WM | github.com/chakra-ui/chakra-ui |
| 532 | `sass` | Sass | 1 | WM | icon, H, V | sass-lang.com/styleguide/brand |
| 533 | `css` | CSS | 2 | icon, icon-dark | H, V, WM | github.com/CSS-Next/logo.css |
| 534 | `html5` | HTML5 | 3 | icon, icon-dark, icon-mono | H, V, WM | www.w3.org/html/logo/ |
| 535 | `font-awesome` | Font Awesome | 1 | icon | H, V, WM | github.com/FortAwesome/Font-Awesome |
| 536 | `postcss` | PostCSS | 1 | icon | H, V, WM | postcss.org/ |
| 537 | `styled-components` | styled-components | 1 | icon | H, V, WM | styled-components.com/ |
| 538 | `radix-ui` | Radix UI | 1 | icon | H, V, WM | www.radix-ui.com/ |
| 539 | `base-ui` | Base UI | 1 | icon | H, V, WM | github.com/mui/base-ui |
| 540 | `headlessui` | Headless UI | 1 | icon | H, V, WM | headlessui.com/ |
| 541 | `daisyui` | daisyUI | 5 | icon, icon-dark, H, H-dark, WM | V | daisyui.com/brand |
| 542 | `bulma` | Bulma | 3 | icon, H, WM | V | bulma.io/brand |
| 543 | `element` | Element | 2 | icon, H | V, WM | github.com/element-plus/element-plus |
| 544 | `blueprint` | Blueprint | 0 | — | icon, H, V, WM | blueprintjs.com/ |
| 545 | `foundation` | Foundation | 0 | — | icon, H, V, WM | get.foundation/ |
| 546 | `grommet` | Grommet | 1 | H | icon, V, WM | github.com/grommet/grommet |
| 547 | `heroui` | HeroUI | 4 | icon, icon-dark, H, H-dark | V, WM | github.com/heroui-inc/heroui |
| 548 | `mantine` | Mantine | 2 | icon, H | V, WM | github.com/mantinedev/mantine |
| 549 | `materializecss` | Materialize | 1 | H | icon, V, WM | github.com/Dogfalo/materialize |
| 550 | `naiveui` | Naive UI | 1 | icon | H, V, WM | github.com/TuSimple/naive-ui |
| 551 | `pandacss` | Panda | 3 | icon, H, H-dark | V, WM | github.com/chakra-ui/panda |
| 552 | `pico-css` | Pico CSS | 2 | icon, H | V, WM | picocss.com/ |
| 553 | `semantic-ui` | Semantic UI | 0 | — | icon, H, V, WM | semantic-ui.com/ |
| 554 | `stylex` | StyleX | 1 | icon | H, V, WM | stylexjs.com/ |
| 555 | `stylus` | Stylus | 1 | icon | H, V, WM | stylus-lang.com/ |
| 556 | `uikit` | UIkit | 1 | icon-dark | icon, H, V, WM | getuikit.com/ |
| 557 | `unocss` | UnoCSS | 1 | icon | H, V, WM | unocss.dev/ |
| 558 | `vuetifyjs` | Vuetify | 4 | icon, icon-square, WM, WM-dark | H, V | vuetifyjs.com/resources/brand-kit |
| 559 | `windi-css` | Windi CSS | 1 | icon | H, V, WM | windicss.org/ |
| 560 | `less` | Less | 1 | H | icon, V, WM | github.com/less/logo |
| 561 | `vim` | Vim | 1 | icon | H, V, WM | www.vim.org/logos.php |
| 562 | `neovim` | Neovim | 3 | icon, H, H-mono | V, WM | github.com/neovim/neovim.github.io |
| 563 | `emacs` | Emacs | 1 | icon | H, V, WM | www.gnu.org/software/emacs/ |
| 564 | `visual-studio` | Visual Studio | 1 | icon | H, V, WM | visualstudio.microsoft.com/ |
| 565 | `xcode` | Xcode | 0 | — | icon, H, V, WM | developer.apple.com/xcode/ |
| 566 | `android-studio` | Android Studio | 1 | icon | H, V, WM | developer.android.com/studio |
| 567 | `eclipse` | Eclipse | 1 | H | icon, V, WM | www.eclipse.org/artwork/ |
| 568 | `atom` | Atom | 0 | — | icon, H, V, WM | github.com/atom/atom |
| 569 | `sublimetext` | Sublime Text | 1 | H | icon, V, WM | www.sublimetext.com/ |
| 570 | `phpstorm` | PhpStorm | 1 | icon | H, V, WM | www.jetbrains.com/company/brand/ |

## Lot 11 — #571–627

> Vérifié le 2026-12-02. Une ligne par logo ; les variantes de ton (`-dark`, `-mono`, `-inverse`, `-square`) sont des extras.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 571 | `clion` | CLion | 2 | icon, H | V, WM | www.jetbrains.com/company/brand |
| 572 | `goland` | GoLand | 2 | icon, H | V, WM | www.jetbrains.com/company/brand |
| 573 | `rider` | Rider | 2 | icon, H | V, WM | www.jetbrains.com/company/brand |
| 574 | `rubymine` | RubyMine | 2 | icon, H | V, WM | www.jetbrains.com/company/brand |
| 575 | `dataspell` | DataSpell | 2 | icon, H | V, WM | www.jetbrains.com/company/brand |
| 576 | `zed` | Zed Industries | 1 | icon | H, V, WM | github.com/zed-industries/zed/tree/main/assets/images |
| 577 | `helix` | Helix | 4 | icon, H-dark, H, V | WM | github.com/helix-editor/helix |
| 578 | `netbeans` | Netbeans | 2 | icon, V | H, WM | netbeans.apache.org |
| 579 | `brackets` | Brackets | 1 | icon | H, V, WM | brackets.io |
| 580 | `microsoft-windows` | Microsoft Windows | 0 | — | icon, H, V, WM | www.microsoft.com/en-us/legal/intellectualproperty/trademarks |
| 581 | `macos` | macOS | 0 | — | icon, H, V, WM | www.apple.com/legal/intellectual-property/guidelinesfor3rdparties.html |
| 582 | `archlinux` | Arch Linux | 3 | H-dark, H-mono, H | icon, V, WM | archlinux.org/art |
| 583 | `fedora` | fedora | 2 | icon-dark, icon | H, V, WM | fedoraproject.org/wiki/Logo |
| 584 | `centos` | CentOS | 2 | icon, H-dark | H, V, WM | www.centos.org |
| 585 | `redhat` | Red Hat | 4 | icon, H-dark, H-mono, H | V, WM | www.redhat.com/en/about/brand/standards/logo |
| 586 | `alpine-linux` | Alpine Linux | 2 | icon, H | V, WM | alpinelinux.org |
| 587 | `freebsd` | FreeBSD | 2 | icon, H | V, WM | www.freebsd.org |
| 588 | `linux-mint` | Linux Mint | 2 | H-mono, H | icon, V, WM | linuxmint.com |
| 589 | `manjaro` | Manjaro | 1 | icon | H, V, WM | manjaro.org |
| 590 | `pop-os` | Pop!_OS | 0 | — | icon, H, V, WM | system76.com/pop |
| 591 | `rocky-linux` | Rocky Linux | 1 | H | icon, V, WM | rockylinux.org/about |
| 592 | `suse` | SUSE | 1 | H-dark | icon, H, V, WM | www.suse.com/company/about |
| 593 | `gnome` | GNOME | 6 | icon-dark, icon, H-dark, H, V-dark, V | WM | brand.gnome.org |
| 594 | `kde` | KDE | 0 | — | icon, H, V, WM | kde.org/stuff/clipart |
| 595 | `arduino` | Arduino | 0 | — | icon, H, V, WM | www.arduino.cc/en/trademark |
| 596 | `raspberry-pi` | Raspberry Pi | 0 | — | icon, H, V, WM | www.raspberrypi.com/trademarks |
| 597 | `arm` | Arm | 2 | WM-dark, WM | icon, H, V | www.arm.com/company/policies/trademarks |
| 598 | `intel` | Intel | 0 | — | icon, H, V, WM | www.intel.com/content/www/us/en/legal/trademarks.html |
| 599 | `amd` | AMD | 1 | WM | icon, H, V | www.amd.com/en/legal/trademarks.html |
| 600 | `qualcomm` | Qualcomm | 0 | — | icon, H, V, WM | www.qualcomm.com/company/brand |
| 601 | `samsung` | Samsung | 3 | WM-inverse, WM-mono, WM | icon, H, V | www.samsung.com/us/about-us/brand-identity/logo |
| 602 | `home-assistant` | Home Assistant | 4 | icon, H-dark, H, V | WM | www.home-assistant.io |
| 603 | `appstore` | App Store | 1 | H | icon, V, WM | developer.apple.com/app-store/marketing/guidelines |
| 604 | `googleplay` | Google Play | 2 | icon-mono, icon | H, V, WM | developer.android.com/distribute/marketing-tools/brand-guidelines |
| 605 | `steam-deck` | Steam Deck | 0 | — | icon, H, V, WM | www.steamdeck.com/en/press |
| 606 | `1c` | 1C | 1 | icon | H, V, WM | 1c.ru |
| 607 | `carrd` | Carrd | 1 | icon | H, V, WM | carrd.co |
| 608 | `okta` | Okta | 1 | H | icon, V, WM | www.okta.com |
| 609 | `auth0` | Auth0 | 2 | icon, H | V, WM | auth0.com |
| 610 | `bitwarden` | Bitwarden | 7 | icon-inverse, icon-square, icon, H-dark, H, V-dark, V | WM | github.com/bitwarden/brand |
| 611 | `1password` | 1Password | 3 | icon-dark, icon, H | V, WM | 1password.com/press |
| 612 | `lastpass` | LastPass | 0 | — | icon, H, V, WM | www.lastpass.com |
| 613 | `dashlane` | Dashlane | 1 | H | icon, V, WM | www.dashlane.com |
| 614 | `oauth` | OAuth | 0 | — | icon, H, V, WM | oauth.net |
| 615 | `recaptcha` | reCAPTCHA | 0 | — | icon, H, V, WM | www.google.com/recaptcha/about |
| 616 | `hcaptcha` | hCaptcha | 1 | H | icon, V, WM | www.hcaptcha.com |
| 617 | `clerk` | Clerk | 6 | icon-dark, icon-mono, icon, H-dark, H-mono, H | V, WM | clerk.com/brand-assets |
| 618 | `workos` | WorkOS | 6 | icon-dark, icon, H-dark, H, V-dark, V | WM | workos.com/brand |
| 619 | `stytch` | Stytch | 2 | icon, H | V, WM | stytch.com/brand-assets |
| 620 | `supertokens` | SuperTokens | 0 | — | icon, H, V, WM | supertokens.com |
| 621 | `lucia` | Lucia | 0 | — | icon, H, V, WM | lucia-auth.com |
| 622 | `better-auth` | Better Auth | 1 | H | icon, V, WM | www.better-auth.com |
| 623 | `passport` | Passport | 1 | H | icon, V, WM | www.passportjs.org |
| 624 | `ory` | Ory | 3 | icon, WM-inverse, WM | H, V | www.ory.com/brand |
| 625 | `authentik` | Authentik | 2 | icon, H | V, WM | goauthentik.io |
| 626 | `passbolt` | Passbolt | 2 | H-dark, H | icon, V, WM | www.passbolt.com |
| 627 | `protonvpn` | Proton VPN | 1 | icon | H, V, WM | proton.me/media |

### Bilan du Lot 11

- **43 / 57** marques ont au moins une version officielle ; **14** restent sans aucune version et sont documentées dans `absent.json`.
- **98 fichiers SVG** officiels ajoutés pour le lot (extras inclus).
- Sources : pages brand/press officielles, dépôts GitHub officiels, kits ZIP ouverts (GNOME, Arm, Samsung), SVG inline extraits sans redessin (Rocky Linux, Better Auth, Dashlane, Carrd).
- Un AI officiel Samsung a été converti sans perte en SVG avec `pdftocairo -svg` (`vector-conversion`) ; les SVG des ZIP GNOME et Arm sont repris tels quels.
- Aucun site tiers, aucune vectorisation d'image, aucune recomposition : les marques sans SVG unitaire (Microsoft Windows, macOS, Pop!_OS, KDE, Arduino, Raspberry Pi, Intel, Qualcomm, Steam Deck, OAuth, reCAPTCHA, Lucia, SuperTokens, LastPass) sont en `absent` avec les pages vérifiées.

### Vérifications du Lot 11

| Commande | Résultat |
|---|---|
| `npm run import` | `1032 logos · 4465 fichiers · 1032 composants · 0 exclu · 6 à revoir` |
| `npm run check` | **Vert** — `1032 logos, 4465 files — all checks passed` |
| `npx vitest run` (site) | **Vert** — `15 files, 97 tests` |

État global dérivé de `data/logos.json` après import : **588** marques avec au moins une version officielle, **1229** fichiers officiels au total.

## Lot 12 — #628–684 — Authy à Coda

> Vérifié le 2026-12-02. Une ligne par logo ; les variantes de ton (`-dark`, `-mono`, `-inverse`, `-square`) sont des extras.

### Bilan

- **57 logos** traités.
- **45 marques** ont reçu au moins un fichier officiel ; **12 marques** restent sans aucune version et sont documentées dans `absent.json`.
- **68 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` après `npm run logos:import` : **588 → 633** marques avec ≥ 1 version officielle, **1229 → 1297** fichiers officiels. Détail des canoniques : icône 539 → 573 (+34), lockup horizontal 458 → 481 (+23), lockup vertical 96 → 102 (+6), wordmark 126 → 130 (+4) ; s'y ajoute un lockup horizontal inversé (Hack The Box).

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical, **WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 628 | `authy` | Authy | 1 | H | icon, V, WM | authy.com (inline) |
| 629 | `cedar` | Cedar | 1 | H | icon, V, WM | github.com/cedar-policy/cedar |
| 630 | `hack-the-box` | Hack The Box | 1 | H-inverse | icon, H, V, WM | hackthebox.com |
| 631 | `bitcoin` | Bitcoin | 1 | H | icon, V, WM | bitcoin.org/en/press |
| 632 | `ethereum` | Ethereum | 4 | icon, H, V, WM | — | ethereum.org/assets |
| 633 | `solana` | Solana | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 634 | `binance` | Binance | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 635 | `coinbase` | Coinbase | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 636 | `metamask` | MetaMask | 1 | icon | H, V, WM | github.com/MetaMask/metamask-extension |
| 637 | `polygon` | Polygon | 1 | icon | H, V, WM | polygon.technology |
| 638 | `cardano` | Cardano | 3 | icon, H, V | WM | cardano.org/brand-assets (ZIP) |
| 639 | `xrp` | XRP | 3 | icon, H, V | WM | xrpl.org (ZIP) |
| 640 | `dogecoin` | Dogecoin | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 641 | `tether` | Tether | 2 | icon, H | V, WM | tether.to/en/media (ZIP) |
| 642 | `litecoin` | Litecoin | 1 | icon | H, V, WM | litecoin.org |
| 643 | `monero` | Monero | 2 | icon, H | V, WM | getmonero.org/press-kit (.ai → SVG) |
| 644 | `chainlink` | Chainlink | 2 | icon, H | V, WM | chain.link (ZIP) |
| 645 | `algorand` | Algorand | 2 | icon, WM | H, V | algorand.co |
| 646 | `internetcomputer` | Internet Computer | 2 | icon, H | V, WM | internetcomputer.org |
| 647 | `ton` | TON | 1 | icon | H, V, WM | ton.org |
| 648 | `nano` | Nano | 2 | icon, H | V, WM | nano.org |
| 649 | `opensea` | OpenSea | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 650 | `hardhat` | Hardhat | 1 | H | icon, V, WM | hardhat.org |
| 651 | `ethers` | Ethers | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 652 | `web3js` | web3.js | 1 | H | icon, V, WM | github.com/web3/web3.js |
| 653 | `truffle` | Truffle | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 654 | `openzeppelin` | OpenZeppelin | 2 | icon, WM | H, V | openzeppelin.com |
| 655 | `asana` | Asana | 2 | icon, H | V, WM | asana.com/brand (inline) |
| 656 | `trello` | Trello | 2 | H, V | icon, WM | atlassian.design/foundations/logos (ZIP) |
| 657 | `monday` | Monday | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 658 | `clickup` | ClickUp | 2 | icon, H | V, WM | clickup.com/brand |
| 659 | `airtable` | Airtable | 1 | icon | H, V, WM | airtable.com |
| 660 | `miro` | Miro | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 661 | `obsidian` | Obsidian | 2 | icon, WM | H, V | obsidian.md/brand |
| 662 | `evernote` | Evernote | 2 | icon, H | V, WM | evernote.com |
| 663 | `dropbox` | Dropbox | 1 | icon | H, V, WM | dropbox.com |
| 664 | `google-drive` | Google Drive | 1 | icon | H, V, WM | workspace.google.com/products/drive |
| 665 | `google-gmail` | Gmail | 1 | icon | H, V, WM | workspace.google.com/products/gmail |
| 666 | `google-calendar` | Google Calendar | 1 | icon | H, V, WM | workspace.google.com/products/calendar |
| 667 | `google-workspace` | Google Workspace | 1 | H | icon, V, WM | workspace.google.com |
| 668 | `googlemaps` | Google Maps | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 669 | `googlesheets` | Google Sheets | 1 | icon | H, V, WM | workspace.google.com/products/sheets |
| 670 | `googleslides` | Google Slides | 1 | icon | H, V, WM | workspace.google.com/products/slides |
| 671 | `google-keep` | Google Keep | 1 | icon | H, V, WM | workspace.google.com/products/keep |
| 672 | `zapier` | Zapier | 1 | H | icon, V, WM | zapier.com (inline) |
| 673 | `make` | Make | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 674 | `ifttt` | IFTTT | 1 | icon | H, V, WM | ifttt.com |
| 675 | `retool` | Retool | 1 | icon | H, V, WM | retool.com |
| 676 | `confluence` | Confluence | 2 | H, V | icon, WM | atlassian.design/foundations/logos (ZIP) |
| 677 | `basecamp` | Basecamp | 1 | icon | H, V, WM | basecamp.com |
| 678 | `todoist` | Todoist | 2 | icon, H | V, WM | todoist.com/press (ZIP) |
| 679 | `typeform` | Typeform | 1 | icon | H, V, WM | typeform.com (inline) |
| 680 | `calendly` | Calendly | 1 | icon | H, V, WM | calendly.com |
| 681 | `cal-com` | Cal.com | 2 | icon, H | V, WM | cal.com/brand (ZIP) |
| 682 | `loom` | Loom | 2 | H, V | icon, WM | atlassian.design/foundations/logos (ZIP) |
| 683 | `box` | Box | 1 | icon | H, V, WM | box.com |
| 684 | `coda` | Coda | 0 | — | icon, H, V, WM | — (voir `absent.json`) |

### Ce que ce lot a réellement ajouté

- **Kits ZIP officiels ouverts** : Cardano (`cardano-brand-assets.zip`), XRP (`XRPL_Brand_Kit.zip`), Tether (`logos.zip`), Chainlink (`Chainlink-Logo.zip`), Todoist (`todoist-logo.zip`), Cal.com (`cal-com-brand-assets.zip`) et Atlassian Design (`confluence_attribution.zip`, `trello_attribution.zip`, `loom_attribution.zip`).
- **Conversions vectorielles sans perte** : les fichiers officiels Monero `monero-symbol.ai` et `monero-logo.ai` ont été convertis en SVG avec `pdftocairo -svg` (`transformation: "vector-conversion"`), tracé inchangé.
- **SVG inline officiels extraits** : Authy (lockup horizontal, `authy.com`), Asana (lockup horizontal, `asana.com/brand`), Zapier (lockup horizontal, `zapier.com`) et Typeform (marque, `typeform.com`), extraits sans redessin (`symbol-extraction`).
- **Dépôts GitHub officiels** : Cedar (`cedar-policy/cedar`, logo), MetaMask (`MetaMask/metamask-extension`, fox mark) et web3.js (`web3/web3.js`, logo horizontal).
- **Pages brand / assets officiels** : Ethereum (icône, horizontal, vertical et wordmark), Cardano, XRPL, Tether, Monero, Algorand, Internet Computer, Nano, OpenZeppelin, Asana, ClickUp, Obsidian, Evernote, Dropbox, Google Workspace (icônes produit servies par gstatic + lockup Workspace), IFTTT, Retool, Basecamp, Todoist, Calendly, Cal.com et Box.
- **Aucune vectorisation d'image et aucune recomposition** : les fichiers sont repris tels quels, extraits de ZIP ou extraits d'un SVG inline officiel. Les marques sans SVG unitaire restent `absent`.

### Marques sans aucune version officielle (12)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| `solana` | `solana.com/brand` et `solana.com` ont répondu HTTP 429 lors de la vérification ; aucun fichier n'a pu être contrôlé. |
| `binance` | Les pages presse et brand ont répondu HTTP 202 avec un challenge ; aucun SVG accessible. |
| `coinbase` | `coinbase.com` a répondu HTTP 403 sur `/press`, `/brand` et la racine. |
| `dogecoin` | Le site et le dépôt officiels ne publient le logo qu'en PNG ; le chemin `share/pixmaps/dogecoin.svg` répond 404. |
| `opensea` | Aucune page brand/press avec SVG de marque ; les SVG servis sont des images de collections. |
| `ethers` | Ni `ethers.io`/`ethers.org` ni le dépôt officiel ne publient de logo SVG (chemins testés en 404). |
| `truffle` | Le site archivé et le dépôt officiel ne publient pas de logo SVG autonome (chemins testés en 404). |
| `miro` | `/brand-assets` et `/press` répondent 404 ; `/newsroom` ne sert que des badges et icônes sociales. |
| `make` | `make.com` a répondu HTTP 403 sur les pages brand/press testées. |
| `monday` | Le kit presse ne publie le logo corporate qu'en PNG ; le ZIP `logos-official.zip` ne contient aucun SVG. |
| `coda` | `/brand` et `/press` répondent 404 ; le site sert désormais la marque Superhuman Docs. |
| `googlemaps` | Seul le logo Google générique est servi en SVG ; les chemins `productlogos/maps` testés répondent 404. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou recomposé.

### Vérifications du Lot 12

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | `1032 logos · 4533 fichiers · 1032 composants · 0 exclu · 6 à revoir` |
| `npm run check` (dans `logos-data/`) | **Vert** — `1032 logos, 4533 files — all checks passed` |
| `npx vitest run` (dans `site/`) | **Vert** — `15 fichiers, 97 tests` |

Les 68 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ; aucun code du site n'a été modifié.

## Lot 13 — #685–741 — Pipedream à Adobe InDesign

> Vérifié le 2026-12-02. Une ligne par logo ; les variantes de ton (`-dark`, `-mono`, `-inverse`) sont des extras. Même règle de provenance : fichiers publiés par la marque sur son domaine officiel ou son dépôt GitHub officiel, ZIP officiels ouverts, SVG inline officiels extraits sans redessin. Aucune vectorisation d'image, aucune recomposition.

### Bilan

- **57 logos** traités.
- **44 marques** ont reçu au moins un fichier officiel ; **13 marques** restent sans aucune version et sont documentées dans `absent.json`.
- **92 fichiers SVG** ajoutés pour ce lot.
- Totaux dérivés de `data/logos.json` avant/après `npm run logos:import` : **633 → 677** marques avec ≥ 1 version officielle, **1297 → 1389** fichiers officiels. Détail des canoniques : icône 455 → 488 (+33), lockup horizontal 318 → 339 (+21), lockup vertical 69 → 70 (+1), wordmark 86 → 93 (+7) ; les extras passent de 369 à 399 (+30).
- Les variantes de ton restent des extras et ne comptent pas comme canoniques manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical, **WM** = wordmark seul. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 685 | `pipedream` | Pipedream | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 686 | `logseq` | Logseq | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 687 | `outline` | Outline | 1 | icon | H, V, WM | getoutline.com |
| 688 | `anytype` | Anytype | 2 | H, H-dark | icon, V, WM | github.com/anyproto/anytype-ts |
| 689 | `appflowy` | AppFlowy | 3 | icon, H, H-dark | V, WM | github.com/AppFlowy-IO/AppFlowy |
| 690 | `affine` | AFFiNE | 1 | icon | H, V, WM | github.com/toeverything/AFFiNE |
| 691 | `taskade` | Taskade | 1 | icon | H, V, WM | taskade.com/press |
| 692 | `milanote` | Milanote | 6 | icon, icon-dark, H, H-dark, V, V-dark | WM | milanote.com (press kit ZIP) |
| 693 | `bubble` | Bubble | 1 | icon | H, V, WM | bubble.io/brand |
| 694 | `collabora` | Collabora Online | 1 | H | icon, V, WM | collabora.com |
| 695 | `flowable` | Flowable | 4 | icon, icon-dark, H, H-dark | V, WM | flowable.com |
| 696 | `odoo` | Odoo | 3 | icon, WM, WM-dark | H, V | odoo.com/page/brand-assets + ZIP |
| 697 | `planfix` | Planfix | 2 | icon, H | V, WM | planfix.com/logotype |
| 698 | `andela` | Andela | 2 | icon-dark, H-dark | icon, H, V, WM | andela.com |
| 699 | `yandex-360` | Yandex 360 | 2 | WM, WM-dark | icon, H, V | 360.yandex.com/brand |
| 700 | `microsoft-onedrive` | Microsoft OneDrive | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 701 | `zoom` | Zoom | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 702 | `telegram` | Telegram | 1 | icon | H, V, WM | telegram.org |
| 703 | `whatsapp` | WhatsApp | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 704 | `signal` | Signal | 4 | icon, icon-dark, H, H-dark | V, WM | signal.org/brand (ZIP) |
| 705 | `skype` | Skype | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 706 | `microsoft-teams` | Microsoft Teams | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 707 | `google-meet` | Google Meet | 1 | icon | H, V, WM | workspace.google.com/products/meet |
| 708 | `googlechat` | Google Chat | 1 | icon | H, V, WM | workspace.google.com/products/chat |
| 709 | `messenger` | Messenger | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 710 | `matrix` | Matrix | 2 | icon, H | V, WM | matrix.org/branding (ZIP) |
| 711 | `mattermost` | Mattermost | 4 | icon, icon-dark, H, H-dark | V, WM | github.com/mattermost/mattermost |
| 712 | `rocket-chat` | Rocket.Chat | 3 | icon, H, H-dark | V, WM | github.com/RocketChat/Rocket.Chat |
| 713 | `zulip` | Zulip | 2 | icon, H-dark | H, V, WM | github.com/zulip/zulip |
| 714 | `intercom` | Intercom | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 715 | `zendesk` | Zendesk | 1 | icon | H, V, WM | zendesk.com (CDN favicon) |
| 716 | `helpscout` | Help Scout | 4 | icon, icon-dark, H, H-dark | V, WM | helpscout.com/brand (ZIP) |
| 717 | `frontapp` | Front | 3 | icon, H, H-dark | V, WM | front.com/about (ZIP) |
| 718 | `drift` | Drift | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 719 | `mailchimp` | Mailchimp | 2 | icon, WM | H, V | mailchimp.com/brand (CDN Intuit) |
| 720 | `sendgrid` | SendGrid | 1 | H | icon, V, WM | login.sendgrid.com (CDN officiel) |
| 721 | `mailgun` | Mailgun | 1 | H | icon, V, WM | mailgun.com |
| 722 | `mailjet` | Mailjet | 1 | H | icon, V, WM | mailjet.com |
| 723 | `resend` | Resend | 4 | icon, icon-dark, WM, WM-dark | H, V | resend.com/brand (ZIP) |
| 724 | `brevo` | Brevo | 1 | icon | H, V, WM | brevo.com |
| 725 | `customerio` | Customer.io | 1 | icon | H, V, WM | brand.customer.io |
| 726 | `loops` | Loops | 1 | H | icon, V, WM | loops.so (SVG inline) |
| 727 | `onesignal` | OneSignal | 2 | icon, H-dark | H, V, WM | onesignal.com/media |
| 728 | `pusher` | Pusher | 1 | H | icon, V, WM | pusher.com |
| 729 | `sparkpost` | SparkPost | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 730 | `webrtc` | WebRTC | 1 | H | icon, V, WM | webrtc.org |
| 731 | `discourse` | Discourse | 5 | icon, icon-dark, H, WM, WM-dark | V | discourse.org/brand (ZIP) |
| 732 | `protonmail` | Proton Mail | 6 | icon, icon-dark, H, H-dark, WM, WM-dark | V | proton.me/media (CDN) |
| 733 | `airtel` | Airtel | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 734 | `mtn` | MTN | 1 | WM | icon, H, V | mtn.com |
| 735 | `orange` | Orange | 0 | — | icon, H, V, WM | — (voir `absent.json`) |
| 736 | `sketch` | Sketch | 4 | icon, icon-dark, H, H-dark | V, WM | sketch.com/about-us (ZIP) |
| 737 | `adobe-xd` | Adobe Xd | 1 | icon | H, V, WM | adobe.com (assets produit) |
| 738 | `adobe-illustrator` | Adobe Illustrator | 1 | icon | H, V, WM | adobe.com (assets produit) |
| 739 | `adobe-after-effects` | Adobe After Effects | 1 | icon | H, V, WM | adobe.com (assets produit) |
| 740 | `adobe-premiere` | Adobe Premiere | 1 | icon | H, V, WM | adobe.com (assets produit) |
| 741 | `adobe-indesign` | Adobe InDesign | 1 | icon | H, V, WM | adobe.com (assets produit) |

### Ce que ce lot a réellement ajouté

- **Kits ZIP officiels ouverts** : Milanote (`Milanote-Presskit-2025.zip`), Signal (`Signal Logo.zip`), Matrix (`matrix-icons.zip`, `matrix-logos.zip`), Odoo (`Odoo-icons.zip`), Help Scout (`HelpScout-Logos.zip`), Front (`Front-Logos.zip`), Resend (`resend-brand-assets.zip`), Discourse (`Discourse-Brand-Kit.zip`) et Sketch (`complete-media-kit.zip`). Les SVG vectoriels ont été extraits tels quels.
- **SVG inline officiel extrait** : Loops — lockup horizontal repris tel quel du SVG inline de `loops.so` (`symbol-extraction`), sans redessin.
- **Dépôts GitHub officiels** : Anytype (`anyproto/anytype-ts`), AppFlowy (`AppFlowy-IO/AppFlowy`), AFFiNE (`toeverything/AFFiNE`), Mattermost (`mattermost/mattermost`), Rocket.Chat (`RocketChat/Rocket.Chat`) et Zulip (`zulip/zulip`).
- **Pages brand / assets officiels** : Outline, Taskade (kit presse), Bubble, Collabora, Flowable, Planfix, Andela, Yandex 360 (kit Brand), Telegram, Google Meet et Google Chat (gstatic), Zendesk, Mailchimp (CDN Intuit), SendGrid, Mailgun, Mailjet, Brevo, Customer.io, OneSignal, Pusher, WebRTC, Proton Mail, MTN, Adobe XD/Illustrator/After Effects/Premiere/InDesign (assets produit Adobe).
- **Aucune conversion PDF/EPS/AI** dans ce lot : les SVG directs ou extraits de ZIP étaient disponibles. Aucune vectorisation d'image et aucune recomposition icône + texte.
- **Fichiers écartés par le pipeline** : le favicon Pipedream (image raster embarquée et href externe) et les lockups Taskade (mascotte raster embarquée) ont été rejetés ; Pipedream reste `absent`, Taskade ne conserve que son icône officielle. Le logo long Collabora contient un `foreignObject`/données Illustrator et n'a pas été utilisé ; le lockup court officiel a été retenu.
- **Ajustement de métadonnée** : pour Google Chat, seul le SVG officiel 192×192 est publié sans `viewBox`; le `viewBox="0 0 192 192"` a été ajouté à partir de ses dimensions intrinsèques, sans modifier le tracé (`metadata-strip`).

### Marques sans aucune version officielle (13)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| `pipedream` | Seul `favicon.svg` est publié ; il embarque une image raster et un href externe, rejetés par le pipeline. |
| `logseq` | Site et dépôt officiels sans SVG (PNG uniquement) ; `asset.logseq.com/static/img/logo.svg` répond HTTP 403. |
| `microsoft-onedrive` | Pages Microsoft 365/OneDrive sans lien SVG ; visuels raster uniquement. |
| `zoom` | Media kit sans SVG ; Brand Center Frontify inaccessible (HTTP 403) ; logo servi en PNG. |
| `whatsapp` | Pages WhatsApp/Meta Brand Resources en HTTP 400/404, aucun SVG accessible. |
| `skype` | Le domaine Skype redirige vers Teams ; aucun SVG Skype publié. |
| `microsoft-teams` | Pages Microsoft Teams sans SVG ; seul un PNG/ICO officiel est servi, chemins `.svg` en 404. |
| `messenger` | Page Messenger et Meta Brand Resources sans SVG accessible. |
| `intercom` | Pages Brand et Brand Resources en 404 ; aucun fichier SVG de logo lié. |
| `drift` | Domaine redirigé vers Salesloft ; aucun SVG Drift publié, le logo Salesloft n'est pas réattribué. |
| `sparkpost` | Domaine redirigé vers Bird ; aucun SVG SparkPost publié, le logo Bird n'est pas réattribué. |
| `airtel` | Page brand avec `airtel-logo_opt.png` uniquement ; aucun SVG. |
| `orange` | Médiathèque et pages corporate avec visuels raster/PDF ; `logo.svg` testé en 404. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou recomposé.

### Vérifications du Lot 13

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | `1032 logos · 4625 fichiers · 1032 composants · 0 exclu · 6 à revoir` |
| `npm run check` (dans `logos-data/`) | **Vert** — `1032 logos, 4625 files — all checks passed` |
| `npx vitest run` (dans `site/`) | **Vert** — `15 fichiers, 97 tests` |

Les 92 nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ; aucun code du site n'a été modifié.


## Lot 14 — #742–798 (Adobe Lightroom à BigCommerce)

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP officiels ouverts ; SVG inline officiels extraits sans redessin ; aucun site tiers, aucune vectorisation, aucune recomposition.

### Bilan

- **57 logos** traités.
- **39 marques** ont reçu au moins un fichier officiel ; **18 marques** restent sans aucune version et sont documentées dans `absent.json`.
- **84 fichiers SVG** ajoutés dans `data/variants/` pour ce lot.
- Les variantes de ton (`-dark`, `-mono`, `-inverse`) sont des extras et ne comptent pas comme canoniques manquantes.

### Une ligne par logo

Canoniques : **icon** = icône seule, **lockup-horizontal**, **lockup-vertical**, **wordmark**. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 742 | `adobe-lightroom` | Adobe Lightroom | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.adobe.com/creativecloud/photography.html |
| 743 | `invision` | Invision | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 744 | `zeplin` | Zeplin | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 745 | `marvel` | Marvel | 1 | wordmark | icon, lockup-horizontal, lockup-vertical | marvel-ui.marvelapp.com/design/brand |
| 746 | `zeroheight` | zeroheight | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 747 | `penpot` | Penpot | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/penpot/penpot |
| 748 | `excalidraw` | Excalidraw | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/excalidraw/excalidraw |
| 749 | `tldraw` | tldraw | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/tldraw/tldraw |
| 750 | `lottie` | LottieFiles | 3 | icon, lockup-horizontal, wordmark-dark | lockup-vertical, wordmark | lottiefiles.com/brand-assets |
| 751 | `svgator` | Svgator | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.svgator.com/ |
| 752 | `photopea` | Photopea | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 753 | `dribbble` | Dribbble | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | dribbble.com/media-kit |
| 754 | `behance` | Behance | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.adobe.com/legal/permissions/icons-web-logos.html |
| 755 | `unsplash` | Unsplash | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 756 | `google-analytics` | Google Analytics | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | developers.google.com/analytics/terms/branding-policy |
| 757 | `google-search-console` | Google Search Console | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | marketingplatform.google.com/about/analytics/ + search.google.com/search-console/about |
| 758 | `google-tag-manager` | Google Tag Manager | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | marketingplatform.google.com/about/tag-manager/ |
| 759 | `mixpanel` | Mixpanel | 4 | icon-dark, icon, wordmark-dark, wordmark | lockup-horizontal, lockup-vertical | github.com/mixpanel/docs |
| 760 | `amplitude` | Amplitude | 2 | lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | brand.amplitude.com/ |
| 761 | `segment` | Segment | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 762 | `hotjar` | Hotjar | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 763 | `heap` | Heap | 6 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal, lockup-vertical-dark, lockup-vertical | wordmark | www.heap.io/press |
| 764 | `posthog` | PostHog | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/PostHog/posthog |
| 765 | `plausible` | Plausible Analytics | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/plausible/analytics |
| 766 | `matomo` | Matomo | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/matomo-org/matomo |
| 767 | `metabase` | Metabase | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/metabase/metabase |
| 768 | `looker` | Looker | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 769 | `tableau` | Tableau | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 770 | `microsoft-power-bi` | Microsoft Power BI | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/microsoft/PowerBI-Icons |
| 771 | `apache-superset` | Superset | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/apache/superset |
| 772 | `hubspot` | HubSpot | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | www.hubspot.com/media-kit |
| 773 | `semrush` | Semrush | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 774 | `optimizely` | Optimizely | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 775 | `vwo` | VWO | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 776 | `launchdarkly` | LaunchDarkly | 2 | wordmark-dark, wordmark | icon, lockup-horizontal, lockup-vertical | launchdarkly.com/ |
| 777 | `fathom` | Fathom | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 778 | `growth-book` | GrowthBook | 4 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/growthbook/growthbook |
| 779 | `wix` | Wix | 1 | wordmark | icon, lockup-horizontal, lockup-vertical | www.wix.com/about/design-assets |
| 780 | `squarespace` | Squarespace | 2 | icon-dark, wordmark-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.squarespace.com/ |
| 781 | `drupal` | Drupal | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 782 | `joomla` | Joomla | 3 | icon-dark, lockup-horizontal-dark, lockup-horizontal | icon, lockup-vertical, wordmark | github.com/joomla/joomla-cms |
| 783 | `ghost` | Ghost | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 784 | `strapi` | Strapi | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/strapi/strapi |
| 785 | `contentful` | Contentful | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 786 | `sanity` | Sanity | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/sanity-io/sanity |
| 787 | `directus` | Directus | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | github.com/directus/directus |
| 788 | `payload` | Payload | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/payloadcms/payload |
| 789 | `payload-cms` | Payload CMS | 3 | icon, lockup-horizontal-dark, lockup-horizontal | lockup-vertical, wordmark | github.com/payloadcms/payload |
| 790 | `prismic` | Prismic | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | prismic.io/ |
| 791 | `storyblok` | Storyblok | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | www.storyblok.com/press |
| 792 | `datocms` | DatoCMS | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | www.datocms.com/company/brand-assets |
| 793 | `builder-io` | Builder | 2 | icon-dark, lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.builder.io/brand/design-system.md |
| 794 | `tina` | Tina | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 795 | `keystonejs` | KeystoneJS | 5 | icon-dark, icon, lockup-horizontal-dark, lockup-horizontal-mono, lockup-horizontal | lockup-vertical, wordmark | keystonejs.com/branding/ |
| 796 | `medusa` | Medusa | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 797 | `woocommerce` | WooCommerce | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | github.com/woocommerce/woocommerce + woocommerce.com/ |
| 798 | `bigcommerce` | BigCommerce | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | www.bigcommerce.com.au/press/ |


## Lot 15 — #799–855 (PrestaShop à Threads)

> Vérifications du 2026-12-02. Même règle de provenance que les lots précédents : uniquement des fichiers publiés sur le domaine officiel ou le dépôt GitHub officiel de la marque ; ZIP officiels ouverts ; PDF/EPS/AI officiels convertis sans perte si nécessaire ; aucun site tiers, aucune vectorisation, aucune recomposition.

### Bilan

- **57 logos** traités.
- **40 marques** ont reçu au moins un fichier officiel ; **17 marques** restent sans aucune version et sont documentées dans `absent.json`.
- **59 fichiers SVG** ajoutés dans `data/variants/` pour ce lot.
- Les variantes de ton (`-dark`, `-mono`) sont des extras et ne comptent pas comme canoniques manquantes.

Les kits ZIP officiels ouverts ont fourni Kirby (`kirby-presskit.zip`), Umbraco (`logos-for-white-backgrounds.zip` / `logos-for-dark-backgrounds.zip`), Kuda (`Kuda-press-kit.zip`), Dodo Payments (`brand-assets.zip`), Google Pay (`Google-Pay-Acceptance.zip`) et Apple Pay (`Apple-Pay-Mark.zip`). Les dépôts officiels `craftcms/cms`, `wagtail/wagtail`, `decaporg/decap-cms` et `mastodon/mastodon` ont fourni leurs fichiers de marque. Aucun fichier n’est issu d’un site tiers et aucun tracé n’a été redessiné.

### Une ligne par logo

Canoniques : **icon** = icône seule, **lockup-horizontal**, **lockup-vertical**, **wordmark**. « Fichiers » compte tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 799 | `prestashop` | PrestaShop | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | www.prestashop-project.org |
| 800 | `opencart` | OpenCart | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 801 | `spree` | Spree Commerce | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | spreecommerce.org |
| 802 | `craft` | Craft | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | github.com/craftcms/cms |
| 803 | `kirby` | kirby | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | getkirby.com/press + ZIP officiel |
| 804 | `plasmic` | Plasmic | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.plasmic.app |
| 805 | `umbraco` | Umbraco | 2 | icon, icon-dark | lockup-horizontal, lockup-vertical, wordmark | umbraco.com/about-us/press + ZIP officiel |
| 806 | `typo3` | TYPO3 | 3 | icon, lockup-horizontal, lockup-horizontal-dark | lockup-vertical, wordmark | typo3.org |
| 807 | `wagtail` | Wagtail | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/wagtail/wagtail |
| 808 | `decap-cms` | Decap CMS | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | github.com/decaporg/decap-cms |
| 809 | `glide` | Glide | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 810 | `elementor` | Elementor | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | elementor.com |
| 811 | `airbnb` | Airbnb | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | news.airbnb.com |
| 812 | `ebay` | eBay | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 813 | `uber` | Uber | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 814 | `square` | Square | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | squareup.com/us/en |
| 815 | `adyen` | Adyen | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.adyen.com/press |
| 816 | `klarna` | Klarna | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 817 | `revolut` | Revolut | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 818 | `wise` | Wise | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | wise.com |
| 819 | `alipay` | Alipay | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 820 | `wechat` | WeChat | 2 | icon-dark, wordmark-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.wechat.com/en |
| 821 | `google-pay` | Google Pay | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | developers.google.com/pay/api/web/guides/brand-guidelines + ZIP officiel |
| 822 | `apple-pay` | Apple Pay | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | developer.apple.com/apple-pay/marketing + ZIP officiel |
| 823 | `amex` | American Express | 4 | icon, lockup-vertical, lockup-vertical-dark, wordmark | lockup-horizontal | www.americanexpress.com |
| 824 | `discover` | Discover | 1 | wordmark | icon, lockup-horizontal, lockup-vertical | www.discover.com |
| 825 | `jcb` | JCB | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | www.global.jcb |
| 826 | `unionpay` | UnionPay | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 827 | `dinersclub` | Diners Club | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.dinersclub.com |
| 828 | `razorpay` | Razorpay | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | razorpay.com/newsroom/brand-assets |
| 829 | `paystack` | Paystack | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 830 | `flutterwave` | Flutterwave | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 831 | `m-pesa` | M-Pesa | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 832 | `mercado-pago` | Mercado Pago | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.mercadopago.com.ar/developers/es |
| 833 | `braintree` | Braintree | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 834 | `paddle` | Paddle | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.paddle.com/press |
| 835 | `gumroad` | Gumroad | 2 | icon, wordmark | lockup-horizontal, lockup-vertical | gumroad.com |
| 836 | `lemon-squeezy` | Lemon Squeezy | 2 | icon, lockup-horizontal-dark | lockup-horizontal, lockup-vertical, wordmark | www.lemonsqueezy.com/brand |
| 837 | `chargebee` | Chargebee | 2 | icon, lockup-horizontal | lockup-vertical, wordmark | www.chargebee.com/press |
| 838 | `ebanx` | EBANX | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | www.ebanx.com |
| 839 | `interswitch` | Interswitch | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | interswitchgroup.com |
| 840 | `moniepoint` | Moniepoint | 2 | lockup-horizontal, lockup-horizontal-dark | icon, lockup-vertical, wordmark | moniepoint.com |
| 841 | `opay` | OPay | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.opayweb.com |
| 842 | `kuda` | Kuda | 1 | wordmark | icon, lockup-horizontal, lockup-vertical | www.kuda.com + ZIP officiel |
| 843 | `yoco` | Yoco | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.yoco.com/za/about |
| 844 | `chipper-cash` | Chipper Cash | 1 | lockup-horizontal-dark | icon, lockup-horizontal, lockup-vertical, wordmark | chippercash.com |
| 845 | `dodo-payments` | Dodo Payments | 3 | icon, lockup-horizontal, lockup-horizontal-dark | lockup-vertical, wordmark | www.dodopayments.com + ZIP officiel |
| 846 | `orange-money` | Orange Money | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 847 | `reddit` | Reddit | 1 | lockup-horizontal | icon, lockup-vertical, wordmark | www.redditinc.com/brand |
| 848 | `pinterest` | Pinterest | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.pinterest.com/brand |
| 849 | `snapchat` | Snapchat | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | www.snap.com/en-US/brand-guidelines |
| 850 | `tiktok` | TikTok | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 851 | `twitch` | Twitch | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 852 | `medium` | Medium | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |
| 853 | `mastodon` | Mastodon | 3 | icon, icon-mono, lockup-horizontal | lockup-vertical, wordmark | github.com/mastodon/mastodon |
| 854 | `bluesky` | Bluesky | 1 | icon | lockup-horizontal, lockup-vertical, wordmark | bsky.app |
| 855 | `threads` | Threads | 0 | — | icon, lockup-horizontal, lockup-vertical, wordmark | pages officielles vérifiées (voir absent.json) |

### Marques sans aucune version officielle

| Logo | Raison |
|---|---|
| `opencart` | Page d’accueil sans SVG de marque ; le dépôt officiel ne contient pas de logo SVG. |
| `glide` | Pages `/brand` et `/press` en 404 ; aucune page brand publique avec SVG. |
| `ebay` | Pages eBay et eBay Inc. en HTTP 403 ; aucun SVG officiel accessible. |
| `uber` | Portail brand en HTTP 403 et page newsroom brand en 404. |
| `klarna` | Portail de marque JavaScript ; aucun SVG de logo exposé publiquement. |
| `revolut` | Pages presse et brand en HTTP 403 ; aucun SVG accessible. |
| `alipay` | Site global sans SVG de marque ; page about en 404. |
| `unionpay` | Site international sans fichier SVG de marque ; page about en 404. |
| `paystack` | Pages brand et press en HTTP 403. |
| `flutterwave` | Page brand en 404 ; aucune page officielle avec logo SVG. |
| `m-pesa` | Site M-Pesa en HTTP 403 ; page Safaricom sans SVG du logo M-Pesa. |
| `braintree` | Site et page press en HTTP 403 ; aucun SVG accessible. |
| `orange-money` | Le portail brand Orange ne publie que le logo corporate Orange, pas Orange Money ; page dédiée en 404. |
| `tiktok` | Page brand sans SVG exposé ; page brand-resources redirigée en 404. |
| `twitch` | Page brand sans lien SVG direct ; page presse sans fichier de marque. |
| `medium` | Pages brand et Medium Design en HTTP 403. |
| `threads` | Ressources Meta Brand en HTTP 400 ; aucun SVG de marque Threads exposé. |

Ces marques restent `absent` : aucun fichier n’a été inventé, vectorisé depuis un PNG ou recomposé.

### Vérifications du Lot 15

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | `1032 logos · 4768 fichiers · 1032 composants · 0 exclu · 6 à revoir` |
| `npm run check` (dans `logos-data/`) | **Vert** — `1032 logos, 4768 files — all checks passed` |
| `npx vitest run` (dans `site/`) | **Vert** — `15 fichiers, 97 tests` |

Les nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ; aucun code du site n’a été modifié.

---

## Lot 16 — #856–912 (Stack Overflow à CurseForge)

> Date des vérifications : 2026-12-03. Périmètre : les **57 logos du Lot 16** de
> [`docs/V4-LISTE.md`](../docs/V4-LISTE.md). Aucun `git push`, aucun déploiement, aucune
> modification du code du site. La règle de provenance de la V2/V3 est inchangée : uniquement
> un fichier publié par la marque, sur son domaine officiel ou son dépôt GitHub officiel ;
> aucun site tiers, aucune vectorisation d'image, aucune recomposition icône + texte.

### Bilan

Chiffres dérivés de `data/logos.json` après `npm run logos:import` :

| Indicateur | Avant | Après | Δ |
|---|---:|---:|---:|
| Logos du Lot 16 avec ≥ 1 fichier officiel | 0 / 57 | **22 / 57** | +22 |
| Fichiers officiels ajoutés | 0 | **35** | +35 |
| dont icône | 0 | 14 | +14 |
| dont lockup horizontal | 0 | 16 | +16 |
| dont lockup vertical | 0 | 1 | +1 |
| dont wordmark | 0 | 2 | +2 |
| dont extras (`-canvas`) | 0 | 2 | +2 |
| Logos avec ≥ 1 version canonique | 0 / 57 | **21 / 57** | +21 |
| Logos sans aucune version officielle | 57 | **35** | −35 |

Les 57 logos du Lot 16 n’avaient aucun dossier `data/variants/<slug>/` au départ. Les fichiers
proviennent des pages brand/press officielles (Stack Overflow, Hashnode, Substack, Open
Collective, Y Combinator, Vimeo, daily.dev, Kick, Codewars, CodeSignal, Firefox, Brave, Opera,
LibreWolf, Apple Music, Microsoft Edge, HackerRank, Coursera, edX, Tor), des kits ZIP officiels
(DuckDuckGo, Coursera) et du dépôt GitHub officiel de Zen Browser.

### Une ligne par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. Les variantes de ton ou d’illustration (`-canvas`, `-dark`, `-mono`,
`-inverse`) sont des extras et ne comptent pas comme canoniques manquantes. « Fichiers » compte
tous les SVG ajoutés.

| # | Logo | Nom | Fichiers | Versions présentes | Canoniques manquantes | Source |
|---:|---|---|---:|---|---|---|
| 856 | `stackoverflow` | Stack Overflow | 2 | icon-canvas, H-canvas | icon, H, V, WM | stackoverflow.design/brand/logo |
| 857 | `producthunt` | Product Hunt | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 858 | `hashnode` | Hashnode | 1 | icon | H, V, WM | hashnode.com/brand |
| 859 | `substack` | Substack | 1 | icon | H, V, WM | substack.com/brand |
| 860 | `patreon` | Patreon | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 861 | `ko-fi` | Ko-fi | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 862 | `buy-me-a-coffee` | Buy Me A Coffee | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 863 | `opencollective` | opencollective | 3 | icon, H, WM | V | opencollective.com/brand |
| 864 | `github-sponsors` | GitHub Sponsors | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 865 | `ycombinator` | ycombinator | 1 | icon | H, V, WM | ycombinator.com/press |
| 866 | `vimeo` | Vimeo | 1 | H | icon, V, WM | vimeo.com |
| 867 | `vk` | VK | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 868 | `dailydev` | daily.dev | 1 | H | icon, V, WM | daily.dev + Brand Assets |
| 869 | `peerlist` | Peerlist | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 870 | `bento` | Bento | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 871 | `kick` | Kick | 2 | icon, H | V, WM | kick.com + static.kick.com |
| 872 | `trustpilot` | Trustpilot | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 873 | `soundcloud` | SoundCloud | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 874 | `tidal` | TIDAL | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 875 | `applemusic` | Apple Music | 1 | icon | H, V, WM | music.apple.com |
| 876 | `youtubemusic` | YouTube Music | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 877 | `obsstudio` | OBS Studio | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 878 | `sky` | Sky | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 879 | `leetcode` | LeetCode | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 880 | `hackerrank` | HackerRank | 1 | H | icon, V, WM | hackerrank.com/about-us |
| 881 | `codewars` | Codewars | 2 | icon, H | V, WM | codewars.com/about |
| 882 | `codecademy` | Codecademy | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 883 | `coursera` | Coursera | 1 | H | icon, V, WM | coursera.org/about/brand-guide + ZIP officiel |
| 884 | `udemy` | Udemy | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 885 | `edx` | edX | 1 | H | icon, V, WM | edx.org/media-kit |
| 886 | `khan-academy` | Khan Academy | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 887 | `w3schools` | W3Schools | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 888 | `mdn-web-docs` | MDN Web Docs | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 889 | `pluralsight` | Pluralsight | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 890 | `udacity` | Udacity | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 891 | `skillshare` | Skillshare | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 892 | `datacamp` | DataCamp | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 893 | `codesignal` | CodeSignal | 2 | icon, H | V, WM | codesignal.com/brand |
| 894 | `coding-dojo` | Coding Dojo | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 895 | `egghead` | egghead | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 896 | `scrimba` | Scrimba | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 897 | `platzi` | Platzi | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 898 | `google-classroom` | Google Classroom | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 899 | `duolingo` | Duolingo | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 900 | `firefox` | Firefox | 2 | icon, H | V, WM | firefox.com |
| 901 | `safari` | Safari | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 902 | `microsoft-edge` | Microsoft Edge | 1 | H | icon, V, WM | microsoft.com/edge |
| 903 | `brave` | Brave | 2 | icon, H | V, WM | brave.com |
| 904 | `opera` | Opera | 2 | icon, H | V, WM | opera.com |
| 905 | `vivaldi` | Vivaldi | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 906 | `arc` | Arc | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 907 | `duckduckgo` | DuckDuckGo | 3 | icon, H, V | WM | duckduckgo.com/press + ZIP officiel |
| 908 | `tor` | Tor | 1 | H | icon, V, WM | styleguide.torproject.org/brand-assets |
| 909 | `librewolf` | LibreWolf | 1 | icon | H, V, WM | librewolf.net |
| 910 | `webkit` | WebKit | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |
| 911 | `zen-browser` | Zen Browser | 3 | icon, H, WM | V | github.com/zen-browser/branding-archive |
| 912 | `curseforge` | CurseForge | 0 | — | icon, H, V, WM | pages officielles vérifiées (voir absent.json) |

### Marques sans aucune version officielle

| Logo | Raison |
|---|---|
| `producthunt` | Page brand en HTTP 403 (challenge Cloudflare) ; aucun SVG accessible. |
| `patreon` | Page brand en HTTP 403 (challenge Cloudflare) ; aucun SVG accessible. |
| `ko-fi` | Page brand accessible mais ZIP officiel `kofi_brandasset.zip` en HTTP 403 ; aucun SVG unitaire. |
| `buy-me-a-coffee` | Page brand en HTTP 403 (challenge Cloudflare) ; aucun SVG accessible. |
| `github-sponsors` | La page officielle n’expose pas de logo propre à GitHub Sponsors, seulement les marques GitHub. |
| `peerlist` | Page brand en HTTP 403 (challenge Cloudflare) ; aucun SVG accessible. |
| `bento` | Le domaine bento.me redirige vers linktr.ee ; aucune page brand ni SVG officiel. |
| `trustpilot` | Brand Hub en HTTP 403 ; aucun SVG téléchargeable publiquement. |
| `soundcloud` | Page brand en HTTP 404 ; la newsroom ne publie que des PNG. |
| `tidal` | Page brand en HTTP 403 ; aucun SVG accessible. |
| `youtubemusic` | Le portail brand YouTube exige une session ; aucun SVG unitaire public. |
| `obsstudio` | Page brand en HTTP 404 et page media en HTTP 403 ; aucun SVG de logo. |
| `sky` | Pages brand en HTTP 404 ; le favicon SVG contient une image raster embarquée. |
| `leetcode` | Page brand en HTTP 403 (challenge Cloudflare). |
| `codecademy` | Pages brand et press en HTTP 404. |
| `udemy` | Pages brand et press en HTTP 403. |
| `khan-academy` | Page brand guidelines protégée par un challenge client. |
| `w3schools` | Page brand en HTTP 404. |
| `mdn-web-docs` | Page brand en HTTP 404. |
| `pluralsight` | Portail brand en HTTP 403 ; fichiers non téléchargeables sans session. |
| `udacity` | Page brand en HTTP 404. |
| `skillshare` | Page brand en HTTP 403 (challenge Cloudflare). |
| `datacamp` | Page brand en HTTP 403 (challenge Cloudflare). |
| `coding-dojo` | Page brand en HTTP 403. |
| `egghead` | Page brand en HTTP 404. |
| `scrimba` | Page brand en HTTP 404. |
| `platzi` | L’URL brand redirige vers un cours ; aucune ressource de marque avec SVG. |
| `google-classroom` | Page brand guidelines Google for Education en HTTP 404 ; aucun SVG unitaire. |
| `duolingo` | Page brand JavaScript sans fichier SVG de logo exposé. |
| `safari` | La page officielle Apple ne propose aucun SVG téléchargeable pour Safari. |
| `vivaldi` | Le seul kit officiel (`vivaldi_press_kit_en-US.zip`) dépasse 50 Mo ; aucun SVG unitaire. |
| `arc` | Page brand en HTTP 404 ; le site officiel ne publie plus que la marque The Browser Company. |
| `webkit` | Le site officiel affiche des icônes inline mais aucun fichier SVG de logo téléchargeable. |
| `curseforge` | Site en HTTP 403 ; les guidelines Overwolf ne publient aucun SVG unitaire CurseForge. |
| `vk` | Le brandbook est une application JavaScript sans fichier SVG de logo exposé. |

Ces marques restent `absent` : aucun fichier n’a été inventé, vectorisé depuis un PNG ou recomposé.

### Vérifications du Lot 16

Commandes exécutées depuis `site/` et `site/logos-data/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | `1032 logos · 4803 fichiers · 1032 composants · 0 exclu · 6 à revoir` |
| `npm run check` (dans `logos-data/`) | **Vert** — `1032 logos, 4803 files — all checks passed` |
| `npx vitest run` (dans `site/`) | **Vert** — `15 fichiers, 97 tests` |

Les nouveaux SVG sont tous déclarés dans `data/logos.json` via `officialVariants` ; aucun code du site n’a été modifié.



---

# Bilan final V4

> Synthèse consolidée des 16 lots, au **2026-12-03**. Tous les comptages sont faits sur
> disque dans `data/variants/` (fichiers `official-*.svg` réels ; le gabarit d'exemple
> `_template/` est exclu) et recoupés avec `git diff --name-status 3fd9299 HEAD`. Aucun
> chiffre n'est estimé.

## Couverture

| Indicateur | Valeur |
|---|---:|
| Logos traités dans le périmètre V4 (`docs/V4-LISTE.md`) | **912** |
| Logos V4 avec au moins une version officielle | **682 / 912** |
| Logos V4 sans aucune version officielle | **230 / 912** |
| Base complète (`data/curation.json`) | **1032** |
| Base complète avec au moins une version officielle | **778 / 1032** |
| Base complète sans aucune version officielle | **254 / 1032** |
| Fichiers officiels sur disque avant V4 (`3fd9299`) | **294** |
| Fichiers officiels sur disque après V4 (`HEAD` + ce lot) | **1567** |
| Fichiers officiels ajoutés par V4 | **+1273** |

Répartition des versions canoniques déclarées dans `data/logos.json` (les colorways
`-dark`, `-mono`, `-inverse`, `-canvas` ne sont pas comptés) : icône **554**, lockup
horizontal **392**, lockup vertical **73**, wordmark **107**, icône carrée **10**.
`git diff` ne montre **aucune suppression ni modification** de SVG existant : uniquement
des ajouts de fichiers officiels.

## Vérifications finales

| Commande | Résultat |
|---|---|
| `npm run logos:import` (dans `site/`) | `1032 logos · 4803 fichiers · 1032 composants · 0 exclu · 6 à revoir` |
| `npm run check` (dans `logos-data/`) | **Vert** — `1032 logos, 4803 files — all checks passed` |
| `npx tsc --noEmit` (dans `site/`) | **Vert** — aucune erreur |
| `npx vitest run` (dans `site/`) | **Vert** — `15 fichiers, 97 tests` |
| `npm run build` (dans `site/`) | **Vert** — compilation + TypeScript + `7312` pages statiques générées |

Le build a révélé des erreurs de typage dans les composants React générés à partir de
certains SVG officiels (balises miroir `svg:`, styles CSS dupliqués, propriétés SVG non
modélisées par React comme `writing-mode`, `solid-color`, `shape-inside` ou les variables
CSS). Elles ont été corrigées **dans le générateur de composants** (`scripts/lib/component.ts`)
et par une déclaration de types locale (`types/react-css.d.ts`) ; **aucun SVG source n'a été
modifié** et aucun code applicatif du site n'a été touché.

## Les 230 logos du V4 sans aucune version officielle

Chaque ligne correspond à un `data/variants/<slug>/absent.json` avec les pages officielles
vérifiées, la date et le constat factuel. Aucun fichier n'a été inventé, vectorisé depuis une
image ou recomposé.

| # | Logo | Nom | Raison |
|---:|---|---|---|
| 1 | `jquery` | jQuery | aucun SVG de marque jQuery accessible sur les pages officielles ; rien n'est vectorisé ni recomposé. |
| 2 | `ionic` | Ionic | Ionic ne publie pas de SVG de marque canonique (PNG sur la page Brand, lockup DOCS dans le dépôt) ; rien n'est recomposé. |
| 3 | `jekyll` | Jekyll | aucun SVG officiel Jekyll publié ; réessayer lors d'une mise à jour du site. |
| 4 | `sinatra` | Sinatra | aucun SVG officiel Sinatra publié. |
| 5 | `xamarin` | Xamarin | aucun SVG officiel Xamarin trouvé ; marque historique arrêtée, réessayer si Microsoft republie un kit. |
| 6 | `nativescript` | NativeScript | aucun SVG officiel NativeScript publié ; rien n'est recomposé. |
| 7 | `capacitorjs` | Capacitor | aucun SVG officiel Capacitor publié. |
| 8 | `qt` | Qt | aucun SVG de marque Qt publié ; le kit de marque est distribué sous conditions. |
| 9 | `meteor` | Meteor | aucun SVG officiel Meteor publié. |
| 10 | `backbone` | Backbone | aucun SVG officiel Backbone publié. |
| 11 | `koa` | Koa | aucun SVG officiel Koa publié. |
| 12 | `gin` | Gin | aucun SVG officiel Gin publié. |
| 13 | `hanami` | Hanami | aucun SVG officiel Hanami publié. |
| 14 | `hyperapp` | Hyperapp | aucun SVG officiel Hyperapp publié. |
| 15 | `inferno` | Inferno | aucun SVG officiel Inferno publié. |
| 16 | `sails` | Sails | Logo de marque servi uniquement en PNG (/images/logo_sails.png) ; aucun SVG. |
| 17 | `shadcn-ui` | shadcn/ui | Aucun SVG de logo autonome ; les SVG inline sont des icônes d'interface (GitHub, chevrons, etc.). |
| 18 | `microsoft-azure` | Microsoft Azure | Kit V25 d'icônes de service Azure ; pas de logo de marque Microsoft Azure. |
| 19 | `cloudflare-pages` | Cloudflare Pages | La documentation Cloudflare Pages ne publie pas de logo produit Pages autonome ; seule l'identité corporate Cloudflare est utilisée. |
| 20 | `cloudflare-workers` | Cloudflare Workers | La documentation Cloudflare Workers ne publie pas de logo produit Workers autonome ; seule l'identité corporate Cloudflare est utilisée. |
| 21 | `linode` | Linode | Réponse HTTP 403 Forbidden ; aucun fichier officiel vérifiable. |
| 22 | `vultr` | Vultr | Réponse 403 / challenge Cloudflare ; aucun fichier officiel vérifiable. |
| 23 | `jsdelivr` | jsDelivr | SVG de marque servis avec width/height mais sans viewBox. |
| 24 | `oracle` | Oracle | aucun SVG public ; le ZIP média ne contient qu'un PNG. |
| 25 | `vmware` | VMware | guidelines publiques mais aucun fichier SVG téléchargeable publiquement. |
| 26 | `namecheap` | Namecheap | pages de marque bloquées (403), aucun fichier officiel récupérable. |
| 27 | `hostinger` | Hostinger | aucun SVG direct publié sur les pages officielles accessibles. |
| 28 | `hostgator` | HostGator | site et page brand bloqués (403), aucun fichier officiel récupérable. |
| 29 | `contabo` | Contabo | site bloqué (403), aucun fichier officiel récupérable. |
| 30 | `o2switch` | o2switch | aucun logo de marque SVG publié sur le site officiel. |
| 31 | `bash` | Bash | aucun logo de marque Bash SVG officiel. |
| 32 | `nvm` | nvm | aucun logo de marque SVG officiel. |
| 33 | `iterm2` | iTerm2 | aucun logo de marque SVG officiel. |
| 34 | `codepen` | Codepen | pages officielles bloquées (403), aucun fichier récupérable. |
| 35 | `jsfiddle` | JSFiddle | aucun logo de marque SVG officiel. |
| 36 | `bruno` | Bruno | logo raster seulement, aucun SVG de marque. |
| 37 | `apidog` | Apidog | aucun logo de marque SVG officiel accessible. |
| 38 | `sonarcloud` | SonarCloud | SonarCloud est désormais présenté comme SonarQube Cloud et aucun logo SonarCloud spécifique n'est publié ; aucun assemblage Sonar + Cloud n'est fait. |
| 39 | `coveralls` | Coveralls | aucun fichier logo Coveralls SVG publié ; aucun badge de couverture n'est utilisé comme logo. |
| 40 | `ffmpeg` | FFmpeg | FFmpeg ne publie qu'un PNG ; aucune vectorisation n'est faite. |
| 41 | `terminal` | Terminal | « Terminal » est un nom générique sans logo officiel ; le logo Windows Terminal n'est pas réattribué à cette marque. |
| 42 | `c` | C | le langage C n'a pas de logo officiel publié en SVG ; aucun visuel communautaire n'est utilisé. |
| 43 | `cpp` | C++ | le logo C++ officiel n'est disponible qu'en raster ; aucune vectorisation. |
| 44 | `clojure` | Clojure | Clojure n'expose que des PNG ; aucune vectorisation. |
| 45 | `lua` | Lua | aucun logo Lua SVG officiel n'est publié. |
| 46 | `gleam` | Gleam | aucun logo Gleam SVG officiel n'est publié. |
| 47 | `webassembly` | WebAssembly | aucun logo WebAssembly SVG officiel n'est publié. |
| 48 | `markdown` | Markdown | aucun logo Markdown SVG officiel n'est publié. |
| 49 | `json` | JSON | aucun logo JSON SVG officiel n'est publié. |
| 50 | `yaml` | YAML | YAML n'expose pas de logo SVG officiel ; le favicon n'est pas utilisé comme logo. |
| 51 | `elm` | elm | aucun logo Elm SVG officiel n'est publié. |
| 52 | `cassandra` | Cassandra | aucun logo Apache Cassandra SVG correct n'est publié ; les fichiers « NoEqual » ne sont pas utilisés. |
| 53 | `elasticsearch` | Elasticsearch | aucun fichier logo Elasticsearch officiel en SVG n'est publié sur les pages vérifiées ; le logo corporate Elastic ne remplace pas le logo produit. |
| 54 | `memcached` | Memcached | aucun logo officiel SVG sur le site ni dans le dépôt ; rien n'est inventé. |
| 55 | `snowflake` | snowflake | le domaine Snowflake bloque les requêtes (403) ; aucun fichier officiel n'a pu être obtenu, rien n'est inventé. |
| 56 | `dbt` | dbt | pages brand 404 et dépôt officiel sans SVG ; aucun logo dbt officiel en SVG. |
| 57 | `fauna` | Fauna | domaine inaccessible et dépôt officiel sans SVG ; aucun logo Fauna officiel en SVG. |
| 58 | `rethinkdb` | RethinkDB | aucun logo officiel SVG sur le site ni dans le dépôt. |
| 59 | `rocksdb` | RocksDB | aucun logo RocksDB isolé en SVG ; le découpage de la planche serait une recomposition, donc absent. |
| 60 | `leveldb` | LevelDB | aucun logo officiel LevelDB en SVG dans le dépôt. |
| 61 | `memgraph` | Memgraph | aucun logo Memgraph SVG sur le site ni dans la doc officielle ; PNG uniquement. |
| 62 | `timescale` | Timescale | Timescale a été rebaptisé Tiger Data ; aucun SVG du logo Timescale n'est publié et le logo Tiger Data n'est pas réattribué. |
| 63 | `keydb` | KeyDB | aucun logo officiel KeyDB en SVG. |
| 64 | `couchdb` | CouchDB | aucun logo CouchDB en SVG sur le site ni dans le dépôt. |
| 65 | `github-actions` | GitHub Actions | aucun logo GitHub Actions officiel en SVG dans le kit GitHub ni la documentation. |
| 66 | `dependabot` | Dependabot | aucun SVG de logo Dependabot n'est publié dans les dépôts officiels ; le logo Dependabot n'existe qu'en PNG sur les pages produit. |
| 67 | `renovatebot` | Renovate | Renovate ne publie pas de logo SVG ; la documentation officielle n'expose qu'un PNG. |
| 68 | `pm2` | PM2 | PM2 ne publie pas de logo SVG officiel. |
| 69 | `lighttpd` | lighttpd | lighttpd n'expose pas de logo SVG officiel. |
| 70 | `webhooks` | Webhooks | Webhooks est un terme générique sans marque officielle ; aucun logo SVG officiel à ajouter. |
| 71 | `websocket` | WebSocket | WebSocket est un protocole standard sans marque graphique officielle ; aucun logo SVG officiel à ajouter. |
| 72 | `cisco` | Cisco | le Brand Center Cisco est inaccessible (HTTP 403) ; aucun logo n'est ajouté sans source vérifiée. |
| 73 | `jruby` | JRuby | JRuby ne publie pas de logo SVG officiel. |
| 74 | `browserify` | Browserify | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 75 | `cocoapods` | CocoaPods | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 76 | `composer` | Composer | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 77 | `poetry` | Poetry | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 78 | `jspm` | JSPM | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 79 | `snowpack` | Snowpack | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 80 | `puppeteer` | Puppeteer | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 81 | `chai` | Chai | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 82 | `appium` | Appium | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 83 | `nightwatch` | Nightwatch.js | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 84 | `codeception` | Codeception | La source officielle ne publie pas : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 85 | `testing-library` | Testing Library | Testing Library ne publie pas de logo SVG téléchargeable ; rien n'est vectorisé. |
| 86 | `percy` | Percy | aucun SVG officiel Percy téléchargeable ; les SVG d'agrégateurs ne sont pas utilisés. |
| 87 | `applitools` | Applitools | Applitools ne publie pas de SVG de marque téléchargeable sur son domaine ; aucun fichier inventé. |
| 88 | `axios` | Axios | le seul SVG officiel Axios contient une image raster embarquée ; il n'est pas retenu et rien n'est vectorisé. |
| 89 | `mobx` | MobX | MobX ne publie pas de logo SVG officiel ; aucun fichier n'est recomposé. |
| 90 | `react-query` | React Query | aucun SVG du logo React Query spécifique ; le logo TanStack corporate n'est pas utilisé à sa place. |
| 91 | `react-spring` | React Spring | React Spring ne publie pas de logo SVG officiel ; rien n'est vectorisé. |
| 92 | `swr` | SWR | aucun SVG officiel SWR ; aucun fichier inventé. |
| 93 | `zod` | Zod | le seul SVG officiel Zod contient des images raster embarquées ; il n'est pas retenu et rien n'est vectorisé. |
| 94 | `momentjs` | Moment.js | Moment.js ne publie pas de logo SVG ; aucune vectorisation. |
| 95 | `ramda` | Ramda | Ramda ne publie pas de logo SVG officiel ; aucun fichier recomposé. |
| 96 | `immutable` | Immutable | Immutable ne publie pas de logo SVG ; aucun fichier vectorisé. |
| 97 | `jotai` | Jotai | Jotai n'a pas de logo SVG ; l'emoji du favicon n'est pas utilisé comme logo. |
| 98 | `mapbox` | Mapbox | aucun SVG Mapbox servi depuis mapbox.com ; le CDN Webflow tiers n'est pas retenu comme source officielle. |
| 99 | `reactivex` | reactivex | ReactiveX ne publie pas de logo SVG officiel ; aucun fichier inventé. |
| 100 | `splunk` | Splunk | pages officielles Splunk inaccessibles (403) ; aucun SVG n'est utilisé sans vérification. |
| 101 | `dynatrace` | Dynatrace | les assets Dynatrace sont sur un portail tiers ; aucun fichier n'est retenu. |
| 102 | `appdynamics` | AppDynamics | aucun SVG du logo AppDynamics publié ; le logo Splunk n'est pas réattribué. |
| 103 | `rollbar` | Rollbar | Rollbar ne publie pas de logo SVG officiel ; rien n'est recomposé. |
| 104 | `graylog` | Graylog | Aucun SVG unitaire officiel téléchargeable au 2026-12-02 : le logo n'existe qu'en morceaux inline sur graylog.org ; rien n'est recomposé. |
| 105 | `instatus` | Instatus | Aucun SVG officiel exploitable au 2026-12-02 ; icon.svg dépend d'une image raster et n'est pas un vectoriel autonome. |
| 106 | `lightstep` | Lightstep | Aucun fichier officiel vérifiable au 2026-12-02 ; Lightstep est désormais rattaché à ServiceNow et l'ancien site ne répond pas. |
| 107 | `kaggle` | Kaggle | Aucun SVG officiel publié au 2026-12-02 ; Kaggle n'expose que des PNG. |
| 108 | `google-colab` | Google Colab | Aucun SVG officiel du logo Google Colab publié au 2026-12-02. |
| 109 | `codex` | Codex | Aucun logo Codex distinct publié au 2026-12-02 ; le logo OpenAI n'est pas réattribué à Codex. |
| 110 | `midjourney` | Midjourney | Aucun SVG officiel accessible au 2026-12-02 (site protégé, réponse 403). |
| 111 | `stability-ai` | Stability AI | Aucun logo corporate Stability AI en SVG officiel au 2026-12-02 ; les visuels produit ne sont pas réattribués à la marque. |
| 112 | `kimi` | Kimi | Aucun SVG officiel du logo Kimi publié au 2026-12-02. |
| 113 | `qwen` | Qwen | Aucun SVG officiel du logo Qwen publié au 2026-12-02. |
| 114 | `minimax` | MiniMax | Aucun SVG officiel du logo MiniMax publié au 2026-12-02. |
| 115 | `google-aistudio` | Google AI Studio | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 116 | `keras` | Keras | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 117 | `blueprint` | Blueprint | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 118 | `foundation` | Foundation | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 119 | `semantic-ui` | Semantic UI | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 120 | `xcode` | Xcode | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 121 | `atom` | Atom | aucun SVG officiel exploitable ; les quatre versions canoniques restent absentes. |
| 122 | `microsoft-windows` | Microsoft Windows | Microsoft publie les règles de marque et des visuels raster/PDF, mais aucun SVG téléchargeable du logo Windows ; rien n'est vectorisé ni recomposé. |
| 123 | `macos` | macos | Apple ne publie pas de logo macOS en SVG ; seuls des badges App Store sont disponibles. |
| 124 | `pop-os` | Pop!_OS | Pop!_OS n'a pas de fichier logo SVG public sur ses pages officielles. |
| 125 | `kde` | KDE | la page clipart officielle KDE ne fournit pas de SVG unitaire du logo KDE. |
| 126 | `arduino` | Arduino | Arduino ne publie qu'une planche multi-logos en SVG, pas de fichiers unitaires. |
| 127 | `raspberry-pi` | Raspberry Pi | les pages de marque Raspberry Pi sont inaccessibles (403) ; aucun SVG public vérifié. |
| 128 | `intel` | Intel | la page trademark Intel renvoie 403 ; aucun SVG public vérifié. |
| 129 | `qualcomm` | Qualcomm | Qualcomm ne publie pas de page brand accessible ni de SVG public. |
| 130 | `steam-deck` | Steam Deck | aucun SVG vectoriel natif du logo Steam Deck ; l'EPS est une planche et le favicon est un tracé d'image. |
| 131 | `lastpass` | LastPass | aucun SVG unitaire du logo LastPass n'est publié sur le site ou son press kit. |
| 132 | `oauth` | OAuth | oauth.net ne fournit qu'un logo PNG, aucun SVG. |
| 133 | `recaptcha` | reCAPTCHA | aucun SVG officiel du logo reCAPTCHA sur la page produit Google. |
| 134 | `supertokens` | SuperTokens | SuperTokens ne publie pas de SVG de marque ; seul un PNG d'en-tête est disponible. |
| 135 | `lucia` | Lucia | lucia-auth.com ne publie aucun asset de logo. |
| 136 | `solana` | Solana | solana.com a répondu HTTP 429 aux requêtes, aucune page brand ni fichier n'a pu être vérifié ; rien n'est inventé. |
| 137 | `binance` | Binance | le site Binance renvoie une page de challenge (HTTP 202) ; aucun fichier officiel n'a pu être récupéré. |
| 138 | `coinbase` | Coinbase | coinbase.com a répondu HTTP 403 sur les pages testées ; aucun fichier officiel n'a pu être contrôlé. |
| 139 | `dogecoin` | Dogecoin | le site et le dépôt officiels ne publient pas de logo SVG autonome ; aucun PNG n'a été vectorisé. |
| 140 | `opensea` | OpenSea | aucune page officielle ne publie le logo OpenSea en SVG ; rien n'est recomposé. |
| 141 | `ethers` | Ethers | ni le site ni le dépôt officiel ne publient de logo SVG exploitable. |
| 142 | `truffle` | Truffle | le site archivé et le dépôt officiel ne publient pas de logo SVG autonome. |
| 143 | `monday` | Monday | le kit presse officiel ne publie pas le logo corporate monday.com en SVG ; aucun PNG n'a été vectorisé. |
| 144 | `miro` | Miro | aucune page officielle testée ne publie le logo Miro en SVG ; rien n'est recomposé. |
| 145 | `googlemaps` | Google Maps | aucun SVG du logo Google Maps n'a été trouvé sur les pages officielles testées ; rien n'est recomposé. |
| 146 | `make` | Make | make.com a répondu HTTP 403 sur les pages testées ; aucun fichier officiel n'a pu être contrôlé. |
| 147 | `coda` | Coda | les pages brand/press Coda ne sont plus disponibles et le site ne publie plus le logo Coda en SVG. |
| 148 | `pipedream` | Pipedream | Pipedream ne publie pas de SVG de logo vectoriel exploitable (le favicon officiel contient une image embarquée) ; rien n'est recomposé. |
| 149 | `logseq` | Logseq | Logseq ne publie son logo qu'en PNG (site et dépôt officiels) ; le seul chemin SVG testé renvoie 403. Aucun fichier n'est inventé. |
| 150 | `microsoft-onedrive` | Microsoft OneDrive | Microsoft ne publie pas le logo OneDrive en SVG accessible sur ses pages officielles ; aucun fichier n'est créé. |
| 151 | `zoom` | Zoom | le media kit Zoom n'expose pas de SVG et le Brand Center est inaccessible (403) ; aucune version n'est ajoutée. |
| 152 | `whatsapp` | WhatsApp | les pages officielles WhatsApp/Meta ne fournissent pas de SVG accessible ; les logos ne sont pas repris d'un site tiers. |
| 153 | `skype` | Skype | Skype n'a plus de page officielle avec logo SVG ; aucun fichier n'est inventé. |
| 154 | `microsoft-teams` | Microsoft Teams | Microsoft ne publie le logo Teams qu'en PNG/ICO sur ses pages officielles ; aucun SVG n'est ajouté. |
| 155 | `messenger` | Messenger | Meta ne fournit pas de SVG accessible pour Messenger ; aucune version n'est ajoutée. |
| 156 | `intercom` | Intercom | Intercom ne publie pas de fichier SVG de logo accessible sur son domaine ; rien n'est reconstruit. |
| 157 | `drift` | Drift | Drift est redirigé vers Salesloft et son logo SVG n'est plus publié ; le logo Salesloft n'est pas réattribué. |
| 158 | `sparkpost` | SparkPost | SparkPost a été absorbé par Bird et son logo SVG n'est plus publié ; le logo Bird n'est pas réattribué. |
| 159 | `airtel` | airtel | Airtel ne publie son logo qu'en PNG sur ses pages officielles ; aucun SVG n'est créé. |
| 160 | `orange` | orange | Orange ne publie pas de SVG de logo accessible sur son site ; aucun fichier n'est inventé. |
| 161 | `invision` | Invision | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 162 | `zeplin` | Zeplin | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 163 | `zeroheight` | zeroheight | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 164 | `photopea` | Photopea | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 165 | `unsplash` | Unsplash | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 166 | `segment` | Segment | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 167 | `hotjar` | Hotjar | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 168 | `looker` | Looker | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 169 | `tableau` | Tableau | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 170 | `semrush` | Semrush | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 171 | `optimizely` | Optimizely | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 172 | `vwo` | VWO | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 173 | `fathom` | Fathom | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 174 | `drupal` | Drupal | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 175 | `ghost` | Ghost | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 176 | `contentful` | Contentful | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 177 | `tina` | Tina | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 178 | `medusa` | medusa | aucune version officielle SVG trouvée ; variantes canoniques absentes : official-icon, official-lockup-horizontal, official-lockup-vertical, official-wordmark. |
| 179 | `opencart` | OpenCart | aucune version officielle SVG trouvée pour OpenCart ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 180 | `glide` | Glide | aucune version officielle SVG trouvée pour Glide ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 181 | `ebay` | eBay | aucune version officielle SVG trouvée pour eBay ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 182 | `uber` | Uber | aucune version officielle SVG trouvée pour Uber ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 183 | `klarna` | Klarna | aucune version officielle SVG trouvée pour Klarna ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 184 | `revolut` | Revolut | aucune version officielle SVG trouvée pour Revolut ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 185 | `alipay` | Alipay | aucune version officielle SVG trouvée pour Alipay ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 186 | `unionpay` | UnionPay | aucune version officielle SVG trouvée pour UnionPay ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 187 | `paystack` | Paystack | aucune version officielle SVG trouvée pour Paystack ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 188 | `flutterwave` | Flutterwave | aucune version officielle SVG trouvée pour Flutterwave ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 189 | `m-pesa` | M-Pesa | aucune version officielle SVG trouvée pour M-Pesa ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 190 | `braintree` | Braintree | aucune version officielle SVG trouvée pour Braintree ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 191 | `orange-money` | Orange Money | aucune version officielle SVG trouvée pour Orange Money ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 192 | `tiktok` | TikTok | aucune version officielle SVG trouvée pour TikTok ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 193 | `twitch` | Twitch | aucune version officielle SVG trouvée pour Twitch ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 194 | `medium` | Medium | aucune version officielle SVG trouvée pour Medium ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 195 | `threads` | Threads | aucune version officielle SVG trouvée pour Threads ; les pages officielles inspectées ne publient pas de fichier exploitable. |
| 196 | `producthunt` | Product Hunt | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 197 | `patreon` | Patreon | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 198 | `ko-fi` | Ko-fi | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 199 | `buy-me-a-coffee` | Buy Me A Coffee | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 200 | `github-sponsors` | GitHub Sponsors | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 201 | `vk` | VK | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 202 | `peerlist` | Peerlist | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 203 | `bento` | Bento | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 204 | `trustpilot` | Trustpilot | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 205 | `soundcloud` | SoundCloud | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 206 | `tidal` | TIDAL | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 207 | `youtubemusic` | YouTube Music | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 208 | `obsstudio` | OBS Studio | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 209 | `sky` | Sky | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 210 | `leetcode` | LeetCode | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 211 | `codecademy` | Codecademy | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 212 | `udemy` | Udemy | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 213 | `khan-academy` | Khan Academy | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 214 | `w3schools` | W3Schools | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 215 | `mdn-web-docs` | MDN Web Docs | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 216 | `pluralsight` | Pluralsight | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 217 | `udacity` | Udacity | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 218 | `skillshare` | Skillshare | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 219 | `datacamp` | DataCamp | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 220 | `coding-dojo` | Coding Dojo | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 221 | `egghead` | egghead | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 222 | `scrimba` | Scrimba | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 223 | `platzi` | Platzi | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 224 | `google-classroom` | Google Classroom | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 225 | `duolingo` | Duolingo | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 226 | `safari` | Safari | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 227 | `vivaldi` | Vivaldi | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 228 | `arc` | Arc | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 229 | `webkit` | WebKit | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |
| 230 | `curseforge` | CurseForge | les versions canoniques manquantes ne sont pas publiées comme fichiers SVG téléchargeables sur les pages officielles vérifiées ; aucun fichier n'a été vectorisé ni recomposé. |

## Les 24 logos déjà traités (V2/V3) restés sans version officielle

Hors périmètre strict du V4 (ils avaient déjà un dossier avant la roadmap), mais documentés
de la même façon dans `data/variants/<slug>/absent.json`.

| # | Logo | Nom | Raison |
|---:|---|---|---|
| 1 | `adobe` | Adobe | Aucun SVG du logo corporate Adobe ; absent. |
| 2 | `apple` | Apple | Apple ne publie pas ses logos en SVG. |
| 3 | `aws` | AWS | aucun SVG de la marque AWS accessible (logo fourni en PNG/EPS). |
| 4 | `blender` | Blender | Aucun SVG unitaire (icône seule, lockup, wordmark) publié au 2026-11-24 ; absent pour éviter toute recomposition. |
| 5 | `epicgames` | Epic Games | Aucun SVG officiel Epic Games accessible ; absent. |
| 6 | `facebook` | Facebook | Aucun SVG officiel Facebook accessible au 2026-11-24. |
| 7 | `google-gemini` | Google Gemini | Aucun SVG officiel Gemini accessible sans accès au Brand Resource Center au 2026-11-23. |
| 8 | `ios` | iOS | Apple ne publie pas de logo iOS en SVG ; absent. |
| 9 | `java` | Java | Aucun SVG officiel du logo Java publié au 2026-11-24 ; réessayer si Oracle publie un kit vectoriel. |
| 10 | `javascript` | JavaScript | aucun kit officiel de logo JavaScript. |
| 11 | `linkedin` | LinkedIn | LinkedIn ne publie pas ses logos en SVG dans ses archives officielles ; absent. |
| 12 | `linux` | linux | Aucun logo Linux officiel en SVG publié au 2026-11-24. |
| 13 | `meta` | Meta | aucun SVG Meta directement téléchargeable depuis la page brand. |
| 14 | `mysql` | MySQL | aucun SVG officiel MySQL n'est publié sur la page de logos. |
| 15 | `netflix` | Netflix | Aucun SVG téléchargeable publiquement au 2026-11-24. |
| 16 | `roblox` | Roblox | Aucun SVG officiel Roblox publié sur le site ; absent. |
| 17 | `steam` | Steam | Aucun SVG du logo Steam ; absent. |
| 18 | `terraform` | Terraform | SVG Terraform non récupéré au 2026-11-24 (kit de marque non directement téléchargeable, page 429) ; réessayer lors d'un accès au kit HashiCorp. |
| 19 | `twilio` | Twilio | Aucun SVG officiel Twilio téléchargeable publiquement ; absent. |
| 20 | `unrealengine` | Unreal Engine | Aucun SVG officiel Unreal Engine accessible ; absent. |
| 21 | `visa` | Visa | SVG non téléchargeable sans formulaire ; absent (aucun formulaire rempli). |
| 22 | `webflow` | Webflow | Aucune page de kit officielle accessible ; absent. |
| 23 | `x` | X | Aucun SVG officiel X accessible ; absent. |
| 24 | `youtube` | YouTube | Aucun SVG officiel YouTube téléchargeable publiquement. |

## Total

**254 logos sur 1032** ne disposent d'aucune version officielle téléchargeable ; les 254
`absent.json` correspondants totalisent les pages officielles vérifiées. Les 778 autres
logos ont au moins une version officielle, toutes déclarées dans `data/logos.json` via
`officialVariants` et servies par les pages et la recherche du site sans modification de code.
