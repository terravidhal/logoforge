/**
 * Customer.io logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/customerio) · Artwork: official-site (trademark).
 * Customer.io is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CustomerioIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 1000 1000" {...props}><g clipPath="url(#customerio-official-icon-a-official-icon)"><g clipPath="url(#customerio-official-icon-b-official-icon)"><mask id="customerio-official-icon-c-official-icon" width={1000} height={1000} x={0} y={0} maskUnits="userSpaceOnUse" style={{
        maskType: "luminance"
      }}><path fill="#fff" d="M850 0H150C67.157 0 0 67.157 0 150v700c0 82.843 67.157 150 150 150h700c82.843 0 150-67.157 150-150V150c0-82.843-67.157-150-150-150" /></mask><g mask="url(#customerio-official-icon-c-official-icon)"><path fill="#00262b" d="M1000 0H0v1000h1000z" /><g fill="#bdffbd" clipPath="url(#customerio-official-icon-d-official-icon)"><path d="M350.664 500 500 649.338 350.664 798.673H201.327V649.338zm0 0L500 350.664 350.664 201.327H201.327v149.337zm448.009-149.336L649.338 201.327H500v149.337L649.338 500 500 649.338v149.335h149.338l149.335-149.335z" /></g></g></g><g clipPath="url(#customerio-official-icon-e-official-icon)"><mask id="customerio-official-icon-f-official-icon" width={1000} height={1000} x={0} y={0} maskUnits="userSpaceOnUse" style={{
        maskType: "luminance"
      }}><path fill="#fff" d="M850 0H150C67.157 0 0 67.157 0 150v700c0 82.843 67.157 150 150 150h700c82.843 0 150-67.157 150-150V150c0-82.843-67.157-150-150-150" /></mask><g mask="url(#customerio-official-icon-f-official-icon)"><path fill="#bdffbd" d="M1000 0H0v1000h1000z" /><g fill="#00262b" clipPath="url(#customerio-official-icon-g-official-icon)"><path d="M350.664 500 500 649.338 350.664 798.673H201.327V649.338zm0 0L500 350.664 350.664 201.327H201.327v149.337zm448.009-149.336L649.338 201.327H500v149.337L649.338 500 500 649.338v149.335h149.338l149.335-149.335z" /></g></g></g></g><defs><clipPath id="customerio-official-icon-a-official-icon"><path fill="#fff" d="M0 0h1000v1000H0z" /></clipPath><clipPath id="customerio-official-icon-b-official-icon"><path fill="#fff" d="M0 0h1000v1000H0z" /></clipPath><clipPath id="customerio-official-icon-d-official-icon"><path fill="#fff" d="M100 100h800v800H100z" /></clipPath><clipPath id="customerio-official-icon-e-official-icon"><path fill="#fff" d="M0 0h1000v1000H0z" /></clipPath><clipPath id="customerio-official-icon-g-official-icon"><path fill="#fff" d="M100 100h800v800H100z" /></clipPath></defs></svg>;

export function CustomerioIconLogo({
  title = "Customer.io",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CustomerioIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CustomerioIconLogo;
