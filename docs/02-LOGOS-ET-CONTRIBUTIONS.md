# 02 — Logos : ajouts, corrections, retraits, contributions

Tout ce qui touche aux logos se passe dans **`logos-data/`** (= le dépôt public
`terravidhal/logoforge`). Deux temps, toujours :

1. **Changer les logos** dans le dépôt public (commit + push là-bas).
2. **Mettre le site à jour** : pointer le sous-module sur le nouveau commit, puis redéployer.

## Préparer l'environnement (une fois)

```bash
cd logos-data
npm install          # tsx, svgo, svgr, simple-icons
```

`npm run analyze` a besoin de Google Chrome (variable `CHROME_PATH` si Chrome n'est pas trouvé).

## Ajouter un logo présent dans Simple Icons ou gilbarbara/logos

1. Ajouter une entrée dans `data/curation.json` :
   ```json
   { "slug": "acme", "name": "Acme", "si": "<slug simple-icons>", "gb": "<nom gilbarbara>", "categories": ["devtools"] }
   ```
   (`si` et/ou `gb` ; seules les icônes **CC0** sont retenues, les autres sont écartées d'office.)
2. Générer, analyser, regénérer :
   ```bash
   npm run import && npm run analyze && npm run import
   ```
3. **Revue visuelle obligatoire** : ouvrir la planche `reports/review-NN.html` qui contient le
   logo, le regarder en clair / sombre, couleur / mono.
4. Si quelque chose cloche → `data/overrides.json`, **toujours avec une `reason`**. Exemples réels :
   - `"iconFrom": "si"` — prendre la version Simple Icons (ex. Redis : gilbarbara a l'ancien logo) ;
   - `"skipMono": true` — pas de version mono (ex. JavaScript, Deno : le mono dérivé perd les détails).
5. `npm run check` (doit afficher « all checks passed »).
6. Si le logo doit apparaître en tête de galerie : l'ajouter dans `lib/featured.ts` (côté site).

## Ajouter un logo qu'aucun set libre ne contient (ex. marques africaines)

1. Trouver un **vrai fichier vectoriel** : Wikimedia Commons en domaine public d'abord, sinon le
   kit presse / site officiel de la marque.
2. Créer `data/additions/<slug>/icon.svg` et `data/additions/<slug>/source.json` :
   ```json
   {
     "origin": "Wikimedia Commons",
     "page": "https://commons.wikimedia.org/wiki/File:...svg",
     "file": "https://upload.wikimedia.org/...svg",
     "license": "public-domain",
     "retrieved": "2026-09-27"
   }
   ```
   (`license` : `public-domain` ou `trademark`.)
3. Dans `curation.json`, ajouter `"addition": true` à l'entrée.
4. Import + revue + check comme ci-dessus.

**Règle absolue : ne jamais vectoriser un PNG.** Pas de vecteur officiel → le logo attend.
En attente aujourd'hui : **Wave, Jumia, Safaricom** (seuls des PNG ou des tracés automatiques
non officiels existent).

## Corriger un logo existant

Même chemin : `overrides.json` (avec `reason`), ou remplacer le fichier dans `data/additions/`,
puis `npm run import`, revue, `npm run check`.

## Retirer un logo (demande d'une marque — engagement : **72 h**)

La procédure publique est sur https://logoforge.terravidhal.me/legal#removal : la marque écrit
depuis son domaine à l'adresse de contact.

1. Vérifier que la demande vient bien du domaine de la marque.
2. Retirer l'entrée de `data/curation.json` (et `data/additions/<slug>/` s'il existe, et
   `lib/featured.ts` côté site).
3. `npm run import && npm run check`, commit, push (dépôt public).
4. Mettre le site à jour et **déployer en production** (sections suivantes).
5. Répondre à la marque avec la confirmation.

## Traiter la PR d'un contributeur (dépôt public)

Les contributeurs suivent le README public : entrée dans `curation.json` ou dossier `additions/`.

1. La **CI** (`check`) tourne automatiquement : elle doit être verte.
2. Vérifier :
   - la **licence** : CC0 pour les sets, `source.json` complet et lien officiel pour les additions ;
   - que ce n'est **pas un PNG vectorisé** ;
   - la **revue visuelle** : récupérer la branche, `npm run import`, ouvrir la planche ;
   - que les fichiers générés (`logos/`, `components/`, `data/logos.json`) sont cohérents
     (au besoin, regénérer soi-même après fusion).
3. Fusionner sur GitHub (ou demander des changements).
4. Mettre le site à jour (ci-dessous).

Demandes de logos sans code : elles arrivent en **issues** sur le dépôt public.

## Mettre le site à jour après un changement de logos

```bash
# 1. dans le dépôt public
cd logos-data
git add -A && git commit -m "Add Acme logo" && git push      # (si c'est toi qui as fait le changement)
git pull                                                     # (si c'est une PR fusionnée sur GitHub)

# 2. dans le dépôt privé : enregistrer le nouveau pointeur du sous-module
cd ..
git add logos-data
git commit -m "Update logos"
git push

# 3. vérifier : le push sur main (étape 2) met en production automatiquement
npm run build
```

Les pages logo étant générées au build, **un nouveau logo n'apparaît qu'après un redéploiement**.

## Rappels licence / marques

- Outillage et données : MIT. Artwork : Simple Icons (CC0), gilbarbara/logos (CC0), Wikimedia
  domaine public, et quelques fichiers officiels de marques (voir `CREDITS.md`).
- Chaque variante de chaque logo trace sa source exacte dans `data/logos.json`.
- Une licence libre sur un fichier ne donne **aucun** droit sur la marque : c'est écrit dans le
  README public et sur `/legal`.
