import assert from "node:assert/strict";
import test from "node:test";
import { createTestHarness } from "wrangler";

// Run after pnpm build:ci so this exercises the prerendered 404 in the Worker.
test("missing documentation pages honor the requested format", async (t) => {
  const server = createTestHarness({
    workers: [{ configPath: "dist/server/wrangler.json" }],
  });
  t.after(() => server.close());
  await server.listen();
  const missing = "/some-path-that-does-not-exist";

  async function get(path, accept) {
    const response = await server.fetch(path, { headers: { Accept: accept } });
    assert.equal(response.status, 404);
    assert.match(response.headers.get("vary"), /\baccept\b/i);
    return response;
  }

  for (const [path, accept] of [
    [missing, "text/markdown"],
    [`${missing}.md`, "text/markdown"],
    [missing, "text/html;q=0.5, text/markdown"],
  ]) {
    const response = await get(path, accept);
    assert.match(response.headers.get("content-type"), /^text\/markdown\b/);
    const body = await response.text();
    assert.match(body, /^# 404/);
    const explanation = body.split("\n\n")[1];
    assert.ok(explanation?.trim().length >= 20);
    assert.match(explanation, /not (?:be )?found|does not exist/i);
    assert.match(body, /\[.+\]\(https:\/\/docs\.giskard\.ai\/llms\.txt\)/);
  }

  for (const accept of [
    "text/html",
    "*/*",
    "text/markdown;q=0",
    "text/html, text/markdown;q=0.5",
  ]) {
    const response = await get(missing, accept);
    assert.match(response.headers.get("content-type"), /^text\/html\b/);
    assert.match(await response.text(), /<!doctype html>/i);
  }
});
