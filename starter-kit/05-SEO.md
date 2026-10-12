# 05 — SEO (technique + Search Console + croissance)

> Sur Blockforge, le SEO technique était ~90 % bon dès le départ ; les deux manques
> (canonical, JSON-LD) ont été corrigés ensuite. Ici tout est fait **dès le début**.
> Rappel : le code accélère l'indexation, mais le classement vient surtout de
> **l'ancienneté + des backlinks**. Domaine neuf = patience (semaines).

## 1. Metadata globale (`app/layout.tsx`)

```ts
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),                     // rend toutes les URLs absolues
  title: { default: `${siteConfig.name} — ${siteConfig.tagline}`, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },                     // canonical de la home
  keywords: ["…", "…"],
  authors: [{ name: "Vidhal Elame", url: siteConfig.links.x }],
  creator: "Vidhal Elame",
  openGraph: { type: "website", url: siteUrl, siteName: siteConfig.name, title, description },
  twitter: { card: "summary_large_image", title, description, creator: "@TerraVidhal" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};
```
`<html lang="en">` (site en anglais).

## 2. Chaque page : `generateMetadata` + canonical relatif

```ts
export const metadata: Metadata = {
  title: "Pricing",                                    // → « Pricing — MonProduit »
  description: "…",                                    // unique par page, ≤ 160 car.
  alternates: { canonical: "/pricing" },               // relatif, résolu par metadataBase
};
```
Routes dynamiques : `generateMetadata({ params })` avec title/description/canonical propres.
Pages privées (`/account`, `/login`) : `robots: { index: false, follow: false }`.

## 3. `app/robots.ts`

```ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/account", "/login"] },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
```
Bloquer aussi les pages de prévisualisation internes (ex. `/builder/preview`).

## 4. `app/sitemap.ts`

Lister **toutes** les pages publiques, y compris les pages générées (catégories, fiches, docs,
templates). Priorité : home 1.0, pages clés 0.8, fiches 0.6. Chaque nouvelle route publique =
l'ajouter ici (oubli fréquent).

## 5. Données structurées JSON-LD (`components/json-ld.tsx`)

```tsx
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
```

| Page | Schéma | Effet dans Google |
|---|---|---|
| Home / pricing | `SoftwareApplication` + `Offer` (prix) | Prix dans les résultats |
| FAQ | `FAQPage` | Questions dépliables |
| Pages profondes | `BreadcrumbList` | Fil d'Ariane |

Vérifier avec **Rich Results Test** : https://search.google.com/test/rich-results

## 6. Images de partage

`app/opengraph-image.tsx` (1200×630, `next/og`) : fond sombre + grille + logo + tagline +
3 chiffres clés en pastilles. Les pages importantes peuvent avoir leur propre
`opengraph-image.tsx`. Tester le rendu sur X (Post → coller l'URL) et avec opengraph.xyz.

## 7. Pièges déjà rencontrés

- **404 « fantômes »** : un fragment de texte qui commence par `/` (ex. un chemin affiché
  `/invoices` dans un nœud texte séparé) est pris pour un lien par Googlebot → 404 depuis la
  racine. Afficher les chemins en **un seul nœud texte** (`app/ledger/invoices`).
- Les pages `/builder/preview?b=…` doivent être bloquées dans `robots.ts` (sinon des centaines
  d'URLs quasi vides).
- « Détectée / Explorée, actuellement non indexée » sur un domaine neuf = **normal**, pas un bug.

## 8. Search Console (à chaque nouveau projet)

La propriété **Domaine** `sc-domain:terravidhal.me` existe déjà (voir `04-…`). Donc :
1. **Sitemaps** → `https://monprojet.terravidhal.me/sitemap.xml` → Envoyer.
2. **Inspection de l'URL** → la home, puis `/pricing` etc. → **Demander une indexation**
   (quelques pages clés, pas toutes).
3. **Bing Webmaster Tools** : importer depuis Search Console (5 min).
4. Revenir dans 1–2 semaines : **Pages** (indexées vs non), **Performances**, **Améliorations**
   (JSON-LD détecté).

## 9. Croissance (après lancement)

- **Content gaps** (méthode la plus rentable) : Search Console → Performances → export
  12 mois → `Pages.csv` + `Queries.csv` → trouver les requêtes où on apparaît **sans page
  dédiée** → écrire ces pages.
- **Backlinks** : Product Hunt, annuaires de l'écosystème (ex. annuaire des registries shadcn,
  awesome-lists), dev.to, Reddit (un sub à la fois), dépôts open source qui renvoient au site.
- **Microsoft Clarity** (gratuit) : voir où les visiteurs décrochent.
- Une vraie **doc multi-pages** (une URL par sujet, sidebar) plutôt qu'une page à ancres :
  chaque page a son title/description → plus de pages indexées.

## 10. Méthode SEO avec Claude (à lancer quand la Search Console a des données)

Tirée de l'article de Nicholas Dulait (« How to use Claude Opus 5.5 for SEO », X, 8/10/2026), adaptée à nos sites.
L'article vend ChatSEO (payant) ; tout ce qui suit se fait avec **la Search Console (gratuite) et Claude Code**.

**Prérequis** : sitemaps soumis dans la Search Console, puis **3 à 4 semaines** de données. L'IA ne connaît ni les
volumes de recherche ni nos positions : sans données réelles, elle devine. Règle : **ne jamais inventer un volume** ;
une case vide vaut mieux qu'un chiffre plausible.

**L'ordre (chaque étape n'a de sens que si la précédente existe)**

