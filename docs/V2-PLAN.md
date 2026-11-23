# V2 — Versions officielles des logos

> Statut : plan de travail, branche `v2-versions`. Aucune publication, aucun déploiement.
> Pipeline : `npm run import` / `npm run check` lisent `data/variants/` depuis 2026-11-23, et le
> registre shadcn expose `@logoforge/<slug>-<suffix>` (horizontal, vertical, wordmark, extras).
> Objet : ajouter, **en plus** des variantes `icon` / `icon-mono` / `-dark` déjà générées,
> les fichiers **officiels** fournis par la marque : icône seule, lockup horizontal,
> lockup vertical, wordmark, et les extras du kit quand ils existent.

---

## 1. Objectif

Aujourd'hui `logos/<slug>/` contient des variantes *dérivées* (Simple Icons, gilbarbara,
recolorisation, mono calculé). La v2 ajoute une couche **sourcée** : les fichiers réellement
publiés par la marque, conservés tels quels, avec leur page d'origine, leur licence et les
conditions d'usage citées.

Pour chaque logo de la galerie, on veut :

| Version | Contenu |
|---|---|
| icône seule | le symbole / monogramme, sans texte |
| logo + nom horizontal | symbole à gauche, nom à droite (lockup horizontal) |
| logo + nom vertical | symbole au-dessus (ou en dessous) du nom (lockup vertical) |
| wordmark | le nom seul, sans symbole |
| extras | icône applicative, version mono officielle, version sombre officielle, variante inversée, etc. — **uniquement si le kit les donne** |

Une version absente n'est **jamais** inventée : elle est notée `absent` avec la liste des pages
vérifiées et la date de vérification.

---

## 2. Règles non négociables

1. **Provenance** : uniquement un fichier téléchargé depuis
   - le **domaine officiel de la marque** (`marque.com`, sous-domaines, CDN de la marque) sur une
     page brand / press / media kit / guidelines ; ou
   - le **dépôt GitHub officiel** de la marque (organisation vérifiée, pas un fork, pas un miroir).
2. **Interdits** : Wikimedia, seeklogo, worldvectorlogo, brandfetch, logos-world, SVG Repo,
   Iconduck, Simple Icons, gilbarbara, tout site tiers, tout agrégateur, toute capture d'écran.
3. **Jamais redessiner** : pas de vectorisation d'un PNG, pas de recomposition icône + texte,
   pas de retouche des tracés, pas de recoloration, pas de conversion EPS/PDF/AI → SVG.
   Si le kit ne fournit qu'un PNG/EPS/PDF, la version est **absente**.
4. **Fichier d'origine intact** : le SVG téléchargé est stocké **octet pour octet** dans
   `data/variants/<slug>/`. Le nettoyage autorisé (métadonnées XML/éditeur, déclaration XML,
   `®`/`™` **si le kit l'autorise explicitement**) se fait seulement à la génération vers
   `logos/`, jamais sur le fichier source.
5. **Traçabilité** : chaque fichier a son `*.source.json` (page, URL exacte du fichier, date,
   licence, citation des conditions, empreinte SHA-256).
6. **Sobriété réseau** : 2 secondes minimum entre deux téléchargements ; ne pas télécharger un kit
   de plus de 50 Mo (chercher le SVG unitaire sur le même domaine officiel, sinon noter absent).
7. **Une marque = un commit** (ou un petit lot cohérent), message explicite, jamais de push.

---

## 3. Arborescence de données

La couche v2 est **additive** : elle ne remplace ni `data/additions/` ni `data/curation.json`.

```text
data/variants/
├── README.md                      # mode d'emploi contributeur
├── source.schema.json             # schéma JSON d'un *.source.json
├── absent.schema.json             # schéma JSON d'un absent.json
├── _template/                     # exemples à copier, ignorés par le pipeline
│   ├── official-icon.svg
│   ├── official-icon.source.json
│   └── absent.json
└── <slug>/                        # même slug que data/curation.json
    ├── official-icon.svg          # fichier officiel brut, inchangé
    ├── official-icon.source.json
    ├── official-lockup-horizontal.svg
    ├── official-lockup-horizontal.source.json
    ├── official-lockup-vertical.svg
    ├── official-lockup-vertical.source.json
    ├── official-wordmark.svg
    ├── official-wordmark.source.json
    ├── absent.json                # variantes non trouvées + pages vérifiées
    └── notes.md                   # optionnel : particularités du kit
```

Règles de dossier :

- un dossier `data/variants/<slug>/` n'existe que si `<slug>` existe dans `data/curation.json` ;
- chaque `*.svg` a exactement un `*.source.json` de même radical ;
- `absent.json` est **obligatoire** dès qu'au moins une version canonique manque (et a fortiori
  si le kit entier est absent) ;
