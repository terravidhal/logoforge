/**
 * Preact logo — Lockup horizontal · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/preact) · Artwork: official-site (trademark).
 * Preact is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PreactHorizontalDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="-256 -256 1900 512" {...props}><path fill="#fff" d="m0-256 221.703 128v256L0 256l-221.703-128v-256z" /><ellipse fill="none" stroke="#673ab8" strokeWidth={16} rx={75} ry={196} transform="rotate(52.5)" /><ellipse fill="none" stroke="#673ab8" strokeWidth={16} rx={75} ry={196} transform="rotate(-52.5)" /><circle r={34} fill="#673ab8" /><text x={250} y={128} fill="#fff" fontFamily="Helvetica Neue,helvetica,arial" fontSize={350} fontWeight={300}>{"PREACT"}</text></svg>;

export function PreactHorizontalDarkLogo({
  title = "Preact",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PreactHorizontalDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PreactHorizontalDarkLogo;
