# Croissance — objectif 5 000 étoiles GitHub

> Le plan pour faire connaître Logoforge et faire monter les étoiles de
> **github.com/terravidhal/logoforge**, sans tricher. Rédigé le **2026-10-03** (2 étoiles,
> ~27 visiteurs/jour d'après Vercel Analytics). À mettre à jour à chaque action.

## 0. Ce qu'il ne faut jamais faire

| Interdit | Pourquoi |
|---|---|
| **Acheter des étoiles** (« 1 000 stars pour 50 $ ») | Faux comptes, **interdit par les conditions de GitHub** : dépôt masqué ou supprimé, réputation détruite, et les programmes OSS (Codex, Vercel) vérifient ces chiffres |
| **Demander des votes** sur Hacker News, Reddit ou Product Hunt | Interdit noir sur blanc sur HN (*« Please don't ask friends to upvote or comment »*) ; les « anneaux de vote » sont détectés et le post est **enterré** |
| **Spammer** (même message copié-collé partout, commentaires en série) | Bannissement des comptes, et ça se voit |

Les étoiles ne s'achètent pas : elles viennent de **gens qui trouvent l'outil utile au bon moment**.
Tout le plan consiste à mettre Logoforge devant beaucoup de développeurs **en même temps**.

## 1. Comment font les projets à 40 000 étoiles

1. **Un lancement qui « prend »** — surtout **Hacker News** (une première page = souvent plusieurs
   centaines d'étoiles en 24–48 h).
2. **La boucle GitHub Trending** : beaucoup d'étoiles en peu de temps → le dépôt entre dans
   *Trending* (github.com/trending) → des milliers de développeurs le voient chaque jour → encore plus
   d'étoiles. **C'est pour ça qu'il faut concentrer les efforts sur 1–3 jours**, pas les étaler.
3. **Des relais** : newsletters (JavaScript Weekly, React Status, Bytes, This Week in React, TLDR),
   vidéos YouTube de développeurs connus, comptes X influents, Reddit.
4. **Être utile au quotidien** : chaque utilisateur satisfait en amène d'autres (annuaire shadcn,
   MCP, awesome-lists — déjà en place).
5. **La durée** : la plupart ont mis des **mois ou des années**. Plusieurs « vagues » successives
   (lancement, grosse mise à jour, article viral…).

**Ordre de grandeur réaliste** : un bon lancement coordonné = quelques centaines à ~2 000 étoiles ;
5 000 = plusieurs vagues sur quelques mois.

## 2. Préparer le terrain (avant tout lancement)

- [ ] **README irrésistible** (dépôt public) : une **image ou un GIF** en haut (la galerie, le
      builder), la phrase-choc, `npx shadcn add @logoforge/stripe` visible tout de suite, les
      différenciateurs (marques africaines, mono knockout, MCP), un appel « ⭐ Star if useful ».
- [ ] **Image de partage du dépôt** (*Settings → Social preview*, 1280×640) : c'est elle qui
      s'affiche quand le lien GitHub est partagé sur X / LinkedIn / Slack.
- [ ] **Topics GitHub** : `shadcn`, `shadcn-ui`, `logos`, `svg`, `brand-logos`, `react`,
      `tailwindcss`, `icons`, `mcp`, `open-source` (pour la recherche GitHub).
- [ ] **CONTRIBUTING clair** + quelques **issues « good first issue »** (ex. « Add Wave logo when an
      official SVG exists ») : un projet vivant attire.
- [x] **Rappel sur le site** : après une copie, « ★ Star Logoforge on GitHub » (une fois par visite)
      + bouton « Star on GitHub » avec étoile animée dans le header.
- [ ] **Un compte X** pour poster le jour J (perso ou produit).

## 3. Hacker News — comment ça se passe

Hacker News (news.ycombinator.com) est le forum tech de Y Combinator : énorme audience de
développeurs, très exigeante, allergique au marketing. La section **« Show HN »** est faite
exactement pour un projet comme Logoforge.

### Les règles officielles (à respecter à la lettre)
- *« Show HN is for something you've made that other people can play with. »* → Logoforge
  convient : on peut l'utiliser tout de suite.
- *« Please make it easy for users to try your thing out, ideally without barriers such as signups
  or emails. »* → ✅ aucun compte, aucun email chez nous.
- *« Off topic: blog posts, sign-up pages, newsletters, lists… Don't post landing pages. »*
- *« To post, submit a story whose title begins with 'Show HN'. »*
- Titres : pas de majuscules partout, pas de points d'exclamation, pas de superlatifs.
- *« Please don't ask friends to upvote or comment. That's not ok on HN. »*
- *« Please don't use HN primarily for promotion »* → avoir un compte qui participe aussi aux
  discussions (commenter d'autres sujets).

### Le compte
- Créer le compte HN **quelques semaines avant** et y participer normalement (lire, commenter
  sincèrement) : un compte neuf qui poste directement sa promo est vu avec méfiance (nom affiché en
  vert pendant les premières semaines).

### Le post
- **Titre** (sobre, factuel, ≤ 80 caractères) — exemples :
  - `Show HN: Logoforge – 970 brand logos as shadcn components, free and open source`
  - `Show HN: Logoforge – Install any tech brand logo with npx shadcn add`
- **URL** : le site (https://logoforge.terravidhal.me) — on peut l'essayer immédiatement ; le
  dépôt GitHub est cité dans le premier commentaire. (Alternative : l'URL GitHub, si on veut
  maximiser les étoiles — le README doit alors être parfait.)
- **Le premier commentaire, posté par toi juste après** (c'est la clé) : qui tu es, **pourquoi** tu
  l'as fait, ce qui est **techniquement intéressant**, et les **limites honnêtes**. Exemple de fond :
  - le problème (chercher des logos propres, dark mode cassé, PNG flous) ;
  - le pipeline : sources CC0 figées (Simple Icons, gilbarbara), SVGO, rejet des SVG dangereux,
    **version sombre calculée automatiquement** (contraste 3:1), **mono « knockout »** détecté dans un
    Chrome headless pour les logos en badge ;
  - le registry shadcn (dans l'annuaire officiel), le **serveur MCP**, l'API JSON ;
  - les **marques africaines** absentes des autres sets, et pourquoi ;
  - les limites : marques déposées (usage nominatif uniquement), pas encore de Vue/Svelte ;
  - ce que tu aimerais comme retours.

### Le jour et l'heure
- **Mardi, mercredi ou jeudi**, vers **8 h – 10 h heure de New York (ET)**, soit environ
  **14 h – 16 h à Paris** (13 h – 15 h en Afrique de l'Ouest, GMT). L'Amérique se réveille et
  l'Europe est encore là.

### Pendant les premières heures
- **Rester disponible 4 à 6 h** pour répondre à **chaque** commentaire, poliment, même aux critiques
  (on te dira peut-être « pourquoi pas juste Simple Icons ? » → expliquer la valeur ajoutée sans
  dénigrer).
- Ne **jamais** partager le lien en demandant « allez voter » : partager le **site** sur X / LinkedIn
  est ok, demander des votes HN ne l'est pas.
- Avoir le site prêt à encaisser du trafic (Vercel le fait) et **Vercel Analytics** ouvert.

### Si ça ne décolle pas
- C'est fréquent (beaucoup de posts passent inaperçus). HN a une **« second-chance pool »** : les
  modérateurs remontent parfois de bons posts passés inaperçus. On peut aussi écrire poliment à
  **hn@ycombinator.com**.
- On pourra retenter **plus tard**, avec une vraie nouveauté (ex. support Vue/Svelte, 1 500 logos) —
  pas en reposant le même lien la semaine suivante.

## 4. Le plan de lancement coordonné (sur 3 jours)

| Jour | Action | Qui |
|---|---|---|
| J-14 | Compte HN créé et actif ; README + social preview + topics ; textes prêts | toi / moi |
| J-3 | Programmer Product Hunt (mardi–jeudi) ; prévenir 5–10 amis développeurs (de **regarder**, pas de voter) | toi |
| **J (matin ET)** | **Show HN** + premier commentaire | toi |
| J | Post **X** + **LinkedIn** (vidéo), lien vers le site | toi |
| J+1 | **Reddit** : r/reactjs, r/webdev, r/nextjs, r/shadcn — un sub par jour, angle « feedback wanted » | toi |
| J+1 | **Product Hunt** (si pas le même jour que HN) | toi |
| J+2 | Article **dev.to / Hashnode** « How I built… » | moi (rédaction) / toi |
| J+2 → J+7 | Soumettre aux **newsletters** (formulaires gratuits de JavaScript Weekly, React Status, Bytes, This Week in React) | toi |

## 5. Les options payantes (si on veut investir)

À n'envisager **qu'après** un premier lancement organique, pour amplifier :
- **Parrainage de newsletters développeurs** (un encart dans un numéro) — vrai public, une partie
  met une étoile. Demander les tarifs et l'audience avant.
- **Mise en avant par un créateur** (vidéo YouTube / thread X d'un développeur suivi) — choisir des
  créateurs dont l'audience utilise React/shadcn.
- **Pas** de « services d'étoiles » ni de « promotion GitHub » : c'est la même chose que des fausses
  étoiles.

## 6. Mesurer

| Quoi | Où |
|---|---|
| Étoiles | page du dépôt / star-history.com |
| Visiteurs, pages vues, provenance | Vercel Analytics (`/analytics` du projet) |
| Installations | (à ajouter plus tard : compteur d'appels au registry `/r/*`) |
| Trafic Google | Search Console (J+7 / J+14) |

Noter chaque lancement ici (date, canal, résultat) pour savoir ce qui marche.

## Sources
- Règles Show HN : news.ycombinator.com/showhn.html
- Règles générales HN : news.ycombinator.com/newsguidelines.html
