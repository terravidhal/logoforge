/**
 * Effect logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/effect) · Artwork: official-site (MIT).
 * Effect is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const EffectIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 180 180" {...props}><path fill="#18181a" d="M0 0h180v180H0z" /><path fill="#fff" fillRule="evenodd" d="M159.997 61.267c.061 1.949-.748 3.683-2.589 4.707l-18.167 10.102 16.501 9.28a5.27 5.27 0 0 1 2.698 5c.144 2.035-.636 3.866-2.518 4.926l-62.48 34.957c-1.303.733-2.762 1.054-4.1.686a7.3 7.3 0 0 1-1.71-.686l-62.374-35.08a5.27 5.27 0 0 1-2.697-5.002c-.144-2.035.635-3.862 2.517-4.922l16.683-9.382L23.775 65.85a5.5 5.5 0 0 1-1.386-1.094 4.2 4.2 0 0 1-.836-1.127 10 10 0 0 1-.143-.402l-.096-.244-.067-.196a5 5 0 0 1-.085-.298l-.043-.18a5.2 5.2 0 0 1-.116-1.274c-.06-1.949.748-3.683 2.59-4.707l63.792-35.474a7.6 7.6 0 0 1 1.957-.71c.853-.164 1.502-.221 2.316 0 .62.17 1.193.51 1.776.834l63.791 35.473q.142.08.279.168.129.081.251.167.113.081.221.167.346.274.637.593.225.217.414.458.244.312.42.668.076.2.143.4c.29.692.431 1.44.407 2.194M37.84 90.16l52.66 30.226 52.66-30.03-14.565-8.36-35.2 19.388c-1.332.741-2.316 1.158-3.764.868-.627-.102-1.444-.545-2.027-.868L52.48 81.812z" clipRule="evenodd" /><path fill="#fff" d="M25.554 118.558c1.434-2.413 4.606-3.228 7.085-1.85L90.5 149.546l58.032-32.72c2.479-1.38 5.971-.405 7.085 1.85 1.053 2.758.56 5.512-1.926 6.894l-60.295 33.449c-1.258.7-2.471 1.219-3.765.868a11 11 0 0 1-.868-.289 15 15 0 0 1-1.159-.579l-60.122-33.565c-2.489-1.384-3.366-4.47-1.928-6.896" /></svg>;

export function EffectIconLogo({
  title = "Effect",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <EffectIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default EffectIconLogo;
