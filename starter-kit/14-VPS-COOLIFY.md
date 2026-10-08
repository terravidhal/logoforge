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

## Ce que Cloudflare apporte d'autre (fil X du 6/10/2026, tri fait)

- **R2** : ZIP de Certifstudio au-delà de 4,5 Mo, fonds importés, sauvegardes.
- **Tunnel** : exposer un service local (agent sur le PC ou le VPS) sur un nom de domaine, sans ouvrir de port.
- **Queues** : plus tard, pour l'envoi d'e-mails en masse.
- **Workers + D1** : bien pour de **nouveaux** petits projets légers. Attention au plan gratuit : 100 000 requêtes
  par jour et **10 ms de calcul par requête**, donc pas pour du calcul lourd (PDF). Pas pour Certifstudio : il
  faudrait le réécrire (Postgres, moteur PDF natif, authentification).
