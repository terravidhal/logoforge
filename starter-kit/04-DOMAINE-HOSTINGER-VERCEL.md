# 04 — Domaine : `<projet>.terravidhal.me` (Hostinger → Vercel)

> Le domaine racine `terravidhal.me` est acheté chez **Hostinger**. Chaque produit vit sur un
> **sous-domaine** servi par **Vercel**. Recette identique pour tous les projets, ~10 min +
> propagation.

## Ce qui est déjà fait une fois pour toutes (ne pas refaire)

| Élément | État | Conséquence pour un nouveau projet |
|---|---|---|
| Domaine `terravidhal.me` (Hostinger) | ✅ | Rien à acheter |
| Resend : domaine `terravidhal.me` (SPF + DKIM chez Hostinger) | ✅ à vérifier « Verified » | Tous les produits envoient depuis `…@terravidhal.me` |
| Google Search Console : propriété **Domaine** `sc-domain:terravidhal.me` (TXT chez Hostinger) | ✅ | **Couvre automatiquement tous les sous-domaines** : pas de nouvelle vérification, juste soumettre le sitemap |

## Étape 1 — Vercel : ajouter le domaine

1. Vercel → le projet → **Settings → Domains → Add** → `monprojet.terravidhal.me`.
2. Vercel affiche l'enregistrement attendu : **CNAME** `monprojet` → `cname.vercel-dns.com`.

## Étape 2 — Hostinger : créer le CNAME

1. hPanel → **Domaines → terravidhal.me → DNS / Zone DNS** (Gérer les enregistrements DNS).
2. **Ajouter un enregistrement** :

   | Type | Nom (Host) | Pointe vers (Target) | TTL |
   |---|---|---|---|
   | `CNAME` | `monprojet` | `cname.vercel-dns.com` | défaut |

   ⚠️ Le champ Nom = **seulement le sous-domaine** (`monprojet`), pas `monprojet.terravidhal.me`.
3. Enregistrer. Propagation : quelques minutes à ~1 h. Vercel passe au vert et émet le
   **certificat HTTPS automatiquement**.

> Ne jamais toucher aux enregistrements existants : `@`/`www` (Hostinger), les TXT
> `google-site-verification`, les CNAME/TXT de Resend (`resend._domainkey`, SPF…), ni les CNAME
> des autres sous-domaines (`blockforge`, …).

## Étape 3 — Variables d'environnement

Une fois le domaine vert, dans Vercel → **Settings → Environment Variables** :

```
NEXT_PUBLIC_SITE_URL = https://monprojet.terravidhal.me
BETTER_AUTH_URL      = https://monprojet.terravidhal.me
```

Puis **redéployer** (les variables `NEXT_PUBLIC_*` sont figées au build — un simple
changement de variable ne suffit pas).

## Étape 4 — Emails du projet

- `AUTH_EMAIL_FROM = "MonProjet <login@terravidhal.me>"` (le préfixe avant `@` est libre).
- Vérifier dans Resend → **Domains** que `terravidhal.me` est **Verified**. Sinon les magic
  links partent de `onboarding@resend.dev` → **spam quasi garanti**.

## Étape 5 — Search Console (2 min)

Search Console → propriété `terravidhal.me` → **Sitemaps** → ajouter
`https://monprojet.terravidhal.me/sitemap.xml`. Puis **Inspection de l'URL** → la home →
**Demander une indexation**. Détails : `05-SEO.md`.

## Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| Vercel « Invalid Configuration » | CNAME absent/mal saisi, ou propagation en cours | Vérifier le Nom (juste le sous-domaine) ; attendre ; `nslookup monprojet.terravidhal.me` |
| Certificat HTTPS en attente | DNS pas encore propagé | Attendre, Vercel réessaie seul |
| Les liens d'install / magic links pointent vers `localhost` ou `*.vercel.app` | `NEXT_PUBLIC_SITE_URL` / `BETTER_AUTH_URL` pas mis à jour ou pas redéployé | Corriger + **Redeploy** |
| Magic link en spam | Domaine Resend non vérifié / `AUTH_EMAIL_FROM` absent | Étape 4 |
