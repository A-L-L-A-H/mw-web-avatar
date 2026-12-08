"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bot,
  Check,
  Copy,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { CALO_ALIASES, type CaloAliasId } from "@/lib/calo-engine";
import type { Locale } from "@/lib/i18n";

/**
 * Floating CALO assistant: three specialist personas, SSE streaming to
 * /api/calo/v1/chat/completions, per-persona history in localStorage.
 */

const CHAT_PERSONAS: readonly CaloAliasId[] = [
  "calo-kilat",
  "dukun-kode",
  "penipu-halu",
];

const HISTORY_KEY = "avatar_chat_history_v1";
const GUEST_KEY_STORAGE = "avatar_calo_guest_key_v1";
const MAX_MESSAGES = 24;

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  at: number;
}

const COPY: Record<
  Locale,
  {
    launcher: string;
    title: string;
    status: string;
    open: string;
    close: string;
    welcomeTitle: string;
    welcomeBody: string;
    user: string;
    placeholder: string;
    send: string;
    copy: string;
    copied: string;
    thinking: string;
    error: string;
    retry: string;
    stop: string;
    tos: string;
  }
> = {
  en: {
    launcher: "Ask CALO",
    title: "CALO Live Assistant",
    status: "3 personas on duty · 06°S",
    open: "Open CALO assistant",
    close: "Close assistant",
    welcomeTitle: "Bench-side help, on the house.",
    welcomeBody:
      "Three specialists on duty: calo-kilat for fast answers, dukun-kode for stubborn bugs, penipu-halu to audit the hype. Pick one, ask away.",
    user: "YOU",
    placeholder: "Ask calo-kilat, dukun-kode, or penipu-halu…",
    send: "Send message",
    copy: "Copy",
    copied: "Copied",
    thinking: "thinking…",
    error: "The lane is busy right now. Try again in a moment.",
    retry: "Retry",
    stop: "Stop generating",
    tos: "Free guest lane · rate limited",
  },
  id: {
    launcher: "Tanya CALO",
    title: "Asisten Langsung CALO",
    status: "3 persona jaga · 06°S",
    open: "Buka asisten CALO",
    close: "Tutup asisten",
    welcomeTitle: "Bantuan samping meja, gratis.",
    welcomeBody:
      "Tiga spesialis jaga: calo-kilat buat jawaban cepat, dukun-kode buat bug bandel, penipu-halu buat audit klaim lebay. Pilih satu, langsung tanya.",
    user: "KAMU",
    placeholder: "Tanya calo-kilat, dukun-kode, atau penipu-halu…",
    send: "Kirim pesan",
    copy: "Salin",
    copied: "Tersalin",
    thinking: "mikir…",
    error: "Jalur lagi padat. Coba lagi sebentar lagi.",
    retry: "Coba lagi",
    stop: "Hentikan",
    tos: "Jalur tamu gratis · dibatasi",
  },
};

