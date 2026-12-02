/**
 * Qwik logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/qwik) · Artwork: official-site (MIT).
 * Qwik is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const QwikIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 500 500" {...props}><g clipPath="url(#qwik-official-icon-a-official-icon)"><circle cx={250} cy={250} r={250} fill="#fff" /><path fill="#18b6f6" d="m367.865 418.452-61.166-61.181-.934.134v-.671L175.687 227.529l32.052-31.127-18.831-108.677-89.345 111.36c-15.225 15.43-18.03 40.519-7.078 59.035l55.824 93.113c8.547 14.356 24.039 22.943 40.733 22.809l27.645-.269z" /><path fill="#ac7ef4" d="m401.247 196.938-12.286-22.809-6.411-11.672-2.537-4.562-.267.268-33.655-58.632a47.07 47.07 0 0 0-41.267-23.748l-29.515.805-88.009.269c-16.694.134-31.919 8.99-40.332 23.345L93.414 207.001 189.17 87.456l125.537 138.731-22.303 22.674 13.355 108.543.133-.268v.268h-.267l.267.268 10.417 10.197 50.616 49.777c2.137 2.012 5.609-.403 4.14-2.952l-31.251-61.852 54.489-101.297 1.736-2.013c.668-.805 1.335-1.61 1.87-2.415 10.683-14.624 12.153-34.213 3.338-50.179" /><path fill="#fff" d="M315.106 225.651 189.168 87.591l17.896 108.14-32.052 31.261L305.49 357.27l-11.752-108.14z" /></g><defs><clipPath id="qwik-official-icon-a-official-icon"><path fill="#fff" d="M0 0h500v500H0z" /></clipPath></defs></svg>;

export function QwikIconLogo({
  title = "Qwik",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <QwikIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default QwikIconLogo;
