/**
 * Haxe logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/haxe) · Artwork: official-site (trademark).
 * Haxe is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HaxeHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 107 21" {...props}><path fill="#fbc707" d="m10.5 2.625-5.882-.538L0 0h5.25l5.25 2.623m0 .002 6.234-.722L21 0h-5.25L10.5 2.623" /><path fill="#f68712" d="m10.5 18.375 5.25.626L21 21h-5.25l-5.25-2.628" /><path fill="#f25c19" d="m10.5 18.375-5.25.564L0 21h5.25l5.25-2.627" /><path fill="#fff200" d="m2.625 10.5-.775 6.164L0 21v-5.25l2.625-5.253" /><path fill="#fff200" d="m2.625 10.5-.59-5.645L0 0v5.25l2.625 5.247" /><path fill="#f1471d" d="m18.375 10.5.758-5.707L21 0v5.25l-2.625 5.247" /><path fill="#f1471d" d="m18.375 10.5.512 5.795L21 21v-5.25l-2.625-5.253" /><path fill="#fab20b" d="m0 0 10.5 2.625-.962 7.15-6.913.72L0 .006" /><path fill="#f89c0e" d="m0 21 2.625-10.5 7.036.69.839 7.179L0 20.989" /><path fill="#f47216" d="m21 0-2.625 10.5-6.869-1.094L10.5 2.625 21 .005" /><path fill="#f25c19" d="m21 21-10.5-2.625 1.068-7.062 6.807-.813L21 20.99" /><path fill="#f68712" d="M10.5 2.625 2.625 10.5l7.875 7.875 7.875-7.875L10.5 2.623" /><g fill="#fff"><path d="M27.7 3.5h4.314v4.862h4.039V3.5h4.314v14h-4.314v-5.55h-4.039v5.55H27.7zm22.16 8.999-1.257-4.312h-.039l-1.351 4.312zM46.47 3.5h4.213l5.1 14H51.31l-.588-2H46.27l-.627 2H41.31l5.16-13.98" /><path d="M60.45 10.05 55.842 3.5H60.9l2.117 3.799 2.08-3.804h4.783l-4.488 6.589 4.998 7.411h-5.196l-2.393-4.176-2.47 4.176H55.39l5.06-7.453M71.275 3.5h11.588v3.587h-7.274v1.746h6.608v3.336H75.59v1.744h7.491v3.588H71.275z" /></g></svg>;

export function HaxeHorizontalDarkLogo({
  title = "Haxe",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HaxeHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HaxeHorizontalDarkLogo;
