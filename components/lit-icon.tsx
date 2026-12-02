/**
 * Lit logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/lit) · Artwork: official-site (trademark).
 * Lit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LitIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 200" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}"}</style><path d="M80 0 40 40v80l40-40zm0 80v80l40-40V40zm40 40v80l40-40V80zm-80 0L0 80v80l40 40z" style={{
    fill: "#324fff"
  }} /></svg>;

export function LitIconLogo({
  title = "Lit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LitIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LitIconLogo;
