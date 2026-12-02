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
