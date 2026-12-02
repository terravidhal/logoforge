/**
 * NuGet logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nuget) · Artwork: official-github (trademark).
 * NuGet is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NugetIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" {...props}><defs><path id="nuget-official-icon-a-official-icon" d="M0 46.021V3.701h84.652v84.64H0z" /></defs><g fill="none" fillRule="evenodd" transform="translate(0 6)"><path fill="#004880" d="M374.425 454.857c-46.75 0-84.652-37.907-84.652-84.66 0-46.733 37.903-84.661 84.652-84.661s84.652 37.928 84.652 84.66c0 46.754-37.903 84.661-84.652 84.661m-168.86-194.042c-29.226 0-52.908-23.705-52.908-52.913 0-29.23 23.682-52.913 52.908-52.913s52.908 23.684 52.908 52.913c0 29.208-23.682 52.913-52.908 52.913M378.171 95.642H236.886c-71.996 0-130.406 58.416-130.406 130.44V367.36c0 72.046 58.41 130.42 130.406 130.42h141.285c72.039 0 130.406-58.374 130.406-130.42V226.083c0-72.025-58.367-130.441-130.406-130.441" /><mask id="nuget-official-icon-b-official-icon" fill="#fff"><use xlinkHref="#nuget-official-icon-a-official-icon" /></mask><path fill="#004880" d="M84.652 46.012c0 23.387-18.962 42.33-42.326 42.33C18.941 88.342 0 69.399 0 46.012c0-23.367 18.94-42.33 42.326-42.33 23.364 0 42.326 18.963 42.326 42.33" mask="url(#nuget-official-icon-b-official-icon)" /></g></svg>;

export function NugetIconLogo({
  title = "NuGet",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NugetIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NugetIconLogo;
