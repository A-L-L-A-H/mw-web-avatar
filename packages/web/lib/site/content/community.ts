import { bi, type Bi } from "@/lib/site/copy";

export interface CommunityChannel {
  id: string;
  name: string;
  href: string;
  external: boolean;
  label: Bi;
  description: Bi;
  audience: Bi;
  badge?: Bi;
}

/**
 * Community channels. Href values point at real AVATAR surfaces; generic
 * destinations are used only where the project has not published a channel
 * yet, and are marked `external: false` when they stay inside this app.
 */
export const COMMUNITY_CHANNELS: readonly CommunityChannel[] = [
  {
    id: "github",
    name: "GitHub",
    href: "https://github.com/A-L-L-A-H/mw-web-avatar",
    external: true,
    label: bi("Source & issues", "Kode sumber & isu"),
    description: bi(
      "File bugs, read the changelog as it lands, or browse the code that runs this very site.",
      "Laporkan bug, baca log perubahan begitu masuk, atau telusuri kode yang menjalankan situs ini.",
    ),
    audience: bi("Builders & reporters", "Pembangun & pelapor"),
    badge: bi("Public repo", "Repo publik"),
  },
  {
    id: "inquiry",
    name: "Brief desk",
    href: "/contact",
    external: false,
    label: bi("Project briefs", "Brief proyek"),
    description: bi(
      "The main door for anything that needs a human: scopes, quotes, incidents, and odd jobs.",
      "Pintu utama untuk hal yang butuh manusia: lingkup, penawaran, insiden, dan kerja aneh.",
    ),
    audience: bi("Clients & operators", "Klien & pengelola"),
    badge: bi("Replies in 1 day", "Balas dalam 1 hari"),
  },
  {
    id: "help",
    name: "Help center",
    href: "/help",
    external: false,
    label: bi("Self-serve answers", "Jawaban mandiri"),
    description: bi(
      "Search the answers we give most often before opening a ticket — they are free for a reason.",
      "Cari jawaban yang paling sering kami berikan sebelum buka tiket — gratis ada alasannya.",
    ),
    audience: bi("Everyone", "Semua orang"),
  },
  {
    id: "status",
    name: "Status page",
    href: "/status",
    external: false,
    label: bi("System status", "Status sistem"),
    description: bi(
      "Live probes, incident history, and maintenance windows. Check here before you assume the worst.",
      "Probe langsung, riwayat insiden, dan jendela pemeliharaan. Cek di sini sebelum berasumsi yang terburuk.",
    ),
    audience: bi("Everyone", "Semua orang"),
  },
  {
    id: "docs",
    name: "Documentation",
    href: "/docs",
    external: false,
    label: bi("Handbook & API", "Panduan & API"),
    description: bi(
      "Install notes, product behaviour, API contracts, and deployment recipes — versioned and searchable.",
      "Catatan instalasi, perilaku produk, kontrak API, dan resep deployment — berversi dan bisa dicari.",
    ),
    audience: bi("Integrators & operators", "Integrator & pengelola"),
  },
  {
    id: "workshop",
    name: "Workshop",
    href: "/workshop",
    external: false,
    label: bi("Field notes", "Catatan lapangan"),
    description: bi(
      "Half-built experiments and honest notes from the bench. No fake lab demos.",
      "Eksperimen setengah jadi dan catatan jujur dari meja. Tanpa demo laboratorium palsu.",
    ),
    audience: bi("Curious minds", "Orang penasaran"),
  },
] as const;

export interface CommunityRule {
  title: Bi;
  body: Bi;
}

export const COMMUNITY_RULES: readonly CommunityRule[] = [
  {
    title: bi("Cheeky is fine. Cruel is not.", "Nakal boleh. Kejam tidak."),
    body: bi(
      "This workshop has a sense of humour. It also has a red line at anyone's expense — no harassment, no pile-ons, no slurs.",
      "Bengkel ini punya selera humor. Tapi juga punya garis merah saat ada orang yang jadi bahan: tanpa pelecehan, tanpa serbuan, tanpa umpatan berbau SARA.",
    ),
  },
  {
    title: bi(
      "Show the error, not just the mood.",
      "Tampilkan errornya, bukan cuma emosinya.",
    ),
    body: bi(
      "Paste the actual message, the version, and what you expected. 'It doesn't work' is not a bug report — it is a cry for help, and we do answer those too, politely.",
      "Tempelkan pesan aslinya, versinya, dan apa yang kamu harapkan. 'Nggak jalan' bukan laporan bug — itu teriakan minta tolong, dan kami tetap menjawabnya, dengan sopan.",
    ),
  },
  {
    title: bi(
      "Private problems go to the brief desk.",
      "Masalah pribadi ke meja brief.",
    ),
    body: bi(
      "Never post customer data, credentials, router dumps, or personal details in a public channel. Open a private brief and we will pick it up there.",
      "Jangan pernah menempel data pelanggan, kredensial, dump router, atau data pribadi di kanal publik. Buka brief privat dan kami lanjut di sana.",
    ),
  },
  {
    title: bi("Credit where it is due.", "Kredit di mana kreditnya."),
    body: bi(
      "Good catches get named in the changelog (with permission). Reproductions beat opinions. Maintainers keep the final call on what ships.",
      "Temuan bagus dicatat di log perubahan (dengan izin). Reproduksi mengalahkan opini. Penjaga tetap memutuskan apa yang dirilis.",
    ),
  },
] as const;

export const COMMUNITY_PAGE = {
  kickerEn: "COMMUNITY · WHERE THE WORKSHOP TALKS",
  kickerId: "KOMUNITAS · DI MANA BENGKEL NGOBROL",
  titleEn: ["COME SIT", "AT THE", "BENCH."],
  titleId: ["MARI DUDUK", "DI MEJA", "OPREK."],
  descEn:
    "Source code, briefs, answers, and status — every AVATAR channel in one place, with the house rules printed on the door.",
  descId:
    "Kode sumber, brief, jawaban, dan status — semua kanal AVATAR dalam satu tempat, lengkap dengan aturan rumah yang dicetak di pintunya.",
} as const;
