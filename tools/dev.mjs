import { createServer } from "vite";
import { Miniflare } from "miniflare";
import { Readable } from "node:stream";
import { resolve } from "node:path";
import { seed } from "./seed.mjs";
import { buildWorker } from "./build.mjs";

// Vite 处理前端热更新。本地数据库继续使用原有的 Miniflare 持久目录。
await buildWorker();
const config = {
  modules: true,
  scriptPath: resolve("dist/worker.js"),
  d1Databases: ["DB"],
  r2Buckets: ["MEDIA"],
  d1Persist: ".wrangler/d1",
  r2Persist: ".wrangler/r2",
  compatibilityDate: "2026-06-01",
  bindings: { LOCAL_DEV: "1" },
};
const runtime = new Miniflare(config);
await seed(runtime);

const server = await createServer({
  server: { host: "127.0.0.1", watch: { ignored: ["**/.wrangler/**", "**/dist/**"] } },
  plugins: [
    {
      name: "channel-local-data",
      configureServer(vite) {
        // 只重建 Worker 代码，串行处理保存事件，避免 Windows 同时改写同一文件。
        let pending = Promise.resolve();
        vite.watcher.on("change", (file) => {
          if (!file.startsWith(resolve("worker") + "/") && !file.startsWith(resolve("worker") + "\\"))
            return;
          if (!/\.(ts|html)$/.test(file)) return;
          pending = pending
            .then(buildWorker)
            .then(() => runtime.setOptions(config))
            .catch(console.error);
        });
        vite.middlewares.use(async (req, res, next) => {
          if (!/^\/(data\/|media\/|admin(?:[/?]|$))/.test(req.url)) return next();
          // LOCAL_DEV 不需要生产 Access，保持环回地址及端口校验。
          const { port } = vite.httpServer.address();
          if (![`localhost:${port}`, `127.0.0.1:${port}`].includes(req.headers.host)) {
            res.writeHead(403).end();
            return;
          }
          try {
            const response = await runtime.dispatchFetch("http://" + req.headers.host + req.url, {
              method: req.method,
              headers: req.headers,
              ...(req.method === "POST" && { body: Readable.toWeb(req), duplex: "half" }),
            });
            res.writeHead(response.status, Object.fromEntries(response.headers));
            if (response.body) Readable.fromWeb(response.body).pipe(res);
            else res.end();
          } catch (error) {
            next(error);
          }
        });
      },
    },
  ],
});
await server.listen();
server.printUrls();

// Vite 修改配置时会重建 HTTP 服务，Miniflare 要留到整个调试进程退出才释放。
async function shutdown() {
  await server.close();
  await runtime.dispose();
}
process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);
