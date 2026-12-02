/**
 * Hasura logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/hasura) · Artwork: official-github (Apache-2.0).
 * Hasura is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HasuraIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 92 96" {...props}><path fill="#3970fd" d="M90.695 32.69C93.433 24.079 91.785 6.9 86.48.56c-.695-.833-1.99-.714-2.567.205l-6.535 10.36a4.996 4.996 0 0 1-6.716 1.102A44.55 44.55 0 0 0 46 4.816a44.55 44.55 0 0 0-24.663 7.411c-2.182 1.448-5.09.962-6.716-1.102L8.086.765C7.508-.154 6.214-.262 5.519.559.214 6.912-1.433 24.09 1.305 32.69c.91 2.864 1.155 5.889.62 8.827-.534 2.917-1.069 6.44-1.069 8.892C.856 75.592 21.07 96 45.989 96c24.93 0 45.134-20.419 45.134-45.591 0-2.453-.535-5.975-1.07-8.892-.524-2.938-.267-5.963.642-8.826M45.989 85.822c-19.272 0-34.94-15.838-34.94-35.306 0-.638.02-1.264.053-1.89.695-13.268 8.674-24.601 19.957-30.003A34.3 34.3 0 0 1 46 15.231c5.347 0 10.406 1.21 14.941 3.403 11.283 5.402 19.262 16.746 19.957 30.002.032.627.054 1.264.054 1.89-.011 19.458-15.69 35.296-34.963 35.296" /><path fill="#3970fd" d="M61.13 64.109 52.2 48.465l-7.658-13.04a1 1 0 0 0-.866-.497h-7.315a1 1 0 0 0-.877.518c-.182.314-.172.703.01 1.016l7.326 12.435-9.828 15.147a1.03 1.03 0 0 0-.043 1.037c.171.324.513.53.888.53h7.368a1 1 0 0 0 .845-.465l5.316-8.384 4.77 8.351c.182.314.513.508.866.508h7.262a.98.98 0 0 0 .866-.508.99.99 0 0 0 0-1.004" /></svg>;

export function HasuraIconLogo({
  title = "Hasura",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HasuraIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HasuraIconLogo;
