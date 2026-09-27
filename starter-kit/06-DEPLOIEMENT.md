# 06 — Déploiement (Neon → Vercel → domaine)

> Ordre des dépendances validé sur Blockforge. Chaque variable va dans `.env` (local)
> **et** dans Vercel → Settings → Environment Variables (prod).

## Ordre

```
1. Neon ──────────── DATABASE_URL
2. npm run db:push ─ crée les tables sur Neon (depuis ta machine)
3. BETTER_AUTH_SECRET (openssl rand -base64 32)
4. Resend ────────── RESEND_API_KEY + AUTH_EMAIL_FROM (domaine terravidhal.me déjà vérifié)
5. Vercel ────────── import du repo GitHub, variables, 1er déploiement (*.vercel.app)
6. Domaine ───────── CNAME Hostinger → Vercel (04-DOMAINE-HOSTINGER-VERCEL.md)
7. URLs finales ──── NEXT_PUBLIC_SITE_URL + BETTER_AUTH_URL → redéployer
8. Paiement ──────── si payant (07-PAIEMENTS-PLAYBOOK.md)
9. SEO ───────────── sitemap dans Search Console (05-SEO.md)
```

## Variables d'environnement (modèle `.env`)

```bash
# ── Base / auth ─────────────────────────────
DATABASE_URL=                 # Neon (vide en local → PGlite)
BETTER_AUTH_SECRET=           # openssl rand -base64 32
BETTER_AUTH_URL=              # https://monprojet.terravidhal.me
NEXT_PUBLIC_SITE_URL=         # https://monprojet.terravidhal.me
# ── Emails ──────────────────────────────────
RESEND_API_KEY=
AUTH_EMAIL_FROM="MonProjet <login@terravidhal.me>"
NEXT_PUBLIC_SUPPORT_EMAIL=
MERCHANT_ALERT_EMAIL=         # optionnel (alertes paiement)
# ── Paiement (si payant) ────────────────────
CHARIOW_API_KEY=
NEXT_PUBLIC_CHECKOUT_URL_SOLO=
NEXT_PUBLIC_CHECKOUT_URL_TEAM=
```

| Règle | Détail |
|---|---|
| Secrets | Type **Sensitive/Secret** sur Vercel, jamais préfixés `NEXT_PUBLIC_` |
| `NEXT_PUBLIC_*` | Exposées au navigateur **et figées au build** → après modification, **redéployer** ; les ajouter **avant** de pousser le code qui en dépend |
| Variables vides | `""` doit être traité comme absent (`firstUrl` dans `lib/site.ts`) |
| Portée | Production + Preview (comme les autres) |

## Vercel

1. **Add New → Project** → importer le repo GitHub → framework Next.js détecté → variables → **Deploy**.
2. Ensuite, **chaque push sur `master` déploie la prod automatiquement** ; les autres branches
   ont une URL de preview.
3. Suivre le build : Vercel → **Deployments** (1–2 min pour Blockforge).
4. Plan **Hobby** (gratuit) : cron limité à **1×/jour** (préférer les actions à la demande) ;
   un avertissement « Exceeded free resources / Functions Storage » peut apparaître : c'est
   généralement cosmétique et auto-régulé (vérifier Usage). Ne pas supprimer des déploiements
   à la main (la rétention est automatique).
5. Vérifier le rendu sur une **URL de preview Vercel** plutôt qu'en local si la machine est lente.

## Git

- Branche de travail pour les gros changements ; `master` = prod.
- Commits signés SSH (clé déjà enregistrée sur GitHub comme *Signing Key*) → « Verified ».
- Ne committer que les fichiers voulus (`git add <fichiers>`, **jamais** `git add -A` si des
  dossiers lourds non ignorés traînent, ex. `ui/` de 146 Mo).
- Message : `type(scope): résumé` (feat, fix, docs…).

## Vérifications après chaque déploiement

- [ ] La home répond en 200 sur le domaine final, HTTPS OK.
- [ ] `/robots.txt` et `/sitemap.xml` répondent et contiennent le bon domaine.
- [ ] Un magic link arrive (et pas en spam), le lien ramène sur le **domaine final**.
- [ ] Les CTA d'achat pointent vers la bonne URL (si `NEXT_PUBLIC_CHECKOUT_URL_*`).
- [ ] Rich Results Test OK sur la home.

## Développement local

```bash
npm run dev          # http://localhost:3000 (PGlite si pas de DATABASE_URL)
npx tsc --noEmit     # typage
npm run lint
```
Si le serveur de dev plante (« Jest worker … exceeding retry limit ») : tuer les processus
sur :3000/:3001, supprimer `.next/`, relancer **un seul** `npm run dev`.
