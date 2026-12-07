"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Chip, Section, SectionHead } from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATIONS,
  type IntegrationCategory,
} from "@/lib/site/content/integrations";

const STATUS_LABEL: Record<
  "live" | "beta" | "planned",
  { en: string; id: string }
> = {
  live: { en: "Live", id: "Aktif" },
  beta: { en: "Beta", id: "Beta" },
  planned: { en: "Planned", id: "Direncanakan" },
};

export function IntegrationsCatalog({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState<IntegrationCategory | "all">("all");

  const visible = useMemo(
    () =>
      category === "all"
        ? INTEGRATIONS
        : INTEGRATIONS.filter((entry) => entry.category === category),
    [category],
  );

  return (
    <Section ariaLabelledBy="integrations-catalog-title">
      <SectionHead
        index="01"
        id="integrations-catalog-title"
        title={
          locale === "id" ? "Katalog integrasi." : "The integration catalogue."
        }
        lead={
          locale === "id"
            ? "Saring per kategori. Setiap entri menyebut bagaimana ia tersambung — bukan hanya logo cantik tanpa keterangan."
            : "Filter by category. Every entry states how it connects — not just a pretty logo with no wiring."
        }
        aside={`${INTEGRATIONS.length} ${
          locale === "id" ? "INTEGRASI" : "INTEGRATIONS"
        }`}
      />

      <div
        className="ent-tabs"
        role="tablist"
        aria-label={
          locale === "id" ? "Kategori integrasi" : "Integration categories"
        }
        style={{ marginBottom: 34 }}
      >
        <button
          type="button"
          role="tab"
          className="ent-tab"
          aria-selected={category === "all"}
          onClick={() => setCategory("all")}
        >
          {locale === "id" ? "Semua" : "All"}
        </button>
        {INTEGRATION_CATEGORIES.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            className="ent-tab"
            aria-selected={category === entry.id}
            onClick={() => setCategory(entry.id)}
          >
            {L(locale, entry.label)}
          </button>
        ))}
      </div>

      <div className="ent-grid ent-grid--2" role="list">
        {visible.map((integration) => (
          <article className="ent-card" key={integration.id} role="listitem">
            <div className="ent-card-top">
              <h3 className="ent-card-title" style={{ margin: 0 }}>
                {integration.name}
              </h3>
              <Chip
                tone={
                  integration.status === "live"
                    ? "ok"
                    : integration.status === "beta"
                      ? "warn"
                      : "neutral"
                }
              >
                {STATUS_LABEL[integration.status][locale]}
              </Chip>
            </div>
            <p className="ent-card-desc" style={{ margin: 0 }}>
              <strong style={{ color: "var(--ink)", fontWeight: 600 }}>
                {L(locale, integration.headline)}
              </strong>
            </p>
            <div className="ent-card-desc">
              <p>{L(locale, integration.description)}</p>
            </div>
            <div className="ent-mono-note">{L(locale, integration.via)}</div>
            <details className="ent-integration-steps">
              <summary>
                {locale === "id" ? "Langkah sambung" : "Wiring steps"}
              </summary>
              <ol>
                {integration.steps.map((step) => (
                  <li key={step.en}>
                    <Check size={13} aria-hidden="true" />
                    <span>{L(locale, step)}</span>
                  </li>
                ))}
              </ol>
            </details>
            <div className="ent-card-actions">
              <a
                className="text-link"
                href={integration.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {locale === "id" ? "Situs resmi" : "Official site"}
                <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>

      <span className="ent-sr-only" aria-live="polite">
        {locale === "id"
          ? `${visible.length} integrasi ditampilkan`
          : `Showing ${visible.length} integrations`}
      </span>
    </Section>
  );
}
