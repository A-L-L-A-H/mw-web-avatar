import type { Metadata } from "next";
import { NotFoundView } from "@/components/error/not-found-view";

export const metadata: Metadata = {
  title: "404 — Rute buntu / Dead route",
  robots: { index: false, follow: false },
};

/**
 * Explicit `/404` route so links to a known-bad destination still land on the
 * designed experience (the segment boundary handles real misses).
 */
export default async function FourOhFourPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  return <NotFoundView locale={raw === "id" ? "id" : "en"} />;
}
