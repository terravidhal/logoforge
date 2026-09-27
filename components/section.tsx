import { cn } from "@/lib/utils";

export function Cross({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 17 17"
      fill="none"
      className={cn(
        "pointer-events-none absolute z-10 size-4.25 text-muted-foreground/60",
        className,
      )}
    >
      <path d="M8.5 0V17M0 8.5H17" stroke="currentColor" />
    </svg>
  );
}

type SectionProps = React.ComponentProps<"section"> & {
  crosses?: boolean;
};

/**
 * Page section living inside the railed container: top hairline with
 * construction crosses centered on the rail intersections.
 */
export function Section({
  className,
  crosses = true,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("relative border-t border-border/60", className)}
      {...props}
    >
      {crosses && (
        <>
          <Cross className="top-[-8.5px] left-[-8.5px]" />
          <Cross className="top-[-8.5px] right-[-8.5px]" />
        </>
      )}
      {children}
    </section>
  );
}
