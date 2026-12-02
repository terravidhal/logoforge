/**
 * Perplexity logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/perplexity) · Artwork: official-site (trademark).
 * Perplexity is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const PerplexityIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 270 270" {...props}><path d="M18.5.9C9.9 3 2.7 10.2 1 18.4.3 21.9 0 59.9.2 138 .5 265.6 0 256 7.5 263.3c2 2 5.4 4.2 7.4 4.9 5.3 1.9 234.9 1.9 240.2 0 2-.7 5.4-2.9 7.4-4.9 7.5-7.3 7 2.3 7.3-125.3.2-81.7-.1-116.1-.9-120-.9-4.6-1.9-6.3-6.4-10.6-4.2-4.1-6.3-5.4-10.4-6.3C246.2-.2 23.7-.3 18.5.9m78.6 54.7 31.4 25.5.3-25.5.2-25.6h12l.2 25.5.3 25.6L173 55.4l31.5-25.7.3 29.2.2 29.1h27v90h-27l-.2 29.6-.3 29.5-31.2-27.5c-17.2-15.2-31.5-27.6-31.8-27.6s-.5 13.3-.5 29.5V241h-12v-29.5c0-16.2-.2-29.5-.5-29.5s-14.6 12.4-31.8 27.6l-31.2 27.6-.3-29.6L65 178H38V88h27V59c0-16 .2-29 .4-29s14.5 11.5 31.7 25.6" /><path fill="#fff" d="m97.1 55.6 31.4 25.5.3-25.5.2-25.6h12l.2 25.5.3 25.6L173 55.4l31.5-25.7.3 29.2.2 29.1h27v90h-27l-.2 29.6-.3 29.5-31.2-27.5c-17.2-15.2-31.5-27.6-31.8-27.6s-.5 13.3-.5 29.5V241h-12v-29.5c0-16.2-.2-29.5-.5-29.5s-14.6 12.4-31.8 27.6l-31.2 27.6-.3-29.6L65 178H38V88h27V59c0-16 .2-29 .4-29s14.5 11.5 31.7 25.6" /><path d="M78 71.9V88h43.1l-20.3-15.1c-11.2-8.4-20.9-15.6-21.5-16.2-1-.7-1.3 2.4-1.3 15.2m92.6-.1-21 15.7 20.9.3c11.4.1 21 .1 21.2-.1s.2-7.4.1-16l-.3-15.6zM51 133v33h14v-17.6l3.8-3.5c2-2 14.6-12.7 28-23.9 13.3-11.1 24.2-20.4 24.2-20.6s-15.7-.4-35-.4H51zm98-32.6c0 .2 12.6 10.2 28 22.3l28 21.8V166h14v-66h-35c-19.2 0-35 .2-35 .4m-46.2 30.4-24.7 21.7v28.3c-.1 23.3.1 28.2 1.2 27.5.8-.4 12.2-10.4 25.5-22.2l24.2-21.4v-27.8c0-15.4-.3-27.9-.7-27.9-.5 0-11.9 9.8-25.5 21.8m38.2 6v27.9l24.2 21.4c13.3 11.8 24.7 21.8 25.5 22.2 1.1.7 1.3-4.2 1.2-27.5v-28.3L167.4 131c-13.5-11.8-24.9-21.7-25.4-21.8-.6-.2-1 10.1-1 27.6" /></svg>;

export function PerplexityIconLogo({
  title = "Perplexity",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <PerplexityIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default PerplexityIconLogo;
