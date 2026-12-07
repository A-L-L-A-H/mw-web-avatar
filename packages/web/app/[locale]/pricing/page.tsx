import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  ClosingCta,
  FeatureCard,
  JsonLd,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";
import { PricingTiers } from "@/components/pricing/pricing-tiers";
import { locales, type Locale } from "@/lib/i18n";
import { bi, L } from "@/lib/site/copy";
import {
  buildPageMetadata,
  faqJsonLd,
  productJsonLd,
  websiteJsonLd,
} from "@/lib/site/seo";
import {
  PRICING_FAQ,
  PRICING_MATRIX,
  PRICING_PAGE,
  PRICING_TIERS,
} from "@/lib/site/content/pricing";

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
    path: "pricing",
    title:
      locale === "id"
        ? "Harga — Paket AVATAR (Free, Pro, Enterprise)"
        : "Pricing — AVATAR plans (Free, Pro, Enterprise)",
    description:
      locale === "id"
        ? "Tiga paket AVATAR dengan matriks fitur lengkap, FAQ jujur, dan tanpa asterisk tersembunyi. Free untuk mulai, Pro untuk tim, Enterprise on-prem."
        : "Three AVATAR tiers with a full feature matrix and an honest FAQ — no hidden asterisks. Free to start, Pro for teams, Enterprise on-prem.",
    keywords: [
      "avatar pricing",
      "calo ai pricing",
      "radar e-isp pricing",
      "harga avatar",
    ],
    type: "website",
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: locale === "id" ? PRICING_PAGE.kickerId : PRICING_PAGE.kickerEn,
    title: locale === "id" ? PRICING_PAGE.titleId : PRICING_PAGE.titleEn,
    desc: locale === "id" ? PRICING_PAGE.descId : PRICING_PAGE.descEn,
  };

  const faqJson = faqJsonLd({ locale, items: PRICING_FAQ });
  const plansJson = productJsonLd({
    locale,
    name: "AVATAR plans",
    description: hero.desc,
    path: "pricing",
    offers: [
      {
        price: "0",
        priceCurrency: locale === "id" ? "IDR" : "USD",
        priceValidUntil: "2027-12-31",
      },
      {
        price: locale === "id" ? "249000" : "16",
        priceCurrency: locale === "id" ? "IDR" : "USD",
        priceValidUntil: "2027-12-31",
      },
    ],
  });
  const pageJson = websiteJsonLd({
    locale,
    path: "pricing",
    name: locale === "id" ? "Harga AVATAR" : "AVATAR Pricing",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={[pageJson, plansJson, faqJson]} />

      <PageHero
        kicker={hero.kicker}
        kickerRight="AVATAR · 06°S · MERAH PERAK"
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <>
            <Link className="button button-dark" href="/contact?topic=pro">
              {locale === "id" ? "Bicarakan paketnya" : "Talk through a plan"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href="/docs">
              {locale === "id" ? "Baca dokumentasi" : "Read the docs"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <Section ariaLabelledBy="pricing-tiers-title">
        <SectionHead
          index="01"
          id="pricing-tiers-title"
          title={
            locale === "id"
              ? "Tiga tingkat, satu hati."
              : "Three tiers, one heart."
          }
          lead={
            locale === "id"
              ? "Saklar bulanan/tahunan menyesuaikan harga. Tahunan dihitung dua bulan gratis — bukan trik, cuma matematika."
              : "The monthly/yearly switch adjusts the totals. Yearly bills two months free — not a trick, just arithmetic."
          }
          aside={locale === "id" ? "HARGA SEBELUM PAJAK" : "PRICES BEFORE TAX"}
        />
        <Reveal>
          <PricingTiers locale={locale} tiers={PRICING_TIERS} />
        </Reveal>
        <p className="ent-mono-note" style={{ marginTop: 18 }}>
          {locale === "id"
            ? "IDR untuk tim Indonesia · USD untuk invoice internasional · QRIS & transfer bank diterima"
            : "IDR for Indonesian teams · USD for international invoices · QRIS & bank transfer accepted"}
        </p>
      </Section>

      <Section tone="surface" ariaLabelledBy="pricing-matrix-title">
        <SectionHead
          index="02"
          id="pricing-matrix-title"
          title={locale === "id" ? "Matriks fiturnya." : "The feature matrix."}
          lead={
            locale === "id"
              ? "Semua yang membedakan paket, di satu tabel. Kalau ada baris yang terasa disembunyikan, itu bug — kabari kami."
              : "Everything that separates the tiers, in one table. If a row feels buried, that is a bug — tell us."
          }
          aside={locale === "id" ? "BANDINGKAN DULU" : "COMPARE FIRST"}
        />
        <div className="ent-scroll-x">
          <table className="ent-matrix">
            <caption>
              {locale === "id"
                ? "Perbandingan paket Free / Pro / Enterprise"
                : "Free / Pro / Enterprise tier comparison"}
            </caption>
            <thead>
              <tr>
                <th scope="col">{locale === "id" ? "Fitur" : "Feature"}</th>
                <th scope="col">FREE</th>
                <th scope="col">PRO</th>
                <th scope="col">ENTERPRISE</th>
              </tr>
            </thead>
            <tbody>
              {PRICING_MATRIX.map((group) => (
                <Fragment key={group.label}>
                  <tr className="ent-matrix-group">
                    <th scope="colgroup" colSpan={4}>
                      {group.label}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={`${group.label}-${row.label.en}`}>
                      <th scope="row">{L(locale, row.label)}</th>
                      {row.values.map((value, i) => (
                        <td
                          key={i}
                          className={
                            value === "Yes" || value === "yes"
                              ? "is-yes"
                              : value === "No"
                                ? "is-no"
                                : undefined
                          }
                        >
                          {value === "No"
                            ? locale === "id"
                              ? "Tidak"
                              : "No"
                            : value === "Yes"
                              ? locale === "id"
                                ? "Ya"
                                : "Yes"
                              : value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section ariaLabelledBy="pricing-included-title">
        <SectionHead
          index="03"
          id="pricing-included-title"
          title={locale === "id" ? "Yang selalu ikut." : "Always included."}
          lead={
            locale === "id"
              ? "Tidak tergantung paket mana pun — ini bagian dari cara kerja bengkel."
              : "Regardless of tier — this is just how the workshop runs."
          }
        />
        <Reveal>
          <div className="ent-grid ent-grid--3">
            {(
              [
                {
                  title:
                    locale === "id"
                      ? "Tanpa kartu untuk mulai"
                      : "No card to start",
                  body:
                    locale === "id"
                      ? "Kunci tamu CALO dicetak tanpa kartu kredit. Batasnya transparan sejak menit pertama."
                      : "CALO guest keys mint without a credit card. The ceilings are transparent from minute one.",
                },
                {
                  title:
                    locale === "id"
                      ? "Data di rumah Anda"
                      : "Data stays at home",
                  body:
                    locale === "id"
                      ? "RADAR dan E-ISP berjalan di perangkat Anda. Nggak ada kanal telemetry yang bisa diaktifkan diam-diam."
                      : "RADAR and E-ISP run on your hardware. There is no telemetry channel that can be switched on quietly.",
                },
                {
                  title:
                    locale === "id" ? "Jawaban manusia" : "A human answers",
                  body:
                    locale === "id"
                      ? "Brief dijawab manusia dari bengkel, biasanya dalam satu hari kerja — bukan chatbot berputar."
                      : "Briefs are answered by a person from the bench, usually within a business day — not a spinning bot.",
                },
              ] as const
            ).map((item, i) => (
              <FeatureCard
                key={item.title}
                index={`0${i + 1}`}
                title={item.title}
                description={item.body}
                as="article"
                headingLevel="h3"
              />
            ))}
          </div>
        </Reveal>
      </Section>

      <Section tone="surface" ariaLabelledBy="pricing-faq-title">
        <SectionHead
          index="04"
          id="pricing-faq-title"
          title={locale === "id" ? "Pertanyaan yang jujur." : "The honest FAQ."}
          lead={
            locale === "id"
              ? "Ditulis seperti untuk orang, bukan untuk auditor kontrak."
              : "Written like it is for people, not contract auditors."
          }
        />
        <div className="ent-faq">
          {PRICING_FAQ.map((item) => (
            <details key={item.question.en}>
              <summary>{L(locale, item.question)}</summary>
              <div className="ent-faq-body">
                <p>{L(locale, item.answer)}</p>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <ClosingCta
        tone="merah"
        kicker={locale === "id" ? "05 · GILIRAN ANDA" : "05 · YOUR TURN"}
        title={
          locale === "id"
            ? "BELUM TAU YANG MANA COCOK?"
            : "NOT SURE WHICH ONE FITS?"
        }
        copy={
          locale === "id"
            ? "Ceritakan ukuran tim, jumlah router, dan beban pemakaian API-nya. Kami yang pasangkan — bukan mendorong paket termahal."
            : "Tell us the team size, the router count, and the API load. We will match the tier — not upsell you the most expensive one."
        }
        actions={
          <>
            <Link className="button button-dark" href="/contact?topic=pricing">
              {locale === "id" ? "Lempar brief" : "Drop a brief"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href="/status">
              {locale === "id" ? "Lihat status sistem" : "See system status"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
