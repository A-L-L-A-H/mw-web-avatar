import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  Terminal,
  Shield,
  Zap,
  Brain,
  Globe,
  Database,
  Code,
} from "lucide-react";
import { AvatarSectionKicker } from "@moonwitness/ui/components/avatar-primitives";
import { locales, localizedPath, messages, type Locale } from "@/lib/i18n";

interface FreeTool {
  name: string;
  description: string;
  category: string;
  url: string;
  tags: string[];
  highlight?: string;
}

interface ToolCategory {
  id: string;
  name: string;
  icon: React.ForwardRefExoticComponent<
    React.SVGProps<SVGSVGElement> & { size?: number }
  >;
  /** Real CSS color, consumed as the --cat custom property (color-mix derives bg/border). */
  hue: string;
}

const TOOL_CATEGORIES: readonly ToolCategory[] = [
  {
    id: "network",
    name: "NETWORK & INFRA",
    icon: Globe,
    hue: "#CE1126",
  },
  {
    id: "ai",
    name: "AI & LLM",
    icon: Brain,
    hue: "#8B5CF6",
  },
  {
    id: "dev",
    name: "DEV TOOLS",
    icon: Code,
    hue: "#10B981",
  },
  {
    id: "security",
    name: "SECURITY & PRIVACY",
    icon: Shield,
    hue: "#F59E0B",
  },
  {
    id: "data",
    name: "DATA & API",
    icon: Database,
    hue: "#06B6D4",
  },
  {
    id: "utility",
    name: "UTILITY & FUN",
    icon: Zap,
    hue: "#F97316",
  },
] as const;

