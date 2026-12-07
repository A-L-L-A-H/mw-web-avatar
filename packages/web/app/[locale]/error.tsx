"use client";

import { usePathname } from "next/navigation";
import { ErrorView } from "@/components/error/error-view";

/**
 * Segment-level runtime error boundary. Keeps the localized shell and offers a
 * real retry instead of a raw stack trace.
 */
export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/id") ? "id" : "en";
  return <ErrorView locale={locale} onRetry={reset} digest={error.digest} />;
}
