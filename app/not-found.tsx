import Link from "next/link";
import { ArrowLeft, LayoutGrid, Shapes } from "lucide-react";

import { BrandLogo } from "@/components/brand-mark";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

const escapes = [
  { label: "Browse logos", href: "/", icon: Shapes },
  { label: "Build a logo cloud", href: "/cloud", icon: LayoutGrid },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="relative mx-auto w-full max-w-6xl border-x border-border/60">
          <div aria-hidden className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-grid-lg mask-[radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
          </div>
          <div className="relative mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
            <BrandLogo className="mb-8 text-lg" markClassName="size-6" />
            <p className="font-mono text-sm text-muted-foreground">error 404</p>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
              Missing tile
            </h1>
            <p className="mt-4 max-w-sm text-pretty text-muted-foreground">
              This page isn&apos;t in the set — the logo may have been renamed or
              removed. Nothing broke on your side.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              {escapes.map((escape) => (
                <Button key={escape.href} variant="outline" render={<Link href={escape.href} />}>
                  <escape.icon data-icon="inline-start" />
                  {escape.label}
                </Button>
              ))}
            </div>

            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back home
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
