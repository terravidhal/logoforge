/**
 * Logoforge check — validates the generated set before it ships (run in CI).
 *
 *   npm run logos:check            (from the site root)
 *
 * Fails on: unknown category, bad slug, a declared variant without its file,
 * an SVG file no logo declares, any SVG that could execute or load remote
 * content, a missing viewBox, or a source that isn't CC0 / an approved official
 * file. It also walks data/variants/: every official SVG needs its sidecar,
 * a matching sha256/bytes, an official page and file, and a coherent absent.json.
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import type { LogoRecord } from "./import";
import { readJson, ROOT } from "./lib/sources";
import { securityIssues } from "./lib/svg";
import {
  missingCanonical,
  OFFICIAL_LICENSES,
  OFFICIAL_VARIANT_RE,
  readOfficialVariants,
  variantSlugs,
} from "./lib/variants";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// CC0 sets, public-domain files, and hand-sourced official artwork (trademark).
const DERIVED_LICENSES = new Set(["CC0-1.0", "public-domain", "trademark"]);
const OFFICIAL_LICENSE_SET = new Set<string>(OFFICIAL_LICENSES);

async function main() {
  const { logos } = await readJson<{ logos: LogoRecord[] }>("data/logos.json");
  const categories = new Set(
    (await readJson<{ slug: string }[]>("data/categories.json")).map((c) => c.slug),
  );
  const errors: string[] = [];
  const declared = new Set<string>();
  const bySlug = new Map(logos.map((logo) => [logo.slug, logo]));

  for (const logo of logos) {
    if (!SLUG.test(logo.slug)) errors.push(`${logo.slug}: slug must be kebab-case`);
    if (logo.categories.length === 0) errors.push(`${logo.slug}: no category`);
    for (const c of logo.categories) {
      if (!categories.has(c)) errors.push(`${logo.slug}: unknown category "${c}"`);
    }
    if (!logo.variants.includes("icon") && !logo.variants.includes("icon-mono")) {
      errors.push(`${logo.slug}: needs at least an icon or a mono`);
    }
    for (const variant of logo.variants) {
      const rel = `${logo.slug}/${variant}.svg`;
      declared.add(rel);
      const source = logo.sources[variant];
      if (!source) errors.push(`${rel}: no source recorded`);
      else {
        const official = variant.startsWith("official-");
        const allowed = official ? OFFICIAL_LICENSE_SET : DERIVED_LICENSES;
        if (!allowed.has(source.license)) {
          errors.push(`${rel}: licence ${source.license} is not allowed`);
        }
      }
      if (variant.startsWith("official-") && !OFFICIAL_VARIANT_RE.test(variant)) {
        errors.push(`${rel}: bad official variant name`);
      }
      let svg: string;
      try {
        svg = await readFile(path.join(ROOT, "logos", rel), "utf-8");
      } catch {
        errors.push(`${rel}: declared but missing`);
        continue;
      }
      const danger = securityIssues(svg);
      if (danger.length) errors.push(`${rel}: ${danger.join(", ")}`);
      if (!/viewBox=/.test(svg)) errors.push(`${rel}: no viewBox`);
      if (/<svg[^>]*\s(width|height)=/.test(svg)) errors.push(`${rel}: fixed width/height`);
    }
    if (!Array.isArray(logo.officialVariants)) {
      errors.push(`${logo.slug}: missing officialVariants[] in data/logos.json`);
    }
    for (const variant of logo.officialVariants ?? []) {
      if (!logo.variants.includes(variant)) {
        errors.push(`${logo.slug}: official variant ${variant} not in variants[]`);
      }
      if (!logo.officialSources?.[variant]) {
        errors.push(`${logo.slug}: official variant ${variant} has no official source`);
      }
    }
  }

  // Official sources live in data/variants/: validate them straight from disk so
  // the generated manifest can never claim a file that has no official sidecar.
  const knownSlugs = new Set(logos.map((logo) => logo.slug));
  for (const slug of await variantSlugs()) {
    if (!knownSlugs.has(slug)) {
      errors.push(`data/variants/${slug}: slug is not in data/logos.json`);
      continue;
    }
    const { files, problems, absent } = await readOfficialVariants(slug);
    errors.push(...problems);
    const present = files.map((f) => f.variant);
    const logo = bySlug.get(slug)!;
    for (const file of files) {
      if (!logo.variants.includes(file.variant)) {
        errors.push(`data/variants/${slug}/${file.variant}.svg: not declared in data/logos.json`);
      }
    }
    const missing = missingCanonical(present);
    if (missing.length > 0 && !absent) {
      errors.push(`${slug}: data/variants/${slug}/absent.json missing for ${missing.join(", ")}`);
    }
    if (absent) {
      if (absent.slug !== slug || !SLUG.test(absent.slug)) {
        errors.push(`data/variants/${slug}/absent.json: slug mismatch`);
      }
      if (!Array.isArray(absent.checked) || absent.checked.length === 0) {
        errors.push(`data/variants/${slug}/absent.json: checked empty`);
      }
      for (const c of absent.checked ?? []) {
        if (!c.page || !c.date || !c.result || !Array.isArray(c.covers)) {
          errors.push(`data/variants/${slug}/absent.json: bad checked entry`);
        }
      }
      const stated = [...(absent.missing ?? [])].sort().join(",");
      if (stated !== [...missing].sort().join(",")) {
        errors.push(
          `data/variants/${slug}/absent.json: missing [${stated}] != expected [${missing.join(",")}]`,
        );
      }
      if (!absent.conclusion) errors.push(`data/variants/${slug}/absent.json: no conclusion`);
    }
  }

  // Orphans: files on disk that no logo declares.
  for (const dir of await readdir(path.join(ROOT, "logos"))) {
    for (const file of await readdir(path.join(ROOT, "logos", dir))) {
      if (!declared.has(`${dir}/${file}`)) errors.push(`${dir}/${file}: not declared in logos.json`);
    }
  }

  if (errors.length) {
    console.error(`✗ ${errors.length} problem(s):\n  ${errors.join("\n  ")}`);
    process.exit(1);
  }
  console.log(`✓ ${logos.length} logos, ${declared.size} files — all checks passed`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
