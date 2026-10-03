"use client";

import { useEffect, useRef } from "react";

/**
 * Lights up a few random cells of its parent on their own, the way a hover
 * does: every ~1.2s one or two `[data-glowable]` cells get `data-glow` for
 * ~1.8s (never more than 3 at once). Pauses while the pointer is over the
 * parent (the visitor is exploring), when the parent is off screen or the tab
 * hidden, and never runs with prefers-reduced-motion. Renders nothing.
 */
export function AmbientGlow({ every = 1200, hold = 1800, max = 3 }: { every?: number; hold?: number; max?: number }) {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const parent = anchor.current?.parentElement;
    if (!parent || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let hovered = false;
    let visible = true;
    const timers = new Set<number>();
    const onEnter = () => (hovered = true);
    const onLeave = () => (hovered = false);
    parent.addEventListener("pointerenter", onEnter);
    parent.addEventListener("pointerleave", onLeave);
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(parent);

    const tick = () => {
      if (hovered || !visible || document.hidden) return;
      const cells = Array.from(parent.querySelectorAll<HTMLElement>("[data-glowable]")).filter(
        (cell) => cell.offsetParent !== null,
      );
      const idle = cells.filter((cell) => !cell.hasAttribute("data-glow"));
      const lit = cells.length - idle.length;
      const count = Math.min(Math.random() < 0.4 ? 2 : 1, max - lit, idle.length);
      for (let i = 0; i < count; i++) {
        const cell = idle.splice(Math.floor(Math.random() * idle.length), 1)[0];
        cell.setAttribute("data-glow", "");
        const t = window.setTimeout(() => {
          cell.removeAttribute("data-glow");
          timers.delete(t);
        }, hold + Math.random() * 600);
        timers.add(t);
      }
    };
    const interval = window.setInterval(tick, every);

    return () => {
      window.clearInterval(interval);
      timers.forEach((t) => window.clearTimeout(t));
      parent.querySelectorAll("[data-glow]").forEach((cell) => cell.removeAttribute("data-glow"));
      parent.removeEventListener("pointerenter", onEnter);
      parent.removeEventListener("pointerleave", onLeave);
      io.disconnect();
    };
  }, [every, hold, max]);

  return <span ref={anchor} hidden />;
}
