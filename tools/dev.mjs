import { Miniflare } from "miniflare";
import { Readable } from "node:stream";
import { seed } from "./seed.mjs";
import { watch, createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { build } from "./build.mjs";

build();
if (statSync(".dev.vars", { throwIfNoEntry: false }))
  process.loadEnvFile(".dev.vars");
const config = {
  modules: true,
  scriptPath: "dist/worker.js",
  compatibilityDate: "2026-06-01",
  d1Databases: ["DB"],
  r2Buckets: ["MEDIA"],
  d1Persist: ".wrangler/d1",
  r2Persist: ".wrangler/r2",
  bindings: { ADMIN_SECRET: process.env.ADMIN_SECRET || "" },
};
const runtime = new Miniflare(config);
await seed(runtime);
watch("worker", async () => {
  build();
  await runtime.setOptions(config);
});
for (const path of ["src", "public", "index.html"])
  watch(path, { recursive: true }, build);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".mp3": "audio/mpeg",
  ".json": "application/json",
  ".woff2": "font/woff2",
  ".glb": "model/gltf-binary",
};
createServer(async (req, res) => {
  if (!["localhost:5173", "127.0.0.1:5173"].includes(req.headers.host))
    return res.writeHead(403).end();
  const origin = "http://" + req.headers.host;
  const { pathname } = new URL(req.url, origin);
  if (/^\/(data|media|admin)(\/|$)/.test(pathname)) {
    try {
      const reply = await runtime.dispatchFetch(
        origin + req.url,
        {
          method: req.method,
          headers: req.headers,
          body: req.method === "POST" ? Readable.toWeb(req) : undefined,
          duplex: "half",
        },
      );
      res.writeHead(reply.status, Object.fromEntries(reply.headers));
      if (reply.body) Readable.fromWeb(reply.body).pipe(res);
      else res.end();
    } catch {
      res.writeHead(502).end();
    }
    return;
  }
  const file = resolve(
    "dist/pages",
    "." + (pathname === "/" ? "/index.html" : pathname),
  );
  if (
    !file.startsWith(resolve("dist/pages") + sep) ||
    !statSync(file, { throwIfNoEntry: false })?.isFile()
  )
    return res.writeHead(404).end();
  res.setHeader(
    "Content-Type",
    mime[extname(file)] || "application/octet-stream",
  );
  res.setHeader("Cache-Control", "no-store");
  createReadStream(file).pipe(res);
}).listen(5173, "127.0.0.1", () => console.log("http://127.0.0.1:5173/"));
