"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCheck,
  CircleAlert,
  Clock3,
  LogIn,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { Section, SectionHead, StatCell } from "@/components/ui/primitives";
import { IDENTITY_BASE_URL, IDENTITY_LOGIN_PATH } from "@/lib/identity-routes";
import type { Locale } from "@/lib/i18n";

interface IdentityState {
  authenticated: boolean;
  user?: {
    id: string;
    email: string;
    displayName: string;
    role: "owner" | "admin";
  };
}

type LoadState = "loading" | "ready" | "error";

/**
 * Authenticated dashboard shell. Identity is verified server-side through
 * `/api/identity/me` (httpOnly session cookie) — client code never handles the
 * token itself. Unauthenticated visitors get a clear sign-in path.
 */
export function DashboardView({ locale }: { locale: Locale }) {
  const [state, setState] = useState<LoadState>("loading");
  const [identity, setIdentity] = useState<IdentityState | null>(null);

  const load = useCallback(async () => {
    setState("loading");
    try {
      const res = await fetch("/api/identity/me", { cache: "no-store" });
      const data = (await res.json().catch(() => null)) as IdentityState | null;
      setIdentity(data);
      setState("ready");
    } catch {
      setIdentity(null);
      setState("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (state !== "ready" || !identity) {
    return (
      <Section tone="surface" ariaLabelledBy="dashboard-gate-title">
        <div className="ent-gate-card">
          <span className="ent-card-icon" aria-hidden="true">
            {state === "error" ? (
              <CircleAlert size={26} />
            ) : (
              <ShieldCheck size={26} />
            )}
          </span>
          <span className="mono-label">
            {locale === "id" ? "AKSES TERBATAS" : "RESTRICTED ACCESS"}
          </span>
          <h2 id="dashboard-gate-title">
            {state === "error"
              ? locale === "id"
                ? "Gagal memeriksa sesi."
                : "Could not check the session."
              : locale === "id"
                ? "Dashboard butuh sesi."
                : "The dashboard needs a session."}
          </h2>
          <p>
            {state === "error"
              ? locale === "id"
                ? "Pemeriksaan identitas gagal. Coba lagi — tidak ada data yang berubah."
                : "Identity check failed. Try again — no data was changed."
              : locale === "id"
                ? "Masuk lewat mw-identity untuk melihat proyek, inquiry, dan aktivitas tim Anda."
                : "Sign in through mw-identity to see your projects, inquiries, and team activity."}
          </p>
          <div className="ent-inline-actions">
            {state === "error" ? (
              <button
                type="button"
                className="button button-dark"
                onClick={() => void load()}
              >
                <RefreshCw size={16} aria-hidden="true" />
                {locale === "id" ? "Coba lagi" : "Retry"}
              </button>
            ) : (
              <a
                className="button button-dark"
                href={`${IDENTITY_BASE_URL}${IDENTITY_LOGIN_PATH}`}
              >
                <LogIn size={16} aria-hidden="true" />
                {locale === "id" ? "Masuk" : "Sign in"}
              </a>
            )}
            <Link className="text-link" href={`/${locale}`}>
              {locale === "id" ? "Kembali ke beranda" : "Back to home"}
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <p className="ent-mono-note">
            {locale === "id"
              ? "Sesi berlaku 15 menit · cookie httpOnly · tanpa telemetry"
              : "15-minute session · httpOnly cookie · no telemetry"}
          </p>
        </div>
      </Section>
    );
  }

  if (!identity.authenticated || !identity.user) {
    return (
      <Section tone="surface" ariaLabelledBy="dashboard-gate-title">
        <div className="ent-gate-card">
          <span className="ent-card-icon" aria-hidden="true">
            <ShieldCheck size={26} />
          </span>
          <span className="mono-label">401 · UNAUTHORIZED</span>
          <h2 id="dashboard-gate-title">
            {locale === "id" ? "Sesi sudah habis." : "Your session expired."}
          </h2>
          <p>
            {locale === "id"
              ? "Sesi konsol sengaja singkat. Masuk lagi untuk melanjutkan — ini bukan bug."
              : "Console sessions are deliberately short. Sign in again to continue — this is not a bug."}
          </p>
          <a
            className="button button-dark"
            href={`${IDENTITY_BASE_URL}${IDENTITY_LOGIN_PATH}`}
          >
            <LogIn size={16} aria-hidden="true" />
            {locale === "id" ? "Masuk lagi" : "Sign in again"}
          </a>
        </div>
      </Section>
    );
  }

  const name =
    identity.user.displayName || identity.user.email || identity.user.id;
  const roleLabel =
    identity.user.role === "owner"
      ? locale === "id"
        ? "Pemilik"
        : "Owner"
      : locale === "id"
        ? "Admin"
        : "Admin";

  return (
    <>
      <Section ariaLabelledBy="dashboard-summary-title">
        <div className="section-kicker">
          <span>{locale === "id" ? "RINGKASAN AKUN" : "ACCOUNT SUMMARY"}</span>
          <span>
            {locale === "id"
              ? "DATA LANGSUNG · TANPA CACHE"
              : "LIVE DATA · NO CACHE"}
          </span>
        </div>
        <div className="ent-dash-heading">
          <div>
            <h2 id="dashboard-summary-title">
              {locale === "id" ? "Selamat datang kembali," : "Welcome back,"}{" "}
              <span className="split-highlight">{name}</span>
              <span className="merah-dot">.</span>
            </h2>
            <p>
              {locale === "id"
                ? " Ini ringkasan ruang kerja Anda. Detail operasional ada di konsol admin."
                : " Here is your workspace at a glance. Operational detail lives in the admin console."}
            </p>
          </div>
          <div className="ent-inline-actions">
            <Link className="button button-dark" href={`/${locale}/admin`}>
              {locale === "id" ? "Buka konsol" : "Open console"}
              <ArrowUpRight size={16} />
            </Link>
            <button
              type="button"
              className="ent-pager-btn"
              onClick={() => void load()}
              aria-label={locale === "id" ? "Muat ulang" : "Refresh"}
            >
              <RefreshCw size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <dl className="ent-stats" style={{ marginTop: 32 }}>
          <StatCell
            label={locale === "id" ? "IDENTITAS" : "IDENTITY"}
            value={identity.user.role.toUpperCase()}
            note={roleLabel}
          />
          <StatCell
            label={locale === "id" ? "SESI" : "SESSION"}
            value={locale === "id" ? "15 menit" : "15 min"}
            note={locale === "id" ? "httpOnly · HMAC" : "httpOnly · HMAC"}
          />
          <StatCell
            label={locale === "id" ? "PEMANTAUAN" : "MONITORING"}
            value="LIVE"
            note="/api/health · no-store"
          />
          <StatCell
            label={locale === "id" ? "TELEMETRY" : "TELEMETRY"}
            value={locale === "id" ? "Mati" : "Off"}
            note={locale === "id" ? "Secara bawaan" : "By default"}
          />
        </dl>
      </Section>

      <Section tone="surface" ariaLabelledBy="dashboard-quick-title">
        <SectionHead
          index="01"
          id="dashboard-quick-title"
          title={locale === "id" ? "Akses cepat." : "Quick access."}
          lead={
            locale === "id"
              ? "Semua yang biasanya dibuka setelah masuk, tanpa menu tersembunyi."
              : "The things you usually open after signing in, with no hidden menu."
          }
        />
        <div className="ent-grid ent-grid--3">
          {[
            {
              icon: CheckCheck,
              href: `/${locale}/admin`,
              title:
                locale === "id" ? "Inquiry & proyek" : "Inquiries & projects",
              body:
                locale === "id"
                  ? "Triage brief masuk, kelola proyek, dan catatan tim dengan jejak audit."
                  : "Triage incoming briefs, manage projects, and keep team notes with an audit trail.",
            },
            {
              icon: Clock3,
              href: `/${locale}/status`,
              title: locale === "id" ? "Status sistem" : "System status",
              body:
                locale === "id"
                  ? "Probe langsung ke health endpoint sebelum Anda menuding jaringan."
                  : "Live probes against the health endpoint before you blame the network.",
            },
            {
              icon: ShieldCheck,
              href: `/${locale}/settings`,
              title: locale === "id" ? "Pengaturan akun" : "Account settings",
              body:
                locale === "id"
                  ? "Profil, notifikasi, preferensi tampilan, dan sesi."
                  : "Profile, notifications, display preferences, and sessions.",
            },
          ].map(({ icon: Icon, href, title, body }) => (
            <Link
              key={href}
              href={href}
              className="ent-card"
              style={{ textDecoration: "none" }}
            >
              <div className="ent-card-top">
                <span className="ent-card-icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
              </div>
              <h3 className="ent-card-title">{title}</h3>
              <p className="ent-card-desc" style={{ margin: 0 }}>
                {body}
              </p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
