/**
 * PyTorch logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/pytorch) · Artwork: official-github (trademark).
 * PyTorch is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PytorchIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlSpace="preserve" viewBox="0 0 40.2 40.2" {...props}><path d="M26.975 12.2c-1.3-1-1.8 3.9-4.4 3.9-3 0-4-13-6.3-13-.7 0-.8-.4-7.9 21.3-2.9 9 4.4 15.8 11.8 15.8 4.6 0 12.3-3 12.3-12.6 0-7.1-3.5-13.9-5.5-15.4m-6.9 23.1c-3.7 0-6.7-3.1-6.7-7s3-7 6.7-7 6.7 3.1 6.7 7c0 3.8-3 7-6.7 7" style={{
    fill: "#f05732"
  }} /><path d="M24.075 0c-.5 0-1.8 2.5-1.8 3.6 0 1.5 1 2 1.8 2s1.8-.5 1.8-2c-.1-1.1-1.4-3.6-1.8-3.6" style={{
    fill: "#9e529f"
  }} /></svg>;

export function PytorchIconLogo({
  title = "PyTorch",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PytorchIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PytorchIconLogo;
