import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Rss } from "lucide-react";
import {
  Chip,
  ClosingCta,
  JsonLd,
  PageHero,
  Section,
} from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { L } from "@/lib/site/copy";
import {
  buildPageMetadata,
  breadcrumbJsonLd,
  websiteJsonLd,
} from "@/lib/site/seo";
import {
  BLOG_CATEGORIES,
  findPost,
  postsByDate,
} from "@/lib/site/content/blog";

export function generateStaticParams() {
  const slugs = postsByDate().map((post) => post.slug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw === "id" ? "id" : "en";
  const post = findPost(slug);
  if (!post) return {};
  return buildPageMetadata({
    locale,
    path: `blog/${slug}`,
    title: post.title[locale],
    description: post.excerpt[locale],
    type: "article",
    keywords: [...post.tags],
    rss: true,
  });
}

function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(
    locale === "id" ? "id-ID" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  );
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: raw, slug } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;
  const post = findPost(slug);
  if (!post) notFound();

  const categoryLabel = BLOG_CATEGORIES.find(
    (entry) => entry.id === post.category,
  )?.label;
  const others = postsByDate()
    .filter((entry) => entry.slug !== post.slug)
    .slice(0, 3);

  const json = [
    websiteJsonLd({
      locale,
      path: `blog/${slug}`,
      name: post.title[locale],
      description: post.excerpt[locale],
    }),
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title.en,
      description: post.excerpt.en,
      datePublished: post.date,
      dateModified: post.date,
      inLanguage: locale,
      keywords: post.tags.join(", "),
      articleSection: post.category,
      author: {
        "@type": "Organization",
        name: "AVATAR Systems Workshop",
      },
      publisher: {
        "@type": "Organization",
        name: "AVATAR",
      },
    },
    breadcrumbJsonLd({
      locale,
      crumbs: [
        { name: "Blog", path: "blog" },
        { name: post.title.en, path: `blog/${slug}` },
      ],
    }),
  ];

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={`${formatDate(post.date, locale)} · ${
          categoryLabel ? L(locale, categoryLabel) : "NOTE"
        }`}
        kickerRight={`${post.readMinutes} ${
          locale === "id" ? "MENIT BACA" : "MIN READ"
        }`}
        titleLines={wrapTitle(post.title[locale])}
        description={post.excerpt[locale]}
        actions={
          <>
            <Link className="text-link" href={`/${locale}/blog`}>
              <ArrowLeft size={15} aria-hidden="true" />
              {locale === "id" ? "Semua catatan" : "All notes"}
            </Link>
            <a className="text-link" href={`/${locale}/blog/rss.xml`} download>
              <Rss size={15} aria-hidden="true" />
              RSS
            </a>
          </>
        }
      />

      <Section ariaLabelledBy="post-body-title">
        <div className="ent-blog-layout">
          <article className="ent-prose" aria-labelledby="post-body-title">
            <div className="ent-badge-list" style={{ marginBottom: 26 }}>
              {post.tags.map((tag) => (
                <Chip key={tag} tone="neutral">
                  #{tag}
                </Chip>
              ))}
            </div>
            <div className="section-kicker">
              <span id="post-body-title">
                AVATAR · {post.category.toUpperCase()}
              </span>
              <span>{formatDate(post.date, locale)}</span>
            </div>
            {post.body.map((paragraph) => (
              <p key={paragraph.en} style={{ marginTop: 22 }}>
                {L(locale, paragraph)}
              </p>
            ))}
            <div className="ent-callout" style={{ marginTop: 40 }}>
              <strong>
                {locale === "id"
                  ? "Sesuatu yang salah?"
                  : "Something wrong here?"}
              </strong>
              {locale === "id"
                ? "Catatan ini adalah catatan kerja, bukan dokumen hukum. Kalau ada bagian yang sudah usang atau ternyata keliru, kirim koreksi dan kami perbaiki terang-terangan."
                : "This is a working note, not a legal document. If any part has gone stale or is simply wrong, send a correction and we will fix it in the open."}
            </div>
            <div className="ent-inline-actions">
              <Link
                className="button button-dark"
                href={`/${locale}/contact?topic=correction`}
              >
                {locale === "id" ? "Kirim koreksi" : "Send a correction"}
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </article>

          <aside
            className="ent-aside-col"
            aria-label={locale === "id" ? "Catatan lain" : "More notes"}
          >
            <div className="ent-side-card">
              <h3>{locale === "id" ? "Catatan lain" : "More notes"}</h3>
              <ul className="ent-side-list">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link href={`/${locale}/blog/${other.slug}`}>
                      <span>{other.title[locale]}</span>
                      <span className="ent-mono-note">{other.date}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ent-side-card">
              <h3>{locale === "id" ? "Ikuti" : "Follow along"}</h3>
              <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.6 }}>
                {locale === "id"
                  ? "Taruh feed-nya di pembaca RSS favorit Anda. Tanpa newsletter, tanpa pop-up."
                  : "Point your favourite reader at the feed. No newsletter, no pop-up."}
              </p>
              <a
                className="text-link"
                href={`/${locale}/blog/rss.xml`}
                download
              >
                <Rss size={14} aria-hidden="true" />
                blog/rss.xml
              </a>
            </div>
          </aside>
        </div>
      </Section>

      <ClosingCta
        tone="paper"
        kicker="BLOG · AVATAR 06°S"
        title={locale === "id" ? "SELESAI BACA?" : "FINISHED READING?"}
        copy={
          locale === "id"
            ? "Balik ke feed untuk catatan lain, atau langsung ke dokumentasi kalau yang Anda cari caranya."
            : "Back to the feed for more notes, or straight to the docs if what you wanted was the how-to."
        }
        actions={
          <>
            <Link className="button button-dark" href={`/${locale}/blog`}>
              {locale === "id" ? "Balik ke feed" : "Back to the feed"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/docs`}>
              {locale === "id" ? "Dokumentasi" : "Documentation"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}

/** Break a headline into at most three balanced lines for the hero. */
function wrapTitle(title: string): string[] {
  const words = title.split(" ");
  if (words.length <= 3) return [title];
  const perLine = Math.ceil(words.length / 3);
  const lines: string[] = [];
  for (let i = 0; i < words.length; i += perLine) {
    lines.push(words.slice(i, i + perLine).join(" "));
  }
  return lines;
}
