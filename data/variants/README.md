# data/variants — versions officielles des logos

Cette couche est **additive** : elle ajoute les fichiers réellement publiés par les marques
(icône seule, lockup horizontal, lockup vertical, wordmark, extras du kit) à côté des variantes
dérivées existantes. Elle ne remplace ni `data/curation.json`, ni `data/additions/`.

Plan complet : [`../docs/V2-PLAN.md`](../docs/V2-PLAN.md).
Liste prioritaire des 100 logos : [`../docs/V2-LISTE.md`](../docs/V2-LISTE.md).

## Règle de provenance

Uniquement un fichier téléchargé depuis :

- le **domaine officiel** de la marque (page brand / press / media kit / guidelines), ou
- le **dépôt GitHub officiel** de la marque (organisation vérifiée, jamais un fork).

Interdits : Wikimedia, seeklogo, worldvectorlogo, brandfetch, SVG Repo, Iconduck, Simple Icons,
gilbarbara et tout agrégateur. Jamais de vectorisation d'un PNG, jamais de recomposition
icône + texte, jamais de recoloration. Pas de SVG officiel = `absent.json`.

Deux conversions sont autorisées, sans redessin :

- un **fichier vectoriel officiel** PDF/EPS/AI peut être converti en SVG sans perte
  (`inkscape` ou `pdftocairo`) ; `transformation: "vector-conversion"` et l'outil sont notés
  dans `notes` ;
- un **SVG inline officiel** publié sur la page brand (par exemple un `<symbol>`) peut être
  extrait en fichier autonome ; `transformation: "symbol-extraction"`, le tracé reste identique,
  et une couleur `currentColor` est résolue vers un colorway explicitement publié par la marque.

Le ZIP d'un kit officiel reste la première source à ouvrir ; l'extraction inline n'est qu'un
repli quand la marque publie le SVG directement dans sa page sans fichier téléchargeable.

## Ajouter un logo

1. Créer `data/variants/<slug>/` (le slug doit exister dans `data/curation.json`).
2. Télécharger le `.svg` officiel, le stocker **tel quel** sous son nom de variante :
   `official-icon.svg`, `official-lockup-horizontal.svg`, `official-lockup-vertical.svg`,
   `official-wordmark.svg`, `official-icon-square.svg`, ou une variante suffixée
   (`official-icon-mono.svg`, `official-lockup-horizontal-dark.svg`, …).
3. Écrire le sidecar `<variante>.source.json` (modèle : `_template/official-icon.source.json`,
   schéma : `source.schema.json`) avec page, URL exacte du fichier, date, licence, citation des
   conditions, `sha256` et `bytes`.
4. Pour chaque variante canonique non trouvée, écrire `absent.json` (modèle :
   `_template/absent.json`, schéma : `absent.schema.json`) avec les pages vérifiées.
5. `npm run import`, revue visuelle dans `reports/`, puis `npm run check`.
6. Commit local uniquement, par marque : `Add official variants: <slug>`.

## Calculer `sha256` et `bytes`

```bash
sha256sum data/variants/<slug>/<variante>.svg
wc -c < data/variants/<slug>/<variante>.svg
```

## Noms de variantes

`official-icon`, `official-lockup-horizontal`, `official-lockup-vertical`, `official-wordmark`,
`official-icon-square`, avec suffixe facultatif `-mono`, `-dark`, `-inverse`, `-compact`,
`-stacked`. Le nom du fichier, la propriété `variant` et le nom public dans `logos/<slug>/` sont
identiques.

## Rythme de téléchargement

2 secondes minimum entre deux fichiers. Pas de kit de plus de 50 Mo : chercher le SVG unitaire
sur le même domaine officiel, sinon noter `absent`.
