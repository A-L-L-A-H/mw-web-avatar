import { bi, type Bi } from "@/lib/site/copy";

/** Version selector entries for the docs hub. */
export const DOC_VERSIONS = [
  { id: "2.1", label: "v2.1 (current)", current: true },
  { id: "2.0", label: "v2.0", current: false },
  { id: "1.9", label: "v1.9 (legacy)", current: false },
] as const;

export type DocGroupId = "start" | "products" | "api" | "ops";

export interface DocArticle {
  slug: string;
  title: Bi;
  summary: Bi;
  /** Minutes, purely presentational. */
  readMinutes: number;
  keywords: readonly string[];
}

export interface DocGroup {
  id: DocGroupId;
  label: Bi;
  articles: DocArticle[];
}

/**
 * Documentation catalogue rendered by the docs hub sidebar + article view.
 * Articles are content-only; rendering, search, and deep-linking are shared.
 */
export const DOC_GROUPS: readonly DocGroup[] = [
  {
    id: "start",
    label: bi("Getting started", "Mulai di sini"),
    articles: [
      {
        slug: "introduction",
        title: bi("Introduction", "Pengenalan"),
        summary: bi(
          "What AVATAR is, what each product does, and which one you should reach for first.",
          "Apa itu AVATAR, tiap produk ngapain, dan mana yang harus lo ambil duluan.",
        ),
        readMinutes: 4,
        keywords: ["overview", "avatar", "radar", "e-isp", "calo", "produk"],
      },
      {
        slug: "installation",
        title: bi("Installation", "Instalasi"),
        summary: bi(
          "Drop the portable binary on a laptop or mini PC and get a working instance in minutes.",
          "Turunin binary portabel ke laptop atau mini PC dan dapet instance jalan dalam hitungan menit.",
        ),
        readMinutes: 6,
        keywords: ["install", "binary", "go", "linux", "setup", "docker"],
      },
      {
        slug: "first-network",
        title: bi("Your first network", "Jaringan pertama lo"),
        summary: bi(
          "Point RADAR at a MikroTik router and read the first honest traffic report.",
          "Arahkan RADAR ke router MikroTik dan baca laporan trafik pertama yang jujur.",
        ),
        readMinutes: 7,
        keywords: ["mikrotik", "router", "onboard", "connect", "discover"],
      },
    ],
  },
  {
    id: "products",
    label: bi("Products", "Produk"),
    articles: [
      {
        slug: "radar",
        title: bi("RADAR", "RADAR"),
        summary: bi(
          "Local-first network analytics: what it reads, what it refuses to read, and how to keep it honest.",
          "Analitik jaringan lokal: apa yang dibaca, apa yang ditolak dibaca, dan cara menjaganya tetap jujur.",
        ),
        readMinutes: 9,
        keywords: ["radar", "dns", "traffic", "privacy", "analytics"],
      },
      {
        slug: "e-isp",
        title: bi("E-ISP", "E-ISP"),
        summary: bi(
          "Portable ISP billing on top of RADAR: plans, QRIS settlement, isolate and auto-restore.",
          "Billing ISP portabel di atas RADAR: paket, penyelesaian QRIS, isolir dan auto-restore.",
        ),
        readMinutes: 9,
        keywords: ["e-isp", "qris", "billing", "pppoe", "hotspot", "isolir"],
      },
      {
        slug: "calo",
        title: bi("CALO", "CALO"),
        summary: bi(
          "The public MoE gateway: personas, lanes, failover, and the free guest-key budget.",
          "Gerbang MoE publik: persona, jalur, failover, dan anggaran kunci tamu gratis.",
        ),
        readMinutes: 8,
        keywords: ["calo", "moe", "ai", "persona", "failover", "gateway"],
      },
    ],
  },
  {
    id: "api",
    label: bi("API reference", "Referensi API"),
    articles: [
      {
        slug: "api-auth",
        title: bi("Authentication", "Otentikasi"),
        summary: bi(
          "How keys are minted, scoped, rotated, and why guest keys expire without ceremony.",
          "Bagaimana kunci dicetak, diberi cakupan, dirotasi, dan kenapa kunci tamu kedaluwarsa tanpa drama.",
        ),
        readMinutes: 5,
        keywords: ["auth", "key", "bearer", "token", "quota", "rotate"],
      },
      {
        slug: "api-rate-limits",
        title: bi("Rate limits", "Batas rate"),
        summary: bi(
          "The 429 contract: headers you can rely on and how to back off without guessing.",
          "Kontrak 429: header yang bisa diandalkan dan cara mundur tanpa menebak.",
        ),
        readMinutes: 4,
        keywords: ["rate", "429", "retry", "throttle", "rpm", "quota"],
      },
      {
        slug: "api-webhooks",
        title: bi("Webhooks", "Webhook"),
        summary: bi(
          "Inquiry notifications out, signature verification in, and what a good retry looks like.",
          "Notifikasi inquiry keluar, verifikasi tanda tangan masuk, dan seperti apa retry yang baik.",
        ),
        readMinutes: 6,
        keywords: ["webhook", "notify", "signature", "hmac", "retry"],
      },
    ],
  },
  {
    id: "ops",
    label: bi("Operations", "Operasi"),
    articles: [
      {
        slug: "deployment",
        title: bi("Deployment", "Deployment"),
        summary: bi(
          "Coolify, Docker Compose, standalone output, and the health check your platform should poll.",
          "Coolify, Docker Compose, output standalone, dan health check yang harus dipoll platform lo.",
        ),
        readMinutes: 8,
        keywords: ["deploy", "docker", "coolify", "compose", "health"],
      },
      {
        slug: "security",
        title: bi("Security & privacy", "Keamanan & privasi"),
        summary: bi(
          "Secret handling, local-only defaults, and the red lines we do not cross.",
          "Penanganan rahasia, default lokal-saja, dan garis merah yang tidak kami langgar.",
        ),
        readMinutes: 7,
        keywords: ["security", "privacy", "secret", "local", "rbac", "audit"],
      },
      {
        slug: "troubleshooting",
        title: bi("Troubleshooting", "Pemecahan masalah"),
        summary: bi(
          "The five failures we actually see in the field, with the fix that usually works.",
          "Lima kegagalan yang beneran kami temui di lapangan, lengkap dengan perbaikan yang biasanya ngefek.",
        ),
        readMinutes: 6,
        keywords: ["debug", "error", "fail", "fix", "logs", "support"],
      },
    ],
  },
] as const;

