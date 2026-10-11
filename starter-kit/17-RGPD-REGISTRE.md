# 17 — Registre des traitements et procédure en cas de fuite

Document **interne** (dépôt privé), tenu par Terra. Il répond à deux obligations :
- tenir un **registre des traitements** de données personnelles (RGPD, article 30) ;
- savoir **quoi faire en cas de fuite de données** (RGPD, articles 33 et 34).

Créé le 11/10/2026. **À relire à chaque nouveau prestataire, nouvelle donnée collectée ou nouvelle application.**

---

## 1. Responsable et cadre légal

| | |
|---|---|
| **Responsable des traitements** | Terra Vidhal (terravidhal.me), à Douala, au Cameroun |
| **Contact pour les personnes** | page Contact de chaque application (Certifstudio, CVMalin) ; e-mail de support (Blockforge) |
| **Délégué à la protection des données** | aucun (pas obligatoire à cette taille) |

**Lois applicables** :
- **Cameroun, loi n° 2024/017 du 23 décembre 2024** sur la protection des données à caractère personnel, en
  vigueur depuis le 23 juin 2026. Autorité : **APDP** (Autorité de protection des données à caractère personnel).
  C'est la loi du pays où le responsable est établi.
- **RGPD (Union européenne)** : il s'applique aussi, parce que les applications s'adressent à des personnes en
  Europe (sites en français et en anglais, accessibles depuis la France). Autorité pour la France : **CNIL**.

> ⚠️ **À vérifier** : la loi camerounaise peut prévoir des **formalités préalables** auprès de l'APDP
> (déclaration ou autorisation de certains traitements). Le texte et ses décrets d'application sont à lire, ou à
> faire vérifier par un juriste, avant d'avoir beaucoup d'utilisateurs.

---

## 2. Registre des traitements

### 2.1 Certifstudio (certificats en ligne)

