/**
 * AppSignal logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/appsignal) · Artwork: official-site (trademark).
 * AppSignal is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AppsignalIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}@media (prefers-color-scheme:light){path{fill:#000}}"}</style><path fill="#000" d="M27.953 9.461c-2.372 0-4.069 2.093-5.817 4.422C21.052 8.936 19.846 4 16.01 4c-3.838 0-5.044 4.942-6.131 9.884-1.745-2.33-3.445-4.423-5.814-4.423C2.553 9.461 0 10.49 0 14.335l.017 6.998c0 3.775 2.016 4.699 3.225 5.015 2.087.542 7.108 1.045 12.758 1.045s10.674-.503 12.758-1.045c1.209-.316 3.225-1.24 3.225-5.015L32 14.335c0-3.846-2.541-4.874-4.064-4.874zM15.997 6.174c2.302 0 3.174 4.538 4.397 9.98-1.33 1.646-2.75 2.98-4.397 2.98-1.646 0-3.047-1.334-4.385-2.98 1.13-5.083 2.024-9.98 4.397-9.98zm-13.8 15.159-.017-6.998c0-2.431 1.319-2.694 1.884-2.694 1.671 0 3.467 2.793 5.184 5.035-1.211 5.083-2.493 8.19-5.523 7.546-.785-.215-1.528-.715-1.528-2.89m5.93 3.538c1.341-1.457 2.197-3.727 2.846-6.133 1.412 1.465 3.02 2.575 5.027 2.575s3.629-1.11 5.032-2.57c.652 2.404 1.505 4.677 2.844 6.134a90 90 0 0 1-7.867.344c-2.706 0-5.533-.13-7.873-.344zm21.707-3.538c0 2.174-.743 2.674-1.53 2.889-3.03.64-4.31-2.46-5.524-7.546 1.717-2.239 3.516-5.035 5.188-5.035.564 0 1.883.263 1.883 2.694z" /></svg>;

export function AppsignalIconLogo({
  title = "AppSignal",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AppsignalIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AppsignalIconLogo;
