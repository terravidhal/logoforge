/** Public origin of the deployed site — used in install commands and registry URLs.
 * Empty env vars (present but "") must fall through to the next value, so we
 * treat blanks as absent instead of using ?? (which only skips null/undefined). */
const firstUrl = (...values: (string | undefined)[]) =>
  values.find((v) => v && v.trim().length > 0)?.trim() ?? "http://localhost:3000";

export const siteUrl = firstUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const siteConfig = {
  name: "Logoforge",
  tagline: "Brand logos for developers, as shadcn components",
  description:
    "Free, open-source SVG logos of the tools developers use. Copy SVG or React, install as shadcn components, or build a logo cloud in seconds.",
  links: {
    x: "https://x.com/TerraVidhal",
    github: "https://github.com/terravidhal/logoforge",
    author: "https://github.com/terravidhal",
    linkedin: "https://www.linkedin.com/in/marsile-vidhal-elame-0543b5178",
    blockforge: "https://blockforge.terravidhal.me",
  },
};

/**
 * Contact address (takedown requests + sponsorship), split so it never
 * appears verbatim in the server HTML — assembled client-side by <ContactEmail>.
 */
export const contactParts = { user: "vidhalelame", domain: "gmail.com" } as const;

export const navLinks = [
  { label: "Logos", href: "/#logos" },
  { label: "Categories", href: "/categories" },
  { label: "Logo cloud", href: "/cloud" },
  { label: "Docs", href: "/docs" },
  { label: "Sponsors", href: "/sponsors", crown: true },
];

export const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "All logos", href: "/#logos" },
      { label: "Categories", href: "/categories" },
      { label: "Logo cloud", href: "/cloud" },
      { label: "African brands", href: "/categories/african-brands" },
      { label: "Sponsors", href: "/sponsors" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "shadcn registry", href: "/docs/shadcn" },
      { label: "MCP server", href: "/docs/mcp" },
      { label: "JSON API", href: "/docs/api" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Credits & licenses", href: "/legal" },
      { label: "Trademarks", href: "/legal#trademarks" },
      { label: "Request removal", href: "/legal#removal" },
    ],
  },
];
