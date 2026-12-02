/**
 * Replicate logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/replicate) · Artwork: official-site (trademark).
 * Replicate is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ReplicateIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 1000 1000" {...props}><path d="M1000 427.6v113H603.4V1000H477V427.6z" /><path d="M1000 213.8V327H364.8v673H238.4V213.8z" /><path d="M1000 0v113.2H126.4V1000H0V0z" /></svg>;

export function ReplicateIconLogo({
  title = "Replicate",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ReplicateIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ReplicateIconLogo;
