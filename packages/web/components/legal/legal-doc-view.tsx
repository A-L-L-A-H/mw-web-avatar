import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  ClosingCta,
  JsonLd,
  PageHero,
  Section,
} from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import { breadcrumbJsonLd, websiteJsonLd } from "@/lib/site/seo";
import {
  LEGAL_DOCS,
  LEGAL_INDEX,
  type LegalDoc,
} from "@/lib/site/content/legal";

function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(
    locale === "id" ? "id-ID" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );
}

/**
 * Shared renderer for `/legal/privacy` and `/legal/terms`: hero, document
 * nav, single-column article with anchored headings, and a related-doc rail.
 */
export function LegalDocView({
  locale,
  doc,
}: {
  locale: Locale;
  doc: LegalDoc;
}) {
  const other = LEGAL_DOCS.find((entry) => entry.id !== doc.id)!;
  const json = [
    websiteJsonLd({
      locale,
      path: `legal/${doc.slug}`,
      name: doc.title[locale],
      description: doc.summary[locale],
    }),
    breadcrumbJsonLd({
      locale,
      crumbs: [
        { name: "Legal", path: "legal" },
        { name: doc.title.en, path: `legal/${doc.slug}` },
      ],
    }),
  ];

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={`LEGAL · ${doc.title.en.toUpperCase()}`}
        kickerRight={
          locale === "id"
            ? `BERLAKU ${formatDate(doc.effective, locale).toUpperCase()}`
            : `EFFECTIVE ${formatDate(doc.effective, locale).toUpperCase()}`
        }
        titleLines={titleLines(doc.title[locale])}
        description={doc.summary[locale]}
        actions={
          <Link className="text-link" href={`/${locale}/legal`}>
            {locale === "id" ? "Semua dokumen hukum" : "All legal documents"}
            <ArrowUpRight size={15} />
          </Link>
        }
      />

      <Section ariaLabelledBy="legal-body-title">
        <div className="ent-blog-layout">
          <article className="ent-prose" aria-labelledby="legal-body-title">
            <div className="ent-callout ent-callout--info">
              <strong>
                {locale === "id" ? "Dalam bahasa manusia" : "In plain language"}
              </strong>
              {locale === "id"
                ? "Dokumen ini ditulis untuk dibaca, bukan untuk dilewati. Kalau ada kalimat yang terasa seperti jebakan, itu kegagalan tulis kami — kabari."
                : "This document is written to be read, not skipped. If a sentence reads like a trap, that is our writing failing — tell us."}
            </div>

            <nav
              className="ent-legal-toc"
              aria-label={locale === "id" ? "Daftar isi" : "Table of contents"}
            >
              <p className="ent-field-label">
                {locale === "id" ? "Daftar isi" : "Table of contents"}
              </p>
              <ol>
                {doc.sections.map((section, index) => (
                  <li key={section.heading.en}>
                    <a href={`#s-${index}`}>
                      <span className="ent-legal-toc-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {L(locale, section.heading)}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {doc.sections.map((section, index) => (
              <section key={section.heading.en} style={{ marginTop: 46 }}>
                <h2 id={`s-${index}`}>
                  <span className="ent-legal-secnum">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {L(locale, section.heading)}
                </h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph.en}>{L(locale, paragraph)}</p>
                ))}
              </section>
            ))}

            <div className="ent-callout" style={{ marginTop: 46 }}>
              <strong>
                {locale === "id" ? "Terakhir diperbarui" : "Last updated"}
              </strong>
              {formatDate(doc.updated, locale)}
            </div>
          </article>

          <aside
            className="ent-aside-col"
            aria-label={
              locale === "id" ? "Dokumen terkait" : "Related documents"
            }
          >
            <div className="ent-side-card">
              <h3>{locale === "id" ? "Dokumen lain" : "Other documents"}</h3>
              <ul className="ent-side-list">
                <li>
                  <Link href={`/${locale}/legal/${other.slug}`}>
                    <span>{L(locale, other.title)}</span>
                    <span className="ent-mono-note">
                      {formatDate(other.updated, locale)}
                    </span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="ent-side-card">
              <h3>{locale === "id" ? "Inti aturannya" : "The core rules"}</h3>
              <ul className="ent-legal-bullets">
                {(locale === "id"
                  ? [
                      "Data Anda tetap milik Anda.",
                      "Tidak ada pelatihan model atas prompt Anda.",
                      "Tidak ada penjualan data ke pihak ketiga.",
                      "Perubahan diumumkan 14 hari sebelum berlaku.",
                    ]
                  : [
                      "Your data stays yours.",
                      "No model training on your prompts.",
                      "No selling data to third parties.",
                      "Changes are announced 14 days ahead.",
                    ]
                ).map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <ClosingCta
        tone="surface"
        kicker={`LEGAL · ${LEGAL_INDEX.titleEn.join(" ")}`}
        title={locale === "id" ? "ADA YANG BELUM JELAS?" : "SOMETHING UNCLEAR?"}
        copy={
          locale === "id"
            ? "Kalau satu kalimat pun terasa ambigu untuk Anda, kalimat itu gagal untuk pembaca lain juga. Tanyakan — kami perbaiki dokumennya, bukan menambah pengecualian."
            : "If even one sentence reads as ambiguous to you, it failed for other readers too. Ask — we will fix the document, not add an exception."
        }
        actions={
          <Link
            className="button button-dark"
            href={`/${locale}/contact?topic=legal`}
          >
            {locale === "id" ? "Tanyakan" : "Ask about it"}
            <ArrowUpRight size={17} />
          </Link>
        }
      />
    </main>
  );
}

function titleLines(title: string): string[] {
  const words = title.split(" ");
  if (words.length <= 3) return [title];
  const pivot = Math.ceil(words.length / 2);
  return [words.slice(0, pivot).join(" "), words.slice(pivot).join(" ")];
}
