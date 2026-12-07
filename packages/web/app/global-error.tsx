"use client";

import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";

/**
 * Root-level fail-safe. Next.js renders this in place of the root layout when
 * the layout itself throws, so it must own <html> and <body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" data-theme="light">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf9f7",
          color: "#26262a",
          fontFamily: "'IBM Plex Sans', system-ui, sans-serif",
          padding: "32px",
        }}
      >
        <main
          role="alert"
          style={{
            maxWidth: 560,
            width: "100%",
            border: "1px solid #e4e0d8",
            background: "#fff",
            padding: "clamp(24px, 5vw, 44px)",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#ce1126",
            }}
          >
            AVATAR · FAIL-SAFE · 500
          </p>
          <h1
            style={{
              margin: "12px 0 0",
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(30px, 6vw, 48px)",
              lineHeight: 0.98,
              textTransform: "uppercase",
              letterSpacing: "-0.02em",
            }}
          >
            The root frame
            <br />
            tripped a wire.
          </h1>
          <p
            style={{
              margin: "16px 0 0",
              fontSize: 15,
              lineHeight: 1.6,
              color: "#6b6f76",
            }}
          >
            A fatal error stopped the layout from mounting. Nothing was sent
            anywhere sensitive. Retry, or head back to the workshop.
          </p>
          {error.digest ? (
            <p
              style={{
                margin: "14px 0 0",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                color: "#6b6f76",
              }}
            >
              DIGEST · {error.digest}
            </p>
          ) : null}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 12,
              marginTop: 24,
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 20px",
                background: "#26262a",
                color: "#faf9f7",
                border: "1px solid #26262a",
                cursor: "pointer",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              <RotateCcw size={15} />
              Retry
            </button>
            <Link
              href="/en"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#26262a",
                textDecoration: "underline",
              }}
            >
              Home
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
