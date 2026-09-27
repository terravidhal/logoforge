# 03 — Design system (identité « Blockforge », réutilisable)

> Objectif : un rendu **premium, sobre, technique** qui ne ressemble pas à « un site fait par une
> IA ». Par défaut chaque nouveau produit reprend ce système ; on ne change que la marque
> (nom, logo, éventuellement une couleur d'accent) — voir `01-FICHE-PROJET.md`.

## Principes

1. **Monochrome.** Noir, blanc, gris neutres (`oklch` chroma 0). Pas de dégradé de couleur,
   pas de texte en dégradé, pas de glassmorphism décoratif.
2. **Sombre par défaut** (`defaultTheme="dark"`), mode clair disponible via bascule.
3. **Signature « plan d'architecte »** : grille blueprint, conteneur à rails verticaux,
   petites **croix de construction** aux intersections.
4. **Typo Geist** (sans + mono), titres serrés (`tracking-tight`), hiérarchie par la taille et
   la graisse, pas par la couleur.
5. **Mouvement sobre et intentionnel** : courbes expo-out, jamais de rebond ; tout s'annule
   sous `prefers-reduced-motion`.
6. **Vraies captures du produit** plutôt que des illustrations génériques.

## Tokens (extrait de `app/globals.css`, shadcn « neutral »)

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
@custom-variant dark (&:is(.dark *));

:root {            /* clair */
  --background: oklch(1 0 0);      --foreground: oklch(0.145 0 0);
  --card: oklch(1 0 0);            --muted-foreground: oklch(0.556 0 0);
  --primary: oklch(0.205 0 0);     --primary-foreground: oklch(0.985 0 0);
  --border: oklch(0.922 0 0);      --ring: oklch(0.708 0 0);
  --radius: 0.625rem;
}
.dark {            /* sombre (défaut) */
  --background: oklch(0.145 0 0);  --foreground: oklch(0.985 0 0);
  --card: oklch(0.205 0 0);        --muted-foreground: oklch(0.708 0 0);
  --primary: oklch(0.922 0 0);     --primary-foreground: oklch(0.205 0 0);
  --border: oklch(1 0 0 / 10%);    --input: oklch(1 0 0 / 15%);
}
```

> **Copier `app/globals.css` de Blockforge en entier** (~900 lignes) : il contient aussi tous
> les utilitaires et animations signature ci-dessous, déjà réglés.

## Utilitaires signature

```css
@utility bg-grid-lg {   /* grille blueprint, carrés de 96px, trait 9 % */
  background-image:
    linear-gradient(to right, color-mix(in oklab, var(--foreground) 9%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklab, var(--foreground) 9%, transparent) 1px, transparent 1px);
  background-size: 96px 96px;
}
@utility bg-grid-sm { /* même principe, 24px, trait 4 % */ }
@utility bg-dots    { /* points 1px, pas 14px, 16 % */ }
```

Autres utilitaires déjà dans le CSS : `animate-marquee(-reverse)`, `animate-caret`,
`animate-status`, `animate-sonar`, `border-beam`, `beam-hover`, `animate-orbit`, `flux-x/y`,
`animate-word-cycle`, `bg-stripes`, `.silver` (surface « argent brossé » premium, pour les cartes
de licence / stats).

⚠️ **Ne jamais créer de classe `.shimmer`** : un utilitaire global du même nom existe déjà et
rend le texte invisible. Utiliser le composant `<ShimmerBorder>`.

## Mise en page : le conteneur à rails

```tsx
<main className="flex-1">
  <div className="relative mx-auto w-full max-w-5xl border-x border-border/60">   {/* rails */}
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-grid-lg mask-[linear-gradient(to_bottom,black_8%,transparent_38%)]" />
    </div>
    <Section>…</Section>   {/* border-t + croix aux intersections des rails */}
  </div>
</main>
```

- `components/section.tsx` : `<Section>` (filet supérieur + `<Cross>` en haut à gauche/droite).
- `max-w-5xl` pour les pages de contenu, `max-w-6xl` pour les pages larges.
- Grille **masquée en dégradé** (visible en haut, s'efface vers le bas).
- Rythme vertical : `py-20 sm:py-28` pour les sections majeures.

## Typographie

| Usage | Classes |
|---|---|
| Hero H1 | `text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-balance` |
| H2 section | `text-3xl sm:text-4xl font-semibold tracking-tight` |
| Sur-titre (avec parcimonie, 1 par page max) | `font-mono text-xs uppercase tracking-widest text-muted-foreground` |
| Corps | `text-base sm:text-lg text-muted-foreground text-pretty` (≤ 70 caractères par ligne) |
| Code / chemins | `font-mono` (Geist Mono) |

## Logo : la recette

1. **Forme simple** tracée en `stroke` 2px sur une grille 24×24 (compatible `lucide`),
   `stroke="currentColor"` pour hériter du thème.
2. **Un détail signature** qui « sort » du cadre : chez Blockforge, un carré détaché **incliné
   de −8°** (`transform="rotate(-8 18 6)"`). Pour marsile infini : l'étoile type Gemini.
3. Composants : `BrandMark` (SVG seul) + `BrandLogo` (marque + nom en `font-bold tracking-tight`).
4. Déclinaisons générées **par code** avec `next/og` (voir plus bas) : favicon, OG image,
   logo email, visuels réseaux, visuels Chariow.

## Visuels générés par code (`next/og` / `ImageResponse`)

Tout visuel de marque se fait avec une **route qui renvoie une image** : identique au site,
reproductible, zéro Figma.

- `app/opengraph-image.tsx` (1200×630), `app/apple-icon.tsx`, `app/email-logo/route.tsx`.
- **Visuels ponctuels** (Instagram 1080×1080, bannière Chariow 1400×520, vignette 1200×1200,
  photo de profil) : créer une route temporaire `app/<nom>/route.tsx`, récupérer le PNG avec
  `curl http://localhost:3000/<nom> -o fichier.png`, **puis supprimer la route**.
- Police Geist dans `ImageResponse` : la charger depuis Google Fonts (format TTF) :

```ts
async function loadGeist(text: string, weight: number) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Geist:wght@${weight}&text=${encodeURIComponent(text)}`)).text();
  const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
  if (!url) throw new Error("Geist introuvable");
  return (await fetch(url)).arrayBuffer();
}
// new ImageResponse(<… style={{ fontFamily: "Geist" }} />, { width, height,
//   fonts: [{ name: "Geist", data: await loadGeist("texte", 700), weight: 700, style: "normal" }] })
```

- Style des visuels : fond `#0a0a0a`, grille `rgba(255,255,255,0.05)`, texte `#fafafa`,
  secondaire `#a1a1aa`, bordures `#27272a`, coins arrondis 16–20px, **croix/équerres** dans les
  coins, contenu **centré dans le cercle** si l'image peut être rognée en rond.

