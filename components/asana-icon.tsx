/**
 * Asana logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/asana) · Artwork: official-site (trademark).
 * Asana is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AsanaIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><g clipPath="url(#asana-official-icon-a-official-icon)"><rect width={32} height={32} fill="#ffc9ff" rx={7.062} /><g clipPath="url(#asana-official-icon-b-official-icon)"><path fill="#000" d="M20.25 8a3.75 3.75 0 0 1 1.596 7.143c-.34.16-.596.48-.596.856s.256.697.596.857A3.75 3.75 0 0 1 20.25 24a3.75 3.75 0 0 1-3.397-2.162c-.157-.336-.474-.588-.845-.588-.374 0-.692.256-.848.596a3.75 3.75 0 1 1-5.022-4.947c.349-.166.612-.496.612-.882s-.263-.716-.612-.882a3.75 3.75 0 1 1 5.006-4.98c.16.34.48.595.856.595s.696-.256.856-.595A3.75 3.75 0 0 1 20.25 8M16 12.75c-.376 0-.696.256-.856.595a3.76 3.76 0 0 1-1.782 1.79c-.349.166-.612.496-.612.882s.263.716.612.882c.77.367 1.393.989 1.764 1.756.165.34.488.595.865.595.381 0 .706-.26.869-.603a3.76 3.76 0 0 1 1.794-1.79c.34-.16.596-.482.596-.857 0-.376-.256-.697-.596-.857a3.76 3.76 0 0 1-1.798-1.798c-.16-.34-.48-.595-.856-.595" /></g></g><defs><clipPath id="asana-official-icon-a-official-icon"><path fill="#fff" d="M0 0h32v32H0z" /></clipPath><clipPath id="asana-official-icon-b-official-icon"><path fill="#fff" d="M8 8h16v16H8z" /></clipPath></defs></svg>;

export function AsanaIconLogo({
  title = "Asana",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AsanaIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AsanaIconLogo;
