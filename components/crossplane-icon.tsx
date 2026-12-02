/**
 * Crossplane logo — Icon (official file, kept as published).
 * Logoforge (https://logoforge.terravidhal.me/logos/crossplane) · Artwork: official-github (trademark).
 * Crossplane is a trademark of its respective owner.
 */
import type { SVGProps } from "react";

const CrossplaneIconLogoArt = (props: SVGProps<SVGSVGElement>) => <svg xmlns="http://www.w3.org/2000/svg" data-name="Layer 1" viewBox="0 0 900 900" {...props}><defs><clipPath id="crossplane-official-icon-a-official-icon"><path d="M447.73 309.78a46.76 46.76 0 0 0-46.76 46.76v440.04a46.76 46.76 0 0 0 93.52 0V356.55a46.756 46.756 0 0 0-46.76-46.77" style={{
        fill: "none"
      }} /></clipPath><clipPath id="crossplane-official-icon-b-official-icon"><path d="M263.62 234.54q-.195 4.305-.2 8.68c0 3.19.07 6.35.24 9.5-.07 1.55-.24 3.08-.24 4.66v306.18c0 58.55 47.91 106.46 106.46 106.46H530.1c58.56 0 106.46-47.91 106.46-106.46V257.37c0-1.78-.18-3.51-.28-5.26.14-2.95.22-5.92.22-8.89 0-2.92-.07-5.8-.2-8.68-4.5-99.01-86.2-177.88-186.32-177.88-100.13 0-181.84 78.87-186.36 177.88" style={{
        fill: "none"
      }} /></clipPath><clipPath id="crossplane-official-icon-c-official-icon"><path d="M142.32 97.05h606.11v606.11H142.32z" style={{
        fill: "none"
      }} /></clipPath><clipPath id="crossplane-official-icon-d-official-icon"><path d="M121.452 305.691h654.374v195.518H121.452z" style={{
        fill: "none"
      }} transform="rotate(-45 448.639 403.45)" /></clipPath><clipPath id="crossplane-official-icon-e-official-icon"><path d="M260.91 50.93h382.11v619.29H260.91z" style={{
        fill: "none"
      }} /></clipPath><clipPath id="crossplane-official-icon-f-official-icon"><path d="M-22.38-67.66h639.05v639.05H-22.38z" style={{
        fill: "none"
      }} /></clipPath><clipPath id="crossplane-official-icon-g-official-icon"><path d="M-32.95 128.384h654.384v241.178H-32.95z" style={{
        fill: "none"
      }} transform="rotate(-45 294.241 248.973)" /></clipPath><clipPath id="crossplane-official-icon-h-official-icon"><path d="M280.67 235.4h606.11v606.11H280.67z" style={{
        fill: "none"
      }} /></clipPath><clipPath id="crossplane-official-icon-i-official-icon"><path d="M258.779 443.791h654.392v193.818H258.779z" style={{
        fill: "none"
      }} transform="rotate(-45 585.975 540.7)" /></clipPath><clipPath id="crossplane-official-icon-j-official-icon"><path d="m412.96 670.01 81.54 82.89v-82.89z" style={{
        fill: "none"
      }} /></clipPath></defs><g style={{
    clipPath: "url(#crossplane-official-icon-a-official-icon)"
  }}><path d="M368.03 276.84h159.41v599.44H368.03z" style={{
      fill: "#f7d186"
    }} /></g><g style={{
    clipPath: "url(#crossplane-official-icon-b-official-icon)"
  }}><g style={{
      isolation: "isolate"
    }}><g style={{
        clipPath: "url(#crossplane-official-icon-c-official-icon)"
      }}><g style={{
          clipPath: "url(#crossplane-official-icon-d-official-icon)"
        }}><g style={{
            clipPath: "url(#crossplane-official-icon-e-official-icon)"
          }}><path d="M115.65 70.37h665.66v665.66H115.65z" style={{
              fill: "#ffcd3c"
            }} /></g></g></g></g></g><g style={{
    clipPath: "url(#crossplane-official-icon-b-official-icon)"
  }}><g style={{
      isolation: "isolate"
    }}><g style={{
        clipPath: "url(#crossplane-official-icon-f-official-icon)"
      }}><g style={{
          clipPath: "url(#crossplane-official-icon-g-official-icon)"
        }}><g style={{
            clipPath: "url(#crossplane-official-icon-e-official-icon)"
          }}><path d="M-55.33-100.6h699.14v699.14H-55.33z" style={{
              fill: "#f3807b"
            }} /></g></g></g></g></g><g style={{
    clipPath: "url(#crossplane-official-icon-b-official-icon)"
  }}><g style={{
      isolation: "isolate"
    }}><g style={{
        clipPath: "url(#crossplane-official-icon-h-official-icon)"
      }}><g style={{
          clipPath: "url(#crossplane-official-icon-i-official-icon)"
        }}><g style={{
            clipPath: "url(#crossplane-official-icon-e-official-icon)"
          }}><path d="M253.14 207.87H918.8v665.66H253.14z" style={{
              fill: "#35d0ba"
            }} /></g></g></g></g></g><g style={{
    clipPath: "url(#crossplane-official-icon-j-official-icon)"
  }}><path d="M380.69 636.91h147.03v147.67H380.69z" style={{
      fill: "#d8ae64"
    }} /></g></svg>;

export function CrossplaneIconLogo({
  title = "Crossplane",
  className,
  ...props
}: Omit<SVGProps<SVGSVGElement>, "title"> & { title?: string }) {
  return (
    <CrossplaneIconLogoArt
      height="1em"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
      {...props}
      className={className}
    />
  );
}

export default CrossplaneIconLogo;
