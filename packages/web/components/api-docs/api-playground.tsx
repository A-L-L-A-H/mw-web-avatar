"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, Play, Terminal } from "lucide-react";
import { Chip, Section, SectionHead } from "@/components/ui/primitives";
import { L } from "@/lib/site/copy";
import type { Locale } from "@/lib/i18n";
import {
  API_DOCS_PAGE,
  API_ENDPOINTS,
  API_GROUP_LABELS,
  type ApiEndpoint,
} from "@/lib/site/content/api";

const GROUPS = ["public", "products", "platform"] as const;

export function ApiPlayground({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState<ApiEndpoint>(API_ENDPOINTS[0]!);
  const [query, setQuery] = useState("");
  const [body, setBody] = useState(API_ENDPOINTS[0]!.sampleBody ?? "");
  const [running, setRunning] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return API_ENDPOINTS;
    return API_ENDPOINTS.filter(
      (endpoint) =>
        endpoint.path.toLowerCase().includes(q) ||
        endpoint.summary.en.toLowerCase().includes(q) ||
        endpoint.summary.id.toLowerCase().includes(q) ||
        endpoint.method.toLowerCase().includes(q),
    );
  }, [query]);

  function choose(endpoint: ApiEndpoint) {
    setSelected(endpoint);
    setBody(endpoint.sampleBody ?? "");
    setResponse(null);
    setError(null);
  }

  async function send() {
    setRunning(true);
    setError(null);
    setResponse(null);
    try {
      const isBody = selected.method === "POST";
      const res = await fetch(selected.path, {
        method: selected.method,
        cache: "no-store",
        headers: isBody ? { "Content-Type": "application/json" } : undefined,
        body: isBody ? body : undefined,
      });
      const text = await res.text();
      let pretty = text;
      try {
        pretty = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        // Keep raw text for non-JSON responses.
      }
      setResponse(
        `HTTP ${res.status} ${res.statusText}\n\n${pretty.slice(0, 8000)}`,
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : locale === "id"
            ? "Permintaan gagal."
            : "Request failed.",
      );
    } finally {
      setRunning(false);
    }
  }

  async function copySnippet() {
    const origin = typeof window === "undefined" ? "" : window.location.origin;
    const snippet =
      selected.method === "POST"
        ? `curl -X POST '${origin}${selected.path}' \\\n  -H 'content-type: application/json' \\\n  -d '${body.replace(/\n/g, " ")}'`
        : `curl '${origin}${selected.path}'`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked — no action needed.
    }
  }

  return (
    <Section ariaLabelledBy="api-playground-title">
      <SectionHead
        index="01"
        id="api-playground-title"
        title={
          locale === "id"
            ? "Referensi & playground."
            : "Reference & playground."
        }
        lead={
          locale === "id"
            ? "Pilih endpoint, baca kontraknya, lalu kirim permintaan sungguhan dari halaman ini. Tidak ada kunci palsu."
            : "Pick an endpoint, read the contract, then send a real request right here. No fake key required."
        }
        aside={`${API_ENDPOINTS.length} ENDPOINT`}
      />

      <div className="ent-api-layout">
        <aside className="ent-api-side">
          <div className="ent-search">
            <label className="ent-sr-only" htmlFor="api-search">
              {locale === "id" ? "Cari endpoint" : "Search endpoints"}
            </label>
            <input
              id="api-search"
              type="search"
              className="ent-input"
              placeholder={
                locale === "id" ? "Cari endpoint…" : "Search endpoints…"
              }
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />
          </div>

          {GROUPS.map((group) => {
            const endpoints = filtered.filter((e) => e.group === group);
            if (endpoints.length === 0) return null;
            return (
              <nav key={group} aria-label={L(locale, API_GROUP_LABELS[group])}>
                <h3 className="ent-api-group-label">
                  {L(locale, API_GROUP_LABELS[group])}
                </h3>
                <ul className="ent-api-nav">
                  {endpoints.map((endpoint) => (
                    <li key={endpoint.id}>
                      <button
                        type="button"
                        className={
                          endpoint.id === selected.id ? "is-active" : undefined
                        }
                        aria-current={
                          endpoint.id === selected.id ? "true" : undefined
                        }
                        onClick={() => choose(endpoint)}
                      >
                        <span
                          className={`ent-api-method ent-api-method--${endpoint.method.toLowerCase()}`}
                        >
                          {endpoint.method}
                        </span>
                        <span>{endpoint.path}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            );
          })}

          {filtered.length === 0 ? (
            <p className="ent-mono-note">
              {locale === "id"
                ? "Tidak ada endpoint cocok."
                : "No matching endpoints."}
            </p>
          ) : null}
        </aside>

        <article className="ent-api-detail" aria-live="polite">
          <div className="ent-api-detail-head">
            <div className="ent-inline-actions">
              <span
                className={`ent-api-method ent-api-method--${selected.method.toLowerCase()}`}
              >
                {selected.method}
              </span>
              <code className="ent-api-path">{selected.path}</code>
            </div>
            <span className="ent-chip">
              {selected.auth === "none"
                ? locale === "id"
                  ? "Publik"
                  : "Public"
                : selected.auth === "guest-key"
                  ? locale === "id"
                    ? "Kunci tamu"
                    : "Guest key"
                  : locale === "id"
                    ? "Sesi"
                    : "Session"}
            </span>
          </div>

          <p className="ent-lead">{L(locale, selected.summary)}</p>

          {selected.params.length > 0 ? (
            <div className="ent-scroll-x">
              <table className="ent-table">
                <thead>
                  <tr>
                    <th scope="col">
                      {locale === "id" ? "Parameter" : "Parameter"}
                    </th>
                    <th scope="col">{locale === "id" ? "Di" : "In"}</th>
                    <th scope="col">{locale === "id" ? "Tipe" : "Type"}</th>
                    <th scope="col">
                      {locale === "id" ? "Wajib" : "Required"}
                    </th>
                    <th scope="col">{locale === "id" ? "Catatan" : "Note"}</th>
                  </tr>
                </thead>
                <tbody>
                  {selected.params.map((param) => (
                    <tr key={`${param.name}-${param.in}`}>
                      <td>
                        <code>{param.name}</code>
                      </td>
                      <td>
                        <span className="ent-mono-note">{param.in}</span>
                      </td>
                      <td>
                        <code>{param.type}</code>
                      </td>
                      <td>
                        {param.required ? (
                          <span className="ent-chip ent-chip--merah">
                            {locale === "id" ? "Ya" : "Yes"}
                          </span>
                        ) : (
                          <span className="ent-mono-note">—</span>
                        )}
                      </td>
                      <td style={{ maxWidth: 280 }}>{L(locale, param.note)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {selected.sampleBody ? (
            <div className="ent-code-block">
              <div className="ent-code-head">
                <span className="ent-chip">
                  {locale === "id" ? "Contoh body" : "Sample body"}
                </span>
                <button
                  type="button"
                  className="text-link"
                  onClick={copySnippet}
                  aria-label={
                    locale === "id"
                      ? "Salin perintah curl"
                      : "Copy curl command"
                  }
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      {locale === "id" ? "Tersalin" : "Copied"}
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      cURL
                    </>
                  )}
                </button>
              </div>
              <textarea
                className="ent-code ent-code-input"
                aria-label={
                  locale === "id" ? "Request body JSON" : "Request body JSON"
                }
                value={body}
                onChange={(event) => setBody(event.target.value)}
                spellCheck={false}
                rows={Math.max(5, body.split("\n").length + 1)}
              />
            </div>
          ) : null}

          <div className="ent-api-actions">
            <button
              type="button"
              className="button button-merah"
              onClick={() => void send()}
              disabled={running}
            >
              <Play size={15} aria-hidden="true" />
              {running
                ? locale === "id"
                  ? "Mengirim…"
                  : "Sending…"
                : locale === "id"
                  ? "Kirim permintaan"
                  : "Send request"}
            </button>
            <span className="ent-mono-note">
              {locale === "id"
                ? "Origin halaman ini dipakai sebagai base URL"
                : "This page's origin is the base URL"}
            </span>
          </div>

          {error ? (
            <div className="ent-callout ent-callout--warn" role="alert">
              <strong>{locale === "id" ? "Gagal" : "Failed"}</strong>
              {error}
            </div>
          ) : null}

          {response ? (
            <div className="ent-code-block">
              <div className="ent-code-head">
                <span className="ent-chip ent-chip--ok">
                  {locale === "id" ? "Respons" : "Response"}
                </span>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => {
                    void navigator.clipboard
                      ?.writeText(response)
                      .then(() => setCopied(true))
                      .catch(() => undefined);
                  }}
                >
                  <Copy size={14} aria-hidden="true" />
                  {locale === "id" ? "Salin" : "Copy"}
                </button>
              </div>
              <pre className="ent-code">{response}</pre>
            </div>
          ) : null}

          <div className="ent-callout ent-callout--info">
            <strong>
              {locale === "id" ? "Contoh respons" : "Sample response"}
            </strong>
            <pre className="ent-code" style={{ margin: 0 }}>
              {selected.response}
            </pre>
          </div>

          {selected.notes ? (
            <div className="ent-callout ent-callout--warn">
              <strong>{locale === "id" ? "Catatan" : "Note"}</strong>
              {L(locale, selected.notes)}
            </div>
          ) : null}
        </article>
      </div>
    </Section>
  );
}
