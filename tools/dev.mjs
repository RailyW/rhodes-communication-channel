import { Miniflare } from "miniflare";
import { Readable } from "node:stream";
import { seed } from "./seed.mjs";
import { watch, createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { build } from "./build.mjs";

// 开发环境与发布包分开写入。监听回调不把文件事件参数误传为输出路径。
const output = "dist/dev";
const pages = resolve(output, "pages");
const rebuild = () => build(output);
rebuild();
const config = {
  modules: true,
  scriptPath: resolve(output, "worker.js"),
  compatibilityDate: "2026-06-01",
  d1Databases: ["DB"],
  r2Buckets: ["MEDIA"],
  d1Persist: ".wrangler/d1",
  r2Persist: ".wrangler/r2",
  // 本地服务仅监听回环地址，并在下方严格校验 Host。该标记不写入线上配置。
  bindings: { LOCAL_DEV: "1" },
};
const runtime = new Miniflare(config);
await seed(runtime);
watch("worker", async (_, name) => {
  // 忽略 Wrangler 的缓存、配置和说明文档，只有后台源码变动才需要重启运行时。
  if (name && !/\.(ts|html)$/.test(name)) return;
  rebuild();
  await runtime.setOptions(config);
});
for (const path of ["src", "public", "index.html"])
  watch(path, { recursive: true }, rebuild);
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
// 以实际监听端口校验 Host，首页和管理页始终使用同一个本地来源。
const server = createServer(async (req, res) => {
  const { port } = server.address();
  if (![`localhost:${port}`, `127.0.0.1:${port}`].includes(req.headers.host))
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
    pages,
    "." + (pathname === "/" ? "/index.html" : pathname),
  );
  if (
    !file.startsWith(pages + sep) ||
    !statSync(file, { throwIfNoEntry: false })?.isFile()
  )
    return res.writeHead(404).end();
  res.setHeader(
    "Content-Type",
    mime[extname(file)] || "application/octet-stream",
  );
  res.setHeader("Cache-Control", "no-store");
  createReadStream(file).pipe(res);
});

// Docker 或其他本地项目可能已占用默认端口。只对端口冲突重试，
// 其他监听错误直接抛出，让终端保留完整的错误信息。
let port = 5173;
server.on("error", (error) => {
  if (error.code !== "EADDRINUSE") throw error;
  console.log(`端口 ${port} 已占用，尝试 ${port + 1}`);
  server.listen(++port, "127.0.0.1");
});
server.once("listening", () => {
  console.log(`http://127.0.0.1:${server.address().port}/`);
});
server.listen(port, "127.0.0.1");
