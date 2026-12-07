import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { StatusBoard } from "@/components/status/status-board";
import {
  ClosingCta,
  JsonLd,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import { STATUS_PAGE } from "@/lib/site/content/status";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = raw === "id" ? "id" : "en";
  return buildPageMetadata({
    locale,
    path: "status",
    title:
      locale === "id"
        ? "Status Sistem — Probe langsung AVATAR"
        : "System Status — AVATAR live probes",
    description:
      locale === "id"
        ? "Papan status langsung: probe nyata ke /api/health setiap 15 detik, riwayat insiden, dan jendela pemeliharaan."
        : "Live status board: real probes against /api/health every 15 seconds, incident history, and maintenance windows.",
    keywords: ["avatar status", "uptime", "status sistem", "incident"],
    robots: { index: true, follow: true },
  });
}

export default async function StatusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: locale === "id" ? STATUS_PAGE.kickerId : STATUS_PAGE.kickerEn,
    title: locale === "id" ? STATUS_PAGE.titleId : STATUS_PAGE.titleEn,
    desc: locale === "id" ? STATUS_PAGE.descId : STATUS_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "status",
    name: locale === "id" ? "Status Sistem AVATAR" : "AVATAR System Status",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight="AUTO-REFRESH · 15s"
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <>
            <Link
              className="button button-dark"
              href={`/${locale}/docs?doc=deployment`}
            >
              {locale === "id"
                ? "Pasang monitor Anda"
                : "Wire your own monitor"}
              <ArrowUpRight size={17} />
            </Link>
            <Link
              className="text-link"
              href={`/${locale}/contact?topic=incident`}
            >
              {locale === "id" ? "Lapor insiden" : "Report an incident"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <StatusBoard locale={locale} />

      <Section ariaLabelledBy="status-notes-title">
        <SectionHead
          index="03"
          id="status-notes-title"
          title={locale === "id" ? "Cara kami melaporkan." : "How we report."}
          lead={
            locale === "id"
              ? "Aturan yang sama di status dan di changelog: waktu, dampak, penyebab, tindakan. Bukan 'kami sedang menyelidiki' yang dibiarkan menggantung berhari-hari."
              : "Same rule on the status page as in the changelog: time, impact, cause, action. Not a 'we are investigating' left hanging for days."
          }
        />
        <div className="ent-grid ent-grid--3">
          {(locale === "id"
            ? [
                {
                  title: "Apa adanya",
                  body: "Kalau subsistem jalan di mode sandbox atau terisolasi sengaja, itu ditulis apa adanya — bukan hijau palsu.",
                },
                {
                  title: "Bisa diaudit",
                  body: "Endpoint /api/health publik, no-store, bisa Anda poll sendiri. Angka di halaman ini berasal dari situ.",
                },
                {
                  title: "Ditutup dengan bukti",
                  body: "Setiap insiden ditutup dengan langkah tindak lanjut, bukan sekadar 'sudah normal kembali'.",
                },
              ]
            : [
                {
                  title: "As it is",
                  body: "If a subsystem is deliberately in sandbox or isolated mode, we say so — no fake green.",
                },
                {
                  title: "Auditable",
                  body: "The /api/health endpoint is public and no-store; you can poll it yourself. Figures on this page come from it.",
                },
                {
                  title: "Closed with evidence",
                  body: "Each incident closes with a follow-up action, not just a 'back to normal'.",
                },
              ]
          ).map((item, index) => (
            <article className="ent-card" key={item.title}>
              <div className="ent-card-top">
                <span className="ent-card-index">0{index + 1}</span>
              </div>
              <h3 className="ent-card-title">{item.title}</h3>
              <div className="ent-card-desc">
                <p>{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <ClosingCta
        tone="paper"
        kicker="STATUS · AVATAR 06°S"
        title={locale === "id" ? "KALAU HIJAU TAPI ANEH." : "GREEN BUT ODD."}
        copy={
          locale === "id"
            ? "Kalau probe bilang normal tapi Anda masih mengalami masalah, itu tetap bug. Beri tahu kami dengan detail yang konkret."
            : "If the probe says normal but you are still hitting an issue, that is still a bug. Tell us with the concrete details."
        }
        actions={
          <Link
            className="button button-dark"
            href={`/${locale}/contact?topic=incident`}
          >
            {locale === "id" ? "Lapor ke meja" : "Report it to the bench"}
            <ArrowUpRight size={17} />
          </Link>
        }
      />
    </main>
  );
}
