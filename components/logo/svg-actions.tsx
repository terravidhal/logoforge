"use client";

import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

import { useToast } from "@/components/toast";
import { starNudge } from "@/lib/star-nudge";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

/** Copies the SVG markup of a served logo file. */
export function CopySvgButton({
  src,
  label = "Copy SVG",
  className,
  children,
}: {
  src: string;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  async function copy(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    try {
      const svg = await (await fetch(src)).text();
      await navigator.clipboard.writeText(svg.trim());
      setCopied(true);
      toast("SVG copied", { tone: "success", ...starNudge() });
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast("Couldn't copy the SVG", { tone: "error" });
    }
  }

  return (
    <button type="button" onClick={copy} aria-label={label} title={label} className={cn(iconButton, className)}>
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {children}
    </button>
  );
}

/** Downloads a served logo file under a readable name. */
export function DownloadSvgButton({
  src,
  filename,
  className,
  children,
}: {
  src: string;
  filename: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={src}
      download={filename}
      aria-label={`Download ${filename}`}
      title={`Download ${filename}`}
      onClick={(event) => event.stopPropagation()}
      className={cn(iconButton, className)}
    >
      <Download className="size-3.5" />
      {children}
    </a>
  );
}
