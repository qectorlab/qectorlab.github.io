import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "../src/index.js";

function originResponse(contentType = "text/html; charset=utf-8") {
  return new Response("origin", {
    headers: {
      "access-control-allow-origin": "*",
      "cache-control": "max-age=14400",
      "content-type": contentType,
    },
  });
}

test("hardens HTML responses and removes wildcard CORS", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => originResponse();
  try {
    const response = await worker.fetch(new Request("https://qector.store/"));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("access-control-allow-origin"), null);
    assert.equal(response.headers.get("cache-control"), "public, max-age=0, must-revalidate");
    assert.equal(response.headers.get("strict-transport-security"), "max-age=31536000; includeSubDomains; preload");
    assert.equal(response.headers.get("x-frame-options"), "DENY");
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
    assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
    assert.equal(response.headers.get("x-xss-protection"), "1; mode=block");
    assert.match(response.headers.get("content-security-policy"), /upgrade-insecure-requests/);
    assert.match(response.headers.get("content-security-policy"), /media-src 'self' blob:/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("keeps immutable caching for the hero video and protects its headers", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => originResponse("video/mp4");
  try {
    const response = await worker.fetch(new Request("https://qector.store/videos/hero-lattice.mp4"));
    assert.equal(response.headers.get("access-control-allow-origin"), null);
    assert.equal(response.headers.get("cache-control"), "public, max-age=31536000, immutable");
    assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("caches images for a day and keeps Stripe and Google hosts out of the page policy", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => originResponse("image/avif");
  try {
    const response = await worker.fetch(new Request("https://qector.store/images/hero-bg-1200.avif"));
    assert.equal(response.headers.get("cache-control"), "public, max-age=86400, stale-while-revalidate=604800");
    const og = await worker.fetch(new Request("https://qector.store/og/home.jpg"));
    assert.equal(og.headers.get("cache-control"), "public, max-age=86400, stale-while-revalidate=604800");
    const csp = response.headers.get("content-security-policy");
    assert.doesNotMatch(csp, /js\.stripe\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/);
    assert.doesNotMatch(csp, /stripe|calendly/);
    assert.match(csp, /form-action 'none';/);
    assert.match(csp, /frame-src 'none';/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("does not cache or index the success page", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => originResponse();
  try {
    const response = await worker.fetch(new Request("https://qector.store/success/?session_id=cs_live_example"));
    assert.equal(response.headers.get("cache-control"), "no-store");
    assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("keeps the Markdown source of an article out of search indexes, not the article", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => originResponse("text/markdown; charset=utf-8");
  try {
    const source = await worker.fetch(new Request("https://qector.store/blog/25_syndrome_audit.md"));
    assert.equal(source.headers.get("x-robots-tag"), "noindex");
    assert.equal(source.headers.get("cache-control"), "public, max-age=0, must-revalidate");
    assert.equal(source.headers.get("x-content-type-options"), "nosniff");
    for (const path of ["/blog/", "/blog/25SyndromeAudit/", "/llms.txt", "/docs/reference.md"]) {
      const response = await worker.fetch(new Request("https://qector.store" + path));
      assert.equal(response.headers.get("x-robots-tag"), null, path);
    }
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("revalidates HTML without bypassing immutable assets or changing API requests", async () => {
  const originalFetch = globalThis.fetch;
  const requests = [];
  globalThis.fetch = async (request, options) => {
    requests.push([new URL(request.url).pathname, options?.cache]);
    return originResponse();
  };
  try {
    for (const path of ["/", "/fr/pricing/", "/404.html", "/assets/index-123.js", "/stripe/"]) {
      await worker.fetch(new Request("https://qector.store" + path));
    }
    assert.deepEqual(requests, [
      ["/", "no-cache"], ["/fr/pricing/", "no-cache"], ["/404.html", "no-cache"],
      ["/assets/index-123.js", undefined], ["/stripe/", undefined],
    ]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
