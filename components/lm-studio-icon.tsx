/**
 * LM Studio logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/lm-studio) · Artwork: official-site (trademark).
 * LM Studio is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const LmStudioIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 512 512" {...props}><path fill="url(#lm-studio-official-icon-a-official-icon)" d="M0 179.2c0-62.726 0-94.089 12.207-118.047a112 112 0 0 1 48.946-48.946C85.111 0 116.474 0 179.2 0h153.6c62.726 0 94.089 0 118.047 12.207a112 112 0 0 1 48.946 48.946C512 85.111 512 116.474 512 179.2v153.6c0 62.726 0 94.089-12.207 118.047a112 112 0 0 1-48.946 48.946C426.889 512 395.526 512 332.8 512H179.2c-62.726 0-94.089 0-118.047-12.207a112 112 0 0 1-48.946-48.946C0 426.889 0 395.526 0 332.8z" /><rect width={224} height={44} x={128} y={84} fill="#fff" opacity={0.25} rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={64} y={84} fill="#fff" rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={224} y={144} fill="#fff" opacity={0.25} rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={160} y={144} fill="#fff" rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={168} y={204} fill="#fff" opacity={0.25} rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={104} y={204} fill="#fff" rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={112} y={264} fill="#fff" opacity={0.25} rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={48} y={264} fill="#fff" rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={176} y={324} fill="#fff" opacity={0.25} rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={224} height={44} x={112} y={324} fill="#fff" rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={152} height={44} x={304} y={384} fill="#fff" opacity={0.25} rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><rect width={152} height={44} x={240} y={384} fill="#fff" rx={22} style={{
    fill: "#fff",
    fillOpacity: 1
  }} /><defs><linearGradient id="lm-studio-official-icon-a-official-icon" x1={-219.792} x2={239.06} y1={229.426} y2={702.601} gradientUnits="userSpaceOnUse"><stop stopColor="#6e7ef3" style={{
        stopColor: "#6e7ef3",
        stopColor: "color(display-p3 .4303 .4946 .9515)",
        stopOpacity: 1
      }} /><stop offset={1} stopColor="#4f13be" style={{
        stopColor: "#4f13be",
        stopColor: "color(display-p3 .3079 .0763 .747)",
        stopOpacity: 1
      }} /></linearGradient></defs></svg>;

export function LmStudioIconLogo({
  title = "LM Studio",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <LmStudioIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default LmStudioIconLogo;
