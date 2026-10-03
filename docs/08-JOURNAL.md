# 08 — Journal du projet

## Chronologie

| Date | Étape |
|---|---|
| 2026-09 | Phases 1 → 6 du starter-kit : fiche projet, identité (logo Blockforge « plein »), landing avec blocs premium Blockforge, pipeline des logos (909 logos, 11 additions), galerie, pages logo, builder de logo cloud (grid/marquee/bento, drag and drop), docs, registry, MCP, API, SEO, sponsors |
| 2026-09-27 | Code de conduite (Contributor Covenant 2.1), carte de prix « galaxie néon », badges dorés conservés, recherche des programmes OSS |
| 2026-09-27 | Vercel CLI connecté ; GitHub CLI installé et connecté |
| 2026-09-27 | Publication GitHub : `terravidhal/logoforge` (public, CI verte) et `terravidhal/logoforge-site` (privé), `logos-data` en sous-module |
| 2026-09-30 | Projet Vercel `logoforge-site` créé et relié à GitHub ; `vercel.json` (pas de prod auto) et `.vercelignore` |
| 2026-09-30 | Production déployée ; domaine `logoforge.terravidhal.me` ajouté ; CNAME créé chez Hostinger via la CLI ; 19 routes vérifiées |
| 2026-09-30 | Commits réécrits sans mention de Claude (force push, toujours signés) |
| 2026-09-30 | PR annuaire shadcn ouverte : https://github.com/shadcn-ui/ui/pull/12065 + commentaire à @shadcn |
| 2026-09-30 | Documentation interne `docs/` |
| 2026-09-30 | Sponsors Blockforge et CVMalin ; cartes « premium » (pièce d'or, flèche, liseré, reflet) ; 3 emplacements ; mode sombre strict ; mis en production |
| 2026-09-30 | Couronne dorée sur « Sponsors » dans le menu |
| 2026-09-30 | Composants compatibles Tailwind v3 et v4 (dark mode) ; doc React enrichie |
| 2026-09-30 | Coloration syntaxique de tous les blocs de code (`lib/highlight.ts`) |
| 2026-09-30 | Galerie paginée (96 cases par page, 10 pages) ; boutons Précédent / Suivant dans la doc |
| 2026-09-30 | Vidéo promo motion design 49 s (`videos/`, rig `motion/`) ; post LinkedIn rédigé |
| 2026-10-02 | **`@logoforge` accepté dans l'annuaire officiel shadcn** (PR #12105) ; site, README et MCP mis à jour (plus de configuration) |
| 2026-10-02 | Vercel Web Analytics ajouté (`@vercel/analytics`, composant `<Analytics />` dans `app/layout.tsx`) et activé |
| 2026-10-02 | Sitemap envoyé à Search Console ; fiche Glama soumise (en revue) |
| 2026-10-02 | PR awesome-shadcn-ui ouverte : https://github.com/birobirobiro/awesome-shadcn-ui/pull/643 |
| 2026-10-02 | Backlinks Blockforge → Logoforge (pied de page + `/blocks/logos`), en production |
| 2026-10-02 | Candidature **Codex for Open Source** envoyée (réponses dans `PROGRAMMES-OPEN-SOURCE.md`) |
| 2026-10-03 | Connecteur **Glama** approuvé (`me.terravidhal.logoforge/logoforge`, note A) ; PR awesome-remote-mcp-servers ouverte : https://github.com/punkpeye/awesome-remote-mcp-servers/pull/1034 |
| 2026-10-03 | Fiche Glama **revendiquée** (« Ownership verified ») via `/.well-known/glama.json` |
| 2026-10-03 | **Lot 1 : +61 logos (909 → 970)**, nouvelle catégorie **Learning** (Coursera, Udemy, Khan Academy, LeetCode…), IA (OpenRouter, Kimi, Suno, LM Studio), dev, CMS, business ; option `darkContrast` par logo (Elastic, Codecademy) |
| 2026-10-03 | **Coding Dojo** (ajout manuel, torii extrait du SVG officiel) → 971 logos ; page **Catégories** dans le menu (recherche + pagination) ; recherche dans chaque catégorie ; filtres de la galerie sur plusieurs lignes ; étoile flottante sur « Star on GitHub » ; rappel « ★ Star » après une copie ; doc `CROISSANCE-ETOILES.md` |
| 2026-10-03 | Loader de logos (marque Logoforge, apparaît après 250 ms, logos visibles même sans JS) ; cases du hero qui s'illuminent seules ; description MCP `get_logo_svg` enrichie |

## Décisions à retenir

- **Site privé, logos publics** : le site contient des composants premium Blockforge.
- **Sources CC0 uniquement** pour les sets ; additions à la main avec `source.json` ; jamais de PNG vectorisé.
- **Retrait d'un logo sous 72 h** sur demande de la marque.
- **Logo** : le logo de Blockforge en version pleine (Blockforge = contour, Logoforge = plein).
- **Sponsors** : $40 / 30 jours, carte épinglée ; carte de prix galaxie néon (a) ; badges or ;
  Blockforge et CVMalin affichés en sponsors maison ; une case reste toujours à vendre.
- **Thème** : sombre par défaut, sans suivre le thème du système (`enableSystem={false}`).
- **Pas de production automatique** tant que `vercel.json` est là.
- **Aucune mention de Claude** dans les commits et PR.

## En attente

> La liste à jour est dans **[ETAT-DES-LIEUX.md](ETAT-DES-LIEUX.md)**.

- [x] ~~Réponse de shadcn sur la PR #12065~~ → accepté via #12105 (2026-10-02).
- [x] ~~Activer Web Analytics dans le tableau de bord Vercel~~ (fait le 2026-10-02).
- [ ] Renouveler le jeton API Hostinger.
- [x] ~~Google Search Console : soumettre le sitemap~~ (envoyé le 2026-10-02, lecture en attente).
- [ ] Wave, Jumia, Safaricom : attendre un SVG officiel.
- [ ] Candidatures OSS : Codex for Open Source (maintenant), Vercel OSS (prochaine cohorte), Claude for OSS (plus tard).
- [ ] Promotion : compte X, annonce (voir `starter-kit/08-PROMOTION-PLAYBOOK.md`).

## Identifiants utiles

| Quoi | Valeur |
|---|---|
| Commit public actuel (pointé par le sous-module) | `062b528` |
| Commits privés | `44a0ec8` (site), `dab18e4` (config Vercel) |
| ID projet Vercel | `prj_4vUfq5Avy5uG2B1EF2TNwk2tEBlC` |
| ID domaine Hostinger | `32923532` |
