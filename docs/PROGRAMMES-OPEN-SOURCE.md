# Programmes de soutien open source — où candidater avec Logoforge

> Recherche du 2026-09-27. Les conditions changent souvent : **revérifier la page officielle
> avant de candidater**. Candidater avec le dépôt **public** `terravidhal/logoforge` (logos +
> outillage MIT), donc seulement **après sa publication** sur GitHub.

## Vue d'ensemble

| Programme | Ce qu'on obtient | Accessible à Logoforge ? | Statut |
|---|---|---|---|
| **Vercel Open Source Program** | 3 600 $ de crédits Vercel sur 3 ans + « OSS Starter Pack » (crédits de services tiers) | **Oui, le plus adapté** : projet actif, hébergé sur Vercel, jeunes projets acceptés | Cohortes tous les 3 mois — actuellement fermé, prochaine ouverture à surveiller |
| **Codex for Open Source** (OpenAI) | 6 mois de ChatGPT Pro (avec Codex) + crédits API (fonds de 1 M$) + accès conditionnel à Codex Security | **Possible** via « apply anyway and explain why » | Ouvert, examen au fil de l'eau |
| **Claude for Open Source** (Anthropic) | 6 mois de Claude Max 20x (≈ 1 200 $) — sans crédits API | **Difficile au lancement** (seuils élevés), possible plus tard ou via la voie « critical » | Ouvert, examen au fil de l'eau |
| **Sentry for Open Source** | Suivi d'erreurs gratuit, sans limite de durée | Oui, dès qu'on veut du monitoring | Permanent |
| **JetBrains Open Source** | Licences All Products Pack pour l'équipe cœur | Possible (si tu utilises leurs IDE) | Permanent |
| **Cloudflare Community Program** | Fonds open source (1 M$ supplémentaire annoncé en août 2026) | Surtout pour les projets de l'écosystème Cloudflare | À suivre |

## 1. Vercel Open Source Program — priorité n°1

- **Offre** : 3 600 $ de crédits de plateforme sur 3 ans + OSS Starter Pack.
- **Critères officiels** : projet open source activement développé et maintenu ; hébergé (ou destiné à
  être hébergé) sur Vercel ; impact mesurable ou potentiel de croissance ; **un code de conduite** ;
  crédits utilisés uniquement pour le travail open source. Les jeunes projets sont acceptés.
- **À préparer** : ~~code de conduite~~ ✅ (`logos-data/CODE_OF_CONDUCT.md`, Contributor Covenant 2.1), et quelques chiffres (étoiles,
  visites, installations via le registry) au moment de candidater.
- **Quand** : 4 cohortes par an ; la dernière a fermé le 13 septembre 2026. Surveiller l'annonce
  suivante sur le forum Vercel Community.
- Liens : [page du programme](https://vercel.com/open-source-program) ·
  [cohorte Spring 2026](https://vercel.com/blog/vercel-open-source-program-spring-2026-cohort) ·
  [annonce Summer 2026](https://community.vercel.com/t/open-source-program-applications-open-for-summer-2026/48567)

## 2. Codex for Open Source (OpenAI)

- **Offre** : 6 mois de ChatGPT Pro avec Codex ; crédits API via le Codex Open Source Fund (1 M$,
  premier arrivé premier servi) pour les projets qui utilisent Codex dans leurs revues de PR,
  automatisations ou releases ; accès à Codex Security au cas par cas.
- **Critères** : mainteneur principal ou projet public largement utilisé — *« If your project doesn't
  fit the criteria but it plays an important role in the ecosystem, apply anyway and explain why »*.
- **Argument pour Logoforge** : 909 logos libres, registry shadcn, serveur MCP et API utilisés par
  d'autres outils — et la section marques africaines, absente des autres sets.
- Liens : [page officielle](https://developers.openai.com/community/codex-for-oss) ·
  [formulaire](https://openai.com/form/codex-for-oss/)

### Codex — réponses envoyées

**Envoyé le 2026-10-02** par Vidhal (compte ChatGPT, rôle « mainteneur principal », toutes les options cochées).
Le formulaire bloque les robots : coller ses questions dans le chat pour adapter les réponses.

**Why is this repository eligible?** (444/500)
> Logoforge is a new open-source set of 909 brand logos (SVG + typed React components) for developers. It is listed in the official shadcn/ui registry directory, so any shadcn project can install a logo with one command, and it ships an MCP server and a free JSON API. It fills a real gap: African brands (MTN, M-Pesa, Flutterwave, Paystack...) missing from other sets. Every file is CC0 or official, with its source recorded. Launched Sept 2026.

**How will you use the API credits?** (368/500)
> To review contributed logos at scale: a Codex PR reviewer in GitHub Actions that checks each new SVG (source and licence, unsafe markup, dark/mono variants, naming), triages logo requests from issues, and drafts release notes. Also to extend the generator to Vue and Svelte components, and to keep the MCP server's tool descriptions and docs accurate as the set grows.

**Why does your project need Codex Security?** (470/500)
> Logoforge ships code straight into other people's apps: the shadcn CLI writes our components into their codebases, and our MCP server hands SVG and React code to AI editors. A malicious SVG slipping in through a contributed logo (script, event handler, external reference) would be a supply-chain risk for every user. Our pipeline already rejects these, but Codex Security would let us audit the generator, the registry and the MCP server in depth as contributions grow.

**Anything else?** (386/500)
> I'm the sole maintainer: I built the import pipeline (pinned CC0 sources, SVGO, security checks, automatic dark and mono variants, CI validation on every PR). The project is young (launched this week), so stars are still low, but it is growing through the shadcn directory. A focus is African tech brands, which developers in Africa cannot find elsewhere. Site: logoforge.terravidhal.me

## 3. Claude for Open Source (Anthropic)

- **Offre** : 6 mois de Claude Max 20x (≈ 1 200 $). **Pas** de crédits API.
- **Critères officiels (une seule voie suffit)** :
  - mainteneur d'une bibliothèque avec ≥ 500 dépôts dépendants, ≥ 100 paquets dépendants, ou
    ≥ 200 000 téléchargements mensuels cumulés ;
  - contributeur cœur d'un grand projet de fondation (CPython, Rust, Node.js TSC, Apache, CNCF…) ;
  - ≥ 100 PR fusionnées dans des dépôts dont tu n'es pas propriétaire sur 12 mois ;
  - ≥ 20 contributeurs externes uniques avec PR fusionnées sur 12 mois ;
  - score de criticité OpenSSF ≥ 0,4.
  - *« Don't quite fit? If you maintain something the ecosystem quietly depends on, apply anyway. »*
- **Réalisme** : au lancement, Logoforge ne remplit aucun seuil. À viser quand le projet aura des
  contributeurs externes (voie « 20 contributeurs ») ou beaucoup d'installations.
- ⚠️ Les articles de blog citent encore « 5 000 étoiles ou 1 M de téléchargements npm » : ce sont les
  anciens critères, la page officielle fait foi.
- Lien : [page officielle](https://claude.com/contact-sales/claude-for-oss)

## Et la carte « OSS » sur Logoforge

Si un programme t'accepte, tu peux l'afficher dans une carte OSS (badge ♡ OSS) — une ligne dans
`lib/sponsors.ts` avec `badge: "oss"`. Vérifie d'abord que les conditions du programme autorisent
à le mentionner publiquement, et n'affiche jamais un programme qui ne t'a pas accepté.

## Annuaire utile

[OSS Perks](https://www.ossperks.com/) recense les avantages pour projets open source ;
[Maintainer Month partner pack](https://maintainermonth.github.com/partner-pack) (GitHub) aussi.
