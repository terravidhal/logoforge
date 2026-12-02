/**
 * xAI logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/xai) · Artwork: official-site (trademark).
 * xAI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const XaiIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 834 318" {...props}><path fill="#000" d="M832.565.591C736.633 8.413 359.563 55.16 98.105 317.999H1.083l10.84-10.804C66.638 254.336 308.742 30.313 832.566.3z" /><path fill="#000" d="M504.192 317.999h-76.046L278.315 208.933a1030 1030 0 0 1 41.642-24.829zM382.659 318h-76.011l-23.059-16.772H154.852a892 892 0 0 1 27.51-23.444h68.96l-35.686-25.958a958 958 0 0 1 38.651-27.291zM105.997 116.89l58.615 42.598a1048 1048 0 0 0-40.986 25.409l-93.574-68.043z" /></svg>;

export function XaiIconLogo({
  title = "xAI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <XaiIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default XaiIconLogo;
