"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, LogOut, ShieldCheck } from "lucide-react";
import {
  Field,
  SelectInput,
  TextArea,
  TextInput,
  Toggle,
} from "@/components/ui/forms";
import { Section, SectionHead } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/i18n";

type TabId = "profile" | "billing" | "notifications" | "security" | "data";

const STORAGE_KEY = "avatar_settings_v1";

interface Settings {
  displayName: string;
  email: string;
  company: string;
  timezone: string;
  notifications: {
    incidents: boolean;
    invoices: boolean;
    productNews: boolean;
    weeklyDigest: boolean;
  };
  sessionAlerts: boolean;
  twoStepReminder: boolean;
}

const DEFAULT_SETTINGS: Settings = {
  displayName: "",
  email: "",
  company: "",
  timezone: "Asia/Jakarta",
  notifications: {
    incidents: true,
    invoices: true,
    productNews: false,
    weeklyDigest: false,
  },
  sessionAlerts: true,
  twoStepReminder: false,
};

function loadSettings(): Settings {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      notifications: {
        ...DEFAULT_SETTINGS.notifications,
        ...(parsed.notifications ?? {}),
      },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/**
 * Local-only settings surface. Profile preferences persist to this browser so
 * a visitor can play with the surface without an account. Billing, sessions,
 * and identity actions always link back to the verified console.
 */
export function SettingsView({ locale }: { locale: Locale }) {
  const [active, setActive] = useState<TabId>("profile");
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  function save(next: Settings) {
    setSettings(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Keep in-memory state when storage is unavailable.
    }
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2200);
  }

  const tabs: { id: TabId; label: { en: string; id: string } }[] = [
    { id: "profile", label: { en: "Profile", id: "Profil" } },
    { id: "billing", label: { en: "Billing", id: "Tagihan" } },
    {
      id: "notifications",
      label: { en: "Notifications", id: "Notifikasi" },
    },
    { id: "security", label: { en: "Security", id: "Keamanan" } },
    { id: "data", label: { en: "Data", id: "Data" } },
  ];

  return (
    <Section ariaLabelledBy="settings-title">
      <SectionHead
        index="01"
        id="settings-title"
        title={locale === "id" ? "Pengaturan Anda." : "Your settings."}
        lead={
          locale === "id"
            ? "Preferensi disimpan di browser ini. Data akun dan hak akses dikelola lewat konsol yang terverifikasi."
            : "Preferences live in this browser. Account data and permissions are managed through the verified console."
        }
        aside={locale === "id" ? "LOKAL · TANPA AKUN" : "LOCAL · NO ACCOUNT"}
      />

      <div className="ent-settings">
        <nav
          className="ent-settings-nav"
          aria-label={
            locale === "id" ? "Bagian pengaturan" : "Settings sections"
          }
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-current={active === tab.id ? "true" : undefined}
              onClick={() => setActive(tab.id)}
            >
              {tab.label[locale]}
            </button>
          ))}
        </nav>

        <div className="ent-panel">
          <div className="ent-panel-head">
            <h2>{tabs.find((tab) => tab.id === active)?.label[locale]}</h2>
            {saved ? (
              <span className="ent-chip ent-chip--ok" role="status">
                <Check size={12} aria-hidden="true" />
                {locale === "id" ? "Tersimpan" : "Saved"}
              </span>
            ) : null}
          </div>
          <div className="ent-panel-body">
            {active === "profile" ? (
              <form
                className="ent-form"
                onSubmit={(event) => {
                  event.preventDefault();
                  save(settings);
                }}
              >
                <Field
                  label={locale === "id" ? "Nama tampilan" : "Display name"}
                  htmlFor="settings-name"
                >
                  {(describedBy) => (
                    <TextInput
                      id="settings-name"
                      describedBy={describedBy}
                      value={settings.displayName}
                      placeholder={
                        locale === "id"
                          ? "Nama yang Anda suka"
                          : "What you like to be called"
                      }
                      onChange={(event) =>
                        setSettings({
                          ...settings,
                          displayName: event.target.value,
                        })
                      }
                    />
                  )}
                </Field>
                <Field
                  label="Email"
                  hint={
                    locale === "id"
                      ? "Disimpan lokal untuk templat; identitas sebenarnya ada di mw-identity."
                      : "Stored locally for templates; the real identity lives in mw-identity."
                  }
                  htmlFor="settings-email"
                >
                  {(describedBy) => (
                    <TextInput
                      id="settings-email"
                      type="email"
                      describedBy={describedBy}
                      value={settings.email}
                      placeholder="you@example.com"
                      onChange={(event) =>
                        setSettings({ ...settings, email: event.target.value })
                      }
                    />
                  )}
                </Field>
                <Field
                  label={locale === "id" ? "Organisasi" : "Organisation"}
                  htmlFor="settings-company"
                >
                  {(describedBy) => (
                    <TextInput
                      id="settings-company"
                      describedBy={describedBy}
                      value={settings.company}
                      onChange={(event) =>
                        setSettings({
                          ...settings,
                          company: event.target.value,
                        })
                      }
                    />
                  )}
                </Field>
                <Field
                  label={locale === "id" ? "Zona waktu" : "Timezone"}
                  htmlFor="settings-tz"
                >
                  {(describedBy) => (
                    <SelectInput
                      id="settings-tz"
                      describedBy={describedBy}
                      value={settings.timezone}
                      onChange={(event) =>
                        setSettings({
                          ...settings,
                          timezone: event.target.value,
                        })
                      }
                    >
                      <option value="Asia/Jakarta">
                        Asia/Jakarta (WIB · UTC+7)
                      </option>
                      <option value="UTC">UTC</option>
                      <option value="Asia/Makassar">
                        Asia/Makassar (WITA · UTC+8)
                      </option>
                      <option value="Asia/Jayapura">
                        Asia/Jayapura (WIT · UTC+9)
                      </option>
                    </SelectInput>
                  )}
                </Field>
                <button type="submit" className="button button-dark">
                  {locale === "id" ? "Simpan preferensi" : "Save preferences"}
                  <Check size={16} aria-hidden="true" />
                </button>
              </form>
            ) : null}

            {active === "billing" ? (
              <div className="ent-aside-col">
                <div className="ent-callout ent-callout--info">
                  <strong>
                    {locale === "id"
                      ? "Tagihan tidak disimpan di sini"
                      : "Billing is not stored here"}
                  </strong>
                  {locale === "id"
                    ? "Halaman pengaturan ini tidak menyimpan data pembayaran. Invoice, metode QRIS, dan riwayat transaksi hanya ada di sistem operasi yang terverifikasi."
                    : "This settings page stores no payment data. Invoices, QRIS methods, and transaction history live only in the verified operations system."}
                </div>
                <dl className="ent-kv">
                  <dt>{locale === "id" ? "Metode" : "Methods"}</dt>
                  <dd>QRIS · bank transfer · card (international)</dd>
                  <dt>{locale === "id" ? "Mata uang" : "Currencies"}</dt>
                  <dd>IDR · USD</dd>
                  <dt>{locale === "id" ? "Siklus" : "Cycles"}</dt>
                  <dd>
                    {locale === "id"
                      ? "Bulanan / tahunan (2 bulan gratis)"
                      : "Monthly / yearly (2 months free)"}
                  </dd>
                </dl>
                <div className="ent-inline-actions">
                  <Link
                    className="button button-dark"
                    href={`/${locale}/pricing`}
                  >
                    {locale === "id" ? "Lihat paket" : "See the plans"}
                    <ArrowUpRight size={16} />
                  </Link>
                  <Link
                    className="text-link"
                    href={`/${locale}/contact?topic=billing`}
                  >
                    {locale === "id" ? "Tanya tagihan" : "Ask about billing"}
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            ) : null}

            {active === "notifications" ? (
              <div>
                <Toggle
                  label={
                    locale === "id" ? "Insiden & status" : "Incidents & status"
                  }
                  description={
                    locale === "id"
                      ? "Beritahu saat subsystem turun atau pemeliharaan dijadwalkan."
                      : "Notify me when a subsystem goes down or maintenance is scheduled."
                  }
                  checked={settings.notifications.incidents}
                  onChange={(value) =>
                    save({
                      ...settings,
                      notifications: {
                        ...settings.notifications,
                        incidents: value,
                      },
                    })
                  }
                />
                <Toggle
                  label={
                    locale === "id"
                      ? "Invoice & pembayaran"
                      : "Invoices & payments"
                  }
                  description={
                    locale === "id"
                      ? "Pemberitahuan QRIS, jatuh tempo, dan struk lunas."
                      : "QRIS issued, due dates, and settled receipts."
                  }
                  checked={settings.notifications.invoices}
                  onChange={(value) =>
                    save({
                      ...settings,
                      notifications: {
                        ...settings.notifications,
                        invoices: value,
                      },
                    })
                  }
                />
                <Toggle
                  label={locale === "id" ? "Berita produk" : "Product news"}
                  description={
                    locale === "id"
                      ? "Catatan rilis yang benar-benar mengubah perilaku — bukan promosi mingguan."
                      : "Release notes that actually change behaviour — not weekly promos."
                  }
                  checked={settings.notifications.productNews}
                  onChange={(value) =>
                    save({
                      ...settings,
                      notifications: {
                        ...settings.notifications,
                        productNews: value,
                      },
                    })
                  }
                />
                <Toggle
                  label={
                    locale === "id" ? "Ringkasan mingguan" : "Weekly digest"
                  }
                  description={
                    locale === "id"
                      ? "Satu email ringkas. Tanpa metrik kosong untuk terlihat sibuk."
                      : "One concise email. No empty metrics installed to look busy."
                  }
                  checked={settings.notifications.weeklyDigest}
                  onChange={(value) =>
                    save({
                      ...settings,
                      notifications: {
                        ...settings.notifications,
                        weeklyDigest: value,
                      },
                    })
                  }
                />
              </div>
            ) : null}

            {active === "security" ? (
              <div className="ent-aside-col">
                <div className="ent-callout ent-callout--warn">
                  <strong>
                    {locale === "id"
                      ? "Sesi singkat itu disengaja"
                      : "Short sessions are deliberate"}
                  </strong>
                  {locale === "id"
                    ? "Sesi admin berlaku 15 menit, cookie httpOnly, dan bertanda tangan HMAC. Tidak ada opsi 'ingat saya' yang menahannya berjam-jam."
                    : "Admin sessions last 15 minutes, with an httpOnly, HMAC-signed cookie. There is no 'remember me' switch keeping it alive for hours."}
                </div>
                <Toggle
                  label={
                    locale === "id"
                      ? "Peringatan sesi baru"
                      : "New session alerts"
                  }
                  description={
                    locale === "id"
                      ? "Ingatkan saya bila sesi admin baru dibuka."
                      : "Tell me when a new admin session starts."
                  }
                  checked={settings.sessionAlerts}
                  onChange={(value) =>
                    save({ ...settings, sessionAlerts: value })
                  }
                />
                <Toggle
                  label={
                    locale === "id"
                      ? "Pengingat verifikasi dua langkah"
                      : "Two-step reminder"
                  }
                  description={
                    locale === "id"
                      ? "Tampilkan pengingat lembut jika penyedia identitas mendukung MFA."
                      : "Show a gentle nudge when the identity provider supports MFA."
                  }
                  checked={settings.twoStepReminder}
                  onChange={(value) =>
                    save({ ...settings, twoStepReminder: value })
                  }
                />
                <div className="ent-inline-actions">
                  <Link
                    className="button button-dark"
                    href={`/${locale}/docs?doc=security`}
                  >
                    <ShieldCheck size={16} aria-hidden="true" />
                    {locale === "id" ? "Baca kebijakan" : "Read the policy"}
                  </Link>
                  <Link
                    className="text-link"
                    href={`/${locale}/contact?topic=security`}
                  >
                    {locale === "id" ? "Lapor masalah" : "Report a concern"}
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            ) : null}

            {active === "data" ? (
              <div className="ent-aside-col">
                <div className="ent-callout">
                  <strong>
                    {locale === "id" ? "Ekspor & hapus" : "Export & delete"}
                  </strong>
                  {locale === "id"
                    ? "Preferensi di halaman ini bisa dikembalikan ke bawaan dalam satu klik. Data operasional tetap berada di sistem yang Anda kelola."
                    : "Preferences on this page can be reset to defaults in one click. Operational data stays in the system you manage."}
                </div>
                <div className="ent-inline-actions">
                  <button
                    type="button"
                    className="button button-dark"
                    onClick={() => save(DEFAULT_SETTINGS)}
                  >
                    {locale === "id" ? "Reset preferensi" : "Reset preferences"}
                  </button>
                  <Link
                    className="text-link"
                    href={`/${locale}/contact?topic=export`}
                  >
                    {locale === "id"
                      ? "Minta ekspor data"
                      : "Request a data export"}
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>

      <p className="ent-mono-note" style={{ marginTop: 26 }}>
        {locale === "id"
          ? "Keluar dari konsol? Gunakan tombol di konsol admin — ini bukan halaman autentikasi."
          : "Need to sign out? Use the button in the admin console — this is not an authentication page."}
        <Link
          className="text-link"
          href={`/${locale}/admin`}
          style={{ marginLeft: 12 }}
        >
          <LogOut size={13} aria-hidden="true" />
          {locale === "id" ? "Konsol" : "Console"}
        </Link>
      </p>
    </Section>
  );
}
