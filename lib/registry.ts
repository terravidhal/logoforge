import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

import { componentName } from "@/lib/component-name";
import { getLogo, logos, type Logo } from "@/lib/logos";
import { siteUrl } from "@/lib/site";

/**
 * shadcn-compatible registry (https://ui.shadcn.com/schema), served statically
 * from /r/registry.json + /r/<slug>.json. Every item is free: no token, no gate.
 * Each item installs one generated, dependency-free component into
 * components/logos/<slug>.tsx.
 */

export const REGISTRY_NAME = "logoforge";

function itemMeta(logo: Logo) {
  return {
    name: logo.slug,
    type: "registry:component" as const,
    title: `${logo.name} logo`,
    description: `${logo.name} logo as a typed React component (${componentName(logo.slug)}): ${[
      "color",
      logo.variants.includes("icon-mono") && "mono",
      logo.variants.includes("icon-dark") && "auto dark mode",
      logo.variants.includes("wordmark") && "wordmark",
    ]
      .filter(Boolean)
      .join(", ")}.`,
    categories: logo.categories,
  };
}

const filePath = (slug: string) => `registry/logos/${slug}.tsx`;

export function registryIndex() {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: REGISTRY_NAME,
    homepage: siteUrl,
    items: logos.map((logo) => ({
      ...itemMeta(logo),
      // Index entries list paths only — content lives in the item JSON.
      files: [{ path: filePath(logo.slug), type: "registry:component" as const }],
    })),
  };
}

export async function readComponentSource(slug: string) {
  return readFile(path.join(process.cwd(), "logos-data", "components", `${slug}.tsx`), "utf-8");
}

export async function buildRegistryItem(slug: string) {
  const logo = getLogo(slug);
  if (!logo) return null;
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...itemMeta(logo),
    dependencies: [],
    registryDependencies: [],
    files: [
      {
        path: filePath(slug),
        content: await readComponentSource(slug),
        type: "registry:component" as const,
        target: `components/logos/${slug}.tsx`,
      },
    ],
  };
}

/** The components.json entry that resolves @logoforge/<slug>. */
export function registriesSnippet() {
  return `{
  "registries": {
    "@logoforge": "${siteUrl}/r/{name}.json"
  }
}`;
}
