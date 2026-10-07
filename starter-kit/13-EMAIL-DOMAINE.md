# 13 — Adresse e-mail sur le domaine (`vidhal@terravidhal.me`)

> Mis en place le 2026-10-07, pour la candidature **Claude for Startups** (elle exige une adresse sur le domaine
> du site). Coût : **0 €**. Principe : on **reçoit** avec ImprovMX (transfert vers Gmail) ; on **envoie** depuis
> Gmail via Resend (« Envoyer des e-mails en tant que ») — l'envoi n'est **pas encore activé**, on le fera le jour
> où il faudra répondre depuis cette adresse.

```
quelqu'un écrit à vidhal@terravidhal.me ──► ImprovMX (MX du domaine) ──► ta boîte Gmail
tu réponds dans Gmail « en tant que » vidhal@terravidhal.me ──► SMTP Resend ──► le destinataire   (étape 2, plus tard)
```

## Étape 1 — Recevoir (ImprovMX, gratuit) ✅ active le 2026-10-07

**Offre gratuite ImprovMX** : 1 domaine, 25 adresses, 500 e-mails transférés / jour, sans carte bancaire.
Elle ne fait que **recevoir** (l'envoi SMTP d'ImprovMX est payant — on ne l'utilise pas, on passe par Resend).

### Fait le 2026-10-07 — compte ImprovMX de `vidhalelame@gmail.com`, domaine **Active** (MX + SPF validés)
Alias : `vidhal@terravidhal.me` et `*@terravidhal.me` (attrape-tout) → `vidhalelame@gmail.com`.

Pour refaire sur un autre domaine :
1. Créer un compte sur https://improvmx.com avec son Gmail.
2. Ajouter le domaine **`terravidhal.me`**.
3. Créer l'adresse (alias) **`vidhal`** → transférée vers le Gmail. (Option : un alias `*` attrape-tout.)
4. Le tableau de bord ImprovMX doit passer au vert (« Email forwarding active ») — jusqu'à quelques heures.
5. Test : depuis une autre adresse, écrire à `vidhal@terravidhal.me` → le message arrive dans Gmail
   (regarder aussi les spams la 1re fois).

### Gmail : éviter le dossier Spam (à faire une fois)
Les 1ers e-mails transférés arrivent souvent en **spam** (Gmail se méfie des transferts) — constaté au test du 2026-10-07.
1. Sur le message : **Signaler comme non-spam**.
2. Filtre : recherche avancée → **À** : `@terravidhal.me` → *Créer un filtre* → cocher **Ne jamais envoyer dans le
   dossier Spam** (option : *Appliquer le libellé* `terravidhal.me`) → *Créer un filtre*.

### Ce qui a été fait dans le DNS (Hostinger, CLI, avant/après comparés)
| Nom | Type | Valeur | Rôle |
|---|---|---|---|
| `@` | MX | `10 mx1.improvmx.com.` · `20 mx2.improvmx.com.` | **ajouté** — réception par ImprovMX |
| `@` | TXT | `v=spf1 include:amazonses.com include:spf.improvmx.com ~all` | **fusionné** — garde Resend (amazonses), ajoute ImprovMX |
| `@` | TXT | `google-site-verification=…` | inchangé (même enregistrement TXT, conservé) |

**Ne pas toucher** : `send` (MX + TXT) et `resend._domainkey` = envoi des e-mails de Certifstudio par Resend ;
`_dmarc` ; les sous-domaines des sites (`certifstudio`, `logoforge`, `blockforge`, `cvmalin`, `www`, `@` A).
**Un seul enregistrement SPF par nom** : toujours fusionner les `include:` dans la même ligne, jamais en créer un second.

## Étape 2 — Envoyer « en tant que » `vidhal@terravidhal.me` (gratuit, À FAIRE le jour venu)

Le domaine est déjà vérifié chez **Resend** (sert à Certifstudio) ; Resend gratuit = 3 000 e-mails / mois, 100 / jour.

### Ce que Terra fait (≈ 10 min, c'est lui qui manipule la clé — elle ne passe jamais par le chat)
1. **Resend** → *API Keys* → *Create API Key* : nom `gmail-send-as`, permission **Sending access**,
   domaine **terravidhal.me**. Copier la clé (elle commence par `re_`) — elle ne s'affiche qu'une fois.
2. **Gmail** (ordinateur) → ⚙️ *Voir tous les paramètres* → onglet **Comptes et importation** →
   *Envoyer des e-mails en tant que* → **Ajouter une autre adresse e-mail** :
   - Nom : `Vidhal Elame` · Adresse : `vidhal@terravidhal.me` · décocher « Traiter comme un alias » si on veut
     que les réponses aillent à cette adresse (sinon laisser coché).
   - Serveur SMTP : **`smtp.resend.com`** · Port : **`465`** (SSL) — ou `587` (TLS)
   - Nom d'utilisateur : **`resend`** · Mot de passe : **la clé `re_…`** de l'étape 1.
3. Gmail envoie un **code de confirmation** à `vidhal@terravidhal.me` → il arrive dans Gmail grâce à ImprovMX
   (étape 1) → le saisir (ou cliquer le lien).
4. Option : *Comptes et importation* → « Lorsque je réponds à un message » → **Répondre à partir de l'adresse à
   laquelle le message a été envoyé**. Ainsi, un e-mail reçu sur `vidhal@` repart automatiquement de `vidhal@`.
5. Test : envoyer un e-mail à une autre adresse en choisissant l'expéditeur `vidhal@terravidhal.me` → vérifier
   qu'il n'arrive pas en spam (l'en-tête doit montrer « signé par terravidhal.me »).

### À savoir
- Les e-mails envoyés ainsi comptent dans le quota Resend partagé avec Certifstudio (100 / jour en gratuit) :
  largement suffisant pour des réponses à la main.
- Si un jour la clé fuit : la supprimer dans Resend (Certifstudio a sa propre clé, il n'est pas affecté),
  en créer une nouvelle, la remettre dans Gmail.
- Alternative payante si on veut une vraie boîte séparée avec webmail : **Hostinger Starter Business Email**
  (7,08 € la 1re année, puis 19,08 € / an — tarifs vus le 2026-10-07). Inutile tant que Gmail suffit.
