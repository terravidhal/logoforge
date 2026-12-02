/**
 * AFFiNE logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/affine) · Artwork: official-github (other).
 * AFFiNE is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AffineIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><path d="M512 133.82 342.5 0 0 67.88v310.26L169.56 512 512 444.12zM308.61 49.01v89.67l51.84-10.27V72.16l74.87 59.09-249.93 49.53-108.71-85.8 231.93-45.96ZM51.84 133.32l99.71 78.7v93.92l51.84-10.27v-76.15l256.78-50.89v210.06l-99.71-78.7v-93.92l-51.84 10.27v76.16L51.84 343.39V133.33Zm151.55 329.67v-89.67l-51.84 10.27v56.25l-74.87-59.09 249.93-49.53 108.71 85.8-231.93 45.96Z" style={{
    fill: "#000"
  }} /></svg>;

export function AffineIconLogo({
  title = "AFFiNE",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AffineIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AffineIconLogo;