## Mouvement

- Courbe par défaut : `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out). Durées 200–600 ms.
- Entrées : montée légère + fondu (+ léger flou qui se résorbe pour les titres).
- Échelonner les éléments d'une même liste, **pas** une animation identique sur chaque section.
- Les révélations doivent **améliorer un état déjà visible** (le contenu reste lisible si
  l'animation ne se lance pas).
- `@media (prefers-reduced-motion: reduce)` : tout coupé ou remplacé par un fondu.
- Intro de marque (home, 1× par session) : script anti-FOUC dans `<head>` qui ajoute
  `.intro-playing` avant le premier rendu, avec un **failsafe 5 s** qui révèle la page.

## Emails

Tables + CSS inline, **fond clair** (beaucoup de clients ignorent le mode sombre), carte
blanche 440px bordée `#e4e4e7`, logo PNG hébergé, bouton noir `#0a0a0a` texte blanc, lien de
secours en clair, pied de page gris + ligne « Found this in spam? Click "Not spam" ».

## Interdits (tests « anti-slop »)

- Bordure colorée épaisse sur un seul côté des cartes.
- Texte en dégradé, glassmorphism par défaut, grilles de cartes identiques à l'infini.
- Sur-titres en capitales espacées au-dessus de **chaque** section ; numérotation 01/02/03
  décorative.
- Fond crème/beige « chaleureux ».
- Titre qui déborde sur mobile (tester à 390px).
- Contraste < 4.5:1 pour le texte courant.
