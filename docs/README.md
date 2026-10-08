# Logoforge — carte du projet

> Point d'entrée de la documentation interne. Tout ce dossier `docs/` vit dans le dépôt
> **privé** et n'est jamais envoyé à Vercel (voir `.vercelignore`).
> Dernière mise à jour : 2026-09-30.

## En une phrase

Logoforge (**https://logoforge.terravidhal.me**) : 909 logos SVG de marques pour
développeurs, installables comme composants React typés (`npx shadcn add @logoforge/<logo>`),
avec générateur de logo cloud, section marques africaines, API JSON et serveur MCP.

## Les liens essentiels

| Quoi | Lien |
|---|---|
| Site en production | https://logoforge.terravidhal.me |
| Dépôt **public** (logos + pipeline) | https://github.com/terravidhal/logoforge |
| Dépôt **privé** (site) | https://github.com/terravidhal/logoforge-site |
| Projet Vercel | https://vercel.com/terravidhals-projects/logoforge-site |
| Annuaire shadcn | ✅ accepté — https://github.com/shadcn-ui/ui/pull/12105 (PR initiale #12065) |
| Registry shadcn | https://logoforge.terravidhal.me/r/registry.json |
| Serveur MCP | https://logoforge.terravidhal.me/mcp |
| API JSON | https://logoforge.terravidhal.me/api/logos.json |
| Projet frère | https://blockforge.terravidhal.me |

## 👉 Où en est-on ?

**[ETAT-DES-LIEUX.md](ETAT-DES-LIEUX.md)** — le tableau de bord : ce qui est fait, ce qui attend une réponse,
les prochaines étapes de la campagne. À lire en premier.

## Les documents

| Fichier | Pour répondre à… |
|---|---|
| [01-ARCHITECTURE.md](01-ARCHITECTURE.md) | Qu'est-ce qui est privé, qu'est-ce qui est public, et pourquoi ? Où est quoi ? |
| [02-LOGOS-ET-CONTRIBUTIONS.md](02-LOGOS-ET-CONTRIBUTIONS.md) | Comment ajouter / corriger / retirer un logo ? Comment traiter la PR d'un contributeur ? |
| [03-MODIFIER-LE-SITE.md](03-MODIFIER-LE-SITE.md) | Comment modifier le site, le tester, le committer ? |
| [04-DEPLOIEMENT.md](04-DEPLOIEMENT.md) | Comment mettre en ligne ? Vercel, domaine, DNS Hostinger |
| [05-REGISTRY-MCP-API.md](05-REGISTRY-MCP-API.md) | Les 3 interfaces machine + l'annuaire shadcn |
| [06-SPONSORS.md](06-SPONSORS.md) | Comment vendre et ajouter un emplacement sponsor / une carte OSS |
| [07-COMPTES-ET-OUTILS.md](07-COMPTES-ET-OUTILS.md) | Quels comptes, quels CLI, où sont les jetons, quoi renouveler |
| [08-JOURNAL.md](08-JOURNAL.md) | Historique des étapes et décisions |
| [09-TESTS.md](09-TESTS.md) | Les tests unitaires et de bout en bout : quoi, comment les lancer, que faire s'ils échouent |
| [10-MIGRATION-CLOUDFLARE.md](10-MIGRATION-CLOUDFLARE.md) | **Fait le 8/10** : passer Logoforge sur Cloudflare Pages (quota Vercel), analyse et plan pas à pas |
| [ETAT-DES-LIEUX.md](ETAT-DES-LIEUX.md) | **Tableau de bord** : avancement, attentes, prochaines étapes |
| [CROISSANCE-ETOILES.md](CROISSANCE-ETOILES.md) | Plan pour les étoiles GitHub (objectif 5 000), lancement Hacker News, Reddit, newsletters — et ce qu'il ne faut jamais faire |
| [PROGRAMMES-OPEN-SOURCE.md](PROGRAMMES-OPEN-SOURCE.md) | Où candidater (Vercel OSS, Codex, Claude for OSS…) |

Voir aussi `starter-kit/` (la méthode commune à tous les produits) et le `README.md` à la racine.

## Aide-mémoire (les commandes du quotidien)

```bash
npm run dev                      # site en local → http://localhost:3000
npx tsc --noEmit && npm run lint # vérifier le code
npm test && npm run e2e          # tests unitaires puis de bout en bout (avant chaque push)
npm run build                    # build complet (3 682 pages)

cd logos-data && npm run import && npm run check   # régénérer / valider les logos

git push                         # main → PRODUCTION automatiquement (depuis le 2026-10-06)
```

## Les règles qui ne bougent pas

1. **Aucun secret dans le code.** Les jetons vivent dans `~/.hostinger.yaml`, `.env.local`
   (ignoré), ou chez Vercel — jamais dans un fichier commité.
2. **Commit / push / déploiement / publication : seulement sur décision explicite.**
3. **Aucune mention « Claude » dans les commits et PR** (pas de `Co-Authored-By`, pas de
   « Generated with Claude Code »).
4. **Les composants premium Blockforge ne sortent jamais du dépôt privé.**
5. Jamais commités : `ui/`, `.env*` (sauf `.env.example`), `captures/`, `videos/`, `motion/`, `capture/`.
