"use client";

import { useEffect } from "react";

/**
 * Last-resort boundary — catches errors in the root layout itself. It replaces
 * the whole document, so it ships its own minimal, dependency-free markup and
 * inline styles (globals.css may not have loaded).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "20px",
          background: "#0a0a0a",
          color: "#fafafa",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
          textAlign: "center",
          padding: "24px",
        }}
      >
        <span style={{ display: "inline-flex", alignItems: "center", gap: "10px", fontWeight: 700, fontSize: "18px" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#fafafa" aria-hidden>
            <path d="M4 6h4.8a1.7 1.7 0 0 1 1.7 1.7v6.3h6.3a1.7 1.7 0 0 1 1.7 1.7v4.6a2.7 2.7 0 0 1-2.7 2.7H4a2.7 2.7 0 0 1-2.7-2.7V8.7A2.7 2.7 0 0 1 4 6z" />
            <rect x="14.2" y="1.8" width="8" height="8" rx="1.7" transform="rotate(-8 18.2 5.8)" />
          </svg>
          Logoforge
        </span>
        <h1 style={{ fontSize: "28px", fontWeight: 600, margin: 0, letterSpacing: "-0.02em" }}>
          Something broke on our end
        </h1>
        <p style={{ maxWidth: "24rem", margin: 0, color: "#a1a1aa", lineHeight: 1.5 }}>
          The app hit an unexpected error while loading. Try reloading the page.
        </p>
        <button
          onClick={reset}
          style={{
            marginTop: "8px",
            border: "none",
            borderRadius: "8px",
            background: "#fafafa",
            color: "#0a0a0a",
            padding: "10px 18px",
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
