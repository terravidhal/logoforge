import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/section";
import { logosInCategory } from "@/lib/logos";
import { logoSrc } from "@/lib/logo-src";

/** Still waiting for an official vector (their sites only ship PNGs). */
const PENDING = ["Wave", "Jumia", "Safaricom"];

/**
 * An inverted band (light on a dark site, dark on a light site), so each logo
 * shows the file made for the band's background — the opposite of the page.
 */
function BandLogo({ slug, name, dark }: { slug: string; name: string; dark: boolean }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG */}
      <img src={logoSrc(slug, "icon")} alt={name} loading="lazy" className="hidden max-h-9 max-w-[75%] object-contain dark:block" />
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG */}
      <img
        src={logoSrc(slug, dark ? "icon-dark" : "icon")}
        alt=""
        aria-hidden
        loading="lazy"
        className="max-h-9 max-w-[75%] object-contain dark:hidden"
      />
    </>
  );
}

export function AfricanBrands() {
  const brands = logosInCategory("african-brands");
  const payments = brands.filter((b) => b.categories.includes("payments")).length;
  const facts = [
    { value: String(brands.length), label: "African brands, and counting" },
    { value: String(payments), label: "payment and mobile money brands" },
    { value: "0", label: "runtime dependencies per component" },
  ];

  return (
    <Section className="bg-foreground text-background" crosses={false}>
      <div className="grid gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[2fr_3fr]">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-background/60">African brands</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            The logos your users actually pay with
          </h2>
          <p className="mt-3 max-w-md text-pretty text-background/70">
            Global sets stop at Stripe and PayPal. Logoforge ships the mobile money wallets, fintechs and telcos behind
            products built in Lagos, Dakar, Nairobi and Abidjan — sourced from each brand&apos;s own artwork.
          </p>
          <Link
            href="/categories/african-brands"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
          >
            See all African brands
            <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-background/15 bg-background/15 sm:grid-cols-3">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link
                  href={`/logos/${brand.slug}`}
                  title={brand.name}
                  className="flex h-20 items-center justify-center bg-foreground px-4 transition-colors hover:bg-foreground/90"
                >
                  <BandLogo slug={brand.slug} name={brand.name} dark={brand.variants.includes("icon-dark")} />
                </Link>
              </li>
            ))}
            <li className="flex h-20 items-center justify-center bg-foreground px-4 text-center font-mono text-[11px] text-background/50">
              + {PENDING.join(", ")} soon
            </li>
          </ul>
        </div>
      </div>

      <dl className="grid gap-8 border-t border-background/15 px-5 py-12 sm:grid-cols-3 sm:px-8">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dd className="text-4xl font-semibold tracking-tight tabular-nums">{fact.value}</dd>
            <dt className="mt-1 text-sm text-background/70">{fact.label}</dt>
          </div>
        ))}
      </dl>
    </Section>
  );
}
