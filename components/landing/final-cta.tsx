import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { Cross, Section } from "@/components/section";
import { ShimmerBorder } from "@/components/shimmer-border";
import { GithubIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function FinalCta() {
  return (
    <Section className="px-5 py-20 sm:px-8 sm:py-28">
      <ShimmerBorder
        className="border border-border bg-card px-6 py-16 text-center shadow-[0_24px_60px_-32px_color-mix(in_oklab,var(--foreground)_40%,transparent)] sm:py-20"
        duration="7s"
        decorations={
          <>
            <Cross className="top-[-8.5px] left-[-8.5px]" />
            <Cross className="top-[-8.5px] right-[-8.5px]" />
            <Cross className="bottom-[-8.5px] left-[-8.5px]" />
            <Cross className="right-[-8.5px] bottom-[-8.5px]" />
            <div
              aria-hidden
              className="absolute inset-0 bg-grid-lg mask-[radial-gradient(ellipse_65%_100%_at_50%_0%,black,transparent)]"
            />
          </>
        }
      >
        <BrandMark className="mx-auto size-10" />
        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          Stop hunting for logos
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-muted-foreground">
          Free, open-source logos, built in public. A star on GitHub is what
          keeps new logos coming.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" render={<a href={siteConfig.links.github} target="_blank" rel="noreferrer" />}>
            <GithubIcon data-icon="inline-start" />
            Star on GitHub
          </Button>
          <Button size="lg" variant="outline" render={<Link href="/#logos" />}>
            Browse logos
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          Building a dev tool?{" "}
          <Link href="/sponsors" className="font-medium text-foreground underline-offset-4 hover:underline">
            Sponsor a pinned spot
          </Link>{" "}
          in front of developers picking their stack.
        </p>
      </ShimmerBorder>
    </Section>
  );
}
