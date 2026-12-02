# Kits V3 — ouvrir les kits officiels pour enrichir les versions

> Branche : `v3-versions` (`site` + sous-module `logos-data`). Date des vérifications : 2026-12-02.
> Périmètre : logos **61 à 120** de [`docs/V2-LISTE.md`](../docs/V2-LISTE.md). Aucun `git push`,
> aucun déploiement. La règle de provenance de la V2 est inchangée : uniquement un fichier publié
> par la marque, sur son domaine officiel ou son dépôt GitHub officiel ; aucun site tiers, aucune
> vectorisation d'image, aucune recomposition icône + texte. Un PDF/EPS/AI officiel peut être
> converti en SVG sans perte, et un ZIP officiel peut être ouvert pour en extraire les fichiers.

## 1. En une phrase

Sur les 60 logos du périmètre, **28 fichiers officiels** ont été ajoutés à **12 marques**, en
ouvrant les kits téléchargeables (ZIP de presse, dépôts GitHub, PDF vectoriels) au lieu de
s'arrêter à l'icône de la page. Le nombre total de versions passe de **90 à 118** ; **41 → 43**
marques ont au moins une version, grâce à pnpm et WordPress qui n'en avaient aucune.

## 2. Bilan chiffré

| Indicateur | Avant | Après | Δ |
|---|---:|---:|---:|
| Fichiers officiels (60 logos) | 90 | 118 | **+28** |
| Logos avec ≥ 1 version | 41 | 43 | **+2** |
| Logos sans aucune version | 19 | 17 | **−2** |
| Logos avec les 4 versions canoniques | 0 | 1 (WordPress) | +1 |

> Comparaison « avant » = état de `HEAD` au début de la vague ; « après » = arbre de travail
> après `npm run logos:import` et `npm run logos:check`.

## 3. Avant / après par logo

Canoniques : **icon** = icône seule, **H** = lockup horizontal, **V** = lockup vertical,
**WM** = wordmark seul. « Manquantes » ne compte que les quatre familles canoniques ; les
variantes de ton (`-mono`, `-dark`, `-inverse`, `-canvas`) sont des extras et ne sont jamais
comptées comme manquantes.