- aucun fichier orphelin (SVG sans source, source sans SVG) ;
- les fichiers vivent dans ce dossier ; `logos/<slug>/official-*` est **généré**.

---

## 4. Nommage des versions

Préfixe `official-` obligatoire : il distingue la couche sourcée des variantes dérivées et évite
toute collision avec `icon`, `icon-mono`, `icon-dark`, `wordmark`, `wordmark-dark`.

### 4.1 Base canonique

| Nom de variante | Contenu | Présence |
|---|---|---|
| `official-icon` | symbole/monogramme seul, sans texte, sans plaque | recherchée pour tous |
| `official-lockup-horizontal` | symbole + nom, côte à côte, lecture horizontale | recherchée pour tous |
| `official-lockup-vertical` | symbole + nom empilés (dessus/dessous) | recherchée pour tous |
| `official-wordmark` | nom/lettrage seul, sans symbole | recherchée pour tous |
| `official-icon-square` | icône applicative / plaque arrondie / squircle | si le kit la donne |

### 4.2 Suffixes autorisés (extras du kit)

Uniquement si le kit fournit réellement le fichier :

| Suffixe | Sens |
|---|---|
| `-mono` | version une couleur officielle (ex. `official-icon-mono`) |
| `-dark` | version officielle pour fond sombre (ex. `official-lockup-horizontal-dark`) |
| `-inverse` | version inversée officielle |
| `-compact` | lockup compact officiel |
| `-stacked` | variante empilée officielle |

Exemples valides : `official-icon-mono`, `official-lockup-horizontal-dark`,
`official-lockup-vertical-inverse`. Tout autre nom doit être justifié dans `notes.md` et ajouté
au vocabulaire du pipeline dans le même commit.

### 4.3 Règle de nommage

`^official-(icon|lockup-horizontal|lockup-vertical|wordmark|icon-square)(-(mono|dark|inverse|compact|stacked))?$`

Le nom du fichier = le nom de la variante = le champ `variant` du sidecar.

---

## 5. Schéma `source.json`

Fichier : `data/variants/<slug>/<variant>.source.json` (schéma :
`data/variants/source.schema.json`).

```json
{
  "$schema": "../source.schema.json",
  "variant": "official-lockup-horizontal",
  "brand": "Stripe",
  "origin": "official-site",
  "page": "https://stripe.com/newsroom/brand-assets",
  "pageTitle": "Stripe brand assets",
  "file": "https://stripe.com/<chemin-exact-du-fichier>.svg",
  "fileLabel": "Stripe wordmark + icon, horizontal",
  "retrieved": "2026-11-23",
  "license": "trademark",
  "licenseUrl": "https://stripe.com/legal/trademarks",
  "conditions": "Utilisation autorisée pour désigner Stripe ; ne pas modifier la marque.",
  "termsQuote": "« … citation exacte des conditions publiées sur la page … »",
  "transformation": "none",
  "sha256": "<sha256 du fichier officiel stocké>",
  "bytes": 12345,
  "notes": "Fichier SVG vectoriel servi directement par le domaine officiel."
}
```

### 5.1 Champs

