import { bi, type Bi } from "@/lib/site/copy";

/**
 * Pricing content for `/[locale]/pricing`.
 *
 * All figures and plan inclusions live here so commercial edits never touch
 * layout code. Prices are quoted in IDR (primary, 06°S) and USD (international)
 * with the yearly toggle applied in the UI (2 months free on yearly).
 */
export interface PricingTier {
  id: "free" | "pro" | "enterprise";
  name: string;
  badge?: Bi;
  tagline: Bi;
  monthlyIdr: number | null;
  monthlyUsd: number | null;
  cta: { label: Bi; href: string };
  featured?: boolean;
  features: { label: Bi; included: boolean }[];
}

export const PRICING_TIERS: readonly PricingTier[] = [
  {
    id: "free",
    name: "FREE",
    tagline: bi(
      "For tinkerers kicking the tyres. Public CALO gateway, docs, and the community bench.",
      "Buat yang lagi coba-coba. Gerbang CALO publik, dokumentasi, dan meja komunitas.",
    ),
    monthlyIdr: 0,
    monthlyUsd: 0,
    cta: {
      label: bi("Start tinkering", "Mulai oprek"),
      href: "/products/calo",
    },
    features: [
      {
        label: bi(
          "CALO guest keys — 6 RPM / 30 requests a day",
          "Kunci tamu CALO — 6 RPM / 30 request per hari",
        ),
        included: true,
      },
      {
        label: bi(
          "OpenAI-compatible /v1 endpoints",
          "Endpoint /v1 kompatibel OpenAI",
        ),
        included: true,
      },
      {
        label: bi(
          "Full documentation & API reference",
          "Dokumentasi & referensi API lengkap",
        ),
        included: true,
      },
      {
        label: bi(
          "Status page & public health checks",
          "Halaman status & health check publik",
        ),
        included: true,
      },
      {
        label: bi(
          "RADAR workbench (local, BYO gear)",
          "Workbench RADAR (lokal, perangkat sendiri)",
        ),
        included: true,
      },
      {
        label: bi(
          "Team workspace & shared projects",
          "Workspace tim & proyek bersama",
        ),
        included: false,
      },
      {
        label: bi("Priority incident response", "Respons insiden prioritas"),
        included: false,
      },
      {
        label: bi(
          "Self-hosted / on-prem deployment",
          "Deployment self-hosted / on-prem",
        ),
        included: false,
      },
    ],
  },
  {
    id: "pro",
    name: "PRO",
    badge: bi("Most picked", "Paling dipilih"),
    tagline: bi(
      "For small teams shipping real systems — shared workspace, higher ceilings, a human on the other end.",
      "Buat tim kecil yang beneran nyetak sistem — workspace bersama, plafon lebih tinggi, manusia di ujung sana.",
    ),
    monthlyIdr: 249000,
    monthlyUsd: 16,
    cta: {
      label: bi("Talk to the bench", "Ngobrol ke meja"),
      href: "/contact?topic=pro",
    },
    featured: true,
    features: [
      {
        label: bi("Everything in Free", "Semua di Free"),
        included: true,
      },
      {
        label: bi(
          "CALO team keys — 60 RPM / 600 requests a day",
          "Kunci tim CALO — 60 RPM / 600 request per hari",
        ),
        included: true,
      },
      {
        label: bi(
          "Team workspace, roles & shared projects",
          "Workspace tim, peran & proyek bersama",
        ),
        included: true,
      },
      {
        label: bi(
          "E-ISP portable billing licence (1 operator)",
          "Lisensi billing portabel E-ISP (1 operator)",
        ),
        included: true,
      },
      {
        label: bi(
          "RADAR multi-router inventory & reports",
          "Inventaris & laporan multi-router RADAR",
        ),
        included: true,
      },
      {
        label: bi(
          "Email support, 1 business day",
          "Dukungan email, 1 hari kerja",
        ),
        included: true,
      },
      {
        label: bi("Priority incident response", "Respons insiden prioritas"),
        included: false,
      },
      {
        label: bi(
          "Self-hosted / on-prem deployment",
          "Deployment self-hosted / on-prem",
        ),
        included: false,
      },
    ],
  },
  {
    id: "enterprise",
    name: "ENTERPRISE",
    tagline: bi(
      "For operators who cannot let data leave the building — on-prem, RBAC, SLA, and a named engineer.",
      "Buat pengelola yang data-nya nggak boleh keluar gedung — on-prem, RBAC, SLA, dan engineer bernama.",
    ),
    monthlyIdr: null,
    monthlyUsd: null,
    cta: {
      label: bi("Request a quote", "Minta penawaran"),
      href: "/contact?topic=enterprise",
    },
    features: [
      {
        label: bi("Everything in Pro", "Semua di Pro"),
        included: true,
      },
      {
        label: bi(
          "Custom CALO rate limits & private lanes",
          "Batas rate CALO kustom & jalur privat",
        ),
        included: true,
      },
      {
        label: bi(
          "Self-hosted / on-prem deployment",
          "Deployment self-hosted / on-prem",
        ),
        included: true,
      },
      {
        label: bi(
          "SSO / identity federation & audit trail",
          "SSO / federasi identitas & jejak audit",
        ),
        included: true,
      },
      {
        label: bi(
          "SLA with agreed uptime & response times",
          "SLA uptime & waktu respons yang disepakati",
        ),
        included: true,
      },
      {
        label: bi(
          "Named engineer & onboarding session",
          "Engineer bernama & sesi onboarding",
        ),
        included: true,
      },
      {
        label: bi(
          "Unlimited E-ISP operator seats",
          "Kursi operator E-ISP tanpa batas",
        ),
        included: true,
      },
      {
        label: bi("Quarterly systems review", "Review sistem tiap kuartal"),
        included: true,
      },
    ],
  },
] as const;