1. **Choisir l'argent** : viser les recherches de gens prêts à acheter (« alternative à X », « X vs Y »,
   « modèle de … »), pas le trafic d'ego (« qu'est-ce qu'un certificat »). Pour lire l'intention, regarder ce que
   Google classe : pages produit ou service = commercial (on vise) ; articles et définitions = informatif (plus tard).
2. **Travailler par motifs** : une même intention où un seul mot change. Les nôtres :
   - Certifstudio : « modèle de certificat de [type] » (31 types, 2 051 modèles) ;
   - CVMalin : « modèle CV [métier] » ;
   - Logoforge : « logo [marque] SVG » (971 logos) ;
   - Blockforge : « [composant] shadcn », « alternative à [concurrent] ».

   Outils gratuits : Google Suggest (ajouter `*` au début ou à la fin du mot), Keyword Planner de Google Ads pour
   les volumes.
3. **Pour un logiciel, l'ordre des types de pages** : alternatives, comparatifs, intégrations, contraintes
   (« sans abonnement », « gratuit »), prix, cas d'usage, problèmes, fonctionnalités. Rester honnête dans les
   comparatifs, y compris là où l'on perd.
4. **Une requête = une page.** Avant d'écrire : Search Console → Performances → filtrer la requête → onglet Pages.
   Si une page a déjà des clics ou des impressions, on l'améliore au lieu d'en créer une seconde (sinon les deux se
   concurrencent).
5. **Mieux que les 3 premiers, plus une chose qu'ils n'ont pas** : un vrai modèle à essayer, un outil, un simulateur,
   nos propres chiffres, de vraies images. **Sinon on ne publie pas.** Google sanctionne le contenu peu original
   produit en masse (« scaled content abuse », mars 2024), qu'il soit écrit par une IA ou par un humain, et les pages
   où seul un mot change (« doorway pages »). **C'est le piège n° 1 pour nos pages par type et par métier : chaque
   variante doit dire quelque chose que seule elle peut dire.**
6. **Sur la page** : un seul H1 avec le mot-clé ; le titre est l'élément le plus fort (un mot de plus peut couvrir
   deux requêtes) ; la meta description sert à faire cliquer ; données structurées ; **au moins 5 liens internes**
   vers chaque nouvelle page, placés dans le texte de pages proches (un lien de menu ne dit rien à Google).
