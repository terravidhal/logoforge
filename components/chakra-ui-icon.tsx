/**
 * Chakra UI logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/chakra-ui) · Artwork: official-github (MIT).
 * Chakra UI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ChakraUiIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 30 26" {...props}><path fill="url(#chakra-ui-official-icon-a-official-icon)" d="M29.307 12.645 22.8 11.44l-.744 1.289-1.833 3.173-4.758 8.238c-.208.361-.758.213-.758-.204V16.26a.815.815 0 0 0-.657-.8l-7.413-1.457L.001 12.79c.01.345.092.688.247 1.005L5.725 23.3a4.27 4.27 0 0 0 3.7 2.14l10.504-.014a4.27 4.27 0 0 0 3.694-2.147l5.36-9.348c.228-.397.336-.843.324-1.286" /><path fill="url(#chakra-ui-official-icon-b-official-icon)" d="m7.384 12.709 1.835-3.185 4.73-8.209c.208-.36.758-.213.758.205v7.67c0 .39.276.727.658.801L22.8 11.44l6.507 1.204a2.45 2.45 0 0 0-.326-1.164l-5.367-9.337A4.27 4.27 0 0 0 19.918 0H9.377C7.85 0 6.44.82 5.678 2.15L.325 11.495l-.034.065A2.45 2.45 0 0 0 0 12.79l6.636 1.214z" /><defs><linearGradient id="chakra-ui-official-icon-a-official-icon" x1={28.695} x2={0.528} y1={18.365} y2={18.626} gradientUnits="userSpaceOnUse"><stop stopColor="#3585a3" /><stop offset={1} stopColor="#00deae" /></linearGradient><linearGradient id="chakra-ui-official-icon-b-official-icon" x1={1.419} x2={26.442} y1={7.175} y2={6.522} gradientUnits="userSpaceOnUse"><stop stopColor="#3585a3" /><stop offset={1} stopColor="#00deae" /></linearGradient></defs></svg>;

export function ChakraUiIconLogo({
  title = "Chakra UI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ChakraUiIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ChakraUiIconLogo;
