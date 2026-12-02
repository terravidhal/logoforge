import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { ROOT } from "./sources";

/**
 * data/variants — the official files published by each brand (icon only,
 * horizontal/vertical lockups, wordmark, kit extras), stored byte for byte with
 * their *.source.json sidecar. This module is shared by import (generation) and
 * check (validation) so both agree on the contract.
 */

export const OFFICIAL_VARIANT_RE =
  /^official-(icon|lockup-horizontal|lockup-vertical|wordmark|icon-square)(-(mono|dark|inverse|canvas|compact|stacked))?$/;

/** The versions searched for every brand; extras (suffixes) never count as missing. */
export const CANONICAL_VARIANTS = [
  "official-icon",
  "official-lockup-horizontal",
  "official-lockup-vertical",
  "official-wordmark",
] as const;

export const OFFICIAL_LICENSES = [
  "trademark",
  "public-domain",
  "CC0-1.0",
  "MIT",
  "Apache-2.0",
  "other",
] as const;

export const OFFICIAL_TRANSFORMS = [
  "none",
  "metadata-strip",
  "trademark-symbol-removal",
  "vector-conversion",
  "symbol-extraction",
] as const;

export const OFFICIAL_ORIGINS = ["official-site", "official-github"] as const;

/** Aggregators and third-party logo sites are never an official source. */
const FORBIDDEN_DOMAINS = [
  "wikimedia.org",
  "seeklogo.com",
  "worldvectorlogo.com",
  "brandfetch.com",
  "svgrepo.com",
  "iconduck.com",
  "simpleicons.org",
  "github.com/simple-icons",
  "github.com/gilbarbara",
];

export type OfficialSource = {
  variant: string;
  brand: string;
  origin: (typeof OFFICIAL_ORIGINS)[number];
  page: string;
  pageTitle?: string;
  file: string;
  fileLabel?: string;
  retrieved: string;
  license: (typeof OFFICIAL_LICENSES)[number];
  licenseUrl?: string;
  conditions: string;
  termsQuote: string;
  transformation: (typeof OFFICIAL_TRANSFORMS)[number];
  sha256: string;
  bytes: number;
  notes?: string;
};

/** The compact display shape stored in data/logos.json. */
export type OfficialSourceSummary = Pick<
  OfficialSource,
  "page" | "file" | "retrieved" | "license" | "conditions"
> & {
  pageTitle?: string;
  fileLabel?: string;
  licenseUrl?: string;
  termsQuote?: string;
  transformation?: (typeof OFFICIAL_TRANSFORMS)[number];
  origin?: OfficialSource["origin"];
  sha256?: string;
  bytes?: number;
  notes?: string;
};

export type OfficialFile = { variant: string; raw: Buffer; sha256: string; source: OfficialSource };

export type AbsentDoc = {
  slug: string;
  checked: { page: string; date: string; result: string; covers: string[] }[];
  missing: string[];
  conclusion: string;
};

export type OfficialLoad = { files: OfficialFile[]; problems: string[]; absent: AbsentDoc | null };

export const variantsRoot = path.join(ROOT, "data", "variants");

/** Every slug with a data/variants/<slug>/ folder (`_template` excluded). */
export async function variantSlugs() {
  try {
    return (await readdir(variantsRoot, { withFileTypes: true }))
      .filter((e) => e.isDirectory() && !e.name.startsWith("_"))
      .map((e) => e.name)
      .sort();
  } catch {
    return [];
  }
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return "";
  }
}

function forbidden(url: string) {
  const lower = url.toLowerCase();
  return FORBIDDEN_DOMAINS.some((d) => lower.includes(d));
}

