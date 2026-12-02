/**
 * IBM logo — Wordmark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/ibm) · Artwork: official-site (trademark).
 * IBM is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const IbmWordmarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 21" {...props}><path d="M0 18.808h9.722v1.407H0zm0-2.687h9.722v1.408H0zm2.778-2.687h4.166v1.408H2.778zm0-2.687h4.166v1.408H2.778zm0-2.687h4.166v1.408H2.778zm0-2.686h4.166V6.78H2.778zM0 2.687h9.722v1.407H0zM0 0h9.722v1.407H0zm11.111 17.529h14.95c.252-.435.442-.909.555-1.408H11.111zm13.788-6.782h-11.01v1.408H26.06a5.7 5.7 0 0 0-1.162-1.408M13.889 8.06v1.408h11.01c.467-.397.859-.87 1.162-1.407zM26.06 2.687H11.112v1.407h15.505a6 6 0 0 0-.555-1.407M21.465 0H11.11v1.407h13.927A5.24 5.24 0 0 0 21.465 0m-7.576 5.374h4.167v1.407h-4.167zm8.333 1.407h4.356c.127-.448.19-.921.19-1.407h-4.546zm-8.333 6.653h4.167v1.408h-4.167zm8.333 0v1.408h4.546c0-.487-.063-.96-.19-1.408zm-11.111 6.769 10.354.012a5.22 5.22 0 0 0 3.573-1.407H11.11zm16.667-1.395h6.944v1.407h-6.944zm0-2.687h6.944v1.408h-6.944zm2.778-2.687h4.166v1.408h-4.166zm0-2.687h4.166v1.408h-4.166zm6.098-8.06h-8.876v1.407h9.356zM35.732 0h-7.954v1.407h8.434zm7.324 18.808H50v1.407h-6.944zm0-2.687H50v1.408h-6.944zm0-2.687h4.166v1.408h-4.166zm0-2.687h4.166v1.408h-4.166zm0-1.279h4.166V8.061H39.28l-.391 1.138-.392-1.138h-7.941v1.407h4.166V8.176l.442 1.292h7.45l.442-1.292zm4.166-4.094h-7.02l-.48 1.407h7.5zM42.045 0l-.48 1.407H50V0zm-3.156 20.203.48-1.395h-.96zm-.922-2.674h1.844l.492-1.408h-2.828zm-.934-2.687h3.712l.492-1.408H36.54zm-.935-2.687h5.581l.48-1.408h-6.54zm-5.542-5.374h7.5l-.48-1.407h-7.02zm10.088-2.687H50V2.687h-8.876z" /></svg>;

export function IbmWordmarkLogo({
  title = "IBM",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <IbmWordmarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default IbmWordmarkLogo;
