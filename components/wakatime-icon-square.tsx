/**
 * WakaTime logo — App icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/wakatime) · Artwork: official-site (trademark).
 * WakaTime is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WakatimeIconSquareLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 62 62" {...props}><g fill="none" fillRule="evenodd"><rect width={62} height={62} fill="#fff" rx={10} /><path stroke="#000" strokeWidth={5.176} d="M31 11.588c-10.721 0-19.412 8.691-19.412 19.412S20.28 50.412 31 50.412 50.412 41.72 50.412 31 41.72 11.588 31 11.588Z" /><path fill="#000" fillRule="nonzero" stroke="#000" strokeWidth={1.294} d="M33.612 36.635a.98.98 0 0 1-.872.4.9.9 0 0 1-.287-.077 1 1 0 0 1-.157-.09 1 1 0 0 1-.217-.202 1 1 0 0 1-.116-.177l-1.144-1.838-1.143 1.838c-.18.327-.504.55-.877.55-.374 0-.7-.225-.873-.559l-5-7.284a1.17 1.17 0 0 1-.266-.75c0-.615.451-1.113 1.008-1.113.36 0 .676.21.854.523l4.22 6.237 1.188-1.935c.172-.344.504-.578.886-.578.349 0 .657.196.837.494l1.226 2.011 6.621-9.48c.18-.305.49-.507.845-.507.557 0 1.008.498 1.008 1.112 0 .268-.086.514-.23.706z" /></g></svg>;

export function WakatimeIconSquareLogo({
  title = "WakaTime",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WakatimeIconSquareLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WakatimeIconSquareLogo;
