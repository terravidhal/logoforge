/**
 * TOML logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/toml) · Artwork: official-site (MIT).
 * TOML is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const TomlIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" className="toml-official-icon-w-10 toml-official-icon-mr-2" viewBox="0 0 128 128" {...props}><path d="M99.236 0v14.382h12.944v99.236H99.236V128H128V0z" className="toml-official-icon-fill-current toml-official-icon-text-orange-800" /><path d="M32.36 41.708v-15.82h63.28v15.82H71.91v69.034H56.09V41.708z" className="toml-official-icon-fill-current toml-official-icon-text-black" /><path d="M28.764 0v14.382H15.82v99.236h12.944V128H0V0z" className="toml-official-icon-fill-current toml-official-icon-text-orange-800" /></svg>;

export function TomlIconLogo({
  title = "TOML",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <TomlIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default TomlIconLogo;
