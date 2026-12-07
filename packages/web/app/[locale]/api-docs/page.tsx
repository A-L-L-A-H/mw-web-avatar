import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Terminal } from "lucide-react";
import { ApiPlayground } from "@/components/api-docs/api-playground";
import { ApiDocsHub } from "@/components/api/api-docs-hub";
import {
  Chip,
  ClosingCta,
  JsonLd,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import { API_DOCS_PAGE, API_ENDPOINTS } from "@/lib/site/content/api";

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
    path: "api-docs",
    title:
      locale === "id"
        ? "Dokumen API — referensi & playground"
        : "API Docs — reference & live playground",
    description: locale === "id" ? API_DOCS_PAGE.descId : API_DOCS_PAGE.descEn,
    keywords: [
      "avatar api",
      "api docs",
      "dokumen api",
      "calo api",
      "openai compatible",
    ],
  });
}

export default async function ApiDocsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: locale === "id" ? API_DOCS_PAGE.kickerId : API_DOCS_PAGE.kickerEn,
    title: locale === "id" ? API_DOCS_PAGE.titleId : API_DOCS_PAGE.titleEn,
    desc: locale === "id" ? API_DOCS_PAGE.descId : API_DOCS_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "api-docs",
    name: locale === "id" ? "Referensi API AVATAR" : "AVATAR API Reference",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight={`${API_ENDPOINTS.length} ROUTE · OPENAI-COMPATIBLE`}
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <>
            <Link
              className="button button-dark"
              href={`/${locale}/docs?doc=api-auth`}
            >
              <Terminal size={16} aria-hidden="true" />
              {locale === "id" ? "Panduan otentikasi" : "Auth guide"}
            </Link>
            <Link className="text-link" href={`/${locale}/integrations`}>
              {locale === "id" ? "Katalog integrasi" : "Integrations"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <Section tone="surface" ariaLabelledBy="api-base-title">
        <SectionHead
          index="00"
          id="api-base-title"
          title={locale === "id" ? "Aturan mainnya." : "The ground rules."}
          lead={
            locale === "id"
              ? "Base URL adalah origin yang sedang Anda kunjungi. Respons bertanda no-store. Bila ada batas, angkanya dikirim di header."
              : "The base URL is the origin you are visiting. Responses carry no-store. Where there is a limit, the number is in the header."
          }
          aside={locale === "id" ? "TANPA PENDAFTARAN" : "NO SIGNUP"}
        />
        <div className="ent-badge-list">
          <Chip tone="ok">GET /api/health</Chip>
          <Chip tone="info">X-RateLimit-Remaining</Chip>
          <Chip tone="warn">429 + Retry-After</Chip>
          <Chip>Bearer guest-key</Chip>
          <Chip>OpenAI /v1 dialect</Chip>
          <Chip>no-store</Chip>
        </div>
      </Section>

      <ApiPlayground locale={locale} />

      <ApiDocsHub locale={locale} />

      <Section tone="ink" ariaLabelledBy="api-next-title">
        <div className="ent-two-col">
          <div>
            <div className="section-kicker">
              <span>{locale === "id" ? "LANJUTAN" : "NEXT"}</span>
              <span>06°S · WIB</span>
            </div>
            <h2
              id="api-next-title"
              style={{
                font: "800 clamp(32px, 4vw, 54px) / 0.9 var(--display)",
                letterSpacing: "-0.02em",
                margin: "30px 0 18px",
              }}
            >
              {locale === "id" ? (
                <>
                  DARI PLAYGROUND
                  <br />
                  <span style={{ color: "var(--merah-on-dark)" }}>
                    KE PRODUKSI.
                  </span>
                </>
              ) : (
                <>
                  FROM PLAYGROUND
                  <br />
                  <span style={{ color: "var(--merah-on-dark)" }}>
                    TO PRODUCTION.
                  </span>
                </>
              )}
            </h2>
            <p className="ent-lead" style={{ color: "#d2d0ca" }}>
              {locale === "id"
                ? "Contoh curl di halaman ini bisa langsung ditempel ke SDK apa pun. Kunci tamu gratis cukup untuk mencoba; untuk beban tim, baca paketnya."
                : "The curl snippets here paste straight into any SDK. A free guest key is enough to try; for team load, read the plans."}
            </p>
            <div className="ent-inline-actions">
              <Link className="button button-merah" href={`/${locale}/pricing`}>
                {locale === "id" ? "Lihat paket" : "See the plans"}
                <ArrowUpRight size={16} />
              </Link>
              <Link
                className="text-link"
                href={`/${locale}/docs?doc=api-rate-limits`}
              >
                {locale === "id" ? "Baca batas rate" : "Read rate limits"}
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
          <div className="ent-aside-col">
            <div className="ent-side-card">
              <h3>{locale === "id" ? "Kunci tamu" : "Guest keys"}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65 }}>
                {locale === "id"
                  ? "6 RPM · 30 permintaan per hari · tanpa kartu kredit · 3 kunci per jam per klien."
                  : "6 RPM · 30 requests a day · no card · 3 keys per hour per client."}
              </p>
            </div>
            <div className="ent-side-card">
              <h3>{locale === "id" ? "Kejujuran header" : "Honest headers"}</h3>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65 }}>
                {locale === "id"
                  ? "X-Calo-Lane dan X-Calo-Failover memberi tahu jalur mana yang menjawab dan kapan cadangan mengambil alih."
                  : "X-Calo-Lane and X-Calo-Failover tell you which lane answered and when standby took over."}
              </p>
            </div>
          </div>
        </div>
      </Section>

      <ClosingCta
        tone="paper"
        kicker="API DOCS · AVATAR 06°S"
        title={
          locale === "id"
            ? "PERTANYAAN Sedang MENYATA?"
            : "A QUESTION AT THE WIRE?"
        }
        copy={
          locale === "id"
            ? "Kirim brief dengan endpoint, kode status, dan header yang Anda terima. Kami menjawab dengan contoh yang bisa dijalankan."
            : "Send a brief with the endpoint, status code, and headers you got back. We answer with a runnable example."
        }
        actions={
          <>
            <Link
              className="button button-dark"
              href={`/${locale}/contact?topic=api`}
            >
              {locale === "id" ? "Kirim brief" : "Drop a brief"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/tools`}>
              {locale === "id" ? "Buka tools" : "Open the tools"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
