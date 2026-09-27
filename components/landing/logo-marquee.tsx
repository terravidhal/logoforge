import { LogoGlyph } from "@/components/logo-glyph";
import { Section } from "@/components/section";
import { displayColor, marqueeBottom, marqueeTop, type LandingLogo } from "@/lib/landing-logos";

function Row({ logos, reverse }: { logos: LandingLogo[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div
        className={`flex w-max items-center gap-3 py-1.5 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[...logos, ...logos].map((logo, index) => (
          <div
            key={`${logo.slug}-${index}`}
            aria-hidden={index >= logos.length}
            style={{ "--brand": displayColor(logo.hex) } as React.CSSProperties}
            className="group flex shrink-0 items-center gap-2.5 rounded-lg border border-border/60 bg-card px-3.5 py-2.5 transition-colors hover:border-foreground/25"
          >
            <LogoGlyph
              logo={logo}
              className="size-5 text-muted-foreground transition-colors duration-300 group-hover:text-(--brand)"
            />
            <span className="text-sm font-medium">{logo.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two rows of real logos drifting in opposite directions. */
export function LogoMarquee() {
  return (
    <Section className="py-14 sm:py-16">
      <p className="px-5 text-center text-sm text-muted-foreground sm:px-8">
        From the framework you build with to the payment button your users trust
      </p>
      <div className="mt-8 space-y-3">
        <Row logos={marqueeTop} />
        <Row logos={marqueeBottom} reverse />
      </div>
    </Section>
  );
}
