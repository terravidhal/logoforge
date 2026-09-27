# 09 — Vidéo de lancement motion design avec voix off

> La recette de la promo Blockforge de 46 s (jugée « bien plus qualitative » que la première
> version screencast). **Remotion + voix neuronale synchronisée mot par mot + vraies
> captures du produit.** Sans HyperFrames ni outil payant.
> Résultat de référence : `videos/blockforge-promo-16x9.mp4`.
> Code de référence : `motion/src/BlockforgePromo.tsx` + `motion/gen_vo.py`.

## Outils

| Outil | Rôle | Installation |
|---|---|---|
| **Remotion** 4.x (+ `@remotion/google-fonts`, même version) | Animation en React, rendu MP4 | rig isolé `motion/` (ses propres deps, gitignoré) |
| **edge-tts** (Python) | Voix neuronales Microsoft, gratuites, qualité pro | `pip install edge-tts` |
| **ffmpeg** | Mesure des durées, compression pour les réseaux | système |
| Captures du produit | PNG 1920×1080 + un screencast réel (MP4 30 fps) | `motion/public/` |
| Musique | Piano libre de droits (Mixkit) | `motion/public/music.mp3` |

## 1. Écrire le script (≈ 100 mots pour 40 s)

Structure qui marche (8 scènes) :
1. **Accroche douleur** — « Every new project starts the same way. The same hero… Again. »
2. **Révélation** — « Meet <Produit>. »
3. **Chiffre fort** — « 170 production-grade … »
4. **Bénéfice en 3 mots** — « Copy. Paste. Ship. » + preuve technique
5. **Démo réelle** — la fonctionnalité phare en vraie vidéo
6. **Différenciateur** — templates, IA, CLI/MCP
7. **Offre** — « One payment. Lifetime access. »
8. **Clôture** — nom + « Stop X. Start Y. » + URL + date Product Hunt

Une phrase par ligne, en anglais, **clé** unique par ligne (`hook1`, `meet`, …).

## 2. Générer la voix, phrase par phrase, avec le timing des mots

`motion/gen_vo.py` : pour chaque ligne, `edge_tts.Communicate(text, "en-US-AndrewNeural",
boundary="WordBoundary")` → écrit `public/vo/<clé>.mp3` et récupère le **début de chaque mot**
→ `src/vo.json` (`key, text, dur, words[{w,t,d}]`).

- Voix recommandée : **`en-US-AndrewNeural`** (chaleureuse, confiante). Alternatives :
  `BrianNeural` (décontractée), `ChristopherNeural` (autorité), `AvaNeural` / `EmmaNeural` (femme).
- **Prononciation** : tester les mots techniques et regarder la durée du jeton. Exemples réglés :
  `shadcn` → écrire **`Shad-C-N`** ; `CLI`, `MCP` → acronymes directs. Une durée anormalement
  longue ou un mot découpé en lettres = mauvaise prononciation.
- L'IA **n'entend pas** l'audio : faire valider la voix par l'utilisateur.

## 3. La composition pilotée par la voix

- `START[clé]` = cumul des durées + un **silence après chaque ligne** (`PAD_AFTER`, 0,25–0,95 s ;
  plus long après la révélation du logo, ~2,6 s de fin).
- Helper `at(clé, "mot")` = seconde exacte où le mot est prononcé → chaque animation
  (mot qui apparaît, compteur, clic, carte) se cale **au frame près** sur la voix.
- Scènes enchaînées en **fondu enchaîné** (12 frames qui se chevauchent + léger flou/zoom).
- Fond global : `#09090b`, grille blueprint qui dérive lentement, halo lumineux mobile, vignette.
- Primitives réutilisables : `Pop` (mot qui monte + se défloute), `Chip`, `Window` (fenêtre
  navigateur/éditeur avec les 3 points), `typed()` (texte tapé), mur 3D de captures
  (`perspective` + `rotateX/rotateZ`, rangées qui défilent), logo qui se dessine
  (`pathLength` + `strokeDashoffset`) puis carré qui tombe en place (`spring`).
- **Sous-titres karaoké** : ligne affichée en bas, mots déjà prononcés en blanc, les suivants
  à 32 % ; seulement sur les lignes où le texte à l'écran ne répète pas déjà la voix.
- Audio : voix à 1.0 ; musique 0.34 **baissée à ~0.14 pendant la voix** (fonction de volume
  qui détecte les plages de voix) ; `click.wav` discret sur les moments clés ; pas de
  « whoosh » (jugés agressifs).
- Police : `loadFont("normal", { weights: [...], subsets: ["latin"] })` — **toujours limiter
  les subsets**, sinon 25 requêtes par onglet de rendu et timeouts.

## 4. Rendre

```bash
cd motion
npx remotion still BlockforgePromo out/test.png --frame=320 --scale=0.5 --gl=angle   # contrôle rapide
npx remotion render BlockforgePromo out/preview.mp4 --scale=0.5 --gl=angle --concurrency=2 --timeout=180000
npx remotion render BlockforgePromo out/promo-16x9.mp4 --gl=angle --concurrency=2 --timeout=180000 --crf=18
```

- **`--gl=angle`** obligatoire (sinon crash WebGL « Page crashed »).
- **`--concurrency=2`** sur cette machine (4 → timeouts du navigateur de rendu).
- Vidéo embarquée : `OffthreadVideo` avec **`trimBefore`** (et non `startFrom`, déprécié) ;
  **jamais de `playbackRate` fractionnaire** (rendus de plusieurs heures) — pré-accélérer le MP4
  avec ffmpeg si besoin.
- Contrôle qualité : extraire des images clés et les assembler en planche
  (`ffmpeg -ss <t> -i out.mp4 -frames:v 1 …` puis `vstack`).

## 5. Déclinaisons et publication

| Cible | Fichier | Commande |
|---|---|---|
| Archive HD | `videos/<produit>-promo-16x9.mp4` | rendu `--crf=18` |
| X / upload navigateur (limite outil 10 Mo) | `videos/<produit>-promo-x.mp4` | ffmpeg 2 passes, `-b:v 1450k -b:a 128k -movflags +faststart` (≈ 9 Mo pour 46 s) |
| Aperçu à envoyer dans le chat | `out/promo-share.mp4` | `-vf scale=1280:-2 -crf 30` (≈ 1,3 Mo) |
| Instagram feed / Reels | compositions 1080×1080 et 1080×1920 | même composant, mise en page adaptée |

Publication : **X** accepte la HD directement (poster soi-même si le navigateur piloté pose
problème) ; **Instagram** : la vidéo se publie **depuis le mobile** (le web + automatisation
bloque sur les vidéos) ; **Product Hunt** veut un **lien YouTube « Non répertorié » avec
intégration autorisée**.
