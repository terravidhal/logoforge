/**
 * Airtable logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/airtable) · Artwork: official-site (trademark).
 * Airtable is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AirtableIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 65.537 65.537" {...props}><style>{"@media (prefers-color-scheme:dark){path{fill:#fff}}"}</style><path d="m55.428 15.924-22.846 9.547a3.46 3.46 0 0 0-2.115 3.193v18.608c0 1.23 1.24 2.067 2.368 1.597l22.846-9.547a3.46 3.46 0 0 0 2.115-3.193V17.523c0-1.231-1.24-2.067-2.368-1.597zM0 17.52v15.552c0 1.231 1.24 2.068 2.368 1.598l22.43-9.374-22.43-9.372C1.241 15.452 0 16.288 0 17.521zm3.826-4.414 22.45 9.38a6.8 6.8 0 0 0 5.244 0l22.454-9.383c1.411-.59 1.411-2.606 0-3.195L31.52.526a6.8 6.8 0 0 0-5.244 0l-22.45 9.38c-1.412.591-1.412 2.61 0 3.198z" style={{
    fill: "#000"
  }} transform="translate(3.768 8.268)" /></svg>;

export function AirtableIconLogo({
  title = "Airtable",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AirtableIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AirtableIconLogo;