function sourceProblems(variant: string, source: OfficialSource, raw: Buffer, rel: string) {
  const problems: string[] = [];
  const required = [
    "variant",
    "brand",
    "origin",
    "page",
    "file",
    "retrieved",
    "license",
    "conditions",
    "termsQuote",
    "transformation",
    "sha256",
    "bytes",
  ] as const;
  for (const key of required) {
    if (source[key] === undefined || source[key] === "") problems.push(`${rel}: missing ${key}`);
  }
  if (source.variant !== variant) problems.push(`${rel}: variant mismatch`);
  if (!OFFICIAL_ORIGINS.includes(source.origin)) problems.push(`${rel}: bad origin`);
  if (!OFFICIAL_LICENSES.includes(source.license)) problems.push(`${rel}: bad license`);
  if (!OFFICIAL_TRANSFORMS.includes(source.transformation)) problems.push(`${rel}: bad transformation`);
  if (!/^https:\/\//.test(source.page ?? "")) problems.push(`${rel}: page not https`);
  if (!/^https:\/\//.test(source.file ?? "")) problems.push(`${rel}: file not https`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(source.retrieved ?? "")) problems.push(`${rel}: bad retrieved date`);
  if (!/^[a-f0-9]{64}$/.test(source.sha256 ?? "")) problems.push(`${rel}: bad sha256`);
  if (!Number.isInteger(source.bytes) || source.bytes < 0) problems.push(`${rel}: bad bytes`);
  if (forbidden(source.page ?? "") || forbidden(source.file ?? "")) {
    problems.push(`${rel}: forbidden source domain`);
  }
  if (
    source.origin === "official-github" &&
    !["raw.githubusercontent.com", "github.com"].includes(hostOf(source.file ?? ""))
  ) {
    problems.push(`${rel}: github file must be raw.githubusercontent.com or github.com`);
  }
  if (
    source.transformation === "trademark-symbol-removal" &&
    !/(®|™|registered trademark|trademark)/i.test(source.termsQuote ?? "")
  ) {
    problems.push(`${rel}: trademark-symbol-removal not authorised by termsQuote`);
  }
  const sha = createHash("sha256").update(raw).digest("hex");
  if (sha !== source.sha256) problems.push(`${rel}: sha256 mismatch`);
  if (raw.length !== source.bytes) problems.push(`${rel}: bytes mismatch`);
  return problems;
}

/**
 * Read and vet every official file of one brand. The raw bytes are returned
 * untouched; the caller only runs the safe metadata cleanup for logos/.
 */
export async function readOfficialVariants(slug: string): Promise<OfficialLoad> {
  const dir = path.join(variantsRoot, slug);
  let entries: string[];
  try {
    entries = await readdir(dir);
  } catch {
    return { files: [], problems: [], absent: null };
  }

  const svgs = entries.filter((f) => f.endsWith(".svg"));
  const sidecars = new Set(entries.filter((f) => f.endsWith(".source.json")));
  const problems: string[] = [];
  const files: OfficialFile[] = [];

  for (const file of svgs) {
    const variant = file.replace(/\.svg$/, "");
    if (!OFFICIAL_VARIANT_RE.test(variant)) {
      problems.push(`${slug}/${file}: bad official variant name`);
      continue;
    }
    if (!sidecars.has(`${variant}.source.json`)) {
      problems.push(`${slug}/${variant}: missing ${variant}.source.json`);
      continue;
    }
    const raw = await readFile(path.join(dir, file));
    let source: OfficialSource;
    try {
      source = JSON.parse(await readFile(path.join(dir, `${variant}.source.json`), "utf-8"));
    } catch {
      problems.push(`${slug}/${variant}.source.json: invalid JSON`);
      continue;
    }
    problems.push(...sourceProblems(variant, source, raw, `${slug}/${variant}.source.json`));
    files.push({ variant, raw, sha256: createHash("sha256").update(raw).digest("hex"), source });
  }

  for (const file of sidecars) {
    const variant = file.replace(/\.source\.json$/, "");
    if (!svgs.includes(`${variant}.svg`)) problems.push(`${slug}/${file}: orphan source (no svg)`);
  }

  let absent: AbsentDoc | null = null;
  if (entries.includes("absent.json")) {
    try {
      absent = JSON.parse(await readFile(path.join(dir, "absent.json"), "utf-8"));
    } catch {
      problems.push(`${slug}/absent.json: invalid JSON`);
    }
  }

  return { files, problems, absent };
}

/** Canonical versions not present as an exact file name (extras don't count). */
export function missingCanonical(present: string[]) {
  return CANONICAL_VARIANTS.filter((v) => !present.includes(v));
}
