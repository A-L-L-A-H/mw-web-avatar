import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { HelpCenter } from "@/components/help/help-center";
import { ClosingCta, JsonLd, PageHero } from "@/components/ui/primitives";
import { locales, localizedPath, type Locale } from "@/lib/i18n";
import { L } from "@/lib/site/copy";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import { HELP_PAGE } from "@/lib/site/content/help";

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
    path: "help",
    title:
      locale === "id"
        ? "Pusat Bantuan — jawaban sebelum tiket"
        : "Help Center — AVATAR answers before tickets",
    description: locale === "id" ? HELP_PAGE.descId : HELP_PAGE.descEn,
    keywords: ["avatar help", "pusat bantuan", "faq", "avatar support"],
  });
}

export default async function HelpPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: L(locale, { en: HELP_PAGE.kickerEn, id: HELP_PAGE.kickerId }),
    title: locale === "id" ? HELP_PAGE.titleId : HELP_PAGE.titleEn,
    desc: L(locale, { en: HELP_PAGE.descEn, id: HELP_PAGE.descId }),
  };

  const json = websiteJsonLd({
    locale,
    path: "help",
    name: locale === "id" ? "Pusat Bantuan AVATAR" : "AVATAR Help Center",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        titleLines={hero.title}
        description={hero.desc}
      />

      <HelpCenter locale={locale} />

      <ClosingCta
        tone="paper"
        kicker="HELP · AVATAR 06°S"
        title={L(locale, {
          en: HELP_PAGE.contactTitleEn,
          id: HELP_PAGE.contactTitleId,
        })}
        copy={L(locale, {
          en: HELP_PAGE.contactCopyEn,
          id: HELP_PAGE.contactCopyId,
        })}
        actions={
          <>
            <Link
              className="button button-dark"
              href={localizedPath(locale, "contact?topic=help")}
            >
              {locale === "id" ? "Kirim pertanyaan" : "Send the question"}
              <ArrowUpRight size={17} />
            </Link>
            <Link
              className="text-link"
              href={localizedPath(locale, "community")}
            >
              {locale === "id" ? "Kanal komunitas" : "Community channels"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
