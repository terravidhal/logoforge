# 16 — Ce qui nous manque (bilan du 11/10/2026)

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

**Proposition** : l'**assumer** à ce stade (c'est le cas de la plupart des petits SaaS), mais avoir un plan écrit :
- les projets Vercel sont seulement **en pause**, donc réactivables en quelques minutes en cas de panne longue
  (remettre le DNS vers Vercel) ;
- avec les sauvegardes du point 2, reconstruire sur un nouveau VPS prend environ une heure (Coolify + dépôts
  GitHub + variables) ;
- un deuxième serveur ne vaudra le coup que quand une application rapportera de quoi le payer.

## 4. Sécurité — les verrous à ajouter

| # | Problème | Solution | Coût | Qui |
|---|---|---|---|---|
| 4.1 | Les adresses de test `*-vps` révèlent l'IP du VPS et contournent Cloudflare | Les supprimer du DNS et de Coolify | 0 € | moi |
| 4.2 | Coolify est protégé par un seul mot de passe | **Double authentification** dans Coolify | 0 € | Terra (page Profil de Coolify) |
| 4.3 | La page de connexion Coolify est visible par tous | **Cloudflare Access** devant `coolify.terravidhal.me` : code envoyé à l'e-mail de Terra avant même la page de connexion (gratuit jusqu'à 50 utilisateurs) | 0 € | moi, après 4.2 |
| 4.4 | Les comptes qui contrôlent tout | **Double authentification** sur GitHub, Cloudflare, Hostinger, Neon, Vercel, Resend, Chariow, Google | 0 € | Terra |
| 4.5 | L'IP du VPS peut fuiter un jour | N'accepter 80/443 **que depuis Cloudflare** (pare-feu Hostinger), après avoir vérifié le renouvellement des certificats | 0 € | moi, plus tard |
| 4.6 | « Combien de backdoors ? » | **Audit** que Terra lance lui-même : clés SSH autorisées, comptes, tâches planifiées, ports, conteneurs. Je fournis le script et j'explique chaque ligne. | 0 € | Terra + moi |
| 4.7 | Mises à jour de Coolify et redémarrages | Vérifier la mise à jour automatique de Coolify ; redémarrer le VPS une fois par mois, à heure creuse | 0 € | moi |
| 4.8 | Jetons qui expirent | Cloudflare le **8/11/2026**, Coolify vers le **9/01/2027** : les renouveler avant | 0 € | Terra (création), moi (rappel) |

## 5. RGPD et obligations légales — à mettre à jour

**Problème** : nos applications stockent des e-mails, des noms, des CV et des noms sur des certificats. Ce sont
des données personnelles. Le RGPD demande d'être transparent, de choisir des prestataires sérieux et de savoir
réagir en cas de fuite.

| Solution | Qui |
|---|---|
| **Mentions légales** : remplacer Vercel par l'hébergeur réel (Hostinger, plus Cloudflare). C'est une obligation légale (LCEN). | moi |
| **Politiques de confidentialité** des 3 applications : liste à jour des prestataires (Hostinger en France, Cloudflare, Neon, Resend, Chariow, Google pour la connexion), données collectées, durée de conservation, droits et comment les exercer, droit de réclamer auprès de la CNIL. | moi ; Terra relit |
| **Accords de sous-traitance** : Hostinger, Cloudflare, Neon et Resend en proposent un (souvent accepté avec leurs conditions). Vérifier et garder les liens. | moi (recherche), Terra (acceptation si besoin) |
| **Registre des traitements** : un simple tableau par application (quelles données, pourquoi, combien de temps, chez qui). | moi |
| **Procédure en cas de fuite** : prévenir la CNIL sous **72 heures** si la fuite présente un risque, et tenir un registre des incidents même sans notification. | moi (procédure écrite) |
| **Droit à l'effacement** : vérifier que chaque application permet de supprimer son compte et ses données. | moi |

## 6. Ce qui restait déjà en attente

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
1. Snapshot Hostinger (moi).
2. Suppression des adresses `-vps` (moi).
3. Double authentification partout, Coolify en premier (Terra).
4. UptimeRobot + notifications Coolify (Terra crée le compte, je configure).
5. Mentions légales de Certifstudio corrigées (moi).

**Étape 2 — dans la semaine**
6. Sauvegarde quotidienne des bases vers R2 et premier essai de restauration.
7. Cloudflare Access devant Coolify.
8. Audit « backdoors » avec Terra.
9. Politiques de confidentialité des 3 applications.

**Étape 3 — plus tard**
10. Pare-feu limité à Cloudflare.
11. Registre des traitements, procédure de fuite, accords de sous-traitance.
12. Article public sur le blog.

## Sources

- Neon, fenêtre de restauration (6 h sur l'offre gratuite) : https://neon.com/docs/introduction/history-window
- UptimeRobot, offre gratuite : https://notifier.so/guides/uptimerobot-pricing-2026/
- Hostinger VPS, sauvegardes hebdomadaires gratuites : https://www.hostinger.com/vps-hosting
- Cloudflare Access, gratuit jusqu'à 50 utilisateurs : https://www.cloudflare.com/products/zero-trust/access/
- Coolify, notifications : https://coolify.io/docs/core/notifications/events
- Coolify, double authentification : https://coolify.io/docs/core/security/authentication/2fa
- RGPD pour un éditeur SaaS : https://www.donneespersonnelles.fr/rgpd-editeur-saas
- Notification d'une violation sous 72 h (article 33) : https://www.donneespersonnelles.fr/article-33-rgpd
