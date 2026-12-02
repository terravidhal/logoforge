/**
 * Kibana logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kibana) · Artwork: official-github (other).
 * Kibana is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KibanaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 64 64" {...props}><path fill="#343741" fillRule="evenodd" d="M11 25.25v28.33l20.137-23.188A41.96 41.96 0 0 0 11 25.25" clipRule="evenodd" /><path fill="#f04e98" fillRule="evenodd" d="M11 5v20.25c7.299 0 14.149 1.88 20.137 5.142L53.188 5z" clipRule="evenodd" /><path fill="#00bfb3" fillRule="evenodd" d="M35.443 33.059 14.775 56.86 12.916 59h39.425c-2.163-10.658-8.349-19.851-16.898-25.941" clipRule="evenodd" /></svg>;

export function KibanaIconLogo({
  title = "Kibana",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KibanaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KibanaIconLogo;
