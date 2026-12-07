import { bi, type Bi } from "@/lib/site/copy";

/** Help center categories, each with curated articles and real answers. */
export interface HelpArticle {
  slug: string;
  question: Bi;
  answer: readonly Bi[];
  keywords: readonly string[];
}

export interface HelpCategory {
  id: string;
  label: Bi;
  description: Bi;
  articles: HelpArticle[];
}

export const HELP_CATEGORIES: readonly HelpCategory[] = [
  {
    id: "getting-started",
    label: bi("Getting started", "Mulai di sini"),
    description: bi(
      "Installs, first runs, and the questions everyone asks on day one.",
      "Instalasi, jalankan pertama, dan pertanyaan yang selalu muncul di hari pertama.",
    ),
    articles: [
      {
        slug: "where-do-i-start",
        question: bi(
          "I just arrived. What should I read first?",
          "Baru datang. Baca apa dulu?",
        ),
        answer: [
          bi(
            "Start with the introduction in the docs — five minutes, and it tells you which of the three products matches your problem. If you are fixing a network, RADAR first. If you are billing subscribers, E-ISP. If you just need an AI endpoint, CALO takes one line of code.",
            "Mulai dari pengenalan di dokumentasi — lima menit, dan di situ ada produk mana dari tiga yang cocok dengan masalah lo. Kalau mau benerin jaringan, RADAR dulu. Kalau mau tagih pelanggan, E-ISP. Kalau cuma butuh endpoint AI, CALO cukup satu baris kode.",
          ),
        ],
        keywords: ["start", "begin", "new", "read", "first"],
      },
      {
        slug: "self-host-requirement",
        question: bi(
          "Do I need my own server to run any of this?",
          "Perlu server sendiri buat jalanin semua ini?",
        ),
        answer: [
          bi(
            "For RADAR and E-ISP: not really. They are portable binaries that run on a laptop or mini PC — the point is that your data stays on your gear, so a rented cloud box is optional, not mandatory.",
            "Buat RADAR dan E-ISP: nggak juga. Itu binary portabel yang jalan di laptop atau mini PC — intinya data lo tetap di perangkat lo sendiri, jadi cloud sewa itu opsional, bukan wajib.",
          ),
          bi(
            "CALO is the exception because it is a hosted public gateway. You call it; we run the model router. Free guest keys, no install.",
            "CALO pengecualiannya karena itu gerbang publik yang kami host. Lo memanggilnya; kami yang jalanin routernya. Kunci tamu gratis, tanpa instal.",
          ),
        ],
        keywords: ["server", "host", "vps", "cloud", "install", "self"],
      },
    ],
  },
  {
    id: "billing",
    label: bi("Plans & billing", "Paket & tagihan"),
    description: bi(
      "Tiers, invoices, QRIS, and what happens when you outgrow a plan.",
      "Tingkatan, faktur, QRIS, dan apa yang terjadi kalau lo melampaui paket.",
    ),
    articles: [
      {
        slug: "invoice-payment",
        question: bi("How do I pay an invoice?", "Cara bayar invoice gimana?"),
        answer: [
          bi(
            "Indonesian invoices carry a QRIS code and bank transfer details; international ones take a card. Scan, settle, and the status flips automatically — no need to email us a screenshot unless something does not match.",
            "Invoice Indonesia memuat kode QRIS dan rincian transfer bank; invoice internasional bisa pakai kartu. Pindai, bayar, statusnya langsung berubah — nggak perlu kirim screenshot ke kami kecuali ada yang nggak cocok.",
          ),
        ],
        keywords: ["pay", "invoice", "qris", "transfer", "card", "billing"],
      },
      {
        slug: "change-plan",
        question: bi(
          "Can I upgrade or downgrade mid-month?",
          "Bisa upgrade atau downgrade di tengah bulan?",
        ),
        answer: [
          bi(
            "Upgrades apply immediately with prorating. Downgrades wait for renewal so you keep the days you paid for. If you want to talk it through first, send a brief — a human answers, not a sales bot.",
            "Upgrade langsung berlaku dengan pembagian proporsional. Downgrade menunggu perpanjangan biar hari yang lo bayar nggak hangus. Kalau mau diskusi dulu, kirim brief — manusia yang jawab, bukan bot sales.",
          ),
        ],
        keywords: [
          "upgrade",
          "downgrade",
          "change",
          "plan",
          "cancel",
          "prorate",
        ],
      },
    ],
  },
  {
    id: "troubleshooting",
    label: bi("Troubleshooting", "Pemecahan masalah"),
    description: bi(
      "The failures we actually see, with the fix that usually works.",
      "Kegagalan yang beneran kami temui, lengkap dengan perbaikan yang biasanya ngefek.",
    ),
    articles: [
      {
        slug: "status-429",
        question: bi("Why am I getting HTTP 429?", "Kenapa kena HTTP 429?"),
        answer: [
          bi(
            "CALO free guest keys allow 6 requests per minute and 30 per day. The response carries a Retry-After header in seconds — honour it instead of retrying in a loop, and the lane frees up by itself.",
            "Kunci tamu gratis CALO mengizinkan 6 request per menit dan 30 per hari. Respons membawa header Retry-After dalam detik — ikuti, jangan retry dalam loop, jalurnya akan longgar sendiri.",
          ),
          bi(
            "If you consistently sit at the ceiling, the tier is wrong for your workload, not your code. The pricing page says which one fits.",
            "Kalau kamu konsisten di plafon, paketnya yang salah untuk beban kerjamu, bukan kodenya. Halaman harga sudah menyebut yang cocok.",
          ),
        ],
        keywords: ["429", "rate", "limit", "quota", "throttle", "retry"],
      },
      {
        slug: "radar-no-data",
        question: bi(
          "RADAR is up but shows no traffic",
          "RADAR hidup tapi nggak ada trafik",
        ),
        answer: [
          bi(
            "Almost always a reachability issue: confirm RADAR can reach the router address and that the API user has read permissions. The workbench shows the live connection state on the overview tab — if it says isolated-sandbox, no daemon is configured yet.",
            "Hampir selalu masalah jangkauan: pastikan RADAR bisa menjangkau alamat router dan user API punya izin baca. Workbench menampilkan status koneksi langsung di tab ringkasan — kalau tertulis isolated-sandbox, daemon belum dikonfigurasi.",
          ),
        ],
        keywords: ["radar", "empty", "no data", "traffic", "daemon", "connect"],
      },
      {
        slug: "qris-not-restoring",
        question: bi(
          "QRIS settled but the line stayed isolated",
          "QRIS lunas tapi jalur tetap isolir",
        ),
        answer: [
          bi(
            "Auto-restore runs after EMVCo payload verification succeeds. Check the job list: a failed verify shows the exact reason (usually an amount mismatch or a corrupted payload). Re-issue the QRIS code rather than editing a settled one — the ledger keys on the reference.",
            "Auto-restore berjalan setelah verifikasi payload EMVCo berhasil. Cek daftar job: verifikasi gagal menampilkan alasannya (biasanya jumlah tidak cocok atau payload rusak). Terbitkan ulang kode QRIS, jangan sunting yang sudah lunas — buku besar mengacu ke referensi.",
          ),
        ],
        keywords: ["qris", "isolir", "restore", "payment", "fail", "settle"],
      },
      {
        slug: "admin-cannot-login",
        question: bi(
          "The admin console says unauthorized",
          "Konsol admin bilang unauthorized",
        ),
        answer: [
          bi(
            "The console session lasts 15 minutes and is tied to mw-identity. Sign in again, and make sure IDENTITY_JWKS_URL is configured in the deployment environment — without it every token reads back as invalid by design.",
            "Sesi konsol bertahan 15 menit dan terikat mw-identity. Masuk lagi, dan pastikan IDENTITY_JWKS_URL sudah diisi di lingkungan deployment — tanpa itu setiap token sengaja dibaca tidak valid.",
          ),
        ],
        keywords: [
          "admin",
          "login",
          "auth",
          "unauthorized",
          "identity",
          "cookie",
        ],
      },
    ],
  },
  {
    id: "account",
    label: bi("Account & settings", "Akun & pengaturan"),
    description: bi(
      "Profile, notifications, sessions, and the security switches.",
      "Profil, notifikasi, sesi, dan saklar keamanan.",
    ),
    articles: [
      {
        slug: "export-data",
        question: bi("How do I export my data?", "Cara ekspor data saya?"),
        answer: [
          bi(
            "RADAR and E-ISP write portable JSON you can copy straight out of the data directory. For workspace data, use Settings → Data, or send an export request through the contact page and we hand back an archive.",
            "RADAR dan E-ISP menulis JSON portabel yang bisa langsung disalin dari direktori data. Untuk data workspace, pakai Pengaturan → Data, atau kirim permintaan ekspor lewat halaman kontak dan kami kembalikan arsip.",
          ),
        ],
        keywords: ["export", "download", "data", "backup", "gdpr", "delete"],
      },
    ],
  },
] as const;

