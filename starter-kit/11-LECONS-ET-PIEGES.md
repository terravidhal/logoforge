# 11 — Leçons et pièges (payés une fois, à ne jamais repayer)

> Chaque ligne = un problème réellement rencontré sur Blockforge, sa cause et la parade.
> À relire avant chaque phase. **Ajouter ici toute nouvelle leçon.**

## Code / Next.js

| Piège | Parade |
|---|---|
| Next.js 16 modifié : APIs différentes de celles apprises | Lire `node_modules/next/dist/docs/` avant de coder (règle `AGENTS.md`) |
| Variable d'env vide `""` prise pour une vraie valeur (`??` ne l'ignore pas) | Helper `firstUrl()` qui ignore les chaînes vides |
| `BETTER_AUTH_SECRET` manquant fait planter `next build` | Ne lever l'erreur que hors `NEXT_PHASE === "phase-production-build"` |
| PGlite casse une fois bundlé ; chemins relatifs cassés sous Windows | `serverExternalPackages: ["@electric-sql/pglite"]` + chemin absolu |
| Classe CSS `.shimmer` → texte invisible (conflit avec un utilitaire global) | Ne jamais réutiliser ce nom ; composant `<ShimmerBorder>` |
| Fragments de texte « `/chemin` » crawlés comme liens → 404 fantômes | Afficher les chemins en un seul nœud texte |
| Serveur de dev instable (« Jest worker exceeding retry limit ») | Un seul `npm run dev`, tuer :3000/:3001, supprimer `.next/` |
| Imports circulaires entre modules métier | Sens unique (ex. `team.ts` importe `licenses.ts`, jamais l'inverse) |
| Oublier de rendre un « gate » compatible avec une nouvelle règle d'accès | Helpers d'accès centralisés (`hasAccess`, `resolveAccessToken`) utilisés **partout** |
| Images de blocs cassées chez le client (chemins relatifs) | URLs absolues basées sur `siteUrl` |
| `useSearchParams` rend tout l'arbre client-only jusqu'au `<Suspense>` → galerie absente du HTML (SEO) | Lire la query avec `useSyncExternalStore` (snapshot serveur vide) + `history.replaceState` : page SSR, URL partageable (Logoforge `lib/use-url-state.ts`) |
| Satori (`next/og`) : « Expected <div> to have display: flex » avec `{nom} logo` | Deux nœuds texte = deux enfants : une seule chaîne `{`${nom} logo`}` |
| Des centaines d'images OG au build → une requête Google Fonts par image | Charger Geist une fois (ASCII complet) et mettre la promesse en cache (`geistAscii`) |
| Grille `gap-px` sur fond de bordure : cases vides grises en fin de liste | Bordure par cellule + `-mr-px -mb-px` dans un conteneur `overflow-hidden` |
| Premier écran d'un catalogue trié A→Z (1Password, Adobe, 17 services AWS) | Ordre éditorial « featured » d'abord, puis alphabétique |
| Next ≥ 15 : les route handlers `GET` sont **dynamiques par défaut** (registry, API = fonctions payantes) | `generateStaticParams` sur les routes à paramètre, `export const dynamic = "force-static"` sur les index |
| `tsc` échoue sur `.next/types` vs `.next/dev/types` après ajout d'un layout (types générés contradictoires) | Relancer `next build` (régénère `.next/types`) ; ce n'est pas un bug du code |
| Turbopack : « file pattern matches 11636 files » sur un `readFile` à chemin dynamique | Normal si voulu (serveur MCP) : le déclarer explicitement via `outputFileTracingIncludes` |
| Composants générés en masse : SVG → JSX à la main = attributs cassés (`stroke-width`, `style`, `xlink:href`) | **SVGR** (`@svgr/core` + template personnalisé) au moment de la génération ; suffixer les ids par variante |
| Bascule clair/sombre d'un composant livré aux utilisateurs | `dark:hidden` / `not-dark:hidden` (variantes, elles battent un `block` utilisateur) + prop `mode` pour les projets sans Tailwind |
| `tsx` ignore `jsx: react-jsx` pour un test rapide (« React is not defined ») | `esbuild --bundle --jsx=automatic` puis `node` |
| Item shadcn dynamique dont les dépendances pointent vers `siteUrl` (port/env faux en local, previews Vercel) | Construire les URL de `registryDependencies` depuis l'**origine de la requête** (`new URL(request.url).origin`) |
| Aperçu clair dans une page sombre : la classe `.dark` du `<html>` s'applique encore | Portée CSS qui redéfinit les tokens (`.lf-scope-light`) + choix explicite des fichiers (pas de `dark:` dans l'aperçu) |
| Code généré (section React) : un logo sans version mono, un titre contenant `{` ou `<` | Générer du JSX **par élément** (types propres à chaque composant) et échapper le texte ; compiler toutes les combinaisons avec `tsc` |
| État d'URL : `if (value)` supprime un paramètre vide volontaire (titre vide) | Seul `null` supprime ; `""` est une vraie valeur |
| Logos noirs invisibles dans une liste sur fond sombre | Toujours passer par le composant d'image « theme-aware », jamais `icon.svg` en dur |
| Bouton « Retour » = `history.back()` naïf : sort du site si on arrive depuis Google | **Retour intelligent** : `router.back()` s'il y a eu une navigation interne, sinon la page parente (`BackButton` + `NavigationTracker`) |
| Compteur de pages vues à 2 dès la 1ʳᵉ page en dev (StrictMode double les effets) → mauvais « retour » | Ne compter que les **changements** de `pathname` |
| Retour vers une liste paginée au défilement : on retombe sur les 96 premiers éléments | Mémoriser `{nombre affiché, scrollY}` au clic (sessionStorage), ne rejouer **que sur un vrai retour** (`popstate`), effacer dès lecture, expiration 10 min |
| Fil d'Ariane en `<a>` : rechargement complet, historique interne perdu | `Link` de Next partout pour la navigation interne |
| Réordonner une sélection (builder) | Glisser-déposer natif HTML5 (comme Blockforge) + ligne-repère d'insertion + flèches conservées (clavier, tactile) ; tester avec des `DragEvent` synthétiques + `DataTransfer` |
| Chrome piloté : fenêtre cachée → `IntersectionObserver` et `requestAnimationFrame` suspendus | `resize_window` avant un test qui dépend du défilement ou des animations |
| Sourcer un logo absent des sets libres | 1) Wikimedia Commons (API, licence par fichier, préférer « public domain ») 2) site officiel (SVG en `<img>` ou **inline dans l'en-tête**) ; enregistrer page + fichier + licence + date |
| SVG « CC0 » converti depuis un agrégateur (seeklogo…) : coordonnées à 8 décimales = tracé automatique d'un PNG | Refuser : approximation, pas le vecteur officiel. **Ne jamais vectoriser un PNG** ; le logo attend |
| Logo officiel en `currentColor` + classes CSS du site d'origine → pas de variante sombre, markup pollué | `standaloneColorSvg` : `currentColor` → noir dans les fichiers couleur, retrait des `class`/`data-*` (si pas de `<style>`) |
| Section inversée (fond clair sur site sombre) : la bascule `dark:` affiche le mauvais fichier | Inverser la logique dans cette section (fichier sombre quand la page est claire) |
| Planche de revue maison qui renomme les ids avec une regex trop large → couleurs cassées, faux défaut | Revue avec des `<img>` (fichiers intacts), jamais en réécrivant le SVG |
| Emplacement sponsor sur des pages statiques : un sponsor expiré reste affiché | `export const revalidate = 86400` (ISR) + date `until` dans les données |
| Texte marketing qui promet ce qui n'existe pas (mention X, audience chiffrée) | N'écrire que ce qui est vrai aujourd'hui ; tout engagement public se valide avec l'utilisateur |
| `create-next-app` refuse un nom commençant par `_` et un dossier non vide | Générer dans un sous-dossier nommé comme le projet, puis tout remonter à la racine (`mv`, instantané sur le même disque) |
| `eslint-config-next` ≥ 16.3 : `react-hooks/set-state-in-effect` casse le motif `useEffect(() => setMounted(true), [])` hérité de Blockforge | Hook `lib/use-mounted.ts` basé sur `useSyncExternalStore` (Logoforge) |
| Bascule de thème : `startViewTransition` sur un onglet caché → `InvalidStateError` non intercepté (bulle « 1 Issue ») | Sauter la transition si `document.hidden` + `.catch()` sur `ready` et `finished` (Logoforge, `theme-toggle.tsx`) |
| Image OG modifiée mais le dev server renvoie l'ancienne (route statique en cache) | Ajouter `?v=N` à l'URL pour forcer le rendu |
| Titre OG pas en gras : `ImageResponse` n'a pas Geist | `lib/og-font.ts` (`geistFonts`) → `fonts` dans les options |
| Route handler d'aperçu (`app/<nom>/route.tsx`) qui renvoie l'ancienne image en dev | `export const dynamic = "force-dynamic"` sur la route temporaire |
| Titre animé mot par mot : les espaces disparaissent (« Everylogoyour ») | L'espace doit être **hors** du `<span>` `inline-block` de chaque mot |
| Colonne de grille qui déborde (texte coupé à droite en mobile) à cause d'une commande `truncate` | `min-w-0` sur l'enfant de la grille / du flex |
| `overflow-hidden` sur une carte → les croix de construction (`-8.5px`) sont rognées | Pas d'`overflow-hidden` sur un conteneur qui porte des `<Cross>` |
| Logo trop proche d'un concurrent (grille 2×2 = logo de lndev) | Vérifier le favicon des concurrents **avant** de dessiner ; comparer 3–4 concepts rendus côte à côte (route `next/og` temporaire) |
| Simple Icons : ~220 icônes ont leur propre licence (CC-BY, GPL, NC… ex. Vue, Rust, Angular, Git) | Ne garder que les icônes **sans** champ `license` (ou CC0) |

## Produit open source satellite

| Piège | Parade |
|---|---|
| Site open source construit avec les blocs **premium** de Blockforge → le code payant devient copiable gratuitement | Ouvrir **les données/l'outil** (dépôt public MIT) et garder **le site** privé ; le site monte le dépôt public en sous-module Git (Vercel ne clone que les sous-modules **publics**). Footer « Landing built with Blockforge » = vitrine + backlink |

## Pipeline d'assets SVG (Logoforge)

| Piège | Parade |
|---|---|
| Variante sombre auto : logo « en réserve » (forme noire + détail blanc : Next.js, Notion, Deno) → disque blanc | **Permuter** noir↔blanc quand le logo contient du noir neutre ET du blanc |
| Recolorer un SVG casse les `<mask>` (le blanc d'un masque = « visible ») → logo invisible | Ne jamais toucher aux couleurs **dans** `<mask>…</mask>` ni les compter comme couleurs du logo |
| Couleur foncée (texte brun/marine) « éclaircie » → teinte boueuse | Très sombre (L < 0.2) ou gris (S < 0.25) → **blanc** ; sinon éclaircir en gardant la teinte jusqu'au contraste 3:1 |
| Logo entièrement clair (lime, blanc) invisible sur fond blanc | Variante « clair » assombrie (même teinte), l'originale sert en sombre |
| Mono dérivé d'un logo couleur à formes superposées (JS, PHP, Deno) → aplat | Pas de mono plutôt qu'un mono faux (`skipMono` + raison) |
| Sources en désaccord (gilbarbara = ancien logo Redis d'avant 2024) | Planche de revue visuelle (clair/sombre/mono) à **chaque** import ; `overrides.json` avec une raison par correction |
| Script qui régénère un dossier pendant que le terminal est dedans → EBUSY (Windows) | Lancer depuis la racine, jamais depuis le dossier généré |
| Mono dérivé d'un logo « badge » (symbole sur fond carré/rond : Adobe, AWS, Emacs) → aplat | **Mono en réserve** : le fond en `currentColor`, le symbole découpé via `<mask>` ; le fond est détecté en mesurant dans **Chrome headless** (`--dump-dom` + canvas) la couverture ET la compacité de la 1ʳᵉ forme |
| Remplacer « dégradé → blanc » puis « couleurs → masque » : le blanc écrit redevient un trou | Toujours faire la passe des couleurs **avant** d'écrire de nouvelles couleurs (même piège que la permutation sombre) |
| Regex dans un gabarit JS écrit par Python : `\d` devient `d` → mesures silencieusement `null` | Afficher les mesures brutes (`DEBUG=slug`) avant de conclure qu'un seuil est mauvais |
| Correspondance de noms entre sources trop large (VS Code → VSCodium, Claude Code → Claude) | Table explicite + vérification visuelle ; en cas de doute, pas de correspondance |
| Catalogue sans catégories (gilbarbara, Simple Icons) | Sélection catégorisée à la main dans un fichier texte `catégorie | noms`, transformée en `curation.json` par script |

## Déploiement / Vercel / DNS

| Piège | Parade |
|---|---|
| `NEXT_PUBLIC_*` modifiée mais rien ne change | Figée au build → **redéployer** ; l'ajouter **avant** de pousser le code |
| Magic links en spam | Domaine Resend vérifié + `AUTH_EMAIL_FROM` + note anti-spam |
| CNAME saisi avec le domaine complet | Champ Nom = seulement le sous-domaine |
| Cron Vercel Hobby 1×/jour trop lent | Actions à la demande (self-service) plutôt que cron |
| `git add -A` embarque un dossier de 146 Mo (`ui/`) | Ajouter les fichiers nommément ; tenir le `.gitignore` à jour |
| Machine/disque lent : rendus et builds locaux très longs | Vérifier sur une preview Vercel ; rendus vidéo en arrière-plan |

## Paiement (détails dans `07-PAIEMENTS-PLAYBOOK.md`)

| Piège | Parade |
|---|---|
| Carte débitée mais vente « Abandonnée » chez Chariow | Alertes échec/abandon + réconciliation + ne jamais faire repayer |
| Plan détecté par le **nom** du produit | Le produit Team doit contenir « team » ; ne pas publier de produit test bon marché |
| Chariow refuse 2 webhooks avec la même URL | Ajouter `?src=alerts` au second |
| Pas de redirection après achat chez Chariow | Page `/checkout-help` qui prépare + retour via `/login` |
| Carte lente et capricieuse | Tester d'abord en **mobile money** (instantané) |

## Navigateur piloté (extension Claude in Chrome)

| Piège | Parade |
|---|---|
| Deux Chrome connectés → la connexion saute, actions sur le mauvais compte | **Un seul** Chrome connecté pendant le pilotage |
| « Couldn't determine which page » / « Cannot take screenshot with 0 width » | La fenêtre du groupe d'onglets de Claude est **réduite** : la ré-afficher (elle peut être cachée derrière) ; `javascript_tool` permet de vérifier (`innerWidth`, `visibilityState`) |
| Capture qui expire (« Page.captureScreenshot timed out ») alors que la page répond ; `document.visibilityState === "hidden"` | Fenêtre cachée/réduite : un `resize_window` la réveille (temporairement). Pour tester 390px, une `<iframe>` de 390px injectée en JS + mesure de `scrollWidth` |
| Captures Chrome piloté toujours instables (fenêtre qui se recache) | **Chrome headless** en CLI : `chrome --headless=new --window-size=1400,4700 --virtual-time-budget=4000 --screenshot=out.png URL` (pleine page, fiable). Mobile : la fenêtre headless a une largeur mini ~500px → capturer une page wrapper avec `<iframe>` de 390px (chemin via `cygpath -m`). Thème clair : wrapper temporaire dans `public/` (même origine) qui fait `localStorage.theme="light"`, supprimé après |
| Captures qui expirent sur certains sites (Product Hunt) | Lire la page en texte (`get_page_text`, `read_page`, `find`) |
| Un clic sur « Choisir un fichier » ouvre la fenêtre système (bloquante) | Ne jamais cliquer : `file_upload` sur l'`input[type=file]` (le trouver via `read_page` filtre `all`) |
| Upload attaché à un input qui n'accepte que les images | Vérifier l'attribut `accept` en JS ; transférer le fichier vers l'input `video/mp4` avec un `DataTransfer` + événement `change` |
| Instagram web cale sur les vidéos injectées | Publier les vidéos IG **depuis le mobile** |
| Reddit bloqué pour l'outil | Préparer le post, l'utilisateur le publie |
| Formulaires qui « reviennent en arrière » après sauvegarde (Product Hunt, Chariow) | **Recharger** pour vérifier l'état réel ; sur Chariow chaque onglet a son propre « Enregistrer » |
| Limite `file_upload` 10 Mo | Compresser (ffmpeg 2 passes) sous 10 Mo |

## Marketing / lancement

| Piège | Parade |
|---|---|
| « Unable to find a YouTube video » sur Product Hunt | Vidéo **Non répertoriée** (pas Privée) **et** intégration autorisée dans YouTube Studio |
| Lancement PH un week-end | Programmer mardi–jeudi ; c'est réversible (« not locked in ») |
| Poster/commenter en boucle automatique sur X | Interdit (ban) : l'IA rédige, l'humain valide chaque action |
| Même post copié sur plusieurs subreddits | Un sub à la fois, framing feedback |
| Musique copyrightée dans une promo | Uniquement libre de droits (Mixkit) ou licenciée |
| L'IA ne peut pas écouter l'audio | Toujours faire valider voix et musique par l'utilisateur |
| Lien du site non cliquable dans la bio Instagram web | Le champ « Site web » ne se modifie que depuis l'app mobile |

## Vidéo (détails dans `09-VIDEO-LANCEMENT.md`)

| Piège | Parade |
|---|---|
| Rendu Remotion qui crashe (« Page crashed ») | `--gl=angle` |
| Timeouts navigateur pendant le rendu | `--concurrency=2` + `subsets: ["latin"]` sur les polices |
| Rendus de plusieurs heures | Jamais de `playbackRate` fractionnaire ; pré-accélérer avec ffmpeg |
| Mots techniques mal prononcés par la voix | Tester des graphies (`Shad-C-N`), regarder la durée du jeton |
| Police de repli avec empattements dans le rendu | Charger Geist explicitement (`@remotion/google-fonts`) |
| Tête noire au début d'un screencast | Préchauffer les routes avant d'enregistrer, rogner au frame près |

## Loader d'images : ne jamais cacher par défaut, et mesurer la taille (Logoforge, 2026-10-03)

- **Ne jamais rendre une image cachée côté serveur en comptant sur le JS pour la révéler** : si un
  bundle JS échoue (réseau coupé puis rétabli, bloqueur), la page reste vide. Le HTML serveur affiche
  l'image ; le JS ne cache *que* ce qui est encore en téléchargement (`!img.complete` au montage).
- **Un SVG avec `viewBox` mais sans `width`/`height` n'a pas de taille propre** : enveloppé dans un
  `span inline-flex` sans taille, il s'affiche en **0 × 0**. Envelopper avec `display: contents`, ou
  dimensionner le conteneur.
- **Tester une image = mesurer `getBoundingClientRect()`**, pas seulement `complete` et l'opacité :
  « chargée » ne veut pas dire « visible ».

