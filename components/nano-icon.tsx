/**
 * Nano logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nano) · Artwork: official-site (trademark).
 * Nano is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NanoIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1080 1080" {...props}><path fill="#209ce9" d="M777.39 939.22h62.2L674.9 680.13h107.74v-45.46H646l-57.79-90.91h194.41v-45.45H589.18L821.4 140h-59.49L542.35 476.58 327.34 140h-63.41L493 498.31H299v45.45h196l-58.62 90.91H299v45.46h108.06L240 939.22h61.69l168.87-259.09h140.5zM500.18 634.67l41.16-63.14 40.54 63.14z" /></svg>;

export function NanoIconLogo({
  title = "Nano",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NanoIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NanoIconLogo;
