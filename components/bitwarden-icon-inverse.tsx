/**
 * Bitwarden logo — Icon · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/bitwarden) · Artwork: official-github (trademark).
 * Bitwarden is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const BitwardenIconInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 300 300" {...props}><g clipPath="url(#bitwarden-official-icon-inverse-a-official-icon-inverse)"><path fill="#fff" d="M300 253.125C300 279.023 279.023 300 253.125 300H46.875C20.977 300 0 279.023 0 253.125V46.875C0 20.977 20.977 0 46.875 0h206.25C279.023 0 300 20.977 300 46.875z" /><path fill="#175ddc" d="M217.061 159.595V63.648H150v170.456q17.813-9.445 31.884-20.539 35.177-27.585 35.177-53.97m28.74-115.137v115.137q0 12.892-5.015 25.561-5.014 12.668-12.424 22.487-7.41 9.82-17.663 19.115t-18.936 15.441a238 238 0 0 1-18.112 11.619q-9.43 5.472-13.397 7.421t-6.362 2.998q-1.797.9-3.892.9t-3.892-.9q-2.395-1.049-6.362-2.998t-13.397-7.421a238 238 0 0 1-18.112-11.619q-8.682-6.146-18.936-15.441t-17.663-19.115-12.424-22.487q-5.015-12.669-5.015-25.561V44.458q0-3.898 2.844-6.746 2.844-2.85 6.736-2.849h172.442q3.891 0 6.736 2.849 2.844 2.848 2.844 6.746" /></g><defs><clipPath id="bitwarden-official-icon-inverse-a-official-icon-inverse"><path fill="#fff" d="M0 0h300v300H0z" /></clipPath></defs></svg>;

export function BitwardenIconInverseLogo({
  title = "Bitwarden",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <BitwardenIconInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default BitwardenIconInverseLogo;