| Champ | Type | Obligatoire | Règle |
|---|---|---|---|
| `$schema` | string | oui | `../source.schema.json` |
| `variant` | string | oui | doit égaler le nom du fichier sans `.svg` |
| `brand` | string | oui | nom affiché de la marque |
| `origin` | enum | oui | `official-site` ou `official-github` |
| `page` | URI | oui | page officielle où le fichier est proposé |
| `pageTitle` | string | non | titre lisible de la page |
| `file` | URI | oui | URL exacte du SVG téléchargé |
| `fileLabel` | string | non | libellé du fichier dans le kit |
| `retrieved` | date `YYYY-MM-DD` | oui | date du téléchargement |
| `license` | enum | oui | `trademark`, `public-domain`, `CC0-1.0`, `MIT`, `Apache-2.0`, `other` |
| `licenseUrl` | URI | non | page de licence / trademark |
| `conditions` | string | oui | résumé fidèle des conditions d'usage |
| `termsQuote` | string | oui | **citation exacte** de la page (entre guillemets) |
| `transformation` | enum | oui | `none`, `metadata-strip`, `trademark-symbol-removal` |
| `sha256` | string 64 hex | oui | empreinte du fichier **stocké** (brut) |
| `bytes` | integer | oui | taille du fichier stocké |
| `notes` | string | non | précisions (fichier direct, zip, etc.) |

### 5.2 Contraintes de provenance vérifiées par `check`

- `page` et `file` ont le **même domaine enregistrable** que la marque, ou un sous-domaine ;
- `origin: official-github` ⇒ `file` pointe vers `raw.githubusercontent.com` ou
  `github.com/<org-officielle>/…` (pas un fork, pas un gist) ;
- liste noire de domaines refusée : `wikimedia.org`, `seeklogo.com`, `worldvectorlogo.com`,
  `brandfetch.com`, `svgrepo.com`, `iconduck.com`, `simpleicons.org`, `github.com/simple-icons`,
  `github.com/gilbarbara`, tout agrégateur ;
- `transformation: trademark-symbol-removal` n'est accepté que si `termsQuote` autorise
  explicitement la suppression de `®`/`™` ;
- `sha256` recalculé et comparé à chaque `check`.

### 5.3 `absent.json`

Fichier : `data/variants/<slug>/absent.json` (schéma : `data/variants/absent.schema.json`).

```json
{
  "$schema": "../absent.schema.json",
  "slug": "exemple",
  "checked": [
    {
      "page": "https://exemple.com/press",
      "date": "2026-11-23",
      "result": "PNG uniquement, aucun SVG téléchargeable",
      "covers": ["official-icon", "official-wordmark"]
    },
    {
      "page": "https://github.com/exemple/brand",
      "date": "2026-11-23",
      "result": "dépôt sans fichier SVG",
      "covers": ["official-lockup-horizontal", "official-lockup-vertical"]
    }
  ],
  "missing": [
    "official-icon",
    "official-lockup-horizontal",
    "official-lockup-vertical",
    "official-wordmark"
  ],
  "conclusion": "Aucun SVG officiel publié au 2026-11-23 ; réessayer lors d'une mise à jour du kit."
}
```

`checked[].result` doit être factuel (ce qui a été vu), jamais une supposition. `missing` liste
uniquement les variantes canoniques non trouvées ; les extras ne sont jamais « manquants ».

---

## 6. Pipeline

### 6.1 `npm run import`

Ajout d'une étape après les variantes dérivées, par logo :

1. lire `data/variants/<slug>/*.source.json` ;
2. pour chacun, lire le SVG frère, vérifier `sha256` + `bytes` ;
3. refuser un SVG qui exécute ou charge du distant (`securityIssues`), sans `viewBox`, ou avec
   `width`/`height` fixes ;
4. appliquer **uniquement** le nettoyage sûr (`optimizeSvg`) : métadonnées, commentaires,
   namespaces d'éditeur, déclaration XML ; ne pas toucher aux formes, couleurs, gradients ;
   retirer `®`/`™` seulement si `transformation: trademark-symbol-removal` ;
5. écrire `logos/<slug>/<variant>.svg` ;
6. ajouter la variante à `variants`, sa source à `officialSources` et à `sources` ;
7. si `absent.json` existe, l'ajouter au rapport (`Absent — pages vérifiées : n`), sans erreur.

Le fichier source dans `data/variants/` n'est **jamais** réécrit.

### 6.2 `npm run check`

Nouvelles vérifications :

- `source.variant` = nom de fichier ; `page`/`file` officiels (règle 5.2) ;
- sidecar présent pour chaque SVG, SVG présent pour chaque sidecar ;
- `sha256`/`bytes` corrects ;
- licence ∈ liste autorisée ; `termsQuote` non vide ;
- variante déclarée dans `logos.json` et fichier généré présent ;
- pas d'orphelin dans `data/variants/` ni dans `logos/<slug>/` ;
- `absent.json` valide et `missing` cohérent avec les fichiers présents.

`data/backgrounds.json` continue d'être régénéré par `npm run analyze` puis restauré par
`git checkout data/backgrounds.json` : inchangé.

### 6.3 `data/logos.json`

Chaque enregistrement gagne :

```json
{
  "officialVariants": ["official-icon", "official-lockup-horizontal", "official-lockup-vertical"],
  "officialSources": {
    "official-icon": { "page": "…", "file": "…", "retrieved": "…", "license": "trademark", "conditions": "…" },
    "official-lockup-horizontal": { "…": "…" }
  }
}
```

`variants` et `sources` restent la source de vérité unique pour les fichiers servis ; les deux
champs ci-dessus sont des raccourcis d'affichage. `data/logos.json` reste **généré**.

---

## 7. Affichage sur le site

Le site ne change pas de logique de build : il lit toujours `data/logos.json`.

### 7.1 Page `/logos/<slug>`

- **Aperçu** : le sélecteur de variantes ajoute les versions officielles présentes, avec le
  libellé « Icon (officiel) », « Lockup horizontal (officiel) », « Lockup vertical (officiel) »,
  « Wordmark (officiel) ». Les fonds clair/sombre/grille et les boutons copier/télécharger
  fonctionnent comme aujourd'hui.
- **Bloc « Versions officielles »** sous le bloc de métadonnées : une ligne par fichier avec
  - le nom de la version,
  - le lien vers la **page officielle** (`page`),
  - la date (`retrieved`),
  - la licence / les conditions (extrait de `conditions`),
  - un bouton télécharger.
- **Absence** : si `absent.json` existe, afficher une ligne discrète
  « Versions officielles non publiées par la marque » — les pages vérifiées restent dans les
  données et le rapport, pas sur la page publique.
- Le bloc de licences existant est complété : « Artwork officiel — marque déposée, usage selon
  les guidelines de la marque. »

### 7.2 Galerie / catégories / cloud

Inchangés dans un premier temps (icône + nom). Un badge « officiel » pourra être ajouté plus tard
sur la fiche, pas sur les cartes, pour ne pas alourdir la grille.

### 7.3 Composant React (shadcn)

`components/<slug>.tsx` étend le type `type` avec les variantes officielles réellement présentes :

```tsx
<StripeLogo />                                      // icône existante
<StripeLogo variant="mono" />
<StripeLogo type="official-icon" />
<StripeLogo type="official-lockup-horizontal" className="h-6 w-auto" />
<StripeLogo type="official-lockup-vertical" className="h-10 w-auto" />
<StripeLogo type="official-wordmark" className="h-6 w-auto" />
```

Les lockups utilisent leur ratio intrinsèque (`w-auto`), jamais une taille fixe imposée.
Les types non disponibles ne sont pas proposés par TypeScript.

### 7.4 API et MCP

- `GET /api/logos/<slug>.json` : ajoute `officialVariants` et `officialSources` (page, licence,
  date) à côté de `variants`/`sources`.
