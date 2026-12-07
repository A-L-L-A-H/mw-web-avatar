import type { MetadataRoute } from "next";

const siteUrl = "https://avatar.net.id";
const locales = ["en", "id"] as const;
const routes = [
  "",
  "products",
  "products/radar",
  "products/e-isp",
  "products/calo",
  "services",
  "services/connect",
  "services/host",
  "services/build",
  "services/run",
  "workshop",
  "about",
  "contact",
  "tools",
  "blog",
  "docs",
  "pricing",
  "status",
  "help",
  "community",
  "integrations",
  "onboarding",
  "api-docs",
  "dashboard",
  "settings",
  "legal/privacy",
  "legal/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) => {
    const languages = Object.fromEntries(
      locales.map((locale) => [
        locale,
        `${siteUrl}/${locale}${route ? `/${route}` : ""}`,
      ]),
    );

    return locales.map((locale) => ({
      url: languages[locale],
      alternates: { languages },
    }));
  });
}