| Traitement | Personnes | Données | Base légale | Durée | Où |
|---|---|---|---|---|---|
| **Compte et connexion** | utilisateurs | e-mail, nom de la structure, mot de passe haché, sessions (adresse IP, navigateur), lien Google éventuel | contrat | tant que le compte existe ; sessions jusqu'à expiration | Neon (Francfort) |
| **Profil et images de marque** | utilisateurs | logo, signatures, nom des signataires | contrat | tant que le compte existe | Neon |
| **Certificats** | **bénéficiaires** des utilisateurs | nom, formation, date, code de vérification ; e-mail si envoi par e-mail (offre Pro) | contrat (Certifstudio agit comme **sous-traitant** de l'utilisateur, qui est responsable pour ses bénéficiaires) | jusqu'à suppression par l'utilisateur | Neon ; e-mails via Resend |
| **Page de vérification publique** | bénéficiaires | nom, objet, date, émetteur | contrat (choix de l'utilisateur) | tant que le certificat existe | Neon |
| **Abonnements et paiements** | clients | e-mail d'achat, offre, référence de vente | contrat ; obligation comptable | durée légale comptable | Neon ; Chariow |
| **Courrier (newsletter)** | inscrits | e-mail, date de confirmation | consentement (double confirmation) | jusqu'à désinscription | Neon ; Resend |
| **Contact et suggestions** | visiteurs | nom, e-mail, message | intérêt légitime (répondre) | le temps de l'échange, dans la boîte e-mail de Terra | Resend ; Gmail |

### 2.2 CVMalin (création de CV)

| Traitement | Personnes | Données | Base légale | Durée | Où |
|---|---|---|---|---|---|
| **Compte et connexion** | utilisateurs | e-mail, nom et photo Google si connexion Google, sessions | contrat | tant que le compte existe | Neon (Francfort) |
| **CV et lettres** | utilisateurs | tout le contenu du CV : identité, coordonnées, photo, parcours, compétences | contrat | tant que le compte existe ; un compte inactif 24 mois peut être supprimé après prévenance | Neon |
| **CV partagés par lien** | utilisateurs | le CV, accessible avec un jeton dans l'adresse | contrat (choix de l'utilisateur) | jusqu'au retrait du partage | Neon |
| **Assistance IA** | utilisateurs | intitulé de poste, mots-clés ; **CV complet pour l'import** | contrat | durée de la requête chez CVMalin ; voir Gemini ci-dessous | Google Gemini |
| **Pass payants** | clients | e-mail d'achat, référence, durée du pass | contrat ; obligation comptable | durée légale comptable | Neon ; Chariow |

> ⚠️ **Point ouvert (mis en attente par Terra le 11/10)** : la clé Gemini est sur l'**offre gratuite**. Les
> conditions de Google y interdisent l'envoi de données personnelles, autorisent Google à utiliser et faire relire
> les textes, et réservent l'offre payante aux services ouverts aux utilisateurs européens. L'import de CV envoie
> le CV complet. Pistes notées dans `16-CE-QUI-MANQUE.md`.

### 2.3 Blockforge (composants UI, licences)

| Traitement | Personnes | Données | Base légale | Durée | Où |
|---|---|---|---|---|---|
| **Licences et connexion** | clients | e-mail, offre, référence d'achat, jeton du registre, sessions | contrat | tant que le compte existe ; trace d'achat : durée comptable | Neon (Francfort) |
| **Équipes** | membres invités par un client | e-mail du membre | contrat (du client) | jusqu'au retrait du membre | Neon |
| **Préférences de l'éditeur** | visiteurs | compositions, thème | — | dans le navigateur uniquement, jamais envoyées | navigateur |

### 2.4 Commun aux trois applications

| Traitement | Données | Base légale | Durée | Prestataire |
|---|---|---|---|---|
| **Mesure d'audience** | pages vues, pays, appareil, navigateur, page d'origine ; **sans cookie ni identifiant** | intérêt légitime | agrégats | Cloudflare Web Analytics |
| **Sécurité** (anti-robots, limites de tentatives, pare-feu) | adresse IP, signaux du navigateur | intérêt légitime | quelques minutes à quelques jours | Cloudflare (Turnstile, WAF) |
| **Rapports d'erreurs et journaux** | message d'erreur, code concerné, journaux d'avertissement ; **sans IP, cookies, en-têtes ni données de compte** | intérêt légitime | 30 jours | Sentry (Allemagne) |
| **Sauvegardes** | copie complète des 3 bases | intérêt légitime (continuité) | 30 jours | Cloudflare R2 (Europe) |
| **Journaux du serveur** | requêtes, erreurs | intérêt légitime | ~30 Mo par application, effacés à chaque redéploiement | Hostinger (VPS, France) |

---

## 3. Sous-traitants

| Prestataire | Rôle | Lieu des données | Données reçues | Accord de sous-traitance |
|---|---|---|---|---|
| **Hostinger** | serveur (VPS) | France | tout ce qui transite par les applications | conditions Hostinger (à vérifier : DPA) |
| **Cloudflare** | DNS, proxy, sécurité, audience, sauvegardes (R2) | mondial ; R2 en Europe | trafic, IP, sauvegardes | DPA Cloudflare, inclus dans les conditions |
| **Neon** | bases de données | Francfort (UE) | toutes les données des comptes | DPA Neon (à vérifier) |
| **Resend** | envoi d'e-mails | États-Unis (envoi via AWS Irlande) | adresse, contenu des e-mails | DPA Resend (à vérifier) |
| **Chariow** | paiements | à vérifier | e-mail d'achat, montant | conditions Chariow (à vérifier) |
| **Google** | connexion Google ; Gemini (CVMalin) | États-Unis / mondial | identité Google ; textes envoyés à l'IA | conditions Google ; Gemini gratuit : voir le point ouvert |
| **Sentry** | erreurs et journaux | Allemagne (UE) | erreurs techniques | DPA Sentry (à vérifier) |
| **UptimeRobot** | surveillance | — | **aucune donnée personnelle** (il ne fait qu'appeler les pages) | — |

**Transferts hors UE** : Cloudflare, Resend et Google sont des sociétés américaines. Ces transferts reposent sur les
clauses contractuelles types de la Commission européenne ou le cadre UE–États-Unis, selon le prestataire.
**À faire** : télécharger ou noter le lien de l'accord de chaque prestataire marqué « à vérifier ».

---

## 4. Mesures de sécurité

- **Accès** : double authentification sur tous les comptes (Coolify, GitHub, Google, Cloudflare, Hostinger, Vercel,
  Resend, Chariow, Neon) ; Coolify derrière Cloudflare Access ; SSH par clé uniquement ; fail2ban.
- **Réseau** : ports web du VPS ouverts **uniquement à Cloudflare** (IPv4 et IPv6) ; IP du serveur masquée.
- **Applications** : HTTPS partout ; Turnstile et limites de tentatives sur les formulaires ; secrets hors du code.
- **Données** : bases chez Neon (chiffrées au repos) ; sauvegardes quotidiennes 30 jours, restauration testée.
- **Surveillance** : UptimeRobot, alertes Coolify, Sentry ; audit du serveur le 11/10/2026.

Détails : `14-VPS-COOLIFY.md` et `16-CE-QUI-MANQUE.md`.

---

## 5. Demandes des personnes (accès, correction, suppression, export)

1. **Réception** : par la page Contact ou par e-mail. Noter la date : **réponse sous un mois** (RGPD).
2. **Vérifier l'identité** : répondre depuis l'adresse du compte, ou demander de se connecter.
3. **Traiter** :
   - **Accès ou export** : extraire les lignes de la personne dans la base de l'application, et les envoyer en
     fichier (JSON ou CSV).
   - **Suppression** : supprimer l'utilisateur dans la base (les tables liées suivent) ; garder seulement la trace
     d'achat exigée par la comptabilité ; la personne disparaît des sauvegardes **au plus tard 30 jours** après.
     Penser aussi à Resend (désinscription) si elle était inscrite au courrier.
   - **Correction** : la plupart des champs se corrigent depuis le compte ; sinon, à la main.
4. **Répondre** en disant ce qui a été fait.

> Aujourd'hui, aucune des trois applications ne permet de **supprimer son compte soi-même** (la page « Mes
> données » de Certifstudio est désactivée). Les demandes passent donc par Terra. À améliorer.

---

## 6. Procédure en cas de fuite de données

Une « violation de données », c'est une donnée personnelle **perdue, volée, modifiée ou vue par quelqu'un qui
n'aurait pas dû** : base exposée, compte piraté, e-mail envoyé à la mauvaise personne, sauvegarde perdue…

**Dès qu'on s'en aperçoit (l'heure compte : le délai de 72 h court à partir de là)**

1. **Contenir** : couper l'accès (changer les mots de passe et jetons concernés, révoquer les clés, mettre une
   application en pause si besoin). Les jetons à connaître : Neon (`DATABASE_URL`), Resend, Chariow, Coolify,
   Cloudflare, Sentry, R2, Turnstile, `BETTER_AUTH_SECRET` / `AUTH_SECRET`.
2. **Comprendre** : quelles données, combien de personnes, depuis quand, comment. Regarder Sentry, les journaux
   Coolify, l'historique Neon, les connexions SSH (`journalctl -u ssh | grep Accepted`).
3. **Évaluer le risque pour les personnes** : faible (données déjà publiques, chiffrées…), réel, ou élevé
   (CV complets, e-mails avec mots de passe, données de paiement…).
4. **Prévenir les autorités** si le risque n'est pas faible :
   - **CNIL** (personnes en Europe) : **dans les 72 heures**, en ligne sur `notifications.cnil.fr`. Si tout n'est
     pas encore connu, notifier quand même et compléter ensuite.
   - **APDP (Cameroun)** : selon les modalités de la loi n° 2024/017 (à vérifier ; viser le même délai).
5. **Prévenir les personnes concernées** si le risque est **élevé** : e-mail clair, ce qui s'est passé, ce qu'on a
   fait, ce qu'elles peuvent faire (changer un mot de passe, se méfier d'e-mails frauduleux).
