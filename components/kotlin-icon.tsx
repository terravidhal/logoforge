/**
 * Kotlin logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/kotlin) · Artwork: official-site (trademark).
 * Kotlin is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const KotlinIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 48 48" {...props}><path fill="url(#kotlin-official-icon-a-official-icon)" d="M48 48H0V0h48L23.505 23.648z" /><defs><radialGradient id="kotlin-official-icon-a-official-icon" cx={0} cy={0} r={1} gradientTransform="translate(48)scale(-48)" gradientUnits="userSpaceOnUse"><stop stopColor="#e44857" /><stop offset={0.504} stopColor="#c711e1" /><stop offset={1} stopColor="#7f52ff" /></radialGradient></defs></svg>;

export function KotlinIconLogo({
  title = "Kotlin",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <KotlinIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default KotlinIconLogo;
