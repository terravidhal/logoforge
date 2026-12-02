/**
 * ClickHouse logo — Icon · mono (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/clickhouse) · Artwork: official-github (Apache-2.0).
 * ClickHouse is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const ClickhouseIconMonoLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 260 260" {...props}><rect width={19.5} height={175.5} x={42.25} y={42.25} fill="currentColor" rx={2} /><rect width={19.5} height={175.5} x={81.25} y={42.25} fill="currentColor" rx={2} /><rect width={19.5} height={175.5} x={120.25} y={42.25} fill="currentColor" rx={2} /><rect width={19.5} height={175.5} x={159.25} y={42.25} fill="currentColor" rx={2} /><rect width={19.5} height={39} x={198.25} y={110.5} fill="currentColor" rx={2} /></svg>;

export function ClickhouseIconMonoLogo({
  title = "ClickHouse",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <ClickhouseIconMonoLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default ClickhouseIconMonoLogo;