| Logo | Avant | Après | Δ | Canoniques présentes | Manquantes |
|---|---:|---:|---:|---|---|
| vscode | 2 | 2 | 0 | icon | H, V, WM |
| jetbrains | 1 | 3 | +2 | H | icon, V, WM |
| intellij-idea | 1 | 3 | +2 | icon, H | V, WM |
| postman | 2 | 5 | +3 | icon, H, V | WM |
| npm | 3 | 3 | 0 | icon, H | V, WM |
| yarn | 2 | 2 | 0 | icon, H | V, WM |
| pnpm | 0 | 2 | +2 | icon, H | V, WM |
| bun | 1 | 3 | +2 | icon, H | V, WM |
| deno | 1 | 1 | 0 | icon | H, V, WM |
| chrome | 1 | 1 | 0 | icon | H, V, WM |
| webpack | 3 | 3 | 0 | icon, H | V, WM |
| vite | 1 | 1 | 0 | icon | H, V, WM |
| babel | 1 | 1 | 0 | WM | icon, H, V |
| eslint | 2 | 2 | 0 | H | icon, V, WM |
| prettier | 1 | 1 | 0 | H | icon, V, WM |
| jest | 1 | 1 | 0 | icon | H, V, WM |
| playwright | 1 | 1 | 0 | icon | H, V, WM |
| cypress | 2 | 4 | +2 | icon, H, WM | V |
| storybook | 5 | 5 | 0 | icon, H | V, WM |
| sentry | 1 | 1 | 0 | icon | H, V, WM |
| datadog | 6 | 6 | 0 | icon, H, V | WM |
| grafana | 1 | 4 | +3 | icon, H | V, WM |
| prometheus | 2 | 4 | +2 | icon, H, V | WM |
| terraform | 0 | 0 | 0 | — | icon, H, V, WM |
| jenkins | 1 | 1 | 0 | icon | H, V, WM |
| nginx | 2 | 2 | 0 | H | icon, V, WM |
| linux | 0 | 0 | 0 | — | icon, H, V, WM |
| ubuntu | 2 | 2 | 0 | H | icon, V, WM |
| android | 1 | 1 | 0 | icon | H, V, WM |
| ios | 0 | 0 | 0 | — | icon, H, V, WM |
| spotify | 6 | 6 | 0 | icon, H | V, WM |
| netflix | 0 | 0 | 0 | — | icon, H, V, WM |
| youtube | 0 | 0 | 0 | — | icon, H, V, WM |
| instagram | 2 | 2 | 0 | icon | H, V, WM |
| facebook | 0 | 0 | 0 | — | icon, H, V, WM |
| x | 0 | 0 | 0 | — | icon, H, V, WM |
| linkedin | 0 | 0 | 0 | — | icon, H, V, WM |
| paypal | 2 | 2 | 0 | icon, WM | H, V |
| visa | 0 | 0 | 0 | — | icon, H, V, WM |
| mastercard | 1 | 1 | 0 | icon | H, V, WM |
| shopify | 6 | 6 | 0 | icon, H | V, WM |
| wordpress | 0 | 4 | +4 | icon, H, V, WM | complet |
| webflow | 0 | 0 | 0 | — | icon, H, V, WM |
| framer | 3 | 3 | 0 | icon, H | V, WM |
| adobe | 0 | 0 | 0 | — | icon, H, V, WM |
| adobe-photoshop | 1 | 1 | 0 | icon | H, V, WM |
| blender | 0 | 0 | 0 | — | icon, H, V, WM |
| unity | 2 | 2 | 0 | icon | H, V, WM |
| unrealengine | 0 | 0 | 0 | — | icon, H, V, WM |
| godot | 7 | 11 | +4 | icon, H, V | WM |
| steam | 0 | 0 | 0 | — | icon, H, V, WM |
| playstation | 1 | 1 | 0 | icon | H, V, WM |
| epicgames | 0 | 0 | 0 | — | icon, H, V, WM |
| roblox | 0 | 0 | 0 | — | icon, H, V, WM |
| debian | 2 | 2 | 0 | icon, V | H, WM |
| ansible | 2 | 2 | 0 | icon | H, V, WM |
| pycharm | 2 | 3 | +1 | icon, H | V, WM |
| webstorm | 2 | 3 | +1 | icon, H | V, WM |
| digitalocean | 4 | 4 | 0 | H, V | icon, WM |
| twilio | 0 | 0 | 0 | — | icon, H, V, WM |

## 4. Ce que cette vague a réellement ajouté

### 4.1 Conversions vectorielles officielles

- **WordPress** (+4) — la page `wordpress.org/about/logos` publie des **PDF vectoriels** pour
  chaque logotype. Conversion sans perte avec `pdftocairo -svg` (outil installé localement),
  `transformation: "vector-conversion"` et outil noté dans chaque `source.json` :
  - `official-icon` ← `WordPress-logotype-wmark.pdf` (W Mark) ;
  - `official-wordmark` ← `WordPress-logotype-wordmark.pdf` ;
  - `official-lockup-horizontal` ← `WordPress-logotype-standard.pdf` ;
  - `official-lockup-vertical` ← `WordPress-logotype-alternative.pdf` (arrangement vertical).
  WordPress passe de 0 à 4 versions et devient la première marque du périmètre avec les quatre
  versions canoniques.

### 4.2 ZIP officiels ouverts

- **Cypress** (+2) — `Cypress-Logos.zip` du press kit : `official-wordmark`
  (`Cypress_Logotype_Dark-Color.svg`) et `official-lockup-horizontal-dark`
  (`Cypress_Logotype_White-Color.svg`). Le fichier `Cypress_Logomark_White-Color.svg` a été
  écarté par le pipeline (il contient une `<image>` embarquée et un `href` externe) ; aucune
  version n'a été forcée.
- **JetBrains** (+2) — `jetbrains.zip` : `official-lockup-horizontal-mono`
  (`jetbrains-mono-black.svg`) et `official-lockup-horizontal-dark`
  (`jetbrains-mono-white.svg`).
