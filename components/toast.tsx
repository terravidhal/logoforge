"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useMounted } from "@/lib/use-mounted";

type ToastTone = "success" | "error" | "info";
type ToastAction = { label: string; href: string };
type Toast = { id: number; message: string; hint?: string; tone: ToastTone; action?: ToastAction };

type ToastFn = (
  message: string,
  opts?: { hint?: string; tone?: ToastTone; action?: ToastAction },
) => void;

const ToastCtx = createContext<ToastFn>(() => {});

export function useToast() {
  return useContext(ToastCtx);
}

const tones = {
  success: { icon: CheckCircle2, cls: "text-emerald-500" },
  error: { icon: AlertTriangle, cls: "text-rose-500" },
  info: { icon: Info, cls: "text-foreground" },
} as const;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const mounted = useMounted();

  const toast = useCallback<ToastFn>((message, opts) => {
    const id = Date.now() + Math.random();
    setToasts((current) => [
      ...current,
      { id, message, hint: opts?.hint, tone: opts?.tone ?? "info", action: opts?.action },
    ]);
    setTimeout(
      () => setToasts((current) => current.filter((t) => t.id !== id)),
      5000,
    );
  }, []);

  return (
    <ToastCtx.Provider value={toast}>
      {children}
      {mounted &&
        toasts.length > 0 &&
        createPortal(
          <div className="pointer-events-none fixed bottom-5 right-5 z-[200] flex w-full max-w-sm flex-col gap-2">
            {toasts.map((t) => {
              const { icon: Icon, cls } = tones[t.tone];
              return (
                <div
                  key={t.id}
                  role="status"
                  className="pointer-events-auto flex items-start gap-3 rounded-lg border border-border/60 bg-popover px-4 py-3 shadow-xl animate-[lg-toast-in_0.24s_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
                >
                  <Icon className={`mt-0.5 size-4 shrink-0 ${cls}`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{t.message}</p>
                    {t.hint && (
                      <p className="mt-0.5 text-xs text-muted-foreground">{t.hint}</p>
                    )}
                    {t.action && (
                      <a
                        href={t.action.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1.5 inline-flex text-xs font-medium text-foreground underline-offset-4 hover:underline"
                      >
                        {t.action.label}
                      </a>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      setToasts((current) => current.filter((x) => x.id !== t.id))
                    }
                    aria-label="Dismiss"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </ToastCtx.Provider>
  );
}