const CURATED_TOOLS: FreeTool[] = [
  {
    name: "IPInfo.io",
    description:
      "Fast IP geolocation & ASN lookup. Clean JSON, generous free tier. Perfect for RADAR-style network intel.",
    category: "network",
    url: "https://ipinfo.io",
    tags: ["geolocation", "ASN", "privacy-friendly"],
    highlight: "Used by RADAR internally",
  },
  {
    name: "AbuseIPDB",
    description:
      "Community-driven IP abuse reporting. Check if an IP is malicious before it hits your MikroTik.",
    category: "security",
    url: "https://www.abuseipdb.com",
    tags: ["threat-intel", "community", "API"],
    highlight: "Free 1k checks/day",
  },
  {
    name: "DNSDumpster",
    description:
      "Passive DNS reconnaissance. Find subdomains, hosting, DNS records of any target domain instantly.",
    category: "network",
    url: "https://dnsdumpster.com",
    tags: ["recon", "subdomains", "passive"],
    highlight: "Zero-config network map",
  },
  {
    name: "Censys",
    description:
      "Internet-wide asset search. Certificates, hosts, services — like Shodan but cleaner API.",
    category: "network",
    url: "https://search.censys.io",
    tags: ["internet-scan", "certificates", "hosts"],
    highlight: "250 free credits/month",
  },
  {
    name: "Hugging Face Inference API",
    description:
      "Run 100k+ open models serverless. Text, image, audio — no GPU needed, just an API key.",
    category: "ai",
    url: "https://huggingface.co/inference-api",
    tags: ["LLM", "serverless", "open-source"],
    highlight: "30k req/month free",
  },
  {
    name: "GroqCloud",
    description:
      "Insanely fast LLM inference (Llama, Mixtral, Gemma). LPU hardware = sub-second tokens.",
    category: "ai",
    url: "https://console.groq.com",
    tags: ["speed", "Llama", "free-tier"],
    highlight: "Fastest tokens on earth",
  },
  {
    name: "Together AI",
    description:
      "Open model inference + fine-tuning. Llama, Mistral, CodeLlama — pay per token or free daily quota.",
    category: "ai",
    url: "https://api.together.xyz",
    tags: ["fine-tune", "CodeLlama", "open"],
    highlight: "$1 free credit daily",
  },
  {
    name: "Replicate",
    description:
      "Run any model via API. Images, video, audio, 3D — just HTTP POST, no infra.",
    category: "ai",
    url: "https://replicate.com",
    tags: ["multimodal", "video", "images"],
    highlight: "Pay-per-second GPU",
  },
  {
    name: "GitHub REST/GraphQL API",
    description:
      "Everything GitHub: repos, issues, actions, packages. OAuth or PAT. The dev backbone.",
    category: "dev",
    url: "https://docs.github.com/en/rest",
    tags: ["automation", "CI/CD", "packages"],
    highlight: "5k req/hr authenticated",
  },
  {
    name: "GitLab API",
    description:
      "Self-hosted friendly. Projects, pipelines, registry, pages — full control via API.",
    category: "dev",
    url: "https://docs.gitlab.com/ee/api/",
    tags: ["self-hosted", "CI/CD", "registry"],
    highlight: "Unlimited on self-hosted",
  },
  {
    name: "Docker Hub API",
    description:
      "Pull/push images, webhooks, org management. Your container registry programmable.",
    category: "dev",
    url: "https://docs.docker.com/docker-hub/api/latest/",
    tags: ["containers", "registry", "webhooks"],
    highlight: "Free public repos",
  },
  {
    name: "Cloudflare API",
    description:
      "DNS, Workers, R2, Pages, WAF — all programmable. Edge logic via HTTP.",
    category: "dev",
    url: "https://developers.cloudflare.com/api/",
    tags: ["edge", "DNS", "Workers", "R2"],
    highlight: "Generous free tier",
  },
  {
    name: "VirusTotal",
    description:
      "File/URL/hash scanning across 70+ engines. Threat intel for your inbound artifacts.",
    category: "security",
    url: "https://www.virustotal.com/gui/home/upload",
    tags: ["malware", "hash", "URL-scan"],
    highlight: "4 files/min free",
  },
  {
    name: "Hybrid Analysis",
    description:
      "Dynamic malware sandbox. Submit file → get behavioral report (processes, network, registry).",
    category: "security",
    url: "https://www.hybrid-analysis.com",
    tags: ["sandbox", "behavioral", "malware"],
    highlight: "Free community submissions",
  },
  {
    name: "URLhaus",
    description:
      "Real-time malware URL feed. Block bad domains before they hit your DNS.",
    category: "security",
    url: "https://urlhaus.abuse.ch",
    tags: ["malware-URL", "feed", "blocklist"],
    highlight: "Open threat feed",
  },
  {
    name: "OpenStreetMap Nominatim",
    description:
      "Free geocoding & reverse geocoding. Address ↔ coordinates, no API key needed.",
    category: "data",
    url: "https://nominatim.openstreetmap.org",
    tags: ["geocoding", "open-data", "no-key"],
    highlight: "1 req/sec, attribution required",
  },
  {
    name: "OpenWeatherMap",
    description:
      "Current, forecast, historical weather. OneCall API for everything weather-related.",
    category: "data",
    url: "https://openweathermap.org/api",
    tags: ["weather", "forecast", "historical"],
    highlight: "1k calls/day free",
  },
  {
    name: "ExchangeRate-API",
    description:
      "Real-time FX rates for 160+ currencies. Simple JSON, no fuss.",
    category: "data",
    url: "https://www.exchangerate-api.com",
    tags: ["FX", "currency", "real-time"],
    highlight: "1,500 req/month free",
  },
  {
    name: "Public APIs (github/public-apis)",
    description:
      "Curated list of 1,400+ free APIs. The motherlode — search by category, auth, CORS.",
    category: "utility",
    url: "https://github.com/public-apis/public-apis",
    tags: ["directory", "curated", "open-source"],
    highlight: "The ultimate API phonebook",
  },
  {
    name: "APIList.fun",
    description:
      "Beautiful browsable directory of free APIs. Filter by category, pricing, CORS.",
    category: "utility",
    url: "https://apilist.fun",
    tags: ["directory", "UI", "filterable"],
    highlight: "Delightful discovery UX",
  },
  {
    name: "JSONPlaceholder",
    description:
      "Fake REST API for prototyping. Posts, comments, albums, photos, todos — instant backend.",
    category: "utility",
    url: "https://jsonplaceholder.typicode.com",
    tags: ["mock", "prototype", "testing"],
    highlight: "Zero setup, instant JSON",
  },
  {
    name: "ReqRes",
    description:
      "Simulated REST API with realistic scenarios. Pagination, delay, errors — test your client.",
    category: "utility",
    url: "https://reqres.in",
    tags: ["mock", "testing", "scenarios"],
    highlight: "Realistic pagination & errors",
  },
  {
    name: "HTTPBin",
    description:
      "HTTP request/response inspection. Headers, IP, cookies, auth, redirect — see what you send.",
    category: "utility",
    url: "https://httpbin.org",
    tags: ["debug", "inspect", "headers"],
    highlight: "Instant request mirror",
  },
  {
    name: "Regex101",
    description:
      "Interactive regex tester with explanation, debugger, code gen (JS, Python, Go, Rust).",
    category: "utility",
    url: "https://regex101.com",
    tags: ["regex", "debug", "code-gen"],
    highlight: "Best regex playground",
  },
  {
    name: "Cronitor",
    description:
      "Cron job monitoring with heartbeats. Know when your scheduled tasks go silent.",
    category: "utility",
    url: "https://cronitor.io",
    tags: ["monitoring", "cron", "heartbeat"],
    highlight: "5 monitors free forever",
  },
  {
    name: "UptimeRobot",
    description:
      "Website/API uptime monitoring. HTTP, ping, port, keyword — alert via email, Slack, Telegram.",
    category: "utility",
    url: "https://uptimerobot.com",
    tags: ["uptime", "monitoring", "alerts"],
    highlight: "50 monitors free",
  },
];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === "id" ? "id" : "en";
  const t = messages[locale];
  return {
    title: { absolute: locale === "id" ? "TOOLS — AVATAR" : "TOOLS — AVATAR" },
    description:
      locale === "id"
        ? "Koleksi tool gratis & menarik untuk network, AI, dev, security. Curated oleh tim AVATAR 06°S."
        : "Curated free tools for network, AI, dev, security. Handpicked by AVATAR 06°S team.",
    openGraph: {
      title: "TOOLS — AVATAR",
      description:
        locale === "id"
          ? "Koleksi tool gratis & menarik untuk network, AI, dev, security."
          : "Curated free tools for network, AI, dev, security.",
      type: "website",
    },
  };
}

