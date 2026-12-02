/**
 * Istio logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/istio) · Artwork: official-github (trademark).
 * Istio is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const IstioIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 77.627 102.5" {...props}><path d="M31.055 54.445v24.178a.09.09 0 0 1-.076.091L7.7 82.704a.093.093 0 0 1-.099-.128l23.28-51.99a.093.093 0 0 1 .177.04zm3.924-13.933v38.212c0 .046.036.086.082.091l34.87 3.894a.093.093 0 0 0 .096-.13L35.157 4.7a.093.093 0 0 0-.178.038zm34.686 45.762L31.09 97.846a.1.1 0 0 1-.067 0L7.715 86.274a.092.092 0 0 1 .04-.175h61.883a.093.093 0 0 1 .027.175" style={{
    fill: "#516baa"
  }} /></svg>;

export function IstioIconLogo({
  title = "Istio",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <IstioIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default IstioIconLogo;
