/**
 * Zendesk logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/zendesk) · Artwork: official-site (trademark).
 * Zendesk is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ZendeskIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}"}</style><path fill="currentColor" d="M9.442 6.904v9.294H1.75zm0-3.334a3.857 3.857 0 0 1-3.846 3.846A3.857 3.857 0 0 1 1.75 3.57zm1.282 12.63a3.857 3.857 0 0 1 3.846-3.847 3.857 3.857 0 0 1 3.847 3.846h-7.693Zm0-3.334V3.57h7.693z" /></svg>;

export function ZendeskIconLogo({
  title = "Zendesk",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ZendeskIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ZendeskIconLogo;
