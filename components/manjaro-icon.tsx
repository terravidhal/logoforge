/**
 * Manjaro logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/manjaro) · Artwork: official-site (trademark).
 * Manjaro is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ManjaroIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 100.611 100.611" {...props}><path d="M9.146 0A9.126 9.126 0 0 0 0 9.146v82.319a9.126 9.126 0 0 0 9.146 9.146H27.44V27.44h36.586V0Zm64.026 0v100.611h18.293a9.126 9.126 0 0 0 9.146-9.146V9.146A9.126 9.126 0 0 0 91.465 0ZM36.586 36.586v64.025h27.44V36.586Z" style={{
    fill: "#35bfa4",
    fillRule: "evenodd",
    strokeWidth: 4.57324,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    paintOrder: "stroke fill markers"
  }} /></svg>;

export function ManjaroIconLogo({
  title = "Manjaro",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ManjaroIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ManjaroIconLogo;
