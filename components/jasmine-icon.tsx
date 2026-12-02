/**
 * Jasmine logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/jasmine) · Artwork: official-site (trademark).
 * Jasmine is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const JasmineIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" {...props}><g fill="#fff"><path d="M45.994 41.607h7.717l1.917-2.64V18.295h-11.55V38.97zm-4.974 9.221 2.384-7.338-1.917-2.64-19.662-6.388-3.57 10.985 19.665 6.389zm7.232 7.582-6.242-4.538-3.103 1.01-12.151 16.725 9.344 6.788L48.252 61.67zm9.445-4.538-6.243 4.536v3.262l12.152 16.725 9.345-6.788L60.797 54.88zM56.3 43.488l2.385 7.34 3.103 1.006 19.662-6.387-3.569-10.985-19.663 6.39z" /><path d="M49.856.35C22.386.35.036 22.696.036 50.162c0 27.476 22.35 49.828 49.82 49.828 27.467 0 49.813-22.352 49.813-49.828C99.67 22.696 77.323.35 49.856.35m0 10.086c21.936 0 39.726 17.783 39.726 39.726 0 21.95-17.79 39.74-39.726 39.74-21.946 0-39.733-17.79-39.733-39.74 0-21.943 17.787-39.726 39.733-39.726" /><path d="m80.028 61.234-14.946-4.857.988-3.045 14.946 4.858zM60.966 37.239l-2.59-1.882 9.236-12.715 2.59 1.881zM38.9 37.122l-9.235-12.715 2.59-1.881 9.236 12.715zM19.616 61.043 18.628 58l14.945-4.854.988 3.044zm28.538 20.88h3.2V66.207h-3.2z" /></g></svg>;

export function JasmineIconLogo({
  title = "Jasmine",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <JasmineIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default JasmineIconLogo;
