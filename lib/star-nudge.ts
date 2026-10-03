import { siteConfig } from "@/lib/site";

const KEY = "lf:star-nudge";

/**
 * After a successful copy — the moment a visitor got value — invite them once
 * per visit to star the repo. Returns the toast extras, or nothing if already shown.
 */
export function starNudge(): { hint: string; action: { label: string; href: string } } | Record<string, never> {
  try {
    if (sessionStorage.getItem(KEY)) return {};
    sessionStorage.setItem(KEY, "1");
  } catch {
    return {};
  }
  return {
    hint: "Free and open source — a star helps others find it.",
    action: { label: "★ Star Logoforge on GitHub", href: siteConfig.links.github },
  };
}
