import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SettingsView } from "@/components/settings/settings-view";
import {
  JsonLd,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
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
    path: "settings",
    title:
      locale === "id"
        ? "Pengaturan — Profil, Tagihan, Notifikasi & Keamanan"
        : "Settings — Profile, billing, notifications & security",
    description:
      locale === "id"
        ? "Atur preferensi profil, notifikasi, tampilan, dan data. Pengaturan akun sungguhan ada di konsol terverifikasi."
        : "Set profile preferences, notifications, display, and data. Real account controls live in the verified console.",
    robots: { index: false, follow: false },
  });
}

export default async function SettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const json = websiteJsonLd({
    locale,
    path: "settings",
    name: locale === "id" ? "Pengaturan AVATAR" : "AVATAR Settings",
    description: locale === "id" ? "Preferensi akun." : "Account preferences.",
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={
          locale === "id"
            ? "SETTINGS · PROFIL & PREFERENSI"
            : "SETTINGS · PROFILE & PREFERENCES"
        }
        kickerRight={locale === "id" ? "DISIMPAN LOKAL" : "STORED LOCALLY"}
        titleLines={
          locale === "id"
            ? ["ATUR", "TEMPAT ANDA", "DI BENGKEL."]
            : ["SET UP YOUR", "CORNER OF", "THE WORKSHOP."]
        }
        description={
          locale === "id"
            ? "Pilih nama, zona waktu, dan apa yang boleh mengganggu Anda. Semua disimpan di browser ini — tidak ada profil yang dikirim pulang."
            : "Pick a name, a timezone, and what is allowed to interrupt you. All of it stays in this browser — no profile is phoned home."
        }
        actions={
          <>
            <Link className="button button-dark" href={`/${locale}/dashboard`}>
              {locale === "id" ? "Ke dashboard" : "Back to dashboard"}
              <ArrowUpRight size={16} />
            </Link>
            <Link className="text-link" href={`/${locale}/legal/privacy`}>
              {locale === "id" ? "Kebijakan privasi" : "Privacy policy"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <SettingsView locale={locale} />

      <Section tone="ink" ariaLabelledBy="settings-help-title">
        <div className="section-kicker">
          <span>
            {locale === "id" ? "PENGATURAN LANJUTAN" : "ADVANCED CONTROLS"}
          </span>
          <span>06°S · WIB</span>
        </div>
        <div className="ent-two-col" style={{ marginTop: 30 }}>
          <div>
            <h2
              id="settings-help-title"
              style={{
                font: "800 clamp(32px, 4vw, 54px) / 0.9 var(--display)",
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              {locale === "id" ? (
                <>
                  YANG TIDAK BISA
                  <br />
                  <span style={{ color: "var(--merah-on-dark)" }}>
                    DISETTING DI SINI.
                  </span>
                </>
              ) : (
                <>
                  WHAT YOU CANNOT
                  <br />
                  <span style={{ color: "var(--merah-on-dark)" }}>
                    SET HERE.
                  </span>
                </>
              )}
            </h2>
          </div>
          <div className="ent-aside-col">
            {(locale === "id"
              ? [
                  "Rahasia dan kunci API — selalui SecretRef, bukan kolom di halaman web.",
                  "Hak akses admin — hanya lewat peran mw-identity yang diverifikasi.",
                  "Batas rate — transparan dan sama untuk semua, bukan saklar berbayar.",
                ]
              : [
                  "Secrets and API keys — through SecretRef, never a web form field.",
                  "Admin permissions — only via verified mw-identity roles.",
                  "Rate limits — transparent and shared, not a paid toggle.",
                ]
            ).map((item) => (
              <div className="ent-side-card" key={item}>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65 }}>
                  {item}
                </p>
              </div>
            ))}
            <div className="ent-inline-actions">
              <Link
                className="button button-merah"
                href={`/${locale}/docs?doc=security`}
              >
                {locale === "id" ? "Baca keamanan" : "Read security docs"}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="surface" ariaLabelledBy="settings-privacy-title">
        <SectionHead
          index="02"
          id="settings-privacy-title"
          title={
            locale === "id"
              ? "Datanya tetap milik Anda."
              : "Your data stays yours."
          }
          lead={
            locale === "id"
              ? "Kalau Anda ingin dokumen resminya, dua halaman legal ditulis tanpa jargon."
              : "If you want the formal version, both legal pages are written without jargon."
          }
        />
        <div className="ent-inline-actions">
          <Link
            className="button button-dark"
            href={`/${locale}/legal/privacy`}
          >
            {locale === "id" ? "Kebijakan privasi" : "Privacy policy"}
            <ArrowUpRight size={16} />
          </Link>
          <Link className="text-link" href={`/${locale}/legal/terms`}>
            {locale === "id" ? "Ketentuan layanan" : "Terms of service"}
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </Section>
    </main>
  );
}
