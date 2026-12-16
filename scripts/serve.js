/**
 * Dependency-free local server for src/, so the source runs in the browser as ES modules
 * without a build.
 *
 * Usage:
 *   npm start                  http://localhost:8000
 *   PORT=3000 npm start        on another port
 *
 * Listens on localhost only and never serves a file outside src/.
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const SRC = resolve(dirname(fileURLToPath(import.meta.url)), "..", "src");
const HOST = "127.0.0.1";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".webmanifest": "application/manifest+json",
};

/**
 * Absolute path of the file for a request URL, or null when it would leave src/
 * (for example through encoded `..%2f` segments).
 * @param {string} url
 * @returns {string | null}
 */
function fileFor(url) {
  const path = decodeURIComponent(new URL(url, "http://local").pathname);
  const file = join(SRC, path.endsWith("/") ? path + "index.html" : path);
  return file.startsWith(SRC + sep) ? file : null;
}

/**
 * @returns {import("node:http").Server}
 */
export function createDevServer() {
  return createServer(async (req, res) => {
    let file;
    try {
      file = fileFor(req.url ?? "/");
    } catch {
      file = null;
    }
    if (!file) {
      res.writeHead(400, { "content-type": "text/plain; charset=utf-8" }).end("Bad request");
      return;
    }
    try {
      const body = await readFile(file);
      const type = TYPES[/** @type {keyof typeof TYPES} */ (extname(file).toLowerCase())] ?? "application/octet-stream";
      res.writeHead(200, { "content-type": type, "cache-control": "no-store" }).end(body);
    } catch {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" }).end("Not found");
    }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 8000;
  createDevServer().listen(port, HOST, () => {
    console.log(`Barnabás from source: http://localhost:${port}`);
  });
}
