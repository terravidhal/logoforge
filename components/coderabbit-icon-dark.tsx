/**
 * CodeRabbit logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/coderabbit) · Artwork: official-site (trademark).
 * CodeRabbit is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CoderabbitIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1201 1201" {...props}><path fill="#fefefe" d="M600.867 1200.5c331.371 0 600.003-268.629 600.003-600S932.238.5 600.867.5s-600 268.629-600 600 268.629 600 600 600" /><path fill="#171717" d="M1008.3 501.114S924.706 394.25 819.62 388.138c-67.813-4.002-84.241 5.058-87.186 11.805-4.208-34.988-34.112-197.083-240.705-231.435C518.102 358.089 627.02 308.691 691.161 439.36c0 0-108.24-147.126-286.192-92.957 0 0 64.861 136.166 256.707 163.988 0 0 15.374 52.695 20.008 61.971 0 0-295.46-154.083-385.172 141.642-66.765-15.122-89.16 57.355-12.422 106.865 0 0 13.057-51.85 44.853-67.239 0 0-68.232 76.096 12.003 167.229h287.979c6.958-11.525 37.755-72.169-38.411-118.075 53.764-.768 97.528 100.648 144.614 118.774h68.482c2.317-5.63 7.161-22.492-4.215-37.663-17.538-20.117-55.935-17.393-55.593-54.596 13.26-173.054 272.748-119.912 264.498-328.185" /></svg>;

export function CoderabbitIconDarkLogo({
  title = "CodeRabbit",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CoderabbitIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CoderabbitIconDarkLogo;
