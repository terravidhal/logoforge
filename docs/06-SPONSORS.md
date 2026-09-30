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
- `components/sponsors/sponsor-card.tsx` — carte + badges or
- `components/sponsors/galaxy-card.tsx` — carte de prix (galaxie qui tourne ; `tone` : `"neon"` ou `"mono"`)
- `app/sponsors/page.tsx` — la page (`CARD_TONE = "neon"`)
- `app/globals.css` — classes `lf-gold-badge`, `lf-space-*`, `lf-galaxy*`