export interface MatrixGroup {
  label: string;
  rows: {
    label: Bi;
    values: readonly [string, string, string];
  }[];
}

export const PRICING_MATRIX: readonly MatrixGroup[] = [
  {
    label: "CALO AI GATEWAY",
    rows: [
      {
        label: bi("Guest keys", "Kunci tamu"),
        values: ["6 RPM · 30/day", "60 RPM · 600/day", "Custom"],
      },
      {
        label: bi("Specialist MoE personas", "Persona spesialis MoE"),
        values: ["5", "5", "5 + custom"],
      },
      {
        label: bi("Streaming responses", "Respons streaming"),
        values: ["Yes", "Yes", "Yes"],
      },
      {
        label: bi("Failover lanes", "Jalur failover"),
        values: ["Shared", "Shared", "Dedicated"],
      },
      {
        label: bi("Trace & header visibility", "Visibilitas jejak & header"),
        values: ["Yes", "Yes", "Yes + export"],
      },
    ],
  },
  {
    label: "WORKSPACE & OPS",
    rows: [
      {
        label: bi(
          "Documentation & API reference",
          "Dokumentasi & referensi API",
        ),
        values: ["Yes", "Yes", "Yes"],
      },
      {
        label: bi("Team workspace", "Workspace tim"),
        values: ["No", "Yes", "Yes"],
      },
      {
        label: bi("RADAR workbench", "Workbench RADAR"),
        values: ["Local", "Multi-router", "Multi-router + reports"],
      },
      {
        label: bi("E-ISP portable billing", "Billing portabel E-ISP"),
        values: ["Simulator", "1 operator", "Unlimited seats"],
      },
      {
        label: bi(
          "Status page & incident feed",
          "Halaman status & feed insiden",
        ),
        values: ["Public", "Public", "Private feed"],
      },
    ],
  },
  {
    label: "TRUST & SUPPORT",
    rows: [
      {
        label: bi("Support channel", "Kanal dukungan"),
        values: ["Community", "Email, 1 day", "Named engineer"],
      },
      {
        label: bi("Incident response", "Respons insiden"),
        values: ["Best effort", "Best effort", "SLA-backed"],
      },
      {
        label: bi("Deployment", "Deployment"),
        values: ["Cloud", "Cloud", "Cloud / on-prem"],
      },
      {
        label: bi("Identity / SSO", "Identitas / SSO"),
        values: ["No", "No", "Yes"],
      },
      {
        label: bi("Audit trail", "Jejak audit"),
        values: ["No", "Workspace", "Workspace + API"],
      },
    ],
  },
] as const;

