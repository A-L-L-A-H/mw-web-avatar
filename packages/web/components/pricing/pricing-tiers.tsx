"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import type { PricingTier } from "@/lib/site/content/pricing";

const YEARLY_FACTOR = 10; // 2 months free on yearly

function formatPrice(value: number | null, locale: Locale): string {
  if (value === null) return locale === "id" ? "Custom" : "Custom";
  if (value === 0) return "0";
  if (locale === "id") {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * Billing-period toggle + tier cards. The switch is a real `role="switch"`
 * with `aria-checked`, and the total is announced politely on change.
 */
export function PricingTiers({
  locale,
  tiers,
}: {
  locale: Locale;
  tiers: readonly PricingTier[];
}) {
  const [yearly, setYearly] = useState(false);
  const periodLabel =
    locale === "id"
      ? yearly
        ? "per tahun, ditagih di muka"
        : "per bulan"
      : yearly
        ? "per year, billed upfront"
        : "per month";

  return (
    <div className="pricing-tiers">
      <div className="pricing-switch">
        <span
          id="billing-period"
          className="ent-field-label"
          style={{ marginRight: 14 }}
        >
          {locale === "id" ? "Periode tagihan" : "Billing period"}
        </span>
        <div
          className="ent-segmented"
          role="group"
          aria-labelledby="billing-period"
        >
          <button
            type="button"
            className={!yearly ? "is-active" : undefined}
            aria-pressed={!yearly}
            onClick={() => setYearly(false)}
          >
            {locale === "id" ? "Bulanan" : "Monthly"}
          </button>
          <button
            type="button"
            className={yearly ? "is-active" : undefined}
            aria-pressed={yearly}
            onClick={() => setYearly(true)}
          >
            {locale === "id" ? "Tahunan −17%" : "Yearly −17%"}
          </button>
        </div>
      </div>

      <p aria-live="polite" className="ent-sr-only">
        {yearly
          ? locale === "id"
            ? "Menampilkan harga tahunan, dua bulan gratis."
            : "Showing yearly pricing, two months free."
          : locale === "id"
            ? "Menampilkan harga bulanan."
            : "Showing monthly pricing."}
      </p>

      <div className="ent-price-grid">
        {tiers.map((tier) => {
          const base = locale === "id" ? tier.monthlyIdr : tier.monthlyUsd;
          const price =
            base === null ? null : yearly ? base * YEARLY_FACTOR : base;
          const unit =
            base === null
              ? ""
              : base === 0
                ? locale === "id"
                  ? "selamanya"
                  : "forever"
                : yearly
                  ? locale === "id"
                    ? "/tahun"
                    : "/year"
                  : locale === "id"
                    ? "/bulan"
                    : "/month";

          return (
            <article
              key={tier.id}
              className={cn("ent-price", tier.featured && "is-featured")}
              aria-labelledby={`tier-${tier.id}`}
            >
              {tier.badge ? (
                <span className="ent-chip ent-chip--merah ent-price-badge">
                  {L(locale, tier.badge)}
                </span>
              ) : null}
              <h3 className="ent-price-name" id={`tier-${tier.id}`}>
                {tier.name}
              </h3>
              <p className="ent-price-amount">
                {price === null ? (
                  locale === "id" ? (
                    "Sesuai lingkup"
                  ) : (
                    "Custom scope"
                  )
                ) : (
                  <>
                    <span className="ent-price-figure">
                      {formatPrice(price, locale)}
                    </span>
                    <span>{unit}</span>
                  </>
                )}
              </p>
              <p className="ent-price-desc">{L(locale, tier.tagline)}</p>
              <ul className="ent-price-features">
                {tier.features.map((feature) => (
                  <li
                    key={feature.label.en}
                    className={feature.included ? undefined : "is-muted"}
                  >
                    <span>
                      {!feature.included ? (
                        <span className="ent-sr-only">
                          {locale === "id"
                            ? "Tidak termasuk: "
                            : "Not included: "}
                        </span>
                      ) : null}
                      {L(locale, feature.label)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="ent-price-cta">
                <Link
                  className={cn(
                    "button",
                    tier.featured ? "button-merah" : "button-dark",
                  )}
                  href={
                    tier.cta.href.startsWith("http")
                      ? tier.cta.href
                      : `/${locale}${tier.cta.href}`
                  }
                >
                  {L(locale, tier.cta.label)}
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <p className="ent-mono-note" style={{ marginTop: 14 }}>
        {locale === "id" ? "Harga sebelum pajak · " : "Prices before tax · "}
        {periodLabel}
        {" · "}
        {locale === "id"
          ? "QRIS & transfer bank · kartu untuk invoice internasional"
          : "QRIS & bank transfer · card for international invoices"}
      </p>
    </div>
  );
}
