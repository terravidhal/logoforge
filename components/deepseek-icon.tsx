/**
 * DeepSeek logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/deepseek) · Artwork: official-site (other).
 * DeepSeek is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const DeepseekIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="#4d6bfe" viewBox="0 0 2500 2500" {...props}><path d="m1643.08 1825.87 128.64-91.48h142.93V796.712h-388.78v940.558h97.2z" /><path d="M2166.67 0H333.333C149.235 0 0 149.235 0 333.333V2166.67C0 2350.76 149.235 2500 333.333 2500H2166.67c184.09 0 333.33-149.24 333.33-333.33V333.333C2500 149.235 2350.76 0 2166.67 0m-960.99 2040.33-274.444-426.02 120.084-85.77 182.97 265.86c-.01 0 62.88 103.07-28.61 245.93m105.78-748.97v68.61H968.416c-137.22 877.63-551.749 690.39-551.749 690.39 380.222-298.03 387.361-690.39 387.361-690.39H426.682c0-157.22 141.498-154.39 141.498-154.39h254.43V793.918H685.39c-51.446 231.572-268.723 220.142-268.723 220.142s88.623-137.223 148.654-371.639c60.026-234.432 242.985-208.683 242.985-208.683-54.308 97.195-80.043 208.68-80.043 208.68h448.817c108.64 0 102.92 68.612 102.92 68.612v80.056H976.983V1205.6h248.707c91.49 0 85.77 85.76 85.77 85.76m771.87 597.47h-277.3l-240.13 151.5-22.86-151.5h-174.4V642.402h714.69z" /></svg>;

export function DeepseekIconLogo({
  title = "DeepSeek",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <DeepseekIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default DeepseekIconLogo;
