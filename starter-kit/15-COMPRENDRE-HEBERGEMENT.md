# 15 — Comprendre (et savoir expliquer) l'hébergement de mes projets

Ce document explique **simplement** tout ce qu'on a mis en place entre le 6 et le 11 octobre 2026 :
nom de domaine, DNS, Vercel, Cloudflare, VPS, Coolify, sécurité. Il est écrit pour que je puisse
l'expliquer à quelqu'un, en entretien ou entre amis, sans me perdre dans les détails.

> Les détails techniques (commandes, identifiants, pièges) sont dans `04-DOMAINE-HOSTINGER-VERCEL.md`,
> `13-EMAIL-DOMAINE.md` et `14-VPS-COOLIFY.md`. Ici, on explique le **pourquoi** et le **comment ça marche**.

---

## 0. La version 30 secondes (à dire en entretien)

> « J'ai un nom de domaine, `terravidhal.me`, et chacun de mes produits a son sous-domaine :
> `certifstudio.terravidhal.me`, `logoforge.terravidhal.me`, etc.
> Le DNS est géré par **Cloudflare**, qui sert aussi de bouclier et de cache devant mes sites.
> Les sites statiques, comme Logoforge, sont servis **directement par Cloudflare**, gratuitement.
> Les applications avec base de données et paiements, comme Certifstudio, CVMalin et Blockforge,
> tournent sur **mon propre serveur** (un VPS Ubuntu chez Hostinger) piloté par **Coolify**, un
> « Vercel auto-hébergé » : je fais `git push`, le serveur reconstruit l'application dans un conteneur
> Docker et la met en ligne en HTTPS, tout seul.
> Résultat : un coût fixe d'environ 20 € par mois, quel que soit le nombre de projets, au lieu d'une
> facture qui grossit avec chaque projet. »

Si la personne veut en savoir plus, les sections suivantes déroulent chaque morceau.

---

## 1. Nom de domaine, adresse IP, DNS : les bases

### L'adresse IP : le « numéro de téléphone » d'une machine

