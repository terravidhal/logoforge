/**
 * Logstash logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/logstash) · Artwork: official-github (trademark).
 * Logstash is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LogstashIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" {...props}><path fill="#3ebeb0" d="M19 32h11V20H19z" /><path fill="#fec514" d="M4 0H3v20h13v-8C16 5.373 10.627 0 4 0" /><path d="M3 20c0 6.627 5.373 12 12 12h1V20z" className="logstash-official-icon-euiIcon__fillNegative" /></svg>;

export function LogstashIconLogo({
  title = "Logstash",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LogstashIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LogstashIconLogo;
