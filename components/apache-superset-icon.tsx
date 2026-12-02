/**
 * Superset logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/apache-superset) · Artwork: official-github (Apache-2.0).
 * Superset is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ApacheSupersetIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 159 80" {...props}><path fill="#f8fdff" d="M118.155 0c-13.688 0-26.171 7.665-38.326 21.025C67.893 7.446 55.08 0 40.845 0 17.192 0 0 16.864 0 39.531s17.302 39.422 40.845 39.422c14.564 0 25.734-6.79 38.326-20.368 12.155 13.578 24.529 20.477 38.984 20.477 23.653 0 40.845-16.645 40.845-39.421C159 16.864 141.808 0 118.155 0M41.064 55.08c-9.965 0-15.988-6.57-15.988-15.33S30.99 24.2 41.064 24.2c8.432 0 15.33 6.79 22.777 15.988-7.008 8.541-14.455 14.893-22.777 14.893m76.434 0c-8.322 0-15.331-6.57-22.777-15.33 7.665-9.198 14.236-15.55 22.777-15.55 9.965 0 15.878 6.9 15.878 15.55s-5.913 15.33-15.878 15.33" /><path fill="#20a8c9" d="m97.02 73.258 15.88-18.944c-6.351-1.861-12.155-7.556-18.178-14.673l-15.44 18.834c5.037 5.913 11.06 10.95 17.74 14.783" /><path fill="#20a7c9" d="M79.829 21.025a75 75 0 0 0-17.63-15.112L46.32 25.077c6.023 2.08 11.389 7.555 17.083 14.454l.657.438z" /></svg>;

export function ApacheSupersetIconLogo({
  title = "Superset",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ApacheSupersetIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ApacheSupersetIconLogo;
