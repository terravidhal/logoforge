"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Crown, Menu, X } from "lucide-react";

import { BrandLogo } from "@/components/brand-mark";
import { GithubIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { navLinks, siteConfig } from "@/lib/site";
import { useMounted } from "@/lib/use-mounted";

const resources = [
  { label: "shadcn registry", href: "/docs/shadcn" },
  { label: "MCP server", href: "/docs/mcp" },
  { label: "JSON API", href: "/docs/api" },
  { label: "Credits & licenses", href: "/legal" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const mounted = useMounted();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        <Menu className="size-5" />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div className="fixed inset-0 z-[100] md:hidden">
            <div
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-[2px] animate-[lg-overlay-in_0.2s_ease-out] motion-reduce:animate-none"
            />
            <div className="absolute right-0 top-0 flex h-full w-72 max-w-[80vw] flex-col border-l border-border/60 bg-background p-5 shadow-2xl animate-[lg-drawer-in_0.26s_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
              <div className="flex items-center justify-between">
                <Link href="/" onClick={() => setOpen(false)}>
                  <BrandLogo />
                </Link>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent"
                >
                  <X className="size-4" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="group inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
                  >
                    {"crown" in link && <Crown className="lf-gold-crown size-4" aria-hidden />}
                    {link.label}
                  </Link>
                ))}
              </nav>

              <p className="mt-6 px-3 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                Resources
              </p>
              <nav className="mt-1 flex flex-col gap-1">
                {resources.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto">
                <Button
                  variant="outline"
                  className="w-full"
                  render={<a href={siteConfig.links.github} target="_blank" rel="noreferrer" />}
                >
                  <GithubIcon data-icon="inline-start" />
                  Star on GitHub
                </Button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
