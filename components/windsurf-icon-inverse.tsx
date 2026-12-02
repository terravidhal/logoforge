/**
 * Windsurf logo — Icon · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/windsurf) · Artwork: official-site (trademark).
 * Windsurf is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const WindsurfIconInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 297" {...props}><path fill="#fff" d="M507.28.143h-4.88c-25.679-.04-46.518 20.756-46.518 46.432v103.841c0 20.737-17.139 37.534-37.538 37.534-12.12 0-24.219-6.099-31.399-16.337L280.889 20.139C272.089 7.561 257.77.063 242.271.063c-24.18 0-45.939 20.556-45.939 45.932v104.441c0 20.737-16.999 37.534-37.538 37.534-12.16 0-24.239-6.099-31.419-16.337L8.7 2.123C6.02-1.718 0 .182 0 4.861v90.564c0 4.579 1.4 9.018 4.02 12.778l116.795 166.791c6.9 9.858 17.08 17.177 28.819 19.836 29.379 6.679 56.418-15.937 56.418-44.752V145.697c0-20.736 16.799-37.533 37.538-37.533h.06c12.5 0 24.22 6.099 31.399 16.337l106.076 151.454c8.82 12.597 22.399 20.076 38.599 20.076 24.719 0 45.898-20.576 45.898-45.932V145.677c0-20.736 16.799-37.533 37.538-37.533h4.14c2.6 0 4.7-2.1 4.7-4.699V4.842c0-2.6-2.1-4.7-4.7-4.7z" /></svg>;

export function WindsurfIconInverseLogo({
  title = "Windsurf",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <WindsurfIconInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default WindsurfIconInverseLogo;
