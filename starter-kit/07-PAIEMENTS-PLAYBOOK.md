# Playbook Paiement — Chariow + réconciliation + alertes

> Tout ce qu'on a découvert et construit pour le paiement de **Blockforge**, pensé
> pour être **réutilisé sur tes autres SaaS** et **éviter de refaire les erreurs**.
> À lire de haut en bas la première fois ; ensuite, va direct à la **checklist (§16)**.
> Le **plan Team** (sièges multi-utilisateurs) est en **§13**, les **emails transactionnels
> + note anti-spam** en **§14**.
>
> Docs liées (spécifiques au repo Blockforge) : `docs/CHARIOW.md` (config initiale Chariow) · `docs/GESTION-LICENCES.md` (commandes admin licences).

---

## 1. Les 3 services et leur rôle

| Service | Rôle | Où |
|---|---|---|
| **Chariow** | La **boutique / caisse** : produits, page de paiement hébergée, gestion des ventes, webhooks (« Pulses »). | `app.chariow.com` · boutique `oifcbson.mychariow.com` |
| **orqex** | La **passerelle de paiement** (l'« opérateur ») : c'est l'écran où le client choisit carte / mobile money / crypto et paie. | `checkout.orqex.com` |
| **Axazara** | Le **portefeuille** : l'argent des ventes y arrive, et on **retire** vers banque / mobile money. | `wallet.axazara.com` |

**Le flux d'argent :** client paie sur orqex → Chariow encaisse → verse sur ton portefeuille **Axazara** → tu retires.

---

## 2. Le modèle : la licence est liée à un EMAIL (pas à un compte)

- Table `licenses` (voir `lib/db/schema.ts`) : **clé = `email`** (unique), + `plan` (`solo`/`team`), `token` (clé API CLI/MCP), `source`, `saleId`, `revokedAt`.
- Le **compte** (login) est séparé : l'utilisateur se connecte par **magic link** (Better Auth) avec l'email qu'il a utilisé pour payer. Pas de mot de passe.
- **Détection du plan** : le nom du produit contient « team » → `team`, sinon → `solo`.
  ⚠️ Conséquence : **n'importe quel produit** (même un « single block » à 5 $) accorde une licence **solo complète**. Ne publie jamais un produit de test bon marché au public (faille de prix).

---

## 3. Le circuit de paiement complet (happy path)

```
1. Client clique "Get Solo" sur le site
       │  (le bouton pointe vers /checkout-help?plan=solo, PAS directement Chariow)
       ▼
2. Page d'explication /checkout-help  ← on prépare le client (voir §9)
       │  bouton "Continue to secure checkout"
       ▼
3. Page produit Chariow → "Obtenir la licence" → modale (nom, numéro) → valider
       ▼
4. orqex : choix du moyen (carte / mobile money / crypto) → paiement
       │  ("Paiement en cours" — peut prendre 1-2 min, surtout par carte)
       ▼
5. Paiement confirmé → Chariow passe la vente à "Terminé"
       │
       ├─ 💰 argent → Axazara (à l'étape "Réglé")
       │
       └─ 🔔 Chariow POST le webhook  →  /api/webhooks/chariow
                 ▼  le site RE-VÉRIFIE la vente via l'API Chariow (anti-fraude)
                 ▼  puis grantLicense(email) dans la table `licenses`
       ▼
6. Le client va sur /login, entre le MÊME email → magic link → accès pro débloqué.
```

**Point clé souvent raté :** payer ≠ recevoir un email d'accès automatique. L'accès =
« je me connecte sur `/login` avec l'email de paiement ». (D'où la page d'explication.)

---

## 4. Les états d'une vente Chariow

`En attente` → `Terminé` → `Réglé`, plus `Abandonné`.

| Statut | Sens | Webhook émis |
|---|---|---|
| **En attente** | paiement en cours de vérification | — |
| **Terminé** | paiement confirmé | ✅ `successful.sale` → **licence accordée** |
| **Réglé** | argent versé sur Axazara | — |
| **Abandonné** | pas complété **OU carte débitée mais pas confirmée** (voir §6) | `abandoned.sale` |
| (échec direct) | paiement refusé | `failed.sale` |

---

## 5. Détection d'achat : le webhook (Pulse)

**Endpoint :** `app/api/webhooks/chariow/route.ts`. Gère :
- `successful.sale` → **vérifie la vente via l'API Chariow** (`GET /v1/sales/{id}`), confirme l'email, puis `grantLicense(..., "chariow-webhook")`.
- `failed.sale` / `abandoned.sale` → **email d'alerte** au vendeur (voir §8).
- `license.revoked` / `license.expired` → `revokeLicense`.

**Config côté Chariow (Automatisations → Pulses) :** on a **2 Pulses** vers le même webhook :
| Pulse | Événements | Rôle |
|---|---|---|
| #1 `…/api/webhooks/chariow` | Vente réussie, License révoquée, License expirée | Accorde/révoque les licences — **NE PAS CASSER** |
| #2 `…/api/webhooks/chariow?src=alerts` | Vente abandonnée, Vente échouée | Alertes email |

> 🪤 **Piège :** Chariow **refuse deux Pulses avec la même URL**. Solution : ajouter un
> **query param** au 2ᵉ (`?src=alerts`). Le param n'affecte pas le routage Next → le
> même handler le traite. On a séparé en 2 Pulses pour **ne pas toucher** au Pulse
> critique qui accorde les licences.

**Sécurité :** Chariow signe chaque Pulse (secret `whsec_…`), mais **on ne vérifie pas
la signature** — on fait mieux : pour `successful.sale`, on **rappelle l'API Chariow**
pour confirmer que la vente existe vraiment avant d'accorder l'accès. Un faux webhook ne
peut donc rien débloquer. (Les alertes échec/abandon, elles, ne font qu'envoyer un email
→ pas de vérif nécessaire.)

---

## 6. Les échecs de paiement (le cœur du sujet) 🔥

**Le problème qu'on a vécu et qu'il faut anticiper :**
> La **carte a été débitée**, mais Chariow a affiché la vente comme **« Abandonné »**
> (le client voit « paiement échoué »). Ça n'a été réparé **que parce qu'on a écrit au
> support Chariow**, qui a **réconcilié** la vente à la main.

**Pourquoi :** le paiement passe d'abord par la **passerelle opérateur (orqex)** avant
d'arriver à Chariow. Il y a un **décalage** : l'argent est pris, mais Chariow ne
l'enregistre pas tout de suite → statut « Abandonné » temporaire.

**Ce qu'il faut retenir (pour tous tes SaaS) :**
- La **carte est lente et capricieuse** ici (parfois « en cours » plusieurs minutes, parfois faux échec). Le **mobile money (MTN/Orange) est instantané et fiable**.
- Un client européen habitué à Stripe/PayPal peut **paniquer et partir** → d'où la page d'explication (§9) + le filet de récupération (§7).
- **Ne jamais** dire au client de repayer. Toujours : « ne repaie pas, on réconcilie ».

---

## 7. Le filet de sécurité : la réconciliation

Logique centralisée dans **`lib/chariow.ts`** (n'accorde que sur une vente **réellement
complétée** confirmée par l'API Chariow) :
- `reconcileByEmail(email)` — retrouve la vente complétée d'un client et accorde la licence.
- `reconcileRecentSales()` — balaie les ventes récentes (idempotent).

Trois points d'entrée :
| Où | Fichier | Usage |
|---|---|---|
| **Self-service** (client) | `app/api/reconcile/route.ts` + `components/payment/recovery-form.tsx` | Le client entre son email → débloque tout de suite si la vente est confirmée. |
| **Script manuel** | `scripts/chariow-sync.ts` (`npm run chariow:sync`) | Rattrape les webhooks ratés. |
| **Cron** (prêt, non activé) | `app/api/cron/reconcile/route.ts` (protégé par `CRON_SECRET`) | Balaie automatiquement. **Désactivé** : Vercel gratuit = cron 1×/jour, trop lent → le self-service suffit. |

> ⚠️ **Limite importante :** la réconciliation lit les ventes **complétées** via l'API.
> Elle **ne peut PAS** débloquer une vente encore « Abandonné » côté Chariow (celle-là,
> il faut que **le support Chariow la réconcilie** d'abord). C'est pour ça que les
> alertes (§8) existent : pour que **tu** saches qu'il faut agir.

---

## 8. Les alertes vendeur (échec / abandon)

**But :** être prévenu par email quand un paiement échoue/abandonne, pour réconcilier ou
recontacter le client.

- `lib/email.ts` → `sendPaymentAlertEmail({ saleId, customerEmail, status })` (via Resend).
- Le webhook (§5) capte `failed.sale` / `abandoned.sale` → envoie l'email.
- **Destinataire :** `MERCHANT_ALERT_EMAIL` sinon `NEXT_PUBLIC_SUPPORT_EMAIL`.
- L'email contient **l'email du client + le n° de commande** + le rappel `npm run license:check`.
- Côté Chariow : Pulse #2 abonné à « Vente abandonnée » + « Vente échouée » (voir §5).

> 💡 « Abandonné » = exactement le cas « carte débitée mais vente en échec » → cette
> alerte te dit **qui** réconcilier.
>
> On n'a **pas** fait d'alerte « paiement en cours » : c'est un état transitoire sans
> événement dédié, et ça noierait ta boîte mail.

**Tester l'alerte** sans vraie vente :
```bash
curl -s -X POST "https://TON-DOMAINE/api/webhooks/chariow" \
  -H "content-type: application/json" \
  -d '{"event":"failed.sale","sale":{"id":"TEST-001","customer":{"email":"test@example.com"}}}'
# Réponse {"ok":true} sans "ignored" = le code est déployé et l'email est parti.
```

---

## 9. La page d'explication (interstitiel avant Chariow)

**Fichier :** `app/checkout-help/page.tsx`. Objectif : **préparer le client** pour qu'il
ne soit jamais perdu sur Chariow.

- Les **boutons d'achat du site** ne pointent PAS directement vers Chariow : ils passent
  par cette page via `checkoutHref` (`lib/checkout.ts`). Le bouton **« Continue to secure
  checkout »** de la page, lui, utilise la vraie URL Chariow (`checkoutUrls`).
- Contenu : le **pas-à-pas** réel de Chariow (« Obtenir la licence » → nom/numéro →
  méthodes → « Paiement en cours » : patiente, ne repaie pas → retour → login), les
  moyens de paiement, « bon à savoir », et l'encart **« Paid but no access? »** (self-service).
- `?plan=solo|team` choisit la cible de redirection ; `?paid=1` bascule la page en mode
  « retour de paiement » (met la récupération en avant).
- Le CTA « Ready? » est mis en valeur avec `<ShimmerBorder>` (même effet que les cartes de prix).

> ❌ **Chariow n'a PAS de champ « redirection après achat »** (vérifié dans tous les
> onglets du produit). Donc on ne peut pas rediriger auto vers `?paid=1`. Pas grave : le
> client va sur `/login` normalement, et la page l'a déjà préparé.

---

## 10. Variables d'environnement

| Variable | Rôle | Où la mettre |
|---|---|---|
| `NEXT_PUBLIC_CHECKOUT_URL_SOLO` | URL du produit Chariow (bouton d'achat solo) | Vercel + `.env` |
| `NEXT_PUBLIC_CHECKOUT_URL_TEAM` | idem team (vide tant que team pas en vente) | Vercel |
| `CHARIOW_API_KEY` | Vérifier les ventes + réconciliation (Bearer sur `api.chariow.com/v1`) | Vercel (secret) |
| `RESEND_API_KEY` | Envoi des emails (magic link + alertes) | Vercel (secret) |
| `AUTH_EMAIL_FROM` | Expéditeur des emails (sinon `onboarding@resend.dev` → risque spam) | Vercel |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Email support public (page + destinataire alertes par défaut) | Vercel (public) |
| `MERCHANT_ALERT_EMAIL` | (optionnel) destinataire des alertes si différent du support | Vercel |
| `CRON_SECRET` | (optionnel) protège `/api/cron/reconcile` — seulement si tu actives le cron | Vercel (secret) |
| `DATABASE_URL` | Postgres (Neon) — Better Auth + licences | Vercel (secret) |
| `BETTER_AUTH_SECRET` | Chiffrement des sessions | Vercel (secret) |

⚠️ Une variable ajoutée sur Vercel ne s'applique qu'**après un redéploiement**.

---

## 11. Carte du code (fichiers clés)

| Fichier | Rôle |
|---|---|
| `lib/db/schema.ts` | Table `licenses`. |
| `lib/licenses.ts` | `grantLicense`, `revokeLicense`, `getLicense`, tokens. |
| `lib/team.ts` | Sièges Team (accès dérivé) : `hasAccess`, `resolveAccessToken`, `addTeamMember`, `removeTeamMember`, `listTeamMembers`, `getTeamMembership` (voir §13). |
| `lib/chariow.ts` | Réconciliation (`reconcileByEmail`, `reconcileRecentSales`). |
| `lib/checkout.ts` | `checkoutUrls` (vraies URLs Chariow) + `checkoutHref` (→ interstitiel). |
| `lib/email.ts` | `sendMagicLinkEmail`, `sendTeamInviteEmail`, `sendPaymentAlertEmail`. |
| `lib/email-template.ts` | Templates HTML/texte de marque (magic link, invitation Team). |
| `lib/support.ts` | Email support + `supportMailto`. |
| `app/api/webhooks/chariow/route.ts` | Le webhook (succès / échec / abandon / licence). |
| `app/api/reconcile/route.ts` | Self-service « j'ai payé, pas d'accès ». |
| `app/api/team/invite/route.ts` · `app/api/team/remove/route.ts` | Inviter / révoquer un siège Team (session-gated propriétaire). |
| `app/api/cron/reconcile/route.ts` | Cron de réconciliation (prêt, non activé). |
| `app/checkout-help/page.tsx` | La page d'explication / interstitiel. |
| `components/payment/recovery-form.tsx` | Le formulaire de récupération. |
| `components/account/team-seats.tsx` | Panneau de gestion des sièges Team sur `/account`. |
| `components/spam-note.tsx` | Note « regardez vos spams » affichée après un envoi d'email (voir §14). |
| `scripts/grant-license.ts` / `revoke-license.ts` / `check-license.ts` / `chariow-sync.ts` | Outils admin CLI. |

---

## 12. Commandes admin

```bash
npm run license:grant  -- client@email.com solo   # donner un accès (payé ou manuel)
npm run license:revoke -- client@email.com         # retirer (immédiat, réversible)
npm run license:check  -- client@email.com         # inspecter la licence
npm run chariow:sync                               # réconcilier les ventes récentes
```

---

## 13. Extension : plan Team — sièges multi-utilisateurs

**Modèle « accès dérivé »** : un membre a accès **tant que le propriétaire garde une licence
Team vivante**. On ne duplique aucun droit — on stocke juste un lien membre→équipe, et l'accès
est **recalculé à chaque requête**. Un propriétaire révoqué/rétrogradé fait tomber **tous** ses
sièges, silencieusement. (10 sièges = **propriétaire + 9 membres**.)

**Schéma** — table `team_members` (`lib/db/schema.ts`) : `id`, `teamEmail` (propriétaire),
`memberEmail` (**unique** — une personne = une équipe à la fois), `token` (clé registre/MCP
perso au membre), `createdAt`, `revokedAt`. Ajouter cette table est **additif** → `npm run
db:push` suffit, sans risque pour l'existant.

**Logique** — `lib/team.ts` (importe `licenses.ts`, jamais l'inverse → pas de cycle) :
- `TEAM_SEATS = 10`, `TEAM_MEMBER_LIMIT = 9`.
- `addTeamMember(teamEmail, memberEmail)` : vérifie que le propriétaire a bien `plan=team`,
  refuse `self` / siège déjà pris ailleurs / plein ; renvoie `{ok, member, added}` où **`added`
  n'est vrai que sur un vrai ajout ou une réactivation** (pour ne pas re-notifier un membre déjà là).
- `removeTeamMember`, `listTeamMembers`, `getTeamMembership` (ne renvoie le siège **que si** le
  propriétaire a encore une licence team vivante).
- **Les deux helpers d'accès unifiés — à utiliser à TOUS les gates** (à la place des helpers
  licence-only, sinon les membres n'ont pas accès) :
  - `hasAccess(email)` = licence propre **OU** siège actif.
  - `resolveAccessToken(token)` = token de licence **OU** token de siège → `{token, email, plan}`.

**Rebrancher les gates** (le piège n°12) :
- `hasLicense(email)` → `hasAccess(email)` : **login** (CRITIQUE — un membre doit pouvoir se
  connecter), export, statut de licence, pages blocs pro.
- `getLicenseByToken(token)` → `resolveAccessToken(token)` : registre `/r/*`, serveur MCP.

**API + UI** :
- `app/api/team/invite/route.ts` (POST, session-gated : seul le propriétaire team ; valide
  l'email, appelle `addTeamMember`, puis **envoie l'email d'invitation si `added`**, best-effort).
- `app/api/team/remove/route.ts` (POST, révoque le siège).
- `components/account/team-seats.tsx` : panneau sur `/account` (réservé au propriétaire team) —
  liste des membres, ajout/retrait, compteur « X / 10 sièges », **confirmation + note anti-spam
  après invitation** (§14).

**Mise en vente (Chariow)** : créer un produit dont le **nom contient « team »** (le webhook
accorde alors `plan=team` — même mécanisme que solo, §2), avec prix, description **et visuels**
(vignette carrée + bannière), puis renseigner **`NEXT_PUBLIC_CHECKOUT_URL_TEAM`** sur Vercel →
les CTA « Team » du site basculent seuls **au prochain build**. Astuce pour les visuels : les
générer en rendu **`next/og`** (route temporaire `ImageResponse`, même style que
`app/opengraph-image.tsx`, puis `curl localhost:3000/... -o …png`), les uploader dans la galerie
média Chariow, supprimer la route.

---

## 14. Emails transactionnels + note « regardez vos spams »

- **Magic link** (`sendMagicLinkEmail`) et **invitation Team** (`sendTeamInviteEmail`) partent
  via **Resend** ; templates HTML+texte de marque dans `lib/email-template.ts`.
- **`sendTeamInviteEmail(memberEmail, ownerEmail)`** : **best-effort — ne throw JAMAIS** (le
  siège est déjà actif ; un raté d'email ne doit pas casser l'invitation). Fallback `console.log`
  en dev sans clé. Envoyé **uniquement** sur un vrai ajout (`result.added`), jamais sur un re-clic.
- **Note anti-spam (délivrabilité) 🔥** — un **premier envoi depuis un domaine neuf tombe souvent
  en spam** ; demander au destinataire de cliquer **« Not spam »** entraîne le filtre pour la suite :
  - Composant `components/spam-note.tsx` affiché **après chaque envoi visible côté appli** (écran
    « Check your inbox » du login, confirmation d'invitation Team). Variante `thirdPerson` quand on
    invite **quelqu'un d'autre** (« demande-lui de vérifier ses spams »).
  - Ligne **« Found this in spam? Click "Not spam"… »** dans le **pied des emails** eux-mêmes
    (magic link + invitation) — c'est là, dans le message, que la personne peut vraiment agir.
- ⚠️ **Cause racine de la délivrabilité** : régler **`AUTH_EMAIL_FROM`** sur un **domaine vérifié
  Resend**. Sinon l'expéditeur est `onboarding@resend.dev` → spam quasi garanti. Tant que ce n'est
  pas fait, la note anti-spam est le filet de secours.

---

## 15. Pièges & leçons apprises (⚠️ à relire avant chaque nouveau SaaS)

1. **Carte = lente/fragile** (faux « Abandonné » alors que débité). **Mobile money = instantané**. Teste toujours en mobile money d'abord.
2. **La réconciliation ne débloque pas une vente « Abandonné »** — seul le support Chariow la complète. → prévois les **alertes** pour le savoir.
3. **Chariow refuse 2 Pulses avec la même URL** → ajoute `?src=...`.
4. **Chariow n'a pas de redirection post-achat** → le retour se fait via `/login`.
5. **Vercel gratuit (Hobby) : cron = 1×/jour** → privilégie le self-service à la demande.
6. **`NEXT_PUBLIC_*` = exposé au navigateur** (public). Les secrets (`CHARIOW_API_KEY`, etc.) = type « secret » sur Vercel, jamais `NEXT_PUBLIC_`.
7. **Le plan est détecté par le nom du produit** (« team » → team) → un produit pas cher = accès complet. Ne publie pas de produit de test au public.
8. **Prix affiché en monnaie locale** (base USD) → préviens le client sur la page.
9. **Ne jamais** faire repayer un client sur un doute → réconcilier.
10. **Vérifie le visuel sur une preview Vercel**, pas en local si la machine est lente.
11. **Team = accès dérivé** : ne duplique jamais les droits, recalcule via `hasAccess` /
    `resolveAccessToken`. Un propriétaire rétrogradé doit faire tomber ses sièges (garanti si tu
    passes toujours par `getTeamMembership`, qui revérifie la licence du propriétaire).
12. **Rebrancher TOUS les gates** sur les helpers team-aware — un gate oublié (surtout **`/login`**)
    empêche les membres d'entrer alors qu'ils ont « payé ».
13. **Emails = best-effort** : un envoi transactionnel ne doit **jamais** faire échouer l'action
    métier (invitation, webhook). `try/catch` ou never-throw.
14. **Note anti-spam dès le 1er envoi** (domaine neuf) **+ `AUTH_EMAIL_FROM` sur domaine vérifié** —
    sinon tes magic links atterrissent en spam et le client croit que « ça ne marche pas ».
15. **`NEXT_PUBLIC_*` figées au build** : ajouter l'URL de checkout Team **avant** de pousser le
    code, sinon le build ne la voit pas et le CTA ne bascule pas.

---

## 16. Checklist de mise en place pour un NOUVEAU SaaS ✅

**Chariow**
- [ ] Créer la boutique + le(s) produit(s) (nom contient « team » pour le plan team).
- [ ] Récupérer l'URL de la page produit → `NEXT_PUBLIC_CHECKOUT_URL_SOLO`.
- [ ] Paramètres → Clés API → créer `CHARIOW_API_KEY` (copier tout de suite).
- [ ] Automatisations → Pulses → Pulse #1 : `…/api/webhooks/chariow` avec **Vente réussie** (+ licences si utilisées).
- [ ] Pulse #2 : `…/api/webhooks/chariow?src=alerts` avec **Vente abandonnée + Vente échouée**.
- [ ] Vérifier le portefeuille Axazara connecté.

**Code** (réutiliser les fichiers de la §11)
- [ ] Table `licenses` + `lib/licenses.ts`.
- [ ] Webhook `/api/webhooks/chariow` (succès vérifié via API + alertes échec/abandon).
- [ ] `lib/chariow.ts` + `/api/reconcile` + `recovery-form` (self-service).
- [ ] `lib/email.ts` (`sendPaymentAlertEmail`).
- [ ] Page interstitielle `/checkout-help` + rebrancher les boutons via `checkoutHref`.
- [ ] Scripts admin `license:grant/revoke/check` + `chariow:sync`.

**Env (Vercel)**
- [ ] `CHARIOW_API_KEY`, `RESEND_API_KEY`, `AUTH_EMAIL_FROM`, `NEXT_PUBLIC_SUPPORT_EMAIL`, `DATABASE_URL`, `BETTER_AUTH_SECRET` (+ `NEXT_PUBLIC_CHECKOUT_URL_SOLO`).
- [ ] Redéployer après avoir ajouté les variables.

**Plan Team** (optionnel — voir §13-14)
- [ ] Table `team_members` + `lib/team.ts` (`hasAccess`, `resolveAccessToken`, add/remove/list) → `npm run db:push`.
- [ ] Rebrancher les gates : `hasLicense`→`hasAccess` (login, export, blocs pro) ; `getLicenseByToken`→`resolveAccessToken` (registre `/r/*`, MCP).
- [ ] API `/api/team/invite` + `/api/team/remove` + panneau `components/account/team-seats.tsx` sur `/account`.
- [ ] `sendTeamInviteEmail` (best-effort) + `components/spam-note.tsx` (login + invitation) + ligne anti-spam dans les templates.
- [ ] Produit Chariow dont le **nom contient « team »** + visuels (vignette/bannière) + `NEXT_PUBLIC_CHECKOUT_URL_TEAM` sur Vercel **avant** de déployer.

**Tests**
- [ ] Ping webhook : `curl -X POST …/api/webhooks/chariow -d '{}'` → 200 (clé présente).
- [ ] Test alerte : POST `failed.sale` (voir §8) → email reçu.
- [ ] Achat test réel **en mobile money** (instantané) → licence apparue (`license:check`) → login OK.
- [ ] (Team) `license:grant -- x@y.com team` → le panneau sièges apparaît → inviter un 2ᵉ email → il reçoit l'invitation et se connecte.
- [ ] Dépublier / révoquer le test après.
```
