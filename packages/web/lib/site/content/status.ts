import { bi, type Bi } from "@/lib/site/copy";

export type ServiceState =
  | "operational"
  | "degraded"
  | "outage"
  | "maintenance"
  | "unknown";

export const SERVICE_STATE_LABELS: Record<ServiceState, Bi> = {
  operational: bi("Operational", "Normal"),
  degraded: bi("Degraded", "Terdegradasi"),
  outage: bi("Outage", "Gangguan"),
  maintenance: bi("Maintenance", "Pemeliharaan"),
  unknown: bi("Unknown", "Tidak diketahui"),
};

export interface StatusComponent {
  id: string;
  name: string;
  description: Bi;
  /**
   * Health endpoint polled by the live status client, or `null` for components
   * reported from the aggregate `/api/health` payload only.
   */
  probe: string | null;
  /** Key inside the `/api/health` `subsystems` object, when present. */
  subsystem: string | null;
  group: "platform" | "products" | "edge";
}

/** Components rendered on the status board, mirroring `/api/health`. */
export const STATUS_COMPONENTS: readonly StatusComponent[] = [
  {
    id: "web",
    name: "Web platform",
    description: bi(
      "Marketing site, console shell, and every server-rendered route.",
      "Situs marketing, shell konsol, dan seluruh route yang di-render server.",
    ),
    probe: "/api/health",
    subsystem: null,
    group: "platform",
  },
  {
    id: "calo",
    name: "CALO AI gateway",
    description: bi(
      "Public MoE router, guest keys, and /v1 OpenAI-compatible endpoints.",
      "Router MoE publik, kunci tamu, dan endpoint /v1 kompatibel OpenAI.",
    ),
    probe: "/api/health",
    subsystem: "calo",
    group: "products",
  },
  {
    id: "radar",
    name: "RADAR reader",
    description: bi(
      "MikroTik discovery, DNS clue classification, and usage reports.",
      "Penemuan MikroTik, klasifikasi petunjuk DNS, dan laporan penggunaan.",
    ),
    probe: "/api/health",
    subsystem: "radar",
    group: "products",
  },
  {
    id: "eisp",
    name: "E-ISP billing",
    description: bi(
      "Portable ledger, QRIS settlement, isolate and auto-restore.",
      "Buku besar portabel, penyelesaian QRIS, isolir dan auto-restore.",
    ),
    probe: "/api/health",
    subsystem: "eisp",
    group: "products",
  },
  {
    id: "inquiry-webhook",
    name: "Inquiry webhook",
    description: bi(
      "Outbound notifications for new briefs and status changes.",
      "Notifikasi keluar untuk brief baru dan perubahan status.",
    ),
    probe: "/api/health",
    subsystem: "inquiryWebhook",
    group: "edge",
  },
] as const;

export const STATUS_GROUPS: readonly {
  id: StatusComponent["group"];
  label: Bi;
}[] = [
  { id: "platform", label: bi("Platform", "Platform") },
  { id: "products", label: bi("Products", "Produk") },
  { id: "edge", label: bi("Integrations & webhooks", "Integrasi & webhook") },
] as const;

/** Named maintenance/incident windows, newest first. Empty = quiet month. */
export interface StatusIncident {
  id: string;
  date: string;
  severity: "maintenance" | "degraded" | "outage" | "resolved";
  title: Bi;
  body: Bi;
  updates: { at: string; text: Bi }[];
}

export const STATUS_INCIDENTS: readonly StatusIncident[] = [
  {
    id: "2026-11-04-calo-failover",
    date: "2026-11-04",
    severity: "resolved",
    title: bi(
      "CALO standby lane absorbed a primary-lane stall",
      "Jalur cadangan CALO menyerap macetnya jalur utama",
    ),
    body: bi(
      "A specialist lane stopped responding for 4 minutes. The circuit breaker opened, requests rerouted to the standby lane, and no client saw a hard failure — X-Calo-Failover headers recorded the switchover on every affected response.",
      "Salah satu jalur spesialis berhenti merespons selama 4 menit. Circuit breaker terbuka, permintaan dialihkan ke jalur cadangan, dan tidak ada klien yang mengalami kegagalan keras — header X-Calo-Failover mencatat perpindahan pada setiap respons yang terdampak.",
    ),
    updates: [
      {
        at: "04 Nov 2026, 14:32 UTC",
        text: bi(
          "Monitoring flagged elevated latency on moe-reasoning-03. Failover engaged automatically.",
          "Pemantauan menandai latensi tinggi pada moe-reasoning-03. Failover aktif otomatis.",
        ),
      },
      {
        at: "04 Nov 2026, 14:36 UTC",
        text: bi(
          "Primary lane recovered; traffic drained back with no retry storm.",
          "Jalur utama pulih; trafik kembali mengalir tanpa badai retry.",
        ),
      },
      {
        at: "04 Nov 2026, 15:10 UTC",
        text: bi(
          "Incident closed. Failover thresholds tightened as a follow-up.",
          "Insiden ditutup. Ambang failover diperketat sebagai tindak lanjut.",
        ),
      },
    ],
  },
  {
    id: "2026-10-19-identity-maintenance",
    date: "2026-10-19",
    severity: "maintenance",
    title: bi(
      "Scheduled identity key rotation",
      "Rotasi kunci identitas terjadwal",
    ),
    body: bi(
      "The RS256 signing key for mw-identity was rotated. Admin sessions older than 15 minutes were invalidated once; the public site and all guest-key traffic were unaffected.",
      "Kunci tanda tangan RS256 untuk mw-identity dirotasi. Sesi admin yang lebih tua dari 15 menit dinonaktifkan sekali; situs publik dan seluruh trafik kunci tamu tidak terdampak.",
    ),
    updates: [
      {
        at: "19 Oct 2026, 21:00 UTC",
        text: bi(
          "Rotation window opened; JWKS published with the new key.",
          "Jendela rotasi dibuka; JWKS menerbitkan kunci baru.",
        ),
      },
      {
        at: "19 Oct 2026, 21:12 UTC",
        text: bi(
          "Rotation verified on all regions. Window closed.",
          "Rotasi diverifikasi di seluruh wilayah. Jendela ditutup.",
        ),
      },
    ],
  },
] as const;

export const STATUS_PAGE = {
  kickerEn: "STATUS · LIVE SYSTEM BOARD",
  kickerId: "STATUS · PAPAN SISTEM LANGSUNG",
  titleEn: ["IS IT", "JUST US,", "OR EVERYONE?"],
  titleId: ["EMANG KAMI,", "ATAU SEMUA", "LAGI RUSAK?"],
  descEn:
    "A real probe against /api/health, refreshed on the page — not a decorative wall of green squares. If something is broken, it is coloured broken.",
  descId:
    "Probe beneran ke /api/health, di-refresh di halaman — bukan dinding kotak hijau hiasan. Kalau ada yang rusak, warnanya rusak.",
} as const;
