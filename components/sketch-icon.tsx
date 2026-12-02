/**
 * Sketch logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/sketch) · Artwork: official-site (trademark).
 * Sketch is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const SketchIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" {...props}><defs><path id="sketch-official-icon-a-official-icon" d="M0 0h512v512H0Z" /></defs><g fill="none" fillRule="evenodd"><use xlinkHref="#sketch-official-icon-a-official-icon" fill="#fff" /><path fill="#000" d="m258.223 103.127 87.49 10.075a17.2 17.2 0 0 1 11.92 6.713l63.525 85.177c3.978 5.231 3.759 12.558-.526 17.537l-154.21 181.578c-4.988 5.796-13.696 6.423-19.452 1.401a14 14 0 0 1-1.391-1.401L91.368 222.629c-4.285-4.98-4.504-12.306-.526-17.537l63.524-85.177a17.2 17.2 0 0 1 11.921-6.713l87.855-10.113c1.405-.145 2.755-.098 4.081.038m20.958 23.528c-1.94-1.897-4.631.737-3.073 2.698l44.758 59.852c2.508 3.209.235 8.252-4.086 8.252H195.509c-4.321 0-6.594-5.043-4.086-8.252l44.758-59.852c1.558-1.961-1.133-4.595-3.074-2.698l-61.742 65.262c-2.967 3.085-8.56.977-8.496-3.483l-.397-43.246c-.024-2.51-3.4-2.819-3.988-.361l-10.222 51.081c-.815 3.395-3.564 6.15-7.351 7.037l-30.29 8.486c-2.385.567-2.034 4.062.37 4.075h29.673c5.175 0 8.327 3.632 9.376 5.48l.133.245 77.749 136.678c1.606 2.752 6.035.63 4.602-2.386L171.756 225.78c-2.326-4.806 1.324-10.283 6.388-10.283l60.62.008h17.38l17.38-.005 60.62-.003c5.065 0 8.715 5.477 6.39 10.283l-60.769 129.744c-1.433 3.017 2.995 5.138 4.602 2.386l77.749-136.678.133-.245c1.049-1.848 4.2-5.48 9.376-5.48h29.672c2.405-.013 2.755-3.508.371-4.075l-30.29-8.486c-3.787-.887-6.536-3.642-7.351-7.037l-10.222-51.081c-.6-2.512-4.116-2.133-3.985.531l-.4 43.076c.063 4.46-5.53 6.568-8.496 3.483Z" /></g></svg>;

export function SketchIconLogo({
  title = "Sketch",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <SketchIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default SketchIconLogo;
