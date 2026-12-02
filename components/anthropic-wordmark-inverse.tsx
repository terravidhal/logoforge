/**
 * Anthropic logo — Wordmark · inverse (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/anthropic) · Artwork: official-site (trademark).
 * Anthropic is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const AnthropicWordmarkInverseLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 590 68" {...props}><path fill="#faf9f5" d="M383.407.903c18.376 0 31.359 13.715 31.359 33.189 0 19.29-12.983 33.005-31.359 33.005-18.469 0-31.543-13.714-31.543-33.005 0-19.474 13.074-33.189 31.543-33.189m178.102 0c13.897 0 24.594 8.868 28.16 22.582h-14.537c-2.377-6.217-7.132-9.782-13.623-9.782-10.788 0-17.371 7.68-17.371 20.389 0 12.525 6.583 20.205 17.371 20.205 6.491 0 11.246-3.565 13.623-9.782h14.628c-3.566 13.622-14.263 22.582-28.251 22.582-18.468 0-31.543-13.714-31.543-33.005 0-19.474 13.075-33.189 31.543-33.189M65.874 66H51.612l-5.217-13.44H19.708L14.492 66H.229L25.738 2h14.629zm54.401-19.2V2h13.257v64H117.99L89.189 21.2V66H75.932V2h15.543zm80.914-32.457h-21.486V66h-13.714V14.343h-21.486V2h56.686zm24.685 13.166h30.172V2h13.714v64h-13.714V39.852h-30.172V66H212.16V2h13.714zM317.944 2c14.537 0 23.405 7.406 23.405 19.475 0 8.465-4.363 14.636-11.985 17.566L344.549 66h-15.177l-13.714-25.052h-15.269V66h-13.714V2zm140.89 0c14.537 0 23.407 7.68 23.407 20.389-.001 12.708-8.87 20.388-23.407 20.388h-17.553V66h-13.715V2zm68.389 64h-13.988L487.726 2h13.989zM383.407 13.703c-10.789 0-17.373 7.68-17.373 20.389.001 12.525 6.584 20.205 17.373 20.205 10.696 0 17.188-7.68 17.188-20.205 0-12.709-6.492-20.389-17.188-20.389M24.322 40.673h17.46l-8.73-22.49zM441.28 30.436h16.914c6.765 0 10.331-2.743 10.331-8.046s-3.566-8.046-10.331-8.046H441.28zm-140.892-1.83h16.914c6.766 0 10.332-2.468 10.332-7.13 0-4.663-3.566-7.132-10.332-7.132h-16.914z" /></svg>;

export function AnthropicWordmarkInverseLogo({
  title = "Anthropic",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <AnthropicWordmarkInverseLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default AnthropicWordmarkInverseLogo;
