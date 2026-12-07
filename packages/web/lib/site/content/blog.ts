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
  tags: readonly string[];
  readMinutes: number;
  featured?: boolean;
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
