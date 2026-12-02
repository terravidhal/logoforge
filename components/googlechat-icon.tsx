/**
 * Google Chat logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/googlechat) · Artwork: official-site (trademark).
 * Google Chat is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const GooglechatIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 192 192" {...props}><rect width={160} height={96} x={16} y={28} fill="#00af57" rx={48} /><path fill="#0ebc5f" d="M133 48c28.167 0 51 22.834 51 51 0 28.167-22.833 51-51 51H96.624l-34.857 23.064c-3.86 2.544-5.789 3.816-7.372 3.92a6 6 0 0 1-5.612-3.022C48 172.583 48 170.271 48 165.649V148.81C25.121 143.78 8 123.39 8 99c0-28.166 22.834-51 51-51z" /><mask id="googlechat-official-icon-a-official-icon" width={176} height={129} x={8} y={48} maskUnits="userSpaceOnUse" style={{
    maskType: "alpha"
  }}><path fill="#0ebc5f" d="M133 48c28.167 0 51 22.834 51 51 0 28.167-22.833 51-51 51H96.722l-39.428 25.896c-3.99 2.62-9.294-.242-9.294-5.015V148.81C25.121 143.78 8 123.39 8 99c0-28.166 22.834-51 51-51z" /></mask><g mask="url(#googlechat-official-icon-a-official-icon)"><rect width={160} height={96} x={16} y={28} fill="#0ebc5f" rx={48} /><rect width={160} height={96} x={16} y={28} fill="url(#googlechat-official-icon-b-official-icon)" rx={48} /><path stroke="#fff" strokeLinecap="round" strokeWidth={12} d="M62 94s8.84 18 34 18 34-17.182 34-17.182" /></g><defs><linearGradient id="googlechat-official-icon-b-official-icon" x1={96} x2={96} y1={28} y2={124} gradientUnits="userSpaceOnUse"><stop offset={0.09} stopColor="#94d4ff" /><stop offset={0.28} stopColor="#78c9ff" /><stop offset={0.88} stopColor="#01ae58" stopOpacity={0} /></linearGradient></defs></svg>;

export function GooglechatIconLogo({
  title = "Google Chat",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <GooglechatIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default GooglechatIconLogo;
