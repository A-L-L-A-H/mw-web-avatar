"use client";

import { Fragment, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Section, SectionHead } from "@/components/ui/primitives";
import { bi, L, type Bi } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  API_ENDPOINTS,
  API_GROUP_LABELS,
  type ApiEndpoint,
  type ApiGroup,
} from "@/lib/site/content/api";

const GROUPS: readonly ApiGroup[] = ["public", "products", "platform"];

const METHOD_CHIP: Record<ApiEndpoint["method"], string> = {
  GET: "ent-chip ent-chip--ok",
  POST: "ent-chip ent-chip--accent",
};

const AUTH_CHIP: Record<ApiEndpoint["auth"], string> = {
  none: "ent-chip",
  "guest-key": "ent-chip ent-chip--warn",
  session: "ent-chip ent-chip--info",
};

const AUTH_LABELS: Record<ApiEndpoint["auth"], Bi> = {
  none: bi("Public", "Publik"),
  "guest-key": bi("Guest key", "Kunci tamu"),
  session: bi("Session", "Sesi"),
};

/**
 * API reference list: group filter, one row per route, and an exclusive
 * accordion that opens the full contract (params, sample body, response,
 * notes) from a single clickable control per endpoint.
 */
export function ApiDocsHub({ locale }: { locale: Locale }) {
  const [group, setGroup] = useState<ApiGroup | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const endpoints =
    group === "all"
      ? API_ENDPOINTS
      : API_ENDPOINTS.filter((endpoint) => endpoint.group === group);

  function selectGroup(next: ApiGroup | "all") {
    setGroup(next);
    setOpenId(null);
  }

  return (
    <Section tone="surface" ariaLabelledBy="api-hub-title">
      <SectionHead
        index="02"
        id="api-hub-title"
        title={
          locale === "id"
            ? "Semua route, dibuka lebar."
            : "Every route, wide open."
        }
        lead={
          locale === "id"
            ? "Saring per grup, buka satu baris, baca kontrak aslinya: parameter, contoh body, dan bentuk respons yang benar-benar kami kirim. Tanpa screenshot disensor, tanpa 'mungkin'."
            : "Filter by group, open a row, read the real contract: params, sample body, and the response shape we actually send. No redacted screenshots, no maybe."
        }
        aside={`${endpoints.length} ENDPOINT`}
      />

      <div
        className="ent-segmented"
        role="group"
        aria-labelledby="api-hub-title"
        style={{ marginBottom: 32 }}
      >
        <button
          type="button"
          className={group === "all" ? "is-active" : undefined}
          aria-pressed={group === "all"}
          onClick={() => selectGroup("all")}
        >
          {locale === "id" ? "Semua" : "All"}
        </button>
        {GROUPS.map((entry) => (
          <button
            key={entry}
            type="button"
            className={group === entry ? "is-active" : undefined}
            aria-pressed={group === entry}
            onClick={() => selectGroup(entry)}
          >
            {L(locale, API_GROUP_LABELS[entry])}
          </button>
        ))}
      </div>

      <span className="ent-sr-only" aria-live="polite">
        {locale === "id"
          ? `${endpoints.length} endpoint ditampilkan.`
          : `${endpoints.length} endpoints shown.`}
      </span>

      {endpoints.length === 0 ? (
        <div className="ent-empty">
          <h3>
            {locale === "id" ? "Grup ini kosong." : "Nothing in this group."}
          </h3>
          <p>
            {locale === "id"
              ? "Coba filter lain — semua route tetap ada di katalog."
              : "Try another filter — every route still lives in the catalogue."}
          </p>
        </div>
      ) : (
        <div className="ent-rows">
          {endpoints.map((endpoint, index) => {
            const open = openId === endpoint.id;
            const panelId = `api-detail-${endpoint.id}`;
            return (
              <Fragment key={endpoint.id}>
                <div className="ent-row">
                  <span className="ent-row-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ent-inline-actions">
                    <span className={METHOD_CHIP[endpoint.method]}>
                      {endpoint.method}
                    </span>
                    <code
                      className="mono-label"
                      style={{ wordBreak: "break-all" }}
                    >
                      {endpoint.path}
                    </code>
                  </span>
                  <p className="ent-row-copy">{L(locale, endpoint.summary)}</p>
                  <div className="ent-row-end">
                    <span className="ent-inline-actions">
                      <span className={AUTH_CHIP[endpoint.auth]}>
                        {L(locale, AUTH_LABELS[endpoint.auth])}
                      </span>
                      <button
                        type="button"
                        className="ent-pager-btn"
                        aria-expanded={open}
                        aria-controls={panelId}
                        aria-label={`${
                          open
                            ? locale === "id"
                              ? "Tutup detail"
                              : "Collapse details"
                            : locale === "id"
                              ? "Buka detail"
                              : "Expand details"
                        } ${endpoint.path}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        onClick={() => setOpenId(open ? null : endpoint.id)}
                      >
                        {open ? (
                          <ChevronUp size={14} aria-hidden="true" />
                        ) : (
                          <ChevronDown size={14} aria-hidden="true" />
                        )}
                      </button>
                    </span>
                  </div>
                </div>

                {open ? (
                  <div
                    className="ent-api-detail"
                    id={panelId}
                    style={{ padding: "20px 0 6px" }}
                  >
                    {endpoint.params.length > 0 ? (
                      <div className="ent-scroll-x">
                        <table className="ent-table">
                          <caption className="ent-sr-only">
                            {locale === "id"
                              ? `Parameter ${endpoint.path}`
                              : `Parameters for ${endpoint.path}`}
                          </caption>
                          <thead>
                            <tr>
                              <th scope="col">Parameter</th>
                              <th scope="col">
                                {locale === "id" ? "Tipe" : "Type"}
                              </th>
                              <th scope="col">
                                {locale === "id" ? "Wajib" : "Required"}
                              </th>
                              <th scope="col">
                                {locale === "id" ? "Catatan" : "Note"}
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {endpoint.params.map((param) => (
                              <tr key={`${param.name}-${param.in}`}>
                                <td className="ent-table-num">{param.name}</td>
                                <td className="ent-table-num">{param.type}</td>
                                <td>
                                  {param.required ? (
                                    <span className="ent-chip ent-chip--merah">
                                      {locale === "id" ? "Wajib" : "Required"}
                                    </span>
                                  ) : (
                                    <span className="ent-mono-note">—</span>
                                  )}
                                </td>
                                <td>{L(locale, param.note)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="ent-mono-note">
                        {locale === "id"
                          ? "Tanpa parameter — tinggal panggil."
                          : "No parameters — just call it."}
                      </p>
                    )}

                    {endpoint.sampleBody ? (
                      <div className="ent-code-block">
                        <div className="ent-code-head">
                          <span className="ent-chip">
                            {locale === "id" ? "Contoh body" : "Sample body"}
                          </span>
                        </div>
                        <pre
                          className="ent-code"
                          aria-label={
                            locale === "id"
                              ? "Contoh request body"
                              : "Sample request body"
                          }
                        >
                          {endpoint.sampleBody}
                        </pre>
                      </div>
                    ) : null}

                    <div className="ent-code-block">
                      <div className="ent-code-head">
                        <span className="ent-chip ent-chip--ok">
                          {locale === "id" ? "Respons" : "Response"}
                        </span>
                      </div>
                      <pre
                        className="ent-code"
                        aria-label={
                          locale === "id" ? "Contoh respons" : "Sample response"
                        }
                      >
                        {endpoint.response}
                      </pre>
                    </div>

                    {endpoint.notes ? (
                      <div className="ent-callout">
                        <strong>{locale === "id" ? "Catatan" : "Note"}</strong>
                        {L(locale, endpoint.notes)}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </Fragment>
            );
          })}
        </div>
      )}
    </Section>
  );
}
