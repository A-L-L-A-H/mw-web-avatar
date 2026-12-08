import test from "node:test";
import assert from "node:assert/strict";
import {
  executeCaloCompletion,
  executeCaloStream,
  getActiveCaloMode,
  getCaloStore,
  getRecentCaloTraces,
} from "./calo-server";
import { CALO_DEFAULT_DAILY_LIMIT } from "./calo-engine";

/**
 * Mocked (zero-network) production-hardening suite for `lib/calo-server.ts`.
 *
 * Covers the three hardening contracts:
 *  1. CALO_API_URL set -> `moe-live` mode + daemon POST to /v1/chat/completions via fetch
 *     (both non-streaming `executeCaloCompletion` and SSE `executeCaloStream`).
 *  2. Daemon 502 / network error -> circuit breaker records the lane failure AND
 *     the guest quota limiter refunds the visitor's consumed request.
 *  3. GEMINI_API_KEY present but CALO_ALLOW_LEGACY_GEMINI_DIRECT unset ->
 *     Gemini-direct is never used (mode stays moe-preview, zero upstream calls).
 *
 * Every test restores `globalThis.fetch` and all touched env vars in `finally`.
 */

const ORIGINAL_FETCH = globalThis.fetch;

const CALO_ENV_KEYS = [
  "CALO_API_URL",
  "CALO_API_TOKEN",
  "GEMINI_API_KEY",
  "CALO_ALLOW_LEGACY_GEMINI_DIRECT",
  "CALO_RPM_LIMIT",
  "CALO_DAILY_LIMIT",
  "CALO_TPM_LIMIT",
] as const;

const SAVED_ENV = new Map<string, string | undefined>(
  CALO_ENV_KEYS.map((k) => [k, process.env[k]]),
);

function restoreEnvAndFetch(): void {
  for (const key of CALO_ENV_KEYS) {
    const saved = SAVED_ENV.get(key);
    if (saved === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = saved;
    }
  }
  globalThis.fetch = ORIGINAL_FETCH;
}

function clearCaloEnv(): void {
  for (const key of CALO_ENV_KEYS) {
    delete process.env[key];
  }
}

/** The runtime store is a global singleton; reset it so env-derived limits and circuit state are clean per test. */
function resetCaloStore(): void {
  delete (globalThis as unknown as { __avatarCaloStore?: unknown })
    .__avatarCaloStore;
}

interface CapturedDaemonRequest {
  url: string;
  method: string;
  body: string;
  accept: string;
  authorization: string;
}

function captureDaemonRequest(
  input: RequestInfo | URL,
  init?: RequestInit,
): CapturedDaemonRequest {
  const url =
    typeof input === "string"
      ? input
      : input instanceof URL
        ? input.toString()
        : input.url;
  const headers = new Headers(init?.headers);
  return {
    url,
    method: init?.method || "GET",
    body: String(init?.body || ""),
    accept: headers.get("Accept") || "",
    authorization: headers.get("Authorization") || "",
  };
}

function makeJsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function readStreamText(
  stream: ReadableStream<Uint8Array>,
): Promise<string> {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let out = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    out += decoder.decode(value, { stream: true });
  }
  out += decoder.decode();
  return out;
}

