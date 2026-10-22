import assert from "node:assert/strict";

const endpoint = "http://127.0.0.1:8787/chat";
const statuses = [];

for (let attempt = 1; attempt <= 12; attempt++) {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: "http://localhost:4321",
    },

    // Deliberately invalid chat input:
    // requests that pass the limiter should fail validation,
    // before retrieval or AI generation.
    body: JSON.stringify({}),

    signal: AbortSignal.timeout(10_000),
  });

  statuses.push(response.status);
  await response.text();

  console.log(`Request ${attempt}: HTTP ${response.status}`);

  assert.ok(
    response.status === 400 || response.status === 429,
    `Unexpected status ${response.status}. Expected 400 or 429.`,
  );

  if (response.status === 429) {
    assert.equal(
      response.headers.get("Access-Control-Allow-Origin"),
      "http://localhost:4321",
      "Rate-limit responses must remain readable by the portfolio.",
    );

    assert.equal(response.headers.get("Retry-After"), "60");
  }
}

assert.ok(
  statuses.includes(429),
  "No request was limited. Check the binding and guard placement, then rerun.",
);

console.log("\nPASS: Excess requests were blocked without invoking AI.");