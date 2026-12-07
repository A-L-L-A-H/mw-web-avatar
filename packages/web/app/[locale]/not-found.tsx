import { headers } from "next/headers";
import { NotFoundView } from "@/components/error/not-found-view";

/**
 * Segment-level 404 boundary. Reads the locale the proxy stamped on the
 * request so an unmatched locale route renders in the visitor's language.
 */
export default async function LocaleNotFound() {
  const headerList = await headers();
  const locale = headerList.get("x-app-locale") === "id" ? "id" : "en";
  return <NotFoundView locale={locale} />;
}
