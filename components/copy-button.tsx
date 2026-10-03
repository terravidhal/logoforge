"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { useToast } from "@/components/toast";
import { starNudge } from "@/lib/star-nudge";
import { cn } from "@/lib/utils";

/** Copies `value` to the clipboard, with a check-mark beat and a toast. */
export function CopyButton({
  value,
  label = "Copy",
  toastMessage = "Copied to clipboard",
  className,
}: {
  value: string;
  label?: string;
  toastMessage?: string;
  className?: string;
}) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast(toastMessage, { tone: "success", ...starNudge() });
      setTimeout(() => setCopied(false), 1600);
    } catch {
      toast("Couldn't copy — select the text instead", { tone: "error" });
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
        className,
      )}
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </button>
  );
}
