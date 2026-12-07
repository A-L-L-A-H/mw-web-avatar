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

/** Body of a documentation article: prose, bullets, optional code + callout. */
export interface DocBody {
  intro: Bi;
  points: readonly Bi[];
  code?: { lang: string; code: string };
  note?: { tone: "info" | "warn" | "merah"; title: Bi; body: Bi };
}

export const DOC_BODIES: Readonly<Record<string, DocBody>> = {
  introduction: {
    intro: bi(
      "AVATAR is an independent systems workshop, and everything on the shelf exists because the workshop needed it first. Three products, one shared rule: the work runs on your gear and does not peek at what is not its business.",
      "AVATAR adalah bengkel sistem independen, dan semua yang ada di rak lahir karena bengkelnya sendiri membutuhkannya lebih dulu. Tiga produk, satu aturan bersama: kerjanya jalan di perangkat Anda dan tidak mengintip urusan yang bukan urusannya.",
    ),
    points: [
      bi(
        "RADAR — local-first network analytics. It reads open DNS and router clues and refuses to decrypt traffic.",
        "RADAR — analitik jaringan lokal. Membaca petunjuk DNS terbuka dan router, menolak mendekripsi trafik.",
      ),
      bi(
        "E-ISP — portable ISP billing riding on RADAR: plans, QRIS settlement, isolate and auto-restore.",
        "E-ISP — billing ISP portabel di atas RADAR: paket, penyelesaian QRIS, isolir dan auto-restore.",
      ),
      bi(
        "CALO — a hosted public MoE gateway with 5 specialist personas and an OpenAI-compatible API.",
        "CALO — gerbang MoE publik yang kami host dengan 5 persona spesialis dan API kompatibel OpenAI.",
      ),
      bi(
        "The site you are reading runs on the same boring, dependable stack we sell: Next.js, typed contracts, and a health check you can poll.",
        "Situs yang sedang Anda baca berjalan di tumpukan yang sama boring dan andal yang kami jual: Next.js, kontrak bertipe, dan health check yang bisa Anda poll.",
      ),
    ],
    note: {
      tone: "info",
      title: bi("Where to start", "Mulai dari mana"),
      body: bi(
        "New to the bench? Read Installation, then Your first network — everything else is reference material you can come back to.",
        "Baru ke bengkel? Baca Instalasi, lalu Jaringan pertama Anda — sisanya materi referensi yang bisa dibaca belakangan.",
      ),
    },
  },
  installation: {
    intro: bi(
      "There is no package manager ritual and no cloud account step. RADAR and E-ISP are single Go binaries: download, run, open the workbench.",
      "Tidak ada ritual package manager dan tidak ada langkah akun cloud. RADAR dan E-ISP adalah binary Go tunggal: unduh, jalankan, buka workbench.",
    ),
    points: [
      bi(
        "Linux, macOS, and Windows builds ship from the same source.",
        "Build Linux, macOS, dan Windows dirilis dari sumber yang sama.",
      ),
      bi(
        "No daemon required to start — you get an isolated sandbox until you wire a real router.",
        "Tidak perlu daemon untuk memulai — Anda dapat sandbox terisolir sampai menyambungkan router sungguhan.",
      ),
      bi(
        "State lives as portable JSON in the data directory; copying that folder is your backup.",
        "State hidup sebagai JSON portabel di direktori data; menyalin folder itu adalah cadangan Anda.",
      ),
    ],
    code: {
      lang: "shell",
      code: `# fetch the portable build for your platform
curl -LO https://avatar.net.id/releases/radar-linux-amd64
chmod +x radar-linux-amd64

# run it; the workbench opens on :7700
./radar-linux-amd64 --data ./avatar-data

# confirm the process answers
curl -s http://127.0.0.1:7700/api/health | jq .status`,
    },
    note: {
      tone: "warn",
      title: bi("Keep the data directory", "Jaga direktori data"),
      body: bi(
        "Every ledger row, device name, and classification you create lives there. It is deliberately plain JSON so your backup tool already understands it.",
        "Setiap baris buku besar, nama perangkat, dan klasifikasi yang Anda buat ada di sana. Sengaja berupa JSON polos agar alat backup Anda sudah paham membacanya.",
      ),
    },
  },
  "first-network": {
    intro: bi(
      "RADAR discovers routers on your LAN and reads them over the RouterOS API with a read-only user. It never asks for write access, because it never intends to write.",
      "RADAR menemukan router di LAN dan membacanya lewat API RouterOS dengan user baca-saja. Ia tidak pernah meminta izin tulis karena tidak pernah berniat menulis.",
    ),
    points: [
      bi(
        "Create a dedicated read-only user — not your admin credential.",
        "Buat user baca-saja khusus — bukan kredensial admin Anda.",
      ),
      bi(
        "Discovery lists every reachable POP; name them as you go so reports stay human.",
        "Penemuan memetakan setiap POP yang terjangkau; beri nama selagi jalan agar laporan tetap manusiawi.",
      ),
      bi(
        "Device owner tags turn '10.0.0.14 is eating 40%' into 'the POS terminal is eating 40%'.",
        "Tag pemilik perangkat mengubah '10.0.0.14 nyedot 40%' menjadi 'terminal POS nyedot 40%'.",
      ),
    ],
    code: {
      lang: "routeros",
      code: `/user add name=radar-read group=read comment="RADAR reader"
/tool/sock/service
set 0 name=radar-api address=10.0.0.0/24 port=8728`,
    },
    note: {
      tone: "merah",
      title: bi("The ethical boundary", "Batas etikanya"),
      body: bi(
        "RADAR reads DNS names and counters only. It does not decrypt HTTPS, capture payloads, or open message contents — and there is no configuration flag that turns this on.",
        "RADAR hanya membaca nama DNS dan penghitung. Tidak ada dekripsi HTTPS, tangkapan payload, atau pembukaan isi pesan — dan tidak ada bendera konfigurasi yang menyalakan itu.",
      ),
    },
  },
  radar: {
    intro: bi(
      "RADAR is the eyes of the stack: who is active, what is consuming bandwidth, and when traffic spikes — computed locally, never phoned home.",
      "RADAR adalah mata dari tumpukan ini: siapa yang aktif, apa yang menghabiskan bandwidth, dan kapan trafik melonjak — dihitung lokal, tidak pernah mengirim pulang.",
    ),
    points: [
      bi(
        "Overview, hourly rhythm, and device table update from the same observation store.",
        "Ringkasan, ritme per jam, dan tabel perangkat diperbarui dari toko observasi yang sama.",
      ),
      bi(
        "Domain categories are local rules you can override — no cloud classifier.",
        "Kategori domain adalah aturan lokal yang bisa Anda ubah — tanpa klasifier cloud.",
      ),
      bi(
        "Usage reports export as text or CSV for whoever needs to see them.",
        "Laporan penggunaan diekspor sebagai teks atau CSV untuk pihak yang perlu melihatnya.",
      ),
      bi(
        "Anonymised mode strips device labels when you share a screenshot.",
        "Mode anonim menghapus label perangkat saat Anda membagikan tangkapan layar.",
      ),
    ],
    note: {
      tone: "info",
      title: bi("MikroTik first", "MikroTik dulu"),
      body: bi(
        "RouterOS is the primary target because that is where the field lives. Other gear works through the log-ingest endpoint; open a brief for the specifics.",
        "RouterOS adalah target utama karena di situ ladangnya. Perangkat lain bekerja lewat endpoint ingest log; kirim brief untuk detailnya.",
      ),
    },
  },
  "e-isp": {
    intro: bi(
      "E-ISP turns RADAR's router knowledge into a billing book: plans, invoices, QRIS settlement, and instant line control — all from one portable binary with zero VPS tax.",
      "E-ISP mengubah pengetahuan router RADAR menjadi buku tagihan: paket, faktur, penyelesaian QRIS, dan kontrol jalur instan — semua dari satu binary portabel tanpa pajak VPS.",
    ),
    points: [
      bi(
        "Subscribers are discovered from MikroTik — no double entry of PPPoE secrets.",
        "Pelanggan ditemukan dari MikroTik — tanpa input ganda rahasia PPPoE.",
      ),
      bi(
        "EMVCo QR codes carry CRC16 verification; settlement triggers auto-restore.",
        "Kode QR EMVCo membawa verifikasi CRC16; penyelesaian memicu auto-restore.",
      ),
      bi(
        "Isolate and restore are explicit, auditable commands — never a side effect.",
        "Isolir dan buka adalah perintah eksplisit yang bisa diaudit — bukan efek samping.",
      ),
      bi(
        "WhatsApp notices are polite by default, because a bill is not an insult.",
        "Notifikasi WhatsApp sopan secara bawaan, karena tagihan bukan penghinaan.",
      ),
    ],
    note: {
      tone: "warn",
      title: bi("RADAR must be running", "RADAR harus berjalan"),
      body: bi(
        "E-ISP reads routers through RADAR. Without a live RADAR reader there are no subscribers to bill — the dashboard will tell you plainly instead of pretending.",
        "E-ISP membaca router melalui RADAR. Tanpa pembaca RADAR aktif, tidak ada pelanggan untuk ditagih — dasbor akan mengatakannya terang-terangan, bukan berpura-pura.",
      ),
    },
  },
  calo: {
    intro: bi(
      "CALO is a hosted public gateway with a Mixture-of-Experts router: five street personas, each with a specialist lane and an automatic standby failover.",
      "CALO adalah gerbang publik yang kami host dengan router Mixture-of-Experts: lima persona jalanan, masing-masing dengan jalur spesialis dan failover cadangan otomatis.",
    ),
    points: [
      bi(
        "Free guest keys: 6 RPM and 30 requests a day, minted without a card.",
        "Kunci tamu gratis: 6 RPM dan 30 request per hari, dicetak tanpa kartu.",
      ),
      bi(
        "Every response stamps X-Calo-Lane and X-Calo-Failover so routing is observable.",
        "Setiap respons menempelkan X-Calo-Lane dan X-Calo-Failover agar routing teramati.",
      ),
      bi(
        "Rate limits answer with 429 plus Retry-After — honour the header, not your loop.",
        "Batas rate dijawab dengan 429 plus Retry-After — ikuti headernya, bukan loop Anda.",
      ),
      bi(
        "penipu-halu is satire that audits hype; it will not help anyone actually deceive.",
        "penipu-halu adalah satire yang mengaudit klaim kosong; tidak akan membantu siapa pun menipu sungguhan.",
      ),
    ],
    note: {
      tone: "merah",
      title: bi("No prompt retention", "Tidak ada penyimpanan prompt"),
      body: bi(
        "Prompts and completions are processed and discarded. Routing traces keep lane, latency, and status only — never text.",
        "Prompt dan respons diproses lalu dibuang. Jejak routing hanya menyimpan jalur, latensi, dan status — tidak pernah teks.",
      ),
    },
  },
  "api-auth": {
    intro: bi(
      "CALO uses guest keys as bearer credentials. There is no client registration step — a key is minted on demand and carried in the Authorization header.",
      "CALO memakai kunci tamu sebagai kredensial bearer. Tidak ada langkah registrasi klien — kunci dicetak saat dibutuhkan dan dibawa di header Authorization.",
    ),
    points: [
      bi(
        'Mint via POST /api/calo with action "mint-key", or send no key and let the gateway mint one.',
        'Cetak lewat POST /api/calo dengan action "mint-key", atau kirim tanpa kunci dan biarkan gerbang yang mencetak.',
      ),
      bi(
        "Cap: 3 keys per hour per client, so scripted spam cannot hoard the lane.",
        "Batas: 3 kunci per jam per klien, agar spam terstruktur tidak menimbun jalur.",
      ),
      bi(
        "Admin console sessions are separate: httpOnly, HMAC-signed, 15-minute life.",
        "Sesi konsol admin terpisah: httpOnly, bertanda tangan HMAC, masa berlaku 15 menit.",
      ),
      bi(
        "Rotate by minting a new key; old guest keys expire on their own schedule.",
        "Rotasi dengan mencetak kunci baru; kunci tamu lama kedaluwarsa menurut jadwalnya sendiri.",
      ),
    ],
    code: {
      lang: "bash",
      code: `KEY=$(curl -s -X POST $BASE/api/calo \\
  -H 'content-type: application/json' \\
  -d '{"action":"mint-key"}' | jq -r .key)

curl -X POST $BASE/api/calo/v1/chat/completions \\
  -H "authorization: Bearer $KEY" \\
  -H 'content-type: application/json' \\
  -d '{"model":"calo-kilat","messages":[{"role":"user","content":"halo"}]}'`,
    },
  },
  "api-rate-limits": {
    intro: bi(
      "Limits are enforced per client bucket, not per guessed user. When you cross one you get a 429 you can actually parse.",
      "Batas ditegakkan per kategori klien, bukan per pengguna yang ditebak. Saat Anda melewatinya, Anda mendapat 429 yang benar-benar bisa diurai.",
    ),
    points: [
      bi(
        "Retry-After is whole seconds until the window frees up — sleep that long.",
        "Retry-After adalah detik bulat sampai jendela longgar — tidur selama itu.",
      ),
      bi(
        "X-RateLimit-Remaining on success tells you how much room is left.",
        "X-RateLimit-Remaining saat sukses memberi tahu sisa ruang.",
      ),
      bi(
        "Write endpoints are separately limited (30–45/min) to protect the ledgers.",
        "Endpoint tulis dibatasi terpisah (30–45/menit) untuk melindungi buku besar.",
      ),
      bi(
        "Back off with jitter; a tight retry loop only extends your own window.",
        "Mundur dengan jitter; loop retry rapat hanya memperpanjang jendela Anda sendiri.",
      ),
    ],
    code: {
      lang: "javascript",
      code: `async function callWithBackoff(url, init) {
  const res = await fetch(url, init);
  if (res.status !== 429) return res;
  const wait = Number(res.headers.get("retry-after") ?? 1) * 1000;
  await new Promise(r => setTimeout(r, wait + Math.random() * 250));
  return callWithBackoff(url, init);
}`,
    },
    note: {
      tone: "info",
      title: bi("Honest ceilings", "Plafon yang jujur"),
      body: bi(
        "We would rather show you the ceiling than silently throttle you under it. That is why every limit answers with numbers.",
        "Kami lebih suka menunjukkan plafon daripada diam-diam memperlambat Anda di bawahnya. Itulah sebabnya setiap batas dijawab dengan angka.",
      ),
    },
  },
  "api-webhooks": {
    intro: bi(
      "Inquiry status changes can be pushed out to your endpoint. Payloads are signed, retries are bounded, and the reference code is the only identifier included.",
      "Perubahan status inquiry bisa didorong ke endpoint Anda. Payload ditandatangani, retry berbatas, dan kode referensi adalah satu-satunya pengenal yang disertakan.",
    ),
    points: [
      bi(
        "POST /api/inquiries/notify dispatches an event for a known reference code.",
        "POST /api/inquiries/notify mengirim event untuk kode referensi yang dikenal.",
      ),
      bi(
        "Reference codes look like AVT-2026-4F1C — malformed codes are rejected at the edge.",
        "Kode referensi berbentuk AVT-2026-4F1C — kode salah bentuk ditolak di tepi.",
      ),
      bi(
        "Verify the HMAC before trusting the body; drop anything that fails.",
        "Verifikasi HMAC sebelum mempercayai body; buang yang gagal.",
      ),
      bi(
        "Rate-limited to 12 dispatches per 10 minutes per client.",
        "Dibatasi 12 pengiriman per 10 menit per klien.",
      ),
    ],
    note: {
      tone: "warn",
      title: bi("No PII in payloads", "Tanpa data pribadi di payload"),
      body: bi(
        "Webhooks carry identifiers and state only. If your flow needs the message text, fetch it after verifying — do not expect us to push it out.",
        "Webhook hanya membawa pengenal dan status. Jika alur Anda butuh teks pesannya, ambil setelah verifikasi — jangan berharap kami mendorongnya.",
      ),
    },
  },
  deployment: {
    intro: bi(
      "Production runs as a standalone Next.js output behind Coolify's Docker layer, with a health check the platform can poll without authentication.",
      "Produksi berjalan sebagai output Next.js standalone di belakang lapisan Docker Coolify, dengan health check yang bisa dipoll platform tanpa otentikasi.",
    ),
    points: [
      bi(
        "Multi-stage Dockerfile; compose file ships for Coolify's dockercompose build pack.",
        "Dockerfile multi-stage; file compose disediakan untuk build pack dockercompose Coolify.",
      ),
      bi(
        "GET /api/health returns subsystem modes with Cache-Control: no-store.",
        "GET /api/health mengembalikan mode subsystem dengan Cache-Control: no-store.",
      ),
      bi(
        "Set identity and webhook secrets from the platform environment — never from the repo.",
        "Isi rahasia identitas dan webhook dari lingkungan platform — bukan dari repo.",
      ),
      bi(
        "Promotion is dev → main through a reviewed PR with required checks green.",
        "Promosi adalah dev → main lewat PR yang ditinjau dengan check wajib hijau.",
      ),
    ],
    code: {
      lang: "yaml",
      code: `services:
  avatar-web:
    build: .
    ports: ["3001:3001"]
    environment:
      APP_URL: https://avatar.net.id
      IDENTITY_JWKS_URL: \${IDENTITY_JWKS_URL}
      IDENTITY_SESSION_SECRET: \${IDENTITY_SESSION_SECRET}
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:3001/api/health"]
      interval: 30s
      timeout: 5s
      retries: 3`,
    },
  },
  security: {
    intro: bi(
      "The security posture is deliberately boring: fail closed, keep secrets out of the tree, and default every AI surface to loopback.",
      "Postur keamanannya sengaja membosankan: gagal ke mode aman, simpan rahasia di luar pohon repo, dan setiap permukaan AI default ke loopback.",
    ),
    points: [
      bi(
        "AI_ROUTING_MODE defaults to disabled and AI_ROUTING_EGRESS to loopback; remote egress needs an explicit allowlist.",
        "AI_ROUTING_MODE default disabled dan AI_ROUTING_EGRESS default loopback; egress jauh butuh allowlist eksplisit.",
      ),
      bi(
        "Secrets live in environment injection (SecretRef), never in committed files.",
        "Rahasia hidup di injeksi environment (SecretRef), tidak pernah di file yang di-commit.",
      ),
      bi(
        "Inquiry tracking uses one-way lookup hashes; a leaked token list exposes nothing.",
        "Pelacakan inquiry memakai hash pencacah satu arah; daftar token bocor tidak membuka apa pun.",
      ),
      bi(
        "Sessions are short, httpOnly, HMAC-signed; admin routes refuse unindexed crawl.",
        "Sesi singkat, httpOnly, bertanda tangan HMAC; route admin menolak crawl yang tidak terindeks.",
      ),
      bi(
        "Responses ship nosniff, strict transport, frame-ancestors none, and a CSP.",
        "Respons mengirim nosniff, strict transport, frame-ancestors none, dan CSP.",
      ),
    ],
    note: {
      tone: "merah",
      title: bi("The red lines", "Garis merah"),
      body: bi(
        "No HTTPS decryption, no message interception, no hidden telemetry, no training on your prompts. These are product decisions, not pricing tiers.",
        "Tanpa dekripsi HTTPS, tanpa penyadapan pesan, tanpa telemetry tersembunyi, tanpa latih model dengan prompt Anda. Itu keputusan produk, bukan tingkatan harga.",
      ),
    },
  },
  troubleshooting: {
    intro: bi(
      "Five failures account for most of the tickets. Read these before opening one — it will save you a round trip and us a guess.",
      "Lima kegagalan mewakili sebagian besar tiket. Baca ini sebelum membukanya — menghemat satu putaran untuk Anda dan satu tebakan untuk kami.",
    ),
    points: [
      bi(
        "429 on CALO: you are at the ceiling. Honour Retry-After, or pick a tier that matches the load.",
        "429 di CALO: Anda di plafon. Ikuti Retry-After, atau pilih paket yang cocok dengan bebannya.",
      ),
      bi(
        "RADAR shows nothing: check reachability and the read-only user — overview names the failure mode.",
        "RADAR kosong: cek jangkauan dan user baca-saja — ringkasan menyebut mode kegagalannya.",
      ),
      bi(
        "QRIS paid, line still isolated: look at the job list; amount mismatches fail verification loudly.",
        "QRIS lunas, jalur masih isolir: lihat daftar job; selisih jumlah gagal verifikasi dengan jelas.",
      ),
      bi(
        "Admin unauthorized: session expired (15 min) or IDENTITY_JWKS_URL is unset in the environment.",
        "Admin unauthorized: sesi habis (15 menit) atau IDENTITY_JWKS_URL belum diisi di environment.",
      ),
      bi(
        "Page feels dead: hit /api/health first — it tells you which subsystem is sulking.",
        "Halaman terasa mati: cek /api/health dulu — di situ terlihat subsystem mana yang mogok.",
      ),
    ],
    note: {
      tone: "info",
      title: bi("Still stuck?", "Masih macet?"),
      body: bi(
        "Send a brief with the exact error text and what you expected. Concrete beats eloquent — we answer within a business day.",
        "Kirim brief berisi teks error persis dan harapan Anda. Konkret mengalahkan berbumbu — kami menjawab dalam satu hari kerja.",
      ),
    },
  },
};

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
