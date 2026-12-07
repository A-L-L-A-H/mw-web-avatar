"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import {
  CardGrid,
  FeatureCard,
  Section,
  SectionHead,
} from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  INTEGRATION_CATEGORIES,
  INTEGRATIONS,
  type IntegrationCategory,
} from "@/lib/site/content/integrations";

const STATUS_CHIP: Record<
  "live" | "beta" | "planned",
  { label: string; className: string }
> = {
  live: { label: "LIVE", className: "ent-chip ent-chip--ok" },
  beta: { label: "BETA", className: "ent-chip ent-chip--warn" },
  planned: { label: "PLANNED", className: "ent-chip" },
};

export function IntegrationsHub({ locale }: { locale: Locale }) {
  const [category, setCategory] = useState<IntegrationCategory | "all">("all");

  const visible = useMemo(
    () =>
      category === "all"
        ? INTEGRATIONS
        : INTEGRATIONS.filter((entry) => entry.category === category),
    [category],
  );

  const chipClass = (active: boolean) =>
    `ent-chip${active ? " ent-chip--accent" : ""}`;

  return (
    <Section ariaLabelledBy="integrations-hub-title">
      <SectionHead
        index="01"
        id="integrations-hub-title"
        title={locale === "id" ? "Semua colokan." : "Every socket."}
        lead={
          locale === "id"
            ? "Saring per kategori. Tiap kartu menyebut bagaimana ia tersambung dan langkah pasangnya — bukan sekadar logo cantik tanpa kabel."
            : "Filter by category. Each card states how it connects and its wiring steps — not just a pretty logo with no cable."
        }
        aside={`${visible.length}/${INTEGRATIONS.length}`}
      />

      <div
        className="ent-inline-actions"
        role="group"
        aria-label={
          locale === "id" ? "Kategori integrasi" : "Integration categories"
        }
        style={{ marginBottom: 34 }}
      >
        <button
          type="button"
          className={chipClass(category === "all")}
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
        >
          {locale === "id" ? "Semua" : "All"}
        </button>
        {INTEGRATION_CATEGORIES.map((entry) => (
          <button
            key={entry.id}
            type="button"
            className={chipClass(category === entry.id)}
            aria-pressed={category === entry.id}
            onClick={() => setCategory(entry.id)}
          >
            {L(locale, entry.label)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="ent-empty">
          <h3>
            {locale === "id"
              ? "Kategori ini masih kosong."
              : "Nothing in this drawer yet."}
          </h3>
          <p>
            {locale === "id"
              ? "Belum ada colokan di kategori ini. Pilih yang lain atau lihat semua."
              : "No plugs in this category yet. Pick another, or look at everything."}
          </p>
        </div>
      ) : (
        <CardGrid
          cols={3}
          label={
            locale === "id" ? "Katalog integrasi" : "Integration catalogue"
          }
        >
          {visible.map((integration) => {
            const status = STATUS_CHIP[integration.status];
            return (
              <FeatureCard
                key={integration.id}
                title={integration.name}
                description={
                  <>
                    <p>{L(locale, integration.description)}</p>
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
                  </>
                }
                meta={
                  <>
                    <span className={status.className}>{status.label}</span>{" "}
                    <span>{L(locale, integration.via)}</span>
                  </>
                }
                actions={
                  <a
                    className="text-link"
                    href={integration.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {L(locale, integration.headline)}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                }
              />
            );
          })}
        </CardGrid>
      )}

      <span className="ent-sr-only" aria-live="polite">
        {locale === "id"
          ? `${visible.length} integrasi ditampilkan`
          : `Showing ${visible.length} integrations`}
      </span>
    </Section>
  );
}