export const ALL_DOC_ARTICLES: readonly DocArticle[] = DOC_GROUPS.flatMap(
  (group) => group.articles,
);

export function findDocArticle(slug: string): DocArticle | undefined {
  return ALL_DOC_ARTICLES.find((article) => article.slug === slug);
}

export function groupOfDoc(slug: string): DocGroup | undefined {
  return DOC_GROUPS.find((group) =>
    group.articles.some((article) => article.slug === slug),
  );
}

export const DOCS_PAGE = {
  kickerEn: "DOCS · HANDBOOK, REFERENCE & OPS",
  kickerId: "DOKUMENTASI · PANDUAN, REFERENSI & OPS",
  titleEn: ["READ THE", "MANUAL,", "SKIP THE GUESS."],
  titleId: ["BACA", "PANDUANYA,", "NGGAK USAH NEBAK."],
  descEn:
    "Everything the workshop has written down: install notes, product behaviour, API contracts, deployment recipes, and the troubleshooting entries we wish more people read first.",
  descId:
    "Semua yang pernah kami catat di meja: catatan instalasi, perilaku produk, kontrak API, resep deployment, dan entri pemecahan masalah yang kami harap lebih banyak orang baca duluan.",
  searchPlaceholderEn: "Search docs…",
  searchPlaceholderId: "Cari dokumentasi…",
  noResultsTitleEn: "Nothing matches that.",
  noResultsTitleId: "Nggak ada yang cocok.",
  noResultsCopyEn:
    "Try a shorter keyword — or drop the question in the help center and a human will answer it.",
  noResultsCopyId:
    "Coba kata kunci yang lebih pendek — atau lempar pertanyaannya ke pusat bantuan, nanti manusia yang jawab.",
} as const;
