/**
 * Storybook logo — Icon · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/storybook) · Artwork: official-github (MIT).
 * Storybook is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const StorybookIconMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 52 64" {...props}><defs><path id="storybook-official-icon-mono-a-official-icon-mono" d="M1.943 57.13.003 5.956c-.065-1.69 1.245-3.123 2.95-3.228l43.98-2.72c1.736-.108 3.231 1.198 3.34 2.916q.006.098.006.194v55.766c0 1.721-1.41 3.117-3.15 3.117q-.07 0-.14-.003l-42.04-1.869c-1.638-.073-2.945-1.376-3.006-2.997" /></defs><g fill="none" fillRule="evenodd" transform="translate(1 1)"><path fill="#333" fillRule="nonzero" d="M50.273 2.923q.006.098.006.194v55.766c0 1.721-1.41 3.117-3.15 3.117q-.07 0-.14-.003l-42.04-1.869c-1.638-.073-2.945-1.376-3.006-2.997L.003 5.955c-.065-1.69 1.245-3.123 2.95-3.228L37.427.594l-.3 7.027a.46.46 0 0 0 .052.232l.043.068a.473.473 0 0 0 .659.09l2.757-2.07 2.33 1.815a.47.47 0 0 0 .307.1.467.467 0 0 0 .453-.481L43.467.22l3.466-.214c1.736-.107 3.231 1.199 3.34 2.917" /><mask id="storybook-official-icon-mono-b-official-icon-mono" fill="#fff"><use xlinkHref="#storybook-official-icon-mono-a-official-icon-mono" /></mask><path fill="#fff" fillRule="nonzero" d="M29.403 23.369c0 1.212 8.254.631 9.362-.22 0-8.26-4.478-12.6-12.676-12.6-8.2 0-12.793 4.408-12.793 11.02 0 11.513 15.7 11.734 15.7 18.014 0 1.763-.872 2.81-2.791 2.81-2.5 0-3.489-1.264-3.373-5.561 0-.932-9.536-1.223-9.827 0-.74 10.413 5.815 13.417 13.316 13.417 7.269 0 12.967-3.835 12.967-10.776 0-12.34-15.932-12.01-15.932-18.125 0-2.48 1.86-2.81 2.965-2.81 1.163 0 3.256.203 3.082 4.83" mask="url(#storybook-official-icon-mono-b-official-icon-mono)" /><path fill="#fff" fillRule="nonzero" d="m37.127 7.62.3-7.028 6.04-.374.26 7.157a.467.467 0 0 1-.452.48.47.47 0 0 1-.308-.099L40.638 5.94l-2.757 2.07a.473.473 0 0 1-.659-.089.46.46 0 0 1-.095-.3" mask="url(#storybook-official-icon-mono-b-official-icon-mono)" /></g></svg>;

export function StorybookIconMonoLogo({
  title = "Storybook",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <StorybookIconMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default StorybookIconMonoLogo;