function ToolCard({
  tool,
  categoryConfig,
}: {
  tool: FreeTool;
  categoryConfig: (typeof TOOL_CATEGORIES)[0];
}) {
  const locale = "en"; // will be overridden by parent locale context
  return (
    <article className="tool-card group">
      <div className="tool-card-header">
        <div
          className="tool-category-badge"
          style={{ "--cat": categoryConfig.hue } as React.CSSProperties}
        >
          <categoryConfig.icon width={16} height={16} aria-hidden="true" />
          <span className="tool-category-name">{categoryConfig.name}</span>
        </div>
        {tool.highlight && (
          <span className="tool-highlight">{tool.highlight}</span>
        )}
      </div>
      <h3 className="tool-name">{tool.name}</h3>
      <p className="tool-description">{tool.description}</p>
      <div className="tool-tags" aria-label="Tags">
        {tool.tags.map((tag) => (
          <span key={tag} className="tool-tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="tool-actions">
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="tool-link"
          aria-label={`${tool.name} - buka di tab baru`}
        >
          <ExternalLink width={16} height={16} aria-hidden="true" />
          <span>OPEN</span>
        </a>
      </div>
    </article>
  );
}

export default async function ToolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const t = messages[locale];

  // Group tools by category
  const toolsByCategory = TOOL_CATEGORIES.map((cat) => ({
    ...cat,
    tools: CURATED_TOOLS.filter((t) => t.category === cat.id),
  })).filter((cat) => cat.tools.length > 0);

  return (
    <main id="main-content" className="tools-page">
      <section className="tools-hero section-pad">
        <div className="tools-hero-content">
          <AvatarSectionKicker
            left={
              locale === "id"
                ? "TOOLS — SENARAI MAINAN GRATIS"
                : "TOOLS — CURATED FREE TOOLBOX"
            }
            right="FILE 004"
          />
          <h1 className="tools-hero-title">
            {locale === "id" ? (
              <>
                TOOLS YANG BIKIN KERJAAN LEBIH{" "}
                <span className="merah">GAMPANG</span> &{" "}
                <span className="merah">MENYENANGKAN</span>
              </>
            ) : (
              <>
                TOOLS THAT MAKE WORK <span className="merah">EASIER</span> &{" "}
                <span className="merah">MORE FUN</span>
              </>
            )}
          </h1>
          <p className="tools-hero-subtitle">
            {locale === "id"
              ? "Kami kumpulin tool gratis & menarik untuk network, AI, dev, security, data. Bukan daftar biasa — ini tool yang tim AVATAR sendiri pakai, suka, dan rekomendasikan. Bebas pakai, tanpa drama."
              : "Handpicked free tools for network, AI, dev, security, data. Not a generic list — these are tools the AVATAR team actually uses, loves, and recommends. Free to use, no drama."}
          </p>
          <div className="tools-hero-stats">
            <div className="stat">
              <strong>{CURATED_TOOLS.length}</strong>
              <span>
                {locale === "id" ? "TOOL TERKURASI" : "CURATED TOOLS"}
              </span>
            </div>
            <div className="stat">
              <strong>{TOOL_CATEGORIES.length}</strong>
              <span>{locale === "id" ? "KATEGORI" : "CATEGORIES"}</span>
            </div>
            <div className="stat">
              <strong>100%</strong>
              <span>
                {locale === "id" ? "GRATIS UNTUK START" : "FREE TO START"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="tools-categories section-pad">
        {toolsByCategory.map((cat) => (
          <section
            key={cat.id}
            className="tool-category-section"
            style={{ "--cat": cat.hue } as React.CSSProperties}
          >
            <header className="tool-category-header">
              <div className="tool-category-label">
                <cat.icon width={20} height={20} aria-hidden="true" />
                <span className="tool-category-name">{cat.name}</span>
              </div>
              <span className="tool-count">
                {cat.tools.length} {locale === "id" ? "tool" : "tools"}
              </span>
            </header>
            <div className="tool-grid" role="list">
              {cat.tools.map((tool) => (
                <ToolCard key={tool.name} tool={tool} categoryConfig={cat} />
              ))}
            </div>
          </section>
        ))}
      </section>

      <section className="tools-cta section-pad">
        <div className="tools-cta-card">
          <h2>
            {locale === "id"
              ? "Punya tool favorit yang nggak ada di sini?"
              : "Got a favorite tool that's missing?"}
          </h2>
          <p>
            {locale === "id"
              ? "Kirim ke kami. Kalau keren & gratis, masuk ke daftar. Nama lo dicatet di credits."
              : "Send it over. If it's cool & free, it gets listed. Your name in credits."}
          </p>
          <Link
            className="button button-dark"
            href={localizedPath(locale, "contact")}
          >
            <ArrowUpRight size={16} />
            {locale === "id" ? "KIRIM REKOMENDASI" : "SUGGEST A TOOL"}
          </Link>
        </div>
      </section>
    </main>
  );
}
