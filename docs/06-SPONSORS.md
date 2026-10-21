# 06 — Sponsors et cartes OSS

Modèle inspiré de lndev : une **carte épinglée** dans la galerie. Pas de paiement en ligne en v1 :
tout se fait par email, puis on ajoute la réservation à la main.

## L'offre

| | |
|---|---|
| Prix | **$40 / 30 jours** (`SPONSOR_PRICE`, `SPONSOR_DAYS` dans `lib/sponsors.ts`) |
| Emplacement | Carte épinglée dans la galerie (home) et sur les pages logo |
| Page publique | https://logoforge.terravidhal.me/sponsors (carte « galaxie » néon bleu/violet) |
| Contact | Bouton « Book a slot by email » → objet « Logoforge sponsorship » |

Emplacement libre → une carte « Your brand here · $40 / 30 days » qui mène à `/sponsors`.

## Sponsors actuels

| Sponsor | Lien (nouvel onglet) | Logo | Jusqu'au |
|---|---|---|---|
| **Blockforge** (produit maison) | https://blockforge.terravidhal.me/?ref=logoforge | `public/sponsors/blockforge-light.svg` + `blockforge-dark.svg` | 2099-12-31 (jusqu'à nouvel ordre) |
| **CVMalin** (produit maison) | https://cvmalin.terravidhal.me/?ref=logoforge | `public/sponsors/cvmalin.svg` (Goupil, copié de `D:\TERRA_F\TECH\cv_genius\src\app\icon.svg`) | 2099-12-31 |

Le `?ref=logoforge` permet de voir dans les statistiques de ces sites les visites venues de Logoforge.
Pour libérer un emplacement : supprimer l'entrée dans `lib/sponsors.ts` (ou avancer `until`).

**Produits maison (depuis le 21/10)** : ils ne sont plus dans `sponsors` mais dans `lib/house-products.json`
(nom, lien `?ref=logoforge`, accroche, logo dans `public/sponsors/`). L'usine du VPS y ajoute seule chaque nouveau SaaS
mis en ligne. Dans la galerie (décision de Vidhal du 21/10 : Logoforge sert à faire connaître tous ses SaaS),
`gallerySponsors()` : **jusqu'à 2 lignes** de cartes (6 sur téléphone, 8, 12, 16 sur grand écran ; `twoRows()` dans
`components/gallery/gallery.tsx` cache ce qui dépasse) — les **sponsors payants en premier**, puis **tous** les produits
maison ; la carte « Your brand here » reste en 3e position **tant que personne n'a payé**. L'ordre des produits maison
change chaque jour (reconstruction de nuit) pour que ceux qui dépassent sur petit écran passent à leur tour.
En bas de l'accueil, la bande **« More from the maker »** (`components/landing/more-from-maker.tsx`) les montre tous,
toujours. Sur les pages logo, `activeSponsors()` répartit payants et produits maison.

## Où les sponsors apparaissent

| Endroit | Détail |
|---|---|
| **Galerie** (home, `#logos`) | **3 emplacements** épinglés en tête **de chaque page** de la galerie (`SPONSOR_SLOTS` dans `components/gallery/gallery.tsx`), seulement sans recherche ni filtre — voir la pagination dans [03-MODIFIER-LE-SITE.md](03-MODIFIER-LE-SITE.md). Aujourd'hui : Blockforge, CVMalin, puis « Your brand here ». |
| **Pages logo** | Une grande carte par page. Le sponsor est choisi par un calcul sur le slug (`sponsorFor()` dans `app/logos/[slug]/page.tsx`) : stable pour une page, réparti sur l'ensemble (467 pages Blockforge / 442 CVMalin). |
| **Menu** | L'entrée « Sponsors » porte une **couronne dorée** qui brille toutes les 5 s (`lf-gold-crown`). |

## Le style « premium » des cartes

Une carte sponsor doit se distinguer d'une case normale sans cacher le logo :

- **Pièce d'or** en haut à gauche : un disque doré avec une couronne (ou un cœur pour OSS) ; **au
  survol elle se déroule** et affiche « SPONSOR » / « OSS » (`SponsorCoin`, classes `lf-gold-coin*`).
- **Flèche ↗** en haut à droite : au survol elle **pivote vers →** et devient dorée (`lf-premium-arrow`).
- **Liseré doré** fin autour de la case + **lueur dorée** venant du haut (`lf-premium`).
- **Reflet** type carte bancaire qui traverse la case toutes les 7 s, et immédiatement au survol.
- Au survol, le logo grossit légèrement (`lf-premium-logo`).
- Le nom du sponsor est affiché sous le logo, puis sa phrase d'accroche.
- Tout est coupé si l'utilisateur a demandé « réduire les animations ».

Captures de référence : `captures/33-*` à `36-*`.

## Deux types de cartes (badges dorés)

| Badge | `badge` | Signification |
|---|---|---|
| 👑 Sponsor | `"sponsored"` | Emplacement payé |
| ♡ OSS | `"oss"` | Une entreprise qui soutient Logoforge via son programme open source (crédits, abonnements) |

Les badges restent **dorés** (décision : en violet on ne les remarquait pas).

## Traiter une réservation

1. Le sponsor écrit (nom, lien, logo, date de début souhaitée).
2. Répondre avec la disponibilité et un lien de paiement (hors site).
3. Une fois payé : déposer son logo dans `public/sponsors/<fichier>.svg` (ou réutiliser un logo
   existant, ex. `/logos/claude/icon.svg`), puis ajouter dans `lib/sponsors.ts` :
   ```ts
   export const sponsors: Sponsor[] = [
     {
       name: "Acme",
       url: "https://acme.dev",
       tagline: "Ship faster.",
       logo: "/sponsors/acme.svg",
       logoDark: "/sponsors/acme-dark.svg", // optionnel
       until: "2026-11-01",                 // dernier jour affiché (inclus)
       badge: "sponsored",
     },
   ];
   ```
4. Commit, push, **`vercel deploy --prod`**.

La carte **disparaît toute seule** après la date `until` : la home et les pages logo sont
régénérées une fois par jour (`revalidate = 86400`), pas besoin de redéployer.

Le lien est en `rel="sponsored noopener"` (règle Google pour les liens payés).

## Carte OSS

Si un programme accepte Logoforge (voir [PROGRAMMES-OPEN-SOURCE.md](PROGRAMMES-OPEN-SOURCE.md)),
on peut l'afficher avec `badge: "oss"`. **Vérifier d'abord** que le programme autorise la mention
publique, et n'afficher **jamais** un programme qui ne nous a pas accepté.

## Fichiers

- `lib/sponsors.ts` — données, prix, `activeSponsors()`
- `components/sponsors/sponsor-card.tsx` — carte premium, pièce d'or (`SponsorCoin`), badge or en pilule (`SponsorBadge`, utilisé sur `/sponsors`)
- `public/sponsors/` — logos des sponsors
- `components/site-header.tsx`, `components/mobile-nav.tsx`, `lib/site.ts` (`crown: true`) — couronne du menu
- `components/sponsors/galaxy-card.tsx` — carte de prix (galaxie qui tourne ; `tone` : `"neon"` ou `"mono"`)
- `app/sponsors/page.tsx` — la page (`CARD_TONE = "neon"`)
- `app/globals.css` — classes `lf-gold-badge`, `lf-premium*`, `lf-gold-coin*`, `lf-gold-crown`, `lf-space-*`, `lf-galaxy*`
