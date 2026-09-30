import type { Metadata } from "next";
import Link from "next/link";

import { DocsHeader, Prose } from "@/components/docs/prose";
import { CodeBlock } from "@/components/logo/code-block";

export const metadata: Metadata = {
  title: "React component — props, dark mode, accessibility",
  description:
    "Logoforge components: color or mono variants, icon or wordmark, automatic dark mode with Tailwind, forced themes, sizing and accessible names.",
  alternates: { canonical: "/docs/react" },
};

const props = [
  { name: "variant", type: '"color" | "mono"', def: '"color"', desc: "Brand colors, or a single currentColor shape. Only logos with a mono file accept \"mono\"." },
  { name: "type", type: '"icon" | "wordmark"', def: '"icon"', desc: "The mark alone, or the full lockup. Only on logos that have a wordmark." },
  { name: "mode", type: '"auto" | "light" | "dark"', def: '"auto"', desc: "auto swaps files with your .dark class; light / dark force one file. Only on logos with a dark variant." },
  { name: "title", type: "string", def: "the brand name", desc: 'Accessible name (role="img"). Pass "" for decorative logos (aria-hidden).' },
  { name: "…props", type: "SVGProps", def: "—", desc: "className, style, width, height, onClick… go straight to the <svg>." },
];

export default function ReactDocs() {
  return (
    <>
      <DocsHeader
        title="React component"
        lead="Each logo compiles to one typed component with no dependency but React. The props below are generated per logo: TypeScript only offers the options that logo really has."
      />
      <Prose>
        <h2>Props</h2>
      </Prose>
      <div className="mt-4 max-w-3xl overflow-x-auto rounded-lg border border-border/60">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border/60 bg-card font-mono text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-normal">Prop</th>
              <th className="px-3 py-2 font-normal">Type</th>
              <th className="px-3 py-2 font-normal">Default</th>
              <th className="px-3 py-2 font-normal">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {props.map((p) => (
              <tr key={p.name} className="align-top">
                <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap">{p.name}</td>
                <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap text-muted-foreground">{p.type}</td>
                <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap text-muted-foreground">{p.def}</td>
                <td className="min-w-64 px-3 py-2.5 text-muted-foreground">{p.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Prose>
        <h2>Examples</h2>
        <div className="code">
          <CodeBlock
            label="Examples"
            code={[
              '<GithubLogo className="size-8" />                    {/* color, auto dark mode */}',
              '<GithubLogo variant="mono" className="size-5 text-muted-foreground" />',
              '<StripeLogo type="wordmark" className="h-7 w-auto" />',
              '<VercelLogo mode="dark" />                           {/* always the dark file */}',
              '<SlackLogo title="" />                               {/* decorative */}',
            ].join("\n")}
          />
        </div>

        <h2>What installing changes in your project</h2>
        <p>
          <code>npx shadcn add @logoforge/stripe</code> writes <strong>one file</strong>,{" "}
          <code>components/logos/stripe.tsx</code>. No npm dependency is installed, no CSS is added, no other file is
          touched: the component imports nothing but <code>react</code>. Removing a logo is deleting that file.
        </p>
        <p>
          The shadcn CLI expects a <code>components.json</code>. If your project has none, the CLI offers to run{" "}
          <code>shadcn init</code> first — and <em>that</em> step does edit your global CSS (theme variables) and adds
          a <code>lib/utils</code> helper. Not using shadcn? Skip the CLI: open the logo page, click{" "}
          <strong>Copy React</strong> and paste the component into your project. Same file, zero setup.
        </p>

        <h2>Requirements</h2>
        <ul>
          <li>React 18 or 19, any framework: Next.js, Vite, Remix, React Router, Astro islands…</li>
          <li>
            TypeScript is optional — rename the file to <code>.jsx</code> and drop the type lines if you use plain
            JavaScript.
          </li>
          <li>
            Automatic dark mode (<code>mode=&quot;auto&quot;</code>) works with Tailwind CSS v3 and v4, using the{" "}
            <code>.dark</code> class strategy (the shadcn default). Without Tailwind, pass{" "}
            <code>mode=&quot;light&quot;</code> or <code>mode=&quot;dark&quot;</code> from your own theme state — or
            use <code>variant=&quot;mono&quot;</code>, which works everywhere.
          </li>
        </ul>

        <h2>Sizing</h2>
        <p>
          The SVG defaults to <code>height=&quot;1em&quot;</code> with its width following the aspect ratio, so it
          scales with the surrounding text. Set an explicit size with classes (<code>size-8</code>,{" "}
          <code>h-6 w-auto</code>) or <code>width</code> / <code>height</code> props.
        </p>

        <h2>Dark mode</h2>
        <p>
          Logos that would vanish on a dark page — near-black marks like GitHub, Vercel or Notion — ship a dark file.
          With <code>mode=&quot;auto&quot;</code> the component renders both and hides one with Tailwind&apos;s{" "}
          <code>dark:</code> variant, so it follows the same <code>.dark</code> class as the rest of your shadcn UI,
          with no flash and no JavaScript. Not using Tailwind? Pass <code>mode=&quot;light&quot;</code> or{" "}
          <code>mode=&quot;dark&quot;</code> from your own theme state.
        </p>

        <h2>Mono</h2>
        <p>
          <code>variant=&quot;mono&quot;</code> paints with <code>currentColor</code>: set a text color and the logo
          follows it — ideal for grayscale logo clouds. Badge-style marks (Adobe apps, AWS services) get a knockout mono
          where the symbol is cut out of its shape. A handful of logos have no mono because one would lose their detail.
        </p>

        <h2>Accessibility</h2>
        <p>
          By default the logo is announced as an image named after the brand. Next to a visible label, pass{" "}
          <code>title=&quot;&quot;</code> so screen readers don&apos;t read the name twice.
        </p>

        <h2>Vue, Svelte, Angular, plain HTML</h2>
        <p>
          The components are React-only, but every logo is also a plain SVG file that works in any stack:
        </p>
        <ul>
          <li>
            As an image: <code>&lt;img src=&quot;https://logoforge.terravidhal.me/logos/stripe/icon.svg&quot; alt=&quot;Stripe&quot; /&gt;</code>
          </li>
          <li>
            Inline: <strong>Copy SVG</strong> on the logo page and paste it into a <code>.vue</code>,{" "}
            <code>.svelte</code> or HTML template — the mono file uses <code>currentColor</code>, so it takes your text
            color.
          </li>
          <li>
            In bulk: download the files, or fetch them through the <Link href="/docs/api">JSON API</Link>.
          </li>
        </ul>
      </Prose>
    </>
  );
}
