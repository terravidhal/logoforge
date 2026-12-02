/**
 * Fabbo logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/fabbo) · Artwork: official-site (trademark).
 * Fabbo is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const FabboIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" {...props}><defs><linearGradient id="fabbo-official-icon-b-official-icon" x1={0.2} x2={0.8} y1={0} y2={1}><stop offset="0%" stopColor="#f5b84c" /><stop offset="50%" stopColor="#e8962e" /><stop offset="100%" stopColor="#d4820e" /></linearGradient><filter id="fabbo-official-icon-a-official-icon" width="124%" height="124%" x="-12%" y="-12%"><feGaussianBlur in="SourceAlpha" result="blur" stdDeviation={8} /><feFlood floodColor="#e8962e" floodOpacity={0.12} result="color" /><feComposite in="color" in2="blur" operator="in" result="glow" /><feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs><rect width={512} height={512} fill="#0c0f1a" rx={80} ry={80} /><path fill="none" stroke="#e8962e" strokeLinecap="round" strokeLinejoin="round" strokeWidth={7} d="M68 138V88q0-20 20-20h50m236 0h50q20 0 20 20v50M68 374v50q0 20 20 20h50" /><path fill="none" stroke="#2dd4bf" strokeLinecap="round" strokeLinejoin="round" strokeWidth={7} d="M374 444h50q20 0 20-20v-50" /><g filter="url(#fabbo-official-icon-a-official-icon)"><path fill="url(#fabbo-official-icon-b-official-icon)" d="M174 120h176q8 0 8 8v36q0 8-8 8H234v56h84q8 0 8 8v32q0 8-8 8h-84v108q0 8-8 8h-44q-8 0-8-8V128q0-8 8-8Z" /></g></svg>;

export function FabboIconLogo({
  title = "Fabbo",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <FabboIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default FabboIconLogo;
