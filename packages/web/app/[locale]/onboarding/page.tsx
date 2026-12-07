import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { OnboardingFlow } from "@/components/onboarding/onboarding-flow";
import { ClosingCta, JsonLd, PageHero } from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import { ONBOARDING_PAGE } from "@/lib/site/content/onboarding";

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
    path: "onboarding",
    title:
      locale === "id"
        ? "Onboarding — dari nol ke yang beneran jalan"
        : "Onboarding — from zero to something that works",
    description:
      locale === "id" ? ONBOARDING_PAGE.descId : ONBOARDING_PAGE.descEn,
    keywords: ["avatar onboarding", "panduan", "mulai", "user", "admin"],
    robots: { index: true, follow: true },
  });
}

export default async function OnboardingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker:
      locale === "id" ? ONBOARDING_PAGE.kickerId : ONBOARDING_PAGE.kickerEn,
    title: locale === "id" ? ONBOARDING_PAGE.titleId : ONBOARDING_PAGE.titleEn,
    desc: locale === "id" ? ONBOARDING_PAGE.descId : ONBOARDING_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "onboarding",
    name: locale === "id" ? "Onboarding AVATAR" : "AVATAR Onboarding",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight={locale === "id" ? "EMPAT LANGKAH" : "FOUR STEPS"}
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <>
            <Link className="button button-dark" href={`/${locale}/docs`}>
              {locale === "id" ? "Buka dokumentasi" : "Open the docs"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/contact`}>
              {locale === "id" ? "Tanya kami" : "Ask us a thing"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <OnboardingFlow locale={locale} />

      <ClosingCta
        tone="paper"
        kicker="ONBOARDING · AVATAR 06°S"
        title={
          locale === "id" ? "NYANGKUT? NGGAK PAKAI DRAMA." : "STUCK? NO DRAMA."
        }
        copy={
          locale === "id"
            ? "Langkah mana pun yang bikin geleng-geleng, lempar ke meja kami. Atau baca dokumentasinya dulu — terserah, kami nggak ngawasin."
            : "Whichever step makes you scratch your head, drop it on our bench. Or read the docs first — your call, we are not watching."
        }
        actions={
          <>
            <Link className="button button-dark" href={`/${locale}/contact`}>
              {locale === "id" ? "Lempar ke meja kami" : "Drop it on the bench"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/docs`}>
              {locale === "id" ? "Baca dokumentasi" : "Read the docs"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
