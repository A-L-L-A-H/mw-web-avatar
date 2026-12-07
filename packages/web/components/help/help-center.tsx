"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, ChevronUp, Search } from "lucide-react";
import { Section, SectionHead } from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import { localizedPath, type Locale } from "@/lib/i18n";
import {
  HELP_ALL_ARTICLES,
  HELP_CATEGORIES,
  HELP_PAGE,
  type HelpArticle,
} from "@/lib/site/content/help";

function matches(article: HelpArticle, query: string, locale: Locale): boolean {
  const haystack = [
    ...article.keywords,
    article.question[locale],
    ...article.answer.map((paragraph) => paragraph[locale]),
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export function HelpCenter({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const [openSlugs, setOpenSlugs] = useState<readonly string[]>([]);

  const trimmed = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      trimmed
        ? HELP_ALL_ARTICLES.filter((article) =>
            matches(article, trimmed, locale),
          )
        : [],
    [trimmed, locale],
  );

  const toggle = (slug: string) => {
    setOpenSlugs((current) =>
      current.includes(slug)
        ? current.filter((entry) => entry !== slug)
        : [...current, slug],
    );
  };

  const renderArticle = (article: HelpArticle) => {
    const open = openSlugs.includes(article.slug);
    const panelId = `help-answer-${article.slug}`;
    return (
      <div className="ent-faq" key={article.slug}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => toggle(article.slug)}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            textAlign: "left",
            background: "transparent",
            border: 0,
            cursor: "pointer",
            padding: "24px 0",
            font: "700 clamp(17px, 1.5vw, 21px) / 1.35 var(--display)",
            color: "inherit",
          }}
        >
          <span>{L(locale, article.question)}</span>
          {open ? (
            <ChevronUp size={17} aria-hidden="true" />
          ) : (
            <ChevronDown size={17} aria-hidden="true" />
          )}
        </button>
        {open ? (
          <div className="ent-faq-body" id={panelId}>
            {article.answer.map((paragraph) => (
              <p key={paragraph.en}>{L(locale, paragraph)}</p>
            ))}
          </div>
        ) : null}
      </div>
    );
  };

  return (
    <section
      className="ent-section ent-section--surface"
      aria-labelledby="help-center-title"
    >
      <SectionHead
        index="01"
        id="help-center-title"
        title={locale === "id" ? "Cari atau telusuri." : "Search or browse."}
        lead={
          locale === "id"
            ? "Carian jalan di browser Anda — kata kunci tidak dikirim ke mana-mana."
            : "Search runs in your browser — no keyword leaves this page."
        }
        aside={
          <span className="ent-mono-note" aria-live="polite">
            {trimmed
              ? `${results.length} ${locale === "id" ? "HASIL" : "RESULTS"}`
              : `${HELP_ALL_ARTICLES.length} ${locale === "id" ? "JAWABAN" : "ANSWERS"}`}
          </span>
        }
      />

      <div className="ent-search" style={{ maxWidth: 620, marginBottom: 42 }}>
        <span className="ent-search-icon" aria-hidden="true">
          <Search size={17} />
        </span>
        <label htmlFor="help-search" className="ent-sr-only">
          {L(locale, {
            en: HELP_PAGE.searchPlaceholderEn,
            id: HELP_PAGE.searchPlaceholderId,
          })}
        </label>
        <input
          id="help-search"
          type="search"
          className="ent-input"
          placeholder={L(locale, {
            en: HELP_PAGE.searchPlaceholderEn,
            id: HELP_PAGE.searchPlaceholderId,
          })}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          autoComplete="off"
        />
      </div>

      {trimmed ? (
        results.length ? (
          <p className="ent-mono-note">
            {results.length} {locale === "id" ? "hasil untuk" : "results for"} “
            {query.trim()}”
          </p>
        ) : (
          <div className="ent-empty">
            <h3>
              {locale === "id" ? "Tidak ada yang cocok." : "Nothing matches."}
            </h3>
            <p>
              {locale === "id"
                ? "Coba kata kunci lebih pendek, atau lempar pertanyaannya ke meja bantuan."
                : "Try a shorter keyword, or send the question to the help desk."}
            </p>
            <Link
              className="button button-dark"
              href={localizedPath(locale, "contact?topic=help")}
            >
              {locale === "id" ? "Kirim pertanyaan" : "Ask the desk"}
              <ArrowUpRight size={16} />
            </Link>
          </div>
        )
      ) : null}

      {(trimmed ? results.length > 0 : true)
        ? HELP_CATEGORIES.map((category) => {
            const articles = trimmed
              ? category.articles.filter((article) => results.includes(article))
              : category.articles;
            if (!articles.length) return null;
            return (
              <Section
                key={category.id}
                id={`help-${category.id}`}
                ariaLabelledBy={`help-${category.id}-title`}
              >
                <SectionHead
                  as="h3"
                  index={category.id}
                  id={`help-${category.id}-title`}
                  title={L(locale, category.label)}
                  lead={L(locale, category.description)}
                  aside={`${articles.length} ${locale === "id" ? "ARTIKEL" : "ARTICLES"}`}
                />
                {articles.map(renderArticle)}
              </Section>
            );
          })
        : null}

      <span className="ent-sr-only" aria-live="polite">
        {trimmed
          ? locale === "id"
            ? `${results.length} artikel cocok dengan ${query.trim()}`
            : `${results.length} articles match ${query.trim()}`
          : ""}
      </span>
    </section>
  );
}
