import test from "node:test";
import assert from "node:assert/strict";
import { NextRequest } from "next/server";
import { POST } from "./route";

const originalFetch = globalThis.fetch;
const originalCaloApiUrl = process.env.CALO_API_URL;
const originalCaloApiToken = process.env.CALO_API_TOKEN;

function restoreEnvAndFetch() {
  globalThis.fetch = originalFetch;
  if (originalCaloApiUrl === undefined) {
    delete process.env.CALO_API_URL;
  } else {
    process.env.CALO_API_URL = originalCaloApiUrl;
  }
  if (originalCaloApiToken === undefined) {
    delete process.env.CALO_API_TOKEN;
  } else {
    process.env.CALO_API_TOKEN = originalCaloApiToken;
  }
}

test("POST /api/calo/v1/chat/completions proxies stream requests to daemon bridge when CALO_API_URL is set", async () => {
  try {
    process.env.CALO_API_URL = "https://calo-api.e-isp.id";
    process.env.CALO_API_TOKEN = "test-daemon-token";

    let fetchCalls = 0;
    let capturedUrl = "";
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      fetchCalls += 1;
      capturedUrl = typeof input === "string" ? input : input.toString();
      const encoder = new TextEncoder();
      const stream = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(
            encoder.encode(
              'data: {"id":"chatcmpl-test","choices":[{"delta":{"content":"halo"}}]}\n\n',
            ),
          );
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        },
      });
      return new Response(stream, {
        status: 200,
        headers: { "Content-Type": "text/event-stream; charset=utf-8" },
      });
    }) as typeof fetch;

    const req = new NextRequest(
      "http://localhost:3001/api/calo/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer calo-guest-streamtest1",
        },
        body: JSON.stringify({
          model: "calo-kilat",
          messages: [{ role: "user", content: "tes streaming proxy" }],
          stream: true,
        }),
      },
    );

    const res = await POST(req);
    const bodyText = await res.text();

    assert.equal(fetchCalls, 1);
    assert.equal(capturedUrl, "https://calo-api.e-isp.id/v1/chat/completions");
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /text\/event-stream/);
    assert.match(bodyText, /halo/);
    assert.match(bodyText, /\[DONE\]/);
  } finally {
    restoreEnvAndFetch();
  }
});

test("POST /api/calo/v1/chat/completions uses local executeCaloStream with zero fetch calls when CALO_API_URL is unset", async () => {
  try {
    delete process.env.CALO_API_URL;
    delete process.env.CALO_API_TOKEN;

    let fetchCalls = 0;
    globalThis.fetch = (async () => {
      fetchCalls += 1;
      throw new Error("fetch should not be called when CALO_API_URL is unset");
    }) as typeof fetch;

    const req = new NextRequest(
      "http://localhost:3001/api/calo/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer calo-guest-streamtest2",
        },
        body: JSON.stringify({
          model: "calo-kilat",
          messages: [{ role: "user", content: "tes local preview stream" }],
          stream: true,
        }),
      },
    );

    const res = await POST(req);
    const bodyText = await res.text();

    assert.equal(fetchCalls, 0);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /text\/event-stream/);
    assert.match(bodyText, /\[DONE\]/);
  } finally {
    restoreEnvAndFetch();
  }
});
