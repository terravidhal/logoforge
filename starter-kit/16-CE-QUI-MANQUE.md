# 16 — Ce qui nous manque (bilan du 11/10/2026)

## ▶ Reprendre ici (mis à jour le 12/10/2026)

Les étapes 1, 2 et 3 ci-dessous sont **faites** (sécurité, sauvegardes, alertes, RGPD, blog). Ce qui reste :

**À faire par Terra**
- [ ] **13/10** : `vercel project pause blockforge`, `vercel project pause cvmalin`, `vercel project pause certifstudio`.
- [ ] Un **achat réel** sur Certifstudio (paiement Chariow de bout en bout).
- [ ] **Soumettre les sitemaps** dans la Search Console (point de départ de la méthode SEO, `05-SEO.md` §10).
- [ ] Envoyer à **GitHub Support** la demande de rafraîchir les contributeurs de `terravidhal/logoforge`
      (Claude y figure à cause d'un premier commit réécrit le 30/09 ; l'historique actuel est propre).

**En attente, sur décision de Terra**
- [ ] CVMalin et **Gemini gratuit** (§5 de ce fichier, point 11) : pistes A (IA sur le VPS), B (anonymiser), C (pause).
- [ ] **Mise en cache des pages par Cloudflare** (point 16 de l'ordre ci-dessous).
- [ ] **Méthode SEO** (`05-SEO.md` §10) : à lancer 3 à 4 semaines après les sitemaps.
- [ ] **Gardien de rappels** sur le VPS (proposé le 12/10, pas encore validé) : programme **sans IA**, chaque
      matin, qui écrit sur Telegram (`@vidhal_forge_bot`) seulement s'il y a quelque chose : renouvellements
      (VPS, domaine), expiration des jetons, sauvegarde de la nuit, test de restauration trimestriel automatique,
      changement des plages d'IP de Cloudflare, certificats, disque, rappels ponctuels jusqu'à « fait ».
      Puis Hermes et les agents (dossier `D:\TERRA_F\TECH\essai_agent_local`).
- [ ] **Agents sur le VPS** (décisions du 12/10) : compte X « dépôts GitHub », vidéos Instagram avec
      personnages originaux, veille Product Hunt, Blockforge (Claude, semaine suivante), concurrent de BrainrotShorts
      plus tard → `D:\TERRA_F\TECH\essai_agent_local\PLAN-VPS-AGENTS.md`.

**Idées des posts X du 12/10** (rien n'est lancé)
- [ ] **Contrôle anti-fuite après chaque déploiement** (idée du post « les robots cherchent `.env` ») : tenter de
      récupérer `/.env`, `/.env.local`, `/.git/config`, `/backup.sql`, `/docker-compose.yml` sur chaque domaine et
      alerter si l'un répond autre chose qu'une erreur. À confier au gardien de rappels (chaque nuit).
      Test du 12/10 : Certifstudio, CVMalin, Blockforge → 404 partout ✅ ; Coolify → page Cloudflare Access ✅ ;
      IP directe du VPS (80, 443, 8000) → aucune réponse, le pare-feu « Cloudflare uniquement » marche ✅.
      **Reste à vérifier par Terra dans le navigateur** : `blockforge.terravidhal.me/.env` et
      `logoforge.terravidhal.me/.env` (pas de réponse à temps pendant le test), `terravidhal.me/.env` et
      `terravidhal.me/.git/config` (non testés) → il faut une erreur ou une 404, jamais du texte.
- [ ] **SEO programmatique** (CVMalin « Exemple de CV [métier] » en premier) → `05-SEO.md` §11.
- [ ] **Crédits Cloudflare pour startups** (jusqu'à 10 000 $ sans investisseur, selon un post du 9/10 — conditions à
      vérifier sur cloudflare.com/startups) : candidature au nom d'un produit (Logoforge ?), avec une **adresse e-mail
      sur notre domaine** (pas Gmail) et un site en ligne ; ne pas se présenter comme agence ou blog ; une seule
      chance par entreprise, crédits valables 12 mois → postuler quand on a vraiment de quoi les consommer.
- [ ] **Serveur MCP** pour Blockforge ou Logoforge (post « le SaaS de l'ère des agents ») : qu'un agent puisse
      chercher et installer un bloc ou un logo sans ouvrir le site ; bon argument de lancement.
- Écartés : Kubernetes, déploiement progressif et bascule entre régions (trop lourd pour notre taille) ; quitter
  Next.js pour la mémoire (le post parle d'un VPS de 2 Go, le nôtre en a 8 ; surveiller seulement la mémoire quand
  plusieurs compilations Coolify tournent en même temps).

**Plus tard**
- [ ] Suppression de compte par l'utilisateur (3 applis) · accords de sous-traitance à archiver · formalités APDP
      (Cameroun) · nettoyage des sessions expirées (`17-RGPD-REGISTRE.md` §7).
- [ ] Reconstruction de nuit de Logoforge sur Cloudflare (`docs/10-MIGRATION-CLOUDFLARE.md`).
- [ ] Refaire un **snapshot du VPS** avant le prochain gros changement (celui du 11/10 a expiré).

**Dates à ne pas rater**
- **8/11/2026** : jeton API Cloudflare (`~/.cloudflare-token`) expire → le renouveler avant.
- **11/11/2026** : renouvellement du VPS Hostinger, 21,49 €.
- **~9/01/2027** : jeton API Coolify (90 jours).
- **11/10/2027** : jeton de service Cloudflare Access (`agent-claude-coolify-api`).

Tout ce qui manque pour faire tourner nos applications **de façon fiable, sûre et légale**, après la migration
vers le VPS. Deux sources :
- **(a)** la discussion autour des posts X sur le « VPS configuré par une IA en 15 minutes » : surveillance,
  sauvegardes, redondance, sécurité, RGPD, backdoors ;
- **(b)** la liste mise en attente (durcissement et article public).

Chaque point a une solution, un coût et **qui** le fait. Rien n'est lancé sans le feu vert de Terra.

État vérifié sur le VPS le 11/10 :
- mises à jour de sécurité Ubuntu **automatiques** (`unattended-upgrades` actif) ✅ ;
- ports 8000, 8080, 6001, 6002 ouverts par Docker sur la machine, mais **bloqués** par le pare-feu Hostinger
  (seuls 22, 80, 443 passent) ✅. Docker contourne `ufw` : c'est le pare-feu Hostinger qui protège, il ne faut
  jamais l'ouvrir plus ;
- **aucune sauvegarde ni snapshot Hostinger** pour l'instant (le VPS a été créé le jour même) ❌ ;
- les mentions légales de Certifstudio citent encore **Vercel** comme hébergeur ❌.

---

## 1. Surveillance et alertes — manque total

**Problème** : si une application tombe à 3 h du matin, personne n'est prévenu. Les clients le voient avant nous.

| Solution | Coût | Qui |
|---|---|---|
| **UptimeRobot** : une sonde par site (Certifstudio, CVMalin, Blockforge, Logoforge, portfolio), alerte par e-mail. Offre gratuite : 50 sondes, vérification toutes les 5 minutes. | 0 € | Terra crée le compte, je donne la liste exacte des adresses à surveiller |
| **Notifications Coolify** : déploiement échoué, disque presque plein, serveur injoignable. Par e-mail (avec la clé Resend existante) ou par Telegram. | 0 € | Terra choisit le canal, je configure par l'API |

## 2. Sauvegardes — partielles

**Problème** :
- les données sont chez Neon, mais l'offre gratuite ne permet de revenir en arrière que sur **6 heures**. Une
  suppression remarquée le lendemain est perdue ;
- le VPS n'a aucune sauvegarde.

| Solution | Coût | Qui |
|---|---|---|
| **Copie quotidienne des 3 bases** (`pg_dump`) vers **Cloudflare R2**, gardée 30 jours. Tâche de nuit sur le VPS. R2 : 10 Go gratuits. | 0 € | moi ; Terra crée le bucket R2 et sa clé (je les range sans les afficher) |
| **Snapshot Hostinger** du VPS maintenant (état propre après migration), puis avant chaque gros changement. Les sauvegardes hebdomadaires gratuites de Hostinger arriveront d'elles-mêmes. | 0 € | moi, par la CLI Hostinger |
| **Essai de restauration** une fois par trimestre : une sauvegarde jamais restaurée n'est pas une sauvegarde. | 0 € | moi, avec Terra |

## 3. Redondance — un seul serveur

**Problème** : si le VPS tombe, les trois applications tombent.

**Bonne nouvelle d'abord** : la partie la plus difficile à doubler, la **base de données**, n'est déjà pas sur le VPS.
Neon la gère et la réplique. Si le VPS meurt, on ne perd aucune donnée : il « suffit » de relancer les applications
ailleurs. Il existe plusieurs niveaux de solution, du gratuit au payant :

| Niveau | Solution | Ce que ça donne | Coût |
|---|---|---|---|
| 0 | **Plan de reconstruction écrit** : nouveau VPS + Coolify + dépôts GitHub + variables (sauvegardées) | retour en ligne en ~1 h, à la main | 0 € |
| 1 | **Page de secours Cloudflare** : un Worker devant les applications affiche une page propre (« maintenance, revenez dans quelques minutes ») si le VPS ne répond pas | le visiteur ne voit plus une erreur brute ; rien ne tourne pour autant. Workers gratuits : 100 000 requêtes par jour, à surveiller quand le trafic grandit | 0 € |
| 2 | **Serveur de secours gratuit** : Oracle Cloud « Always Free » (processeur ARM, 2 cœurs et 12 Go de mémoire depuis août 2026), ajouté à Coolify comme 2ᵉ serveur, avec les mêmes applications déployées dessus. En cas de panne, bascule du DNS (à la main, ou automatique avec un petit script toutes les 5 minutes via GitHub Actions et l'API Cloudflare) | une vraie copie qui tourne. **Limites** : inscription parfois refusée, capacité ARM souvent épuisée, et Oracle peut supprimer une machine jugée inactive, ce qui est justement le cas d'un serveur de secours. Bien pour apprendre, pas une garantie | 0 € |
| 3 | **Petit 2ᵉ VPS payant** (Hetzner ou Hostinger, ~5 €/mois) + **Cloudflare Load Balancing** (~5 $/mois) : Cloudflare vérifie la santé des deux serveurs et bascule tout seul en quelques secondes | vraie redondance automatique | ~10 €/mois |
| — | Réactiver les projets Vercel en pause | dépannage d'urgence seulement : l'offre gratuite de Vercel interdit l'usage commercial | 0 € |

**Proposition** : niveaux 0 et 1 maintenant (gratuits), niveau 2 si Terra veut expérimenter, niveau 3 quand une
application rapportera de quoi le payer.

## 4. Sécurité — les verrous à ajouter

| # | Problème | Solution | Coût | Qui |
|---|---|---|---|---|
| 4.1 ✅ | Les adresses de test `*-vps` révèlent l'IP du VPS et contournent Cloudflare | Les supprimer du DNS et de Coolify | 0 € | moi |
| 4.2 | Coolify est protégé par un seul mot de passe | **Double authentification** dans Coolify | 0 € | Terra (page Profil de Coolify) |
| 4.3 ✅ | La page de connexion Coolify est visible par tous | **Cloudflare Access** devant `coolify.terravidhal.me` : code envoyé à l'e-mail de Terra avant même la page de connexion (gratuit jusqu'à 50 utilisateurs) | 0 € | moi, après 4.2 |
| 4.4 | Les comptes qui contrôlent tout | **Double authentification** sur GitHub, Cloudflare, Hostinger, Neon, Vercel, Resend, Chariow, Google | 0 € | Terra |
| 4.5 ✅ | L'IP du VPS peut fuiter un jour | N'accepter 80/443 **que depuis Cloudflare** (pare-feu Hostinger), après avoir vérifié le renouvellement des certificats | 0 € | moi, plus tard |
| 4.6 | « Combien de backdoors ? » | **Audit** que Terra lance lui-même : clés SSH autorisées, comptes, tâches planifiées, ports, conteneurs. Je fournis le script et j'explique chaque ligne. | 0 € | Terra + moi |
| 4.7 | Mises à jour de Coolify et redémarrages | Vérifier la mise à jour automatique de Coolify ; redémarrer le VPS une fois par mois, à heure creuse | 0 € | moi |
| 4.8 ✅ | Le VPS a aussi une adresse **IPv6**, et les ports internes de Coolify (8000, 8080, 6001, 6002) y écoutent. En IPv4 ils sont bien bloqués (testé le 11/10) ; en IPv6, impossible de tester depuis le PC de Terra (pas d'IPv6) | Tester depuis l'extérieur en IPv6 ; si ça passe, ajouter les règles IPv6 au pare-feu Hostinger | 0 € | moi |
| 4.9 | Jetons qui expirent | Cloudflare le **8/11/2026**, Coolify vers le **9/01/2027** : les renouveler avant | 0 € | Terra (création), moi (rappel) |

**Commandes de l'audit 4.6** (à lancer en SSH, je commente le résultat) :

```
cat ~/.ssh/authorized_keys                      # une seule clé : celle de Terra
cut -d: -f1,7 /etc/passwd | grep -v nologin     # comptes qui peuvent se connecter
ls /etc/cron.d; crontab -l                      # tâches planifiées
ss -tlnp                                        # ce qui écoute sur le réseau
docker ps                                       # conteneurs en marche
last -n 20                                      # dernières connexions
```

## 5. RGPD et obligations légales — à mettre à jour

**Problème** : nos applications stockent des e-mails, des noms, des CV et des noms sur des certificats. Ce sont
des données personnelles. Le RGPD demande d'être transparent, de choisir des prestataires sérieux et de savoir
réagir en cas de fuite.

| Solution | Qui |
|---|---|
| **Mentions légales** : remplacer Vercel par l'hébergeur réel (Hostinger, plus Cloudflare). C'est une obligation légale (LCEN). | moi |
| **Politiques de confidentialité** des 3 applications (vérifié le 11/10 : celles de Certifstudio et CVMalin citent encore Vercel ; celle de Blockforge ne cite aucun prestataire) : liste à jour des prestataires (Hostinger en France, Cloudflare, Neon, Resend, Chariow, Google pour la connexion), données collectées, durée de conservation, droits et comment les exercer, droit de réclamer auprès de la CNIL. | moi ; Terra relit |
| **Accords de sous-traitance** : Hostinger, Cloudflare, Neon et Resend en proposent un (souvent accepté avec leurs conditions). Vérifier et garder les liens. | moi (recherche), Terra (acceptation si besoin) |
| **Registre des traitements** : un simple tableau par application (quelles données, pourquoi, combien de temps, chez qui). | moi |
| **Procédure en cas de fuite** : prévenir la CNIL sous **72 heures** si la fuite présente un risque, et tenir un registre des incidents même sans notification. | moi (procédure écrite) |
| **Loi 25 (Québec)**, citée dans les réponses X : elle ne s'applique que si on vise des utilisateurs au Québec. Le RGPD suffit pour l'instant ; à revoir si on cible le Canada. | — |
| **Droit à l'effacement** : vérifier que chaque application permet de supprimer son compte et ses données. | moi |

## 6. Ce que Vercel faisait pour nous, et par quoi on le remplace

Idée de Terra : regarder ce que Vercel et Cloudflare offrent, pour voir ce qu'on a perdu en partant.
Constat vérifié le 11/10 : **aucune des trois applications n'a de mesure d'audience aujourd'hui**. Le code
n'utilise ni `@vercel/analytics` ni un autre outil, et ce que Terra voyait dans le tableau de bord Vercel
n'existe plus depuis le VPS.

| Fonction Vercel | Remplacement chez nous | Coût | État |
|---|---|---|---|
| **Analytics** (visites, pages, pays, appareils, navigateurs, sources) | **Cloudflare Web Analytics** : mêmes informations, sans cookie (donc sans bandeau de consentement pour ça), injecté automatiquement sur les sites passant par le proxy | 0 € | ✅ actif (vérifié le 11/10) |
| **Speed Insights** (vitesse ressentie) | Inclus dans Cloudflare Web Analytics (Web Vitals : LCP, INP, CLS) | 0 € | ✅ actif avec le précédent |
| **Logs** | Aujourd'hui, Coolify montre les journaux en direct, mais chaque conteneur n'en garde que 30 Mo (rotation Docker vérifiée le 11/10) et ils disparaissent à chaque redéploiement. **Solution** : envoyer les journaux à **Sentry**, déjà prévu pour les erreurs (5 Go de journaux par mois inclus dans l'offre gratuite) : recherche, historique de 30 jours | 0 € | ✅ avec Sentry (11/10) |
| **Suivi des erreurs** (Vercel Observability) | **Sentry**, offre gratuite « Developer » : 1 utilisateur, 5 000 erreurs par mois, 30 jours d'historique, erreurs serveur et navigateur, alerte par e-mail. Au-delà, les erreurs en trop sont ignorées, pas facturées | 0 € | ✅ ajouté (11/10) |
| **Déploiements de prévisualisation** (une adresse par branche ou PR) | Coolify le fait aussi pour les pull requests GitHub | 0 € | ⚪ à activer si on travaille par PR |
| **Retour arrière instantané** | Coolify redéploie une version précédente, tant que son image est encore sur le disque (moins de 24 h : nettoyage nocturne) ; au-delà, revenir en arrière dans Git | 0 € | ✅ |
| **Cron** | Tâche système du VPS (ou tâches planifiées Coolify) | 0 € | ✅ |
| **CDN mondial** | Proxy Cloudflare (cache des fichiers statiques, compression) | 0 € | ✅ |
| **Pare-feu, anti-DDoS** | Cloudflare : anti-DDoS inclus, règles de pare-feu, « Bot Fight Mode », une règle de limitation de débit | 0 € | ⚠️ à régler (bots, limitation sur les pages de connexion) |
| **Protection des déploiements** (mot de passe) | Cloudflare Access | 0 € | ⚠️ prévu pour Coolify (4.3) |
| **Optimisation des images** | Next.js le fait sur le serveur lui-même (CPU du VPS) | 0 € | ✅ |
| **Tableau d'usage** | Coolify Sentinel : processeur, mémoire, disque du VPS | 0 € | ✅ (à surveiller) |
| **Mise à l'échelle automatique, multi-régions** | **Vers le haut** : passer le VPS en KVM 4 ou KVM 8 depuis Hostinger, sans réinstaller. **En largeur** : ajouter des serveurs dans Coolify, répartis par Cloudflare Load Balancing (niveau 3 de la redondance). **Régions** : les fichiers statiques sont déjà servis par Cloudflare dans le monde entier ; seules les pages dynamiques viennent de France | selon besoin | ⚪ pas nécessaire aujourd'hui (2 Go de mémoire utilisés sur 8) |

Ce que **Cloudflare** offre en plus et qu'on n'utilise pas encore :
- **Turnstile** : un captcha gratuit et invisible, contre le spam sur les formulaires (newsletter, inscription, contact) ;
- **règles de pare-feu** et **limitation de débit** : bloquer les robots qui essaient des mots de passe ou abusent
  des formulaires ;
- **R2** : stockage de fichiers, prévu pour les sauvegardes (point 2).

### Coolify est-il gratuit, et aussi complet que Vercel ?

- **Gratuit** : oui. La version installée sur notre VPS est libre (licence Apache 2.0), **sans limite** de
  fonctions, de serveurs ou de déploiements. Seule l'offre « Coolify Cloud », où eux hébergent le tableau de bord,
  est payante (5 $ par mois) ; on n'en a pas besoin. On paie seulement le VPS.
- **Moins complet que Vercel** sur : la mesure d'audience, le suivi des erreurs, les logs avancés, le réseau mondial
  et la mise à l'échelle automatique, et la finition de l'interface. Et c'est nous qui administrons le serveur.
- **Plus complet que Vercel** sur : il fait tourner n'importe quoi en Docker (pas seulement du JavaScript), il crée
  des bases de données et plus de 280 services en un clic (Umami ou Plausible pour l'audience, n8n, Redis…), et il
  n'y a **aucune facturation à l'usage**.
- Ne **pas** installer la surveillance sur le même VPS (ex. Uptime Kuma) : si le serveur tombe, l'alerte tombe avec.
  Elle doit venir de l'extérieur (UptimeRobot).

## 7. Ce qui restait déjà en attente

- Terra : `vercel project pause blockforge / cvmalin / certifstudio` vers le **13/10**.
- Terra : un **achat réel** sur Certifstudio.
- Terra : soumettre les sitemaps dans la Search Console.
- **Renouvellement du VPS** le **11/11/2026** (21,49 €).
- Logoforge : reconstruction de nuit pour Workers Builds.
- Chariow : vérifier la signature `whsec` des webhooks.
- **Article public** pour le blog du portfolio, nettoyé (sans IP, adresse Coolify, adresses `-vps`, routes
  internes, prix et dates). À faire **après** les points 4.1 à 4.3.

---

## Ordre proposé

**Étape 1 — tout de suite, gratuit, environ 1 h au total**
1. ✅ Snapshot Hostinger (moi) — fait le 11/10 à 11 h 20 UTC. Attention : Hostinger l'annonce valable jusqu'au 12/10 seulement ; à refaire avant chaque gros changement.
2. ✅ Suppression des adresses `-vps` (moi) — faite le 11/10 : retirées de Coolify (3 applis redéployées) et du DNS.
3. ✅ Double authentification partout, Coolify en premier (Terra) — 11/10 : Coolify, GitHub, Google (`infiniterraetincelle@`), Cloudflare (mot de passe créé, le compte était en connexion Google) ✅, puis Hostinger, Vercel, Resend, Chariow ✅ ; Neon ✅.
4. ✅ UptimeRobot ✅ (11/10 : 5 sondes toutes les 5 min, Certifstudio, CVMalin, Blockforge, Logoforge, portfolio ; alerte par e-mail ; créées par l'API v3, la v2 refuse la création sur l'offre gratuite) + alertes Coolify ✅ (11/10 : e-mail via Resend, de `coolify@terravidhal.me` vers `vidhalelame@gmail.com` ; déploiement échoué, serveur injoignable puis revenu, disque presque plein, tâche planifiée ou sauvegarde en échec, redémarrages en boucle, mises à jour système et Traefik). E-mail de test reçu par Terra.
5. ✅ Cloudflare Web Analytics — déjà actif depuis l'ajout du domaine (8/10, réglage automatique sur `terravidhal.me`). Script vérifié le 11/10 sur Certifstudio, CVMalin, Blockforge et Logoforge. Pas sur le portfolio (racine en DNS seul, servie par Vercel, qui a ses propres statistiques).
6. ✅ Mentions légales de Certifstudio corrigées (moi) — 11/10 : Hostinger (serveur en France) et Cloudflare au lieu de Vercel, aussi dans les politiques de confidentialité de Certifstudio et CVMalin. Blockforge : à traiter avec le point 11.

**Étape 2 — dans la semaine**
7. ✅ Plan de reconstruction écrit (11/10, dans `14-VPS-COOLIFY.md`) et page de secours Cloudflare : Worker `page-secours` (code dans `vps/page-secours/`) sur Certifstudio, CVMalin et Blockforge ; si le VPS ne répond pas, les visiteurs voient une page de maintenance (503, « réessayer »), les API et webhooks gardent leur vraie erreur. `/_next/*` exclu du Worker pour économiser le quota gratuit ; si le quota de 100 000 requêtes par jour était dépassé, le Worker s'efface (« fail open »). Testé le 11/10 sur une adresse temporaire pointant vers un serveur injoignable.
8. ✅ Sauvegarde quotidienne des bases vers R2 et premier essai de restauration — 11/10 : chaque nuit à 3 h 15 UTC, 30 jours gardés, alerte e-mail si échec ; restauration testée, identique à la production.
9. ✅ Cloudflare Access devant Coolify (11/10) : `coolify.terravidhal.me` passe par le proxy (l'IP du VPS n'est plus visible nulle part) ; page de connexion `terravidhal.cloudflareaccess.com`, code par e-mail pour vidhalelame@ et infiniterraetincelle@, session de 24 h ; chemins laissés ouverts : `/webhooks` (GitHub) et `/.well-known/acme-challenge` (certificat) ; l'API Coolify n'est accessible qu'avec le jeton de service `agent-claude-coolify-api` (en-têtes `CF-Access-Client-Id` et `CF-Access-Client-Secret`, valable jusqu'au 11/10/2027). Testé : inconnu redirigé vers la connexion, webhook et défi ACME joignables, API refusée sans jeton de service.
10. ✅ Audit « backdoors » (11/10) : 2 clés SSH (Terra, et celle de Coolify pour piloter le serveur) ; seul `root` peut se connecter (mot de passe gardé pour la console de secours Hostinger, connexion SSH par mot de passe désactivée) ; toutes les connexions SSH acceptées viennent de l'IP de Terra (102.244.x) avec sa clé, ou du réseau interne Docker avec la clé de Coolify ; tâches planifiées : les nôtres (certifstudio, sauvegarde-bases), celles de l'installation Hostinger/Coolify (nettoyage Docker) et d'Ubuntu ; ports publics 22/80/443, les autres sont internes à Coolify et bloqués par le pare-feu ; conteneurs : les 3 applis + les 5 de Coolify ; services : ceux d'Ubuntu, Docker, fail2ban. Rien de suspect. À savoir : `docker image prune -af --filter until=24h` chaque nuit efface les anciennes images, donc le retour arrière par Coolify ne marche que sur les versions de moins de 24 h (au-delà : revenir en arrière dans Git et pousser).
11. ✅ Politiques de confidentialité des 3 applications — publiées le 11/10 (prestataires, audience sans cookie, conservation et sauvegardes, sécurité, recours CNIL et Autorité camerounaise, loi n° 2024/017). Éditeur : « Terra Vidhal » (CVMalin affichait « [Nom de l'exploitant] »).
    ⚠️ **CVMalin et Gemini gratuit** : les conditions de l'API Gemini interdisent d'envoyer des données personnelles à l'offre gratuite et réservent l'offre payante aux services ouverts aux utilisateurs européens ; Google peut utiliser et faire relire les textes envoyés. L'import de CV envoie le CV complet. Terra refuse la facturation Gemini. **En attente à la demande de Terra (11/10)** : on garde tel quel pour l’instant ; pistes notées : A. IA sur le VPS (Ollama, déjà prévu dans le code), B. retirer nom, e-mail et téléphone avant l’envoi, C. mettre l’import IA en pause.
12. ✅ Sentry ✅ (11/10 : organisation `terravidhal` en UE, projets certifstudio, cvmalin, blockforge ; `@sentry/nextjs` 11.6 via `instrumentation.ts` et `instrumentation-client.ts`, actif seulement sur les vrais domaines ; rien de personnel collecté (`dataCollection` tout à faux, IP masquées côté Sentry) ; journaux `console.warn/error` du serveur ; e-mail sur les nouvelles erreurs importantes ; jeton dans `~/.sentry-token`). Turnstile ✅ (11/10 : widget `applications-terravidhal`, mode « Managed », invisible sauf doute ; clé publique dans le code, secret `TURNSTILE_SECRET_KEY` dans Coolify et `~/.turnstile-secret` ; Certifstudio : connexion, contact, courrier, suggestions ; Blockforge : connexion + point d'accès brut `/api/auth/sign-in/magic-link`, qui envoyait un lien à n'importe quelle adresse sans vérifier la licence, désormais fermé ; CVMalin : connexion par e-mail ; testé par Terra sur les 3 applications le 11/10, après correction : un clic avant la fin de la vérification attend désormais le jeton). Limitation de débit ✅ : règle Cloudflare gratuite, 5 demandes de lien par 10 s et par IP sur les 3 applis ; et correction : Better Auth limitait par l'IP de Cloudflare (Traefik remplace `x-forwarded-for`), il lit maintenant `cf-connecting-ip`.

**Étape 3 — plus tard**
13. ✅ Pare-feu limité à Cloudflare (11/10) : pare-feu Hostinger 375520 = SSH (22) ouvert + ports 80 à 443 seulement depuis les 15 plages IPv4 et 7 plages IPv6 de Cloudflare ; accès direct à l'IP refusé, sites, webhooks, UptimeRobot et SSH vérifiés. IPv6 : impossible de tester de l'extérieur, donc filtrage aussi sur le serveur (`pare-feu-ipv6`, service systemd au démarrage, copie dans `vps/pare-feu-ipv6.sh`). **Si Cloudflare publie de nouvelles plages** (cloudflare.com/ips) : ajouter les règles Hostinger et relancer le script. **Toute nouvelle adresse vers le VPS doit avoir le proxy activé**, sinon elle ne répond pas.
14. ✅ Registre des traitements et procédure de fuite (11/10) : [`17-RGPD-REGISTRE.md`](17-RGPD-REGISTRE.md). Restent dedans : accords de sous-traitance à archiver, formalités APDP (Cameroun) à vérifier, suppression de compte par l'utilisateur, nettoyage des sessions expirées.
15. ✅ Article public sur le blog (11/10) : série « Héberger ses SaaS seul, sans se ruiner », 5 parties FR + EN, schémas animés, sans détail sensible (IP, adresses d'administration, chemins internes, horaires, identifiants). terravidhal.me/blog.
16. ⏳ **Mise en cache des pages publiques par Cloudflare** (noté le 11/10, à faire plus tard, sur décision de Terra).
    - **Constat (mesures du 11/10, depuis le PC de Terra)** : accueil de Certifstudio en ~0,87 s sur Vercel, contre
      1,35 à 1,9 s sur le VPS derrière Cloudflare (2,6 s avant Cloudflare). Cloudflare compresse en brotli et met en
      cache les fichiers techniques, mais **pas le HTML** (`cf-cache-status: DYNAMIC`) : chaque page fait
      l'aller-retour jusqu'au serveur en France. Plancher depuis le Cameroun (sortie par Johannesburg) : ~0,8 s, même
      pour Logoforge servi entièrement par Cloudflare.
    - **Solution** : une règle de cache Cloudflare (gratuite) qui garde les pages publiques déjà générées à l'identique
      pour tous (`x-nextjs-cache: HIT`, `s-maxage`) : accueil, modèles, tarifs, aide… de Certifstudio et Blockforge.
      Exclure tout ce qui est personnel : `/api/*`, comptes, éditeur, connexion, toute requête avec un cookie de
      session.
    - **Piège à éviter** : après un déploiement, Cloudflare servirait l'ancienne page, qui pointe vers des fichiers
      JavaScript supprimés, donc une page cassée. Il faut **vider le cache Cloudflare à chaque déploiement** (étape
      après déploiement dans Coolify, ou webhook, qui appelle l'API Cloudflare « purge »), et garder une durée courte.
    - **Gain attendu** : se rapprocher de Vercel (~0,9 s depuis le Cameroun, bien moins depuis l'Europe).

## Sources

- Neon, fenêtre de restauration (6 h sur l'offre gratuite) : https://neon.com/docs/introduction/history-window
- UptimeRobot, offre gratuite : https://notifier.so/guides/uptimerobot-pricing-2026/
- Hostinger VPS, sauvegardes hebdomadaires gratuites : https://www.hostinger.com/vps-hosting
- Cloudflare Access, gratuit jusqu'à 50 utilisateurs : https://www.cloudflare.com/products/zero-trust/access/
- Coolify, notifications : https://coolify.io/docs/core/notifications/events
- Cloudflare Web Analytics : https://www.cloudflare.com/web-analytics/
- Coolify auto-hébergé gratuit vs Coolify Cloud : https://coolify.io/docs/core/selfhosted-cloud-comparison
- Coolify, déploiements de prévisualisation : https://coolify.io/docs/applications/sources/github/preview-deploy
- Oracle Cloud Always Free (limites réduites en 2026) : https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm
- Cloudflare Load Balancing, prix : https://costbench.com/software/load-balancers/cloudflare-load-balancing/
- Sentry, offre gratuite : https://costbench.com/software/developer-tools/sentry/free-plan/
- Coolify, double authentification : https://coolify.io/docs/core/security/authentication/2fa
- RGPD pour un éditeur SaaS : https://www.donneespersonnelles.fr/rgpd-editeur-saas
- Notification d'une violation sous 72 h (article 33) : https://www.donneespersonnelles.fr/article-33-rgpd
