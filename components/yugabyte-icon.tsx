/**
 * YugabyteDB logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/yugabyte) · Artwork: official-site (trademark).
 * YugabyteDB is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const YugabyteIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 192 184" {...props}><path fill="#fff" d="M55.176 12c4.02 0 6.03 0 7.566.782a7.18 7.18 0 0 1 3.136 3.136c.783 1.535.783 3.545.783 7.564v50.485c0 5.992 0 8.987-1.263 10.824a7.18 7.18 0 0 1-4.73 3.013c-2.199.368-4.914-.898-10.345-3.43L36.18 77.78c-10.212-4.762-15.318-7.142-19.056-10.816A30.5 30.5 0 0 1 9.75 55.392C8 50.452 8 44.819 8 33.552v-10.07c0-4.019 0-6.029.782-7.564a7.18 7.18 0 0 1 3.137-3.136C13.454 12 15.464 12 19.484 12zm117.34 0c4.02 0 6.03 0 7.565.782a7.18 7.18 0 0 1 3.137 3.136c.782 1.535.782 3.545.782 7.564V33.56c0 11.266 0 16.899-1.75 21.839a30.5 30.5 0 0 1-7.374 11.572c-3.738 3.674-8.844 6.054-19.056 10.816l-30.481 14.211V23.482c0-4.019 0-6.029.783-7.564a7.17 7.17 0 0 1 3.137-3.136c1.535-.782 3.545-.782 7.565-.782zm-47.182 79.997v68.521c0 4.019 0 6.029-.783 7.564a7.18 7.18 0 0 1-3.137 3.136c-1.535.782-3.545.782-7.565.782H78.157c-4.02 0-6.03 0-7.565-.782a7.18 7.18 0 0 1-3.137-3.136c-.782-1.535-.782-3.545-.782-7.564v-10.083c0-11.266 0-16.899 1.75-21.839a30.5 30.5 0 0 1 7.373-11.572c3.74-3.674 8.845-6.054 19.057-10.816z" /></svg>;

export function YugabyteIconLogo({
  title = "YugabyteDB",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <YugabyteIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default YugabyteIconLogo;
