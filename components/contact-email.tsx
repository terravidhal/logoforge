"use client";

import { contactParts } from "@/lib/site";
import { useMounted } from "@/lib/use-mounted";

/**
 * The contact address, assembled only in the browser so it never sits
 * verbatim in the server HTML that scrapers harvest.
 */
export function ContactEmail({
  subject,
  className = "font-medium text-foreground underline-offset-4 hover:underline",
  children,
}: {
  subject?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const mounted = useMounted();

  if (!mounted) return <span className={className}>{children ?? "email"}</span>;

  const email = `${contactParts.user}@${contactParts.domain}`;
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <a href={href} className={className}>
      {children ?? email}
    </a>
  );
}