export const PRICING_FAQ: readonly { question: Bi; answer: Bi }[] = [
  {
    question: bi(
      "Is the FREE tier actually free, or free-until-you-click?",
      "Free tier itu beneran gratis, atau gratis-sampai-klik?",
    ),
    answer: bi(
      "Actually free. CALO guest keys are minted without a credit card and the limits are enforced in the open — 6 requests per minute, 30 per day, with honest 429 responses and a Retry-After header when you hit them. No trial countdown, no card on file, no surprise invoice at 3 AM.",
      "Beneran gratis. Kunci tamu CALO dicetak tanpa kartu kredit dan batasnya dipasang terang-terangan — 6 request per menit, 30 per hari, lengkap dengan respons 429 jujur dan header Retry-After kalau kena. Nggak ada hitung mundur trial, nggak ada kartu tersimpan, nggak ada tagihan mendadak jam 3 pagi.",
    ),
  },
  {
    question: bi(
      "What actually runs on your infrastructure versus mine?",
      "Yang jalan di infrastruktur lo versus infrastruktur kami yang mana?",
    ),
    answer: bi(
      "RADAR and E-ISP are portable binaries that run on your own gear — a laptop, a mini PC, or a box at the POP. Nothing leaves your network unless you explicitly export a report. CALO is the hosted piece: our public MoE gateway, since running a model router is exactly the part nobody wants on a home server.",
      "RADAR dan E-ISP itu binary portabel yang jalan di perangkat lo sendiri — laptop, mini PC, atau kotak di POP. Nggak ada yang keluar jaringan lo kecuali lo sendiri yang ekspor laporan. CALO bagian yang kami host: gerbang MoE publik, karena router model AI itu persis bagian yang nggak mau lo taruh di server rumahan.",
    ),
  },
  {
    question: bi(
      "Can I move between tiers mid-cycle?",
      "Bisa pindah paket di tengah periode?",
    ),
    answer: bi(
      "Yes, any time. Upgrades apply immediately and we prorate the difference. Downgrades take effect at the next renewal so you never lose paid days. Enterprise contracts are agreed per scope instead of a button, because on-prem work is not a dropdown.",
      "Bisa, kapan saja. Upgrade langsung jalan dan selisihnya dihitung proporsional. Downgrade berlaku di perpanjangan berikutnya biar hari yang sudah lo bayar nggak hangus. Kontrak Enterprise disepakati per lingkup, bukan lewat tombol — soalnya kerja on-prem bukan urusan dropdown.",
    ),
  },
  {
    question: bi(
      "Do you train models on our data?",
      "Lo melatih model pakai data kami?",
    ),
    answer: bi(
      "No. Prompts and completions through CALO are routed for inference and discarded — they are not used as training material. On the local products the question barely applies: RADAR reads open DNS and router clues, and E-ISP keeps its ledger as portable JSON on your disk. We do not read your private traffic because we never receive it.",
      "Nggak. Prompt dan respons lewat CALO dipakai untuk inferens saja lalu dibuang — bukan bahan latih. Di produk lokal pertanyaannya nyaris nggak berlaku: RADAR baca petunjuk DNS terbuka dan router, E-ISP simpan buku besar sebagai JSON portabel di disk lo. Kami nggak membaca lalu lintas pribadi lo karena memang tidak pernah menerimanya.",
    ),
  },
  {
    question: bi(
      "What payment methods do you accept?",
      "Metode pembayaran apa yang diterima?",
    ),
    answer: bi(
      "QRIS and bank transfer for Indonesian teams, card for international invoices. Invoices are issued with NPWP details on request. Enterprise agreements can run on a purchase order — tell us your procurement process and we will fit it instead of fighting it.",
      "QRIS dan transfer bank untuk tim Indonesia, kartu untuk invoice internasional. Invoice bisa diterbitkan lengkap dengan NPWP kalau diminta. Perjanjian Enterprise bisa jalan dengan purchase order — ceritakan prosur pengadaan lo, kami yang menyesuaikan, bukan melawan.",
    ),
  },
  {
    question: bi(
      "What happens if I outgrow the tier I paid for?",
      "Kalau saya melampaui paket yang saya bayar?",
    ),
    answer: bi(
      "Rate limits are enforced with clear 429s rather than silent throttling, so you always know where the ceiling is. We will tell you when a workspace is consistently pressing against its limits — before it becomes an outage for your team.",
      "Batas rate ditegakkan dengan respons 429 yang jelas, bukan diam-diam diperlambat, jadi lo selalu tahu di mana batasnya. Kami akan memberi tahu kalau workspace lo konsisten menyentuh batas — sebelum berubah jadi gangguan buat tim lo.",
    ),
  },
] as const;

export const PRICING_PAGE = {
  kickerEn: "PRICING · PLANS & WHAT YOU ACTUALLY GET",
  kickerId: "HARGA · PAKET & YANG LO DAPAT BENERAN",
  titleEn: ["PICK A PLAN,", "NOT A", "SURPRISE."],
  titleId: ["PILIH PAKET,", "BUKAN", "KEJUTAN."],
  descEn:
    "Three tiers, one honest feature matrix, and no asterisk that says “conditions apply” four sections later. Priced for an independent workshop — not for a procurement department's fantasy.",
  descId:
    "Tiga paket, satu matriks fitur yang jujur, dan nggak ada asterisk yang bilang “syarat berlaku” empat bagian kemudian. Dihitung buat warung oprek mandiri — bukan buat fantasi departemen pengadaan.",
} as const;
