# 00 — À LIRE EN PREMIER (instructions pour l'IA)

> Ce dossier `starter-kit/` est la **mémoire de fabrication** de Blockforge
> (`blockforge.terravidhal.me`), le premier produit construit avec cette méthode.
> Il est copié tel quel dans chaque nouveau projet. **Toi, l'IA, tu dois le lire avant d'écrire
> la moindre ligne de code** : tout ce qui a été décidé, testé et corrigé est ici, pour qu'on
> ne réfléchisse plus aux questions déjà tranchées et qu'on ne refasse pas les mêmes erreurs.

## Ordre de lecture

| # | Fichier | Quand |
|---|---|---|
| 00 | Ce fichier | Toujours, en premier |
| 01 | [`01-FICHE-PROJET.md`](01-FICHE-PROJET.md) | **Remplir avec l'utilisateur avant de coder** |
| 02 | [`02-STACK.md`](02-STACK.md) | Avant d'initialiser le repo |
| 03 | [`03-DESIGN-SYSTEM.md`](03-DESIGN-SYSTEM.md) | Avant la première page |
| 04 | [`04-DOMAINE-HOSTINGER-VERCEL.md`](04-DOMAINE-HOSTINGER-VERCEL.md) | Au premier déploiement |
| 05 | [`05-SEO.md`](05-SEO.md) | Dès la première page publique |
| 06 | [`06-DEPLOIEMENT.md`](06-DEPLOIEMENT.md) | Au premier déploiement |
| 07 | [`07-PAIEMENTS-PLAYBOOK.md`](07-PAIEMENTS-PLAYBOOK.md) | Si le produit est payant |
| 08 | [`08-PROMOTION-PLAYBOOK.md`](08-PROMOTION-PLAYBOOK.md) | Au lancement |
| 09 | [`09-VIDEO-LANCEMENT.md`](09-VIDEO-LANCEMENT.md) | Pour la vidéo promo |
| 10 | [`10-CHECKLIST-NOUVEAU-PROJET.md`](10-CHECKLIST-NOUVEAU-PROJET.md) | **Le fil conducteur, de l'idée au lancement** |
| 11 | [`11-LECONS-ET-PIEGES.md`](11-LECONS-ET-PIEGES.md) | Avant chaque phase (5 min, évite des heures perdues) |
| 12 | [`12-IDEES-PRODUITS.md`](12-IDEES-PRODUITS.md) | Pour choisir le prochain produit |
| 13 | [`13-EMAIL-DOMAINE.md`](13-EMAIL-DOMAINE.md) | Pour une adresse e-mail sur le domaine (réception + envoi depuis Gmail) |
| 14 | [`14-VPS-COOLIFY.md`](14-VPS-COOLIFY.md) | Pour choisir où héberger (Cloudflare Pages, VPS + Coolify) et migrer depuis Vercel |
| 15 | [`15-COMPRENDRE-HEBERGEMENT.md`](15-COMPRENDRE-HEBERGEMENT.md) | Pour comprendre et savoir raconter toute l'architecture d'hébergement |
| 16 | [`16-CE-QUI-MANQUE.md`](16-CE-QUI-MANQUE.md) | Pour savoir ce qui reste à sécuriser et à mettre en conformité |
| 17 | [`17-RGPD-REGISTRE.md`](17-RGPD-REGISTRE.md) | Pour répondre à une demande RGPD ou réagir à une fuite de données |

## Comment démarrer un nouveau projet

1. Lire 00 → 11 (survol), puis **remplir `01-FICHE-PROJET.md` avec l'utilisateur**
   (poser les questions manquantes, en une seule fois, pas au compte-gouttes).
2. Suivre `10-CHECKLIST-NOUVEAU-PROJET.md` phase par phase, en cochant.
3. À chaque décision nouvelle ou piège découvert : **mettre à jour le fichier concerné du kit**
   (et `11-LECONS-ET-PIEGES.md`). Le kit s'enrichit à chaque projet.

## Règles d'or (non négociables)

1. **Next.js modifié.** La version utilisée (16.x) a des changements cassants par rapport à
   ce que tu connais. Avant d'écrire du code Next, lis le guide concerné dans
   `node_modules/next/dist/docs/` et respecte les avertissements de dépréciation.
   Copie `AGENTS.md` (voir `02-STACK.md`) à la racine du nouveau projet.
2. **Aucun secret dans le code ni dans le chat.** Clés API, mots de passe, tokens → `.env`
   (local) et Vercel (prod). Si une clé est exposée : la régénérer immédiatement.
3. **L'IA ne se connecte jamais à la place de l'humain** (mots de passe, création de compte,
   CAPTCHA, paiement). Elle pilote le navigateur sur des sessions **déjà connectées**.
4. **Toute action publique = confirmation explicite** (poster, publier, déployer en prod,
   envoyer un email, programmer un lancement). Une validation ne vaut que pour l'action visée.
5. **Un seul Chrome connecté à l'extension**, et **sa fenêtre ne doit jamais être réduite**
   (sinon « couldn't determine which page » / « 0 width »). Voir `11-LECONS-ET-PIEGES.md`.
6. **Pas de copie de code, design ou contenu protégé.** S'inspirer des patterns = OK ;
   copier = interdit. Musique/voix/images : libres de droits ou générées.
7. **Commits/push seulement quand l'utilisateur le demande.** Ne jamais committer `ui/`,
   `.env*`, `.pglite/`, `videos/`, les rigs `motion/` et `capture/` (gitignorés).
8. **Langue** : l'utilisateur parle **français** → réponses et docs en français ;
   le site et le marketing produit sont en **anglais** (audience mondiale).

## Qui est l'utilisateur

- **Vidhal Elame** (« marsile infini »), développeur indépendant, fait du **build-in-public**.
- Domaine racine : **`terravidhal.me`** (Hostinger). Chaque produit = **un sous-domaine**
  `<projet>.terravidhal.me` hébergé sur **Vercel**.
- Marché : devs du monde entier ; paiement adapté à l'Afrique francophone (Chariow :
  carte + mobile money + crypto).
- Préfère : du **concret qui marche**, des visuels **premium** (pas « fait par une IA »),
  qu'on **agisse** plutôt que de poser 10 questions.

## Comptes existants (aucun secret ici)

| Service | Compte / identifiant | Usage |
|---|---|---|
| GitHub | `terravidhal` | Code (commits signés SSH) |
| Vercel | équipe `terravidhals-projects` (plan **Hobby**) | Hébergement |
| Hostinger | domaine `terravidhal.me` | DNS (CNAME par sous-domaine) |
| Neon | projet par produit | Postgres |
| Resend | domaine `terravidhal.me` | Emails transactionnels |
| Chariow | boutique `oifcbson.mychariow.com` | Paiements |
| Google Search Console | propriété **Domaine** `sc-domain:terravidhal.me` (compte `infiniterraetincelle@gmail.com`) | SEO — couvre tous les sous-domaines |
| X | `@TerraVidhal` (perso) · `@blockforge_ui` (produit) | Promotion |
| Instagram | `@marsileinfini` | Tech/IA + promo des sites |
| Product Hunt | maker `@terra_vidhal` / hunter « marsile infini » | Lancements |
