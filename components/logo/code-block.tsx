import { CopyButton } from "@/components/copy-button";
import { cn } from "@/lib/utils";

/** A labelled, copyable code block (plain, mono — no highlighter needed). */
export function CodeBlock({
  label,
  code,
  className,
  wrap = false,
}: {
  label: string;
  code: string;
  className?: string;
  wrap?: boolean;
}) {
  return (
    <div className={cn("min-w-0 overflow-hidden rounded-lg border border-border/60 bg-card", className)}>
      <div className="flex items-center justify-between border-b border-border/60 py-1 pr-1 pl-3">
        <span className="font-mono text-xs text-muted-foreground">{label}</span>
        <CopyButton value={code} label={`Copy ${label}`} toastMessage={`${label} copied`} />
      </div>
      <pre
        className={cn(
          "max-h-72 overflow-auto p-3.5 font-mono text-xs leading-relaxed sm:text-[13px]",
          wrap ? "break-all whitespace-pre-wrap" : "whitespace-pre",
        )}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}
