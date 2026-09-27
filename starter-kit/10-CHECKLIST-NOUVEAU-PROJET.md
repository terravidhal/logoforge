# 10 — Checklist nouveau projet (de l'idée au lancement)

> Le fil conducteur. L'IA le suit phase par phase, coche, et ne passe à la suivante que quand
> la précédente est validée par l'utilisateur. Durées indicatives, basées sur Blockforge.
> **Projet en cours : Logoforge** (cases cochées = fait). Phases 3+ remplacées par le découpage v1 validé :
> pipeline logos ✅ → galerie/pages/SEO ✅ → composant+registry+MCP ✅ → générateur ✅ → Afrique/sponsors/légal/README ✅ (v1 terminée le 2026-09-27, reste : publication/déploiement sur demande).

## Phase 0 — Cadrage (30 min)
- [x] Lire `00` à `11` (survol).
- [x] Remplir `01-FICHE-PROJET.md` avec l'utilisateur (toutes les questions d'un coup).
- [x] Choisir le sous-domaine `<projet>.terravidhal.me`.
- [x] Valider le périmètre du **MVP** (3 à 5 fonctionnalités max).

## Phase 1 — Fondations (1 session)
- [x] Initialiser le repo selon `02-STACK.md` (create-next-app, shadcn init, deps).
- [x] Copier `AGENTS.md`/`CLAUDE.md`, `lib/site.ts`, `lib/db/*`, `lib/auth*`, `lib/email*`,
      composants de base, `app/globals.css` depuis Blockforge ; renommer la marque.
- [x] `.gitignore` + `tsconfig.json` exclude (voir `02-STACK.md`).
- [x] Logo : `BrandMark` + `BrandLogo` (recette `03-DESIGN-SYSTEM.md`) ; favicon/apple-icon.
- [x] `npm run dev` OK, `npx tsc --noEmit` OK.
- [ ] Repo GitHub créé (`terravidhal/<projet>`), premier commit.

## Phase 2 — Pages publiques (1–3 sessions)
- [ ] Layout : header (logo, nav, bascule thème, CTA), footer, mobile nav.
- [ ] Home : Hero → preuve visuelle du produit (vraies captures) → sections → Pricing → FAQ.
- [ ] Pages : pricing, docs (multi-pages avec sidebar si besoin), legal (terms, privacy, license), 404, erreurs.
- [ ] SEO dès maintenant (`05-SEO.md`) : metadata, canonical par page, robots, sitemap,
      JSON-LD, OG image.
- [ ] Vérif mobile 390px, contraste, `prefers-reduced-motion`.

## Phase 3 — Le produit (variable)
- [ ] Fonctionnalités MVP de la fiche projet.
- [ ] Schéma DB (`lib/db/schema.ts`) + `db:push` (PGlite en local).
- [ ] Auth magic link + page `/account` (si comptes).
- [ ] Emails : templates de marque + note anti-spam.
- [ ] Test d'intégration de bout en bout (écrire un `docs/TESTING.md` du projet).

## Phase 4 — Mise en ligne (1 session)
- [ ] `06-DEPLOIEMENT.md` : Neon → `db:push` → secrets → Vercel → 1er deploy.
- [ ] `04-DOMAINE-HOSTINGER-VERCEL.md` : CNAME Hostinger → HTTPS vert → URLs finales → redeploy.
- [ ] Vérifications post-déploiement (magic link reçu, robots/sitemap, Rich Results).
- [ ] Search Console : sitemap + demande d'indexation.

## Phase 5 — Paiement (si payant, 1 session)
- [ ] `07-PAIEMENTS-PLAYBOOK.md` : produits Chariow (nom avec « team » pour le plan Team),
      clé API, 2 Pulses webhook, variables `NEXT_PUBLIC_CHECKOUT_URL_*` **avant** le push,
      page `/checkout-help`, réconciliation, alertes.
- [ ] Achat test réel en **mobile money** → licence → login OK → révoquer le test.

## Phase 6 — Lancement (1–2 semaines)
- [ ] Vidéo promo (`09-VIDEO-LANCEMENT.md`) : script → voix → composition → rendu → déclinaisons.
- [ ] Comptes : X produit, Product Hunt (page complète : galerie ≥ 5 images, vidéo YouTube
      non répertoriée + intégrable, 3 topics, maker), Instagram.
- [ ] Post X « Introducing … » + vidéo, épinglé ; repost depuis le compte perso.
- [ ] Product Hunt programmé un **mardi–jeudi** (runbook jour J sur le modèle de
      `docs/PRODUCT-HUNT-JOUR-J.md` de Blockforge : 1er commentaire, timeline, relances).
- [ ] Reddit (un sub à la fois, framing feedback), dev.to, annuaires, awesome-lists.
- [ ] Open source satellite qui renvoie vers le produit (étoiles GitHub + backlink).

## Phase 7 — Après lancement
- [ ] Search Console à J+7 / J+14 : pages indexées, requêtes, content gaps.
- [ ] Microsoft Clarity : où les visiteurs décrochent.
- [ ] Tenir `docs/ETAT-DES-LIEUX.md` du projet à jour (où on en est, ce qui reste).
- [ ] **Remonter dans le kit** toute nouvelle leçon (`11-LECONS-ET-PIEGES.md`).
