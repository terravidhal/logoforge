/**
 * Visual Studio logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/visual-studio) · Artwork: official-site (trademark).
 * Visual Studio is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const VisualStudioIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 70 70" {...props}><path d="M0 0h70v70H0z" style={{
    opacity: 0.7,
    fill: "none"
  }} /><path d="M17.789 49.714a2.1 2.1 0 0 1-2.177.344l-3.818-1.591a2.1 2.1 0 0 1-1.294-1.94V24.104a2.1 2.1 0 0 1 1.294-1.94l3.818-1.591a2.1 2.1 0 0 1 2.177.344l.857.735c-.77-.55-1.839 0-1.839.947v25.434a1.163 1.163 0 0 0 1.839.946z" style={{
    fill: "#52218a"
  }} /><path d="M11.794 48.467a2.1 2.1 0 0 1-1.294-1.94v-.175c0 1.112 1.369 1.639 2.115.814l32.57-36.025a3.14 3.14 0 0 1 3.585-.609l10.395 5.005a3.15 3.15 0 0 1 1.785 2.841v.121c0-1.679-1.952-2.603-3.251-1.539L18.646 48.979l-.857.735a2.1 2.1 0 0 1-2.177.344z" style={{
    fill: "#6c33af"
  }} /><path d="M11.794 22.164a2.1 2.1 0 0 0-1.294 1.94v.175c0-1.111 1.369-1.639 2.115-.814l32.57 36.024a3.14 3.14 0 0 0 3.585.609l10.395-5.005a3.15 3.15 0 0 0 1.785-2.841v-.121c0 1.68-1.952 2.604-3.251 1.539L18.646 21.652l-.857-.735a2.1 2.1 0 0 0-2.177-.344z" style={{
    fill: "#854cc7"
  }} /><path d="M48.771 60.1a3.14 3.14 0 0 1-3.586-.61c1.164 1.164 3.153.34 3.153-1.306V12.447c0-1.646-1.989-2.47-3.153-1.306a3.14 3.14 0 0 1 3.586-.61l10.393 4.998a3.15 3.15 0 0 1 1.786 2.842v33.89a3.15 3.15 0 0 1-1.787 2.842z" style={{
    fill: "#b179f1"
  }} /><g style={{
    opacity: 0.25
  }}><linearGradient id="visual-studio-official-icon-a-official-icon" x1={35.726} x2={35.726} y1={154.22} y2={204.411} gradientTransform="translate(0 -144)" gradientUnits="userSpaceOnUse"><stop offset={0} style={{
        stopColor: "#fff"
      }} /><stop offset={1} style={{
        stopColor: "#fff",
        stopOpacity: 0
      }} /></linearGradient><path d="M46.704 60.331a3.14 3.14 0 0 0 2.067-.231l10.393-4.998a3.15 3.15 0 0 0 1.787-2.842V18.37a3.15 3.15 0 0 0-1.787-2.842L48.77 10.531a3.14 3.14 0 0 0-3.585.611L28.43 29.673l-9.784-8.022-.857-.735a2.1 2.1 0 0 0-2.176-.344l-3.818 1.591a2.1 2.1 0 0 0-1.294 1.94v22.422q0 .08.006.158a2.1 2.1 0 0 0 1.288 1.782l3.818 1.591q.138.057.279.094a2.1 2.1 0 0 0 1.897-.438l.857-.735 9.784-8.022 16.755 18.532c.427.43.956.714 1.519.844m1.634-35.696-13.027 10.68 13.027 10.68zm-31.532 3.466 6.522 7.214-6.522 7.214z" style={{
      fillRule: "evenodd",
      clipRule: "evenodd",
      fill: "url(#visual-studio-official-icon-a-official-icon)"
    }} /></g></svg>;

export function VisualStudioIconLogo({
  title = "Visual Studio",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <VisualStudioIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default VisualStudioIconLogo;
