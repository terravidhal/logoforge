/**
 * MCP logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mcp) · Artwork: official-github (MIT).
 * MCP is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const McpIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 180 180" {...props}><rect width={180} height={180} fill="#000" rx={24} /><mask id="mcp-official-icon-a-official-icon" width={166} height={166} x={7} y={7} maskUnits="userSpaceOnUse" style={{
    maskType: "luminance"
  }}><path fill="#fff" d="M173 7H7v166h166z" /></mask><g stroke="#fff" strokeLinecap="round" strokeWidth={11.067} mask="url(#mcp-official-icon-a-official-icon)"><path d="m23.6 85.253 62.602-62.602c8.644-8.644 22.658-8.644 31.301 0 8.644 8.643 8.644 22.657 0 31.3L70.225 101.23m.654-.652 46.625-46.626c8.644-8.644 22.659-8.644 31.302 0l.326.326c8.644 8.644 8.644 22.658 0 31.301l-56.618 56.619a7.377 7.377 0 0 0 0 10.433l11.626 11.626" /><path d="m101.853 38.301-46.3 46.3c-8.644 8.644-8.644 22.657 0 31.301s22.658 8.644 31.301 0l46.3-46.3" /></g></svg>;

export function McpIconLogo({
  title = "MCP",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <McpIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default McpIconLogo;
