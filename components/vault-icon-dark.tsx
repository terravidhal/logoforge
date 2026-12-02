/**
 * Vault logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/vault) · Artwork: official-github (other).
 * Vault is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VaultIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 36" {...props}><path d="m20 26.7 5.4-3V3.2L20 0v15.3h-6.9v-6l-5.5 3v20.5l5.5 3.2V20.7H20z" style={{
    fill: "#fff"
  }} /><path d="M28 4.6v20.8l-8 4.4V36l13-7.5v-21zM13.1 0 0 7.5v21l5.1 2.9V10.6l8-4.4z" style={{
    fill: "#fff"
  }} /></svg>;

export function VaultIconDarkLogo({
  title = "Vault",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VaultIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VaultIconDarkLogo;
