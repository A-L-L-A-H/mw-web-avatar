import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { CommunityHub } from "@/components/community/community-hub";
import { ClosingCta, JsonLd, PageHero } from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import { COMMUNITY_PAGE } from "@/lib/site/content/community";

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
    path: "community",
    title:
      locale === "id"
        ? "Komunitas — mari duduk di meja oprek"
        : "Community — come sit at the AVATAR bench",
    description:
      locale === "id" ? COMMUNITY_PAGE.descId : COMMUNITY_PAGE.descEn,
    keywords: ["avatar community", "komunitas", "github", "brief", "discord"],
  });
}

export default async function CommunityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: locale === "id" ? COMMUNITY_PAGE.kickerId : COMMUNITY_PAGE.kickerEn,
    title: locale === "id" ? COMMUNITY_PAGE.titleId : COMMUNITY_PAGE.titleEn,
    desc: locale === "id" ? COMMUNITY_PAGE.descId : COMMUNITY_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "community",
    name: locale === "id" ? "Komunitas AVATAR" : "AVATAR Community",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight="06°S · OPEN BENCH"
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <Link
            className="button button-dark"
            href={`/${locale}/contact?topic=community`}
          >
            {locale === "id" ? "Lempar brief" : "Drop a brief"}
            <ArrowUpRight size={17} />
          </Link>
        }
      />

      <CommunityHub locale={locale} />

      <ClosingCta
        tone="paper"
        kicker="COMMUNITY · AVATAR 06°S"
        title={
          locale === "id"
            ? "MAMPIR, JANGAN CUMA LIAT."
            : "STOP BY, DON'T JUST LOOK."
        }
        copy={
          locale === "id"
            ? "Punya bug, koreksi dokumentasi, atau ide aneh? Meja kami sudah dipel — pilih pintu yang paling nyaman."
            : "Got a bug, a docs correction, or a weird idea? The bench is swept — pick whichever door fits."
        }
        actions={
          <>
            <Link
              className="button button-dark"
              href={`/${locale}/contact?topic=community`}
            >
              {locale === "id" ? "Kirim brief" : "Drop a brief"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/status`}>
              {locale === "id" ? "Cek status sistem" : "Check system status"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
