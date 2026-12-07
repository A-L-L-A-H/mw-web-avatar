import type { Metadata } from "next";
import { ErrorView } from "@/components/error/error-view";

export const metadata: Metadata = {
  title: "500 — Pemulihan / Recovery",
  robots: { index: false, follow: false },
};

/**
 * Explicit `/500` route. Runtime failures are handled by the segment
 * `error.tsx` boundary; this route gives the same experience a stable URL.
 */
export default async function FiveHundredPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  return <ErrorView locale={raw === "id" ? "id" : "en"} />;
}
