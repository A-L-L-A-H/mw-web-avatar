import test from "node:test";
import assert from "node:assert/strict";
import { CALO_ALIASES, CALO_MAX_PROMPT_CHARS } from "@/lib/calo-engine";
import { GET } from "./route";

const originalFetch = globalThis.fetch;
const ENV_KEYS = [
  "CALO_API_URL",
  "CALO_API_TOKEN",
  "CALO_ALLOW_LEGACY_GEMINI_DIRECT",
  "GEMINI_API_KEY",
] as const;

const originalEnv: Record<(typeof ENV_KEYS)[number], string | undefined> = {
  CALO_API_URL: process.env.CALO_API_URL,
  CALO_API_TOKEN: process.env.CALO_API_TOKEN,
  CALO_ALLOW_LEGACY_GEMINI_DIRECT:
    process.env.CALO_ALLOW_LEGACY_GEMINI_DIRECT,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
};

function restoreFetchAndEnv() {
  globalThis.fetch = originalFetch;
  for (const key of ENV_KEYS) {
    const original = originalEnv[key];
    if (original === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = original;
    }
  }
}

test("GET /api/calo/v1/models forwards gateway /v1/models JSON when CALO_API_URL is set", async () => {
  try {
    process.env.CALO_API_URL = "https://calo-api.e-isp.id";
    process.env.CALO_API_TOKEN = "test-daemon-token";

    const gatewayPayload = {
      object: "list",
      data: [
        {
          id: "calo-tuyul",
          object: "model",
          created: 0,
          owned_by: "calo",
        },
        {
          id: "calo-kilat",
          object: "model",
          created: 1,
          owned_by: "calo",
        },
      ],
    };

    let fetchCalls = 0;
    let capturedUrl = "";
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      fetchCalls += 1;
      capturedUrl =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.toString()
            : input.url;
      return new Response(JSON.stringify(gatewayPayload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }) as typeof fetch;

    const res = await GET();
    const body = (await res.json()) as Record<string, unknown>;

    assert.equal(fetchCalls, 1);
    assert.equal(capturedUrl, "https://calo-api.e-isp.id/v1/models");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /application\/json/);
    assert.equal(res.headers.get("cache-control"), "no-store, max-age=0");
    assert.deepEqual(body, { source: "go-daemon", ...gatewayPayload });
  } finally {
    restoreFetchAndEnv();
  }
});

test("GET /api/calo/v1/models returns local CALO_ALIASES with zero fetch calls and no vendor leaks when CALO_API_URL is unset", async () => {
  try {
    delete process.env.CALO_API_URL;
    delete process.env.CALO_API_TOKEN;
    delete process.env.CALO_ALLOW_LEGACY_GEMINI_DIRECT;
    delete process.env.GEMINI_API_KEY;

    let fetchCalls = 0;
    globalThis.fetch = (async () => {
      fetchCalls += 1;
      throw new Error("fetch should not be called when CALO_API_URL is unset");
    }) as typeof fetch;

    const res = await GET();
    const bodyText = await res.text();
    const body = JSON.parse(bodyText) as unknown;
    const expectedBody = {
      object: "list",
      data: CALO_ALIASES.map((alias) => ({
        id: alias.id,
        object: "model",
        created: 1764547200,
        owned_by: "avatar-calo",
        meta: {
          architecture: "mixture-of-experts",
          streaming: true,
          max_prompt_chars: CALO_MAX_PROMPT_CHARS,
          title_id: alias.streetTitleId,
          title_en: alias.streetTitleEn,
          specialty_id: alias.moeSpecialtyId,
          specialty_en: alias.moeSpecialtyEn,
          expert_lane: alias.moeLaneId,
          fallback_lane: alias.moeFallbackLaneId,
        },
      })),
    };

    assert.equal(fetchCalls, 0);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /application\/json/);
    assert.equal(res.headers.get("cache-control"), "no-store, max-age=0");
    assert.equal(res.headers.get("x-calo-mode"), "moe-preview");
    assert.deepEqual(body, expectedBody);

    const headerParts: string[] = [];
    res.headers.forEach((value, key) => {
      headerParts.push(`${key}=${value}`);
    });
    const vendorTokens = ["google", "gemini", "openai", "qwen", "ollama"];
    const responseText = `${bodyText}\n${headerParts.join("\n")}`.toLowerCase();
    for (const token of vendorTokens) {
      assert.equal(
        responseText.includes(token),
        false,
        `unexpected vendor token "${token}" in local models response`,
      );
    }
  } finally {
    restoreFetchAndEnv();
  }
});
