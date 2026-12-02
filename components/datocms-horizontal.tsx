/**
 * DatoCMS logo — Lockup horizontal (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/datocms) · Artwork: official-site (trademark).
 * DatoCMS is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DatocmsHorizontalLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 386 173" {...props}><defs><radialGradient id="datocms-official-lockup-horizontal-a-official-lockup-horizontal" cx="50.831%" cy="50%" r="100%" fx="50.831%" fy="50%" gradientTransform="matrix(0 1 -.46632 0 .741 -.008)"><stop offset="0%" stopColor="#fff" /><stop offset="100%" stopColor="#f2f2f2" /></radialGradient><linearGradient id="datocms-official-lockup-horizontal-b-official-lockup-horizontal" x1="0%" x2="100%" y1="50%" y2="50%"><stop offset="0%" stopColor="#ff593d" /><stop offset="100%" stopColor="#ff7751" /></linearGradient></defs><g fill="none" fillRule="evenodd"><path fill="url(#datocms-official-lockup-horizontal-a-official-lockup-horizontal)" d="M0-4h386v180H0z" /><g fillRule="nonzero"><path fill="url(#datocms-official-lockup-horizontal-b-official-lockup-horizontal)" d="M31.986.688H0v64.527h31.986c15.997 0 31.985-14.446 31.985-32.259S47.983.688 31.986.688m0 46.924c-8.079-.003-14.626-6.57-14.622-14.667s6.555-14.658 14.633-14.655c8.079.003 14.625 6.57 14.622 14.666.001 8.094-6.546 14.655-14.621 14.656z" transform="translate(87 54)" /><path fill="#ff7751" d="M183.788 54.7c9.627 0 14.565 5.849 14.565 13.898v7.2c0 8.048-4.938 13.897-14.565 13.897h-15.263V54.7zm5.986 13.851c0-4.449-2.344-6.799-7.532-6.799h-5.188v20.894h5.188c5.188 0 7.532-2.35 7.532-6.8zm35.154 14.648h-12.62l-1.945 6.5h-8.58l12.47-35h8.78l12.47 34.996h-8.58zm-10.525-6.9h8.43l-4.19-13.847zm48.227-21.6v7.252h-9.43v27.744h-8.578V61.95h-9.43V54.7zm20.767 35.696c-10.574 0-16.011-6.8-16.011-15.948v-4.5c0-9.148 5.437-15.947 16.011-15.947 10.575 0 16.016 6.799 16.016 15.948v4.499c-.003 9.149-5.44 15.948-16.016 15.948m0-29.247c-4.987 0-7.432 3.35-7.432 8.35v5.399c0 5 2.445 8.35 7.432 8.35 4.988 0 7.433-3.35 7.433-8.35v-5.4c0-4.998-2.444-8.349-7.433-8.349M176.175 115.31a3.915 3.915 0 0 0 4.228-3.967h4.84c-.06 4.516-3.378 8.3-9.01 8.3-6.576 0-9.742-4.15-9.742-9.703v-2.807c0-5.553 3.166-9.702 9.741-9.702 5.633 0 8.95 3.783 9.011 8.298h-4.84a3.917 3.917 0 0 0-4.228-3.966c-3.166 0-4.445 2.105-4.445 5.126v3.295c0 3.02 1.283 5.126 4.445 5.126M206.3 97.857h4.81v21.358h-5.022v-11.288l-3.35 6.528H198.6l-3.318-6.528v11.288h-5.023V97.857h4.81l5.6 11.625zm18.508 21.786c-5.115 0-8.554-2.444-8.554-6.743v-.58h5.022v.428c0 1.8 1.157 2.898 3.562 2.898 2.162 0 3.592-.884 3.592-2.532a1.75 1.75 0 0 0-1.463-1.891l-5.327-1.343c-3.319-.824-5.024-2.288-5.024-5.766 0-4.242 3.014-6.682 8.067-6.682 4.78 0 7.824 2.593 7.824 6.498v.52h-4.838v-.367c0-1.434-.791-2.624-2.983-2.624-1.827 0-2.983.64-2.983 2.166-.07.85.528 1.61 1.37 1.74l5.661 1.525c3.41.915 4.78 2.807 4.78 5.766 0 4.271-3.775 6.987-8.706 6.987" /></g></g></svg>;

export function DatocmsHorizontalLogo({
  title = "DatoCMS",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DatocmsHorizontalLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DatocmsHorizontalLogo;
