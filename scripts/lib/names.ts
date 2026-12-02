/** "google-cloud" → "GoogleCloudLogo", "1password" → "Logo1password". */
export function componentName(slug: string) {
  const pascal = slug
    .split(/[-_]/)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return /^\d/.test(pascal) ? `Logo${pascal}` : `${pascal}Logo`;
}

/** "stripe" + "horizontal-dark" → "StripeHorizontalDarkLogo". */
export function variantComponentName(slug: string, suffix: string) {
  const base = componentName(slug).replace(/Logo$/, "");
  const extra = suffix
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return `${base}${extra}Logo`;
}

/** "official-lockup-horizontal-dark" → "horizontal-dark" (registry suffix). */
export function officialSuffix(variant: string) {
  const base = variant.replace(/^official-/, "");
  return base.startsWith("lockup-") ? base.slice("lockup-".length) : base;
}

/** Public label of an official variant, e.g. "Lockup horizontal · dark". */
export function officialLabel(variant: string) {
  const base: Record<string, string> = {
    icon: "Icon",
    "lockup-horizontal": "Lockup horizontal",
    "lockup-vertical": "Lockup vertical",
    wordmark: "Wordmark",
    "icon-square": "App icon",
  };
  const suffix: Record<string, string> = {
    mono: "mono",
    dark: "dark",
    inverse: "inverse",
    canvas: "canvas",
    compact: "compact",
    stacked: "stacked",
  };
  const stem = variant.replace(/^official-/, "");
  let key = stem;
  let extra = "";
  for (const s of Object.keys(suffix)) {
    if (stem.endsWith(`-${s}`)) {
      key = stem.slice(0, -(`-${s}`.length));
      extra = suffix[s];
      break;
    }
  }
  return (base[key] ?? stem) + (extra ? ` · ${extra}` : "");
}

/** Public site the generated components point back to. */
export const SITE_URL = "https://logoforge.terravidhal.me";
