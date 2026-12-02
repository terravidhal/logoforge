/**
 * ElevenLabs logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/elevenlabs) · Artwork: official-site (trademark).
 * ElevenLabs is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ElevenlabsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 500 500" {...props}><g clipPath="url(#elevenlabs-official-icon-a-official-icon)"><rect width={500} height={500} fill="#fff" rx={100} /><path fill="#000" d="M314 355h-43V145h43zm-85 0h-43V145h43z" /></g><defs><clipPath id="elevenlabs-official-icon-a-official-icon"><path fill="#fff" d="M0 0h500v500H0z" /></clipPath></defs></svg>;

export function ElevenlabsIconLogo({
  title = "ElevenLabs",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ElevenlabsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ElevenlabsIconLogo;
