# 14 — Héberger tous ses projets : VPS + Coolify + Cloudflare

> Décidé le 8/10/2026 avec Terra. Objectif : créer une quarantaine de projets (open source et SaaS) sans voir la
> facture d'hébergement monter à chaque succès.

## Pourquoi quitter Vercel pour la plupart des projets

- **Vercel Hobby (gratuit)** :
  - 1 M de requêtes CDN sur **30 jours glissants**, sans date de remise à zéro ;
  - au-delà, **pause de 30 jours**, qui peut toucher tous les projets du compte ;
  - **usage commercial interdit** : un SaaS qui encaisse doit être en Pro.
- **Vercel Pro** : 20 $/mois, mais toujours 1 M de requêtes incluses. Au-delà, palier suivant +20 $/mois, et ça monte
  avec chaque succès.
- **Un deuxième compte gratuit** pour répartir les sites : interdit par les règles d'usage, avec un risque de
  suspension des deux comptes.
- Constat du 8/10 : Logoforge seul faisait ~1,2 M de requêtes par mois, avec de vrais visiteurs, donc plus que
  l'offre gratuite.

## L'architecture retenue

```
              Visiteurs
                  │
   ┌──────────────▼──────────────┐
   │   Cloudflare (gratuit)        │  DNS, cache, protection DDoS, HTTPS
   └──────┬────────────────┬──────┘
          │                │
  Sites statiques      Applications (SaaS, API)
  → Cloudflare Pages   → VPS + Coolify
  (Logoforge, pages     (Certifstudio, CVMalin, Blockforge, projets suivants,
   vitrines, docs)       Postgres, tâches planifiées, agents)

  Cloudflare R2 : fichiers lourds (ZIP, médias) et sauvegardes des bases
  Resend : e-mails      Neon : peut rester pour les bases déjà en place
```

| Brique | Rôle | Prix |
|---|---|---|
| **Cloudflare Pages** | Sites statiques : requêtes **illimitées**, CDN mondial, rien à entretenir | Gratuit |
| **Cloudflare (DNS, proxy)** | Devant le VPS : cache, protection, cache l'adresse du serveur | Gratuit |
| **VPS** | Fait tourner les applications. Hetzner CPX31/CX32 (4 vCPU, 8 Go, ~10-15 €/mois) ou Hostinger KVM 2 (8 Go, ~8 €/mois) | Prix fixe |
| **Coolify** | « Vercel maison », logiciel libre installé sur le VPS (voir détail ci-dessous) | Gratuit |
| **Docker** | La « boîte » isolée dans laquelle tourne chaque application. Ce n'est pas le CI/CD : c'est Coolify qui le fait. Docker Hub (docker.io) n'est qu'un endroit où ranger ces boîtes. | Gratuit |
| **GitHub Actions** | Plus tard, pour construire les images hors du VPS quand les projets seront nombreux | Gratuit (2 000 min/mois en privé, illimité en public) |
| **R2** | 10 Go gratuits, sorties gratuites | Gratuit au départ |

