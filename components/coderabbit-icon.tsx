/**
 * CodeRabbit logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/coderabbit) · Artwork: official-site (trademark).
 * CodeRabbit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CoderabbitIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 200 200" {...props}><path fill="#ff570a" d="M100 0c55.229 0 100 44.772 100 100s-44.771 100-100 100S0 155.228 0 100 44.772 0 100 0M81.806 26.926c4.331 31.952 22.22 23.627 32.755 45.65-.027-.037-17.8-24.79-47.004-15.668 0 0 10.652 22.95 42.161 27.64 0 0 2.525 8.882 3.286 10.445-.097-.052-48.541-25.92-63.26 23.873-10.966-2.548-14.644 9.667-2.04 18.012 0 0 2.144-8.739 7.366-11.333 0 0-11.206 12.826 1.971 28.185h47.298c1.143-1.942 6.201-12.164-6.309-19.901 8.831-.129 16.018 16.964 23.751 20.02h11.248c.381-.949 1.176-3.792-.692-6.349-2.881-3.39-9.187-2.931-9.131-9.201 2.178-29.168 44.797-20.211 43.442-55.315h.002s-13.732-18.01-30.992-19.04c-11.137-.675-13.835.852-14.319 1.989-.691-5.897-5.603-33.217-39.533-39.007" /></svg>;

export function CoderabbitIconLogo({
  title = "CodeRabbit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CoderabbitIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CoderabbitIconLogo;
