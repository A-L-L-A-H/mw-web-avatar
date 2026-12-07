"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  ALL_DOC_ARTICLES,
  DOC_BODIES,
  DOC_GROUPS,
  DOC_VERSIONS,
  findDocArticle,
  groupOfDoc,
} from "@/lib/site/content/docs";

function highlight(text: string, query: string) {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <mark className="ent-mark">
        {text.slice(index, index + query.length)}
      </mark>
      {text.slice(index + query.length)}
    </>
  );
}

function DocsSidebar({
  locale,
  query,
  activeSlug,
  onSelect,
}: {
  locale: Locale;
  query: string;
  activeSlug: string;
  onSelect: (slug: string) => void;
}) {
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return ALL_DOC_ARTICLES.filter(
      (article) =>
        article.keywords.some((k) => k.includes(q)) ||
        article.title.en.toLowerCase().includes(q) ||
        article.title.id.toLowerCase().includes(q) ||
        article.summary.en.toLowerCase().includes(q) ||
        article.summary.id.toLowerCase().includes(q),
    );
  }, [query]);

  if (filtered) {
    return (
      <nav className="ent-docs-nav" aria-label="Search results">
        <h3>
          {filtered.length} {locale === "id" ? "hasil untuk" : "results for"} “
          {query}”
        </h3>
        <ul>
          {filtered.map((article) => (
            <li key={article.slug}>
              <a
                href="#docs-article"
                className={
                  article.slug === activeSlug ? "is-active" : undefined
                }
                onClick={(event) => {
                  event.preventDefault();
                  onSelect(article.slug);
                }}
              >
                {L(locale, article.title)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <>
      {DOC_GROUPS.map((group) => (
        <nav
          key={group.id}
          className="ent-docs-nav"
          aria-label={L(locale, group.label)}
        >
          <h3>{L(locale, group.label)}</h3>
          <ul>
            {group.articles.map((article) => (
              <li key={article.slug}>
                <a
                  href="#docs-article"
                  className={
                    article.slug === activeSlug ? "is-active" : undefined
                  }
                  onClick={(event) => {
                    event.preventDefault();
                    onSelect(article.slug);
                  }}
                >
                  {L(locale, article.title)}
                  <span className="ent-docs-code" aria-hidden="true">
                    {article.slug.slice(0, 3)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </>
  );
}

function DocsArticle({ locale, slug }: { locale: Locale; slug: string }) {
  const article = findDocArticle(slug) ?? ALL_DOC_ARTICLES[0]!;
  const body = DOC_BODIES[article.slug];
  const group = groupOfDoc(article.slug);

  if (!body) return null;

  return (
    <article id="docs-article" className="ent-prose" tabIndex={-1}>
      <div className="section-kicker">
        <span>
          {group ? L(locale, group.label) : ""} · {article.slug}
        </span>
        <span>
          {article.readMinutes} {locale === "id" ? "menit baca" : "min read"}
        </span>
      </div>
      <h2 style={{ marginTop: 26 }}>{L(locale, article.title)}</h2>
      <p className="ent-lead">{L(locale, article.summary)}</p>
      <p>{L(locale, body.intro)}</p>
      <ul>
        {body.points.map((point) => (
          <li key={point.en}>{L(locale, point)}</li>
        ))}
      </ul>

      {body.note ? (
        <div
          className={cn(
            "ent-callout",
            body.note.tone === "info" && "ent-callout--info",
            body.note.tone === "warn" && "ent-callout--warn",
          )}
        >
          <strong>{L(locale, body.note.title)}</strong>
          {L(locale, body.note.body)}
        </div>
      ) : null}

      {body.code ? (
        <>
          <div className="ent-code-head">
            <span className="ent-chip">{body.code.lang}</span>
            <Link className="text-link" href={`/${locale}/api-docs`}>
              {locale === "id" ? "Buka di playground" : "Open in playground"}
              <ArrowUpRight size={14} />
            </Link>
          </div>
          <pre className="ent-code" aria-label={body.code.lang}>
            <code>{body.code.code}</code>
          </pre>
        </>
      ) : null}
    </article>
  );
}

function DocsHubInner({
  locale,
  initialDoc,
}: {
  locale: Locale;
  initialDoc?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slug =
    searchParams.get("doc") || initialDoc || ALL_DOC_ARTICLES[0]!.slug;

  const [query, setQuery] = useState("");
  const [version, setVersion] = useState<string>(
    DOC_VERSIONS.find((v) => v.current)!.id,
  );

  function select(next: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("doc", next);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    setQuery("");
    window.requestAnimationFrame(() => {
      document.getElementById("docs-article")?.focus();
    });
  }

  const total = ALL_DOC_ARTICLES.length;

  return (
    <div className="ent-docs">
      <aside className="ent-docs-side">
        <div className="ent-search">
          <span className="ent-search-icon" aria-hidden="true">
            <Search size={16} />
          </span>
          <label className="ent-sr-only" htmlFor="docs-search">
            {locale === "id" ? "Cari dokumentasi" : "Search documentation"}
          </label>
          <input
            id="docs-search"
            className="ent-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              locale === "id" ? "Cari dokumentasi…" : "Search documentation…"
            }
            autoComplete="off"
          />
        </div>

        <div className="ent-field">
          <label className="ent-field-label" htmlFor="docs-version">
            {locale === "id" ? "Versi" : "Version"}
          </label>
          <select
            id="docs-version"
            className="ent-input ent-select"
            value={version}
            onChange={(event) => setVersion(event.target.value)}
          >
            {DOC_VERSIONS.map((entry) => (
              <option key={entry.id} value={entry.id}>
                {entry.label}
              </option>
            ))}
          </select>
        </div>

        <DocsSidebar
          locale={locale}
          query={query}
          activeSlug={slug}
          onSelect={select}
        />

        <div className="ent-side-card">
          <h3>{locale === "id" ? "Tetap terhubung" : "Stay in the loop"}</h3>
          <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.6 }}>
            {locale === "id"
              ? "Versi baru dicatat di blog — tanpa newsletter yang nyerang inbox."
              : "New versions land on the blog — no newsletter bombarding your inbox."}
          </p>
          <Link className="text-link" href={`/${locale}/blog`}>
            {locale === "id" ? "Lihat changelog" : "See the changelog"}
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </aside>

      <DocsArticle locale={locale} slug={slug} />

      <span className="ent-sr-only" aria-live="polite">
        {locale === "id"
          ? `Dokumentasi, versi ${version}, ${total} artikel`
          : `Documentation, version ${version}, ${total} articles`}
      </span>
    </div>
  );
}

export function DocsHub({
  locale,
  initialDoc,
}: {
  locale: Locale;
  initialDoc?: string;
}) {
  return (
    <Suspense fallback={<div className="ent-docs" aria-busy="true" />}>
      <DocsHubInner locale={locale} initialDoc={initialDoc} />
    </Suspense>
  );
}
