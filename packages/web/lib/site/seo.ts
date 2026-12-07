import type { Metadata } from "next";
import type { Bi } from "@/lib/site/copy";

const siteOrigin = (
  process.env.APP_URL?.trim() || "https://avatar.net.id"
).replace(/\/+$/, "");

export { siteOrigin };

/** Canonical path for a locale-scoped route, e.g. `/en/pricing`. */
export function canonical(locale: string, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return `/${locale}${clean ? `/${clean}` : ""}`;
}

/** hreflang alternates for a path across both supported locales. */
export function languageAlternates(path = ""): Record<string, string> {
  const clean = path.replace(/^\/+/, "");
  return {
    en: `/en${clean ? `/${clean}` : ""}`,
    id: `/id${clean ? `/${clean}` : ""}`,
    "x-default": `/en${clean ? `/${clean}` : ""}`,
  };
}

/**
 * Builds the full per-locale metadata contract used by every enterprise page:
 * title, description, canonical + hreflang, OpenGraph, and Twitter.
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  keywords,
  robots,
  ogImageAlt,
  rss = false,
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  keywords?: string[];
  robots?: Metadata["robots"];
  ogImageAlt?: string;
  rss?: boolean;
}): Metadata {
  const canonicalPath = canonical(locale, path);
  const isId = locale === "id";
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalPath,
      languages: languageAlternates(path),
      ...(rss ? { types: { "application/rss+xml": "/blog/rss.xml" } } : {}),
    },
    robots,
    openGraph: {
      title,
      description,
      url: canonicalPath,
      siteName: "AVATAR",
      locale: isId ? "id_ID" : "en_US",
      alternateLocale: isId ? ["en_US"] : ["id_ID"],
      type,
      ...(type === "article" ? {} : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
      ...(ogImageAlt
        ? { images: [{ url: "/opengraph-image", alt: ogImageAlt }] }
        : {}),
    },
  };
}

/** JSON-LD block rendered through `dangerouslySetInnerHTML` by `<JsonLd>`. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value);
}

export function websiteJsonLd({
  locale,
  path,
  name,
  description,
}: {
  locale: string;
  path: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url: `${siteOrigin}${canonical(locale, path)}`,
    inLanguage: locale,
    isPartOf: {
      "@type": "WebSite",
      name: "AVATAR",
      url: siteOrigin,
    },
  };
}

export function breadcrumbJsonLd({
  locale,
  crumbs,
}: {
  locale: string;
  crumbs: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${siteOrigin}${canonical(locale, crumb.path)}`,
    })),
  };
}

export function faqJsonLd({
  locale,
  items,
}: {
  locale: string;
  items: readonly { question: Bi; answer: Bi }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question[locale as "en" | "id"],
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer[locale as "en" | "id"],
      },
    })),
  };
}

export function productJsonLd({
  locale,
  name,
  description,
  path,
  offers,
}: {
  locale: string;
  name: string;
  description: string;
  path: string;
  offers?: { price: string; priceCurrency: string; priceValidUntil?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: `${siteOrigin}${canonical(locale, path)}`,
    inLanguage: locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    ...(offers
      ? {
          offers: offers.map((offer) => ({
            "@type": "Offer",
            price: offer.price,
            priceCurrency: offer.priceCurrency,
            ...(offer.priceValidUntil
              ? { priceValidUntil: offer.priceValidUntil }
              : {}),
          })),
        }
      : {}),
  };
}
