import { bi, type Bi } from "@/lib/site/copy";

export type LegalDocId = "privacy" | "terms";

export interface LegalSection {
  heading: Bi;
  body: readonly Bi[];
}

export interface LegalDoc {
  id: LegalDocId;
  slug: string;
  updated: string; // ISO 8601
  effective: string; // ISO 8601
  title: Bi;
  summary: Bi;
  sections: readonly LegalSection[];
}

const privacy: LegalDoc = {
  id: "privacy",
  slug: "privacy",
  updated: "2026-11-14",
  effective: "2026-01-01",
  title: bi("Privacy Policy", "Kebijakan Privasi"),
  summary: bi(
    "A plain-language account of what AVATAR collects, what it deliberately does not collect, and the switches you control.",
    "Penjelasan berbahasa sederhana soal apa yang dikumpulkan AVATAR, apa yang sengaja tidak dikumpulkan, dan saklar apa yang ada di tangan Anda.",
  ),
  sections: [
    {
      heading: bi("The short version", "Versi pendek"),
      body: [
        bi(
          "RADAR and E-ISP run on your own hardware and keep their data with you. The website and the CALO public gateway collect the minimum needed to answer your request, to rate-limit abuse, and to invoice you if you become a customer. We do not sell data, we do not broker it, and we do not train models on your prompts.",
          "RADAR dan E-ISP berjalan di perangkat Anda sendiri dan datanya tetap bersama Anda. Situs web dan gerbang publik CALO mengumpulkan seminimum yang diperlukan untuk menjawab permintaan Anda, membatasi penyalahgunaan, dan menagih Anda jika Anda menjadi pelanggan. Kami tidak menjual data, tidak menjual belikan, dan tidak melatih model dengan prompt Anda.",
        ),
      ],
    },
    {
      heading: bi("What the website collects", "Apa yang dikumpulkan situs"),
      body: [
        bi(
          "Standard web-server logs: IP address, user agent, requested path, and timestamp. These exist for security and debugging, are retained for at most 30 days, and are not joined with identity data.",
          "Log server web standar: alamat IP, user agent, path yang diminta, dan waktu. Log ini ada untuk keamanan dan debugging, disimpan paling lama 30 hari, dan tidak digabungkan dengan data identitas.",
        ),
        bi(
          "A locale preference and a theme preference stored in a first-party cookie. Both are cosmetic and expire within a year.",
          "Preferensi bahasa dan tema yang disimpan dalam cookie first-party. Keduanya bersifat kosmetik dan kedaluwarsa dalam satu tahun.",
        ),
        bi(
          "If you submit an inquiry, we keep the details you typed plus a one-way lookup hash so you can track status without creating an account.",
          "Jika Anda mengirim pertanyaan, kami menyimpan detail yang Anda isi plus hash pencacah satu arah agar Anda bisa melacak status tanpa membuat akun.",
        ),
      ],
    },
    {
      heading: bi("CALO public gateway", "Gerbang publik CALO"),
      body: [
        bi(
          "Prompts and completions are processed to produce a response and are then discarded. They are not retained as a training corpus, not sold, and not shared with model vendors beyond the inference call itself.",
          "Prompt dan respons diproses untuk menghasilkan jawaban lalu dibuang. Tidak disimpan sebagai korpus latih, tidak dijual, dan tidak dibagikan ke vendor model di luar panggilan inferensi itu sendiri.",
        ),
        bi(
          "We keep short-lived routing traces — which specialist lane answered, latency, and status code — to operate and debug the service. These contain no prompt text.",
          "Kami menyimpan jejak routing jangka pendek — jalur spesialis mana yang menjawab, latensi, dan kode status — untuk mengoperasikan dan mendebug layanan. Jejak ini tidak berisi teks prompt.",
        ),
        bi(
          "Guest keys are rate-limited (6 requests/minute, 30/day by default) and tied to a coarse client bucket so one caller cannot exhaust the lane for everyone else.",
          "Kunci tamu dibatasi (6 request/menit, 30/hari secara bawaan) dan terikat pada kategori klien kasar agar satu pemanggil tidak menghabiskan jalur untuk orang lain.",
        ),
      ],
    },
    {
      heading: bi(
        "RADAR and E-ISP on your gear",
        "RADAR dan E-ISP di perangkat Anda",
      ),
      body: [
        bi(
          "These products are local-first by design: DNS names, router counters, and billing records are written to files you own on hardware you control. Nothing is uploaded to AVATAR servers — there is no telemetry channel to upload to.",
          "Produk-produk ini bersifat lokal terlebih dahulu secara desain: nama DNS, penghitung router, dan catatan penagihan ditulis ke file yang Anda miliki di perangkat yang Anda kendalikan. Tidak ada yang diunggah ke server AVATAR — memang tidak ada kanal telemetry untuk mengunggah.",
        ),
        bi(
          "RADAR reads open network clues and domain signals only. It does not decrypt HTTPS and does not read message contents. That boundary is a product decision, not a configuration option.",
          "RADAR hanya membaca petunjuk jaringan terbuka dan sinyal domain. Tidak ada dekripsi HTTPS dan tidak membaca isi pesan. Batas itu adalah keputusan produk, bukan opsi konfigurasi.",
        ),
      ],
    },
    {
      heading: bi("Account & admin console", "Akun & konsol admin"),
      body: [
        bi(
          "The operations console authenticates through mw-identity using an RS256 access token verified server-side. We receive your email, display name, and role. The session cookie is httpOnly, signed, and expires after 15 minutes of inactivity.",
          "Konsol operasi mengautentikasi melalui mw-identity memakai token akses RS256 yang diverifikasi di sisi server. Kami menerima email, nama tampilan, dan peran Anda. Cookie sesi bersifat httpOnly, bertanda tangan, dan kedaluwarsa setelah 15 menit tidak aktif.",
        ),
      ],
    },
    {
      heading: bi("Your rights", "Hak Anda"),
      body: [
        bi(
          "You may request access to, correction of, or deletion of personal data we hold, by writing to the address below. Requests are answered within 30 days. Deletion does not apply where we must retain records for tax, invoice, or security purposes — we will tell you which applies.",
          "Anda dapat meminta akses, koreksi, atau penghapusan data pribadi yang kami simpan dengan menulis ke alamat di bawah. Permintaan dijawab dalam 30 hari penghapusan tidak berlaku bila kami wajib menyimpan catatan untuk pajak, faktur, atau keamanan kami akan memberi tahu mana yang berlaku.",
        ),
      ],
    },
    {
      heading: bi("Contact", "Kontak"),
      body: [
        bi(
          "AVATAR Systems Workshop, Ruko Grand Galaxy City Blok RRG 5 No.87, Jakasetia, Bekasi Selatan, Kota Bekasi, Jawa Barat 17147, Indonesia. Or send a brief through the contact page — that reaches a human.",
          "AVATAR Systems Workshop, Ruko Grand Galaxy City Blok RRG 5 No.87, Jakasetia, Bekasi Selatan, Kota Bekasi, Jawa Barat 17147, Indonesia. Atau kirim brief lewat halaman kontak — itu sampai ke manusia.",
        ),
      ],
    },
  ],
};

