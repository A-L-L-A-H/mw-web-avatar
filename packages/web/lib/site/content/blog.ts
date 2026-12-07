import { bi, type Bi } from "@/lib/site/copy";

export type BlogCategory = "release" | "field-note" | "security" | "community";

export const BLOG_CATEGORIES: readonly {
  id: BlogCategory;
  label: Bi;
  count?: number;
}[] = [
  { id: "release", label: bi("Releases", "Rilis") },
  { id: "field-note", label: bi("Field notes", "Catatan lapangan") },
  { id: "security", label: bi("Security", "Keamanan") },
  { id: "community", label: bi("Community", "Komunitas") },
] as const;

export interface BlogPost {
  slug: string;
  date: string; // ISO 8601
  category: BlogCategory;
  title: Bi;
  excerpt: Bi;
  body: readonly Bi[];
  tags: readonly string[];
  readMinutes: number;
  featured?: boolean;
}

export function findPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function postsByDate(): readonly BlogPost[] {
  return [...BLOG_POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Changelog / updates feed backing `/[locale]/blog`. Entries are curated by
 * hand (same discipline as the workshop ledger) so the feed never carries
 * filler posts.
 */
export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: "radar-eisp-bundle",
    date: "2026-11-28",
    category: "release",
    title: bi(
      "RADAR × E-ISP bundle: one portable suitcase for the whole ISP",
      "Bundle RADAR × E-ISP: satu koper portabel buat seluruh ISP",
    ),
    excerpt: bi(
      "RADAR reads the routers, E-ISP runs the ledger, and both now ship as a single companion pair — discovery, QRIS settlement, and line control without a VPS tax.",
      "RADAR baca routernya, E-ISP jalankan buku besarnya, dan keduanya kini dikirim sebagai sepasang pasangan — penemuan klien, penyelesaian QRIS, dan kontrol jalur tanpa pajak VPS.",
    ),
    body: [
      bi(
        "For most small ISPs the pairing has been an argument since day one: a monitoring tool that can see everything and a billing tool that can do nothing about it. E-ISP now reads subscribers straight from RADAR's discovery pass, so the PPPoE secret is entered once — on the router — and never copied into a second database.",
        "Bagus kebanyakan ISP kecil, percakapan itu sudah berlangsung sejak hari pertama: alat pemantau yang bisa melihat segalanya dan alat penagihan yang tidak bisa berbuat apa-apa. E-ISP kini membaca pelanggan langsung dari hasil penemuan RADAR, jadi rahasia PPPoE hanya sekali diisi — di router — dan tidak pernah disalin ke basis data kedua.",
      ),
      bi(
        "Settlement is the second half. The QRIS payload is verified with CRC16 before anything is marked paid, and the moment it clears the line restores itself. The operator does not wake up to a WhatsApp thread arguing about a screenshot of a transfer.",
        "Penyelesaian adalah bagian kedua. Payload QRIS diverifikasi dengan CRC16 sebelum apa pun ditandai lunas, dan begitu lolos, jalurnya membuka sendiri. Operator tidak bangun dengan thread WhatsApp yang berdebat soal tangkapan layar bukti transfer.",
      ),
      bi(
        "The whole pair still runs as one portable Go binary. Copy the folder to a laptop, plug into the POP, and the ledger continues from where it stopped — atomic writes, no VPS tax, no migration weekend.",
        "Pasangan ini tetap berjalan sebagai satu binary Go portabel. Salin foldernya ke laptop, colok ke POP, dan buku besarnya lanjut dari titik berhenti — tulisan atomik, tanpa pajak VPS, tanpa akhir pekan migrasi.",
      ),
    ],
    tags: ["radar", "e-isp", "qris", "release"],
    readMinutes: 6,
    featured: true,
  },
  {
    slug: "calo-moe-failover",
    date: "2026-11-14",
    category: "release",
    title: bi(
      "CALO MoE failover lanes, and honest X-Calo-* headers",
      "Jalur failover MoE CALO, dan header X-Calo-* yang jujur",
    ),
    excerpt: bi(
      "Every completion now tells you which specialist lane answered and when the standby lane took over. Guest keys get 6 RPM and 30 requests a day, with a Retry-After header that means it.",
      "Tiap respons kini bilang jalur spesialis mana yang menjawab dan kapan jalur cadangan mengambil alih. Kunci tamu dapat 6 RPM dan 30 request per hari, lengkap dengan header Retry-After yang sungguhan.",
    ),
    body: [
      bi(
        "The problem with a gateway that routes silently is that you cannot tell an outage from congestion. CALO now stamps X-Calo-Lane and X-Calo-Failover on every response, so a stalled specialist lane is visible in the headers before it shows up in a customer complaint.",
        "Masalah gerbang yang merutekan diam-diam adalah Anda tidak bisa membedakan padamnya layanan dari kemacetan. CALO kini menempelkan X-Calo-Lane dan X-Calo-Failover di setiap respons, jadi jalur spesialis yang macet terlihat di header sebelum muncul sebagai keluhan pelanggan.",
      ),
      bi(
        "Failover is a circuit breaker, not a hope: after a lane misses its window the breaker opens, traffic drains to the standby lane, and closes again once the primary proves it is healthy. No retry storm, no configuration flip at 2 AM.",
        "Failover adalah pemutus sirkuit, bukan harapan: setelah jalur melewati batas waktunya, pemutus terbuka, trafik mengalir ke jalur cadangan, dan menutup lagi begitu jalur utama membuktikan sehat. Tanpa badai retry, tanpa membalik konfigurasi jam 2 pagi.",
      ),
      bi(
        "Rate limits kept the same shape but got louder: X-RateLimit-Remaining accompanies success, and 429 answers with a whole-second Retry-After so backoff is arithmetic rather than guesswork.",
        "Batas rate tetap berbentuk sama tapi jadi lebih terdengar: X-RateLimit-Remaining menyertai keberhasilan, dan 429 menjawab dengan Retry-After berdetik bulat sehingga backoff jadi aritmetika, bukan tebakan.",
      ),
    ],
    tags: ["calo", "moe", "failover", "api"],
    readMinutes: 5,
    featured: true,
  },
  {
    slug: "local-only-defaults",
    date: "2026-10-30",
    category: "security",
    title: bi(
      "Why our AI routing defaults to loopback",
      "Kenapa routing AI kami default ke loopback",
    ),
    excerpt: bi(
      "AI_ROUTING_MODE ships disabled and AI_ROUTING_EGRESS ships loopback. Remote egress is an explicit, allowlisted decision — never a fallback that happens while nobody is watching.",
      "AI_ROUTING_MODE dikirim dalam keadaan disabled dan AI_ROUTING_EGRESS dalam keadaan loopback. Egress jauh adalah keputusan eksplisit berbasis allowlist — bukan cadangan yang terjadi diam-diam.",
    ),
    body: [
      bi(
        "Defaults are a promise made to whoever deploys at 11 PM without reading the changelog. Ours is deliberately boring: AI routing off, egress pinned to loopback, and deterministic workflows usable with the model switched off entirely.",
        "Default adalah janji yang dibuat kepada siapa pun yang deploy jam 11 malam tanpa membaca log perubahan. Kami memilih yang paling membosankan: routing AI mati, egress dikunci ke loopback, dan alur kerja deterministik tetap terpakai walau model dimatikan total.",
      ),
      bi(
        "Turning it on is a two-part decision: set AI_ROUTING_MODE, then set AI_ROUTING_EGRESS=allowlist with explicit hosts in AI_ROUTING_ALLOWED_HOSTS. One without the other still goes nowhere — that is the point.",
        "Menyalakannya adalah keputusan dua bagian: set AI_ROUTING_MODE, lalu set AI_ROUTING_EGRESS=allowlist dengan host eksplisit di AI_ROUTING_ALLOWED_HOSTS. Salah satu tanpa yang lain tetap tidak ke mana-mana — dan memang begitu.",
      ),
      bi(
        "The reasoning is in ADR-0005. The short version: an AI feature that quietly phones home makes every other privacy promise on this platform a matter of trust rather than architecture.",
        "Alasannya ada di ADR-0005. Versi pendeknya: fitur AI yang diam-diam mengirim pulang membuat setiap janji privasi lain di platform ini jadi soal kepercayaan, bukan arsitektur.",
      ),
    ],
    tags: ["security", "privacy", "policy", "adr"],
    readMinutes: 7,
  },
  {
    slug: "inquiry-lookup-hashes",
    date: "2026-10-18",
    category: "security",
    title: bi(
      "Inquiry tracking now uses one-way lookup hashes",
      "Pelacakan inquiry kini pakai hash one-way",
    ),
    excerpt: bi(
      "Reference codes still work for clients; the server only keeps an HMAC, so a leaked list of tokens no longer exposes anyone's brief.",
      "Kode referensi tetap berfungsi untuk klien; server hanya menyimpan HMAC, sehingga daftar token yang bocor tidak lagi membuka brief siapa pun.",
    ),
    body: [
      bi(
        "The old tracker stored the raw lookup token next to the inquiry. Anyone who obtained that file could replay every token and read every brief — a single leak would have been the whole customer list.",
        "Pelacak lama menyimpan token pencacah mentah bersama inquiry. Siapa pun yang mendapatkan file itu bisa memainkan ulang setiap token dan membaca setiap brief — satu kebocoran akan berarti seluruh daftar pelanggan.",
      ),
      bi(
        "Now the client holds a short-lived token, the server holds only an HMAC of it, and the match is constant-time. A leaked dump yields nothing because the token was never on our side of the wire to begin with.",
        "Kini klien memegang token jangka pendek, server hanya menyimpan HMAC-nya, dan pencocokan dilakukan konstan-waktu. Dump yang bocor tidak menghasilkan apa pun karena token itu memang tidak pernah ada di sisi kami.",
      ),
      bi(
        "Existing reference codes keep working — the migration recomputed hashes in place, so no client had to be told anything had changed.",
        "Kode referensi lama tetap bekerja — migrasi menghitung ulang hash di tempat, jadi tidak ada klien yang perlu diberi tahu ada perubahan.",
      ),
    ],
    tags: ["security", "inquiries", "privacy"],
    readMinutes: 4,
  },
  {
    slug: "workshop-ledger-v2",
    date: "2026-10-02",
    category: "field-note",
    title: bi(
      "Field note: the ledger survived a 3 AM QRIS settlement",
      "Catatan lapangan: buku besar selamat dari penyelesaian QRIS jam 3 pagi",
    ),
    excerpt: bi(
      "A settlement landed while the upstream link was flapping. The portable atomic JSON ledger rolled forward without a duplicate invoice — here is exactly what held.",
      "Satu penyelesaian masuk saat tautan upstream lagi putus-nyambung. Buku besar JSON atomik portabel jalan lanjut tanpa invoice ganda — ini bagian yang menahannya.",
    ),
    body: [
      bi(
        "The failure mode we were most afraid of is the boring one: a write that half-lands, then a retry that books the same invoice twice and tells a customer they owe for two months.",
        "Mode kegagalan yang paling kami takuti justru yang membosankan: tulisan yang setengah mendarat, lalu retry yang mencatat dua faktur untuk tagihan yang sama dan memberi tahu pelanggan bahwa mereka berhutang dua bulan.",
      ),
      bi(
        "What held: every ledger mutation is write-to-temp, fsync, atomic rename. A crash mid-write leaves the old file exactly as it was, so the recovery path and the normal path are the same line of code — which is the only reason we trust it unattended.",
        "Yang menahannya: setiap mutasi buku besar ditulis ke file sementara, fsync, lalu rename atomik. Crash di tengah tulisan membiarkan file lama persis seperti semula, jadi jalur pemulihan dan jalur normal adalah baris kode yang sama — dan itu satu-satunya alasan kami mempercayainya tanpa dijaga.",
      ),
      bi(
        "The reconciliation pass then compared the settlement reference against existing rows and found nothing to add. A silent success and a hard success looked identical from outside, which is exactly how infrastructure should behave at 3 AM.",
        "Lalu pass rekonsiliasi membandingkan referensi penyelesaian dengan baris yang sudah ada dan tidak menemukan apa pun untuk ditambahkan. Keberhasilan diam dan keberhasilan keras terlihat sama dari luar — dan memang begitulah infrastruktur seharusnya berperilaku jam 3 pagi.",
      ),
    ],
    tags: ["e-isp", "field-note", "reliability"],
    readMinutes: 8,
  },
  {
    slug: "no-80-slide-decks",
    date: "2026-09-20",
    category: "community",
    title: bi(
      "We stopped writing 80-slide decks. Here is what replaced them.",
      "Kami berhenti bikin deck 80 slide. Ini penggantinya.",
    ),
    excerpt: bi(
      "A two-page brief, a working prototype, and an honest list of what we do not know yet. Clients read them, and the projects started finishing on time.",
      "Brief dua halaman, prototipe yang jalan, dan daftar jujur hal yang belum kami tahu. Klien membacanya, dan proyeknya mulai selesai tepat waktu.",
    ),
    body: [
      bi(
        "The slide deck existed to make uncertainty look confident. Two weeks after the meeting nobody could find it, and the project was still where it started — except now with a shape nobody had agreed to.",
        "Deck slide itu ada untuk membuat ketidakpastian terlihat percaya diri. Dua minggu setelah rapat, tidak ada yang bisa menemukannya, dan proyeknya masih di titik awal — hanya saja dengan bentuk yang tidak pernah disepakati siapa pun.",
      ),
      bi(
        "What replaced it: two pages stating the problem, the constraints, and the budget; a clickable prototype over the real data shape; and a section titled plainly 'what we do not know yet'. Nobody argues with a document that admits its own gaps.",
        "Penggantinya: dua halaman berisi masalah, batasan, dan anggaran; prototipe yang bisa diklik di atas bentuk data sungguhan; dan satu bagian yang jujur berjudul 'yang belum kami tahu'. Tidak ada yang berdebat dengan dokumen yang mengakui celahnya sendiri.",
      ),
      bi(
        "The surprising part was not that clients preferred it. The surprising part was how much faster the internal work went once the team stopped rehearsing a presentation and started shipping checkpoints.",
        "Bagian yang mengejutkan bukan klien lebih suka itu. Yang mengejutkan adalah betapa lebih cepat kerja internal berjalan begitu tim berhenti berlatih presentasi dan mulai mengirim titik periksa.",
      ),
    ],
    tags: ["process", "community", "notes"],
    readMinutes: 5,
  },
  {
    slug: "eisp-qris-auto-restore",
    date: "2026-09-05",
    category: "release",
    title: bi(
      "E-ISP: QRIS paid, line restored, nobody woken up",
      "E-ISP: QRIS lunas, jalur kebuka, nggak ada yang dibangunkan",
    ),
    excerpt: bi(
      "Auto-restore fires the moment an EMVCo QRIS payload clears CRC16 verification, so an isolated subscriber is back online before the admin sees the notification.",
      "Auto-restore langsung jalan begitu payload EMVCo QRIS lolos verifikasi CRC16, jadi pelanggan yang terisolir sudah online lagi sebelum admin sempat lihat notifikasi.",
    ),
    body: [
      bi(
        "The old flow had a human in the loop: payment lands, someone notices, someone clicks restore. At 3 AM that someone is asleep, and a subscriber spends the night offline over a bill they already paid.",
        "Alur lama punya manusia di tengahnya: pembayaran masuk, seseorang sadar, seseorang menekan buka. Jam 3 pagi orang itu tidur, dan pelanggan menghabiskan malam offline karena tagihan yang sudah mereka bayar.",
      ),
      bi(
        "Now settlement is part of the transaction. The payload is verified with CRC16, the reference is matched against the ledger, and if the amount agrees the isolate command reverses itself — with the whole sequence written to the job list either way.",
        "Kini penyelesaian adalah bagian dari transaksinya. Payload diverifikasi dengan CRC16, referensi dicocokkan dengan buku besar, dan kalau jumlahnya cocok, perintah isolir membalik sendiri — dengan seluruh urutannya tercatat di daftar job berapa pun hasilnya.",
      ),
      bi(
        "Failed verifications fail loudly and on purpose: an amount mismatch or a corrupted payload surfaces in the job list with its reason, because a silent non-restore is indistinguishable from a broken one.",
        "Verifikasi yang gagal berteriak dengan sengaja: selisih jumlah atau payload rusak muncul di daftar job beserta alasannya, karena auto-restore yang diam tidak bisa dibedakan dari yang rusak.",
      ),
    ],
    tags: ["e-isp", "qris", "release"],
    readMinutes: 6,
  },
  {
    slug: "mikrotik-dns-clues",
    date: "2026-08-22",
    category: "field-note",
    title: bi(
      "Reading a noisy office Wi-Fi without reading anyone's messages",
      "Membaca Wi-Fi kantor yang berisik tanpa membaca pesan siapa pun",
    ),
    excerpt: bi(
      "Open DNS names and router counters already answer 'who is eating the bandwidth'. That is the whole trick — and the whole ethical boundary.",
      "Nama DNS terbuka dan penghitung router sudah menjawab 'siapa yang nyedot bandwidth'. Itu seluruh triknya — dan seluruh batas etikanya.",
    ),
    body: [
      bi(
        "The office Wi-Fi kept dropping mid-call, and the first instinct of every monitoring tool is to ask for deep packet inspection. That is exactly where we stop: decrypting someone's traffic to debug a video call is a cure worse than the disease.",
        "Wi-Fi kantor sering putus di tengah panggilan, dan insting pertama setiap alat pemantau adalah meminta inspeksi paket dalam. Di situ persis kami berhenti: mendekripsi trafik seseorang untuk mendebug panggilan video adalah obat yang lebih buruk dari penyakitnya.",
      ),
      bi(
        "What we used instead: DNS query names, which devices are active, per-interface counters, and the hourly rhythm. Between those four you can see that one laptop is pulling 40% of the link through a video service at 3 PM — without ever seeing a URL, let alone a message.",
        "Yang kami pakai: nama query DNS, perangkat mana yang aktif, penghitung per antarmuka, dan ritme per jam. Dari keempatnya terlihat satu laptop menarik 40% tautan lewat layanan video jam 15:00 — tanpa pernah melihat satu pun URL, apalagi isi pesan.",
      ),
      bi(
        "The discipline is simple to state and easy to hold: if a signal would require opening a private channel, it does not exist for RADAR. No configuration switch enables it, because a switch is a promise that can be broken by a future maintainer.",
        "Disiplinnya mudah diucapkan dan mudah dijaga: kalau sinyalnya butuh membuka kanal pribadi, sinyal itu tidak ada untuk RADAR. Tidak ada saklar yang menyalakannya, karena saklar adalah janji yang bisa dilanggar oleh penjaga berikutnya.",
      ),
    ],
    tags: ["radar", "privacy", "field-note"],
    readMinutes: 7,
  },
  {
    slug: "docs-v2-refresh",
    date: "2026-08-10",
    category: "community",
    title: bi(
      "The handbook got a search box and a version selector",
      "Panduan dapat kotak pencarian dan pemilih versi",
    ),
    excerpt: bi(
      "Documentation now ships versioned, searchable, and keyboard-navigable — because 'check the README' stopped being an answer years ago.",
      "Dokumentasi kini dikirim berversi, bisa dicari, dan bisa dinavigasi pakai pinta keyboard — karena 'cek README' sudah lama bukan lagi jawaban.",
    ),
    body: [
      bi(
        "The handbook had grown into a single long page that answered every question by making you scroll past the nine you did not have. Search did not exist, so the only index was our memory of where we had put things.",
        "Panduan itu tumbuh jadi satu halaman panjang yang menjawab setiap pertanyaan dengan membuat Anda menggulir mewati sembilan yang tidak Anda punya. Pencarian tidak ada, jadi satu-satunya indeks adalah ingatan kami di mana kami menaruhnya.",
      ),
      bi(
        "The new hub is organised by intent rather than by product: getting started, products, API, operations. Each entry states its read time and carries keywords, and a version selector sits in the rail so a two-year-old answer is recognisably two years old.",
        "Hub baru disusun berdasarkan niat, bukan berdasarkan produk: mulai di sini, produk, API, operasi. Setiap entri menyebut waktu bacanya dan membawa kata kunci, dan pemilih versi ada di rail supaya jawaban yang berumur dua tahun terlihat berumur dua tahun.",
      ),
      bi(
        "Keyboard navigation matters more than it sounds: arrows move through the tree, Enter opens, and the focus lands on the article heading rather than back at the top of the page. Whoever reads docs while holding a coffee in the other hand helped choose that.",
        "Navigasi pinta keyboard lebih penting dari kedengarannya: panah berpindah di pohon, Enter membuka, dan fokus mendarat di judul artikel, bukan kembali ke atas halaman. Siapa pun yang membaca dokumentasi sambil memegang kopi di tangan lain ikut memilih itu.",
      ),
    ],
    tags: ["docs", "community", "ux"],
    readMinutes: 3,
  },
] as const;

export const BLOG_PAGE = {
  kickerEn: "BLOG · CHANGELOG & FIELD NOTES",
  kickerId: "BLOG · LOG PERUBAHAN & CATATAN LAPANGAN",
  titleEn: ["WHAT CHANGED", "AND WHAT", "WE LEARNED."],
  titleId: ["APA YANG", "BERUBAH DAN", "YANG KAMI AJAR."],
  descEn:
    "Release notes, security advisories, and honest field notes from the bench. No growth-hack posts, no '10 things about productivity' — just the work and what it taught us.",
  descId:
    "Catatan rilis, advis keamanan, dan catatan lapangan jujur dari meja kami. Nggak ada artikel growth-hack, nggak ada '10 hal soal produktivitas' — cuma kerjanya dan pelajarannya.",
  itemsPerPage: 6,
} as const;

export const RSS_TITLE = "AVATAR — Changelog & Field Notes";
export const RSS_DESCRIPTION =
  "Release notes, security advisories, and field notes from the AVATAR workshop at 06°S.";
