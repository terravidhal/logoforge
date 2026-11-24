# V2 — Les 100 logos les plus recherchés

> Branche `v2-versions`. Liste de travail pour le sourçage des **versions officielles**
> (icône seule, lockup horizontal, lockup vertical, wordmark) décrites dans
> [`V2-PLAN.md`](./V2-PLAN.md).
>
> **Les URL ci-dessous sont des adresses *probables* de kit officiel.** Elles doivent être
> revérifiées au moment du téléchargement. Si une adresse a changé, chercher `/brand`,
> `/press`, `/newsroom`, `/media`, `/design` ou le dépôt GitHub officiel — **jamais** un site
> tiers.

---

## 1. Méthode de classement

Ce classement est un **jugement documenté**, pas une mesure analytique : le dépôt n'expose pas
de statistiques de recherche. Il pourra être recalibré plus tard avec Plausible / Search Console.

Critères, dans l'ordre :

1. **Notoriété auprès des développeurs** — probabilité qu'un développeur reconnaisse la marque
   et l'utilise dans un projet, un README ou une page « built with ».
2. **Intensité de recherche d'assets** — les marques dont on cherche souvent le *wordmark* ou le
   *lockup* (et pas seulement l'icône) sont favorisées, car c'est l'objet de la v2.
3. **Couverture de la stack** — un logo par brique majeure : IA, langages, frameworks, runtimes,
   bases de données, cloud, DevOps, outils, design, paiements, social.
4. **Diversité de la galerie** — éviter un top 100 mono-catégorie ; les marques consumer très
   connues (YouTube, Spotify, PayPal…) entrent en fin de liste car leurs lockups servent aussi
   beaucoup dans les pages marketing.
5. **Déjà demandées / à fort intérêt pour les kits officiels** — les marques qui publient un vrai
   brand kit sont prioritaires (le sourçage est faisable proprement).

Construction : 10 paliers de 10, du plus « cœur de métier développeur » au plus « grand public ».
Chaque slug a été vérifié comme présent dans `data/curation.json` (galerie de 1 030 logos).

Légende des versions à chercher : **icône** = `official-icon`, **H** =
`official-lockup-horizontal`, **V** = `official-lockup-vertical`, **WM** =
`official-wordmark`. Les extras (icône applicative, mono/sombre officiels) ne sont cherchés que
si le kit les propose.

---

## 2. Palier 1 — Big Tech, IA et infrastructure (1–10)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 1) |
|---:|---|---|---|---|---|
| 1 | GitHub (`github`) | Developer tools | https://github.com/logos | icône, WM | ✓ icon, icon-dark, lockup H, lockup H-dark — WM/V absents |
| 2 | Google (`google`) | OS & hardware | https://about.google/brand-resource-center/ | icône, WM, lockups | ✓ WM — icon/H/V absents |
| 3 | Microsoft (`microsoft`) | OS & hardware | https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks | icône, WM, icônes produits | absent (PDF uniquement) |
| 4 | Apple (`apple`) | OS & hardware | https://www.apple.com/newsroom/image-gallery/ · https://developer.apple.com/app-store/marketing/guidelines/ | icône, icône app | absent (PNG/PDF) |
| 5 | AWS (`aws`) | Cloud & hosting | https://aws.amazon.com/architecture/icons/ · https://aws.amazon.com/logos/ | icône, H, icônes services | absent (aucun SVG marque) |
| 6 | OpenAI (`openai`) | AI | https://openai.com/brand/ | icône, H, V, WM | ✓ icon, icon-dark, WM, WM-dark — H/V absents |
| 7 | Meta (`meta`) | Social | https://about.meta.com/brand/resources/ | icône, WM | absent (portail d'assets) |
| 8 | NVIDIA (`nvidia`) | OS & hardware | https://www.nvidia.com/en-us/about-nvidia/legal-info/logo-brand-usage/ | icône, WM | ✓ lockup H, lockup V — icon/WM absents |
| 9 | Docker (`docker`) | DevOps | https://www.docker.com/company/newsroom/media-resources/ | icône, H, V, WM | ✓ icon — H/V/WM absents |
| 10 | Kubernetes (`kubernetes`) | DevOps | https://www.cncf.io/artwork/ (Kubernetes) | icône, H, V, WM | ✓ icon, icon-mono, lockup H, lockup V — WM absent |

## 3. Palier 2 — Cœur de la stack web (11–20)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 1) |
|---:|---|---|---|---|---|
| 11 | React (`react`) | Frameworks | https://react.dev/ (+ dépôt `facebook/react`) | icône, WM | ✓ icon, WM — H/V absents |
| 12 | Next.js (`nextjs`) | Frameworks | https://vercel.com/design/brands (Next.js) | icône, H, WM | ✓ icon, WM — H/V absents |
| 13 | TypeScript (`typescript`) | Languages | https://www.typescriptlang.org/branding/ | icône, WM | ✓ icon — WM/H/V absents |
| 14 | Node.js (`nodejs`) | Runtimes | https://nodejs.org/en/about/resources/ | icône, H, WM | ✓ icon, lockup H, H-dark, lockup V, V-dark — WM absent |
| 15 | Python (`python`) | Languages | https://www.python.org/community/logos/ | icône, H, V, WM | ✓ lockup H (SVG d'origine sans viewBox) — icon/V/WM absents |
| 16 | JavaScript (`javascript`) | Languages | https://www.javascript.com/ | icône, WM | absent (aucun kit officiel) |
| 17 | Vercel (`vercel`) | Cloud & hosting | https://vercel.com/brand | icône, WM | ✓ icon, lockup H — WM/V absents |
| 18 | Stripe (`stripe`) | Payments | https://stripe.com/newsroom/brand-assets | icône, H, V, WM | ✓ WM, WM-dark — icon/H/V absents |
| 19 | Tailwind CSS (`tailwindcss`) | UI & CSS | https://tailwindcss.com/brand | icône, WM | ✓ icon, lockup H — WM/V absents |
| 20 | Figma (`figma`) | Design | https://www.figma.com/brand/ | icône, WM | ✓ icon — H/V/WM absents |

## 4. Palier 3 — IA, données et cloud (21–30)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 2) |
|---:|---|---|---|---|---|
| 21 | Anthropic (`anthropic`) | AI | https://www.anthropic.com/press-kit | icône, WM | ✓ icon, WM — H/V absents |
| 22 | Claude (`claude`) | AI | https://www.anthropic.com/press-kit | icône, WM | ✓ icon, icon-square, lockup H — WM/V absents |
| 23 | Google Gemini (`google-gemini`) | AI | https://about.google/brand-resource-center/ | icône, WM | absent (ressources Gemini derrière un accès partenariat) |
| 24 | Hugging Face (`hugging-face`) | AI | https://huggingface.co/brand | icône, WM | ✓ icon, icon-mono, lockup H — WM/V absents |
| 25 | Supabase (`supabase`) | Databases | https://supabase.com/brand-assets | icône, WM | ✓ icon, lockup H, H-dark, H-mono — WM/V absents |
| 26 | Firebase (`firebase`) | Cloud & hosting | https://firebase.google.com/brand-guidelines | icône, WM | ✓ icon, icon-mono, lockup H, H-dark, lockup V — WM absent |
| 27 | Cloudflare (`cloudflare`) | Cloud & hosting | https://www.cloudflare.com/brand/logo/ | icône, H, WM | ✓ lockup H, H-dark — icon/WM/V absents |
| 28 | PostgreSQL (`postgresql`) | Databases | https://wiki.postgresql.org/wiki/Logo | icône, WM | ✓ icon, icon-mono — H/V/WM absents |
| 29 | MongoDB (`mongodb`) | Databases | https://www.mongodb.com/brand-resources | icône, H, WM | ✓ lockup H, H-dark — icon/WM/V absents |
| 30 | Redis (`redis`) | Databases | https://github.com/redis/docs (dépôt officiel) | icône, WM | ✓ icon, lockup H — V/WM absents |

## 5. Palier 4 — Données, collaboration et gestion (31–40)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 2) |
|---:|---|---|---|---|---|
| 31 | MySQL (`mysql`) | Databases | https://www.mysql.com/about/legal/logos.html | icône, WM | absent (PNG/EPS uniquement) |
| 32 | Prisma (`prisma`) | Databases | https://github.com/prisma/presskit | icône, WM | ✓ icon, lockup H — V/WM absents |
| 33 | Git (`git`) | Developer tools | https://git-scm.com/community/logos | icône, WM | ✓ icon, lockup H — V/WM absents |
| 34 | GitLab (`gitlab`) | DevOps | https://about.gitlab.com/press/press-kit/ | icône, H, V, WM | ✓ icon, lockup H — V/WM absents |
| 35 | Slack (`slack`) | Communication | https://slack.com/brand-guidelines | icône, H, WM | ✓ icon — H/V/WM absents (portail tiers) |
| 36 | Discord (`discord`) | Communication | https://discord.com/branding | icône, WM | ✓ icon, icon-mono, icon-inverse, lockup H, H-mono, H-dark — V/WM absents |
| 37 | Notion (`notion`) | Productivity | https://www.notion.com/ (media kit) | icône, WM | ✓ icon — H/V/WM absents |
| 38 | Linear (`linear`) | Productivity | https://linear.app/brand | icône, WM | ✓ icon, icon-mono, icon-inverse, lockup H, H-dark — WM/V absents |
| 39 | Jira (`jira`) | Productivity | https://atlassian.design/foundations/logos | icône, WM | ✓ icon, lockup H, H-dark — V/WM absents |
| 40 | Atlassian (`atlassian`) | Productivity | https://atlassian.design/foundations/logos | icône, H, WM | ✓ icon, icon-mono, lockup H, H-mono, H-dark — WM/V absents |

## 6. Palier 5 — Langages et frameworks (41–50)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 3, 24/11) |
|---:|---|---|---|---|---|
| 41 | Java (`java`) | Languages | https://www.oracle.com/java/technologies/ (+ brand Oracle) | icône, WM | absent (PNG/PDF seulement) |
| 42 | PHP (`php`) | Languages | https://www.php.net/download-logos.php | icône, H, WM | ✓ WM — icon/H/V absents |
| 43 | Ruby (`ruby`) | Languages | https://www.ruby-lang.org/en/about/logo/ | icône, WM | ✓ icon — H/V/WM absents (kit sans SVG) |
| 44 | Go (`go`) | Languages | https://go.dev/blog/go-brand | icône, WM | ✓ WM, WM-dark — icon/H/V absents |
| 45 | Rust (`rust`) | Languages | https://foundation.rust-lang.org/policies/logo-policy-and-media-guide/ | icône, H, WM | ✓ icon — H/V/WM absents |
| 46 | Kotlin (`kotlin`) | Languages | https://kotlinlang.org/docs/kotlin-brand-assets.html | icône, WM | ✓ icon, H, H-dark — V/WM absents |
| 47 | Swift (`swift`) | Languages | https://developer.apple.com/swift/resources/ | icône, WM | ✓ icon, H — V/WM absents |
| 48 | Angular (`angular`) | Frameworks | https://angular.dev/press-kit | icône, WM | ✓ icon, H (+dark) — V/WM absents |
| 49 | Vue (`vue`) | Frameworks | https://github.com/vuejs/art | icône, WM | ✓ icon, icon-mono, icon-dark — H/V/WM absents |
| 50 | Svelte (`svelte`) | Frameworks | https://svelte.dev/ (+ dépôt `sveltejs/branding`) | icône, WM | ✓ icon, H, V, WM, icon-square |

## 7. Palier 6 — Frameworks serveur et méta-frameworks (51–60)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 3, 24/11) |
|---:|---|---|---|---|---|
| 51 | Django (`django`) | Frameworks | https://www.djangoproject.com/community/logos/ | icône, V, WM | ✓ WM, WM-inverse — icon/H/V absents |
| 52 | Laravel (`laravel`) | Frameworks | https://laravel.com/ (+ dépôt `laravel/laravel`) | icône, H, WM | ✓ icon, WM — H/V absents |
| 53 | Ruby on Rails (`rails`) | Frameworks | https://rubyonrails.org/ (+ dépôt `rails/rails`) | icône, WM | ✓ icon (lot 3) — WM/H/V absents |
| 54 | Spring (`spring`) | Frameworks | https://spring.io/ (trademarks) | icône, WM | ✓ icon — H/V/WM absents |
| 55 | Express (`express`) | Frameworks | https://expressjs.com/ (+ dépôt `expressjs/express`) | icône, WM | ✓ icon, H — V/WM absents |
| 56 | NestJS (`nestjs`) | Frameworks | https://nestjs.com/ (+ dépôt `nestjs/nest`) | icône, WM | ✓ icon — H/V/WM absents |
| 57 | FastAPI (`fastapi`) | Frameworks | https://fastapi.tiangolo.com/ (+ dépôt `tiangolo/fastapi`) | icône, WM | ✓ H, icon-dark (lot 3) — icon/V/WM absents |
| 58 | Flask (`flask`) | Frameworks | https://flask.palletsprojects.com/ (+ dépôt `pallets/flask`) | icône, WM | ✓ icon, icon-square, H (lot 3) — V/WM absents |
| 59 | Astro (`astro`) | Frameworks | https://astro.build/ (+ dépôt `withastro/astro`) | icône, H, WM | ✓ icon, H (+dark) — V/WM absents |
| 60 | Nuxt (`nuxt`) | Frameworks | https://nuxt.com/ (+ dépôt `nuxt/nuxt`) | icône, WM | ✓ H, H-dark (lot 3) — icon/V/WM absents |

> **Lot 3 terminé (2026-11-24)** — les 20 logos manquants du palier 41–64 sont traités.
> Nouveaux dossiers sourcés depuis les kits officiels : PHP (wordmark), Ruby (icône gemme),
> Go (wordmark clair/sombre), Rust (icône), Kotlin (icône + lockup H clair/sombre),
> Swift (icône + lockup H), Angular (icône + lockup H, clair/sombre via le press kit),
> Vue (icône couleur/mono/blanche), Svelte (icône, H, V, wordmark, icône carrée),
> Django (wordmark + inverse), Laravel (logomark + logotype), Spring (icône), Express (icône + H),
> NestJS (icône), Astro (icône + H, clair/sombre), VS Code (icône + variante blanche),
> JetBrains (lockup H), IntelliJ IDEA (icône) et Postman (lockups H + V). Java reste `absent`
> (Oracle/Dev.java ne publient que PNG/PDF). Rails 53, FastAPI 57, Flask 58 et Nuxt 60 étaient
> déjà livrés. Chaque dossier a ses `source.json` et un `absent.json` pour les versions non
> publiées ; `npm run import` puis `npm run check` sont verts.

## 8. Palier 7 — Éditeurs et outils du quotidien (61–70)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 3/4, 24/11) |
|---:|---|---|---|---|---|
| 61 | VS Code (`vscode`) | Editors & IDEs | https://code.visualstudio.com/ (+ dépôt `microsoft/vscode`) | icône, WM | ✓ icon, icon-dark — H/V/WM absents |
| 62 | JetBrains (`jetbrains`) | Editors & IDEs | https://www.jetbrains.com/company/brand/ | icône, logos produits | ✓ H — icon/V/WM absents |
| 63 | IntelliJ IDEA (`intellij-idea`) | Editors & IDEs | https://www.jetbrains.com/company/brand/ | icône, WM | ✓ icon — H/V/WM absents |
| 64 | Postman (`postman`) | Developer tools | https://www.postman.com/company/press-media/ | icône, WM | ✓ H, V — icon/WM absents |
| 65 | npm (`npm`) | Developer tools | https://www.npmjs.com/ (+ dépôt `npm/logos`) | icône, WM | ✓ icon, H, H-mono — V/WM absents |
| 66 | Yarn (`yarn`) | Developer tools | https://yarnpkg.com/ (+ dépôt `yarnpkg/berry`) | icône, WM | ✓ icon, H (inline) — V/WM absents |
| 67 | pnpm (`pnpm`) | Developer tools | https://pnpm.io/ (+ dépôt `pnpm/pnpm`) | icône, WM | absent (SVG officiel rejeté : url() externe) |
| 68 | Bun (`bun`) | Runtimes | https://bun.sh/ (+ dépôt `oven-sh/bun`) | icône, WM | ✓ icon — H/V/WM absents |
| 69 | Deno (`deno`) | Runtimes | https://deno.com/ (+ dépôt `denoland`) | icône, WM | ✓ icon — H/V/WM absents |
| 70 | Chrome (`chrome`) | Browsers | https://www.google.com/chrome/ (+ brand Google) | icône, WM | ✓ icon — H/V/WM absents |

## 9. Palier 8 — Build, tests et qualité (71–80)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 4, 24/11) |
|---:|---|---|---|---|---|
| 71 | webpack (`webpack`) | Build tools | https://webpack.js.org/ (+ dépôt `webpack/webpack.js.org`) | icône, WM | ✓ icon, H, H-dark — V/WM absents |
| 72 | Vite (`vite`) | Build tools | https://vite.dev/ (+ dépôt `vitejs/vite`) | icône, WM | ✓ icon — H/V/WM absents |
| 73 | Babel (`babel`) | Build tools | https://babeljs.io/ (+ dépôt `babel/babel`) | icône, WM | ✓ WM — icon/H/V absents |
| 74 | ESLint (`eslint`) | Developer tools | https://eslint.org/ (+ dépôt `eslint/eslint`) | icône, WM | ✓ H, H-dark — icon/V/WM absents |
| 75 | Prettier (`prettier`) | Developer tools | https://prettier.io/ (+ dépôt `prettier/prettier`) | icône, WM | ✓ H — icon/V/WM absents |
| 76 | Jest (`jest`) | Testing | https://jestjs.io/ (+ dépôt `jestjs/jest`) | icône, WM | ✓ icon — H/V/WM absents |
| 77 | Playwright (`playwright`) | Testing | https://playwright.dev/ (+ dépôt `microsoft/playwright`) | icône, WM | ✓ icon — H/V/WM absents |
| 78 | Cypress (`cypress`) | Testing | https://www.cypress.io/press-kit (+ dépôt `cypress-io/cypress`) | icône, WM | ✓ icon, H — V/WM absents |
| 79 | Storybook (`storybook`) | Testing | https://storybook.js.org/ (+ dépôt `storybookjs/brand`) | icône, WM | ✓ icon (+mono/dark), H (+dark) — V/WM absents |
| 80 | Sentry (`sentry`) | Monitoring | https://sentry.io/branding/ (+ dépôt `getsentry`) | icône, WM | ✓ icon — H/V/WM absents |

## 10. Palier 9 — Observabilité, DevOps, OS et mobile (81–90)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 4, 24/11) |
|---:|---|---|---|---|---|
| 81 | Datadog (`datadog`) | Monitoring | https://www.datadoghq.com/about/resources/ (brand) | icône, WM | ✓ icon, H, V (+dark) — WM absent |
| 82 | Grafana (`grafana`) | Monitoring | https://grafana.com/trademark-policy/ | icône, WM | ✓ icon — H/V/WM absents |
| 83 | Prometheus (`prometheus`) | Monitoring | https://prometheus.io/ (CNCF artwork) | icône, WM | ✓ icon, H — V/WM absents |
| 84 | Terraform (`terraform`) | DevOps | https://www.hashicorp.com/brand | icône, WM | absent (kit JS / 429, aucun SVG unitaire) |
| 85 | Jenkins (`jenkins`) | DevOps | https://www.jenkins.io/artwork/ | icône, WM | ✓ icon — H/V/WM absents |
| 86 | NGINX (`nginx`) | DevOps | https://www.nginx.com/ (+ brand F5) | icône, WM | ✓ lockup H, H-dark — icon/V/WM absents |
| 87 | Linux (`linux`) | OS & hardware | https://www.linuxfoundation.org/press (+ Linux mark) | icône, WM | absent (kernel.org, LMI, LF brand guidelines) |
| 88 | Ubuntu (`ubuntu`) | OS & hardware | https://design.ubuntu.com/brand/ubuntu-logo/ | icône, H, V, WM | ✓ lockup H, icon-inverse — icon/V/WM absents |
| 89 | Android (`android`) | OS & hardware | https://developer.android.com/distribute/marketing-tools/brand-guidelines | icône, WM | ✓ icon — H/V/WM absents (wordmark interdit) |
| 90 | iOS (`ios`) | OS & hardware | https://developer.apple.com/app-store/marketing/guidelines/ | icône, WM | absent (badges Apple/PNG uniquement) |

> **Lot 4 terminé (2026-11-24)** — les 20 logos suivants (65–84) sont traités. npm (icône +
> lockup H couleur/noir), Yarn (icône + lockup H inline), Bun, Deno, Chrome, webpack (icône + H
> clair/sombre), Vite, Babel (wordmark), ESLint (H clair/sombre), Prettier, Jest, Playwright,
> Cypress (icône + H), Storybook (icônes + H, variantes inverse/mono), Sentry (glyphe), Datadog
> (icône + H + V, clair/sombre via `Logo_Assets.zip`), Grafana et Prometheus (icône + H) sont
> sourcés depuis les domaines ou dépôts officiels. pnpm reste `absent` : le seul SVG servi par
> pnpm.io contient une référence `url()` externe et est rejeté par le pipeline. Terraform reste
> `absent` : kit HashiCorp non directement téléchargeable (page 429, aucun SVG unitaire dans le
> dépôt `hashicorp/terraform`). `npm run import` et `npm run check` sont verts.

## 11. Palier 10 — Média, social et paiements (91–100)

| # | Logo (slug) | Famille | Kit officiel probable | À chercher | Statut V2 (lot 5, 24/11) |
|---:|---|---|---|---|---|
| 91 | Spotify (`spotify`) | Media & music | https://developer.spotify.com/documentation/design | icône, WM | ✓ icon (+mono/inverse), lockup H (+mono/inverse) — V/WM absents |
| 92 | Netflix (`netflix`) | Media & music | https://brand.netflix.com/ | icône, WM | absent (portail JS, aucun SVG public) |
| 93 | YouTube (`youtube`) | Media & music | https://www.youtube.com/howyoutubeworks/policies/brand-guidelines/ | icône, WM | absent (aucun SVG téléchargeable) |
| 94 | Instagram (`instagram`) | Social | https://about.instagram.com/brand | icône, WM | ✓ icon (+inverse) — H/V/WM absents |
| 95 | Facebook (`facebook`) | Social | https://about.meta.com/brand/resources/facebook/ | icône, WM | absent (page 404 / portail Meta) |
| 96 | X (`x`) | Social | https://about.x.com/en/who-we-are/brand-toolkit | icône, WM | absent (toolkit 403, aucun SVG public vérifié) |
| 97 | LinkedIn (`linkedin`) | Social | https://brand.linkedin.com/ | icône, WM | absent (archives officielles sans SVG) |
| 98 | PayPal (`paypal`) | Payments | https://www.paypal.com/us/webapps/mpp/brand-hub | icône, H, WM | ✓ icon, wordmark — H/V absents |
| 99 | Visa (`visa`) | Payments | https://usa.visa.com/legal/visa-logo.html | icône, H, WM | absent (SVG derrière un formulaire) |
| 100 | Mastercard (`mastercard`) | Payments | https://www.mastercard.com/brandcenter | icône, H, V, WM | ✓ icon — H/V/WM absents |

> **Lot 5 terminé (2026-11-24)** — les 16 logos restants du top 100 (85–100) ont un dossier
> `data/variants/`. Sourcés depuis les domaines officiels : Jenkins (icône SVG, CC BY-SA),
> NGINX (lockup horizontal clair/sombre depuis nginx.org), Ubuntu (lockup + Circle of Friends
> blanc), Android (robot plat, CC BY 3.0), Spotify (icône et logo complet, couleur/noir/blanc,
> extraits des ZIP officiels), Instagram (glyphes noir/blanc du pack 2023), PayPal (monogramme
> et wordmark du CDN `paypalobjects.com`), Mastercard (symbole du Brand Center). Sont `absent` :
> Linux (kernel.org/LMI/LF ne publient pas le logo Linux), iOS (Apple : badges PNG), Netflix
> (portail JS), YouTube (aucun SVG), Facebook (page 404), X (toolkit 403), LinkedIn (archives
> sans SVG) et Visa (SVG derrière formulaire). Chaque dossier a ses `source.json`/`absent.json` ;
> 50 fichiers SVG ont été ajoutés, rendus en PNG via Playwright (218/218 rendus officiels OK).

> **Vérification du 24/11/2026 (reprise)** — Contrôle sur disque de `data/variants/` :
> **100/100 slugs du top 100 ont un dossier**, dont **82 avec au moins un SVG officiel** et
> **18 avec seulement un `absent.json`** (Apple, AWS, Google Gemini, JavaScript, Meta, Microsoft,
> MySQL, Java, pnpm, Terraform, Linux, iOS, Netflix, YouTube, Facebook, X, LinkedIn, Visa).
> Les 20 remplaçants (101–120) ont aussi tous un dossier (11 avec fichiers, 9 `absent`).
> Il n'y a donc **aucun logo sans dossier** : la mention « 56 logos sans dossier » du rapport
> initial est périmée. Aucun nouveau fichier n'a été inventé ; les `absent` restent la règle.

---

## 12. Remplaçants (101–120)

Si un logo du top 100 n'a aucun kit officiel exploitable (uniquement PNG/EPS), il peut être
remplacé par un de ces logos, également très demandés :

| # | Logo (slug) | Kit officiel probable | Statut V2 (lot 5, 24/11) |
|---:|---|---|---|
| 101 | Shopify (`shopify`) | https://www.shopify.com/brand-assets | ✓ lockup H (+inverse/mono), icon (+mono/inverse) — V/WM absents |
| 102 | WordPress (`wordpress`) | https://wordpress.org/about/logos/ | absent (AI/PDF uniquement) |
| 103 | Webflow (`webflow`) | https://webflow.com/ (brand) | absent (pages brand 404) |
| 104 | Framer (`framer`) | https://www.framer.com/ (brand) | ✓ lockup H, icon (+inverse) — V/WM absents |
| 105 | Adobe (`adobe`) | https://www.adobe.com/legal/permissions.html | absent (PDF uniquement) |
| 106 | Adobe Photoshop (`adobe-photoshop`) | https://www.adobe.com/legal/permissions.html | ✓ icon — H/V/WM absents |
| 107 | Blender (`blender`) | https://www.blender.org/about/logo/ | absent (seulement des planches multi-logos) |
| 108 | Unity (`unity`) | https://unity.com/legal/branding-guidelines | ✓ icon (+dark) — H/V/WM absents |
| 109 | Unreal Engine (`unrealengine`) | https://www.unrealengine.com/en-US/branding-guidelines | absent (403, aucun SVG vérifié) |
| 110 | Godot (`godot`) | https://godotengine.org/ (brand/licence) | ✓ icon (+mono/dark), H (+dark), V (+dark) — WM absent |
| 111 | Steam (`steam`) | https://partner.steamgames.com/ (brand Valve) | absent (icônes UI seulement) |
| 112 | PlayStation (`playstation`) | https://www.playstation.com/ (brand Sony) | ✓ icon — H/V/WM absents |
| 113 | Epic Games (`epicgames`) | https://www.epicgames.com/ (brand) | absent (403) |
| 114 | Roblox (`roblox`) | https://www.roblox.com/ (brand) | absent (aucun SVG de marque) |
| 115 | Debian (`debian`) | https://www.debian.org/logos/ | ✓ icon, V — H/WM absents |
| 116 | Ansible (`ansible`) | https://www.ansible.com/ (brand Red Hat) | ✓ icon, wordmark-inverse — H/V/WM absents |
| 117 | PyCharm (`pycharm`) | https://www.jetbrains.com/company/brand/ | ✓ icon, H — V/WM absents |
| 118 | WebStorm (`webstorm`) | https://www.jetbrains.com/company/brand/ | ✓ icon, H — V/WM absents |
| 119 | DigitalOcean (`digitalocean`) | https://www.digitalocean.com/ (brand/trademark) | ✓ lockup H (+inverse), V (+inverse) — icon/WM absents |
| 120 | Twilio (`twilio`) | https://www.twilio.com/brand | absent (bibliothèque sous permissions) |

> **Remplaçants traités (2026-11-24)** — les 20 slugs 101–120 ont désormais un dossier
> `data/variants/` : 11 avec fichiers officiels (Shopify, Framer, Adobe Photoshop, Unity, Godot,
> PlayStation, Debian, Ansible, PyCharm, WebStorm, DigitalOcean) et 9 `absent` documentés. Sources : domaine officiel de chaque marque, ZIP officiels extraits pour Shopify
> et DigitalOcean, `resources.jetbrains.com` pour PyCharm/WebStorm. Blender reste `absent` :
> le seul SVG publié est une planche multi-logos, et le découper reviendrait à recomposer.

---

## 13. Notes de sourçage

- **Une page de kit n'est pas un fichier.** Le `source.json` doit pointer l'URL exacte du `.svg`
  téléchargé, pas seulement la page qui le propose.
- **Les kits ZIP** : ne pas télécharger un ensemble > 50 Mo. Chercher le SVG unitaire sur le même
  domaine officiel ; si seul le ZIP géant existe, noter `absent.json` avec la raison.
- **GitHub officiel** : vérifier l'organisation (ex. `vercel`, `vitejs`, `nuxt`) et l'absence de
  mention « fork ». Un dépôt communautaire n'est pas officiel.
- **Marques sans kit SVG** : `absent.json` documenté (page, date, résultat). Ne jamais combler
  avec Wikimedia, seeklogo, worldvectorlogo ou une reconstruction.
- **Ordre de traitement recommandé** : paliers 1 → 10, puis remplaçants. Les marques des paliers
  1–4 ont les kits les plus complets ; les paliers 5–10 demandent souvent GitHub ou une page
  design dédiée.
