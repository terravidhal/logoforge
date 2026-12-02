/**
 * Portainer logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/portainer) · Artwork: official-github (other).
 * Portainer is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PortainerIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 84 104" {...props}><g clipPath="url(#portainer-official-icon-a-official-icon)"><rect width={84} height={104} fill="#2e2f33" rx={1} /><path fill="#f7f6f3" d="M54.23 74.528h19.522V94H54.23z" /><path fill="#f7f6f3" d="M10 11h30.449c21.009 0 33.402 6.566 33.402 27.98v.733c0 21.48-12.367 27.98-33.376 27.98H33.83v26.091H10zm29.052 38.399c6.506 0 9.932-2.415 9.932-9.633v-.832c0-7.185-3.426-9.646-9.932-9.646h-5.216v20.104h5.216z" /></g><defs><clipPath id="portainer-official-icon-a-official-icon"><path fill="#fff" d="M0 0h84v104H0z" /></clipPath></defs></svg>;

export function PortainerIconLogo({
  title = "Portainer",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PortainerIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PortainerIconLogo;
