import { transform } from "@svgr/core";

/**
 * One typed React component per logo, generated from its SVG variants.
 *
 *   <StripeLogo />                     color, switches to its dark file under .dark
 *   <StripeLogo variant="mono" />      currentColor
 *   <StripeLogo type="wordmark" />     when the brand has a wordmark
 *   <StripeLogo title="" />            decorative (aria-hidden)
 *
 * No dependency but React. The light/dark swap works with Tailwind v3 and v4:
 * the light file gets `dark:hidden`; the dark file gets `hidden dark:block` (block = Tailwind's preflight default for svg)
 * (v3 and v4) plus `not-dark:hidden` (v4: a variant, so it still wins over a
 * user `block`/`flex` class in light mode; v3 ignores it).
 */

type Files = Partial<Record<"icon" | "icon-dark" | "icon-mono" | "wordmark" | "wordmark-dark", string>>;

/** Distinct ids per variant: the same logo may render several variants on one page. */
function suffixIds(svg: string, suffix: string) {
  return svg
    .replace(/\bid="([^"]+)"/g, `id="$1${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, `url(#$1${suffix})`)
    .replace(/href="#([^"]+)"/g, `href="#$1${suffix}"`);
}

/**
 * CSS declarations can repeat a property on purpose (`fill:#hex;fill:color(display-p3 …)`):
 * valid CSS, but SVGR turns the style into one JS object and TypeScript rejects the
 * duplicate key. Keep the last declaration (the modern one) and drop the earlier one.
 */
function dedupeDeclarations(css: string) {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  let quote = "";
  for (const ch of css) {
    if (quote) {
      current += ch;
      if (ch === quote) quote = "";
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === "(") depth += 1;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === ";" && depth === 0) {
      parts.push(current);
      current = "";
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current);

  const byName = new Map<string, string>();
  for (const part of parts) {
    const colon = part.indexOf(":");
    if (colon < 0) {
      if (part.trim()) byName.set(`\u0000${byName.size}`, part);
      continue;
    }
    byName.set(part.slice(0, colon).trim().toLowerCase(), part);
  }
  return [...byName.values()].join(";");
}

async function toJsx(svg: string, name: string) {
  // Editor-only namespaces (Inkscape, Sodipodi, …) and mirrored `svg:` elements are
  // not valid JSX: foreign attributes and elements would reach the component and
  // TypeScript rejects them. Normalise them before SVGR runs; the source file stays
  // untouched. `writing-mode`/`image-rendering` values from SVG 1.1 are mapped to
  // their CSS equivalents so React's prop types accept them.
  const clean = svg
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<\/?(?:inkscape|sodipodi):[^>]*>/gi, "")
    .replace(/\s(?:inkscape|sodipodi):[\w-]+\s*=\s*"[^"]*"/g, "")
    .replace(/\sxmlns:(?!xlink)[\w-]+\s*=\s*"[^"]*"/g, "")
    .replace(/-inkscape-[a-z-]+\s*:\s*[^;"]+;?/gi, "")
    .replace(/<(\/?)svg:/g, "<$1")
    .replace(/writing-mode\s*:\s*tb-rl/gi, "writing-mode:vertical-rl")
    .replace(/writing-mode\s*:\s*tb\b/gi, "writing-mode:vertical-rl")
    .replace(/writing-mode\s*:\s*lr-tb/gi, "writing-mode:horizontal-tb")
    .replace(/image-rendering\s*:\s*optimizeQuality/gi, "image-rendering:auto")
    .replace(/style="([^"]*)"/g, (_, css: string) => `style="${dedupeDeclarations(css)}"`);
  const code = await transform(
    clean,
    {
      plugins: ["@svgr/plugin-jsx"],
      jsxRuntime: "automatic",
      typescript: true,
      dimensions: false,
      expandProps: "end",
      template: (variables, { tpl }) =>
        tpl`const ${variables.componentName} = (props: SVGProps<SVGSVGElement>) => (${variables.jsx});`,
    },
    { componentName: name },
  );
  // SVGR turns numeric-looking values into numbers. React expects a string for
  // aria-describedby (unlike aria-posinset / aria-setsize, which are numeric).
  return code.trim().replace(/aria-describedby=\{(\d+)\}/g, 'aria-describedby="$1"');
}

const SUFFIX: Record<keyof Files, string> = {
  icon: "",
  "icon-dark": "-dark",
  "icon-mono": "-mono",
  wordmark: "-wm",
  "wordmark-dark": "-wm-dark",
};

