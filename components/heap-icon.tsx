/**
 * Heap logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/heap) · Artwork: official-site (trademark).
 * Heap is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const HeapIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1500 1500" {...props}><path fill="#000" d="M498.572 381.103H347.679v737.847h150.893zM825.447 100H674.554v562.152h150.893z" /><path fill="#31d891" d="M825.447 837.848H674.554V1400h150.893zm326.873-456.745h-150.89v737.847h150.89z" /></svg>;

export function HeapIconLogo({
  title = "Heap",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <HeapIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default HeapIconLogo;
