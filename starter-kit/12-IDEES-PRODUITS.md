# 12 — Idées de produits (pour plus tard)

> Les idées notées en route, avec de quoi décider le moment venu. Une idée = une section.
> Ne pas démarrer une idée tant que les produits en cours (Certifstudio, lancement Logoforge) ne sont pas stabilisés.

---

## « Built in Africa » — annuaire des produits tech africains

*Notée le 2026-10-07, après l'e-mail de BuiltByVibe (builtbyvibe.dev).*

### D'où vient l'idée
BuiltByVibe est un annuaire d'applications faites avec l'IA : ~150 projets, 14 catégories, fiche par projet
(démo, GitHub, outils IA), canaux machine (`llms.txt`, serveur MCP, API, RSS), mise en avant payante 5 $ / 30 jours.
Il grandit en écrivant aux propriétaires de dépôts GitHub. Le modèle est simple ; les niches évidentes (apps IA,
registries shadcn — shoogle.dev, registry.directory —, serveurs MCP — Glama, Smithery) sont déjà prises.

### L'idée
Un annuaire **des startups, SaaS, outils et apps construits en Afrique** (fintech, e-commerce, édition, éducation,
outils pour développeurs…), avec fiches soignées et canaux machine.

**Pourquoi nous :**
- niche peu occupée et crédible pour Terra (section *African brands* de Logoforge, Certifstudio vise l'Afrique francophone) ;
- **Mobile Money via Chariow** pour les mises en avant payantes — ce que les annuaires anglophones n'ont pas ;
- chaque fiche renvoie vers l'écosystème (Logoforge, Blockforge, Certifstudio) ; les fondateurs inscrits sont des clients potentiels.

### Ce qu'on réutilise (déjà construit)
| Brique | Vient de |
|---|---|
| Fiches, catégories, recherche, galerie, SEO (metadata, sitemap, JSON-LD, OG) | Logoforge |
| Serveur MCP en lecture seule, API JSON publique, `llms.txt` | Logoforge |
| Comptes (Better Auth, lien magique + Google), base Neon, e-mails Resend | Certifstudio / Blockforge |
| Paiement Chariow (Mobile Money), webhook, rattrapage | Certifstudio / Blockforge |
| Logos des marques africaines (et méthode : jamais de PNG vectorisé) | Logoforge `african-brands` |

### Fonctionnalités v1
- Fiche produit : nom, logo, pays, catégorie, description, lien, fondateurs, année, stack ; page par pays et par catégorie.
- Soumission gratuite (avec revue avant publication), revendication de fiche par le fondateur.
- Mise en avant payante (Mobile Money / carte), carte « Sponsor » comme sur Logoforge.
- Canaux machine : `llms.txt`, MCP (`search_products`, `get_product`), API JSON, RSS des nouveautés.
- Bilingue FR / EN dès le départ (Afrique francophone + anglophone).

### Démarrage (le plus important)
- **Remplir avant d'ouvrir** : 100 à 200 produits connus, saisis par nous (Wave, Paystack, Flutterwave, Jumia,
  Chipper Cash, M-Pesa, Andela, Moniepoint, Djamo, Yango…), pour que le site ait de la valeur le jour 1.
- Faire connaître : communautés tech africaines, LinkedIn, X ; prévenir chaque produit listé qu'il a une fiche
  (un message personnel, **pas d'e-mails de masse à des inconnus** — c'est la limite du modèle BuiltByVibe).

### À trancher le moment venu
Nom et domaine · périmètre (seulement l'Afrique francophone d'abord ?) · prix de la mise en avant · revue manuelle
ou semi-automatique des soumissions · Vercel Pro dès le départ (usage commercial).

## Blog tech et IA, monétisé par la publicité Google

Noté le 11/10/2026, idée de Terra.

- **L'idée** : un blog sur la tech et l'IA, traité comme une application à part entière, qui gagne de l'argent avec
  la publicité Google. Le service s'appelle **AdSense** (afficher des annonces sur ses pages) ; « Google Ads » sert à
  l'inverse, à acheter de la publicité.
- **Ce qu'on a déjà** : la série d'articles du blog du portfolio (hébergement, VPS, sécurité) peut servir de contenu
  de lancement.
- **À trancher le moment venu** :
  - sous-domaine (`blog.terravidhal.me`) ou domaine à part (le domaine gratuit terradevui / vidhaldevui) ;
  - hébergement : site statique sur Cloudflare (gratuit, sans limite de requêtes), comme Logoforge ;
  - AdSense demande un site avec assez de contenu original et des pages légales (confidentialité, contact) ;
  - les annonces déposent des cookies, donc **bandeau de consentement obligatoire** pour les visiteurs européens ;
  - la méthode SEO de [`05-SEO.md`](05-SEO.md), section 10, s'applique directement : contenu original, 2 articles par
    semaine, rien en masse.