6. **Corriger** la cause, puis **noter l'incident** dans le registre ci-dessous, **même s'il n'a pas fallu le
   notifier** (c'est obligatoire).

### Registre des incidents

| Date | Application | Ce qui s'est passé | Personnes / données | Risque | Notifié (CNIL / APDP / personnes) | Mesures prises |
|---|---|---|---|---|---|---|
| — | — | Aucun incident à ce jour | — | — | — | — |

**Incidents de sécurité corrigés avant toute fuite connue** (pour mémoire, 11/10/2026) :
- Blockforge : un point d'accès envoyait un lien de connexion à n'importe quelle adresse → fermé (Turnstile).
- CVMalin : l'expéditeur e-mail de test bloquait la connexion des utilisateurs → corrigé (aucune donnée exposée).
- Inscription Coolify ouverte quelques minutes après l'installation → fermée, aucun compte tiers créé.

---

## 7. À améliorer

- [ ] Gemini gratuit dans CVMalin (point ouvert, voir 2.2).
- [ ] Suppression du compte par l'utilisateur lui-même, dans les trois applications.
- [ ] Vérifier et archiver les accords de sous-traitance (Hostinger, Neon, Resend, Chariow, Sentry).
- [ ] Vérifier les formalités auprès de l'APDP (Cameroun).
- [ ] Nettoyer les sessions expirées (elles gardent l'adresse IP et le navigateur dans la base).
