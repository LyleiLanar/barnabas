import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { request } from "node:http";
import { createDevServer } from "../scripts/serve.js";

/** @type {import("node:http").Server} */
let server;
let port = 0;

before(async () => {
  server = createDevServer();
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  port = /** @type {import("node:net").AddressInfo} */ (server.address()).port;
});

after(() => new Promise((done) => server.close(done)));

/**
 * Requests a raw path, so the client does not normalize `..` segments.
 * @param {string} path
 * @returns {Promise<{ status: number, type: string, body: string }>}
 */
function get(path) {
  return new Promise((resolve, reject) => {
    const req = request({ host: "127.0.0.1", port, path, method: "GET" }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => (body += chunk));
      res.on("end", () => resolve({ status: res.statusCode ?? 0, type: String(res.headers["content-type"]), body }));
    });
    req.on("error", reject);
    req.end();
  });
}

test("the root serves the source index page", async () => {
  const res = await get("/");
  assert.equal(res.status, 200);
  assert.match(res.type, /^text\/html/);
  assert.match(res.body, /<script type="module"/);
});

test("JS modules are served with the MIME type browsers require", async () => {
  const res = await get("/js/main.js");
  assert.equal(res.status, 200);
  assert.match(res.type, /^text\/javascript/);
});

test("a missing file gives 404", async () => {
  const res = await get("/nincs-ilyen.js");
  assert.equal(res.status, 404);
});

test("files outside src/ are never served", async () => {
  for (const path of ["/../package.json", "/%2e%2e/package.json", "/js/..%2f..%2fpackage.json"]) {
    const res = await get(path);
    assert.notEqual(res.status, 200, path);
    assert.doesNotMatch(res.body, /"name": "barnabas"/, path);
  }
});