- `GET /api/logos.json` : mêmes champs, sans les SVG.
- MCP `get_logo` / `get_logo_svg` : accepte les noms de variantes officielles et renvoie la source.
- `search_logos` : inchangé.

---

## 8. Déploiement de la v2 (local uniquement)

| Phase | Contenu | Critère de sortie |
|---|---|---|
| P0 | ce plan, la liste des 100, schéma + template | `npm run check` vert (aucune variante encore) |
| P1 | 10 logos pilotes : GitHub, Google, Microsoft, Apple, AWS, OpenAI, Docker, Cloudflare, Supabase, Stripe | 10 dossiers complets ou `absent.json`, check vert |
| P2 | Top 100 de `V2-LISTE.md` | chaque logo a ≥ 1 variante officielle ou `absent.json` |
| P3 | Reste de la galerie | idem, par lots de 20 |
| P4 | UI site (aperçu, bloc officiel, API, composants) | `npm run lint`, tests, build local |

Aucune étape ne pousse, ne déploie ni ne publie.

---

## 9. Licences et marques

- Une licence libre sur un fichier ne donne aucun droit sur la marque.
- La couche v2 est majoritairement `trademark` : le site indique la page officielle et les
  conditions, et rappelle que Logoforge n'est pas affilié.
- On ne supprime `®`/`™` que si les conditions du kit l'autorisent explicitement.
- Demande de retrait d'une marque : procédure existante (`/legal#removal`, 72 h).

---

## 10. Checklist de sourçage (par logo)

1. Chercher sur le domaine officiel : `/brand`, `/press`, `/newsroom`, `/media`, `/design`,
   `/guidelines`, `/press-kit`, `/boilerplate`.
2. Vérifier le dépôt GitHub officiel : organisation de la marque, dossiers `brand`, `logos`,
   `artwork`, `press-kit` (jamais un fork).
3. Ne télécharger que des `.svg` réels ; pas de ZIP > 50 Mo ; attendre 2 s entre deux fichiers.
4. Noter page + URL exacte + date + citation des conditions ; calculer `sha256` et `bytes`.
5. Ranger dans `data/variants/<slug>/`, écrire le sidecar.
6. Pour chaque variante canonique non trouvée : renseigner `absent.json` (page, date, résultat).
7. `npm run import`, revue visuelle (`reports/`), `npm run check`.
8. Commit local `Add official variants: <slug>`.

---

## 11. Exemple complet (illustratif)

```text
data/variants/stripe/
├── official-icon.svg
├── official-icon.source.json
├── official-lockup-horizontal.svg
├── official-lockup-horizontal.source.json
├── official-lockup-vertical.svg
├── official-lockup-vertical.source.json
├── official-wordmark.svg
├── official-wordmark.source.json
└── absent.json                 # seulement si un extra manque
```

`official-lockup-horizontal.source.json` :

```json
{
  "$schema": "../source.schema.json",
  "variant": "official-lockup-horizontal",
  "brand": "Stripe",
  "origin": "official-site",
  "page": "https://stripe.com/newsroom/brand-assets",
  "pageTitle": "Stripe brand assets",
  "file": "https://stripe.com/<chemin-exact>/<fichier>.svg",
  "retrieved": "2026-11-23",
  "license": "trademark",
  "licenseUrl": "https://stripe.com/legal/trademarks",
  "conditions": "Réservé à la référence au produit Stripe ; ne pas modifier le logo.",
  "termsQuote": "« …citation exacte… »",
  "transformation": "none",
  "sha256": "0000000000000000000000000000000000000000000000000000000000000000",
  "bytes": 0,
  "notes": "Exemple de structure — remplacer par le fichier réellement téléchargé."
}
```

> Les URL de fichiers ci-dessus sont des emplacements à remplacer : aucune URL exacte n'est
> inventée dans ce plan. La page officielle, elle, est réelle et doit être revérifiée au moment
> du sourçage.
