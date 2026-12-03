/**
 * React's CSSProperties omits some SVG presentation properties and all CSS custom
 * properties. Official logo files use them exactly as published, so allow them in
 * generated components instead of rewriting the artwork.
 */
import "react";

declare module "react" {
  interface CSSProperties {
    [customProperty: `--${string}`]: string | number | undefined;
    shapeInside?: string | number;
    shapePadding?: string | number;
    solidColor?: string | number;
    solidOpacity?: string | number;
  }
}
