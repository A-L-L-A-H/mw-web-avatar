"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Rss } from "lucide-react";
import {
  Chip,
  FeatureCard,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
} from "@/lib/site/content/blog";

const PAGE_SIZE = 6;

function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(
    locale === "id" ? "id-ID" : "en-GB",
    { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  );
}

export function BlogIndex({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState<BlogCategory | "all">("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      category === "all"
        ? BLOG_POSTS
        : BLOG_POSTS.filter((post) => post.category === category),
    [category],
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const visible = filtered.slice(
    (current - 1) * PAGE_SIZE,
    current * PAGE_SIZE,
  );

  const countLabel =
    locale === "id"
      ? `${filtered.length} catatan`
      : `${filtered.length} ${filtered.length === 1 ? "note" : "notes"}`;

  return (
    <Section ariaLabelledBy="blog-feed-title">
      <SectionHead
        index="01"
        id="blog-feed-title"
        title={locale === "id" ? "Catatan terbaru." : "Latest notes."}
        lead={
          locale === "id"
            ? "Saring per kategori, atau taruh halaman ini di pembaca RSS favorit Anda — feed-nya nyata."
            : "Filter by category, or point your favourite reader at the feed — the feed is real."
        }
        aside={countLabel}
      />

      <div className="blog-toolbar">
        <div
          className="ent-tabs"
          role="tablist"
          aria-label={locale === "id" ? "Kategori catatan" : "Note categories"}
        >
          <button
            type="button"
            role="tab"
            className="ent-tab"
            aria-selected={category === "all"}
            onClick={() => {
              setCategory("all");
              setPage(1);
            }}
          >
            {locale === "id" ? "Semua" : "All"}
          </button>
          {BLOG_CATEGORIES.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              className="ent-tab"
              aria-selected={category === entry.id}
              onClick={() => {
                setCategory(entry.id);
                setPage(1);
              }}
            >
              {L(locale, entry.label)}
            </button>
          ))}
        </div>

        <a className="text-link" href={`/${locale}/blog/rss.xml`} download>
          <Rss size={15} aria-hidden="true" />
          RSS
        </a>
      </div>

      {visible.length === 0 ? (
        <div className="ent-empty">
          <h3>
            {locale === "id" ? "Belum ada catatan." : "Nothing here yet."}
          </h3>
          <p>
            {locale === "id"
              ? "Kategori ini masih kosong. Coba kategori lain atau baca yang terbaru."
              : "This category is still empty. Try another, or start with the newest notes."}
          </p>
        </div>
      ) : (
        <div className="ent-grid ent-grid--3" role="list">
          {visible.map((post) => (
            <BlogCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      )}

      {pageCount > 1 ? (
        <nav
          className="ent-pager"
          aria-label={locale === "id" ? "Halaman" : "Pages"}
        >
          <p className="ent-pager-meta">
            {locale === "id"
              ? `Halaman ${current} dari ${pageCount}`
              : `Page ${current} of ${pageCount}`}
          </p>
          <ul className="ent-pager-list">
            <li>
              <button
                type="button"
                className="ent-pager-btn"
                disabled={current <= 1}
                onClick={() => setPage(current - 1)}
              >
                ← {locale === "id" ? "Sebelumnya" : "Prev"}
              </button>
            </li>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <button
                  type="button"
                  className="ent-pager-btn"
                  aria-current={n === current ? "page" : undefined}
                  onClick={() => setPage(n)}
                >
                  {n}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="ent-pager-btn"
                disabled={current >= pageCount}
                onClick={() => setPage(current + 1)}
              >
                {locale === "id" ? "Berikutnya" : "Next"} →
              </button>
            </li>
          </ul>
        </nav>
      ) : null}
    </Section>
  );
}

function BlogCard({ post, locale }: { post: BlogPost; locale: Locale }) {
  const categoryLabel = BLOG_CATEGORIES.find(
    (entry) => entry.id === post.category,
  )?.label;

  return (
    <article className="ent-card" role="listitem">
      <div className="ent-card-top">
        <span className="ent-card-index">{formatDate(post.date, locale)}</span>
        <Chip tone="merah">
          {categoryLabel ? L(locale, categoryLabel) : ""}
        </Chip>
      </div>
      <h3 className="ent-card-title">
        <Link href={`/${locale}/blog/${post.slug}`}>
          {L(locale, post.title)}
        </Link>
      </h3>
      <div className="ent-card-desc">
        <p>{L(locale, post.excerpt)}</p>
      </div>
      <div className="ent-card-meta">
        {post.readMinutes} {locale === "id" ? "menit baca" : "min read"} ·{" "}
        {post.tags.map((tag) => `#${tag}`).join(" ")}
      </div>
      <div className="ent-card-actions">
        <Link className="text-link" href={`/${locale}/blog/${post.slug}`}>
          {locale === "id" ? "Baca" : "Read"}
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
}
