import { bi, type Bi } from "@/lib/site/copy";

/**
 * API reference catalogue powering `/[locale]/api-docs`.
 *
 * Every entry mirrors a route that actually exists in `app/api/**`. Keep this
 * in sync when routes change — it is the single source rendered into the
 * reference, the sidebar, and the interactive playground's endpoint picker.
 */
export type ApiGroup = "public" | "products" | "platform";

export interface ApiEndpoint {
  id: string;
  method: "GET" | "POST";
  path: string;
  group: ApiGroup;
  summary: Bi;
  auth: "none" | "guest-key" | "session";
  /** Sample request body, when the endpoint accepts one. */
  sampleBody?: string;
  params: readonly {
    name: string;
    in: "query" | "body" | "header";
    required: boolean;
    type: string;
    note: Bi;
  }[];
  response: string;
  notes?: Bi;
}

export const API_ENDPOINTS: readonly ApiEndpoint[] = [
  {
    id: "calo-list",
    method: "GET",
    path: "/api/calo",
    group: "public",
    summary: bi(
      "Current CALO mode, alias catalogue, quota, and recent routing traces.",
      "Mode CALO saat ini, katalog alias, kuota, dan jejak routing terbaru.",
    ),
    auth: "none",
    params: [
      {
        name: "key",
        in: "query",
        required: false,
        type: "string",
        note: bi(
          "Guest key to read quota for. Omit to get a fresh one.",
          "Kunci tamu untuk membaca kuota. Kosongkan untuk mendapat kunci baru.",
        ),
      },
    ],
    response: `{
  "mode": "moe-preview",
  "architecture": "mixture-of-experts",
  "streaming": true,
  "aliases": [{ "id": "calo-kilat", "moeLaneId": "moe-express-01" }],
  "quota": { "key": "calo-guest-…", "rpm": 6, "daily": 30, "used": 0 },
  "traces": []
}`,
  },
  {
    id: "calo-mint",
    method: "POST",
    path: "/api/calo",
    group: "public",
    summary: bi(
      "Mint a fresh free guest key (3 keys/hour per client).",
      "Cetak kunci tamu gratis baru (3 kunci/jam per klien).",
    ),
    auth: "none",
    sampleBody: `{
  "action": "mint-key"
}`,
    params: [
      {
        name: "action",
        in: "body",
        required: true,
        type: '"mint-key"',
        note: bi(
          "Discriminator for this operation.",
          "Pembeda untuk operasi ini.",
        ),
      },
    ],
    response: `{
  "key": "calo-guest-9f3a…",
  "quota": { "rpm": 6, "daily": 30, "used": 0 },
  "mode": "moe-preview"
}`,
    notes: bi(
      "Returns HTTP 429 with Retry-After once the hourly mint cap is reached.",
      "Mengembalikan HTTP 429 dengan Retry-After setelah batas cetak per jam tercapai.",
    ),
  },
  {
    id: "calo-completions",
    method: "POST",
    path: "/api/calo/v1/chat/completions",
    group: "public",
    summary: bi(
      "OpenAI-compatible completion with specialist MoE routing and failover.",
      "Completion kompatibel OpenAI dengan routing MoE spesialis dan failover.",
    ),
    auth: "guest-key",
    sampleBody: `{
  "model": "calo-kilat",
  "messages": [
    { "role": "user", "content": "Ringkas laporan ini jadi 3 poin." }
  ],
  "stream": false
}`,
    params: [
      {
        name: "Authorization",
        in: "header",
        required: false,
        type: "Bearer <guest-key>",
        note: bi(
          "Or send x-calo-key. A key is minted automatically when omitted.",
          "Atau kirim x-calo-key. Kunci dicetak otomatis bila tidak ada.",
        ),
      },
      {
        name: "model",
        in: "body",
        required: true,
        type: "string",
        note: bi(
          "One of the 5 persona aliases: calo-kilat, dukun-kode, …",
          "Salah satu dari 5 alias persona: calo-kilat, dukun-kode, …",
        ),
      },
      {
        name: "stream",
        in: "body",
        required: false,
        type: "boolean",
        note: bi(
          "Server-sent event streaming when true.",
          "Streaming server-sent event bila true.",
        ),
      },
      {
        name: "simulate_outage",
        in: "body",
        required: false,
        type: "boolean",
        note: bi(
          "Force a lane failure to watch failover engage.",
          "Paksa kegagalan jalur untuk melihat failover bekerja.",
        ),
      },
    ],
    response: `{
  "id": "chatcmpl-06s…",
  "object": "chat.completion",
  "model": "calo-kilat",
  "choices": [
    { "index": 0, "message": { "role": "assistant", "content": "…" } }
  ],
  "usage": { "prompt_tokens": 18, "completion_tokens": 96 }
}`,
    notes: bi(
      "Inspect X-Calo-Lane, X-Calo-Failover, and X-RateLimit-* on every response.",
      "Periksa X-Calo-Lane, X-Calo-Failover, dan X-RateLimit-* di setiap respons.",
    ),
  },
  {
    id: "calo-models",
    method: "GET",
    path: "/api/calo/v1/models",
    group: "public",
    summary: bi(
      "List available CALO personas with their specialist lanes.",
      "Daftar persona CALO yang tersedia beserta jalur spesialisnya.",
    ),
    auth: "none",
    params: [],
    response: `{
  "object": "list",
  "data": [
    {
      "id": "calo-kilat",
      "object": "model",
      "owned_by": "avatar-calo",
      "meta": { "architecture": "mixture-of-experts", "streaming": true }
    }
  ]
}`,
  },
  {
    id: "health",
    method: "GET",
    path: "/api/health",
    group: "platform",
    summary: bi(
      "Aggregate subsystem health: mode, daemon wiring, and webhook diagnostics.",
      "Kesehatan subsistem agregat: mode, kabelan daemon, dan diagnosa webhook.",
    ),
    auth: "none",
    params: [],
    response: `{
  "status": "ok",
  "service": "avatar-web-platform",
  "timestamp": "2026-12-08T09:14:22.108Z",
  "subsystems": {
    "calo": { "mode": "go-daemon", "daemonConfigured": true },
    "radar": { "mode": "isolated-sandbox", "daemonConfigured": false },
    "eisp":  { "mode": "isolated-sandbox", "daemonConfigured": false }
  }
}`,
    notes: bi(
      "no-store — poll it as often as your monitor likes.",
      "no-store — poll sesering monitor Anda suka.",
    ),
  },
  {
    id: "radar-overview",
    method: "GET",
    path: "/api/radar",
    group: "products",
    summary: bi(
      "Aggregated, anonymised RADAR overview for the current session.",
      "Ringkasan RADAR teragregasi dan teranonimkan untuk sesi berjalan.",
    ),
    auth: "none",
    params: [
      {
        name: "x-avatar-sandbox-session",
        in: "header",
        required: false,
        type: "string",
        note: bi(
          "Isolates a sandbox session; falls back to client IP.",
          "Mengisolir sesi sandbox; kembali ke IP klien bila tidak ada.",
        ),
      },
    ],
    response: `{
  "mode": "isolated-sandbox",
  "devices": 6,
  "topTalkers": [{ "device": "laptop-ari", "bytes": 18223412 }],
  "categories": [{ "name": "streaming", "share": 0.42 }],
  "hourly": [12, 8, 4, 31, 46]
}`,
  },
  {
    id: "radar-ingest",
    method: "POST",
    path: "/api/radar",
    group: "products",
    summary: bi(
      "Ingest MikroTik log lines or classified domains for the local reader.",
      "Ingest baris log MikroTik atau domain terklasifikasi untuk pembaca lokal.",
    ),
    auth: "none",
    sampleBody: `{
  "lines": [
    "<134>Nov 8 09:12:01 router firewall: forward src=10.0.0.14 dst=api.example.com action=accept"
  ],
  "device": "pop-01"
}`,
    params: [
      {
        name: "lines",
        in: "body",
        required: true,
        type: "string[]",
        note: bi(
          "Max 500 lines per request.",
          "Maksimal 500 baris per permintaan.",
        ),
      },
      {
        name: "device",
        in: "body",
        required: false,
        type: "string",
        note: bi(
          "Label for the router that produced them.",
          "Label router penghasil.",
        ),
      },
    ],
    response: `{
  "accepted": 471,
  "dropped": 29,
  "observations": 183
}`,
    notes: bi(
      "Rate-limited to 30 writes/minute per client; returns 429 with Retry-After.",
      "Dibatasi 30 tulis/menit per klien; mengembalikan 429 dengan Retry-After.",
    ),
  },
  {
    id: "eisp-get",
    method: "GET",
    path: "/api/eisp",
    group: "products",
    summary: bi(
      "E-ISP ledger snapshot: subscribers, invoices, and line states.",
      "Snapshot buku besar E-ISP: pelanggan, faktur, dan status jalur.",
    ),
    auth: "none",
    params: [],
    response: `{
  "mode": "isolated-sandbox",
  "subscribers": [
    { "id": "sub-014", "plan": "10M/5M", "line": "isolated", "due": 75000 }
  ],
  "pendingQris": 2,
  "settledToday": 11
}`,
  },
  {
    id: "eisp-action",
    method: "POST",
    path: "/api/eisp",
    group: "products",
    summary: bi(
      "Issue a QRIS bill, isolate a line, or restore it after settlement.",
      "Terbitkan tagihan QRIS, isolir jalur, atau buka setelah lunas.",
    ),
    auth: "none",
    sampleBody: `{
  "action": "issue-qris",
  "subscriberId": "sub-014",
  "amountIdr": 75000
}`,
    params: [
      {
        name: "action",
        in: "body",
        required: true,
        type: '"issue-qris" | "isolate" | "restore"',
        note: bi("The operation to run.", "Operasi yang dijalankan."),
      },
      {
        name: "subscriberId",
        in: "body",
        required: true,
        type: "string",
        note: bi("Target subscriber.", "Pelanggan target."),
      },
    ],
    response: `{
  "action": "issue-qris",
  "reference": "AVT-QR-7741",
  "payload": "000201010212…",
  "expiresAt": "2026-12-08T10:14:22Z"
}`,
    notes: bi(
      "Rate-limited to 45 writes/minute per client.",
      "Dibatasi 45 tulis/menit per klien.",
    ),
  },
  {
    id: "inquiries-create",
    method: "POST",
    path: "/api/inquiries",
    group: "platform",
    summary: bi(
      "Submit a project brief; returns a one-way lookup hash for tracking.",
      "Kirim brief proyek; mengembalikan hash pencacah satu arah untuk pelacakan.",
    ),
    auth: "none",
    sampleBody: `{
  "topic": "connect",
  "budget": "under-50m",
  "message": "Two sites keep dropping mid-call during peak hours.",
  "email": "you@company.example"
}`,
    params: [
      {
        name: "topic",
        in: "body",
        required: true,
        type: "string",
        note: bi(
          "Maps to a discipline: connect / host / build / run.",
          "Dipetakan ke disiplin: connect / host / build / run.",
        ),
      },
      {
        name: "message",
        in: "body",
        required: true,
        type: "string",
        note: bi(
          "Plain-language description.",
          "Deskripsi berbahasa sederhana.",
        ),
      },
      {
        name: "Idempotency-Key",
        in: "header",
        required: false,
        type: "string",
        note: bi(
          "Replays are deduped for 10 minutes.",
          "Pengulangan di-dedup selama 10 menit.",
        ),
      },
    ],
    response: `{
  "referenceCode": "AVT-2026-4F1C",
  "lookupHash": "6a3f…",
  "status": "received"
}`,
    notes: bi(
      "Rate-limited to 6 requests/10 minutes per client. Keep the hash — it is the only way to look the brief up.",
      "Dibatasi 6 permintaan/10 menit per klien. Simpan hash-nya — itu satu-satunya cara menelusuri brief.",
    ),
  },
  {
    id: "inquiries-notify",
    method: "POST",
    path: "/api/inquiries/notify",
    group: "platform",
    summary: bi(
      "Sign a reference code and push an outbound notification webhook.",
      "Tandatangani kode referensi dan dorong webhook notifikasi keluar.",
    ),
    auth: "none",
    sampleBody: `{
  "referenceCode": "AVT-2026-4F1C",
  "event": "status_changed"
}`,
    params: [
      {
        name: "referenceCode",
        in: "body",
        required: true,
        type: "string (AVT-YYYY-XXXX)",
        note: bi(
          "Must match AVT-<year>-<4 alnum>.",
          "Harus cocok dengan AVT-<tahun>-<4 alnum>.",
        ),
      },
    ],
    response: `{ "ok": true, "dispatched": 1 }`,
    notes: bi(
      "Rate-limited to 12 requests/10 minutes per client.",
      "Dibatasi 12 permintaan/10 menit per klien.",
    ),
  },
  {
    id: "identity-me",
    method: "GET",
    path: "/api/identity/me",
    group: "platform",
    summary: bi(
      "Current admin session claims, or 401 when signed out.",
      "Klaim sesi admin saat ini, atau 401 bila belum masuk.",
    ),
    auth: "session",
    params: [],
    response: `{
  "authenticated": true,
  "user": { "id": "…", "email": "ops@example.com", "role": "admin" }
}`,
    notes: bi(
      "Session lasts 15 minutes; cookie is httpOnly and HMAC-signed.",
      "Sesi berlangsung 15 menit; cookie bersifat httpOnly dan bertanda tangan HMAC.",
    ),
  },
  {
    id: "identity-logout",
    method: "POST",
    path: "/api/identity/logout",
    group: "platform",
    summary: bi(
      "Clear the admin session cookie.",
      "Bersihkan cookie sesi admin.",
    ),
    auth: "none",
    params: [],
    response: `{ "ok": true }`,
  },
] as const;

export const API_GROUP_LABELS: Record<ApiGroup, Bi> = {
  public: bi("Public gateway", "Gerbang publik"),
  products: bi("Products", "Produk"),
  platform: bi("Platform & ops", "Platform & ops"),
};

export const API_DOCS_PAGE = {
  kickerEn: "API DOCS · REFERENCE & PLAYGROUND",
  kickerId: "DOKUMEN API · REFERENSI & PLAYGROUND",
  titleEn: ["THE API,", "WITH A", "LIVE WIRE."],
  titleId: ["API-NYA,", "DENGAN", "ARUS LANGSUNG."],
  descEn:
    "Every route, its real shape, and a playground that calls it right here. Base URL is the origin you are reading this on — no signup wall, no fake sandbox.",
  descId:
    "Setiap route, bentuk aslinya, dan playground yang memanggilnya dari sini. Base URL adalah origin tempat Anda membaca ini — tanpa dinding pendaftaran, tanpa sandbox palsu.",
} as const;
