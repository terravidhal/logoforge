/**
 * LottieFiles logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/lottie) · Artwork: official-site (trademark).
 * LottieFiles is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LottieIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 32 32" {...props}><path fill="#00ddb3" d="M23.733.125H8.122A7.997 7.997 0 0 0 .125 8.122v15.611a7.997 7.997 0 0 0 7.997 7.997h15.611a7.997 7.997 0 0 0 7.997-7.997V8.122A7.997 7.997 0 0 0 23.733.125" /><path fill="#fff" d="M24.128 7.188c-5.44 0-7.456 3.884-9.077 7.005l-1.06 1.996c-1.716 3.31-2.998 5.32-6.303 5.32a1.563 1.563 0 0 0 0 3.126c5.442 0 7.458-3.885 9.08-7.005l1.056-1.997c1.719-3.309 3.001-5.32 6.304-5.32a1.562 1.562 0 1 0 0-3.126" /></svg>;

export function LottieIconLogo({
  title = "LottieFiles",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LottieIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LottieIconLogo;
