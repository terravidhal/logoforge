/**
 * MetaMask logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/metamask) · Artwork: official-github (other).
 * MetaMask is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MetamaskIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 35 33" {...props}><g strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.25}><path fill="#e17726" stroke="#e17726" d="m32.958 1-13.134 9.718 2.442-5.727z" /><g fill="#e27625" stroke="#e27625"><path d="m2.663 1 13.017 9.809-2.325-5.818zM28.23 23.534l-3.495 5.338 7.483 2.06 2.143-7.282zm-26.957.116 2.13 7.282 7.47-2.06-3.481-5.339z" /><path d="M10.47 14.515 8.393 17.65l7.405.337-.247-7.97zm14.68 0-5.157-4.587-.169 8.06 7.405-.337zM10.873 28.872l4.482-2.164-3.858-3.006zm9.393-2.164 4.469 2.164-.61-5.17z" /></g><path fill="#d5bfb2" stroke="#d5bfb2" d="m24.735 28.872-4.47-2.164.365 2.903-.04 1.23zm-13.862 0 4.157 1.97-.026-1.231.351-2.903z" /><path fill="#233447" stroke="#233447" d="m15.108 21.784-3.715-1.088 2.624-1.205zm5.405 0 1.09-2.293 2.638 1.205z" /><path fill="#cc6228" stroke="#cc6228" d="m10.873 28.872.65-5.338-4.131.116zm13.225-5.338.637 5.338 3.494-5.222zm3.132-5.884-7.406.338.689 3.796 1.09-2.293 2.638 1.205zm-15.837 3.046 2.624-1.205 1.091 2.293.689-3.796-7.405-.337z" /><path fill="#e27525" stroke="#e27525" d="m8.392 17.65 3.105 6.052-.104-3.006zm15.849 3.046-.117 3.006 3.105-6.051zm-8.444-2.708-.689 3.796.87 4.484.196-5.91zm4.027 0-.364 2.358.182 5.922.87-4.484z" /><path fill="#f5841f" stroke="#f5841f" d="m20.513 21.784-.87 4.484.623.44 3.858-3.006.117-3.006zm-9.12-1.088.104 3.006 3.858 3.006.624-.44-.87-4.484z" /><path fill="#c0ac9d" stroke="#c0ac9d" d="m20.59 30.842.04-1.231-.338-.285h-4.963l-.325.285.026 1.23-4.157-1.969 1.455 1.192 2.95 2.035h5.053l2.962-2.035 1.442-1.192z" /><path fill="#161616" stroke="#161616" d="m20.266 26.708-.624-.44H15.98l-.624.44-.35 2.903.324-.285h4.963l.338.285z" /><path fill="#763e1a" stroke="#763e1a" d="M33.517 11.353 34.62 5.99 32.958 1l-12.692 9.394 4.885 4.12 6.898 2.01 1.52-1.776-.663-.48 1.053-.958-.806-.622 1.052-.804zM1 5.989l1.117 5.364-.714.532 1.065.803-.805.622 1.052.959-.663.48 1.52 1.774 6.899-2.008 4.884-4.12L2.663 1z" /><path fill="#f5841f" stroke="#f5841f" d="m32.049 16.523-6.898-2.008 2.078 3.136-3.105 6.051 4.106-.052h6.131zM10.47 14.515l-6.898 2.008-2.3 7.127h6.12l4.105.052-3.105-6.051zm9.354 3.473.442-7.594 2-5.403h-8.911l2 5.403.442 7.594.169 2.384.013 5.896h3.663l.013-5.896z" /></g></svg>;

export function MetamaskIconLogo({
  title = "MetaMask",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MetamaskIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MetamaskIconLogo;