- **IntelliJ IDEA** (+2) — `IntelliJ_IDEA.zip` : `official-lockup-horizontal`
  (`IntelliJ_IDEA.svg`) et sa version blanche `official-lockup-horizontal-dark`.
- **PyCharm** (+1) et **WebStorm** (+1) — leurs ZIP produit fournissent les lockups blancs
  (`PyCharm-white.svg`, `WebStorm-white.svg`), ajoutés en `official-lockup-horizontal-dark`.
- **Postman** (+3) — icône directe `postman-logo-icon-orange.svg` servie par
  `voyager.postman.com`, plus deux lockups blancs extraits du kit média :
  `official-lockup-horizontal-dark` et `official-lockup-vertical-dark`.
  L'icône manquait, elle est désormais présente.
- **Godot** (+4) — press kit : `official-lockup-horizontal-mono`,
  `official-lockup-horizontal-inverse`, `official-lockup-vertical-mono`,
  `official-lockup-vertical-inverse` (monochrome clair/foncé à chaque fois).

### 4.3 Dépôts GitHub officiels

- **pnpm** (+2) — `pnpm/pnpm.io` (branche `main`, `static/img/logos`) :
  `official-icon` (`pnpm-standard-no-text.svg`) et `official-lockup-horizontal`
  (`pnpm-standard.svg`). Le SVG massif `pnpm.svg` n'est pas utilisé ; les fichiers unitaires
  propres du dépôt le remplacent. pnpm passe de 0 à 2 versions.
- **Grafana** (+3) — `grafana/grafana` (`public/img`) : `official-lockup-horizontal`
  (`grafana_text_logo_dark.svg`, encre foncée), `official-lockup-horizontal-dark`
  (`grafana_text_logo_light.svg`, encre claire) et `official-wordmark-dark`
  (`grafana_typelogo.svg`, wordmark clair). Le wordmark n'existe qu'en encre claire, il est donc
  nommé `-dark` pour rester lisible sur fond sombre ; le wordmark canonique en encre foncée reste
  absent.
- **Prometheus** (+2) — `cncf/artwork` : `official-lockup-vertical`
  (`prometheus-stacked-color.svg`) et `official-lockup-vertical-dark`
  (`prometheus-stacked-white.svg`). Le lockup vertical manquait.
- **Bun** (+2) — `oven-sh/bun` (`docs/logo`) : `official-lockup-horizontal`
  (`logo-with-wordmark-dark.svg`) et `official-lockup-horizontal-dark`
  (`logo-with-wordmark-light.svg`).

## 5. Kits inspectés sans nouveau fichier

Ces kits ont été ouverts ou vérifiés ; ils ne contiennent pas de version canonique
supplémentaire exploitable, ou seulement des doublons de l'existant :

| Marque | Vérification | Résultat |
|---|---|---|
| Datadog | `Logo_Assets.zip` | Seulement H et V (déjà présents) ; aucun wordmark. |
| DigitalOcean | `DO Logo Assets.zip` | H et V noir/blanc (déjà présents) ; aucune icône ni wordmark seul. |
| Shopify | `shopify-brand-assets.zip` | Logo complet + glyphe + déclinaisons (déjà présents) ; aucun wordmark ni vertical. |
| VS Code | `visual-studio-code-icons.zip` | Uniquement deux icônes, déjà présentes. |
| Debian | page `debian.org/logos` | Icône et lockup vertical déjà présents ; pas de H ni de wordmark. |
| Storybook | dépôt `storybookjs/brand` | Icônes et lockups horizontaux déjà présents ; pas de V ni de WM. |
| ESLint | dépôt `eslint/eslint` | Lockups H couleur/blanc déjà présents ; pas d'icône seule, de V ni de WM. |
| Vite | dépôt `vitejs/vite` | Icônes seulement, aucun lockup/wordmark. |
| Playwright | dépôt `microsoft/playwright` | Icône seulement, aucun lockup/wordmark. |
| Jest | dépôt `jestjs/jest` | Icône seulement, aucun lockup/wordmark. |
| Sentry | page `sentry.io/branding` | Aucun fichier SVG public (variantes générées côté client). |
| Framer | page `framer.com/brand` | Icônes seulement ; le lockup existant est déjà couvert. |
| Terraform | `hashicorp.com/en/brand` | Toujours HTTP 429 ; aucun SVG unitaire dans le dépôt `hashicorp/terraform`. |

