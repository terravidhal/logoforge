/**
 * xAI logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/xai) · Artwork: official-site (trademark).
 * xAI is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const XaiWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1294 158" {...props}><path fill="#000" fillRule="evenodd" d="M331.026 83.605c0-16.32-13.709-25.508-35.56-25.508H188.967v99.564h30.029v-38.19h78.362c21.869 0 33.668-7.584 33.668-24.931zm-112.03 17.636h72.85c11.799 0 13.114-3.945 13.114-11.078v-3.91c0-7.007-1.747-10.79-14.573-10.79h-71.211z" clipRule="evenodd" /><path fill="#000" d="M495.676 157.644h-35.795l-15.888-21.797h-92.611l15.906-16.987h64.347l-30.966-42.514 18.284-22.482zM115.163 58.097c16.609 0 26.085 8.16 29.003 17.366H33.091V96.88h86.143c17.33 1.01 27.832 8.431 27.832 22.428v15.889c0 15.456-9.169 22.445-27.543 22.445H31.632c-16.754 0-26.373-6.269-29.148-18.699h117.507v-22.769H32.658c-16.176.09-27.111-7.35-27.111-20.464V79.966c0-15.024 10.628-21.87 29.147-21.87zm520.61-.018c16.032 0 27.399 5.548 30.318 17.366H553.394v63.499h112.697c-3.207 13.169-10.07 18.699-29.454 18.699h-85.261c-14.717 0-28.57-5.981-28.57-21.869V79.948c0-15.888 13.853-21.87 28.57-21.87zm162.864 50.508h-60.6v30.354h103.888v18.699h-134.44V91.528h91.152zm44.711-33.124H707.485V58.097h135.863zM1291.42.485c-47.51 3.873-234.23 27.021-363.693 157.173h-48.044l5.368-5.35C912.145 126.134 1032.03 15.203 1291.42.341z" /><path fill="#000" d="M1128.81 157.658h-37.65l-74.2-54.007a514 514 0 0 1 20.62-12.295zm-60.18.001h-37.64l-11.42-8.305h-63.743a442 442 0 0 1 13.622-11.609h34.151l-17.674-12.854a477 477 0 0 1 19.134-13.514zM931.635 58.074l29.025 21.093a518 518 0 0 0-20.295 12.582l-46.336-33.693z" /></svg>;

export function XaiWordmarkLogo({
  title = "xAI",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <XaiWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default XaiWordmarkLogo;
