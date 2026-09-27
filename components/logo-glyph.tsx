import type { LandingLogo } from "@/lib/landing-logos";
import { cn } from "@/lib/utils";

/**
 * A logo's mono SVG, inlined so it paints with currentColor (tint it with a
 * text color). The markup comes from our own vetted pipeline output.
 */
export function LogoGlyph({
  logo,
  className,
  title,
}: {
  logo: LandingLogo;
  className?: string;
  /** Accessible name; omit for decorative use. */
  title?: string;
}) {
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("inline-flex shrink-0 items-center justify-center [&>svg]:size-full", className)}
      dangerouslySetInnerHTML={{ __html: logo.svg }}
    />
  );
}
