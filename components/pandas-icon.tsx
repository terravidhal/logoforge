/**
 * pandas logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/pandas) · Artwork: official-github (other).
 * pandas is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PandasIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 210.21 280.43" {...props}><path d="M74.51 43.03H98.6v50.02H74.51zm0 102.75H98.6v50.02H74.51z" style={{
    fill: "#130754"
  }} /><path d="M74.51 107.65H98.6v23.6H74.51z" style={{
    fill: "#ffca00",
    fillOpacity: 1
  }} /><path d="M35.81 84.15H59.9v166.27H35.81zm76.6 102.9h24.09v50.02h-24.09zm0-102.84h24.09v50.02h-24.09z" style={{
    fill: "#130754"
  }} /><path d="M112.41 148.84h24.09v23.6h-24.09z" style={{
    fill: "#e70488"
  }} /><path d="M150.3 30h24.09v166.27H150.3z" style={{
    fill: "#130754"
  }} /></svg>;

export function PandasIconLogo({
  title = "pandas",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PandasIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PandasIconLogo;
