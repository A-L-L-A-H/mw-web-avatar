import { bi, type Bi } from "@/lib/site/copy";

export type IntegrationCategory =
  "network" | "ai" | "payments" | "messaging" | "automation" | "observability";

export interface Integration {
  id: string;
  name: string;
  category: IntegrationCategory;
  status: "live" | "beta" | "planned";
  website: string;
  headline: Bi;
  description: Bi;
  /** How it connects: which product and which interface. */
  via: Bi;
  steps: readonly Bi[];
}

export const INTEGRATION_CATEGORIES: readonly {
  id: IntegrationCategory;
  label: Bi;
}[] = [
  { id: "network", label: bi("Network gear", "Perangkat jaringan") },
  { id: "payments", label: bi("Payments", "Pembayaran") },
  { id: "messaging", label: bi("Messaging & identity", "Pesan & identitas") },
  { id: "ai", label: bi("AI & models", "AI & model") },
  { id: "automation", label: bi("Automation", "Otomasi") },
  { id: "observability", label: bi("Observability", "Observabilitas") },
] as const;

export const INTEGRATIONS: readonly Integration[] = [
  {
    id: "mikrotik",
    name: "MikroTik RouterOS",
    category: "network",
    status: "live",
    website: "https://mikrotik.com",
    headline: bi(
      "Read every POP without a RADIUS box",
      "Baca semua POP tanpa kotak RADIUS",
    ),
    description: bi(
      "RADAR discovers routers on your LAN, pulls PPPoE and Hotspot client tables, and keeps counters fresh so E-ISP can bill and cut lines from the same picture.",
      "RADAR menemukan router di LAN lo, menarik tabel klien PPPoE dan Hotspot, dan menjaga penghitung tetap segar supaya E-ISP bisa menagih dan memutus jalur dari gambaran yang sama.",
    ),
    via: bi(
      "RADAR reader → RouterOS API / CLI read-only",
      "Pembaca RADAR → API / CLI RouterOS baca-saja",
    ),
    steps: [
      bi(
        "Create a read-only API user on the router.",
        "Buat user API baca-saja di router.",
      ),
      bi(
        "Point RADAR at the address; discovery lists the rest.",
        "Arahkan RADAR ke alamatnya; penemuan akan memetakan sisanya.",
      ),
      bi(
        "Name the devices once; reports stay readable from then on.",
        "Beri nama perangkat sekali; laporan tetap terbaca sejak saat itu.",
      ),
    ],
  },
  {
    id: "qris",
    name: "EMVCo QRIS",
    category: "payments",
    status: "live",
    website: "https://www.qris.id",
    headline: bi(
      "Scan, settle, line reopens itself",
      "Pindai, lunas, jalur kebuka sendiri",
    ),
    description: bi(
      "E-ISP issues dynamic EMVCo QR codes with CRC16 verification, reconciles the settlement, and auto-restores an isolated subscriber the moment payment clears.",
      "E-ISP menerbitkan kode QR EMVCo dinamis dengan verifikasi CRC16, merekonsiliasi pembayaran, dan membuka kembali pelanggan yang terisolir begitu pembayaran masuk.",
    ),
    via: bi(
      "E-ISP billing → EMVCo QRIS merchant API",
      "Billing E-ISP → API merchant EMVCo QRIS",
    ),
    steps: [
      bi(
        "Register your merchant ID with your acquirer.",
        "Daftarkan merchant ID ke penyedia Anda.",
      ),
      bi(
        "Drop the credentials into the E-ISP payment panel.",
        "Masukkan kredensial ke panel pembayaran E-ISP.",
      ),
      bi(
        "Pick which plans auto-restore on settlement.",
        "Pilih paket mana yang auto-restore saat lunas.",
      ),
    ],
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    category: "messaging",
    status: "live",
    website: "https://business.whatsapp.com",
    headline: bi(
      "Polite receipts, never a rude nudge",
      "Struk sopan, bukan sindiran kasar",
    ),
    description: bi(
      "E-ISP sends QRIS invoices and payment receipts over WhatsApp with humane templates — no shouting, no dumping customer records to a third-party cloud.",
      "E-ISP mengirim invoice QRIS dan struk lewat WhatsApp dengan templat wajar — tanpa teriakan, tanpa menumpahkan data pelanggan ke cloud pihak ketiga.",
    ),
    via: bi(
      "E-ISP notifications → WhatsApp Business API / webhook",
      "Notifikasi E-ISP → API bisnis WhatsApp / webhook",
    ),
    steps: [
      bi(
        "Connect your WhatsApp Business number.",
        "Hubungkan nomor WhatsApp Business Anda.",
      ),
      bi(
        "Review the three default templates and tone them yours.",
        "Tinjau tiga templat bawaan dan sesuaikan gayanya.",
      ),
      bi(
        "Preview a message before the first live send.",
        "Pratinjau pesan sebelum kirim pertama.",
      ),
    ],
  },
  {
    id: "openai",
    name: "OpenAI-compatible clients",
    category: "ai",
    status: "live",
    website: "https://platform.openai.com/docs",
    headline: bi(
      "One base URL swap and you are on CALO",
      "Ganti satu base URL dan Anda sudah di CALO",
    ),
    description: bi(
      "Any SDK, proxy, or framework that speaks the /v1/chat/completions dialect works against CALO unchanged — point it at the gateway and pick a specialist persona.",
      "SDK, proxy, atau framework mana pun yang bicara dialek /v1/chat/completions jalan ke CALO tanpa diubah — arahkan ke gerbangnya dan pilih persona spesialis.",
    ),
    via: bi(
      "Your app → CALO /v1 endpoints with a guest key",
      "Aplikasi lo → endpoint /v1 CALO dengan kunci tamu",
    ),
    steps: [
      bi(
        "Mint a free guest key from the CALO playground.",
        "Cetak kunci tamu gratis dari playground CALO.",
      ),
      bi(
        "Set base_url to the gateway and keep your SDK.",
        "Set base_url ke gerbangnya, SDK-nya tetap.",
      ),
      bi(
        "Read the X-Calo-* headers to see which lane answered.",
        "Baca header X-Calo-* untuk melihat jalur mana yang menjawab.",
      ),
    ],
  },
  {
    id: "ollama",
    name: "Ollama & local models",
    category: "ai",
    status: "beta",
    website: "https://ollama.com",
    headline: bi(
      "Keep the prompt on your own box",
      "Biarkan prompt tetap di kotak sendiri",
    ),
    description: bi(
      "A local-first bridge lets deterministic tooling fall back to a resident model when the gateway is unreachable — matching our rule that offline workflows must keep working.",
      "Jembatan lokal-first membiarkan tooling deterministik jatuh ke model yang tinggal di mesin saat gerbang tidak terjangkau — sesuai aturan kami bahwa alur kerja offline harus tetap jalan.",
    ),
    via: bi(
      "Local agent → Ollama on localhost",
      "Agen lokal → Ollama di localhost",
    ),
    steps: [
      bi("Run Ollama on the same host.", "Jalankan Ollama di host yang sama."),
      bi(
        "Enable the local fallback in AI_ROUTING_MODE.",
        "Aktifkan fallback lokal di AI_ROUTING_MODE.",
      ),
      bi(
        "Leave egress on loopback unless you allowlist a host.",
        "Biarkan egress di loopback kecuali Anda memasukkan host ke allowlist.",
      ),
    ],
  },
  {
    id: "slack",
    name: "Slack",
    category: "messaging",
    status: "beta",
    website: "https://api.slack.com",
    headline: bi(
      "Incidents land where the team already is",
      "Insiden masuk ke tempat tim sudah berada",
    ),
    description: bi(
      "Post status changes and inquiry updates into a channel via an incoming webhook, so nobody has to remember to check a dashboard.",
      "Kirim perubahan status dan pembaruan inquiry ke channel lewat webhook masuk, jadi tidak ada yang perlu ingat mengecek dashboard.",
    ),
    via: bi(
      "Status board → Slack incoming webhook",
      "Papan status → Slack incoming webhook",
    ),
    steps: [
      bi(
        "Create an incoming webhook for your channel.",
        "Buat webhook masuk untuk channel Anda.",
      ),
      bi(
        "Paste it into the notification settings.",
        "Tempel ke pengaturan notifikasi.",
      ),
      bi(
        "Send a test incident and confirm the tone.",
        "Kirim insiden uji dan pastikan gayanya pas.",
      ),
    ],
  },
  {
    id: "n8n",
    name: "n8n / Make",
    category: "automation",
    status: "live",
    website: "https://n8n.io",
    headline: bi(
      "Wire briefs and status into your flows",
      "Sambungkan brief dan status ke alur Anda",
    ),
    description: bi(
      "Every REST surface here is boring on purpose: JSON in, JSON out, signed webhooks out — so a no-code flow is a five-minute job, not a project.",
      "Setiap permukaan REST di sini sengaja membosankan: JSON masuk, JSON keluar, webhook bertanda tangan keluar — jadi alur no-code adalah kerja lima menit, bukan proyek.",
    ),
    via: bi(
      "Your flow → AVATAR webhooks / REST",
      "Alur lo → webhook / REST AVATAR",
    ),
    steps: [
      bi(
        "Add a webhook trigger pointing at /api/inquiries/notify.",
        "Tambahkan pemicu webhook yang menunjuk ke /api/inquiries/notify.",
      ),
      bi(
        "Verify the signature before trusting the payload.",
        "Verifikasi tanda tangan sebelum mempercayai payload.",
      ),
      bi(
        "Map reference codes to your existing ticket IDs.",
        "Petakan kode referensi ke ID tiket Anda yang sudah ada.",
      ),
    ],
  },
  {
    id: "uptime",
    name: "Uptime monitors",
    category: "observability",
    status: "live",
    website: "https://uptimerobot.com",
    headline: bi(
      "Point any prober at /api/health",
      "Arahkan prober apa pun ke /api/health",
    ),
    description: bi(
      "The health endpoint returns machine-readable subsystem state with no-store headers — ideal for the monitor you already run, or the one you were about to buy.",
      "Endpoint health mengembalikan status subsystem yang bisa dibaca mesin dengan header no-store — cocok untuk pemantau yang sudah Anda punya, atau yang mau Anda beli.",
    ),
    via: bi(
      "External prober → GET /api/health",
      "Prober eksternal → GET /api/health",
    ),
    steps: [
      bi(
        "Create an HTTP monitor with a 60-second interval.",
        "Buat monitor HTTP dengan interval 60 detik.",
      ),
      bi(
        'Expect HTTP 200 and body status "ok".',
        'Ekspektasikan HTTP 200 dan body status "ok".',
      ),
      bi(
        "Wire alerts into the same channel as your incidents.",
        "Sambungkan alert ke kanal insiden Anda.",
      ),
    ],
  },
] as const;

export const INTEGRATIONS_PAGE = {
  kickerEn: "INTEGRATIONS · PLUG THE WORKSHOP IN",
  kickerId: "INTEGRASI · COLOKKAN BENGKELNYA",
  titleEn: ["IT PLUGS", "INTO WHAT", "YOU ALREADY RUN."],
  titleId: ["BISA DICOLOK", "KE YANG SUDAH", "ANDA PAKAI."],
  descEn:
    "MikroTik, QRIS, WhatsApp, OpenAI-compatible SDKs, no-code flows, and plain webhooks. If it speaks HTTP, it probably already talks to AVATAR.",
  descId:
    "MikroTik, QRIS, WhatsApp, SDK kompatibel OpenAI, alur no-code, dan webhook polos. Kalau bicara HTTP, kemungkinan sudah bicara dengan AVATAR.",
} as const;
