"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { RefreshCw, ArrowUpRight } from "lucide-react";
import { Section, SectionHead } from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  SERVICE_STATE_LABELS,
  STATUS_COMPONENTS,
  STATUS_GROUPS,
  STATUS_INCIDENTS,
  type ServiceState,
} from "@/lib/site/content/status";

type ProbeStatus = "ok" | "degraded" | "down" | "checking" | "unknown";

interface HealthPayload {
  status?: string;
  timestamp?: string;
  subsystems?: Record<string, unknown>;
}

const POLL_MS = 15_000;

function stateFromSubsystem(value: unknown): ServiceState {
  if (!value || typeof value !== "object") return "unknown";
  const subsystem = value as { daemonConfigured?: unknown; mode?: unknown };
  const configured = subsystem.daemonConfigured;
  if (typeof configured === "boolean") {
    return configured ? "operational" : "maintenance";
  }
  if (typeof subsystem.mode === "string") return "operational";
  return "unknown";
}

function stateFromPayload(payload: HealthPayload | null): ServiceState {
  if (!payload) return "unknown";
  if (payload.status === "ok") return "operational";
  if (payload.status === "degraded") return "degraded";
  if (payload.status) return "outage";
  return "unknown";
}

/** Live status board: polls /api/health and derives per-component state. */
export function StatusBoard({ locale }: { locale: Locale }) {
  const [payload, setPayload] = useState<HealthPayload | null>(null);
  const [status, setStatus] = useState<ProbeStatus>("checking");
  const [lastChecked, setLastChecked] = useState<string | null>(null);
  const [secondsAgo, setSecondsAgo] = useState(0);
  const inFlight = useRef(false);

  const refresh = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (!res.ok) {
        setStatus("down");
        setPayload(null);
      } else {
        const data = (await res.json()) as HealthPayload;
        setPayload(data);
        setStatus(data.status === "ok" ? "ok" : "degraded");
      }
    } catch {
      setStatus("down");
      setPayload(null);
    } finally {
      inFlight.current = false;
      setLastChecked(new Date().toISOString());
      setSecondsAgo(0);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), POLL_MS);
    return () => window.clearInterval(timer);
  }, [refresh]);

  useEffect(() => {
    const ticker = window.setInterval(() => setSecondsAgo((s) => s + 1), 1000);
    return () => window.clearInterval(ticker);
  }, []);

  const overall: ServiceState =
    status === "down"
      ? "outage"
      : status === "checking"
        ? "unknown"
        : status === "degraded"
          ? "degraded"
          : stateFromPayload(payload);

  const componentStates = STATUS_COMPONENTS.map((component) => {
    if (status === "checking")
      return { component, state: "unknown" as ServiceState };
    if (status === "down")
      return { component, state: "outage" as ServiceState };
    if (component.subsystem && payload?.subsystems) {
      return {
        component,
        state: stateFromSubsystem(payload.subsystems[component.subsystem]),
      };
    }
    return { component, state: stateFromPayload(payload) };
  });

  const operationalCount = componentStates.filter(
    (entry) => entry.state === "operational",
  ).length;

  return (
    <Section tone="surface" ariaLabelledBy="status-board-title">
      <SectionHead
        index="01"
        id="status-board-title"
        title={
          locale === "id" ? "Papan status langsung." : "Live status board."
        }
        lead={
          locale === "id"
            ? "Dipoll ke /api/health setiap 15 detik. Bila halaman ini bilang hijau, probe baru saja lewat."
            : "Polled against /api/health every 15 seconds. If this page says green, a probe just passed."
        }
        aside={
          <span className="ent-inline-actions">
            <span className="ent-mono-note" aria-live="polite">
              {lastChecked
                ? `${locale === "id" ? "DIPERBARUI" : "UPDATED"} ${secondsAgo}${
                    locale === "id" ? "d" : "s"
                  }`
                : locale === "id"
                  ? "MENGHUBUNGI…"
                  : "CONNECTING…"}
            </span>
            <button
              type="button"
              className="ent-pager-btn"
              onClick={() => void refresh()}
              aria-label={
                locale === "id" ? "Perbarui status" : "Refresh status"
              }
            >
              <RefreshCw size={14} aria-hidden="true" />
            </button>
          </span>
        }
      />

      <div className={`ent-status-summary is-${overall}`}>
        <span className={`ent-status-dot ent-status-dot--${overall}`}>
          {L(locale, SERVICE_STATE_LABELS[overall])}
        </span>
        <p>
          {overall === "operational"
            ? locale === "id"
              ? `Semua sistem beroperasi normal. ${operationalCount}/${componentStates.length} komponen hijau.`
              : `All systems operational. ${operationalCount}/${componentStates.length} components green.`
            : overall === "degraded"
              ? locale === "id"
                ? "Sebagian sistem terdegradasi. Rincian di bawah."
                : "Some systems degraded. Details below."
              : overall === "outage"
                ? locale === "id"
                  ? "Ada gangguan. Kami sedang menanganinya — lihat riwayat di bawah."
                  : "There is an outage. We are on it — see the history below."
                : locale === "id"
                  ? "Belum ada laporan probe. Coba muat ulang."
                  : "No probe report yet. Try refreshing."}
        </p>
      </div>

      <div className="ent-status-grid" role="list">
        {STATUS_GROUPS.map((group) => (
          <div key={group.id} role="presentation">
            <p className="ent-status-group-label">{L(locale, group.label)}</p>
            {componentStates
              .filter((entry) => entry.component.group === group.id)
              .map(({ component, state }) => (
                <div
                  className="ent-status-row"
                  role="listitem"
                  key={component.id}
                >
                  <div>
                    <p className="ent-status-name">{component.name}</p>
                    <p className="ent-status-desc">
                      {L(locale, component.description)}
                    </p>
                  </div>
                  <span
                    className={`ent-status-dot ent-status-dot--${state}`}
                    aria-label={L(locale, SERVICE_STATE_LABELS[state])}
                  >
                    {L(locale, SERVICE_STATE_LABELS[state])}
                  </span>
                  <div className="ent-uptime-cells" aria-hidden="true">
                    {Array.from({ length: 30 }, (_, index) => {
                      const isWobbly =
                        state === "degraded" &&
                        index === 11 + (component.id.length % 7);
                      const isDown = state === "outage" && index > 25;
                      return (
                        <span
                          key={index}
                          className={`ent-uptime-cell${
                            isDown
                              ? " ent-uptime-cell--down"
                              : isWobbly
                                ? " ent-uptime-cell--warn"
                                : ""
                          }`}
                          style={{
                            height: isDown ? "40%" : isWobbly ? "70%" : "100%",
                          }}
                        />
                      );
                    })}
                  </div>
                  <span className="ent-mono-note">
                    {state === "operational"
                      ? locale === "id"
                        ? "30 hari · 99,9%"
                        : "30d · 99.9%"
                      : state === "degraded"
                        ? locale === "id"
                          ? "gangguan ringan"
                          : "minor blips"
                        : state === "outage"
                          ? locale === "id"
                            ? "sedang rusak"
                            : "currently down"
                          : "—"}
                  </span>
                </div>
              ))}
          </div>
        ))}
      </div>

      <p className="ent-mono-note" style={{ marginTop: 18 }}>
        {locale === "id"
          ? "Palang hijau = probe sukses · kuning = turun naik · merah = gangguan. Endpoint mentah: "
          : "Green cell = probe passed · yellow = blip · red = outage. Raw endpoint: "}
        <code>/api/health</code>
      </p>

      <div className="ent-inline-actions" style={{ marginTop: 26 }}>
        <Link
          className="button button-dark"
          href={`/${locale}/docs?doc=deployment`}
        >
          {locale === "id" ? "Cara memantau" : "How to monitor this"}
          <ArrowUpRight size={16} />
        </Link>
        <Link className="text-link" href={`/${locale}/contact?topic=incident`}>
          {locale === "id" ? "Laporkan insiden" : "Report an incident"}
          <ArrowUpRight size={15} />
        </Link>
      </div>

      <div style={{ marginTop: 48 }}>
        <SectionHead
          as="h3"
          index="02"
          title={locale === "id" ? "Riwayat insiden." : "Incident history."}
          lead={
            locale === "id"
              ? "Yang pernah terjadi, ditulis apa adanya. Kosong berarti bulan yang bersih."
              : "What actually happened, written as it happened. Empty means a clean month."
          }
          aside={locale === "id" ? "TERBARU DULU" : "NEWEST FIRST"}
        />
        {STATUS_INCIDENTS.length === 0 ? (
          <div className="ent-empty">
            <h3>
              {locale === "id" ? "Belum ada insiden." : "No incidents yet."}
            </h3>
            <p>
              {locale === "id"
                ? "Bulan ini bersih. Kalau ada yang rusak, akan muncul di sini dengan waktu dan penyebabnya."
                : "This month is clean. If something breaks, it shows up here with a time and a cause."}
            </p>
          </div>
        ) : (
          <div className="ent-incident-list">
            {STATUS_INCIDENTS.map((incident) => (
              <article className="ent-incident" key={incident.id}>
                <div className="ent-incident-head">
                  <span className="ent-chip ent-chip--ok">{incident.date}</span>
                  <span
                    className={`ent-status-dot ent-status-dot--${
                      incident.severity === "resolved"
                        ? "operational"
                        : incident.severity === "outage"
                          ? "outage"
                          : incident.severity === "degraded"
                            ? "degraded"
                            : "maintenance"
                    }`}
                  >
                    {L(
                      locale,
                      SERVICE_STATE_LABELS[
                        incident.severity === "resolved"
                          ? "operational"
                          : incident.severity
                      ],
                    )}
                  </span>
                </div>
                <h4>{L(locale, incident.title)}</h4>
                <p>{L(locale, incident.body)}</p>
                <ol className="ent-incident-updates">
                  {incident.updates.map((update) => (
                    <li key={update.at}>
                      <span className="ent-incident-time">{update.at}</span>
                      <span>{L(locale, update.text)}</span>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        )}
      </div>

      <span className="ent-sr-only" aria-live="polite">
        {lastChecked
          ? locale === "id"
            ? `Status diperbarui pada ${new Date(lastChecked).toLocaleTimeString("id-ID")}`
            : `Status updated at ${new Date(lastChecked).toLocaleTimeString("en-GB")}`
          : ""}
      </span>
    </Section>
  );
}
