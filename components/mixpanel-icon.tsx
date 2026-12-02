/**
 * Mixpanel logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/mixpanel) · Artwork: official-github (trademark).
 * Mixpanel is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const MixpanelIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" aria-label="Mixpanel" className="mixpanel-official-icon-MixpanelLogo_root__br0Bg mixpanel-official-icon-MixpanelLogo_mark__0r9SL mixpanel-official-icon-MixpanelLogo_default__ssUYV" viewBox="0 0 50 47" {...props}><path fill="currentColor" d="M14.947 19.074h6.119c-1.528-.956-2.1-2.295-2.868-4.78l-2.295-8.508C14.853 1.963 13.99.146 9.784.146H.994V2.44h1.245c2.578 0 2.867.956 3.635 3.823l2.006 7.459c1.05 3.635 2.679 5.351 7.074 5.351zm14.157 0h6.111c4.396 0 5.923-1.723 6.98-5.351l2.007-7.459c.767-2.867 1.144-3.823 3.635-3.823h1.245V.146h-8.696c-4.302 0-5.164 1.723-6.12 5.64l-2.295 8.509c-.767 2.578-1.34 3.823-2.867 4.78m-8.038 8.023h8.038v-8.023h-8.038zM.993 46.026h8.791c4.207 0 5.069-1.818 6.119-5.641l2.295-8.508c.768-2.484 1.34-3.824 2.868-4.78h-6.119c-4.395 0-6.025 1.724-7.075 5.352l-2.005 7.458c-.768 2.868-1.05 3.824-3.636 3.824H.993zm39.378 0h8.697V43.73h-1.246c-2.484 0-2.867-.955-3.635-3.823l-2.006-7.458c-1.05-3.635-2.578-5.352-6.98-5.352h-6.097c1.528.956 2.078 2.202 2.845 4.78l2.296 8.508c.956 3.918 1.817 5.64 6.119 5.64z" /></svg>;

export function MixpanelIconLogo({
  title = "Mixpanel",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <MixpanelIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default MixpanelIconLogo;