test("getActiveCaloMode reports moe-live when CALO_API_URL is configured and moe-preview otherwise", () => {
  try {
    clearCaloEnv();
    resetCaloStore();
    assert.equal(getActiveCaloMode(), "moe-preview");

    process.env.CALO_API_URL = "https://calo-daemon.example.test";
    resetCaloStore();
    assert.equal(getActiveCaloMode(), "moe-live");
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("executeCaloCompletion POSTs to /v1/chat/completions via fetch when CALO_API_URL is set", async () => {
  try {
    clearCaloEnv();
    process.env.CALO_API_URL = "https://calo-daemon.example.test";
    process.env.CALO_API_TOKEN = "test-daemon-token-xyz";
    resetCaloStore();

    const calls: CapturedDaemonRequest[] = [];
    globalThis.fetch = (async (
      input: RequestInfo | URL,
      init?: RequestInit,
    ) => {
      calls.push(captureDaemonRequest(input, init));
      return makeJsonResponse({
        id: "chatcmpl-mock-001",
        choices: [{ message: { content: "Halo dari MoE express lane." } }],
      });
    }) as typeof fetch;

    const result = await executeCaloCompletion({
      guestKey: "calo-guest-live0001",
      aliasId: "calo-kilat",
      prompt: "Rangkum kalimat ini dengan singkat.",
    });

    assert.equal(calls.length, 1, "daemon fetch must be called exactly once");
    assert.equal(
      calls[0].url,
      "https://calo-daemon.example.test/v1/chat/completions",
    );
    assert.equal(calls[0].method, "POST");
    assert.equal(calls[0].authorization, "Bearer test-daemon-token-xyz");

    const parsedBody = JSON.parse(calls[0].body) as {
      model: string;
      stream: boolean;
      messages: Array<{ role: string; content: string }>;
    };
    assert.equal(parsedBody.model, "calo-kilat");
    assert.equal(parsedBody.stream, false);
    assert.deepEqual(
      parsedBody.messages.map((m) => m.role),
      ["system", "user"],
    );
    assert.ok(parsedBody.messages[1].content.length > 0);

    assert.ok(result.ok, "daemon success must yield a successful completion");
    if (!result.ok) return;
    assert.equal(result.status, 200);
    assert.equal(result.mode, "moe-live");
    assert.equal(result.upstreamModel, "moe-express-01");
    assert.equal(result.failover, false);
    assert.ok(result.content.includes("MoE express lane"));
    assert.ok(result.quota.dailyUsed >= 1, "quota must be consumed on success");
    assert.equal(result.trace.status, 200);
    assert.equal(result.trace.alias, "calo-kilat");
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("executeCaloStream POSTs stream:true to /v1/chat/completions and pipes the daemon SSE body", async () => {
  try {
    clearCaloEnv();
    process.env.CALO_API_URL = "https://calo-daemon.example.test";
    resetCaloStore();

    const calls: CapturedDaemonRequest[] = [];
    const encoder = new TextEncoder();
    globalThis.fetch = (async (
      input: RequestInfo | URL,
      init?: RequestInit,
    ) => {
      calls.push(captureDaemonRequest(input, init));
      const sse = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(
            encoder.encode(
              'data: {"id":"chatcmpl-stream-mock","object":"chat.completion.chunk","choices":[{"delta":{"content":"halo"}}]}\n\n',
            ),
          );
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        },
      });
      return new Response(sse, {
        status: 200,
        headers: { "Content-Type": "text/event-stream; charset=utf-8" },
      });
    }) as typeof fetch;

    const result = await executeCaloStream({
      guestKey: "calo-guest-live0002",
      aliasId: "calo-kilat",
      prompt: "Tes streaming via daemon.",
    });

    assert.equal(calls.length, 1, "daemon fetch must be called exactly once");
    assert.equal(
      calls[0].url,
      "https://calo-daemon.example.test/v1/chat/completions",
    );
    assert.equal(calls[0].method, "POST");
    assert.equal(calls[0].accept, "text/event-stream");
    const parsedBody = JSON.parse(calls[0].body) as {
      stream: boolean;
      model: string;
    };
    assert.equal(parsedBody.stream, true);
    assert.equal(parsedBody.model, "calo-kilat");

    assert.ok(result.ok, "daemon SSE success must yield ok:true");
    if (!result.ok) return;
    assert.equal(result.headers["X-Calo-Mode"], "moe-live");
    assert.equal(result.headers["X-Calo-Alias"], "calo-kilat");
    assert.equal(result.headers["X-Calo-Upstream"], "moe-express-01");

    const text = await readStreamText(result.stream);
    assert.match(text, /chat\.completion\.chunk/);
    assert.match(text, /halo/);
    assert.match(text, /\[DONE\]/);
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("daemon 502 response records a circuit-breaker failure and refunds the guest quota", async () => {
  try {
    clearCaloEnv();
    process.env.CALO_API_URL = "https://calo-daemon.example.test";
    resetCaloStore();

    globalThis.fetch = (async () =>
      makeJsonResponse(
        { error: { message: "upstream lane overloaded" } },
        502,
      )) as typeof fetch;

    const key = "calo-guest-refund001";
    const before = getCaloStore().limiter.inspect(key);
    assert.equal(before.dailyRemaining, CALO_DEFAULT_DAILY_LIMIT);

    const result = await executeCaloCompletion({
      guestKey: key,
      aliasId: "calo-kilat",
      prompt: "Tes 502 dari daemon.",
    });

    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.status, 502);
    assert.equal(result.code, "moe_lane_error");
    assert.equal(result.mode, "moe-live");
    assert.match(result.error, /refunded|dikembalikan/i);

    // Quota must be refunded back to the pre-request snapshot
    assert.ok(result.quota, "quota must be present on 502 refund");
    assert.equal(result.quota.dailyRemaining, before.dailyRemaining);
    assert.equal(result.quota.dailyUsed, before.dailyUsed);
    const after = getCaloStore().limiter.inspect(key);
    assert.equal(after.dailyRemaining, before.dailyRemaining);
    assert.equal(after.dailyUsed, before.dailyUsed);

    // Circuit breaker must have recorded the failure on the primary lane
    const lane = getCaloStore().circuitBreaker.getLaneState("moe-express-01");
    assert.equal(lane.recentFailures, 1);

    const topTrace = getRecentCaloTraces()[0];
    assert.ok(topTrace, "a 502 trace must be recorded");
    assert.equal(topTrace.status, 502);
    assert.equal(topTrace.upstreamModel, "moe-express-01");
    assert.match(topTrace.promptPreview, /PRIVACY REDACTED/);
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("daemon network error (fetch rejects) records circuit failure, refunds quota, and opens the breaker after 3 strikes", async () => {
  try {
    clearCaloEnv();
    process.env.CALO_API_URL = "https://calo-daemon.example.test";
    resetCaloStore();

    globalThis.fetch = (async () => {
      throw new Error("ECONNREFUSED calo-daemon.example.test:443");
    }) as typeof fetch;

    const key = "calo-guest-refund002";
    const before = getCaloStore().limiter.inspect(key);

    for (let i = 0; i < 3; i += 1) {
      const result = await executeCaloCompletion({
        guestKey: key,
        aliasId: "calo-kilat",
        prompt: `Tes network error ke-${i + 1}.`,
      });
      assert.equal(result.ok, false);
      if (result.ok) return;
      assert.equal(result.status, 502);
      assert.equal(result.code, "moe_lane_error");
      const attemptQuota = result.quota;
      if (!attemptQuota) {
        assert.fail(`attempt ${i + 1} must carry a refunded quota snapshot`);
        return;
      }
      assert.equal(attemptQuota.dailyRemaining, before.dailyRemaining);
      assert.equal(attemptQuota.dailyUsed, before.dailyUsed);
    }

    // Quota fully restored despite 3 failed attempts
    const after = getCaloStore().limiter.inspect(key);
    assert.equal(after.dailyRemaining, before.dailyRemaining);
    assert.equal(after.dailyUsed, before.dailyUsed);

    // Circuit breaker must trip to OPEN_COOLDOWN after 3 failures in the window
    const lane = getCaloStore().circuitBreaker.getLaneState("moe-express-01");
    assert.equal(lane.state, "OPEN_COOLDOWN");
    assert.ok(lane.cooldownRemainingSec > 0);

    const traces = getRecentCaloTraces().slice(0, 3);
    assert.equal(traces.length, 3);
    for (const trace of traces) {
      assert.equal(trace.status, 502);
      assert.match(trace.promptPreview, /PRIVACY REDACTED/);
    }
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("daemon 502 on the streaming lane returns a 502 result with refunded quota", async () => {
  try {
    clearCaloEnv();
    process.env.CALO_API_URL = "https://calo-daemon.example.test";
    resetCaloStore();

    globalThis.fetch = (async () =>
      makeJsonResponse(
        { error: { message: "stream lane down" } },
        502,
      )) as typeof fetch;

    const key = "calo-guest-refund003";
    const before = getCaloStore().limiter.inspect(key);

    const result = await executeCaloStream({
      guestKey: key,
      aliasId: "calo-kilat",
      prompt: "Tes stream 502.",
    });

    assert.equal(result.ok, false);
    if (result.ok) return;
    assert.equal(result.status, 502);
    assert.equal(result.code, "moe_lane_error");
    assert.equal(result.mode, "moe-live");
    const streamRefund = result.quota;
    if (!streamRefund) {
      assert.fail("streaming 502 must carry the refunded quota snapshot");
      return;
    }
    assert.equal(streamRefund.dailyRemaining, before.dailyRemaining);
    assert.equal(streamRefund.dailyUsed, before.dailyUsed);

    const lane = getCaloStore().circuitBreaker.getLaneState("moe-express-01");
    assert.equal(lane.recentFailures, 1);
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("GEMINI_API_KEY alone never enables Gemini-direct: zero upstream calls, mode stays moe-preview", async () => {
  try {
    clearCaloEnv();
    process.env.GEMINI_API_KEY = "AIzaSyNotARealKeyButLongEnough1234567890";
    // CALO_ALLOW_LEGACY_GEMINI_DIRECT intentionally left unset
    resetCaloStore();

    assert.equal(getActiveCaloMode(), "moe-preview");

    globalThis.fetch = (async () => {
      throw new Error(
        "fetch must not be called without CALO_API_URL / legacy opt-in",
      );
    }) as typeof fetch;

    const result = await executeCaloCompletion({
      guestKey: "calo-guest-legacy01",
      aliasId: "calo-kilat",
      prompt: "Tes tanpa flag legacy Gemini.",
    });

    assert.ok(result.ok, "preview mode must answer deterministically");
    if (!result.ok) return;
    assert.equal(result.status, 200);
    assert.equal(result.mode, "moe-preview");
    assert.equal(result.upstreamModel, "moe-express-01");
    assert.ok(result.content.length > 0);
    assert.doesNotMatch(result.content, /gemini/i);

    const topTrace = getRecentCaloTraces()[0];
    assert.ok(topTrace);
    assert.equal(topTrace.status, 200);
    assert.equal(topTrace.mode, "moe-preview");
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});

test("legacy Gemini-direct opt-in still ignores placeholder upstream keys (defense in depth)", () => {
  try {
    clearCaloEnv();
    process.env.CALO_ALLOW_LEGACY_GEMINI_DIRECT = "1";
    process.env.GEMINI_API_KEY = "MY_PLACEHOLDER_KEY_REPLACE_ME_123456";
    resetCaloStore();

    assert.equal(getActiveCaloMode(), "moe-preview");
  } finally {
    restoreEnvAndFetch();
    resetCaloStore();
  }
});