const terms: LegalDoc = {
  id: "terms",
  slug: "terms",
  updated: "2026-11-14",
  effective: "2026-01-01",
  title: bi("Terms of Service", "Ketentuan Layanan"),
  summary: bi(
    "The working agreement between you and AVATAR: what you may use, what we promise, and where each side draws the line.",
    "Perjanjian kerja antara Anda dan AVATAR: apa yang boleh Anda pakai, apa yang kami janjikan, dan di mana masing-masing pihak menggambar batas.",
  ),
  sections: [
    {
      heading: bi("Accepting these terms", "Penerimaan ketentuan"),
      body: [
        bi(
          "By using the site, the CALO gateway, or any AVATAR product you agree to these terms. If you are agreeing on behalf of an organisation, you confirm you can bind it. If you cannot accept, do not use the services.",
          "Dengan memakai situs, gerbang CALO, atau produk AVATAR mana pun, Anda menyetujui ketentuan ini. Jika Anda menyetujui atas nama organisasi, Anda memastikan berwenang mengikatnya. Jika tidak bisa menerima, jangan gunakan layanannya.",
        ),
      ],
    },
    {
      heading: bi("What you may use", "Yang boleh Anda pakai"),
      body: [
        bi(
          "The FREE tier grants a non-exclusive, non-transferable right to use the public CALO endpoints and documentation within the published rate limits. Pro and Enterprise rights follow your order or contract.",
          "Tingkat FREE memberi hak non-eksklusif, tidak dapat dialihkan untuk memakai endpoint CALO publik dan dokumentasi dalam batas rate yang dipublikasikan. Hak Pro dan Enterprise mengikuti pesanan atau kontrak Anda.",
        ),
        bi(
          "You may not resell, proxy, or re-brand the gateway as your own service, and you may not use it to generate unlawful, hateful, or deceptive content. Satire is welcome; helping real deception is not.",
          "Anda tidak boleh menjual-ulang, mem-proxy, atau mencap ulang gerbang ini sebagai layanan Anda sendiri, dan tidak boleh memakainya untuk menghasilkan konten yang melanggar hukum, membenci, atau menipu. Satire dipersilakan; membantu penipuan nyata tidak.",
        ),
      ],
    },
    {
      heading: bi("Rate limits & availability", "Batas rate & ketersediaan"),
      body: [
        bi(
          "Limits are enforced with HTTP 429 and a Retry-After header. Sustained abuse may result in key revocation without refund of the free quota — because there was nothing to refund.",
          "Batas ditegakkan dengan HTTP 429 dan header Retry-After. Penyalahgunaan berkelanjutan dapat berujung pencabutan kunci tanpa penggantian kuota gratis — karena memang tidak ada yang perlu diganti.",
        ),
        bi(
          "Uptime commitments exist only where a signed Enterprise agreement states them. Otherwise the status page reports reality and we fix what breaks.",
          "Komitmen uptime hanya berlaku jika perjanjian Enterprise yang ditandatangani menyatakannya. Selain itu, halaman status melaporkan kenyataan dan kami memperbaiki yang rusak.",
        ),
      ],
    },
    {
      heading: bi("Your content & data", "Konten & data Anda"),
      body: [
        bi(
          "You keep every right to what you submit. You grant us only the limited licence needed to return the service to you — to route a prompt, render a report, or settle an invoice.",
          "Anda memegang seluruh hak atas apa yang Anda kirim. Anda hanya memberi kami lisensi terbatas yang diperlukan untuk mengembalikan layanan kepada Anda — merutekan prompt, merender laporan, atau menagih faktur.",
        ),
        bi(
          "You are responsible for what you put into the tools, including the lawfulness of data you point RADAR at and the content of prompts you send CALO.",
          "Anda bertanggung jawab atas apa yang Anda masukkan ke alat, termasuk keabsahan data yang Anda arahkan ke RADAR dan isi prompt yang Anda kirim ke CALO.",
        ),
      ],
    },
    {
      heading: bi("Our warranties", "Jaminan kami"),
      body: [
        bi(
          "Services are provided 'as is'. We warrant that we will not deliberately degrade, sabotage, or backdoor your data, and that security-relevant incidents will be disclosed promptly. Everything else is disclaimed to the extent the law allows.",
          "Layanan disediakan apa adanya. Kami menjamin tidak akan sengaja menurunkan, menyabotase, atau membekali belakang data Anda, dan insiden yang relevan dengan keamanan akan diungkapkan segera. Selainnya dibantah sejauh hukum mengizinkan.",
        ),
        bi(
          "Neither party is liable for indirect or consequential damages. Total liability is capped at the amount you paid in the twelve months before the claim — or zero, if you were on FREE.",
          "Pihak mana pun tidak bertanggung jawab atas kerugian tidak langsung atau konsekuensial. Tanggung jawab total dibatasi pada jumlah yang Anda bayar dalam dua belas bulan sebelum klaim — atau nol, jika Anda memakai FREE.",
        ),
      ],
    },
    {
      heading: bi("Ending the agreement", "Pengakhiran perjanjian"),
      body: [
        bi(
          "You may stop using the service at any time. We may suspend access for material breach, and will tell you why unless telling you would compromise security. Pro data is exportable for 30 days after termination.",
          "Anda boleh berhenti memakai layanan kapan saja. Kami dapat menangguhkan akses atas pelanggaran berat, dan akan memberi tahu alasannya kecuali pemberitahuan itu mengorbankan keamanan. Data Pro dapat diekspor selama 30 hari setelah pengakhiran.",
        ),
      ],
    },
    {
      heading: bi("Governing law & changes", "Hukum yang berlaku & perubahan"),
      body: [
        bi(
          "These terms are governed by the laws of Indonesia. Material changes will be announced on the changelog at least 14 days before they take effect, and continued use after that date means acceptance.",
          "Ketentuan ini tunduk pada hukum Indonesia. Perubahan material diumumkan di log perubahan setidaknya 14 hari sebelum berlaku, dan penggunaan lanjutan setelah tanggal itu berarti penerimaan.",
        ),
      ],
    },
  ],
};

export const LEGAL_DOCS: readonly LegalDoc[] = [privacy, terms];

export function findLegalDoc(id: string): LegalDoc | undefined {
  return LEGAL_DOCS.find((doc) => doc.id === id || doc.slug === id);
}

export const LEGAL_INDEX = {
  kickerEn: "LEGAL · PLAIN LANGUAGE, NO TRAPS",
  kickerId: "LEGAL · BAHASA SEDERHANA, TANPA JERAT",
  titleEn: ["THE RULES,", "WRITTEN", "HUMAN."],
  titleId: ["ATURANNYA,", "DITULIS", "BUAT MANUSIA."],
  descEn:
    "Two documents, both readable in one sitting. No dark patterns, no 9,000-word maze, and every obligation stated on both sides.",
  descId:
    "Dua dokumen, sama-sama selesai dibaca sekali duduk. Nggak ada pola gelap, nggak ada labirin 9.000 kata, dan setiap kewajiban dinyatakan dua arah.",
} as const;
