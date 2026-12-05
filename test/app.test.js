const { test } = require("node:test");
const assert = require("node:assert");
const app = require("../app");

// Har test ke liye app ko ek khali port par chalao, kaam khatam hone par band karo
async function withServer(run) {
  const server = app.listen(0);
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    server.close();
  }
}

test("GET /health returns status ok", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/health`);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(body.status, "ok");
  });
});

test("GET / serves the HTML page", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/`);
    const html = await res.text();
    assert.strictEqual(res.status, 200);
    assert.match(res.headers.get("content-type"), /text\/html/);
    assert.ok(html.includes("Capstone App"));
  });
});

test("GET /api/info returns app details", async () => {
  await withServer(async (base) => {
    const res = await fetch(`${base}/api/info`);
    const body = await res.json();
    assert.strictEqual(res.status, 200);
    assert.strictEqual(body.name, "github-actions-capstone");
    assert.ok(body.commit);
    assert.ok(body.node);
  });
});
