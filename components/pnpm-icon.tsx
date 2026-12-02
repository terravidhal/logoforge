/**
 * pnpm logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/pnpm) · Artwork: official-github (MIT).
 * pnpm is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PnpmIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="76.59 44 164.008 164" {...props}><defs><path id="pnpm-official-icon-a-official-icon" d="M237.6 95h-50V45h50z" /><path id="pnpm-official-icon-b-official-icon" d="M182.59 95h-50V45h50z" /><path id="pnpm-official-icon-c-official-icon" d="M127.59 95h-50V45h50z" /><path id="pnpm-official-icon-d-official-icon" d="M237.6 150h-50v-50h50z" /><path id="pnpm-official-icon-e-official-icon" d="M182.59 150h-50v-50h50z" /><path id="pnpm-official-icon-f-official-icon" d="M182.59 205h-50v-50h50z" /><path id="pnpm-official-icon-g-official-icon" d="M237.6 205h-50v-50h50z" /><path id="pnpm-official-icon-h-official-icon" d="M127.59 205h-50v-50h50z" /></defs><use xlinkHref="#pnpm-official-icon-a-official-icon" fill="#f9ad00" /><use xlinkHref="#pnpm-official-icon-b-official-icon" fill="#f9ad00" /><use xlinkHref="#pnpm-official-icon-c-official-icon" fill="#f9ad00" /><use xlinkHref="#pnpm-official-icon-d-official-icon" fill="#f9ad00" /><use xlinkHref="#pnpm-official-icon-e-official-icon" fill="#4e4e4e" /><use xlinkHref="#pnpm-official-icon-f-official-icon" fill="#4e4e4e" /><use xlinkHref="#pnpm-official-icon-g-official-icon" fill="#4e4e4e" /><use xlinkHref="#pnpm-official-icon-h-official-icon" fill="#4e4e4e" /></svg>;

export function PnpmIconLogo({
  title = "pnpm",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PnpmIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PnpmIconLogo;
