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
 * Nyers útvonallal kér le, hogy a kliens ne normalizálja a `..` részeket.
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

test("a gyökér a forrás nyitóoldalát adja", async () => {
  const res = await get("/");
  assert.equal(res.status, 200);
  assert.match(res.type, /^text\/html/);
  assert.match(res.body, /<script type="module"/);
});

test("a JS modult a böngésző által elvárt típussal küldi", async () => {
  const res = await get("/js/main.js");
  assert.equal(res.status, 200);
  assert.match(res.type, /^text\/javascript/);
});

test("nem létező fájlra 404", async () => {
  const res = await get("/nincs-ilyen.js");
  assert.equal(res.status, 404);
});

test("a src mappán kívüli fájlt nem adja ki", async () => {
  for (const path of ["/../package.json", "/%2e%2e/package.json", "/js/..%2f..%2fpackage.json"]) {
    const res = await get(path);
    assert.notEqual(res.status, 200, path);
    assert.doesNotMatch(res.body, /"name": "barnabas"/, path);
  }
});
