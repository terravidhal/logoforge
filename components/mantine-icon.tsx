/**
 * Mantine logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mantine) · Artwork: official-github (MIT).
 * Mantine is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MantineIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 163 163" {...props}><path fill="#339af0" d="M162.162 81.5c0-45.011-36.301-81.5-81.08-81.5C36.301 0 0 36.489 0 81.5 0 126.51 36.301 163 81.081 163s81.081-36.49 81.081-81.5" /><path fill="#fff" d="M65.983 43.049a6.23 6.23 0 0 0-.336 6.884 6.1 6.1 0 0 0 1.618 1.786c9.444 7.036 14.866 17.794 14.866 29.52s-5.422 22.484-14.866 29.52a6.2 6.2 0 0 0-1.616 1.786 6.2 6.2 0 0 0-.694 4.693 6.2 6.2 0 0 0 1.028 2.186 6.15 6.15 0 0 0 6.457 2.319 6.2 6.2 0 0 0 2.177-1.035 50 50 0 0 0 7.947-7.39h17.493c3.406 0 6.174-2.772 6.174-6.194s-2.762-6.194-6.174-6.194h-9.655a49.2 49.2 0 0 0 4.071-19.69 49.2 49.2 0 0 0-4.07-19.692h9.66c3.406 0 6.173-2.771 6.173-6.194s-2.762-6.193-6.173-6.193H82.574a50 50 0 0 0-7.952-7.397 6.15 6.15 0 0 0-4.578-1.153 6.2 6.2 0 0 0-4.055 2.438z" /><path fill="#fff" fillRule="evenodd" d="M56.236 79.391a9.3 9.3 0 0 1 .632-3.608 9.3 9.3 0 0 1 1.967-3.077 9.1 9.1 0 0 1 2.994-2.063 9.06 9.06 0 0 1 7.103 0 9.15 9.15 0 0 1 2.995 2.063 9.3 9.3 0 0 1 1.967 3.077 9.34 9.34 0 0 1-2.125 10.003 9.1 9.1 0 0 1-6.388 2.63 9.1 9.1 0 0 1-6.39-2.63 9.3 9.3 0 0 1-2.755-6.395" clipRule="evenodd" /></svg>;

export function MantineIconLogo({
  title = "Mantine",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MantineIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MantineIconLogo;
