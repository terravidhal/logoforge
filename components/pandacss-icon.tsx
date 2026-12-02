/**
 * Panda logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/pandacss) · Artwork: official-github (MIT).
 * Panda is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PandacssIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 15 15" {...props}><path fill="#000" d="M10.76.39C9.387-.012 7.985-.066 6.556.064c-.8.085-1.568.247-2.31.532C2.643 1.21 1.44 2.276.722 3.879c-.514 1.149-.7 2.37-.72 3.623-.02 1.324.143 2.63.4 3.924.235 1.173.546 2.324.991 3.434.043.106.095.141.208.141q2.112-.004 4.223-.003h1.25q.047 0 .1-.004l.061-.003-.023-.057q-.02-.051-.04-.095l-.31-.665c-.225-.48-.45-.96-.654-1.45-.618-1.486-1.091-3.015-1.236-4.633-.063-.715-.055-1.425.14-2.12.221-.796.697-1.358 1.486-1.592a3.6 3.6 0 0 1 2.18.023c.643.213 1.062.661 1.24 1.333a3.4 3.4 0 0 1 .034 1.558c-.08.4-.24.766-.53 1.058-.518.524-1.166.645-1.861.605q-.185-.013-.374-.036l-.181-.02.003.057a.5.5 0 0 0 .01.092l.087.365c.067.294.135.588.223.876q.258.848.598 1.655c1.613-.128 3.099-.538 4.676-1.505l.067-.042c.677-.431 1.225-.99 1.604-1.711.612-1.169.731-2.418.55-3.708-.188-1.33-.773-2.448-1.78-3.324C12.445 1.046 11.637.648 10.76.39" /></svg>;

export function PandacssIconLogo({
  title = "Panda",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PandacssIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PandacssIconLogo;