## 6. Logos toujours sans aucune version (17)

Motif enregistré dans chaque `absent.json` (pages vérifiées, date, résultat factuel) :

| Logo | Raison |
|---|---|
| terraform | Kit HashiCorp non téléchargeable (HTTP 429), aucun SVG unitaire dans le dépôt officiel. |
| linux | kernel.org / LMI / Linux Foundation ne publient pas le logo Linux/Tux en SVG. |
| ios | Apple ne publie que des badges App Store et le logo Apple ; aucun logo « iOS ». |
| netflix | Portail de marque JavaScript, aucun SVG public. |
| youtube | Page brand resources sans lien `.svg` (raster/ZIP uniquement). |
| facebook | Page Meta 404 / portail d'assets sans URL SVG publique. |
| x | Brand toolkit en erreur 403, aucun SVG public vérifié. |
| linkedin | Archives officielles inspectées : aucun fichier SVG. |
| visa | SVG servis après formulaire sur `globalclient.visa.com` ; aucun téléchargement direct. |
| webflow | Pages `/brand` et `/brand-assets` en 404, aucun kit officiel accessible. |
| adobe | Page permissions : base PDF des marques, pas de logo corporate SVG. |
| blender | Seules des planches multi-logos sont publiées ; les découper reviendrait à recomposer. |
| unrealengine | Page branding guidelines en erreur 403, aucun SVG public vérifié. |
| steam | Le site partner ne propose que des icônes d'interface, pas le logo de marque. |
| epicgames | Site en erreur 403, aucun SVG public vérifié. |
| roblox | Aucun SVG de marque sur le site, seulement des assets d'interface. |
| twilio | Page brand sans lien `.svg` ; bibliothèque de marque sous permissions. |

Ces marques restent `absent` : aucun fichier n'a été inventé, vectorisé depuis un PNG ou
recomposé. Les pages seront revérifiées lors d'une prochaine vague, car les kits évoluent.

## 7. Vérifications

Commandes exécutées depuis `site-versions/` :

| Commande | Résultat |
|---|---|
| `npm run logos:import` | 1 032 logos · 3 514 fichiers · 1 032 composants · 0 exclu · 6 à revoir |
| `npm run logos:check` | **Vert** — 1 032 logos, 3 514 fichiers, toutes les vérifications passent |
| `npx tsc --noEmit` | **Vert** |
| `npm run lint` | **0 erreur**, 3 avertissements préexistants |

Le pipeline a généré un composant par nouveau fichier officiel (`wordpress-icon`,
`grafana-horizontal-dark`, `postman-vertical-dark`, …). Les cartes de versions du site suivent
automatiquement `officialVariants` : rien n'est codé en dur par marque.

## 8. Référence Docker (hors périmètre 61–120)

La marque Docker, exemple de départ, était déjà traitée dans les commits précédents de cette
branche : **9 versions** officielles (icône, logo horizontal, wordmark, chacun en Ether / Zero /
Canvas), sans lockup vertical car Docker n'en publie pas. La présente vague applique la même
méthode aux logos 61–120.

## 9. État final de la couche versions (2026-12-02)

Chiffres dérivés de `data/logos.json` après `npm run logos:import`, jamais saisis à la main :

| Indicateur | Valeur |
|---|---:|
| Logos dans le catalogue | 1 032 |
| Logos avec au moins une version officielle | 95 |
| Fichiers officiels (toutes marques) | 278 |

| Famille canonique | Fichiers | | Suffixe de ton | Fichiers |
|---|---:|---|---|---:|
| icône | 119 | | dark | 55 |
| lockup horizontal | 104 | | inverse | 26 |
| lockup vertical | 25 | | mono | 28 |
| wordmark | 27 | | canvas | 3 |
| app icon | 3 | | | |

Ces fichiers alimentent automatiquement les cartes de la galerie, les routes
`/logos/<slug>/<version>`, le sitemap, l'API (`versions[]`) et le serveur MCP : rien n'est codé en
dur par marque.
