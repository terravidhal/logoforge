import { describe, expect, it } from "vitest";

import { CLOUD_DEFAULT, CLOUD_MAX, cloudCode, cloudInstallCommand, cloudQuery, DEFAULT_HEADING, gridColumns, parseCloud, type CloudConfig } from "./cloud";
import { getLogo } from "./logos";

const known = (slug: string) => Boolean(getLogo(slug));
const items = (slugs: string[]) => slugs.map((s) => ({ slug: s, name: getLogo(s)!.name, variants: getLogo(s)!.variants as string[] }));

describe("logo cloud: link in, link out", () => {
  it("defaults when the link says nothing", () => {
    expect(parseCloud(new URLSearchParams(), known)).toEqual(CLOUD_DEFAULT);
  });

  it("drops unknown logos and duplicates, keeps at most 12, ignores bad options", () => {
    const many = Array.from({ length: 20 }, (_, i) => CLOUD_DEFAULT.logos[i % 8]).concat(["not-a-logo", "stripe", "linear", "react", "vue", "svelte"]);
    const config = parseCloud(new URLSearchParams({ logos: many.join(","), layout: "spiral", style: "rainbow", heading: "x".repeat(200) }), known);
    expect(config.logos).not.toContain("not-a-logo");
    expect(new Set(config.logos).size).toBe(config.logos.length);
    expect(config.logos.length).toBeLessThanOrEqual(CLOUD_MAX);
    expect(config.layout).toBe("grid");
    expect(config.style).toBe("gray");
    expect(config.heading).toHaveLength(80);
  });

  it("a config survives the round trip through its link", () => {
    const config: CloudConfig = { logos: ["stripe", "vercel", "linear"], layout: "bento", style: "color", names: true, heading: "Our stack" };
    const query = cloudQuery(config);
    expect(query).toContain("logos=stripe,vercel,linear");
    expect(parseCloud(new URLSearchParams(query), known)).toEqual(config);
    expect(cloudQuery(CLOUD_DEFAULT)).toBe(`logos=${CLOUD_DEFAULT.logos.join(",")}`);
  });

  it("grid columns keep rows full from 3 to 12 logos", () => {
    for (let n = 3; n <= 12; n++) expect(n % gridColumns(n) === 0 || gridColumns(n) === 4 || gridColumns(n) === 5, `${n}`).toBe(true);
  });
});

describe("logo cloud: generated code", () => {
  it("imports and renders every logo once, in order", () => {
    const config = { ...CLOUD_DEFAULT, logos: ["stripe", "vercel", "linear"] };
    const code = cloudCode(config, items(config.logos));
    expect(code).toContain('import { StripeLogo } from "@/components/logos/stripe";');
    expect(code.indexOf("<StripeLogo")).toBeLessThan(code.indexOf("<VercelLogo"));
    expect(code).toContain("export function LogoCloud");
    expect(code).toContain(DEFAULT_HEADING);
  });

  it("a heading cannot break out of the JSX", () => {
    const code = cloudCode({ ...CLOUD_DEFAULT, logos: ["stripe", "vercel", "linear"], heading: 'Hi {alert(1)} <script>"' }, items(["stripe", "vercel", "linear"]));
    expect(code).not.toContain("{alert(1)}");
    expect(code).not.toContain("<script>");
  });

  it("the marquee ships its keyframes; names make logos decorative", () => {
    const marquee = cloudCode({ ...CLOUD_DEFAULT, layout: "marquee", names: true, logos: ["stripe", "vercel", "linear"] }, items(["stripe", "vercel", "linear"]));
    expect(marquee).toContain("logo-cloud-marquee");
    expect(marquee).toContain('title=""');
  });

  it("the install command installs the cloud from the site", () => {
    const cmd = cloudInstallCommand("https://logoforge.terravidhal.me", { ...CLOUD_DEFAULT, logos: ["stripe", "vercel", "linear"] });
    expect(cmd).toMatch(/^npx shadcn@latest add "?https:\/\/logoforge\.terravidhal\.me\/r\/cloud\.json\?/);
    expect(cmd).toContain("stripe,vercel,linear");
  });
});
