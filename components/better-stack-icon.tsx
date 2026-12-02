/**
 * Better Stack logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/better-stack) · Artwork: official-site (trademark).
 * Better Stack is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BetterStackIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 32 32" {...props}><path fillRule="evenodd" d="m14.983 12.31 1.778-3.481c.553-1.083 2.155-1.111 2.749-.048l6.805 12.18c.592 1.06-.317 2.317-1.562 2.16l-5.027-.63zm-5.967 3.692 1.38-4.811c.351-1.226 2.148-1.278 2.577-.075l3.86 10.838c.36 1.014-.651 1.983-1.71 1.639l-3.44-1.117z" clipRule="evenodd" /><path d="m6.154 14.735-.642 5.334a1.65 1.65 0 0 0 .584 1.455l1.593 1.344c.546.46 1.393.011 1.276-.675L7.687 14.7c-.145-.848-1.43-.82-1.533.034" /></svg>;

export function BetterStackIconLogo({
  title = "Better Stack",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BetterStackIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BetterStackIconLogo;
