/**
 * Node.js logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/nodejs) · Artwork: official-github (MIT).
 * Node.js is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const NodejsIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 50" {...props}><defs><linearGradient id="nodejs-official-icon-a-official-icon" x1={30.33} x2={14.9} y1={8.56} y2={44.7} gradientUnits="userSpaceOnUse"><stop stopColor="#3f8b3d" /><stop offset={0.64} stopColor="#3f873f" /><stop offset={0.93} stopColor="#3da92e" /><stop offset={1} stopColor="#3dae2b" /></linearGradient><linearGradient id="nodejs-official-icon-b-official-icon" x1={18.8} x2={68} y1={26.8} y2={0.4} gradientUnits="userSpaceOnUse"><stop offset={0.14} stopColor="#3f873f" /><stop offset={0.4} stopColor="#52a044" /><stop offset={0.71} stopColor="#64b749" /><stop offset={0.91} stopColor="#6abf4b" /></linearGradient><linearGradient id="nodejs-official-icon-d-official-icon" x1={0.25} x2={44} y1={24.5} y2={24.5} gradientUnits="userSpaceOnUse"><stop offset={0.09} stopColor="#6abf4b" /><stop offset={0.29} stopColor="#64b749" /><stop offset={0.6} stopColor="#52a044" /><stop offset={0.86} stopColor="#3f873f" /></linearGradient><clipPath id="nodejs-official-icon-c-official-icon"><path d="M22.873.417a2.36 2.36 0 0 0-2.348 0L1.151 11.669C.414 12.086 0 12.873 0 13.707v22.551c0 .834.46 1.621 1.15 2.038l19.375 11.253a2.36 2.36 0 0 0 2.348 0l19.374-11.253c.737-.417 1.15-1.204 1.15-2.038V13.707c0-.834-.46-1.62-1.15-2.038z" /></clipPath></defs><path fill="url(#nodejs-official-icon-a-official-icon)" d="M22.873.417a2.36 2.36 0 0 0-2.348 0L1.151 11.669C.414 12.086 0 12.873 0 13.707v22.551c0 .834.46 1.621 1.15 2.038l19.375 11.253a2.36 2.36 0 0 0 2.348 0l19.374-11.253c.737-.417 1.15-1.204 1.15-2.038V13.707c0-.834-.46-1.62-1.15-2.038z" /><path fill="url(#nodejs-official-icon-b-official-icon)" d="m21.699-1.047 21.506 12.995L21.7 51.073.153 38.055z" clipPath="url(#nodejs-official-icon-c-official-icon)" /><path fill="url(#nodejs-official-icon-d-official-icon)" d="M21.699-1.047.153 11.948l21.546 39.125 21.506-13.018z" clipPath="url(#nodejs-official-icon-c-official-icon)" /></svg>;

export function NodejsIconLogo({
  title = "Node.js",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <NodejsIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default NodejsIconLogo;
