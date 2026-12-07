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
  const doc = findLegalDoc("privacy")!;
  return buildPageMetadata({
    locale,
    path: "legal/privacy",
    title:
      locale === "id"
        ? "Kebijakan Privasi — AVATAR"
        : "Privacy Policy — AVATAR",
    description: doc.summary[locale],
    keywords: ["privacy policy", "kebijakan privasi", "avatar data", "gdpr"],
    ogImageAlt: "AVATAR privacy policy",
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const doc = findLegalDoc("privacy");
  if (!doc) notFound();
  return <LegalDocView locale={raw as Locale} doc={doc} />;
}
