# Playbook Promotion & Lancement — vidéo, comptes, X, Product Hunt, SEO

> Tout ce qu'on a construit et appris pour **promouvoir/lancer** Blockforge, pensé pour être
> **rejoué sur tes autres projets** et **lu par une IA** (Claude…) qui l'intègre sans repartir de zéro.
> Générique et portable ; les exemples Blockforge illustrent, remplace-les par ton projet.
>
> Frère du [`07-PAIEMENTS-PLAYBOOK.md`](07-PAIEMENTS-PLAYBOOK.md) (l'infra qui encaisse). Ici = **acquérir
> l'audience** ; là-bas = **convertir/encaisser**.
> À lire de haut en bas la 1ʳᵉ fois, puis va à la **checklist (§10)**.

---

## 0. Règles d'or (⚠️ non négociables)

1. **Jamais d'identifiants confiés à l'IA.** Mots de passe, création de compte, résolution de
   CAPTCHA, entrée de moyens de paiement → **toujours l'humain**. L'IA pilote le navigateur sur
   **tes** sessions déjà connectées (extension type « Claude in Chrome »), elle ne se connecte pas.
2. **Un seul Chrome connecté à la fois** quand l'IA pilote. Deux fenêtres/comptes connectés en
   même temps (ex. compte perso + compte produit) → la connexion **saute de l'une à l'autre**, les
   clics échouent (« couldn't determine which page ») et provoquent des erreurs. Garde **une** fenêtre.
3. **Publier/poster = action sortante → confirmation par action.** Pas de boucle de publication
   auto non surveillée (poster/commenter en masse) → **risque de ban** sur X. Cadence humaine,
   **semi-auto** (l'agent rédige, tu valides d'un clic). Voir §4.
4. **Copyright audio/musique.** Ne **jamais** ripper une piste copyrightée (YouTube…) pour une promo
   commerciale (strike/infraction). Utilise du **libre de droits** (Mixkit) ou fais licencier la piste.
5. **Régénère toute clé/secret exposée** en clair (chat, capture, commit) — immédiatement.

---

## 1. Vue d'ensemble — les canaux

| Canal | Rôle | Effort | Levier |
|---|---|---|---|
| **Vidéo démo** | Montrer le produit en action (X, Product Hunt, site) | Élevé (pipeline) | Fort, réutilisable partout |
| **X / Twitter** | Build-in-public, lancement, communauté indie | Continu | Levier n°1 pour un compte neuf |
| **Product Hunt** | Pic de visibilité + backlink jour J | Moyen (préparer la page) | Fort ponctuel |
| **SEO on-page + GSC** | Trafic organique durable | Moyen | Lent mais composé |
| **Showcase produit** (home) | Convertir le visiteur dès l'arrivée | Faible (1 composant) | Conversion |
| **Annuaires / communautés** | Backlinks + découverte (awesome-*, dev.to, Reddit) | Faible/unité | Moyen, cumulatif |

**Ordre conseillé pour un lancement** : vidéo prête → page Product Hunt prête → post X « Introducing »
(+ vidéo) → PH le jour J → foulée d'annuaires/communautés → SEO en fond.

---

## 2. Les comptes (créés par l'humain, pilotés par l'IA)

Sépare **trois identités** (ne les mélange pas dans le même navigateur connecté) :

| Compte | Usage | Note |
|---|---|---|
| **X perso** | Ta voix, build-in-public, réponses | Le plus crédible pour engager |
| **X produit dédié** (ex. `@blockforge_ui`) | Annonces produit, changelog | Nouveau compte = montée en charge progressive |
| **Product Hunt** | Page produit + lancement | Souvent le même que le X produit |
| **Google Search Console** | SEO/indexation | ⚠️ la **propriété GSC** peut appartenir à un **autre compte Google** que ton compte de dev — vérifie lequel possède `sc-domain:<domaine>` avant de chercher les données. |

**Rappel opérationnel** : l'IA doit demander **quel navigateur piloter** quand plusieurs sont
connectés, et tu ne gardes connecté **que celui du compte visé** (§0.2).

---

## 3. La vidéo démo — pipeline « screencast du vrai site »

> ⭐ **Version recommandée désormais : la vidéo motion design avec voix off** —
> voir [`09-VIDEO-LANCEMENT.md`](09-VIDEO-LANCEMENT.md). La méthode « screencast » ci-dessous
> reste utile pour de la vraie footage à intégrer dans la vidéo (scène démo).


Approche retenue (après avoir **rejeté le motion abstrait/wireframe** jugé « moche ») : un
**screencast du site LIVE** avec un **curseur animé** et un **son de clic** synchronisé, monté
proprement — « comme un vrai utilisateur qui manipule le produit ».

**Deux rigs isolés à la racine du repo** (chacun ses deps + `tsconfig`, **gitignorés**, jamais
buildés par le framework, exclus du `tsconfig` racine) :

- **`capture/`** — rig **Playwright** :
  - `record.mjs` pilote le site **live** en headless 1920×1080, **injecte un faux curseur**
    (`cursor.js` : flèche + ripple au clic, persistant à travers la navigation via `addInitScript`),
    joue des mouvements/clics/scrolls scriptés, enregistre le **viewport** en webm (sans le chrome du
    navigateur), et logue une **piste de repères** `out/clicks.json` (`{cues:[{t,type}], video}`).
    Fait une **vraie démo builder** (clique des blocs pour les ajouter au canvas — la page se
    construit en direct).
  - `post.mjs` mixe l'audio avec **ffmpeg** : lit-musique + `click.wav` aux temps des repères,
    `loudnorm -15 LUFS`. Réglages via env (`OFFSET` ms d'avance du SFX, `TRIM_START`, volumes…).
- **`motion/`** — montage **Remotion** (`BlockforgeScreencast.tsx`) : importe le screencast,
  ajoute intro/outro (shader + wordmark), **cartons de section** (masquent les flashs de chargement
  de page), légendes animées, **audio calé au frame** (musique + clic à chaque clic).
  **Data-driven** : `capture/gen-cues.mjs` lit `clicks.json` → écrit `motion/src/cues.json`
  (`{trimMs, speed, fps, videoFrames, clicks[], sections[]}`) → **un ré-enregistrement re-synchronise
  tout automatiquement**.

**3 formats** depuis un composant responsive (une compo par ratio) : **16:9** (1920×1080, paysage/site),
**1:1** (1080×1080, feed X), **9:16** (1080×1920, Reels/Shorts).

**Gotchas coûteux (déjà payés, à ne pas refaire) :**
- **Head noir de ~10 s** = cold-start du site → **préchauffe toutes les routes** dans un contexte
  jetable AVANT de créer le contexte d'enregistrement (tombe à ~1 s), puis **trim au frame** (filtre
  `trim`, **pas** `-ss` avant `-i` qui décale l'audio).
- **Rendu Remotion qui crashe** (shader WebGL « Page crashed! ») → flags **`--gl=angle
  --concurrency=2 --timeout=120000`**.
- **Rendu ~8 h / timeout par frame** si `OffthreadVideo` a un **`playbackRate` fractionnaire**
  (seeks fractionnaires lents) → **pré-cuire vitesse+fps dans le mp4** (`setpts=(PTS-STARTPTS)/1.2,fps=30`)
  et jouer 1:1. (~1136 frames ≈ 10-15 min/format.)
- **Polices** : `var(--font-*)` non définie en rendu → fallback serif moche → mets une **stack
  explicite** (`'Geist','Inter',system-ui,'Segoe UI',sans-serif`).

**Audio & copyright** (voir §0.4) : SFX/musique **libres de droits** depuis **Mixkit** (HTML statique,
CDN `assets.mixkit.co`, curl-able). L'assistant **n'entend pas** l'audio rendu → **envoie des extraits
candidats** à l'humain pour qu'il choisisse à l'oreille.

**Livraison** : les HD finales dans `videos/` (gitignoré). Pour partager sur cette connexion, envoie un
**aperçu compressé** (`scale=1366` CRF30 ~1.5 Mo) — les gros fichiers timeout. **Product Hunt veut un
LIEN** (YouTube/Loom), pas un upload mp4 → mets la vidéo en **YouTube « Non répertoriée » (Unlisted)**.

> ⚠️ **Source du montage non versionnée** : `capture/` + `motion/` sont gitignorés → tu **perds le
> montage** en changeant de machine. À décider : versionner la source (sans `node_modules`).

---

## 4. Lancement X / Twitter

**Convention « Introducing »** : les posts de lancement qui **commencent par « Introducing … »**
sont une norme très partagée et performante. Bonus : taper **« introducing »** dans la **recherche X**
est un **hack de veille** pour trouver les nouveaux projets/concurrents.

**Stratégie pour un compte neuf (~0 abonné)** :
- **Reply-first** : apporte de la **valeur en réponse** sous les posts pertinents (pas de « nice! »),
  bien avant de spammer tes propres liens. C'est le levier n°1 quand tu pars de zéro.
- **Build-in-public** : montre le work-in-progress, les coulisses, les chiffres — les gens suivent une
  **histoire**, pas un catalogue.
- **Cadence humaine, montée progressive.** Nouveau compte + publication auto = **flag/ban**. Poste, mais
  **ne commente pas en masse** automatiquement.

**Règle d'automatisation (semi-auto)** : un agent peut **rédiger** les posts dans ta voix (fichier de
personnalité type `SOUL.md`), **tu valides d'un clic**. **Jamais** de boucle de posting/commentaire
non surveillée. Pour **agir** sur X (lire/poster programmatiquement), il faut soit l'**API X** (payante),
soit un **connecteur authentifié** (Composio/MCP) branché à **ton** compte via **ton** OAuth — le
scraping libre de X est mort.

**Ce qu'on a fait au lancement** (modèle) : 1 post « Introducing » (épinglé) + vidéo 16:9, puis une
**power-session reply-first** (1 post build-in-public + ~5 réponses à valeur), chaque item **validé
à la main**.

---

## 5. Product Hunt

Préparer la page **avant** le jour J :
- **Galerie** : plusieurs visuels produit (captures de features nettes) — on a réutilisé les captures
  du pipeline vidéo (`motion/public/*.png`). ⚠️ l'upload de fichiers par l'IA n'accepte souvent que des
  fichiers **dans le répertoire du projet connecté** (pas le scratchpad).
- **Vidéo** : colle le **lien YouTube « Unlisted »** (pas d'upload mp4). Si « Unable to find a YouTube
  video », c'est que la vidéo est **Private** au lieu d'**Unlisted**.
- **Topics** : choisis les bons (ex. *Design Tools*, *Developer Tools*) — vérifie qu'ils **restent
  enregistrés** (l'UI PH peut **revenir en arrière** au save ; l'arbre d'accessibilité peut être périmé →
  **recharge** pour vérifier l'état réel).
- **Makers** : ajoute les bons comptes.
- **Jour J** : programme le lancement quand tu peux mobiliser du soutien (upvotes/commentaires réels).

C'est aussi un **backlink** de qualité vers le site (bon pour le SEO, §6).

---

## 6. SEO on-page + Google Search Console

**On-page (dans le code, mon terrain — pas un agent)** :
- **`canonical`** + **`metadataBase`** corrects, **JSON-LD** (breadcrumb/FAQ) sur les pages catalogue,
  **OG tags** (image OG générée via `next/og`), **sitemap** (200, toutes les URLs), **robots** correct
  (`noindex` seulement sur les pages privées type `/account`, `/login` ; bloque les pages de preview).

**GSC (piloté au navigateur sur ta session)** :
- Un **domaine neuf** met du temps à s'indexer : « Détectée/Explorée, non indexée » = **normal**, pas un
  bug. Ne panique pas sur le ratio indexées/non-indexées.
- **Demander l'indexation** des pages clés (Inspection d'URL → « Demander une indexation ») : accueil,
  catalogue, pricing, templates.
- **Content gaps (méthode la plus rentable)** : GSC → Performances → **export 12 mois** → `Pages.csv` +
  `Queries.csv` → trouver les **requêtes où tu apparais sans page dédiée** → écrire ce contenu → tu ranks
  vite. Une IA peut analyser les CSV.
- **404 « fantômes »** : un token de texte à slash initial (ex. `/invoices`) dans une page peut être
  **extrait comme lien** par Googlebot et crawlé depuis la racine → 404. Fix = concaténer en **un seul
  nœud texte**. Inoffensif SEO mais nettoie le rapport + le budget de crawl.

**Analytics** : **Microsoft Clarity** (gratuit, replay des clics/scrolls) pour voir **où les visiteurs
churnent** ; pose des checkpoints (arrivée, clic CTA, checkout).

---

## 7. Showcase produit sur la home

Un **mur de composants live** (ex. mur incliné 3D « à la Netflix » qui défile, `components/landing/
showcase.tsx`), placé **sous le hero, en « peeking »** → le visiteur **voit le produit immédiatement**
sans scroller. Convertit mieux qu'un hero purement textuel.

---

## 8. Canaux de distribution (backlinks + découverte)

Après le lancement X + Product Hunt, enchaîne les **annuaires/communautés** (chacun = un backlink) :
- **Annuaire officiel de l'écosystème** (ex. la PR `awesome-shadcn` / l'annuaire de registres shadcn —
  déjà mergée, elle **lie le site**).
- **dev.to** (article de lancement / retour d'expérience).
- **Reddit** (r/nextjs, r/webdev…) — cité comme **meilleur canal organique** pour un SaaS, sous-exploité.
- Autres annuaires de ta niche.

---

## 9. Sécurité & garde-fous (récap actionnable)

- **Identifiants** : jamais confiés à l'IA (§0.1). L'humain fait login/OAuth/paiement/CAPTCHA.
- **Un seul navigateur connecté** quand l'IA pilote (§0.2) — sinon connexion instable.
- **Actions sortantes** (poster, publier, inviter, accepter des CGU/OAuth) : **confirmation par action**,
  jamais généralisée. Pas de boucle auto (§0.3).
- **Copyright** : audio/musique **libres de droits** uniquement pour une promo commerciale (§0.4).
- **Secrets exposés** : régénérer sans délai (§0.5).
- **Suppressions** : ne pas supprimer de déploiements/données par réflexe (souvent auto-gérés, ex. Vercel
  Deployment Retention).

---

## 10. Checklist de lancement ✅

**Vidéo**
- [ ] Pipeline `capture/` (record + audio) et `motion/` (montage) installés (rigs isolés, gitignorés).
- [ ] Screencast du **site live** + curseur animé + son de clic ; **vraie démo** d'une feature clé.
- [ ] Flags de rendu OK (`--gl=angle --concurrency=2`), vitesse/fps **pré-cuits** dans le mp4.
- [ ] 3 formats (16:9 / 1:1 / 9:16), audio **libre de droits** validé à l'oreille par l'humain.
- [ ] HD dans `videos/` + **YouTube « Unlisted »** pour le lien Product Hunt.

**Comptes**
- [ ] X perso + X produit dédié + Product Hunt créés (par l'humain).
- [ ] Vérifier **quel compte Google possède la propriété GSC**.
- [ ] Un seul navigateur connecté par session de pilotage.

**Lancement**
- [ ] Page **Product Hunt** prête : galerie (fichiers dans le repo), vidéo (lien Unlisted), topics
      (vérifiés après reload), makers, date programmée.
- [ ] Post X **« Introducing … »** (épinglé) + vidéo 16:9.
- [ ] Power-session **reply-first** (validée item par item).
- [ ] Product Hunt lancé le jour J (mobiliser le soutien).

**SEO / distribution**
- [ ] canonical + JSON-LD + OG + sitemap + robots OK ; **demander l'indexation** des pages clés.
- [ ] **Content gaps** via export GSC 12 mois (`Pages.csv` + `Queries.csv`).
- [ ] Microsoft Clarity branché.
- [ ] Annuaires : awesome-*, dev.to, Reddit + autres de la niche.
- [ ] Showcase produit sur la home (voir le produit dès l'arrivée).
```
