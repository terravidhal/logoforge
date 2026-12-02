/**
 * IFTTT logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ifttt) · Artwork: official-site (trademark).
 * IFTTT is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const IftttIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 256" {...props}><path fill="#111" d="M0 0h256v256H0z" /><path fill="#01b6ff" d="M46.217 108.063h18.206v39.834a9.103 9.103 0 0 1-18.206 0Z" /><path fill="#ff5e19" d="M55.32 99h21.887a9.063 9.063 0 0 1 0 18.125H55.32Z" /><rect width={18.206} height={18.125} x={46.217} y={99} fill="#ffe4fb" rx={9.063} /><path fill="#ff5e19" d="M55.32 122.2h17.518a9.063 9.063 0 0 1 0 18.125H55.32Z" /><rect width={18.206} height={18.125} x={46.217} y={122.2} fill="#ffe4fb" rx={9.063} /><path fill="#01b6ff" d="M20 108.063h18.206v39.834a9.103 9.103 0 0 1-18.206 0Z" /><rect width={18.206} height={18.125} x={20} y={99} fill="#ffe4fb" rx={9.063} /><rect width={58} height={18.206} x={122.682} y={99} fill="#01b6ff" rx={9.103} transform="rotate(90 122.682 99)" /><rect width={44.812} height={18.125} x={91.368} y={99} fill="#ff5e19" rx={9.063} /><rect width={18.206} height={18.125} x={104.476} y={99} fill="#ffe4fb" rx={9.063} /><rect width={58} height={18.206} x={172.591} y={99} fill="#01b6ff" rx={9.103} transform="rotate(90 172.591 99)" /><rect width={44.812} height={18.125} x={141.277} y={99} fill="#ff5e19" rx={9.063} /><rect width={18.206} height={18.125} x={154.386} y={99} fill="#ffe4fb" rx={9.063} /><rect width={58} height={18.206} x={222.502} y={99} fill="#01b6ff" rx={9.103} transform="rotate(90 222.502 99)" /><rect width={44.812} height={18.125} x={191.188} y={99} fill="#ff5e19" rx={9.063} /><rect width={18.206} height={18.125} x={204.296} y={99} fill="#ffe4fb" rx={9.063} /></svg>;

export function IftttIconLogo({
  title = "IFTTT",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <IftttIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default IftttIconLogo;
