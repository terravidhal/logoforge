# Logoforge — état des lieux

> **Le tableau de bord du projet** : où on en est, ce qui attend, ce qui reste à faire.
> À mettre à jour à chaque étape (date en haut, cocher, déplacer).
> Dernière mise à jour : **2026-10-03**.
> Détails techniques : [README.md](README.md) (carte de la doc) · historique : [08-JOURNAL.md](08-JOURNAL.md).

## En un coup d'œil

| Domaine | État |
|---|---|
| Produit (site, **971 logos**, builder, docs, registry, MCP, API) | ✅ **En production** — https://logoforge.terravidhal.me |
| Dépôts GitHub | ✅ Public `terravidhal/logoforge` (★ 1) · privé `terravidhal/logoforge-site` |
| Annuaire officiel shadcn | ✅ **Accepté** (PR #12105, 2026-10-02) — `npx shadcn add @logoforge/<logo>` sans configuration |
| SEO technique | ✅ Fait (metadata, canonical, sitemap 1 007 URL, robots, JSON-LD, images OG) |
| Search Console | ⏳ Sitemap envoyé, affiché « Impossible de récupérer » (normal au début, le sitemap est valide) |
| Mesure d'audience | ✅ Vercel Web Analytics actif (Hobby : 50 000 événements/mois, jamais facturé) |
| Vidéo promo | ✅ `videos/logoforge-promo-16x9.mp4` (49 s, 21 Mo) + `logoforge-promo-x.mp4` (9,9 Mo) |
| Campagne | 🟡 Démarrée : backlinks en cours, posts à publier — plan complet dans [CROISSANCE-ETOILES.md](CROISSANCE-ETOILES.md) (objectif 5 000 ⭐, lancement Hacker News) |
| Candidatures OSS | 🟡 **Codex for Open Source envoyée** (2026-10-02) · Vercel OSS fermé (attendre la cohorte) · Claude for OSS plus tard |

Légende : ✅ fait · ⏳ en attente (d'un tiers ou d'un délai) · 🟡 en cours · ⬜ à faire

---

## ⏳ En attente d'une réponse

| Quoi | Lien / où | Ce qu'on attend | Ensuite |
|---|---|---|---|
| PR **awesome-shadcn-ui** (20,6 k ★), section Registries | https://github.com/birobirobiro/awesome-shadcn-ui/pull/643 | Revue du mainteneur. Le check « Vercel : Authorization required » en échec est **normal** (même chose sur les PR déjà fusionnées #634, #635) | Si demande de modif : fork `D:\TERRA_F\TECH\oss-prs\awesome-shadcn-ui`, branche `add-logoforge`, commit signé, push |
| PR **awesome-remote-mcp-servers** (Art & Design) | https://github.com/punkpeye/awesome-remote-mcp-servers/pull/1034 — dépôt étoilé (obligatoire), CI ✅ (`endpoint-ok`, `has-connector`) | Revue du mainteneur | Fork `D:\TERRA_F\TECH\oss-prs\awesome-remote-mcp-servers`, branche `add-logoforge` |
| **Lancement Hacker News (« Show HN »)** | Compte HN `terravidhal` créé le **2026-10-03** (karma 1, nom « vert » de nouveau compte) | Laisser vieillir le compte **2–3 semaines** en participant sincèrement (lire, voter, commenter) ; aucun lien vers nos projets avant le jour J | **Lancement visé : mardi 20 ou mercredi 21 octobre 2026, vers 14 h 30 (Paris)**, coordonné avec Reddit / X / LinkedIn / Product Hunt — voir [CROISSANCE-ETOILES.md](CROISSANCE-ETOILES.md). Textes de lancement : **à préparer plus tard** (pas encore) |
| **Codex for Open Source** (OpenAI) | Formulaire https://openai.com/form/codex-for-oss/ — envoyé le 2026-10-02 (réponses gardées dans [PROGRAMMES-OPEN-SOURCE.md](PROGRAMMES-OPEN-SOURCE.md#codex--réponses-envoyées)) | Email d'OpenAI **seulement si retenu** (examen au fil de l'eau) | Si accepté : lire leurs conditions → si la mention publique est autorisée, ajouter la carte ♡ OSS dans `lib/sponsors.ts` (`badge: "oss"`) |
| **Search Console** — sitemap | Propriété `terravidhal.me` ou `https://logoforge.terravidhal.me/` → Sitemaps | Passage à « Opération effectuée » (quelques heures à 2 jours) | Si toujours en erreur après 48 h : « Tester l'URL en direct » sur le sitemap, puis supprimer / renvoyer |

## 🟡 Campagne de lancement

### Fait
- [x] Vidéo motion design + voix off (rig `motion/`, recette `starter-kit/09-VIDEO-LANCEMENT.md`)
- [x] Post LinkedIn « Introducing Logoforge » rédigé (texte dans la conversation du 2026-09-30 ; vidéo à joindre)
- [x] Backlink **Blockforge** → Logoforge : pied de page de toutes les pages + page `/blocks/logos` (commit `74216bd`, en production)
- [x] Backlink **ui.shadcn.com** (annuaire officiel)
- [x] **README du dépôt public refait** (2026-10-03) : logo, commande, badges, capture, GIF du builder, appels ⭐ ; **15 topics GitHub** ajoutés ; description « 971 brand logos… »
- [ ] **Image de partage du dépôt** à déposer par Vidhal : `captures/github-social-preview.png` (1280×640) → github.com/terravidhal/logoforge/settings → *Social preview*
- [x] PR awesome-shadcn-ui ouverte (#643)
- [x] Fiche **Glama** approuvée (note A) et **revendiquée** (« Ownership verified », fichier `public/.well-known/glama.json` à garder) + PR **awesome-remote-mcp-servers** ouverte (#1034)

### À faire — prochaines étapes proposées
| # | Action | Qui | Notes |
|---|---|---|---|
| 1 | **Publier le post LinkedIn** + vidéo `logoforge-promo-16x9.mp4` en pièce jointe | toi | Lien GitHub éventuellement en 1er commentaire |
| 2 | Lien Logoforge sur **CV Malin** (`D:\TERRA_F\TECH\cv_genius`) | moi, avec ton accord | Même principe que Blockforge |
| 3 | **Post X** « Introducing… » + vidéo `logoforge-promo-x.mp4`, épinglé | moi (texte) / toi (publication) | Compte X produit à créer si souhaité |
| 4 | **Product Hunt** : page complète (≥ 5 images, vidéo YouTube « Non répertorié », tagline, 1er commentaire), lancement mardi–jeudi | moi (textes, visuels) / toi (compte, publication) | Runbook : `starter-kit/08-PROMOTION-PLAYBOOK.md` |
| 5 | **Article dev.to / Hashnode** : « How I built a 909-logo shadcn registry with African brands » | moi (rédaction) / toi (publication) | |
| 6 | **Reddit** : r/reactjs, r/nextjs, r/webdev, r/shadcn — un sub à la fois, en demandant des retours | moi (textes) / toi | Respecter les règles d'autopromotion de chaque sub |
| 7 | PR **awesome-svg** (willianjusten, 4,7 k ★) | moi, avec ton accord | Ensuite, plus tard : awesome-react, awesome-nextjs (plus sélectives) |
| 9 | **Bing Webmaster Tools** : importer depuis Search Console | toi | 1 clic ; alimente aussi DuckDuckGo et ChatGPT Search |

## ⬜ Autres sujets ouverts

| Sujet | Détail | Qui |
|---|---|---|
| **Candidatures OSS restantes** | Vercel OSS : surveiller la réouverture (cohortes trimestrielles) · Claude for OSS : quand le projet aura des contributeurs externes — voir [PROGRAMMES-OPEN-SOURCE.md](PROGRAMMES-OPEN-SOURCE.md). Les réponses Codex sont réutilisables | moi (dossier) / toi (envoi) |
| **Jeton Hostinger** | Passé par le chat → à révoquer et renouveler dans hPanel, puis mettre à jour `~/.hostinger.yaml` | toi |
| **Wave, Jumia, Safaricom** | En attente d'un SVG officiel (jamais de PNG vectorisé) | — |
| **Search Console J+7 / J+14** | Pages indexées, pages exclues et pourquoi, premières requêtes | ensemble |
| **Vue / Svelte** (v2) | Générer des composants `.vue` / `.svelte` + registries shadcn-vue / shadcn-svelte | à décider |
| **Microsoft Clarity** | Cartes de chaleur / sessions (prévu par le starter-kit) — optionnel, Vercel Analytics suffit au début | à décider |
| **Logos — lot 2** (grand public, ~40 en CC0) | Stores & plateformes (App Store, Google Play, Steam…), médias (Netflix, Apple Music, SoundCloud…), Google (Maps, Sheets…), services (Airbnb, Uber, eBay…), crypto (Binance, Tether…) — inventaire complet fait le 2026-10-03 | à décider |
| **Logos — ajouts manuels** (pas de source CC0) | Cohere, Groq, Mastra, LlamaIndex, Canva, Cal.com, Inngest, Trigger.dev, Motion, Remotion, Recharts… — via logo officiel + `source.json`. ⚠️ Éviter Microsoft (retirés de Simple Icons à leur demande) et les logos non CC0 (Kafka, Keycloak, GIMP…) | au fil de l'eau |
| **Serveur de dev local** | Bloqué par l'erreur Windows `0xc0000142` tant que le PC n'a pas redémarré | toi (redémarrage) |

---

## Repères rapides

| Quoi | Où |
|---|---|
| Site | https://logoforge.terravidhal.me |
| Code du site (privé) | `D:\TERRA_F\TECH\sass_logo` → github.com/terravidhal/logoforge-site |
| Logos (public) | `D:\TERRA_F\TECH\sass_logo\logos-data` → github.com/terravidhal/logoforge |
| Forks pour les PR externes | `D:\TERRA_F\TECH\oss-prs\` (awesome-shadcn-ui) · `D:\TERRA_F\TECH\ssass_avc_fable\ui` (shadcn) |
| Vidéos | `D:\TERRA_F\TECH\sass_logo\videos\` (jamais commitées) |
| Rig vidéo | `D:\TERRA_F\TECH\sass_logo\motion\` (`python gen_vo.py`, puis rendu Remotion) |
| Mise en production | `vercel deploy --prod` (pas d'auto-déploiement depuis `main`) — [04-DEPLOIEMENT.md](04-DEPLOIEMENT.md) |
| Comptes, CLI, jetons | [07-COMPTES-ET-OUTILS.md](07-COMPTES-ET-OUTILS.md) |
