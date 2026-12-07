import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { IntegrationsHub } from "@/components/integrations/integrations-hub";
import { ClosingCta, JsonLd, PageHero } from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import {
  INTEGRATIONS,
  INTEGRATIONS_PAGE,
} from "@/lib/site/content/integrations";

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
    path: "integrations",
    title:
      locale === "id"
        ? "Integrasi — colokkan bengkelnya"
        : "Integrations — plug the AVATAR workshop in",
    description:
      locale === "id" ? INTEGRATIONS_PAGE.descId : INTEGRATIONS_PAGE.descEn,
    keywords: [
      "avatar integrations",
      "integrasi",
      "mikrotik",
      "qris",
      "webhook",
      "openai sdk",
    ],
  });
}

export default async function IntegrationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker:
      locale === "id" ? INTEGRATIONS_PAGE.kickerId : INTEGRATIONS_PAGE.kickerEn,
    title:
      locale === "id" ? INTEGRATIONS_PAGE.titleId : INTEGRATIONS_PAGE.titleEn,
    desc: locale === "id" ? INTEGRATIONS_PAGE.descId : INTEGRATIONS_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "integrations",
    name: locale === "id" ? "Integrasi AVATAR" : "AVATAR Integrations",
    description: hero.desc,
  });

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight={`${INTEGRATIONS.length} TOTAL`}
        titleLines={hero.title}
        description={hero.desc}
      />

      <IntegrationsHub locale={locale} />

      <ClosingCta
        tone="paper"
        kicker="INTEGRATIONS · AVATAR 06°S"
        title={locale === "id" ? "COLOK ATAU TANYA." : "WIRE IT OR ASK."}
        copy={
          locale === "id"
            ? "Alatnya sudah di daftar? Mulai dari dokumentasi. Belum ada? Kirim brief dengan nama alat dan alur kerjanya — kalau masuk akal, kami sambungkan."
            : "Tool already listed? Start with the docs. Not there? Send a brief with the tool name and workflow — if it makes sense, we wire it."
        }
        actions={
          <>
            <Link
              className="button button-dark"
              href={`/${locale}/contact?topic=integrations`}
            >
              {locale === "id" ? "Ajukan integrasi" : "Request an integration"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/api-docs`}>
              {locale === "id"
                ? "Baca referensi API"
                : "Read the API reference"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
