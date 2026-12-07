import { bi, type Bi } from "@/lib/site/copy";

/**
 * Multi-step onboarding plan for `/[locale]/onboarding`.
 *
 * Mirrors the interactive handbook checklist but is self-contained: each step
 * is independently navigable, progress persists in `localStorage`, and the
 * final step lands on a real surface (console, docs, or brief desk).
 */
export interface OnboardingTask {
  id: string;
  label: Bi;
  detail: Bi;
}

export interface OnboardingStep {
  id: string;
  index: string;
  title: Bi;
  summary: Bi;
  cta: { label: Bi; href: string };
  tasks: OnboardingTask[];
}

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  {
    id: "orient",
    index: "01",
    title: bi("Get your bearings", "Kenali lingkungan"),
    summary: bi(
      "Two minutes of map-reading so you know which of the three products solves which problem — before installing anything.",
      "Dua menit membaca peta supaya lo tahu produk mana dari tiga yang menyelesaikan masalah mana — sebelum instal apa pun.",
    ),
    cta: {
      label: bi("Read the introduction", "Baca pengenalan"),
      href: "/docs?doc=introduction",
    },
    tasks: [
      {
        id: "orient-what",
        label: bi("Understand the three products", "Pahami tiga produknya"),
        detail: bi(
          "RADAR reads networks, E-ISP bills subscribers, CALO routes prompts.",
          "RADAR membaca jaringan, E-ISP menagih pelanggan, CALO merutekan prompt.",
        ),
      },
      {
        id: "orient-redlines",
        label: bi("Read the red lines", "Baca garis merahnya"),
        detail: bi(
          "Local-only defaults, no prompt training, no HTTPS inspection.",
          "Default lokal-saja, tanpa latih prompt, tanpa inspeksi HTTPS.",
        ),
      },
      {
        id: "orient-fit",
        label: bi(
          "Decide which door you need",
          "Tentukan pintu mana yang Anda butuhkan",
        ),
        detail: bi(
          "A single question on the contact page gets you a straight answer.",
          "Satu pertanyaan di halaman kontak sudah dapat jawaban lurus.",
        ),
      },
    ],
  },
  {
    id: "provision",
    index: "02",
    title: bi("Stand up your first instance", "Nyalakan instance pertama"),
    summary: bi(
      "Drop the portable binary somewhere with a heartbeat and confirm it answers — no cloud account required.",
      "Turunkan binary portabel di tempat yang punya detak jantung dan pastikan ia menjawab — tanpa akun cloud.",
    ),
    cta: {
      label: bi("Installation guide", "Panduan instalasi"),
      href: "/docs?doc=installation",
    },
    tasks: [
      {
        id: "prov-download",
        label: bi("Download the portable build", "Unduh build portabel"),
        detail: bi(
          "One Go binary for laptop, mini PC, or a box at the POP.",
          "Satu binary Go untuk laptop, mini PC, atau kotak di POP.",
        ),
      },
      {
        id: "prov-run",
        label: bi(
          "Run it and open the workbench",
          "Jalankan dan buka workbench",
        ),
        detail: bi(
          "If the overview says isolated-sandbox, nothing is wired yet — expected.",
          "Kalau ringkasannya bilang isolated-sandbox, memang belum ada yang disambungkan — wajar.",
        ),
      },
      {
        id: "prov-health",
        label: bi("Ping /api/health", "Ping /api/health"),
        detail: bi(
          'Expect HTTP 200 and body status "ok".',
          'Ekspektasikan HTTP 200 dan body status "ok".',
        ),
      },
    ],
  },
  {
    id: "connect",
    index: "03",
    title: bi("Connect your first router", "Sambungkan router pertama"),
    summary: bi(
      "A read-only API user is all RADAR needs. It never asks for write access it will not use.",
      "Satu user API baca-saja sudah cukup untuk RADAR. RADAR tak pernah minta izin tulis yang tak akan dipakai.",
    ),
    cta: {
      label: bi("First network guide", "Panduan jaringan pertama"),
      href: "/docs?doc=first-network",
    },
    tasks: [
      {
        id: "conn-user",
        label: bi("Create a read-only API user", "Buat user API baca-saja"),
        detail: bi(
          "On RouterOS: /user add group=read.",
          "Di RouterOS: /user add group=read.",
        ),
      },
      {
        id: "conn-point",
        label: bi("Point RADAR at the address", "Arahkan RADAR ke alamatnya"),
        detail: bi(
          "Discovery lists every reachable POP from there.",
          "Penemuan memetakan semua POP yang terjangkau dari sana.",
        ),
      },
      {
        id: "conn-name",
        label: bi("Name your devices", "Beri nama perangkatnya"),
        detail: bi(
          "Reports are unreadable while everything is called 10.0.0.14.",
          "Laporan sulit dibaca kalau semuanya masih bernama 10.0.0.14.",
        ),
      },
    ],
  },
  {
    id: "invite",
    index: "04",
    title: bi("Bring your team in", "Ajak tim masuk"),
    summary: bi(
      "Roles, shared projects, and the console session rules — so nobody is editing a ledger they should only be reading.",
      "Peran, proyek bersama, dan aturan sesi konsol — supaya tidak ada yang mengedit buku besar yang seharusnya hanya dibaca.",
    ),
    cta: {
      label: bi("Open the console", "Buka konsol"),
      href: "/admin",
    },
    tasks: [
      {
        id: "team-role",
        label: bi("Assign owner & admin roles", "Tetapkan peran owner & admin"),
        detail: bi(
          "The console requires a verified mw-identity session.",
          "Konsol mensyaratkan sesi mw-identity yang diverifikasi.",
        ),
      },
      {
        id: "team-projects",
        label: bi(
          "Create your first shared project",
          "Buat proyek bersama pertama",
        ),
        detail: bi(
          "Briefs convert into tracked work with an audit trail.",
          "Brief berubah jadi pekerjaan terlacak dengan jejak audit.",
        ),
      },
      {
        id: "team-session",
        label: bi(
          "Know the 15-minute session rule",
          "Pahami aturan sesi 15 menit",
        ),
        detail: bi(
          "The cookie is httpOnly and expires fast on purpose.",
          "Cookie bersifat httpOnly dan cepat kedaluwarsa dengan sengaja.",
        ),
      },
    ],
  },
] as const;

export const ONBOARDING_PAGE = {
  kickerEn: "ONBOARDING · FOUR STEPS TO RUNNING",
  kickerId: "ONBOARDING · EMPAT LANGKAH SAMPAI JALAN",
  titleEn: ["FROM ZERO", "TO SOMETHING", "THAT WORKS."],
  titleId: ["DARI NOL", "KE YANG", "BENERAN JALAN."],
  descEn:
    "A guided path with real destinations at every step. Progress is stored in your browser only — we do not watch you read.",
  descId:
    "Alur terpandu dengan tujuan nyata di setiap langkah. Progres disimpan di browser Anda sendiri — kami tidak mengawasi Anda membaca.",
} as const;