/** Minimal markdown-lite renderer: code fences, inline code, bold, lists. */
function renderRich(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const blocks = text.split(/```/);
  blocks.forEach((block, i) => {
    if (i % 2 === 1) {
      const code = block.replace(/^[a-zA-Z0-9+#-]+\n/, "").replace(/\n$/, "");
      nodes.push(
        <pre
          key={`${keyPrefix}-code-${i}`}
          style={{
            margin: "8px 0 0",
            padding: "10px 12px",
            background: "var(--lc-ink)",
            color: "var(--lc-paper)",
            border: "1px solid var(--lc-line)",
            fontSize: 12,
            lineHeight: 1.5,
            overflowX: "auto",
            fontFamily: "var(--font-ibm-mono, 'IBM Plex Mono'), monospace",
          }}
        >
          {code}
        </pre>,
      );
      return;
    }
    if (!block.trim()) return;
    const paragraphs = block.split(/\n\n+/);
    paragraphs.forEach((para, p) => {
      const trimmed = para.trim();
      if (!trimmed) return;
      if (/^[-•]\s/m.test(trimmed)) {
        const items = trimmed
          .split(/\n/)
          .filter((line) => /^[-•]\s/.test(line.trim()))
          .map((line) => line.replace(/^[-•]\s/, "").trim());
        nodes.push(
          <ul
            key={`${keyPrefix}-ul-${i}-${p}`}
            style={{ margin: "4px 0", paddingLeft: 18 }}
          >
            {items.map((item, idx) => (
              <li key={idx}>
                {inlineRich(item, `${keyPrefix}-li-${i}-${p}-${idx}`)}
              </li>
            ))}
          </ul>,
        );
        return;
      }
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed
          .split(/\n/)
          .filter((line) => /^\d+\.\s/.test(line.trim()))
          .map((line) => line.replace(/^\d+\.\s/, "").trim());
        nodes.push(
          <ol
            key={`${keyPrefix}-ol-${i}-${p}`}
            style={{ margin: "4px 0", paddingLeft: 18 }}
          >
            {items.map((item, idx) => (
              <li key={idx}>
                {inlineRich(item, `${keyPrefix}-li-${i}-${p}-${idx}`)}
              </li>
            ))}
          </ol>,
        );
        return;
      }
      nodes.push(
        <p key={`${keyPrefix}-p-${i}-${p}`} style={{ margin: "2px 0 0" }}>
          {inlineRich(trimmed, `${keyPrefix}-t-${i}-${p}`)}
        </p>,
      );
    });
  });
  return nodes;
}

function inlineRich(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  const codeParts = text.split(/`([^`]+)`/g);
  codeParts.forEach((part, i) => {
    if (i % 2 === 1) {
      out.push(
        <code
          key={`${keyPrefix}-c-${i}`}
          style={{
            background: "color-mix(in srgb, var(--lc-line) 55%, transparent)",
            padding: "0 4px",
            fontSize: "0.92em",
            fontFamily: "var(--font-ibm-mono, 'IBM Plex Mono'), monospace",
          }}
        >
          {part}
        </code>,
      );
      return;
    }
    if (!part) return;
    const boldParts = part.split(/(\*\*[^*]+\*\*)/g);
    boldParts.forEach((bp, bi) => {
      if (!bp) return;
      if (bp.startsWith("**") && bp.endsWith("**")) {
        out.push(
          <strong key={`${keyPrefix}-b-${i}-${bi}`}>{bp.slice(2, -2)}</strong>,
        );
      } else {
        out.push(<span key={`${keyPrefix}-s-${i}-${bi}`}>{bp}</span>);
      }
    });
  });
  return out;
}

export function LiveChat({ locale }: { locale: Locale }) {
  const isId = locale === "id";
  const t = COPY[locale];
  const reduced = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [persona, setPersona] = useState<CaloAliasId>("calo-kilat");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [unread, setUnread] = useState(0);
  const [guestKey, setGuestKey] = useState<string>("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [retryPrompt, setRetryPrompt] = useState<string | null>(null);

  const historyFor = useCallback((id: CaloAliasId): ChatMessage[] => {
    try {
      const raw = window.localStorage.getItem(HISTORY_KEY);
      if (!raw) return [];
      const all = JSON.parse(raw) as Record<string, ChatMessage[]>;
      return Array.isArray(all[id]) ? all[id] : [];
    } catch {
      return [];
    }
  }, []);

  const persistHistory = useCallback((id: CaloAliasId, list: ChatMessage[]) => {
    try {
      const raw = window.localStorage.getItem(HISTORY_KEY);
      const all = (raw ? JSON.parse(raw) : {}) as Record<string, ChatMessage[]>;
      all[id] = list.slice(-MAX_MESSAGES);
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(all));
    } catch {
      // Storage unavailable (private mode) — chat still works, just not persisted.
    }
  }, []);

  // Load guest key (shared with the CALO playground) on mount.
  useEffect(() => {
    const saved = window.localStorage.getItem(GUEST_KEY_STORAGE) || "";
    const loadKey = async () => {
      try {
        const url = saved
          ? `/api/calo?key=${encodeURIComponent(saved)}`
          : "/api/calo";
        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { quota?: { key?: string } };
        if (data.quota?.key) {
          setGuestKey(data.quota.key);
          window.localStorage.setItem(GUEST_KEY_STORAGE, data.quota.key);
        }
      } catch {
        // Gateway unreachable — composer still lets the user type.
      }
    };
    void loadKey();
  }, []);

  // Restore history for the active persona.
  useEffect(() => {
    setMessages(historyFor(persona));
    setErrorMsg(null);
  }, [persona, historyFor]);

  // Auto-scroll on new content.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, sending]);

  // Focus composer when the panel opens; reset unread.
  useEffect(() => {
    if (open) {
      const raf = requestAnimationFrame(() => inputRef.current?.focus());
      setUnread(0);
      return () => cancelAnimationFrame(raf);
    }
  }, [open]);

  // Cmd/Ctrl+K toggles the panel; Escape closes it. Focus is restored to a
  // stable element so the dialog never strands keyboard focus (no trap).
  useEffect(() => {
    const restoreFocus = () => launcherRef.current?.focus();
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          if (prev) restoreFocus();
          return !prev;
        });
      }
      if (event.key === "Escape") {
        setOpen((prev) => {
          if (prev) restoreFocus();
          return false;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Abort the in-flight stream when the widget unmounts.
  useEffect(() => () => abortRef.current?.abort(), []);

  const appendMessage = useCallback(
    (next: ChatMessage) => {
      setMessages((prev) => {
        const merged = [...prev, next];
        persistHistory(persona, merged);
        return merged;
      });
    },
    [persona, persistHistory],
  );

  const patchAssistant = useCallback(
    (id: string, patch: Partial<ChatMessage>) => {
      setMessages((prev) => {
        const next = prev.map((m) => (m.id === id ? { ...m, ...patch } : m));
        persistHistory(persona, next);
        return next;
      });
    },
    [persona, persistHistory],
  );

  const handleSend = useCallback(
    async (promptOverride?: string) => {
      const clean = (promptOverride ?? draft).trim();
      if (!clean || sending) return;
      const botId = `a-${Date.now().toString(36)}`;
      const userMsg: ChatMessage = {
        id: `u-${Date.now().toString(36)}`,
        role: "user",
        content: clean,
        at: Date.now(),
      };
      const botMsg: ChatMessage = {
        id: botId,
        role: "assistant",
        content: "",
        at: Date.now(),
      };
      setDraft("");
      setErrorMsg(null);
      setRetryPrompt(null);
      setSending(true);
      appendMessage(userMsg);
      appendMessage(botMsg);

      const controller = new AbortController();
      abortRef.current = controller;
      let assembled = "";

      try {
        const res = await fetch("/api/calo/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(guestKey ? { Authorization: `Bearer ${guestKey}` } : {}),
          },
          body: JSON.stringify({
            model: persona,
            messages: [{ role: "user", content: clean }],
            stream: true,
          }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const errData = (await res.json().catch(() => null)) as {
            error?: { message?: string } | string;
          } | null;
          const msg =
            (typeof errData?.error === "object" && errData.error?.message) ||
            (typeof errData?.error === "string" ? errData.error : null) ||
            t.error;
          throw new Error(msg);
        }

        const reader = res.body?.getReader();
        if (!reader) throw new Error(t.error);
        const decoder = new TextDecoder();
        let buffer = "";
        let finished = false;
        while (!finished) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || !line.startsWith("data:")) continue;
            const payload = line.slice(5).trim();
            if (payload === "[DONE]") {
              finished = true;
              break;
            }
            try {
              const parsed = JSON.parse(payload) as {
                choices?: Array<{ delta?: { content?: string } }>;
              };
              const delta = parsed.choices?.[0]?.delta?.content;
              if (typeof delta === "string" && delta.length > 0) {
                assembled += delta;
                patchAssistant(botId, { content: assembled });
              }
            } catch {
              // Keepalive or non-JSON line — ignore.
            }
          }
        }
        patchAssistant(botId, { content: assembled });
        if (!open) setUnread((prev) => prev + 1);
      } catch (err) {
        const aborted =
          err instanceof DOMException && err.name === "AbortError";
        if (assembled) {
          // Keep whatever streamed before the failure; offer a retry instead of wiping it.
          patchAssistant(botId, { content: assembled });
        } else {
          setMessages((prev) => prev.filter((m) => m.id !== botId));
        }
        if (!aborted) {
          setErrorMsg(err instanceof Error ? err.message : t.error);
          setRetryPrompt(clean);
        }
      } finally {
        abortRef.current = null;
        setSending(false);
      }
    },
    [draft, sending, guestKey, persona, open, t, appendMessage, patchAssistant],
  );

  const handleStop = useCallback(() => {
    abortRef.current?.abort();
  }, []);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  };

  const copyMessage = useCallback(async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked — nothing to do.
    }
  }, []);

  const personaLabel = (id: CaloAliasId) =>
    isId
      ? CALO_ALIASES.find((a) => a.id === id)?.streetTitleId || id
      : CALO_ALIASES.find((a) => a.id === id)?.streetTitleEn || id;

  return (
    <div className="lc-root">
      <AnimatePresence>
        {open ? (
          <motion.section
            key="lc-panel"
            className="lc-panel"
            role="dialog"
            aria-modal="false"
            aria-label={t.title}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{
              duration: reduced ? 0 : 0.26,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <header className="lc-panel-head">
              <div className="lc-panel-title">
                <b>{t.title}</b>
                <span>{t.status}</span>
              </div>
              <button
                type="button"
                className="lc-panel-close"
                onClick={() => setOpen(false)}
                aria-label={t.close}
              >
                <X size={15} />
              </button>
            </header>

            <div className="lc-personas" role="group" aria-label="Persona">
              {CHAT_PERSONAS.map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`lc-persona ${persona === id ? "is-active" : ""}`}
                  onClick={() => setPersona(id)}
                  aria-pressed={persona === id}
                >
                  {id === "penipu-halu" ? (
                    <Sparkles size={12} aria-hidden="true" />
                  ) : (
                    <Bot size={12} aria-hidden="true" />
                  )}
                  {personaLabel(id)}
                </button>
              ))}
            </div>

            <div
              className="lc-log"
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-label={t.title}
            >
              {messages.length === 0 ? (
                <div className="lc-welcome">
                  <b>{t.welcomeTitle}</b>
                  <p>{t.welcomeBody}</p>
                </div>
              ) : null}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`lc-msg ${
                    msg.role === "user" ? "lc-msg--user" : "lc-msg--bot"
                  } ${
                    msg.role === "assistant" && msg.content === ""
                      ? "is-typing"
                      : ""
                  }`}
                >
                  <span className="lc-msg-meta">
                    <b>
                      {msg.role === "user"
                        ? t.user
                        : personaLabel(persona).toUpperCase()}
                    </b>
                    <span>
                      {new Date(msg.at).toLocaleTimeString(
                        isId ? "id-ID" : "en-GB",
                        { hour: "2-digit", minute: "2-digit" },
                      )}
                    </span>
                  </span>
                  <div className="lc-msg-bubble">
                    {msg.role === "assistant" && msg.content === "" ? (
                      <span>{t.thinking}</span>
                    ) : (
                      renderRich(msg.content, msg.id)
                    )}
                  </div>
                  {msg.role === "assistant" && msg.content ? (
                    <div className="lc-msg-actions">
                      <button
                        type="button"
                        className={`lc-copy ${
                          copiedId === msg.id ? "is-copied" : ""
                        }`}
                        onClick={() => void copyMessage(msg)}
                        aria-label={copiedId === msg.id ? t.copied : t.copy}
                      >
                        {copiedId === msg.id ? (
                          <Check size={11} />
                        ) : (
                          <Copy size={11} />
                        )}
                        {copiedId === msg.id ? t.copied : t.copy}
                      </button>
                    </div>
                  ) : null}
                </div>
              ))}
              {errorMsg ? (
                <div className="lc-msg lc-msg--bot">
                  <span className="lc-msg-meta">
                    <b>{t.title}</b>
                  </span>
                  <div className="lc-msg-bubble">{errorMsg}</div>
                  {retryPrompt ? (
                    <div className="lc-msg-actions">
                      <button
                        type="button"
                        className="lc-copy"
                        onClick={() => void handleSend(retryPrompt)}
                        aria-label={t.retry}
                      >
                        {t.retry}
                      </button>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="lc-composer">
              <textarea
                ref={inputRef}
                className="lc-input"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t.placeholder}
                rows={1}
                aria-label={t.placeholder}
                disabled={sending}
              />
              <button
                type="button"
                className="lc-send"
                onClick={sending ? handleStop : () => void handleSend()}
                disabled={!sending && !draft.trim()}
                aria-label={sending ? t.stop : t.send}
              >
                {sending ? <X size={17} /> : <Send size={17} />}
              </button>
            </div>
            <div className="lc-composer-foot">
              <span className="lc-key">
                <kbd className="lc-kbd">⌘K</kbd>
                <kbd className="lc-kbd">ESC</kbd>
              </span>
              <span>{t.tos}</span>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        className="lc-launcher"
        onClick={() => setOpen(true)}
        aria-label={t.open}
      >
        {unread > 0 ? <span className="lc-badge">{unread}</span> : null}
        <span className="lc-launcher-icon" aria-hidden="true">
          <MessageSquare size={17} />
        </span>
        {t.launcher}
      </button>
    </div>
  );
}