export const HELP_ALL_ARTICLES: HelpArticle[] = HELP_CATEGORIES.flatMap(
  (category) => category.articles,
);

export const HELP_PAGE = {
  kickerEn: "HELP CENTER · ANSWERS BEFORE TICKETS",
  kickerId: "PUSAT BANTUAN · JAWABAN SEBELUM TIKET",
  titleEn: ["GOT STUCK?", "THE ANSWER", "IS PROBABLY HERE."],
  titleId: ["MACET?", "JAWABANNYA", "MUNGKIN DI SINI."],
  descEn:
    "Search the answers we give most often, or send a brief and a human from the workshop replies — usually within a business day.",
  descId:
    "Cari jawaban yang paling sering kami berikan, atau kirim brief dan manusia dari bengkel yang membalas — biasanya dalam satu hari kerja.",
  searchPlaceholderEn: "Search help articles…",
  searchPlaceholderId: "Cari artikel bantuan…",
  contactTitleEn: "Still stuck?",
  contactTitleId: "Masih macet?",
  contactCopyEn:
    "Describe what you expected and what happened instead. The more concrete, the faster we can reproduce it.",
  contactCopyId:
    "Ceritakan apa yang Anda harapkan dan apa yang terjadi sebagai gantinya. Makin konkret, makin cepat kami bisa memperbaikinya.",
} as const;
