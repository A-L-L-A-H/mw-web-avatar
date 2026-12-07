import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, LifeBuoy, Terminal } from "lucide-react";
import { DocsHub } from "@/components/docs/docs-hub";
import {
  ClosingCta,
  JsonLd,
  PageHero,
  Section,
} from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import {
  ALL_DOC_ARTICLES,
  DOC_GROUPS,
  DOCS_PAGE,
} from "@/lib/site/content/docs";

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
    path: "docs",
    title:
      locale === "id"
        ? "Dokumentasi — Panduan & Referensi AVATAR"
        : "Documentation — AVATAR guides & reference",
    description:
      locale === "id"
        ? "Instalasi, perilaku produk RADAR/E-ISP/CALO, kontrak API, deployment, keamanan, dan pemecahan masalah — berversi dan bisa dicari."
        : "Installation, RADAR/E-ISP/CALO product behaviour, API contracts, deployment, security, and troubleshooting — versioned and searchable.",
    keywords: [
      "avatar docs",
      "radar documentation",
      "e-isp guide",
      "calo api",
      "dokumentasi avatar",
    ],
  });
}

export default async function DocsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: locale === "id" ? DOCS_PAGE.kickerId : DOCS_PAGE.kickerEn,
    title: locale === "id" ? DOCS_PAGE.titleId : DOCS_PAGE.titleEn,
    desc: locale === "id" ? DOCS_PAGE.descId : DOCS_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "docs",
    name: locale === "id" ? "Dokumentasi AVATAR" : "AVATAR Documentation",
    description: hero.desc,
  });

  const articleCount = ALL_DOC_ARTICLES.length;
  const groupCount = DOC_GROUPS.length;

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight={`${articleCount} ${
          locale === "id" ? "ARTIKEL" : "ARTICLES"
        } · v2.1`}
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <>
            <Link className="button button-dark" href={`/${locale}/api-docs`}>
              <Terminal size={16} />
              {locale === "id" ? "Referensi API" : "API reference"}
            </Link>
            <Link className="text-link" href={`/${locale}/help`}>
              {locale === "id" ? "Pusat bantuan" : "Help center"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <Section ariaLabelledBy="docs-hub-title" className="ent-docs-section">
        <h2 id="docs-hub-title" className="ent-sr-only">
          {locale === "id" ? "Hub dokumentasi" : "Documentation hub"}
        </h2>
        <DocsHub locale={locale} />
      </Section>

      <Section tone="ink" ariaLabelledBy="docs-next-title">
        <div className="ent-two-col">
          <div>
            <div className="section-kicker">
              <span>
                {locale === "id" ? "SETELAH DOKUMEN INI" : "AFTER THESE DOCS"}
              </span>
              <span>
                {groupCount} {locale === "id" ? "GRUP" : "GROUPS"}
              </span>
            </div>
            <h2
              id="docs-next-title"
              style={{
                font: "800 clamp(34px, 4.2vw, 56px) / 0.9 var(--display)",
                letterSpacing: "-0.02em",
                margin: "34px 0 20px",
              }}
            >
              {locale === "id" ? (
                <>
                  DOKUMEN BACA,
                  <br />
                  <span style={{ color: "var(--merah-on-dark)" }}>
                    KERJAAN JALAN.
                  </span>
                </>
              ) : (
                <>
                  DOCS READ,
                  <br />
                  <span style={{ color: "var(--merah-on-dark)" }}>
                    WORK DONE.
                  </span>
                </>
              )}
            </h2>
            <p className="ent-lead" style={{ color: "#d2d0ca" }}>
              {locale === "id"
                ? "Ada yang tidak tercantum? Itu celah dokumentasi — bukan alasan untuk menebak. Kabari kami, dan dokumennya ikut berubah."
                : "Something missing? That is a documentation gap — not an excuse to guess. Tell us, and the docs change with it."}
            </p>
            <div className="ent-inline-actions">
              <Link
                className="button button-merah"
                href={`/${locale}/contact?topic=docs`}
              >
                {locale === "id" ? "Laporkan celah" : "Report a gap"}
                <ArrowUpRight size={16} />
              </Link>
              <Link className="text-link" href={`/${locale}/community`}>
                {locale === "id" ? "Kanal komunitas" : "Community channels"}
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>

          <div className="ent-aside-col">
            {(
              [
                {
                  icon: BookOpen,
                  href: `/${locale}/api-docs`,
                  title:
                    locale === "id"
                      ? "Referensi API & playground"
                      : "API reference & playground",
                  body:
                    locale === "id"
                      ? "Setiap route, bentuk aslinya, dan tombol kirim yang benar-benar memanggilnya."
                      : "Every route, its real shape, and a send button that actually calls it.",
                },
                {
                  icon: LifeBuoy,
                  href: `/${locale}/help`,
                  title: locale === "id" ? "Pusat bantuan" : "Help center",
                  body:
                    locale === "id"
                      ? "Jawaban atas pertanyaan yang paling sering kami terima, lengkap dengan cara memperbaikinya."
                      : "Answers to the questions we get most, with the fix that usually works.",
                },
                {
                  icon: Terminal,
                  href: `/${locale}/status`,
                  title:
                    locale === "id"
                      ? "Papan status langsung"
                      : "Live status board",
                  body:
                    locale === "id"
                      ? "Kalau dokumen bilang tidak apa-apa tapi rasanya aneh, cek probe di sini."
                      : "If the docs say it should work but something feels off, check the probe here.",
                },
              ] as const
            ).map(({ icon: Icon, href, title, body }) => (
              <Link
                key={title}
                href={href}
                className="ent-side-card"
                style={{ display: "block", textDecoration: "none" }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    color: "var(--merah)",
                    marginBottom: 12,
                  }}
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>
                <h3
                  style={{
                    border: 0,
                    padding: 0,
                    margin: "0 0 8px",
                    textTransform: "none",
                    fontSize: 17,
                    color: "var(--ink)",
                    fontFamily: "var(--display)",
                    fontWeight: 800,
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "#b4b1a6",
                  }}
                >
                  {body}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <ClosingCta
        tone="paper"
        kicker="DOCS · AVATAR 06°S"
        title={
          locale === "id"
            ? "DOKUMEN SELESAI. SEKARANG COBA."
            : "DOCS READ. NOW TRY IT."
        }
        copy={
          locale === "id"
            ? "Buka playground API dan kirim request pertama tanpa mendaftar apa pun."
            : "Open the API playground and send a first request without signing up for anything."
        }
        actions={
          <Link className="button button-dark" href={`/${locale}/api-docs`}>
            {locale === "id" ? "Buka playground" : "Open the playground"}
            <ArrowUpRight size={17} />
          </Link>
        }
      />
    </main>
  );
}