7. **Un gabarit de page et un fichier de process**, pas un prompt : refaire une page qu'on aime comme gabarit, et
   écrire un fichier de règles que Claude lit avant chaque page (gabarit, 5 liens internes, données structurées,
   **mise à jour du sitemap**, demande d'indexation).
8. **Garde-fous de l'agent** :
   - **contrôle des pertes** : avant toute publication, lister ce qui existait dans l'ancienne version et manque
     dans la nouvelle (tableaux, quiz, formulaires, images, liens). L'auteur a perdu des quiz et des tableaux de
     classement à cause d'un agent qui réécrivait ses pages ;
   - **jamais de suppression de page décidée par l'IA** : elle classe, on décide ;
   - autorisé : lire les données, écrire des brouillons. Avec accord : publier, changer un titre qui a des clics,
     ajouter une redirection. Interdit : supprimer une page, toucher à `robots.txt` ou aux canonicals, envoyer un
     e-mail, acheter.
9. **La régularité est la stratégie** : 2 pages par semaine pendant un an plutôt que 30 d'un coup, et **une page par
   jour au maximum** sur un domaine récent. Un humain relit chaque page.
10. **Réparer avant de publier plus** : couper les pages sans clic depuis 90 jours (sauf celles de moins de 3 mois) ;
    réorienter les pages vers les requêtes que Google leur donne déjà (H1, meta, 100 premiers mots, contenu) ; puis
    regrouper par thèmes avec une page centrale.
11. **Les liens (autorité)**, du gratuit au payant : réclamer les mentions sans lien ; écrire aux sites qui classent
    déjà là où l'on veut être ; demander à entrer dans les listes « meilleurs outils » où un concurrent figure déjà ;
    publier nos propres classements honnêtes ; publier des données à nous, qu'on peut citer. **Acheter en dernier**
    (Google l'interdit sans `rel="sponsored"`), et se méfier d'un profil de liens « trop propre ».
12. **GEO (être cité par ChatGPT et les IA)** : ça commence par un bon SEO, car ChatGPT cherche sur Google. Les IA
    réécrivent la question en requêtes du type « meilleur … 2026 [pays] », « avis [marque] », « alternative à
    [concurrent] ». Il faut donc être **listé dans les classements des autres**, et présent sur Reddit, YouTube,
    LinkedIn. Ne pas se classer soi-même premier dans ses propres classements (les IA l'ont appris). `llms.txt` ne
    sert à rien d'après la documentation de Google.
13. **Patience** : environ 6 mois avant qu'un nouveau domaine décolle ; après une modification, attendre jusqu'à
    2 mois ; ne pas toucher une page modifiée depuis moins de 60 jours.

**Routine du lundi** (Claude Code et un export de la Search Console) : comparer les 28 derniers jours aux 28
précédents. Une page qui perd des clics a soit perdu sa position (il faut une meilleure page), soit perdu du taux de
clic à position égale (il faut un meilleur titre, ou une réponse d'IA s'affiche au-dessus). Les pages qui entrent
dans le top 10 passent en priorité. Finir par 5 actions classées par valeur pour le business, pas par trafic.

**Premier chantier proposé** : un seul site (Certifstudio, qui vend), une page de référence faite à la main pour son
meilleur motif, puis 2 pages par semaine.

## 11. SEO programmatique (noté le 12/10/2026, à lancer après le §10)

Source : article de NoimosAI sur X (9/10). Principe : **un modèle de page + une base de données = une page par
recherche précise** (Zapier « connecter [A] et [B] », Canva « modèles de [type] », Wise « [devise A] en [devise B] »).
Les recherches à faible volume deviennent rentables parce que chaque page coûte peu à produire.

**Nos motifs possibles**

| Site | Motif | Ce qui change d'une page à l'autre |
|---|---|---|
| **CVMalin** (meilleur cas) | « Exemple de CV [métier] », « CV [métier] sans expérience » | un vrai exemple de CV, les compétences et mots-clés du métier, les erreurs fréquentes, bouton « créer le mien » |
| **Certifstudio** | « Questions d'examen [certification] », « Préparer [certification] » | questions d'exemple, programme, durée, conseils |
| **Blockforge** | « Bloc [type] shadcn » (pricing, hero, FAQ…) | la démo en direct et le code à installer |
| **Logoforge** | « Logo SVG [technologie] » | **prudence** : logos de marques déposées, vérifier les conditions de chaque marque |

**Méthode**
1. Trouver un motif : une partie fixe + une partie qui change ; regarder ce que Google affiche déjà pour comprendre
   ce que les gens attendent.
2. Rassembler des données **propres à chaque page** (nos exemples, nos questions, nos composants) ; noter la source
   et la date de ce qui peut changer.
3. Une ligne par page dans un tableau : identifiant stable, mot-clé, titre, adresse, contenu.
4. Un seul modèle de page en Next.js (`generateStaticParams`), maillage entre pages voisines, entrées dans le sitemap.
5. **Pilote de 5 à 10 pages**, puis vérifier : la page répond-elle vraiment ? est-elle indexée ? amène-t-elle des
   inscriptions ? On n'élargit que ce qui marche.

**Règle de Google** : les pages produites en masse **sans valeur propre** (seul le titre change) sont du spam.
Une combinaison sans contenu à elle → on ne la publie pas.
