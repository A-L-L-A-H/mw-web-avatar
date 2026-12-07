import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocView } from "@/components/legal/legal-doc-view";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/site/seo";
import { findLegalDoc } from "@/lib/site/content/legal";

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
  const doc = findLegalDoc("terms")!;
  return buildPageMetadata({
    locale,
    path: "legal/terms",
    title:
      locale === "id"
        ? "Ketentuan Layanan — AVATAR"
        : "Terms of Service — AVATAR",
    description: doc.summary[locale],
    keywords: ["terms of service", "ketentuan layanan", "avatar terms"],
    ogImageAlt: "AVATAR terms of service",
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const doc = findLegalDoc("terms");
  if (!doc) notFound();
  return <LegalDocView locale={raw as Locale} doc={doc} />;
}
