# 04 — Déploiement : Vercel, domaine, DNS Hostinger

## Vue d'ensemble

```
ton PC ──git push (main)──► GitHub ──► Vercel (projet logoforge-site, équipe terravidhals-projects, Hobby)
                                     │
                     logoforge.terravidhal.me  ◄── CNAME chez Hostinger (zone terravidhal.me)
```

| Élément | Valeur |
|---|---|
| Projet Vercel | `logoforge-site` — https://vercel.com/terravidhals-projects/logoforge-site |
| Équipe / plan | `terravidhals-projects` / Hobby |
| Dépôt relié | `terravidhal/logoforge-site` (branche de production : `main`) |
| Domaine | `logoforge.terravidhal.me` (+ `logoforge-site.vercel.app`) |
| Variable d'env. (Production) | `NEXT_PUBLIC_SITE_URL = https://logoforge.terravidhal.me` |
| Node | 22 en local ; Vercel utilise son défaut (24 LTS) |

## Mettre en production

**Chaque push sur `main` met le site en production automatiquement** (depuis le 6 octobre 2026 :
`vercel.json`, qui désactivait ce déploiement, a été supprimé à la demande de Vidhal — règle valable
pour tous ses projets). Les autres branches créent des aperçus automatiques.

```bash
npm run build            # d'abord vérifier en local
git push                 # main → production (build Vercel ~2-3 min)
vercel ls                # suivre l'état du déploiement
```

Le build Vercel clone le dépôt et son sous-module public `logos-data`
(`terravidhal/logoforge`) : un nouveau logo doit donc être **poussé dans le sous-module** avant le
push du dépôt principal.

`vercel deploy --prod` reste possible en secours : il envoie alors les fichiers locaux, sauf ce que
liste `.vercelignore` (`captures`, `.cache`, `public/logos`, `logos-data/.cache`,
`logos-data/node_modules`, `logos-data/reports`, `starter-kit`, `docs`).

## Vérifier après un déploiement

```bash
U=https://logoforge.terravidhal.me
for p in / /logos/stripe /cloud /sponsors /legal /docs/shadcn /r/registry.json /r/stripe.json \
         /api/logos.json /logos/stripe/icon.svg /sitemap.xml /robots.txt /opengraph-image; do
  printf "%-24s " $p; curl -s -o NUL -w "%{http_code}\n" $U$p
done
```

Tout doit répondre `200` (une page inexistante → `404`). Test réel du registry :
`npx shadcn@latest add @logoforge/stripe` dans un projet qui a le registry dans `components.json`.

Un aperçu protégé se teste avec `vercel curl` :
`MSYS_NO_PATHCONV=1 vercel curl /logos/stripe --deployment <url-aperçu> --yes`.

## Revenir en arrière

Dans le tableau de bord Vercel → *Deployments* → choisir un ancien déploiement → **Promote to
Production** (ou `vercel rollback`). Aucun build à refaire.

## Domaine et DNS (Hostinger)

La zone DNS de `terravidhal.me` est gérée chez **Hostinger** (serveurs `dns-parking.com`), pas chez
Vercel. Enregistrements liés aux projets :

| Nom | Type | Valeur | Projet |
|---|---|---|---|
| `logoforge` | CNAME | `75aa8e3b6c632c46.vercel-dns-017.com.` | Logoforge (ajouté le 2026-09-30, TTL 300) |
| `blockforge` | CNAME | `b6e29557aa6665ca.vercel-dns-017.com.` | Blockforge |
| `cvmalin` | CNAME | `6d08c5f110852213.vercel-dns-017.com.` | CV Malin |

Ne pas toucher aux autres enregistrements (`www`, Resend : `send`, `resend._domainkey`, `_dmarc`,
vérification Google sur `@`, et depuis le 2026-10-07 les **MX ImprovMX** sur `@` + le SPF fusionné de `@` —
voir `starter-kit/13-EMAIL-DOMAINE.md`).

### Avec la CLI Hostinger

```bash
H=~/bin/hostinger/hostinger.exe
$H domains portfolio list
$H dns records list terravidhal.me
# ajouter / remplacer UN enregistrement (seuls les enregistrements de même nom + type sont remplacés) :
$H dns records validate terravidhal.me --zone '[{"name":"x","type":"CNAME","ttl":300,"records":[{"content":"cible."}]}]'
$H dns records update   terravidhal.me --zone '[…même JSON…]'
```

Bonne pratique : `list --format json` **avant et après** et comparer (c'est ce qui a été fait pour
`logoforge` : 1 ajout, 0 suppression).

### Ajouter un nouveau sous-domaine à un projet Vercel

1. Le projet doit avoir une **production qui fonctionne** (sinon Vercel refuse le domaine).
2. `vercel domains add <sous-domaine>.terravidhal.me <projet>`
3. `vercel domains verify <sous-domaine>.terravidhal.me` → donne la cible CNAME exacte.
4. Créer le CNAME chez Hostinger (ci-dessus). Le HTTPS est actif en ~1 minute.

## Fichiers de vérification à ne jamais supprimer

| Fichier | Sert à | Note |
|---|---|---|
| `public/.well-known/glama.json` | Prouver à **Glama** que le connecteur MCP `me.terravidhal.logoforge/logoforge` est à Vidhal (statistiques, contrôles de santé) | Glama revérifie régulièrement : le supprimer fait perdre la revendication. Le jeton `glama_claim_…` n'est pas un secret (lié au compte Glama, sans donnée personnelle) |

## Variables d'environnement

```bash
vercel env ls
printf 'valeur' | vercel env add NOM production
vercel env pull          # récupère les variables de développement dans .env.local (ignoré par Git)
```

`.env.local` contient aussi un `VERCEL_OIDC_TOKEN` créé par `vercel link` : ne jamais le committer
(il est ignoré par `.env*`).

## Après la mise en ligne (à faire)

- **Google Search Console** : ajouter `https://logoforge.terravidhal.me` et soumettre
  `https://logoforge.terravidhal.me/sitemap.xml` (le domaine est déjà vérifié par le TXT Google).
- Surveiller la PR shadcn → [05-REGISTRY-MCP-API.md](05-REGISTRY-MCP-API.md).
