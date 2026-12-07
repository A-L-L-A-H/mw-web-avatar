import Link from "next/link";
import { ArrowUpRight, Compass, LifeBuoy, MapPin } from "lucide-react";
import { PageHero, Section } from "@/components/ui/primitives";

/**
 * Locale-aware 404 experience. Shared by the `/404` route and the segment
 * `not-found.tsx` boundary so both render identically.
 */
export function NotFoundView({ locale }: { locale: string }) {
  const isId = locale === "id";
  return (
    <main id="main-content">
      <PageHero
        dark
        kicker={isId ? "ERROR · 404 — RUTE BUNTU" : "ERROR · 404 — DEAD ROUTE"}
        kickerRight="UTC+7 · 06°S"
        titleLines={
          isId
            ? ["RUTE BUNTU.", "YANG NYASAR", "JANGAN BAPER."]
            : ["DEAD END.", "IF YOU'RE LOST,", "DON'T PANIC."]
        }
        description={
          isId
            ? "Halaman yang dicari tidak ada di rak — entah salah ketik URL atau memang belum kami bangun. Tidak ada drama; pilih pintu yang nyata."
            : "The page you wanted is not on the shelf — a typo, or a route we have not built yet. No drama; pick a real door."
        }
        actions={
          <>
            <Link className="button button-merah" href={`/${locale}`}>
              {isId ? "Balik ke beranda" : "Back to home"}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={`/${locale}/docs`}>
              {isId ? "Cari di dokumentasi" : "Search the docs"}
              <ArrowUpRight size={15} />
            </Link>
          </>
        }
      />

      <Section ariaLabelledBy="nf-choices">
        <h2 id="nf-choices" className="ent-sr-only">
          {isId ? "Pintu kembali" : "Ways back"}
        </h2>
        <div className="ent-grid ent-grid--3">
          {[
            {
              icon: MapPin,
              href: `/${locale}/products`,
              title: isId ? "Produk" : "Products",
              body: isId
                ? "RADAR, E-ISP, dan CALO — mulai dari yang paling dekat dengan masalah Anda."
                : "RADAR, E-ISP, and CALO — start with whichever is closest to your problem.",
            },
            {
              icon: Compass,
              href: `/${locale}/tools`,
              title: isId ? "Tools" : "Tools",
              body: isId
                ? "Koleksi tool gratis yang tim bengkel sendiri pakai tiap hari."
                : "Free tools the bench team actually uses daily.",
            },
            {
              icon: LifeBuoy,
              href: `/${locale}/help`,
              title: isId ? "Bantuan" : "Help",
              body: isId
                ? "Jawaban cepat untuk hal yang paling sering ditanyakan."
                : "Quick answers to the questions we get most.",
            },
          ].map(({ icon: Icon, href, title, body }) => (
            <Link
              key={href}
              href={href}
              className="ent-card"
              style={{ textDecoration: "none" }}
            >
              <span
                className="ent-card-icon"
                aria-hidden="true"
                style={{ display: "inline-flex" }}
              >
                <Icon size={20} />
              </span>
              <h3 className="ent-card-title">{title}</h3>
              <p className="ent-card-desc" style={{ margin: 0 }}>
                {body}
              </p>
            </Link>
          ))}
        </div>
        <p className="ent-mono-note" style={{ marginTop: 22 }}>
          {isId
            ? "Kalau rute ini seharusnya ada, itu bug kami — laporkan lewat halaman kontak."
            : "If this route should exist, that is our bug — report it through the contact page."}
        </p>
      </Section>
    </main>
  );
}
