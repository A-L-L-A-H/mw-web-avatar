import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Rss } from "lucide-react";
import { BlogIndex } from "@/components/blog/blog-index";
import {
  ClosingCta,
  JsonLd,
  PageHero,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata, websiteJsonLd } from "@/lib/site/seo";
import { BLOG_PAGE, BLOG_POSTS } from "@/lib/site/content/blog";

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
    path: "blog",
    title:
      locale === "id"
        ? "Blog — Changelog & Catatan Lapangan AVATAR"
        : "Blog — AVATAR changelog & field notes",
    description:
      locale === "id"
        ? "Catatan rilis, advis keamanan, dan catatan lapangan jujur dari bengkel AVATAR. Tanpa artikel sampah, tanpa growth-hack."
        : "Release notes, security advisories, and honest field notes from the AVATAR workshop. No filler, no growth-hack.",
    keywords: [
      "avatar changelog",
      "avatar blog",
      "field notes",
      "catatan lapangan",
    ],
    type: "article",
    rss: true,
  });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!locales.includes(raw as Locale)) notFound();
  const locale = raw as Locale;

  const hero = {
    kicker: locale === "id" ? BLOG_PAGE.kickerId : BLOG_PAGE.kickerEn,
    title: locale === "id" ? BLOG_PAGE.titleId : BLOG_PAGE.titleEn,
    desc: locale === "id" ? BLOG_PAGE.descId : BLOG_PAGE.descEn,
  };

  const json = websiteJsonLd({
    locale,
    path: "blog",
    name: locale === "id" ? "Blog AVATAR" : "AVATAR Blog",
    description: hero.desc,
  });

  const latest = [...BLOG_POSTS]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  return (
    <main id="main-content">
      <JsonLd data={json} />

      <PageHero
        kicker={hero.kicker}
        kickerRight={`${BLOG_POSTS.length} ${
          locale === "id" ? "CATATAN" : "NOTES"
        } · RSS`}
        titleLines={hero.title}
        description={hero.desc}
        actions={
          <>
            <a
              className="button button-dark"
              href={`/${locale}/blog/rss.xml`}
              download
            >
              <Rss size={16} aria-hidden="true" />
              {locale === "id" ? "Ikuti via RSS" : "Follow via RSS"}
            </a>
            <Link className="text-link" href={`/${locale}/docs`}>
              {locale === "id" ? "Baca dokumentasi" : "Read the docs"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <BlogIndex locale={locale} />

      <Section tone="surface" ariaLabelledBy="blog-latest-title">
        <SectionHead
          index="02"
          id="blog-latest-title"
          title={locale === "id" ? "Tiga teratas." : "The top three."}
          lead={
            locale === "id"
              ? "Kalau cuma punya waktu untuk tiga, baca ini — rilis terbaru yang paling mengubah perilaku sistem."
              : "If you only have time for three, read these — the newest releases that actually changed system behaviour."
          }
          aside={locale === "id" ? "URUT TANGGAL" : "BY DATE"}
        />
        <div className="ent-rows">
          {latest.map((post, index) => (
            <article className="ent-row" key={post.slug}>
              <span className="ent-row-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="ent-row-title">
                <Link href={`/${locale}/blog/${post.slug}`}>
                  {locale === "id" ? post.title.id : post.title.en}
                </Link>
              </h3>
              <p className="ent-row-copy">
                {locale === "id" ? post.excerpt.id : post.excerpt.en}
              </p>
              <span className="ent-row-end">
                <span className="ent-mono-note">{post.date}</span>
              </span>
            </article>
          ))}
        </div>
      </Section>

      <ClosingCta
        tone="paper"
        kicker="BLOG · AVATAR 06°S"
        title={
          locale === "id" ? "ADA YANG KAMI LEWAT?" : "DID WE MISS SOMETHING?"
        }
        copy={
          locale === "id"
            ? "Punya laporan bug, ide, atau koreksi untuk catatan kami? Kirim lewat brief — kami baca semuanya."
            : "Got a bug report, an idea, or a correction to one of our notes? Send it as a brief — we read every one."
        }
        actions={
          <>
            <Link
              className="button button-dark"
              href={`/${locale}/contact?topic=blog`}
            >
              {locale === "id" ? "Kirim brief" : "Drop a brief"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/community`}>
              {locale === "id" ? "Kanal komunitas" : "Community channels"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />
    </main>
  );
}
