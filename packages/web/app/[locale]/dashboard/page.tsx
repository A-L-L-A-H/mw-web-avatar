import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { DashboardView } from "@/components/dashboard/dashboard-view";
import { JsonLd, PageHero, Section } from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === "id" ? "id" : "en";
  return buildPageMetadata({
    locale,
    path: "dashboard",
    title:
      locale === "id"
        ? "Dashboard — Ruang Kerja AVATAR"
        : "Dashboard — AVATAR workspace",
    description:
      locale === "id"
        ? "Ringkasan ruang kerja setelah masuk: identitas, akses cepat, status sistem, dan pengaturan akun."
        : "A signed-in workspace overview: identity, quick access, system status, and account settings.",
    robots: { index: false, follow: false },
  });
}

export default async function DashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const json = websiteJsonLd({
    locale,
    path: "dashboard",
    name: locale === "id" ? "Dashboard AVATAR" : "AVATAR Dashboard",
    description:
      locale === "id" ? "Ruang kerja AVATAR." : "The AVATAR workspace.",
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={
          locale === "id"
            ? "DASHBOARD · RUANG KERJA"
            : "DASHBOARD · YOUR WORKSPACE"
        }
        kickerRight={locale === "id" ? "BUTUH SESI" : "SESSION REQUIRED"}
        titleLines={
          locale === "id"
            ? ["TEMPAT KERJA,", "BUKAN TEMPAT", "PAMER."]
            : ["A PLACE TO", "WORK, NOT", "TO PERFORM."]
        }
        description={
          locale === "id"
            ? "Ringkasan singkat setelah masuk. Tidak ada grafik hiasan — kalau Angka di sini penting, ada di konsol dengan jejak auditnya."
            : "A short overview once signed in. No decorative charts — if a number matters here, its audit trail is in the console."
        }
        actions={
          <>
            <Link className="button button-dark" href={`/${locale}/settings`}>
              {locale === "id" ? "Pengaturan" : "Settings"}
              <ArrowUpRight size={16} />
            </Link>
            <Link className="text-link" href={`/${locale}/docs`}>
              {locale === "id" ? "Dokumentasi" : "Documentation"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <DashboardView locale={locale} />

      <Section tone="ink" ariaLabelledBy="dashboard-help-title">
        <div className="section-kicker">
          <span>{locale === "id" ? "BUTUH BANTUAN?" : "NEED A HAND?"}</span>
          <span>06°S · WIB</span>
        </div>
        <div className="ent-two-col" style={{ marginTop: 30 }}>
          <h2
            id="dashboard-help-title"
            style={{
              font: "800 clamp(32px, 4vw, 54px) / 0.9 var(--display)",
              letterSpacing: "-0.02em",
              margin: 0,
            }}
          >
            {locale === "id" ? (
              <>
                ADA YANG NGGAK BERES?
                <br />
                <span style={{ color: "var(--merah-on-dark)" }}>
                  TANYA, JANGAN NEBAK.
                </span>
              </>
            ) : (
              <>
                SOMETHING OFF?
                <br />
                <span style={{ color: "var(--merah-on-dark)" }}>
                  ASK, DON'T GUESS.
                </span>
              </>
            )}
          </h2>
          <div className="ent-aside-col">
            <p className="ent-lead" style={{ color: "#d2d0ca" }}>
              {locale === "id"
                ? "Konsol admin punya daftar proyek dan inquiry yang sebenarnya. Kalau data Anda belum muncul di sana, itu hak akses — bukan data hilang."
                : "The admin console holds the actual project and inquiry lists. If your data is not there yet, that is permissions — not missing data."}
            </p>
            <div className="ent-inline-actions">
              <Link className="button button-merah" href={`/${locale}/help`}>
                {locale === "id" ? "Pusat bantuan" : "Help center"}
                <ArrowUpRight size={16} />
              </Link>
              <Link className="text-link" href={`/${locale}/contact`}>
                {locale === "id" ? "Hubungi meja" : "Reach the desk"}
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
