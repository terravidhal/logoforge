/**
 * DatoCMS logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/datocms) · Artwork: official-site (trademark).
 * DatoCMS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DatocmsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 147 147" {...props}><defs><radialGradient id="datocms-official-icon-a-official-icon" cx="50.831%" cy="50%" r="48.895%" fx="50.831%" fy="50%" gradientTransform="matrix(.00535 .99993 -.46629 .01146 .739 -.014)"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor="#f2f2f2" /></radialGradient><linearGradient id="datocms-official-icon-b-official-icon" x1="0%" x2="100%" y1="50%" y2="50%"><stop offset="0%" stopColor="#ff593d" /><stop offset="100%" stopColor="#ff7751" /></linearGradient></defs><g fill="none" fillRule="evenodd"><path fill="url(#datocms-official-icon-a-official-icon)" d="M-120-16h386v180h-386z" /><path fill="url(#datocms-official-icon-b-official-icon)" fillRule="nonzero" d="M44.5.114H.398v88.772h44.104c22.057 0 44.102-19.873 44.102-44.38C88.603 20 66.558.114 44.5.114m0 64.555c-11.139-.004-20.165-9.038-20.16-20.178.003-11.139 9.037-20.165 20.177-20.161 11.138.004 20.165 9.037 20.161 20.176.001 11.135-9.025 20.162-20.16 20.162z" transform="translate(29 29)" /></g></svg>;

export function DatocmsIconLogo({
  title = "DatoCMS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DatocmsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DatocmsIconLogo;
