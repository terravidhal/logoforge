import Link from "next/link";

import { BrandLogo } from "@/components/brand-mark";
import { ContactEmail } from "@/components/contact-email";
import { GithubIcon, LinkedinIcon, XIcon } from "@/components/social-icons";
import { footerLinks, siteConfig } from "@/lib/site";

const socials = [
  { label: "X", href: siteConfig.links.x, icon: XIcon },
  { label: "GitHub", href: siteConfig.links.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: LinkedinIcon },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto w-full max-w-6xl border-x border-border/60 px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex" aria-label="Logoforge home">
              <BrandLogo />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-4 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-medium">{group.title}</h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-2 text-xs text-muted-foreground">
          <p>
            All product names, logos and brands are property of their respective
            owners. Their use here is for identification only and does not imply
            endorsement. Removal requests: <ContactEmail />.
          </p>
          <p>
            Logos &amp; tooling open source on{" "}
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              GitHub
            </a>{" "}
            · Built by{" "}
            <a
              href={siteConfig.links.author}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Vidhal Elame
            </a>{" "}
            · Landing built with{" "}
            <a
              href={`${siteConfig.links.blockforge}/?ref=logoforge`}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Blockforge
            </a>{" "}
            blocks
          </p>
        </div>
      </div>
    </footer>
  );
}