Chaque machine connectée à Internet a une **adresse IP**, par exemple `91.108.112.248` (c'est mon VPS).
Les ordinateurs ne se parlent qu'avec ces numéros. Il y a deux formats :
- **IPv4** : `91.108.112.248` (4 nombres) ;
- **IPv6** : `2a02:4780:...` (plus long, créé parce que les IPv4 s'épuisent).

### Le nom de domaine : le « nom dans le répertoire »

Personne ne retient `91.108.112.248`. On retient `certifstudio.terravidhal.me`.
Un **nom de domaine** est un nom lisible qu'on **loue** (à l'année) auprès d'un **registrar**
(bureau d'enregistrement). Le mien, `terravidhal.me`, est loué chez **Hostinger**.

Un nom se lit de droite à gauche :

```
certifstudio . terravidhal . me
     │              │         └─ extension (TLD) : .me, .com, .fr…
     │              └─────────── mon domaine (ce que j'ai acheté)
     └────────────────────────── sous-domaine (gratuit, j'en crée autant que je veux)
```

**Point clé : un sous-domaine ne s'achète pas.** Une fois `terravidhal.me` à moi, je peux créer
`certifstudio.`, `logoforge.`, `n-importe-quoi.` sans payer. C'est pour ça que 40 projets ne coûtent
pas 40 domaines.

### Le DNS : le « répertoire téléphonique » d'Internet

Le **DNS** (Domain Name System) est le système qui traduit un nom en adresse IP.
Quand quelqu'un tape `certifstudio.terravidhal.me` :

```
Navigateur ──« quelle IP pour certifstudio.terravidhal.me ? »──▶ résolveur DNS (box, Google 8.8.8.8…)
                                                                    │
     1. il demande aux serveurs racine : « qui gère .me ? »          │
     2. il demande aux serveurs de .me : « qui gère terravidhal.me ? » → réponse : Cloudflare
     3. il demande à Cloudflare : « quelle IP pour certifstudio ? »    → réponse : une IP
                                                                    │
Navigateur ◀──────────────── « c'est telle IP » ────────────────────┘
Navigateur ──── connexion HTTPS vers cette IP ────▶ le serveur renvoie la page
```

La réponse est gardée en mémoire un certain temps (le **TTL**, « time to live »). C'est pour ça
qu'un changement DNS n'est pas toujours visible partout immédiatement : certains résolveurs ont
encore l'ancienne réponse en mémoire.

### Les enregistrements DNS (les lignes du répertoire)

Une « zone DNS » est la liste des lignes pour mon domaine. Les types que j'utilise :

| Type | Sert à | Exemple chez moi |
|---|---|---|
| **A** | nom → adresse IPv4 | `certifstudio` → `91.108.112.248` |
| **AAAA** | nom → adresse IPv6 | `logoforge` → `100::` (adresse spéciale Cloudflare, voir §3) |
| **CNAME** | nom → **autre nom** (un alias) | `www` → `xxxx.vercel-dns-017.com` |
| **MX** | où livrer les **e-mails** reçus | `terravidhal.me` → `mx1.improvmx.com` |
| **TXT** | texte libre : preuves et règles anti-spam | SPF, DKIM, DMARC, vérification Google |
| **NS** | **qui** gère la zone DNS | `gabriella` et `stanley.ns.cloudflare.com` |

### Les trois rôles à ne pas confondre

C'est **la** chose à comprendre, et ce qu'on a manipulé pendant la migration :

| Rôle | Question | Chez moi aujourd'hui |
|---|---|---|
| **Registrar** | À qui je paie la location du nom ? | **Hostinger** (inchangé) |
| **Hébergeur DNS** | Qui tient le répertoire (la zone) ? | **Cloudflare** (depuis le 8/10) |
| **Hébergeur du site** | Quelle machine renvoie les pages ? | Cloudflare (Logoforge), mon VPS (les applis), Vercel (portfolio) |

Le registrar dit au monde : « pour `terravidhal.me`, demandez à **tel** hébergeur DNS ». C'est l'enregistrement
**NS** (nameservers). Changer les NS, c'est changer de répertoire, **sans** changer de propriétaire.

---

## 2. Première étape : Hostinger + Vercel

### Ce qu'on avait au départ

- Le domaine `terravidhal.me` acheté chez **Hostinger**, qui était à la fois registrar **et** hébergeur DNS
  (nameservers `byte`/`pixel.dns-parking.com`).
- Les sites hébergés chez **Vercel**.

### Comment on a relié un sous-domaine à Vercel

Pour chaque projet (ex. `certifstudio.terravidhal.me`) :

1. **Dans Vercel** : on ajoute le domaine au projet. Vercel répond « pointez ce nom vers moi » et donne
   la valeur à mettre (une IP Vercel en **A**, ou un nom `xxxx.vercel-dns-017.com` en **CNAME**).
2. **Dans la zone DNS Hostinger** : on ajoute la ligne demandée (`certifstudio  A  76.76.21.21`).
3. Vercel voit que le nom pointe bien vers lui, et obtient tout seul un **certificat HTTPS**
   (le cadenas) auprès de Let's Encrypt.

Le domaine restait chez Hostinger : seul le répertoire disait « ce sous-domaine, c'est chez Vercel ».

```
Visiteur ─▶ DNS Hostinger : « certifstudio = 76.76.21.21 » ─▶ serveurs Vercel ─▶ page Certifstudio
```

### Pourquoi on est parti de Vercel

Vercel est excellent, mais :
- l'offre gratuite (Hobby) est limitée à **1 million de requêtes CDN** sur 30 jours glissants, et met le
  site **en pause** si on dépasse (Logoforge en était à 946 000) ;
- l'offre gratuite **interdit l'usage commercial** (or Certifstudio vend) ;
- l'offre Pro coûte 20 $/mois **plus** des paliers ; avec ~40 projets prévus, la facture grossirait sans cesse.

---

## 3. Deuxième étape : Cloudflare

### Ce qu'est Cloudflare

Cloudflare est un réseau mondial de serveurs (des centaines de villes) qui se place **devant** les sites.
Il fait trois métiers pour moi :

1. **Hébergeur DNS** gratuit et très rapide (il tient maintenant ma zone).
2. **Proxy / bouclier** (le « nuage orange ») : les visiteurs parlent à Cloudflare, et Cloudflare parle à
   mon serveur. Ça **cache l'IP réelle** du serveur, bloque une partie des attaques, met en cache et
   **compresse** les pages (brotli) depuis un centre proche du visiteur.
3. **Hébergeur** de sites statiques et de petits programmes (**Workers**), gratuitement et sans limite
   de requêtes sur les fichiers statiques.

### Ce qu'on a fait

1. Création du compte Cloudflare, ajout de la zone `terravidhal.me`.
2. **Copie des 15 lignes DNS** de Hostinger vers Cloudflare, à l'identique (vérifié : 0 différence),
   pour que rien ne casse pendant le changement.
3. **Changement des nameservers chez Hostinger** (le registrar) : `dns-parking.com` → `gabriella` et
   `stanley.ns.cloudflare.com`. À partir de là, c'est Cloudflare qui répond pour tout le domaine.
4. **Logoforge** est passé de Vercel à **Cloudflare Workers** :
   - le site est exporté en fichiers statiques (HTML, SVG des logos) servis directement par Cloudflare ;
   - la petite partie dynamique (le serveur MCP, `/mcp`) tourne dans un **Worker** ;
   - chaque `git push` sur `main` reconstruit le site (Workers Builds) ;
   - le DNS de `logoforge` est une ligne `AAAA 100::` : une adresse « bidon » volontaire ; ce qui compte,
     c'est le proxy orange, qui envoie les visiteurs vers le Worker.
5. Mise en pause du projet Logoforge sur Vercel.

**Retour arrière possible à tout moment** : remettre les anciens nameservers chez Hostinger.

> **À retenir** : on n'a **pas déplacé le domaine** (il est toujours loué chez Hostinger). On a déplacé
> **le répertoire DNS** chez Cloudflare. Transférer le domaine lui-même serait une autre opération,
> inutile ici.

---

## 4. Troisième étape : le VPS Hostinger avec Coolify

### Ce qu'est un VPS

Un **VPS** (Virtual Private Server) est un ordinateur virtuel loué dans un centre de données, allumé
24 h/24, avec une IP publique fixe. C'est **exactement la même idée qu'une instance EC2 chez AWS** :
une machine Linux à moi, où je me connecte en SSH.

Le mien : **Hostinger KVM 2**, en France.

| | |
|---|---|
| Système | Ubuntu 24.04 LTS |
| Processeur | 2 vCPU |
| Mémoire | 8 Go |
| Disque | ~100 Go NVMe |
| IP | `91.108.112.248` |
| Prix | 21,49 €/mois, payé au mois (renouvellement le 11/11/2026) |

### EC2 + SSH « à la main » vs Coolify : quelle différence ?

Avec EC2, ce que je faisais :

```
ssh ubuntu@ip → git pull → npm install → npm run build → pm2 restart
              → configurer nginx pour le domaine → certbot pour le HTTPS
              → recommencer à chaque mise à jour, pour chaque projet
```

Tout ça marche, mais c'est **manuel**, répétitif, et facile à casser (une mauvaise version de Node, un
port déjà pris, un certificat expiré…).

**Coolify** est un logiciel gratuit et open source qu'on installe **sur** le VPS. C'est un
**« Vercel / Heroku auto-hébergé »** : une interface web (et une API) qui fait tout ça automatiquement.

| Tâche | EC2 à la main | Avec Coolify |
|---|---|---|
| Récupérer le code | `git pull` en SSH | relié à GitHub (GitHub App), automatique à chaque push |
| Construire | `npm install && npm run build` | build automatique dans une **image Docker** (Nixpacks ou mon Dockerfile) |
| Lancer | pm2 / systemd | un **conteneur Docker** par appli, redémarré s'il plante |
| Domaine + HTTPS | nginx + certbot à configurer | je tape le domaine, Coolify configure le proxy et le certificat |
| Variables secrètes | fichier `.env` sur le serveur | stockées dans Coolify, injectées dans le conteneur |
| Mise à jour sans coupure | difficile | nouveau conteneur prêt **avant** d'arrêter l'ancien |
| Retour arrière | refaire l'ancienne version | redéployer une version précédente en un clic |

**Je peux toujours me connecter en SSH** comme sur EC2 (je l'ai fait pour la sécurité et la tâche du matin).
Coolify ne remplace pas le serveur : il automatise ce que je faisais à la main.

### C'est quoi Docker, en une phrase

Un **conteneur Docker** est une « boîte » qui contient une application **avec tout ce dont elle a besoin**
(la bonne version de Node, Chromium pour les PDF de CVMalin…). Plusieurs boîtes tournent sur la même
machine sans se gêner : Certifstudio peut utiliser Node 22 pendant qu'un autre projet utilise autre chose.

### Comment une mise en ligne se passe maintenant

```
moi : git push sur main
   └─▶ GitHub prévient Coolify (webhook de la GitHub App)
         └─▶ Coolify télécharge le code, construit une image Docker
               └─▶ démarre le nouveau conteneur, vérifie qu'il répond
                     └─▶ bascule le trafic dessus, arrête l'ancien
```

Exactement l'expérience Vercel, mais sur **ma** machine.

---

## 5. L'architecture complète

### Vue d'ensemble

```
                               Visiteur (navigateur)
                                        │
                         « quelle IP pour X.terravidhal.me ? »
                                        ▼
                    ┌──────────── CLOUDFLARE (DNS + proxy) ─────────────┐
                    │  HTTPS, cache, compression brotli, anti-attaques   │
                    └───┬────────────────────┬──────────────────┬───────┘
                        │                    │                  │
          logoforge.    │      certifstudio. │ cvmalin.         │ terravidhal.me (racine), www
                        ▼      blockforge.   ▼                  ▼
          ┌───────────────────┐   ┌──────────────────────────────┐   ┌────────────┐
          │ Cloudflare Worker │   │ VPS Hostinger 91.108.112.248  │   │   Vercel   │
          │ + fichiers        │   │ (détail ci-dessous)           │   │ (portfolio)│
          │ statiques         │   └──────────────┬───────────────┘   └────────────┘
          └───────────────────┘                  │
                                                 │ Internet (connexions sortantes chiffrées)
                       ┌─────────────────────────┼─────────────────────────┐
                       ▼                         ▼                         ▼
              Neon (bases PostgreSQL)    Resend (envoi d'e-mails)    Chariow (paiements)
```

### À l'intérieur du VPS

```
┌──────────────────────── VPS Ubuntu 24.04 (91.108.112.248) ─────────────────────────┐
│                                                                                     │
│  Pare-feu Hostinger : seuls 22 (SSH), 80 (HTTP), 443 (HTTPS) sont ouverts            │
│                                                                                     │
│  ┌──────────────── Docker ───────────────────────────────────────────────────────┐ │
│  │                                                                               │ │
│  │   coolify-proxy (Traefik) ◀── ports 80/443 : la SEULE porte d'entrée web       │ │
│  │      │  lit le nom demandé et aiguille :                                      │ │
│  │      ├── certifstudio.terravidhal.me ──▶ conteneur Certifstudio (port 3000)    │ │
│  │      ├── cvmalin.terravidhal.me      ──▶ conteneur CVMalin (port 3000)         │ │
│  │      ├── blockforge.terravidhal.me   ──▶ conteneur Blockforge (port 3000)      │ │
│  │      └── coolify.terravidhal.me      ──▶ coolify (l'interface d'admin)         │ │
│  │                                                                               │ │
│  │   coolify-db (Postgres de Coolify), coolify-redis, coolify-sentinel (sondes)  │ │
│  └───────────────────────────────────────────────────────────────────────────────┘ │
│                                                                                     │
│  cron système : 6 h UTC → appelle /api/cron/rattrapage de Certifstudio              │
│  fail2ban : bannit les IP qui ratent trop de connexions SSH                         │
└─────────────────────────────────────────────────────────────────────────────────────┘
```

**Le reverse proxy (Traefik)** est le standardiste : toutes les applis écoutent sur le port 3000 *dans leur
boîte*, mais une seule porte (443) est ouverte au monde. Traefik regarde quel nom le visiteur a demandé
et transmet à la bonne boîte. C'est ce qui permet de mettre **des dizaines de sites sur une seule IP**.

### Comment les morceaux communiquent

| De → vers | Comment | Pourquoi |
|---|---|---|
| Visiteur → Cloudflare | HTTPS | certificat Cloudflare |
| Cloudflare → VPS | HTTPS (mode SSL choisi automatiquement par Cloudflare) | certificat **Let's Encrypt** obtenu par Coolify sur le VPS |
| Traefik → appli | HTTP interne au réseau Docker | jamais exposé à Internet |
| Appli → base Neon | PostgreSQL chiffré (TLS), `DATABASE_URL` | les bases ne sont **pas** sur le VPS |
| Appli → Resend | API HTTPS | envoi des liens de connexion, certificats Pro |
| Chariow → appli | **webhook** HTTPS avec un jeton secret | « tel client a payé » → activer l'offre |
| GitHub → Coolify | webhook de la GitHub App | « nouveau push » → redéployer |
| Cron VPS → Certifstudio | HTTPS + `Authorization: Bearer <secret>` | rattrape les paiements dont le webhook aurait été manqué |
| Navigateur → Google | OAuth | « Se connecter avec Google » (adresse de retour déclarée chez Google) |

### Les noms de domaine actuels

| Nom | Pointe vers | Proxy Cloudflare | Rôle |
|---|---|---|---|
| `terravidhal.me` et `www` | Vercel | non | portfolio |
| `logoforge` | Worker Cloudflare | **oui** | Logoforge |
| `certifstudio` | VPS | **oui** | Certifstudio (production) |
| `cvmalin` | VPS | **oui** | CVMalin (production) |
| `blockforge` | VPS | **oui** | Blockforge (production) |
| `certifstudio-vps`, `cvmalin-vps`, `blockforge-vps` | VPS | non | adresses de test, utilisées avant chaque bascule |
| `coolify` | VPS | non | interface d'administration Coolify |
| MX / TXT (SPF, DKIM, DMARC) | ImprovMX, Resend (Amazon SES) | — | e-mails (voir `13-EMAIL-DOMAINE.md`) |

### Comment on a migré chaque appli (la méthode, sans coupure)

1. Créer l'appli dans Coolify sur une **adresse de test** (`xxx-vps.terravidhal.me`).
2. Copier les variables secrètes **sans jamais les afficher** (base de données, clés Resend, Chariow…).
3. Construire, tester toutes les pages, puis **je teste moi-même**.
4. Bascule : **d'abord** changer le DNS vers le VPS (proxy activé), **ensuite** ajouter le vrai domaine dans
   Coolify, pour que le certificat HTTPS soit obtenu du premier coup.
5. Garder l'ancien site Vercel quelques jours (les vieux caches DNS y envoient encore des gens), puis le mettre
   en pause.

Comme la base de données est chez Neon et pas sur Vercel ni sur le VPS, **les deux versions voyaient les mêmes
données** pendant la transition : aucune copie de données à faire, aucune perte.

---

## 6. La sécurité

| Mesure | Ce que ça protège |
|---|---|
| **Pare-feu Hostinger** : seuls 22, 80, 443 ouverts | tout le reste (bases internes, port 8000 de Coolify…) est invisible depuis Internet |
| **SSH par clé uniquement** (mot de passe désactivé) | impossible de deviner un mot de passe root ; il faut ma clé privée `id_ed25519_vps` |
| **fail2ban** | bannit les robots qui essaient des connexions SSH en boucle |
| **Proxy Cloudflare** sur les applis | cache l'IP du serveur, absorbe une partie des attaques |
| **HTTPS partout** (Let's Encrypt renouvelé automatiquement) | chiffrement entre visiteur, Cloudflare et serveur |
| **Inscription Coolify fermée**, compte admin à moi | personne d'autre ne peut créer un compte d'administration |
| **Secrets hors du code** (variables Coolify, fichier en droits 600) | rien de sensible sur GitHub |
| **Jetons d'API limités** (Cloudflare : DNS + Workers seulement ; Coolify : 90 jours) | un jeton volé ne donne pas tout |
| **Conteneurs séparés** | une appli qui plante ne fait pas tomber les autres |
| **Webhooks signés / à jeton** | un inconnu ne peut pas faire croire à un paiement |

Un incident vécu à raconter : juste après l'installation, la page d'inscription de Coolify était **ouverte
sur Internet** (n'importe qui aurait pu créer le compte admin). On l'a fermée en quelques minutes avec le
pare-feu, puis créé le compte via un **tunnel SSH**. Leçon : sur un serveur neuf, on ferme d'abord, on ouvre
ensuite.

---

## 7. Les points importants auxquels on ne pense pas forcément

- **Le VPS est un point unique de panne.** S'il tombe, les trois applis tombent. Vercel répartissait ça pour moi.
  C'est le prix de l'indépendance ; Hostinger garantit une bonne disponibilité, mais c'est **moi** l'administrateur.
- **Sauvegardes.** Les données importantes sont chez **Neon** (qui a son propre historique). Le VPS lui-même n'a
  pas de sauvegarde payante (option refusée pour économiser). À faire plus tard : sauvegardes vers Cloudflare R2.
- **Mises à jour.** Ubuntu, Docker et Coolify doivent être mis à jour de temps en temps (Vercel le faisait pour moi).
- **Coût fixe vs coût variable.** ~21 €/mois pour le VPS, Cloudflare gratuit, domaine ~quelques €/an.
  Ajouter un projet ne coûte **rien de plus** tant que la machine tient (aujourd'hui : 2 Go de mémoire utilisés
  sur 8, 31 % du disque).
- **Le paiement mensuel** : si je ne renouvelle pas le 11/11/2026, le serveur s'arrête.
- **Vercel n'est pas « mauvais »** : il reste parfait pour le portfolio et les prototypes. On choisit l'outil selon
  le projet : statique → Cloudflare ; appli avec serveur → VPS ; vitrine simple → Vercel ou Cloudflare.
- **Mesurer correctement.** Une page testée sans compression paraissait lente (1,9 Mo) ; en vrai, avec brotli via
  Cloudflare, elle pèse ~190 Ko. Toujours mesurer comme un vrai navigateur.
- **Les tâches planifiées** (cron) ne sont plus magiques : sur Vercel c'était une ligne dans `vercel.json` ;
  sur le VPS, c'est une vraie tâche système qu'il faut créer et surveiller.
- **Tout est pilotable en ligne de commande / API** (Hostinger CLI, API Cloudflare, API Coolify) : c'est ce qui
  m'a permis de migrer trois applis en une journée, de façon reproductible.

---

## 8. Petit lexique

| Mot | En une phrase |
|---|---|
| **Registrar** | celui à qui je loue le nom de domaine (Hostinger) |
| **DNS** | le répertoire qui traduit un nom en adresse IP |
| **Nameservers (NS)** | les serveurs qui tiennent mon répertoire (Cloudflare) |
| **Enregistrement A / CNAME** | une ligne du répertoire : nom → IP / nom → autre nom |
| **TTL / propagation** | durée pendant laquelle les résolveurs gardent l'ancienne réponse |
| **CDN** | réseau de serveurs partout dans le monde qui servent les fichiers près du visiteur |
| **Proxy (nuage orange)** | Cloudflare se met entre le visiteur et mon serveur |
| **VPS** | ordinateur virtuel loué, comme une instance EC2 |
| **SSH** | connexion sécurisée au terminal du serveur |
| **Docker / conteneur** | une boîte qui contient une appli et toutes ses dépendances |
| **Coolify** | « Vercel auto-hébergé » : déploie mes applis sur mon VPS à chaque push |
| **Reverse proxy (Traefik)** | le standardiste qui envoie chaque nom de domaine vers la bonne appli |
| **Let's Encrypt** | autorité gratuite qui délivre les certificats HTTPS |
| **Webhook** | un service qui appelle mon appli pour la prévenir d'un événement (paiement, push) |
| **Cron** | tâche planifiée à heure fixe |
| **Worker** | petit programme qui tourne directement sur le réseau Cloudflare |