**Coolify fournit :**
- chaque push sur `main` met en ligne ;
- HTTPS automatique (Let's Encrypt) ;
- les variables d'environnement par projet ;
- Postgres en un clic, avec sauvegardes vers R2 ;
- les tâches planifiées ;
- une surveillance de disponibilité.

**8 Go de mémoire** : un build Next.js en prend 2 à 4 pendant qu'il tourne.

### Contreparties acceptées

- **L'entretien** : mises à jour de sécurité, pare-feu, sauvegardes. L'IA s'en charge ; Terra garde les comptes,
  les paiements et les connexions.
- **Un seul serveur** : s'il tombe, tous les projets du VPS tombent. Parades :
  - Cloudflare devant ;
  - sauvegardes quotidiennes vers R2, plus des instantanés du VPS ;
  - une alerte de disponibilité (Coolify ou Uptime Kuma).
- **Serveur en Europe** : Cloudflare met en cache près des visiteurs (Afrique, Inde, Amériques).

## L'ordre décidé (8/10/2026)

1. **Logoforge → Cloudflare Pages** : code prêt (dépôt `logoforge-site`, `docs/10-MIGRATION-CLOUDFLARE.md`).
   Restent :
   - Terra crée le compte Cloudflare (avec infiniterraetincelle@gmail.com, l'e-mail GitHub / Vercel) et relie le
     dépôt ;
   - les tests sur `*.pages.dev` ;
   - la bascule du CNAME ;
   - `vercel project pause`.
2. **Terminer Certifstudio complètement**, toujours sur Vercel : les finitions de `certifstudio/docs/RESTE-A-FAIRE.md`
   (newsletter du pied de page, référencement, éditeur sur mobile, certificats en anglais, etc.). On ne le migre pas
   tant qu'il n'est pas fini.
3. **Installer le VPS** :
   - sécurité : utilisateur non-root, clés SSH uniquement, pare-feu (22, 80, 443), mises à jour automatiques,
     fail2ban ;
   - Coolify ;
   - Cloudflare devant ;
   - sauvegardes vers R2 ;
   - alerte de disponibilité.
4. **Blockforge**, le plus simple : premier essai de la chaîne.
5. **CVMalin.**
6. **Certifstudio en dernier**, une fois la chaîne éprouvée et le produit terminé :
   - il tourne en serveur Node classique (`next start` dans Docker) ;
   - le moteur PDF (`@resvg/resvg-js`) y est même plus à l'aise ;
   - plus de limite de 4,5 Mo par requête ;
   - Neon peut rester tel quel au début ;
   - Vercel Pro n'est alors plus nécessaire.

### Règles pour chaque migration

- Déployer d'abord sur l'adresse du VPS (sous-domaine de test), lancer **toute la suite e2e** contre elle
  (`E2E_BASE_URL=…`).
- Ensuite seulement, basculer le domaine (DNS chez Hostinger, ou Cloudflare si la zone y est passée).
- **Retour arrière** : remettre le DNS vers Vercel. Garder le projet Vercel quelques semaines, puis le mettre en
  pause (`vercel project pause <projet>`, `unpause` pour revenir).
- Ne jamais migrer deux projets à la fois. Garder Vercel gratuit pour des essais rapides.

## État du VPS (11/10/2026)

**La machine** :
- Hostinger **KVM 2** (2 vCPU, 8 Go, 100 Go NVMe, 8 To de trafic), datacenter **France** ;
- `srv2052488.hstgr.cloud`, IP **91.108.112.248**, VM Hostinger `2052488` ;
- système « Ubuntu 24.04 with Coolify ».

**Abonnement : 1 mois** (9,99 €), **renouvellement à 21,49 €/mois** (11/11/2026) ; garantie 30 jours. À décider
avant le 11/11 : continuer au mois, s'engager sur une durée plus longue, ou arrêter.

**Accès** :
- SSH **par clé uniquement** : `ssh -i ~/.ssh/id_ed25519_vps root@91.108.112.248`. La clé privée reste sur le PC
  de Terra (sans phrase secrète, pour que l'agent puisse s'en servir).
- Mot de passe root : gardé par Terra.

**Sécurité** :
- **Pare-feu Hostinger** `web-ssh-only` (id 375520) : seuls 22, 80 et 443 sont ouverts. Les ports Docker
  (8000, 6001, 6002) sont donc fermés depuis Internet. `ufw` reste inactif : Docker le contourne de toute façon.
- `sshd` : `PasswordAuthentication no`, `PermitRootLogin prohibit-password` (Coolify a besoin de root par clé),
  `MaxAuthTries 3` (fichier `/etc/ssh/sshd_config.d/00-hardening.conf`).
- **fail2ban** : jail sshd, 5 échecs en 10 min → banni 1 h.
- Mises à jour de sécurité automatiques (unattended-upgrades) actives.
- Sauvegardes hebdomadaires gratuites de Hostinger. L'option quotidienne payante (5,99 €/mois) n'a pas été
  prise : sauvegardes des bases vers R2 à prévoir.
- Monarx (antimalware gratuit) non activé : surtout utile pour PHP / WordPress.

**Coolify** :
- tableau de bord **https://coolify.terravidhal.me** (Let's Encrypt). L'enregistrement A est en « DNS only »
  chez Cloudflare ;
- compte administrateur créé par Terra (infiniterraetincelle@gmail.com), inscriptions fermées
  (`/register` → login) ;
- serveur « localhost », projet « My first project », environnement production.

**Prochaines étapes** :
1. Relier GitHub à Coolify (GitHub App, côté Terra).
2. Jeton d'API Coolify pour que l'agent pilote les déploiements (rangé dans un fichier privé, comme la clé
   Cloudflare).
3. Premier déploiement : **Blockforge**, sur une adresse de test, e2e, puis bascule du DNS.

## Migrations faites

### Blockforge → VPS (11/10/2026)

**Application Coolify** :
- `blockforge` (uuid `q45t1uul3e9elgaainqduryn`), projet « Terra » ;
- source : la GitHub App `coolify-terravidhal` (installée sur tous les dépôts de terravidhal) ;
- **branche `master`** (pas `main`) ;
- Nixpacks, `NIXPACKS_NODE_VERSION=22`, port 3000 ;
- **déploiement automatique à chaque push** (activé).

**Domaines** : `https://blockforge.terravidhal.me` et l'adresse de test `https://blockforge-vps.terravidhal.me`.

**Variables** : les variables « Sensitive » de Vercel ne se relisent pas (`vercel env pull` renvoie une valeur
masquée, identique pour toutes). Les valeurs viennent donc du `.env` local de Blockforge
(`D:\TERRA_F\TECH\ssass_avc_fable`). Vérifié avec `neonctl` que sa `DATABASE_URL` est bien la branche Neon
« production » (la seule du projet). `BETTER_AUTH_URL` et `NEXT_PUBLIC_SITE_URL` sont forcés sur le vrai domaine.
Si le secret Better Auth diffère de celui de Vercel, les utilisateurs se reconnectent une fois.

**DNS** :
- `blockforge` est passé du CNAME Vercel (`b6e29557aa6665ca.vercel-dns-017.com`) à **A 91.108.112.248**,
  **proxy Cloudflare activé** ;
- `blockforge-vps` : A, DNS only.

**Piège rencontré** : Traefik avait demandé le certificat Let's Encrypt avant le changement de DNS, et Let's
Encrypt était tombé sur Vercel (403). Il servait alors son certificat par défaut. Le proxy Cloudflare a couvert
les visiteurs (SSL côté Cloudflare), puis `docker restart coolify-proxy` a obtenu le vrai certificat.
**À l'avenir : changer le DNS d'abord, ajouter le domaine dans Coolify ensuite.**

**Vérifié** :
- pages, session, MCP (7 outils), route du webhook Chariow ;
- tous les autres sites répondent ;
- vitesse depuis le Cameroun : ~1,2 à 1,9 s par page dynamique (HTML non mis en cache, `cf-cache-status:
  DYNAMIC`).

**Reste** : dans 1 à 2 jours, `vercel project pause blockforge` (Terra tape la confirmation).
Retour arrière : remettre le CNAME Vercel et `unpause`.

### CVMalin → VPS (11/10/2026)

**Application Coolify** :
- `cvmalin` (uuid `fjjtrloaz3hh58gj47zjy6w0`), branche `main`, déploiement automatique à chaque push ;
- domaines `https://cvmalin.terravidhal.me` et `https://cvmalin-vps.terravidhal.me` ;
- **build pack Dockerfile** (`Dockerfile` et `.dockerignore` ajoutés au dépôt ; Vercel les ignore).

**Pourquoi un Dockerfile** :
- le Node 22 de Nixpacks est trop ancien pour Prisma 7 (22.12+ exigé) ;
- pnpm récent refuse les scripts d'installation (`ERR_PNPM_IGNORED_BUILDS`) → on fixe **pnpm 10.4.1**, la
  version de la machine de développement ;
- on veut le Chromium de Debian pour l'export PDF.

**Export PDF** :
- `src/lib/pdf/browser.ts` trouve `/usr/bin/chromium` (ou `CHROME_EXECUTABLE_PATH`) ;
- sur Linux, il le lance avec `--no-sandbox --disable-setuid-sandbox --disable-dev-shm-usage --disable-gpu`
  (conteneur en root, `/dev/shm` de 64 Mo) ;
- vérifié dans le conteneur : PDF A4 généré en 1,4 s.

**Variables** : celles de `cv_genius/.env.local`. Vercel masque les variables sensibles, mais laisse lire
`NEXT_PUBLIC_SITE_URL`, `ADMIN_EMAILS` et `PASS_OFFERTS`, prises en production. On ajoute :
- `AUTH_TRUST_HOST=true` et `AUTH_URL` : NextAuth hors de Vercel, derrière Traefik et Cloudflare ;
- `NIXPACKS_*` : inutiles depuis le Dockerfile.

Vérifications :
- `DATABASE_URL` = endpoint de la branche Neon « production » ;
- **jeton du webhook Chariow comparé à l'URL du Pulse (copiée par Terra) : identique**, sans l'afficher ;
- connexion Google : la redirection vers Google affiche la vraie page de connexion (client OAuth valide, adresse
  de retour autorisée).

**DNS** : `cvmalin` est passé du CNAME Vercel (`6d08c5f110852213.vercel-dns-017.com`) à **A 91.108.112.248,
proxy Cloudflare activé**. Le DNS a été changé **avant** d'ajouter le domaine dans Coolify : certificat
Let's Encrypt obtenu du premier coup.

**Ressources après les deux migrations** : ~190 Mo de mémoire par application, 6,2 Go disponibles, disque 21 %.

**Piège trouvé le 11/10** : le `.env.local` de CVMalin contenait une clé Resend de test et l'expéditeur `onboarding@resend.dev`, qui n'envoie qu'au propriétaire du compte. Depuis la migration, la connexion par e-mail échouait pour tous les autres (« error=Configuration »). Corrigé dans Coolify : `EMAIL_FROM=CVMalin <cvmalin@terravidhal.me>` et la clé Resend du domaine `terravidhal.me` (celle de Certifstudio). **Leçon : avant une bascule, tester l'envoi d'e-mail vers une adresse qui n'est pas celle du propriétaire.**

**Reste** :
- Terra teste une vraie connexion (Google et e-mail) et un export PDF avec son compte ;
- dans 1 à 2 jours, `vercel project pause cvmalin`.

### Certifstudio → VPS (11/10/2026)

**Application Coolify** :
- `certifstudio` (uuid `hdfnqxfym9imbzlhif0trjre`), branche `main`, déploiement automatique à chaque push ;
- domaines `https://certifstudio.terravidhal.me` et `https://certifstudio-vps.terravidhal.me` ;
- build pack **Nixpacks**, Node 22, construit du premier coup.

**Variables** : celles de `certifstudio/.env` (base = branche principale Neon, vérifiée), avec `BETTER_AUTH_URL` et
`NEXT_PUBLIC_SITE_URL` sur le vrai domaine.

**PDF serveur** (e-mails Pro, image d'aperçu) : resvg et les polices de `lib/certs/fonts` marchent tels quels
sur le VPS, sans paquet système.

**Tâche quotidienne** (remplace le cron Vercel `/api/cron/rattrapage`, 6 h UTC) :
- `/etc/cron.d/certifstudio` lance `/usr/local/bin/certifstudio-rattrapage` à 6 h UTC (le VPS est en UTC) ;
- le script appelle la route avec `Authorization: Bearer` et le secret lu dans `/root/.certifstudio-cron-secret`
  (droits 600, copié depuis `.env` sans l'afficher) ;
- journal : `/var/log/certifstudio-rattrapage.log` ;
- essai à la main : `{"ok":true,"total":0,"granted":0}`.

**Vitesse** : sans compression, l'accueil pèse 1,9 Mo de HTML (certificats en SVG). Derrière le proxy
Cloudflare, il part en **brotli** comme sur Vercel. Mesurer avec `Accept-Encoding: br,gzip`, sinon les chiffres
sont faux.

**DNS** : `certifstudio` est passé de **A 76.76.21.21** (Vercel) à **A 91.108.112.248, proxy activé**. Le DNS a été
changé avant d'ajouter le domaine dans Coolify : certificat Let's Encrypt obtenu du premier coup.

**Reste** :
- connexion Google testée par Terra sur le vrai domaine : OK (11/10) ; reste un achat réel ;
- dans 1 à 2 jours, `vercel project pause certifstudio` (son cron Vercel s'arrête avec ; il est sans effet en
  double, la route ne rattrape que ce qui manque).

## Sauvegardes des bases (depuis le 11/10/2026)

- `/usr/local/bin/sauvegarde-bases` (copie : [`vps/sauvegarde-bases.sh`](vps/sauvegarde-bases.sh)), lancé chaque nuit
  à **3 h 15 UTC** par `/etc/cron.d/sauvegarde-bases`.
- Pour chaque application : `pg_dump` (image `postgres:18-alpine`, Neon est en Postgres 18) sur la connexion
  **directe** (sans `-pooler`), format compressé, puis envoi dans le bucket R2 **`sauvegardes-vps`**, un dossier
  par jour (`2026-10-11/certifstudio.dump`…). Les dossiers de plus de **30 jours** sont effacés.
- Secrets : `/root/.sauvegardes.env` (droits 600) : adresses des 3 bases, clés R2 (jeton « Object Read & Write »
  limité au bucket), clé Resend. Copies locales des clés R2 : `~/.r2-access-key-id`, `~/.r2-secret-access-key`.
- En cas d'échec : e-mail à Terra via Resend. Journal : `/var/log/sauvegarde-bases.log`.
- Tailles au 11/10 : 24 Ko, 136 Ko, 12 Ko.
- **Essai de restauration fait le 11/10** : téléchargement depuis R2, `pg_restore` dans un Postgres temporaire,
  même nombre de lignes et de tables qu'en production pour les 3 bases. À refaire une fois par trimestre.

**Restaurer une base** (après une suppression par erreur, par exemple) :

```
# sur le VPS : récupérer la sauvegarde du jour voulu
set -a; . /root/.sauvegardes.env; set +a
docker run --rm -v /tmp/r:/data -e RCLONE_CONFIG_R2_TYPE=s3 -e RCLONE_CONFIG_R2_PROVIDER=Cloudflare   -e RCLONE_CONFIG_R2_ACCESS_KEY_ID="$R2_ACCESS_KEY_ID" -e RCLONE_CONFIG_R2_SECRET_ACCESS_KEY="$R2_SECRET_ACCESS_KEY"   -e RCLONE_CONFIG_R2_ENDPOINT="$R2_ENDPOINT" rclone/rclone copy r2:sauvegardes-vps/2026-10-11 /data
# la restaurer dans une NOUVELLE branche Neon (jamais directement sur la production sans vérifier)
docker run --rm -v /tmp/r:/d postgres:18-alpine pg_restore --no-owner --no-acl -d "<URL de la branche>" /d/certifstudio.dump
```

## Plan de reconstruction (si le VPS est perdu)

Les **données ne sont pas sur le VPS** (elles sont chez Neon, sauvegardées dans R2) : reconstruire, c'est
relancer les applications ailleurs. Durée visée : environ 1 h.

**0. Panne courte ?** Attendre : UptimeRobot et Coolify préviennent, Hostinger relance souvent la machine.
Panne longue : restaurer le **snapshot** ou la **sauvegarde hebdomadaire Hostinger**
(`hostinger vps snapshots restore 2052488`, ou hPanel → VPS → Sauvegardes). Si la machine est irrécupérable :

1. **Nouveau VPS** : Hostinger, Ubuntu 24.04 avec le modèle Coolify (ou n'importe quel VPS + `curl -fsSL
   https://cdn.coollabs.io/coolify/install.sh | bash`).
2. **Sécurité avant tout** : pare-feu Hostinger 22 ouvert et 80 à 443 seulement depuis les plages de Cloudflare (une fois les adresses passées par le proxy), filtrage IPv6 [`vps/pare-feu-ipv6.sh`](vps/pare-feu-ipv6.sh) en service systemd, clé SSH `id_ed25519_vps`, fichier
   `/etc/ssh/sshd_config.d/00-hardening.conf` (voir [`vps/crontab-et-ssh.txt`](vps/crontab-et-ssh.txt)), fail2ban.
3. **Coolify** : compte admin créé à travers un tunnel SSH (`ssh -L 8000:localhost:8000`), double authentification,
   jeton d'API, application GitHub `coolify-terravidhal` réinstallée, alertes e-mail (Resend).
4. **DNS d'abord** (Cloudflare) : `coolify`, `certifstudio`, `cvmalin`, `blockforge` → nouvelle IP, proxy activé
   sauf `coolify`.
5. **Applications**, puis leurs domaines :

| Application | Dépôt, branche | Construction | Variables (sources) |
|---|---|---|---|
| Certifstudio | `terravidhal/certifstudio`, `main` | Nixpacks, `NIXPACKS_NODE_VERSION=22`, port 3000 | `certifstudio/.env` ; `BETTER_AUTH_URL` et `NEXT_PUBLIC_SITE_URL` = vrai domaine |
| CVMalin | `terravidhal/cvmalin`, `main` | **Dockerfile** du dépôt, port 3000 | `cv_genius/.env.local` ; `AUTH_TRUST_HOST=true`, `AUTH_URL` |
| Blockforge | `terravidhal/blockforge`, **`master`** | Nixpacks, Node 22, port 3000 | `ssass_avc_fable/.env` ; `BETTER_AUTH_URL`, `NEXT_PUBLIC_SITE_URL` |

6. **Tâches du serveur** : recopier [`vps/certifstudio-rattrapage.sh`](vps/certifstudio-rattrapage.sh) et
   [`vps/sauvegarde-bases.sh`](vps/sauvegarde-bases.sh) dans `/usr/local/bin/`, leurs lignes cron, et recréer
   `/root/.certifstudio-cron-secret` et `/root/.sauvegardes.env` à partir des `.env` locaux.
7. **Vérifier** : pages, connexion Google, paiement (webhook Chariow), UptimeRobot au vert.

**Pendant la panne**, le Worker `page-secours` affiche déjà une page de maintenance aux visiteurs
(code et déploiement : [`vps/page-secours/`](vps/page-secours/)).

**Dépannage d'urgence** pendant la reconstruction : réactiver le projet Vercel en pause et remettre son DNS
(l'offre gratuite de Vercel interdit l'usage commercial : quelques heures seulement).

## En attente : durcissement, sauvegardes, surveillance, RGPD

Tout est regroupé et priorisé dans [`16-CE-QUI-MANQUE.md`](16-CE-QUI-MANQUE.md) (bilan du 11/10/2026).
Rien n'est lancé sans le feu vert de Terra.

## Ce que Cloudflare apporte d'autre (fil X du 6/10/2026, tri fait)

- **R2** : ZIP de Certifstudio au-delà de 4,5 Mo, fonds importés, sauvegardes.
- **Tunnel** : exposer un service local (agent sur le PC ou le VPS) sur un nom de domaine, sans ouvrir de port.
- **Queues** : plus tard, pour l'envoi d'e-mails en masse.
- **Workers + D1** : bien pour de **nouveaux** petits projets légers. Attention au plan gratuit : 100 000 requêtes
  par jour et **10 ms de calcul par requête**, donc pas pour du calcul lourd (PDF). Pas pour Certifstudio : il
  faudrait le réécrire (Postgres, moteur PDF natif, authentification).
