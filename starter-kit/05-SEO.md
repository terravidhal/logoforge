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
