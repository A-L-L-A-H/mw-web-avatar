"use client";

import Link from "next/link";
import { ArrowUpRight, RotateCcw, ShieldCheck } from "lucide-react";
import { PageHero, Section } from "@/components/ui/primitives";

/**
 * Localized 500 experience with a real retry. Shared by the `/500` route and
 * the segment `error.tsx` boundary, so an unexpected render failure shows the
 * same calm, honest surface instead of a stack trace.
 */
export function ErrorView({
  locale,
  onRetry,
  digest,
}: {
  locale: string;
  onRetry?: () => void;
  digest?: string;
}) {
  const isId = locale === "id";
  return (
    <main id="main-content" role="alert">
      <PageHero
        dark
        kicker={isId ? "FAULT · 500 — PEMULIHAN" : "FAULT · 500 — RECOVERY"}
        kickerRight="FAIL-SAFE · 06°S"
        titleLines={
          isId
            ? ["KABEL KEGESEK.", "MESIN KITA", "RESET BENTAR."]
            : ["A WIRE CAME LOOSE.", "WE'RE RESETTING", "THE MACHINE."]
        }
        description={
          isId
            ? "Ada gangguan tak terduga saat memuat halaman ini. Tidak ada data sensitif yang keluar. Coba muat ulang, atau balik ke beranda bengkel."
            : "An unexpected error occurred while loading this view. No sensitive data left the building. Retry the view, or head back to the workshop home."
        }
        actions={
          <>
            {onRetry ? (
              <button
                type="button"
                className="button button-merah"
                onClick={onRetry}
              >
                <RotateCcw size={16} aria-hidden="true" />
                {isId ? "Coba lagi" : "Try again"}
              </button>
            ) : (
              <Link className="button button-merah" href={`/${locale}`}>
                {isId ? "Kembali ke beranda" : "Back to home"}
                <ArrowUpRight size={16} />
              </Link>
            )}
            <Link className="text-link" href={`/${locale}/status`}>
              {isId ? "Cek status sistem" : "Check system status"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <Section ariaLabelledBy="err-notes">
        <h2 id="err-notes" className="ent-sr-only">
          {isId ? "Apa yang terjadi" : "What happened"}
        </h2>
        <div className="ent-grid ent-grid--3">
          {[
            {
              title: isId ? "Data tetap aman" : "Your data is safe",
              body: isId
                ? "Kesalahan render tidak mengirim atau menghapus data Anda. Tidak ada telemetry yang diaktifkan."
                : "A render failure does not send or delete your data. No telemetry was switched on.",
            },
            {
              title: isId ? "Bisa dicoba lagi" : "Safe to retry",
              body: isId
                ? "Muat ulang halaman ini. Kalau gagal terus, cek papan status untuk melihat subsistem mana yang mogok."
                : "Reload this view. If it keeps failing, check the status board to see which subsystem is down.",
            },
            {
              title: isId ? "Lapor dengan bukti" : "Report with evidence",
              body: isId
                ? "Sertakan digest di bawah bila ada. Tanpa bukti, kami hanya bisa menebak."
                : "Include the digest below if one is shown. Without evidence, we can only guess.",
            },
          ].map((item, index) => (
            <article className="ent-card" key={item.title}>
              <div className="ent-card-top">
                <span className="ent-card-icon" aria-hidden="true">
                  <ShieldCheck size={20} />
                </span>
                <span className="ent-card-index">0{index + 1}</span>
              </div>
              <h3 className="ent-card-title">{item.title}</h3>
              <p className="ent-card-desc" style={{ margin: 0 }}>
                {item.body}
              </p>
            </article>
          ))}
        </div>
        {digest ? (
          <p className="ent-mono-note" style={{ marginTop: 22 }}>
            DIGEST · {digest}
          </p>
        ) : null}
      </Section>
    </main>
  );
}
