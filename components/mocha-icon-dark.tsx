/**
 * Mocha logo — Icon · dark (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mocha) · Artwork: official-site (trademark).
 * Mocha is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MochaIconDarkLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 21 35" {...props}><path fill="#bc987a" d="M20.35 13.649a.956.956 0 0 0-.955-.955H1.456a.956.956 0 0 0-.954.955c0 3.244.477 14.408 5.248 19.847.19.19.382.286.668.286h8.015c.287 0 .477-.095.668-.286 4.771-5.344 5.248-16.508 5.248-19.847m-7.062 17.366h-5.63c-.286 0-.477-.095-.668-.286-3.244-3.817-3.626-11.45-3.721-14.122 0-.477.382-.955.954-.955H16.82c.477 0 .954.382.954.955 0 2.671-.477 10.21-3.721 14.122-.287.19-.478.286-.764.286m-1.05-20.229s3.435-2.004 1.335-5.63c-1.24-1.908-1.813-3.53-1.335-4.198-1.24 1.526-3.34 3.149-1.05 6.584.763.858 1.145 2.671 1.05 3.244m-3.817.286s2.29-1.336.858-3.817c-.858-1.24-1.24-2.385-.858-2.767-.86 1.05-2.195 2.1-.668 4.485.477.477.668 1.718.668 2.1" /><path fill="#bc987a" d="M16.246 22.141c-.381 2.576-1.145 5.534-2.767 7.443q-.286.286-.572.286H8.134c-.19 0-.477-.095-.572-.286-1.145-1.431-1.908-3.34-2.386-5.344 0 0 5.535.764 8.684-.381 2.29-.86 2.385-1.718 2.385-1.718" /></svg>;

export function MochaIconDarkLogo({
  title = "Mocha",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MochaIconDarkLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MochaIconDarkLogo;