const PART: Record<keyof Files, string> = {
  icon: "Icon",
  "icon-dark": "IconDark",
  "icon-mono": "IconMono",
  wordmark: "Wordmark",
  "wordmark-dark": "WordmarkDark",
};

export async function buildComponent(opts: {
  slug: string;
  name: string;
  componentName: string;
  files: Files;
  credit: string;
  siteUrl: string;
}) {
  const { slug, name, componentName, files, credit, siteUrl } = opts;
  const parts: string[] = [];
  for (const [variant, svg] of Object.entries(files) as [keyof Files, string][]) {
    parts.push(await toJsx(suffixIds(svg, SUFFIX[variant]), PART[variant]));
  }

  const hasMono = Boolean(files["icon-mono"]);
  const hasWordmark = Boolean(files.wordmark);
  const hasDark = Boolean(files["icon-dark"] || files["wordmark-dark"]);
  // auto = both files, swapped by the .dark class; light/dark = exactly one file.
  const pair = (light: string, dark?: string, indent = "") =>
    dark
      ? `mode === "light" ? (
    <${light} {...shared} className={className} />
  ) : mode === "dark" ? (
    <${dark} {...shared} className={className} />
  ) : (
    <>
      <${light} {...shared} className={join(className, "dark:hidden")} />
      <${dark} {...shared} className={join(className, "hidden dark:block not-dark:hidden")} />
    </>
  )`.replaceAll("\n", `\n${indent}`)
      : `<${light} {...shared} className={className} />`;

  const joinHelper = hasDark
    ? `const join = (...classes: (string | undefined)[]) => classes.filter(Boolean).join(" ");\n\n`
    : "";

  const props = [
    hasMono
      ? `  /** "color" (brand colors, automatic dark mode) or "mono" (currentColor). */\n  variant?: "color" | "mono";`
      : `  /** Brand colors, with automatic dark mode. */\n  variant?: "color";`,
    hasWordmark ? `  /** "icon" (the mark) or "wordmark" (the full lockup). */\n  type?: "icon" | "wordmark";` : "",
    hasDark
      ? '  /** "auto" swaps with your `.dark` class (Tailwind); "light" / "dark" force one file. */\n  mode?: "auto" | "light" | "dark";'
      : "",
    `  /** Accessible name. Pass "" when the logo is decorative. */\n  title?: string;`,
  ].filter(Boolean);

  const defaults = [
    `  variant = "color",`,
    hasWordmark ? `  type = "icon",` : "",
    hasDark ? `  mode = "auto",` : "",
  ].filter(Boolean);

  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

  return `/**
 * ${name} logo — generated by Logoforge (${siteUrl}/logos/${slug}).
 * Artwork: ${credit}. ${name} is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

export type ${componentName}Props = Omit<SVGProps<SVGSVGElement>, "type"> & {
${props.join("\n")}
};

${joinHelper}${parts.join("\n\n")}

export function ${componentName}({
${defaults.join("\n")}
  title = "${esc(name)}",
  className,
  ...props
}: ${componentName}Props) {
  const shared = {
    height: "1em",
    ...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true }),
    ...props,
  } as SVGProps<SVGSVGElement>;
${hasWordmark ? `\n  if (type === "wordmark") {\n    return ${pair("Wordmark", files["wordmark-dark"] ? "WordmarkDark" : undefined, "  ")};\n  }\n` : ""}${hasMono ? `\n  if (variant === "mono") return <IconMono {...shared} className={className} />;\n` : `\n  void variant;\n`}
  return ${pair("Icon", files["icon-dark"] ? "IconDark" : undefined)};
}

export default ${componentName};
`;
}

/**
 * A dedicated component for one official variant, e.g. `StripeHorizontalLogo`
 * for data/variants/stripe/official-lockup-horizontal.svg. The registry installs
 * it as @logoforge/stripe-horizontal.
 */
export async function buildOfficialComponent(opts: {
  slug: string;
  name: string;
  componentName: string;
  label: string;
  variant: string;
  svg: string;
  credit: string;
  siteUrl: string;
}) {
  const { slug, name, componentName, label, variant, svg, credit, siteUrl } = opts;
  const artName = `${componentName}Art`;
  const art = await toJsx(suffixIds(svg, `-${variant}`), artName);
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

  return `/**
 * ${name} logo — ${label} (official file, kept as published).
 * Logoforge (${siteUrl}/logos/${slug}) · Artwork: ${credit}.
 * ${name} is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

${art}

export function ${componentName}({
  title = "${esc(name)}",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <${artName}
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ${componentName};
`;
}
