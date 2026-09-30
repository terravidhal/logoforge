import Link from "next/link";
import { Crown } from "lucide-react";

import { BrandLogo } from "@/components/brand-mark";
import { GithubIcon } from "@/components/social-icons";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { navLinks, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 border-x border-border/60 px-5 sm:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Logoforge home">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {"crown" in link && <Crown className="lf-gold-crown size-3.5" aria-hidden />}
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Button
            size="sm"
            variant="outline"
            className="hidden sm:inline-flex"
            render={<a href={siteConfig.links.github} target="_blank" rel="noreferrer" />}
          >
            <GithubIcon data-icon="inline-start" />
            Star on GitHub
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
