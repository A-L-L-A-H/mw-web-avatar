import type { Locale } from "@/lib/i18n";

/**
 * Bilingual copy primitives for enterprise surfaces.
 *
 * Content modules describe every human-readable string as a `Bi` pair so the
 * English and Indonesian surfaces can never drift out of sync structurally.
 * At render time `L(locale, value)` resolves the active language.
 */
export type Bi = { en: string; id: string };

export function L(locale: Locale, value: Bi): string {
  return value[locale];
}

/** Resolve a `Bi` value, falling back to English when a translation is absent. */
export function Ls(value: Bi, locale: Locale): string {
  return value[locale] ?? value.en;
}

export const bi = (en: string, id: string): Bi => ({ en, id });

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "id";
}
