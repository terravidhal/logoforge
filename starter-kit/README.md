# Starter kit — construire un produit « à la Blockforge »

Ce dossier contient **toute la méthode** qui a servi à construire, déployer et lancer
[Blockforge](https://blockforge.terravidhal.me) : stack, design system, domaine, SEO,
déploiement, paiement, promotion, vidéo de lancement et leçons apprises.

## Utilisation

1. Créer le dossier du nouveau projet.
2. **Copier ce dossier `starter-kit/` dedans** (tel quel).
3. Ouvrir l'IA (Claude Code) dans le nouveau dossier et coller le contenu de
   [`PROMPT-DEMARRAGE.md`](PROMPT-DEMARRAGE.md).
4. L'IA lit le kit, remplit la fiche projet avec toi, puis suit la checklist.

## Contenu

| Fichier | Sujet |
|---|---|
| [`00-LIRE-EN-PREMIER.md`](00-LIRE-EN-PREMIER.md) | Instructions pour l'IA, règles d'or, comptes existants |
| [`01-FICHE-PROJET.md`](01-FICHE-PROJET.md) | Fiche à remplir avant de coder |
| [`02-STACK.md`](02-STACK.md) | Stack, versions, structure, DB, auth, emails |
| [`03-DESIGN-SYSTEM.md`](03-DESIGN-SYSTEM.md) | Identité visuelle, tokens, logo, visuels générés, mouvement |
| [`04-DOMAINE-HOSTINGER-VERCEL.md`](04-DOMAINE-HOSTINGER-VERCEL.md) | Sous-domaine `*.terravidhal.me` |
| [`05-SEO.md`](05-SEO.md) | SEO technique, Search Console, croissance |
| [`06-DEPLOIEMENT.md`](06-DEPLOIEMENT.md) | Neon → Vercel, variables, vérifications |
| [`07-PAIEMENTS-PLAYBOOK.md`](07-PAIEMENTS-PLAYBOOK.md) | Chariow, licences, plan Team, emails |
| [`08-PROMOTION-PLAYBOOK.md`](08-PROMOTION-PLAYBOOK.md) | X, Product Hunt, Reddit, SEO, comptes |
| [`09-VIDEO-LANCEMENT.md`](09-VIDEO-LANCEMENT.md) | Vidéo motion design avec voix off |
| [`10-CHECKLIST-NOUVEAU-PROJET.md`](10-CHECKLIST-NOUVEAU-PROJET.md) | Le fil conducteur, phase par phase |
| [`11-LECONS-ET-PIEGES.md`](11-LECONS-ET-PIEGES.md) | Tous les pièges déjà rencontrés |
| [`12-IDEES-PRODUITS.md`](12-IDEES-PRODUITS.md) | Idées de produits notées en route (ex. annuaire « Built in Africa ») |
| [`13-EMAIL-DOMAINE.md`](13-EMAIL-DOMAINE.md) | Adresse `vidhal@terravidhal.me` : recevoir (ImprovMX) et envoyer depuis Gmail (Resend), gratuit |
| [`14-VPS-COOLIFY.md`](14-VPS-COOLIFY.md) | Héberger 40 projets sans facture qui grimpe : Cloudflare Pages (statique) + VPS + Coolify (applications), ordre des migrations |
| [`15-COMPRENDRE-HEBERGEMENT.md`](15-COMPRENDRE-HEBERGEMENT.md) | Expliquer simplement domaine, DNS, Cloudflare, VPS, Coolify et notre architecture (entretien, amis) |
| [`16-CE-QUI-MANQUE.md`](16-CE-QUI-MANQUE.md) | Ce qui manque encore (surveillance, sauvegardes, sécurité, RGPD), avec solutions et ordre |
| [`17-RGPD-REGISTRE.md`](17-RGPD-REGISTRE.md) | Registre des traitements (RGPD, loi camerounaise), sous-traitants, demandes des personnes, procédure en cas de fuite |
| [`PROMPT-DEMARRAGE.md`](PROMPT-DEMARRAGE.md) | Le prompt à coller pour démarrer |

## Règle de vie du kit

Le kit **s'améliore à chaque projet** : toute décision nouvelle ou piège découvert est
reporté dans le fichier concerné. Le dépôt de référence reste Blockforge
(`github.com/terravidhal`) : son code est la meilleure documentation des exemples cités.
