# 01 — Fiche projet : LOGOFORGE

> Remplie avec l'utilisateur le 2026-09-26 (validée : réponses par défaut + contact ci-dessous).

## Identité

| Champ | Valeur | Exemple Blockforge |
|---|---|---|
| ⭐ Nom du produit | **Logoforge** (dispo, voir « Vérification du nom ») | Blockforge |
| ⭐ Sous-domaine | `logoforge.terravidhal.me` | `blockforge.terravidhal.me` |
| ⭐ Tagline (≤ 60 car.) | **Brand logos for developers, as shadcn components** | Production-grade shadcn blocks, forged to ship |
| ⭐ Description (≤ 160 car., SEO) | *Free, open-source SVG logos of the tools developers use. Copy SVG or React, install as shadcn components, or build a logo cloud in seconds.* (157) | … |
| ⭐ Pour qui | Devs React/Next qui construisent landing pages, docs, dashboards d'intégrations, sections « Trusted by » | Devs React/Next |
| ⭐ Problème résolu | Trouver un logo SVG propre, à jour, qui marche en clair **et** en sombre, et l'intégrer sans bricolage | Refaire le même hero… |
| Concurrents / références | logos.lndev.me (264★), svgl (6,3k★, **déjà `@svgl` dans l'annuaire shadcn**), thesvg (2,7k★, npm + API + MCP), Simple Icons (25,9k★), gilbarbara/logos (6,8k★) | |
| Ce qui nous différencie | 1. **Un** composant React typé par logo (`variant="color" \| "mono"`, `mode="auto" \| "light" \| "dark"`, `currentColor`, `title` a11y) — svgl livre 2 composants bruts à couleurs figées. 2. **Générateur de logo cloud** (grille / défilement / bento) → code ou `shadcn add`. 3. **Marques africaines**. 4. Une page SEO par logo + MCP. | |

## Offre

| Champ | Valeur |
|---|---|
| ⭐ Gratuit / payant / open source | **Logos + outillage open source (MIT)** dans un dépôt public `terravidhal/logoforge` ; **site privé** `terravidhal/logoforge-site` (il contient des sections premium Blockforge — décision du 2026-09-27). Le site monte le dépôt public en **sous-module Git** `logos-data/` (Vercel le clone nativement car public). Logos : CC0 (sources) + nos ajouts ; marques = propriété de leurs détenteurs |
| Plans et prix | Aucun. Revenus : **emplacements sponsors** 40 $ / 30 jours (v1 = emplacement + formulaire de contact, pas de paiement) |
| Paiement | v2 éventuelle : Chariow (`07-PAIEMENTS-PLAYBOOK.md`) pour les sponsors |
| Compte utilisateur ? | **Non** |
| Base de données ? | **Non** : SVG dans le dépôt + `manifest.json` généré au build |

### Écarts assumés par rapport à `02-STACK.md`

Pas de Neon / PGlite / Drizzle / Better Auth / Resend (site 100 % statique). On garde :
Next 16, React 19, Tailwind v4, shadcn `base-nova`, next-themes, Geist, lucide, cmdk, shiki,
zod, `mcp-handler`. Ajouts : `svgo` (nettoyage SVG au build), éventuellement `fuse.js`/recherche maison.

## Fonctionnalités (MVP d'abord)

| # | Fonctionnalité | MVP ? | Notes |
|---|---|---|---|
| 1 | Galerie : recherche instantanée client, filtres catégories, copie SVG / React en 1 clic, téléchargement | ✅ | Manifeste JSON statique |
| 2 | Page par logo `/logos/<slug>` : variantes, codes, install shadcn, crédits source, JSON-LD | ✅ | Levier SEO n°1, `generateStaticParams` |
| 3 | Registry shadcn `@logoforge/<logo>` (composant typé) | ✅ | Repris de Blockforge, sans token |
| 4 | Générateur de logo cloud (6–12 logos, grille/défilement/bento, clair/sombre, couleur/gris) | ✅ | Code copiable + item registry dynamique |
| 5 | Catégorie « African brands » | ✅ | Kits presse officiels / Wikimedia Commons (PD-textlogo), URL source par logo |
| 6 | Serveur MCP `/mcp` (search_logos, get_logo_svg, get_logo_component, build_logo_cloud) | ✅ | Repris de Blockforge |
| 7 | Emplacements sponsors (carte épinglée) | ✅ (sans paiement) | |
| 8 | Crédits, mention des marques, procédure de retrait (`/legal`) | ✅ | |
| 9 | API JSON publique (`/api/logos.json`) | ✅ (gratuit, c'est le manifeste) | |
| 10 | Paquet npm `logoforge`, soumission d'un logo via PR guidée | v2 | |

## Direction visuelle

| Champ | Valeur |
|---|---|
| Thème par défaut | Sombre |
| Couleur d'accent | **Aucune** (les logos apportent la couleur ; UI monochrome) |
| Idée de logo | **Le logo Blockforge en PLEIN** (validé le 2026-09-27, variante « plus d'air ») : L plein sans séparations + tuile détachée pleine inclinée de −8°. Système de marques sœurs : Blockforge = contour, Logoforge = plein. Géométrie unique dans `lib/brand.ts`. Pistes écartées : grille 2×2 (trop proche de lndev), hexagone (ne raconte rien), accolades/balises (trop « code »), enclume (silhouette humaine en petit + déjà prise par CurseForge) |
| Ton / voix | Direct, technique, « every logo, forged for your stack » |
| Signature visuelle | Grille blueprint + croix de construction ; les logos posés sur la grille comme des pièces |

## Lancement

| Champ | Valeur |
|---|---|
| Compte X produit | Compte dédié (à créer par l'utilisateur) |
| Date Product Hunt visée | Plus tard |
| Script vidéo | Plus tard (Phase 6) |

## Vérification du nom (2026-09-26)

| Où | Résultat |
|---|---|
| npm `logoforge` | ✅ libre (404) |
| npm scope `@logoforge` | Aucun paquet publié (page org non vérifiable, Cloudflare) |
| GitHub `terravidhal/logoforge` | ✅ libre |
| GitHub utilisateur `logoforge` | ⚠️ pris (compte dormant, 0 dépôt, 2021) → pas d'org `github.com/logoforge`, sans gravité |
| Dépôts « LogoForge » | Une dizaine de petits projets (générateurs de logos IA, ≤ 1★) → léger bruit SEO |
| Annuaire shadcn `@logoforge` | ✅ libre (`@svgl` y est déjà) |
| logoforge.co | Domaine mort |

Alternatives si besoin : **Forgemarks** (npm + GitHub libres), **Stackmarks** (npm + GitHub libres), **Sigilforge** (npm libre).

## Décisions validées (2026-09-26)

| Sujet | Décision |
|---|---|
| Volume v1 | Sélection d'environ 800 logos orientés dev, élargissement ensuite |
| Marques africaines v1 | MTN, Orange Money, Wave, Flutterwave, Paystack, M-Pesa, Jumia, Chipper Cash, Moniepoint, Opay, Kuda, Andela, Yoco, Interswitch, Safaricom |
| Sponsors | 2 cartes épinglées en galerie + 1 sur chaque page logo ; « Become a sponsor » → email |
| Contact (retraits + sponsors) | `vidhalelame@gmail.com` (public sur le site) |
| Blockforge | Le générateur renvoie aux blocs Logos ; lien retour depuis Blockforge plus tard, sur demande |
