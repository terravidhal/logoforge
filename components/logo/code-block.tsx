import { CopyButton } from "@/components/copy-button";
import { langFromLabel, tokenize, type Lang } from "@/lib/highlight";
import { cn } from "@/lib/utils";

/** Highlighted code: one span per token, colored by `.tok-*` in globals.css. */
export function Highlighted({ code, lang }: { code: string; lang: Lang }) {
  return (
    <>
      {tokenize(code, lang).map((t, i) =>
        t.type === "plain" ? t.value : (
          <span key={i} className={`tok-${t.type}`}>
            {t.value}
          </span>
        ),
      )}
    </>
  );
}

/** A labelled, copyable code block. The language is guessed from the label unless given. */
export function CodeBlock({
  label,
  code,
  lang,
  className,
  wrap = false,
}: {
  label: string;
  code: string;
  lang?: Lang;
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
        <code>
          <Highlighted code={code} lang={lang ?? langFromLabel(label)} />
        </code>
      </pre>
    </div>
  );
}
